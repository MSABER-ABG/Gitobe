import { $b as c, Ea as P, Fa as _, Ga as C, Jb as m, Kc as v, Oa as h, Pb as S, Rb as f, Rd as k, Ub as u, Zb as r, _b as o, dc as b, gc as y, ic as s, od as l, qb as i, va as O, wc as p, xc as x, yc as M, zb as a } from "./chunk-PUA2KXK5.js";
function w(e, g) {
  if (e & 1 && (r(0, "p", 5), p(1), o()), e & 2) {
    let n = s();
    i(), x(n.displayDescription());
  }
}
function E(e, g) {
  if (e & 1 && c(0, "i"), e & 2) {
    let n = s(2);
    f(n.actionIconSignal());
  }
}
function A(e, g) {
  if (e & 1) {
    let n = b();
    r(0, "button", 16), y("click", function() {
      _(n);
      let t = s();
      return C(t.onActionClick());
    }), m(1, E, 1, 2, "i", 17), p(2), o();
  }
  if (e & 2) {
    let n = s();
    i(), u(n.actionIconSignal() ? 1 : -1), i(), M(" ", n.actionLabelSignal(), " ");
  }
}
function I(e, g) {
  e & 1 && c(0, "i", 11);
}
function L(e, g) {
  e & 1 && p(0, " + ");
}
function z(e, g) {
  if (e & 1) {
    let n = b();
    r(0, "button", 18), y("click", function() {
      _(n);
      let t = s();
      return C(t.onSecondaryActionClick());
    }), c(1, "i", 19), p(2), o();
  }
  if (e & 2) {
    let n = s();
    i(2), M(" ", n.secondaryActionLabelSignal(), " ");
  }
}
var W = (() => {
  class e {
    variant = "no-data";
    size = "medium";
    icon = "";
    title = "";
    description = "";
    actionLabel = "";
    actionIcon = "";
    secondaryActionLabel = "";
    showIcon = true;
    imageUrl = "";
    action = new h();
    secondaryAction = new h();
    variantSignal = a("no-data");
    iconSignal = a("");
    titleSignal = a("");
    descriptionSignal = a("");
    actionLabelSignal = a("");
    actionIconSignal = a("");
    secondaryActionLabelSignal = a("");
    defaultIcon = l(() => this.iconSignal() ? this.iconSignal() : { "no-data": "pi pi-inbox", "no-results": "pi pi-search", error: "pi pi-exclamation-triangle", "no-permissions": "pi pi-lock", custom: "pi pi-info-circle" }[this.variantSignal()] || "pi pi-inbox");
    displayTitle = l(() => this.titleSignal() ? this.titleSignal() : { "no-data": "No Data Available", "no-results": "No Results Found", error: "Something Went Wrong", "no-permissions": "Access Denied", custom: "Empty State" }[this.variantSignal()] || "No Data Available");
    displayDescription = l(() => this.descriptionSignal() ? this.descriptionSignal() : { "no-data": "There is no data to display yet.", "no-results": "No results match your current filters.", error: "An error occurred while loading the data. Please try again.", "no-permissions": "You don't have permission to access this content.", custom: "" }[this.variantSignal()] || "");
    hasAction = l(() => !!this.actionLabelSignal());
    hasSecondaryAction = l(() => !!this.secondaryActionLabelSignal());
    isError = l(() => this.variantSignal() === "error");
    ngOnInit() {
      this.syncSignals();
    }
    ngOnChanges(n) {
      this.syncSignals();
    }
    onActionClick() {
      this.action.emit();
    }
    onSecondaryActionClick() {
      this.secondaryAction.emit();
    }
    syncSignals() {
      this.variantSignal.set(this.variant), this.iconSignal.set(this.icon), this.titleSignal.set(this.title), this.descriptionSignal.set(this.description), this.actionLabelSignal.set(this.actionLabel), this.actionIconSignal.set(this.actionIcon), this.secondaryActionLabelSignal.set(this.secondaryActionLabel);
    }
    static \u0275fac = function(d) {
      return new (d || e)();
    };
    static \u0275cmp = O({ type: e, selectors: [["app-ui-empty-state"]], inputs: { variant: "variant", size: "size", icon: "icon", title: "title", description: "description", actionLabel: "actionLabel", actionIcon: "actionIcon", secondaryActionLabel: "secondaryActionLabel", showIcon: "showIcon", imageUrl: "imageUrl" }, outputs: { action: "action", secondaryAction: "secondaryAction" }, standalone: true, features: [P, v], decls: 19, vars: 11, consts: [["role", "status", 1, "ues-card"], [1, "ues-body"], [1, "ues-icon-circle"], [1, "ues-content"], [1, "ues-title"], [1, "ues-desc"], ["type", "button", 1, "ues-primary-btn"], [1, "ues-right"], [1, "ues-illustration"], [1, "ues-deco-icon"], [1, "ues-deco-badge"], [1, "pi", "pi-exclamation"], [1, "ues-spark", "ues-spark-tl"], [1, "ues-spark", "ues-spark-tr"], [1, "ues-spark", "ues-spark-br"], ["type", "button", 1, "ues-secondary-btn"], ["type", "button", 1, "ues-primary-btn", 3, "click"], [3, "class"], ["type", "button", 1, "ues-secondary-btn", 3, "click"], [1, "pi", "pi-sliders-h"]], template: function(d, t) {
      d & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2), c(3, "i"), o(), r(4, "div", 3)(5, "h3", 4), p(6), o(), m(7, w, 2, 1, "p", 5)(8, A, 3, 2, "button", 6), o()(), r(9, "div", 7)(10, "div", 8), c(11, "i", 9), r(12, "span", 10), m(13, I, 1, 0, "i", 11)(14, L, 1, 0), o(), c(15, "span", 12)(16, "span", 13)(17, "span", 14), o(), m(18, z, 3, 1, "button", 15), o()()), d & 2 && (S("ues-error", t.isError()), i(3), f(t.defaultIcon()), i(3), x(t.displayTitle()), i(), u(t.displayDescription() ? 7 : -1), i(), u(t.hasAction() ? 8 : -1), i(3), f(t.defaultIcon()), i(2), u(t.isError() ? 13 : 14), i(5), u(t.hasSecondaryAction() ? 18 : -1));
    }, dependencies: [k], styles: [".ues-card[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;background:var(--ace-card-bg, #fff);border:1px solid var(--grid-rows-border, #e2e8f0);border-radius:16px;padding:2rem 2rem 2rem 1.75rem;width:100%}.ues-card[_ngcontent-%COMP%]   .ues-body[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:1.25rem;flex:1;min-width:0}.ues-card[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]{width:52px;height:52px;border-radius:50%;background:#6464ff1a;display:flex;align-items:center;justify-content:center;flex-shrink:0}.ues-card[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.35rem;color:var(--primary-light-1, #3333ff)}.ues-card[_ngcontent-%COMP%]   .ues-content[_ngcontent-%COMP%]{flex:1;min-width:0}.ues-card[_ngcontent-%COMP%]   .ues-title[_ngcontent-%COMP%]{font-size:1.0625rem;font-weight:700;color:var(--ace-title-color, #1e293b);margin:0 0 .3rem;line-height:1.3}.ues-card[_ngcontent-%COMP%]   .ues-desc[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #64748b);margin:0 0 1.1rem;line-height:1.5}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;background:var(--color-primary, #3333ff);color:#fff;border:none;border-radius:999px;padding:.5rem 1.15rem;font-size:.8125rem;font-weight:600;cursor:pointer;transition:background .18s ease,opacity .18s ease}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.8125rem}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]:hover{opacity:.88}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]:active{opacity:.75}.ues-card[_ngcontent-%COMP%]   .ues-right[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-end;gap:1rem;flex-shrink:0}.ues-card[_ngcontent-%COMP%]   .ues-illustration[_ngcontent-%COMP%]{position:relative;width:110px;height:78px;display:flex;align-items:center;justify-content:center}.ues-card[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{font-size:3.75rem;color:#6464ff1f;line-height:1}.ues-card[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]{position:absolute;bottom:2px;right:10px;width:26px;height:26px;border-radius:50%;background:var(--color-primary, #3333ff);color:#fff;font-size:1rem;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 2px 6px #3333ff59}.ues-card[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.ues-card[_ngcontent-%COMP%]   .ues-spark[_ngcontent-%COMP%]{position:absolute;border-radius:50%;background:#6464ff59}.ues-card[_ngcontent-%COMP%]   .ues-spark-tl[_ngcontent-%COMP%]{width:6px;height:6px;top:4px;left:12px}.ues-card[_ngcontent-%COMP%]   .ues-spark-tr[_ngcontent-%COMP%]{width:4px;height:4px;top:0;right:18px}.ues-card[_ngcontent-%COMP%]   .ues-spark-br[_ngcontent-%COMP%]{width:5px;height:5px;bottom:8px;left:8px}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.4rem;background:transparent;border:1px solid var(--primary-light-1, #3333ff);border-radius:999px;padding:.42rem 1rem;font-size:.8125rem;font-weight:600;color:var(--color-primary, #3333ff);cursor:pointer;white-space:nowrap;transition:background .18s}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]:hover{background:#6464ff12}.ues-card.ues-error[_ngcontent-%COMP%]{border-color:#fca5a5;background:#fef2f2}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]{background:#fee2e2}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-title[_ngcontent-%COMP%]{color:#b91c1c}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{color:#ef44441a}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]{background:#ef4444;box-shadow:0 2px 6px #ef444459}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-spark[_ngcontent-%COMP%]{background:#ef44444d}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]{background:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]{border-color:#ef4444;color:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]:hover{background:#fef2f2}@media (max-width: 640px){.ues-card[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}.ues-card[_ngcontent-%COMP%]   .ues-right[_ngcontent-%COMP%]{width:100%;flex-direction:row;align-items:center;justify-content:space-between}.ues-card[_ngcontent-%COMP%]   .ues-illustration[_ngcontent-%COMP%]{width:64px;height:48px}.ues-card[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{font-size:2.5rem}}"], changeDetection: 0 });
  }
  return e;
})();
export { W as a };
