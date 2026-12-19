import {
  SlaNavigationComponent
} from "./chunk-RDXMRG72.js";
import {
  SlaTrackerService
} from "./chunk-JDFFVSZI.js";
import {
  ButtonModule,
  CardModule,
  CommonModule,
  Component,
  DatePipe,
  DefaultValueAccessor,
  FormsModule,
  InputText,
  InputTextModule,
  NgClass,
  NgControlStatus,
  NgModel,
  PrimeTemplate,
  Router,
  SharedService,
  SortIcon,
  SortableColumn,
  Subject,
  Table,
  TableModule,
  TitleCasePipe,
  ToastrService,
  TooltipModule,
  ViewEncapsulation$1,
  debounceTime,
  setClassMetadata,
  takeUntil,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind1,
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275reference,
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
import "./chunk-SNAWSAZB.js";
var _c0 = () => [5, 10, 25, 50, 100];
function SlaInstanceListComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 16)(2, "span", 17);
    \u0275\u0275text(3, "S.No");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "th", 18)(5, "div", 19)(6, "span", 17);
    \u0275\u0275text(7, "Case ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "p-sortIcon", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "th", 21)(10, "div", 19)(11, "span", 17);
    \u0275\u0275text(12, "SLA Policy");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "p-sortIcon", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "th", 23)(15, "div", 24)(16, "span", 17);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "p-sortIcon", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "th", 26)(20, "div", 24)(21, "span", 17);
    \u0275\u0275text(22, "Escalated");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "p-sortIcon", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "th", 28)(25, "div", 24)(26, "span", 17);
    \u0275\u0275text(27, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "p-sortIcon", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "th", 30)(30, "div", 31)(31, "span", 17);
    \u0275\u0275text(32, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275element(33, "p-sortIcon", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "th", 33)(35, "div", 24)(36, "span", 17);
    \u0275\u0275text(37, "Actions");
    \u0275\u0275elementEnd()()()();
  }
}
function SlaInstanceListComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "span", 35);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 34)(9, "span", 36);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 34)(13, "span", 37);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 34)(16, "span", 36);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td", 34)(20, "span", 38);
    \u0275\u0275element(21, "i", 39);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td", 40)(25, "button", 41);
    \u0275\u0275listener("click", function SlaInstanceListComponent_ng_template_15_Template_button_click_25_listener() {
      const element_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.viewDetails(element_r3));
    });
    \u0275\u0275element(26, "i", 42);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    const i_r5 = ctx.rowIndex;
    const ctx_r3 = \u0275\u0275nextContext();
    const dt_r6 = \u0275\u0275reference(13);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", dt_r6.first + i_r5 + 1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(element_r3.entityId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(element_r3.slaType);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.getStatusClass(element_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, element_r3.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", element_r3.isEscalated ? "badge-red" : "btn-light-blue");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.isEscalated ? "Yes" : "No", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.getPriorityClass(element_r3.priority));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 12, element_r3.priority), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(23, 14, element_r3.dueDate, "dd MMM yyyy"), " ");
  }
}
function SlaInstanceListComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 43)(2, "div", 44);
    \u0275\u0275element(3, "i", 45);
    \u0275\u0275elementStart(4, "p", 46);
    \u0275\u0275text(5, "No SLA instances found.");
    \u0275\u0275elementEnd()()()();
  }
}
var SlaInstanceListComponent = class _SlaInstanceListComponent {
  slaTrackerService;
  router;
  toast;
  sharedService;
  dataSource = [];
  filteredDataSource = [];
  totalCount = 0;
  pageSize = 5;
  // Default page size
  isLoading = false;
  sortBy = "createdAt";
  sortDirection = "DESC";
  // Default to newest first
  columns = ["entityId", "slaType", "status", "priority", "dueDate", "actions"];
  sortOrder = "DESC";
  lastSortedColumn = "createdAt";
  searchTerm = "";
  first = 0;
  // Current first record index for pagination
  searchSubject = new Subject();
  destroy$ = new Subject();
  constructor(slaTrackerService, router, toast, sharedService) {
    this.slaTrackerService = slaTrackerService;
    this.router = router;
    this.toast = toast;
    this.sharedService = sharedService;
  }
  ngOnInit() {
    this.setupSearchDebounce();
    this.loadData();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(300), takeUntil(this.destroy$)).subscribe({
      next: (term) => {
        this.searchTerm = term;
        this.first = 0;
        this.loadData();
      },
      error: (err) => {
        console.error("Search debounce error:", err);
      }
    });
  }
  onSearchChange(value) {
    this.searchSubject.next(value);
  }
  loadData(event) {
    this.isLoading = true;
    this.sharedService.isLoading.next(true);
    const page = event ? Math.floor(event.first / event.rows) : 0;
    const size = event ? event.rows : this.pageSize;
    const sortBy = event?.sortField || this.sortBy;
    const sortDirection = event?.sortOrder === 1 ? "ASC" : "DESC";
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      this.sortBy = sortBy;
      this.sortDirection = sortDirection;
    }
    this.slaTrackerService.listSLAs({
      page,
      size,
      sortBy: this.sortBy,
      sortDirection: this.sortDirection,
      searchTerm: this.searchTerm
    }).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.dataSource = response.data.content || [];
          this.totalCount = response.data.totalElements || 0;
        } else {
          console.error("Failed to load SLA list: " + response.message);
          this.toast.error(response.message || "Failed to load SLA list");
        }
        this.isLoading = false;
        this.sharedService.isLoading.next(false);
      },
      error: (error) => {
        console.error("Error loading SLA list:", error);
        this.toast.error("An unexpected error occurred while loading the SLA list");
        this.isLoading = false;
        this.sharedService.isLoading.next(false);
      }
    });
  }
  viewDetails(element) {
    this.router.navigate(["/main/sla/instances", element.id]);
  }
  getStatusClass(status) {
    if (!status) return "";
    const s = status.toLowerCase();
    if (s === "active" || s === "achieved" || s === "completed") return "badge-green";
    if (s === "paused") return "badge-yellow";
    if (s === "breached" || s === "cancelled") return "badge-red";
    return "";
  }
  getPriorityClass(priority) {
    if (!priority) return "";
    const p = priority.toLowerCase();
    if (p === "critical" || p === "high") return "badge-red";
    if (p === "medium") return "badge-yellow";
    if (p === "low") return "badge-green";
    return "badge-blue";
  }
  static \u0275fac = function SlaInstanceListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaInstanceListComponent)(\u0275\u0275directiveInject(SlaTrackerService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(SharedService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaInstanceListComponent,
    selectors: [["app-sla-instance-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 17,
    vars: 10,
    consts: [["dt", ""], [1, "cm-container", "pb-4"], [1, "cm-header", "flex", "align-items-center", "justify-content-between", "mb-2"], [1, "cm-head-left"], [1, "cm-body"], [1, "grid-container"], [1, "grid-item", "full-width"], [1, "d-flex", "align-items-center", "justify-content-between", "mb-3"], [1, "search-container"], [1, "p-input-icon-left"], [1, "pi", "pi-search"], ["pInputText", "", "type", "text", "placeholder", "Search keyword", 1, "p-inputtext-sm", 3, "ngModelChange", "ngModel"], ["paginatorTemplate", "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown", "responsiveLayout", "scroll", 1, "small-font-table", "custom-premium-table", 3, "onLazyLoad", "value", "paginator", "rows", "totalRecords", "lazy", "rowsPerPageOptions", "scrollable", "first"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [1, "text-center", "col-sno"], [1, "fw-bold"], ["pSortableColumn", "entityId", 1, "Scenario", "col-standard"], [1, "header-container"], ["field", "entityId"], ["pSortableColumn", "slaType", 1, "Scenario", "col-standard"], ["field", "slaType"], ["pSortableColumn", "status", 1, "text-center", "Scenario", "col-status"], [1, "header-container", "justify-content-center"], ["field", "status"], ["pSortableColumn", "isEscalated", 1, "text-center", "Scenario", "col-standard"], ["field", "isEscalated"], ["pSortableColumn", "priority", 1, "text-center", "Scenario", "col-standard"], ["field", "priority"], ["pSortableColumn", "dueDate", 1, "Scenario", "col-standard"], [1, "header-container", "text-center", "justify-content-center"], ["field", "dueDate"], [1, "text-center", "col-standard"], [1, "text-center"], [1, "fw-bold", "text-slate-700"], [1, "badge", "badge-pill", 3, "ngClass"], [1, "badge", 3, "ngClass"], [1, "badge", "btn-light-blue"], [1, "pi", "pi-clock", "mr-2", "clock-icon"], [1, "action_icons", "text-center"], ["tooltip", "View Details", "placement", "bottom", "container", "body", 1, "btn-icon", 3, "click"], [1, "pi", "pi-eye"], ["colspan", "7", 1, "text-center", "p-5"], [1, "empty-state"], [1, "pi", "pi-folder-open", "mb-3", "empty-icon"], [1, "text-muted"]],
    template: function SlaInstanceListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h3", 3);
        \u0275\u0275text(3, "SLA Instances");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "div", 7)(8, "div", 8)(9, "span", 9);
        \u0275\u0275element(10, "i", 10);
        \u0275\u0275elementStart(11, "input", 11);
        \u0275\u0275listener("ngModelChange", function SlaInstanceListComponent_Template_input_ngModelChange_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onSearchChange($event));
        });
        \u0275\u0275twoWayListener("ngModelChange", function SlaInstanceListComponent_Template_input_ngModelChange_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(12, "p-table", 12, 0);
        \u0275\u0275listener("onLazyLoad", function SlaInstanceListComponent_Template_p_table_onLazyLoad_12_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.loadData($event));
        });
        \u0275\u0275template(14, SlaInstanceListComponent_ng_template_14_Template, 38, 0, "ng-template", 13)(15, SlaInstanceListComponent_ng_template_15_Template, 27, 17, "ng-template", 14)(16, SlaInstanceListComponent_ng_template_16_Template, 6, 0, "ng-template", 15);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
        \u0275\u0275advance();
        \u0275\u0275property("value", ctx.dataSource)("paginator", true)("rows", ctx.pageSize)("totalRecords", ctx.totalCount)("lazy", true)("rowsPerPageOptions", \u0275\u0275pureFunction0(9, _c0))("scrollable", true)("first", ctx.first);
      }
    },
    dependencies: [CommonModule, NgClass, TitleCasePipe, DatePipe, TableModule, Table, PrimeTemplate, SortableColumn, SortIcon, ButtonModule, TooltipModule, InputTextModule, InputText, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel],
    styles: [`.cm-container{height:100%;background-color:#fff;border-radius:12px;margin:1rem;padding:1rem}.cm-header{margin-bottom:1.5rem;padding-bottom:1rem}.cm-header h3{color:#1e293b;font-weight:700;font-size:1.25rem;margin:0}.grid-item{background:#fff;border-radius:12px;padding:1.5rem;border:1px solid #f1f5f9;box-shadow:0 1px 3px #00000005}.g-head{font-size:14px;font-weight:700;color:#475569;letter-spacing:.025em}app-sla-instance-list .p-paginator{background:#fff!important;border-top:none!important;padding:1rem!important;border-bottom-left-radius:8px;border-bottom-right-radius:8px}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page{min-width:32px!important;height:32px!important;border-radius:50%!important;margin:0 4px!important;font-size:13px!important;color:#64748b!important;border:1px solid transparent!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page:hover{background:#f1f5f9!important;border-color:#e2e8f0!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page.p-highlight{background:#2563eb!important;color:#fff!important;box-shadow:0 4px 6px -1px #2563eb33}app-sla-instance-list .p-paginator .p-paginator-first,app-sla-instance-list .p-paginator .p-paginator-prev,app-sla-instance-list .p-paginator .p-paginator-next,app-sla-instance-list .p-paginator .p-paginator-last{min-width:32px!important;height:32px!important;border-radius:8px!important;color:#64748b!important}app-sla-instance-list .p-paginator .p-dropdown{height:36px!important;border:1px solid #e2e8f0!important;border-radius:8px!important;margin-left:1rem!important}app-sla-instance-list .p-paginator .p-dropdown:hover{border-color:#cbd5e1!important}app-sla-instance-list .p-paginator .p-dropdown .p-dropdown-label{padding:0 12px!important;font-size:13px!important;line-height:34px!important}app-sla-instance-list .search-container{width:100%;max-width:300px}app-sla-instance-list .search-container .p-input-icon-left{width:100%}app-sla-instance-list .search-container .p-input-icon-left i{color:#94a3b8!important;left:12px!important;font-size:14px}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext{width:100%;height:40px!important;padding-left:2.5rem!important;border:1px solid #e2e8f0!important;border-radius:8px!important;font-size:14px!important;background:#fff!important;color:#334155;transition:all .2s ease}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext:focus{border-color:#2563eb!important;box-shadow:0 0 0 4px #2563eb1a!important;outline:none!important}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext::placeholder{color:#94a3b8!important;font-weight:400}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-wrapper{border-radius:8px 8px 0 0;border:1px solid #e2e8f0;overflow-x:auto!important}app-sla-instance-list app-sla-instance-list .custom-premium-table table{min-width:100rem}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#1e293b!important;font-weight:600!important;padding:1rem!important;border-bottom:2px solid #e2e8f0!important;font-size:.875rem!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-sno{width:2%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-standard{width:5%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff;transition:background-color .2s;border-bottom:1px solid #f1f5f9!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td{padding:1rem!important;color:#475569!important;vertical-align:middle!important;border:none!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td.header-text{color:#1e293b!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td .clock-icon{font-size:11px}app-sla-instance-list app-sla-instance-list .custom-premium-table .text-center{text-align:center!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .font-bold{font-weight:600;color:#1e293b}app-sla-instance-list app-sla-instance-list .custom-premium-table .truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#334155!important;font-weight:700!important;font-size:13px!important;padding:1rem!important;border:none!important;border-bottom:2px solid #e2e8f0!important;white-space:nowrap}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container{display:flex;align-items:center;gap:.5rem;justify-content:flex-start}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container.justify-content-center{justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-text{color:#334155!important;font-size:13px!important;font-weight:700!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff!important;transition:background-color .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr:hover{background-color:#f8fafc!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td{padding:.75rem 1rem!important;border-bottom:1px solid #f1f5f9!important;color:#475569!important;font-size:13px!important;vertical-align:middle}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge i{font-size:11px}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.btn-light-blue,app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-blue{background:#eff6ff;color:#1e40af;border:1px solid #dbeafe}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-green{background:#ecfdf5;color:#065f46;border:1px solid #d1fae5}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-yellow{background:#fffbeb;color:#92400e;border:1px solid #fef3c7}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-red{background:#fef2f2;color:#991b1b;border:1px solid #fee2e2}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link{color:#1a73e8;text-decoration:none;transition:all .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link:hover{color:#0d47a1;text-decoration:underline}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar{width:12px;height:12px;display:block!important}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-track{background:#fdfdfd;border:1px solid #f1f1f1}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb{background:#888;border-radius:10px;border:2px solid #fdfdfd}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb:hover{background:#555}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button{display:block;background-color:#f1f1f1;background-repeat:no-repeat;background-size:50%;background-position:center}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:decrement{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='70,20 70,80 30,50'/></svg>")}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:increment{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='30,20 30,80 70,50'/></svg>")}.col-status{width:5%!important}.empty-icon{font-size:2rem!important;color:#cbd5e1!important}
`],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaInstanceListComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-instance-list",
      standalone: true,
      imports: [CommonModule, TableModule, ButtonModule, TooltipModule, InputTextModule, FormsModule],
      encapsulation: ViewEncapsulation$1.None,
      template: `<div class="cm-container pb-4">\r
    <div class="cm-header flex align-items-center justify-content-between mb-2">\r
        <h3 class="cm-head-left">SLA Instances</h3>\r
    </div>\r
\r
\r
\r
\r
    <div class="cm-body">\r
        <div class="grid-container">\r
            <div class="grid-item full-width">\r
                <div class="d-flex align-items-center justify-content-between mb-3">\r
\r
                    <div class="search-container">\r
                        <span class="p-input-icon-left">\r
                            <i class="pi pi-search"></i>\r
                            <input pInputText type="text" (ngModelChange)="onSearchChange($event)"\r
                                placeholder="Search keyword" [(ngModel)]="searchTerm" class="p-inputtext-sm" />\r
                        </span>\r
                    </div>\r
                </div>\r
\r
                <p-table #dt [value]="dataSource" [paginator]="true" [rows]="pageSize" [totalRecords]="totalCount"\r
                    [lazy]="true" [rowsPerPageOptions]="[5, 10, 25, 50, 100]" [scrollable]="true"\r
                    (onLazyLoad)="loadData($event)" [first]="first"\r
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"\r
                    class="small-font-table custom-premium-table" responsiveLayout="scroll">\r
                    <ng-template pTemplate="header">\r
                        <tr>\r
                            <th class="text-center col-sno">\r
                                <span class="fw-bold">S.No</span>\r
                            </th>\r
                            <th class="Scenario col-standard" pSortableColumn="entityId">\r
                                <div class="header-container">\r
                                    <span class="fw-bold">Case ID</span>\r
                                    <p-sortIcon field="entityId"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="Scenario col-standard" pSortableColumn="slaType">\r
                                <div class="header-container">\r
                                    <span class="fw-bold">SLA Policy</span>\r
                                    <p-sortIcon field="slaType"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="text-center Scenario col-status" pSortableColumn="status">\r
                                <div class="header-container justify-content-center">\r
                                    <span class="fw-bold">Status</span>\r
                                    <p-sortIcon field="status"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="text-center Scenario col-standard" pSortableColumn="isEscalated">\r
                                <div class="header-container justify-content-center">\r
                                    <span class="fw-bold">Escalated</span>\r
                                    <p-sortIcon field="isEscalated"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="text-center Scenario col-standard" pSortableColumn="priority">\r
                                <div class="header-container justify-content-center">\r
                                    <span class="fw-bold">Priority</span>\r
                                    <p-sortIcon field="priority"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="Scenario col-standard" pSortableColumn="dueDate">\r
                                <div class="header-container text-center justify-content-center">\r
                                    <span class="fw-bold">Due Date</span>\r
                                    <p-sortIcon field="dueDate"></p-sortIcon>\r
                                </div>\r
                            </th>\r
                            <th class="text-center col-standard">\r
                                <div class="header-container justify-content-center">\r
                                    <span class="fw-bold">Actions</span>\r
                                </div>\r
                            </th>\r
                        </tr>\r
                    </ng-template>\r
                    <ng-template pTemplate="body" let-element let-i="rowIndex">\r
                        <tr>\r
                            <td class="text-center">\r
                                {{ dt.first + i + 1 }}\r
                            </td>\r
                            <td>\r
                                <span class="fw-bold text-slate-700">{{ element.entityId }}</span>\r
                            </td>\r
                            <td>{{ element.slaType }}</td>\r
                            <td class="text-center">\r
                                <span class="badge badge-pill" [ngClass]="getStatusClass(element.status)">\r
                                    {{ element.status | titlecase }}\r
                                </span>\r
                            </td>\r
                            <td class="text-center">\r
                                <span class="badge" [ngClass]="element.isEscalated ? 'badge-red' : 'btn-light-blue'">\r
                                    {{ element.isEscalated ? 'Yes' : 'No' }}\r
                                </span>\r
                            </td>\r
                            <td class="text-center">\r
                                <span class="badge badge-pill" [ngClass]="getPriorityClass(element.priority)">\r
                                    {{ element.priority | titlecase }}\r
                                </span>\r
                            </td>\r
                            <td class="text-center">\r
                                <span class="badge btn-light-blue">\r
                                    <i class="pi pi-clock mr-2 clock-icon"></i>\r
                                    {{ element.dueDate | date:'dd MMM yyyy' }}\r
                                </span>\r
                            </td>\r
                            <td class="action_icons text-center">\r
                                <button (click)="viewDetails(element)" class="btn-icon" tooltip="View Details"\r
                                    placement="bottom" container="body">\r
                                    <i class="pi pi-eye"></i>\r
                                </button>\r
                            </td>\r
                        </tr>\r
                    </ng-template>\r
                    <ng-template pTemplate="emptymessage">\r
                        <tr>\r
                            <td colspan="7" class="text-center p-5">\r
                                <div class="empty-state">\r
                                    <i class="pi pi-folder-open mb-3 empty-icon"></i>\r
                                    <p class="text-muted">No SLA instances found.</p>\r
                                </div>\r
                            </td>\r
                        </tr>\r
                    </ng-template>\r
                </p-table>\r
            </div>\r
        </div>\r
    </div>\r
</div>`,
      styles: [`.cm-container{height:100%;background-color:#fff;border-radius:12px;margin:1rem;padding:1rem}.cm-header{margin-bottom:1.5rem;padding-bottom:1rem}.cm-header h3{color:#1e293b;font-weight:700;font-size:1.25rem;margin:0}.grid-item{background:#fff;border-radius:12px;padding:1.5rem;border:1px solid #f1f5f9;box-shadow:0 1px 3px #00000005}.g-head{font-size:14px;font-weight:700;color:#475569;letter-spacing:.025em}app-sla-instance-list .p-paginator{background:#fff!important;border-top:none!important;padding:1rem!important;border-bottom-left-radius:8px;border-bottom-right-radius:8px}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page{min-width:32px!important;height:32px!important;border-radius:50%!important;margin:0 4px!important;font-size:13px!important;color:#64748b!important;border:1px solid transparent!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page:hover{background:#f1f5f9!important;border-color:#e2e8f0!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page.p-highlight{background:#2563eb!important;color:#fff!important;box-shadow:0 4px 6px -1px #2563eb33}app-sla-instance-list .p-paginator .p-paginator-first,app-sla-instance-list .p-paginator .p-paginator-prev,app-sla-instance-list .p-paginator .p-paginator-next,app-sla-instance-list .p-paginator .p-paginator-last{min-width:32px!important;height:32px!important;border-radius:8px!important;color:#64748b!important}app-sla-instance-list .p-paginator .p-dropdown{height:36px!important;border:1px solid #e2e8f0!important;border-radius:8px!important;margin-left:1rem!important}app-sla-instance-list .p-paginator .p-dropdown:hover{border-color:#cbd5e1!important}app-sla-instance-list .p-paginator .p-dropdown .p-dropdown-label{padding:0 12px!important;font-size:13px!important;line-height:34px!important}app-sla-instance-list .search-container{width:100%;max-width:300px}app-sla-instance-list .search-container .p-input-icon-left{width:100%}app-sla-instance-list .search-container .p-input-icon-left i{color:#94a3b8!important;left:12px!important;font-size:14px}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext{width:100%;height:40px!important;padding-left:2.5rem!important;border:1px solid #e2e8f0!important;border-radius:8px!important;font-size:14px!important;background:#fff!important;color:#334155;transition:all .2s ease}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext:focus{border-color:#2563eb!important;box-shadow:0 0 0 4px #2563eb1a!important;outline:none!important}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext::placeholder{color:#94a3b8!important;font-weight:400}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-wrapper{border-radius:8px 8px 0 0;border:1px solid #e2e8f0;overflow-x:auto!important}app-sla-instance-list app-sla-instance-list .custom-premium-table table{min-width:100rem}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#1e293b!important;font-weight:600!important;padding:1rem!important;border-bottom:2px solid #e2e8f0!important;font-size:.875rem!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-sno{width:2%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-standard{width:5%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff;transition:background-color .2s;border-bottom:1px solid #f1f5f9!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td{padding:1rem!important;color:#475569!important;vertical-align:middle!important;border:none!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td.header-text{color:#1e293b!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td .clock-icon{font-size:11px}app-sla-instance-list app-sla-instance-list .custom-premium-table .text-center{text-align:center!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .font-bold{font-weight:600;color:#1e293b}app-sla-instance-list app-sla-instance-list .custom-premium-table .truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#334155!important;font-weight:700!important;font-size:13px!important;padding:1rem!important;border:none!important;border-bottom:2px solid #e2e8f0!important;white-space:nowrap}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container{display:flex;align-items:center;gap:.5rem;justify-content:flex-start}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container.justify-content-center{justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-text{color:#334155!important;font-size:13px!important;font-weight:700!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff!important;transition:background-color .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr:hover{background-color:#f8fafc!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td{padding:.75rem 1rem!important;border-bottom:1px solid #f1f5f9!important;color:#475569!important;font-size:13px!important;vertical-align:middle}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge i{font-size:11px}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.btn-light-blue,app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-blue{background:#eff6ff;color:#1e40af;border:1px solid #dbeafe}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-green{background:#ecfdf5;color:#065f46;border:1px solid #d1fae5}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-yellow{background:#fffbeb;color:#92400e;border:1px solid #fef3c7}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-red{background:#fef2f2;color:#991b1b;border:1px solid #fee2e2}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link{color:#1a73e8;text-decoration:none;transition:all .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link:hover{color:#0d47a1;text-decoration:underline}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar{width:12px;height:12px;display:block!important}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-track{background:#fdfdfd;border:1px solid #f1f1f1}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb{background:#888;border-radius:10px;border:2px solid #fdfdfd}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb:hover{background:#555}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button{display:block;background-color:#f1f1f1;background-repeat:no-repeat;background-size:50%;background-position:center}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:decrement{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='70,20 70,80 30,50'/></svg>")}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:increment{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='30,20 30,80 70,50'/></svg>")}.col-status{width:5%!important}.empty-icon{font-size:2rem!important;color:#cbd5e1!important}
`]
    }]
  }], () => [{
    type: SlaTrackerService
  }, {
    type: Router
  }, {
    type: ToastrService
  }, {
    type: SharedService
  }], null);
})();
var SlaDashboardComponent = class _SlaDashboardComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  navigateToConfig() {
    this.router.navigate(["/main/sla/config/sla-definitions"]);
  }
  static \u0275fac = function SlaDashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaDashboardComponent)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaDashboardComponent,
    selectors: [["app-sla-dashboard"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 22,
    vars: 0,
    consts: [[1, "dashboard-container"], [1, "card", "p-4"], [1, "mb-3"], [1, "flex", "justify-content-center"], [1, "create-btn", 3, "click"], [1, "card", "p-4", "mt-4"], [1, "list-section", "mt-4"]],
    template: function SlaDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sla-navigation");
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "h4");
        \u0275\u0275text(5, "SLA Dashboard");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "p");
        \u0275\u0275text(7, "Monitor SLA performance and active breaches");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 3)(9, "button", 4);
        \u0275\u0275listener("click", function SlaDashboardComponent_Template_button_click_9_listener() {
          return ctx.navigateToConfig();
        });
        \u0275\u0275text(10, "Configuration");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 5)(12, "div", 2)(13, "h4");
        \u0275\u0275text(14, "SLA Dashboard");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p");
        \u0275\u0275text(16, "Monitor SLA performance and active breaches");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 3)(18, "p");
        \u0275\u0275text(19, "Implementation of overview charts pending.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(20, "div", 6);
        \u0275\u0275element(21, "app-sla-instance-list");
        \u0275\u0275elementEnd()();
      }
    },
    dependencies: [CommonModule, CardModule, ButtonModule, SlaInstanceListComponent, SlaNavigationComponent],
    styles: [".dashboard-container[_ngcontent-%COMP%]{padding:24px}.dashboard-header[_ngcontent-%COMP%]{margin-bottom:24px}.dashboard-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:500}.dashboard-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;color:#0009}.summary-cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px}.list-section[_ngcontent-%COMP%]{background:#fff;border-radius:8px;box-shadow:0 2px 4px #0000001a}.list-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{padding:20px 20px 0;margin:0}  .p-tooltip .p-tooltip-text{background:#111827!important;color:#fff!important;padding:6px 12px!important;border-radius:6px!important;font-size:12px!important;font-weight:500!important;box-shadow:0 4px 6px -1px #0000001a!important}  .p-tooltip .p-tooltip-arrow{border-top-color:#111827!important}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaDashboardComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-dashboard",
      standalone: true,
      imports: [CommonModule, CardModule, ButtonModule, SlaInstanceListComponent, SlaNavigationComponent],
      template: '<div class="dashboard-container">\r\n    <app-sla-navigation></app-sla-navigation>\r\n    <div class="card p-4">\r\n        <div class="mb-3">\r\n            <h4>SLA Dashboard</h4>\r\n            <p>Monitor SLA performance and active breaches</p>\r\n        </div>\r\n        <div class="flex justify-content-center">\r\n            <button class="create-btn" (click)="navigateToConfig()">Configuration</button>\r\n        </div>\r\n\r\n    </div>\r\n    <div class="card p-4 mt-4">\r\n        <div class="mb-3">\r\n            <h4>SLA Dashboard</h4>\r\n            <p>Monitor SLA performance and active breaches</p>\r\n        </div>\r\n        <div class="flex justify-content-center">\r\n            <p>Implementation of overview charts pending.</p>\r\n        </div>\r\n\r\n    </div>\r\n\r\n\r\n    <div class="list-section mt-4">\r\n        <app-sla-instance-list></app-sla-instance-list>\r\n    </div>\r\n</div>',
      styles: [".dashboard-container{padding:24px}.dashboard-header{margin-bottom:24px}.dashboard-header h1{margin:0;font-size:24px;font-weight:500}.dashboard-header p{margin:4px 0 0;color:#0009}.summary-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px}.list-section{background:#fff;border-radius:8px;box-shadow:0 2px 4px #0000001a}.list-section h3{padding:20px 20px 0;margin:0}::ng-deep .p-tooltip .p-tooltip-text{background:#111827!important;color:#fff!important;padding:6px 12px!important;border-radius:6px!important;font-size:12px!important;font-weight:500!important;box-shadow:0 4px 6px -1px #0000001a!important}::ng-deep .p-tooltip .p-tooltip-arrow{border-top-color:#111827!important}\n"]
    }]
  }], () => [{
    type: Router
  }], null);
})();
export {
  SlaDashboardComponent
};
