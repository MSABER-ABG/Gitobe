import {
  ButtonModule,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  ConnectedOverlayScrollHandler,
  ContentChildren,
  DOCUMENT,
  DomHandler,
  DomSanitizer,
  Dropdown,
  DropdownModule,
  ElementRef,
  EventEmitter,
  FormsModule,
  Inject,
  Input,
  MultiSelect,
  MultiSelectModule,
  NgClass,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  NgModule,
  NgStyle,
  NgTemplateOutlet,
  Output,
  OverlayService,
  PLATFORM_ID,
  Pipe,
  PrimeNGConfig,
  PrimeTemplate,
  Renderer2,
  Ripple,
  RippleModule,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  SharedModule,
  Tooltip,
  TooltipModule,
  UniqueComponentId,
  ViewChild,
  ViewEncapsulation$1,
  animate,
  booleanAttribute,
  computed,
  forwardRef,
  isPlatformBrowser,
  numberAttribute,
  setClassMetadata,
  signal,
  style,
  transition,
  trigger,
  zindexutils,
  \u0275\u0275InputTransformsFeature,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275contentQuery,
  \u0275\u0275defineComponent,
  \u0275\u0275defineInjector,
  \u0275\u0275defineNgModule,
  \u0275\u0275definePipe,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementContainer,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275loadQuery,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind1,
  \u0275\u0275projection,
  \u0275\u0275projectionDef,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275pureFunction1,
  \u0275\u0275pureFunction2,
  \u0275\u0275pureFunction3,
  \u0275\u0275queryRefresh,
  \u0275\u0275reference,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275sanitizeHtml,
  \u0275\u0275sanitizeUrl,
  \u0275\u0275styleMap,
  \u0275\u0275template,
  \u0275\u0275templateRefExtractor,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275textInterpolate2,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
var _c0 = ["pMenuItemContent", ""];
var _c1 = (a0) => ({
  "p-disabled": a0
});
var _c2 = (a0) => ({
  $implicit: a0
});
var _c3 = () => ({
  exact: false
});
function MenuItemContent_ng_container_1_a_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function MenuItemContent_ng_container_1_a_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6);
    \u0275\u0275template(1, MenuItemContent_ng_container_1_a_1_ng_container_1_Template, 1, 0, "ng-container", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    const itemContent_r3 = \u0275\u0275reference(4);
    \u0275\u0275property("target", ctx_r1.item.target)("ngClass", \u0275\u0275pureFunction1(9, _c1, ctx_r1.item.disabled));
    \u0275\u0275attribute("title", ctx_r1.item.title)("href", ctx_r1.item.url || null, \u0275\u0275sanitizeUrl)("data-automationid", ctx_r1.item.automationId)("tabindex", -1)("data-pc-section", "action");
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", itemContent_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(11, _c2, ctx_r1.item));
  }
}
function MenuItemContent_ng_container_1_a_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function MenuItemContent_ng_container_1_a_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275template(1, MenuItemContent_ng_container_1_a_2_ng_container_1_Template, 1, 0, "ng-container", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    const itemContent_r3 = \u0275\u0275reference(4);
    \u0275\u0275property("routerLink", ctx_r1.item.routerLink)("queryParams", ctx_r1.item.queryParams)("routerLinkActiveOptions", ctx_r1.item.routerLinkActiveOptions || \u0275\u0275pureFunction0(17, _c3))("target", ctx_r1.item.target)("ngClass", \u0275\u0275pureFunction1(18, _c1, ctx_r1.item.disabled))("fragment", ctx_r1.item.fragment)("queryParamsHandling", ctx_r1.item.queryParamsHandling)("preserveFragment", ctx_r1.item.preserveFragment)("skipLocationChange", ctx_r1.item.skipLocationChange)("replaceUrl", ctx_r1.item.replaceUrl)("state", ctx_r1.item.state);
    \u0275\u0275attribute("data-automationid", ctx_r1.item.automationId)("tabindex", -1)("data-pc-section", "action")("title", ctx_r1.item.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", itemContent_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(20, _c2, ctx_r1.item));
  }
}
function MenuItemContent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MenuItemContent_ng_container_1_a_1_Template, 2, 13, "a", 4)(2, MenuItemContent_ng_container_1_a_2_Template, 2, 22, "a", 5);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(ctx_r1.item == null ? null : ctx_r1.item.routerLink));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.item == null ? null : ctx_r1.item.routerLink);
  }
}
function MenuItemContent_ng_container_2_1_ng_template_0_Template(rf, ctx) {
}
function MenuItemContent_ng_container_2_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, MenuItemContent_ng_container_2_1_ng_template_0_Template, 0, 0, "ng-template");
  }
}
function MenuItemContent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MenuItemContent_ng_container_2_1_Template, 1, 0, null, 7);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.itemTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c2, ctx_r1.item));
  }
}
function MenuItemContent_ng_template_3_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 12);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r1.item.iconClass);
    \u0275\u0275property("ngClass", ctx_r1.item.icon)("ngStyle", ctx_r1.item.iconStyle);
  }
}
function MenuItemContent_ng_template_3_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.item.label);
  }
}
function MenuItemContent_ng_template_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 14);
    \u0275\u0275pipe(1, "safeHtml");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(1, 1, ctx_r1.item.label), \u0275\u0275sanitizeHtml);
  }
}
function MenuItemContent_ng_template_3_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.item.badgeStyleClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.item.badge);
  }
}
function MenuItemContent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, MenuItemContent_ng_template_3_span_0_Template, 1, 4, "span", 9)(1, MenuItemContent_ng_template_3_span_1_Template, 2, 1, "span", 10)(2, MenuItemContent_ng_template_3_ng_template_2_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(4, MenuItemContent_ng_template_3_span_4_Template, 2, 2, "span", 11);
  }
  if (rf & 2) {
    const htmlLabel_r4 = \u0275\u0275reference(3);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r1.item.icon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.item.escape !== false)("ngIfElse", htmlLabel_r4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.item.badge);
  }
}
var _c4 = ["list"];
var _c5 = ["container"];
var _c6 = (a0) => ({
  "p-menu p-component": true,
  "p-menu-overlay": a0
});
var _c7 = (a0, a1) => ({
  showTransitionParams: a0,
  hideTransitionParams: a1
});
var _c8 = (a0) => ({
  value: "visible",
  params: a0
});
var _c9 = (a0) => ({
  "p-hidden": a0
});
var _c10 = (a0, a1) => ({
  "p-hidden": a0,
  flex: a1
});
var _c11 = (a0, a1, a2) => ({
  "p-hidden": a0,
  "p-focus": a1,
  "p-disabled": a2
});
function Menu_div_0_div_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Menu_div_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275template(1, Menu_div_0_div_2_ng_container_1_Template, 1, 0, "ng-container", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-pc-section", "start");
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.startTemplate);
  }
}
function Menu_div_0_5_ng_template_0_li_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "li", 14);
  }
  if (rf & 2) {
    const submenu_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c9, submenu_r3.visible === false));
  }
}
function Menu_div_0_5_ng_template_0_li_1_ng_container_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const submenu_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(submenu_r3.label);
  }
}
function Menu_div_0_5_ng_template_0_li_1_ng_container_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
    \u0275\u0275pipe(1, "safeHtml");
  }
  if (rf & 2) {
    const submenu_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(1, 1, submenu_r3.label), \u0275\u0275sanitizeHtml);
  }
}
function Menu_div_0_5_ng_template_0_li_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, Menu_div_0_5_ng_template_0_li_1_ng_container_1_span_1_Template, 2, 1, "span", 17)(2, Menu_div_0_5_ng_template_0_li_1_ng_container_1_ng_template_2_Template, 2, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const htmlSubmenuLabel_r4 = \u0275\u0275reference(3);
    const submenu_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", submenu_r3.escape !== false)("ngIfElse", htmlSubmenuLabel_r4);
  }
}
function Menu_div_0_5_ng_template_0_li_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Menu_div_0_5_ng_template_0_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 15);
    \u0275\u0275template(1, Menu_div_0_5_ng_template_0_li_1_ng_container_1_Template, 4, 2, "ng-container", 7)(2, Menu_div_0_5_ng_template_0_li_1_ng_container_2_Template, 1, 0, "ng-container", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const submenu_r3 = ctx_r4.$implicit;
    const i_r6 = ctx_r4.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(7, _c10, submenu_r3.visible === false, submenu_r3.visible))("tooltipOptions", submenu_r3.tooltipOptions);
    \u0275\u0275attribute("data-automationid", submenu_r3.automationId)("id", ctx_r1.menuitemId(submenu_r3, ctx_r1.id, i_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.submenuHeaderTemplate);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.submenuHeaderTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(10, _c2, submenu_r3));
  }
}
function Menu_div_0_5_ng_template_0_ng_template_2_li_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "li", 14);
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    const submenu_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c9, item_r7.visible === false || submenu_r3.visible === false));
  }
}
function Menu_div_0_5_ng_template_0_ng_template_2_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 20);
    \u0275\u0275listener("onMenuItemClick", function Menu_div_0_5_ng_template_0_ng_template_2_li_1_Template_li_onMenuItemClick_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r8 = \u0275\u0275nextContext();
      const item_r7 = ctx_r8.$implicit;
      const j_r10 = ctx_r8.index;
      const i_r6 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.itemClick($event, ctx_r1.menuitemId(item_r7, ctx_r1.id, i_r6, j_r10)));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext();
    const item_r7 = ctx_r8.$implicit;
    const j_r10 = ctx_r8.index;
    const ctx_r4 = \u0275\u0275nextContext();
    const submenu_r3 = ctx_r4.$implicit;
    const i_r6 = ctx_r4.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(item_r7.styleClass);
    \u0275\u0275property("pMenuItemContent", item_r7)("itemTemplate", ctx_r1.itemTemplate)("ngClass", \u0275\u0275pureFunction3(13, _c11, item_r7.visible === false || submenu_r3.visible === false, ctx_r1.focusedOptionId() && ctx_r1.menuitemId(item_r7, ctx_r1.id, i_r6, j_r10) === ctx_r1.focusedOptionId(), ctx_r1.disabled(item_r7.disabled)))("ngStyle", item_r7.style)("tooltipOptions", item_r7.tooltipOptions);
    \u0275\u0275attribute("data-pc-section", "menuitem")("aria-label", ctx_r1.label(item_r7.label))("data-p-focused", ctx_r1.isItemFocused(ctx_r1.menuitemId(item_r7, ctx_r1.id, i_r6, j_r10)))("data-p-disabled", ctx_r1.disabled(item_r7.disabled))("aria-disabled", ctx_r1.disabled(item_r7.disabled))("id", ctx_r1.menuitemId(item_r7, ctx_r1.id, i_r6, j_r10));
  }
}
function Menu_div_0_5_ng_template_0_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Menu_div_0_5_ng_template_0_ng_template_2_li_0_Template, 1, 3, "li", 12)(1, Menu_div_0_5_ng_template_0_ng_template_2_li_1_Template, 1, 17, "li", 19);
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275property("ngIf", item_r7.separator);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !item_r7.separator);
  }
}
function Menu_div_0_5_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Menu_div_0_5_ng_template_0_li_0_Template, 1, 3, "li", 12)(1, Menu_div_0_5_ng_template_0_li_1_Template, 3, 12, "li", 13)(2, Menu_div_0_5_ng_template_0_ng_template_2_Template, 2, 2, "ng-template", 11);
  }
  if (rf & 2) {
    const submenu_r3 = ctx.$implicit;
    \u0275\u0275property("ngIf", submenu_r3.separator);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !submenu_r3.separator);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", submenu_r3.items);
  }
}
function Menu_div_0_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Menu_div_0_5_ng_template_0_Template, 3, 3, "ng-template", 11);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngForOf", ctx_r1.model);
  }
}
function Menu_div_0_6_ng_template_0_li_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "li", 14);
  }
  if (rf & 2) {
    const item_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c9, item_r11.visible === false));
  }
}
function Menu_div_0_6_ng_template_0_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 20);
    \u0275\u0275listener("onMenuItemClick", function Menu_div_0_6_ng_template_0_li_1_Template_li_onMenuItemClick_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r12 = \u0275\u0275nextContext();
      const item_r11 = ctx_r12.$implicit;
      const i_r14 = ctx_r12.index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.itemClick($event, ctx_r1.menuitemId(item_r11, ctx_r1.id, i_r14)));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r12 = \u0275\u0275nextContext();
    const item_r11 = ctx_r12.$implicit;
    const i_r14 = ctx_r12.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(item_r11.styleClass);
    \u0275\u0275property("pMenuItemContent", item_r11)("itemTemplate", ctx_r1.itemTemplate)("ngClass", \u0275\u0275pureFunction3(13, _c11, item_r11.visible === false, ctx_r1.focusedOptionId() && ctx_r1.menuitemId(item_r11, ctx_r1.id, i_r14, ctx_r1.j) === ctx_r1.focusedOptionId(), ctx_r1.disabled(item_r11.disabled)))("ngStyle", item_r11.style)("tooltipOptions", item_r11.tooltipOptions);
    \u0275\u0275attribute("data-pc-section", "menuitem")("aria-label", ctx_r1.label(item_r11.label))("data-p-focused", ctx_r1.isItemFocused(ctx_r1.menuitemId(item_r11, ctx_r1.id, i_r14)))("data-p-disabled", ctx_r1.disabled(item_r11.disabled))("aria-disabled", ctx_r1.disabled(item_r11.disabled))("id", ctx_r1.menuitemId(item_r11, ctx_r1.id, i_r14));
  }
}
function Menu_div_0_6_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Menu_div_0_6_ng_template_0_li_0_Template, 1, 3, "li", 12)(1, Menu_div_0_6_ng_template_0_li_1_Template, 1, 17, "li", 19);
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275property("ngIf", item_r11.separator);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !item_r11.separator);
  }
}
function Menu_div_0_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Menu_div_0_6_ng_template_0_Template, 2, 2, "ng-template", 11);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngForOf", ctx_r1.model);
  }
}
function Menu_div_0_div_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Menu_div_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, Menu_div_0_div_7_ng_container_1_Template, 1, 0, "ng-container", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-pc-section", "end");
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.endTemplate);
  }
}
function Menu_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4, 0);
    \u0275\u0275listener("click", function Menu_div_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOverlayClick($event));
    })("@overlayAnimation.start", function Menu_div_0_Template_div_animation_overlayAnimation_start_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOverlayAnimationStart($event));
    })("@overlayAnimation.done", function Menu_div_0_Template_div_animation_overlayAnimation_done_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOverlayAnimationEnd($event));
    });
    \u0275\u0275template(2, Menu_div_0_div_2_Template, 2, 2, "div", 5);
    \u0275\u0275elementStart(3, "ul", 6, 1);
    \u0275\u0275listener("focus", function Menu_div_0_Template_ul_focus_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onListFocus($event));
    })("blur", function Menu_div_0_Template_ul_blur_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onListBlur($event));
    })("keydown", function Menu_div_0_Template_ul_keydown_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onListKeyDown($event));
    });
    \u0275\u0275template(5, Menu_div_0_5_Template, 1, 1, null, 7)(6, Menu_div_0_6_Template, 1, 1, null, 7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, Menu_div_0_div_7_Template, 2, 2, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.styleClass);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(18, _c6, ctx_r1.popup))("ngStyle", ctx_r1.style)("@overlayAnimation", \u0275\u0275pureFunction1(23, _c8, \u0275\u0275pureFunction2(20, _c7, ctx_r1.showTransitionOptions, ctx_r1.hideTransitionOptions)))("@.disabled", ctx_r1.popup !== true);
    \u0275\u0275attribute("data-pc-name", "menu")("id", ctx_r1.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.startTemplate);
    \u0275\u0275advance();
    \u0275\u0275attribute("id", ctx_r1.id + "_list")("tabindex", ctx_r1.getTabIndexValue())("data-pc-section", "menu")("aria-activedescendant", ctx_r1.activedescendant())("aria-label", ctx_r1.ariaLabel)("aria-labelledBy", ctx_r1.ariaLabelledBy);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasSubMenu());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.hasSubMenu());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.endTemplate);
  }
}
var SafeHtmlPipe = class _SafeHtmlPipe {
  platformId;
  sanitizer;
  constructor(platformId, sanitizer) {
    this.platformId = platformId;
    this.sanitizer = sanitizer;
  }
  transform(value) {
    if (!value || !isPlatformBrowser(this.platformId)) {
      return value;
    }
    return this.sanitizer.bypassSecurityTrustHtml(value);
  }
  static \u0275fac = function SafeHtmlPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SafeHtmlPipe)(\u0275\u0275directiveInject(PLATFORM_ID, 16), \u0275\u0275directiveInject(DomSanitizer, 16));
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({
    name: "safeHtml",
    type: _SafeHtmlPipe,
    pure: true
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SafeHtmlPipe, [{
    type: Pipe,
    args: [{
      name: "safeHtml"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [PLATFORM_ID]
    }]
  }, {
    type: DomSanitizer
  }], null);
})();
var MenuItemContent = class _MenuItemContent {
  item;
  itemTemplate;
  onMenuItemClick = new EventEmitter();
  menu;
  constructor(menu) {
    this.menu = menu;
  }
  onItemClick(event, item) {
    this.onMenuItemClick.emit({
      originalEvent: event,
      item
    });
  }
  static \u0275fac = function MenuItemContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuItemContent)(\u0275\u0275directiveInject(forwardRef(() => Menu)));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MenuItemContent,
    selectors: [["", "pMenuItemContent", ""]],
    hostAttrs: [1, "p-element"],
    inputs: {
      item: [0, "pMenuItemContent", "item"],
      itemTemplate: "itemTemplate"
    },
    outputs: {
      onMenuItemClick: "onMenuItemClick"
    },
    attrs: _c0,
    decls: 5,
    vars: 3,
    consts: [["itemContent", ""], ["htmlLabel", ""], [1, "p-menuitem-content", 3, "click"], [4, "ngIf"], ["class", "p-menuitem-link", "pRipple", "", 3, "target", "ngClass", 4, "ngIf"], ["routerLinkActive", "p-menuitem-link-active", "class", "p-menuitem-link", "pRipple", "", 3, "routerLink", "queryParams", "routerLinkActiveOptions", "target", "ngClass", "fragment", "queryParamsHandling", "preserveFragment", "skipLocationChange", "replaceUrl", "state", 4, "ngIf"], ["pRipple", "", 1, "p-menuitem-link", 3, "target", "ngClass"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["routerLinkActive", "p-menuitem-link-active", "pRipple", "", 1, "p-menuitem-link", 3, "routerLink", "queryParams", "routerLinkActiveOptions", "target", "ngClass", "fragment", "queryParamsHandling", "preserveFragment", "skipLocationChange", "replaceUrl", "state"], ["class", "p-menuitem-icon", 3, "ngClass", "class", "ngStyle", 4, "ngIf"], ["class", "p-menuitem-text", 4, "ngIf", "ngIfElse"], ["class", "p-menuitem-badge", 3, "ngClass", 4, "ngIf"], [1, "p-menuitem-icon", 3, "ngClass", "ngStyle"], [1, "p-menuitem-text"], [1, "p-menuitem-text", 3, "innerHTML"], [1, "p-menuitem-badge", 3, "ngClass"]],
    template: function MenuItemContent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275listener("click", function MenuItemContent_Template_div_click_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onItemClick($event, ctx.item));
        });
        \u0275\u0275template(1, MenuItemContent_ng_container_1_Template, 3, 2, "ng-container", 3)(2, MenuItemContent_ng_container_2_Template, 2, 4, "ng-container", 3)(3, MenuItemContent_ng_template_3_Template, 5, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("data-pc-section", "content");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.itemTemplate);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.itemTemplate);
      }
    },
    dependencies: [NgClass, NgIf, NgTemplateOutlet, NgStyle, RouterLink, RouterLinkActive, Ripple, SafeHtmlPipe],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuItemContent, [{
    type: Component,
    args: [{
      selector: "[pMenuItemContent]",
      template: `
        <div [attr.data-pc-section]="'content'" class="p-menuitem-content" (click)="onItemClick($event, item)">
            <ng-container *ngIf="!itemTemplate">
                <a
                    *ngIf="!item?.routerLink"
                    [attr.title]="item.title"
                    [attr.href]="item.url || null"
                    [attr.data-automationid]="item.automationId"
                    [attr.tabindex]="-1"
                    [attr.data-pc-section]="'action'"
                    class="p-menuitem-link"
                    [target]="item.target"
                    [ngClass]="{ 'p-disabled': item.disabled }"
                    pRipple
                >
                    <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item }"></ng-container>
                </a>
                <a
                    *ngIf="item?.routerLink"
                    [routerLink]="item.routerLink"
                    [attr.data-automationid]="item.automationId"
                    [attr.tabindex]="-1"
                    [attr.data-pc-section]="'action'"
                    [attr.title]="item.title"
                    [queryParams]="item.queryParams"
                    routerLinkActive="p-menuitem-link-active"
                    [routerLinkActiveOptions]="item.routerLinkActiveOptions || { exact: false }"
                    class="p-menuitem-link"
                    [target]="item.target"
                    [ngClass]="{ 'p-disabled': item.disabled }"
                    [fragment]="item.fragment"
                    [queryParamsHandling]="item.queryParamsHandling"
                    [preserveFragment]="item.preserveFragment"
                    [skipLocationChange]="item.skipLocationChange"
                    [replaceUrl]="item.replaceUrl"
                    [state]="item.state"
                    pRipple
                >
                    <ng-container *ngTemplateOutlet="itemContent; context: { $implicit: item }"></ng-container>
                </a>
            </ng-container>

            <ng-container *ngIf="itemTemplate">
                <ng-template *ngTemplateOutlet="itemTemplate; context: { $implicit: item }"></ng-template>
            </ng-container>

            <ng-template #itemContent>
                <span class="p-menuitem-icon" *ngIf="item.icon" [ngClass]="item.icon" [class]="item.iconClass" [ngStyle]="item.iconStyle"></span>
                <span class="p-menuitem-text" *ngIf="item.escape !== false; else htmlLabel">{{ item.label }}</span>
                <ng-template #htmlLabel><span class="p-menuitem-text" [innerHTML]="item.label | safeHtml"></span></ng-template>
                <span class="p-menuitem-badge" *ngIf="item.badge" [ngClass]="item.badgeStyleClass">{{ item.badge }}</span>
            </ng-template>
        </div>
    `,
      encapsulation: ViewEncapsulation$1.None,
      host: {
        class: "p-element"
      }
    }]
  }], () => [{
    type: Menu,
    decorators: [{
      type: Inject,
      args: [forwardRef(() => Menu)]
    }]
  }], {
    item: [{
      type: Input,
      args: ["pMenuItemContent"]
    }],
    itemTemplate: [{
      type: Input
    }],
    onMenuItemClick: [{
      type: Output
    }]
  });
})();
var Menu = class _Menu {
  document;
  platformId;
  el;
  renderer;
  cd;
  config;
  overlayService;
  /**
   * An array of menuitems.
   * @group Props
   */
  model;
  /**
   * Defines if menu would displayed as a popup.
   * @group Props
   */
  popup;
  /**
   * Inline style of the component.
   * @group Props
   */
  style;
  /**
   * Style class of the component.
   * @group Props
   */
  styleClass;
  /**
   * Target element to attach the overlay, valid values are "body" or a local ng-template variable of another element (note: use binding with brackets for template variables, e.g. [appendTo]="mydiv" for a div element having #mydiv as variable name).
   * @group Props
   */
  appendTo;
  /**
   * Whether to automatically manage layering.
   * @group Props
   */
  autoZIndex = true;
  /**
   * Base zIndex value to use in layering.
   * @group Props
   */
  baseZIndex = 0;
  /**
   * Transition options of the show animation.
   * @group Props
   */
  showTransitionOptions = ".12s cubic-bezier(0, 0, 0.2, 1)";
  /**
   * Transition options of the hide animation.
   * @group Props
   */
  hideTransitionOptions = ".1s linear";
  /**
   * Defines a string value that labels an interactive element.
   * @group Props
   */
  ariaLabel;
  /**
   * Identifier of the underlying input element.
   * @group Props
   */
  ariaLabelledBy;
  /**
   * Current id state as a string.
   * @group Props
   */
  id;
  /**
   * Index of the element in tabbing order.
   * @group Props
   */
  tabindex = 0;
  /**
   * Callback to invoke when overlay menu is shown.
   * @group Emits
   */
  onShow = new EventEmitter();
  /**
   * Callback to invoke when overlay menu is hidden.
   * @group Emits
   */
  onHide = new EventEmitter();
  /**
   * Callback to invoke when the list loses focus.
   * @param {Event} event - blur event.
   * @group Emits
   */
  onBlur = new EventEmitter();
  /**
   * Callback to invoke when the list receives focus.
   * @param {Event} event - focus event.
   * @group Emits
   */
  onFocus = new EventEmitter();
  listViewChild;
  containerViewChild;
  templates;
  startTemplate;
  endTemplate;
  itemTemplate;
  submenuHeaderTemplate;
  container;
  scrollHandler;
  documentClickListener;
  documentResizeListener;
  preventDocumentDefault;
  target;
  visible;
  focusedOptionId = computed(() => {
    return this.focusedOptionIndex() !== -1 ? this.focusedOptionIndex() : null;
  });
  focusedOptionIndex = signal(-1);
  selectedOptionIndex = signal(-1);
  focused = false;
  overlayVisible = false;
  relativeAlign;
  constructor(document, platformId, el, renderer, cd, config, overlayService) {
    this.document = document;
    this.platformId = platformId;
    this.el = el;
    this.renderer = renderer;
    this.cd = cd;
    this.config = config;
    this.overlayService = overlayService;
    this.id = this.id || UniqueComponentId();
  }
  /**
   * Toggles the visibility of the popup menu.
   * @param {Event} event - Browser event.
   * @group Method
   */
  toggle(event) {
    if (this.visible) this.hide();
    else this.show(event);
    this.preventDocumentDefault = true;
  }
  /**
   * Displays the popup menu.
   * @param {Event} event - Browser event.
   * @group Method
   */
  show(event) {
    if (this.visible && this.target !== event.currentTarget) {
      this.hide();
    }
    this.target = event.currentTarget;
    this.relativeAlign = event.relativeAlign;
    this.visible = true;
    this.preventDocumentDefault = true;
    this.overlayVisible = true;
    this.cd.detectChanges();
  }
  ngOnInit() {
    if (!this.popup) {
      this.bindDocumentClickListener();
    }
  }
  ngAfterContentInit() {
    this.templates?.forEach((item) => {
      switch (item.getType()) {
        case "start":
          this.startTemplate = item.template;
          break;
        case "end":
          this.endTemplate = item.template;
          break;
        case "itemTemplate":
          this.itemTemplate = item.template;
          break;
        case "submenuheader":
          this.submenuHeaderTemplate = item.template;
          break;
        default:
          this.itemTemplate = item.template;
          break;
      }
    });
  }
  getTabIndexValue() {
    return this.tabindex !== void 0 ? this.tabindex.toString() : null;
  }
  onOverlayAnimationStart(event) {
    switch (event.toState) {
      case "visible":
        if (this.popup) {
          this.container = event.element;
          this.moveOnTop();
          this.onShow.emit({});
          this.appendOverlay();
          this.alignOverlay();
          this.bindDocumentClickListener();
          this.bindDocumentResizeListener();
          this.bindScrollListener();
          DomHandler.focus(this.listViewChild.nativeElement);
          this.preventDocumentDefault = true;
        }
        break;
      case "void":
        this.onOverlayHide();
        this.onHide.emit({});
        break;
    }
  }
  onOverlayAnimationEnd(event) {
    switch (event.toState) {
      case "void":
        if (this.autoZIndex) {
          zindexutils.clear(event.element);
        }
        break;
    }
  }
  alignOverlay() {
    if (this.relativeAlign) DomHandler.relativePosition(this.container, this.target);
    else DomHandler.absolutePosition(this.container, this.target);
  }
  appendOverlay() {
    if (this.appendTo) {
      if (this.appendTo === "body") this.renderer.appendChild(this.document.body, this.container);
      else DomHandler.appendChild(this.container, this.appendTo);
    }
  }
  restoreOverlayAppend() {
    if (this.container && this.appendTo) {
      this.renderer.appendChild(this.el.nativeElement, this.container);
    }
  }
  moveOnTop() {
    if (this.autoZIndex) {
      zindexutils.set("menu", this.container, this.baseZIndex + this.config.zIndex.menu);
    }
  }
  /**
   * Hides the popup menu.
   * @group Method
   */
  hide() {
    this.visible = false;
    this.relativeAlign = false;
    this.cd.detectChanges();
  }
  onWindowResize() {
    if (this.visible && !DomHandler.isTouchDevice()) {
      this.hide();
    }
  }
  menuitemId(item, id, index, childIndex) {
    return item?.id ?? `${id}_${index}${childIndex !== void 0 ? "_" + childIndex : ""}`;
  }
  isItemFocused(id) {
    return this.focusedOptionId() === id;
  }
  label(label) {
    return typeof label === "function" ? label() : label;
  }
  disabled(disabled) {
    return typeof disabled === "function" ? disabled() : typeof disabled === "undefined" ? false : disabled;
  }
  activedescendant() {
    return this.focused ? this.focusedOptionId() : void 0;
  }
  onListFocus(event) {
    if (!this.focused) {
      this.focused = true;
      this.onFocus.emit(event);
    }
  }
  onListBlur(event) {
    if (this.focused) {
      this.focused = false;
      this.changeFocusedOptionIndex(-1);
      this.selectedOptionIndex.set(-1);
      this.focusedOptionIndex.set(-1);
      this.onBlur.emit(event);
    }
  }
  onListKeyDown(event) {
    switch (event.code) {
      case "ArrowDown":
        this.onArrowDownKey(event);
        break;
      case "ArrowUp":
        this.onArrowUpKey(event);
        break;
      case "Home":
        this.onHomeKey(event);
        break;
      case "End":
        this.onEndKey(event);
        break;
      case "Enter":
        this.onEnterKey(event);
        break;
      case "NumpadEnter":
        this.onEnterKey(event);
        break;
      case "Space":
        this.onSpaceKey(event);
        break;
      case "Escape":
      case "Tab":
        if (this.popup) {
          DomHandler.focus(this.target);
          this.hide();
        }
        this.overlayVisible && this.hide();
        break;
      default:
        break;
    }
  }
  onArrowDownKey(event) {
    const optionIndex = this.findNextOptionIndex(this.focusedOptionIndex());
    this.changeFocusedOptionIndex(optionIndex);
    event.preventDefault();
  }
  onArrowUpKey(event) {
    if (event.altKey && this.popup) {
      DomHandler.focus(this.target);
      this.hide();
      event.preventDefault();
    } else {
      const optionIndex = this.findPrevOptionIndex(this.focusedOptionIndex());
      this.changeFocusedOptionIndex(optionIndex);
      event.preventDefault();
    }
  }
  onHomeKey(event) {
    this.changeFocusedOptionIndex(0);
    event.preventDefault();
  }
  onEndKey(event) {
    this.changeFocusedOptionIndex(DomHandler.find(this.containerViewChild.nativeElement, 'li[data-pc-section="menuitem"][data-p-disabled="false"]').length - 1);
    event.preventDefault();
  }
  onEnterKey(event) {
    const element = DomHandler.findSingle(this.containerViewChild.nativeElement, `li[id="${`${this.focusedOptionIndex()}`}"]`);
    const anchorElement = element && DomHandler.findSingle(element, "a");
    this.popup && DomHandler.focus(this.target);
    anchorElement ? anchorElement.click() : element && element.click();
    event.preventDefault();
  }
  onSpaceKey(event) {
    this.onEnterKey(event);
  }
  findNextOptionIndex(index) {
    const links = DomHandler.find(this.containerViewChild.nativeElement, 'li[data-pc-section="menuitem"][data-p-disabled="false"]');
    const matchedOptionIndex = [...links].findIndex((link) => link.id === index);
    return matchedOptionIndex > -1 ? matchedOptionIndex + 1 : 0;
  }
  findPrevOptionIndex(index) {
    const links = DomHandler.find(this.containerViewChild.nativeElement, 'li[data-pc-section="menuitem"][data-p-disabled="false"]');
    const matchedOptionIndex = [...links].findIndex((link) => link.id === index);
    return matchedOptionIndex > -1 ? matchedOptionIndex - 1 : 0;
  }
  changeFocusedOptionIndex(index) {
    const links = DomHandler.find(this.containerViewChild.nativeElement, 'li[data-pc-section="menuitem"][data-p-disabled="false"]');
    if (links.length > 0) {
      let order = index >= links.length ? links.length - 1 : index < 0 ? 0 : index;
      order > -1 && this.focusedOptionIndex.set(links[order].getAttribute("id"));
    }
  }
  itemClick(event, id) {
    const {
      originalEvent,
      item
    } = event;
    if (!this.focused) {
      this.focused = true;
      this.onFocus.emit();
    }
    if (item.disabled) {
      originalEvent.preventDefault();
      return;
    }
    if (!item.url && !item.routerLink) {
      originalEvent.preventDefault();
    }
    if (item.command) {
      item.command({
        originalEvent,
        item
      });
    }
    if (this.popup) {
      this.hide();
    }
    if (!this.popup && this.focusedOptionIndex() !== id) {
      this.focusedOptionIndex.set(id);
    }
  }
  onOverlayClick(event) {
    if (this.popup) {
      this.overlayService.add({
        originalEvent: event,
        target: this.el.nativeElement
      });
    }
    this.preventDocumentDefault = true;
  }
  bindDocumentClickListener() {
    if (!this.documentClickListener && isPlatformBrowser(this.platformId)) {
      const documentTarget = this.el ? this.el.nativeElement.ownerDocument : "document";
      this.documentClickListener = this.renderer.listen(documentTarget, "click", (event) => {
        const eventTarget = event.composed ? event.composedPath()[0] : event.target;
        const isOutsideContainer = this.containerViewChild?.nativeElement && !this.containerViewChild?.nativeElement.contains(eventTarget);
        const isOutsideTarget = !(this.target && (this.target === eventTarget || this.target.contains(eventTarget)));
        if (!this.popup && isOutsideContainer && isOutsideTarget) {
          this.onListBlur(event);
        }
        if (this.preventDocumentDefault && this.overlayVisible && isOutsideContainer && isOutsideTarget) {
          this.hide();
          this.preventDocumentDefault = false;
        }
      });
    }
  }
  unbindDocumentClickListener() {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }
  bindDocumentResizeListener() {
    if (!this.documentResizeListener && isPlatformBrowser(this.platformId)) {
      const window2 = this.document.defaultView;
      this.documentResizeListener = this.renderer.listen(window2, "resize", this.onWindowResize.bind(this));
    }
  }
  unbindDocumentResizeListener() {
    if (this.documentResizeListener) {
      this.documentResizeListener();
      this.documentResizeListener = null;
    }
  }
  bindScrollListener() {
    if (!this.scrollHandler && isPlatformBrowser(this.platformId)) {
      this.scrollHandler = new ConnectedOverlayScrollHandler(this.target, () => {
        if (this.visible) {
          this.hide();
        }
      });
    }
    this.scrollHandler?.bindScrollListener();
  }
  unbindScrollListener() {
    if (this.scrollHandler) {
      this.scrollHandler.unbindScrollListener();
    }
  }
  onOverlayHide() {
    this.unbindDocumentClickListener();
    this.unbindDocumentResizeListener();
    this.unbindScrollListener();
    this.preventDocumentDefault = false;
  }
  ngOnDestroy() {
    if (this.popup) {
      if (this.scrollHandler) {
        this.scrollHandler.destroy();
        this.scrollHandler = null;
      }
      if (this.container && this.autoZIndex) {
        zindexutils.clear(this.container);
      }
      this.restoreOverlayAppend();
      this.onOverlayHide();
    }
    if (!this.popup) {
      this.unbindDocumentClickListener();
    }
  }
  hasSubMenu() {
    if (this.model) {
      for (var item of this.model) {
        if (item.items) {
          return true;
        }
      }
    }
    return false;
  }
  isItemHidden(item) {
    if (item.separator) {
      return item.visible === false || item.items && item.items.some((subitem) => subitem.visible !== false);
    }
    return item.visible === false;
  }
  static \u0275fac = function Menu_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Menu)(\u0275\u0275directiveInject(DOCUMENT), \u0275\u0275directiveInject(PLATFORM_ID), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(PrimeNGConfig), \u0275\u0275directiveInject(OverlayService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _Menu,
    selectors: [["p-menu"]],
    contentQueries: function Menu_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, PrimeTemplate, 4);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.templates = _t);
      }
    },
    viewQuery: function Menu_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c4, 5);
        \u0275\u0275viewQuery(_c5, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.listViewChild = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.containerViewChild = _t.first);
      }
    },
    hostAttrs: [1, "p-element"],
    inputs: {
      model: "model",
      popup: [2, "popup", "popup", booleanAttribute],
      style: "style",
      styleClass: "styleClass",
      appendTo: "appendTo",
      autoZIndex: [2, "autoZIndex", "autoZIndex", booleanAttribute],
      baseZIndex: [2, "baseZIndex", "baseZIndex", numberAttribute],
      showTransitionOptions: "showTransitionOptions",
      hideTransitionOptions: "hideTransitionOptions",
      ariaLabel: "ariaLabel",
      ariaLabelledBy: "ariaLabelledBy",
      id: "id",
      tabindex: [2, "tabindex", "tabindex", numberAttribute]
    },
    outputs: {
      onShow: "onShow",
      onHide: "onHide",
      onBlur: "onBlur",
      onFocus: "onFocus"
    },
    features: [\u0275\u0275InputTransformsFeature],
    decls: 1,
    vars: 1,
    consts: [["container", ""], ["list", ""], ["htmlSubmenuLabel", ""], [3, "ngClass", "class", "ngStyle", "click", 4, "ngIf"], [3, "click", "ngClass", "ngStyle"], ["class", "p-menu-start", 4, "ngIf"], ["role", "menu", 1, "p-menu-list", "p-reset", 3, "focus", "blur", "keydown"], [4, "ngIf"], ["class", "p-menu-end", 4, "ngIf"], [1, "p-menu-start"], [4, "ngTemplateOutlet"], ["ngFor", "", 3, "ngForOf"], ["class", "p-menuitem-separator", "role", "separator", 3, "ngClass", 4, "ngIf"], ["class", "p-submenu-header", "pTooltip", "", "role", "none", 3, "ngClass", "tooltipOptions", 4, "ngIf"], ["role", "separator", 1, "p-menuitem-separator", 3, "ngClass"], ["pTooltip", "", "role", "none", 1, "p-submenu-header", 3, "ngClass", "tooltipOptions"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [4, "ngIf", "ngIfElse"], [3, "innerHTML"], ["class", "p-menuitem", "pTooltip", "", "role", "menuitem", 3, "pMenuItemContent", "itemTemplate", "ngClass", "ngStyle", "class", "tooltipOptions", "onMenuItemClick", 4, "ngIf"], ["pTooltip", "", "role", "menuitem", 1, "p-menuitem", 3, "onMenuItemClick", "pMenuItemContent", "itemTemplate", "ngClass", "ngStyle", "tooltipOptions"], [1, "p-menu-end"]],
    template: function Menu_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, Menu_div_0_Template, 8, 25, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", !ctx.popup || ctx.visible);
      }
    },
    dependencies: [NgClass, NgForOf, NgIf, NgTemplateOutlet, NgStyle, Tooltip, MenuItemContent, SafeHtmlPipe],
    styles: ["@layer primeng{.p-menu-overlay{position:absolute;top:0;left:0}.p-menu ul{margin:0;padding:0;list-style:none}.p-menu .p-submenu-header{align-items:center}.p-menu .p-menuitem-link{cursor:pointer;display:flex;align-items:center;text-decoration:none;overflow:hidden;position:relative}.p-menu .p-menuitem-text{line-height:1}}\n"],
    encapsulation: 2,
    data: {
      animation: [trigger("overlayAnimation", [transition(":enter", [style({
        opacity: 0,
        transform: "scaleY(0.8)"
      }), animate("{{showTransitionParams}}")]), transition(":leave", [animate("{{hideTransitionParams}}", style({
        opacity: 0
      }))])])]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Menu, [{
    type: Component,
    args: [{
      selector: "p-menu",
      template: `
        <div
            #container
            [ngClass]="{ 'p-menu p-component': true, 'p-menu-overlay': popup }"
            [class]="styleClass"
            [ngStyle]="style"
            *ngIf="!popup || visible"
            (click)="onOverlayClick($event)"
            [@overlayAnimation]="{ value: 'visible', params: { showTransitionParams: showTransitionOptions, hideTransitionParams: hideTransitionOptions } }"
            [@.disabled]="popup !== true"
            (@overlayAnimation.start)="onOverlayAnimationStart($event)"
            (@overlayAnimation.done)="onOverlayAnimationEnd($event)"
            [attr.data-pc-name]="'menu'"
            [attr.id]="id"
        >
            <div *ngIf="startTemplate" class="p-menu-start" [attr.data-pc-section]="'start'">
                <ng-container *ngTemplateOutlet="startTemplate"></ng-container>
            </div>
            <ul
                #list
                class="p-menu-list p-reset"
                role="menu"
                [attr.id]="id + '_list'"
                [attr.tabindex]="getTabIndexValue()"
                [attr.data-pc-section]="'menu'"
                [attr.aria-activedescendant]="activedescendant()"
                [attr.aria-label]="ariaLabel"
                [attr.aria-labelledBy]="ariaLabelledBy"
                (focus)="onListFocus($event)"
                (blur)="onListBlur($event)"
                (keydown)="onListKeyDown($event)"
            >
                <ng-template ngFor let-submenu let-i="index" [ngForOf]="model" *ngIf="hasSubMenu()">
                    <li class="p-menuitem-separator" *ngIf="submenu.separator" [ngClass]="{ 'p-hidden': submenu.visible === false }" role="separator"></li>
                    <li
                        class="p-submenu-header"
                        [attr.data-automationid]="submenu.automationId"
                        *ngIf="!submenu.separator"
                        [ngClass]="{ 'p-hidden': submenu.visible === false, flex: submenu.visible }"
                        pTooltip
                        [tooltipOptions]="submenu.tooltipOptions"
                        role="none"
                        [attr.id]="menuitemId(submenu, id, i)"
                    >
                        <ng-container *ngIf="!submenuHeaderTemplate">
                            <span *ngIf="submenu.escape !== false; else htmlSubmenuLabel">{{ submenu.label }}</span>
                            <ng-template #htmlSubmenuLabel><span [innerHTML]="submenu.label | safeHtml"></span></ng-template>
                        </ng-container>
                        <ng-container *ngTemplateOutlet="submenuHeaderTemplate; context: { $implicit: submenu }"></ng-container>
                    </li>
                    <ng-template ngFor let-item let-j="index" [ngForOf]="submenu.items">
                        <li class="p-menuitem-separator" *ngIf="item.separator" [ngClass]="{ 'p-hidden': item.visible === false || submenu.visible === false }" role="separator"></li>
                        <li
                            class="p-menuitem"
                            *ngIf="!item.separator"
                            [pMenuItemContent]="item"
                            [itemTemplate]="itemTemplate"
                            [ngClass]="{ 'p-hidden': item.visible === false || submenu.visible === false, 'p-focus': focusedOptionId() && menuitemId(item, id, i, j) === focusedOptionId(), 'p-disabled': disabled(item.disabled) }"
                            [ngStyle]="item.style"
                            [class]="item.styleClass"
                            (onMenuItemClick)="itemClick($event, menuitemId(item, id, i, j))"
                            pTooltip
                            [tooltipOptions]="item.tooltipOptions"
                            role="menuitem"
                            [attr.data-pc-section]="'menuitem'"
                            [attr.aria-label]="label(item.label)"
                            [attr.data-p-focused]="isItemFocused(menuitemId(item, id, i, j))"
                            [attr.data-p-disabled]="disabled(item.disabled)"
                            [attr.aria-disabled]="disabled(item.disabled)"
                            [attr.id]="menuitemId(item, id, i, j)"
                        ></li>
                    </ng-template>
                </ng-template>
                <ng-template ngFor let-item let-i="index" [ngForOf]="model" *ngIf="!hasSubMenu()">
                    <li class="p-menuitem-separator" *ngIf="item.separator" [ngClass]="{ 'p-hidden': item.visible === false }" role="separator"></li>
                    <li
                        class="p-menuitem"
                        *ngIf="!item.separator"
                        [pMenuItemContent]="item"
                        [itemTemplate]="itemTemplate"
                        [ngClass]="{ 'p-hidden': item.visible === false, 'p-focus': focusedOptionId() && menuitemId(item, id, i, j) === focusedOptionId(), 'p-disabled': disabled(item.disabled) }"
                        [ngStyle]="item.style"
                        [class]="item.styleClass"
                        (onMenuItemClick)="itemClick($event, menuitemId(item, id, i))"
                        pTooltip
                        [tooltipOptions]="item.tooltipOptions"
                        role="menuitem"
                        [attr.data-pc-section]="'menuitem'"
                        [attr.aria-label]="label(item.label)"
                        [attr.data-p-focused]="isItemFocused(menuitemId(item, id, i))"
                        [attr.data-p-disabled]="disabled(item.disabled)"
                        [attr.aria-disabled]="disabled(item.disabled)"
                        [attr.id]="menuitemId(item, id, i)"
                    ></li>
                </ng-template>
            </ul>
            <div *ngIf="endTemplate" class="p-menu-end" [attr.data-pc-section]="'end'">
                <ng-container *ngTemplateOutlet="endTemplate"></ng-container>
            </div>
        </div>
    `,
      animations: [trigger("overlayAnimation", [transition(":enter", [style({
        opacity: 0,
        transform: "scaleY(0.8)"
      }), animate("{{showTransitionParams}}")]), transition(":leave", [animate("{{hideTransitionParams}}", style({
        opacity: 0
      }))])])],
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation$1.None,
      host: {
        class: "p-element"
      },
      styles: ["@layer primeng{.p-menu-overlay{position:absolute;top:0;left:0}.p-menu ul{margin:0;padding:0;list-style:none}.p-menu .p-submenu-header{align-items:center}.p-menu .p-menuitem-link{cursor:pointer;display:flex;align-items:center;text-decoration:none;overflow:hidden;position:relative}.p-menu .p-menuitem-text{line-height:1}}\n"]
    }]
  }], () => [{
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [PLATFORM_ID]
    }]
  }, {
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: ChangeDetectorRef
  }, {
    type: PrimeNGConfig
  }, {
    type: OverlayService
  }], {
    model: [{
      type: Input
    }],
    popup: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    style: [{
      type: Input
    }],
    styleClass: [{
      type: Input
    }],
    appendTo: [{
      type: Input
    }],
    autoZIndex: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    baseZIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    showTransitionOptions: [{
      type: Input
    }],
    hideTransitionOptions: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input
    }],
    ariaLabelledBy: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    tabindex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    onShow: [{
      type: Output
    }],
    onHide: [{
      type: Output
    }],
    onBlur: [{
      type: Output
    }],
    onFocus: [{
      type: Output
    }],
    listViewChild: [{
      type: ViewChild,
      args: ["list"]
    }],
    containerViewChild: [{
      type: ViewChild,
      args: ["container"]
    }],
    templates: [{
      type: ContentChildren,
      args: [PrimeTemplate]
    }]
  });
})();
var MenuModule = class _MenuModule {
  static \u0275fac = function MenuModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MenuModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [CommonModule, RouterModule, RippleModule, TooltipModule, SharedModule, RouterModule, TooltipModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, RouterModule, RippleModule, TooltipModule, SharedModule],
      exports: [Menu, RouterModule, TooltipModule, SharedModule],
      declarations: [Menu, MenuItemContent, SafeHtmlPipe]
    }]
  }], null, null);
})();
var _c02 = ["*"];
var _c12 = () => ({
  "width": "100%"
});
var _c22 = () => [];
function FilterSectionComponent_button_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r1.activeFilterCount(), ")");
  }
}
function FilterSectionComponent_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function FilterSectionComponent_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleToggleCollapse());
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "span", 7);
    \u0275\u0275text(3, " Filters ");
    \u0275\u0275template(4, FilterSectionComponent_button_1_span_4_Template, 2, 1, "span", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-expanded", !ctx_r1.isCollapsed())("aria-label", ctx_r1.isCollapsed() ? "Show filters" : "Hide filters");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.isCollapsed() ? "pi pi-chevron-down" : "pi pi-chevron-up");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.showFilterCount && ctx_r1.activeFilterCount() > 0);
  }
}
function FilterSectionComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275element(2, "i", 12);
    \u0275\u0275elementStart(3, "input", 13);
    \u0275\u0275listener("input", function FilterSectionComponent_div_3_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleSearchChange($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r1.searchIcon);
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", ctx_r1.searchPlaceholder)("value", ctx_r1.searchValue);
  }
}
function FilterSectionComponent_div_4_div_1_div_1_label_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("for", filter_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(filter_r5.label);
  }
}
function FilterSectionComponent_div_4_div_1_div_1_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 26);
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(filter_r5.icon);
  }
}
function FilterSectionComponent_div_4_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275template(1, FilterSectionComponent_div_4_div_1_div_1_label_1_Template, 2, 2, "label", 21);
    \u0275\u0275elementStart(2, "div", 22);
    \u0275\u0275template(3, FilterSectionComponent_div_4_div_1_div_1_i_3_Template, 1, 2, "i", 23);
    \u0275\u0275elementStart(4, "input", 24);
    \u0275\u0275listener("input", function FilterSectionComponent_div_4_div_1_div_1_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const filter_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleFilterChange(filter_r5.id, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("filter-section__input-wrapper--icon", filter_r5.icon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.icon);
    \u0275\u0275advance();
    \u0275\u0275property("id", filter_r5.id)("placeholder", filter_r5.placeholder || "")("value", filter_r5.value || "")("disabled", filter_r5.disabled || false);
  }
}
function FilterSectionComponent_div_4_div_1_div_2_label_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("for", filter_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(filter_r5.label);
  }
}
function FilterSectionComponent_div_4_div_1_div_2_p_dropdown_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-dropdown", 30);
    \u0275\u0275twoWayListener("ngModelChange", function FilterSectionComponent_div_4_div_1_div_2_p_dropdown_2_Template_p_dropdown_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const filter_r5 = \u0275\u0275nextContext(2).$implicit;
      \u0275\u0275twoWayBindingSet(filter_r5.value, $event) || (filter_r5.value = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function FilterSectionComponent_div_4_div_1_div_2_p_dropdown_2_Template_p_dropdown_onChange_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const filter_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleDropdownChange(filter_r5.id, $event.value));
    })("click", function FilterSectionComponent_div_4_div_1_div_2_p_dropdown_2_Template_p_dropdown_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.preventRowSelection($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(10, _c12));
    \u0275\u0275property("id", filter_r5.id)("options", filter_r5.options || \u0275\u0275pureFunction0(11, _c22));
    \u0275\u0275twoWayProperty("ngModel", filter_r5.value);
    \u0275\u0275property("placeholder", filter_r5.placeholder || "Select...")("showClear", filter_r5.showClear || false)("filter", filter_r5.showFilter || false)("disabled", filter_r5.disabled || false)("styleClass", ctx_r1.getRiskClass(filter_r5.value) + " custom-premium-dropdown w-100");
  }
}
function FilterSectionComponent_div_4_div_1_div_2_p_multiSelect_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-multiSelect", 30);
    \u0275\u0275twoWayListener("ngModelChange", function FilterSectionComponent_div_4_div_1_div_2_p_multiSelect_3_Template_p_multiSelect_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const filter_r5 = \u0275\u0275nextContext(2).$implicit;
      \u0275\u0275twoWayBindingSet(filter_r5.value, $event) || (filter_r5.value = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function FilterSectionComponent_div_4_div_1_div_2_p_multiSelect_3_Template_p_multiSelect_onChange_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const filter_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleDropdownChange(filter_r5.id, $event.value));
    })("click", function FilterSectionComponent_div_4_div_1_div_2_p_multiSelect_3_Template_p_multiSelect_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.preventRowSelection($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(10, _c12));
    \u0275\u0275property("id", filter_r5.id)("options", filter_r5.options || \u0275\u0275pureFunction0(11, _c22));
    \u0275\u0275twoWayProperty("ngModel", filter_r5.value);
    \u0275\u0275property("placeholder", filter_r5.placeholder || "Select...")("showClear", filter_r5.showClear || false)("filter", filter_r5.showFilter || false)("disabled", filter_r5.disabled || false)("styleClass", "custom-premium-dropdown w-100");
  }
}
function FilterSectionComponent_div_4_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275template(1, FilterSectionComponent_div_4_div_1_div_2_label_1_Template, 2, 2, "label", 27)(2, FilterSectionComponent_div_4_div_1_div_2_p_dropdown_2_Template, 1, 12, "p-dropdown", 28)(3, FilterSectionComponent_div_4_div_1_div_2_p_multiSelect_3_Template, 1, 12, "p-multiSelect", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !filter_r5.multiple);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.multiple);
  }
}
function FilterSectionComponent_div_4_div_1_div_3_label_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("for", filter_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(filter_r5.label);
  }
}
function FilterSectionComponent_div_4_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275template(1, FilterSectionComponent_div_4_div_1_div_3_label_1_Template, 2, 2, "label", 21);
    \u0275\u0275elementStart(2, "input", 31);
    \u0275\u0275listener("change", function FilterSectionComponent_div_4_div_1_div_3_Template_input_change_2_listener($event) {
      \u0275\u0275restoreView(_r8);
      const filter_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleFilterChange(filter_r5.id, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.label);
    \u0275\u0275advance();
    \u0275\u0275property("id", filter_r5.id)("value", filter_r5.value || "")("disabled", filter_r5.disabled || false);
  }
}
function FilterSectionComponent_div_4_div_1_div_4_i_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 37);
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classMap(filter_r5.icon);
  }
}
function FilterSectionComponent_div_4_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "input", 34);
    \u0275\u0275listener("change", function FilterSectionComponent_div_4_div_1_div_4_Template_input_change_2_listener($event) {
      \u0275\u0275restoreView(_r9);
      const filter_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleFilterChange(filter_r5.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 35);
    \u0275\u0275template(4, FilterSectionComponent_div_4_div_1_div_4_i_4_Template, 1, 2, "i", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const filter_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("id", filter_r5.id)("checked", filter_r5.value || false)("disabled", filter_r5.disabled || false);
    \u0275\u0275advance();
    \u0275\u0275property("for", filter_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", filter_r5.label, " ");
  }
}
function FilterSectionComponent_div_4_div_1_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275projection(1, 0, ["[select]", "'[filter-' + filter.id + ']'"]);
    \u0275\u0275elementEnd();
  }
}
function FilterSectionComponent_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275template(1, FilterSectionComponent_div_4_div_1_div_1_Template, 5, 8, "div", 17)(2, FilterSectionComponent_div_4_div_1_div_2_Template, 4, 3, "div", 17)(3, FilterSectionComponent_div_4_div_1_div_3_Template, 3, 4, "div", 17)(4, FilterSectionComponent_div_4_div_1_div_4_Template, 6, 6, "div", 18)(5, FilterSectionComponent_div_4_div_1_div_5_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r5 = ctx.$implicit;
    \u0275\u0275classMap(filter_r5.customClass || "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.type === "text");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.type === "dropdown");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.type === "date");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.type === "checkbox");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", filter_r5.type === "custom");
  }
}
function FilterSectionComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275template(1, FilterSectionComponent_div_4_div_1_Template, 6, 7, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngStyle", ctx_r1.gridStyle());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filters)("ngForTrackBy", ctx_r1.trackByFilterId);
  }
}
function FilterSectionComponent_div_5_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function FilterSectionComponent_div_5_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleClearFilters());
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.activeFilterCount() === 0);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.clearButtonIcon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.clearButtonLabel);
  }
}
function FilterSectionComponent_div_5_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.activeFilterCount(), " ", ctx_r1.activeFilterCount() === 1 ? "filter" : "filters", " active ");
  }
}
function FilterSectionComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, FilterSectionComponent_div_5_button_1_Template, 4, 4, "button", 40)(2, FilterSectionComponent_div_5_div_2_Template, 2, 2, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showClearButton);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showFilterCount && ctx_r1.activeFilterCount() > 0);
  }
}
function UiPaginationComponent_div_1_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r3 = ctx.$implicit;
    \u0275\u0275property("value", option_r3.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", option_r3.label, " ");
  }
}
function UiPaginationComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "label", 12);
    \u0275\u0275text(2, "Items per page:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 13);
    \u0275\u0275listener("change", function UiPaginationComponent_div_1_Template_select_change_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changeItemsPerPage(+$event.target.value));
    });
    \u0275\u0275template(4, UiPaginationComponent_div_1_option_4_Template, 2, 2, "option", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.itemsPerPageSignal())("disabled", ctx_r1.disabledSignal());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.itemsPerPageOptionsSignal());
  }
}
function UiPaginationComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.totalCountText(), " ");
  }
}
function UiPaginationComponent_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function UiPaginationComponent_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToFirstPage());
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isFirstPage() || ctx_r1.disabledSignal());
  }
}
function UiPaginationComponent_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Previous");
    \u0275\u0275elementEnd();
  }
}
function UiPaginationComponent_div_8_ng_container_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementEnd();
  }
}
function UiPaginationComponent_div_8_ng_container_1_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function UiPaginationComponent_div_8_ng_container_1_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const page_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToPage(page_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.isCurrentPage(page_r6));
    \u0275\u0275property("disabled", ctx_r1.disabledSignal());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r6, " ");
  }
}
function UiPaginationComponent_div_8_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, UiPaginationComponent_div_8_ng_container_1_span_1_Template, 2, 0, "span", 20)(2, UiPaginationComponent_div_8_ng_container_1_button_2_Template, 2, 4, "button", 21);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const page_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isEllipsis(page_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isEllipsis(page_r6));
  }
}
function UiPaginationComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, UiPaginationComponent_div_8_ng_container_1_Template, 3, 2, "ng-container", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.pageNumbers());
  }
}
function UiPaginationComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.currentPageSignal(), " / ", ctx_r1.totalPages(), " ");
  }
}
function UiPaginationComponent_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Next");
    \u0275\u0275elementEnd();
  }
}
function UiPaginationComponent_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function UiPaginationComponent_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToLastPage());
    });
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isLastPage() || ctx_r1.disabledSignal());
  }
}
var FilterSectionComponent = class _FilterSectionComponent {
  _filters = [];
  _filtersSignal = signal([]);
  set filters(value) {
    this._filters = value;
    this._filtersSignal.set([...value]);
  }
  get filters() {
    return this._filters;
  }
  showSearch = false;
  searchPlaceholder = "Search...";
  searchIcon = "pi pi-search";
  _searchValue = "";
  _searchValueSignal = signal("");
  set searchValue(value) {
    this._searchValue = value;
    this._searchValueSignal.set(value);
  }
  get searchValue() {
    return this._searchValue;
  }
  showClearButton = true;
  clearButtonLabel = "Clear All Filters";
  clearButtonIcon = "pi pi-filter-slash";
  collapsibleOnMobile = true;
  collapsible = false;
  defaultCollapsed = false;
  _loading = signal(false);
  set loading(value) {
    this._loading.set(value);
  }
  get loading() {
    return this._loading();
  }
  gridColumns = "auto";
  minColumnWidth = "200px";
  customClass = "";
  showFilterCount = true;
  filterChange = new EventEmitter();
  searchChange = new EventEmitter();
  clearFilters = new EventEmitter();
  toggleCollapse = new EventEmitter();
  _isCollapsed = signal(this.defaultCollapsed);
  isCollapsed = computed(() => this._isCollapsed());
  activeFilterCount = computed(() => {
    let count = 0;
    const searchValue = this._searchValueSignal();
    if (this.showSearch && searchValue.trim()) count++;
    const filters = this._filtersSignal();
    filters.forEach((filter) => {
      if (this.hasFilterValue(filter)) count++;
    });
    return count;
  });
  containerClasses = computed(() => {
    const classes = ["filter-section"];
    if (this.customClass) classes.push(this.customClass);
    if (this.collapsible) classes.push("filter-section--collapsible");
    if (this.isCollapsed() && (this.collapsibleOnMobile || this.collapsible)) classes.push("filter-section--collapsed");
    if (this._loading()) classes.push("filter-section--loading");
    return classes.join(" ");
  });
  gridStyle = computed(() => {
    if (this.gridColumns === "auto") {
      return {
        "grid-template-columns": `repeat(auto-fit, minmax(${this.minColumnWidth}, 1fr))`
      };
    }
    return {
      "grid-template-columns": `repeat(${this.gridColumns}, 1fr)`
    };
  });
  handleSearchChange(event) {
    const value = event.target.value;
    this.searchChange.emit(value);
  }
  handleFilterChange(filterId, event) {
    const target = event.target;
    let value;
    if (target.type === "checkbox") value = target.checked;
    else value = target.value;
    this.filterChange.emit({
      filterId,
      value
    });
  }
  handleDropdownChange(filterId, value) {
    this.filterChange.emit({
      filterId,
      value
    });
  }
  getRiskClass(value) {
    if (!value) return "";
    const val = String(value).toLowerCase();
    if (val === "high" || val === "critical" || val === "p1") return "risk-high";
    if (val === "medium" || val === "p2") return "risk-medium";
    if (val === "low" || val === "p3") return "risk-low";
    return "";
  }
  preventRowSelection(event) {
    event.stopPropagation();
  }
  handleClearFilters() {
    this.clearFilters.emit();
  }
  handleToggleCollapse() {
    const newState = !this._isCollapsed();
    this._isCollapsed.set(newState);
    this.toggleCollapse.emit(newState);
  }
  hasFilterValue(filter) {
    if (filter.value === null || filter.value === void 0 || filter.value === "") return false;
    if (filter.type === "checkbox") return filter.value === true;
    if (Array.isArray(filter.value)) return filter.value.length > 0;
    return true;
  }
  trackByFilterId(index, filter) {
    return filter.id;
  }
  static \u0275fac = function FilterSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FilterSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _FilterSectionComponent,
    selectors: [["app-filter-section"]],
    inputs: {
      filters: "filters",
      showSearch: "showSearch",
      searchPlaceholder: "searchPlaceholder",
      searchIcon: "searchIcon",
      searchValue: "searchValue",
      showClearButton: "showClearButton",
      clearButtonLabel: "clearButtonLabel",
      clearButtonIcon: "clearButtonIcon",
      collapsibleOnMobile: "collapsibleOnMobile",
      collapsible: "collapsible",
      defaultCollapsed: "defaultCollapsed",
      loading: "loading",
      gridColumns: "gridColumns",
      minColumnWidth: "minColumnWidth",
      customClass: "customClass",
      showFilterCount: "showFilterCount"
    },
    outputs: {
      filterChange: "filterChange",
      searchChange: "searchChange",
      clearFilters: "clearFilters",
      toggleCollapse: "toggleCollapse"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    ngContentSelectors: _c02,
    decls: 6,
    vars: 9,
    consts: [["role", "search"], ["class", "filter-section__toggle", "type", "button", 3, "click", 4, "ngIf"], [1, "filter-section__content"], ["class", "filter-section__search", 4, "ngIf"], ["class", "filter-section__grid", 3, "ngStyle", 4, "ngIf"], ["class", "filter-section__actions", 4, "ngIf"], ["type", "button", 1, "filter-section__toggle", 3, "click"], [1, "filter-section__toggle-label"], ["class", "filter-section__count", 4, "ngIf"], [1, "filter-section__count"], [1, "filter-section__search"], [1, "filter-section__search-wrapper"], [1, "filter-section__search-icon"], ["type", "text", 1, "filter-section__search-input", 3, "input", "placeholder", "value"], [1, "filter-section__grid", 3, "ngStyle"], ["class", "filter-section__item", 3, "class", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "filter-section__item"], ["class", "filter-section__field", 4, "ngIf"], ["class", "filter-section__field filter-section__field--checkbox", 4, "ngIf"], ["class", "filter-section__field filter-section__field--custom", 4, "ngIf"], [1, "filter-section__field"], ["class", "filter-section__label", 3, "for", 4, "ngIf"], [1, "filter-section__input-wrapper"], ["class", "filter-section__input-icon", 3, "class", 4, "ngIf"], ["type", "text", 1, "filter-section__input", 3, "input", "id", "placeholder", "value", "disabled"], [1, "filter-section__label", 3, "for"], [1, "filter-section__input-icon"], ["class", "filter-section__label fw-bold mb-1 d-block", 3, "for", 4, "ngIf"], ["optionLabel", "label", "optionValue", "value", "appendTo", "body", 3, "id", "options", "ngModel", "placeholder", "showClear", "filter", "disabled", "styleClass", "style", "ngModelChange", "onChange", "click", 4, "ngIf"], [1, "filter-section__label", "fw-bold", "mb-1", "d-block", 3, "for"], ["optionLabel", "label", "optionValue", "value", "appendTo", "body", 3, "ngModelChange", "onChange", "click", "id", "options", "ngModel", "placeholder", "showClear", "filter", "disabled", "styleClass"], ["type", "date", 1, "filter-section__input", "filter-section__input--date", 3, "change", "id", "value", "disabled"], [1, "filter-section__field", "filter-section__field--checkbox"], [1, "filter-section__checkbox-wrapper"], ["type", "checkbox", 1, "filter-section__checkbox", 3, "change", "id", "checked", "disabled"], [1, "filter-section__checkbox-label", 3, "for"], ["class", "filter-section__checkbox-icon", 3, "class", 4, "ngIf"], [1, "filter-section__checkbox-icon"], [1, "filter-section__field", "filter-section__field--custom"], [1, "filter-section__actions"], ["type", "button", "class", "filter-section__clear-button", 3, "disabled", "click", 4, "ngIf"], ["class", "filter-section__count-badge", 4, "ngIf"], ["type", "button", 1, "filter-section__clear-button", 3, "click", "disabled"], [1, "filter-section__count-badge"]],
    template: function FilterSectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, FilterSectionComponent_button_1_Template, 5, 5, "button", 1);
        \u0275\u0275elementStart(2, "div", 2);
        \u0275\u0275template(3, FilterSectionComponent_div_3_Template, 4, 4, "div", 3)(4, FilterSectionComponent_div_4_Template, 2, 3, "div", 4)(5, FilterSectionComponent_div_5_Template, 3, 2, "div", 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.containerClasses());
        \u0275\u0275attribute("aria-label", "Filter section");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.collapsibleOnMobile || ctx.collapsible);
        \u0275\u0275advance();
        \u0275\u0275classProp("filter-section__content--collapsed", ctx.isCollapsed() && (ctx.collapsibleOnMobile || ctx.collapsible));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showSearch);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.filters.length > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showClearButton || ctx.activeFilterCount() > 0);
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, NgStyle, FormsModule, NgControlStatus, NgModel, DropdownModule, Dropdown, MultiSelectModule, MultiSelect],
    styles: ['.filter-section[_ngcontent-%COMP%]{position:relative;background:var(--surface-card, #ffffff);border-radius:8px;padding:16px;box-shadow:0 1px 3px #0000001a;margin-bottom:16px}.filter-section--collapsed[_ngcontent-%COMP%]   .filter-section__content[_ngcontent-%COMP%]{max-height:0;overflow:hidden;padding:0}.filter-section--loading[_ngcontent-%COMP%]{pointer-events:none;opacity:.6;position:relative}.filter-section--loading[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:0;background:#ffffff80;border-radius:8px;z-index:10;cursor:wait;pointer-events:auto}.filter-section__toggle[_ngcontent-%COMP%]{display:none;width:100%;padding:8px 16px;background:transparent;border:none;cursor:pointer;font-size:1rem;font-weight:600;color:var(--text-color, #111827);text-align:left;transition:.2s;border-radius:4px}.filter-section__toggle[_ngcontent-%COMP%]:hover{background:var(--surface-hover, #f3f4f6)}.filter-section__toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{margin-right:8px;color:var(--primary-color, #3b82f6)}@media (max-width: 768px){.filter-section__toggle[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:8px}}.filter-section--collapsible[_ngcontent-%COMP%]   .filter-section__toggle[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:8px}.filter-section__toggle-label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.filter-section__count[_ngcontent-%COMP%]{font-size:.875rem;font-weight:500;color:var(--primary-color, #3b82f6)}.filter-section__content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;transition:max-height .3s,padding .3s}.filter-section__search[_ngcontent-%COMP%]{margin-bottom:4px}.filter-section__search-wrapper[_ngcontent-%COMP%]{position:relative;display:flex;align-items:center}.filter-section__search-icon[_ngcontent-%COMP%]{position:absolute;left:16px;color:var(--text-secondary, #6b7280);font-size:1rem;pointer-events:none}.filter-section__search-input[_ngcontent-%COMP%]{width:100%;padding:8px 16px 8px 40px;height:42px;font-size:1rem;color:var(--text-color, #111827);background:var(--surface-ground, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:6px}.filter-section__search-input[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.filter-section__grid[_ngcontent-%COMP%]{display:grid;gap:16px;align-items:end}.filter-section__field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.filter-section__field--checkbox[_ngcontent-%COMP%]{flex-direction:row;align-items:center}.filter-section__label[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600;color:var(--text-color, #111827);margin-bottom:4px}.filter-section__input-wrapper[_ngcontent-%COMP%]{position:relative;display:flex;align-items:center}.filter-section__input-wrapper--icon[_ngcontent-%COMP%]   .filter-section__input[_ngcontent-%COMP%]{padding-left:40px}.filter-section__input-icon[_ngcontent-%COMP%]{position:absolute;left:16px;color:var(--text-secondary, #6b7280);font-size:1rem;pointer-events:none}.filter-section__input[_ngcontent-%COMP%]{width:100%;padding:16px;font-size:1rem;color:var(--text-color, #111827);background:var(--surface-ground, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:6px}.filter-section__input[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--primary-color, #3b82f6)}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect{width:100%!important;height:40px!important;background:#fff!important;border:1px solid #e2e8f0!important;border-radius:8px!important;transition:all .2s ease!important;display:flex!important;align-items:center!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown:not(.p-disabled):hover, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect:not(.p-disabled):hover{border-color:#cbd5e1!important;background:#f8fafc!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown:not(.p-disabled).p-focus, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect:not(.p-disabled).p-focus{border-color:var(--primary-color)!important;box-shadow:0 0 0 4px #2563eb1a!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-dropdown-label, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-multiselect-label, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-dropdown-label, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-multiselect-label{padding:0 12px!important;font-size:13px!important;line-height:38px!important;color:#475569!important;font-weight:500!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-dropdown-label.p-placeholder, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-multiselect-label.p-placeholder, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-dropdown-label.p-placeholder, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-multiselect-label.p-placeholder{color:#94a3b8!important;font-weight:400!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-dropdown-trigger, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown .p-multiselect-trigger, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-dropdown-trigger, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect .p-multiselect-trigger{width:32px!important;color:#64748b!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel{border-radius:8px!important;box-shadow:0 10px 15px -3px #0000001a!important;border:1px solid #f1f5f9!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-dropdown-items-wrapper, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-multiselect-items-wrapper, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-dropdown-items-wrapper, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-multiselect-items-wrapper{padding:6px!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item{margin:2px 0!important;padding:10px 12px!important;border-radius:6px!important;font-size:13px!important;color:#475569!important;transition:all .1s ease!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item:hover, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item:hover, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item:hover, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item:hover{background:#f1f5f9!important;color:#1e293b!important}.filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item.p-highlight, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item.p-highlight, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item.p-highlight, .filter-section[_ngcontent-%COMP%]     .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item.p-highlight{background:#eff6ff!important;color:#2563eb!important;font-weight:600!important}.filter-section__checkbox-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.filter-section__checkbox[_ngcontent-%COMP%]{width:20px;height:20px;accent-color:var(--primary-color, #3b82f6)}.filter-section__checkbox-label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-size:1rem;font-weight:500;cursor:pointer}.filter-section__actions[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:16px;border-top:1px solid var(--border-color, #e5e7eb);margin-top:4px}.filter-section__clear-button[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:8px 16px;font-size:.875rem;font-weight:600;color:var(--text-secondary, #6b7280);background:transparent;border:1px solid var(--border-color, #d1d5db);border-radius:6px;cursor:pointer}.filter-section__clear-button[_ngcontent-%COMP%]:hover:not(:disabled){color:#ef4444;border-color:#ef4444;background:#fee2e2}.filter-section__count-badge[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600;color:var(--primary-color, #3b82f6);padding:4px 16px;background:#eff6ff;border-radius:9999px}@media (max-width: 1199px){.filter-section__grid[_ngcontent-%COMP%]{grid-template-columns:repeat(auto-fit,minmax(180px,1fr))!important}}@media (max-width: 768px){.filter-section[_ngcontent-%COMP%]{padding:16px}.filter-section__grid[_ngcontent-%COMP%]{grid-template-columns:1fr!important;gap:8px}.filter-section__actions[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch}.filter-section__clear-button[_ngcontent-%COMP%]{width:100%;justify-content:center}.filter-section__count-badge[_ngcontent-%COMP%]{text-align:center}}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FilterSectionComponent, [{
    type: Component,
    args: [{
      selector: "app-filter-section",
      standalone: true,
      imports: [CommonModule, FormsModule, DropdownModule, MultiSelectModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div [class]="containerClasses()" role="search" [attr.aria-label]="'Filter section'">\r
    <button *ngIf="collapsibleOnMobile || collapsible" class="filter-section__toggle" type="button"\r
        [attr.aria-expanded]="!isCollapsed()" [attr.aria-label]="isCollapsed() ? 'Show filters' : 'Hide filters'"\r
        (click)="handleToggleCollapse()">\r
        <i [class]="isCollapsed() ? 'pi pi-chevron-down' : 'pi pi-chevron-up'"></i>\r
        <span class="filter-section__toggle-label">\r
            Filters\r
            <span *ngIf="showFilterCount && activeFilterCount() > 0" class="filter-section__count">({{\r
                activeFilterCount() }})</span>\r
        </span>\r
    </button>\r
\r
    <div class="filter-section__content"\r
        [class.filter-section__content--collapsed]="isCollapsed() && (collapsibleOnMobile || collapsible)">\r
        <div *ngIf="showSearch" class="filter-section__search">\r
            <div class="filter-section__search-wrapper">\r
                <i [class]="searchIcon" class="filter-section__search-icon"></i>\r
                <input type="text" class="filter-section__search-input" [placeholder]="searchPlaceholder"\r
                    [value]="searchValue" (input)="handleSearchChange($event)" />\r
            </div>\r
        </div>\r
\r
        <div *ngIf="filters.length > 0" class="filter-section__grid" [ngStyle]="gridStyle()">\r
            <div *ngFor="let filter of filters; trackBy: trackByFilterId" class="filter-section__item"\r
                [class]="filter.customClass || ''">\r
\r
                <div *ngIf="filter.type === 'text'" class="filter-section__field">\r
                    <label *ngIf="filter.label" [for]="filter.id" class="filter-section__label">{{ filter.label\r
                        }}</label>\r
                    <div class="filter-section__input-wrapper"\r
                        [class.filter-section__input-wrapper--icon]="filter.icon">\r
                        <i *ngIf="filter.icon" [class]="filter.icon" class="filter-section__input-icon"></i>\r
                        <input type="text" [id]="filter.id" class="filter-section__input"\r
                            [placeholder]="filter.placeholder || ''" [value]="filter.value || ''"\r
                            [disabled]="filter.disabled || false" (input)="handleFilterChange(filter.id, $event)" />\r
                    </div>\r
                </div>\r
\r
                <div *ngIf="filter.type === 'dropdown'" class="filter-section__field">\r
                    <label *ngIf="filter.label" [for]="filter.id" class="filter-section__label fw-bold mb-1 d-block">{{\r
                        filter.label }}</label>\r
\r
                    <p-dropdown *ngIf="!filter.multiple" [id]="filter.id" [options]="filter.options || []"\r
                        optionLabel="label" optionValue="value" [(ngModel)]="filter.value"\r
                        (onChange)="handleDropdownChange(filter.id, $event.value)"\r
                        [placeholder]="filter.placeholder || 'Select...'" [showClear]="filter.showClear || false"\r
                        [filter]="filter.showFilter || false" [disabled]="filter.disabled || false"\r
                        [styleClass]="getRiskClass(filter.value) + ' custom-premium-dropdown w-100'"\r
                        [style]="{'width':'100%'}" appendTo="body" (click)="preventRowSelection($event)">\r
                    </p-dropdown>\r
\r
                    <p-multiSelect *ngIf="filter.multiple" [id]="filter.id" [options]="filter.options || []"\r
                        optionLabel="label" optionValue="value" [(ngModel)]="filter.value"\r
                        (onChange)="handleDropdownChange(filter.id, $event.value)"\r
                        [placeholder]="filter.placeholder || 'Select...'" [showClear]="filter.showClear || false"\r
                        [filter]="filter.showFilter || false" [disabled]="filter.disabled || false"\r
                        [styleClass]="'custom-premium-dropdown w-100'" [style]="{'width':'100%'}" appendTo="body"\r
                        (click)="preventRowSelection($event)">\r
                    </p-multiSelect>\r
                </div>\r
\r
                <div *ngIf="filter.type === 'date'" class="filter-section__field">\r
                    <label *ngIf="filter.label" [for]="filter.id" class="filter-section__label">{{ filter.label\r
                        }}</label>\r
                    <input type="date" [id]="filter.id" class="filter-section__input filter-section__input--date"\r
                        [value]="filter.value || ''" [disabled]="filter.disabled || false"\r
                        (change)="handleFilterChange(filter.id, $event)" />\r
                </div>\r
\r
                <div *ngIf="filter.type === 'checkbox'" class="filter-section__field filter-section__field--checkbox">\r
                    <div class="filter-section__checkbox-wrapper">\r
                        <input type="checkbox" [id]="filter.id" class="filter-section__checkbox"\r
                            [checked]="filter.value || false" [disabled]="filter.disabled || false"\r
                            (change)="handleFilterChange(filter.id, $event)" />\r
                        <label [for]="filter.id" class="filter-section__checkbox-label">\r
                            <i *ngIf="filter.icon" [class]="filter.icon" class="filter-section__checkbox-icon"></i>\r
                            {{ filter.label }}\r
                        </label>\r
                    </div>\r
                </div>\r
\r
                <div *ngIf="filter.type === 'custom'" class="filter-section__field filter-section__field--custom">\r
                    <ng-content [select]="'[filter-' + filter.id + ']'"></ng-content>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <div *ngIf="showClearButton || activeFilterCount() > 0" class="filter-section__actions">\r
            <button *ngIf="showClearButton" type="button" class="filter-section__clear-button"\r
                [disabled]="activeFilterCount() === 0" (click)="handleClearFilters()">\r
                <i [class]="clearButtonIcon"></i>\r
                <span>{{ clearButtonLabel }}</span>\r
            </button>\r
            <div *ngIf="showFilterCount && activeFilterCount() > 0" class="filter-section__count-badge">\r
                {{ activeFilterCount() }} {{ activeFilterCount() === 1 ? 'filter' : 'filters' }} active\r
            </div>\r
        </div>\r
    </div>\r
</div>`,
      styles: ['.filter-section{position:relative;background:var(--surface-card, #ffffff);border-radius:8px;padding:16px;box-shadow:0 1px 3px #0000001a;margin-bottom:16px}.filter-section--collapsed .filter-section__content{max-height:0;overflow:hidden;padding:0}.filter-section--loading{pointer-events:none;opacity:.6;position:relative}.filter-section--loading:after{content:"";position:absolute;inset:0;background:#ffffff80;border-radius:8px;z-index:10;cursor:wait;pointer-events:auto}.filter-section__toggle{display:none;width:100%;padding:8px 16px;background:transparent;border:none;cursor:pointer;font-size:1rem;font-weight:600;color:var(--text-color, #111827);text-align:left;transition:.2s;border-radius:4px}.filter-section__toggle:hover{background:var(--surface-hover, #f3f4f6)}.filter-section__toggle i{margin-right:8px;color:var(--primary-color, #3b82f6)}@media (max-width: 768px){.filter-section__toggle{display:flex;align-items:center;margin-bottom:8px}}.filter-section--collapsible .filter-section__toggle{display:flex;align-items:center;margin-bottom:8px}.filter-section__toggle-label{display:flex;align-items:center;gap:4px}.filter-section__count{font-size:.875rem;font-weight:500;color:var(--primary-color, #3b82f6)}.filter-section__content{display:flex;flex-direction:column;gap:8px;transition:max-height .3s,padding .3s}.filter-section__search{margin-bottom:4px}.filter-section__search-wrapper{position:relative;display:flex;align-items:center}.filter-section__search-icon{position:absolute;left:16px;color:var(--text-secondary, #6b7280);font-size:1rem;pointer-events:none}.filter-section__search-input{width:100%;padding:8px 16px 8px 40px;height:42px;font-size:1rem;color:var(--text-color, #111827);background:var(--surface-ground, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:6px}.filter-section__search-input:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.filter-section__grid{display:grid;gap:16px;align-items:end}.filter-section__field{display:flex;flex-direction:column;gap:4px}.filter-section__field--checkbox{flex-direction:row;align-items:center}.filter-section__label{font-size:.875rem;font-weight:600;color:var(--text-color, #111827);margin-bottom:4px}.filter-section__input-wrapper{position:relative;display:flex;align-items:center}.filter-section__input-wrapper--icon .filter-section__input{padding-left:40px}.filter-section__input-icon{position:absolute;left:16px;color:var(--text-secondary, #6b7280);font-size:1rem;pointer-events:none}.filter-section__input{width:100%;padding:16px;font-size:1rem;color:var(--text-color, #111827);background:var(--surface-ground, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:6px}.filter-section__input:focus{outline:none;border-color:var(--primary-color, #3b82f6)}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect{width:100%!important;height:40px!important;background:#fff!important;border:1px solid #e2e8f0!important;border-radius:8px!important;transition:all .2s ease!important;display:flex!important;align-items:center!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown:not(.p-disabled):hover,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect:not(.p-disabled):hover{border-color:#cbd5e1!important;background:#f8fafc!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown:not(.p-disabled).p-focus,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect:not(.p-disabled).p-focus{border-color:var(--primary-color)!important;box-shadow:0 0 0 4px #2563eb1a!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-dropdown-label,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-multiselect-label,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-dropdown-label,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-multiselect-label{padding:0 12px!important;font-size:13px!important;line-height:38px!important;color:#475569!important;font-weight:500!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-dropdown-label.p-placeholder,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-multiselect-label.p-placeholder,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-dropdown-label.p-placeholder,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-multiselect-label.p-placeholder{color:#94a3b8!important;font-weight:400!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-dropdown-trigger,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown .p-multiselect-trigger,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-dropdown-trigger,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect .p-multiselect-trigger{width:32px!important;color:#64748b!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel{border-radius:8px!important;box-shadow:0 10px 15px -3px #0000001a!important;border:1px solid #f1f5f9!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-dropdown-items-wrapper,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-multiselect-items-wrapper,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-dropdown-items-wrapper,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-multiselect-items-wrapper{padding:6px!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item{margin:2px 0!important;padding:10px 12px!important;border-radius:6px!important;font-size:13px!important;color:#475569!important;transition:all .1s ease!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item:hover,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item:hover,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item:hover,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item:hover{background:#f1f5f9!important;color:#1e293b!important}.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-dropdown-item.p-highlight,.filter-section ::ng-deep .custom-premium-dropdown.p-dropdown-panel .p-multiselect-item.p-highlight,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-dropdown-item.p-highlight,.filter-section ::ng-deep .custom-premium-dropdown.p-multiselect-panel .p-multiselect-item.p-highlight{background:#eff6ff!important;color:#2563eb!important;font-weight:600!important}.filter-section__checkbox-wrapper{display:flex;align-items:center;gap:8px}.filter-section__checkbox{width:20px;height:20px;accent-color:var(--primary-color, #3b82f6)}.filter-section__checkbox-label{display:flex;align-items:center;gap:4px;font-size:1rem;font-weight:500;cursor:pointer}.filter-section__actions{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:16px;border-top:1px solid var(--border-color, #e5e7eb);margin-top:4px}.filter-section__clear-button{display:flex;align-items:center;gap:8px;padding:8px 16px;font-size:.875rem;font-weight:600;color:var(--text-secondary, #6b7280);background:transparent;border:1px solid var(--border-color, #d1d5db);border-radius:6px;cursor:pointer}.filter-section__clear-button:hover:not(:disabled){color:#ef4444;border-color:#ef4444;background:#fee2e2}.filter-section__count-badge{font-size:.875rem;font-weight:600;color:var(--primary-color, #3b82f6);padding:4px 16px;background:#eff6ff;border-radius:9999px}@media (max-width: 1199px){.filter-section__grid{grid-template-columns:repeat(auto-fit,minmax(180px,1fr))!important}}@media (max-width: 768px){.filter-section{padding:16px}.filter-section__grid{grid-template-columns:1fr!important;gap:8px}.filter-section__actions{flex-direction:column;align-items:stretch}.filter-section__clear-button{width:100%;justify-content:center}.filter-section__count-badge{text-align:center}}\n']
    }]
  }], null, {
    filters: [{
      type: Input
    }],
    showSearch: [{
      type: Input
    }],
    searchPlaceholder: [{
      type: Input
    }],
    searchIcon: [{
      type: Input
    }],
    searchValue: [{
      type: Input
    }],
    showClearButton: [{
      type: Input
    }],
    clearButtonLabel: [{
      type: Input
    }],
    clearButtonIcon: [{
      type: Input
    }],
    collapsibleOnMobile: [{
      type: Input
    }],
    collapsible: [{
      type: Input
    }],
    defaultCollapsed: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    gridColumns: [{
      type: Input
    }],
    minColumnWidth: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    showFilterCount: [{
      type: Input
    }],
    filterChange: [{
      type: Output
    }],
    searchChange: [{
      type: Output
    }],
    clearFilters: [{
      type: Output
    }],
    toggleCollapse: [{
      type: Output
    }]
  });
})();
var UiPaginationComponent = class _UiPaginationComponent {
  currentPage = 1;
  totalItems = 0;
  itemsPerPage = 10;
  pageWindowSize = 5;
  showFirstLast = true;
  showItemsPerPage = true;
  showTotalCount = true;
  itemsPerPageOptions = [{
    label: "10",
    value: 10
  }, {
    label: "25",
    value: 25
  }, {
    label: "50",
    value: 50
  }, {
    label: "100",
    value: 100
  }];
  compactMode = false;
  disabled = false;
  pageChange = new EventEmitter();
  itemsPerPageChange = new EventEmitter();
  currentPageSignal = signal(1);
  totalItemsSignal = signal(0);
  itemsPerPageSignal = signal(10);
  itemsPerPageOptionsSignal = signal([]);
  disabledSignal = signal(false);
  isMobileViewport = signal(false);
  resizeListener = null;
  effectiveCompactMode = computed(() => this.compactMode || this.isMobileViewport());
  totalPages = computed(() => {
    const total = this.totalItemsSignal();
    const perPage = this.itemsPerPageSignal();
    return perPage > 0 ? Math.ceil(total / perPage) : 0;
  });
  isFirstPage = computed(() => this.currentPageSignal() === 1);
  isLastPage = computed(() => this.currentPageSignal() >= this.totalPages());
  startItem = computed(() => {
    const current = this.currentPageSignal();
    const perPage = this.itemsPerPageSignal();
    return this.totalItemsSignal() === 0 ? 0 : (current - 1) * perPage + 1;
  });
  endItem = computed(() => {
    const current = this.currentPageSignal();
    const perPage = this.itemsPerPageSignal();
    return Math.min(current * perPage, this.totalItemsSignal());
  });
  pageNumbers = computed(() => {
    const total = this.totalPages();
    const current = this.currentPageSignal();
    const windowSize = this.pageWindowSize;
    if (total <= windowSize + 2) return Array.from({
      length: total
    }, (_, i) => i + 1);
    const pages = [];
    const halfWindow = Math.floor(windowSize / 2);
    let startPage = Math.max(2, current - halfWindow);
    let endPage = Math.min(total - 1, current + halfWindow);
    if (current <= halfWindow + 1) endPage = Math.min(total - 1, windowSize);
    if (current >= total - halfWindow) startPage = Math.max(2, total - windowSize + 1);
    pages.push(1);
    if (startPage > 2) pages.push("...");
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    if (endPage < total - 1) pages.push("...");
    if (total > 1) pages.push(total);
    return pages;
  });
  totalCountText = computed(() => {
    const total = this.totalItemsSignal();
    if (total === 0) return "No items";
    return `Showing ${this.startItem()}-${this.endItem()} of ${total} items`;
  });
  ngOnInit() {
    this.itemsPerPageOptionsSignal.set(this.itemsPerPageOptions);
    this.checkViewport();
    if (typeof window !== "undefined") {
      this.resizeListener = () => this.checkViewport();
      window.addEventListener("resize", this.resizeListener);
    }
  }
  ngOnDestroy() {
    if (this.resizeListener && typeof window !== "undefined") window.removeEventListener("resize", this.resizeListener);
  }
  ngOnChanges(changes) {
    if (changes["currentPage"]) this.currentPageSignal.set(this.currentPage);
    if (changes["totalItems"]) this.totalItemsSignal.set(this.totalItems);
    if (changes["itemsPerPage"]) this.itemsPerPageSignal.set(this.itemsPerPage);
    if (changes["itemsPerPageOptions"]) this.itemsPerPageOptionsSignal.set(this.itemsPerPageOptions);
    if (changes["disabled"]) this.disabledSignal.set(this.disabled);
  }
  goToPage(page) {
    if (typeof page === "string" || this.disabledSignal()) return;
    const newPage = Math.max(1, Math.min(page, this.totalPages()));
    if (newPage !== this.currentPageSignal()) {
      this.currentPageSignal.set(newPage);
      this.emitPageChange();
    }
  }
  goToFirstPage() {
    this.goToPage(1);
  }
  goToLastPage() {
    this.goToPage(this.totalPages());
  }
  goToPreviousPage() {
    this.goToPage(this.currentPageSignal() - 1);
  }
  goToNextPage() {
    this.goToPage(this.currentPageSignal() + 1);
  }
  changeItemsPerPage(itemsPerPage) {
    if (this.disabledSignal()) return;
    this.itemsPerPageSignal.set(itemsPerPage);
    this.currentPageSignal.set(1);
    this.itemsPerPageChange.emit(itemsPerPage);
    this.emitPageChange();
  }
  isCurrentPage(page) {
    return page === this.currentPageSignal();
  }
  isEllipsis(page) {
    return page === "...";
  }
  emitPageChange() {
    this.pageChange.emit({
      page: this.currentPageSignal(),
      itemsPerPage: this.itemsPerPageSignal(),
      totalItems: this.totalItemsSignal()
    });
  }
  checkViewport() {
    if (typeof window !== "undefined") this.isMobileViewport.set(window.innerWidth < 768);
  }
  static \u0275fac = function UiPaginationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiPaginationComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiPaginationComponent,
    selectors: [["app-ui-pagination"]],
    inputs: {
      currentPage: "currentPage",
      totalItems: "totalItems",
      itemsPerPage: "itemsPerPage",
      pageWindowSize: "pageWindowSize",
      showFirstLast: "showFirstLast",
      showItemsPerPage: "showItemsPerPage",
      showTotalCount: "showTotalCount",
      itemsPerPageOptions: "itemsPerPageOptions",
      compactMode: "compactMode",
      disabled: "disabled"
    },
    outputs: {
      pageChange: "pageChange",
      itemsPerPageChange: "itemsPerPageChange"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 14,
    vars: 14,
    consts: [["role", "navigation", "aria-label", "Pagination", 1, "ui-pagination-container"], ["class", "ui-pagination-items-per-page", 4, "ngIf"], ["class", "ui-pagination-total-count", 4, "ngIf"], [1, "ui-pagination-controls"], ["type", "button", "class", "ui-pagination-button", 3, "disabled", "click", 4, "ngIf"], ["type", "button", 1, "ui-pagination-button", 3, "click", "disabled"], [1, "pi", "pi-chevron-left"], [4, "ngIf"], ["class", "ui-pagination-pages", 4, "ngIf"], ["class", "ui-pagination-current-page", 4, "ngIf"], [1, "pi", "pi-chevron-right"], [1, "ui-pagination-items-per-page"], [1, "ui-pagination-label"], [1, "ui-pagination-select", 3, "change", "value", "disabled"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "ui-pagination-total-count"], [1, "pi", "pi-angle-double-left"], [1, "ui-pagination-pages"], [4, "ngFor", "ngForOf"], ["class", "ui-pagination-ellipsis", 4, "ngIf"], ["type", "button", "class", "ui-pagination-button page-number", 3, "active", "disabled", "click", 4, "ngIf"], [1, "ui-pagination-ellipsis"], ["type", "button", 1, "ui-pagination-button", "page-number", 3, "click", "disabled"], [1, "ui-pagination-current-page"], [1, "pi", "pi-angle-double-right"]],
    template: function UiPaginationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0);
        \u0275\u0275template(1, UiPaginationComponent_div_1_Template, 5, 3, "div", 1)(2, UiPaginationComponent_div_2_Template, 2, 1, "div", 2);
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275template(4, UiPaginationComponent_button_4_Template, 2, 1, "button", 4);
        \u0275\u0275elementStart(5, "button", 5);
        \u0275\u0275listener("click", function UiPaginationComponent_Template_button_click_5_listener() {
          return ctx.goToPreviousPage();
        });
        \u0275\u0275element(6, "i", 6);
        \u0275\u0275template(7, UiPaginationComponent_span_7_Template, 2, 0, "span", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, UiPaginationComponent_div_8_Template, 2, 1, "div", 8)(9, UiPaginationComponent_div_9_Template, 2, 2, "div", 9);
        \u0275\u0275elementStart(10, "button", 5);
        \u0275\u0275listener("click", function UiPaginationComponent_Template_button_click_10_listener() {
          return ctx.goToNextPage();
        });
        \u0275\u0275template(11, UiPaginationComponent_span_11_Template, 2, 0, "span", 7);
        \u0275\u0275element(12, "i", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275template(13, UiPaginationComponent_button_13_Template, 2, 1, "button", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("compact", ctx.effectiveCompactMode())("disabled", ctx.disabledSignal());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showItemsPerPage && !ctx.effectiveCompactMode());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showTotalCount && !ctx.effectiveCompactMode());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.showFirstLast && !ctx.effectiveCompactMode());
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.isFirstPage() || ctx.disabledSignal());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.effectiveCompactMode());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.effectiveCompactMode());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.effectiveCompactMode());
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.isLastPage() || ctx.disabledSignal());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.effectiveCompactMode());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.showFirstLast && !ctx.effectiveCompactMode());
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf],
    styles: [".ui-pagination-container[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;background-color:var(--surface-card, #ffffff);border:1px solid var(--border-color, #e5e7eb);border-radius:8px}.ui-pagination-container.compact[_ngcontent-%COMP%]{flex-direction:column;gap:12px}.ui-pagination-container.disabled[_ngcontent-%COMP%]{opacity:.6;pointer-events:none}.ui-pagination-items-per-page[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.ui-pagination-items-per-page[_ngcontent-%COMP%]   .ui-pagination-label[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280)}.ui-pagination-items-per-page[_ngcontent-%COMP%]   .ui-pagination-select[_ngcontent-%COMP%]{padding:6px 12px;border:1px solid var(--border-color, #d1d5db);border-radius:4px;background-color:#fff;color:var(--text-primary, #111827);font-size:.875rem;cursor:pointer}.ui-pagination-items-per-page[_ngcontent-%COMP%]   .ui-pagination-select[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.ui-pagination-total-count[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280)}.ui-pagination-controls[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}@media (max-width: 768px){.ui-pagination-controls[_ngcontent-%COMP%]{width:100%;justify-content:center}}.ui-pagination-button[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:36px;padding:0 10px;gap:6px;background-color:#fff;border:1px solid var(--border-color, #d1d5db);border-radius:4px;color:var(--text-primary, #374151);font-size:.875rem;font-weight:500;cursor:pointer;transition:all .2s}.ui-pagination-button[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#f9fafb;border-color:#9ca3af}.ui-pagination-button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed;background-color:#f3f4f6}.ui-pagination-button.active[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6);color:#fff;border-color:var(--primary-color, #3b82f6)}.ui-pagination-button.page-number[_ngcontent-%COMP%]{padding:0}.ui-pagination-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.ui-pagination-pages[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.ui-pagination-ellipsis[_ngcontent-%COMP%]{padding:0 8px;color:#6b7280}.ui-pagination-current-page[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600;color:var(--text-primary, #111827);padding:0 12px}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiPaginationComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-pagination",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<nav class="ui-pagination-container" [class.compact]="effectiveCompactMode()" [class.disabled]="disabledSignal()"\r\n    role="navigation" aria-label="Pagination">\r\n    <div *ngIf="showItemsPerPage && !effectiveCompactMode()" class="ui-pagination-items-per-page">\r\n        <label class="ui-pagination-label">Items per page:</label>\r\n        <select class="ui-pagination-select" [value]="itemsPerPageSignal()" [disabled]="disabledSignal()"\r\n            (change)="changeItemsPerPage(+$any($event.target).value)">\r\n            <option *ngFor="let option of itemsPerPageOptionsSignal()" [value]="option.value">{{ option.label }}\r\n            </option>\r\n        </select>\r\n    </div>\r\n\r\n    <div *ngIf="showTotalCount && !effectiveCompactMode()" class="ui-pagination-total-count">{{ totalCountText() }}\r\n    </div>\r\n\r\n    <div class="ui-pagination-controls">\r\n        <button *ngIf="showFirstLast && !effectiveCompactMode()" type="button" class="ui-pagination-button"\r\n            [disabled]="isFirstPage() || disabledSignal()" (click)="goToFirstPage()">\r\n            <i class="pi pi-angle-double-left"></i>\r\n        </button>\r\n        <button type="button" class="ui-pagination-button" [disabled]="isFirstPage() || disabledSignal()"\r\n            (click)="goToPreviousPage()">\r\n            <i class="pi pi-chevron-left"></i> <span *ngIf="!effectiveCompactMode()">Previous</span>\r\n        </button>\r\n\r\n        <div *ngIf="!effectiveCompactMode()" class="ui-pagination-pages">\r\n            <ng-container *ngFor="let page of pageNumbers()">\r\n                <span *ngIf="isEllipsis(page)" class="ui-pagination-ellipsis">...</span>\r\n                <button *ngIf="!isEllipsis(page)" type="button" class="ui-pagination-button page-number"\r\n                    [class.active]="isCurrentPage(page)" [disabled]="disabledSignal()" (click)="goToPage(page)">\r\n                    {{ page }}\r\n                </button>\r\n            </ng-container>\r\n        </div>\r\n\r\n        <div *ngIf="effectiveCompactMode()" class="ui-pagination-current-page">\r\n            {{ currentPageSignal() }} / {{ totalPages() }}\r\n        </div>\r\n\r\n        <button type="button" class="ui-pagination-button" [disabled]="isLastPage() || disabledSignal()"\r\n            (click)="goToNextPage()">\r\n            <span *ngIf="!effectiveCompactMode()">Next</span> <i class="pi pi-chevron-right"></i>\r\n        </button>\r\n        <button *ngIf="showFirstLast && !effectiveCompactMode()" type="button" class="ui-pagination-button"\r\n            [disabled]="isLastPage() || disabledSignal()" (click)="goToLastPage()">\r\n            <i class="pi pi-angle-double-right"></i>\r\n        </button>\r\n    </div>\r\n</nav>',
      styles: [".ui-pagination-container{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;background-color:var(--surface-card, #ffffff);border:1px solid var(--border-color, #e5e7eb);border-radius:8px}.ui-pagination-container.compact{flex-direction:column;gap:12px}.ui-pagination-container.disabled{opacity:.6;pointer-events:none}.ui-pagination-items-per-page{display:flex;align-items:center;gap:8px}.ui-pagination-items-per-page .ui-pagination-label{font-size:.875rem;color:var(--text-secondary, #6b7280)}.ui-pagination-items-per-page .ui-pagination-select{padding:6px 12px;border:1px solid var(--border-color, #d1d5db);border-radius:4px;background-color:#fff;color:var(--text-primary, #111827);font-size:.875rem;cursor:pointer}.ui-pagination-items-per-page .ui-pagination-select:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.ui-pagination-total-count{font-size:.875rem;color:var(--text-secondary, #6b7280)}.ui-pagination-controls{display:flex;align-items:center;gap:4px}@media (max-width: 768px){.ui-pagination-controls{width:100%;justify-content:center}}.ui-pagination-button{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:36px;padding:0 10px;gap:6px;background-color:#fff;border:1px solid var(--border-color, #d1d5db);border-radius:4px;color:var(--text-primary, #374151);font-size:.875rem;font-weight:500;cursor:pointer;transition:all .2s}.ui-pagination-button:hover:not(:disabled){background-color:#f9fafb;border-color:#9ca3af}.ui-pagination-button:disabled{opacity:.5;cursor:not-allowed;background-color:#f3f4f6}.ui-pagination-button.active{background-color:var(--primary-color, #3b82f6);color:#fff;border-color:var(--primary-color, #3b82f6)}.ui-pagination-button.page-number{padding:0}.ui-pagination-button i{font-size:.875rem}.ui-pagination-pages{display:flex;align-items:center;gap:4px}.ui-pagination-ellipsis{padding:0 8px;color:#6b7280}.ui-pagination-current-page{font-size:.875rem;font-weight:600;color:var(--text-primary, #111827);padding:0 12px}\n"]
    }]
  }], null, {
    currentPage: [{
      type: Input
    }],
    totalItems: [{
      type: Input
    }],
    itemsPerPage: [{
      type: Input
    }],
    pageWindowSize: [{
      type: Input
    }],
    showFirstLast: [{
      type: Input
    }],
    showItemsPerPage: [{
      type: Input
    }],
    showTotalCount: [{
      type: Input
    }],
    itemsPerPageOptions: [{
      type: Input
    }],
    compactMode: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    pageChange: [{
      type: Output
    }],
    itemsPerPageChange: [{
      type: Output
    }]
  });
})();
var UiActionMenuComponent = class _UiActionMenuComponent {
  items = [];
  icon = "pi pi-ellipsis-v";
  buttonClass = "p-button-text p-button-rounded p-button-secondary";
  disabled = false;
  ariaLabel = "Actions menu";
  actionClick = new EventEmitter();
  get menuItems() {
    return this.items.filter((item) => item.visible !== false).map((item) => ({
      label: item.label,
      icon: item.icon,
      disabled: item.disabled,
      separator: item.separator,
      styleClass: item.styleClass,
      command: () => {
        if (item.command) item.command();
        this.actionClick.emit(item);
      }
    }));
  }
  static \u0275fac = function UiActionMenuComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiActionMenuComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiActionMenuComponent,
    selectors: [["app-ui-action-menu"]],
    inputs: {
      items: "items",
      icon: "icon",
      buttonClass: "buttonClass",
      disabled: "disabled",
      ariaLabel: "ariaLabel"
    },
    outputs: {
      actionClick: "actionClick"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 4,
    vars: 6,
    consts: [["menu", ""], ["tooltip", "Actions", "placement", "bottom", 1, "btn-icon", 3, "click", "disabled"], ["appendTo", "body", "styleClass", "ui-action-menu-dropdown", 3, "model", "popup"]],
    template: function UiActionMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 1);
        \u0275\u0275listener("click", function UiActionMenuComponent_Template_button_click_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          const menu_r2 = \u0275\u0275reference(3);
          return \u0275\u0275resetView(menu_r2.toggle($event));
        });
        \u0275\u0275element(1, "i");
        \u0275\u0275elementEnd();
        \u0275\u0275element(2, "p-menu", 2, 0);
      }
      if (rf & 2) {
        \u0275\u0275property("disabled", ctx.disabled);
        \u0275\u0275attribute("aria-label", ctx.ariaLabel);
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.icon);
        \u0275\u0275advance();
        \u0275\u0275property("model", ctx.menuItems)("popup", true);
      }
    },
    dependencies: [CommonModule, MenuModule, Menu, ButtonModule, TooltipModule],
    styles: ["[_nghost-%COMP%]{display:inline-block}  .ui-action-menu-dropdown{min-width:160px!important}  .ui-action-menu-dropdown .p-menuitem-link{padding:.5rem 1rem}  .ui-action-menu-dropdown .p-menuitem-icon{margin-right:.5rem;color:#6b7280}  .ui-action-menu-dropdown .p-menuitem-text{color:#374151}  .ui-action-menu-dropdown:hover .p-menuitem-icon{color:#1a73e8}.btn-icon[_ngcontent-%COMP%]{width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;border-radius:50%;color:#6b7280;cursor:pointer;transition:all .2s ease}.btn-icon[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#0000000d;color:#1a73e8}.btn-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.1rem}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiActionMenuComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-action-menu",
      standalone: true,
      imports: [CommonModule, MenuModule, ButtonModule, TooltipModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<button class="btn-icon" [disabled]="disabled" [attr.aria-label]="ariaLabel" (click)="menu.toggle($event)"\n    tooltip="Actions" placement="bottom">\n    <i [class]="icon"></i>\n</button>\n<p-menu #menu [model]="menuItems" [popup]="true" appendTo="body" styleClass="ui-action-menu-dropdown"></p-menu>',
      styles: [":host{display:inline-block}::ng-deep .ui-action-menu-dropdown{min-width:160px!important}::ng-deep .ui-action-menu-dropdown .p-menuitem-link{padding:.5rem 1rem}::ng-deep .ui-action-menu-dropdown .p-menuitem-icon{margin-right:.5rem;color:#6b7280}::ng-deep .ui-action-menu-dropdown .p-menuitem-text{color:#374151}::ng-deep .ui-action-menu-dropdown:hover .p-menuitem-icon{color:#1a73e8}.btn-icon{width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;border-radius:50%;color:#6b7280;cursor:pointer;transition:all .2s ease}.btn-icon:hover:not(:disabled){background-color:#0000000d;color:#1a73e8}.btn-icon i{font-size:1.1rem}\n"]
    }]
  }], null, {
    items: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    buttonClass: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input
    }],
    actionClick: [{
      type: Output
    }]
  });
})();
export {
  FilterSectionComponent,
  UiPaginationComponent,
  UiActionMenuComponent
};
