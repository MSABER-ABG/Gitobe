import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  Input,
  computed,
  setClassMetadata,
  signal,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275nextContext,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
function UiStatusBadgeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap("ui-status-badge-dot-indicator-" + ctx_r0.colorClass());
  }
}
function UiStatusBadgeComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 5);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.defaultIcon());
  }
}
var UiStatusBadgeComponent = class _UiStatusBadgeComponent {
  status = "info";
  type = "generic";
  size = "medium";
  variant = "solid";
  icon = "";
  label = "";
  uppercase = true;
  rounded = true;
  statusSignal = signal("info");
  typeSignal = signal("generic");
  sizeSignal = signal("medium");
  variantSignal = signal("solid");
  iconSignal = signal("");
  labelSignal = signal("");
  uppercaseSignal = signal(true);
  roundedSignal = signal(true);
  iconExplicitlySet = signal(false);
  displayLabel = computed(() => {
    const customLabel = this.labelSignal();
    if (customLabel) return customLabel;
    const status = this.statusSignal();
    const labels = {
      "active": "Active",
      "at-risk": "At Risk",
      "breached": "Breached",
      "paused": "Paused",
      "achieved": "Achieved",
      "cancelled": "Cancelled",
      "critical": "Critical",
      "high": "High",
      "medium": "Medium",
      "low": "Low",
      "success": "Success",
      "warning": "Warning",
      "danger": "Danger",
      "info": "Info"
    };
    return labels[status] || status;
  });
  colorClass = computed(() => {
    const status = this.statusSignal();
    const colorMap = {
      "active": "success",
      "at-risk": "warning",
      "breached": "danger",
      "paused": "info",
      "achieved": "success",
      "cancelled": "secondary",
      "critical": "danger",
      "high": "warning",
      "medium": "info",
      "low": "success",
      "success": "success",
      "warning": "warning",
      "danger": "danger",
      "info": "info"
    };
    return colorMap[status] || "info";
  });
  defaultIcon = computed(() => {
    if (this.variantSignal() === "dot") return "";
    if (this.iconExplicitlySet()) return this.iconSignal();
    const status = this.statusSignal();
    const iconMap = {
      "active": "pi pi-check-circle",
      "at-risk": "pi pi-exclamation-triangle",
      "breached": "pi pi-times-circle",
      "paused": "pi pi-pause-circle",
      "achieved": "pi pi-check",
      "cancelled": "pi pi-ban",
      "critical": "pi pi-exclamation-circle",
      "high": "pi pi-arrow-up",
      "medium": "pi pi-minus",
      "low": "pi pi-arrow-down",
      "success": "pi pi-check-circle",
      "warning": "pi pi-exclamation-triangle",
      "danger": "pi pi-times-circle",
      "info": "pi pi-info-circle"
    };
    return iconMap[status] || "";
  });
  showIcon = computed(() => this.variantSignal() !== "dot" && this.defaultIcon() !== "");
  ariaLabel = computed(() => `${this.typeSignal()}: ${this.displayLabel()}`);
  ngOnInit() {
    this.syncSignals();
  }
  ngOnChanges(changes) {
    if (changes["icon"]) this.iconExplicitlySet.set(true);
    this.syncSignals();
  }
  syncSignals() {
    this.statusSignal.set(this.status);
    this.typeSignal.set(this.type);
    this.sizeSignal.set(this.size);
    this.variantSignal.set(this.variant);
    this.iconSignal.set(this.icon);
    this.labelSignal.set(this.label);
    this.uppercaseSignal.set(this.uppercase);
    this.roundedSignal.set(this.rounded);
  }
  static \u0275fac = function UiStatusBadgeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiStatusBadgeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiStatusBadgeComponent,
    selectors: [["app-ui-status-badge"]],
    inputs: {
      status: "status",
      type: "type",
      size: "size",
      variant: "variant",
      icon: "icon",
      label: "label",
      uppercase: "uppercase",
      rounded: "rounded"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 5,
    vars: 22,
    consts: [["role", "status", 1, "ui-status-badge"], ["aria-hidden", "true", 1, "ui-status-badge-dot-indicator", 3, "class"], ["aria-hidden", "true", 1, "ui-status-badge-icon", 3, "class"], [1, "ui-status-badge-label"], ["aria-hidden", "true", 1, "ui-status-badge-dot-indicator"], ["aria-hidden", "true", 1, "ui-status-badge-icon"]],
    template: function UiStatusBadgeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275template(1, UiStatusBadgeComponent_Conditional_1_Template, 1, 2, "span", 1)(2, UiStatusBadgeComponent_Conditional_2_Template, 1, 2, "i", 2);
        \u0275\u0275elementStart(3, "span", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classMap("ui-status-badge-" + ctx.colorClass());
        \u0275\u0275classProp("ui-status-badge-small", ctx.sizeSignal() === "small")("ui-status-badge-medium", ctx.sizeSignal() === "medium")("ui-status-badge-large", ctx.sizeSignal() === "large")("ui-status-badge-solid", ctx.variantSignal() === "solid")("ui-status-badge-outlined", ctx.variantSignal() === "outlined")("ui-status-badge-dot", ctx.variantSignal() === "dot")("ui-status-badge-rounded", ctx.roundedSignal())("ui-status-badge-uppercase", ctx.uppercaseSignal());
        \u0275\u0275attribute("aria-label", ctx.ariaLabel());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.variantSignal() === "dot" ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showIcon() ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.displayLabel());
      }
    },
    dependencies: [CommonModule],
    styles: [".ui-status-badge[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:4px 8px;font-family:inherit;font-weight:500;line-height:1.2;white-space:nowrap;border:1px solid transparent;transition:all .2s ease;border-radius:4px}.ui-status-badge-small[_ngcontent-%COMP%]{font-size:.75rem;min-height:20px;padding:2px 4px;gap:2px}.ui-status-badge-small[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:6px;height:6px}.ui-status-badge-medium[_ngcontent-%COMP%]{font-size:.875rem;min-height:24px;padding:4px 8px;gap:4px}.ui-status-badge-medium[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:8px;height:8px}.ui-status-badge-large[_ngcontent-%COMP%]{font-size:1rem;min-height:32px;padding:8px 16px;gap:4px}.ui-status-badge-large[_ngcontent-%COMP%]   .ui-status-badge-dot-indicator[_ngcontent-%COMP%]{width:10px;height:10px}.ui-status-badge-rounded[_ngcontent-%COMP%]{border-radius:999px}.ui-status-badge-uppercase[_ngcontent-%COMP%]{text-transform:uppercase;letter-spacing:.5px}.ui-status-badge-solid.ui-status-badge-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981);color:#fff;border-color:var(--success-color, #10b981)}.ui-status-badge-solid.ui-status-badge-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b);color:var(--text-primary, #111827);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-solid.ui-status-badge-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444);color:#fff;border-color:var(--danger-color, #ef4444)}.ui-status-badge-solid.ui-status-badge-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6);color:#fff;border-color:var(--info-color, #3b82f6)}.ui-status-badge-solid.ui-status-badge-secondary[_ngcontent-%COMP%]{background-color:var(--bg-secondary, #f3f4f6);color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-outlined[_ngcontent-%COMP%]{background-color:transparent}.ui-status-badge-outlined.ui-status-badge-success[_ngcontent-%COMP%]{color:var(--success-color, #10b981);border-color:var(--success-color, #10b981)}.ui-status-badge-outlined.ui-status-badge-warning[_ngcontent-%COMP%]{color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-outlined.ui-status-badge-danger[_ngcontent-%COMP%]{color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444)}.ui-status-badge-outlined.ui-status-badge-info[_ngcontent-%COMP%]{color:var(--info-color, #3b82f6);border-color:var(--info-color, #3b82f6)}.ui-status-badge-outlined.ui-status-badge-secondary[_ngcontent-%COMP%]{color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-dot[_ngcontent-%COMP%]{background-color:transparent;border-color:transparent;padding-left:0;color:var(--text-primary, #111827)}.ui-status-badge-dot-indicator[_ngcontent-%COMP%]{display:inline-block;width:8px;height:8px;border-radius:50%;flex-shrink:0}.ui-status-badge-dot-indicator-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981)}.ui-status-badge-dot-indicator-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b)}.ui-status-badge-dot-indicator-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444)}.ui-status-badge-dot-indicator-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6)}.ui-status-badge-dot-indicator-secondary[_ngcontent-%COMP%]{background-color:var(--text-secondary, #6b7280)}.ui-status-badge-icon[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.ui-status-badge-label[_ngcontent-%COMP%]{display:inline-block;line-height:1.2}@media (max-width: 767px){.ui-status-badge-large[_ngcontent-%COMP%]{font-size:.875rem;min-height:28px;padding:4px 8px}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiStatusBadgeComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-status-badge",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<span class="ui-status-badge" [class.ui-status-badge-small]="sizeSignal() === 'small'"
    [class.ui-status-badge-medium]="sizeSignal() === 'medium'" [class.ui-status-badge-large]="sizeSignal() === 'large'"
    [class.ui-status-badge-solid]="variantSignal() === 'solid'"
    [class.ui-status-badge-outlined]="variantSignal() === 'outlined'"
    [class.ui-status-badge-dot]="variantSignal() === 'dot'" [class.ui-status-badge-rounded]="roundedSignal()"
    [class.ui-status-badge-uppercase]="uppercaseSignal()" [class]="'ui-status-badge-' + colorClass()" role="status"
    [attr.aria-label]="ariaLabel()">

    @if (variantSignal() === 'dot') {
    <span class="ui-status-badge-dot-indicator" [class]="'ui-status-badge-dot-indicator-' + colorClass()"
        aria-hidden="true"></span>
    }

    @if (showIcon()) {
    <i [class]="defaultIcon()" class="ui-status-badge-icon" aria-hidden="true"></i>
    }

    <span class="ui-status-badge-label">{{ displayLabel() }}</span>
</span>`,
      styles: [".ui-status-badge{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:4px 8px;font-family:inherit;font-weight:500;line-height:1.2;white-space:nowrap;border:1px solid transparent;transition:all .2s ease;border-radius:4px}.ui-status-badge-small{font-size:.75rem;min-height:20px;padding:2px 4px;gap:2px}.ui-status-badge-small .ui-status-badge-dot-indicator{width:6px;height:6px}.ui-status-badge-medium{font-size:.875rem;min-height:24px;padding:4px 8px;gap:4px}.ui-status-badge-medium .ui-status-badge-dot-indicator{width:8px;height:8px}.ui-status-badge-large{font-size:1rem;min-height:32px;padding:8px 16px;gap:4px}.ui-status-badge-large .ui-status-badge-dot-indicator{width:10px;height:10px}.ui-status-badge-rounded{border-radius:999px}.ui-status-badge-uppercase{text-transform:uppercase;letter-spacing:.5px}.ui-status-badge-solid.ui-status-badge-success{background-color:var(--success-color, #10b981);color:#fff;border-color:var(--success-color, #10b981)}.ui-status-badge-solid.ui-status-badge-warning{background-color:var(--warning-color, #f59e0b);color:var(--text-primary, #111827);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-solid.ui-status-badge-danger{background-color:var(--danger-color, #ef4444);color:#fff;border-color:var(--danger-color, #ef4444)}.ui-status-badge-solid.ui-status-badge-info{background-color:var(--info-color, #3b82f6);color:#fff;border-color:var(--info-color, #3b82f6)}.ui-status-badge-solid.ui-status-badge-secondary{background-color:var(--bg-secondary, #f3f4f6);color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-outlined{background-color:transparent}.ui-status-badge-outlined.ui-status-badge-success{color:var(--success-color, #10b981);border-color:var(--success-color, #10b981)}.ui-status-badge-outlined.ui-status-badge-warning{color:var(--warning-color, #f59e0b);border-color:var(--warning-color, #f59e0b)}.ui-status-badge-outlined.ui-status-badge-danger{color:var(--danger-color, #ef4444);border-color:var(--danger-color, #ef4444)}.ui-status-badge-outlined.ui-status-badge-info{color:var(--info-color, #3b82f6);border-color:var(--info-color, #3b82f6)}.ui-status-badge-outlined.ui-status-badge-secondary{color:var(--text-secondary, #6b7280);border-color:var(--border-color, #e5e7eb)}.ui-status-badge-dot{background-color:transparent;border-color:transparent;padding-left:0;color:var(--text-primary, #111827)}.ui-status-badge-dot-indicator{display:inline-block;width:8px;height:8px;border-radius:50%;flex-shrink:0}.ui-status-badge-dot-indicator-success{background-color:var(--success-color, #10b981)}.ui-status-badge-dot-indicator-warning{background-color:var(--warning-color, #f59e0b)}.ui-status-badge-dot-indicator-danger{background-color:var(--danger-color, #ef4444)}.ui-status-badge-dot-indicator-info{background-color:var(--info-color, #3b82f6)}.ui-status-badge-dot-indicator-secondary{background-color:var(--text-secondary, #6b7280)}.ui-status-badge-icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.ui-status-badge-label{display:inline-block;line-height:1.2}@media (max-width: 767px){.ui-status-badge-large{font-size:.875rem;min-height:28px;padding:4px 8px}}\n"]
    }]
  }], null, {
    status: [{
      type: Input
    }],
    type: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    variant: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    label: [{
      type: Input
    }],
    uppercase: [{
      type: Input
    }],
    rounded: [{
      type: Input
    }]
  });
})();
export {
  UiStatusBadgeComponent
};
