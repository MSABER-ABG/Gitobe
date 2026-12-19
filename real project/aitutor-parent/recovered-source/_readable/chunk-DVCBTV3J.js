import {
  TIMEZONES
} from "./chunk-HHTJS3LB.js";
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
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  AceNotificationService,
  BreadcrumbComponent,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  InputComponent,
  NgIf,
  ReactiveFormsModule,
  Router,
  Subject,
  Tablev2Component,
  catchError,
  firstValueFrom,
  interval,
  merge,
  of,
  setClassMetadata,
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
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
function BusinessCalendarListComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 24);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 25)(4, "div", 26)(5, "app-input", 27);
    \u0275\u0275listener("optionSelected", function BusinessCalendarListComponent_Conditional_37_Template_app_input_optionSelected_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTimezoneFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 28);
    \u0275\u0275listener("optionSelected", function BusinessCalendarListComponent_Conditional_37_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilter($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 29)(8, "button", 30);
    \u0275\u0275listener("click", function BusinessCalendarListComponent_Conditional_37_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClearFilters());
    });
    \u0275\u0275element(9, "i", 31);
    \u0275\u0275text(10, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.timezoneOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.activeStatusOptions);
  }
}
function BusinessCalendarListComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function BusinessCalendarListComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "app-ui-empty-state", 33);
    \u0275\u0275listener("action", function BusinessCalendarListComponent_div_39_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.refresh());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.error);
  }
}
function BusinessCalendarListComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "app-ui-empty-state", 34);
    \u0275\u0275listener("action", function BusinessCalendarListComponent_div_40_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCreate());
    });
    \u0275\u0275elementEnd()();
  }
}
function BusinessCalendarListComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "app-tablev2", 36);
    \u0275\u0275listener("onViewClick", function BusinessCalendarListComponent_div_41_Template_app_tablev2_onViewClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onView($event));
    })("onModifyClick", function BusinessCalendarListComponent_div_41_Template_app_tablev2_onModifyClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEdit($event));
    })("toggleChange", function BusinessCalendarListComponent_div_41_Template_app_tablev2_toggleChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToggleActive($event.data, {
        checked: $event.checked
      }));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("tblData", ctx_r1.tableData)("tblHeader", ctx_r1.tableHeader)("loading", ctx_r1.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", ctx_r1.refreshCalendarsPrompt.bind(ctx_r1))("dialogDeletePrompt", ctx_r1.deleteCalendarPrompt.bind(ctx_r1))("onAddFn", ctx_r1.onCreate.bind(ctx_r1));
  }
}
var BusinessCalendarListComponent = class _BusinessCalendarListComponent {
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
    return this.calendars.filter((c) => c.isActive).length;
  }
  get inactiveCalendars() {
    return this.calendars.filter((c) => !c.isActive).length;
  }
  loadGrid = true;
  tableData = [];
  tableHeader = [{
    displayName: "Name",
    property: "name",
    actualName: "name"
  }, {
    displayName: "Timezone",
    property: "timezone",
    actualName: "timezone"
  }, {
    displayName: "Working Days",
    property: "workingDaysLabel",
    actualName: "workingDaysLabel"
  }, {
    displayName: "Working Hours",
    property: "workingHoursLabel",
    actualName: "workingHoursLabel"
  }, {
    displayName: "Active",
    property: "toggle",
    actualName: "isActiveToggle"
  }, {
    displayName: "Action",
    property: "tblAction",
    actualName: "action",
    width: "120px"
  }];
  rows = 10;
  // Filters
  selectedTimezone = null;
  selectedActiveStatus = null;
  timezoneOptions = [];
  activeStatusOptions = [{
    label: "Active",
    value: "ACTIVE"
  }, {
    label: "Inactive",
    value: "INACTIVE"
  }];
  sortColumn = null;
  sortDirection = "asc";
  showDeleteDialog = false;
  selectedCalendar = null;
  destroy$ = new Subject();
  manualRefresh$ = new Subject();
  filterChange$ = new Subject();
  constructor(slaConfigService, toastr, router, cdr) {
    this.slaConfigService = slaConfigService;
    this.toastr = toastr;
    this.router = router;
    this.cdr = cdr;
    this.timezoneOptions = TIMEZONES.map((tz) => ({
      label: tz,
      value: tz
    }));
  }
  ngOnInit() {
    this.setupPolling();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupPolling() {
    merge(this.filterChange$, this.manualRefresh$, interval(this.POLLING_INTERVAL_MS)).pipe(switchMap(() => this.loadCalendars()), takeUntil(this.destroy$)).subscribe();
    this.manualRefresh$.next();
  }
  loadCalendars() {
    this.loading = true;
    this.error = null;
    this.cdr.markForCheck();
    return this.slaConfigService.getAllBusinessCalendars().pipe(tap((calendars) => {
      this.calendars = calendars;
      this.applyClientSideFilters();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load calendars";
      this.loading = false;
      this.cdr.markForCheck();
      return of([]);
    }));
  }
  applyClientSideFilters() {
    let filtered = [...this.calendars];
    if (this.selectedTimezone) {
      filtered = filtered.filter((c) => c.timezone === this.selectedTimezone);
    }
    if (this.selectedActiveStatus) {
      filtered = filtered.filter((c) => {
        const status = c.isActive ? "ACTIVE" : "INACTIVE";
        return status === this.selectedActiveStatus;
      });
    }
    this.filteredCalendars = filtered;
    this.applySorting();
    this.syncTableData();
  }
  onTimezoneFilter(value) {
    this.selectedTimezone = value || null;
    this.applyClientSideFilters();
  }
  onStatusFilter(value) {
    this.selectedActiveStatus = value || null;
    this.applyClientSideFilters();
  }
  onClearFilters() {
    this.selectedTimezone = null;
    this.selectedActiveStatus = null;
    this.applyClientSideFilters();
  }
  onSortColumn(column) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortColumn = column;
      this.sortDirection = "asc";
    }
    this.applySorting();
  }
  applySorting() {
    if (!this.sortColumn) return;
    this.filteredCalendars.sort((a, b) => {
      let valA = a[this.sortColumn];
      let valB = b[this.sortColumn];
      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();
      if (valA < valB) return this.sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return this.sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }
  refresh() {
    this.manualRefresh$.next();
  }
  onCreate() {
    this.router.navigate(["/main/sla/config/business-calendars/new"]);
  }
  refreshCalendarsPrompt() {
    return __async(this, null, function* () {
      const calendars = yield firstValueFrom(this.slaConfigService.getAllBusinessCalendars());
      this.calendars = calendars || [];
      this.applyClientSideFilters();
      return this.tableData;
    });
  }
  deleteCalendarPrompt(calendarId) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.slaConfigService.deleteBusinessCalendar(calendarId));
        yield this.refreshCalendarsPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  onView(calendar) {
    this.router.navigate(["/main/sla/config/business-calendars", calendar.id]);
  }
  onEdit(calendar) {
    this.router.navigate(["/main/sla/config/business-calendars", calendar.id, "edit"]);
  }
  confirmDelete(calendar) {
    this.selectedCalendar = calendar;
    this.showDeleteDialog = true;
  }
  onDelete() {
    if (!this.selectedCalendar) return;
    this.slaConfigService.deleteBusinessCalendar(this.selectedCalendar.id).pipe(tap(() => {
      this.manualRefresh$.next();
      this.showDeleteDialog = false;
      this.selectedCalendar = null;
    }), catchError(() => of(null)), takeUntil(this.destroy$)).subscribe();
  }
  onCancelDelete() {
    this.showDeleteDialog = false;
    this.selectedCalendar = null;
  }
  onToggleActive(calendar, event) {
    const isActive = event.checked;
    const request = {
      name: calendar.name,
      timezone: calendar.timezone,
      workingDays: calendar.workingDays,
      startTime: calendar.startTime,
      endTime: calendar.endTime,
      isActive
    };
    this.slaConfigService.updateBusinessCalendar(calendar.id, request).pipe(catchError(() => {
      calendar.isActive = !isActive;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  formatWorkingDays(days) {
    if (!days || days.length === 0) return "None";
    const map = {
      "MONDAY": "Mon",
      "TUESDAY": "Tue",
      "WEDNESDAY": "Wed",
      "THURSDAY": "Thu",
      "FRIDAY": "Fri",
      "SATURDAY": "Sat",
      "SUNDAY": "Sun"
    };
    return days.map((d) => map[d] || d).join(", ");
  }
  formatWorkingHours(start, end) {
    return `${start} - ${end}`;
  }
  syncTableData() {
    this.tableData = this.filteredCalendars.map((calendar) => __spreadProps(__spreadValues({}, calendar), {
      workingDaysLabel: this.formatWorkingDays(calendar.workingDays),
      workingHoursLabel: this.formatWorkingHours(calendar.startTime, calendar.endTime),
      isActiveToggle: calendar.isActive ? "Yes" : "No",
      rowToolbar: "vmd"
    }));
  }
  static \u0275fac = function BusinessCalendarListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BusinessCalendarListComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _BusinessCalendarListComponent,
    selectors: [["app-business-calendar-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 48,
    vars: 13,
    consts: [[1, "business-calendar-list-container", "ace-list-page"], [1, "business-calendar-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "calendar-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-calendar"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-inactive"], [1, "mdi", "mdi-close-circle-outline"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["class", "mt-1", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Confirm Delete", "primaryButtonLabel", "Delete", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "inputLabel", "Timezone", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Timezones", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], [1, "mt-1"], ["variant", "error", "title", "Error Loading Data", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-calendar", "title", "No Calendars Found", "description", "You haven't created any calendars yet. Create your first calendar to get started.", "actionLabel", "Create Calendar", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]],
    template: function BusinessCalendarListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Business Calendars");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function BusinessCalendarListComponent_Template_button_click_6_listener() {
          return ctx.showFilters = !ctx.showFilters;
        });
        \u0275\u0275element(7, "i", 6);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Filters");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(10, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "div", 10);
        \u0275\u0275element(15, "i", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 12)(17, "div", 13);
        \u0275\u0275text(18, "Total Calendars");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 14);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "div", 15)(22, "div", 10);
        \u0275\u0275element(23, "i", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "div", 12)(25, "div", 13);
        \u0275\u0275text(26, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 14);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "div", 17)(30, "div", 10);
        \u0275\u0275element(31, "i", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "div", 12)(33, "div", 13);
        \u0275\u0275text(34, "Inactive");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 14);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(37, BusinessCalendarListComponent_Conditional_37_Template, 11, 4, "div", 19)(38, BusinessCalendarListComponent_div_38_Template, 2, 0, "div", 20)(39, BusinessCalendarListComponent_div_39_Template, 2, 1, "div", 21)(40, BusinessCalendarListComponent_div_40_Template, 2, 0, "div", 20)(41, BusinessCalendarListComponent_div_41_Template, 2, 9, "div", 22);
        \u0275\u0275elementStart(42, "app-ui-modal", 23);
        \u0275\u0275twoWayListener("visibleChange", function BusinessCalendarListComponent_Template_app_ui_modal_visibleChange_42_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showDeleteDialog, $event) || (ctx.showDeleteDialog = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function BusinessCalendarListComponent_Template_app_ui_modal_primaryAction_42_listener() {
          return ctx.onDelete();
        })("secondaryAction", function BusinessCalendarListComponent_Template_app_ui_modal_secondaryAction_42_listener() {
          return ctx.onCancelDelete();
        });
        \u0275\u0275elementStart(43, "p");
        \u0275\u0275text(44, "Are you sure you want to delete ");
        \u0275\u0275elementStart(45, "strong");
        \u0275\u0275text(46);
        \u0275\u0275elementEnd();
        \u0275\u0275text(47, "?");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", ctx.showFilters);
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate(ctx.totalCalendars);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.activeCalendars);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.inactiveCalendars);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showFilters ? 37 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading && (!ctx.filteredCalendars || ctx.filteredCalendars.length === 0));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.filteredCalendars.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.error);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showDeleteDialog);
        \u0275\u0275property("showFooter", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.selectedCalendar == null ? null : ctx.selectedCalendar.name);
      }
    },
    dependencies: [CommonModule, NgIf, ReactiveFormsModule, BreadcrumbComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessCalendarListComponent, [{
    type: Component,
    args: [{
      selector: "app-business-calendar-list",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="business-calendar-list-container ace-list-page">\r
\r
    <div class="business-calendar-header ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="calendar-title ace-list-title">Business Calendars</span>\r
        </div>\r
        <div class="header-actions ace-list-actions">\r
            <button type="button" class="ace-filter-chip" [class.active]="showFilters"\r
                (click)="showFilters = !showFilters">\r
                <i class="mdi mdi-tune"></i>\r
                <span>Filters</span>\r
            </button>\r
            <app-breadcrumb></app-breadcrumb>\r
        </div>\r
    </div>\r
\r
    <!-- Metrics -->\r
    <div class="section-card metrics-section">\r
        <div class="metrics-grid">\r
            <div class="metric-card metric-total">\r
                <div class="metric-icon"><i class="mdi mdi-calendar"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Total Calendars</div>\r
                    <div class="metric-value">{{ totalCalendars }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-active">\r
                <div class="metric-icon"><i class="mdi mdi-check-circle-outline"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Active</div>\r
                    <div class="metric-value">{{ activeCalendars }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-inactive">\r
                <div class="metric-icon"><i class="mdi mdi-close-circle-outline"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Inactive</div>\r
                    <div class="metric-value">{{ inactiveCalendars }}</div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    @if (showFilters) {\r
    <div class="section-container ace-template-container ace-filter-section">\r
        <div class="section-title">Filters</div>\r
        <div class="section-content ace-template-container__body">\r
            <div class="ace-filter-grid">\r
                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Timezone"\r
                    [dropdownData]="timezoneOptions" dropdownOptionId="value" dropdownOptionValue="label"\r
                    inputPlaceholder="All Timezones"\r
                    (optionSelected)="onTimezoneFilter($event)">\r
                </app-input>\r
                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Status"\r
                    [dropdownData]="activeStatusOptions" dropdownOptionId="value" dropdownOptionValue="label"\r
                    inputPlaceholder="All Status"\r
                    (optionSelected)="onStatusFilter($event)">\r
                </app-input>\r
            </div>\r
            <div class="ace-filter-actions">\r
                <button type="button" class="ace-filter-clear-btn" (click)="onClearFilters()">\r
                    <i class="mdi mdi-filter-remove-outline"></i>\r
                    Clear All Filters\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
    }\r
\r
    <div *ngIf="loading && (!filteredCalendars || filteredCalendars.length === 0)">\r
        <app-ui-loading></app-ui-loading>\r
    </div>\r
\r
    <div *ngIf="error && !loading" class="mt-1">\r
        <app-ui-empty-state variant="error" title="Error Loading Data" [description]="error" actionLabel="Retry"\r
            (action)="refresh()"></app-ui-empty-state>\r
    </div>\r
\r
    <div *ngIf="!loading && !error && filteredCalendars.length === 0">\r
        <app-ui-empty-state icon="mdi mdi-calendar" title="No Calendars Found"\r
            description="You haven't created any calendars yet. Create your first calendar to get started."\r
            actionLabel="Create Calendar" actionIcon="mdi mdi-plus"\r
            (action)="onCreate()">\r
        </app-ui-empty-state>\r
    </div>\r
\r
    <div class="mt-3" *ngIf="!error">\r
        <app-tablev2 [tblData]="tableData" [tblHeader]="tableHeader" [loading]="loading"\r
            [canRefresh]="true" [canExport]="true" [hasAdd]="true" [refreshData]="refreshCalendarsPrompt.bind(this)"\r
            [dialogDeletePrompt]="deleteCalendarPrompt.bind(this)" [onAddFn]="onCreate.bind(this)" dataKey="id"\r
            tblToolbar="vmd" (onViewClick)="onView($event)" (onModifyClick)="onEdit($event)"\r
            (toggleChange)="onToggleActive($event.data, { checked: $event.checked })">\r
        </app-tablev2>\r
    </div>\r
\r
    <app-ui-modal [(visible)]="showDeleteDialog" title="Confirm Delete" [showFooter]="true" primaryButtonLabel="Delete"\r
        secondaryButtonLabel="Cancel" (primaryAction)="onDelete()" (secondaryAction)="onCancelDelete()">\r
        <p>Are you sure you want to delete <strong>{{ selectedCalendar?.name }}</strong>?</p>\r
    </app-ui-modal>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-active{border-left-color:#22c55e}.metric-card.metric-active .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive{border-left-color:#94a3b8}.metric-card.metric-inactive .metric-icon{background:#94a3b81f;color:#475569}\n"]
    }]
  }], () => [{
    type: SlaConfigService
  }, {
    type: AceNotificationService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  BusinessCalendarListComponent
};
