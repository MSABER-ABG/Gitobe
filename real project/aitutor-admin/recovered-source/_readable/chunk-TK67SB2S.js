import { a as L } from "./chunk-76BCDNVL.js";
import { a as S } from "./chunk-SYK3KPMT.js";
import { Ra as F, _b as I, db as j, eb as B } from "./chunk-5S4GQOVQ.js";
import { i as N } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as M, Fa as C, Fd as k, Ga as y, Jb as v, Kc as w, Lc as T, Nb as s, Rd as A, Zb as i, _b as o, dc as O, gc as d, ic as m, qb as n, ra as c, v as f, va as _, wc as P, xc as x, zb as l } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as b, b as u, k as p } from "./chunk-UD2GZIDF.js";
var E = () => ({ padding: "6px 16px", height: "36px" });
function W(a, h) {
  if (a & 1) {
    let t = O();
    i(0, "app-metric-card", 10), d("cardClick", function() {
      let e = C(t).$implicit, g = m();
      return y(g.dashBoardCount(e.filterKey));
    }), o();
  }
  if (a & 2) {
    let t = h.$implicit, r = h.index, e = m();
    s("label", t.label)("value", t.count)("icon", t.icon)("severity", e.getMetricSeverity(r));
  }
}
var U = (() => {
  class a {
    workflowService = c(S);
    router = c(N);
    aceNotification = c(F);
    triggers = l([]);
    isLoading = l(false);
    error = l(null);
    userOptions = [];
    allTriggers = [];
    totalRecords = 0;
    rows = 10;
    title = "Workflow Triggers";
    landingjson = [{ label: "All Triggers", count: 0, filterKey: "ALL", icon: "fa-bolt" }, { label: "Active", count: 0, filterKey: "ACTIVE", icon: "fa-check" }, { label: "Inactive", count: 0, filterKey: "INACTIVE", icon: "fa-ban" }];
    tblHeader = [{ displayName: "Source", property: "eventSource", actualName: "eventSource" }, { displayName: "Event Type", property: "eventType", actualName: "eventType" }, { displayName: "Target Workflow", property: "workflowName", actualName: "workflowName" }, { displayName: "Status", property: "statusLabel", actualName: "statusLabel" }, { displayName: "Priority", property: "priority", actualName: "priority" }, { displayName: "Created By", property: "createdBy", actualName: "createdBy" }, { displayName: "Created Date & Time", property: "createdAtFormatted", actualName: "createdAtFormatted" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "100px" }];
    ngOnInit() {
      this.loadTriggers();
    }
    loadTriggers() {
      this.isLoading.set(true), this.workflowService.getTriggers().subscribe({ next: (t) => {
        this.allTriggers = Array.isArray(t) ? t : [], this.totalRecords = this.allTriggers.length, this.updateCounts(), this.triggers.set(this.mapTriggers(this.allTriggers)), this.isLoading.set(false);
      }, error: (t) => {
        this.error.set(t.message || "Failed to load triggers"), this.isLoading.set(false);
      } });
    }
    dashBoardCount(t) {
      if (t === "ALL") this.triggers.set(this.mapTriggers(this.allTriggers));
      else {
        let r = t === "ACTIVE";
        this.triggers.set(this.mapTriggers(this.allTriggers.filter((e) => e.isActive === r)));
      }
    }
    refreshTriggers() {
      return p(this, null, function* () {
        this.loadTriggers();
      });
    }
    deleteTriggerPrompt(t) {
      return p(this, null, function* () {
        yield f(this.workflowService.deleteTrigger(t.id)), this.aceNotification.success("Trigger deleted successfully"), this.loadTriggers();
      });
    }
    createNewTrigger() {
      this.router.navigate(["/main/workflow-builder/triggers/new"]);
    }
    editTrigger(t) {
      this.router.navigate(["/main/workflow-builder/triggers", t.id]);
    }
    goBack() {
      this.router.navigate(["/main/workflow-builder/list"]);
    }
    metricSeverities = ["primary", "success", "info", "warning", "danger", "purple"];
    getMetricSeverity(t) {
      return this.metricSeverities[t % this.metricSeverities.length];
    }
    updateCounts() {
      this.landingjson[0].count = this.allTriggers.length, this.landingjson[1].count = this.allTriggers.filter((t) => t.isActive).length, this.landingjson[2].count = this.allTriggers.filter((t) => !t.isActive).length;
    }
    mapTriggers(t) {
      return t.map((r) => u(b({}, r), { statusLabel: r.isActive ? "Active" : "Inactive", createdAtFormatted: r.createdAt ? new Date(r.createdAt).toLocaleString() : "-" }));
    }
    static \u0275fac = function(r) {
      return new (r || a)();
    };
    static \u0275cmp = _({ type: a, selectors: [["app-workflow-trigger-list"]], standalone: true, features: [w], decls: 12, vars: 12, consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back", 3, "btnClick", "buttonCustomStyle"], [1, "section-container", "metrics-section", "mb-3"], [1, "metrics-grid"], [3, "label", "value", "icon", "severity", "cardClick", 4, "ngFor", "ngForOf"], ["tblToolbar", "md", "dataKey", "id", 3, "onModifyClick", "tblHeader", "tblData", "loading", "hasAdd", "canRefresh", "onAddFn", "refreshData", "dialogDeletePrompt"], [3, "cardClick", "label", "value", "icon", "severity"]], template: function(r, e) {
      r & 1 && (i(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), P(4), o()(), i(5, "div", 4)(6, "app-button", 5), d("btnClick", function() {
        return e.goBack();
      }), o(), M(7, "app-breadcrumb"), o()(), i(8, "div", 6)(9, "div", 7), v(10, W, 1, 4, "app-metric-card", 8), o()(), i(11, "app-tablev2", 9), d("onModifyClick", function(D) {
        return e.editTrigger(D);
      }), o()()), r & 2 && (n(4), x(e.title), n(2), s("buttonCustomStyle", T(11, E)), n(4), s("ngForOf", e.landingjson), n(), s("tblHeader", e.tblHeader)("tblData", e.triggers())("loading", e.isLoading())("hasAdd", true)("canRefresh", true)("onAddFn", e.createNewTrigger.bind(e))("refreshData", e.refreshTriggers.bind(e))("dialogDeletePrompt", e.deleteTriggerPrompt.bind(e)));
    }, dependencies: [A, k, I, B, j, L], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1.5rem;align-items:center}"] });
  }
  return a;
})();
export { U as WorkflowTriggerListComponent };
