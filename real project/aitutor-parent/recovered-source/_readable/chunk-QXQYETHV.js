import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  NgForOf,
  NgIf,
  Output,
  setClassMetadata,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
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
  \u0275\u0275sanitizeUrl,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
var _c0 = [[["", "actions", ""]]];
var _c1 = ["[actions]"];
function PageHeaderComponent_nav_1_li_2_a_1_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 21);
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(item_r2.icon);
  }
}
function PageHeaderComponent_nav_1_li_2_a_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 19);
    \u0275\u0275listener("click", function PageHeaderComponent_nav_1_li_2_a_1_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const item_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.handleBreadcrumbClick(item_r2, $event));
    })("keydown", function PageHeaderComponent_nav_1_li_2_a_1_Template_a_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const item_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.handleBreadcrumbKeydown(item_r2, $event));
    });
    \u0275\u0275template(1, PageHeaderComponent_nav_1_li_2_a_1_i_1_Template, 1, 2, "i", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", item_r2.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function PageHeaderComponent_nav_1_li_2_span_2_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 21);
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(item_r2.icon);
  }
}
function PageHeaderComponent_nav_1_li_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275template(1, PageHeaderComponent_nav_1_li_2_span_2_i_1_Template, 1, 2, "i", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function PageHeaderComponent_nav_1_li_2_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 23);
  }
}
function PageHeaderComponent_nav_1_li_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 15);
    \u0275\u0275template(1, PageHeaderComponent_nav_1_li_2_a_1_Template, 4, 3, "a", 16)(2, PageHeaderComponent_nav_1_li_2_span_2_Template, 4, 2, "span", 17)(3, PageHeaderComponent_nav_1_li_2_i_3_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const i_r4 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("breadcrumb-item-active", ctx_r2.isLastBreadcrumb(i_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r2.url && !ctx_r2.isLastBreadcrumb(i_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !item_r2.url || ctx_r2.isLastBreadcrumb(i_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLastBreadcrumb(i_r4));
  }
}
function PageHeaderComponent_nav_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 12)(1, "ol", 13);
    \u0275\u0275template(2, PageHeaderComponent_nav_1_li_2_Template, 4, 5, "li", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.breadcrumbs);
  }
}
function PageHeaderComponent_app_ui_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-button", 24);
    \u0275\u0275listener("onClick", function PageHeaderComponent_app_ui_button_4_Template_app_ui_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.handleBackClick());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("label", ctx_r2.backButtonLabel)("icon", ctx_r2.showBackButtonIcon ? "pi pi-arrow-left" : "");
  }
}
function PageHeaderComponent_i_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 25);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.icon);
  }
}
function PageHeaderComponent_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.subtitle);
  }
}
function PageHeaderComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275projection(1);
    \u0275\u0275elementEnd();
  }
}
function PageHeaderComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275elementEnd();
  }
}
var PageHeaderComponent = class _PageHeaderComponent {
  title = "";
  subtitle = "";
  icon = "";
  breadcrumbs = [];
  showBreadcrumbs = true;
  showActions = false;
  showBackButton = false;
  backButtonLabel = "Back";
  showBackButtonIcon = true;
  customClass = "";
  showBorder = true;
  showBackground = false;
  loading = false;
  backClick = new EventEmitter();
  breadcrumbClick = new EventEmitter();
  get headerClasses() {
    const classes = ["page-header"];
    if (this.showBorder) classes.push("page-header-bordered");
    if (this.showBackground) classes.push("page-header-background");
    if (this.loading) classes.push("page-header-loading");
    if (this.customClass) classes.push(this.customClass);
    return classes.join(" ");
  }
  get shouldShowBreadcrumbs() {
    return this.showBreadcrumbs && this.breadcrumbs.length > 0;
  }
  handleBackClick() {
    this.backClick.emit();
  }
  handleBreadcrumbClick(item, event) {
    if (item.url) {
      event.preventDefault();
      this.breadcrumbClick.emit(item);
    }
  }
  handleBreadcrumbKeydown(item, event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (item.url) {
        this.breadcrumbClick.emit(item);
      }
    }
  }
  isLastBreadcrumb(index) {
    return index === this.breadcrumbs.length - 1;
  }
  static \u0275fac = function PageHeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PageHeaderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _PageHeaderComponent,
    selectors: [["app-page-header"]],
    inputs: {
      title: "title",
      subtitle: "subtitle",
      icon: "icon",
      breadcrumbs: "breadcrumbs",
      showBreadcrumbs: "showBreadcrumbs",
      showActions: "showActions",
      showBackButton: "showBackButton",
      backButtonLabel: "backButtonLabel",
      showBackButtonIcon: "showBackButtonIcon",
      customClass: "customClass",
      showBorder: "showBorder",
      showBackground: "showBackground",
      loading: "loading"
    },
    outputs: {
      backClick: "backClick",
      breadcrumbClick: "breadcrumbClick"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    ngContentSelectors: _c1,
    decls: 13,
    vars: 9,
    consts: [["role", "banner"], ["class", "page-header-breadcrumbs", "aria-label", "Breadcrumb", 4, "ngIf"], [1, "page-header-main"], [1, "page-header-left"], ["iconPos", "left", "variant", "outlined", "size", "medium", 3, "label", "icon", "onClick", 4, "ngIf"], [1, "page-header-title-section"], [1, "page-header-title-wrapper"], ["class", "page-header-icon", 3, "class", 4, "ngIf"], [1, "page-header-title"], ["class", "page-header-subtitle", 4, "ngIf"], ["class", "page-header-actions", "role", "group", 4, "ngIf"], ["class", "page-header-loading-overlay", 4, "ngIf"], ["aria-label", "Breadcrumb", 1, "page-header-breadcrumbs"], [1, "breadcrumb-list"], ["class", "breadcrumb-item", 3, "breadcrumb-item-active", 4, "ngFor", "ngForOf"], [1, "breadcrumb-item"], ["class", "breadcrumb-link", 3, "href", "click", "keydown", 4, "ngIf"], ["class", "breadcrumb-text", 4, "ngIf"], ["class", "pi pi-chevron-right breadcrumb-separator", "aria-hidden", "true", 4, "ngIf"], [1, "breadcrumb-link", 3, "click", "keydown", "href"], ["class", "breadcrumb-icon", 3, "class", 4, "ngIf"], [1, "breadcrumb-icon"], [1, "breadcrumb-text"], ["aria-hidden", "true", 1, "pi", "pi-chevron-right", "breadcrumb-separator"], ["iconPos", "left", "variant", "outlined", "size", "medium", 3, "onClick", "label", "icon"], [1, "page-header-icon"], [1, "page-header-subtitle"], ["role", "group", 1, "page-header-actions"], [1, "page-header-loading-overlay"], [1, "pi", "pi-spinner", "pi-spin", "loading-spinner"]],
    template: function PageHeaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c0);
        \u0275\u0275elementStart(0, "header", 0);
        \u0275\u0275template(1, PageHeaderComponent_nav_1_Template, 3, 1, "nav", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
        \u0275\u0275template(4, PageHeaderComponent_app_ui_button_4_Template, 1, 2, "app-ui-button", 4);
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6);
        \u0275\u0275template(7, PageHeaderComponent_i_7_Template, 1, 2, "i", 7);
        \u0275\u0275elementStart(8, "h1", 8);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, PageHeaderComponent_p_10_Template, 2, 1, "p", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(11, PageHeaderComponent_div_11_Template, 2, 0, "div", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, PageHeaderComponent_div_12_Template, 2, 0, "div", 11);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.headerClasses);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.shouldShowBreadcrumbs);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.showBackButton);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.icon);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.subtitle);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showActions);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, UiButtonComponent],
    styles: [".page-header[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 24px;background-color:transparent;transition:all .3s ease}.page-header.page-header-bordered[_ngcontent-%COMP%]{border-bottom:1px solid var(--border-color, #e5e7eb)}.page-header.page-header-background[_ngcontent-%COMP%]{background-color:var(--bg-primary, #ffffff);box-shadow:0 1px 3px #0000001a}.page-header.page-header-loading[_ngcontent-%COMP%]{pointer-events:none;opacity:.6}.page-header-breadcrumbs[_ngcontent-%COMP%]{margin-bottom:4px}.breadcrumb-list[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.breadcrumb-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-size:.875rem}.breadcrumb-link[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;color:var(--text-secondary, #6b7280);text-decoration:none;padding:2px 4px;border-radius:4px}.breadcrumb-link[_ngcontent-%COMP%]:hover{color:var(--primary-color, #3b82f6);text-decoration:underline}.breadcrumb-text[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;color:var(--text-primary, #111827);font-weight:500}.breadcrumb-separator[_ngcontent-%COMP%]{font-size:10px;color:var(--text-tertiary, #9ca3af);margin:0 2px}.page-header-main[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;gap:24px}.page-header-left[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:16px;flex:1;min-width:0}.page-header-back-button[_ngcontent-%COMP%]{flex-shrink:0;margin-top:4px}.page-header-title-section[_ngcontent-%COMP%]{flex:1;min-width:0}.page-header-title-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-bottom:0}.page-header-icon[_ngcontent-%COMP%]{font-size:1.5rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.page-header-title[_ngcontent-%COMP%]{margin:0;font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);line-height:1.25}.page-header-subtitle[_ngcontent-%COMP%]{margin:0;font-size:1rem;color:var(--text-secondary, #6b7280);line-height:1.5}.page-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}.page-header-loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.page-header-loading-overlay[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%]{font-size:2rem;color:var(--primary-color, #3b82f6)}@media (max-width: 767px){.page-header-main[_ngcontent-%COMP%]{flex-direction:column;gap:16px}.page-header-left[_ngcontent-%COMP%]{flex-direction:column;gap:8px}.page-header-actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-start}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PageHeaderComponent, [{
    type: Component,
    args: [{
      selector: "app-page-header",
      standalone: true,
      imports: [CommonModule, UiButtonComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<header [class]="headerClasses" role="banner">
    <nav *ngIf="shouldShowBreadcrumbs" class="page-header-breadcrumbs" aria-label="Breadcrumb">
        <ol class="breadcrumb-list">
            <li *ngFor="let item of breadcrumbs; let i = index" class="breadcrumb-item"
                [class.breadcrumb-item-active]="isLastBreadcrumb(i)">
                <a *ngIf="item.url && !isLastBreadcrumb(i)" [href]="item.url" class="breadcrumb-link"
                    (click)="handleBreadcrumbClick(item, $event)" (keydown)="handleBreadcrumbKeydown(item, $event)">
                    <i *ngIf="item.icon" [class]="item.icon" class="breadcrumb-icon"></i>
                    <span>{{ item.label }}</span>
                </a>
                <span *ngIf="!item.url || isLastBreadcrumb(i)" class="breadcrumb-text">
                    <i *ngIf="item.icon" [class]="item.icon" class="breadcrumb-icon"></i>
                    <span>{{ item.label }}</span>
                </span>
                <i *ngIf="!isLastBreadcrumb(i)" class="pi pi-chevron-right breadcrumb-separator" aria-hidden="true"></i>
            </li>
        </ol>
    </nav>

    <div class="page-header-main">
        <div class="page-header-left">
            <app-ui-button *ngIf="showBackButton" [label]="backButtonLabel"
                [icon]="showBackButtonIcon ? 'pi pi-arrow-left' : ''" iconPos="left" variant="outlined" size="medium"
                (onClick)="handleBackClick()">
            </app-ui-button>

            <div class="page-header-title-section">
                <div class="page-header-title-wrapper">
                    <i *ngIf="icon" [class]="icon" class="page-header-icon"></i>
                    <h1 class="page-header-title">{{ title }}</h1>
                </div>
                <p *ngIf="subtitle" class="page-header-subtitle">{{ subtitle }}</p>
            </div>
        </div>

        <div *ngIf="showActions" class="page-header-actions" role="group">
            <ng-content select="[actions]"></ng-content>
        </div>
    </div>

    <div *ngIf="loading" class="page-header-loading-overlay">
        <i class="pi pi-spinner pi-spin loading-spinner"></i>
    </div>
</header>`,
      styles: [".page-header{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 24px;background-color:transparent;transition:all .3s ease}.page-header.page-header-bordered{border-bottom:1px solid var(--border-color, #e5e7eb)}.page-header.page-header-background{background-color:var(--bg-primary, #ffffff);box-shadow:0 1px 3px #0000001a}.page-header.page-header-loading{pointer-events:none;opacity:.6}.page-header-breadcrumbs{margin-bottom:4px}.breadcrumb-list{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.breadcrumb-item{display:flex;align-items:center;gap:4px;font-size:.875rem}.breadcrumb-link{display:inline-flex;align-items:center;gap:4px;color:var(--text-secondary, #6b7280);text-decoration:none;padding:2px 4px;border-radius:4px}.breadcrumb-link:hover{color:var(--primary-color, #3b82f6);text-decoration:underline}.breadcrumb-text{display:inline-flex;align-items:center;gap:4px;color:var(--text-primary, #111827);font-weight:500}.breadcrumb-separator{font-size:10px;color:var(--text-tertiary, #9ca3af);margin:0 2px}.page-header-main{display:flex;align-items:flex-start;justify-content:space-between;gap:24px}.page-header-left{display:flex;align-items:flex-start;gap:16px;flex:1;min-width:0}.page-header-back-button{flex-shrink:0;margin-top:4px}.page-header-title-section{flex:1;min-width:0}.page-header-title-wrapper{display:flex;align-items:center;gap:8px;margin-bottom:0}.page-header-icon{font-size:1.5rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.page-header-title{margin:0;font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);line-height:1.25}.page-header-subtitle{margin:0;font-size:1rem;color:var(--text-secondary, #6b7280);line-height:1.5}.page-header-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}.page-header-loading-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.page-header-loading-overlay .loading-spinner{font-size:2rem;color:var(--primary-color, #3b82f6)}@media (max-width: 767px){.page-header-main{flex-direction:column;gap:16px}.page-header-left{flex-direction:column;gap:8px}.page-header-actions{width:100%;justify-content:flex-start}}\n"]
    }]
  }], null, {
    title: [{
      type: Input
    }],
    subtitle: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    breadcrumbs: [{
      type: Input
    }],
    showBreadcrumbs: [{
      type: Input
    }],
    showActions: [{
      type: Input
    }],
    showBackButton: [{
      type: Input
    }],
    backButtonLabel: [{
      type: Input
    }],
    showBackButtonIcon: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    showBorder: [{
      type: Input
    }],
    showBackground: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    backClick: [{
      type: Output
    }],
    breadcrumbClick: [{
      type: Output
    }]
  });
})();
export {
  PageHeaderComponent
};
