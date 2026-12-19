import { b as s, c as b, d as v } from "./chunk-APXUKP6H.js";
import { a as ae } from "./chunk-WZCLBDGX.js";
import "./chunk-LBFPDPYE.js";
import "./chunk-GIUKECF7.js";
import "./chunk-7SMFM2NG.js";
import "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { a as ne } from "./chunk-2B3HLOVS.js";
import { Ba as ie, Ca as re, Ib as ce, P as X, Xa as oe, Za as le, _b as pe, db as se, ha as ee, n as T, pa as te, x as J } from "./chunk-5S4GQOVQ.js";
import { i as Z } from "./chunk-TUP6XBKB.js";
import { E as Q, h as Y, m as q } from "./chunk-DHALEJER.js";
import { $b as g, Fa as d, G as I, Ga as h, Gd as K, H as N, Jb as S, Jc as B, Kc as H, M, Nb as f, O as V, Pb as j, Rb as z, Rd as W, Ub as L, Zb as n, _b as r, ca as U, da as R, dc as A, ea as y, f as D, g as k, ga as C, gc as u, ic as c, jd as G, qb as o, r as _, rb as m, v as F, va as $, wc as p, xc as O } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as x, b as P, k as w } from "./chunk-UD2GZIDF.js";
function me(l, E) {
  if (l & 1 && (n(0, "span", 6), p(1), r()), l & 2) {
    let e = c();
    o(), O(e.activeFilterCount);
  }
}
function fe(l, E) {
  if (l & 1) {
    let e = A();
    n(0, "div", 19)(1, "div", 23), p(2, "Filters"), r(), n(3, "div", 24)(4, "div", 25)(5, "app-input", 26), u("optionSelected", function(i) {
      d(e);
      let a = c();
      return h(a.onInlineFilterChange("status", i));
    }), r(), n(6, "app-input", 27), u("optionSelected", function(i) {
      d(e);
      let a = c();
      return h(a.onInlineFilterChange("priority", i));
    }), r(), n(7, "app-input", 28), u("optionSelected", function(i) {
      d(e);
      let a = c();
      return h(a.onInlineFilterChange("slaType", i));
    }), r(), n(8, "app-input", 29), u("optionSelected", function(i) {
      d(e);
      let a = c();
      return h(a.onInlineFilterChange("entityType", i));
    }), r()(), n(9, "div", 30)(10, "button", 31), u("click", function() {
      d(e);
      let i = c();
      return h(i.clearFilters());
    }), g(11, "i", 32), p(12, " Clear All Filters "), r()()()();
  }
  if (l & 2) {
    let e = c();
    o(5), f("dropdownData", e.getFilterOptions("status"))("ngModel", e.getFilterValue("status"))("hasLabel", true)("filterDropdown", true), o(), f("dropdownData", e.getFilterOptions("priority"))("ngModel", e.getFilterValue("priority"))("hasLabel", true)("filterDropdown", true), o(), f("dropdownData", e.getFilterOptions("slaType"))("ngModel", e.getFilterValue("slaType"))("hasLabel", true)("filterDropdown", true), o(), f("dropdownData", e.getFilterOptions("entityType"))("ngModel", e.getFilterValue("entityType"))("hasLabel", true)("filterDropdown", true), o(2), f("disabled", e.activeFilterCount === 0);
  }
}
function ue(l, E) {
  if (l & 1) {
    let e = A();
    n(0, "app-tablev2", 33), u("onViewClick", function(i) {
      d(e);
      let a = c();
      return h(a.viewDefinition(i));
    })("onModifyClick", function(i) {
      d(e);
      let a = c();
      return h(a.editDefinition(i));
    })("toggleChange", function(i) {
      d(e);
      let a = c();
      return h(a.toggleActive(i.data));
    }), r();
  }
  if (l & 2) {
    let e = c();
    f("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", e.refreshDefinitionsPrompt.bind(e))("dialogDeletePrompt", e.deleteDefinitionPrompt.bind(e))("onAddFn", e.createNew.bind(e));
  }
}
var Ue = (() => {
  class l {
    slaConfigService;
    router;
    cdr;
    confirmationService;
    toastr;
    sharedService;
    caseDetailsService;
    DEFAULT_PAGE_SIZE = 5;
    POLLING_INTERVAL_MS = 6e4;
    SEARCH_DEBOUNCE_MS = 300;
    definitions = [];
    filteredDefinitions = [];
    paginatedDefinitions = [];
    totalRecords = 0;
    loading = false;
    loadGrid = true;
    get totalDefinitions() {
      return this.definitions.length;
    }
    get activeDefinitions() {
      return this.definitions.filter((e) => e.isActive).length;
    }
    get inactiveDefinitions() {
      return this.definitions.filter((e) => !e.isActive).length;
    }
    tableData = [];
    tableHeader = [{ displayName: "SLA Name", property: "name", actualName: "name" }, { displayName: "Type", property: "slaTypeLabel", actualName: "slaTypeLabel" }, { displayName: "Priority", property: "priority", actualName: "priority" }, { displayName: "Entity", property: "entityTypeLabel", actualName: "entityTypeLabel" }, { displayName: "Target", property: "targetDurationLabel", actualName: "targetDurationLabel" }, { displayName: "Warning", property: "warningLabel", actualName: "warningLabel" }, { displayName: "Created By", property: "createdByLabel", actualName: "createdByLabel" }, { displayName: "Created Date", property: "createdAtLabel", actualName: "createdAtLabel" }, { displayName: "Active", property: "toggle", actualName: "isActiveToggle" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    breadcrumbs = [];
    error = null;
    pageSize = this.DEFAULT_PAGE_SIZE;
    currentPage = 1;
    slaTypeFilter = [];
    priorityFilter = [];
    entityTypeFilter = [];
    activeFilter = null;
    filterItems = [];
    showDeleteDialog = false;
    showDeactivateDialog = false;
    selectedDefinition = null;
    isFilterVisible = false;
    searchTerm = "";
    filters = { slaType: [], priority: [], entityType: [], isActive: null };
    sortField = "";
    sortOrder = 1;
    userOptions = [];
    destroy$ = new D();
    refresh$ = new D();
    searchSubject$ = new k("");
    constructor(e, t, i, a, de, he, ge) {
      this.slaConfigService = e, this.router = t, this.cdr = i, this.confirmationService = a, this.toastr = de, this.sharedService = he, this.caseDetailsService = ge;
    }
    ngOnInit() {
      this.loadUsers(), this.initializeFilterItems(), this.setupSearchDebounce(), this.setupPolling();
    }
    loadUsers() {
      this.caseDetailsService.getDropdownDataUsingFieldId("CREATED_BY").pipe(C((e) => {
        e && e.data && (this.userOptions = e.data.map((t) => this.sharedService.normalizeUserOption(t))), this.cdr.markForCheck();
      }), M(() => _([])), y(this.destroy$)).subscribe();
    }
    getUserName(e) {
      if (!e) return "-";
      let t = this.userOptions.find((i) => i.id === e || i.identity === e || i.userId === e || i.value === e || i.code === e);
      return t ? this.sharedService.formatUserDisplayName(t, e) : e;
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeFilterItems() {
      this.breadcrumbs = [{ label: "SLA Management", url: "/main/sla" }, { label: "SLA Definitions" }], this.filterItems = [{ id: "slaType", label: "SLA Type", type: "dropdown", value: this.slaTypeFilter, options: [{ label: "Response Time", value: b.RESPONSE_TIME }, { label: "Resolution Time", value: b.RESOLUTION_TIME }], placeholder: "Select SLA types", multiple: true }, { id: "priority", label: "Priority", type: "dropdown", value: this.priorityFilter, options: [{ label: "Critical", value: "CRITICAL" }, { label: "High", value: v.HIGH }, { label: "Medium", value: v.MEDIUM }, { label: "Low", value: v.LOW }], placeholder: "Select priorities", multiple: true }, { id: "entityType", label: "Entity Type", type: "dropdown", value: this.entityTypeFilter, options: [{ label: "Case", value: s.CASE }, { label: "Task", value: s.TASK }, { label: "Inquiry", value: s.INQUIRY }], placeholder: "Select entity types", multiple: true }, { id: "isActive", label: "Active Only", type: "checkbox", value: this.activeFilter === true }];
    }
    get activeFilterCount() {
      let e = 0;
      return this.filters.slaType && this.filters.slaType.length > 0 && e++, this.filters.priority && this.filters.priority.length > 0 && e++, this.filters.entityType && this.filters.entityType.length > 0 && e++, this.filters.isActive !== null && this.filters.isActive !== void 0 && e++, e;
    }
    get activeFiltersSummary() {
      if (this.activeFilterCount === 0) return "Filter and search";
      let e = [];
      return this.filters.slaType && this.filters.slaType.length > 0 && e.push("SLA Type"), this.filters.priority && this.filters.priority.length > 0 && e.push("Priority"), this.filters.entityType && this.filters.entityType.length > 0 && e.push("Entity Type"), this.filters.isActive !== null && this.filters.isActive !== void 0 && e.push("Status"), "Filtered by: " + e.join(", ");
    }
    setupSearchDebounce() {
      this.searchSubject$.pipe(V(this.SEARCH_DEBOUNCE_MS), C(() => this.applyFilters()), y(this.destroy$)).subscribe();
    }
    setupPolling() {
      N(this.refresh$.pipe(U(null)), I(this.POLLING_INTERVAL_MS)).pipe(R(() => this.loadDefinitions()), y(this.destroy$)).subscribe();
    }
    loadDefinitions() {
      return this.loading = true, this.sharedService.isLoading.next(true), this.error = null, this.cdr.markForCheck(), this.slaConfigService.getAllSLADefinitions(0, 1e3).pipe(C((e) => {
        this.definitions = e.content || [], this.applyFilters(), this.loading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      }), M((e) => (this.error = "Failed to load SLA definitions.", this.loading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck(), _({ content: [], totalElements: 0 }))));
    }
    applyFilters() {
      let e = [...this.definitions];
      if (this.slaTypeFilter.length > 0 && (e = e.filter((t) => this.slaTypeFilter.includes(t.slaType))), this.priorityFilter.length > 0 && (e = e.filter((t) => this.priorityFilter.includes(t.priority))), this.entityTypeFilter.length > 0 && (e = e.filter((t) => t.entityType && this.entityTypeFilter.includes(t.entityType))), this.activeFilter !== null && (e = e.filter((t) => t.isActive === this.activeFilter)), this.searchTerm.trim()) {
        let t = this.searchTerm.toLowerCase().trim();
        e = e.filter((i) => i.name?.toLowerCase().includes(t) || i.description?.toLowerCase().includes(t));
      }
      this.filteredDefinitions = e, this.totalRecords = e.length, this.currentPage = 1, this.updatePagination(), this.syncTableData(), this.cdr.markForCheck();
    }
    updatePagination() {
      let e = (this.currentPage - 1) * this.pageSize, t = e + this.pageSize;
      this.paginatedDefinitions = this.filteredDefinitions.slice(e, t);
    }
    onFilterChange(e) {
      e.filterId === "slaType" && (this.slaTypeFilter = e.value || []), e.filterId === "priority" && (this.priorityFilter = e.value || []), e.filterId === "entityType" && (this.entityTypeFilter = e.value || []), e.filterId === "isActive" && (this.activeFilter = e.value === true ? true : null), e.slaType !== void 0 && (this.slaTypeFilter = e.slaType), e.priority !== void 0 && (this.priorityFilter = e.priority), e.entityType !== void 0 && (this.entityTypeFilter = e.entityType), e.isActive !== void 0 && (this.activeFilter = e.isActive), this.applyFilters();
    }
    onSearch(e) {
      this.searchTerm = e, this.searchSubject$.next(e);
    }
    onPageChange(e) {
      this.currentPage = (e.page || 0) + 1, this.pageSize = e.rows, this.cdr.markForCheck();
    }
    getFilterOptions(e) {
      return e === "status" ? [{ label: "Active", value: true }, { label: "Inactive", value: false }] : e === "priority" ? [{ label: "Critical", value: "CRITICAL" }, { label: "High", value: v.HIGH }, { label: "Medium", value: v.MEDIUM }, { label: "Low", value: v.LOW }] : e === "slaType" ? [{ label: "Response Time", value: b.RESPONSE_TIME }, { label: "Resolution Time", value: b.RESOLUTION_TIME }] : e === "entityType" ? [{ label: "Case", value: s.CASE }, { label: "Task", value: s.TASK }, { label: "Inquiry", value: s.INQUIRY }] : [];
    }
    updateFilterValue(e, t) {
      e === "status" ? this.filters.isActive = t : e === "priority" ? this.filters.priority = t ? [t] : [] : e === "slaType" ? this.filters.slaType = t ? [t] : [] : e === "entityType" && (this.filters.entityType = t ? [t] : []);
    }
    getFilterValue(e) {
      return e === "status" ? this.filters.isActive : e === "priority" ? this.filters.priority[0] : e === "slaType" ? this.filters.slaType[0] : e === "entityType" ? this.filters.entityType[0] : null;
    }
    onInlineFilterChange(e, t) {
      this.updateFilterValue(e, t), this.slaTypeFilter = [...this.filters.slaType], this.priorityFilter = [...this.filters.priority], this.entityTypeFilter = [...this.filters.entityType], this.activeFilter = this.filters.isActive, this.applyFilters(), this.cdr.markForCheck();
    }
    applyFilter() {
      this.slaTypeFilter = this.filters.slaType, this.priorityFilter = this.filters.priority, this.entityTypeFilter = this.filters.entityType, this.activeFilter = this.filters.isActive, this.applyFilters();
    }
    clearFilters() {
      this.filters = { slaType: [], priority: [], entityType: [], isActive: null }, this.slaTypeFilter = [], this.priorityFilter = [], this.entityTypeFilter = [], this.activeFilter = null, this.searchTerm = "", this.applyFilters();
    }
    onSearchInput(e) {
      let t = e.target.value;
      this.searchTerm = t, this.searchSubject$.next(t);
    }
    onSortColumn(e) {
      this.sortField === e ? this.sortOrder = this.sortOrder === 1 ? -1 : 1 : (this.sortField = e, this.sortOrder = 1), this.applySort();
    }
    applySort() {
      this.sortField && (this.filteredDefinitions.sort((e, t) => {
        let i = e[this.sortField], a = t[this.sortField];
        return i < a ? -1 * this.sortOrder : i > a ? 1 * this.sortOrder : 0;
      }), this.updatePagination(), this.cdr.markForCheck());
    }
    refresh() {
      this.refresh$.next();
    }
    createNew() {
      this.router.navigate(["/main/sla/config/sla-definitions/new"]);
    }
    refreshDefinitionsPrompt() {
      return w(this, null, function* () {
        let e = yield F(this.slaConfigService.getAllSLADefinitions(0, 1e3));
        return this.definitions = e.content || [], this.applyFilters(), this.tableData;
      });
    }
    deleteDefinitionPrompt(e) {
      return w(this, null, function* () {
        try {
          return yield F(this.slaConfigService.deleteSLADefinition(e)), yield this.refreshDefinitionsPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    viewDefinition(e) {
      this.router.navigate(["/main/sla/config/sla-definitions", e.id]);
    }
    editDefinition(e) {
      this.router.navigate(["/main/sla/config/sla-definitions", e.id, "edit"]);
    }
    confirmDelete(e) {
      this.confirmationService.confirm({ message: `Are you sure you want to delete <strong>${e.name}</strong>?`, header: "Confirm Delete", icon: "pi pi-exclamation-triangle", acceptLabel: "Delete", rejectLabel: "Cancel", accept: () => {
        this.deleteDefinition(e.id);
      } });
    }
    deleteDefinition(e) {
      this.sharedService.isLoading.next(true), this.slaConfigService.deleteSLADefinition(e).pipe(C(() => {
        this.toastr.success("SLA Definition deleted successfully"), this.sharedService.isLoading.next(false), this.refresh();
      }), M((t) => (this.toastr.warning("Failed to delete SLA Definition"), this.sharedService.isLoading.next(false), _(null))), y(this.destroy$)).subscribe();
    }
    toggleActive(e) {
      e.isActive ? this.confirmationService.confirm({ message: `Deactivating <strong>${e.name}</strong> will affect new SLAs. Are you sure?`, header: "Confirm Deactivation", icon: "pi pi-info-circle", acceptLabel: "Deactivate", rejectLabel: "Cancel", accept: () => {
        this.updateStatus(e, false);
      } }) : this.updateStatus(e, true);
    }
    updateStatus(e, t) {
      let i = P(x({}, e), { isActive: t });
      this.sharedService.isLoading.next(true), this.slaConfigService.updateSLADefinition(e.id, i).pipe(C(() => {
        this.toastr.success(`SLA Definition ${t ? "activated" : "deactivated"} successfully`), this.sharedService.isLoading.next(false), this.refresh();
      }), M(() => (this.toastr.warning(`Failed to ${t ? "activate" : "deactivate"} SLA Definition`), this.sharedService.isLoading.next(false), _(null))), y(this.destroy$)).subscribe();
    }
    duplicateDefinition(e) {
      let t = P(x({}, e), { id: void 0, name: e.name + " (Copy)", isActive: false });
      this.slaConfigService.createSLADefinition(t).pipe(C((i) => {
        this.refresh(), i && i.id && this.router.navigate(["/main/sla/config/sla-definitions", i.id, "edit"]);
      }), M(() => _(null)), y(this.destroy$)).subscribe();
    }
    exportToExcel() {
    }
    getActionMenuItems(e) {
      return [{ label: "View", icon: "pi pi-eye", command: () => this.viewDefinition(e) }, { label: "Edit", icon: "pi pi-pencil", command: () => this.editDefinition(e) }, { label: "Duplicate", icon: "pi pi-copy", command: () => this.duplicateDefinition(e) }, { label: e.isActive ? "Deactivate" : "Activate", icon: e.isActive ? "pi pi-ban" : "pi pi-check", command: () => this.toggleActive(e) }, { label: "Delete", icon: "pi pi-trash", styleClass: "text-red-500", command: () => this.confirmDelete(e) }];
    }
    getStatusValue(e) {
      return e ? "active" : "paused";
    }
    getPriorityStatus(e) {
      switch (e?.toUpperCase()) {
        case "CRITICAL":
          return "danger";
        case "HIGH":
          return "warning";
        case "MEDIUM":
          return "info";
        case "LOW":
          return "success";
        default:
          return "info";
      }
    }
    getStatusBadgeVariant(e) {
      return e ? "solid" : "outlined";
    }
    formatDuration(e) {
      if (!e) return "N/A";
      let t = Math.floor(e / 60), i = e % 60;
      return t > 0 && i > 0 ? `${t}h ${i}m` : t > 0 ? `${t}h` : `${i}m`;
    }
    getPriorityBadgeClass(e) {
      switch (e?.toUpperCase()) {
        case "CRITICAL":
          return "badge-yellow";
        case "HIGH":
          return "badge-red";
        case "MEDIUM":
          return "badge-info";
        case "LOW":
          return "badge-green";
        default:
          return "badge-blue-light";
      }
    }
    getStatusBadgeClass(e) {
      return e ? "badge-green" : "badge-red";
    }
    getSlaTypeLabel(e) {
      switch (e) {
        case b.RESPONSE_TIME:
          return "Response Time";
        case b.RESOLUTION_TIME:
          return "Resolution Time";
        case b.ACKNOWLEDGMENT_TIME:
          return "Acknowledgment Time";
        default:
          return e;
      }
    }
    getEntityTypeLabel(e) {
      if (!e) return "-";
      switch (e) {
        case s.CASE:
          return "Case";
        case s.TASK:
          return "Task";
        case s.INQUIRY:
          return "Inquiry";
        case s.ALERT:
          return "Alert";
        case s.TICKET:
          return "Ticket";
        case s.REQUEST:
          return "Request";
        default:
          return e;
      }
    }
    syncTableData() {
      this.tableData = this.filteredDefinitions.map((e) => P(x({}, e), { slaTypeLabel: this.getSlaTypeLabel(e.slaType), entityTypeLabel: this.getEntityTypeLabel(e.entityType), targetDurationLabel: this.formatDuration(e.targetMinutes), warningLabel: `${e.warningThreshold}%`, createdByLabel: this.getUserName(e.createdBy), createdAtLabel: e.createdAt ? new Date(e.createdAt).toLocaleString() : "-", isActiveToggle: e.isActive ? "Yes" : "No", rowToolbar: "vmd" }));
    }
    static \u0275fac = function(t) {
      return new (t || l)(m(ne), m(Z), m(G), m(T), m(J), m(oe), m(le));
    };
    static \u0275cmp = $({ type: l, selectors: [["app-sla-definition-list"]], standalone: true, features: [B([T]), H], decls: 43, vars: 10, consts: [[1, "sla-definition-list-container", "ace-list-page"], [1, "sla-def-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "sla-def-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "filter-badge-inline"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-list"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "pi", "pi-check-circle"], [1, "metric-card", "metric-inactive"], [1, "pi", "pi-times-circle"], [1, "section-container", "ace-template-container", "ace-filter-section"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "onViewClick", "onModifyClick", "toggleChange", 4, "ngIf"], ["styleClass", "confirm-dialog-w-450"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Status", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Priority", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "SLA Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Entity Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(t, i) {
      t & 1 && (n(0, "div", 0), g(1, "app-sla-navigation"), n(2, "div", 1)(3, "div", 2)(4, "span", 3), p(5, "SLA Definitions"), r()(), n(6, "div", 4)(7, "button", 5), u("click", function() {
        return i.isFilterVisible = !i.isFilterVisible;
      }), g(8, "i"), n(9, "span"), p(10, "Filters"), r(), S(11, me, 2, 1, "span", 6), r(), g(12, "app-breadcrumb"), r()(), n(13, "div", 7)(14, "div", 8)(15, "div", 9)(16, "div", 10), g(17, "i", 11), r(), n(18, "div", 12)(19, "div", 13), p(20, "Total Definitions"), r(), n(21, "div", 14), p(22), r()()(), n(23, "div", 15)(24, "div", 10), g(25, "i", 16), r(), n(26, "div", 12)(27, "div", 13), p(28, "Active"), r(), n(29, "div", 14), p(30), r()()(), n(31, "div", 17)(32, "div", 10), g(33, "i", 18), r(), n(34, "div", 12)(35, "div", 13), p(36, "Inactive"), r(), n(37, "div", 14), p(38), r()()()()(), S(39, fe, 13, 17, "div", 19), n(40, "div", 20), S(41, ue, 1, 9, "app-tablev2", 21), r(), g(42, "p-confirmDialog", 22), r()), t & 2 && (o(7), j("active", i.isFilterVisible), o(), z(i.activeFilterCount > 0 ? "pi pi-filter-fill" : "pi pi-filter"), o(3), L(i.activeFilterCount > 0 ? 11 : -1), o(11), O(i.totalDefinitions), o(8), O(i.activeDefinitions), o(8), O(i.inactiveDefinitions), o(), L(i.isFilterVisible ? 39 : -1), o(2), f("ngIf", i.loadGrid));
    }, dependencies: [W, K, Q, Y, q, se, ae, te, X, ee, ce, re, ie, pe], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"], changeDetection: 0 });
  }
  return l;
})();
export { Ue as SlaDefinitionListComponent };
