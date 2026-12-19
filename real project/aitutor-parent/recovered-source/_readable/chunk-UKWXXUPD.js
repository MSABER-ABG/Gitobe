import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  setClassMetadata,
  signal,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
function UiEmptyStateComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.displayDescription());
  }
}
function UiEmptyStateComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r0.actionIconSignal());
  }
}
function UiEmptyStateComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function UiEmptyStateComponent_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onActionClick());
    });
    \u0275\u0275template(1, UiEmptyStateComponent_Conditional_8_Conditional_1_Template, 1, 2, "i", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.actionIconSignal() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.actionLabelSignal(), " ");
  }
}
function UiEmptyStateComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 11);
  }
}
function UiEmptyStateComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " + ");
  }
}
function UiEmptyStateComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function UiEmptyStateComponent_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSecondaryActionClick());
    });
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.secondaryActionLabelSignal(), " ");
  }
}
var UiEmptyStateComponent = class _UiEmptyStateComponent {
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
  action = new EventEmitter();
  secondaryAction = new EventEmitter();
  variantSignal = signal("no-data");
  iconSignal = signal("");
  titleSignal = signal("");
  descriptionSignal = signal("");
  actionLabelSignal = signal("");
  actionIconSignal = signal("");
  secondaryActionLabelSignal = signal("");
  defaultIcon = computed(() => {
    if (this.iconSignal()) return this.iconSignal();
    const map = {
      "no-data": "pi pi-inbox",
      "no-results": "pi pi-search",
      "error": "pi pi-exclamation-triangle",
      "no-permissions": "pi pi-lock",
      "custom": "pi pi-info-circle"
    };
    return map[this.variantSignal()] || "pi pi-inbox";
  });
  displayTitle = computed(() => {
    if (this.titleSignal()) return this.titleSignal();
    const map = {
      "no-data": "No Data Available",
      "no-results": "No Results Found",
      "error": "Something Went Wrong",
      "no-permissions": "Access Denied",
      "custom": "Empty State"
    };
    return map[this.variantSignal()] || "No Data Available";
  });
  displayDescription = computed(() => {
    if (this.descriptionSignal()) return this.descriptionSignal();
    const map = {
      "no-data": "There is no data to display yet.",
      "no-results": "No results match your current filters.",
      "error": "An error occurred while loading the data. Please try again.",
      "no-permissions": "You don't have permission to access this content.",
      "custom": ""
    };
    return map[this.variantSignal()] || "";
  });
  hasAction = computed(() => !!this.actionLabelSignal());
  hasSecondaryAction = computed(() => !!this.secondaryActionLabelSignal());
  isError = computed(() => this.variantSignal() === "error");
  ngOnInit() {
    this.syncSignals();
  }
  ngOnChanges(_) {
    this.syncSignals();
  }
  onActionClick() {
    this.action.emit();
  }
  onSecondaryActionClick() {
    this.secondaryAction.emit();
  }
  syncSignals() {
    this.variantSignal.set(this.variant);
    this.iconSignal.set(this.icon);
    this.titleSignal.set(this.title);
    this.descriptionSignal.set(this.description);
    this.actionLabelSignal.set(this.actionLabel);
    this.actionIconSignal.set(this.actionIcon);
    this.secondaryActionLabelSignal.set(this.secondaryActionLabel);
  }
  static \u0275fac = function UiEmptyStateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiEmptyStateComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiEmptyStateComponent,
    selectors: [["app-ui-empty-state"]],
    inputs: {
      variant: "variant",
      size: "size",
      icon: "icon",
      title: "title",
      description: "description",
      actionLabel: "actionLabel",
      actionIcon: "actionIcon",
      secondaryActionLabel: "secondaryActionLabel",
      showIcon: "showIcon",
      imageUrl: "imageUrl"
    },
    outputs: {
      action: "action",
      secondaryAction: "secondaryAction"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 19,
    vars: 11,
    consts: [["role", "status", 1, "ues-card"], [1, "ues-body"], [1, "ues-icon-circle"], [1, "ues-content"], [1, "ues-title"], [1, "ues-desc"], ["type", "button", 1, "ues-primary-btn"], [1, "ues-right"], [1, "ues-illustration"], [1, "ues-deco-icon"], [1, "ues-deco-badge"], [1, "pi", "pi-exclamation"], [1, "ues-spark", "ues-spark-tl"], [1, "ues-spark", "ues-spark-tr"], [1, "ues-spark", "ues-spark-br"], ["type", "button", 1, "ues-secondary-btn"], ["type", "button", 1, "ues-primary-btn", 3, "click"], [3, "class"], ["type", "button", 1, "ues-secondary-btn", 3, "click"], [1, "pi", "pi-sliders-h"]],
    template: function UiEmptyStateComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 3)(5, "h3", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, UiEmptyStateComponent_Conditional_7_Template, 2, 1, "p", 5)(8, UiEmptyStateComponent_Conditional_8_Template, 3, 2, "button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 7)(10, "div", 8);
        \u0275\u0275element(11, "i", 9);
        \u0275\u0275elementStart(12, "span", 10);
        \u0275\u0275template(13, UiEmptyStateComponent_Conditional_13_Template, 1, 0, "i", 11)(14, UiEmptyStateComponent_Conditional_14_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275element(15, "span", 12)(16, "span", 13)(17, "span", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(18, UiEmptyStateComponent_Conditional_18_Template, 3, 1, "button", 15);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("ues-error", ctx.isError());
        \u0275\u0275advance(3);
        \u0275\u0275classMap(ctx.defaultIcon());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.displayTitle());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.displayDescription() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.hasAction() ? 8 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275classMap(ctx.defaultIcon());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isError() ? 13 : 14);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.hasSecondaryAction() ? 18 : -1);
      }
    },
    dependencies: [CommonModule],
    styles: [".ues-card[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;background:var(--ace-card-bg, #fff);border:1px solid var(--grid-rows-border, #e2e8f0);border-radius:16px;padding:2rem 2rem 2rem 1.75rem;width:100%}.ues-card[_ngcontent-%COMP%]   .ues-body[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:1.25rem;flex:1;min-width:0}.ues-card[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]{width:52px;height:52px;border-radius:50%;background:#6464ff1a;display:flex;align-items:center;justify-content:center;flex-shrink:0}.ues-card[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.35rem;color:var(--primary-light-1, #3333ff)}.ues-card[_ngcontent-%COMP%]   .ues-content[_ngcontent-%COMP%]{flex:1;min-width:0}.ues-card[_ngcontent-%COMP%]   .ues-title[_ngcontent-%COMP%]{font-size:1.0625rem;font-weight:700;color:var(--ace-title-color, #1e293b);margin:0 0 .3rem;line-height:1.3}.ues-card[_ngcontent-%COMP%]   .ues-desc[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #64748b);margin:0 0 1.1rem;line-height:1.5}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;background:var(--color-primary, #3333ff);color:#fff;border:none;border-radius:999px;padding:.5rem 1.15rem;font-size:.8125rem;font-weight:600;cursor:pointer;transition:background .18s ease,opacity .18s ease}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.8125rem}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]:hover{opacity:.88}.ues-card[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]:active{opacity:.75}.ues-card[_ngcontent-%COMP%]   .ues-right[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-end;gap:1rem;flex-shrink:0}.ues-card[_ngcontent-%COMP%]   .ues-illustration[_ngcontent-%COMP%]{position:relative;width:110px;height:78px;display:flex;align-items:center;justify-content:center}.ues-card[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{font-size:3.75rem;color:#6464ff1f;line-height:1}.ues-card[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]{position:absolute;bottom:2px;right:10px;width:26px;height:26px;border-radius:50%;background:var(--color-primary, #3333ff);color:#fff;font-size:1rem;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 2px 6px #3333ff59}.ues-card[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.ues-card[_ngcontent-%COMP%]   .ues-spark[_ngcontent-%COMP%]{position:absolute;border-radius:50%;background:#6464ff59}.ues-card[_ngcontent-%COMP%]   .ues-spark-tl[_ngcontent-%COMP%]{width:6px;height:6px;top:4px;left:12px}.ues-card[_ngcontent-%COMP%]   .ues-spark-tr[_ngcontent-%COMP%]{width:4px;height:4px;top:0;right:18px}.ues-card[_ngcontent-%COMP%]   .ues-spark-br[_ngcontent-%COMP%]{width:5px;height:5px;bottom:8px;left:8px}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.4rem;background:transparent;border:1px solid var(--primary-light-1, #3333ff);border-radius:999px;padding:.42rem 1rem;font-size:.8125rem;font-weight:600;color:var(--color-primary, #3333ff);cursor:pointer;white-space:nowrap;transition:background .18s}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ues-card[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]:hover{background:#6464ff12}.ues-card.ues-error[_ngcontent-%COMP%]{border-color:#fca5a5;background:#fef2f2}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]{background:#fee2e2}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-icon-circle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-title[_ngcontent-%COMP%]{color:#b91c1c}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{color:#ef44441a}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-deco-badge[_ngcontent-%COMP%]{background:#ef4444;box-shadow:0 2px 6px #ef444459}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-spark[_ngcontent-%COMP%]{background:#ef44444d}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-primary-btn[_ngcontent-%COMP%]{background:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]{border-color:#ef4444;color:#ef4444}.ues-card.ues-error[_ngcontent-%COMP%]   .ues-secondary-btn[_ngcontent-%COMP%]:hover{background:#fef2f2}@media (max-width: 640px){.ues-card[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}.ues-card[_ngcontent-%COMP%]   .ues-right[_ngcontent-%COMP%]{width:100%;flex-direction:row;align-items:center;justify-content:space-between}.ues-card[_ngcontent-%COMP%]   .ues-illustration[_ngcontent-%COMP%]{width:64px;height:48px}.ues-card[_ngcontent-%COMP%]   .ues-deco-icon[_ngcontent-%COMP%]{font-size:2.5rem}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiEmptyStateComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-empty-state",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<div class="ues-card" [class.ues-error]="isError()" role="status">\r\n\r\n    <!-- Left: icon + content + primary action -->\r\n    <div class="ues-body">\r\n        <div class="ues-icon-circle">\r\n            <i [class]="defaultIcon()"></i>\r\n        </div>\r\n        <div class="ues-content">\r\n            <h3 class="ues-title">{{ displayTitle() }}</h3>\r\n            @if (displayDescription()) {\r\n            <p class="ues-desc">{{ displayDescription() }}</p>\r\n            }\r\n            @if (hasAction()) {\r\n            <button type="button" class="ues-primary-btn" (click)="onActionClick()">\r\n                @if (actionIconSignal()) {\r\n                <i [class]="actionIconSignal()"></i>\r\n                }\r\n                {{ actionLabelSignal() }}\r\n            </button>\r\n            }\r\n        </div>\r\n    </div>\r\n\r\n    <!-- Right: decorative illustration + optional secondary action -->\r\n    <div class="ues-right">\r\n        <div class="ues-illustration">\r\n            <i [class]="defaultIcon()" class="ues-deco-icon"></i>\r\n            <span class="ues-deco-badge">\r\n                @if (isError()) { <i class="pi pi-exclamation"></i> }\r\n                @else { + }\r\n            </span>\r\n            <span class="ues-spark ues-spark-tl"></span>\r\n            <span class="ues-spark ues-spark-tr"></span>\r\n            <span class="ues-spark ues-spark-br"></span>\r\n        </div>\r\n        @if (hasSecondaryAction()) {\r\n        <button type="button" class="ues-secondary-btn" (click)="onSecondaryActionClick()">\r\n            <i class="pi pi-sliders-h"></i>\r\n            {{ secondaryActionLabelSignal() }}\r\n        </button>\r\n        }\r\n    </div>\r\n\r\n</div>\r\n',
      styles: [".ues-card{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;background:var(--ace-card-bg, #fff);border:1px solid var(--grid-rows-border, #e2e8f0);border-radius:16px;padding:2rem 2rem 2rem 1.75rem;width:100%}.ues-card .ues-body{display:flex;align-items:flex-start;gap:1.25rem;flex:1;min-width:0}.ues-card .ues-icon-circle{width:52px;height:52px;border-radius:50%;background:#6464ff1a;display:flex;align-items:center;justify-content:center;flex-shrink:0}.ues-card .ues-icon-circle i{font-size:1.35rem;color:var(--primary-light-1, #3333ff)}.ues-card .ues-content{flex:1;min-width:0}.ues-card .ues-title{font-size:1.0625rem;font-weight:700;color:var(--ace-title-color, #1e293b);margin:0 0 .3rem;line-height:1.3}.ues-card .ues-desc{font-size:.8125rem;color:var(--label-color, #64748b);margin:0 0 1.1rem;line-height:1.5}.ues-card .ues-primary-btn{display:inline-flex;align-items:center;gap:.45rem;background:var(--color-primary, #3333ff);color:#fff;border:none;border-radius:999px;padding:.5rem 1.15rem;font-size:.8125rem;font-weight:600;cursor:pointer;transition:background .18s ease,opacity .18s ease}.ues-card .ues-primary-btn i{font-size:.8125rem}.ues-card .ues-primary-btn:hover{opacity:.88}.ues-card .ues-primary-btn:active{opacity:.75}.ues-card .ues-right{display:flex;flex-direction:column;align-items:flex-end;gap:1rem;flex-shrink:0}.ues-card .ues-illustration{position:relative;width:110px;height:78px;display:flex;align-items:center;justify-content:center}.ues-card .ues-deco-icon{font-size:3.75rem;color:#6464ff1f;line-height:1}.ues-card .ues-deco-badge{position:absolute;bottom:2px;right:10px;width:26px;height:26px;border-radius:50%;background:var(--color-primary, #3333ff);color:#fff;font-size:1rem;font-weight:700;display:flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 2px 6px #3333ff59}.ues-card .ues-deco-badge i{font-size:.75rem}.ues-card .ues-spark{position:absolute;border-radius:50%;background:#6464ff59}.ues-card .ues-spark-tl{width:6px;height:6px;top:4px;left:12px}.ues-card .ues-spark-tr{width:4px;height:4px;top:0;right:18px}.ues-card .ues-spark-br{width:5px;height:5px;bottom:8px;left:8px}.ues-card .ues-secondary-btn{display:inline-flex;align-items:center;gap:.4rem;background:transparent;border:1px solid var(--primary-light-1, #3333ff);border-radius:999px;padding:.42rem 1rem;font-size:.8125rem;font-weight:600;color:var(--color-primary, #3333ff);cursor:pointer;white-space:nowrap;transition:background .18s}.ues-card .ues-secondary-btn i{font-size:12px}.ues-card .ues-secondary-btn:hover{background:#6464ff12}.ues-card.ues-error{border-color:#fca5a5;background:#fef2f2}.ues-card.ues-error .ues-icon-circle{background:#fee2e2}.ues-card.ues-error .ues-icon-circle i{color:#ef4444}.ues-card.ues-error .ues-title{color:#b91c1c}.ues-card.ues-error .ues-deco-icon{color:#ef44441a}.ues-card.ues-error .ues-deco-badge{background:#ef4444;box-shadow:0 2px 6px #ef444459}.ues-card.ues-error .ues-spark{background:#ef44444d}.ues-card.ues-error .ues-primary-btn{background:#ef4444}.ues-card.ues-error .ues-secondary-btn{border-color:#ef4444;color:#ef4444}.ues-card.ues-error .ues-secondary-btn:hover{background:#fef2f2}@media (max-width: 640px){.ues-card{flex-direction:column;align-items:flex-start}.ues-card .ues-right{width:100%;flex-direction:row;align-items:center;justify-content:space-between}.ues-card .ues-illustration{width:64px;height:48px}.ues-card .ues-deco-icon{font-size:2.5rem}}\n"]
    }]
  }], null, {
    variant: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    title: [{
      type: Input
    }],
    description: [{
      type: Input
    }],
    actionLabel: [{
      type: Input
    }],
    actionIcon: [{
      type: Input
    }],
    secondaryActionLabel: [{
      type: Input
    }],
    showIcon: [{
      type: Input
    }],
    imageUrl: [{
      type: Input
    }],
    action: [{
      type: Output
    }],
    secondaryAction: [{
      type: Output
    }]
  });
})();
export {
  UiEmptyStateComponent
};
