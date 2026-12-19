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
  HolidayType
} from "./chunk-F7OYOQ5Z.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  AceNotificationService,
  BreadcrumbComponent,
  ButtonComponent,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  FormControl,
  FormControlDirective,
  InputComponent,
  NgControlStatus,
  NgForOf,
  NgIf,
  ReactiveFormsModule,
  Router,
  Subject,
  Tablev2Component,
  catchError,
  debounceTime,
  firstValueFrom,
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
  \u0275\u0275textInterpolate1,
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
function HolidayListComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 33);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 34)(4, "div", 35);
    \u0275\u0275element(5, "app-input", 36);
    \u0275\u0275elementStart(6, "app-input", 37);
    \u0275\u0275listener("optionSelected", function HolidayListComponent_Conditional_46_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setCalendarFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-input", 38);
    \u0275\u0275listener("optionSelected", function HolidayListComponent_Conditional_46_Template_app_input_optionSelected_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTypeFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-input", 39);
    \u0275\u0275listener("optionSelected", function HolidayListComponent_Conditional_46_Template_app_input_optionSelected_8_listener($event) {
      let tmp_2_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeFilterControl.setValue((tmp_2_0 = $event) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : null));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "app-input", 40);
    \u0275\u0275listener("dateSelected", function HolidayListComponent_Conditional_46_Template_app_input_dateSelected_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startDateControl.setValue($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-input", 41);
    \u0275\u0275listener("dateSelected", function HolidayListComponent_Conditional_46_Template_app_input_dateSelected_10_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.endDateControl.setValue($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 42)(12, "button", 43);
    \u0275\u0275listener("click", function HolidayListComponent_Conditional_46_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onClearFilters());
    });
    \u0275\u0275element(13, "i", 44);
    \u0275\u0275text(14, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("formControl", ctx_r1.searchControl);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.calendarOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.typeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.activeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true);
  }
}
function HolidayListComponent_app_ui_loading_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading");
  }
}
function HolidayListComponent_app_ui_empty_state_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-empty-state", 45);
    \u0275\u0275listener("action", function HolidayListComponent_app_ui_empty_state_48_Template_app_ui_empty_state_action_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onRefresh());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("description", ctx_r1.error);
  }
}
function HolidayListComponent_app_ui_empty_state_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-empty-state", 46);
    \u0275\u0275listener("action", function HolidayListComponent_app_ui_empty_state_49_Template_app_ui_empty_state_action_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCreate());
    });
    \u0275\u0275elementEnd();
  }
}
function HolidayListComponent_div_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "app-tablev2", 48);
    \u0275\u0275listener("onViewClick", function HolidayListComponent_div_50_Template_app_tablev2_onViewClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onView($event));
    })("onModifyClick", function HolidayListComponent_div_50_Template_app_tablev2_onModifyClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEdit($event));
    })("toggleChange", function HolidayListComponent_div_50_Template_app_tablev2_toggleChange_1_listener($event) {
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
    \u0275\u0275property("tblData", ctx_r1.tableData)("tblHeader", ctx_r1.tableHeader)("loading", ctx_r1.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", ctx_r1.refreshHolidaysPrompt.bind(ctx_r1))("dialogDeletePrompt", ctx_r1.deleteHolidayPrompt.bind(ctx_r1))("onAddFn", ctx_r1.onCreate.bind(ctx_r1));
  }
}
function HolidayListComponent_div_56_li_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(error_r6);
  }
}
function HolidayListComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "h4");
    \u0275\u0275text(2, "Validation Errors:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 50);
    \u0275\u0275template(4, HolidayListComponent_div_56_li_4_Template, 2, 1, "li", 51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.importErrors);
  }
}
function HolidayListComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "h4");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Ready to import.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Preview (", ctx_r1.importPreviewData.length, " items)");
  }
}
var HolidayListComponent = class _HolidayListComponent {
  slaConfigService;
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
    return this.holidays.filter((h) => h.isActive).length;
  }
  get recurringHolidays() {
    return this.holidays.filter((h) => h.type === HolidayType.RECURRING).length;
  }
  get oneTimeHolidays() {
    return this.holidays.filter((h) => h.type === HolidayType.ONE_TIME).length;
  }
  loadGrid = true;
  tableData = [];
  tableHeader = [{
    displayName: "Name",
    property: "name",
    actualName: "name"
  }, {
    displayName: "Date",
    property: "dateLabel",
    actualName: "dateLabel"
  }, {
    displayName: "Calendar",
    property: "calendarName",
    actualName: "calendarName"
  }, {
    displayName: "Type",
    property: "typeLabel",
    actualName: "typeLabel"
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
  rows = 50;
  totalRecords = 0;
  // Filters
  searchControl = new FormControl("");
  calendarFilterControl = new FormControl(null);
  typeFilterControl = new FormControl(null);
  activeFilterControl = new FormControl(null);
  startDateControl = new FormControl(null);
  endDateControl = new FormControl(null);
  calendarOptions = [];
  typeOptions = [{
    label: "All Types",
    value: null
  }, {
    label: "Recurring",
    value: HolidayType.RECURRING
  }, {
    label: "One-time",
    value: HolidayType.ONE_TIME
  }];
  activeOptions = [{
    label: "All Status",
    value: null
  }, {
    label: "Active",
    value: "true"
  }, {
    label: "Inactive",
    value: "false"
  }];
  // Import Dialog
  showImportDialog = false;
  importFile = null;
  importPreviewData = [];
  importErrors = [];
  importing = false;
  // Deactivation confirm
  showDeactivateModal = false;
  holidayToDeactivate = null;
  filtersCollapsed = true;
  HolidayType = HolidayType;
  destroy$ = new Subject();
  refresh$ = new Subject();
  constructor(slaConfigService, toastr, router, cdr) {
    this.slaConfigService = slaConfigService;
    this.toastr = toastr;
    this.router = router;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.loadBusinessCalendars();
    this.setupFilters();
    this.setupPolling();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadBusinessCalendars() {
    this.slaConfigService.getAllBusinessCalendars().pipe(tap((calendars) => {
      this.businessCalendars = calendars;
      this.calendarOptions = [{
        label: "All Calendars",
        value: null
      }, ...calendars.map((cal) => ({
        label: cal.name,
        value: cal.id
      }))];
      this.cdr.markForCheck();
    }), catchError(() => {
      this.toastr.error("Failed to load business calendars");
      return of([]);
    }), takeUntil(this.destroy$)).subscribe();
  }
  setupFilters() {
    merge(this.searchControl.valueChanges.pipe(debounceTime(this.SEARCH_DEBOUNCE_MS)), this.calendarFilterControl.valueChanges, this.typeFilterControl.valueChanges, this.activeFilterControl.valueChanges, this.startDateControl.valueChanges, this.endDateControl.valueChanges, this.refresh$.pipe(startWith(null))).pipe(switchMap(() => this.loadHolidays()), takeUntil(this.destroy$)).subscribe();
  }
  setupPolling() {
    interval(this.POLLING_INTERVAL_MS).pipe(switchMap(() => this.loadHolidays()), takeUntil(this.destroy$)).subscribe();
  }
  loadHolidays() {
    this.loading = true;
    this.error = null;
    this.cdr.markForCheck();
    return this.slaConfigService.getAllHolidays().pipe(tap((holidays) => {
      this.holidays = holidays;
      this.applyFilters();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load holidays. Please try again.";
      this.loading = false;
      this.cdr.markForCheck();
      return of([]);
    }));
  }
  applyFilters() {
    let filtered = [...this.holidays];
    const searchTerm = this.searchControl.value?.toLowerCase() || "";
    if (searchTerm) {
      filtered = filtered.filter((h) => h.name.toLowerCase().includes(searchTerm));
    }
    const calendarId = this.calendarFilterControl.value;
    if (calendarId) {
      filtered = filtered.filter((h) => h.businessCalendarId === calendarId);
    }
    const type = this.typeFilterControl.value;
    if (type) {
      filtered = filtered.filter((h) => h.type === type);
    }
    const activeStatus = this.activeFilterControl.value;
    if (activeStatus !== null) {
      const isActive = activeStatus === "true";
      filtered = filtered.filter((h) => h.isActive === isActive);
    }
    const startDate = this.startDateControl.value;
    const endDate = this.endDateControl.value;
    if (startDate || endDate) {
      filtered = filtered.filter((h) => {
        const holidayDate = new Date(h.date);
        if (startDate && holidayDate < startDate) return false;
        if (endDate && holidayDate > endDate) return false;
        return true;
      });
    }
    this.filteredHolidays = filtered;
    this.totalRecords = filtered.length;
    this.syncTableData();
  }
  onRefresh() {
    this.refresh$.next();
  }
  onClearFilters() {
    this.searchControl.setValue("");
    this.calendarFilterControl.setValue(null);
    this.typeFilterControl.setValue(null);
    this.activeFilterControl.setValue(null);
    this.startDateControl.setValue(null);
    this.endDateControl.setValue(null);
  }
  setCalendarFilter(value) {
    this.calendarFilterControl.setValue(value != null ? Number(value) : null);
  }
  setTypeFilter(value) {
    this.typeFilterControl.setValue(value ?? null);
  }
  toggleFilters() {
    this.filtersCollapsed = !this.filtersCollapsed;
  }
  get hasActiveFilters() {
    return !!(this.searchControl.value || this.calendarFilterControl.value !== null || this.typeFilterControl.value !== null || this.activeFilterControl.value !== null || this.startDateControl.value || this.endDateControl.value);
  }
  get activeFilterCount() {
    let count = 0;
    if (this.searchControl.value) count++;
    if (this.calendarFilterControl.value !== null) count++;
    if (this.typeFilterControl.value !== null) count++;
    if (this.activeFilterControl.value !== null) count++;
    if (this.startDateControl.value) count++;
    if (this.endDateControl.value) count++;
    return count;
  }
  onCreate() {
    this.router.navigate(["/main/sla/config/holidays/new"]);
  }
  refreshHolidaysPrompt() {
    return __async(this, null, function* () {
      const holidays = yield firstValueFrom(this.slaConfigService.getAllHolidays());
      this.holidays = holidays || [];
      this.applyFilters();
      return this.tableData;
    });
  }
  deleteHolidayPrompt(holidayId) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.slaConfigService.deleteHoliday(holidayId));
        yield this.refreshHolidaysPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  onView(holiday) {
    this.router.navigate(["/main/sla/config/holidays", holiday.id]);
  }
  onEdit(holiday) {
    this.router.navigate(["/main/sla/config/holidays", holiday.id, "edit"]);
  }
  onToggleActive(holiday, event) {
    const newStatus = event.checked;
    if (!newStatus) {
      this.holidayToDeactivate = holiday;
      this.showDeactivateModal = true;
      setTimeout(() => {
        holiday.isActive = !newStatus;
        this.cdr.markForCheck();
      }, 0);
    } else {
      this.updateHolidayStatus(holiday, newStatus);
    }
  }
  confirmDeactivate() {
    if (!this.holidayToDeactivate) return;
    this.updateHolidayStatus(this.holidayToDeactivate, false);
    this.showDeactivateModal = false;
    this.holidayToDeactivate = null;
  }
  cancelDeactivate() {
    if (this.holidayToDeactivate) {
      this.holidayToDeactivate.isActive = true;
      this.cdr.markForCheck();
    }
    this.showDeactivateModal = false;
    this.holidayToDeactivate = null;
  }
  updateHolidayStatus(holiday, isActive) {
    const request = {
      name: holiday.name,
      date: holiday.date,
      businessCalendarId: holiday.businessCalendarId,
      type: holiday.type,
      isActive,
      description: holiday.description
    };
    this.slaConfigService.updateHoliday(holiday.id, request).pipe(tap(() => {
      this.toastr.success(`Holiday ${isActive ? "activated" : "deactivated"} successfully`);
      holiday.isActive = isActive;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.toastr.error("Failed to update holiday status");
      holiday.isActive = !isActive;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onOpenImportDialog() {
    this.showImportDialog = true;
    this.importFile = null;
    this.importPreviewData = [];
    this.importErrors = [];
  }
  onFileSelect(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    this.importFile = file;
    this.importErrors = [];
    this.importPreviewData = [];
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target.result;
        if (file.name.endsWith(".json")) {
          this.parseJsonFile(content);
        } else if (file.name.endsWith(".csv")) {
          this.parseCsvFile(content);
        } else {
          this.importErrors.push("Unsupported file format. Please upload a CSV or JSON file.");
        }
        this.cdr.markForCheck();
      } catch {
        this.importErrors.push("Failed to parse file. Please check the file format.");
        this.cdr.markForCheck();
      }
    };
    reader.readAsText(file);
  }
  parseJsonFile(content) {
    try {
      const data = JSON.parse(content);
      if (!Array.isArray(data)) {
        this.importErrors.push("JSON file must contain an array of holidays.");
        return;
      }
      this.importPreviewData = data.map((item, index) => {
        const errors = this.validateHolidayData(item, index);
        if (errors.length > 0) this.importErrors.push(...errors);
        return item;
      });
    } catch {
      this.importErrors.push("Invalid JSON format.");
    }
  }
  parseCsvFile(content) {
    const lines = content.split("\n").filter((line) => line.trim());
    if (lines.length < 2) {
      this.importErrors.push("CSV file must contain a header row and data.");
      return;
    }
    const headers = lines[0].split(",").map((h) => h.trim());
    this.importPreviewData = lines.slice(1).map((line, index) => {
      const values = line.split(",").map((v) => v.trim());
      const holiday = {};
      headers.forEach((header, i) => {
        const value = values[i];
        if (header === "calendarId") holiday.businessCalendarId = parseInt(value, 10);
        else if (header === "isActive") holiday.isActive = value.toLowerCase() === "true";
        else if (header === "type") holiday.type = value;
        else holiday[header] = value;
      });
      const errors = this.validateHolidayData(holiday, index + 1);
      if (errors.length > 0) this.importErrors.push(...errors);
      return holiday;
    });
  }
  validateHolidayData(data, index) {
    const errors = [];
    const rowLabel = `Row ${index + 1}`;
    if (!data.name) errors.push(`${rowLabel}: Name is required.`);
    if (!data.date) errors.push(`${rowLabel}: Date is required.`);
    if (!data.businessCalendarId) errors.push(`${rowLabel}: Calendar ID is required.`);
    return errors;
  }
  onImport() {
    if (this.importErrors.length > 0) return;
    this.importing = true;
    this.slaConfigService.importHolidays(this.importPreviewData).pipe(tap((imported) => {
      this.toastr.success(`Imported ${imported.length} holidays`);
      this.showImportDialog = false;
      this.onRefresh();
    }), catchError(() => {
      this.toastr.error("Import failed");
      return of(null);
    }), tap(() => {
      this.importing = false;
      this.cdr.markForCheck();
    }), takeUntil(this.destroy$)).subscribe();
  }
  onCloseImportDialog() {
    this.showImportDialog = false;
  }
  formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
  }
  getCalendarName(id) {
    return this.businessCalendars.find((cal) => cal.id === id)?.name || "Unknown";
  }
  getTypeLabel(type) {
    return type === HolidayType.RECURRING ? "Recurring" : "One-time";
  }
  syncTableData() {
    this.tableData = this.filteredHolidays.map((holiday) => __spreadProps(__spreadValues({}, holiday), {
      dateLabel: this.formatDate(holiday.date),
      calendarName: this.getCalendarName(holiday.businessCalendarId),
      typeLabel: this.getTypeLabel(holiday.type),
      isActiveToggle: holiday.isActive ? "Yes" : "No",
      rowToolbar: "vmd"
    }));
  }
  static \u0275fac = function HolidayListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HolidayListComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _HolidayListComponent,
    selectors: [["app-holiday-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 64,
    vars: 21,
    consts: [[1, "holiday-list-container", "ace-list-page"], [1, "holiday-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "holiday-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], ["buttonType", "button", "buttonText", "Import", "btnIcon", "mdi mdi-upload", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-calendar"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-recurring"], [1, "mdi", "mdi-refresh"], [1, "metric-card", "metric-one-time"], [1, "mdi", "mdi-calendar-plus"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["variant", "error", "title", "Error Loading Holidays", "actionLabel", "Retry", 3, "description", "action", 4, "ngIf"], ["icon", "mdi mdi-calendar-plus", "title", "No Holidays Found", "description", "Get started by creating your first holiday.", "actionLabel", "Create Holiday", "actionIcon", "mdi mdi-plus", 3, "action", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Import Holidays", "primaryButtonLabel", "Import", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter", "primaryButtonDisabled"], [1, "import-dialog-content"], [1, "mb-3"], ["type", "file", "accept", ".csv,.json", 3, "change"], ["class", "import-errors mt-3", 4, "ngIf"], ["title", "Confirm Deactivation", "primaryButtonLabel", "Deactivate", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "text", "inputLabel", "Search", "inputPlaceholder", "Search by name...", 3, "hasLabel", "formControl"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Calendars", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Types", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "date", "inputLabel", "Start Date", "inputPlaceholder", "Select start date", 3, "dateSelected", "hasLabel"], ["inputType", "date", "inputLabel", "End Date", "inputPlaceholder", "Select end date", 3, "dateSelected", "hasLabel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], ["variant", "error", "title", "Error Loading Holidays", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-calendar-plus", "title", "No Holidays Found", "description", "Get started by creating your first holiday.", "actionLabel", "Create Holiday", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"], [1, "import-errors", "mt-3"], [1, "m-0", "pl-3"], [4, "ngFor", "ngForOf"]],
    template: function HolidayListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Holidays");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function HolidayListComponent_Template_button_click_6_listener() {
          return ctx.toggleFilters();
        });
        \u0275\u0275element(7, "i", 6);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "app-button", 7);
        \u0275\u0275listener("btnClick", function HolidayListComponent_Template_app_button_btnClick_10_listener() {
          return ctx.onOpenImportDialog();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(11, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 8)(13, "div", 9)(14, "div", 10)(15, "div", 11);
        \u0275\u0275element(16, "i", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 13)(18, "div", 14);
        \u0275\u0275text(19, "Total Holidays");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 15);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 16)(23, "div", 11);
        \u0275\u0275element(24, "i", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 13)(26, "div", 14);
        \u0275\u0275text(27, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 15);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "div", 18)(31, "div", 11);
        \u0275\u0275element(32, "i", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "div", 13)(34, "div", 14);
        \u0275\u0275text(35, "Recurring");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 15);
        \u0275\u0275text(37);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(38, "div", 20)(39, "div", 11);
        \u0275\u0275element(40, "i", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "div", 13)(42, "div", 14);
        \u0275\u0275text(43, "One-Time");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "div", 15);
        \u0275\u0275text(45);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(46, HolidayListComponent_Conditional_46_Template, 15, 10, "div", 22)(47, HolidayListComponent_app_ui_loading_47_Template, 1, 0, "app-ui-loading", 23)(48, HolidayListComponent_app_ui_empty_state_48_Template, 1, 1, "app-ui-empty-state", 24)(49, HolidayListComponent_app_ui_empty_state_49_Template, 1, 0, "app-ui-empty-state", 25)(50, HolidayListComponent_div_50_Template, 2, 9, "div", 26);
        \u0275\u0275elementStart(51, "app-ui-modal", 27);
        \u0275\u0275twoWayListener("visibleChange", function HolidayListComponent_Template_app_ui_modal_visibleChange_51_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showImportDialog, $event) || (ctx.showImportDialog = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function HolidayListComponent_Template_app_ui_modal_primaryAction_51_listener() {
          return ctx.onImport();
        })("secondaryAction", function HolidayListComponent_Template_app_ui_modal_secondaryAction_51_listener() {
          return ctx.onCloseImportDialog();
        });
        \u0275\u0275elementStart(52, "div", 28)(53, "p", 29);
        \u0275\u0275text(54, "Upload a CSV or JSON file containing holiday data.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "input", 30);
        \u0275\u0275listener("change", function HolidayListComponent_Template_input_change_55_listener($event) {
          return ctx.onFileSelect($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(56, HolidayListComponent_div_56_Template, 5, 1, "div", 31)(57, HolidayListComponent_div_57_Template, 5, 1, "div", 26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "app-ui-modal", 32);
        \u0275\u0275twoWayListener("visibleChange", function HolidayListComponent_Template_app_ui_modal_visibleChange_58_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showDeactivateModal, $event) || (ctx.showDeactivateModal = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function HolidayListComponent_Template_app_ui_modal_primaryAction_58_listener() {
          return ctx.confirmDeactivate();
        })("secondaryAction", function HolidayListComponent_Template_app_ui_modal_secondaryAction_58_listener() {
          return ctx.cancelDeactivate();
        });
        \u0275\u0275elementStart(59, "p");
        \u0275\u0275text(60, "Are you sure you want to deactivate ");
        \u0275\u0275elementStart(61, "strong");
        \u0275\u0275text(62);
        \u0275\u0275elementEnd();
        \u0275\u0275text(63, "?");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", !ctx.filtersCollapsed);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("Filters", ctx.activeFilterCount > 0 ? " (" + ctx.activeFilterCount + ")" : "", "");
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.totalHolidays);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.activeHolidays);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.recurringHolidays);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.oneTimeHolidays);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.filtersCollapsed ? 46 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading && ctx.filteredHolidays.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.filteredHolidays.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.error);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showImportDialog);
        \u0275\u0275property("showFooter", true)("primaryButtonDisabled", ctx.importing || ctx.importErrors.length > 0 || ctx.importPreviewData.length === 0);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.importErrors.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.importPreviewData.length > 0 && ctx.importErrors.length === 0);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showDeactivateModal);
        \u0275\u0275property("showFooter", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.holidayToDeactivate == null ? null : ctx.holidayToDeactivate.name);
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, NgControlStatus, FormControlDirective, BreadcrumbComponent, ButtonComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-recurring[_ngcontent-%COMP%]{border-left-color:#0ea5e9}.metric-card.metric-recurring[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#0ea5e91f;color:#0284c7}.metric-card.metric-one-time[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.metric-card.metric-one-time[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayListComponent, [{
    type: Component,
    args: [{
      selector: "app-holiday-list",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent, ButtonComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="holiday-list-container ace-list-page">\r
\r
    <div class="holiday-list-header ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="holiday-title ace-list-title">Holidays</span>\r
        </div>\r
        <div class="header-actions ace-list-actions">\r
            <button type="button" class="ace-filter-chip" [class.active]="!filtersCollapsed"\r
                (click)="toggleFilters()">\r
                <i class="mdi mdi-tune"></i>\r
                <span>Filters{{ activeFilterCount > 0 ? ' (' + activeFilterCount + ')' : '' }}</span>\r
            </button>\r
            <app-button\r
                buttonType="button"\r
                buttonText="Import"\r
                btnIcon="mdi mdi-upload"\r
                [buttonCustomStyle]="aceActionBtnStyle"\r
                (btnClick)="onOpenImportDialog()">\r
            </app-button>\r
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
                    <div class="metric-label">Total Holidays</div>\r
                    <div class="metric-value">{{ totalHolidays }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-active">\r
                <div class="metric-icon"><i class="mdi mdi-check-circle-outline"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Active</div>\r
                    <div class="metric-value">{{ activeHolidays }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-recurring">\r
                <div class="metric-icon"><i class="mdi mdi-refresh"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Recurring</div>\r
                    <div class="metric-value">{{ recurringHolidays }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-one-time">\r
                <div class="metric-icon"><i class="mdi mdi-calendar-plus"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">One-Time</div>\r
                    <div class="metric-value">{{ oneTimeHolidays }}</div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Filters -->\r
    @if (!filtersCollapsed) {\r
    <div class="section-container ace-template-container ace-filter-section">\r
        <div class="section-title">Filters</div>\r
        <div class="section-content ace-template-container__body">\r
            <div class="ace-filter-grid">\r
                <app-input inputType="text" [hasLabel]="true" inputLabel="Search"\r
                    inputPlaceholder="Search by name..."\r
                    [formControl]="searchControl">\r
                </app-input>\r
                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Business Calendar"\r
                    [dropdownData]="calendarOptions" dropdownOptionId="value" dropdownOptionValue="label"\r
                    inputPlaceholder="All Calendars"\r
                    (optionSelected)="setCalendarFilter($event)">\r
                </app-input>\r
                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Type"\r
                    [dropdownData]="typeOptions" dropdownOptionId="value" dropdownOptionValue="label"\r
                    inputPlaceholder="All Types"\r
                    (optionSelected)="setTypeFilter($event)">\r
                </app-input>\r
                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Status"\r
                    [dropdownData]="activeOptions" dropdownOptionId="value" dropdownOptionValue="label"\r
                    inputPlaceholder="All Status"\r
                    (optionSelected)="activeFilterControl.setValue($event ?? null)">\r
                </app-input>\r
                <app-input inputType="date" [hasLabel]="true" inputLabel="Start Date"\r
                    inputPlaceholder="Select start date"\r
                    (dateSelected)="startDateControl.setValue($event)">\r
                </app-input>\r
                <app-input inputType="date" [hasLabel]="true" inputLabel="End Date"\r
                    inputPlaceholder="Select end date"\r
                    (dateSelected)="endDateControl.setValue($event)">\r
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
    <!-- Loading & Empty States -->\r
    <app-ui-loading *ngIf="loading && filteredHolidays.length === 0"></app-ui-loading>\r
    <app-ui-empty-state *ngIf="error && !loading" variant="error" title="Error Loading Holidays" [description]="error"\r
        actionLabel="Retry" (action)="onRefresh()"></app-ui-empty-state>\r
    <app-ui-empty-state *ngIf="!loading && !error && filteredHolidays.length === 0" icon="mdi mdi-calendar-plus"\r
        title="No Holidays Found" description="Get started by creating your first holiday."\r
        actionLabel="Create Holiday" actionIcon="mdi mdi-plus"\r
        (action)="onCreate()">\r
    </app-ui-empty-state>\r
\r
    <!-- Table -->\r
    <div class="mt-3" *ngIf="!error">\r
        <app-tablev2 [tblData]="tableData" [tblHeader]="tableHeader" [loading]="loading"\r
            [canRefresh]="true" [canExport]="true" [hasAdd]="true" [refreshData]="refreshHolidaysPrompt.bind(this)"\r
            [dialogDeletePrompt]="deleteHolidayPrompt.bind(this)" [onAddFn]="onCreate.bind(this)" dataKey="id"\r
            tblToolbar="vmd" (onViewClick)="onView($event)" (onModifyClick)="onEdit($event)"\r
            (toggleChange)="onToggleActive($event.data, { checked: $event.checked })">\r
        </app-tablev2>\r
    </div>\r
\r
    <!-- Import Dialog -->\r
    <app-ui-modal [(visible)]="showImportDialog" title="Import Holidays" [showFooter]="true"\r
        primaryButtonLabel="Import" secondaryButtonLabel="Cancel"\r
        [primaryButtonDisabled]="importing || importErrors.length > 0 || importPreviewData.length === 0"\r
        (primaryAction)="onImport()" (secondaryAction)="onCloseImportDialog()">\r
        <div class="import-dialog-content">\r
            <p class="mb-3">Upload a CSV or JSON file containing holiday data.</p>\r
            <input type="file" accept=".csv,.json" (change)="onFileSelect($event)" />\r
            <div *ngIf="importErrors.length > 0" class="import-errors mt-3">\r
                <h4>Validation Errors:</h4>\r
                <ul class="m-0 pl-3">\r
                    <li *ngFor="let error of importErrors">{{ error }}</li>\r
                </ul>\r
            </div>\r
            <div *ngIf="importPreviewData.length > 0 && importErrors.length === 0" class="mt-3">\r
                <h4>Preview ({{ importPreviewData.length }} items)</h4>\r
                <p>Ready to import.</p>\r
            </div>\r
        </div>\r
    </app-ui-modal>\r
\r
    <!-- Deactivate Confirm -->\r
    <app-ui-modal [(visible)]="showDeactivateModal" title="Confirm Deactivation" [showFooter]="true"\r
        primaryButtonLabel="Deactivate" secondaryButtonLabel="Cancel"\r
        (primaryAction)="confirmDeactivate()" (secondaryAction)="cancelDeactivate()">\r
        <p>Are you sure you want to deactivate <strong>{{ holidayToDeactivate?.name }}</strong>?</p>\r
    </app-ui-modal>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-active{border-left-color:#22c55e}.metric-card.metric-active .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-recurring{border-left-color:#0ea5e9}.metric-card.metric-recurring .metric-icon{background:#0ea5e91f;color:#0284c7}.metric-card.metric-one-time{border-left-color:#8b5cf6}.metric-card.metric-one-time .metric-icon{background:#8b5cf61f;color:#7c3aed}\n"]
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
  HolidayListComponent
};
