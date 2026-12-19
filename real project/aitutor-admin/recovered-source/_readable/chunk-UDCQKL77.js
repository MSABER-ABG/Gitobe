import "./chunk-7KTTM6QC.js";
import { a as H } from "./chunk-SYK3KPMT.js";
import { Ib as X, Ra as J, Xa as Y, Za as K, eb as Q, ic as x, lc as Z } from "./chunk-5S4GQOVQ.js";
import { g as R, i as G } from "./chunk-TUP6XBKB.js";
import { D as j, E as $, F as q, e as b, h as B, i as A, n as V, s as z, v as U } from "./chunk-DHALEJER.js";
import { $b as m, D as E, Jb as u, Kc as N, Lc as w, M as L, Nb as g, Pd as I, Rb as D, Rd as W, Ub as h, Uc as M, Wc as O, Zb as o, _b as i, gc as _, ic as C, qb as a, r as T, ra as p, va as F, wc as s, xc as v, yc as y, zb as l } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var ee = () => ({ minWidth: "136px", height: "44px" }), te = () => ({ minWidth: "160px", height: "44px" });
function re(n, f) {
  n & 1 && (o(0, "div", 7), m(1, "i", 9), o(2, "p"), s(3, "Loading configuration..."), i()());
}
function ie(n, f) {
  n & 1 && (o(0, "div", 17), s(1, "Source is required"), i());
}
function oe(n, f) {
  n & 1 && (o(0, "div", 17), s(1, "Event type is required"), i());
}
function ne(n, f) {
  if (n & 1 && (o(0, "div", 19)(1, "div", 27), m(2, "i", 28), o(3, "span")(4, "strong"), s(5), i(), s(6), i()()()), n & 2) {
    let e = C(2);
    a(5), y("", e.currentEventInfo.displayName, ":"), a(), y(" ", e.currentEventInfo.description, " ");
  }
}
function ae(n, f) {
  if (n & 1 && (o(0, "div", 30)(1, "span", 31), s(2, "Last Updated By"), i(), o(3, "span", 32), s(4), i()(), o(5, "div", 30)(6, "span", 31), s(7, "Last Updated"), i(), o(8, "span", 32), s(9), M(10, "date"), i()()), n & 2) {
    let e, t, r = C(3);
    a(4), v(r.getUserName((e = r.triggerData()) == null ? null : e.updatedBy)), a(5), v(O(10, 2, (t = r.triggerData()) == null ? null : t.updatedAt, "medium"));
  }
}
function se(n, f) {
  if (n & 1 && (o(0, "div", 26)(1, "div", 11)(2, "div", 12)(3, "span", 13), s(4, "Audit Info"), i()(), o(5, "div", 14)(6, "div", 29)(7, "div", 30)(8, "span", 31), s(9, "Created By"), i(), o(10, "span", 32), s(11), i()(), o(12, "div", 30)(13, "span", 31), s(14, "Created Date"), i(), o(15, "span", 32), s(16), M(17, "date"), i()(), u(18, ae, 11, 5), i()()()()), n & 2) {
    let e, t, r, d = C(2);
    a(11), v(d.getUserName((e = d.triggerData()) == null ? null : e.createdBy)), a(5), v(O(17, 3, (t = d.triggerData()) == null ? null : t.createdAt, "medium")), a(2), h((r = d.triggerData()) != null && r.updatedBy ? 18 : -1);
  }
}
function le(n, f) {
  if (n & 1 && (o(0, "form", 8)(1, "div", 10)(2, "div")(3, "div", 11)(4, "div", 12)(5, "span", 13), s(6), i()(), o(7, "div", 14)(8, "div", 10)(9, "div", 15), m(10, "app-input", 16), u(11, ie, 2, 0, "div", 17), i(), o(12, "div", 15), m(13, "app-input", 18), u(14, oe, 2, 0, "div", 17), i(), u(15, ne, 7, 2, "div", 19), o(16, "div", 20), m(17, "app-input", 21), i(), o(18, "div", 22), m(19, "app-input", 23), o(20, "div", 24), s(21, "Higher numbers run first."), i()(), o(22, "div", 19), m(23, "app-input", 25), i()()()()(), u(24, se, 19, 6, "div", 26), i()()), n & 2) {
    let e, t, r = C();
    g("formGroup", r.triggerForm), a(2), D(r.triggerData() ? "col-lg-8" : "col-12"), a(4), v(r.triggerId() ? "Edit Trigger" : "New Trigger"), a(4), g("hasLabel", true)("isMandatory", true)("dropdownData", r.availableEntityTypesMapped), a(), h((e = r.triggerForm.get("eventSource")) != null && e.invalid && ((e = r.triggerForm.get("eventSource")) != null && e.touched) ? 11 : -1), a(2), g("hasLabel", true)("isMandatory", true)("dropdownData", r.filteredEventsMapped), a(), h((t = r.triggerForm.get("eventType")) != null && t.invalid && ((t = r.triggerForm.get("eventType")) != null && t.touched) ? 14 : -1), a(), h(r.currentEventInfo ? 15 : -1), a(2), g("hasLabel", true)("isMandatory", true)("dropdownData", r.workflowsMapped), a(2), g("hasLabel", true)("isMandatory", true)("minValue", 0), a(4), g("hasLabel", true), a(), h(r.triggerData() ? 24 : -1);
  }
}
var ye = (() => {
  class n {
    fb = p(j);
    workflowService = p(H);
    route = p(R);
    router = p(G);
    aceNotification = p(J);
    sharedService = p(Y);
    workflowMetadataService = p(Z);
    caseDetailsService = p(K);
    triggerForm;
    triggerId = l(null);
    workflows = l([]);
    eventTypes = l([]);
    filteredEvents = l([]);
    triggerData = l(null);
    userOptions = l([]);
    triggerConditions = l([]);
    triggerLogicalOperator = l(x.AND);
    isLoading = l(false);
    isSaving = l(false);
    error = l(null);
    constructor() {
      this.initForm();
    }
    initForm() {
      this.triggerForm = this.fb.group({ eventSource: ["", b.required], eventType: ["", b.required], workflowId: ["", b.required], priority: [1, [b.required, b.min(0)]], isActive: [true] }), this.triggerForm.get("eventSource")?.valueChanges.subscribe((e) => {
        this.filterEvents(e);
      });
    }
    ngOnInit() {
      this.workflowMetadataService.getEntityFieldsMetadata().subscribe({ error: (e) => console.error("Failed to pre-load metadata", e) }), this.loadInitialData();
    }
    loadInitialData() {
      this.isLoading.set(true), E({ workflows: this.workflowService.getWorkflows(""), eventTypes: this.workflowService.getEventTypes(), users: this.caseDetailsService.getDropdownDataUsingFieldId("CREATED_BY").pipe(L(() => T({ data: [] }))) }).subscribe({ next: (e) => {
        this.workflows.set(e.workflows), this.eventTypes.set(e.eventTypes), this.userOptions.set(e.users?.data?.map((r) => this.sharedService.normalizeUserOption(r)) ?? []);
        let t = this.route.snapshot.paramMap.get("id");
        t && t !== "new" ? (this.triggerId.set(t), this.loadTrigger(t)) : this.isLoading.set(false);
      }, error: (e) => {
        this.error.set("Failed to load initial data: " + e.message), this.isLoading.set(false);
      } });
    }
    loadTrigger(e) {
      this.workflowService.getTrigger(e).subscribe({ next: (t) => {
        if (this.triggerData.set(t), this.triggerForm.patchValue({ eventSource: t.eventSource, eventType: t.eventType, workflowId: String(t.workflowId), priority: t.priority, isActive: t.isActive }), t.conditions) {
          let r = t.conditions;
          this.triggerLogicalOperator.set(r.operator || x.AND), this.triggerConditions.set(r.rules || []);
        } else this.triggerLogicalOperator.set(x.AND), this.triggerConditions.set([]);
        this.isLoading.set(false);
      }, error: (t) => {
        this.error.set(t.message), this.isLoading.set(false);
      } });
    }
    filterEvents(e) {
      let t = this.eventTypes().filter((r) => r.eventSource === e);
      this.filteredEvents.set(t), t.some((r) => r.eventType === this.triggerForm.get("eventType")?.value) || this.triggerForm.patchValue({ eventType: "" });
    }
    canSave() {
      let e = this.triggerForm.getRawValue(), t = Number(e.priority);
      return !!(e.eventSource && e.eventType && e.workflowId && Number.isFinite(t) && t >= 0 && !this.isSaving());
    }
    saveTrigger() {
      if (!this.canSave()) return;
      this.isSaving.set(true);
      let e = this.triggerForm.value, t = null;
      this.triggerConditions().length > 0 && (t = { operator: this.triggerLogicalOperator(), rules: this.triggerConditions() });
      let r = this.workflows().find((c) => String(c.id) === String(e.workflowId)), d = r ? r.workflowName : "", P = this.sharedService.getUserIdentifier(), S = this.triggerId(), k = { eventSource: e.eventSource, eventType: e.eventType, workflowId: String(e.workflowId), workflowName: d, priority: e.priority, isActive: e.isActive, conditions: t, createdBy: P, updatedBy: P };
      S ? this.workflowService.updateTrigger(S, k).subscribe({ next: (c) => this.onSuccess(c), error: (c) => this.onError(c) }) : this.workflowService.createTrigger(k).subscribe({ next: (c) => this.onSuccess(c), error: (c) => this.onError(c) });
    }
    onSuccess(e) {
      if (e?.hasError || e?.status === 409) {
        this.onError(e);
        return;
      }
      this.isSaving.set(false), this.aceNotification.success(e?.message || "Trigger saved successfully"), this.router.navigate(["/main/workflow-builder/triggers"]);
    }
    onError(e) {
      let t = e?.error?.message || e?.message || "Failed to save trigger";
      this.error.set(t), this.aceNotification.error(t), this.isSaving.set(false);
    }
    goBack() {
      this.router.navigate(["/main/workflow-builder/triggers"]);
    }
    updateConditions(e) {
      this.triggerConditions.set(e);
    }
    updateLogicalOperator(e) {
      this.triggerLogicalOperator.set(e);
    }
    get availableEntityTypes() {
      let e = Object.keys(this.workflowMetadataService.entityFields());
      return [...new Set(this.eventTypes().map((r) => r.eventSource))].filter((r) => e.includes(r));
    }
    get currentEventInfo() {
      let e = this.triggerForm.get("eventType")?.value;
      return this.eventTypes().find((t) => t.eventType === e);
    }
    get availableEntityTypesMapped() {
      return this.availableEntityTypes.map((e) => ({ id: e, name: e }));
    }
    get filteredEventsMapped() {
      return this.filteredEvents().map((e) => ({ id: e.eventType, name: e.displayName }));
    }
    get workflowsMapped() {
      return this.workflows().map((e) => ({ id: String(e.id), name: `${e.workflowName} (v${e.versionNo})` }));
    }
    getUserName(e) {
      if (!e) return "N/A";
      let t = this.userOptions().find((r) => r.id === e || r.identity === e || r.value === e || r.code === e);
      return t ? this.sharedService.formatUserDisplayName(t, e) : e;
    }
    static \u0275fac = function(t) {
      return new (t || n)();
    };
    static \u0275cmp = F({ type: n, selectors: [["app-workflow-trigger-config"]], standalone: true, features: [N], decls: 9, vars: 7, consts: [[1, "trigger-config-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", 3, "btnClick", "buttonCustomStyle", "buttonText", "disabled"], [1, "trigger-loading-state"], [3, "formGroup"], [1, "pi", "pi-spin", "pi-spinner"], [1, "row", "g-3"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "col-md-6"], ["inputType", "dropdown", "inputLabel", "Entity Type (Source)", "inputPlaceholder", "Select Entity", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "eventSource", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "trigger-field-error"], ["inputType", "dropdown", "inputLabel", "Event Type", "inputPlaceholder", "Select Event", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "eventType", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-12"], [1, "col-md-8"], ["inputType", "dropdown", "inputLabel", "Run Workflow (Active Only)", "inputPlaceholder", "Select Workflow", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "workflowId", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-md-4"], ["inputType", "number", "inputLabel", "Trigger Priority", "inputPlaceholder", "0", "formControlName", "priority", 3, "hasLabel", "isMandatory", "minValue"], [1, "trigger-field-hint"], ["inputType", "toggle", "inputLabel", "Activate Trigger", "formControlName", "isActive", 3, "hasLabel"], [1, "col-lg-4"], [1, "trigger-event-info"], [1, "pi", "pi-info-circle"], [1, "trigger-metadata"], [1, "trigger-metadata-item"], [1, "trigger-metadata-label"], [1, "trigger-metadata-value"]], template: function(t, r) {
      t & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3), _("btnClick", function() {
        return r.goBack();
      }), i()(), o(4, "div", 4)(5, "app-button", 5), _("btnClick", function() {
        return r.goBack();
      }), i(), o(6, "app-button", 6), _("btnClick", function() {
        return r.saveTrigger();
      }), i()()(), u(7, re, 4, 0, "div", 7)(8, le, 25, 21, "form", 8), i()), t & 2 && (a(5), g("buttonCustomStyle", w(5, ee)), a(), g("buttonCustomStyle", w(6, te))("buttonText", r.isSaving() ? "Saving..." : "Save Trigger")("disabled", !r.canSave()), a(), h(r.isLoading() ? 7 : 8));
    }, dependencies: [W, I, $, V, B, A, q, z, U, X, Q], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.trigger-loading-state[_ngcontent-%COMP%]{padding:3rem;text-align:center;color:var(--ace-text-color, #94a3b8)}.trigger-loading-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:2rem;margin-bottom:.75rem;display:block}.trigger-event-info[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:.5rem;padding:.75rem 1rem;background:#3333ff0d;border:1px solid rgba(51,51,255,.15);border-radius:var(--ace-radius, 6px);font-size:13px;color:var(--ace-text-color, #334155)}.trigger-event-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--color-primary, #3333ff);margin-top:2px;flex-shrink:0}.trigger-field-error[_ngcontent-%COMP%]{font-size:12px;color:var(--danger-color, #dc2626);margin-top:4px;margin-left:4px}.trigger-field-hint[_ngcontent-%COMP%]{font-size:12px;color:var(--ace-text-color, #64748b);margin-top:4px;margin-left:4px}.trigger-metadata[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.1rem}.trigger-metadata-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.2rem}.trigger-metadata-label[_ngcontent-%COMP%]{font-size:11px;color:var(--ace-text-color, #64748b);text-transform:uppercase;font-weight:600;letter-spacing:.5px}.trigger-metadata-value[_ngcontent-%COMP%]{font-size:14px;color:var(--ace-title-color, #1e293b);font-weight:500}"] });
  }
  return n;
})();
export { ye as WorkflowTriggerConfigComponent };
