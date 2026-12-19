import { a as it } from "./chunk-WZCLBDGX.js";
import { a as at } from "./chunk-CCLLOOEM.js";
import { H, Xa as nt, Y as J, Z as K, ba as I, ma as Q, na as X, oa as Z, pa as tt, r as q, sa as et, x as G } from "./chunk-5S4GQOVQ.js";
import { i as T } from "./chunk-TUP6XBKB.js";
import { E as Y, c as R, h as W, m as U } from "./chunk-DHALEJER.js";
import { $b as l, Dc as j, Ec as A, Ed as B, Fa as b, Fc as O, Ga as u, Jb as z, Kc as k, Lc as V, Nb as g, Nd as F, O as D, Pd as N, Rd as L, Uc as S, Vc as E, Wc as $, Zb as a, _b as e, dc as v, ea as M, f as w, gc as f, ic as C, qb as p, rb as c, va as y, vc as P, wc as n, xc as _, yc as m } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var rt = () => [5, 10, 25, 50, 100];
function ot(o, h) {
  o & 1 && (a(0, "tr")(1, "th", 16)(2, "span", 17), n(3, "S.No"), e()(), a(4, "th", 18)(5, "div", 19)(6, "span", 17), n(7, "Case ID"), e(), l(8, "p-sortIcon", 20), e()(), a(9, "th", 21)(10, "div", 19)(11, "span", 17), n(12, "SLA Policy"), e(), l(13, "p-sortIcon", 22), e()(), a(14, "th", 23)(15, "div", 24)(16, "span", 17), n(17, "Status"), e(), l(18, "p-sortIcon", 25), e()(), a(19, "th", 26)(20, "div", 24)(21, "span", 17), n(22, "Escalated"), e(), l(23, "p-sortIcon", 27), e()(), a(24, "th", 28)(25, "div", 24)(26, "span", 17), n(27, "Priority"), e(), l(28, "p-sortIcon", 29), e()(), a(29, "th", 30)(30, "div", 31)(31, "span", 17), n(32, "Due Date"), e(), l(33, "p-sortIcon", 32), e()(), a(34, "th", 33)(35, "div", 24)(36, "span", 17), n(37, "Actions"), e()()()());
}
function st(o, h) {
  if (o & 1) {
    let t = v();
    a(0, "tr")(1, "td", 34), n(2), e(), a(3, "td")(4, "span", 35), n(5), e()(), a(6, "td"), n(7), e(), a(8, "td", 34)(9, "span", 36), n(10), S(11, "titlecase"), e()(), a(12, "td", 34)(13, "span", 37), n(14), e()(), a(15, "td", 34)(16, "span", 36), n(17), S(18, "titlecase"), e()(), a(19, "td", 34)(20, "span", 38), l(21, "i", 39), n(22), S(23, "date"), e()(), a(24, "td", 40)(25, "button", 41), f("click", function() {
      let r = b(t).$implicit, d = C();
      return u(d.viewDetails(r));
    }), l(26, "i", 42), e()()();
  }
  if (o & 2) {
    let t = h.$implicit, i = h.rowIndex, r = C(), d = P(13);
    p(2), m(" ", d.first + i + 1, " "), p(3), _(t.entityId), p(2), _(t.slaType), p(2), g("ngClass", r.getStatusClass(t.status)), p(), m(" ", E(11, 10, t.status), " "), p(3), g("ngClass", t.isEscalated ? "badge-red" : "btn-light-blue"), p(), m(" ", t.isEscalated ? "Yes" : "No", " "), p(2), g("ngClass", r.getPriorityClass(t.priority)), p(), m(" ", E(18, 12, t.priority), " "), p(5), m(" ", $(23, 14, t.dueDate, "dd MMM yyyy"), " ");
  }
}
function pt(o, h) {
  o & 1 && (a(0, "tr")(1, "td", 43)(2, "div", 44), l(3, "i", 45), a(4, "p", 46), n(5, "No SLA instances found."), e()()()());
}
var lt = (() => {
  class o {
    slaTrackerService;
    router;
    toast;
    sharedService;
    dataSource = [];
    filteredDataSource = [];
    totalCount = 0;
    pageSize = 5;
    isLoading = false;
    sortBy = "createdAt";
    sortDirection = "DESC";
    columns = ["entityId", "slaType", "status", "priority", "dueDate", "actions"];
    sortOrder = "DESC";
    lastSortedColumn = "createdAt";
    searchTerm = "";
    first = 0;
    searchSubject = new w();
    destroy$ = new w();
    constructor(t, i, r, d) {
      this.slaTrackerService = t, this.router = i, this.toast = r, this.sharedService = d;
    }
    ngOnInit() {
      this.setupSearchDebounce(), this.loadData();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupSearchDebounce() {
      this.searchSubject.pipe(D(300), M(this.destroy$)).subscribe({ next: (t) => {
        this.searchTerm = t, this.first = 0, this.loadData();
      }, error: (t) => {
        console.error("Search debounce error:", t);
      } });
    }
    onSearchChange(t) {
      this.searchSubject.next(t);
    }
    loadData(t) {
      this.isLoading = true, this.sharedService.isLoading.next(true);
      let i = t ? Math.floor(t.first / t.rows) : 0, r = t ? t.rows : this.pageSize, d = t?.sortField || this.sortBy, x = t?.sortOrder === 1 ? "ASC" : "DESC";
      t && (this.first = t.first, this.pageSize = t.rows, this.sortBy = d, this.sortDirection = x), this.slaTrackerService.listSLAs({ page: i, size: r, sortBy: this.sortBy, sortDirection: this.sortDirection, searchTerm: this.searchTerm }).subscribe({ next: (s) => {
        s.success && s.data ? (this.dataSource = s.data.content || [], this.totalCount = s.data.totalElements || 0) : (console.error("Failed to load SLA list: " + s.message), this.toast.error(s.message || "Failed to load SLA list")), this.isLoading = false, this.sharedService.isLoading.next(false);
      }, error: (s) => {
        console.error("Error loading SLA list:", s), this.toast.error("An unexpected error occurred while loading the SLA list"), this.isLoading = false, this.sharedService.isLoading.next(false);
      } });
    }
    viewDetails(t) {
      this.router.navigate(["/main/sla/instances", t.id]);
    }
    getStatusClass(t) {
      if (!t) return "";
      let i = t.toLowerCase();
      return i === "active" || i === "achieved" || i === "completed" ? "badge-green" : i === "paused" ? "badge-yellow" : i === "breached" || i === "cancelled" ? "badge-red" : "";
    }
    getPriorityClass(t) {
      if (!t) return "";
      let i = t.toLowerCase();
      return i === "critical" || i === "high" ? "badge-red" : i === "medium" ? "badge-yellow" : i === "low" ? "badge-green" : "badge-blue";
    }
    static \u0275fac = function(i) {
      return new (i || o)(c(at), c(T), c(G), c(nt));
    };
    static \u0275cmp = y({ type: o, selectors: [["app-sla-instance-list"]], standalone: true, features: [k], decls: 17, vars: 10, consts: [["dt", ""], [1, "cm-container", "pb-4"], [1, "cm-header", "flex", "align-items-center", "justify-content-between", "mb-2"], [1, "cm-head-left"], [1, "cm-body"], [1, "grid-container"], [1, "grid-item", "full-width"], [1, "d-flex", "align-items-center", "justify-content-between", "mb-3"], [1, "search-container"], [1, "p-input-icon-left"], [1, "pi", "pi-search"], ["pInputText", "", "type", "text", "placeholder", "Search keyword", 1, "p-inputtext-sm", 3, "ngModelChange", "ngModel"], ["paginatorTemplate", "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown", "responsiveLayout", "scroll", 1, "small-font-table", "custom-premium-table", 3, "onLazyLoad", "value", "paginator", "rows", "totalRecords", "lazy", "rowsPerPageOptions", "scrollable", "first"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [1, "text-center", "col-sno"], [1, "fw-bold"], ["pSortableColumn", "entityId", 1, "Scenario", "col-standard"], [1, "header-container"], ["field", "entityId"], ["pSortableColumn", "slaType", 1, "Scenario", "col-standard"], ["field", "slaType"], ["pSortableColumn", "status", 1, "text-center", "Scenario", "col-status"], [1, "header-container", "justify-content-center"], ["field", "status"], ["pSortableColumn", "isEscalated", 1, "text-center", "Scenario", "col-standard"], ["field", "isEscalated"], ["pSortableColumn", "priority", 1, "text-center", "Scenario", "col-standard"], ["field", "priority"], ["pSortableColumn", "dueDate", 1, "Scenario", "col-standard"], [1, "header-container", "text-center", "justify-content-center"], ["field", "dueDate"], [1, "text-center", "col-standard"], [1, "text-center"], [1, "fw-bold", "text-slate-700"], [1, "badge", "badge-pill", 3, "ngClass"], [1, "badge", 3, "ngClass"], [1, "badge", "btn-light-blue"], [1, "pi", "pi-clock", "mr-2", "clock-icon"], [1, "action_icons", "text-center"], ["tooltip", "View Details", "placement", "bottom", "container", "body", 1, "btn-icon", 3, "click"], [1, "pi", "pi-eye"], ["colspan", "7", 1, "text-center", "p-5"], [1, "empty-state"], [1, "pi", "pi-folder-open", "mb-3", "empty-icon"], [1, "text-muted"]], template: function(i, r) {
      if (i & 1) {
        let d = v();
        a(0, "div", 1)(1, "div", 2)(2, "h3", 3), n(3, "SLA Instances"), e()(), a(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "div", 7)(8, "div", 8)(9, "span", 9), l(10, "i", 10), a(11, "input", 11), f("ngModelChange", function(s) {
          return b(d), u(r.onSearchChange(s));
        }), O("ngModelChange", function(s) {
          return b(d), A(r.searchTerm, s) || (r.searchTerm = s), u(s);
        }), e()()()(), a(12, "p-table", 12, 0), f("onLazyLoad", function(s) {
          return b(d), u(r.loadData(s));
        }), z(14, ot, 38, 0, "ng-template", 13)(15, st, 27, 17, "ng-template", 14)(16, pt, 6, 0, "ng-template", 15), e()()()()();
      }
      i & 2 && (p(11), j("ngModel", r.searchTerm), p(), g("value", r.dataSource)("paginator", true)("rows", r.pageSize)("totalRecords", r.totalCount)("lazy", true)("rowsPerPageOptions", V(9, rt))("scrollable", true)("first", r.first));
    }, dependencies: [L, B, F, N, tt, Q, q, X, Z, I, H, K, J, Y, R, W, U], styles: [`.cm-container{height:100%;background-color:#fff;border-radius:12px;margin:1rem;padding:1rem}.cm-header{margin-bottom:1.5rem;padding-bottom:1rem}.cm-header h3{color:#1e293b;font-weight:700;font-size:1.25rem;margin:0}.grid-item{background:#fff;border-radius:12px;padding:1.5rem;border:1px solid #f1f5f9;box-shadow:0 1px 3px #00000005}.g-head{font-size:14px;font-weight:700;color:#475569;letter-spacing:.025em}app-sla-instance-list .p-paginator{background:#fff!important;border-top:none!important;padding:1rem!important;border-bottom-left-radius:8px;border-bottom-right-radius:8px}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page{min-width:32px!important;height:32px!important;border-radius:50%!important;margin:0 4px!important;font-size:13px!important;color:#64748b!important;border:1px solid transparent!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page:hover{background:#f1f5f9!important;border-color:#e2e8f0!important}app-sla-instance-list .p-paginator .p-paginator-pages .p-paginator-page.p-highlight{background:#2563eb!important;color:#fff!important;box-shadow:0 4px 6px -1px #2563eb33}app-sla-instance-list .p-paginator .p-paginator-first,app-sla-instance-list .p-paginator .p-paginator-prev,app-sla-instance-list .p-paginator .p-paginator-next,app-sla-instance-list .p-paginator .p-paginator-last{min-width:32px!important;height:32px!important;border-radius:8px!important;color:#64748b!important}app-sla-instance-list .p-paginator .p-dropdown{height:36px!important;border:1px solid #e2e8f0!important;border-radius:8px!important;margin-left:1rem!important}app-sla-instance-list .p-paginator .p-dropdown:hover{border-color:#cbd5e1!important}app-sla-instance-list .p-paginator .p-dropdown .p-dropdown-label{padding:0 12px!important;font-size:13px!important;line-height:34px!important}app-sla-instance-list .search-container{width:100%;max-width:300px}app-sla-instance-list .search-container .p-input-icon-left{width:100%}app-sla-instance-list .search-container .p-input-icon-left i{color:#94a3b8!important;left:12px!important;font-size:14px}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext{width:100%;height:40px!important;padding-left:2.5rem!important;border:1px solid #e2e8f0!important;border-radius:8px!important;font-size:14px!important;background:#fff!important;color:#334155;transition:all .2s ease}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext:focus{border-color:#2563eb!important;box-shadow:0 0 0 4px #2563eb1a!important;outline:none!important}app-sla-instance-list .search-container .p-input-icon-left .p-inputtext::placeholder{color:#94a3b8!important;font-weight:400}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-wrapper{border-radius:8px 8px 0 0;border:1px solid #e2e8f0;overflow-x:auto!important}app-sla-instance-list app-sla-instance-list .custom-premium-table table{min-width:100rem}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#1e293b!important;font-weight:600!important;padding:1rem!important;border-bottom:2px solid #e2e8f0!important;font-size:.875rem!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-sno{width:2%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th.col-standard{width:5%}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff;transition:background-color .2s;border-bottom:1px solid #f1f5f9!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td{padding:1rem!important;color:#475569!important;vertical-align:middle!important;border:none!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td.header-text{color:#1e293b!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr td .clock-icon{font-size:11px}app-sla-instance-list app-sla-instance-list .custom-premium-table .text-center{text-align:center!important}app-sla-instance-list app-sla-instance-list .custom-premium-table .font-bold{font-weight:600;color:#1e293b}app-sla-instance-list app-sla-instance-list .custom-premium-table .truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th{background-color:#f8fafc!important;color:#334155!important;font-weight:700!important;font-size:13px!important;padding:1rem!important;border:none!important;border-bottom:2px solid #e2e8f0!important;white-space:nowrap}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container{display:flex;align-items:center;gap:.5rem;justify-content:flex-start}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-container.justify-content-center{justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-thead>tr>th .header-text{color:#334155!important;font-size:13px!important;font-weight:700!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr{background-color:#fff!important;transition:background-color .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr:hover{background-color:#f8fafc!important}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td{padding:.75rem 1rem!important;border-bottom:1px solid #f1f5f9!important;color:#475569!important;font-size:13px!important;vertical-align:middle}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge i{font-size:11px}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.btn-light-blue,app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-blue{background:#eff6ff;color:#1e40af;border:1px solid #dbeafe}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-green{background:#ecfdf5;color:#065f46;border:1px solid #d1fae5}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-yellow{background:#fffbeb;color:#92400e;border:1px solid #fef3c7}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .badge.badge-red{background:#fef2f2;color:#991b1b;border:1px solid #fee2e2}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link{color:#1a73e8;text-decoration:none;transition:all .2s}app-sla-instance-list .custom-premium-table .p-datatable-tbody>tr>td .entity-link:hover{color:#0d47a1;text-decoration:underline}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar{width:12px;height:12px;display:block!important}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-track{background:#fdfdfd;border:1px solid #f1f1f1}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb{background:#888;border-radius:10px;border:2px solid #fdfdfd}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-thumb:hover{background:#555}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button{display:block;background-color:#f1f1f1;background-repeat:no-repeat;background-size:50%;background-position:center}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:decrement{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='70,20 70,80 30,50'/></svg>")}app-sla-instance-list .custom-premium-table .p-datatable-wrapper::-webkit-scrollbar-button:horizontal:increment{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23555'><polygon points='30,20 30,80 70,50'/></svg>")}.col-status{width:5%!important}.empty-icon{font-size:2rem!important;color:#cbd5e1!important}
`], encapsulation: 2 });
  }
  return o;
})(), Dt = (() => {
  class o {
    router;
    constructor(t) {
      this.router = t;
    }
    navigateToConfig() {
      this.router.navigate(["/main/sla/config/sla-definitions"]);
    }
    static \u0275fac = function(i) {
      return new (i || o)(c(T));
    };
    static \u0275cmp = y({ type: o, selectors: [["app-sla-dashboard"]], standalone: true, features: [k], decls: 22, vars: 0, consts: [[1, "dashboard-container"], [1, "card", "p-4"], [1, "mb-3"], [1, "flex", "justify-content-center"], [1, "create-btn", 3, "click"], [1, "card", "p-4", "mt-4"], [1, "list-section", "mt-4"]], template: function(i, r) {
      i & 1 && (a(0, "div", 0), l(1, "app-sla-navigation"), a(2, "div", 1)(3, "div", 2)(4, "h4"), n(5, "SLA Dashboard"), e(), a(6, "p"), n(7, "Monitor SLA performance and active breaches"), e()(), a(8, "div", 3)(9, "button", 4), f("click", function() {
        return r.navigateToConfig();
      }), n(10, "Configuration"), e()()(), a(11, "div", 5)(12, "div", 2)(13, "h4"), n(14, "SLA Dashboard"), e(), a(15, "p"), n(16, "Monitor SLA performance and active breaches"), e()(), a(17, "div", 3)(18, "p"), n(19, "Implementation of overview charts pending."), e()()(), a(20, "div", 6), l(21, "app-sla-instance-list"), e()());
    }, dependencies: [L, et, I, lt, it], styles: [".dashboard-container[_ngcontent-%COMP%]{padding:24px}.dashboard-header[_ngcontent-%COMP%]{margin-bottom:24px}.dashboard-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:24px;font-weight:500}.dashboard-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;color:#0009}.summary-cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px}.list-section[_ngcontent-%COMP%]{background:#fff;border-radius:8px;box-shadow:0 2px 4px #0000001a}.list-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{padding:20px 20px 0;margin:0}  .p-tooltip .p-tooltip-text{background:#111827!important;color:#fff!important;padding:6px 12px!important;border-radius:6px!important;font-size:12px!important;font-weight:500!important;box-shadow:0 4px 6px -1px #0000001a!important}  .p-tooltip .p-tooltip-arrow{border-top-color:#111827!important}"] });
  }
  return o;
})();
export { Dt as SlaDashboardComponent };
