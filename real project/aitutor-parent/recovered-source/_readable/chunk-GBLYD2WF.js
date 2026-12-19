import {
  FilterSectionComponent
} from "./chunk-6W2NGVGA.js";
import {
  SlaNavigationComponent
} from "./chunk-RDXMRG72.js";
import "./chunk-U5X5HBTG.js";
import "./chunk-MYLRZCJR.js";
import "./chunk-QXQYETHV.js";
import "./chunk-SIJHBWIH.js";
import {
  SlaTrackerService
} from "./chunk-JDFFVSZI.js";
import {
  UiModalComponent
} from "./chunk-OMHNQGXK.js";
import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  BreadcrumbComponent,
  ButtonComponent,
  CaseDetailsService,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Checkbox,
  CheckboxModule,
  CommonModule,
  Component,
  DecimalPipe,
  DefaultValueAccessor,
  EventEmitter,
  FormsModule,
  Input,
  InputComponent,
  NgClass,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  NgTemplateOutlet,
  Output,
  Router,
  RouterLink,
  SharedService,
  Subject,
  TableModule,
  Tablev2Component,
  ToastrService,
  TooltipModule2 as TooltipModule,
  catchError,
  computed,
  debounceTime,
  interval,
  merge,
  of,
  setClassMetadata,
  shareReplay,
  signal,
  switchMap,
  takeUntil,
  tap,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementContainer,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275pureFunction1,
  \u0275\u0275pureFunction2,
  \u0275\u0275reference,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275styleProp,
  \u0275\u0275template,
  \u0275\u0275templateRefExtractor,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275textInterpolate2,
  \u0275\u0275textInterpolate3,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
