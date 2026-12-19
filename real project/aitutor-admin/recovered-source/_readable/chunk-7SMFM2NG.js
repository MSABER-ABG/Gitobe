import { eb as p } from "./chunk-5S4GQOVQ.js";
import { Kc as c, Nb as a, Oa as r, Rd as d, Zb as s, _b as l, gc as u, va as i } from "./chunk-PUA2KXK5.js";
var O = (() => {
  class o {
    label = "";
    icon = "";
    iconPos = "left";
    variant = "primary";
    size = "medium";
    disabled = false;
    loading = false;
    iconOnly = false;
    fullWidth = false;
    ariaLabel = "";
    customClass = "";
    type = "button";
    onClick = new r();
    get buttonClasses() {
      let t = ["ui-button"];
      return t.push(`ui-button-${this.variant}`), t.push(`ui-button-${this.size}`), this.loading && t.push("ui-button-loading"), this.disabled && t.push("ui-button-disabled"), this.iconOnly && t.push("ui-button-icon-only"), this.fullWidth && t.push("ui-button-full-width"), this.icon && this.label && !this.iconOnly && t.push(`ui-button-icon-${this.iconPos}`), this.customClass && t.push(this.customClass), t.join(" ");
    }
    get displayIcon() {
      return this.loading ? "pi pi-spinner pi-spin" : this.icon;
    }
    get isDisabled() {
      return this.disabled || this.loading;
    }
    get computedAriaLabel() {
      return this.ariaLabel ? this.ariaLabel : this.iconOnly && this.label ? this.label : "";
    }
    get aceButtonType() {
      return this.type === "submit" ? "submit" : "button";
    }
    get aceButtonSeverity() {
      return this.variant === "success" ? "success" : this.variant === "danger" ? "danger" : this.variant === "secondary" || this.variant === "outlined" || this.variant === "warning" || this.variant === "info" ? "secondary" : "";
    }
    get aceButtonIcon() {
      return this.loading ? "pi pi-spinner pi-spin" : this.icon;
    }
    handleClick(t) {
      this.isDisabled || this.onClick.emit(t);
    }
    static \u0275fac = function(e) {
      return new (e || o)();
    };
    static \u0275cmp = i({ type: o, selectors: [["app-ui-button"]], inputs: { label: "label", icon: "icon", iconPos: "iconPos", variant: "variant", size: "size", disabled: "disabled", loading: "loading", iconOnly: "iconOnly", fullWidth: "fullWidth", ariaLabel: "ariaLabel", customClass: "customClass", type: "type" }, outputs: { onClick: "onClick" }, standalone: true, features: [c], decls: 1, vars: 5, consts: [[3, "btnClick", "buttonType", "buttonText", "btnIcon", "severity", "disabled"]], template: function(e, n) {
      e & 1 && (s(0, "app-button", 0), u("btnClick", function(b) {
        return n.handleClick(b);
      }), l()), e & 2 && a("buttonType", n.aceButtonType)("buttonText", n.label)("btnIcon", n.aceButtonIcon)("severity", n.aceButtonSeverity)("disabled", n.isDisabled);
    }, dependencies: [d, p], styles: [".ui-button[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 20px;height:40px;font-family:inherit;font-size:.875rem;font-weight:500;line-height:1;text-align:center;white-space:nowrap;border:1px solid transparent;border-radius:6px;background-color:var(--primary-color, #3b82f6);color:#fff;cursor:pointer;transition:all .2s ease;outline:none;text-decoration:none;-webkit-user-select:none;user-select:none}.ui-button[_ngcontent-%COMP%]:hover:not(:disabled):not(.ui-button-disabled){background-color:var(--primary-dark, #2563eb);transform:translateY(-1px);box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f}.ui-button[_ngcontent-%COMP%]:active:not(:disabled):not(.ui-button-disabled){transform:translateY(0);box-shadow:0 1px 2px #0000000d}.ui-button[_ngcontent-%COMP%]:disabled, .ui-button.ui-button-disabled[_ngcontent-%COMP%]{opacity:.6;cursor:not-allowed;transform:none;box-shadow:none}.ui-button-primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6);color:#fff}.ui-button-secondary[_ngcontent-%COMP%]{background-color:var(--bg-tertiary, #f3f4f6);border-color:var(--border-color, #e5e7eb);color:var(--text-primary, #111827)}.ui-button-secondary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#e5e7eb}.ui-button-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981);border-color:var(--success-color, #10b981);color:#fff}.ui-button-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444);color:#fff}.ui-button-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b);color:#fff}.ui-button-outlined[_ngcontent-%COMP%]{background-color:transparent;border:1px solid var(--primary-color, #3b82f6);color:var(--primary-color, #3b82f6)}.ui-button-outlined[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#eff6ff}.ui-button-small[_ngcontent-%COMP%]{padding:6px 12px;height:32px;font-size:.75rem;gap:4px}.ui-button-medium[_ngcontent-%COMP%]{padding:10px 20px;height:40px;font-size:.875rem;gap:8px}.ui-button-large[_ngcontent-%COMP%]{padding:12px 24px;height:48px;font-size:1rem;gap:8px}.ui-button-icon-only[_ngcontent-%COMP%]{padding:0;width:40px;min-width:40px}.ui-button-small.ui-button-icon-only[_ngcontent-%COMP%]{width:32px;min-width:32px;height:32px}.ui-button-full-width[_ngcontent-%COMP%]{width:100%;justify-content:center}.pi-spin[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_spin 1s linear infinite}@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}"], changeDetection: 0 });
  }
  return o;
})();
export { O as a };
