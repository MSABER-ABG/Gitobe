import {
  EntityType,
  Priority,
  SLAType
} from "./chunk-JEWEHLBC.js";
import {
  FilterSectionComponent,
  UiActionMenuComponent,
  UiPaginationComponent
} from "./chunk-6W2NGVGA.js";
import {
  SlaNavigationComponent
} from "./chunk-RDXMRG72.js";
import {
  UiStatusBadgeComponent
} from "./chunk-MYLRZCJR.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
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
  BehaviorSubject,
  BreadcrumbComponent,
  ButtonComponent,
  CaseDetailsService,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CheckboxModule,
  CommonModule,
  Component,
  ConfirmDialog,
  ConfirmDialogModule,
  ConfirmationService,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgIf,
  NgModel,
  Router,
  SharedService,
  Subject,
  TableModule,
  Tablev2Component,
  ToastrService,
  TooltipModule2 as TooltipModule,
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
  \u0275\u0275ProvidersFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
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
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
function SlaDefinitionListComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.activeFilterCount);
  }
}
function SlaDefinitionListComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 23);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 24)(4, "div", 25)(5, "app-input", 26);
    \u0275\u0275listener("optionSelected", function SlaDefinitionListComponent_Conditional_39_Template_app_input_optionSelected_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("status", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 27);
    \u0275\u0275listener("optionSelected", function SlaDefinitionListComponent_Conditional_39_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("priority", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-input", 28);
    \u0275\u0275listener("optionSelected", function SlaDefinitionListComponent_Conditional_39_Template_app_input_optionSelected_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("slaType", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-input", 29);
    \u0275\u0275listener("optionSelected", function SlaDefinitionListComponent_Conditional_39_Template_app_input_optionSelected_8_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("entityType", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 30)(10, "button", 31);
    \u0275\u0275listener("click", function SlaDefinitionListComponent_Conditional_39_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearFilters());
    });
    \u0275\u0275element(11, "i", 32);
    \u0275\u0275text(12, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("status"))("ngModel", ctx_r0.getFilterValue("status"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("priority"))("ngModel", ctx_r0.getFilterValue("priority"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("slaType"))("ngModel", ctx_r0.getFilterValue("slaType"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("entityType"))("ngModel", ctx_r0.getFilterValue("entityType"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.activeFilterCount === 0);
  }
}
function SlaDefinitionListComponent_app_tablev2_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tablev2", 33);
    \u0275\u0275listener("onViewClick", function SlaDefinitionListComponent_app_tablev2_41_Template_app_tablev2_onViewClick_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewDefinition($event));
    })("onModifyClick", function SlaDefinitionListComponent_app_tablev2_41_Template_app_tablev2_onModifyClick_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.editDefinition($event));
    })("toggleChange", function SlaDefinitionListComponent_app_tablev2_41_Template_app_tablev2_toggleChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleActive($event.data));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("tblData", ctx_r0.tableData)("tblHeader", ctx_r0.tableHeader)("loading", ctx_r0.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", ctx_r0.refreshDefinitionsPrompt.bind(ctx_r0))("dialogDeletePrompt", ctx_r0.deleteDefinitionPrompt.bind(ctx_r0))("onAddFn", ctx_r0.createNew.bind(ctx_r0));
  }
}
var SlaDefinitionListComponent = class _SlaDefinitionListComponent {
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
    return this.definitions.filter((d) => d.isActive).length;
  }
  get inactiveDefinitions() {
    return this.definitions.filter((d) => !d.isActive).length;
  }
  tableData = [];
  tableHeader = [{
    displayName: "SLA Name",
    property: "name",
    actualName: "name"
  }, {
    displayName: "Type",
    property: "slaTypeLabel",
    actualName: "slaTypeLabel"
  }, {
    displayName: "Priority",
    property: "priority",
    actualName: "priority"
  }, {
    displayName: "Entity",
    property: "entityTypeLabel",
    actualName: "entityTypeLabel"
  }, {
    displayName: "Target",
    property: "targetDurationLabel",
    actualName: "targetDurationLabel"
  }, {
    displayName: "Warning",
    property: "warningLabel",
    actualName: "warningLabel"
  }, {
    displayName: "Created By",
    property: "createdByLabel",
    actualName: "createdByLabel"
  }, {
    displayName: "Created Date",
    property: "createdAtLabel",
    actualName: "createdAtLabel"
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
  breadcrumbs = [];
  error = null;
  // Pagination
  pageSize = this.DEFAULT_PAGE_SIZE;
  currentPage = 1;
  // Filters
  slaTypeFilter = [];
  priorityFilter = [];
  entityTypeFilter = [];
  activeFilter = null;
  filterItems = [];
  // Confirmation Dialogs
  showDeleteDialog = false;
  showDeactivateDialog = false;
  selectedDefinition = null;
  // Filter Logic
  isFilterVisible = false;
  searchTerm = "";
  filters = {
    slaType: [],
    priority: [],
    entityType: [],
    isActive: null
  };
  // Sorting Logic
  sortField = "";
  sortOrder = 1;
  userOptions = [];
  destroy$ = new Subject();
  refresh$ = new Subject();
  searchSubject$ = new BehaviorSubject("");
  constructor(slaConfigService, router, cdr, confirmationService, toastr, sharedService, caseDetailsService) {
    this.slaConfigService = slaConfigService;
    this.router = router;
    this.cdr = cdr;
    this.confirmationService = confirmationService;
    this.toastr = toastr;
    this.sharedService = sharedService;
    this.caseDetailsService = caseDetailsService;
  }
  ngOnInit() {
    this.loadUsers();
    this.initializeFilterItems();
    this.setupSearchDebounce();
    this.setupPolling();
  }
  loadUsers() {
    this.caseDetailsService.getDropdownDataUsingFieldId("CREATED_BY").pipe(tap((response) => {
      if (response && response.data) {
        this.userOptions = response.data.map((item) => this.sharedService.normalizeUserOption(item));
      }
      this.cdr.markForCheck();
    }), catchError(() => of([])), takeUntil(this.destroy$)).subscribe();
  }
  getUserName(userId) {
    if (!userId) return "-";
    const user = this.userOptions.find((u) => u.id === userId || u.identity === userId || u.userId === userId || u.value === userId || u.code === userId);
    return user ? this.sharedService.formatUserDisplayName(user, userId) : userId;
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeFilterItems() {
    this.breadcrumbs = [{
      label: "SLA Management",
      url: "/main/sla"
    }, {
      label: "SLA Definitions"
    }];
    this.filterItems = [{
      id: "slaType",
      label: "SLA Type",
      type: "dropdown",
      value: this.slaTypeFilter,
      options: [
        {
          label: "Response Time",
          value: SLAType.RESPONSE_TIME
        },
        {
          label: "Resolution Time",
          value: SLAType.RESOLUTION_TIME
        }
        // { label: 'Acknowledgment Time', value: SLAType.ACKNOWLEDGMENT_TIME }
      ],
      placeholder: "Select SLA types",
      multiple: true
    }, {
      id: "priority",
      label: "Priority",
      type: "dropdown",
      value: this.priorityFilter,
      options: [
        {
          label: "Critical",
          value: "CRITICAL"
        },
        // Assuming CRITICAL exists in backend/frontend mapping
        {
          label: "High",
          value: Priority.HIGH
        },
        {
          label: "Medium",
          value: Priority.MEDIUM
        },
        {
          label: "Low",
          value: Priority.LOW
        }
      ],
      placeholder: "Select priorities",
      multiple: true
    }, {
      id: "entityType",
      label: "Entity Type",
      type: "dropdown",
      value: this.entityTypeFilter,
      options: [{
        label: "Case",
        value: EntityType.CASE
      }, {
        label: "Task",
        value: EntityType.TASK
      }, {
        label: "Inquiry",
        value: EntityType.INQUIRY
      }],
      placeholder: "Select entity types",
      multiple: true
    }, {
      id: "isActive",
      label: "Active Only",
      type: "checkbox",
      value: this.activeFilter === true
    }];
  }
  get activeFilterCount() {
    let count = 0;
    if (this.filters.slaType && this.filters.slaType.length > 0) count++;
    if (this.filters.priority && this.filters.priority.length > 0) count++;
    if (this.filters.entityType && this.filters.entityType.length > 0) count++;
    if (this.filters.isActive !== null && this.filters.isActive !== void 0) count++;
    return count;
  }
  get activeFiltersSummary() {
    if (this.activeFilterCount === 0) return "Filter and search";
    const labels = [];
    if (this.filters.slaType && this.filters.slaType.length > 0) labels.push("SLA Type");
    if (this.filters.priority && this.filters.priority.length > 0) labels.push("Priority");
    if (this.filters.entityType && this.filters.entityType.length > 0) labels.push("Entity Type");
    if (this.filters.isActive !== null && this.filters.isActive !== void 0) labels.push("Status");
    return "Filtered by: " + labels.join(", ");
  }
  setupSearchDebounce() {
    this.searchSubject$.pipe(debounceTime(this.SEARCH_DEBOUNCE_MS), tap(() => this.applyFilters()), takeUntil(this.destroy$)).subscribe();
  }
  setupPolling() {
    merge(this.refresh$.pipe(startWith(null)), interval(this.POLLING_INTERVAL_MS)).pipe(switchMap(() => this.loadDefinitions()), takeUntil(this.destroy$)).subscribe();
  }
  loadDefinitions() {
    this.loading = true;
    this.sharedService.isLoading.next(true);
    this.error = null;
    this.cdr.markForCheck();
    return this.slaConfigService.getAllSLADefinitions(
      0,
      1e3
      // Fetch a large batch to simulate "all" for client-side processing
    ).pipe(tap((response) => {
      this.definitions = response.content || [];
      this.applyFilters();
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
    }), catchError((err) => {
      this.error = "Failed to load SLA definitions.";
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
      return of({
        content: [],
        totalElements: 0
      });
    }));
  }
  applyFilters() {
    let filtered = [...this.definitions];
    if (this.slaTypeFilter.length > 0) {
      filtered = filtered.filter((d) => this.slaTypeFilter.includes(d.slaType));
    }
    if (this.priorityFilter.length > 0) {
      filtered = filtered.filter((d) => this.priorityFilter.includes(d.priority));
    }
    if (this.entityTypeFilter.length > 0) {
      filtered = filtered.filter((d) => d.entityType && this.entityTypeFilter.includes(d.entityType));
    }
    if (this.activeFilter !== null) {
      filtered = filtered.filter((d) => d.isActive === this.activeFilter);
    }
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter((d) => d.name?.toLowerCase().includes(q) || d.description?.toLowerCase().includes(q));
    }
    this.filteredDefinitions = filtered;
    this.totalRecords = filtered.length;
    this.currentPage = 1;
    this.updatePagination();
    this.syncTableData();
    this.cdr.markForCheck();
  }
  updatePagination() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedDefinitions = this.filteredDefinitions.slice(start, end);
  }
  onFilterChange(event) {
    if (event.filterId === "slaType") this.slaTypeFilter = event.value || [];
    if (event.filterId === "priority") this.priorityFilter = event.value || [];
    if (event.filterId === "entityType") this.entityTypeFilter = event.value || [];
    if (event.filterId === "isActive") this.activeFilter = event.value === true ? true : null;
    if (event["slaType"] !== void 0) this.slaTypeFilter = event["slaType"];
    if (event["priority"] !== void 0) this.priorityFilter = event["priority"];
    if (event["entityType"] !== void 0) this.entityTypeFilter = event["entityType"];
    if (event["isActive"] !== void 0) this.activeFilter = event["isActive"];
    this.applyFilters();
  }
  onSearch(value) {
    this.searchTerm = value;
    this.searchSubject$.next(value);
  }
  onPageChange(event) {
    this.currentPage = (event.page || 0) + 1;
    this.pageSize = event.rows;
    this.cdr.markForCheck();
  }
  // Modern Filter Logic
  getFilterOptions(type) {
    if (type === "status") {
      return [{
        label: "Active",
        value: true
      }, {
        label: "Inactive",
        value: false
      }];
    }
    if (type === "priority") {
      return [{
        label: "Critical",
        value: "CRITICAL"
      }, {
        label: "High",
        value: Priority.HIGH
      }, {
        label: "Medium",
        value: Priority.MEDIUM
      }, {
        label: "Low",
        value: Priority.LOW
      }];
    }
    if (type === "slaType") {
      return [{
        label: "Response Time",
        value: SLAType.RESPONSE_TIME
      }, {
        label: "Resolution Time",
        value: SLAType.RESOLUTION_TIME
      }];
    }
    if (type === "entityType") {
      return [{
        label: "Case",
        value: EntityType.CASE
      }, {
        label: "Task",
        value: EntityType.TASK
      }, {
        label: "Inquiry",
        value: EntityType.INQUIRY
      }];
    }
    return [];
  }
  updateFilterValue(type, value) {
    if (type === "status") this.filters.isActive = value;
    else if (type === "priority") this.filters.priority = value ? [value] : [];
    else if (type === "slaType") this.filters.slaType = value ? [value] : [];
    else if (type === "entityType") this.filters.entityType = value ? [value] : [];
  }
  getFilterValue(type) {
    if (type === "status") return this.filters.isActive;
    if (type === "priority") return this.filters.priority[0];
    if (type === "slaType") return this.filters.slaType[0];
    if (type === "entityType") return this.filters.entityType[0];
    return null;
  }
  onInlineFilterChange(type, value) {
    this.updateFilterValue(type, value);
    this.slaTypeFilter = [...this.filters.slaType];
    this.priorityFilter = [...this.filters.priority];
    this.entityTypeFilter = [...this.filters.entityType];
    this.activeFilter = this.filters.isActive;
    this.applyFilters();
    this.cdr.markForCheck();
  }
  applyFilter() {
    this.slaTypeFilter = this.filters.slaType;
    this.priorityFilter = this.filters.priority;
    this.entityTypeFilter = this.filters.entityType;
    this.activeFilter = this.filters.isActive;
    this.applyFilters();
  }
  clearFilters() {
    this.filters = {
      slaType: [],
      priority: [],
      entityType: [],
      isActive: null
    };
    this.slaTypeFilter = [];
    this.priorityFilter = [];
    this.entityTypeFilter = [];
    this.activeFilter = null;
    this.searchTerm = "";
    this.applyFilters();
  }
  onSearchInput(event) {
    const value = event.target.value;
    this.searchTerm = value;
    this.searchSubject$.next(value);
  }
  onSortColumn(field) {
    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 1 ? -1 : 1;
    } else {
      this.sortField = field;
      this.sortOrder = 1;
    }
    this.applySort();
  }
  applySort() {
    if (!this.sortField) return;
    this.filteredDefinitions.sort((a, b) => {
      const valA = a[this.sortField];
      const valB = b[this.sortField];
      if (valA < valB) return -1 * this.sortOrder;
      if (valA > valB) return 1 * this.sortOrder;
      return 0;
    });
    this.updatePagination();
    this.cdr.markForCheck();
  }
  refresh() {
    this.refresh$.next();
  }
  createNew() {
    this.router.navigate(["/main/sla/config/sla-definitions/new"]);
  }
  refreshDefinitionsPrompt() {
    return __async(this, null, function* () {
      const response = yield firstValueFrom(this.slaConfigService.getAllSLADefinitions(0, 1e3));
      this.definitions = response.content || [];
      this.applyFilters();
      return this.tableData;
    });
  }
  deleteDefinitionPrompt(id) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.slaConfigService.deleteSLADefinition(id));
        yield this.refreshDefinitionsPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  viewDefinition(def) {
    this.router.navigate(["/main/sla/config/sla-definitions", def.id]);
  }
  editDefinition(def) {
    this.router.navigate(["/main/sla/config/sla-definitions", def.id, "edit"]);
  }
  confirmDelete(def) {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete <strong>${def.name}</strong>?`,
      header: "Confirm Delete",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Delete",
      rejectLabel: "Cancel",
      accept: () => {
        this.deleteDefinition(def.id);
      }
    });
  }
  deleteDefinition(id) {
    this.sharedService.isLoading.next(true);
    this.slaConfigService.deleteSLADefinition(id).pipe(tap(() => {
      this.toastr.success("SLA Definition deleted successfully");
      this.sharedService.isLoading.next(false);
      this.refresh();
    }), catchError((err) => {
      this.toastr.warning("Failed to delete SLA Definition");
      this.sharedService.isLoading.next(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  // Toggle Active
  toggleActive(def) {
    if (def.isActive) {
      this.confirmationService.confirm({
        message: `Deactivating <strong>${def.name}</strong> will affect new SLAs. Are you sure?`,
        header: "Confirm Deactivation",
        icon: "pi pi-info-circle",
        acceptLabel: "Deactivate",
        rejectLabel: "Cancel",
        accept: () => {
          this.updateStatus(def, false);
        }
      });
    } else {
      this.updateStatus(def, true);
    }
  }
  updateStatus(def, isActive) {
    const req = __spreadProps(__spreadValues({}, def), {
      isActive
    });
    this.sharedService.isLoading.next(true);
    this.slaConfigService.updateSLADefinition(def.id, req).pipe(tap(() => {
      this.toastr.success(`SLA Definition ${isActive ? "activated" : "deactivated"} successfully`);
      this.sharedService.isLoading.next(false);
      this.refresh();
    }), catchError(() => {
      this.toastr.warning(`Failed to ${isActive ? "activate" : "deactivate"} SLA Definition`);
      this.sharedService.isLoading.next(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  duplicateDefinition(def) {
    const dupe = __spreadProps(__spreadValues({}, def), {
      id: void 0,
      name: def.name + " (Copy)",
      isActive: false
    });
    this.slaConfigService.createSLADefinition(dupe).pipe(tap((newDef) => {
      this.refresh();
      if (newDef && newDef.id) {
        this.router.navigate(["/main/sla/config/sla-definitions", newDef.id, "edit"]);
      }
    }), catchError(() => of(null)), takeUntil(this.destroy$)).subscribe();
  }
  exportToExcel() {
  }
  getActionMenuItems(def) {
    return [{
      label: "View",
      icon: "pi pi-eye",
      command: () => this.viewDefinition(def)
    }, {
      label: "Edit",
      icon: "pi pi-pencil",
      command: () => this.editDefinition(def)
    }, {
      label: "Duplicate",
      icon: "pi pi-copy",
      command: () => this.duplicateDefinition(def)
    }, {
      label: def.isActive ? "Deactivate" : "Activate",
      icon: def.isActive ? "pi pi-ban" : "pi pi-check",
      command: () => this.toggleActive(def)
    }, {
      label: "Delete",
      icon: "pi pi-trash",
      styleClass: "text-red-500",
      command: () => this.confirmDelete(def)
    }];
  }
  getStatusValue(isActive) {
    return isActive ? "active" : "paused";
  }
  getPriorityStatus(priority) {
    switch (priority?.toUpperCase()) {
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
  getStatusBadgeVariant(isActive) {
    return isActive ? "solid" : "outlined";
  }
  formatDuration(mins) {
    if (!mins) return "N/A";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h`;
    return `${m}m`;
  }
  getPriorityBadgeClass(priority) {
    switch (priority?.toUpperCase()) {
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
  getStatusBadgeClass(isActive) {
    return isActive ? "badge-green" : "badge-red";
  }
  getSlaTypeLabel(type) {
    switch (type) {
      case SLAType.RESPONSE_TIME:
        return "Response Time";
      case SLAType.RESOLUTION_TIME:
        return "Resolution Time";
      case SLAType.ACKNOWLEDGMENT_TIME:
        return "Acknowledgment Time";
      default:
        return type;
    }
  }
  getEntityTypeLabel(type) {
    if (!type) return "-";
    switch (type) {
      case EntityType.CASE:
        return "Case";
      case EntityType.TASK:
        return "Task";
      case EntityType.INQUIRY:
        return "Inquiry";
      case EntityType.ALERT:
        return "Alert";
      case EntityType.TICKET:
        return "Ticket";
      case EntityType.REQUEST:
        return "Request";
      default:
        return type;
    }
  }
  syncTableData() {
    this.tableData = this.filteredDefinitions.map((definition) => __spreadProps(__spreadValues({}, definition), {
      slaTypeLabel: this.getSlaTypeLabel(definition.slaType),
      entityTypeLabel: this.getEntityTypeLabel(definition.entityType),
      targetDurationLabel: this.formatDuration(definition.targetMinutes),
      warningLabel: `${definition.warningThreshold}%`,
      createdByLabel: this.getUserName(definition.createdBy),
      createdAtLabel: definition.createdAt ? new Date(definition.createdAt).toLocaleString() : "-",
      isActiveToggle: definition.isActive ? "Yes" : "No",
      rowToolbar: "vmd"
    }));
  }
  static \u0275fac = function SlaDefinitionListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaDefinitionListComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ConfirmationService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(SharedService), \u0275\u0275directiveInject(CaseDetailsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaDefinitionListComponent,
    selectors: [["app-sla-definition-list"]],
    standalone: true,
    features: [\u0275\u0275ProvidersFeature([ConfirmationService]), \u0275\u0275StandaloneFeature],
    decls: 43,
    vars: 10,
    consts: [[1, "sla-definition-list-container", "ace-list-page"], [1, "sla-def-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "sla-def-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "filter-badge-inline"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-list"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "pi", "pi-check-circle"], [1, "metric-card", "metric-inactive"], [1, "pi", "pi-times-circle"], [1, "section-container", "ace-template-container", "ace-filter-section"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "onViewClick", "onModifyClick", "toggleChange", 4, "ngIf"], ["styleClass", "confirm-dialog-w-450"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Status", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Priority", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "SLA Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Entity Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]],
    template: function SlaDefinitionListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sla-navigation");
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "span", 3);
        \u0275\u0275text(5, "SLA Definitions");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
        \u0275\u0275listener("click", function SlaDefinitionListComponent_Template_button_click_7_listener() {
          return ctx.isFilterVisible = !ctx.isFilterVisible;
        });
        \u0275\u0275element(8, "i");
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "Filters");
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, SlaDefinitionListComponent_Conditional_11_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 7)(14, "div", 8)(15, "div", 9)(16, "div", 10);
        \u0275\u0275element(17, "i", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 12)(19, "div", 13);
        \u0275\u0275text(20, "Total Definitions");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 14);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 15)(24, "div", 10);
        \u0275\u0275element(25, "i", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "div", 12)(27, "div", 13);
        \u0275\u0275text(28, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 14);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(31, "div", 17)(32, "div", 10);
        \u0275\u0275element(33, "i", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 12)(35, "div", 13);
        \u0275\u0275text(36, "Inactive");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 14);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(39, SlaDefinitionListComponent_Conditional_39_Template, 13, 17, "div", 19);
        \u0275\u0275elementStart(40, "div", 20);
        \u0275\u0275template(41, SlaDefinitionListComponent_app_tablev2_41_Template, 1, 9, "app-tablev2", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275element(42, "p-confirmDialog", 22);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275classProp("active", ctx.isFilterVisible);
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.activeFilterCount > 0 ? "pi pi-filter-fill" : "pi pi-filter");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.activeFilterCount > 0 ? 11 : -1);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.totalDefinitions);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.activeDefinitions);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.inactiveDefinitions);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isFilterVisible ? 39 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loadGrid);
      }
    },
    dependencies: [CommonModule, NgIf, FormsModule, NgControlStatus, NgModel, BreadcrumbComponent, SlaNavigationComponent, TableModule, TooltipModule, CheckboxModule, InputComponent, ConfirmDialogModule, ConfirmDialog, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaDefinitionListComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-definition-list",
      standalone: true,
      imports: [CommonModule, FormsModule, BreadcrumbComponent, ButtonComponent, UiButtonComponent, FilterSectionComponent, UiLoadingComponent, UiEmptyStateComponent, UiPaginationComponent, UiModalComponent, UiActionMenuComponent, UiStatusBadgeComponent, SlaNavigationComponent, TableModule, TooltipModule, CheckboxModule, InputComponent, ConfirmDialogModule, Tablev2Component],
      providers: [ConfirmationService],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="sla-definition-list-container ace-list-page">\r
    <app-sla-navigation></app-sla-navigation>\r
\r
    <div class="sla-def-header ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="sla-def-title ace-list-title">SLA Definitions</span>\r
        </div>\r
        <div class="header-actions ace-list-actions">\r
            <button type="button" class="ace-filter-chip" [class.active]="isFilterVisible"\r
                (click)="isFilterVisible = !isFilterVisible">\r
                <i [class]="activeFilterCount > 0 ? 'pi pi-filter-fill' : 'pi pi-filter'"></i>\r
                <span>Filters</span>\r
                @if (activeFilterCount > 0) {\r
                <span class="filter-badge-inline">{{ activeFilterCount }}</span>\r
                }\r
            </button>\r
            <app-breadcrumb></app-breadcrumb>\r
        </div>\r
    </div>\r
\r
    <!-- Metrics -->\r
    <div class="section-card metrics-section">\r
        <div class="metrics-grid">\r
            <div class="metric-card metric-total">\r
                <div class="metric-icon"><i class="pi pi-list"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Total Definitions</div>\r
                    <div class="metric-value">{{ totalDefinitions }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-active">\r
                <div class="metric-icon"><i class="pi pi-check-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Active</div>\r
                    <div class="metric-value">{{ activeDefinitions }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-inactive">\r
                <div class="metric-icon"><i class="pi pi-times-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Inactive</div>\r
                    <div class="metric-value">{{ inactiveDefinitions }}</div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Inline Filter Section -->\r
    @if (isFilterVisible) {\r
    <div class="section-container ace-template-container ace-filter-section">\r
        <div class="section-title">Filters</div>\r
        <div class="section-content ace-template-container__body">\r
            <div class="ace-filter-grid">\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('status')"\r
                    [ngModel]="getFilterValue('status')" (optionSelected)="onInlineFilterChange('status', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Status" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('priority')"\r
                    [ngModel]="getFilterValue('priority')" (optionSelected)="onInlineFilterChange('priority', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Priority" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('slaType')"\r
                    [ngModel]="getFilterValue('slaType')" (optionSelected)="onInlineFilterChange('slaType', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="SLA Type" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('entityType')"\r
                    [ngModel]="getFilterValue('entityType')" (optionSelected)="onInlineFilterChange('entityType', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Entity Type" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
            </div>\r
            <div class="ace-filter-actions">\r
                <button type="button" class="ace-filter-clear-btn" [disabled]="activeFilterCount === 0"\r
                    (click)="clearFilters()">\r
                    <i class="pi pi-filter-slash"></i>\r
                    Clear All Filters\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
    }\r
\r
    <div class="mt-3">\r
        <app-tablev2 *ngIf="loadGrid" [tblData]="tableData" [tblHeader]="tableHeader" [loading]="loading"\r
            [canRefresh]="true" [canExport]="true" [hasAdd]="true"\r
            [refreshData]="refreshDefinitionsPrompt.bind(this)" [dialogDeletePrompt]="deleteDefinitionPrompt.bind(this)"\r
            [onAddFn]="createNew.bind(this)" dataKey="id" tblToolbar="vmd" (onViewClick)="viewDefinition($event)"\r
            (onModifyClick)="editDefinition($event)" (toggleChange)="toggleActive($event.data)">\r
        </app-tablev2>\r
    </div>\r
\r
    <!-- Common Confirmation Dialog -->\r
    <p-confirmDialog styleClass="confirm-dialog-w-450"></p-confirmDialog>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-active{border-left-color:#22c55e}.metric-card.metric-active .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive{border-left-color:#94a3b8}.metric-card.metric-inactive .metric-icon{background:#94a3b81f;color:#475569}\n"]
    }]
  }], () => [{
    type: SlaConfigService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }, {
    type: ConfirmationService
  }, {
    type: ToastrService
  }, {
    type: SharedService
  }, {
    type: CaseDetailsService
  }], null);
})();
export {
  SlaDefinitionListComponent
};
