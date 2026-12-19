import { a as se } from "./chunk-WZCLBDGX.js";
import "./chunk-YYR3NCR6.js";
import "./chunk-LBFPDPYE.js";
import { a as ce } from "./chunk-GIUKECF7.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { a as le } from "./chunk-CCLLOOEM.js";
import { Ib as ge, P as ie, Xa as de, Za as pe, _b as _e, db as me, eb as ue, ga as oe, ha as ae, pa as re, x as ne } from "./chunk-5S4GQOVQ.js";
import { i as te } from "./chunk-TUP6XBKB.js";
import { E as ee, c as J, h as Z, m as Q } from "./chunk-DHALEJER.js";
import { $b as g, Dc as y, Ec as w, Fa as _, Fc as S, G as N, Ga as h, H as z, Jb as x, Kc as X, M as U, Nb as p, O as I, Pb as j, Rb as q, Rd as K, Ub as v, Zb as i, _b as a, aa as H, da as B, dc as W, ea as b, f as P, ga as $, gc as c, ic as m, jd as Y, qb as r, r as V, rb as f, va as G, wc as s, xc as u, yc as E, zc as D } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
function ye(d, M) {
  if (d & 1 && (i(0, "span", 6), s(1), a()), d & 2) {
    let e = m();
    r(), u(e.activeFilterCount);
  }
}
function we(d, M) {
  if (d & 1) {
    let e = W();
    i(0, "div", 24)(1, "div", 39), s(2, "Filters"), a(), i(3, "div", 40)(4, "div", 41)(5, "app-input", 42), c("optionSelected", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("status", n));
    }), a(), i(6, "app-input", 43), c("optionSelected", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("priority", n));
    }), a(), i(7, "app-input", 44), c("optionSelected", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("slaType", n));
    }), a(), i(8, "app-input", 45), c("optionSelected", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("entityType", n));
    }), a()(), i(9, "div", 46)(10, "label", 47)(11, "p-checkbox", 48), c("ngModelChange", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("isAtRisk", n));
    }), a(), i(12, "span"), s(13, "At Risk Only"), a()(), i(14, "label", 47)(15, "p-checkbox", 48), c("ngModelChange", function(n) {
      _(e);
      let o = m();
      return h(o.onInlineFilterChange("isBreached", n));
    }), a(), i(16, "span"), s(17, "Breached Only"), a()()(), i(18, "div", 49)(19, "button", 50), c("click", function() {
      _(e);
      let n = m();
      return h(n.clearFilters());
    }), g(20, "i", 51), s(21, " Clear All Filters "), a()()()();
  }
  if (d & 2) {
    let e = m();
    r(5), p("dropdownData", e.getFilterOptions("status"))("ngModel", e.getFilterValue("status"))("hasLabel", true)("filterDropdown", true), r(), p("dropdownData", e.getFilterOptions("priority"))("ngModel", e.getFilterValue("priority"))("hasLabel", true)("filterDropdown", true), r(), p("dropdownData", e.getFilterOptions("slaType"))("ngModel", e.getFilterValue("slaType"))("hasLabel", true)("filterDropdown", true), r(), p("dropdownData", e.getFilterOptions("entityType"))("ngModel", e.getFilterValue("entityType"))("hasLabel", true)("filterDropdown", true), r(3), p("binary", true)("ngModel", e.filters.isAtRisk), r(4), p("binary", true)("ngModel", e.filters.isBreached), r(4), p("disabled", !e.hasActiveFilters);
  }
}
function Se(d, M) {
  if (d & 1 && (i(0, "small", 32), s(1), a()), d & 2) {
    let e = m();
    r(), u(e.reasonError);
  }
}
function Pe(d, M) {
  if (d & 1 && (i(0, "small", 32), s(1), a()), d & 2) {
    let e = m();
    r(), u(e.reasonError);
  }
}
var F = 5, he = [10, 25, 50, 100], Oe = 3e4, fe = 300, A = 10, R = 500, be = 70, Ce = 100, xe = 24, O = 60, tt = (() => {
  class d {
    slaTrackerService;
    router;
    cdr;
    sharedService;
    caseDetailsService;
    toast;
    aceActionBtnStyle = { height: "32px", border: "1px solid var(--primary-light-1, #3333ff)", background: "transparent", color: "var(--color-primary, #3333ff)", borderRadius: "999px", padding: "0 0.85rem", fontSize: "13px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", transition: "all 0.18s ease", whiteSpace: "nowrap" };
    slaInstancesTableHeader = [{ displayName: "Entity ID", property: "entityId", actualName: "entityId" }, { displayName: "Status", property: "status", actualName: "status" }, { displayName: "Entity Type", property: "entityType", actualName: "entityType" }, { displayName: "SLA Type", property: "slaType", actualName: "slaType" }, { displayName: "Priority", property: "priority", actualName: "priority" }, { displayName: "Target Date", property: "dueAt", actualName: "dueAt" }, { displayName: "Escalated", property: "isEscalated", actualName: "isEscalated" }, { displayName: "Remaining", property: "remainingMinutes", actualName: "remainingMinutes" }, { displayName: "Progress %", property: "percentageConsumed", actualName: "percentageConsumed" }, { displayName: "Action", property: "tblAction", actualName: "action" }];
    slaInstances = [];
    filteredDataSource = [];
    totalCount = 0;
    isLoading = false;
    error = null;
    showSearch = true;
    get totalInstances() {
      return this.slaInstances.length;
    }
    get activeInstances() {
      return this.slaInstances.filter((e) => e.status === "ACTIVE").length;
    }
    get atRiskInstances() {
      return this.slaInstances.filter((e) => e.status === "AT_RISK" || e.isAtRisk).length;
    }
    get breachedInstances() {
      return this.slaInstances.filter((e) => e.status === "BREACHED").length;
    }
    get pausedInstances() {
      return this.slaInstances.filter((e) => e.status === "PAUSED").length;
    }
    currentPage = 0;
    pageSize = F;
    pageSizeOptions = he;
    paginationOptions = he.map((e) => ({ label: e.toString(), value: e }));
    filters = {};
    filterSubject = new P();
    searchTerm = "";
    searchSubject = new P();
    isFilterVisible = false;
    sortField = "";
    sortOrder = 1;
    filterItems = [{ id: "status", label: "Status", type: "dropdown", value: [], options: [{ label: "Active", value: "ACTIVE" }, { label: "At Risk", value: "AT_RISK" }, { label: "Breached", value: "BREACHED" }, { label: "Paused", value: "PAUSED" }, { label: "Achieved", value: "ACHIEVED" }, { label: "Cancelled", value: "CANCELLED" }], placeholder: "Select statuses", multiple: true, showFilter: true, showClear: true, showSelectAll: true }, { id: "priority", label: "Priority", type: "dropdown", value: [], options: [{ label: "Critical", value: "CRITICAL" }, { label: "High", value: "HIGH" }, { label: "Medium", value: "MEDIUM" }, { label: "Low", value: "LOW" }, { label: "Standard", value: "STANDARD" }], placeholder: "Select priorities", multiple: true, showFilter: true, showClear: true, showSelectAll: true }, { id: "slaType", label: "SLA Type", type: "dropdown", value: [], options: [{ label: "Resolution Time", value: "RESOLUTION_TIME" }, { label: "Response Time", value: "RESPONSE_TIME" }], placeholder: "Select SLA types", multiple: true, showClear: true, showSelectAll: true }, { id: "entityType", label: "Entity Type", type: "dropdown", value: [], options: [{ label: "Case", value: "CASE" }, { label: "Task", value: "TASK" }, { label: "Inquiry", value: "INQUIRY" }], placeholder: "Select entity types", multiple: true, showClear: true, showSelectAll: true }, { id: "isAtRisk", label: "At Risk Only", type: "checkbox", value: false }, { id: "isBreached", label: "Breached Only", type: "checkbox", value: false }];
    get activeFilterCount() {
      let e = 0;
      return this.filterItems.forEach((t) => {
        Array.isArray(t.value) ? t.value.length > 0 && e++ : t.type === "checkbox" ? t.value === true && e++ : t.value !== null && t.value !== void 0 && t.value !== "" && e++;
      }), e;
    }
    get activeFiltersSummary() {
      if (this.activeFilterCount === 0) return "Filter and search";
      let e = [];
      return this.filterItems.forEach((t) => {
        Array.isArray(t.value) ? t.value.length > 0 && e.push(t.label) : t.type === "checkbox" ? t.value === true && e.push(t.label) : t.value !== null && t.value !== void 0 && t.value !== "" && e.push(t.label);
      }), "Filtered by: " + e.join(", ");
    }
    showPauseDialog = false;
    showResumeDialog = false;
    selectedInstance = null;
    actionReason = "";
    reasonError = "";
    PROGRESS_WARNING_THRESHOLD = be;
    PROGRESS_DANGER_THRESHOLD = Ce;
    MIN_REASON_LENGTH = A;
    MAX_REASON_LENGTH = R;
    destroy$ = new P();
    constructor(e, t, n, o, l, k) {
      this.slaTrackerService = e, this.router = t, this.cdr = n, this.sharedService = o, this.caseDetailsService = l, this.toast = k;
    }
    isExportVisible = false;
    exportType = [{ id: "EXCEL", name: "EXCEL" }, { id: "PDF", name: "PDF" }];
    orderBy = [{ id: "ASC", name: "Ascending" }, { id: "DESC", name: "Descending" }];
    exportFormDetails = { columns: [{ label: "Entity ID", key: "entityId", checked: true }, { label: "Entity Type", key: "entityType", checked: true }, { label: "SLA Type", key: "slaType", checked: true }, { label: "Priority", key: "priority", checked: true }, { label: "Status", key: "status", checked: true }, { label: "Target Date/Time", key: "dueAt", checked: true }, { label: "Escalated", key: "isEscalated", checked: true }, { label: "Remaining Time", key: "remainingMinutes", checked: true }, { label: "Progress", key: "percentageConsumed", checked: true }], exportType: "EXCEL", orderBy: "DESC", currentPageOnly: false, exportPage: "", noOfRecords: "" };
    saveFiltersToLocalStorage() {
      let e = [];
      Object.keys(this.filters).forEach((t) => {
        let n = this.filters[t];
        n != null && n !== "" && e.push({ [t]: n });
      }), this.searchTerm && (e.push({ entityId: this.searchTerm }), e.push({ searchTerm: this.searchTerm })), localStorage.setItem("sla_filters", JSON.stringify(e));
    }
    ngOnInit() {
      this.setupFilterDebounce(), this.setupSearchDebounce(), this.setupPolling(), this.loadData();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupFilterDebounce() {
      this.filterSubject.pipe(I(fe), b(this.destroy$)).subscribe(() => {
        this.currentPage = 0, this.loadData();
      });
    }
    setupSearchDebounce() {
      this.searchSubject.pipe(I(fe), b(this.destroy$)).subscribe((e) => {
        this.filters.searchTerm = e, this.currentPage = 0, this.loadData();
      });
    }
    setupPolling() {
      z(N(Oe).pipe(B(() => this.loadSLAInstances()))).pipe(b(this.destroy$)).subscribe();
    }
    loadData() {
      this.loadSLAInstances().subscribe();
    }
    loadSLAInstances() {
      return this.isLoading = true, this.sharedService.isLoading.next(true), this.error = null, this.cdr.markForCheck(), this.slaTrackerService.getAllSLAInstances(0, 1e3, {}).pipe($((e) => {
        e && (this.slaInstances = e.content || [], this.applyFilters()), this.isLoading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      }), U((e) => (this.error = "Failed to load SLA instances. Please try again.", this.isLoading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck(), console.error("Error loading SLA instances:", e), V(null))), H(1));
    }
    applyFilters() {
      let e = [...this.slaInstances];
      if (this.searchTerm) {
        let t = this.searchTerm.toLowerCase();
        e = e.filter((n) => n.entityId?.toLowerCase().includes(t) || n.slaType?.toLowerCase().includes(t) || n.status?.toLowerCase().includes(t));
      }
      this.filters.status && (e = e.filter((t) => t.status === this.filters.status)), this.filters.priority && (e = e.filter((t) => t.priority === this.filters.priority)), this.filters.slaType && (e = e.filter((t) => t.slaType === this.filters.slaType)), this.filters.entityType && (e = e.filter((t) => t.entityType === this.filters.entityType)), this.filters.isAtRisk !== void 0 && (e = e.filter((t) => t.isAtRisk === this.filters.isAtRisk)), this.filters.isBreached !== void 0 && (e = e.filter((t) => t.status === "BREACHED")), this.filteredDataSource = e, this.totalCount = e.length, this.cdr.markForCheck();
    }
    onPageChange(e) {
      this.currentPage = e.first !== void 0 && e.rows ? e.first / e.rows : 0, this.pageSize = e.rows || F, this.loadData();
    }
    onPaginationChange(e) {
      this.currentPage = (e.page || 1) - 1, this.pageSize = e.itemsPerPage || F, this.loadData(), this.cdr.markForCheck();
    }
    onSort(e) {
      this.sortField = e.field, this.sortOrder = e.order, this.loadData();
    }
    onSearch(e) {
      this.searchTerm = e, this.saveFiltersToLocalStorage(), this.searchSubject.next(e);
    }
    onSearchInput(e) {
      let t = e.target.value;
      this.searchTerm = t, this.saveFiltersToLocalStorage(), this.searchSubject.next(t);
    }
    onFilterChange() {
      this.filterSubject.next();
    }
    onFilterItemChange(e) {
      let { filterId: t, value: n } = e, o = this.filterItems.find((l) => l.id === t);
      switch (o && (o.value = n), this.filterItems = [...this.filterItems], t) {
        case "status":
          this.filters.status = Array.isArray(n) && n.length > 0 ? n[0] : void 0;
          break;
        case "priority":
          this.filters.priority = Array.isArray(n) && n.length > 0 ? n[0] : void 0;
          break;
        case "slaType":
          this.filters.slaType = Array.isArray(n) && n.length > 0 ? n[0] : void 0;
          break;
        case "entityType":
          this.filters.entityType = Array.isArray(n) && n.length > 0 ? n[0] : void 0;
          break;
        case "isAtRisk":
          this.filters.isAtRisk = n || void 0;
          break;
        case "isBreached":
          this.filters.isBreached = n || void 0;
          break;
      }
      this.filterSubject.next(), this.saveFiltersToLocalStorage(), this.cdr.markForCheck();
    }
    get hasActiveFilters() {
      let e = this.filterItems.some((t) => t.type === "checkbox" ? t.value === true : Array.isArray(t.value) ? t.value.length > 0 : t.value !== null && t.value !== void 0 && t.value !== "");
      return !!(this.searchTerm || e);
    }
    clearFilters() {
      this.filters = {}, this.searchTerm = "", this.currentPage = 0, this.filterItems.forEach((e) => {
        e.type === "checkbox" ? e.value = false : e.multiple ? e.value = [] : e.value = null;
      }), this.filterItems = [...this.filterItems], this.saveFiltersToLocalStorage(), this.loadData(), this.cdr.markForCheck();
    }
    getFilterOptions(e) {
      return this.filterItems.find((t) => t.id === e)?.options || [];
    }
    updateFilterValue(e, t) {
      let n = this.filterItems.find((o) => o.id === e);
      switch (n && (n.value = t), e) {
        case "status":
          this.filters.status = t;
          break;
        case "priority":
          this.filters.priority = t;
          break;
        case "slaType":
          this.filters.slaType = t;
          break;
        case "entityType":
          this.filters.entityType = t;
          break;
        case "isAtRisk":
          this.filters.isAtRisk = t;
          break;
        case "isBreached":
          this.filters.isBreached = t;
          break;
      }
      this.cdr.markForCheck();
    }
    getFilterValue(e) {
      let t = this.filterItems.find((n) => n.id === e);
      return t ? t.value : null;
    }
    onInlineFilterChange(e, t) {
      this.updateFilterValue(e, t), this.applyFilters(), this.cdr.markForCheck();
    }
    applyFilter() {
      this.saveFiltersToLocalStorage(), this.currentPage = 0, this.loadData();
    }
    onSortColumn(e) {
      this.sortField === e ? this.sortOrder = this.sortOrder === 1 ? -1 : 1 : (this.sortField = e, this.sortOrder = 1), this.loadData();
    }
    getSortIcon(e) {
      return this.sortField !== e ? "pi pi-sort-alt" : this.sortOrder === 1 ? "pi pi-sort-amount-up-alt" : "pi pi-sort-amount-down";
    }
    onRefresh() {
      this.loadData();
    }
    viewDetails(e) {
      this.router.navigate(["/sla", "instances", e.id]);
    }
    openPauseDialog(e) {
      this.selectedInstance = e, this.actionReason = "", this.reasonError = "", this.showPauseDialog = true, this.cdr.markForCheck();
    }
    openResumeDialog(e) {
      this.selectedInstance = e, this.actionReason = "", this.reasonError = "", this.showResumeDialog = true, this.cdr.markForCheck();
    }
    validateReason() {
      return !this.actionReason || this.actionReason.trim().length < A ? (this.reasonError = `Reason must be at least ${A} characters.`, false) : this.actionReason.length > R ? (this.reasonError = `Reason must not exceed ${R} characters.`, false) : (this.reasonError = "", true);
    }
    confirmPause() {
      if (!this.validateReason() || !this.selectedInstance) return;
      let e = { pausedBy: "current-user", reason: this.actionReason };
      this.sharedService.isLoading.next(true), this.slaTrackerService.pauseSLAInstance(this.selectedInstance.id, e).pipe(b(this.destroy$)).subscribe({ next: () => {
        this.showPauseDialog = false, this.sharedService.isLoading.next(false), this.toast.success("SLA instance paused successfully"), this.loadData();
      }, error: (t) => {
        this.reasonError = "Failed to pause SLA instance. Please try again.", this.sharedService.isLoading.next(false), this.toast.error("Failed to pause SLA instance", "Error"), console.error("Error pausing SLA:", t), this.cdr.markForCheck();
      } });
    }
    confirmResume() {
      if (!this.validateReason() || !this.selectedInstance) return;
      let e = { resumedBy: "current-user", reason: this.actionReason };
      this.sharedService.isLoading.next(true), this.slaTrackerService.resumeSLAInstance(this.selectedInstance.id, e).pipe(b(this.destroy$)).subscribe({ next: () => {
        this.showResumeDialog = false, this.sharedService.isLoading.next(false), this.toast.success("SLA instance resumed successfully"), this.loadData();
      }, error: (t) => {
        this.reasonError = "Failed to resume SLA instance. Please try again.", this.sharedService.isLoading.next(false), this.toast.error("Failed to resume SLA instance", "Error"), console.error("Error resuming SLA:", t), this.cdr.markForCheck();
      } });
    }
    getStatusSeverity(e) {
      return { ACTIVE: "success", AT_RISK: "warning", BREACHED: "danger", PAUSED: "secondary", ACHIEVED: "info", CANCELLED: "contrast" }[e] || "secondary";
    }
    getPrioritySeverity(e) {
      return { CRITICAL: "warning", HIGH: "danger", MEDIUM: "info", LOW: "success" }[e] || "secondary";
    }
    getProgressSeverity(e) {
      return e >= Ce ? "danger" : e >= be ? "warning" : "success";
    }
    formatRemainingTime(e) {
      return e < 0 ? `Overdue by ${this.formatDuration(Math.abs(e))}` : this.formatDuration(e);
    }
    formatDuration(e) {
      let t = Math.floor(e / (xe * O)), n = Math.floor(e % (xe * O) / O), o = Math.floor(e % O), l = [];
      return t > 0 && l.push(`${t}d`), n > 0 && l.push(`${n}h`), (o > 0 || l.length === 0) && l.push(`${o}m`), l.join(" ");
    }
    canPause(e) {
      return e.status === "ACTIVE" && !e.isPaused;
    }
    canResume(e) {
      return e.isPaused;
    }
    updateFormData(e, t, n) {
      n !== void 0 ? this.exportFormDetails.columns[n].checked = e : (this.exportFormDetails[t] = e, t === "currentPageOnly" && e ? (this.exportFormDetails.exportPage = this.currentPage + 1, this.exportFormDetails.noOfRecords = this.pageSize) : t === "currentPageOnly" && !e && (this.exportFormDetails.exportPage = "", this.exportFormDetails.noOfRecords = "")), this.cdr.markForCheck();
    }
    exportToExcel() {
      this.isExportVisible = true, this.cdr.markForCheck();
    }
    exportData() {
      let e = this.exportFormDetails.columns.filter((o) => o.checked).map((o) => o.key);
      if (e.length === 0) {
        this.toast.warning("No column selected to export");
        return;
      }
      if (this.filteredDataSource.length === 0) {
        this.toast.warning("No records to export");
        return;
      }
      let t = JSON.parse(localStorage.getItem("sla_filters") || "[]"), n = { neededColumns: e, orderBy: this.exportFormDetails.orderBy, page: this.exportFormDetails.exportPage ? Number(this.exportFormDetails.exportPage) : "all", noOfRecords: this.exportFormDetails.noOfRecords ? Number(this.exportFormDetails.noOfRecords) : "all" };
      if (this.searchTerm) {
        let o = this.filteredDataSource.map((l) => l.id);
        n.ids = o;
      } else n.filter = t;
      this.sharedService.isLoading.next(true), this.caseDetailsService.getExportData(n, "SLA_INSTANCE", this.exportFormDetails.exportType).subscribe({ next: (o) => {
        this.isExportVisible = false;
        let l = this.exportFormDetails.exportType === "EXCEL" ? "sla_instances.xlsx" : `sla_instances.${this.exportFormDetails.exportType.toLowerCase()}`;
        this.downloadFile(o.body, o.headers, l), this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      }, error: (o) => {
        console.error("Export failed:", o), this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      } });
    }
    downloadFile(e, t, n) {
      let o = n, l = t.get("content-disposition");
      if (l) {
        let T = l.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        T != null && T[1] && (o = T[1].replace(/['"]/g, ""));
      }
      let k = t.get("content-type") ?? "application/octet-stream", ve = new Blob([e], { type: k }), L = window.URL.createObjectURL(ve), C = document.createElement("a");
      C.href = L, C.download = o, document.body.appendChild(C), C.click(), document.body.removeChild(C), window.URL.revokeObjectURL(L);
    }
    getSLAStatusValue(e) {
      return { ACTIVE: "active", BREACHED: "breached", PAUSED: "paused", ACHIEVED: "achieved" }[e] || "active";
    }
    getPriorityStatusValue(e) {
      return { CRITICAL: "critical", HIGH: "high", MEDIUM: "medium", LOW: "low" }[e] || "low";
    }
    getActionMenuItems(e) {
      let t = [{ label: "View Details", icon: "pi pi-eye", command: () => this.viewDetails(e) }];
      return this.canPause(e) && t.push({ label: "Pause SLA", icon: "pi pi-pause", command: () => this.openPauseDialog(e) }), this.canResume(e) && t.push({ label: "Resume SLA", icon: "pi pi-play", command: () => this.openResumeDialog(e) }), t;
    }
    getPriorityBadgeClass(e) {
      let t = e?.toUpperCase();
      return t === "CRITICAL" || t === "HIGH" ? "badge-red" : t === "MEDIUM" ? "badge-yellow" : "badge-green";
    }
    getSlaStatusBadgeClass(e) {
      let t = e?.toUpperCase();
      return t === "BREACHED" || t === "AT_RISK" ? "badge-red" : t === "ACTIVE" || t === "ACHIEVED" ? "badge-green" : t === "PAUSED" ? "badge-yellow" : "badge-blue-light";
    }
    getStatusIcon(e) {
      let t = e?.toUpperCase();
      return t === "BREACHED" ? "pi pi-times-circle" : t === "AT_RISK" ? "pi pi-exclamation-triangle" : t === "ACTIVE" || t === "ACHIEVED" ? "pi pi-check-circle" : t === "PAUSED" ? "pi pi-pause-circle" : t === "CRITICAL" ? "pi pi-exclamation-circle" : "";
    }
    static \u0275fac = function(t) {
      return new (t || d)(f(le), f(te), f(Y), f(de), f(pe), f(ne));
    };
    static \u0275cmp = G({ type: d, selectors: [["app-sla-list"]], standalone: true, features: [X], decls: 90, vars: 46, consts: [[1, "sla-list-container", "ace-list-page"], [1, "sla-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "sla-list-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "filter-badge-inline"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "pi pi-refresh", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-list"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "pi", "pi-play-circle"], [1, "metric-card", "metric-at-risk"], [1, "pi", "pi-exclamation-triangle"], [1, "metric-card", "metric-breached"], [1, "pi", "pi-times-circle"], [1, "metric-card", "metric-paused"], [1, "pi", "pi-pause-circle"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["tblToolbar", "v", 3, "onViewClick", "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], [3, "visibleChange", "visible", "title", "size", "showFooter", "showDefaultFooter"], ["body", "", 1, "dialog-content"], [1, "mb-3"], [1, "text-primary"], [1, "mb-2"], ["placeholder", "Enter reason for pausing...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "error-text", "text-danger", "d-block", "mt-1"], [1, "char-count", "mt-2", "text-muted", "small", "text-end"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2"], ["buttonType", "button", "buttonText", "Cancel", "severity", "secondary", 3, "btnClick"], ["buttonType", "button", "buttonText", "Pause SLA", "btnIcon", "pi pi-pause", "severity", "danger", 3, "btnClick", "disabled"], ["placeholder", "Enter reason for resuming...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], ["buttonType", "button", "buttonText", "Resume SLA", "btnIcon", "pi pi-play", "severity", "success", 3, "btnClick", "disabled"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Status", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Priority", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "SLA Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Entity Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], [1, "ace-filter-toggles"], [1, "ace-check-label"], [3, "ngModelChange", "binary", "ngModel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"]], template: function(t, n) {
      t & 1 && (i(0, "div", 0), g(1, "app-sla-navigation"), i(2, "div", 1)(3, "div", 2)(4, "span", 3), s(5, "SLA Instances"), a()(), i(6, "div", 4)(7, "button", 5), c("click", function() {
        return n.isFilterVisible = !n.isFilterVisible;
      }), g(8, "i"), i(9, "span"), s(10, "Filters"), a(), x(11, ye, 2, 1, "span", 6), a(), i(12, "app-button", 7), c("btnClick", function() {
        return n.onRefresh();
      }), a(), g(13, "app-breadcrumb"), a()(), i(14, "div", 8)(15, "div", 9)(16, "div", 10)(17, "div", 11), g(18, "i", 12), a(), i(19, "div", 13)(20, "div", 14), s(21, "Total Instances"), a(), i(22, "div", 15), s(23), a()()(), i(24, "div", 16)(25, "div", 11), g(26, "i", 17), a(), i(27, "div", 13)(28, "div", 14), s(29, "Active"), a(), i(30, "div", 15), s(31), a()()(), i(32, "div", 18)(33, "div", 11), g(34, "i", 19), a(), i(35, "div", 13)(36, "div", 14), s(37, "At Risk"), a(), i(38, "div", 15), s(39), a()()(), i(40, "div", 20)(41, "div", 11), g(42, "i", 21), a(), i(43, "div", 13)(44, "div", 14), s(45, "Breached"), a(), i(46, "div", 15), s(47), a()()(), i(48, "div", 22)(49, "div", 11), g(50, "i", 23), a(), i(51, "div", 13)(52, "div", 14), s(53, "Paused"), a(), i(54, "div", 15), s(55), a()()()()(), x(56, we, 22, 21, "div", 24), i(57, "app-tablev2", 25), c("onViewClick", function(l) {
        return n.viewDetails(l);
      }), a()(), i(58, "app-ui-modal", 26), S("visibleChange", function(l) {
        return w(n.showPauseDialog, l) || (n.showPauseDialog = l), l;
      }), i(59, "div", 27)(60, "p", 28), s(61, "You are about to pause SLA instance: "), i(62, "strong", 29), s(63), a()(), i(64, "p", 30), s(65), a(), i(66, "textarea", 31), S("ngModelChange", function(l) {
        return w(n.actionReason, l) || (n.actionReason = l), l;
      }), c("input", function() {
        return n.validateReason();
      }), s(67, "        "), a(), x(68, Se, 2, 1, "small", 32), i(69, "div", 33), s(70), a()(), i(71, "div", 34)(72, "app-button", 35), c("btnClick", function() {
        return n.showPauseDialog = false;
      }), a(), i(73, "app-button", 36), c("btnClick", function() {
        return n.confirmPause();
      }), a()()(), i(74, "app-ui-modal", 26), S("visibleChange", function(l) {
        return w(n.showResumeDialog, l) || (n.showResumeDialog = l), l;
      }), i(75, "div", 27)(76, "p", 28), s(77, "You are about to resume SLA instance: "), i(78, "strong", 29), s(79), a()(), i(80, "p", 30), s(81), a(), i(82, "textarea", 37), S("ngModelChange", function(l) {
        return w(n.actionReason, l) || (n.actionReason = l), l;
      }), c("input", function() {
        return n.validateReason();
      }), s(83, "        "), a(), x(84, Pe, 2, 1, "small", 32), i(85, "div", 33), s(86), a()(), i(87, "div", 34)(88, "app-button", 35), c("btnClick", function() {
        return n.showResumeDialog = false;
      }), a(), i(89, "app-button", 38), c("btnClick", function() {
        return n.confirmResume();
      }), a()()()), t & 2 && (r(7), j("active", n.isFilterVisible), r(), q(n.activeFilterCount > 0 ? "pi pi-filter-fill" : "pi pi-filter"), r(3), v(n.activeFilterCount > 0 ? 11 : -1), r(), p("buttonCustomStyle", n.aceActionBtnStyle), r(11), u(n.totalInstances), r(8), u(n.activeInstances), r(8), u(n.atRiskInstances), r(8), u(n.breachedInstances), r(8), u(n.pausedInstances), r(), v(n.isFilterVisible ? 56 : -1), r(), p("tblData", n.filteredDataSource)("tblHeader", n.slaInstancesTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", n.pageSize), r(), y("visible", n.showPauseDialog), p("title", "Pause SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false), r(5), u(n.selectedInstance == null ? null : n.selectedInstance.entityId), r(2), E("Please provide a reason for pausing this SLA (minimum ", n.MIN_REASON_LENGTH, " characters): "), r(), y("ngModel", n.actionReason), p("rows", 4)("maxLength", n.MAX_REASON_LENGTH), r(2), v(n.reasonError ? 68 : -1), r(2), D(" ", n.actionReason.length, " / ", n.MAX_REASON_LENGTH, " characters "), r(3), p("disabled", !n.actionReason || n.actionReason.length < n.MIN_REASON_LENGTH), r(), y("visible", n.showResumeDialog), p("title", "Resume SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false), r(5), u(n.selectedInstance == null ? null : n.selectedInstance.entityId), r(2), E("Please provide a reason for resuming this SLA (minimum ", n.MIN_REASON_LENGTH, " characters): "), r(), y("ngModel", n.actionReason), p("rows", 4)("maxLength", n.MAX_REASON_LENGTH), r(2), v(n.reasonError ? 84 : -1), r(2), D(" ", n.actionReason.length, " / ", n.MAX_REASON_LENGTH, " characters "), r(3), p("disabled", !n.actionReason || n.actionReason.length < n.MIN_REASON_LENGTH));
    }, dependencies: [K, ee, J, Z, Q, me, ue, _e, se, ce, re, ae, oe, ie, ge], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}@media (max-width: 1200px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-at-risk[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.metric-at-risk[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.metric-card.metric-breached[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.metric-breached[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.metric-paused[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-paused[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}.dialog-content[_ngcontent-%COMP%]   textarea.no-resize[_ngcontent-%COMP%]{resize:none}.dialog-content[_ngcontent-%COMP%]   .char-count[_ngcontent-%COMP%], .dialog-content[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%]{font-size:.8rem}"], changeDetection: 0 });
  }
  return d;
})();
export { tt as SlaListComponent };