function FormControlsComponent_label_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function FormControlsComponent_label_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 5);
    \u0275\u0275text(1);
    \u0275\u0275template(2, FormControlsComponent_label_1_span_2_Template, 2, 0, "span", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("for", ctx_r0.id || ctx_r0.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.required);
  }
}
function FormControlsComponent_div_2_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r0.icon);
  }
}
function FormControlsComponent_div_2_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r0.icon);
  }
}
function FormControlsComponent_div_2_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function FormControlsComponent_div_2_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.togglePasswordVisibility());
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.passwordVisible() ? "pi pi-eye-slash" : "pi pi-eye");
  }
}
function FormControlsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275template(1, FormControlsComponent_div_2_i_1_Template, 1, 2, "i", 9);
    \u0275\u0275elementStart(2, "input", 10);
    \u0275\u0275listener("input", function FormControlsComponent_div_2_Template_input_input_2_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleValueChange($event));
    })("focus", function FormControlsComponent_div_2_Template_input_focus_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleFocus());
    })("blur", function FormControlsComponent_div_2_Template_input_blur_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FormControlsComponent_div_2_i_3_Template, 1, 2, "i", 11)(4, FormControlsComponent_div_2_button_4_Template, 2, 2, "button", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.icon && ctx_r0.iconPos === "left");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.inputClasses());
    \u0275\u0275property("type", ctx_r0.computedInputType())("id", ctx_r0.id || ctx_r0.name)("name", ctx_r0.name)("value", ctx_r0.value)("placeholder", ctx_r0.placeholder)("required", ctx_r0.required)("disabled", ctx_r0.disabled)("readonly", ctx_r0.readonly)("min", ctx_r0.min)("max", ctx_r0.max)("step", ctx_r0.step)("autocomplete", ctx_r0.autocomplete);
    \u0275\u0275attribute("maxlength", ctx_r0.maxLength);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.icon && ctx_r0.iconPos === "right");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.type === "password" && ctx_r0.showPasswordToggle);
  }
}
function FormControlsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "textarea", 16);
    \u0275\u0275listener("input", function FormControlsComponent_div_3_Template_textarea_input_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleValueChange($event));
    })("focus", function FormControlsComponent_div_3_Template_textarea_focus_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleFocus());
    })("blur", function FormControlsComponent_div_3_Template_textarea_blur_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleBlur());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.inputClasses());
    \u0275\u0275property("id", ctx_r0.id || ctx_r0.name)("name", ctx_r0.name)("value", ctx_r0.value)("placeholder", ctx_r0.placeholder)("required", ctx_r0.required)("disabled", ctx_r0.disabled)("readonly", ctx_r0.readonly)("rows", ctx_r0.rows);
    \u0275\u0275attribute("maxlength", ctx_r0.maxLength);
  }
}
function FormControlsComponent_div_4_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function FormControlsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "input", 18);
    \u0275\u0275listener("change", function FormControlsComponent_div_4_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleCheckedChange($event));
    })("focus", function FormControlsComponent_div_4_Template_input_focus_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleFocus());
    })("blur", function FormControlsComponent_div_4_Template_input_blur_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 19);
    \u0275\u0275text(3);
    \u0275\u0275template(4, FormControlsComponent_div_4_span_4_Template, 2, 0, "span", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("type", ctx_r0.type)("id", ctx_r0.id || ctx_r0.name)("name", ctx_r0.name)("checked", ctx_r0.checked)("required", ctx_r0.required)("disabled", ctx_r0.disabled);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r0.id || ctx_r0.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.required);
  }
}
function FormControlsComponent_div_5_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function FormControlsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "input", 21);
    \u0275\u0275listener("change", function FormControlsComponent_div_5_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleCheckedChange($event));
    })("focus", function FormControlsComponent_div_5_Template_input_focus_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleFocus());
    })("blur", function FormControlsComponent_div_5_Template_input_blur_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 22);
    \u0275\u0275element(3, "span", 23);
    \u0275\u0275elementStart(4, "span", 24);
    \u0275\u0275text(5);
    \u0275\u0275template(6, FormControlsComponent_div_5_span_6_Template, 2, 0, "span", 6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("id", ctx_r0.id || ctx_r0.name)("name", ctx_r0.name)("checked", ctx_r0.checked)("required", ctx_r0.required)("disabled", ctx_r0.disabled);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r0.id || ctx_r0.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r0.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.required);
  }
}
function FormControlsComponent_div_6_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("error", ctx_r0.validation && !ctx_r0.validation.valid);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.validation && ctx_r0.validation.valid ? "pi pi-check-circle" : "pi pi-times-circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.validation == null ? null : ctx_r0.validation.message, " ");
  }
}
function FormControlsComponent_div_6_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.hint);
  }
}
function FormControlsComponent_div_6_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.charCount(), " / ", ctx_r0.maxLength, "");
  }
}
function FormControlsComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275template(1, FormControlsComponent_div_6_span_1_Template, 3, 5, "span", 26)(2, FormControlsComponent_div_6_span_2_Template, 2, 1, "span", 27)(3, FormControlsComponent_div_6_span_3_Template, 2, 2, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.validation == null ? null : ctx_r0.validation.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(ctx_r0.validation == null ? null : ctx_r0.validation.message) && ctx_r0.hint);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.showCharCount && ctx_r0.maxLength && !(ctx_r0.validation == null ? null : ctx_r0.validation.message));
  }
}
function UiDropdownComponent_label_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function UiDropdownComponent_label_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 10);
    \u0275\u0275text(1);
    \u0275\u0275template(2, UiDropdownComponent_label_1_span_2_Template, 2, 0, "span", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.required);
  }
}
function UiDropdownComponent_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r0.selectedCount(), ")");
  }
}
function UiDropdownComponent_i_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 14);
  }
}
function UiDropdownComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function UiDropdownComponent_button_8_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearSelection($event));
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275elementEnd();
  }
}
function UiDropdownComponent_div_9_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275elementStart(2, "input", 25);
    \u0275\u0275listener("input", function UiDropdownComponent_div_9_div_1_Template_input_input_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.handleFilterInput($event));
    })("click", function UiDropdownComponent_div_9_div_1_Template_input_click_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r0.filterPlaceholder)("value", ctx_r0.filterText());
  }
}
function UiDropdownComponent_div_9_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27);
    \u0275\u0275listener("click", function UiDropdownComponent_div_9_div_2_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleSelectAll($event));
    });
    \u0275\u0275elementStart(2, "span", 28);
    \u0275\u0275element(3, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(ctx_r0.allFilteredSelected() ? "pi pi-check-square" : ctx_r0.someFilteredSelected() ? "pi pi-minus-square" : "pi pi-square");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.allFilteredSelected() ? "Unselect All" : "Select All");
  }
}
function UiDropdownComponent_div_9_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r5.group);
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_div_2_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.isSelected(option_r7.value) ? "pi pi-check-square" : "pi pi-square");
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_div_2_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
  }
  if (rf & 2) {
    const option_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(option_r7.icon);
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_div_2_i_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function UiDropdownComponent_div_9_ng_container_5_div_1_div_2_Template_div_click_0_listener() {
      const option_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.selectOption(option_r7));
    });
    \u0275\u0275template(1, UiDropdownComponent_div_9_ng_container_5_div_1_div_2_span_1_Template, 2, 2, "span", 37)(2, UiDropdownComponent_div_9_ng_container_5_div_1_div_2_i_2_Template, 1, 2, "i", 38);
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UiDropdownComponent_div_9_ng_container_5_div_1_div_2_i_5_Template, 1, 0, "i", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("selected", ctx_r0.isSelected(option_r7.value))("disabled", option_r7.disabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.multiple);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.showOptionIcons && option_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r7.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.multiple && ctx_r0.isSelected(option_r7.value));
  }
}
function UiDropdownComponent_div_9_ng_container_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275template(1, UiDropdownComponent_div_9_ng_container_5_div_1_div_1_Template, 2, 1, "div", 33)(2, UiDropdownComponent_div_9_ng_container_5_div_1_div_2_Template, 6, 8, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", group_r5.group);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", group_r5.options);
  }
}
function UiDropdownComponent_div_9_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, UiDropdownComponent_div_9_ng_container_5_div_1_Template, 3, 2, "div", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.groupedOptions());
  }
}
function UiDropdownComponent_div_9_ng_container_6_div_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.isSelected(option_r9.value) ? "pi pi-check-square" : "pi pi-square");
  }
}
function UiDropdownComponent_div_9_ng_container_6_div_1_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
  }
  if (rf & 2) {
    const option_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classMap(option_r9.icon);
  }
}
function UiDropdownComponent_div_9_ng_container_6_div_1_i_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 42);
  }
}
function UiDropdownComponent_div_9_ng_container_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function UiDropdownComponent_div_9_ng_container_6_div_1_Template_div_click_0_listener() {
      const option_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectOption(option_r9));
    });
    \u0275\u0275template(1, UiDropdownComponent_div_9_ng_container_6_div_1_span_1_Template, 2, 2, "span", 37)(2, UiDropdownComponent_div_9_ng_container_6_div_1_i_2_Template, 1, 2, "i", 38);
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, UiDropdownComponent_div_9_ng_container_6_div_1_i_5_Template, 1, 0, "i", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r0.isSelected(option_r9.value))("disabled", option_r9.disabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.multiple);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.showOptionIcons && option_r9.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r9.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.multiple && ctx_r0.isSelected(option_r9.value));
  }
}
function UiDropdownComponent_div_9_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, UiDropdownComponent_div_9_ng_container_6_div_1_Template, 6, 8, "div", 34);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.filteredOptions());
  }
}
function UiDropdownComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, UiDropdownComponent_div_9_div_1_Template, 3, 2, "div", 18)(2, UiDropdownComponent_div_9_div_2_Template, 6, 3, "div", 19);
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275template(4, UiDropdownComponent_div_9_div_4_Template, 2, 0, "div", 21)(5, UiDropdownComponent_div_9_ng_container_5_Template, 2, 1, "ng-container", 22)(6, UiDropdownComponent_div_9_ng_container_6_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("max-height", ctx_r0.panelMaxHeight, "px");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.filter);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.multiple && ctx_r0.showSelectAll && ctx_r0.filteredOptions().length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.filteredOptions().length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.hasGroups());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.hasGroups());
  }
}
function UiDropdownComponent_div_10_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("error", ctx_r0.validation && !ctx_r0.validation.valid);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.validation && ctx_r0.validation.valid ? "pi pi-check-circle" : "pi pi-times-circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.validation == null ? null : ctx_r0.validation.message, " ");
  }
}
function UiDropdownComponent_div_10_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.hint);
  }
}
function UiDropdownComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, UiDropdownComponent_div_10_span_1_Template, 3, 5, "span", 44)(2, UiDropdownComponent_div_10_span_2_Template, 2, 1, "span", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.validation == null ? null : ctx_r0.validation.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(ctx_r0.validation == null ? null : ctx_r0.validation.message) && ctx_r0.hint);
  }
}
function UiDropdownComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275listener("click", function UiDropdownComponent_div_11_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDropdown());
    });
    \u0275\u0275elementEnd();
  }
}
var _c0 = (a0) => ({
  $implicit: a0
});
var _c1 = (a0, a1) => ({
  $implicit: a0,
  rowIndex: a1
});
function DataTableComponent_th_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 13)(1, "input", 14);
    \u0275\u0275listener("change", function DataTableComponent_th_5_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSelectAllChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isAllSelected())("disabled", ctx_r1.loadingSignal() || ctx_r1.currentPageData().length === 0);
  }
}
function DataTableComponent_th_6_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DataTableComponent_th_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DataTableComponent_th_6_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 16);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const col_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", col_r4.headerTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, col_r4));
  }
}
function DataTableComponent_th_6_ng_template_2_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
  if (rf & 2) {
    const col_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.getSortIconClass(col_r4));
  }
}
function DataTableComponent_th_6_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, DataTableComponent_th_6_ng_template_2_i_2_Template, 1, 1, "i", 17);
  }
  if (rf & 2) {
    const col_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(col_r4.header);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.sortable && col_r4.sortable !== false);
  }
}
function DataTableComponent_th_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 15);
    \u0275\u0275listener("click", function DataTableComponent_th_6_Template_th_click_0_listener($event) {
      const col_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnHeaderClick(col_r4, $event));
    });
    \u0275\u0275template(1, DataTableComponent_th_6_ng_container_1_Template, 2, 4, "ng-container", 11)(2, DataTableComponent_th_6_ng_template_2_Template, 3, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r4 = ctx.$implicit;
    const defaultHeader_r5 = \u0275\u0275reference(3);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", col_r4.width)("text-align", col_r4.align || "left");
    \u0275\u0275classProp("sortable", ctx_r1.sortable && col_r4.sortable !== false);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", col_r4.headerTemplate)("ngIfElse", defaultHeader_r5);
  }
}
function DataTableComponent_ng_container_8_tr_1_td_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275element(1, "div", 23);
    \u0275\u0275elementEnd();
  }
}
function DataTableComponent_ng_container_8_tr_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275element(1, "div", 24);
    \u0275\u0275elementEnd();
  }
}
function DataTableComponent_ng_container_8_tr_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 20);
    \u0275\u0275template(1, DataTableComponent_ng_container_8_tr_1_td_1_Template, 2, 0, "td", 21)(2, DataTableComponent_ng_container_8_tr_1_td_2_Template, 2, 0, "td", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectable && ctx_r1.selectionMode === "multiple");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.visibleColumns());
  }
}
function DataTableComponent_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DataTableComponent_ng_container_8_tr_1_Template, 3, 2, "tr", 19);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.skeletonRows);
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 29);
    \u0275\u0275listener("click", function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_1_Template_td_click_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "input", 30);
    \u0275\u0275listener("change", function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_1_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(row_r7, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isRowSelected(row_r7));
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 16);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const col_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r9 = \u0275\u0275nextContext();
    const row_r7 = ctx_r9.$implicit;
    const i_r11 = ctx_r9.index;
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", col_r9.template)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c1, row_r7, i_r11));
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r9 = \u0275\u0275nextContext().$implicit;
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate(ctx_r1.getCellValue(row_r7, col_r9));
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275template(1, DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_container_1_Template, 2, 5, "ng-container", 11)(2, DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_ng_template_2_Template, 1, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r9 = ctx.$implicit;
    const defaultCell_r12 = \u0275\u0275reference(3);
    \u0275\u0275styleProp("text-align", col_r9.align || "left");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", col_r9.template)("ngIfElse", defaultCell_r12);
  }
}
function DataTableComponent_ng_template_9_ng_container_0_tr_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 26);
    \u0275\u0275listener("click", function DataTableComponent_ng_template_9_ng_container_0_tr_1_Template_tr_click_0_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onRowClick(row_r7, $event));
    });
    \u0275\u0275template(1, DataTableComponent_ng_template_9_ng_container_0_tr_1_td_1_Template, 2, 1, "td", 27)(2, DataTableComponent_ng_template_9_ng_container_0_tr_1_td_2_Template, 4, 4, "td", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", ctx_r1.isRowSelected(row_r7))("selectable", ctx_r1.selectable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectable && ctx_r1.selectionMode === "multiple");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.visibleColumns());
  }
}
function DataTableComponent_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DataTableComponent_ng_template_9_ng_container_0_tr_1_Template, 3, 6, "tr", 25);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.currentPageData())("ngForTrackBy", ctx_r1.trackByRow);
  }
}
function DataTableComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableComponent_ng_template_9_ng_container_0_Template, 2, 2, "ng-container", 11);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const emptyContent_r13 = \u0275\u0275reference(12);
    \u0275\u0275property("ngIf", ctx_r1.currentPageData().length > 0)("ngIfElse", emptyContent_r13);
  }
}
function DataTableComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 31)(1, "td")(2, "div", 32);
    \u0275\u0275element(3, "i");
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.visibleColumns().length + (ctx_r1.selectable && ctx_r1.selectionMode === "multiple" ? 1 : 0));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r1.emptyIcon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.emptyMessage);
  }
}
function DataTableComponent_div_13_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" Showing ", ctx_r1.currentPageSignal() * ctx_r1.rowsSignal() + 1, " to ", ctx_r1.Math.min((ctx_r1.currentPageSignal() + 1) * ctx_r1.rowsSignal(), ctx_r1.lazy ? ctx_r1.totalRecords : ctx_r1.dataSignal().length), " of ", ctx_r1.lazy ? ctx_r1.totalRecords : ctx_r1.dataSignal().length, " ");
  }
}
function DataTableComponent_div_13_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r15 = ctx.$implicit;
    \u0275\u0275property("value", opt_r15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r15);
  }
}
function DataTableComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275template(1, DataTableComponent_div_13_div_1_Template, 2, 3, "div", 34);
    \u0275\u0275elementStart(2, "div", 35)(3, "select", 36);
    \u0275\u0275listener("change", function DataTableComponent_div_13_Template_select_change_3_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onRowsPerPageChange(+$event.target.value));
    });
    \u0275\u0275template(4, DataTableComponent_div_13_option_4_Template, 2, 2, "option", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38)(6, "button", 39);
    \u0275\u0275listener("click", function DataTableComponent_div_13_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageChange(0));
    });
    \u0275\u0275element(7, "i", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 39);
    \u0275\u0275listener("click", function DataTableComponent_div_13_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageChange(ctx_r1.currentPageSignal() - 1));
    });
    \u0275\u0275element(9, "i", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 39);
    \u0275\u0275listener("click", function DataTableComponent_div_13_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageChange(ctx_r1.currentPageSignal() + 1));
    });
    \u0275\u0275element(13, "i", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 39);
    \u0275\u0275listener("click", function DataTableComponent_div_13_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageChange(ctx_r1.totalPages() - 1));
    });
    \u0275\u0275element(15, "i", 43);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showCurrentPageReport);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.rowsSignal());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.rowsPerPageOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPageSignal() === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPageSignal() === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r1.currentPageSignal() + 1, " / ", ctx_r1.totalPages(), "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPageSignal() >= ctx_r1.totalPages() - 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPageSignal() >= ctx_r1.totalPages() - 1);
  }
}
function ResultGridComponent_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 6)(2, "div", 7)(3, "div", 8)(4, "div", 8);
    \u0275\u0275elementEnd();
  }
}
function ResultGridComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275template(1, ResultGridComponent_div_1_div_1_Template, 5, 0, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("gap", ctx_r0.gridGap());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.skeletonItems());
  }
}
function ResultGridComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "i", 10);
    \u0275\u0275elementStart(2, "p", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.emptyIcon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.emptyMessage);
  }
}
function ResultGridComponent_div_3_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.isItemSelected(item_r3) ? "pi pi-check-circle" : "pi pi-circle");
  }
}
function ResultGridComponent_div_3_div_1_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ResultGridComponent_div_3_div_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, ResultGridComponent_div_3_div_1_ng_container_2_ng_container_1_Template, 1, 0, "ng-container", 17);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.itemTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, item_r3));
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3["subtitle"]);
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "span");
    \u0275\u0275text(2, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r3["status"], "");
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "span");
    \u0275\u0275text(2, "Priority:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r3["priority"], " ");
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_div_9_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function ResultGridComponent_div_3_div_1_ng_container_3_div_9_button_1_Template_button_click_0_listener($event) {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const item_r3 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onActionClick(item_r3, action_r5, $event));
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const action_r5 = ctx.$implicit;
    \u0275\u0275classProp("disabled", action_r5.disabled);
    \u0275\u0275property("disabled", action_r5.disabled);
    \u0275\u0275advance();
    \u0275\u0275classMap(action_r5.icon);
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275template(1, ResultGridComponent_div_3_div_1_ng_container_3_div_9_button_1_Template, 2, 5, "button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.actions);
  }
}
function ResultGridComponent_div_3_div_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ResultGridComponent_div_3_div_1_ng_container_3_div_5_Template, 2, 1, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 22);
    \u0275\u0275template(7, ResultGridComponent_div_3_div_1_ng_container_3_div_7_Template, 4, 1, "div", 23)(8, ResultGridComponent_div_3_div_1_ng_container_3_div_8_Template, 4, 1, "div", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ResultGridComponent_div_3_div_1_ng_container_3_div_9_Template, 2, 1, "div", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r3["title"] || item_r3["name"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r3["subtitle"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r3["status"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r3["priority"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.actions.length > 0);
  }
}
function ResultGridComponent_div_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275listener("click", function ResultGridComponent_div_3_div_1_Template_div_click_0_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onItemClick(item_r3, $event));
    });
    \u0275\u0275template(1, ResultGridComponent_div_3_div_1_div_1_Template, 2, 2, "div", 14)(2, ResultGridComponent_div_3_div_1_ng_container_2_Template, 2, 4, "ng-container", 15)(3, ResultGridComponent_div_3_div_1_ng_container_3_Template, 10, 5, "ng-container", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.isItemSelected(item_r3))("selectable", ctx_r0.selectable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.selectable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.itemTemplate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.itemTemplate);
  }
}
function ResultGridComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275template(1, ResultGridComponent_div_3_div_1_Template, 4, 7, "div", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("gap", ctx_r0.gridGap());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.itemsSignal())("ngForTrackBy", ctx_r0.trackByItemId);
  }
}
function SlaListComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.activeFilterCount);
  }
}
function SlaListComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 39);
    \u0275\u0275text(2, "Filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 40)(4, "div", 41)(5, "app-input", 42);
    \u0275\u0275listener("optionSelected", function SlaListComponent_Conditional_56_Template_app_input_optionSelected_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("status", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 43);
    \u0275\u0275listener("optionSelected", function SlaListComponent_Conditional_56_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("priority", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-input", 44);
    \u0275\u0275listener("optionSelected", function SlaListComponent_Conditional_56_Template_app_input_optionSelected_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("slaType", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-input", 45);
    \u0275\u0275listener("optionSelected", function SlaListComponent_Conditional_56_Template_app_input_optionSelected_8_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("entityType", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 46)(10, "label", 47)(11, "p-checkbox", 48);
    \u0275\u0275listener("ngModelChange", function SlaListComponent_Conditional_56_Template_p_checkbox_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("isAtRisk", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "At Risk Only");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "label", 47)(15, "p-checkbox", 48);
    \u0275\u0275listener("ngModelChange", function SlaListComponent_Conditional_56_Template_p_checkbox_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onInlineFilterChange("isBreached", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17, "Breached Only");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 49)(19, "button", 50);
    \u0275\u0275listener("click", function SlaListComponent_Conditional_56_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearFilters());
    });
    \u0275\u0275element(20, "i", 51);
    \u0275\u0275text(21, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("status"))("ngModel", ctx_r0.getFilterValue("status"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("priority"))("ngModel", ctx_r0.getFilterValue("priority"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("slaType"))("ngModel", ctx_r0.getFilterValue("slaType"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r0.getFilterOptions("entityType"))("ngModel", ctx_r0.getFilterValue("entityType"))("hasLabel", true)("filterDropdown", true);
    \u0275\u0275advance(3);
    \u0275\u0275property("binary", true)("ngModel", ctx_r0.filters.isAtRisk);
    \u0275\u0275advance(4);
    \u0275\u0275property("binary", true)("ngModel", ctx_r0.filters.isBreached);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r0.hasActiveFilters);
  }
}
function SlaListComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.reasonError);
  }
}
function SlaListComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.reasonError);
  }
}
var FormControlsComponent = class _FormControlsComponent {
  label = "";
  type = "text";
  value = "";
  checked = false;
  placeholder = "";
  required = false;
  disabled = false;
  readonly = false;
  validation = null;
  hint = "";
  icon = "";
  iconPos = "left";
  rows = 3;
  maxLength = null;
  min = null;
  max = null;
  step = null;
  autocomplete = "";
  name = "";
  id = "";
  customClass = "";
  showCharCount = false;
  showPasswordToggle = true;
  valueChange = new EventEmitter();
  checkedChange = new EventEmitter();
  onFocus = new EventEmitter();
  onBlur = new EventEmitter();
  passwordVisible = signal(false);
  computedInputType = computed(() => {
    if (this.type === "password" && this.passwordVisible()) return "text";
    return this.type;
  });
  wrapperClasses = computed(() => {
    const classes = ["form-control-wrapper"];
    if (this.customClass) classes.push(this.customClass);
    if (this.disabled) classes.push("disabled");
    if (this.readonly) classes.push("readonly");
    if (this.validation) classes.push(this.validation.valid ? "valid" : "invalid");
    if (["checkbox", "radio", "switch"].includes(this.type)) classes.push("checkbox-type");
    return classes.join(" ");
  });
  inputClasses = computed(() => {
    const classes = ["form-control-input"];
    if (this.icon) classes.push(`icon-${this.iconPos}`);
    if (this.validation && !this.validation.valid) classes.push("error");
    return classes.join(" ");
  });
  isTextInput = computed(() => !["checkbox", "radio", "switch", "textarea"].includes(this.type));
  isTextarea = computed(() => this.type === "textarea");
  isCheckboxOrRadio = computed(() => this.type === "checkbox" || this.type === "radio");
  isSwitch = computed(() => this.type === "switch");
  charCount = computed(() => typeof this.value === "string" ? this.value.length : 0);
  handleValueChange(event) {
    const target = event.target;
    const newValue = this.type === "number" ? parseFloat(target.value) : target.value;
    this.valueChange.emit(newValue);
  }
  handleCheckedChange(event) {
    const target = event.target;
    this.checkedChange.emit(target.checked);
  }
  handleFocus() {
    this.onFocus.emit();
  }
  handleBlur() {
    this.onBlur.emit();
  }
  togglePasswordVisibility() {
    this.passwordVisible.set(!this.passwordVisible());
  }
  static \u0275fac = function FormControlsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _FormControlsComponent,
    selectors: [["app-form-controls"]],
    inputs: {
      label: "label",
      type: "type",
      value: "value",
      checked: "checked",
      placeholder: "placeholder",
      required: "required",
      disabled: "disabled",
      readonly: "readonly",
      validation: "validation",
      hint: "hint",
      icon: "icon",
      iconPos: "iconPos",
      rows: "rows",
      maxLength: "maxLength",
      min: "min",
      max: "max",
      step: "step",
      autocomplete: "autocomplete",
      name: "name",
      id: "id",
      customClass: "customClass",
      showCharCount: "showCharCount",
      showPasswordToggle: "showPasswordToggle"
    },
    outputs: {
      valueChange: "valueChange",
      checkedChange: "checkedChange",
      onFocus: "onFocus",
      onBlur: "onBlur"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 7,
    vars: 8,
    consts: [["class", "form-control-label", 3, "for", 4, "ngIf"], ["class", "form-control-input-wrapper", 4, "ngIf"], ["class", "form-control-checkbox-wrapper", 4, "ngIf"], ["class", "form-control-switch-wrapper", 4, "ngIf"], ["class", "form-control-hint", 4, "ngIf"], [1, "form-control-label", 3, "for"], ["class", "required-indicator", 4, "ngIf"], [1, "required-indicator"], [1, "form-control-input-wrapper"], ["class", "input-icon icon-left", 3, "class", 4, "ngIf"], [3, "input", "focus", "blur", "type", "id", "name", "value", "placeholder", "required", "disabled", "readonly", "min", "max", "step", "autocomplete"], ["class", "input-icon icon-right", 3, "class", 4, "ngIf"], ["type", "button", "class", "password-toggle", 3, "click", 4, "ngIf"], [1, "input-icon", "icon-left"], [1, "input-icon", "icon-right"], ["type", "button", 1, "password-toggle", 3, "click"], [3, "input", "focus", "blur", "id", "name", "value", "placeholder", "required", "disabled", "readonly", "rows"], [1, "form-control-checkbox-wrapper"], [1, "form-control-checkbox", 3, "change", "focus", "blur", "type", "id", "name", "checked", "required", "disabled"], [1, "form-control-checkbox-label", 3, "for"], [1, "form-control-switch-wrapper"], ["type", "checkbox", 1, "form-control-switch", 3, "change", "focus", "blur", "id", "name", "checked", "required", "disabled"], [1, "form-control-switch-label", 3, "for"], [1, "switch-slider"], [1, "switch-text"], [1, "form-control-hint"], ["class", "validation-message", 3, "error", 4, "ngIf"], ["class", "hint-text", 4, "ngIf"], ["class", "char-count", 4, "ngIf"], [1, "validation-message"], [1, "hint-text"], [1, "char-count"]],
    template: function FormControlsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div");
        \u0275\u0275template(1, FormControlsComponent_label_1_Template, 3, 3, "label", 0)(2, FormControlsComponent_div_2_Template, 5, 18, "div", 1)(3, FormControlsComponent_div_3_Template, 2, 11, "div", 1)(4, FormControlsComponent_div_4_Template, 5, 9, "div", 2)(5, FormControlsComponent_div_5_Template, 7, 8, "div", 3)(6, FormControlsComponent_div_6_Template, 4, 3, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.wrapperClasses());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.label && !ctx.isCheckboxOrRadio() && !ctx.isSwitch());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isTextInput());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isTextarea());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isCheckboxOrRadio());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isSwitch());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.hint || (ctx.validation == null ? null : ctx.validation.message) || ctx.showCharCount && ctx.maxLength);
      }
    },
    dependencies: [CommonModule, NgIf, FormsModule],
    styles: ['.form-control-wrapper[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;width:100%}.form-control-wrapper.checkbox-type[_ngcontent-%COMP%]{flex-direction:row;align-items:flex-start;gap:16px}.form-control-wrapper.disabled[_ngcontent-%COMP%]{opacity:.6;cursor:not-allowed}.form-control-wrapper.disabled[_ngcontent-%COMP%]   *[_ngcontent-%COMP%]{cursor:not-allowed}.form-control-label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-size:.875rem;font-weight:500;color:var(--text-color, #374151);margin:0}.form-control-label[_ngcontent-%COMP%]   .required-indicator[_ngcontent-%COMP%]{color:#ef4444;font-weight:600}.form-control-input-wrapper[_ngcontent-%COMP%]{position:relative;display:flex;align-items:center;width:100%}.form-control-input[_ngcontent-%COMP%]{width:100%;height:40px;padding:8px 16px;font-size:.875rem;color:var(--text-color, #111827);background-color:var(--surface-card, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:8px;transition:all .2s;outline:none}.form-control-input.icon-left[_ngcontent-%COMP%]{padding-left:40px}.form-control-input.icon-right[_ngcontent-%COMP%]{padding-right:40px}.form-control-input[_ngcontent-%COMP%]::placeholder{color:#9ca3af}.form-control-input[_ngcontent-%COMP%]:focus{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.form-control-input[_ngcontent-%COMP%]:disabled{background-color:#f3f4f6;cursor:not-allowed}.form-control-input.error[_ngcontent-%COMP%]{border-color:#ef4444}.form-control-input.error[_ngcontent-%COMP%]:focus{box-shadow:0 0 0 2px #ef444433}textarea.form-control-input[_ngcontent-%COMP%]{height:auto;min-height:80px;resize:vertical}.input-icon[_ngcontent-%COMP%]{position:absolute;top:50%;transform:translateY(-50%);font-size:1rem;color:#9ca3af;pointer-events:none}.input-icon.icon-left[_ngcontent-%COMP%]{left:12px}.input-icon.icon-right[_ngcontent-%COMP%]{right:12px}.password-toggle[_ngcontent-%COMP%]{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:32px;height:32px;display:flex;align-items:center;justify-content:center;background:transparent;border:none;border-radius:4px;color:#9ca3af;cursor:pointer;transition:all .2s}.password-toggle[_ngcontent-%COMP%]:hover{background-color:#f3f4f6;color:#374151}.form-control-checkbox-wrapper[_ngcontent-%COMP%], .form-control-switch-wrapper[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:8px;width:100%}.form-control-checkbox[_ngcontent-%COMP%], .form-control-switch[_ngcontent-%COMP%]{accent-color:var(--primary-color, #3b82f6);margin-top:4px;cursor:pointer}.form-control-switch[_ngcontent-%COMP%]{position:absolute;opacity:0;width:0;height:0}.form-control-switch[_ngcontent-%COMP%]:checked + .form-control-switch-label[_ngcontent-%COMP%]   .switch-slider[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6)}.form-control-switch[_ngcontent-%COMP%]:checked + .form-control-switch-label[_ngcontent-%COMP%]   .switch-slider[_ngcontent-%COMP%]:before{transform:translate(20px)}.form-control-switch-label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;font-size:.875rem;color:var(--text-color, #374151);cursor:pointer}.switch-slider[_ngcontent-%COMP%]{position:relative;display:inline-block;width:44px;height:24px;background-color:#d1d5db;border-radius:9999px;transition:.2s}.switch-slider[_ngcontent-%COMP%]:before{content:"";position:absolute;top:2px;left:2px;width:20px;height:20px;background-color:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 2px #0000001a}.form-control-hint[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;font-size:.75rem;min-height:18px}.hint-text[_ngcontent-%COMP%]{color:#6b7280}.validation-message[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;color:#10b981}.validation-message.error[_ngcontent-%COMP%]{color:#ef4444}.char-count[_ngcontent-%COMP%]{color:#6b7280;margin-left:auto}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlsComponent, [{
    type: Component,
    args: [{
      selector: "app-form-controls",
      standalone: true,
      imports: [CommonModule, FormsModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div [class]="wrapperClasses()">
    <label *ngIf="label && !isCheckboxOrRadio() && !isSwitch()" [for]="id || name" class="form-control-label">
        {{ label }} <span *ngIf="required" class="required-indicator">*</span>
    </label>

    <div *ngIf="isTextInput()" class="form-control-input-wrapper">
        <i *ngIf="icon && iconPos === 'left'" [class]="icon" class="input-icon icon-left"></i>
        <input [type]="computedInputType()" [id]="id || name" [name]="name" [value]="value" [placeholder]="placeholder"
            [required]="required" [disabled]="disabled" [readonly]="readonly" [attr.maxlength]="maxLength" [min]="min"
            [max]="max" [step]="step" [autocomplete]="autocomplete" [class]="inputClasses()"
            (input)="handleValueChange($event)" (focus)="handleFocus()" (blur)="handleBlur()" />
        <i *ngIf="icon && iconPos === 'right'" [class]="icon" class="input-icon icon-right"></i>
        <button *ngIf="type === 'password' && showPasswordToggle" type="button" class="password-toggle"
            (click)="togglePasswordVisibility()">
            <i [class]="passwordVisible() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
        </button>
    </div>

    <div *ngIf="isTextarea()" class="form-control-input-wrapper">
        <textarea [id]="id || name" [name]="name" [value]="value" [placeholder]="placeholder" [required]="required"
            [disabled]="disabled" [readonly]="readonly" [rows]="rows" [attr.maxlength]="maxLength"
            [class]="inputClasses()" (input)="handleValueChange($event)" (focus)="handleFocus()"
            (blur)="handleBlur()"></textarea>
    </div>

    <div *ngIf="isCheckboxOrRadio()" class="form-control-checkbox-wrapper">
        <input [type]="type" [id]="id || name" [name]="name" [checked]="checked" [required]="required"
            [disabled]="disabled" class="form-control-checkbox" (change)="handleCheckedChange($event)"
            (focus)="handleFocus()" (blur)="handleBlur()" />
        <label [for]="id || name" class="form-control-checkbox-label">
            {{ label }} <span *ngIf="required" class="required-indicator">*</span>
        </label>
    </div>

    <div *ngIf="isSwitch()" class="form-control-switch-wrapper">
        <input type="checkbox" [id]="id || name" [name]="name" [checked]="checked" [required]="required"
            [disabled]="disabled" class="form-control-switch" (change)="handleCheckedChange($event)"
            (focus)="handleFocus()" (blur)="handleBlur()" />
        <label [for]="id || name" class="form-control-switch-label">
            <span class="switch-slider"></span>
            <span class="switch-text">{{ label }} <span *ngIf="required" class="required-indicator">*</span></span>
        </label>
    </div>

    <div *ngIf="hint || validation?.message || (showCharCount && maxLength)" class="form-control-hint">
        <span *ngIf="validation?.message" class="validation-message" [class.error]="validation && !validation.valid">
            <i [class]="validation && validation.valid ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i> {{
            validation?.message }}
        </span>
        <span *ngIf="!validation?.message && hint" class="hint-text">{{ hint }}</span>
        <span *ngIf="showCharCount && maxLength && !validation?.message" class="char-count">{{ charCount() }} / {{
            maxLength }}</span>
    </div>
</div>`,
      styles: ['.form-control-wrapper{display:flex;flex-direction:column;gap:8px;width:100%}.form-control-wrapper.checkbox-type{flex-direction:row;align-items:flex-start;gap:16px}.form-control-wrapper.disabled{opacity:.6;cursor:not-allowed}.form-control-wrapper.disabled *{cursor:not-allowed}.form-control-label{display:flex;align-items:center;gap:4px;font-size:.875rem;font-weight:500;color:var(--text-color, #374151);margin:0}.form-control-label .required-indicator{color:#ef4444;font-weight:600}.form-control-input-wrapper{position:relative;display:flex;align-items:center;width:100%}.form-control-input{width:100%;height:40px;padding:8px 16px;font-size:.875rem;color:var(--text-color, #111827);background-color:var(--surface-card, #ffffff);border:1px solid var(--border-color, #d1d5db);border-radius:8px;transition:all .2s;outline:none}.form-control-input.icon-left{padding-left:40px}.form-control-input.icon-right{padding-right:40px}.form-control-input::placeholder{color:#9ca3af}.form-control-input:focus{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.form-control-input:disabled{background-color:#f3f4f6;cursor:not-allowed}.form-control-input.error{border-color:#ef4444}.form-control-input.error:focus{box-shadow:0 0 0 2px #ef444433}textarea.form-control-input{height:auto;min-height:80px;resize:vertical}.input-icon{position:absolute;top:50%;transform:translateY(-50%);font-size:1rem;color:#9ca3af;pointer-events:none}.input-icon.icon-left{left:12px}.input-icon.icon-right{right:12px}.password-toggle{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:32px;height:32px;display:flex;align-items:center;justify-content:center;background:transparent;border:none;border-radius:4px;color:#9ca3af;cursor:pointer;transition:all .2s}.password-toggle:hover{background-color:#f3f4f6;color:#374151}.form-control-checkbox-wrapper,.form-control-switch-wrapper{display:flex;align-items:flex-start;gap:8px;width:100%}.form-control-checkbox,.form-control-switch{accent-color:var(--primary-color, #3b82f6);margin-top:4px;cursor:pointer}.form-control-switch{position:absolute;opacity:0;width:0;height:0}.form-control-switch:checked+.form-control-switch-label .switch-slider{background-color:var(--primary-color, #3b82f6)}.form-control-switch:checked+.form-control-switch-label .switch-slider:before{transform:translate(20px)}.form-control-switch-label{display:flex;align-items:center;gap:12px;font-size:.875rem;color:var(--text-color, #374151);cursor:pointer}.switch-slider{position:relative;display:inline-block;width:44px;height:24px;background-color:#d1d5db;border-radius:9999px;transition:.2s}.switch-slider:before{content:"";position:absolute;top:2px;left:2px;width:20px;height:20px;background-color:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 2px #0000001a}.form-control-hint{display:flex;align-items:center;justify-content:space-between;font-size:.75rem;min-height:18px}.hint-text{color:#6b7280}.validation-message{display:flex;align-items:center;gap:4px;color:#10b981}.validation-message.error{color:#ef4444}.char-count{color:#6b7280;margin-left:auto}\n']
    }]
  }], null, {
    label: [{
      type: Input
    }],
    type: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    checked: [{
      type: Input
    }],
    placeholder: [{
      type: Input
    }],
    required: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    readonly: [{
      type: Input
    }],
    validation: [{
      type: Input
    }],
    hint: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    iconPos: [{
      type: Input
    }],
    rows: [{
      type: Input
    }],
    maxLength: [{
      type: Input
    }],
    min: [{
      type: Input
    }],
    max: [{
      type: Input
    }],
    step: [{
      type: Input
    }],
    autocomplete: [{
      type: Input
    }],
    name: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    showCharCount: [{
      type: Input
    }],
    showPasswordToggle: [{
      type: Input
    }],
    valueChange: [{
      type: Output
    }],
    checkedChange: [{
      type: Output
    }],
    onFocus: [{
      type: Output
    }],
    onBlur: [{
      type: Output
    }]
  });
})();
var UiDropdownComponent = class _UiDropdownComponent {
  options = [];
  value = null;
  placeholder = "Select an option";
  multiple = false;
  filter = false;
  filterPlaceholder = "Search...";
  showClear = false;
  disabled = false;
  readonly = false;
  loading = false;
  required = false;
  validation = null;
  label = "";
  hint = "";
  customClass = "";
  panelMaxHeight = 320;
  showOptionIcons = true;
  virtualScroll = false;
  appendTo = null;
  showSelectAll = false;
  valueChange = new EventEmitter();
  onShow = new EventEmitter();
  onHide = new EventEmitter();
  onFilter = new EventEmitter();
  onClear = new EventEmitter();
  isOpen = signal(false);
  filterText = signal("");
  valueSignal = signal(null);
  filteredOptions = computed(() => {
    const searchText = this.filterText().toLowerCase().trim();
    if (!searchText || !this.filter) return this.options;
    return this.options.filter((option) => option.label.toLowerCase().includes(searchText));
  });
  groupedOptions = computed(() => {
    const filtered = this.filteredOptions();
    const groups = /* @__PURE__ */ new Map();
    filtered.forEach((option) => {
      const groupName = option.group || "";
      if (!groups.has(groupName)) groups.set(groupName, []);
      groups.get(groupName).push(option);
    });
    return Array.from(groups.entries()).map(([group, options]) => ({
      group,
      options
    }));
  });
  hasGroups = computed(() => this.options.some((option) => option.group));
  displayLabel = computed(() => {
    const currentValue = this.valueSignal();
    if (this.multiple) {
      if (!currentValue || !Array.isArray(currentValue) || currentValue.length === 0) return this.placeholder;
      const selectedOptions = this.options.filter((opt) => currentValue.includes(opt.value));
      return selectedOptions.map((opt) => opt.label).join(", ");
    } else {
      if (currentValue === null || currentValue === void 0) return this.placeholder;
      const selectedOption = this.options.find((opt) => opt.value === currentValue);
      return selectedOption ? selectedOption.label : this.placeholder;
    }
  });
  selectedCount = computed(() => {
    const currentValue = this.valueSignal();
    if (!this.multiple || !currentValue || !Array.isArray(currentValue)) return 0;
    return currentValue.length;
  });
  allFilteredSelected = computed(() => {
    if (!this.multiple) return false;
    const filtered = this.filteredOptions().filter((opt) => !opt.disabled);
    if (filtered.length === 0) return false;
    const currentValue = this.valueSignal();
    if (!currentValue || !Array.isArray(currentValue)) return false;
    return filtered.every((opt) => currentValue.includes(opt.value));
  });
  someFilteredSelected = computed(() => {
    if (!this.multiple) return false;
    const filtered = this.filteredOptions().filter((opt) => !opt.disabled);
    if (filtered.length === 0) return false;
    const currentValue = this.valueSignal();
    if (!currentValue || !Array.isArray(currentValue) || currentValue.length === 0) return false;
    const selectedCount = filtered.filter((opt) => currentValue.includes(opt.value)).length;
    return selectedCount > 0 && selectedCount < filtered.length;
  });
  ngOnChanges(changes) {
    if (changes["value"]) this.valueSignal.set(this.value);
  }
  isSelected(optionValue) {
    if (this.multiple) return Array.isArray(this.value) && this.value.includes(optionValue);
    return this.value === optionValue;
  }
  isArray(value) {
    return Array.isArray(value);
  }
  toggleDropdown() {
    if (this.disabled || this.readonly) return;
    if (this.isOpen()) this.closeDropdown();
    else this.openDropdown();
  }
  openDropdown() {
    if (this.disabled || this.readonly) return;
    this.isOpen.set(true);
    this.onShow.emit();
  }
  closeDropdown() {
    this.isOpen.set(false);
    this.filterText.set("");
    this.onHide.emit();
  }
  selectOption(option) {
    if (option.disabled) return;
    if (this.multiple) {
      const currentValue = Array.isArray(this.value) ? [...this.value] : [];
      const index = currentValue.indexOf(option.value);
      if (index > -1) currentValue.splice(index, 1);
      else currentValue.push(option.value);
      this.valueChange.emit(currentValue);
    } else {
      this.valueChange.emit(option.value);
      this.closeDropdown();
    }
  }
  clearSelection(event) {
    event.stopPropagation();
    this.valueChange.emit(this.multiple ? [] : null);
    this.onClear.emit();
  }
  toggleSelectAll(event) {
    event.stopPropagation();
    if (!this.multiple) return;
    if (this.allFilteredSelected()) {
      const filtered = this.filteredOptions().filter((opt) => !opt.disabled);
      const currentValue = Array.isArray(this.value) ? [...this.value] : [];
      const filteredValues = filtered.map((opt) => opt.value);
      const newValue = currentValue.filter((val) => !filteredValues.includes(val));
      this.valueChange.emit(newValue);
    } else {
      const filtered = this.filteredOptions().filter((opt) => !opt.disabled);
      const currentValue = Array.isArray(this.value) ? [...this.value] : [];
      filtered.forEach((opt) => {
        if (!currentValue.includes(opt.value)) currentValue.push(opt.value);
      });
      this.valueChange.emit(currentValue);
    }
  }
  handleFilterInput(event) {
    const input = event.target;
    this.filterText.set(input.value);
    this.onFilter.emit(input.value);
  }
  handleKeyDown(event) {
    if (this.disabled || this.readonly) return;
    switch (event.key) {
      case "Enter":
      case " ":
        if (!this.isOpen()) {
          event.preventDefault();
          this.openDropdown();
        }
        break;
      case "Escape":
        if (this.isOpen()) {
          event.preventDefault();
          this.closeDropdown();
        }
        break;
      case "ArrowDown":
        if (!this.isOpen()) {
          event.preventDefault();
          this.openDropdown();
        }
        break;
    }
  }
  wrapperClasses() {
    const classes = ["ui-dropdown-wrapper"];
    if (this.disabled) classes.push("disabled");
    if (this.readonly) classes.push("readonly");
    if (this.loading) classes.push("loading");
    if (this.validation && !this.validation.valid) classes.push("error");
    if (this.customClass) classes.push(this.customClass);
    return classes.join(" ");
  }
  triggerClasses() {
    const classes = ["ui-dropdown-trigger"];
    if (this.isOpen()) classes.push("open");
    if (this.disabled) classes.push("disabled");
    if (this.readonly) classes.push("readonly");
    if (this.validation && !this.validation.valid) classes.push("error");
    return classes.join(" ");
  }
  static \u0275fac = function UiDropdownComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiDropdownComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiDropdownComponent,
    selectors: [["app-ui-dropdown"]],
    inputs: {
      options: "options",
      value: "value",
      placeholder: "placeholder",
      multiple: "multiple",
      filter: "filter",
      filterPlaceholder: "filterPlaceholder",
      showClear: "showClear",
      disabled: "disabled",
      readonly: "readonly",
      loading: "loading",
      required: "required",
      validation: "validation",
      label: "label",
      hint: "hint",
      customClass: "customClass",
      panelMaxHeight: "panelMaxHeight",
      showOptionIcons: "showOptionIcons",
      virtualScroll: "virtualScroll",
      appendTo: "appendTo",
      showSelectAll: "showSelectAll"
    },
    outputs: {
      valueChange: "valueChange",
      onShow: "onShow",
      onHide: "onHide",
      onFilter: "onFilter",
      onClear: "onClear"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 12,
    vars: 19,
    consts: [["class", "ui-dropdown-label", 4, "ngIf"], [1, "ui-dropdown-container"], [3, "click", "keydown"], [1, "ui-dropdown-label-text"], ["class", "selected-count", 4, "ngIf"], ["class", "pi pi-spinner pi-spin ui-dropdown-icon", 4, "ngIf"], ["type", "button", "class", "ui-dropdown-clear", 3, "click", 4, "ngIf"], ["class", "ui-dropdown-panel", 3, "max-height", 4, "ngIf"], ["class", "ui-dropdown-footer", 4, "ngIf"], ["class", "ui-dropdown-backdrop", 3, "click", 4, "ngIf"], [1, "ui-dropdown-label"], ["class", "required-indicator", 4, "ngIf"], [1, "required-indicator"], [1, "selected-count"], [1, "pi", "pi-spinner", "pi-spin", "ui-dropdown-icon"], ["type", "button", 1, "ui-dropdown-clear", 3, "click"], [1, "pi", "pi-times"], [1, "ui-dropdown-panel"], ["class", "ui-dropdown-filter", 4, "ngIf"], ["class", "ui-dropdown-select-all", 4, "ngIf"], [1, "ui-dropdown-items"], ["class", "ui-dropdown-empty", 4, "ngIf"], [4, "ngIf"], [1, "ui-dropdown-filter"], [1, "pi", "pi-search"], ["type", "text", "autocomplete", "off", 1, "ui-dropdown-filter-input", 3, "input", "click", "placeholder", "value"], [1, "ui-dropdown-select-all"], [1, "ui-dropdown-select-all-item", 3, "click"], [1, "ui-dropdown-checkbox"], [1, "ui-dropdown-select-all-label"], [1, "ui-dropdown-empty"], ["class", "ui-dropdown-group", 4, "ngFor", "ngForOf"], [1, "ui-dropdown-group"], ["class", "ui-dropdown-group-label", 4, "ngIf"], ["class", "ui-dropdown-item", 3, "selected", "disabled", "click", 4, "ngFor", "ngForOf"], [1, "ui-dropdown-group-label"], [1, "ui-dropdown-item", 3, "click"], ["class", "ui-dropdown-checkbox", 4, "ngIf"], ["class", "ui-dropdown-item-icon", 3, "class", 4, "ngIf"], [1, "ui-dropdown-item-label"], ["class", "pi pi-check ui-dropdown-item-check", 4, "ngIf"], [1, "ui-dropdown-item-icon"], [1, "pi", "pi-check", "ui-dropdown-item-check"], [1, "ui-dropdown-footer"], ["class", "validation-message", 3, "error", 4, "ngIf"], ["class", "hint-text", 4, "ngIf"], [1, "validation-message"], [1, "hint-text"], [1, "ui-dropdown-backdrop", 3, "click"]],
    template: function UiDropdownComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div");
        \u0275\u0275template(1, UiDropdownComponent_label_1_Template, 3, 2, "label", 0);
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2);
        \u0275\u0275listener("click", function UiDropdownComponent_Template_div_click_3_listener() {
          return ctx.toggleDropdown();
        })("keydown", function UiDropdownComponent_Template_div_keydown_3_listener($event) {
          return ctx.handleKeyDown($event);
        });
        \u0275\u0275elementStart(4, "span", 3);
        \u0275\u0275text(5);
        \u0275\u0275template(6, UiDropdownComponent_span_6_Template, 2, 1, "span", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, UiDropdownComponent_i_7_Template, 1, 0, "i", 5)(8, UiDropdownComponent_button_8_Template, 2, 0, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, UiDropdownComponent_div_9_Template, 7, 7, "div", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, UiDropdownComponent_div_10_Template, 3, 2, "div", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, UiDropdownComponent_div_11_Template, 1, 0, "div", 9);
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.wrapperClasses());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.label);
        \u0275\u0275advance(2);
        \u0275\u0275classMap(ctx.triggerClasses());
        \u0275\u0275attribute("tabindex", ctx.disabled || ctx.readonly ? -1 : 0)("aria-label", ctx.label || ctx.placeholder)("aria-expanded", ctx.isOpen())("aria-disabled", ctx.disabled)("aria-readonly", ctx.readonly);
        \u0275\u0275advance();
        \u0275\u0275classProp("placeholder", !ctx.value || ctx.multiple && (!ctx.value || ctx.value.length === 0));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.displayLabel(), " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.multiple && ctx.selectedCount() > 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.showClear && !ctx.loading && ctx.value && (!ctx.multiple || ctx.isArray(ctx.value) && ctx.value.length > 0));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isOpen());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", (ctx.validation == null ? null : ctx.validation.message) || ctx.hint);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isOpen());
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, FormsModule],
    styles: [".ui-dropdown-wrapper[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;position:relative;width:100%}.ui-dropdown-wrapper.disabled[_ngcontent-%COMP%]{opacity:.6;cursor:not-allowed}.ui-dropdown-wrapper.readonly[_ngcontent-%COMP%]{pointer-events:none}.ui-dropdown-label[_ngcontent-%COMP%]{display:block;font-size:.875rem;font-weight:500;color:var(--text-color, #111827);margin-bottom:0}.ui-dropdown-label[_ngcontent-%COMP%]   .required-indicator[_ngcontent-%COMP%]{color:#ef4444;margin-left:4px}.ui-dropdown-container[_ngcontent-%COMP%]{position:relative;width:100%}.ui-dropdown-trigger[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:40px;padding:0 16px;background-color:var(--surface-card, #ffffff)!important;border:1px solid var(--border-color, #e5e7eb);border-radius:8px;font-size:.875rem;color:var(--text-color, #111827);cursor:pointer;transition:all .2s;outline:none}.ui-dropdown-trigger[_ngcontent-%COMP%]:hover:not(.disabled):not(.readonly){border-color:#d1d5db;background-color:#f9fafb}.ui-dropdown-trigger[_ngcontent-%COMP%]:focus, .ui-dropdown-trigger.open[_ngcontent-%COMP%]{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633;background-color:#fff}.ui-dropdown-trigger.disabled[_ngcontent-%COMP%]{background-color:#f3f4f6;cursor:not-allowed;pointer-events:none}.ui-dropdown-trigger.readonly[_ngcontent-%COMP%]{background-color:#f3f4f6;cursor:default}.ui-dropdown-trigger.error[_ngcontent-%COMP%]{border-color:#ef4444}.ui-dropdown-trigger.error[_ngcontent-%COMP%]:focus{box-shadow:0 0 0 3px #ef444433}.ui-dropdown-label-text[_ngcontent-%COMP%]{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-color, #111827)}.ui-dropdown-label-text.placeholder[_ngcontent-%COMP%]{color:#9ca3af}.ui-dropdown-label-text[_ngcontent-%COMP%]   .selected-count[_ngcontent-%COMP%]{color:#6b7280;font-size:.75rem;margin-left:4px}.ui-dropdown-icon[_ngcontent-%COMP%]{flex-shrink:0;font-size:.875rem;color:#6b7280}.ui-dropdown-clear[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;background:none;border:none;border-radius:4px;color:#6b7280;cursor:pointer;transition:all .2s;flex-shrink:0}.ui-dropdown-clear[_ngcontent-%COMP%]:hover{background-color:#f3f4f6;color:#111827}.ui-dropdown-clear[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.ui-dropdown-panel[_ngcontent-%COMP%]{position:absolute;top:calc(100% + 4px);left:0;right:0;background-color:#fff;border:1px solid #e5e7eb;border-radius:8px;box-shadow:0 10px 15px -3px #0000001a,0 4px 6px -2px #0000000d;overflow:hidden;z-index:1000;display:flex;flex-direction:column;max-height:400px}.ui-dropdown-filter[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #e5e7eb;background-color:#f9fafb;flex-shrink:0}.ui-dropdown-filter[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem;color:#6b7280}.ui-dropdown-filter-input[_ngcontent-%COMP%]{flex:1;height:32px;padding:0 8px;background-color:#fff;border:1px solid #e5e7eb;border-radius:4px;font-size:.875rem;color:#111827;outline:none;transition:all .2s}.ui-dropdown-filter-input[_ngcontent-%COMP%]:focus{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.ui-dropdown-select-all[_ngcontent-%COMP%]{display:flex;flex-direction:column;border-bottom:1px solid #e5e7eb;background-color:#f9fafb;flex-shrink:0}.ui-dropdown-select-all-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;min-height:40px;padding:8px 16px;cursor:pointer;-webkit-user-select:none;user-select:none}.ui-dropdown-select-all-item[_ngcontent-%COMP%]:hover{background-color:#f3f4f6}.ui-dropdown-select-all-item[_ngcontent-%COMP%]   .ui-dropdown-checkbox[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem;color:var(--primary-color, #3b82f6)}.ui-dropdown-select-all-item[_ngcontent-%COMP%]   .ui-dropdown-select-all-label[_ngcontent-%COMP%]{flex:1;font-size:.875rem;font-weight:600;color:#111827}.ui-dropdown-items[_ngcontent-%COMP%]{flex:1;overflow-y:auto;overflow-x:hidden;padding:4px 0}.ui-dropdown-items[_ngcontent-%COMP%]::-webkit-scrollbar{width:8px}.ui-dropdown-items[_ngcontent-%COMP%]::-webkit-scrollbar-track{background-color:#f9fafb}.ui-dropdown-items[_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background-color:#d1d5db;border-radius:999px}.ui-dropdown-empty[_ngcontent-%COMP%]{padding:16px;text-align:center;color:#9ca3af;font-size:.875rem}.ui-dropdown-group[_ngcontent-%COMP%]:not(:last-child){margin-bottom:8px}.ui-dropdown-group-label[_ngcontent-%COMP%]{padding:8px 16px;font-size:.75rem;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:.5px;background-color:#f9fafb}.ui-dropdown-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:8px 16px;min-height:40px;font-size:.875rem;color:#111827;cursor:pointer;transition:all .2s;-webkit-user-select:none;user-select:none}.ui-dropdown-item[_ngcontent-%COMP%]:hover:not(.disabled){background-color:#f3f4f6}.ui-dropdown-item.selected[_ngcontent-%COMP%]{background-color:#eff6ff;color:var(--primary-color, #3b82f6);font-weight:500}.ui-dropdown-item.disabled[_ngcontent-%COMP%]{opacity:.5;cursor:not-allowed;pointer-events:none}.ui-dropdown-checkbox[_ngcontent-%COMP%], .ui-dropdown-item-icon[_ngcontent-%COMP%], .ui-dropdown-item-check[_ngcontent-%COMP%]{flex-shrink:0;font-size:1rem;color:#6b7280}.ui-dropdown-item.selected[_ngcontent-%COMP%]   .ui-dropdown-item-check[_ngcontent-%COMP%], .ui-dropdown-checkbox[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6)}.ui-dropdown-item-label[_ngcontent-%COMP%]{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ui-dropdown-footer[_ngcontent-%COMP%]{margin-top:4px}.validation-message[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-size:.75rem;color:#10b981}.validation-message.error[_ngcontent-%COMP%]{color:#ef4444}.validation-message[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.hint-text[_ngcontent-%COMP%]{display:block;font-size:.75rem;color:#6b7280}.ui-dropdown-backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:999;background-color:transparent}@media (max-width: 768px){.ui-dropdown-panel[_ngcontent-%COMP%]{max-height:240px}.ui-dropdown-item[_ngcontent-%COMP%], .ui-dropdown-trigger[_ngcontent-%COMP%]{min-height:48px;padding:16px}}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiDropdownComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-dropdown",
      standalone: true,
      imports: [CommonModule, FormsModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div [class]="wrapperClasses()">
    <label *ngIf="label" class="ui-dropdown-label">{{ label }}<span *ngIf="required"
            class="required-indicator">*</span></label>
    <div class="ui-dropdown-container">
        <div [class]="triggerClasses()" [attr.tabindex]="disabled || readonly ? -1 : 0"
            [attr.aria-label]="label || placeholder" [attr.aria-expanded]="isOpen()" [attr.aria-disabled]="disabled"
            [attr.aria-readonly]="readonly" (click)="toggleDropdown()" (keydown)="handleKeyDown($event)">
            <span class="ui-dropdown-label-text"
                [class.placeholder]="!value || (multiple && (!value || value.length === 0))">
                {{ displayLabel() }} <span *ngIf="multiple && selectedCount() > 0" class="selected-count">({{
                    selectedCount() }})</span>
            </span>
            <i *ngIf="loading" class="pi pi-spinner pi-spin ui-dropdown-icon"></i>
            <button *ngIf="showClear && !loading && value && (!multiple || (isArray(value) && value.length > 0))"
                type="button" class="ui-dropdown-clear" (click)="clearSelection($event)"><i
                    class="pi pi-times"></i></button>
        </div>

        <div *ngIf="isOpen()" class="ui-dropdown-panel" [style.max-height.px]="panelMaxHeight">
            <div *ngIf="filter" class="ui-dropdown-filter">
                <i class="pi pi-search"></i>
                <input type="text" class="ui-dropdown-filter-input" [placeholder]="filterPlaceholder"
                    [value]="filterText()" (input)="handleFilterInput($event)" (click)="$event.stopPropagation()"
                    autocomplete="off">
            </div>

            <div *ngIf="multiple && showSelectAll && filteredOptions().length > 0" class="ui-dropdown-select-all">
                <div class="ui-dropdown-select-all-item" (click)="toggleSelectAll($event)">
                    <span class="ui-dropdown-checkbox"><i
                            [class]="allFilteredSelected() ? 'pi pi-check-square' : someFilteredSelected() ? 'pi pi-minus-square' : 'pi pi-square'"></i></span>
                    <span class="ui-dropdown-select-all-label">{{ allFilteredSelected() ? 'Unselect All' : 'Select All'
                        }}</span>
                </div>
            </div>

            <div class="ui-dropdown-items">
                <div *ngIf="filteredOptions().length === 0" class="ui-dropdown-empty">No results found</div>
                <ng-container *ngIf="hasGroups()">
                    <div *ngFor="let group of groupedOptions()" class="ui-dropdown-group">
                        <div *ngIf="group.group" class="ui-dropdown-group-label">{{ group.group }}</div>
                        <div *ngFor="let option of group.options" class="ui-dropdown-item"
                            [class.selected]="isSelected(option.value)" [class.disabled]="option.disabled"
                            (click)="selectOption(option)">
                            <span *ngIf="multiple" class="ui-dropdown-checkbox"><i
                                    [class]="isSelected(option.value) ? 'pi pi-check-square' : 'pi pi-square'"></i></span>
                            <i *ngIf="showOptionIcons && option.icon" [class]="option.icon"
                                class="ui-dropdown-item-icon"></i>
                            <span class="ui-dropdown-item-label">{{ option.label }}</span>
                            <i *ngIf="!multiple && isSelected(option.value)"
                                class="pi pi-check ui-dropdown-item-check"></i>
                        </div>
                    </div>
                </ng-container>
                <ng-container *ngIf="!hasGroups()">
                    <div *ngFor="let option of filteredOptions()" class="ui-dropdown-item"
                        [class.selected]="isSelected(option.value)" [class.disabled]="option.disabled"
                        (click)="selectOption(option)">
                        <span *ngIf="multiple" class="ui-dropdown-checkbox"><i
                                [class]="isSelected(option.value) ? 'pi pi-check-square' : 'pi pi-square'"></i></span>
                        <i *ngIf="showOptionIcons && option.icon" [class]="option.icon"
                            class="ui-dropdown-item-icon"></i>
                        <span class="ui-dropdown-item-label">{{ option.label }}</span>
                        <i *ngIf="!multiple && isSelected(option.value)" class="pi pi-check ui-dropdown-item-check"></i>
                    </div>
                </ng-container>
            </div>
        </div>
    </div>

    <div *ngIf="validation?.message || hint" class="ui-dropdown-footer">
        <span *ngIf="validation?.message" class="validation-message" [class.error]="validation && !validation.valid">
            <i [class]="validation && validation.valid ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i> {{
            validation?.message }}
        </span>
        <span *ngIf="!validation?.message && hint" class="hint-text">{{ hint }}</span>
    </div>
</div>
<div *ngIf="isOpen()" class="ui-dropdown-backdrop" (click)="closeDropdown()"></div>`,
      styles: [".ui-dropdown-wrapper{display:flex;flex-direction:column;gap:8px;position:relative;width:100%}.ui-dropdown-wrapper.disabled{opacity:.6;cursor:not-allowed}.ui-dropdown-wrapper.readonly{pointer-events:none}.ui-dropdown-label{display:block;font-size:.875rem;font-weight:500;color:var(--text-color, #111827);margin-bottom:0}.ui-dropdown-label .required-indicator{color:#ef4444;margin-left:4px}.ui-dropdown-container{position:relative;width:100%}.ui-dropdown-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:40px;padding:0 16px;background-color:var(--surface-card, #ffffff)!important;border:1px solid var(--border-color, #e5e7eb);border-radius:8px;font-size:.875rem;color:var(--text-color, #111827);cursor:pointer;transition:all .2s;outline:none}.ui-dropdown-trigger:hover:not(.disabled):not(.readonly){border-color:#d1d5db;background-color:#f9fafb}.ui-dropdown-trigger:focus,.ui-dropdown-trigger.open{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633;background-color:#fff}.ui-dropdown-trigger.disabled{background-color:#f3f4f6;cursor:not-allowed;pointer-events:none}.ui-dropdown-trigger.readonly{background-color:#f3f4f6;cursor:default}.ui-dropdown-trigger.error{border-color:#ef4444}.ui-dropdown-trigger.error:focus{box-shadow:0 0 0 3px #ef444433}.ui-dropdown-label-text{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-color, #111827)}.ui-dropdown-label-text.placeholder{color:#9ca3af}.ui-dropdown-label-text .selected-count{color:#6b7280;font-size:.75rem;margin-left:4px}.ui-dropdown-icon{flex-shrink:0;font-size:.875rem;color:#6b7280}.ui-dropdown-clear{display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;background:none;border:none;border-radius:4px;color:#6b7280;cursor:pointer;transition:all .2s;flex-shrink:0}.ui-dropdown-clear:hover{background-color:#f3f4f6;color:#111827}.ui-dropdown-clear i{font-size:.75rem}.ui-dropdown-panel{position:absolute;top:calc(100% + 4px);left:0;right:0;background-color:#fff;border:1px solid #e5e7eb;border-radius:8px;box-shadow:0 10px 15px -3px #0000001a,0 4px 6px -2px #0000000d;overflow:hidden;z-index:1000;display:flex;flex-direction:column;max-height:400px}.ui-dropdown-filter{display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #e5e7eb;background-color:#f9fafb;flex-shrink:0}.ui-dropdown-filter i{font-size:.875rem;color:#6b7280}.ui-dropdown-filter-input{flex:1;height:32px;padding:0 8px;background-color:#fff;border:1px solid #e5e7eb;border-radius:4px;font-size:.875rem;color:#111827;outline:none;transition:all .2s}.ui-dropdown-filter-input:focus{border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f633}.ui-dropdown-select-all{display:flex;flex-direction:column;border-bottom:1px solid #e5e7eb;background-color:#f9fafb;flex-shrink:0}.ui-dropdown-select-all-item{display:flex;align-items:center;gap:8px;min-height:40px;padding:8px 16px;cursor:pointer;-webkit-user-select:none;user-select:none}.ui-dropdown-select-all-item:hover{background-color:#f3f4f6}.ui-dropdown-select-all-item .ui-dropdown-checkbox i{font-size:1rem;color:var(--primary-color, #3b82f6)}.ui-dropdown-select-all-item .ui-dropdown-select-all-label{flex:1;font-size:.875rem;font-weight:600;color:#111827}.ui-dropdown-items{flex:1;overflow-y:auto;overflow-x:hidden;padding:4px 0}.ui-dropdown-items::-webkit-scrollbar{width:8px}.ui-dropdown-items::-webkit-scrollbar-track{background-color:#f9fafb}.ui-dropdown-items::-webkit-scrollbar-thumb{background-color:#d1d5db;border-radius:999px}.ui-dropdown-empty{padding:16px;text-align:center;color:#9ca3af;font-size:.875rem}.ui-dropdown-group:not(:last-child){margin-bottom:8px}.ui-dropdown-group-label{padding:8px 16px;font-size:.75rem;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:.5px;background-color:#f9fafb}.ui-dropdown-item{display:flex;align-items:center;gap:8px;padding:8px 16px;min-height:40px;font-size:.875rem;color:#111827;cursor:pointer;transition:all .2s;-webkit-user-select:none;user-select:none}.ui-dropdown-item:hover:not(.disabled){background-color:#f3f4f6}.ui-dropdown-item.selected{background-color:#eff6ff;color:var(--primary-color, #3b82f6);font-weight:500}.ui-dropdown-item.disabled{opacity:.5;cursor:not-allowed;pointer-events:none}.ui-dropdown-checkbox,.ui-dropdown-item-icon,.ui-dropdown-item-check{flex-shrink:0;font-size:1rem;color:#6b7280}.ui-dropdown-item.selected .ui-dropdown-item-check,.ui-dropdown-checkbox i{color:var(--primary-color, #3b82f6)}.ui-dropdown-item-label{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ui-dropdown-footer{margin-top:4px}.validation-message{display:flex;align-items:center;gap:4px;font-size:.75rem;color:#10b981}.validation-message.error{color:#ef4444}.validation-message i{font-size:.875rem}.hint-text{display:block;font-size:.75rem;color:#6b7280}.ui-dropdown-backdrop{position:fixed;inset:0;z-index:999;background-color:transparent}@media (max-width: 768px){.ui-dropdown-panel{max-height:240px}.ui-dropdown-item,.ui-dropdown-trigger{min-height:48px;padding:16px}}\n"]
    }]
  }], null, {
    options: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    placeholder: [{
      type: Input
    }],
    multiple: [{
      type: Input
    }],
    filter: [{
      type: Input
    }],
    filterPlaceholder: [{
      type: Input
    }],
    showClear: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    readonly: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    required: [{
      type: Input
    }],
    validation: [{
      type: Input
    }],
    label: [{
      type: Input
    }],
    hint: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    panelMaxHeight: [{
      type: Input
    }],
    showOptionIcons: [{
      type: Input
    }],
    virtualScroll: [{
      type: Input
    }],
    appendTo: [{
      type: Input
    }],
    showSelectAll: [{
      type: Input
    }],
    valueChange: [{
      type: Output
    }],
    onShow: [{
      type: Output
    }],
    onHide: [{
      type: Output
    }],
    onFilter: [{
      type: Output
    }],
    onClear: [{
      type: Output
    }]
  });
})();
var DataTableComponent = class _DataTableComponent {
  Math = Math;
  columns = [];
  data = [];
  loading = false;
  totalRecords = 0;
  rows = 25;
  rowsPerPageOptions = [10, 25, 50, 100];
  paginator = true;
  sortable = true;
  sortField = "";
  sortOrder = 1;
  selectable = false;
  selectionMode = "single";
  selection = null;
  striped = true;
  hoverable = true;
  responsive = true;
  emptyMessage = "No data available";
  emptyIcon = "pi pi-inbox";
  showCurrentPageReport = true;
  currentPageReportTemplate = "Showing {first} to {last} of {totalRecords}";
  lazy = false;
  rowHeight = "normal";
  stickyHeader = true;
  onSort = new EventEmitter();
  onPage = new EventEmitter();
  onRowSelect = new EventEmitter();
  onRowUnselect = new EventEmitter();
  onSelectionChange = new EventEmitter();
  onRowAction = new EventEmitter();
  dataSignal = signal([]);
  columnsSignal = signal([]);
  loadingSignal = signal(false);
  sortFieldSignal = signal("");
  sortOrderSignal = signal(1);
  selectionSignal = signal(null);
  currentPageSignal = signal(0);
  rowsSignal = signal(25);
  visibleColumns = computed(() => this.columnsSignal().filter((col) => !col.hidden));
  currentPageData = computed(() => {
    if (this.lazy) return this.dataSignal();
    const page = this.currentPageSignal();
    const rows = this.rowsSignal();
    const start = page * rows;
    return this.dataSignal().slice(start, start + rows);
  });
  totalPages = computed(() => Math.ceil((this.lazy ? this.totalRecords : this.dataSignal().length) / this.rowsSignal()));
  isAllSelected = computed(() => {
    if (this.selectionMode !== "multiple" || !this.selectable) return false;
    const selection = this.selectionSignal();
    const data = this.currentPageData();
    return Array.isArray(selection) && selection.length > 0 && data.length > 0 && data.every((row) => selection.includes(row));
  });
  skeletonRows = Array(5).fill(0).map((_, i) => i);
  ngOnChanges(changes) {
    if (changes["data"]) this.dataSignal.set(this.data || []);
    if (changes["columns"]) this.columnsSignal.set(this.columns || []);
    if (changes["loading"]) this.loadingSignal.set(this.loading);
    if (changes["sortField"]) this.sortFieldSignal.set(this.sortField);
    if (changes["sortOrder"]) this.sortOrderSignal.set(this.sortOrder);
    if (changes["selection"]) this.selectionSignal.set(this.selection);
    if (changes["rows"]) this.rowsSignal.set(this.rows);
  }
  onColumnHeaderClick(column, event) {
    if (!this.sortable || column.sortable === false) return;
    const field = column.sortField || column.field;
    let order = 1;
    if (this.sortFieldSignal() === field) order = this.sortOrderSignal() === 1 ? -1 : 1;
    this.sortFieldSignal.set(field);
    this.sortOrderSignal.set(order);
    this.onSort.emit({
      field,
      order
    });
    if (!this.lazy) this.sortData(field, order);
  }
  sortData(field, order) {
    const data = [...this.dataSignal()];
    data.sort((a, b) => {
      const aVal = this.getNestedValue(a, field);
      const bVal = this.getNestedValue(b, field);
      if (aVal === bVal) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      return order * (aVal < bVal ? -1 : 1);
    });
    this.dataSignal.set(data);
  }
  getNestedValue(obj, path) {
    return path.split(".").reduce((current, prop) => current?.[prop], obj);
  }
  onPageChange(page) {
    this.currentPageSignal.set(page);
    this.onPage.emit({
      first: page * this.rowsSignal(),
      rows: this.rowsSignal(),
      page,
      pageCount: this.totalPages()
    });
  }
  onRowsPerPageChange(rows) {
    this.rowsSignal.set(rows);
    this.currentPageSignal.set(0);
    this.onPage.emit({
      first: 0,
      rows,
      page: 0,
      pageCount: this.totalPages()
    });
  }
  onRowClick(row, event) {
    if (!this.selectable) return;
    if (this.selectionMode === "single") {
      if (this.selectionSignal() === row) {
        this.selectionSignal.set(null);
        this.onRowUnselect.emit({
          originalEvent: event,
          data: row
        });
        this.onSelectionChange.emit(null);
      } else {
        this.selectionSignal.set(row);
        this.onRowSelect.emit({
          originalEvent: event,
          data: row
        });
        this.onSelectionChange.emit(row);
      }
    } else {
      const selection = Array.isArray(this.selectionSignal()) ? [...this.selectionSignal()] : [];
      const index = selection.indexOf(row);
      if (index > -1) {
        selection.splice(index, 1);
        this.onRowUnselect.emit({
          originalEvent: event,
          data: row
        });
      } else {
        selection.push(row);
        this.onRowSelect.emit({
          originalEvent: event,
          data: row
        });
      }
      this.selectionSignal.set(selection);
      this.onSelectionChange.emit(selection);
    }
  }
  onSelectAllChange(event) {
    const checked = event.target.checked;
    const data = this.currentPageData();
    let selection = Array.isArray(this.selectionSignal()) ? [...this.selectionSignal()] : [];
    if (checked) {
      data.forEach((row) => {
        if (!selection.includes(row)) selection.push(row);
      });
    } else {
      data.forEach((row) => {
        const index = selection.indexOf(row);
        if (index > -1) selection.splice(index, 1);
      });
    }
    this.selectionSignal.set(selection);
    this.onSelectionChange.emit(selection);
  }
  isRowSelected(row) {
    const sel = this.selectionSignal();
    return this.selectionMode === "single" ? sel === row : Array.isArray(sel) && sel.includes(row);
  }
  getCellValue(row, column) {
    return this.getNestedValue(row, column.field);
  }
  getSortIconClass(column) {
    const field = column.sortField || column.field;
    if (this.sortFieldSignal() !== field) return "pi pi-sort-alt";
    return this.sortOrderSignal() === 1 ? "pi pi-sort-amount-up-alt" : "pi pi-sort-amount-down";
  }
  trackByRow(index, row) {
    return row.id || index;
  }
  static \u0275fac = function DataTableComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DataTableComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _DataTableComponent,
    selectors: [["app-data-table"]],
    inputs: {
      columns: "columns",
      data: "data",
      loading: "loading",
      totalRecords: "totalRecords",
      rows: "rows",
      rowsPerPageOptions: "rowsPerPageOptions",
      paginator: "paginator",
      sortable: "sortable",
      sortField: "sortField",
      sortOrder: "sortOrder",
      selectable: "selectable",
      selectionMode: "selectionMode",
      selection: "selection",
      striped: "striped",
      hoverable: "hoverable",
      responsive: "responsive",
      emptyMessage: "emptyMessage",
      emptyIcon: "emptyIcon",
      showCurrentPageReport: "showCurrentPageReport",
      currentPageReportTemplate: "currentPageReportTemplate",
      lazy: "lazy",
      rowHeight: "rowHeight",
      stickyHeader: "stickyHeader"
    },
    outputs: {
      onSort: "onSort",
      onPage: "onPage",
      onRowSelect: "onRowSelect",
      onRowUnselect: "onRowUnselect",
      onSelectionChange: "onSelectionChange",
      onRowAction: "onRowAction"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 14,
    vars: 15,
    consts: [["dataContent", ""], ["emptyContent", ""], ["defaultHeader", ""], ["defaultCell", ""], [1, "data-table-container"], [1, "data-table-wrapper"], [1, "data-table"], [1, "data-table-header"], ["class", "data-table-header-cell selection-cell", 4, "ngIf"], ["class", "data-table-header-cell", 3, "sortable", "width", "text-align", "click", 4, "ngFor", "ngForOf"], [1, "data-table-body"], [4, "ngIf", "ngIfElse"], ["class", "data-table-pagination", 4, "ngIf"], [1, "data-table-header-cell", "selection-cell"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "data-table-header-cell", 3, "click"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["class", "sort-icon", 3, "ngClass", 4, "ngIf"], [1, "sort-icon", 3, "ngClass"], ["class", "data-table-row skeleton", 4, "ngFor", "ngForOf"], [1, "data-table-row", "skeleton"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "skeleton-box", "checkbox"], [1, "skeleton-box", "text"], ["class", "data-table-row", 3, "selected", "selectable", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "data-table-row", 3, "click"], ["class", "selection-cell", 3, "click", 4, "ngIf"], [3, "text-align", 4, "ngFor", "ngForOf"], [1, "selection-cell", 3, "click"], ["type", "checkbox", 3, "change", "checked"], [1, "data-table-row", "empty"], [1, "empty-state"], [1, "data-table-pagination"], ["class", "page-report", 4, "ngIf"], [1, "pagination-controls"], [3, "change", "value"], [3, "value", 4, "ngFor", "ngForOf"], [1, "page-nav"], [3, "click", "disabled"], [1, "pi", "pi-angle-double-left"], [1, "pi", "pi-angle-left"], [1, "pi", "pi-angle-right"], [1, "pi", "pi-angle-double-right"], [1, "page-report"], [3, "value"]],
    template: function DataTableComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "table", 6)(3, "thead", 7)(4, "tr");
        \u0275\u0275template(5, DataTableComponent_th_5_Template, 2, 2, "th", 8)(6, DataTableComponent_th_6_Template, 4, 8, "th", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "tbody", 10);
        \u0275\u0275template(8, DataTableComponent_ng_container_8_Template, 2, 1, "ng-container", 11)(9, DataTableComponent_ng_template_9_Template, 1, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, DataTableComponent_ng_template_11_Template, 6, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(13, DataTableComponent_div_13_Template, 16, 9, "div", 12);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const dataContent_r16 = \u0275\u0275reference(10);
        \u0275\u0275classProp("data-table-responsive", ctx.responsive)("data-table-striped", ctx.striped)("data-table-hoverable", ctx.hoverable)("data-table-loading", ctx.loadingSignal());
        \u0275\u0275advance(3);
        \u0275\u0275classProp("sticky", ctx.stickyHeader);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.selectable && ctx.selectionMode === "multiple");
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.visibleColumns());
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loadingSignal())("ngIfElse", dataContent_r16);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.paginator && !ctx.loadingSignal() && ctx.currentPageData().length > 0);
      }
    },
    dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgTemplateOutlet],
    styles: [".data-table-container[_ngcontent-%COMP%]{width:100%;background-color:var(--surface-card, #ffffff);border-radius:12px;box-shadow:0 1px 3px #0000001a;overflow:hidden}.data-table-container.data-table-loading[_ngcontent-%COMP%]{opacity:.7;pointer-events:none}.data-table-wrapper[_ngcontent-%COMP%]{width:100%;overflow-x:auto}.data-table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;font-size:.875rem;color:var(--text-primary, #111827)}.data-table-header[_ngcontent-%COMP%]{background-color:#f9fafb}.data-table-header.sticky[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{position:sticky;top:0;z-index:10;background-color:#f9fafb}.data-table-header-cell[_ngcontent-%COMP%]{padding:12px 16px;text-align:left;font-weight:600;color:#374151;border-bottom:1px solid #e5e7eb;white-space:nowrap}.data-table-header-cell.sortable[_ngcontent-%COMP%]{cursor:pointer}.data-table-header-cell.sortable[_ngcontent-%COMP%]:hover{background-color:#f3f4f6}.data-table-header-cell[_ngcontent-%COMP%]   .sort-icon[_ngcontent-%COMP%]{font-size:.75rem;margin-left:4px;color:#9ca3af}.data-table-row[_ngcontent-%COMP%]{border-bottom:1px solid #f3f4f6;transition:background-color .2s}.data-table-row[_ngcontent-%COMP%]:last-child{border-bottom:none}.data-table-row.data-table-striped[_ngcontent-%COMP%]:nth-child(2n){background-color:#f9fafb}.data-table-row.data-table-hoverable[_ngcontent-%COMP%]:hover{background-color:#f3f4f6}.data-table-row.selected[_ngcontent-%COMP%]{background-color:#eff6ff}.data-table-row.selectable[_ngcontent-%COMP%]{cursor:pointer}.data-table-cell[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:12px 16px;vertical-align:middle}.selection-cell[_ngcontent-%COMP%]{width:48px;text-align:center}.empty-state[_ngcontent-%COMP%]{padding:48px;text-align:center;color:#6b7280}.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:3rem;opacity:.5;margin-bottom:16px;display:block}.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1rem;font-weight:500}.skeleton-box[_ngcontent-%COMP%]{background-color:#e5e7eb;border-radius:4px;animation:_ngcontent-%COMP%_pulse 1.5s infinite}.skeleton-box.text[_ngcontent-%COMP%]{height:16px;width:80%}.skeleton-box.checkbox[_ngcontent-%COMP%]{width:16px;height:16px;margin:0 auto}@keyframes _ngcontent-%COMP%_pulse{0%{opacity:1}50%{opacity:.5}to{opacity:1}}.data-table-pagination[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid #e5e7eb;background-color:#fff}@media (max-width: 768px){.data-table-pagination[_ngcontent-%COMP%]{flex-direction:column;gap:12px}}.page-report[_ngcontent-%COMP%]{font-size:.875rem;color:#6b7280}.pagination-controls[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px}.page-nav[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.page-nav[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{padding:0 8px;font-size:.875rem;font-weight:500}button[_ngcontent-%COMP%]{background:none;border:1px solid #d1d5db;border-radius:4px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer}button[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#f3f4f6}button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}select[_ngcontent-%COMP%]{padding:4px 8px;border:1px solid #d1d5db;border-radius:4px}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableComponent, [{
    type: Component,
    args: [{
      selector: "app-data-table",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="data-table-container" [class.data-table-responsive]="responsive" [class.data-table-striped]="striped"\r
    [class.data-table-hoverable]="hoverable" [class.data-table-loading]="loadingSignal()">\r
    <div class="data-table-wrapper">\r
        <table class="data-table">\r
            <thead class="data-table-header" [class.sticky]="stickyHeader">\r
                <tr>\r
                    <th *ngIf="selectable && selectionMode === 'multiple'"\r
                        class="data-table-header-cell selection-cell">\r
                        <input type="checkbox" [checked]="isAllSelected()" (change)="onSelectAllChange($event)"\r
                            [disabled]="loadingSignal() || currentPageData().length === 0">\r
                    </th>\r
                    <th *ngFor="let col of visibleColumns()" class="data-table-header-cell"\r
                        [class.sortable]="sortable && col.sortable !== false" [style.width]="col.width"\r
                        [style.text-align]="col.align || 'left'" (click)="onColumnHeaderClick(col, $event)">\r
                        <ng-container *ngIf="col.headerTemplate; else defaultHeader">\r
                            <ng-container\r
                                *ngTemplateOutlet="col.headerTemplate; context: { $implicit: col }"></ng-container>\r
                        </ng-container>\r
                        <ng-template #defaultHeader>\r
                            <span>{{ col.header }}</span>\r
                            <i *ngIf="sortable && col.sortable !== false" class="sort-icon"\r
                                [ngClass]="getSortIconClass(col)"></i>\r
                        </ng-template>\r
                    </th>\r
                </tr>\r
            </thead>\r
            <tbody class="data-table-body">\r
                <ng-container *ngIf="loadingSignal(); else dataContent">\r
                    <tr *ngFor="let s of skeletonRows" class="data-table-row skeleton">\r
                        <td *ngIf="selectable && selectionMode === 'multiple'">\r
                            <div class="skeleton-box checkbox"></div>\r
                        </td>\r
                        <td *ngFor="let col of visibleColumns()">\r
                            <div class="skeleton-box text"></div>\r
                        </td>\r
                    </tr>\r
                </ng-container>\r
                <ng-template #dataContent>\r
                    <ng-container *ngIf="currentPageData().length > 0; else emptyContent">\r
                        <tr *ngFor="let row of currentPageData(); trackBy: trackByRow; let i = index"\r
                            class="data-table-row" [class.selected]="isRowSelected(row)" [class.selectable]="selectable"\r
                            (click)="onRowClick(row, $event)">\r
                            <td *ngIf="selectable && selectionMode === 'multiple'" class="selection-cell"\r
                                (click)="$event.stopPropagation()">\r
                                <input type="checkbox" [checked]="isRowSelected(row)"\r
                                    (change)="onRowClick(row, $event)">\r
                            </td>\r
                            <td *ngFor="let col of visibleColumns()" [style.text-align]="col.align || 'left'">\r
                                <ng-container *ngIf="col.template; else defaultCell">\r
                                    <ng-container\r
                                        *ngTemplateOutlet="col.template; context: { $implicit: row, rowIndex: i }"></ng-container>\r
                                </ng-container>\r
                                <ng-template #defaultCell>{{ getCellValue(row, col) }}</ng-template>\r
                            </td>\r
                        </tr>\r
                    </ng-container>\r
                </ng-template>\r
                <ng-template #emptyContent>\r
                    <tr class="data-table-row empty">\r
                        <td\r
                            [attr.colspan]="visibleColumns().length + (selectable && selectionMode === 'multiple' ? 1 : 0)">\r
                            <div class="empty-state">\r
                                <i [class]="emptyIcon"></i>\r
                                <p>{{ emptyMessage }}</p>\r
                            </div>\r
                        </td>\r
                    </tr>\r
                </ng-template>\r
            </tbody>\r
        </table>\r
    </div>\r
    <div *ngIf="paginator && !loadingSignal() && currentPageData().length > 0" class="data-table-pagination">\r
        <div *ngIf="showCurrentPageReport" class="page-report">\r
            Showing {{ (currentPageSignal() * rowsSignal()) + 1 }} to {{ Math.min((currentPageSignal() + 1) *\r
            rowsSignal(), lazy ? totalRecords : dataSignal().length) }} of {{ lazy ? totalRecords : dataSignal().length\r
            }}\r
        </div>\r
        <div class="pagination-controls">\r
            <select [value]="rowsSignal()" (change)="onRowsPerPageChange(+$any($event.target).value)">\r
                <option *ngFor="let opt of rowsPerPageOptions" [value]="opt">{{ opt }}</option>\r
            </select>\r
            <div class="page-nav">\r
                <button [disabled]="currentPageSignal() === 0" (click)="onPageChange(0)"><i\r
                        class="pi pi-angle-double-left"></i></button>\r
                <button [disabled]="currentPageSignal() === 0" (click)="onPageChange(currentPageSignal() - 1)"><i\r
                        class="pi pi-angle-left"></i></button>\r
                <span>{{ currentPageSignal() + 1 }} / {{ totalPages() }}</span>\r
                <button [disabled]="currentPageSignal() >= totalPages() - 1"\r
                    (click)="onPageChange(currentPageSignal() + 1)"><i class="pi pi-angle-right"></i></button>\r
                <button [disabled]="currentPageSignal() >= totalPages() - 1" (click)="onPageChange(totalPages() - 1)"><i\r
                        class="pi pi-angle-double-right"></i></button>\r
            </div>\r
        </div>\r
    </div>\r
</div>`,
      styles: [".data-table-container{width:100%;background-color:var(--surface-card, #ffffff);border-radius:12px;box-shadow:0 1px 3px #0000001a;overflow:hidden}.data-table-container.data-table-loading{opacity:.7;pointer-events:none}.data-table-wrapper{width:100%;overflow-x:auto}.data-table{width:100%;border-collapse:collapse;font-size:.875rem;color:var(--text-primary, #111827)}.data-table-header{background-color:#f9fafb}.data-table-header.sticky th{position:sticky;top:0;z-index:10;background-color:#f9fafb}.data-table-header-cell{padding:12px 16px;text-align:left;font-weight:600;color:#374151;border-bottom:1px solid #e5e7eb;white-space:nowrap}.data-table-header-cell.sortable{cursor:pointer}.data-table-header-cell.sortable:hover{background-color:#f3f4f6}.data-table-header-cell .sort-icon{font-size:.75rem;margin-left:4px;color:#9ca3af}.data-table-row{border-bottom:1px solid #f3f4f6;transition:background-color .2s}.data-table-row:last-child{border-bottom:none}.data-table-row.data-table-striped:nth-child(2n){background-color:#f9fafb}.data-table-row.data-table-hoverable:hover{background-color:#f3f4f6}.data-table-row.selected{background-color:#eff6ff}.data-table-row.selectable{cursor:pointer}.data-table-cell,td{padding:12px 16px;vertical-align:middle}.selection-cell{width:48px;text-align:center}.empty-state{padding:48px;text-align:center;color:#6b7280}.empty-state i{font-size:3rem;opacity:.5;margin-bottom:16px;display:block}.empty-state p{font-size:1rem;font-weight:500}.skeleton-box{background-color:#e5e7eb;border-radius:4px;animation:pulse 1.5s infinite}.skeleton-box.text{height:16px;width:80%}.skeleton-box.checkbox{width:16px;height:16px;margin:0 auto}@keyframes pulse{0%{opacity:1}50%{opacity:.5}to{opacity:1}}.data-table-pagination{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid #e5e7eb;background-color:#fff}@media (max-width: 768px){.data-table-pagination{flex-direction:column;gap:12px}}.page-report{font-size:.875rem;color:#6b7280}.pagination-controls{display:flex;align-items:center;gap:16px}.page-nav{display:flex;align-items:center;gap:4px}.page-nav span{padding:0 8px;font-size:.875rem;font-weight:500}button{background:none;border:1px solid #d1d5db;border-radius:4px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer}button:hover:not(:disabled){background-color:#f3f4f6}button:disabled{opacity:.5;cursor:not-allowed}select{padding:4px 8px;border:1px solid #d1d5db;border-radius:4px}\n"]
    }]
  }], null, {
    columns: [{
      type: Input
    }],
    data: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    totalRecords: [{
      type: Input
    }],
    rows: [{
      type: Input
    }],
    rowsPerPageOptions: [{
      type: Input
    }],
    paginator: [{
      type: Input
    }],
    sortable: [{
      type: Input
    }],
    sortField: [{
      type: Input
    }],
    sortOrder: [{
      type: Input
    }],
    selectable: [{
      type: Input
    }],
    selectionMode: [{
      type: Input
    }],
    selection: [{
      type: Input
    }],
    striped: [{
      type: Input
    }],
    hoverable: [{
      type: Input
    }],
    responsive: [{
      type: Input
    }],
    emptyMessage: [{
      type: Input
    }],
    emptyIcon: [{
      type: Input
    }],
    showCurrentPageReport: [{
      type: Input
    }],
    currentPageReportTemplate: [{
      type: Input
    }],
    lazy: [{
      type: Input
    }],
    rowHeight: [{
      type: Input
    }],
    stickyHeader: [{
      type: Input
    }],
    onSort: [{
      type: Output
    }],
    onPage: [{
      type: Output
    }],
    onRowSelect: [{
      type: Output
    }],
    onRowUnselect: [{
      type: Output
    }],
    onSelectionChange: [{
      type: Output
    }],
    onRowAction: [{
      type: Output
    }]
  });
})();
var ResultGridComponent = class _ResultGridComponent {
  items = [];
  columns = 3;
  loading = false;
  emptyMessage = "No items found";
  emptyIcon = "pi pi-inbox";
  selectable = false;
  selectedItems = [];
  itemTemplate;
  gap = 16;
  hoverable = true;
  skeletonCount = 6;
  actions = [];
  itemClick = new EventEmitter();
  itemSelect = new EventEmitter();
  actionClick = new EventEmitter();
  itemsSignal = signal([]);
  loadingSignal = signal(false);
  selectedItemsSignal = signal([]);
  columnsSignal = signal(3);
  gapSignal = signal(16);
  hasItems = computed(() => this.itemsSignal().length > 0);
  isEmpty = computed(() => !this.loadingSignal() && !this.hasItems());
  skeletonItems = computed(() => Array(this.skeletonCount).fill(0));
  gridGap = computed(() => `${this.gapSignal()}px`);
  ngOnChanges(changes) {
    if (changes["items"]) this.itemsSignal.set(this.items || []);
    if (changes["loading"]) this.loadingSignal.set(this.loading);
    if (changes["selectedItems"]) this.selectedItemsSignal.set(this.selectedItems || []);
    if (changes["columns"]) this.columnsSignal.set(Math.max(1, Math.min(6, this.columns || 3)));
    if (changes["gap"]) this.gapSignal.set(Math.max(0, Math.round((this.gap || 16) / 8) * 8));
  }
  onItemClick(item, event) {
    if (this.selectable) {
      event.preventDefault();
      this.toggleSelection(item);
    } else {
      this.itemClick.emit(item);
    }
  }
  toggleSelection(item) {
    const current = this.selectedItemsSignal();
    const isSelected = current.includes(item.id);
    const newSelection = isSelected ? current.filter((id) => id !== item.id) : [...current, item.id];
    this.selectedItemsSignal.set(newSelection);
    this.itemSelect.emit({
      item,
      selected: !isSelected
    });
  }
  isItemSelected(item) {
    return this.selectedItemsSignal().includes(item.id);
  }
  onActionClick(item, action, event) {
    event.stopPropagation();
    if (!action.disabled) {
      this.actionClick.emit({
        item,
        action
      });
      action.action(item);
    }
  }
  trackByItemId(index, item) {
    return item.id;
  }
  static \u0275fac = function ResultGridComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResultGridComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _ResultGridComponent,
    selectors: [["app-result-grid"]],
    inputs: {
      items: "items",
      columns: "columns",
      loading: "loading",
      emptyMessage: "emptyMessage",
      emptyIcon: "emptyIcon",
      selectable: "selectable",
      selectedItems: "selectedItems",
      itemTemplate: "itemTemplate",
      gap: "gap",
      hoverable: "hoverable",
      skeletonCount: "skeletonCount",
      actions: "actions"
    },
    outputs: {
      itemClick: "itemClick",
      itemSelect: "itemSelect",
      actionClick: "actionClick"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 4,
    vars: 5,
    consts: [[1, "result-grid-container"], ["class", "result-grid", 3, "gap", 4, "ngIf"], ["class", "result-grid-empty", 4, "ngIf"], [1, "result-grid"], ["class", "result-grid-item skeleton", 4, "ngFor", "ngForOf"], [1, "result-grid-item", "skeleton"], [1, "skeleton-line", "title"], [1, "skeleton-line", "subtitle"], [1, "skeleton-line", "content"], [1, "result-grid-empty"], [1, "empty-icon"], [1, "empty-message"], ["class", "result-grid-item", 3, "selected", "selectable", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "result-grid-item", 3, "click"], ["class", "selection-indicator", 4, "ngIf"], [4, "ngIf"], [1, "selection-indicator"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "item-content"], [1, "item-header"], [1, "item-title"], ["class", "item-subtitle", 4, "ngIf"], [1, "item-body"], ["class", "item-field", 4, "ngIf"], ["class", "item-footer", 4, "ngIf"], [1, "item-subtitle"], [1, "item-field"], [1, "item-footer"], ["type", "button", "class", "action-btn", 3, "disabled", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "action-btn", 3, "click", "disabled"]],
    template: function ResultGridComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, ResultGridComponent_div_1_Template, 2, 3, "div", 1)(2, ResultGridComponent_div_2_Template, 4, 3, "div", 2)(3, ResultGridComponent_div_3_Template, 2, 4, "div", 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("data-columns", ctx.columnsSignal())("data-hoverable", ctx.hoverable);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loadingSignal());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isEmpty());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.hasItems());
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, NgTemplateOutlet],
    styles: ['.result-grid-container[_ngcontent-%COMP%]{width:100%;position:relative}.result-grid[_ngcontent-%COMP%]{display:grid;width:100%;grid-template-columns:1fr}@media (min-width: 768px){.result-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (min-width: 1200px){.result-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@media (min-width: 1200px){.result-grid-container[data-columns="4"][_ngcontent-%COMP%]   .result-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(4,1fr)}}.result-grid-item[_ngcontent-%COMP%]{position:relative;background-color:var(--surface-card, #fff);border:1px solid var(--border-color, #e5e7eb);border-radius:8px;padding:16px;transition:all .2s}.result-grid-item.selectable[_ngcontent-%COMP%]:hover, .result-grid-container[data-hoverable=true][_ngcontent-%COMP%]   .result-grid-item[_ngcontent-%COMP%]:hover{border-color:var(--primary-color, #3b82f6);transform:translateY(-2px);box-shadow:0 4px 6px -1px #0000001a}.result-grid-item.selected[_ngcontent-%COMP%]{border-color:var(--primary-color, #3b82f6);background-color:#eff6ff}.selection-indicator[_ngcontent-%COMP%]{position:absolute;top:8px;right:8px;font-size:1.25rem;color:#9ca3af}.selected[_ngcontent-%COMP%]   .selection-indicator[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6)}.item-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;height:100%}.item-title[_ngcontent-%COMP%]{font-size:1.125rem;font-weight:600;color:#111827;margin-bottom:4px}.item-subtitle[_ngcontent-%COMP%]{font-size:.875rem;color:#6b7280}.item-body[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:8px;font-size:.875rem;color:#4b5563}.item-body[_ngcontent-%COMP%]   .item-field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-weight:600;color:#6b7280;margin-right:4px}.item-footer[_ngcontent-%COMP%]{border-top:1px solid #e5e7eb;padding-top:12px;display:flex;justify-content:flex-end;gap:8px}.action-btn[_ngcontent-%COMP%]{background:none;border:1px solid #e5e7eb;border-radius:4px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#6b7280}.action-btn[_ngcontent-%COMP%]:hover:not(.disabled){background-color:#f3f4f6;color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6)}.action-btn.disabled[_ngcontent-%COMP%]{opacity:.5;cursor:not-allowed}.result-grid-empty[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px;text-align:center;color:#6b7280}.result-grid-empty[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%]{font-size:3rem;opacity:.5;margin-bottom:16px}.result-grid-empty[_ngcontent-%COMP%]   .empty-message[_ngcontent-%COMP%]{font-size:1.125rem;font-weight:500}.skeleton-line[_ngcontent-%COMP%]{background-color:#e5e7eb;border-radius:4px;animation:_ngcontent-%COMP%_pulse 1.5s infinite;margin-bottom:8px}.title[_ngcontent-%COMP%]{height:24px;width:70%}.subtitle[_ngcontent-%COMP%]{height:16px;width:40%}.content[_ngcontent-%COMP%]{height:14px;width:100%;margin-bottom:4px}@keyframes _ngcontent-%COMP%_pulse{0%{opacity:1}50%{opacity:.5}to{opacity:1}}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResultGridComponent, [{
    type: Component,
    args: [{
      selector: "app-result-grid",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="result-grid-container" [attr.data-columns]="columnsSignal()" [attr.data-hoverable]="hoverable">\r
    <div *ngIf="loadingSignal()" class="result-grid" [style.gap]="gridGap()">\r
        <div *ngFor="let s of skeletonItems()" class="result-grid-item skeleton">\r
            <div class="skeleton-line title"></div>\r
            <div class="skeleton-line subtitle"></div>\r
            <div class="skeleton-line content"></div>\r
            <div class="skeleton-line content"></div>\r
        </div>\r
    </div>\r
\r
    <div *ngIf="isEmpty()" class="result-grid-empty">\r
        <i [class]="emptyIcon" class="empty-icon"></i>\r
        <p class="empty-message">{{ emptyMessage }}</p>\r
    </div>\r
\r
    <div *ngIf="hasItems()" class="result-grid" [style.gap]="gridGap()">\r
        <div *ngFor="let item of itemsSignal(); trackBy: trackByItemId" class="result-grid-item"\r
            [class.selected]="isItemSelected(item)" [class.selectable]="selectable" (click)="onItemClick(item, $event)">\r
\r
            <div *ngIf="selectable" class="selection-indicator">\r
                <i [class]="isItemSelected(item) ? 'pi pi-check-circle' : 'pi pi-circle'"></i>\r
            </div>\r
\r
            <ng-container *ngIf="itemTemplate">\r
                <ng-container *ngTemplateOutlet="itemTemplate; context: { $implicit: item }"></ng-container>\r
            </ng-container>\r
\r
            <ng-container *ngIf="!itemTemplate">\r
                <div class="item-content">\r
                    <div class="item-header">\r
                        <div class="item-title">{{ item['title'] || item['name'] }}</div>\r
                        <div *ngIf="item['subtitle']" class="item-subtitle">{{ item['subtitle'] }}</div>\r
                    </div>\r
                    <div class="item-body">\r
                        <div *ngIf="item['status']" class="item-field"><span>Status:</span> {{ item['status'] }}</div>\r
                        <div *ngIf="item['priority']" class="item-field"><span>Priority:</span> {{ item['priority'] }}\r
                        </div>\r
                    </div>\r
                    <div *ngIf="actions.length > 0" class="item-footer">\r
                        <button *ngFor="let action of actions" type="button" class="action-btn"\r
                            [class.disabled]="action.disabled" [disabled]="action.disabled"\r
                            (click)="onActionClick(item, action, $event)">\r
                            <i [class]="action.icon"></i>\r
                        </button>\r
                    </div>\r
                </div>\r
            </ng-container>\r
        </div>\r
    </div>\r
</div>`,
      styles: ['.result-grid-container{width:100%;position:relative}.result-grid{display:grid;width:100%;grid-template-columns:1fr}@media (min-width: 768px){.result-grid{grid-template-columns:repeat(2,1fr)}}@media (min-width: 1200px){.result-grid{grid-template-columns:repeat(3,1fr)}}@media (min-width: 1200px){.result-grid-container[data-columns="4"] .result-grid{grid-template-columns:repeat(4,1fr)}}.result-grid-item{position:relative;background-color:var(--surface-card, #fff);border:1px solid var(--border-color, #e5e7eb);border-radius:8px;padding:16px;transition:all .2s}.result-grid-item.selectable:hover,.result-grid-container[data-hoverable=true] .result-grid-item:hover{border-color:var(--primary-color, #3b82f6);transform:translateY(-2px);box-shadow:0 4px 6px -1px #0000001a}.result-grid-item.selected{border-color:var(--primary-color, #3b82f6);background-color:#eff6ff}.selection-indicator{position:absolute;top:8px;right:8px;font-size:1.25rem;color:#9ca3af}.selected .selection-indicator{color:var(--primary-color, #3b82f6)}.item-content{display:flex;flex-direction:column;gap:12px;height:100%}.item-title{font-size:1.125rem;font-weight:600;color:#111827;margin-bottom:4px}.item-subtitle{font-size:.875rem;color:#6b7280}.item-body{flex:1;display:flex;flex-direction:column;gap:8px;font-size:.875rem;color:#4b5563}.item-body .item-field span{font-weight:600;color:#6b7280;margin-right:4px}.item-footer{border-top:1px solid #e5e7eb;padding-top:12px;display:flex;justify-content:flex-end;gap:8px}.action-btn{background:none;border:1px solid #e5e7eb;border-radius:4px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#6b7280}.action-btn:hover:not(.disabled){background-color:#f3f4f6;color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6)}.action-btn.disabled{opacity:.5;cursor:not-allowed}.result-grid-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px;text-align:center;color:#6b7280}.result-grid-empty .empty-icon{font-size:3rem;opacity:.5;margin-bottom:16px}.result-grid-empty .empty-message{font-size:1.125rem;font-weight:500}.skeleton-line{background-color:#e5e7eb;border-radius:4px;animation:pulse 1.5s infinite;margin-bottom:8px}.title{height:24px;width:70%}.subtitle{height:16px;width:40%}.content{height:14px;width:100%;margin-bottom:4px}@keyframes pulse{0%{opacity:1}50%{opacity:.5}to{opacity:1}}\n']
    }]
  }], null, {
    items: [{
      type: Input
    }],
    columns: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    emptyMessage: [{
      type: Input
    }],
    emptyIcon: [{
      type: Input
    }],
    selectable: [{
      type: Input
    }],
    selectedItems: [{
      type: Input
    }],
    itemTemplate: [{
      type: Input
    }],
    gap: [{
      type: Input
    }],
    hoverable: [{
      type: Input
    }],
    skeletonCount: [{
      type: Input
    }],
    actions: [{
      type: Input
    }],
    itemClick: [{
      type: Output
    }],
    itemSelect: [{
      type: Output
    }],
    actionClick: [{
      type: Output
    }]
  });
})();
var DEFAULT_PAGE_SIZE = 5;
var PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
var POLLING_INTERVAL_MS = 3e4;
var FILTER_DEBOUNCE_MS = 300;
var MIN_REASON_LENGTH = 10;
var MAX_REASON_LENGTH = 500;
var PROGRESS_WARNING_THRESHOLD = 70;
var PROGRESS_DANGER_THRESHOLD = 100;
var HOURS_IN_DAY = 24;
var MINUTES_IN_HOUR = 60;
var SlaListComponent = class _SlaListComponent {
  slaTrackerService;
  router;
  cdr;
  sharedService;
  caseDetailsService;
  toast;
  aceActionBtnStyle = {
    height: "32px",
    border: "1px solid var(--primary-light-1, #3333ff)",
    background: "transparent",
    color: "var(--color-primary, #3333ff)",
    borderRadius: "999px",
    padding: "0 0.85rem",
    fontSize: "13px",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    cursor: "pointer",
    transition: "all 0.18s ease",
    whiteSpace: "nowrap"
  };
  slaInstancesTableHeader = [{
    displayName: "Entity ID",
    property: "entityId",
    actualName: "entityId"
  }, {
    displayName: "Status",
    property: "status",
    actualName: "status"
  }, {
    displayName: "Entity Type",
    property: "entityType",
    actualName: "entityType"
  }, {
    displayName: "SLA Type",
    property: "slaType",
    actualName: "slaType"
  }, {
    displayName: "Priority",
    property: "priority",
    actualName: "priority"
  }, {
    displayName: "Target Date",
    property: "dueAt",
    actualName: "dueAt"
  }, {
    displayName: "Escalated",
    property: "isEscalated",
    actualName: "isEscalated"
  }, {
    displayName: "Remaining",
    property: "remainingMinutes",
    actualName: "remainingMinutes"
  }, {
    displayName: "Progress %",
    property: "percentageConsumed",
    actualName: "percentageConsumed"
  }, {
    displayName: "Action",
    property: "tblAction",
    actualName: "action"
  }];
  // Data properties
  slaInstances = [];
  filteredDataSource = [];
  totalCount = 0;
  isLoading = false;
  error = null;
  showSearch = true;
  get totalInstances() {
    return this.slaInstances.length;
  }
  get activeInstances() {
    return this.slaInstances.filter((i) => i.status === "ACTIVE").length;
  }
  get atRiskInstances() {
    return this.slaInstances.filter((i) => i.status === "AT_RISK" || i.isAtRisk).length;
  }
  get breachedInstances() {
    return this.slaInstances.filter((i) => i.status === "BREACHED").length;
  }
  get pausedInstances() {
    return this.slaInstances.filter((i) => i.status === "PAUSED").length;
  }
  // Pagination
  currentPage = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions = PAGE_SIZE_OPTIONS;
  // Pagination options for UIPaginationComponent
  paginationOptions = PAGE_SIZE_OPTIONS.map((size) => ({
    label: size.toString(),
    value: size
  }));
  // Filters
  filters = {};
  filterSubject = new Subject();
  // Search
  searchTerm = "";
  searchSubject = new Subject();
  isFilterVisible = false;
  // Sorting
  sortField = "";
  sortOrder = 1;
  // Filter Items for FilterSectionComponent
  filterItems = [{
    id: "status",
    label: "Status",
    type: "dropdown",
    value: [],
    options: [{
      label: "Active",
      value: "ACTIVE"
    }, {
      label: "At Risk",
      value: "AT_RISK"
    }, {
      label: "Breached",
      value: "BREACHED"
    }, {
      label: "Paused",
      value: "PAUSED"
    }, {
      label: "Achieved",
      value: "ACHIEVED"
    }, {
      label: "Cancelled",
      value: "CANCELLED"
    }],
    placeholder: "Select statuses",
    multiple: true,
    showFilter: true,
    showClear: true,
    showSelectAll: true
  }, {
    id: "priority",
    label: "Priority",
    type: "dropdown",
    value: [],
    options: [{
      label: "Critical",
      value: "CRITICAL"
    }, {
      label: "High",
      value: "HIGH"
    }, {
      label: "Medium",
      value: "MEDIUM"
    }, {
      label: "Low",
      value: "LOW"
    }, {
      label: "Standard",
      value: "STANDARD"
    }],
    placeholder: "Select priorities",
    multiple: true,
    showFilter: true,
    showClear: true,
    showSelectAll: true
  }, {
    id: "slaType",
    label: "SLA Type",
    type: "dropdown",
    value: [],
    options: [{
      label: "Resolution Time",
      value: "RESOLUTION_TIME"
    }, {
      label: "Response Time",
      value: "RESPONSE_TIME"
    }],
    placeholder: "Select SLA types",
    multiple: true,
    showClear: true,
    showSelectAll: true
  }, {
    id: "entityType",
    label: "Entity Type",
    type: "dropdown",
    value: [],
    options: [{
      label: "Case",
      value: "CASE"
    }, {
      label: "Task",
      value: "TASK"
    }, {
      label: "Inquiry",
      value: "INQUIRY"
    }],
    placeholder: "Select entity types",
    multiple: true,
    showClear: true,
    showSelectAll: true
  }, {
    id: "isAtRisk",
    label: "At Risk Only",
    type: "checkbox",
    value: false
  }, {
    id: "isBreached",
    label: "Breached Only",
    type: "checkbox",
    value: false
  }];
  get activeFilterCount() {
    let count = 0;
    this.filterItems.forEach((item) => {
      if (Array.isArray(item.value)) {
        if (item.value.length > 0) count++;
      } else if (item.type === "checkbox") {
        if (item.value === true) count++;
      } else if (item.value !== null && item.value !== void 0 && item.value !== "") {
        count++;
      }
    });
    return count;
  }
  get activeFiltersSummary() {
    if (this.activeFilterCount === 0) return "Filter and search";
    const labels = [];
    this.filterItems.forEach((item) => {
      if (Array.isArray(item.value)) {
        if (item.value.length > 0) labels.push(item.label);
      } else if (item.type === "checkbox") {
        if (item.value === true) labels.push(item.label);
      } else if (item.value !== null && item.value !== void 0 && item.value !== "") {
        labels.push(item.label);
      }
    });
    return "Filtered by: " + labels.join(", ");
  }
  // Pause/Resume dialog
  showPauseDialog = false;
  showResumeDialog = false;
  selectedInstance = null;
  actionReason = "";
  reasonError = "";
  // Constants for template
  PROGRESS_WARNING_THRESHOLD = PROGRESS_WARNING_THRESHOLD;
  PROGRESS_DANGER_THRESHOLD = PROGRESS_DANGER_THRESHOLD;
  MIN_REASON_LENGTH = MIN_REASON_LENGTH;
  MAX_REASON_LENGTH = MAX_REASON_LENGTH;
  destroy$ = new Subject();
  constructor(slaTrackerService, router, cdr, sharedService, caseDetailsService, toast) {
    this.slaTrackerService = slaTrackerService;
    this.router = router;
    this.cdr = cdr;
    this.sharedService = sharedService;
    this.caseDetailsService = caseDetailsService;
    this.toast = toast;
  }
  // Export properties
  isExportVisible = false;
  exportType = [{
    id: "EXCEL",
    name: "EXCEL"
  }, {
    id: "PDF",
    name: "PDF"
  }];
  orderBy = [{
    id: "ASC",
    name: "Ascending"
  }, {
    id: "DESC",
    name: "Descending"
  }];
  exportFormDetails = {
    columns: [{
      label: "Entity ID",
      key: "entityId",
      checked: true
    }, {
      label: "Entity Type",
      key: "entityType",
      checked: true
    }, {
      label: "SLA Type",
      key: "slaType",
      checked: true
    }, {
      label: "Priority",
      key: "priority",
      checked: true
    }, {
      label: "Status",
      key: "status",
      checked: true
    }, {
      label: "Target Date/Time",
      key: "dueAt",
      checked: true
    }, {
      label: "Escalated",
      key: "isEscalated",
      checked: true
    }, {
      label: "Remaining Time",
      key: "remainingMinutes",
      checked: true
    }, {
      label: "Progress",
      key: "percentageConsumed",
      checked: true
    }],
    exportType: "EXCEL",
    orderBy: "DESC",
    currentPageOnly: false,
    exportPage: "",
    noOfRecords: ""
  };
  saveFiltersToLocalStorage() {
    const filterArray = [];
    Object.keys(this.filters).forEach((key) => {
      const value = this.filters[key];
      if (value !== void 0 && value !== null && value !== "") {
        filterArray.push({
          [key]: value
        });
      }
    });
    if (this.searchTerm) {
      filterArray.push({
        entityId: this.searchTerm
      });
      filterArray.push({
        searchTerm: this.searchTerm
      });
    }
    localStorage.setItem("sla_filters", JSON.stringify(filterArray));
  }
  ngOnInit() {
    this.setupFilterDebounce();
    this.setupSearchDebounce();
    this.setupPolling();
    this.loadData();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupFilterDebounce() {
    this.filterSubject.pipe(debounceTime(FILTER_DEBOUNCE_MS), takeUntil(this.destroy$)).subscribe(() => {
      this.currentPage = 0;
      this.loadData();
    });
  }
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(FILTER_DEBOUNCE_MS), takeUntil(this.destroy$)).subscribe((term) => {
      this.filters.searchTerm = term;
      this.currentPage = 0;
      this.loadData();
    });
  }
  setupPolling() {
    merge(interval(POLLING_INTERVAL_MS).pipe(switchMap(() => this.loadSLAInstances()))).pipe(takeUntil(this.destroy$)).subscribe();
  }
  loadData() {
    this.loadSLAInstances().subscribe();
  }
  loadSLAInstances() {
    this.isLoading = true;
    this.sharedService.isLoading.next(true);
    this.error = null;
    this.cdr.markForCheck();
    return this.slaTrackerService.getAllSLAInstances(0, 1e3, {}).pipe(tap((response) => {
      if (response) {
        this.slaInstances = response.content || [];
        this.applyFilters();
      }
      this.isLoading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
    }), catchError((err) => {
      this.error = "Failed to load SLA instances. Please try again.";
      this.isLoading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
      console.error("Error loading SLA instances:", err);
      return of(null);
    }), shareReplay(1));
  }
  applyFilters() {
    let filtered = [...this.slaInstances];
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter((item) => item.entityId?.toLowerCase().includes(term) || item.slaType?.toLowerCase().includes(term) || item.status?.toLowerCase().includes(term));
    }
    if (this.filters.status) {
      filtered = filtered.filter((item) => item.status === this.filters.status);
    }
    if (this.filters.priority) {
      filtered = filtered.filter((item) => item.priority === this.filters.priority);
    }
    if (this.filters.slaType) {
      filtered = filtered.filter((item) => item.slaType === this.filters.slaType);
    }
    if (this.filters.entityType) {
      filtered = filtered.filter((item) => item.entityType === this.filters.entityType);
    }
    if (this.filters.isAtRisk !== void 0) {
      filtered = filtered.filter((item) => item.isAtRisk === this.filters.isAtRisk);
    }
    if (this.filters.isBreached !== void 0) {
      filtered = filtered.filter((item) => item.status === "BREACHED");
    }
    this.filteredDataSource = filtered;
    this.totalCount = filtered.length;
    this.cdr.markForCheck();
  }
  onPageChange(event) {
    this.currentPage = event.first !== void 0 && event.rows ? event.first / event.rows : 0;
    this.pageSize = event.rows || DEFAULT_PAGE_SIZE;
    this.loadData();
  }
  /**
   * Handle pagination change from UIPaginationComponent
   */
  onPaginationChange(event) {
    this.currentPage = (event.page || 1) - 1;
    this.pageSize = event.itemsPerPage || DEFAULT_PAGE_SIZE;
    this.loadData();
    this.cdr.markForCheck();
  }
  onSort(event) {
    this.sortField = event.field;
    this.sortOrder = event.order;
    this.loadData();
  }
  onSearch(term) {
    this.searchTerm = term;
    this.saveFiltersToLocalStorage();
    this.searchSubject.next(term);
  }
  onSearchInput(event) {
    const value = event.target.value;
    this.searchTerm = value;
    this.saveFiltersToLocalStorage();
    this.searchSubject.next(value);
  }
  onFilterChange() {
    this.filterSubject.next();
  }
  /**
   * Handle filter item changes from FilterSectionComponent
   */
  onFilterItemChange(event) {
    const {
      filterId,
      value
    } = event;
    const filterItem = this.filterItems.find((f) => f.id === filterId);
    if (filterItem) {
      filterItem.value = value;
    }
    this.filterItems = [...this.filterItems];
    switch (filterId) {
      case "status":
        this.filters.status = Array.isArray(value) && value.length > 0 ? value[0] : void 0;
        break;
      case "priority":
        this.filters.priority = Array.isArray(value) && value.length > 0 ? value[0] : void 0;
        break;
      case "slaType":
        this.filters.slaType = Array.isArray(value) && value.length > 0 ? value[0] : void 0;
        break;
      case "entityType":
        this.filters.entityType = Array.isArray(value) && value.length > 0 ? value[0] : void 0;
        break;
      case "isAtRisk":
        this.filters.isAtRisk = value || void 0;
        break;
      case "isBreached":
        this.filters.isBreached = value || void 0;
        break;
    }
    this.filterSubject.next();
    this.saveFiltersToLocalStorage();
    this.cdr.markForCheck();
  }
  /**
   * Check if any filters are active
   */
  get hasActiveFilters() {
    const hasFilterValues = this.filterItems.some((item) => {
      if (item.type === "checkbox") {
        return item.value === true;
      }
      if (Array.isArray(item.value)) {
        return item.value.length > 0;
      }
      return item.value !== null && item.value !== void 0 && item.value !== "";
    });
    return !!(this.searchTerm || hasFilterValues);
  }
  clearFilters() {
    this.filters = {};
    this.searchTerm = "";
    this.currentPage = 0;
    this.filterItems.forEach((item) => {
      if (item.type === "checkbox") {
        item.value = false;
      } else if (item.multiple) {
        item.value = [];
      } else {
        item.value = null;
      }
    });
    this.filterItems = [...this.filterItems];
    this.saveFiltersToLocalStorage();
    this.loadData();
    this.cdr.markForCheck();
  }
  getFilterOptions(filterId) {
    return this.filterItems.find((f) => f.id === filterId)?.options || [];
  }
  updateFilterValue(filterId, value) {
    const filterItem = this.filterItems.find((f) => f.id === filterId);
    if (filterItem) {
      filterItem.value = value;
    }
    switch (filterId) {
      case "status":
        this.filters.status = value;
        break;
      case "priority":
        this.filters.priority = value;
        break;
      case "slaType":
        this.filters.slaType = value;
        break;
      case "entityType":
        this.filters.entityType = value;
        break;
      case "isAtRisk":
        this.filters.isAtRisk = value;
        break;
      case "isBreached":
        this.filters.isBreached = value;
        break;
    }
    this.cdr.markForCheck();
  }
  getFilterValue(filterId) {
    const filterItem = this.filterItems.find((f) => f.id === filterId);
    return filterItem ? filterItem.value : null;
  }
  onInlineFilterChange(filterId, value) {
    this.updateFilterValue(filterId, value);
    this.applyFilters();
    this.cdr.markForCheck();
  }
  applyFilter() {
    this.saveFiltersToLocalStorage();
    this.currentPage = 0;
    this.loadData();
  }
  /**
   * Handle column sort
   */
  onSortColumn(field) {
    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 1 ? -1 : 1;
    } else {
      this.sortField = field;
      this.sortOrder = 1;
    }
    this.loadData();
  }
  /**
   * Get sort icon for column
   */
  getSortIcon(field) {
    if (this.sortField !== field) {
      return "pi pi-sort-alt";
    }
    return this.sortOrder === 1 ? "pi pi-sort-amount-up-alt" : "pi pi-sort-amount-down";
  }
  onRefresh() {
    this.loadData();
  }
  viewDetails(instance) {
    this.router.navigate(["/sla", "instances", instance.id]);
  }
  openPauseDialog(instance) {
    this.selectedInstance = instance;
    this.actionReason = "";
    this.reasonError = "";
    this.showPauseDialog = true;
    this.cdr.markForCheck();
  }
  openResumeDialog(instance) {
    this.selectedInstance = instance;
    this.actionReason = "";
    this.reasonError = "";
    this.showResumeDialog = true;
    this.cdr.markForCheck();
  }
  validateReason() {
    if (!this.actionReason || this.actionReason.trim().length < MIN_REASON_LENGTH) {
      this.reasonError = `Reason must be at least ${MIN_REASON_LENGTH} characters.`;
      return false;
    }
    if (this.actionReason.length > MAX_REASON_LENGTH) {
      this.reasonError = `Reason must not exceed ${MAX_REASON_LENGTH} characters.`;
      return false;
    }
    this.reasonError = "";
    return true;
  }
  confirmPause() {
    if (!this.validateReason() || !this.selectedInstance) {
      return;
    }
    const request = {
      pausedBy: "current-user",
      // TODO: Get from auth service
      reason: this.actionReason
    };
    this.sharedService.isLoading.next(true);
    this.slaTrackerService.pauseSLAInstance(this.selectedInstance.id, request).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.showPauseDialog = false;
        this.sharedService.isLoading.next(false);
        this.toast.success("SLA instance paused successfully");
        this.loadData();
      },
      error: (err) => {
        this.reasonError = "Failed to pause SLA instance. Please try again.";
        this.sharedService.isLoading.next(false);
        this.toast.error("Failed to pause SLA instance", "Error");
        console.error("Error pausing SLA:", err);
        this.cdr.markForCheck();
      }
    });
  }
  confirmResume() {
    if (!this.validateReason() || !this.selectedInstance) {
      return;
    }
    const request = {
      resumedBy: "current-user",
      // TODO: Get from auth service
      reason: this.actionReason
    };
    this.sharedService.isLoading.next(true);
    this.slaTrackerService.resumeSLAInstance(this.selectedInstance.id, request).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.showResumeDialog = false;
        this.sharedService.isLoading.next(false);
        this.toast.success("SLA instance resumed successfully");
        this.loadData();
      },
      error: (err) => {
        this.reasonError = "Failed to resume SLA instance. Please try again.";
        this.sharedService.isLoading.next(false);
        this.toast.error("Failed to resume SLA instance", "Error");
        console.error("Error resuming SLA:", err);
        this.cdr.markForCheck();
      }
    });
  }
  // Helper methods for template
  getStatusSeverity(status) {
    const severityMap = {
      "ACTIVE": "success",
      "AT_RISK": "warning",
      "BREACHED": "danger",
      "PAUSED": "secondary",
      "ACHIEVED": "info",
      "CANCELLED": "contrast"
    };
    return severityMap[status] || "secondary";
  }
  getPrioritySeverity(priority) {
    const severityMap = {
      "CRITICAL": "warning",
      "HIGH": "danger",
      "MEDIUM": "info",
      "LOW": "success"
    };
    return severityMap[priority] || "secondary";
  }
  getProgressSeverity(percentage) {
    if (percentage >= PROGRESS_DANGER_THRESHOLD) return "danger";
    if (percentage >= PROGRESS_WARNING_THRESHOLD) return "warning";
    return "success";
  }
  formatRemainingTime(minutes) {
    if (minutes < 0) {
      return `Overdue by ${this.formatDuration(Math.abs(minutes))}`;
    }
    return this.formatDuration(minutes);
  }
  formatDuration(minutes) {
    const days = Math.floor(minutes / (HOURS_IN_DAY * MINUTES_IN_HOUR));
    const hours = Math.floor(minutes % (HOURS_IN_DAY * MINUTES_IN_HOUR) / MINUTES_IN_HOUR);
    const mins = Math.floor(minutes % MINUTES_IN_HOUR);
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (mins > 0 || parts.length === 0) parts.push(`${mins}m`);
    return parts.join(" ");
  }
  canPause(instance) {
    return instance.status === "ACTIVE" && !instance.isPaused;
  }
  canResume(instance) {
    return instance.isPaused;
  }
  updateFormData(event, key, index) {
    if (index !== void 0) {
      this.exportFormDetails.columns[index].checked = event;
    } else {
      this.exportFormDetails[key] = event;
      if (key === "currentPageOnly" && event) {
        this.exportFormDetails.exportPage = this.currentPage + 1;
        this.exportFormDetails.noOfRecords = this.pageSize;
      } else if (key === "currentPageOnly" && !event) {
        this.exportFormDetails.exportPage = "";
        this.exportFormDetails.noOfRecords = "";
      }
    }
    this.cdr.markForCheck();
  }
  exportToExcel() {
    this.isExportVisible = true;
    this.cdr.markForCheck();
  }
  exportData() {
    const selectedColumns = this.exportFormDetails.columns.filter((col) => col.checked).map((col) => col.key);
    if (selectedColumns.length === 0) {
      this.toast.warning("No column selected to export");
      return;
    }
    if (this.filteredDataSource.length === 0) {
      this.toast.warning("No records to export");
      return;
    }
    const storedFiltersArray = JSON.parse(localStorage.getItem("sla_filters") || "[]");
    const payload = {
      neededColumns: selectedColumns,
      orderBy: this.exportFormDetails.orderBy,
      page: this.exportFormDetails.exportPage ? Number(this.exportFormDetails.exportPage) : "all",
      noOfRecords: this.exportFormDetails.noOfRecords ? Number(this.exportFormDetails.noOfRecords) : "all"
    };
    if (this.searchTerm) {
      const Id = this.filteredDataSource.map((item) => item.id);
      payload.ids = Id;
    } else {
      payload.filter = storedFiltersArray;
    }
    this.sharedService.isLoading.next(true);
    this.caseDetailsService.getExportData(payload, "SLA_INSTANCE", this.exportFormDetails.exportType).subscribe({
      next: (response) => {
        this.isExportVisible = false;
        const defaultName = this.exportFormDetails.exportType === "EXCEL" ? "sla_instances.xlsx" : `sla_instances.${this.exportFormDetails.exportType.toLowerCase()}`;
        this.downloadFile(response.body, response.headers, defaultName);
        this.sharedService.isLoading.next(false);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error("Export failed:", err);
        this.sharedService.isLoading.next(false);
        this.cdr.markForCheck();
      }
    });
  }
  downloadFile(data, headers, fallbackName) {
    let filename = fallbackName;
    const contentDisposition = headers.get("content-disposition");
    if (contentDisposition) {
      const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
      if (match != null && match[1]) {
        filename = match[1].replace(/['"]/g, "");
      }
    }
    const contentType = headers.get("content-type") ?? "application/octet-stream";
    const blob = new Blob([data], {
      type: contentType
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
  /**
   * Convert SLA status to lowercase for UiStatusBadgeComponent
   */
  getSLAStatusValue(status) {
    const statusMap = {
      "ACTIVE": "active",
      "BREACHED": "breached",
      "PAUSED": "paused",
      "ACHIEVED": "achieved"
    };
    return statusMap[status] || "active";
  }
  /**
   * Convert priority to lowercase for UiStatusBadgeComponent
   */
  getPriorityStatusValue(priority) {
    const priorityMap = {
      "CRITICAL": "critical",
      "HIGH": "high",
      "MEDIUM": "medium",
      "LOW": "low"
    };
    return priorityMap[priority] || "low";
  }
  /**
   * Get action menu items for an SLA instance
   */
  getActionMenuItems(instance) {
    const items = [{
      label: "View Details",
      icon: "pi pi-eye",
      command: () => this.viewDetails(instance)
    }];
    if (this.canPause(instance)) {
      items.push({
        label: "Pause SLA",
        icon: "pi pi-pause",
        command: () => this.openPauseDialog(instance)
      });
    }
    if (this.canResume(instance)) {
      items.push({
        label: "Resume SLA",
        icon: "pi pi-play",
        command: () => this.openResumeDialog(instance)
      });
    }
    return items;
  }
  /**
   * Get badge class for priority
   */
  getPriorityBadgeClass(priority) {
    const p = priority?.toUpperCase();
    if (p === "CRITICAL" || p === "HIGH") return "badge-red";
    if (p === "MEDIUM") return "badge-yellow";
    return "badge-green";
  }
  /**
   * Get badge class for SLA status
   */
  getSlaStatusBadgeClass(status) {
    const s = status?.toUpperCase();
    if (s === "BREACHED" || s === "AT_RISK") return "badge-red";
    if (s === "ACTIVE" || s === "ACHIEVED") return "badge-green";
    if (s === "PAUSED") return "badge-yellow";
    return "badge-blue-light";
  }
  /**
   * Get appropriate icon for status
   */
  getStatusIcon(status) {
    const s = status?.toUpperCase();
    if (s === "BREACHED") return "pi pi-times-circle";
    if (s === "AT_RISK") return "pi pi-exclamation-triangle";
    if (s === "ACTIVE" || s === "ACHIEVED") return "pi pi-check-circle";
    if (s === "PAUSED") return "pi pi-pause-circle";
    if (s === "CRITICAL") return "pi pi-exclamation-circle";
    return "";
  }
  static \u0275fac = function SlaListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaListComponent)(\u0275\u0275directiveInject(SlaTrackerService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(SharedService), \u0275\u0275directiveInject(CaseDetailsService), \u0275\u0275directiveInject(ToastrService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaListComponent,
    selectors: [["app-sla-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 90,
    vars: 46,
    consts: [[1, "sla-list-container", "ace-list-page"], [1, "sla-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "sla-list-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "filter-badge-inline"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "pi pi-refresh", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "pi", "pi-list"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "pi", "pi-play-circle"], [1, "metric-card", "metric-at-risk"], [1, "pi", "pi-exclamation-triangle"], [1, "metric-card", "metric-breached"], [1, "pi", "pi-times-circle"], [1, "metric-card", "metric-paused"], [1, "pi", "pi-pause-circle"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["tblToolbar", "v", 3, "onViewClick", "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], [3, "visibleChange", "visible", "title", "size", "showFooter", "showDefaultFooter"], ["body", "", 1, "dialog-content"], [1, "mb-3"], [1, "text-primary"], [1, "mb-2"], ["placeholder", "Enter reason for pausing...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "error-text", "text-danger", "d-block", "mt-1"], [1, "char-count", "mt-2", "text-muted", "small", "text-end"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2"], ["buttonType", "button", "buttonText", "Cancel", "severity", "secondary", 3, "btnClick"], ["buttonType", "button", "buttonText", "Pause SLA", "btnIcon", "pi pi-pause", "severity", "danger", 3, "btnClick", "disabled"], ["placeholder", "Enter reason for resuming...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], ["buttonType", "button", "buttonText", "Resume SLA", "btnIcon", "pi pi-play", "severity", "success", 3, "btnClick", "disabled"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Status", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Priority", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "SLA Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Entity Type", 3, "optionSelected", "dropdownData", "ngModel", "hasLabel", "filterDropdown"], [1, "ace-filter-toggles"], [1, "ace-check-label"], [3, "ngModelChange", "binary", "ngModel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click", "disabled"], [1, "pi", "pi-filter-slash"]],
    template: function SlaListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-sla-navigation");
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "span", 3);
        \u0275\u0275text(5, "SLA Instances");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
        \u0275\u0275listener("click", function SlaListComponent_Template_button_click_7_listener() {
          return ctx.isFilterVisible = !ctx.isFilterVisible;
        });
        \u0275\u0275element(8, "i");
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "Filters");
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, SlaListComponent_Conditional_11_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "app-button", 7);
        \u0275\u0275listener("btnClick", function SlaListComponent_Template_app_button_btnClick_12_listener() {
          return ctx.onRefresh();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(13, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "div", 10)(17, "div", 11);
        \u0275\u0275element(18, "i", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 13)(20, "div", 14);
        \u0275\u0275text(21, "Total Instances");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 15);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(24, "div", 16)(25, "div", 11);
        \u0275\u0275element(26, "i", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 13)(28, "div", 14);
        \u0275\u0275text(29, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 15);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "div", 18)(33, "div", 11);
        \u0275\u0275element(34, "i", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 13)(36, "div", 14);
        \u0275\u0275text(37, "At Risk");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "div", 15);
        \u0275\u0275text(39);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(40, "div", 20)(41, "div", 11);
        \u0275\u0275element(42, "i", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "div", 13)(44, "div", 14);
        \u0275\u0275text(45, "Breached");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "div", 15);
        \u0275\u0275text(47);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(48, "div", 22)(49, "div", 11);
        \u0275\u0275element(50, "i", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "div", 13)(52, "div", 14);
        \u0275\u0275text(53, "Paused");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 15);
        \u0275\u0275text(55);
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(56, SlaListComponent_Conditional_56_Template, 22, 21, "div", 24);
        \u0275\u0275elementStart(57, "app-tablev2", 25);
        \u0275\u0275listener("onViewClick", function SlaListComponent_Template_app_tablev2_onViewClick_57_listener($event) {
          return ctx.viewDetails($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(58, "app-ui-modal", 26);
        \u0275\u0275twoWayListener("visibleChange", function SlaListComponent_Template_app_ui_modal_visibleChange_58_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showPauseDialog, $event) || (ctx.showPauseDialog = $event);
          return $event;
        });
        \u0275\u0275elementStart(59, "div", 27)(60, "p", 28);
        \u0275\u0275text(61, "You are about to pause SLA instance: ");
        \u0275\u0275elementStart(62, "strong", 29);
        \u0275\u0275text(63);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "p", 30);
        \u0275\u0275text(65);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "textarea", 31);
        \u0275\u0275twoWayListener("ngModelChange", function SlaListComponent_Template_textarea_ngModelChange_66_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.actionReason, $event) || (ctx.actionReason = $event);
          return $event;
        });
        \u0275\u0275listener("input", function SlaListComponent_Template_textarea_input_66_listener() {
          return ctx.validateReason();
        });
        \u0275\u0275text(67, "        ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(68, SlaListComponent_Conditional_68_Template, 2, 1, "small", 32);
        \u0275\u0275elementStart(69, "div", 33);
        \u0275\u0275text(70);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(71, "div", 34)(72, "app-button", 35);
        \u0275\u0275listener("btnClick", function SlaListComponent_Template_app_button_btnClick_72_listener() {
          return ctx.showPauseDialog = false;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(73, "app-button", 36);
        \u0275\u0275listener("btnClick", function SlaListComponent_Template_app_button_btnClick_73_listener() {
          return ctx.confirmPause();
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(74, "app-ui-modal", 26);
        \u0275\u0275twoWayListener("visibleChange", function SlaListComponent_Template_app_ui_modal_visibleChange_74_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showResumeDialog, $event) || (ctx.showResumeDialog = $event);
          return $event;
        });
        \u0275\u0275elementStart(75, "div", 27)(76, "p", 28);
        \u0275\u0275text(77, "You are about to resume SLA instance: ");
        \u0275\u0275elementStart(78, "strong", 29);
        \u0275\u0275text(79);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(80, "p", 30);
        \u0275\u0275text(81);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(82, "textarea", 37);
        \u0275\u0275twoWayListener("ngModelChange", function SlaListComponent_Template_textarea_ngModelChange_82_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.actionReason, $event) || (ctx.actionReason = $event);
          return $event;
        });
        \u0275\u0275listener("input", function SlaListComponent_Template_textarea_input_82_listener() {
          return ctx.validateReason();
        });
        \u0275\u0275text(83, "        ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(84, SlaListComponent_Conditional_84_Template, 2, 1, "small", 32);
        \u0275\u0275elementStart(85, "div", 33);
        \u0275\u0275text(86);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(87, "div", 34)(88, "app-button", 35);
        \u0275\u0275listener("btnClick", function SlaListComponent_Template_app_button_btnClick_88_listener() {
          return ctx.showResumeDialog = false;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(89, "app-button", 38);
        \u0275\u0275listener("btnClick", function SlaListComponent_Template_app_button_btnClick_89_listener() {
          return ctx.confirmResume();
        });
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275classProp("active", ctx.isFilterVisible);
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.activeFilterCount > 0 ? "pi pi-filter-fill" : "pi pi-filter");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.activeFilterCount > 0 ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.totalInstances);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.activeInstances);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.atRiskInstances);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.breachedInstances);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.pausedInstances);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isFilterVisible ? 56 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("tblData", ctx.filteredDataSource)("tblHeader", ctx.slaInstancesTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", ctx.pageSize);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showPauseDialog);
        \u0275\u0275property("title", "Pause SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.selectedInstance == null ? null : ctx.selectedInstance.entityId);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Please provide a reason for pausing this SLA (minimum ", ctx.MIN_REASON_LENGTH, " characters): ");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.actionReason);
        \u0275\u0275property("rows", 4)("maxLength", ctx.MAX_REASON_LENGTH);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reasonError ? 68 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", ctx.actionReason.length, " / ", ctx.MAX_REASON_LENGTH, " characters ");
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.actionReason || ctx.actionReason.length < ctx.MIN_REASON_LENGTH);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showResumeDialog);
        \u0275\u0275property("title", "Resume SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.selectedInstance == null ? null : ctx.selectedInstance.entityId);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Please provide a reason for resuming this SLA (minimum ", ctx.MIN_REASON_LENGTH, " characters): ");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.actionReason);
        \u0275\u0275property("rows", 4)("maxLength", ctx.MAX_REASON_LENGTH);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reasonError ? 84 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", ctx.actionReason.length, " / ", ctx.MAX_REASON_LENGTH, " characters ");
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.actionReason || ctx.actionReason.length < ctx.MIN_REASON_LENGTH);
      }
    },
    dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, BreadcrumbComponent, ButtonComponent, Tablev2Component, SlaNavigationComponent, UiModalComponent, TableModule, CheckboxModule, Checkbox, TooltipModule, InputComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}@media (max-width: 1200px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-at-risk[_ngcontent-%COMP%]{border-left-color:#f59e0b}.metric-card.metric-at-risk[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.metric-card.metric-breached[_ngcontent-%COMP%]{border-left-color:#ef4444}.metric-card.metric-breached[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.metric-card.metric-paused[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-paused[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}.dialog-content[_ngcontent-%COMP%]   textarea.no-resize[_ngcontent-%COMP%]{resize:none}.dialog-content[_ngcontent-%COMP%]   .char-count[_ngcontent-%COMP%], .dialog-content[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%]{font-size:.8rem}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaListComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-list",
      standalone: true,
      imports: [CommonModule, FormsModule, RouterLink, BreadcrumbComponent, ButtonComponent, Tablev2Component, SlaNavigationComponent, FilterSectionComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent, DecimalPipe, TableModule, CheckboxModule, TooltipModule, InputComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="sla-list-container ace-list-page">\r
    <app-sla-navigation></app-sla-navigation>\r
\r
    <div class="sla-list-header ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="sla-list-title ace-list-title">SLA Instances</span>\r
        </div>\r
        <div class="header-actions ace-list-actions">\r
            <button type="button" class="ace-filter-chip" [class.active]="isFilterVisible"\r
                (click)="isFilterVisible = !isFilterVisible">\r
                <i [class]="activeFilterCount > 0 ? 'pi pi-filter-fill' : 'pi pi-filter'"></i>\r
                <span>Filters</span>\r
                @if (activeFilterCount > 0) {\r
                <span class="filter-badge-inline">{{ activeFilterCount }}</span>\r
                }\r
            </button>\r
            <app-button\r
                buttonType="button"\r
                buttonText="Refresh"\r
                btnIcon="pi pi-refresh"\r
                [buttonCustomStyle]="aceActionBtnStyle"\r
                (btnClick)="onRefresh()">\r
            </app-button>\r
            <app-breadcrumb></app-breadcrumb>\r
        </div>\r
    </div>\r
\r
    <!-- Metrics -->\r
    <div class="section-card metrics-section">\r
        <div class="metrics-grid">\r
            <div class="metric-card metric-total">\r
                <div class="metric-icon"><i class="pi pi-list"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Total Instances</div>\r
                    <div class="metric-value">{{ totalInstances }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-active">\r
                <div class="metric-icon"><i class="pi pi-play-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Active</div>\r
                    <div class="metric-value">{{ activeInstances }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-at-risk">\r
                <div class="metric-icon"><i class="pi pi-exclamation-triangle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">At Risk</div>\r
                    <div class="metric-value">{{ atRiskInstances }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-breached">\r
                <div class="metric-icon"><i class="pi pi-times-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Breached</div>\r
                    <div class="metric-value">{{ breachedInstances }}</div>\r
                </div>\r
            </div>\r
            <div class="metric-card metric-paused">\r
                <div class="metric-icon"><i class="pi pi-pause-circle"></i></div>\r
                <div class="metric-body">\r
                    <div class="metric-label">Paused</div>\r
                    <div class="metric-value">{{ pausedInstances }}</div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Inline Filter Section -->\r
    @if (isFilterVisible) {\r
    <div class="section-container ace-template-container ace-filter-section">\r
        <div class="section-title">Filters</div>\r
        <div class="section-content ace-template-container__body">\r
            <div class="ace-filter-grid">\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('status')"\r
                    [ngModel]="getFilterValue('status')" (optionSelected)="onInlineFilterChange('status', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Status" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('priority')"\r
                    [ngModel]="getFilterValue('priority')" (optionSelected)="onInlineFilterChange('priority', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Priority" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('slaType')"\r
                    [ngModel]="getFilterValue('slaType')" (optionSelected)="onInlineFilterChange('slaType', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="SLA Type" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
                <app-input inputType="dropdown" [dropdownData]="getFilterOptions('entityType')"\r
                    [ngModel]="getFilterValue('entityType')" (optionSelected)="onInlineFilterChange('entityType', $event)"\r
                    dropdownOptionValue="label" dropdownOptionId="value"\r
                    inputLabel="Entity Type" [hasLabel]="true" [filterDropdown]="true">\r
                </app-input>\r
            </div>\r
            <div class="ace-filter-toggles">\r
                <label class="ace-check-label">\r
                    <p-checkbox [binary]="true" [ngModel]="filters.isAtRisk"\r
                        (ngModelChange)="onInlineFilterChange('isAtRisk', $event)">\r
                    </p-checkbox>\r
                    <span>At Risk Only</span>\r
                </label>\r
                <label class="ace-check-label">\r
                    <p-checkbox [binary]="true" [ngModel]="filters.isBreached"\r
                        (ngModelChange)="onInlineFilterChange('isBreached', $event)">\r
                    </p-checkbox>\r
                    <span>Breached Only</span>\r
                </label>\r
            </div>\r
            <div class="ace-filter-actions">\r
                <button type="button" class="ace-filter-clear-btn" [disabled]="!hasActiveFilters"\r
                    (click)="clearFilters()">\r
                    <i class="pi pi-filter-slash"></i>\r
                    Clear All Filters\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
    }\r
\r
    <!-- Data Table -->\r
    <app-tablev2\r
        [tblData]="filteredDataSource"\r
        [tblHeader]="slaInstancesTableHeader"\r
        tblToolbar="v"\r
        [hasAdd]="false"\r
        [canExport]="true"\r
        [canRefresh]="false"\r
        [rows]="pageSize"\r
        (onViewClick)="viewDetails($event)">\r
    </app-tablev2>\r
\r
</div>\r
\r
<!-- Pause Dialog -->\r
<app-ui-modal [(visible)]="showPauseDialog" [title]="'Pause SLA Instance'" [size]="'medium'"\r
    [showFooter]="true" [showDefaultFooter]="false">\r
    <div body class="dialog-content">\r
        <p class="mb-3">You are about to pause SLA instance:\r
            <strong class="text-primary">{{ selectedInstance?.entityId }}</strong>\r
        </p>\r
        <p class="mb-2">Please provide a reason for pausing this SLA\r
            (minimum {{ MIN_REASON_LENGTH }} characters):\r
        </p>\r
        <textarea [(ngModel)]="actionReason" [rows]="4" [maxLength]="MAX_REASON_LENGTH"\r
            placeholder="Enter reason for pausing..." class="form-control w-100 no-resize"\r
            (input)="validateReason()">\r
        </textarea>\r
        @if (reasonError) {\r
        <small class="error-text text-danger d-block mt-1">{{ reasonError }}</small>\r
        }\r
        <div class="char-count mt-2 text-muted small text-end">\r
            {{ actionReason.length }} / {{ MAX_REASON_LENGTH }} characters\r
        </div>\r
    </div>\r
    <div footer class="d-flex justify-content-end gap-2">\r
        <app-button buttonType="button" buttonText="Cancel" severity="secondary"\r
            (btnClick)="showPauseDialog = false">\r
        </app-button>\r
        <app-button buttonType="button" buttonText="Pause SLA" btnIcon="pi pi-pause"\r
            severity="danger" [disabled]="!actionReason || actionReason.length < MIN_REASON_LENGTH"\r
            (btnClick)="confirmPause()">\r
        </app-button>\r
    </div>\r
</app-ui-modal>\r
\r
<!-- Resume Dialog -->\r
<app-ui-modal [(visible)]="showResumeDialog" [title]="'Resume SLA Instance'" [size]="'medium'"\r
    [showFooter]="true" [showDefaultFooter]="false">\r
    <div body class="dialog-content">\r
        <p class="mb-3">You are about to resume SLA instance:\r
            <strong class="text-primary">{{ selectedInstance?.entityId }}</strong>\r
        </p>\r
        <p class="mb-2">Please provide a reason for resuming this SLA\r
            (minimum {{ MIN_REASON_LENGTH }} characters):\r
        </p>\r
        <textarea [(ngModel)]="actionReason" [rows]="4" [maxLength]="MAX_REASON_LENGTH"\r
            placeholder="Enter reason for resuming..." class="form-control w-100 no-resize"\r
            (input)="validateReason()">\r
        </textarea>\r
        @if (reasonError) {\r
        <small class="error-text text-danger d-block mt-1">{{ reasonError }}</small>\r
        }\r
        <div class="char-count mt-2 text-muted small text-end">\r
            {{ actionReason.length }} / {{ MAX_REASON_LENGTH }} characters\r
        </div>\r
    </div>\r
    <div footer class="d-flex justify-content-end gap-2">\r
        <app-button buttonType="button" buttonText="Cancel" severity="secondary"\r
            (btnClick)="showResumeDialog = false">\r
        </app-button>\r
        <app-button buttonType="button" buttonText="Resume SLA" btnIcon="pi pi-play"\r
            severity="success" [disabled]="!actionReason || actionReason.length < MIN_REASON_LENGTH"\r
            (btnClick)="confirmResume()">\r
        </app-button>\r
    </div>\r
</app-ui-modal>\r
\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}@media (max-width: 1200px){.metrics-grid{grid-template-columns:repeat(3,1fr)}}@media (max-width: 768px){.metrics-grid{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid{grid-template-columns:1fr}}.metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card .metric-body{flex:1;min-width:0}.metric-card .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.metric-card .metric-value{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total{border-left-color:#6366f1}.metric-card.metric-total .metric-icon{background:#6366f11f;color:#6366f1}.metric-card.metric-active{border-left-color:#22c55e}.metric-card.metric-active .metric-icon{background:#22c55e1f;color:#16a34a}.metric-card.metric-at-risk{border-left-color:#f59e0b}.metric-card.metric-at-risk .metric-icon{background:#f59e0b1f;color:#d97706}.metric-card.metric-breached{border-left-color:#ef4444}.metric-card.metric-breached .metric-icon{background:#ef44441f;color:#dc2626}.metric-card.metric-paused{border-left-color:#94a3b8}.metric-card.metric-paused .metric-icon{background:#94a3b81f;color:#475569}.dialog-content textarea.no-resize{resize:none}.dialog-content .char-count,.dialog-content .error-text{font-size:.8rem}\n"]
    }]
  }], () => [{
    type: SlaTrackerService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }, {
    type: SharedService
  }, {
    type: CaseDetailsService
  }, {
    type: ToastrService
  }], null);
})();
export {
  SlaListComponent
};
