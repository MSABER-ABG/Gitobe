import { a as R } from "./chunk-UODBWI2I.js";
import { a as B } from "./chunk-JRVWMEMN.js";
import { a as U } from "./chunk-7SMFM2NG.js";
import { a as k } from "./chunk-HSK2FYVO.js";
import { Ib as G } from "./chunk-5S4GQOVQ.js";
import { g as q, i as D } from "./chunk-TUP6XBKB.js";
import { D as $, F as V, e as d, h as L, i as P, n as O, s as N, v as A } from "./chunk-DHALEJER.js";
import { $b as m, Fa as _, Ga as C, Gd as E, Jb as s, Kc as w, M as v, Nb as o, Rd as j, V as x, Zb as n, _b as a, dc as F, ea as u, f as I, ga as y, gc as T, ic as h, qb as r, r as b, rb as f, va as S, wc as p, yc as M, zb as g } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
function z(i, c) {
  i & 1 && (n(0, "div", 5), m(1, "app-ui-loading"), a());
}
function J(i, c) {
  if (i & 1 && (n(0, "div", 22), p(1), a()), i & 2) {
    let e = h(2);
    r(), M(" ", e.error(), " ");
  }
}
function K(i, c) {
  i & 1 && (n(0, "div", 23), p(1, " Template ID is required. "), a());
}
function Q(i, c) {
  i & 1 && (n(0, "div", 23), p(1, " Subject is required. "), a());
}
function W(i, c) {
  i & 1 && (n(0, "div", 23), p(1, " At least one channel is required. "), a());
}
function X(i, c) {
  i & 1 && (n(0, "div", 23), p(1, " Template content is required. "), a());
}
function Y(i, c) {
  if (i & 1) {
    let e = F();
    n(0, "div", 6), s(1, J, 2, 1, "div", 7), n(2, "form", 8), T("ngSubmit", function() {
      _(e);
      let l = h();
      return C(l.onSubmit());
    }), n(3, "div", 9)(4, "h3", 10), p(5, "Template Details"), a(), n(6, "div", 11)(7, "div", 12), m(8, "app-input", 13), s(9, K, 2, 0, "div", 14), a(), n(10, "div", 12), m(11, "app-input", 15), s(12, Q, 2, 0, "div", 14), a(), n(13, "div", 12), m(14, "app-input", 16), n(15, "p", 17), p(16, "Hold Ctrl/Cmd to select multiple."), a(), s(17, W, 2, 0, "div", 14), a(), n(18, "div", 12), m(19, "app-input", 18), s(20, X, 2, 0, "div", 14), a()()(), n(21, "div", 19)(22, "app-ui-button", 20), T("onClick", function() {
      _(e);
      let l = h();
      return C(l.onCancel());
    }), a(), m(23, "app-ui-button", 21), a()()();
  }
  if (i & 2) {
    let e = h();
    r(), o("ngIf", e.error()), r(), o("formGroup", e.templateForm), r(6), o("hasLabel", true)("isMandatory", true)("disabledInput", e.isEditMode()), r(), o("ngIf", e.isInvalid("notificationTemplateId")), r(2), o("hasLabel", true)("isMandatory", true), r(), o("ngIf", e.isInvalid("subject")), r(2), o("hasLabel", true)("isMandatory", true)("dropdownData", e.channelOptions), r(3), o("ngIf", e.isInvalid("channel")), r(2), o("hasLabel", true)("isMandatory", true)("rows", "6"), r(), o("ngIf", e.isInvalid("template")), r(3), o("label", e.isEditMode() ? "Update Template" : "Create Template")("loading", e.submitting());
  }
}
var fe = (() => {
  class i {
    fb;
    notificationService;
    router;
    route;
    templateForm;
    isEditMode = g(false);
    loading = g(false);
    submitting = g(false);
    error = g(null);
    templateId = null;
    channels = ["EMAIL", "SMS", "IN_APP", "PUSH"];
    channelOptions = this.channels.map((e) => ({ id: e, value: e }));
    destroy$ = new I();
    constructor(e, t, l, H) {
      this.fb = e, this.notificationService = t, this.router = l, this.route = H, this.templateForm = this.fb.group({ notificationTemplateId: ["", [d.required, d.maxLength(100)]], subject: ["", [d.required, d.maxLength(200)]], channel: [[], d.required], template: ["", d.required] });
    }
    ngOnInit() {
      this.route.params.pipe(u(this.destroy$)).subscribe((e) => {
        e.id && (this.isEditMode.set(true), this.templateId = e.id, this.loadTemplate(this.templateId), this.templateForm.get("notificationTemplateId")?.disable());
      });
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadTemplate(e) {
      this.loading.set(true), this.notificationService.getTemplateById(e).pipe(y((t) => {
        t && this.templateForm.patchValue({ notificationTemplateId: t.notificationTemplateId, subject: t.subject, channel: t.channel, template: t.template }), this.loading.set(false);
      }), v((t) => (this.error.set("Failed to load template details."), this.loading.set(false), b(null))), u(this.destroy$)).subscribe();
    }
    onSubmit() {
      if (this.templateForm.invalid) {
        this.templateForm.markAllAsTouched();
        return;
      }
      this.submitting.set(true), this.error.set(null);
      let e = this.templateForm.getRawValue();
      if (this.isEditMode()) {
        let t = { subject: e.subject, channel: Array.isArray(e.channel) ? e.channel : [e.channel], template: e.template };
        this.notificationService.updateTemplate(this.templateId, t).pipe(y(() => {
          this.router.navigate(["/main/sla/config/notification-templates"]);
        }), v((l) => (this.error.set("Failed to update template. " + (l.error?.message || "")), b(null))), x(() => this.submitting.set(false)), u(this.destroy$)).subscribe();
      } else {
        let t = { notificationTemplateId: e.notificationTemplateId, subject: e.subject, channel: Array.isArray(e.channel) ? e.channel : [e.channel], template: e.template };
        this.notificationService.createTemplate(t).pipe(y(() => {
          this.router.navigate(["/main/sla/config/notification-templates"]);
        }), v((l) => (this.error.set("Failed to create template. " + (l.error?.message || "")), b(null))), x(() => this.submitting.set(false)), u(this.destroy$)).subscribe();
      }
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/notification-templates"]);
    }
    isInvalid(e) {
      let t = this.templateForm.get(e);
      return !!(t && t.invalid && (t.dirty || t.touched));
    }
    static \u0275fac = function(t) {
      return new (t || i)(f($), f(R), f(D), f(q));
    };
    static \u0275cmp = S({ type: i, selectors: [["app-template-form"]], standalone: true, features: [w], decls: 5, vars: 4, consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-envelope", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-4xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-4xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "form-section"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "Template ID", "inputPlaceholder", "e.g. TPL-SLA-BREACH", "formControlName", "notificationTemplateId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "text", "inputLabel", "Subject", "inputPlaceholder", "Email Subject", "formControlName", "subject", 3, "hasLabel", "isMandatory"], ["inputType", "multidropdown", "inputLabel", "Channel", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "channel", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "text-xs", "text-gray-500", "mt-1"], ["inputType", "textarea", "inputLabel", "Content", "inputPlaceholder", "Enter template content (FreeMarker syntax supported)", "formControlName", "template", 3, "hasLabel", "isMandatory", "rows"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]], template: function(t, l) {
      t & 1 && (n(0, "div", 0), m(1, "app-page-header", 1), n(2, "div", 2), s(3, z, 2, 0, "div", 3)(4, Y, 24, 19, "div", 4), a()()), t & 2 && (r(), o("title", l.isEditMode() ? "Edit Template" : "Create Template")("showBreadcrumbs", true), r(2), o("ngIf", l.loading()), r(), o("ngIf", !l.loading()));
    }, dependencies: [j, E, V, O, L, P, N, A, G, B, U, k], styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%], .form-textarea[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-textarea[_ngcontent-%COMP%]{@apply h-32;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"] });
  }
  return i;
})();
export { fe as TemplateFormComponent };
