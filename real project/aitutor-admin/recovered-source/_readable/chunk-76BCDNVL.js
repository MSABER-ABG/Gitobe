import { $b as d, Ed as b, Gd as O, Jb as l, Kc as M, Nb as i, Oa as f, Rd as P, Sb as C, Zb as c, _b as a, ac as u, bc as v, gc as y, ic as s, qb as t, va as g, wc as m, xc as _ } from "./chunk-PUA2KXK5.js";
function k(e, p) {
  if (e & 1 && (c(0, "div", 7), d(1, "i"), a()), e & 2) {
    let r = s();
    t(), C("fa-solid ", r.icon, "");
  }
}
function x(e, p) {
  if (e & 1 && (u(0), m(1), v()), e & 2) {
    let r = s();
    t(), _(r.value);
  }
}
function h(e, p) {
  e & 1 && d(0, "span", 8);
}
var j = (() => {
  class e {
    label = "";
    value = 0;
    icon = "";
    severity = "primary";
    loading = false;
    cardClick = new f();
    static \u0275fac = function(o) {
      return new (o || e)();
    };
    static \u0275cmp = g({ type: e, selectors: [["app-metric-card"]], inputs: { label: "label", value: "value", icon: "icon", severity: "severity", loading: "loading" }, outputs: { cardClick: "cardClick" }, standalone: true, features: [M], decls: 8, vars: 5, consts: [[1, "metric-card", 3, "click", "ngClass"], ["class", "metric-card__icon", 4, "ngIf"], [1, "metric-card__body"], [1, "metric-card__label"], [1, "metric-card__value"], [4, "ngIf"], ["class", "metric-card__skeleton", 4, "ngIf"], [1, "metric-card__icon"], [1, "metric-card__skeleton"]], template: function(o, n) {
      o & 1 && (c(0, "div", 0), y("click", function() {
        return n.cardClick.emit();
      }), l(1, k, 2, 3, "div", 1), c(2, "div", 2)(3, "div", 3), m(4), a(), c(5, "div", 4), l(6, x, 2, 1, "ng-container", 5)(7, h, 1, 0, "span", 6), a()()()), o & 2 && (i("ngClass", "severity-" + n.severity), t(), i("ngIf", n.icon), t(3), _(n.label), t(2), i("ngIf", !n.loading), t(), i("ngIf", n.loading));
    }, dependencies: [P, b, O], styles: ["[_nghost-%COMP%]{display:block}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent;cursor:pointer;transition:opacity .15s ease}.metric-card[_ngcontent-%COMP%]:hover{opacity:.8}.metric-card.severity-primary[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.severity-primary[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.severity-success[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.severity-success[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.severity-info[_ngcontent-%COMP%]{border-left-color:#0ea5e9}.metric-card.severity-info[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#0ea5e91f;color:#0284c7}.metric-card.severity-warning[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.severity-warning[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.metric-card.severity-danger[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.severity-danger[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.severity-purple[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.metric-card.severity-purple[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}.metric-card__icon[_ngcontent-%COMP%]{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}.metric-card__body[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.15rem}.metric-card__label[_ngcontent-%COMP%]{font-size:12px;color:var(--ace-text-color, #64748b);font-weight:500;text-transform:uppercase;letter-spacing:.03em}.metric-card__value[_ngcontent-%COMP%]{font-size:22px;font-weight:700;color:var(--ace-title-color, #1e293b);line-height:1}.metric-card__skeleton[_ngcontent-%COMP%]{display:inline-block;width:60px;height:22px;border-radius:6px;background:linear-gradient(90deg,#e2e8f0 25%,#f1f5f9,#e2e8f0 75%);background-size:200% 100%;animation:_ngcontent-%COMP%_skeleton-shimmer 1.4s infinite}@keyframes _ngcontent-%COMP%_skeleton-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}"], changeDetection: 0 });
  }
  return e;
})();
export { j as a };
