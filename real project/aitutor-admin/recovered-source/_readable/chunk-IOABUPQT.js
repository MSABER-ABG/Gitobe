import { a as S } from "./chunk-SYK3KPMT.js";
import { Ib as T, Ra as E, _b as N, eb as I, lc as A } from "./chunk-5S4GQOVQ.js";
import { g as P, i as k } from "./chunk-TUP6XBKB.js";
import { E as v, h as x, m as O } from "./chunk-DHALEJER.js";
import { $b as _, Kc as C, Lc as u, Nb as l, Rd as w, Zb as s, _b as n, gc as p, od as M, qb as c, ra as d, va as y, wc as m, zb as i } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as h, b, k as f } from "./chunk-UD2GZIDF.js";
var L = () => ({ height: "44px" }), D = () => ({ height: "44px", minWidth: "180px" }), q = (() => {
  class g {
    route = d(P);
    workflowService = d(S);
    router = d(k);
    workflowMetadataService = d(A);
    aceNotification = d(E);
    workflowId = i(null);
    instances = i([]);
    isLoading = i(false);
    isExecuting = i(false);
    entityType = i("CASE");
    entityId = i("");
    inputData = i("{}");
    entityTypeOptions = i([]);
    tblHeader = [{ displayName: "Instance ID", property: "id", actualName: "id" }, { displayName: "Entity Type", property: "entityType", actualName: "entityType" }, { displayName: "Entity ID", property: "entityId", actualName: "entityId" }, { displayName: "Status", property: "status", actualName: "status" }, { displayName: "Current Step", property: "currentStepLabel", actualName: "currentStepLabel" }, { displayName: "Started At", property: "startedAtFormatted", actualName: "startedAtFormatted" }, { displayName: "Completed At", property: "completedAtFormatted", actualName: "completedAtFormatted" }];
    mappedInstances = M(() => this.instances().map((t) => b(h({}, t), { currentStepLabel: t.currentStep || "N/A", startedAtFormatted: t.startedAt ? new Date(t.startedAt).toLocaleString() : "N/A", completedAtFormatted: t.completedAt ? new Date(t.completedAt).toLocaleString() : "N/A" })));
    ngOnInit() {
      this.workflowMetadataService.getEntityFieldsMetadata().subscribe({ next: () => this.updateEntityTypeOptions(), error: () => {
        this.entityTypeOptions.set([{ label: "Case", value: "CASE" }, { label: "Assignment", value: "ASSIGNMENT" }, { label: "SLA", value: "SLA" }, { label: "Vacation", value: "VACATION" }]);
      } }), this.workflowMetadataService.getEntityActionsMetadata().subscribe({ next: () => this.updateEntityTypeOptions() });
      let t = this.route.snapshot.paramMap.get("id");
      t && (this.workflowId.set(t), this.loadInstances(t));
    }
    loadInstances(t) {
      this.isLoading.set(true), this.workflowService.getWorkflowInstances(t).subscribe({ next: (a) => {
        this.instances.set(a), this.isLoading.set(false);
      }, error: (a) => {
        this.aceNotification.error(a.message || "Failed to load instances"), this.isLoading.set(false);
      } });
    }
    executeWorkflow() {
      let t = this.workflowId();
      if (!t) return;
      let a;
      try {
        a = JSON.parse(this.inputData());
      } catch {
        this.aceNotification.error("Invalid JSON in input data");
        return;
      }
      let e = { workflowDefinitionId: t, entityType: this.entityType(), entityId: this.entityId(), inputData: a };
      this.isExecuting.set(true), this.workflowService.executeWorkflow(e).subscribe({ next: (o) => {
        this.instances.update((r) => [o, ...r]), this.isExecuting.set(false), this.entityId.set(""), this.inputData.set("{}"), this.aceNotification.success("Workflow executed successfully.");
      }, error: (o) => {
        this.aceNotification.error(o.message || "Execution failed"), this.isExecuting.set(false);
      } });
    }
    refreshInstances() {
      return f(this, null, function* () {
        let t = this.workflowId();
        t && this.loadInstances(t);
      });
    }
    back() {
      this.router.navigate(["/main/workflow-builder"]);
    }
    updateEntityTypeOptions() {
      let t = Object.keys(this.workflowMetadataService.entityFields()), a = Object.keys(this.workflowMetadataService.entityActions()), e = Array.from(/* @__PURE__ */ new Set([...t, ...a])).sort((o, r) => this.formatEntityTypeLabel(o).localeCompare(this.formatEntityTypeLabel(r))).map((o) => ({ label: this.formatEntityTypeLabel(o), value: o }));
      this.entityTypeOptions.set(e);
    }
    formatEntityTypeLabel(t) {
      return t.split("_").filter(Boolean).map((a) => a.charAt(0) + a.slice(1).toLowerCase()).join(" ");
    }
    static \u0275fac = function(a) {
      return new (a || g)();
    };
    static \u0275cmp = y({ type: g, selectors: [["app-workflow-execution"]], standalone: true, features: [C], decls: 25, vars: 21, consts: [[1, "workflow-execution-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to Workflows", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-rotate", "buttonText", "Refresh", 3, "btnClick", "buttonCustomStyle"], [1, "row", "g-3"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "col-md-6"], ["inputType", "dropdown", "inputLabel", "Entity Type", "inputPlaceholder", "Select Entity", "dropdownOptionValue", "label", "dropdownOptionId", "value", 3, "optionSelected", "hasLabel", "dropdownData", "filterDropdown", "ngModel"], ["inputType", "text", "inputLabel", "Entity ID", "inputPlaceholder", "Enter entity ID", 3, "ngModelChange", "hasLabel", "ngModel"], [1, "col-12"], ["inputType", "textarea", "inputLabel", "Input Data (JSON)", "inputPlaceholder", '{"priority": "HIGH", "amount": 50000}', 3, "ngModelChange", "hasLabel", "ngModel"], [1, "execution-hint"], ["buttonType", "button", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-play", 3, "btnClick", "buttonText", "disabled", "buttonCustomStyle"], ["dataKey", "id", "tblToolbar", "d", 3, "tblHeader", "tblData", "loading", "canRefresh", "refreshData", "canExport", "hasAdd"]], template: function(a, e) {
      a & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3), p("btnClick", function() {
        return e.back();
      }), n()(), s(4, "div", 4)(5, "app-button", 5), p("btnClick", function() {
        return e.refreshInstances();
      }), n()()(), s(6, "div", 6)(7, "div", 7)(8, "div", 8)(9, "div", 9)(10, "span", 10), m(11, "Execute Workflow"), n()(), s(12, "div", 11)(13, "div", 6)(14, "div", 12)(15, "app-input", 13), p("optionSelected", function(r) {
        return e.entityType.set(r);
      }), n()(), s(16, "div", 12)(17, "app-input", 14), p("ngModelChange", function(r) {
        return e.entityId.set(r);
      }), n()(), s(18, "div", 15)(19, "app-input", 16), p("ngModelChange", function(r) {
        return e.inputData.set(r);
      }), n(), s(20, "small", 17), m(21, "Enter workflow input data as JSON"), n()(), s(22, "div", 15)(23, "app-button", 18), p("btnClick", function() {
        return e.executeWorkflow();
      }), n()()()()()()(), _(24, "app-tablev2", 19), n()), a & 2 && (c(5), l("buttonCustomStyle", u(19, L)), c(10), l("hasLabel", true)("dropdownData", e.entityTypeOptions())("filterDropdown", true)("ngModel", e.entityType()), c(2), l("hasLabel", true)("ngModel", e.entityId()), c(2), l("hasLabel", true)("ngModel", e.inputData()), c(4), l("buttonText", e.isExecuting() ? "Executing..." : "Execute Workflow")("disabled", e.isExecuting() || !e.entityId())("buttonCustomStyle", u(20, D)), c(), l("tblHeader", e.tblHeader)("tblData", e.mappedInstances())("loading", e.isLoading())("canRefresh", true)("refreshData", e.refreshInstances.bind(e))("canExport", false)("hasAdd", false));
    }, dependencies: [w, v, x, O, T, I, N], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.execution-hint[_ngcontent-%COMP%]{display:block;margin-top:4px;font-size:12px;color:var(--ace-text-color, #64748b);font-family:Courier New,monospace}"] });
  }
  return g;
})();
export { q as WorkflowExecutionComponent };
