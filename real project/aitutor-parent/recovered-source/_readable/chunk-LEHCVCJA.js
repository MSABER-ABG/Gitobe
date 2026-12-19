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
  BreadcrumbComponent,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  InputComponent,
  NgIf,
  Router,
  Subject,
  Tablev2Component,
  catchError,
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
function EscalationMatrixListComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 25);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 26)(4, "div", 27)(5, "app-input", 28);
    \u0275\u0275listener("optionSelected", function EscalationMatrixListComponent_Conditional_37_Template_app_input_optionSelected_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSlaDefinitionFilter($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 29);
    \u0275\u0275listener("optionSelected", function EscalationMatrixListComponent_Conditional_37_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onActiveStatusFilter($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 30)(8, "button", 31);
    \u0275\u0275listener("click", function EscalationMatrixListComponent_Conditional_37_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275element(9, "i", 32);
    \u0275\u0275text(10, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.slaDefinitionOptions);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.activeStatusOptions);
  }
}
function EscalationMatrixListComponent_app_ui_loading_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading");
  }
}
function EscalationMatrixListComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "app-ui-empty-state", 34);
    \u0275\u0275listener("action", function EscalationMatrixListComponent_div_39_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onRefresh());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.error);
  }
}
function EscalationMatrixListComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "app-ui-empty-state", 35);
    \u0275\u0275listener("action", function EscalationMatrixListComponent_div_40_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCreate());
    });
    \u0275\u0275elementEnd()();
  }
}
function EscalationMatrixListComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "app-tablev2", 37);
    \u0275\u0275listener("onViewClick", function EscalationMatrixListComponent_div_41_Template_app_tablev2_onViewClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onView($event));
    })("onModifyClick", function EscalationMatrixListComponent_div_41_Template_app_tablev2_onModifyClick_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEdit($event));
    })("toggleChange", function EscalationMatrixListComponent_div_41_Template_app_tablev2_toggleChange_1_listener($event) {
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
    \u0275\u0275property("tblData", ctx_r1.tableData)("tblHeader", ctx_r1.tableHeader)("loading", ctx_r1.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", ctx_r1.refreshMatricesPrompt.bind(ctx_r1))("dialogDeletePrompt", ctx_r1.deleteMatrixPrompt.bind(ctx_r1))("onAddFn", ctx_r1.onCreate.bind(ctx_r1));
  }
}
var EscalationMatrixListComponent = class _EscalationMatrixListComponent {
  slaConfigService;
  router;
  cdr;
  POLLING_INTERVAL_MS = 6e4;
  showFilters = false;
  matrices = [];
  filteredMatrices = [];
  slaDefinitions = [];
  loading = false;
  error = null;
  get totalMatrices() {
    return this.matrices.length;
  }
  get activeMatrices() {
    return this.matrices.filter((m) => m.isActive).length;
  }
  get inactiveMatrices() {
    return this.matrices.filter((m) => !m.isActive).length;
  }
  loadGrid = true;
  tableData = [];
  tableHeader = [{
    displayName: "Matrix Name",
    property: "name",
    actualName: "name"
  }, {
    displayName: "Description",
    property: "description",
    actualName: "description"
  }, {
    displayName: "SLA Definition",
    property: "slaDefinitionName",
    actualName: "slaDefinitionName"
  }, {
    displayName: "Levels",
    property: "levelsCount",
    actualName: "levelsCount"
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
  selectedSlaDefinitionId = null;
  selectedActiveStatus = null;
  slaDefinitionOptions = [];
  activeStatusOptions = [{
    label: "Active",
    value: "ACTIVE"
  }, {
    label: "Inactive",
    value: "INACTIVE"
  }];
  showDeleteModal = false;
  showDeactivateModal = false;
  matrixToDelete = null;
  matrixToDeactivate = null;
  destroy$ = new Subject();
  refresh$ = new Subject();
  constructor(slaConfigService, router, cdr) {
    this.slaConfigService = slaConfigService;
    this.router = router;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.loadSlaDefinitions();
    this.setupPolling();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupPolling() {
    merge(this.refresh$.pipe(startWith(null)), interval(this.POLLING_INTERVAL_MS)).pipe(switchMap(() => this.loadMatrices()), takeUntil(this.destroy$)).subscribe();
  }
  loadSlaDefinitions() {
    this.slaConfigService.getAllSLADefinitions().pipe(tap((response) => {
      const definitions = Array.isArray(response) ? response : response?.content || response?.data?.content || response?.data || [];
      this.slaDefinitions = definitions;
      this.slaDefinitionOptions = [{
        label: "All SLA Definitions",
        value: null
      }, ...definitions.map((def) => ({
        label: def.name || "Unnamed",
        value: def.id
      }))];
      this.cdr.markForCheck();
    }), catchError(() => of([])), takeUntil(this.destroy$)).subscribe();
  }
  loadMatrices() {
    this.loading = true;
    this.cdr.markForCheck();
    return this.slaConfigService.getAllEscalationMatrices().pipe(tap((matrices) => {
      this.matrices = matrices;
      this.applyFilters();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load matrices";
      this.loading = false;
      this.cdr.markForCheck();
      return of([]);
    }));
  }
  applyFilters() {
    let filtered = [...this.matrices];
    if (this.selectedSlaDefinitionId !== null) {
      filtered = filtered.filter((m) => m.slaDefinitionId === this.selectedSlaDefinitionId);
    }
    if (this.selectedActiveStatus !== null) {
      const isActive = this.selectedActiveStatus === "ACTIVE";
      filtered = filtered.filter((m) => m.isActive === isActive);
    }
    this.filteredMatrices = filtered;
    this.syncTableData();
    this.cdr.markForCheck();
  }
  onSlaDefinitionFilter(value) {
    this.selectedSlaDefinitionId = value != null && value !== "" ? Number(value) : null;
    this.applyFilters();
  }
  onActiveStatusFilter(value) {
    this.selectedActiveStatus = value || null;
    this.applyFilters();
  }
  clearFilters() {
    this.selectedSlaDefinitionId = null;
    this.selectedActiveStatus = null;
    this.applyFilters();
  }
  onRefresh() {
    this.refresh$.next();
  }
  onCreate() {
    this.router.navigate(["/main/sla/config/escalation-matrices/new"]);
  }
  refreshMatricesPrompt() {
    return __async(this, null, function* () {
      const matrices = yield firstValueFrom(this.slaConfigService.getAllEscalationMatrices());
      this.matrices = matrices || [];
      this.applyFilters();
      return this.tableData;
    });
  }
  deleteMatrixPrompt(matrixId) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.slaConfigService.deleteEscalationMatrix(matrixId));
        yield this.refreshMatricesPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  onView(matrix) {
    this.router.navigate(["/main/sla/config/escalation-matrices", matrix.id]);
  }
  onEdit(matrix) {
    this.router.navigate(["/main/sla/config/escalation-matrices", matrix.id, "edit"]);
  }
  onDelete(matrix) {
    this.matrixToDelete = matrix;
    this.showDeleteModal = true;
  }
  confirmDelete() {
    if (!this.matrixToDelete) return;
    this.slaConfigService.deleteEscalationMatrix(this.matrixToDelete.id).pipe(tap(() => {
      this.showDeleteModal = false;
      this.matrixToDelete = null;
      this.refresh$.next();
    }), catchError(() => of(null)), takeUntil(this.destroy$)).subscribe();
  }
  cancelDelete() {
    this.showDeleteModal = false;
    this.matrixToDelete = null;
  }
  onToggleActive(matrix, event) {
    const newStatus = event.checked;
    if (!newStatus) {
      this.matrixToDeactivate = matrix;
      this.showDeactivateModal = true;
      setTimeout(() => {
        matrix.isActive = !newStatus;
        this.cdr.markForCheck();
      }, 0);
    } else {
      this.updateMatrixStatus(matrix, newStatus);
    }
  }
  confirmDeactivate() {
    if (!this.matrixToDeactivate) return;
    this.updateMatrixStatus(this.matrixToDeactivate, false);
    this.showDeactivateModal = false;
    this.matrixToDeactivate = null;
  }
  cancelDeactivate() {
    this.showDeactivateModal = false;
    this.matrixToDeactivate = null;
  }
  updateMatrixStatus(matrix, isActive) {
    const request = __spreadProps(__spreadValues({}, matrix), {
      isActive
    });
    this.slaConfigService.updateEscalationMatrix(matrix.id, request).pipe(tap(() => this.refresh$.next()), catchError(() => {
      matrix.isActive = !isActive;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  getSlaDefinitionName(id) {
    if (!Array.isArray(this.slaDefinitions)) return "Unknown";
    return this.slaDefinitions.find((d) => d.id === id)?.name || "Unknown";
  }
  getEscalationLevelsCount(matrix) {
    const count = matrix.escalationLevels?.length || 0;
    return `${count} Level${count !== 1 ? "s" : ""}`;
  }
  syncTableData() {
    this.tableData = this.filteredMatrices.map((matrix) => __spreadProps(__spreadValues({}, matrix), {
      slaDefinitionName: this.getSlaDefinitionName(matrix.slaDefinitionId),
      levelsCount: this.getEscalationLevelsCount(matrix),
      isActiveToggle: matrix.isActive ? "Yes" : "No",
      rowToolbar: "vmd"
    }));
  }
  static \u0275fac = function EscalationMatrixListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EscalationMatrixListComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _EscalationMatrixListComponent,
    selectors: [["app-escalation-matrix-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 54,
    vars: 16,
    consts: [[1, "escalation-matrix-list-container", "ace-list-page"], [1, "escalation-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "escalation-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-sitemap"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-inactive"], [1, "mdi", "mdi-close-circle-outline"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["class", "mt-1", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Confirm Delete", "primaryButtonLabel", "Delete", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], ["title", "Confirm Deactivation", "primaryButtonLabel", "Deactivate", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "inputLabel", "SLA Definition", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All SLA Definitions", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], [1, "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-sitemap", "title", "No Matrices Found", "description", "Create a new escalation matrix to get started.", "actionLabel", "Create Matrix", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]],
    template: function EscalationMatrixListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Escalation Matrices");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function EscalationMatrixListComponent_Template_button_click_6_listener() {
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
        \u0275\u0275text(18, "Total Matrices");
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
        \u0275\u0275template(37, EscalationMatrixListComponent_Conditional_37_Template, 11, 4, "div", 19)(38, EscalationMatrixListComponent_app_ui_loading_38_Template, 1, 0, "app-ui-loading", 20)(39, EscalationMatrixListComponent_div_39_Template, 2, 1, "div", 21)(40, EscalationMatrixListComponent_div_40_Template, 2, 0, "div", 20)(41, EscalationMatrixListComponent_div_41_Template, 2, 9, "div", 22);
        \u0275\u0275elementStart(42, "app-ui-modal", 23);
        \u0275\u0275twoWayListener("visibleChange", function EscalationMatrixListComponent_Template_app_ui_modal_visibleChange_42_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showDeleteModal, $event) || (ctx.showDeleteModal = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function EscalationMatrixListComponent_Template_app_ui_modal_primaryAction_42_listener() {
          return ctx.confirmDelete();
        })("secondaryAction", function EscalationMatrixListComponent_Template_app_ui_modal_secondaryAction_42_listener() {
          return ctx.cancelDelete();
        });
        \u0275\u0275elementStart(43, "p");
        \u0275\u0275text(44, "Are you sure you want to delete ");
        \u0275\u0275elementStart(45, "strong");
        \u0275\u0275text(46);
        \u0275\u0275elementEnd();
        \u0275\u0275text(47, "?");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(48, "app-ui-modal", 24);
        \u0275\u0275twoWayListener("visibleChange", function EscalationMatrixListComponent_Template_app_ui_modal_visibleChange_48_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showDeactivateModal, $event) || (ctx.showDeactivateModal = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function EscalationMatrixListComponent_Template_app_ui_modal_primaryAction_48_listener() {
          return ctx.confirmDeactivate();
        })("secondaryAction", function EscalationMatrixListComponent_Template_app_ui_modal_secondaryAction_48_listener() {
          return ctx.cancelDeactivate();
        });
        \u0275\u0275elementStart(49, "p");
        \u0275\u0275text(50, "Deactivating ");
        \u0275\u0275elementStart(51, "strong");
        \u0275\u0275text(52);
        \u0275\u0275elementEnd();
        \u0275\u0275text(53, " will stop escalations.");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", ctx.showFilters);
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate(ctx.totalMatrices);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.activeMatrices);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.inactiveMatrices);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showFilters ? 37 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.filteredMatrices.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.error);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showDeleteModal);
        \u0275\u0275property("showFooter", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.matrixToDelete == null ? null : ctx.matrixToDelete.name);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("visible", ctx.showDeactivateModal);
        \u0275\u0275property("showFooter", true);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.matrixToDeactivate == null ? null : ctx.matrixToDeactivate.name);
      }
    },
    dependencies: [CommonModule, NgIf, BreadcrumbComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EscalationMatrixListComponent, [{
    type: Component,
    args: [{
      selector: "app-escalation-matrix-list",
      standalone: true,
      imports: [CommonModule, BreadcrumbComponent, InputComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, Tablev2Component],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<div class="escalation-matrix-list-container ace-list-page">\r\n\r\n    <div class="escalation-header ace-list-header">\r\n        <div class="bread-crumbs project-font">\r\n            <span class="escalation-title ace-list-title">Escalation Matrices</span>\r\n        </div>\r\n        <div class="header-actions ace-list-actions">\r\n            <button type="button" class="ace-filter-chip" [class.active]="showFilters"\r\n                (click)="showFilters = !showFilters">\r\n                <i class="mdi mdi-tune"></i>\r\n                <span>Filters</span>\r\n            </button>\r\n            <app-breadcrumb></app-breadcrumb>\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Metrics -->\r\n    <div class="section-card metrics-section">\r\n        <div class="metrics-grid">\r\n            <div class="metric-card metric-total">\r\n                <div class="metric-icon"><i class="mdi mdi-sitemap"></i></div>\r\n                <div class="metric-body">\r\n                    <div class="metric-label">Total Matrices</div>\r\n                    <div class="metric-value">{{ totalMatrices }}</div>\r\n                </div>\r\n            </div>\r\n            <div class="metric-card metric-active">\r\n                <div class="metric-icon"><i class="mdi mdi-check-circle-outline"></i></div>\r\n                <div class="metric-body">\r\n                    <div class="metric-label">Active</div>\r\n                    <div class="metric-value">{{ activeMatrices }}</div>\r\n                </div>\r\n            </div>\r\n            <div class="metric-card metric-inactive">\r\n                <div class="metric-icon"><i class="mdi mdi-close-circle-outline"></i></div>\r\n                <div class="metric-body">\r\n                    <div class="metric-label">Inactive</div>\r\n                    <div class="metric-value">{{ inactiveMatrices }}</div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    @if (showFilters) {\r\n    <div class="section-container ace-template-container ace-filter-section">\r\n        <div class="section-title">Filters</div>\r\n        <div class="section-content ace-template-container__body">\r\n            <div class="ace-filter-grid">\r\n                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="SLA Definition"\r\n                    [dropdownData]="slaDefinitionOptions" dropdownOptionId="value" dropdownOptionValue="label"\r\n                    inputPlaceholder="All SLA Definitions"\r\n                    (optionSelected)="onSlaDefinitionFilter($event)">\r\n                </app-input>\r\n                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Status"\r\n                    [dropdownData]="activeStatusOptions" dropdownOptionId="value" dropdownOptionValue="label"\r\n                    inputPlaceholder="All Status"\r\n                    (optionSelected)="onActiveStatusFilter($event)">\r\n                </app-input>\r\n            </div>\r\n            <div class="ace-filter-actions">\r\n                <button type="button" class="ace-filter-clear-btn" (click)="clearFilters()">\r\n                    <i class="mdi mdi-filter-remove-outline"></i>\r\n                    Clear All Filters\r\n                </button>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    }\r\n\r\n    <app-ui-loading *ngIf="loading"></app-ui-loading>\r\n\r\n    <div *ngIf="error && !loading" class="mt-1">\r\n        <app-ui-empty-state variant="error" title="Error" [description]="error" actionLabel="Retry"\r\n            (action)="onRefresh()"></app-ui-empty-state>\r\n    </div>\r\n\r\n    <div *ngIf="!loading && !error && filteredMatrices.length === 0">\r\n        <app-ui-empty-state icon="mdi mdi-sitemap" title="No Matrices Found"\r\n            description="Create a new escalation matrix to get started."\r\n            actionLabel="Create Matrix" actionIcon="mdi mdi-plus"\r\n            (action)="onCreate()">\r\n        </app-ui-empty-state>\r\n    </div>\r\n\r\n    <div class="mt-3" *ngIf="!error">\r\n        <app-tablev2 [tblData]="tableData" [tblHeader]="tableHeader" [loading]="loading"\r\n            [canRefresh]="true" [canExport]="true" [hasAdd]="true" [refreshData]="refreshMatricesPrompt.bind(this)"\r\n            [dialogDeletePrompt]="deleteMatrixPrompt.bind(this)" [onAddFn]="onCreate.bind(this)" dataKey="id"\r\n            tblToolbar="vmd" (onViewClick)="onView($event)" (onModifyClick)="onEdit($event)"\r\n            (toggleChange)="onToggleActive($event.data, { checked: $event.checked })">\r\n        </app-tablev2>\r\n    </div>\r\n\r\n    <app-ui-modal [(visible)]="showDeleteModal" title="Confirm Delete" [showFooter]="true" primaryButtonLabel="Delete"\r\n        secondaryButtonLabel="Cancel" (primaryAction)="confirmDelete()" (secondaryAction)="cancelDelete()">\r\n        <p>Are you sure you want to delete <strong>{{ matrixToDelete?.name }}</strong>?</p>\r\n    </app-ui-modal>\r\n\r\n    <app-ui-modal [(visible)]="showDeactivateModal" title="Confirm Deactivation" [showFooter]="true"\r\n        primaryButtonLabel="Deactivate" secondaryButtonLabel="Cancel"\r\n        (primaryAction)="confirmDeactivate()" (secondaryAction)="cancelDeactivate()">\r\n        <p>Deactivating <strong>{{ matrixToDeactivate?.name }}</strong> will stop escalations.</p>\r\n    </app-ui-modal>\r\n</div>\r\n',
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-active{border-left-color:#22c55e}.metric-card.metric-active .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive{border-left-color:#94a3b8}.metric-card.metric-inactive .metric-icon{background:#94a3b81f;color:#475569}\n"]
    }]
  }], () => [{
    type: SlaConfigService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  EscalationMatrixListComponent
};
