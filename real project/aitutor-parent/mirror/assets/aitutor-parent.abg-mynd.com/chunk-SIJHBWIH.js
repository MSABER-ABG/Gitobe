import {
  ButtonComponent,
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty
} from "./chunk-SQ427LGM.js";

// node_modules/@ace/ace/fesm2022/ace-ace-ui-button.component-CMCrVVDB.mjs
var UiButtonComponent = class _UiButtonComponent {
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
  onClick = new EventEmitter();
  get buttonClasses() {
    const classes = ["ui-button"];
    classes.push(`ui-button-${this.variant}`);
    classes.push(`ui-button-${this.size}`);
    if (this.loading) classes.push("ui-button-loading");
    if (this.disabled) classes.push("ui-button-disabled");
    if (this.iconOnly) classes.push("ui-button-icon-only");
    if (this.fullWidth) classes.push("ui-button-full-width");
    if (this.icon && this.label && !this.iconOnly) classes.push(`ui-button-icon-${this.iconPos}`);
    if (this.customClass) classes.push(this.customClass);
    return classes.join(" ");
  }
  get displayIcon() {
    return this.loading ? "pi pi-spinner pi-spin" : this.icon;
  }
  get isDisabled() {
    return this.disabled || this.loading;
  }
  get computedAriaLabel() {
    if (this.ariaLabel) return this.ariaLabel;
    if (this.iconOnly && this.label) return this.label;
    return "";
  }
  get aceButtonType() {
    return this.type === "submit" ? "submit" : "button";
  }
  get aceButtonSeverity() {
    if (this.variant === "success") return "success";
    if (this.variant === "danger") return "danger";
    if (this.variant === "secondary" || this.variant === "outlined" || this.variant === "warning" || this.variant === "info") return "secondary";
    return "";
  }
  get aceButtonIcon() {
    return this.loading ? "pi pi-spinner pi-spin" : this.icon;
  }
  handleClick(event) {
    if (!this.isDisabled) {
      this.onClick.emit(event);
    }
  }
  static \u0275fac = function UiButtonComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiButtonComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiButtonComponent,
    selectors: [["app-ui-button"]],
    inputs: {
      label: "label",
      icon: "icon",
      iconPos: "iconPos",
      variant: "variant",
      size: "size",
      disabled: "disabled",
      loading: "loading",
      iconOnly: "iconOnly",
      fullWidth: "fullWidth",
      ariaLabel: "ariaLabel",
      customClass: "customClass",
      type: "type"
    },
    outputs: {
      onClick: "onClick"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 1,
    vars: 5,
    consts: [[3, "btnClick", "buttonType", "buttonText", "btnIcon", "severity", "disabled"]],
    template: function UiButtonComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-button", 0);
        \u0275\u0275listener("btnClick", function UiButtonComponent_Template_app_button_btnClick_0_listener($event) {
          return ctx.handleClick($event);
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("buttonType", ctx.aceButtonType)("buttonText", ctx.label)("btnIcon", ctx.aceButtonIcon)("severity", ctx.aceButtonSeverity)("disabled", ctx.isDisabled);
      }
    },
    dependencies: [CommonModule, ButtonComponent],
    styles: [".ui-button[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 20px;height:40px;font-family:inherit;font-size:.875rem;font-weight:500;line-height:1;text-align:center;white-space:nowrap;border:1px solid transparent;border-radius:6px;background-color:var(--primary-color, #3b82f6);color:#fff;cursor:pointer;transition:all .2s ease;outline:none;text-decoration:none;-webkit-user-select:none;user-select:none}.ui-button[_ngcontent-%COMP%]:hover:not(:disabled):not(.ui-button-disabled){background-color:var(--primary-dark, #2563eb);transform:translateY(-1px);box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f}.ui-button[_ngcontent-%COMP%]:active:not(:disabled):not(.ui-button-disabled){transform:translateY(0);box-shadow:0 1px 2px #0000000d}.ui-button[_ngcontent-%COMP%]:disabled, .ui-button.ui-button-disabled[_ngcontent-%COMP%]{opacity:.6;cursor:not-allowed;transform:none;box-shadow:none}.ui-button-primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6);color:#fff}.ui-button-secondary[_ngcontent-%COMP%]{background-color:var(--bg-tertiary, #f3f4f6);border-color:var(--border-color, #e5e7eb);color:var(--text-primary, #111827)}.ui-button-secondary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#e5e7eb}.ui-button-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981);border-color:var(--success-color, #10b981);color:#fff}.ui-button-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444);color:#fff}.ui-button-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b);color:#fff}.ui-button-outlined[_ngcontent-%COMP%]{background-color:transparent;border:1px solid var(--primary-color, #3b82f6);color:var(--primary-color, #3b82f6)}.ui-button-outlined[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#eff6ff}.ui-button-small[_ngcontent-%COMP%]{padding:6px 12px;height:32px;font-size:.75rem;gap:4px}.ui-button-medium[_ngcontent-%COMP%]{padding:10px 20px;height:40px;font-size:.875rem;gap:8px}.ui-button-large[_ngcontent-%COMP%]{padding:12px 24px;height:48px;font-size:1rem;gap:8px}.ui-button-icon-only[_ngcontent-%COMP%]{padding:0;width:40px;min-width:40px}.ui-button-small.ui-button-icon-only[_ngcontent-%COMP%]{width:32px;min-width:32px;height:32px}.ui-button-full-width[_ngcontent-%COMP%]{width:100%;justify-content:center}.pi-spin[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_spin 1s linear infinite}@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiButtonComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-button",
      standalone: true,
      imports: [CommonModule, ButtonComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<app-button\r\n  [buttonType]="aceButtonType"\r\n  [buttonText]="label"\r\n  [btnIcon]="aceButtonIcon"\r\n  [severity]="aceButtonSeverity"\r\n  [disabled]="isDisabled"\r\n  (btnClick)="handleClick($event)">\r\n</app-button>\r\n',
      styles: [".ui-button{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 20px;height:40px;font-family:inherit;font-size:.875rem;font-weight:500;line-height:1;text-align:center;white-space:nowrap;border:1px solid transparent;border-radius:6px;background-color:var(--primary-color, #3b82f6);color:#fff;cursor:pointer;transition:all .2s ease;outline:none;text-decoration:none;-webkit-user-select:none;user-select:none}.ui-button:hover:not(:disabled):not(.ui-button-disabled){background-color:var(--primary-dark, #2563eb);transform:translateY(-1px);box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f}.ui-button:active:not(:disabled):not(.ui-button-disabled){transform:translateY(0);box-shadow:0 1px 2px #0000000d}.ui-button:disabled,.ui-button.ui-button-disabled{opacity:.6;cursor:not-allowed;transform:none;box-shadow:none}.ui-button-primary{background-color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6);color:#fff}.ui-button-secondary{background-color:var(--bg-tertiary, #f3f4f6);border-color:var(--border-color, #e5e7eb);color:var(--text-primary, #111827)}.ui-button-secondary:hover:not(:disabled){background-color:#e5e7eb}.ui-button-success{background-color:var(--success-color, #10b981);border-color:var(--success-color, #10b981);color:#fff}.ui-button-danger{background-color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444);color:#fff}.ui-button-warning{background-color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b);color:#fff}.ui-button-outlined{background-color:transparent;border:1px solid var(--primary-color, #3b82f6);color:var(--primary-color, #3b82f6)}.ui-button-outlined:hover:not(:disabled){background-color:#eff6ff}.ui-button-small{padding:6px 12px;height:32px;font-size:.75rem;gap:4px}.ui-button-medium{padding:10px 20px;height:40px;font-size:.875rem;gap:8px}.ui-button-large{padding:12px 24px;height:48px;font-size:1rem;gap:8px}.ui-button-icon-only{padding:0;width:40px;min-width:40px}.ui-button-small.ui-button-icon-only{width:32px;min-width:32px;height:32px}.ui-button-full-width{width:100%;justify-content:center}.pi-spin{animation:spin 1s linear infinite}@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}\n"]
    }]
  }], null, {
    label: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    iconPos: [{
      type: Input
    }],
    variant: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    iconOnly: [{
      type: Input
    }],
    fullWidth: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    type: [{
      type: Input
    }],
    onClick: [{
      type: Output
    }]
  });
})();

export {
  UiButtonComponent
};
//# sourceMappingURL=chunk-SIJHBWIH.js.map
