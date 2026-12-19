import { $b as l, Ea as p, Jb as b, Kc as S, Mb as h, Pb as f, Rb as r, Rd as x, Ub as c, Zb as d, _b as m, ic as u, od as s, qb as o, va as g, wc as v, xc as C, zb as i } from "./chunk-PUA2KXK5.js";
function _(a, M) {
  if (a & 1 && l(0, "span", 4), a & 2) {
    let t = u();
    r("ui-status-badge-dot-indicator-" + t.colorClass());
  }
}
function y(a, M) {
  if (a & 1 && l(0, "i", 5), a & 2) {
    let t = u();
    r(t.defaultIcon());
  }
}
var L = (() => {
  class a {
    status = "info";
    type = "generic";
    size = "medium";
    variant = "solid";
    icon = "";
    label = "";
    uppercase = true;
    rounded = true;
    statusSignal = i("info");
    typeSignal = i("generic");
    sizeSignal = i("medium");
    variantSignal = i("solid");
    iconSignal = i("");
    labelSignal = i("");
    uppercaseSignal = i(true);
    roundedSignal = i(true);
    iconExplicitlySet = i(false);
    displayLabel = s(() => {
      let t = this.labelSignal();
      if (t) return t;
      let n = this.statusSignal();
      return { active: "Active", "at-risk": "At Risk", breached: "Breached", paused: "Paused", achieved: "Achieved", cancelled: "Cancelled", critical: "Critical", high: "High", medium: "Medium", low: "Low", success: "Success", warning: "Warning", danger: "Danger", info: "Info" }[n] || n;
    });
    colorClass = s(() => {
      let t = this.statusSignal();
      return { active: "success", "at-risk": "warning", breached: "danger", paused: "info", achieved: "success", cancelled: "secondary", critical: "danger", high: "warning", medium: "info", low: "success", success: "success", warning: "warning", danger: "danger", info: "info" }[t] || "info";
    });
    defaultIcon = s(() => {
      if (this.variantSignal() === "dot") return "";
      if (this.iconExplicitlySet()) return this.iconSignal();
      let t = this.statusSignal();
      return { active: "pi pi-check-circle", "at-risk": "pi pi-exclamation-triangle", breached: "pi pi-times-circle", paused: "pi pi-pause-circle", achieved: "pi pi-check", cancelled: "pi pi-ban", critical: "pi pi-exclamation-circle", high: "pi pi-arrow-up", medium: "pi pi-minus", low: "pi pi-arrow-down", success: "pi pi-check-circle", warning: "pi pi-exclamation-triangle", danger: "pi pi-times-circle", info: "pi pi-info-circle" }[t] || "";
    });
    showIcon = s(() => this.variantSignal() !== "dot" && this.defaultIcon() !== "");
    ariaLabel = s(() => `${this.typeSignal()}: ${this.displayLabel()}`);
    ngOnInit() {
      this.syncSignals();
    }
    ngOnChanges(t) {
      t.icon && this.iconExplicitlySet.set(true), this.syncSignals();
    }
    syncSignals() {
      this.statusSignal.set(this.status), this.typeSignal.set(this.type), this.sizeSignal.set(this.size), this.variantSignal.set(this.variant), this.iconSignal.set(this.icon), this.labelSignal.set(this.label), this.uppercaseSignal.set(this.uppercase), this.roundedSignal.set(this.rounded);
    }
    static \u0275fac = function(n) {
      return new (n || a)();
    };
    static \u0275cmp = g({ type: a, selectors: [["app-ui-status-badge"]], inputs: { status: "status", type: "type", size: "size", variant: "variant", icon: "icon", label: "label", uppercase: "uppercase", rounded: "rounded" }, standalone: true, features: [p, S], decls: 5, vars: 22, consts: [["role", "status", 1, "ui-status-badge"], ["aria-hidden", "true", 1, "ui-status-badge-dot-indicator", 3, "class"], ["aria-hidden", "true", 1, "ui-status-badge-icon", 3, "class"], [1, "ui-status-badge-label"], ["aria-hidden", "true", 1, "ui-status-badge-dot-indicator"], ["aria-hidden", "true", 1, "ui-status-badge-icon"]], template: function(n, e) {
      n & 1 && (d(0, "span", 0), b(1, _, 1, 2, "span", 1)(2, y, 1, 2, "i", 2), d(3, "span", 3), v(4), m()()), n & 2 && (r("ui-status-badge-" + e.colorClass()), f("ui-status-badge-small", e.sizeSignal() === "small")("ui-status-badge-medium", e.sizeSignal() === "medium")("ui-status-badge-large", e.sizeSignal() === "large")("ui-status-badge-solid", e.variantSignal() === "solid")("ui-status-badge-outlined", e.variantSignal() === "outlined")("ui-status-badge-dot", e.variantSignal() === "dot")("ui-status-badge-rounded", e.roundedSignal())("ui-status-badge-uppercase", e.uppercaseSignal()), h("aria-label", e.ariaLabel()), o(), c(e.variantSignal() === "dot" ? 1 : -1), o(), c(e.showIcon() ? 2 : -1), o(2), C(e.displayLabel()));
    }, dependencies: [x], styles: [".ui-status-badge[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:4px 8px;font-family:inherit;font-weight:500;line-height:1.2;white-space:nowrap;border:1px solid transparent;transition:all .2s ease;border-radius:4px}.ui-status-badge-small[_ngcontent-%COMP%]{font-size:.75rem;min-height:20px;padding:2px 4px;gap:2px}.ui-status-badge-small[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:6px;height:6px}.ui-status-badge-medium[_ngcontent-%COMP%]{font-size:.875rem;min-height:24px;padding:4px 8px;gap:4px}.ui-status-badge-medium[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:8px;height:8px}.ui-status-badge-large[_ngcontent-%COMP%]{font-size:1rem;min-height:32px;padding:8px 16px;gap:4px}.ui-status-badge-large[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:10px;height:10px}.ui-status-badge-rounded[_ngcontent-%COMP%]{border-radius:999px}.ui-status-badge-uppercase[_ngcontent-%COMP%]{text-transform:uppercase;letter-spacing:.5px}.ui-status-badge-solid.ui-status-badge-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981);color:#fff;border-color:var(--success-color, #10b981)}.ui-status-badge-solid.ui-status-badge-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b);color:var(--text-primary, #111827);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-solid.ui-status-badge-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444);color:#fff;border-color:var(--danger-color, #ef4444)}.ui-status-badge-solid.ui-status-badge-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6);color:#fff;border-color:var(--info-color, #3b82f6)}.ui-status-badge-solid.ui-status-badge-secondary[_ngcontent-%COMP%]{background-color:var(--bg-secondary, #f3f4f6);color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-outlined[_ngcontent-%COMP%]{background-color:transparent}.ui-status-badge-outlined.ui-status-badge-success[_ngcontent-%COMP%]{color:var(--success-color, #10b981);border-color:var(--success-color, #10b981)}.ui-status-badge-outlined.ui-status-badge-warning[_ngcontent-%COMP%]{color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-outlined.ui-status-badge-danger[_ngcontent-%COMP%]{color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444)}.ui-status-badge-outlined.ui-status-badge-info[_ngcontent-%COMP%]{color:var(--info-color, #3b82f6);border-color:var(--info-color, #3b82f6)}.ui-status-badge-outlined.ui-status-badge-secondary[_ngcontent-%COMP%]{color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-dot[_ngcontent-%COMP%]{background-color:transparent;border-color:transparent;padding-left:0;color:var(--text-primary, #111827)}.ui-status-badge-dot-indicator[_ngcontent-%COMP%]{display:inline-block;width:8px;height:8px;border-radius:50%;flex-shrink:0}.ui-status-badge-dot-indicator-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981)}.ui-status-badge-dot-indicator-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b)}.ui-status-badge-dot-indicator-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444)}.ui-status-badge-dot-indicator-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6)}.ui-status-badge-dot-indicator-secondary[_ngcontent-%COMP%]{background-color:var(--text-secondary, #6b7280)}.ui-status-badge-icon[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.ui-status-badge-label[_ngcontent-%COMP%]{display:inline-block;line-height:1.2}@media (max-width: 767px){.ui-status-badge-large[_ngcontent-%COMP%]{font-size:.875rem;min-height:28px;padding:4px 8px}}"], changeDetection: 0 });
  }
  return a;
})();
export { L as a };
