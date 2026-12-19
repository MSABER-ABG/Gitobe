import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  NgIf,
  Output,
  setClassMetadata,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275projection,
  \u0275\u0275projectionDef,
  \u0275\u0275property,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
var _c0 = ["*", [["", "header-actions", ""]], [["", "footer", ""]], [["", "footer", ""]]];
var _c1 = ["*", "[header-actions]", "[footer]", "[footer]"];
function UiCardComponent_div_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 7);
    \u0275\u0275elementEnd();
  }
}
function UiCardComponent_div_0_div_2_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 15);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.icon);
  }
}
function UiCardComponent_div_0_div_2_h3_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.title);
  }
}
function UiCardComponent_div_0_div_2_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.subtitle);
  }
}
function UiCardComponent_div_0_div_2_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
}
function UiCardComponent_div_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9);
    \u0275\u0275template(2, UiCardComponent_div_0_div_2_i_2_Template, 1, 2, "i", 10);
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275template(4, UiCardComponent_div_0_div_2_h3_4_Template, 2, 1, "h3", 12)(5, UiCardComponent_div_0_div_2_p_5_Template, 2, 1, "p", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, UiCardComponent_div_0_div_2_div_6_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.subtitle);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showHeaderActions);
  }
}
function UiCardComponent_div_0_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275projection(1, 2);
    \u0275\u0275elementEnd();
  }
}
function UiCardComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function UiCardComponent_div_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleCardClick($event));
    })("keydown", function UiCardComponent_div_0_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleKeyDown($event));
    });
    \u0275\u0275template(1, UiCardComponent_div_0_div_1_Template, 2, 0, "div", 2)(2, UiCardComponent_div_0_div_2_Template, 7, 4, "div", 3);
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275projection(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UiCardComponent_div_0_div_5_Template, 2, 0, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.cardClasses);
    \u0275\u0275attribute("role", ctx_r1.clickable ? "button" : null)("tabindex", ctx_r1.clickable ? 0 : null)("aria-busy", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.shouldShowHeader);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.showFooter);
  }
}
function UiCardComponent_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 7);
    \u0275\u0275elementEnd();
  }
}
function UiCardComponent_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("metric-icon " + ctx_r1.metricIconBgClass);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.metricIcon);
  }
}
function UiCardComponent_div_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("metric-trend " + ctx_r1.trendClass);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.trendIcon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.metricTrend);
  }
}
function UiCardComponent_div_1_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275projection(1, 3);
    \u0275\u0275elementEnd();
  }
}
function UiCardComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function UiCardComponent_div_1_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleCardClick($event));
    })("keydown", function UiCardComponent_div_1_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleKeyDown($event));
    });
    \u0275\u0275template(1, UiCardComponent_div_1_div_1_Template, 2, 0, "div", 2);
    \u0275\u0275elementStart(2, "div", 20);
    \u0275\u0275template(3, UiCardComponent_div_1_div_3_Template, 2, 4, "div", 21);
    \u0275\u0275elementStart(4, "div", 22)(5, "div", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, UiCardComponent_div_1_div_9_Template, 4, 5, "div", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, UiCardComponent_div_1_div_10_Template, 2, 0, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.cardClasses);
    \u0275\u0275attribute("role", ctx_r1.clickable ? "button" : null)("tabindex", ctx_r1.clickable ? 0 : null)("aria-label", ctx_r1.metricLabel + ": " + ctx_r1.metricValue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.metricIcon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.metricValue);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.metricLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.metricTrend);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showFooter);
  }
}
var UiCardComponent = class _UiCardComponent {
  variant = "default";
  title = "";
  subtitle = "";
  icon = "";
  showHeader = true;
  showFooter = false;
  showHeaderActions = false;
  customClass = "";
  clickable = false;
  loading = false;
  padding = "medium";
  // Metric Card Properties
  metricValue = "";
  metricLabel = "";
  metricIcon = "";
  metricTrend = "";
  metricTrendDirection = "neutral";
  metricIconBg = "primary";
  cardClick = new EventEmitter();
  get cardClasses() {
    const classes = ["ui-card"];
    classes.push(`ui-card-${this.variant}`);
    classes.push(`ui-card-padding-${this.padding}`);
    if (this.clickable) classes.push("ui-card-clickable");
    if (this.loading) classes.push("ui-card-loading");
    if (this.customClass) classes.push(this.customClass);
    return classes.join(" ");
  }
  get shouldShowHeader() {
    return this.showHeader && (!!this.title || !!this.subtitle || !!this.icon || this.showHeaderActions);
  }
  get trendClass() {
    if (!this.metricTrend) return "";
    switch (this.metricTrendDirection) {
      case "up":
        return "trend-up";
      case "down":
        return "trend-down";
      default:
        return "trend-neutral";
    }
  }
  get trendIcon() {
    if (!this.metricTrend) return "";
    switch (this.metricTrendDirection) {
      case "up":
        return "pi pi-arrow-up";
      case "down":
        return "pi pi-arrow-down";
      default:
        return "pi pi-minus";
    }
  }
  get metricIconBgClass() {
    return `metric-icon-bg-${this.metricIconBg}`;
  }
  handleCardClick(event) {
    if (this.clickable && !this.loading) {
      this.cardClick.emit(event);
    }
  }
  handleKeyDown(event) {
    if (this.clickable && !this.loading) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.cardClick.emit(event);
      }
    }
  }
  static \u0275fac = function UiCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiCardComponent,
    selectors: [["app-ui-card"]],
    inputs: {
      variant: "variant",
      title: "title",
      subtitle: "subtitle",
      icon: "icon",
      showHeader: "showHeader",
      showFooter: "showFooter",
      showHeaderActions: "showHeaderActions",
      customClass: "customClass",
      clickable: "clickable",
      loading: "loading",
      padding: "padding",
      metricValue: "metricValue",
      metricLabel: "metricLabel",
      metricIcon: "metricIcon",
      metricTrend: "metricTrend",
      metricTrendDirection: "metricTrendDirection",
      metricIconBg: "metricIconBg"
    },
    outputs: {
      cardClick: "cardClick"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    ngContentSelectors: _c1,
    decls: 2,
    vars: 2,
    consts: [[3, "class", "click", "keydown", 4, "ngIf"], [3, "click", "keydown"], ["class", "card-loading-overlay", 4, "ngIf"], ["class", "card-header", 4, "ngIf"], [1, "card-body"], ["class", "card-footer", 4, "ngIf"], [1, "card-loading-overlay"], [1, "pi", "pi-spinner", "pi-spin", "loading-spinner"], [1, "card-header"], [1, "card-header-content"], ["class", "card-header-icon", "aria-hidden", "true", 3, "class", 4, "ngIf"], [1, "card-header-text"], ["class", "card-title", 4, "ngIf"], ["class", "card-subtitle", 4, "ngIf"], ["class", "card-header-actions", 4, "ngIf"], ["aria-hidden", "true", 1, "card-header-icon"], [1, "card-title"], [1, "card-subtitle"], [1, "card-header-actions"], [1, "card-footer"], [1, "metric-card-content"], [3, "class", 4, "ngIf"], [1, "metric-details"], [1, "metric-value"], [1, "metric-label"], ["class", "metric-card-footer", 4, "ngIf"], ["aria-hidden", "true"], [1, "metric-card-footer"]],
    template: function UiCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c0);
        \u0275\u0275template(0, UiCardComponent_div_0_Template, 6, 8, "div", 0)(1, UiCardComponent_div_1_Template, 11, 11, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.variant !== "metric");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.variant === "metric");
      }
    },
    dependencies: [CommonModule, NgIf],
    styles: [".ui-card[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;background-color:var(--bg-primary, #ffffff);border-radius:var(--border-radius-lg, 8px);transition:all .3s ease;overflow:visible}.ui-card.ui-card-default[_ngcontent-%COMP%]{box-shadow:0 1px 3px #0000001a,0 1px 2px #0000000f;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-elevated[_ngcontent-%COMP%]{box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f;border:none}.ui-card.ui-card-elevated[_ngcontent-%COMP%]:hover{box-shadow:0 10px 15px -3px #0000001a,0 4px 6px -2px #0000000d}.ui-card.ui-card-outlined[_ngcontent-%COMP%]{box-shadow:none;border:2px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-flat[_ngcontent-%COMP%]{box-shadow:none;border:none;background-color:var(--bg-secondary, #f9fafb)}.ui-card.ui-card-metric[_ngcontent-%COMP%]{box-shadow:0 1px 3px #0000001a;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-metric[_ngcontent-%COMP%]:hover{box-shadow:0 4px 6px -1px #0000001a}.ui-card-clickable[_ngcontent-%COMP%]{cursor:pointer;-webkit-user-select:none;user-select:none}.ui-card-clickable[_ngcontent-%COMP%]:hover:not(.ui-card-loading){transform:translateY(-2px);box-shadow:0 10px 15px -3px #0000001a}.ui-card-clickable[_ngcontent-%COMP%]:active:not(.ui-card-loading){transform:translateY(0)}.ui-card-loading[_ngcontent-%COMP%]{pointer-events:none;opacity:.6}.card-loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.card-loading-overlay[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%]{font-size:2rem;color:var(--primary-color, #3b82f6)}.card-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px;border-bottom:1px solid var(--border-color, #e5e7eb);gap:16px}.card-header-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex:1;min-width:0}.card-header-icon[_ngcontent-%COMP%]{font-size:1.25rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.card-header-text[_ngcontent-%COMP%]{flex:1;min-width:0}.card-title[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600;color:var(--text-primary, #111827);line-height:1.25}.card-subtitle[_ngcontent-%COMP%]{margin:4px 0 0;font-size:.875rem;color:var(--text-secondary, #6b7280);line-height:1.5}.card-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0}.card-body[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column}.ui-card-padding-none[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:0}.ui-card-padding-small[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:12px}.ui-card-padding-medium[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:16px}.ui-card-padding-large[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:24px}.card-footer[_ngcontent-%COMP%]{padding:8px 16px 16px;border-top:1px solid var(--border-color, #e5e7eb);background-color:var(--bg-secondary, #f9fafb)}.metric-card-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;padding:24px}.metric-icon[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:8px;flex-shrink:0}.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.5rem;color:#fff}.metric-icon-bg-primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6)}.metric-icon-bg-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981)}.metric-icon-bg-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444)}.metric-icon-bg-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b)}.metric-icon-bg-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6)}.metric-details[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-value[_ngcontent-%COMP%]{font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);margin-bottom:4px}.metric-label[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280);margin-bottom:4px}.metric-trend[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;font-size:.875rem;font-weight:500;padding:2px 8px;border-radius:9999px}.metric-trend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.metric-trend.trend-up[_ngcontent-%COMP%]{color:#059669;background-color:#d1fae5}.metric-trend.trend-down[_ngcontent-%COMP%]{color:#dc2626;background-color:#fee2e2}.metric-trend.trend-neutral[_ngcontent-%COMP%]{color:#6b7280;background-color:#f3f4f6}.metric-card-footer[_ngcontent-%COMP%]{padding:8px 24px 24px;border-top:1px solid var(--border-color, #e5e7eb)}@media (max-width: 767px){.card-header[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:8px}.card-header-actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-end}.metric-card-content[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:16px}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiCardComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-card",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<!-- Standard Card Layout -->
<div
  *ngIf="variant !== 'metric'"
  [class]="cardClasses"
  [attr.role]="clickable ? 'button' : null"
  [attr.tabindex]="clickable ? 0 : null"
  [attr.aria-busy]="loading"
  (click)="handleCardClick($event)"
  (keydown)="handleKeyDown($event)">
  
  <!-- Loading Overlay -->
  <div *ngIf="loading" class="card-loading-overlay">
    <i class="pi pi-spinner pi-spin loading-spinner"></i>
  </div>

  <!-- Card Header -->
  <div *ngIf="shouldShowHeader" class="card-header">
    <div class="card-header-content">
      <i *ngIf="icon" [class]="icon" class="card-header-icon" aria-hidden="true"></i>
      <div class="card-header-text">
        <h3 *ngIf="title" class="card-title">{{ title }}</h3>
        <p *ngIf="subtitle" class="card-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <div *ngIf="showHeaderActions" class="card-header-actions">
      <ng-content select="[header-actions]"></ng-content>
    </div>
  </div>

  <!-- Card Body -->
  <div class="card-body">
    <ng-content></ng-content>
  </div>

  <!-- Card Footer -->
  <div *ngIf="showFooter" class="card-footer">
    <ng-content select="[footer]"></ng-content>
  </div>
</div>

<!-- Metric Card Layout -->
<div
  *ngIf="variant === 'metric'"
  [class]="cardClasses"
  [attr.role]="clickable ? 'button' : null"
  [attr.tabindex]="clickable ? 0 : null"
  [attr.aria-label]="metricLabel + ': ' + metricValue"
  (click)="handleCardClick($event)"
  (keydown)="handleKeyDown($event)">
  
  <!-- Loading Overlay -->
  <div *ngIf="loading" class="card-loading-overlay">
    <i class="pi pi-spinner pi-spin loading-spinner"></i>
  </div>

  <div class="metric-card-content">
    <div *ngIf="metricIcon" [class]="'metric-icon ' + metricIconBgClass">
      <i [class]="metricIcon" aria-hidden="true"></i>
    </div>

    <div class="metric-details">
      <div class="metric-value">{{ metricValue }}</div>
      <div class="metric-label">{{ metricLabel }}</div>
      
      <div *ngIf="metricTrend" [class]="'metric-trend ' + trendClass">
        <i [class]="trendIcon" aria-hidden="true"></i>
        <span>{{ metricTrend }}</span>
      </div>
    </div>
  </div>

  <div *ngIf="showFooter" class="metric-card-footer">
    <ng-content select="[footer]"></ng-content>
  </div>
</div>
`,
      styles: [".ui-card{position:relative;display:flex;flex-direction:column;background-color:var(--bg-primary, #ffffff);border-radius:var(--border-radius-lg, 8px);transition:all .3s ease;overflow:visible}.ui-card.ui-card-default{box-shadow:0 1px 3px #0000001a,0 1px 2px #0000000f;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-elevated{box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f;border:none}.ui-card.ui-card-elevated:hover{box-shadow:0 10px 15px -3px #0000001a,0 4px 6px -2px #0000000d}.ui-card.ui-card-outlined{box-shadow:none;border:2px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-flat{box-shadow:none;border:none;background-color:var(--bg-secondary, #f9fafb)}.ui-card.ui-card-metric{box-shadow:0 1px 3px #0000001a;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-metric:hover{box-shadow:0 4px 6px -1px #0000001a}.ui-card-clickable{cursor:pointer;-webkit-user-select:none;user-select:none}.ui-card-clickable:hover:not(.ui-card-loading){transform:translateY(-2px);box-shadow:0 10px 15px -3px #0000001a}.ui-card-clickable:active:not(.ui-card-loading){transform:translateY(0)}.ui-card-loading{pointer-events:none;opacity:.6}.card-loading-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.card-loading-overlay .loading-spinner{font-size:2rem;color:var(--primary-color, #3b82f6)}.card-header{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px;border-bottom:1px solid var(--border-color, #e5e7eb);gap:16px}.card-header-content{display:flex;align-items:center;gap:8px;flex:1;min-width:0}.card-header-icon{font-size:1.25rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.card-header-text{flex:1;min-width:0}.card-title{margin:0;font-size:1.125rem;font-weight:600;color:var(--text-primary, #111827);line-height:1.25}.card-subtitle{margin:4px 0 0;font-size:.875rem;color:var(--text-secondary, #6b7280);line-height:1.5}.card-header-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}.card-body{flex:1;display:flex;flex-direction:column}.ui-card-padding-none .card-body{padding:0}.ui-card-padding-small .card-body{padding:12px}.ui-card-padding-medium .card-body{padding:16px}.ui-card-padding-large .card-body{padding:24px}.card-footer{padding:8px 16px 16px;border-top:1px solid var(--border-color, #e5e7eb);background-color:var(--bg-secondary, #f9fafb)}.metric-card-content{display:flex;align-items:center;gap:16px;padding:24px}.metric-icon{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:8px;flex-shrink:0}.metric-icon i{font-size:1.5rem;color:#fff}.metric-icon-bg-primary{background-color:var(--primary-color, #3b82f6)}.metric-icon-bg-success{background-color:var(--success-color, #10b981)}.metric-icon-bg-danger{background-color:var(--danger-color, #ef4444)}.metric-icon-bg-warning{background-color:var(--warning-color, #f59e0b)}.metric-icon-bg-info{background-color:var(--info-color, #3b82f6)}.metric-details{flex:1;min-width:0}.metric-value{font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);margin-bottom:4px}.metric-label{font-size:.875rem;color:var(--text-secondary, #6b7280);margin-bottom:4px}.metric-trend{display:inline-flex;align-items:center;gap:4px;font-size:.875rem;font-weight:500;padding:2px 8px;border-radius:9999px}.metric-trend i{font-size:.75rem}.metric-trend.trend-up{color:#059669;background-color:#d1fae5}.metric-trend.trend-down{color:#dc2626;background-color:#fee2e2}.metric-trend.trend-neutral{color:#6b7280;background-color:#f3f4f6}.metric-card-footer{padding:8px 24px 24px;border-top:1px solid var(--border-color, #e5e7eb)}@media (max-width: 767px){.card-header{flex-direction:column;align-items:flex-start;gap:8px}.card-header-actions{width:100%;justify-content:flex-end}.metric-card-content{flex-direction:column;align-items:flex-start;gap:16px}}\n"]
    }]
  }], null, {
    variant: [{
      type: Input
    }],
    title: [{
      type: Input
    }],
    subtitle: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    showHeader: [{
      type: Input
    }],
    showFooter: [{
      type: Input
    }],
    showHeaderActions: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    clickable: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    padding: [{
      type: Input
    }],
    metricValue: [{
      type: Input
    }],
    metricLabel: [{
      type: Input
    }],
    metricIcon: [{
      type: Input
    }],
    metricTrend: [{
      type: Input
    }],
    metricTrendDirection: [{
      type: Input
    }],
    metricIconBg: [{
      type: Input
    }],
    cardClick: [{
      type: Output
    }]
  });
})();
export {
  UiCardComponent
};
