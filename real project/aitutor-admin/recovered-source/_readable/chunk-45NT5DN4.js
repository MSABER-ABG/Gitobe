import { a as j } from "./chunk-SYK3KPMT.js";
import { A as y, Ra as F, db as $, eb as V } from "./chunk-5S4GQOVQ.js";
import { g as L, i as N } from "./chunk-TUP6XBKB.js";
import { E as W, c as q, h as D, m as z } from "./chunk-DHALEJER.js";
import { $b as _, Fa as v, Fd as I, Ga as h, Gd as T, Jb as g, Kc as O, Lc as C, Ma as M, Nb as s, Pd as R, Rd as A, Uc as k, Wc as S, Zb as o, _b as t, dc as w, gc as u, ic as d, od as E, qb as r, ra as f, va as P, wc as n, xc as p, yc as x, zb as b } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var B = () => ({ height: "40px", color: "var(--danger-color, #ef4444)", borderColor: "var(--danger-color, #ef4444)" }), U = () => ({ height: "40px" });
function G(i, c) {
  i & 1 && (o(0, "div", 8)(1, "p"), n(2, "Loading approval details..."), t()());
}
function J(i, c) {
  i & 1 && (o(0, "div", 9)(1, "h2"), n(2, "Approval Request Not Found"), t(), o(3, "p"), n(4, "This request may already have been processed or is no longer available."), t()());
}
function K(i, c) {
  i & 1 && (o(0, "div", 27), n(1, " No submitted field payload is available for this request. "), t());
}
function Z(i, c) {
  if (i & 1 && (o(0, "div", 31)(1, "span"), n(2), t(), o(3, "pre"), n(4), t()()), i & 2) {
    let e = c.$implicit;
    r(2), p(e.field), r(2), p(e.value);
  }
}
function H(i, c) {
  if (i & 1 && (o(0, "div", 28)(1, "div", 29)(2, "span"), n(3, "Field"), t(), o(4, "span"), n(5, "Value"), t()(), g(6, Z, 5, 2, "div", 30), t()), i & 2) {
    let e = d().ngIf, a = d();
    r(6), s("ngForOf", a.getPayloadRows(e));
  }
}
function Q(i, c) {
  if (i & 1 && (o(0, "p"), n(1), t()), i & 2) {
    let e = d(2).ngIf;
    r(), p(e.decisionRemarks);
  }
}
function X(i, c) {
  if (i & 1 && (o(0, "p"), n(1), t()), i & 2) {
    let e = d(2).ngIf;
    r(), p(e.processingError);
  }
}
function Y(i, c) {
  if (i & 1 && (o(0, "div", 32)(1, "span", 33), n(2, "Previous Details"), t(), g(3, Q, 2, 1, "p", 34)(4, X, 2, 1, "p", 34), t()), i & 2) {
    let e = d().ngIf;
    r(3), s("ngIf", e.decisionRemarks), r(), s("ngIf", e.processingError);
  }
}
function ee(i, c) {
  i & 1 && (o(0, "div", 35), _(1, "i", 36), t());
}
function te(i, c) {
  if (i & 1) {
    let e = w();
    o(0, "div", 10)(1, "div", 11)(2, "div")(3, "span", 12), n(4), t(), o(5, "h2"), n(6), t(), o(7, "p"), n(8), t()()(), o(9, "div", 13)(10, "div", 14)(11, "span"), n(12, "Action"), t(), o(13, "strong"), n(14), t()(), o(15, "div", 14)(16, "span"), n(17, "Status"), t(), o(18, "strong"), n(19), t()(), o(20, "div", 14)(21, "span"), n(22, "Request Sent By"), t(), o(23, "strong"), n(24), t()(), o(25, "div", 14)(26, "span"), n(27, "Request Identity"), t(), o(28, "strong"), n(29), t()(), o(30, "div", 14)(31, "span"), n(32, "Created At"), t(), o(33, "strong"), n(34), k(35, "date"), t()(), o(36, "div", 14)(37, "span"), n(38, "Workflow Instance"), t(), o(39, "strong"), n(40), t()(), o(41, "div", 14)(42, "span"), n(43, "Reference Entity"), t(), o(44, "strong"), n(45), t()(), o(46, "div", 14)(47, "span"), n(48, "Result Entity"), t(), o(49, "strong"), n(50), t()()(), o(51, "div", 15)(52, "div", 16)(53, "h3"), n(54, "Submitted Fields"), t(), o(55, "span"), n(56), t()(), g(57, K, 2, 0, "div", 17)(58, H, 7, 1, "div", 18), t(), g(59, Y, 5, 2, "div", 19), o(60, "div", 20)(61, "label", 21), n(62, "Checker Comments"), t(), o(63, "textarea", 22), u("ngModelChange", function(l) {
      v(e);
      let m = d();
      return h(m.comment.set(l));
    }), n(64, "      "), t()(), o(65, "div", 23)(66, "app-button", 24), u("btnClick", function() {
      v(e);
      let l = d();
      return h(l.submitDecision(false));
    }), t(), o(67, "app-button", 25), u("btnClick", function() {
      v(e);
      let l = d();
      return h(l.submitDecision(true));
    }), t()(), g(68, ee, 2, 0, "div", 26), t();
  }
  if (i & 2) {
    let e = c.ngIf, a = d();
    r(4), x("", a.getEntityTypeLabel(e), " Approval Details"), r(2), p(a.getApprovalTitle(e)), r(2), p(e.summaryDescription || "Review all submitted values before approving or rejecting."), r(6), p(e.actionType), r(5), p(e.status), r(5), p(e.makerUserName || e.makerUserIdentity), r(5), p(e.requestIdentity), r(5), p(S(35, 23, e.createdAt, "medium")), r(6), p(e.workflowInstanceId || "-"), r(5), p(e.referenceEntityId || "-"), r(5), p(e.resultEntityId || "-"), r(6), x("", a.getPayloadRows(e).length, " fields"), r(), s("ngIf", a.getPayloadRows(e).length === 0), r(), s("ngIf", a.getPayloadRows(e).length > 0), r(), s("ngIf", e.decisionRemarks || e.processingError), r(2), s("for", "comment-" + e.id), r(2), s("id", "comment-" + e.id)("ngModel", a.comment()), r(3), s("disabled", a.isProcessing())("buttonCustomStyle", C(26, B)), r(), s("disabled", a.isProcessing())("buttonCustomStyle", C(27, U)), r(), s("ngIf", a.isProcessing());
  }
}
var ge = (() => {
  class i {
    workflowService = f(j);
    route = f(L);
    router = f(N);
    destroyRef = f(M);
    aceNotification = f(F);
    requestId = E(() => Number(this.route.snapshot.paramMap.get("id")));
    request = b(null);
    isLoading = b(false);
    isProcessing = b(false);
    comment = b("");
    constructor() {
      this.loadRequest();
    }
    loadRequest() {
      let e = this.requestId();
      if (!Number.isFinite(e) || e <= 0) {
        this.aceNotification.error("Invalid workflow approval request."), this.router.navigate(["/main/workflow-builder/approvals"]);
        return;
      }
      this.isLoading.set(true), this.workflowService.getPendingBusinessApprovals().pipe(y(this.destroyRef)).subscribe({ next: (a) => {
        let l = a.find((m) => m.id === e) ?? null;
        this.request.set(l), this.isLoading.set(false), l || this.aceNotification.warning("This workflow approval request is no longer available.");
      }, error: (a) => {
        console.error("Failed to load approval request:", a), this.isLoading.set(false), this.aceNotification.error("Could not load workflow approval details.");
      } });
    }
    backToList() {
      this.router.navigate(["/main/workflow-builder/approvals"]);
    }
    submitDecision(e) {
      let a = this.request();
      if (!a) return;
      this.isProcessing.set(true), (e ? this.workflowService.approveBusinessRequest(a.id, this.comment()) : this.workflowService.rejectBusinessRequest(a.id, this.comment())).pipe(y(this.destroyRef)).subscribe({ next: () => {
        this.aceNotification.success(`Request #${a.id} has been ${e ? "approved" : "rejected"}.`), this.isProcessing.set(false), this.backToList();
      }, error: (m) => {
        console.error("Approval submission failed:", m), this.isProcessing.set(false), this.aceNotification.error("Failed to submit decision: " + m.message);
      } });
    }
    getEntityTypeLabel(e) {
      return e.entityType || "General Workflow";
    }
    getApprovalTitle(e) {
      return e.summaryTitle || e.screenKey || `Request #${e.id}`;
    }
    getPayloadRows(e) {
      return e?.payload ? Object.entries(e.payload).map(([a, l]) => ({ field: this.toLabel(a), value: this.formatValue(l) })) : [];
    }
    toLabel(e) {
      return e ? e.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/\b\w/g, (a) => a.toUpperCase()) : "-";
    }
    formatValue(e) {
      return e == null || e === "" ? "-" : typeof e == "object" ? JSON.stringify(e, null, 2) : String(e);
    }
    static \u0275fac = function(a) {
      return new (a || i)();
    };
    static \u0275cmp = P({ type: i, selectors: [["app-workflow-approval-detail"]], standalone: true, features: [O], decls: 9, vars: 3, consts: [[1, "ace-list-page"], [1, "ace-page-actions", "workflow-approval-detail-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["class", "section-container workflow-approval-loading", 4, "ngIf"], ["class", "section-container workflow-approval-empty", 4, "ngIf"], ["class", "section-container approval-details-panel", 4, "ngIf"], [1, "section-container", "workflow-approval-loading"], [1, "section-container", "workflow-approval-empty"], [1, "section-container", "approval-details-panel"], [1, "details-header"], [1, "details-kicker"], [1, "details-grid"], [1, "details-item"], [1, "payload-section"], [1, "payload-title"], ["class", "payload-empty", 4, "ngIf"], ["class", "payload-table", 4, "ngIf"], ["class", "approval-existing-comment", 4, "ngIf"], [1, "approval-comment-area"], [1, "approval-info-label", 3, "for"], ["rows", "3", "placeholder", "Add your comments here...", 1, "form-control", 3, "ngModelChange", "id", "ngModel"], [1, "approval-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reject", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Approve", 3, "btnClick", "disabled", "buttonCustomStyle"], ["class", "approval-panel-overlay", 4, "ngIf"], [1, "payload-empty"], [1, "payload-table"], [1, "payload-row", "payload-row--header"], ["class", "payload-row", 4, "ngFor", "ngForOf"], [1, "payload-row"], [1, "approval-existing-comment"], [1, "approval-info-label"], [4, "ngIf"], [1, "approval-panel-overlay"], [1, "fa-solid", "fa-spinner", "fa-spin"]], template: function(a, l) {
      a & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3), u("btnClick", function() {
        return l.backToList();
      }), t()(), o(4, "div", 4), _(5, "app-breadcrumb"), t()(), g(6, G, 3, 0, "div", 5)(7, J, 5, 0, "div", 6)(8, te, 69, 28, "div", 7), t()), a & 2 && (r(6), s("ngIf", l.isLoading()), r(), s("ngIf", !l.isLoading() && !l.request()), r(), s("ngIf", !l.isLoading() && l.request()));
    }, dependencies: [A, I, T, R, W, q, D, z, V, $], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.workflow-approval-detail-actions[_ngcontent-%COMP%]{align-items:center;margin-bottom:1rem}.workflow-approval-loading[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]{padding:2rem;text-align:center}.workflow-approval-loading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-bottom:.5rem;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.workflow-approval-loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--ace-text-color, #64748b);font-size:14px}.approval-details-panel[_ngcontent-%COMP%]{position:relative;padding:1.25rem;border-left:4px solid var(--color-primary, #3333ff)}.details-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--ace-card-border, #e3e7ef)}.details-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.2rem 0;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.details-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--ace-text-color, #64748b);font-size:13px}.details-kicker[_ngcontent-%COMP%]{color:var(--color-primary, #3333ff);display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.details-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:1rem 0}.details-item[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc);border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;padding:.75rem;min-width:0}.details-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;color:var(--ace-text-color, #94a3b8);font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:.25rem;text-transform:uppercase}.details-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);display:block;font-size:13px;overflow-wrap:anywhere}.payload-section[_ngcontent-%COMP%]{margin-top:1rem}.payload-title[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}.payload-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:700;color:var(--ace-title-color, #3e556e)}.payload-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-text-color, #64748b);font-size:12px}.payload-empty[_ngcontent-%COMP%]{border:1px dashed var(--ace-card-border, #dce3ef);border-radius:10px;color:var(--ace-text-color, #64748b);padding:1rem}.payload-table[_ngcontent-%COMP%]{border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;overflow:hidden}.payload-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(180px,.35fr) minmax(0,1fr);border-top:1px solid var(--ace-card-border, #e3e7ef)}.payload-row[_ngcontent-%COMP%]:first-child{border-top:0}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;padding:.7rem .85rem;font-size:13px}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-weight:700;background:#3333ff06}.payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.payload-row--header[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc)}.payload-row--header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background:transparent;color:var(--ace-text-color, #64748b);font-size:11px;letter-spacing:.05em;text-transform:uppercase}.approval-existing-comment[_ngcontent-%COMP%]{margin-top:1rem;padding:.75rem 1rem;background:#3333ff0a;border:1px solid rgba(51,51,255,.12);border-radius:8px}.approval-existing-comment[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:.875rem;color:var(--ace-title-color, #3e556e)}.approval-info-label[_ngcontent-%COMP%]{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ace-text-color, #94a3b8);font-weight:700;margin-bottom:.35rem}.approval-comment-area[_ngcontent-%COMP%]{margin-top:1rem}.approval-comment-area[_ngcontent-%COMP%]   textarea.form-control[_ngcontent-%COMP%]{resize:vertical;font-size:.875rem}.approval-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:.75rem;padding-top:1rem}.approval-panel-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;background:#ffffffa6;backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;z-index:10;font-size:1.5rem;color:var(--color-primary, #3333ff)}@media (max-width: 992px){.details-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.payload-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}"] });
  }
  return i;
})();
export { ge as WorkflowApprovalDetailComponent };
