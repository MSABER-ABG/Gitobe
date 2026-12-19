import { a as g, b as _ } from "./chunk-D36NLVQR.js";
import { a as $ } from "./chunk-UODBWI2I.js";
import { a as G } from "./chunk-GIUKECF7.js";
import { a as W } from "./chunk-QD3HALKH.js";
import { a as U } from "./chunk-HSK2FYVO.js";
import { Ib as q, _b as J, db as Y, eb as K } from "./chunk-5S4GQOVQ.js";
import { i as H } from "./chunk-TUP6XBKB.js";
import { E as B } from "./chunk-DHALEJER.js";
import { $b as d, Dc as I, Ec as R, Fa as h, Fc as A, G as F, Ga as f, H as N, Jb as T, Kc as V, M as x, Nb as s, Pb as L, Rd as j, Ub as b, Zb as n, _b as a, ca as k, da as D, dc as S, ea as M, f as v, ga as w, gc as p, ic as m, jd as z, qb as r, r as O, rb as y, va as E, wc as c, xc as u } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
function Q(l, C) {
  if (l & 1) {
    let t = S();
    n(0, "div", 23)(1, "div", 28), c(2, "Filters"), a(), n(3, "div", 29)(4, "div", 30)(5, "app-input", 31), p("optionSelected", function(e) {
      h(t);
      let o = m();
      return f(o.onChannelFilterChange(e));
    }), a(), n(6, "app-input", 32), p("optionSelected", function(e) {
      h(t);
      let o = m();
      return f(o.onStatusFilterChange(e));
    }), a(), n(7, "app-input", 33), p("dateSelected", function(e) {
      h(t);
      let o = m();
      return f(o.onFromDateChange(e));
    }), a(), n(8, "app-input", 34), p("dateSelected", function(e) {
      h(t);
      let o = m();
      return f(o.onToDateChange(e));
    }), a()(), n(9, "div", 35)(10, "button", 36), p("click", function() {
      h(t);
      let e = m();
      return f(e.clearAllFilters());
    }), d(11, "i", 37), c(12, " Clear All Filters "), a()()()();
  }
  if (l & 2) {
    let t = m();
    r(5), s("hasLabel", true)("dropdownData", t.channelOptions), r(), s("hasLabel", true)("dropdownData", t.statusOptions), r(), s("hasLabel", true), r(), s("hasLabel", true), r(2), s("disabled", !t.channelFilter.length && !t.statusFilter.length && !t.fromDateFilter && !t.toDateFilter);
  }
}
function X(l, C) {
  l & 1 && d(0, "app-ui-loading");
}
function Z(l, C) {
  if (l & 1) {
    let t = S();
    n(0, "app-ui-empty-state", 38), p("action", function() {
      h(t);
      let e = m();
      return f(e.refresh());
    }), a();
  }
  if (l & 2) {
    let t = m();
    s("description", t.error);
  }
}
function tt(l, C) {
  l & 1 && d(0, "app-ui-empty-state", 25);
}
function et(l, C) {
  if (l & 1 && d(0, "app-tablev2", 26), l & 2) {
    let t = m();
    s("tblData", t.filteredNotifications)("tblHeader", t.notificationTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", t.pageSize);
  }
}
var ht = (() => {
  class l {
    notificationService;
    router;
    cdr;
    aceActionBtnStyle = { height: "32px", border: "1px solid var(--primary-light-1, #3333ff)", background: "transparent", color: "var(--color-primary, #3333ff)", borderRadius: "999px", padding: "0 0.85rem", fontSize: "13px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", transition: "all 0.18s ease", whiteSpace: "nowrap" };
    POLLING_INTERVAL_MS = 6e4;
    notifications = [];
    filteredNotifications = [];
    paginatedNotifications = [];
    totalRecords = 0;
    loading = false;
    error = null;
    currentPage = 1;
    pageSize = 10;
    notificationTableHeader = [{ displayName: "Entity ID", property: "entityId", actualName: "entityId" }, { displayName: "Type", property: "serviceType", actualName: "serviceType" }, { displayName: "Channel", property: "channel", actualName: "channel" }, { displayName: "Status", property: "notificationStatus", actualName: "notificationStatus" }, { displayName: "Sent At", property: "sentDate", actualName: "sentDate" }, { displayName: "Recipient", property: "toUser", actualName: "toUser" }, { displayName: "Action", property: "tblAction", actualName: "action" }];
    get totalNotifications() {
      return this.notifications.length;
    }
    get sentNotifications() {
      return this.notifications.filter((t) => t.notificationStatus === g.SENT || t.status === "SENT").length;
    }
    get failedNotifications() {
      return this.notifications.filter((t) => t.notificationStatus === g.FAILED || t.status === "FAILED").length;
    }
    get pendingNotifications() {
      return this.notifications.filter((t) => t.notificationStatus === g.PENDING || t.status === "PENDING").length;
    }
    showFilters = false;
    entityIdFilter = [];
    channelFilter = [];
    statusFilter = [];
    fromDateFilter = null;
    toDateFilter = null;
    channelOptions = [{ label: "Email", value: "EMAIL" }, { label: "In-App", value: "IN_APP" }, { label: "SMS", value: "SMS" }, { label: "Webhook", value: "WEBHOOK" }];
    statusOptions = [{ label: "Sent", value: "SENT" }, { label: "Failed", value: "FAILED" }, { label: "Pending", value: "PENDING" }, { label: "Retry", value: "RETRY" }];
    showRetryDialog = false;
    retryInProgress = false;
    notificationToRetry = null;
    destroy$ = new v();
    refresh$ = new v();
    constructor(t, i, e) {
      this.notificationService = t, this.router = i, this.cdr = e;
    }
    ngOnInit() {
      this.setupPolling();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupPolling() {
      N(this.refresh$.pipe(k(null)), F(this.POLLING_INTERVAL_MS)).pipe(D(() => this.loadNotifications()), M(this.destroy$)).subscribe();
    }
    loadNotifications() {
      return this.loading = true, this.cdr.markForCheck(), this.notificationService.getAllNotificationHistory({}).pipe(w((t) => {
        this.notifications = t, this.applyFilters(), this.loading = false, this.cdr.markForCheck();
      }), x(() => (this.error = "Failed to load notifications", this.loading = false, this.cdr.markForCheck(), O([]))));
    }
    applyFilters() {
      let t = [...this.notifications];
      if (this.channelFilter.length > 0 && (t = t.filter((i) => this.channelFilter.includes(i.channel))), this.statusFilter.length > 0 && (t = t.filter((i) => this.statusFilter.includes(i.notificationStatus))), this.fromDateFilter) {
        let i = new Date(this.fromDateFilter);
        t = t.filter((e) => {
          let o = e.sentDate || e.createdDate;
          return o && new Date(o) >= i;
        });
      }
      if (this.toDateFilter) {
        let i = new Date(this.toDateFilter);
        i.setHours(23, 59, 59), t = t.filter((e) => {
          let o = e.sentDate || e.createdDate;
          return o && new Date(o) <= i;
        });
      }
      this.filteredNotifications = t, this.totalRecords = t.length, this.currentPage = 1, this.updatePagination();
    }
    updatePagination() {
      let t = (this.currentPage - 1) * this.pageSize, i = t + this.pageSize;
      this.paginatedNotifications = this.filteredNotifications.slice(t, i);
    }
    onFilterChange(t) {
      t.filterId === "channel" && (this.channelFilter = t.value || []), t.filterId === "status" && (this.statusFilter = t.value || []), t.filterId === "fromDate" && (this.fromDateFilter = t.value ? new Date(t.value) : null), t.filterId === "toDate" && (this.toDateFilter = t.value ? new Date(t.value) : null), t.channel !== void 0 && (this.channelFilter = t.channel), t.status !== void 0 && (this.statusFilter = t.status), this.applyFilters();
    }
    refresh() {
      this.refresh$.next();
    }
    onPageChange(t) {
      this.currentPage = t.page, this.pageSize = t.itemsPerPage, this.updatePagination(), this.cdr.markForCheck();
    }
    viewDetail(t) {
      this.router.navigate(["/main/sla/notifications", t.id]);
    }
    confirmRetry(t) {
      this.notificationToRetry = t, this.showRetryDialog = true;
    }
    doRetry() {
      this.notificationToRetry && (this.retryInProgress = true, this.notificationService.retryNotification(this.notificationToRetry.id).pipe(w(() => {
        this.retryInProgress = false, this.showRetryDialog = false, this.notificationToRetry = null, this.refresh();
      }), x(() => (this.retryInProgress = false, O(null))), M(this.destroy$)).subscribe());
    }
    cancelRetry() {
      this.showRetryDialog = false, this.notificationToRetry = null;
    }
    onChannelFilterChange(t) {
      this.channelFilter = Array.isArray(t) ? t.map((i) => i.value ?? i) : [], this.applyFilters(), this.cdr.markForCheck();
    }
    onStatusFilterChange(t) {
      this.statusFilter = Array.isArray(t) ? t.map((i) => i.value ?? i) : [], this.applyFilters(), this.cdr.markForCheck();
    }
    onFromDateChange(t) {
      this.fromDateFilter = t ? new Date(t) : null, this.applyFilters(), this.cdr.markForCheck();
    }
    onToDateChange(t) {
      this.toDateFilter = t ? new Date(t) : null, this.applyFilters(), this.cdr.markForCheck();
    }
    clearAllFilters() {
      this.channelFilter = [], this.statusFilter = [], this.fromDateFilter = null, this.toDateFilter = null, this.applyFilters(), this.cdr.markForCheck();
    }
    exportToExcel() {
    }
    getActionMenuItems(t) {
      let i = [{ label: "View", icon: "pi pi-eye", command: () => this.viewDetail(t) }];
      return t.notificationStatus === g.FAILED && i.push({ label: "Retry", icon: "pi pi-refresh", command: () => this.confirmRetry(t) }), i;
    }
    getBadgeVariant(t) {
      switch (t) {
        case g.SENT:
          return "solid";
        case g.FAILED:
          return "solid";
        default:
          return "outlined";
      }
    }
    getStatusValue(t) {
      switch (t) {
        case g.SENT:
          return "success";
        case g.FAILED:
          return "danger";
        case g.PENDING:
          return "warning";
        default:
          return "info";
      }
    }
    getChannelIcon(t) {
      switch (t) {
        case _.EMAIL:
          return "pi pi-envelope";
        case _.IN_APP:
          return "pi pi-bell";
        case _.SMS:
          return "pi pi-mobile";
        case _.WEBHOOK:
          return "pi pi-globe";
        default:
          return "pi pi-info-circle";
      }
    }
    formatDate(t) {
      return t ? new Date(t).toLocaleString() : "N/A";
    }
    static \u0275fac = function(i) {
      return new (i || l)(y($), y(H), y(z));
    };
    static \u0275cmp = E({ type: l, selectors: [["app-notification-list"]], standalone: true, features: [V], decls: 58, vars: 17, consts: [[1, "notification-list-container", "ace-list-page"], [1, "notification-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "notification-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "pi", "pi-sliders-h"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "pi pi-refresh", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Export", "btnIcon", "pi pi-download", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-bell"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-sent"], [1, "pi", "pi-check-circle"], [1, "metric-card", "metric-failed"], [1, "pi", "pi-times-circle"], [1, "metric-card", "metric-pending"], [1, "pi", "pi-clock"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "description"], ["icon", "pi pi-bell", "title", "No Notifications", "description", "No notification history found."], ["tblToolbar", "v", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], ["title", "Confirm Retry", "primaryButtonLabel", "Retry", "primaryButtonVariant", "primary", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputLabel", "Channel", "inputType", "multidropdown", "inputPlaceholder", "Select channels", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputLabel", "Status", "inputType", "multidropdown", "inputPlaceholder", "Select statuses", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputLabel", "From Date", "inputType", "date", 3, "dateSelected", "hasLabel"], ["inputLabel", "To Date", "inputType", "date", 3, "dateSelected", "hasLabel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"]], template: function(i, e) {
      i & 1 && (n(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), c(4, "Notification History"), a()(), n(5, "div", 4)(6, "button", 5), p("click", function() {
        return e.showFilters = !e.showFilters;
      }), d(7, "i", 6), n(8, "span"), c(9), a()(), n(10, "app-button", 7), p("btnClick", function() {
        return e.refresh();
      }), a(), n(11, "app-button", 8), p("btnClick", function() {
        return e.exportToExcel();
      }), a(), d(12, "app-breadcrumb"), a()(), n(13, "div", 9)(14, "div", 10)(15, "div", 11)(16, "div", 12), d(17, "i", 13), a(), n(18, "div", 14)(19, "div", 15), c(20, "Total"), a(), n(21, "div", 16), c(22), a()()(), n(23, "div", 17)(24, "div", 12), d(25, "i", 18), a(), n(26, "div", 14)(27, "div", 15), c(28, "Sent"), a(), n(29, "div", 16), c(30), a()()(), n(31, "div", 19)(32, "div", 12), d(33, "i", 20), a(), n(34, "div", 14)(35, "div", 15), c(36, "Failed"), a(), n(37, "div", 16), c(38), a()()(), n(39, "div", 21)(40, "div", 12), d(41, "i", 22), a(), n(42, "div", 14)(43, "div", 15), c(44, "Pending"), a(), n(45, "div", 16), c(46), a()()()()(), T(47, Q, 13, 7, "div", 23)(48, X, 1, 0, "app-ui-loading")(49, Z, 1, 1, "app-ui-empty-state", 24)(50, tt, 1, 0, "app-ui-empty-state", 25)(51, et, 1, 6, "app-tablev2", 26), n(52, "app-ui-modal", 27), A("visibleChange", function(P) {
        return R(e.showRetryDialog, P) || (e.showRetryDialog = P), P;
      }), p("primaryAction", function() {
        return e.doRetry();
      })("secondaryAction", function() {
        return e.cancelRetry();
      }), n(53, "p"), c(54, "Are you sure you want to retry notification for Entity "), n(55, "strong"), c(56), a(), c(57, "? "), a()()()), i & 2 && (r(6), L("active", e.showFilters), r(3), u(e.showFilters ? "Hide Filters" : "Filters"), r(), s("buttonCustomStyle", e.aceActionBtnStyle), r(), s("buttonCustomStyle", e.aceActionBtnStyle), r(11), u(e.totalNotifications), r(8), u(e.sentNotifications), r(8), u(e.failedNotifications), r(8), u(e.pendingNotifications), r(), b(e.showFilters ? 47 : -1), r(), b(e.loading ? 48 : -1), r(), b(e.error && !e.loading ? 49 : -1), r(), b(!e.loading && !e.error && e.filteredNotifications.length === 0 ? 50 : -1), r(), b(!e.loading && !e.error && e.filteredNotifications.length > 0 ? 51 : -1), r(), I("visible", e.showRetryDialog), s("showFooter", true), r(4), u(e.notificationToRetry == null ? null : e.notificationToRetry.entityId));
    }, dependencies: [j, B, Y, K, q, J, U, W, G], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-sent[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-sent[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-failed[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.metric-failed[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.metric-pending[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.metric-pending[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}"], changeDetection: 0 });
  }
  return l;
})();
export { ht as NotificationListComponent };
