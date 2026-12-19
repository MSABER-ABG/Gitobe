import { a as q } from "./chunk-GIUKECF7.js";
import { a as Y } from "./chunk-QD3HALKH.js";
import { a as G } from "./chunk-HSK2FYVO.js";
import { a as H } from "./chunk-2B3HLOVS.js";
import { Ib as J, _b as Q, db as K } from "./chunk-5S4GQOVQ.js";
import { i as W } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as h, Dc as k, Ec as E, Fa as m, Fc as A, G as T, Ga as g, Gd as R, H as L, Jb as N, Kc as $, M as b, Nb as d, Pb as j, Rd as B, Ub as z, Zb as a, _b as n, ca as F, da as I, dc as M, ea as C, f as D, ga as v, gc as p, ic as s, jd as U, qb as r, r as _, rb as y, v as S, va as V, wc as l, xc as u } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as P, b as O, k as w } from "./chunk-UD2GZIDF.js";
function X(o, x) {
  if (o & 1) {
    let t = M();
    a(0, "div", 19)(1, "div", 25), l(2, "Filters"), n(), a(3, "div", 26)(4, "div", 27)(5, "app-input", 28), p("optionSelected", function(e) {
      m(t);
      let c = s();
      return g(c.onSlaDefinitionFilter(e));
    }), n(), a(6, "app-input", 29), p("optionSelected", function(e) {
      m(t);
      let c = s();
      return g(c.onActiveStatusFilter(e));
    }), n()(), a(7, "div", 30)(8, "button", 31), p("click", function() {
      m(t);
      let e = s();
      return g(e.clearFilters());
    }), h(9, "i", 32), l(10, " Clear All Filters "), n()()()();
  }
  if (o & 2) {
    let t = s();
    r(5), d("hasLabel", true)("dropdownData", t.slaDefinitionOptions), r(), d("hasLabel", true)("dropdownData", t.activeStatusOptions);
  }
}
function Z(o, x) {
  o & 1 && h(0, "app-ui-loading");
}
function tt(o, x) {
  if (o & 1) {
    let t = M();
    a(0, "div", 33)(1, "app-ui-empty-state", 34), p("action", function() {
      m(t);
      let e = s();
      return g(e.onRefresh());
    }), n()();
  }
  if (o & 2) {
    let t = s();
    r(), d("description", t.error);
  }
}
function et(o, x) {
  if (o & 1) {
    let t = M();
    a(0, "div")(1, "app-ui-empty-state", 35), p("action", function() {
      m(t);
      let e = s();
      return g(e.onCreate());
    }), n()();
  }
}
function it(o, x) {
  if (o & 1) {
    let t = M();
    a(0, "div", 36)(1, "app-tablev2", 37), p("onViewClick", function(e) {
      m(t);
      let c = s();
      return g(c.onView(e));
    })("onModifyClick", function(e) {
      m(t);
      let c = s();
      return g(c.onEdit(e));
    })("toggleChange", function(e) {
      m(t);
      let c = s();
      return g(c.onToggleActive(e.data, { checked: e.checked }));
    }), n()();
  }
  if (o & 2) {
    let t = s();
    r(), d("tblData", t.tableData)("tblHeader", t.tableHeader)("loading", t.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", t.refreshMatricesPrompt.bind(t))("dialogDeletePrompt", t.deleteMatrixPrompt.bind(t))("onAddFn", t.onCreate.bind(t));
  }
}
var ht = (() => {
  class o {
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
      return this.matrices.filter((t) => t.isActive).length;
    }
    get inactiveMatrices() {
      return this.matrices.filter((t) => !t.isActive).length;
    }
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "Matrix Name", property: "name", actualName: "name" }, { displayName: "Description", property: "description", actualName: "description" }, { displayName: "SLA Definition", property: "slaDefinitionName", actualName: "slaDefinitionName" }, { displayName: "Levels", property: "levelsCount", actualName: "levelsCount" }, { displayName: "Active", property: "toggle", actualName: "isActiveToggle" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    selectedSlaDefinitionId = null;
    selectedActiveStatus = null;
    slaDefinitionOptions = [];
    activeStatusOptions = [{ label: "Active", value: "ACTIVE" }, { label: "Inactive", value: "INACTIVE" }];
    showDeleteModal = false;
    showDeactivateModal = false;
    matrixToDelete = null;
    matrixToDeactivate = null;
    destroy$ = new D();
    refresh$ = new D();
    constructor(t, i, e) {
      this.slaConfigService = t, this.router = i, this.cdr = e;
    }
    ngOnInit() {
      this.loadSlaDefinitions(), this.setupPolling();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupPolling() {
      L(this.refresh$.pipe(F(null)), T(this.POLLING_INTERVAL_MS)).pipe(I(() => this.loadMatrices()), C(this.destroy$)).subscribe();
    }
    loadSlaDefinitions() {
      this.slaConfigService.getAllSLADefinitions().pipe(v((t) => {
        let i = Array.isArray(t) ? t : t?.content || t?.data?.content || t?.data || [];
        this.slaDefinitions = i, this.slaDefinitionOptions = [{ label: "All SLA Definitions", value: null }, ...i.map((e) => ({ label: e.name || "Unnamed", value: e.id }))], this.cdr.markForCheck();
      }), b(() => _([])), C(this.destroy$)).subscribe();
    }
    loadMatrices() {
      return this.loading = true, this.cdr.markForCheck(), this.slaConfigService.getAllEscalationMatrices().pipe(v((t) => {
        this.matrices = t, this.applyFilters(), this.loading = false, this.cdr.markForCheck();
      }), b(() => (this.error = "Failed to load matrices", this.loading = false, this.cdr.markForCheck(), _([]))));
    }
    applyFilters() {
      let t = [...this.matrices];
      if (this.selectedSlaDefinitionId !== null && (t = t.filter((i) => i.slaDefinitionId === this.selectedSlaDefinitionId)), this.selectedActiveStatus !== null) {
        let i = this.selectedActiveStatus === "ACTIVE";
        t = t.filter((e) => e.isActive === i);
      }
      this.filteredMatrices = t, this.syncTableData(), this.cdr.markForCheck();
    }
    onSlaDefinitionFilter(t) {
      this.selectedSlaDefinitionId = t != null && t !== "" ? Number(t) : null, this.applyFilters();
    }
    onActiveStatusFilter(t) {
      this.selectedActiveStatus = t || null, this.applyFilters();
    }
    clearFilters() {
      this.selectedSlaDefinitionId = null, this.selectedActiveStatus = null, this.applyFilters();
    }
    onRefresh() {
      this.refresh$.next();
    }
    onCreate() {
      this.router.navigate(["/main/sla/config/escalation-matrices/new"]);
    }
    refreshMatricesPrompt() {
      return w(this, null, function* () {
        let t = yield S(this.slaConfigService.getAllEscalationMatrices());
        return this.matrices = t || [], this.applyFilters(), this.tableData;
      });
    }
    deleteMatrixPrompt(t) {
      return w(this, null, function* () {
        try {
          return yield S(this.slaConfigService.deleteEscalationMatrix(t)), yield this.refreshMatricesPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    onView(t) {
      this.router.navigate(["/main/sla/config/escalation-matrices", t.id]);
    }
    onEdit(t) {
      this.router.navigate(["/main/sla/config/escalation-matrices", t.id, "edit"]);
    }
    onDelete(t) {
      this.matrixToDelete = t, this.showDeleteModal = true;
    }
    confirmDelete() {
      this.matrixToDelete && this.slaConfigService.deleteEscalationMatrix(this.matrixToDelete.id).pipe(v(() => {
        this.showDeleteModal = false, this.matrixToDelete = null, this.refresh$.next();
      }), b(() => _(null)), C(this.destroy$)).subscribe();
    }
    cancelDelete() {
      this.showDeleteModal = false, this.matrixToDelete = null;
    }
    onToggleActive(t, i) {
      let e = i.checked;
      e ? this.updateMatrixStatus(t, e) : (this.matrixToDeactivate = t, this.showDeactivateModal = true, setTimeout(() => {
        t.isActive = !e, this.cdr.markForCheck();
      }, 0));
    }
    confirmDeactivate() {
      this.matrixToDeactivate && (this.updateMatrixStatus(this.matrixToDeactivate, false), this.showDeactivateModal = false, this.matrixToDeactivate = null);
    }
    cancelDeactivate() {
      this.showDeactivateModal = false, this.matrixToDeactivate = null;
    }
    updateMatrixStatus(t, i) {
      let e = O(P({}, t), { isActive: i });
      this.slaConfigService.updateEscalationMatrix(t.id, e).pipe(v(() => this.refresh$.next()), b(() => (t.isActive = !i, this.cdr.markForCheck(), _(null))), C(this.destroy$)).subscribe();
    }
    getSlaDefinitionName(t) {
      return Array.isArray(this.slaDefinitions) && this.slaDefinitions.find((i) => i.id === t)?.name || "Unknown";
    }
    getEscalationLevelsCount(t) {
      let i = t.escalationLevels?.length || 0;
      return `${i} Level${i !== 1 ? "s" : ""}`;
    }
    syncTableData() {
      this.tableData = this.filteredMatrices.map((t) => O(P({}, t), { slaDefinitionName: this.getSlaDefinitionName(t.slaDefinitionId), levelsCount: this.getEscalationLevelsCount(t), isActiveToggle: t.isActive ? "Yes" : "No", rowToolbar: "vmd" }));
    }
    static \u0275fac = function(i) {
      return new (i || o)(y(H), y(W), y(U));
    };
    static \u0275cmp = V({ type: o, selectors: [["app-escalation-matrix-list"]], standalone: true, features: [$], decls: 54, vars: 16, consts: [[1, "escalation-matrix-list-container", "ace-list-page"], [1, "escalation-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "escalation-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-sitemap"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-inactive"], [1, "mdi", "mdi-close-circle-outline"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["class", "mt-1", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Confirm Delete", "primaryButtonLabel", "Delete", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], ["title", "Confirm Deactivation", "primaryButtonLabel", "Deactivate", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "inputLabel", "SLA Definition", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All SLA Definitions", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], [1, "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-sitemap", "title", "No Matrices Found", "description", "Create a new escalation matrix to get started.", "actionLabel", "Create Matrix", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(i, e) {
      i & 1 && (a(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), l(4, "Escalation Matrices"), n()(), a(5, "div", 4)(6, "button", 5), p("click", function() {
        return e.showFilters = !e.showFilters;
      }), h(7, "i", 6), a(8, "span"), l(9, "Filters"), n()(), h(10, "app-breadcrumb"), n()(), a(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "div", 10), h(15, "i", 11), n(), a(16, "div", 12)(17, "div", 13), l(18, "Total Matrices"), n(), a(19, "div", 14), l(20), n()()(), a(21, "div", 15)(22, "div", 10), h(23, "i", 16), n(), a(24, "div", 12)(25, "div", 13), l(26, "Active"), n(), a(27, "div", 14), l(28), n()()(), a(29, "div", 17)(30, "div", 10), h(31, "i", 18), n(), a(32, "div", 12)(33, "div", 13), l(34, "Inactive"), n(), a(35, "div", 14), l(36), n()()()()(), N(37, X, 11, 4, "div", 19)(38, Z, 1, 0, "app-ui-loading", 20)(39, tt, 2, 1, "div", 21)(40, et, 2, 0, "div", 20)(41, it, 2, 9, "div", 22), a(42, "app-ui-modal", 23), A("visibleChange", function(f) {
        return E(e.showDeleteModal, f) || (e.showDeleteModal = f), f;
      }), p("primaryAction", function() {
        return e.confirmDelete();
      })("secondaryAction", function() {
        return e.cancelDelete();
      }), a(43, "p"), l(44, "Are you sure you want to delete "), a(45, "strong"), l(46), n(), l(47, "?"), n()(), a(48, "app-ui-modal", 24), A("visibleChange", function(f) {
        return E(e.showDeactivateModal, f) || (e.showDeactivateModal = f), f;
      }), p("primaryAction", function() {
        return e.confirmDeactivate();
      })("secondaryAction", function() {
        return e.cancelDeactivate();
      }), a(49, "p"), l(50, "Deactivating "), a(51, "strong"), l(52), n(), l(53, " will stop escalations."), n()()()), i & 2 && (r(6), j("active", e.showFilters), r(14), u(e.totalMatrices), r(8), u(e.activeMatrices), r(8), u(e.inactiveMatrices), r(), z(e.showFilters ? 37 : -1), r(), d("ngIf", e.loading), r(), d("ngIf", e.error && !e.loading), r(), d("ngIf", !e.loading && !e.error && e.filteredMatrices.length === 0), r(), d("ngIf", !e.error), r(), k("visible", e.showDeleteModal), d("showFooter", true), r(4), u(e.matrixToDelete == null ? null : e.matrixToDelete.name), r(2), k("visible", e.showDeactivateModal), d("showFooter", true), r(4), u(e.matrixToDeactivate == null ? null : e.matrixToDeactivate.name));
    }, dependencies: [B, R, K, J, G, Y, q, Q], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"], changeDetection: 0 });
  }
  return o;
})();
export { ht as EscalationMatrixListComponent };
