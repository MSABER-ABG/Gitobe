import {
  NotificationChannel,
  NotificationStatus
} from "./chunk-LXP3BGZX.js";
import {
  NotificationService
} from "./chunk-SWUYTUQC.js";
import {
  ExportService
} from "./chunk-YTSDGMMK.js";
import {
  UiModalComponent
} from "./chunk-OMHNQGXK.js";
import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  AceNotificationService,
  BreadcrumbComponent,
  ButtonComponent,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  FormsModule,
  InputComponent,
  Router,
  Subject,
  Tablev2Component,
  catchError,
  interval,
  merge,
  of,
  setClassMetadata,
  startWith,
  switchMap,
  takeUntil,
  tap,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
function NotificationListComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 28);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 29)(4, "div", 30)(5, "app-input", 31);
    \u0275\u0275listener("optionSelected", function NotificationListComponent_Conditional_47_Template_app_input_optionSelected_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onChannelFilterChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 32);
    \u0275\u0275listener("optionSelected", function NotificationListComponent_Conditional_47_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-input", 33);
    \u0275\u0275listener("dateSelected", function NotificationListComponent_Conditional_47_Template_app_input_dateSelected_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFromDateChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-input", 34);
    \u0275\u0275listener("dateSelected", function NotificationListComponent_Conditional_47_Template_app_input_dateSelected_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToDateChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 35)(10, "button", 36);
    \u0275\u0275listener("click", function NotificationListComponent_Conditional_47_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAllFilters());
    });
    \u0275\u0275element(11, "i", 37);
    \u0275\u0275text(12, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.channelOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.statusOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.channelFilter.length && !ctx_r1.statusFilter.length && !ctx_r1.fromDateFilter && !ctx_r1.toDateFilter);
  }
}
function NotificationListComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading");
  }
}
function NotificationListComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-empty-state", 38);
    \u0275\u0275listener("action", function NotificationListComponent_Conditional_49_Template_app_ui_empty_state_action_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.refresh());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("description", ctx_r1.error);
  }
}
function NotificationListComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-empty-state", 25);
  }
}
function NotificationListComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-tablev2", 26);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tblData", ctx_r1.filteredNotifications)("tblHeader", ctx_r1.notificationTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", ctx_r1.pageSize);
  }
}
var NotificationListComponent = class _NotificationListComponent {
  notificationService;
  exportService;
  toastr;
  router;
  cdr;
  aceActionBtnStyle = {
    height: "32px",
    border: "1px solid var(--primary-light-1, #3333ff)",
    background: "transparent",
    color: "var(--color-primary, #3333ff)",
    borderRadius: "999px",
    padding: "0 0.85rem",
    fontSize: "13px",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    cursor: "pointer",
    transition: "all 0.18s ease",
    whiteSpace: "nowrap"
  };
  POLLING_INTERVAL_MS = 6e4;
  notifications = [];
  filteredNotifications = [];
  paginatedNotifications = [];
  totalRecords = 0;
  loading = false;
  error = null;
  currentPage = 1;
  pageSize = 10;
  notificationTableHeader = [{
    displayName: "Entity ID",
    property: "entityId",
    actualName: "entityId"
  }, {
    displayName: "Type",
    property: "serviceType",
    actualName: "serviceType"
  }, {
    displayName: "Channel",
    property: "channel",
    actualName: "channel"
  }, {
    displayName: "Status",
    property: "notificationStatus",
    actualName: "notificationStatus"
  }, {
    displayName: "Sent At",
    property: "sentDate",
    actualName: "sentDate"
  }, {
    displayName: "Recipient",
    property: "toUser",
    actualName: "toUser"
  }, {
    displayName: "Action",
    property: "tblAction",
    actualName: "action"
  }];
  get totalNotifications() {
    return this.notifications.length;
  }
  get sentNotifications() {
    return this.notifications.filter((n) => n.notificationStatus === NotificationStatus.SENT || n.status === "SENT").length;
  }
  get failedNotifications() {
    return this.notifications.filter((n) => n.notificationStatus === NotificationStatus.FAILED || n.status === "FAILED").length;
  }
  get pendingNotifications() {
    return this.notifications.filter((n) => n.notificationStatus === NotificationStatus.PENDING || n.status === "PENDING").length;
  }
  showFilters = false;
  // Filters
  entityIdFilter = [];
  channelFilter = [];
  statusFilter = [];
  fromDateFilter = null;
  toDateFilter = null;
  channelOptions = [{
    label: "Email",
    value: "EMAIL"
  }, {
    label: "In-App",
    value: "IN_APP"
  }, {
    label: "SMS",
    value: "SMS"
  }, {
    label: "Webhook",
    value: "WEBHOOK"
  }];
  statusOptions = [{
    label: "Sent",
    value: "SENT"
  }, {
    label: "Failed",
    value: "FAILED"
  }, {
    label: "Pending",
    value: "PENDING"
  }, {
    label: "Retry",
    value: "RETRY"
  }];
  // Retry
  showRetryDialog = false;
  retryInProgress = false;
  notificationToRetry = null;
  destroy$ = new Subject();
  refresh$ = new Subject();
  constructor(notificationService, exportService, toastr, router, cdr) {
    this.notificationService = notificationService;
    this.exportService = exportService;
    this.toastr = toastr;
    this.router = router;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.setupPolling();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupPolling() {
    merge(this.refresh$.pipe(startWith(null)), interval(this.POLLING_INTERVAL_MS)).pipe(switchMap(() => this.loadNotifications()), takeUntil(this.destroy$)).subscribe();
  }
  loadNotifications() {
    this.loading = true;
    this.cdr.markForCheck();
    return this.notificationService.getAllNotificationHistory({}).pipe(tap((notifications) => {
      this.notifications = notifications;
      this.applyFilters();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load notifications";
      this.loading = false;
      this.cdr.markForCheck();
      return of([]);
    }));
  }
  applyFilters() {
    let filtered = [...this.notifications];
    if (this.channelFilter.length > 0) {
      filtered = filtered.filter((n) => this.channelFilter.includes(n.channel));
    }
    if (this.statusFilter.length > 0) {
      filtered = filtered.filter((n) => this.statusFilter.includes(n.notificationStatus));
    }
    if (this.fromDateFilter) {
      const from = new Date(this.fromDateFilter);
      filtered = filtered.filter((n) => {
        const d = n.sentDate || n.createdDate;
        return d && new Date(d) >= from;
      });
    }
    if (this.toDateFilter) {
      const to = new Date(this.toDateFilter);
      to.setHours(23, 59, 59);
      filtered = filtered.filter((n) => {
        const d = n.sentDate || n.createdDate;
        return d && new Date(d) <= to;
      });
    }
    this.filteredNotifications = filtered;
    this.totalRecords = filtered.length;
    this.currentPage = 1;
    this.updatePagination();
  }
  updatePagination() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedNotifications = this.filteredNotifications.slice(start, end);
  }
  onFilterChange(event) {
    if (event.filterId === "channel") this.channelFilter = event.value || [];
    if (event.filterId === "status") this.statusFilter = event.value || [];
    if (event.filterId === "fromDate") this.fromDateFilter = event.value ? new Date(event.value) : null;
    if (event.filterId === "toDate") this.toDateFilter = event.value ? new Date(event.value) : null;
    if (event["channel"] !== void 0) this.channelFilter = event["channel"];
    if (event["status"] !== void 0) this.statusFilter = event["status"];
    this.applyFilters();
  }
  refresh() {
    this.refresh$.next();
  }
  onPageChange(event) {
    this.currentPage = event.page;
    this.pageSize = event.itemsPerPage;
    this.updatePagination();
    this.cdr.markForCheck();
  }
  viewDetail(notif) {
    this.router.navigate(["/main/sla/notifications", notif.id]);
  }
  confirmRetry(notif) {
    this.notificationToRetry = notif;
    this.showRetryDialog = true;
  }
  doRetry() {
    if (!this.notificationToRetry) return;
    this.retryInProgress = true;
    this.notificationService.retryNotification(this.notificationToRetry.id).pipe(tap(() => {
      this.retryInProgress = false;
      this.showRetryDialog = false;
      this.notificationToRetry = null;
      this.refresh();
    }), catchError(() => {
      this.retryInProgress = false;
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  cancelRetry() {
    this.showRetryDialog = false;
    this.notificationToRetry = null;
  }
  onChannelFilterChange(selected) {
    this.channelFilter = Array.isArray(selected) ? selected.map((s) => s.value ?? s) : [];
    this.applyFilters();
    this.cdr.markForCheck();
  }
  onStatusFilterChange(selected) {
    this.statusFilter = Array.isArray(selected) ? selected.map((s) => s.value ?? s) : [];
    this.applyFilters();
    this.cdr.markForCheck();
  }
  onFromDateChange(date) {
    this.fromDateFilter = date ? new Date(date) : null;
    this.applyFilters();
    this.cdr.markForCheck();
  }
  onToDateChange(date) {
    this.toDateFilter = date ? new Date(date) : null;
    this.applyFilters();
    this.cdr.markForCheck();
  }
  clearAllFilters() {
    this.channelFilter = [];
    this.statusFilter = [];
    this.fromDateFilter = null;
    this.toDateFilter = null;
    this.applyFilters();
    this.cdr.markForCheck();
  }
  exportToExcel() {
    if (!this.filteredNotifications.length) {
      this.toastr.warning("No notifications available to export");
      return;
    }
    this.exportService.exportToExcel(this.filteredNotifications, `SLA_Notifications_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, {
      sheetName: "Notifications",
      title: "SLA Notification History"
    });
  }
  getActionMenuItems(notif) {
    const items = [{
      label: "View",
      icon: "pi pi-eye",
      command: () => this.viewDetail(notif)
    }];
    if (notif.notificationStatus === NotificationStatus.FAILED) {
      items.push({
        label: "Retry",
        icon: "pi pi-refresh",
        command: () => this.confirmRetry(notif)
      });
    }
    return items;
  }
  getBadgeVariant(status) {
    switch (status) {
      case NotificationStatus.SENT:
        return "solid";
      case NotificationStatus.FAILED:
        return "solid";
      default:
        return "outlined";
    }
  }
  // Actually, let's just make it return valid BadgeVariant
  // getStatusBadgeVariant(status: NotificationStatus): BadgeVariant { ... }
  // Wait, let's see how it's used. Since I can't see template, I'll assume standard usage.
  // I'll add getStatusValue too.
  getStatusValue(status) {
    switch (status) {
      case NotificationStatus.SENT:
        return "success";
      case NotificationStatus.FAILED:
        return "danger";
      case NotificationStatus.PENDING:
        return "warning";
      default:
        return "info";
    }
  }
  getChannelIcon(channel) {
    switch (channel) {
      case NotificationChannel.EMAIL:
        return "pi pi-envelope";
      case NotificationChannel.IN_APP:
        return "pi pi-bell";
      case NotificationChannel.SMS:
        return "pi pi-mobile";
      case NotificationChannel.WEBHOOK:
        return "pi pi-globe";
      default:
        return "pi pi-info-circle";
    }
  }
  formatDate(dateStr) {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleString();
  }
  static \u0275fac = function NotificationListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationListComponent)(\u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(ExportService), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _NotificationListComponent,
    selectors: [["app-notification-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 58,
    vars: 17,
    consts: [[1, "notification-list-container", "ace-list-page"], [1, "notification-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "notification-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "pi", "pi-sliders-h"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "pi pi-refresh", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Export", "btnIcon", "pi pi-file-export", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-bell"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-sent"], [1, "pi", "pi-check-circle"], [1, "metric-card", "metric-failed"], [1, "pi", "pi-times-circle"], [1, "metric-card", "metric-pending"], [1, "pi", "pi-clock"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "description"], ["icon", "pi pi-bell", "title", "No Notifications", "description", "No notification history found."], ["tblToolbar", "v", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], ["title", "Confirm Retry", "primaryButtonLabel", "Retry", "primaryButtonVariant", "primary", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputLabel", "Channel", "inputType", "multidropdown", "inputPlaceholder", "Select channels", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputLabel", "Status", "inputType", "multidropdown", "inputPlaceholder", "Select statuses", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputLabel", "From Date", "inputType", "date", 3, "dateSelected", "hasLabel"], ["inputLabel", "To Date", "inputType", "date", 3, "dateSelected", "hasLabel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"]],
    template: function NotificationListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Notification History");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function NotificationListComponent_Template_button_click_6_listener() {
          return ctx.showFilters = !ctx.showFilters;
        });
        \u0275\u0275element(7, "i", 6);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "app-button", 7);
        \u0275\u0275listener("btnClick", function NotificationListComponent_Template_app_button_btnClick_10_listener() {
          return ctx.refresh();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "app-button", 8);
        \u0275\u0275listener("btnClick", function NotificationListComponent_Template_app_button_btnClick_11_listener() {
          return ctx.exportToExcel();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 9)(14, "div", 10)(15, "div", 11)(16, "div", 12);
        \u0275\u0275element(17, "i", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 14)(19, "div", 15);
        \u0275\u0275text(20, "Total");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 16);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 17)(24, "div", 12);
        \u0275\u0275element(25, "i", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 14)(27, "div", 15);
        \u0275\u0275text(28, "Sent");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 16);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(31, "div", 19)(32, "div", 12);
        \u0275\u0275element(33, "i", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 14)(35, "div", 15);
        \u0275\u0275text(36, "Failed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 16);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(39, "div", 21)(40, "div", 12);
        \u0275\u0275element(41, "i", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "div", 14)(43, "div", 15);
        \u0275\u0275text(44, "Pending");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "div", 16);
        \u0275\u0275text(46);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(47, NotificationListComponent_Conditional_47_Template, 13, 7, "div", 23)(48, NotificationListComponent_Conditional_48_Template, 1, 0, "app-ui-loading")(49, NotificationListComponent_Conditional_49_Template, 1, 1, "app-ui-empty-state", 24)(50, NotificationListComponent_Conditional_50_Template, 1, 0, "app-ui-empty-state", 25)(51, NotificationListComponent_Conditional_51_Template, 1, 6, "app-tablev2", 26);
        \u0275\u0275elementStart(52, "app-ui-modal", 27);
        \u0275\u0275twoWayListener("visibleChange", function NotificationListComponent_Template_app_ui_modal_visibleChange_52_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showRetryDialog, $event) || (ctx.showRetryDialog = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function NotificationListComponent_Template_app_ui_modal_primaryAction_52_listener() {
          return ctx.doRetry();
        })("secondaryAction", function NotificationListComponent_Template_app_ui_modal_secondaryAction_52_listener() {
          return ctx.cancelRetry();
        });
        \u0275\u0275elementStart(53, "p");
        \u0275\u0275text(54, "Are you sure you want to retry notification for Entity ");
        \u0275\u0275elementStart(55, "strong");
        \u0275\u0275text(56);
        \u0275\u0275elementEnd();
        \u0275\u0275text(57, "? ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", ctx.showFilters);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.showFilters ? "Hide Filters" : "Filters");
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.totalNotifications);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.sentNotifications);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.failedNotifications);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.pendingNotifications);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showFilters ? 47 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading ? 48 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error && !ctx.loading ? 49 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading && !ctx.error && ctx.filteredNotifications.length === 0 ? 50 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading && !ctx.error && ctx.filteredNotifications.length > 0 ? 51 : -1);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showRetryDialog);
        \u0275\u0275property("showFooter", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.notificationToRetry == null ? null : ctx.notificationToRetry.entityId);
      }
    },
    dependencies: [CommonModule, FormsModule, BreadcrumbComponent, ButtonComponent, InputComponent, Tablev2Component, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-sent[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-sent[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-failed[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.metric-failed[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.metric-pending[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.metric-pending[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationListComponent, [{
    type: Component,
    args: [{
      selector: "app-notification-list",
      standalone: true,
      imports: [CommonModule, FormsModule, BreadcrumbComponent, ButtonComponent, InputComponent, Tablev2Component, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="notification-list-container ace-list-page">\r
\r
    <div class="notification-header ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="notification-title ace-list-title">Notification History</span>\r
        </div>\r
        <div class="header-actions ace-list-actions">\r
            <button type="button" class="ace-filter-chip" [class.active]="showFilters"\r
                (click)="showFilters = !showFilters">\r
                <i class="pi pi-sliders-h"></i>\r
                <span>{{ showFilters ? 'Hide Filters' : 'Filters' }}</span>\r
            </button>\r
            <app-button\r
                buttonType="button"\r
                buttonText="Refresh"\r
                btnIcon="pi pi-refresh"\r
                [buttonCustomStyle]="aceActionBtnStyle"\r
                (btnClick)="refresh()">\r
            </app-button>\r
            <app-button\r
                buttonType="button"\r
                buttonText="Export"\r
                btnIcon="pi pi-file-export"
                [buttonCustomStyle]="aceActionBtnStyle"\r
                (btnClick)="exportToExcel()">\r
            </app-button>\r
            <app-breadcrumb></app-breadcrumb>\r
        </div>\r
    </div>\r
\r
    <!-- Metrics -->\r
    <div class="section-card metrics-section">\r
        <div class="metrics-grid">\r
            <div class="metric-card metric-total">\r
                <div class="metric-icon"><i class="pi pi-bell"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Total</div>\r
                    <div class="metric-value">{{ totalNotifications }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-sent">\r
                <div class="metric-icon"><i class="pi pi-check-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Sent</div>\r
                    <div class="metric-value">{{ sentNotifications }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-failed">\r
                <div class="metric-icon"><i class="pi pi-times-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Failed</div>\r
                    <div class="metric-value">{{ failedNotifications }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-pending">\r
                <div class="metric-icon"><i class="pi pi-clock"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Pending</div>\r
                    <div class="metric-value">{{ pendingNotifications }}</div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Filters (toggleable) -->\r
    @if (showFilters) {\r
    <div class="section-container ace-template-container ace-filter-section">\r
        <div class="section-title">Filters</div>\r
        <div class="section-content ace-template-container__body">\r
            <div class="ace-filter-grid">\r
                <app-input [hasLabel]="true" inputLabel="Channel" inputType="multidropdown"\r
                    inputPlaceholder="Select channels" [dropdownData]="channelOptions"\r
                    dropdownOptionId="value" dropdownOptionValue="label"\r
                    (optionSelected)="onChannelFilterChange($event)">\r
                </app-input>\r
                <app-input [hasLabel]="true" inputLabel="Status" inputType="multidropdown"\r
                    inputPlaceholder="Select statuses" [dropdownData]="statusOptions"\r
                    dropdownOptionId="value" dropdownOptionValue="label"\r
                    (optionSelected)="onStatusFilterChange($event)">\r
                </app-input>\r
                <app-input [hasLabel]="true" inputLabel="From Date" inputType="date"\r
                    (dateSelected)="onFromDateChange($event)">\r
                </app-input>\r
                <app-input [hasLabel]="true" inputLabel="To Date" inputType="date"\r
                    (dateSelected)="onToDateChange($event)">\r
                </app-input>\r
            </div>\r
            <div class="ace-filter-actions">\r
                <button type="button" class="ace-filter-clear-btn"\r
                    [disabled]="!channelFilter.length && !statusFilter.length && !fromDateFilter && !toDateFilter"\r
                    (click)="clearAllFilters()">\r
                    <i class="pi pi-filter-slash"></i>\r
                    Clear All Filters\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
    }\r
\r
    @if (loading) {\r
    <app-ui-loading></app-ui-loading>\r
    }\r
\r
    @if (error && !loading) {\r
    <app-ui-empty-state variant="error" title="Error" [description]="error" actionLabel="Retry"\r
        (action)="refresh()"></app-ui-empty-state>\r
    }\r
\r
    @if (!loading && !error && filteredNotifications.length === 0) {\r
    <app-ui-empty-state icon="pi pi-bell" title="No Notifications"\r
        description="No notification history found.">\r
    </app-ui-empty-state>\r
    }\r
\r
    @if (!loading && !error && filteredNotifications.length > 0) {\r
    <app-tablev2\r
        [tblData]="filteredNotifications"\r
        [tblHeader]="notificationTableHeader"\r
        tblToolbar="v"\r
        [hasAdd]="false"\r
        [canExport]="true"\r
        [canRefresh]="false"\r
        [rows]="pageSize">\r
    </app-tablev2>\r
    }\r
\r
    <app-ui-modal [(visible)]="showRetryDialog" title="Confirm Retry" [showFooter]="true"\r
        primaryButtonLabel="Retry" primaryButtonVariant="primary" secondaryButtonLabel="Cancel"\r
        (primaryAction)="doRetry()" (secondaryAction)="cancelRetry()">\r
        <p>Are you sure you want to retry notification for Entity\r
            <strong>{{ notificationToRetry?.entityId }}</strong>?\r
        </p>\r
    </app-ui-modal>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-sent{border-left-color:#22c55e}.metric-card.metric-sent .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-failed{border-left-color:#ef4444}.metric-card.metric-failed .metric-icon{background:#ef44441f;color:#dc2626}.metric-card.metric-pending{border-left-color:#f59e0b}.metric-card.metric-pending .metric-icon{background:#f59e0b1f;color:#d97706}\n"]
    }]
  }], () => [{
    type: NotificationService
  }, {
    type: ExportService
  }, {
    type: AceNotificationService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  NotificationListComponent
};
