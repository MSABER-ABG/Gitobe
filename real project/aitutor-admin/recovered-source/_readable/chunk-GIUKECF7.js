import { qa as A, r as I, ra as H } from "./chunk-5S4GQOVQ.js";
import { Dc as O, Ea as v, Ec as S, Fa as b, Fc as P, Ga as f, Gd as U, Jb as c, Kc as T, Nb as r, Oa as s, Rd as z, Zb as l, _b as n, dc as x, gc as m, ic as d, jc as k, kc as u, pc as B, qb as a, qc as M, qd as F, rc as D, va as C, wc as h, yc as y, zb as w } from "./chunk-PUA2KXK5.js";
var L = ["modalDialog"], E = [[["", "body", ""]], "*", [["", "footer", ""]]], V = ["[body]", "*", "[footer]"];
function j(i, _) {
  if (i & 1) {
    let e = x();
    l(0, "div", 6)(1, "button", 7), m("click", function() {
      b(e);
      let o = d(3);
      return f(o.onSecondaryClick());
    }), h(2), n(), l(3, "button", 8), m("click", function() {
      b(e);
      let o = d(3);
      return f(o.onPrimaryClick());
    }), h(4), n()();
  }
  if (i & 2) {
    let e = d(3);
    a(), r("disabled", e.secondaryButtonDisabled), a(), y(" ", e.secondaryButtonLabel, " "), a(), r("disabled", e.primaryButtonDisabled), a(), y(" ", e.primaryButtonLabel, " ");
  }
}
function Q(i, _) {
  if (i & 1 && (l(0, "div", 4), u(1, 2), c(2, j, 5, 4, "div", 5), n()), i & 2) {
    let e = d(2);
    a(2), r("ngIf", e.showDefaultFooter);
  }
}
function W(i, _) {
  if (i & 1 && c(0, Q, 3, 1, "div", 3), i & 2) {
    let e = d();
    r("ngIf", e.showFooter);
  }
}
var ie = (() => {
  class i {
    visible = false;
    title = "";
    size = "medium";
    showHeader = true;
    showFooter = false;
    showDefaultFooter = true;
    showCloseButton = true;
    closeOnBackdropClick = true;
    primaryButtonLabel = "OK";
    secondaryButtonLabel = "Cancel";
    primaryButtonDisabled = false;
    secondaryButtonDisabled = false;
    visibleChange = new s();
    primaryAction = new s();
    secondaryAction = new s();
    modalClose = new s();
    modalDialog;
    visibleSignal = w(false);
    constructor() {
      F(() => {
        this.visibleSignal() ? document.body.style.overflow = "hidden" : document.body.style.overflow = "";
      });
    }
    ngOnInit() {
      this.visibleSignal.set(this.visible);
    }
    ngOnChanges(e) {
      e.visible && this.visibleSignal.set(this.visible);
    }
    ngAfterViewInit() {
    }
    ngOnDestroy() {
      document.body.style.overflow = "";
    }
    close() {
      this.visibleSignal.set(false), this.visibleChange.emit(false), this.modalClose.emit();
    }
    onBackdropClick(e) {
      e.target === e.currentTarget && this.closeOnBackdropClick && this.close();
    }
    onPrimaryClick() {
      this.primaryAction.emit();
    }
    onSecondaryClick() {
      this.secondaryAction.emit();
    }
    sizeClass() {
      return `modal-${this.size}`;
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = C({ type: i, selectors: [["app-ui-modal"]], viewQuery: function(t, o) {
      if (t & 1 && B(L, 5), t & 2) {
        let p;
        M(p = D()) && (o.modalDialog = p.first);
      }
    }, inputs: { visible: "visible", title: "title", size: "size", showHeader: "showHeader", showFooter: "showFooter", showDefaultFooter: "showDefaultFooter", showCloseButton: "showCloseButton", closeOnBackdropClick: "closeOnBackdropClick", primaryButtonLabel: "primaryButtonLabel", secondaryButtonLabel: "secondaryButtonLabel", primaryButtonDisabled: "primaryButtonDisabled", secondaryButtonDisabled: "secondaryButtonDisabled" }, outputs: { visibleChange: "visibleChange", primaryAction: "primaryAction", secondaryAction: "secondaryAction", modalClose: "modalClose" }, standalone: true, features: [v, T], ngContentSelectors: V, decls: 5, vars: 10, consts: [[3, "visibleChange", "onHide", "visible", "header", "modal", "closable", "showHeader", "styleClass", "dismissableMask", "draggable", "resizable", "appendTo"], [1, "ui-modal-content-wrapper"], ["pTemplate", "footer"], ["class", "ui-modal-footer-wrapper", 4, "ngIf"], [1, "ui-modal-footer-wrapper"], ["class", "ui-modal-footer-defaults", 4, "ngIf"], [1, "ui-modal-footer-defaults"], ["type", "button", 1, "ui-modal-btn", "secondary", 3, "click", "disabled"], ["type", "button", 1, "ui-modal-btn", "primary", 3, "click", "disabled"]], template: function(t, o) {
      t & 1 && (k(E), l(0, "p-dialog", 0), P("visibleChange", function(g) {
        return S(o.visible, g) || (o.visible = g), g;
      }), m("onHide", function() {
        return o.close();
      }), l(1, "div", 1), u(2), u(3, 1), n(), c(4, W, 1, 1, "ng-template", 2), n()), t & 2 && (O("visible", o.visible), r("header", o.title)("modal", true)("closable", o.showCloseButton)("showHeader", o.showHeader)("styleClass", "ui-modal-prime " + o.sizeClass())("dismissableMask", o.closeOnBackdropClick)("draggable", false)("resizable", false)("appendTo", "body"));
    }, dependencies: [z, U, H, A, I], styles: [".ui-modal-prime.p-dialog{background-color:var(--surface-card, #ffffff);border-radius:12px;box-shadow:0 20px 25px -5px #0000001a;border:none;max-height:90vh;width:90%}  .ui-modal-prime.p-dialog .p-dialog-header{padding:16px 24px;border-bottom:1px solid var(--border-color, #e5e7eb);background:transparent;color:var(--text-primary, #111827);border-top-left-radius:12px;border-top-right-radius:12px}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-title{font-size:1.25rem;font-weight:600}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close{width:2rem;height:2rem;border-radius:4px;transition:all .2s}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:hover{background-color:#f3f4f6;color:#111827}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:focus{box-shadow:none}  .ui-modal-prime.p-dialog .p-dialog-content{padding:24px;background:transparent}  .ui-modal-prime.p-dialog .p-dialog-footer{padding:16px 24px;border-top:1px solid var(--border-color, #e5e7eb);background-color:#f9fafb;border-bottom-left-radius:12px;border-bottom-right-radius:12px}  .ui-modal-prime.p-dialog.modal-small{max-width:400px}  .ui-modal-prime.p-dialog.modal-medium{max-width:600px}  .ui-modal-prime.p-dialog.modal-large{max-width:900px}  .ui-modal-prime.p-dialog.modal-full-screen{max-width:100%;height:100%;border-radius:0}  .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-header,   .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-footer{border-radius:0}.ui-modal-footer-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:flex-end;gap:12px;width:100%}.ui-modal-footer-wrapper[_ngcontent-%COMP%]   .ui-modal-footer-defaults[_ngcontent-%COMP%]{display:flex;gap:12px}.ui-modal-btn[_ngcontent-%COMP%]{padding:8px 16px;border-radius:6px;font-weight:500;font-size:.875rem;cursor:pointer;border:1px solid transparent;transition:all .2s}.ui-modal-btn.primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6);color:#fff}.ui-modal-btn.primary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:var(--primary-dark-color, #2563eb)}.ui-modal-btn.secondary[_ngcontent-%COMP%]{background-color:#fff;border-color:var(--border-color, #d1d5db);color:var(--text-primary, #374151)}.ui-modal-btn.secondary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#f9fafb;border-color:#9ca3af}.ui-modal-btn[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}"], changeDetection: 0 });
  }
  return i;
})();
export { ie as a };
