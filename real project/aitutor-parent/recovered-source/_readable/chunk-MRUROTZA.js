import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  NgClass,
  NgIf,
  Output,
  setClassMetadata,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMapInterpolate1,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
function MetricItemComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("fa-solid ", ctx_r0.icon, "");
  }
}
function MetricItemComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.value);
  }
}
function MetricItemComponent_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 8);
  }
}
var MetricItemComponent = class _MetricItemComponent {
  label = "";
  value = 0;
  icon = "";
  severity = "primary";
  loading = false;
  cardClick = new EventEmitter();
  static \u0275fac = function MetricItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MetricItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MetricItemComponent,
    selectors: [["app-metric-card"]],
    inputs: {
      label: "label",
      value: "value",
      icon: "icon",
      severity: "severity",
      loading: "loading"
    },
    outputs: {
      cardClick: "cardClick"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 8,
    vars: 5,
    consts: [[1, "metric-card", 3, "click", "ngClass"], ["class", "metric-card__icon", 4, "ngIf"], [1, "metric-card__body"], [1, "metric-card__label"], [1, "metric-card__value"], [4, "ngIf"], ["class", "metric-card__skeleton", 4, "ngIf"], [1, "metric-card__icon"], [1, "metric-card__skeleton"]],
    template: function MetricItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function MetricItemComponent_Template_div_click_0_listener() {
          return ctx.cardClick.emit();
        });
        \u0275\u0275template(1, MetricItemComponent_div_1_Template, 2, 3, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 4);
        \u0275\u0275template(6, MetricItemComponent_ng_container_6_Template, 2, 1, "ng-container", 5)(7, MetricItemComponent_span_7_Template, 1, 0, "span", 6);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", "severity-" + ctx.severity);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.icon);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.label);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
      }
    },
    dependencies: [CommonModule, NgClass, NgIf],
    styles: ["[_nghost-%COMP%]{display:block}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;background-color:var(--ace-card-bg, #ffffff);border:1px solid var(--ace-card-border, #e3e7ef);border-left:4px solid transparent;border-radius:8px;color:var(--ace-text-color, #475569);cursor:pointer;transition:opacity .15s ease,background-color .15s ease,border-color .15s ease}.metric-card[_ngcontent-%COMP%]:hover{opacity:.8}.metric-card.severity-primary[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.severity-primary[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.severity-success[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.severity-success[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.severity-info[_ngcontent-%COMP%]{border-left-color:#0ea5e9}.metric-card.severity-info[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#0ea5e91f;color:#0284c7}.metric-card.severity-warning[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.severity-warning[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.metric-card.severity-danger[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.severity-danger[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.severity-purple[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.metric-card.severity-purple[_ngcontent-%COMP%]   .metric-card__icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}.metric-card__icon[_ngcontent-%COMP%]{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}.metric-card__body[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.15rem}.metric-card__label[_ngcontent-%COMP%]{font-size:12px;color:var(--ace-text-color, #64748b);font-weight:500;text-transform:uppercase;letter-spacing:.03em}.metric-card__value[_ngcontent-%COMP%]{font-size:22px;font-weight:700;color:var(--ace-title-color, #1e293b);line-height:1}.metric-card__skeleton[_ngcontent-%COMP%]{display:inline-block;width:60px;height:22px;border-radius:6px;background:linear-gradient(90deg,var(--ace-card-border, #e2e8f0) 25%,var(--ace-hover-bg, #f1f5f9) 50%,var(--ace-card-border, #e2e8f0) 75%);background-size:200% 100%;animation:_ngcontent-%COMP%_skeleton-shimmer 1.4s infinite}[data-bs-theme=dark][_nghost-%COMP%]   .metric-card[_ngcontent-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]   .metric-card[_ngcontent-%COMP%]{background:#111827!important;border-color:#263244!important;color:#cbd5e1!important}[data-bs-theme=dark][_nghost-%COMP%]   .metric-card__label[_ngcontent-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]   .metric-card__label[_ngcontent-%COMP%]{color:#cbd5e1!important}[data-bs-theme=dark][_nghost-%COMP%]   .metric-card__value[_ngcontent-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]   .metric-card__value[_ngcontent-%COMP%]{color:#e2e8f0!important}@keyframes _ngcontent-%COMP%_skeleton-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MetricItemComponent, [{
    type: Component,
    args: [{
      selector: "app-metric-card",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="metric-card" [ngClass]="'severity-' + severity" (click)="cardClick.emit()">\r
\r
    <div *ngIf="icon" class="metric-card__icon">\r
        <i class="fa-solid {{ icon }}"></i>\r
    </div>\r
\r
    <div class="metric-card__body">\r
        <div class="metric-card__label">{{ label }}</div>\r
        <div class="metric-card__value">\r
            <ng-container *ngIf="!loading">{{ value }}</ng-container>\r
            <span *ngIf="loading" class="metric-card__skeleton"></span>\r
        </div>\r
    </div>\r
\r
</div>\r
`,
      styles: [":host{display:block}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;background-color:var(--ace-card-bg, #ffffff);border:1px solid var(--ace-card-border, #e3e7ef);border-left:4px solid transparent;border-radius:8px;color:var(--ace-text-color, #475569);cursor:pointer;transition:opacity .15s ease,background-color .15s ease,border-color .15s ease}.metric-card:hover{opacity:.8}.metric-card.severity-primary{border-left-color:#6366f1}.metric-card.severity-primary .metric-card__icon{background:#6366f11f;color:#6366f1}.metric-card.severity-success{border-left-color:#22c55e}.metric-card.severity-success .metric-card__icon{background:#22c55e1f;color:#16a34a}.metric-card.severity-info{border-left-color:#0ea5e9}.metric-card.severity-info .metric-card__icon{background:#0ea5e91f;color:#0284c7}.metric-card.severity-warning{border-left-color:#f59e0b}.metric-card.severity-warning .metric-card__icon{background:#f59e0b1f;color:#d97706}.metric-card.severity-danger{border-left-color:#ef4444}.metric-card.severity-danger .metric-card__icon{background:#ef44441f;color:#dc2626}.metric-card.severity-purple{border-left-color:#8b5cf6}.metric-card.severity-purple .metric-card__icon{background:#8b5cf61f;color:#7c3aed}.metric-card__icon{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}.metric-card__body{display:flex;flex-direction:column;gap:.15rem}.metric-card__label{font-size:12px;color:var(--ace-text-color, #64748b);font-weight:500;text-transform:uppercase;letter-spacing:.03em}.metric-card__value{font-size:22px;font-weight:700;color:var(--ace-title-color, #1e293b);line-height:1}.metric-card__skeleton{display:inline-block;width:60px;height:22px;border-radius:6px;background:linear-gradient(90deg,var(--ace-card-border, #e2e8f0) 25%,var(--ace-hover-bg, #f1f5f9) 50%,var(--ace-card-border, #e2e8f0) 75%);background-size:200% 100%;animation:skeleton-shimmer 1.4s infinite}:host-context([data-bs-theme=dark]) .metric-card{background:#111827!important;border-color:#263244!important;color:#cbd5e1!important}:host-context([data-bs-theme=dark]) .metric-card__label{color:#cbd5e1!important}:host-context([data-bs-theme=dark]) .metric-card__value{color:#e2e8f0!important}@keyframes skeleton-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}\n"]
    }]
  }], null, {
    label: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    severity: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    cardClick: [{
      type: Output
    }]
  });
})();
export {
  MetricItemComponent
};
