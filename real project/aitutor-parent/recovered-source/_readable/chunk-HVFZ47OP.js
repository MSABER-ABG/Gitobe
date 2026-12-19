import {
  CalendarType,
  EntityType,
  Priority,
  SLAType
} from "./chunk-JEWEHLBC.js";
import {
  InputTextareaModule
} from "./chunk-7QABASID.js";
import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  ActivatedRoute,
  AutoFocus,
  AutoFocusModule,
  ButtonComponent,
  ButtonModule,
  CardModule,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  ContentChildren,
  DOCUMENT,
  DropdownModule,
  ElementRef,
  EventEmitter,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  Inject,
  Input,
  InputComponent,
  InputNumberModule,
  InputSwitchModule,
  InputTextModule,
  MultiSelectModule,
  NG_VALUE_ACCESSOR,
  NgClass,
  NgControlStatus,
  NgControlStatusGroup,
  NgForOf,
  NgIf,
  NgModule,
  NgStyle,
  NgTemplateOutlet,
  Output,
  PrimeNGConfig,
  PrimeTemplate,
  ReactiveFormsModule,
  Router,
  SharedModule,
  SharedService,
  Subject,
  TimesCircleIcon,
  TimesIcon,
  ToastrService,
  UniqueComponentId,
  Validators,
  ViewChild,
  ViewEncapsulation$1,
  booleanAttribute,
  catchError,
  combineLatest,
  forwardRef,
  numberAttribute,
  of,
  setClassMetadata,
  switchMap,
  takeUntil,
  tap,
  throwError,
  \u0275NgNoValidate,
  \u0275\u0275InputTransformsFeature,
  \u0275\u0275ProvidersFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275contentQuery,
  \u0275\u0275defineComponent,
  \u0275\u0275defineInjector,
  \u0275\u0275defineNgModule,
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
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275pureFunction1,
  \u0275\u0275pureFunction4,
  \u0275\u0275queryRefresh,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
var _c0 = ["inputtext"];
var _c1 = ["container"];
var _c2 = (a0, a1, a2, a3) => ({
  "p-chips p-component p-input-wrapper": true,
  "p-disabled": a0,
  "p-focus": a1,
  "p-inputwrapper-filled": a2,
  "p-inputwrapper-focus": a3
});
var _c3 = (a0) => ({
  "p-inputtext p-chips-multiple-container": true,
  "p-variant-filled": a0
});
var _c4 = (a0) => ({
  "p-chips-clearable": a0
});
var _c5 = (a0) => ({
  "p-chips-token": true,
  "p-focus": a0
});
var _c6 = (a0) => ({
  $implicit: a0
});
function Chips_li_3_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function Chips_li_3_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275attribute("data-pc-section", "label");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.field ? ctx_r3.resolveFieldData(item_r3, ctx_r3.field) : item_r3);
  }
}
function Chips_li_3_ng_container_4_TimesCircleIcon_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "TimesCircleIcon", 15);
    \u0275\u0275listener("click", function Chips_li_3_ng_container_4_TimesCircleIcon_1_Template_TimesCircleIcon_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const i_r6 = \u0275\u0275nextContext(2).index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeItem($event, i_r6));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("styleClass", "p-chips-token-icon");
    \u0275\u0275attribute("data-pc-section", "removeTokenIcon")("aria-hidden", true);
  }
}
function Chips_li_3_ng_container_4_span_2_1_ng_template_0_Template(rf, ctx) {
}
function Chips_li_3_ng_container_4_span_2_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Chips_li_3_ng_container_4_span_2_1_ng_template_0_Template, 0, 0, "ng-template");
  }
}
function Chips_li_3_ng_container_4_span_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275listener("click", function Chips_li_3_ng_container_4_span_2_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const i_r6 = \u0275\u0275nextContext(2).index;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeItem($event, i_r6));
    });
    \u0275\u0275template(1, Chips_li_3_ng_container_4_span_2_1_Template, 1, 0, null, 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("data-pc-section", "removeTokenIcon")("aria-hidden", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r3.removeTokenIconTemplate);
  }
}
function Chips_li_3_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, Chips_li_3_ng_container_4_TimesCircleIcon_1_Template, 1, 3, "TimesCircleIcon", 13)(2, Chips_li_3_ng_container_4_span_2_Template, 2, 3, "span", 14);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.removeTokenIconTemplate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.removeTokenIconTemplate);
  }
}
function Chips_li_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 9, 2);
    \u0275\u0275listener("click", function Chips_li_3_Template_li_click_0_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onItemClick($event, item_r3));
    })("contextmenu", function Chips_li_3_Template_li_contextmenu_0_listener($event) {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onItemContextMenu($event, item_r3));
    });
    \u0275\u0275template(2, Chips_li_3_ng_container_2_Template, 1, 0, "ng-container", 10)(3, Chips_li_3_span_3_Template, 2, 2, "span", 11)(4, Chips_li_3_ng_container_4_Template, 3, 2, "ng-container", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(12, _c5, ctx_r3.focusedIndex === i_r6));
    \u0275\u0275attribute("id", ctx_r3.id + "_chips_item_" + i_r6)("ariaLabel", item_r3)("aria-selected", true)("aria-setsize", ctx_r3.value.length)("aria-posinset", i_r6 + 1)("data-p-focused", ctx_r3.focusedIndex === i_r6)("data-pc-section", "token");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r3.itemTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(14, _c6, item_r3));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.itemTemplate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.disabled);
  }
}
function Chips_li_7_TimesIcon_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "TimesIcon", 15);
    \u0275\u0275listener("click", function Chips_li_7_TimesIcon_1_Template_TimesIcon_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.clear());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("styleClass", "p-chips-clear-icon");
  }
}
function Chips_li_7_span_2_1_ng_template_0_Template(rf, ctx) {
}
function Chips_li_7_span_2_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Chips_li_7_span_2_1_ng_template_0_Template, 0, 0, "ng-template");
  }
}
function Chips_li_7_span_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275listener("click", function Chips_li_7_span_2_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.clear());
    });
    \u0275\u0275template(1, Chips_li_7_span_2_1_Template, 1, 0, null, 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r3.clearIconTemplate);
  }
}
function Chips_li_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275template(1, Chips_li_7_TimesIcon_1_Template, 1, 1, "TimesIcon", 13)(2, Chips_li_7_span_2_Template, 2, 1, "span", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.clearIconTemplate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.clearIconTemplate);
  }
}
var CHIPS_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => Chips),
  multi: true
};
var Chips = class _Chips {
  document;
  el;
  cd;
  config;
  /**
   * Inline style of the element.
   * @group Props
   */
  style;
  /**
   * Style class of the element.
   * @group Props
   */
  styleClass;
  /**
   * When present, it specifies that the element should be disabled.
   * @group Props
   */
  disabled;
  /**
   * Name of the property to display on a chip.
   * @group Props
   */
  field;
  /**
   * Advisory information to display on input.
   * @group Props
   */
  placeholder;
  /**
   * Maximum number of entries allowed.
   * @group Props
   */
  max;
  /**
   * Maximum length of a chip.
   * @group Props
   */
  maxLength;
  /**
   * Defines a string that labels the input for accessibility.
   * @group Props
   */
  ariaLabel;
  /**
   * Establishes relationships between the component and label(s) where its value should be one or more element IDs.
   * @group Props
   */
  ariaLabelledBy;
  /**
   * Index of the element in tabbing order.
   * @group Props
   */
  tabindex;
  /**
   * Identifier of the focus input to match a label defined for the component.
   * @group Props
   */
  inputId;
  /**
   * Whether to allow duplicate values or not.
   * @group Props
   */
  allowDuplicate = true;
  /**
   * Defines whether duplication check should be case-sensitive
   * @group Props
   */
  caseSensitiveDuplication = true;
  /**
   * Inline style of the input field.
   * @group Props
   */
  inputStyle;
  /**
   * Style class of the input field.
   * @group Props
   */
  inputStyleClass;
  /**
   * Whether to add an item on tab key press.
   * @group Props
   */
  addOnTab;
  /**
   * Whether to add an item when the input loses focus.
   * @group Props
   */
  addOnBlur;
  /**
   * Separator char to add an item when pressed in addition to the enter key.
   * @group Props
   */
  separator;
  /**
   * When enabled, a clear icon is displayed to clear the value.
   * @group Props
   */
  showClear = false;
  /**
   * When present, it specifies that the component should automatically get focus on load.
   * @group Props
   */
  autofocus;
  /**
   * Specifies the input variant of the component.
   * @group Props
   */
  variant = "outlined";
  /**
   * Callback to invoke on chip add.
   * @param {ChipsAddEvent} event - Custom chip add event.
   * @group Emits
   */
  onAdd = new EventEmitter();
  /**
   * Callback to invoke on chip remove.
   * @param {ChipsRemoveEvent} event - Custom chip remove event.
   * @group Emits
   */
  onRemove = new EventEmitter();
  /**
   * Callback to invoke on focus of input field.
   * @param {Event} event - Browser event.
   * @group Emits
   */
  onFocus = new EventEmitter();
  /**
   * Callback to invoke on blur of input field.
   * @param {Event} event - Browser event.
   * @group Emits
   */
  onBlur = new EventEmitter();
  /**
   * Callback to invoke on chip clicked.
   * @param {ChipsClickEvent} event - Custom chip click event.
   * @group Emits
   */
  onChipClick = new EventEmitter();
  /**
   * Callback to invoke on chip contextmenu.
   * @param {ChipsClickEvent} event - Custom chip contextmenu event.
   * @group Emits
   */
  onChipContextMenu = new EventEmitter();
  /**
   * Callback to invoke on clear token clicked.
   * @group Emits
   */
  onClear = new EventEmitter();
  inputViewChild;
  containerViewChild;
  templates;
  itemTemplate;
  removeTokenIconTemplate;
  clearIconTemplate;
  value;
  onModelChange = () => {
  };
  onModelTouched = () => {
  };
  valueChanged;
  id = UniqueComponentId();
  focused;
  focusedIndex;
  filled;
  get focusedOptionId() {
    return this.focusedIndex !== null ? `${this.id}_chips_item_${this.focusedIndex}` : null;
  }
  get isMaxedOut() {
    return this.max && this.value && this.max === this.value.length;
  }
  constructor(document, el, cd, config) {
    this.document = document;
    this.el = el;
    this.cd = cd;
    this.config = config;
  }
  ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
        case "item":
          this.itemTemplate = item.template;
          break;
        case "removetokenicon":
          this.removeTokenIconTemplate = item.template;
          break;
        case "clearicon":
          this.clearIconTemplate = item.template;
          break;
        default:
          this.itemTemplate = item.template;
          break;
      }
    });
    this.updateFilledState();
  }
  onWrapperClick() {
    this.inputViewChild?.nativeElement.focus();
  }
  onContainerFocus() {
    this.focused = true;
  }
  onContainerBlur() {
    this.focusedIndex = -1;
    this.focused = false;
  }
  onContainerKeyDown(event) {
    switch (event.code) {
      case "ArrowLeft":
        this.onArrowLeftKeyOn();
        break;
      case "ArrowRight":
        this.onArrowRightKeyOn();
        break;
      case "Backspace":
        this.onBackspaceKeyOn(event);
        break;
      case "Space":
        if (this.focusedIndex !== null && this.value && this.value.length > 0) {
          this.onItemClick(event, this.value[this.focusedIndex]);
        }
        break;
      default:
        break;
    }
  }
  onArrowLeftKeyOn() {
    if (this.inputViewChild.nativeElement.value.length === 0 && this.value && this.value.length > 0) {
      this.focusedIndex = this.focusedIndex === null ? this.value.length - 1 : this.focusedIndex - 1;
      if (this.focusedIndex < 0) this.focusedIndex = 0;
    }
  }
  onArrowRightKeyOn() {
    if (this.inputViewChild.nativeElement.value.length === 0 && this.value && this.value.length > 0) {
      if (this.focusedIndex === this.value.length - 1) {
        this.focusedIndex = null;
        this.inputViewChild?.nativeElement.focus();
      } else {
        this.focusedIndex++;
      }
    }
  }
  onBackspaceKeyOn(event) {
    if (this.focusedIndex !== null) {
      this.removeItem(event, this.focusedIndex);
    }
  }
  onInput() {
    this.updateFilledState();
    this.focusedIndex = null;
  }
  onPaste(event) {
    if (!this.disabled) {
      if (this.separator) {
        const pastedData = (event.clipboardData || this.document.defaultView["clipboardData"]).getData("Text");
        pastedData.split(this.separator).forEach((val) => {
          this.addItem(event, val, true);
        });
        this.inputViewChild.nativeElement.value = "";
      }
      this.updateFilledState();
    }
  }
  updateFilledState() {
    if (!this.value || this.value.length === 0) {
      this.filled = this.inputViewChild && this.inputViewChild.nativeElement && this.inputViewChild.nativeElement.value != "";
    } else {
      this.filled = true;
    }
  }
  onItemClick(event, item) {
    this.onChipClick.emit({
      originalEvent: event,
      value: item
    });
  }
  onItemContextMenu(event, item) {
    this.onChipContextMenu.emit({
      originalEvent: event,
      value: item
    });
  }
  writeValue(value) {
    this.value = value;
    this.updateMaxedOut();
    this.updateFilledState();
    this.cd.markForCheck();
  }
  registerOnChange(fn) {
    this.onModelChange = fn;
  }
  registerOnTouched(fn) {
    this.onModelTouched = fn;
  }
  setDisabledState(val) {
    this.disabled = val;
    this.cd.markForCheck();
  }
  resolveFieldData(data, field) {
    if (data && field) {
      if (field.indexOf(".") == -1) {
        return data[field];
      } else {
        let fields = field.split(".");
        let value = data;
        for (var i = 0, len = fields.length; i < len; ++i) {
          value = value[fields[i]];
        }
        return value;
      }
    } else {
      return null;
    }
  }
  onInputFocus(event) {
    this.focused = true;
    this.focusedIndex = null;
    this.onFocus.emit(event);
  }
  onInputBlur(event) {
    this.focused = false;
    this.focusedIndex = null;
    if (this.addOnBlur && this.inputViewChild.nativeElement.value) {
      this.addItem(event, this.inputViewChild.nativeElement.value, false);
    }
    this.onModelTouched();
    this.onBlur.emit(event);
  }
  removeItem(event, index) {
    if (this.disabled) {
      return;
    }
    let removedItem = this.value[index];
    this.value = this.value.filter((val, i) => i != index);
    this.focusedIndex = null;
    this.inputViewChild.nativeElement.focus();
    this.onModelChange(this.value);
    this.onRemove.emit({
      originalEvent: event,
      value: removedItem
    });
    this.updateFilledState();
    this.updateMaxedOut();
  }
  addItem(event, item, preventDefault) {
    this.value = this.value || [];
    if (item && item.trim().length) {
      const newItemIsDuplicate = this.caseSensitiveDuplication ? this.value.includes(item) : this.value.some((val) => val.toLowerCase() === item.toLowerCase());
      if ((this.allowDuplicate || !newItemIsDuplicate) && !this.isMaxedOut) {
        this.value = [...this.value, item];
        this.onModelChange(this.value);
        this.onAdd.emit({
          originalEvent: event,
          value: item
        });
      }
    }
    this.updateFilledState();
    this.updateMaxedOut();
    this.inputViewChild.nativeElement.value = "";
    if (preventDefault) {
      event.preventDefault();
    }
  }
  /**
   * Callback to invoke on filter reset.
   * @group Method
   */
  clear() {
    this.value = null;
    this.updateFilledState();
    this.onModelChange(this.value);
    this.updateMaxedOut();
    this.onClear.emit();
  }
  onKeyDown(event) {
    const inputValue = event.target.value;
    switch (event.code) {
      case "Backspace":
        if (inputValue.length === 0 && this.value && this.value.length > 0) {
          if (this.focusedIndex !== null) {
            this.removeItem(event, this.focusedIndex);
          } else this.removeItem(event, this.value.length - 1);
        }
        break;
      case "Enter":
      case "NumpadEnter":
        if (inputValue && inputValue.trim().length && !this.isMaxedOut) {
          this.addItem(event, inputValue, true);
        }
        break;
      case "Tab":
        if (this.addOnTab && inputValue && inputValue.trim().length && !this.isMaxedOut) {
          this.addItem(event, inputValue, true);
          event.preventDefault();
        }
        break;
      case "ArrowLeft":
        if (inputValue.length === 0 && this.value && this.value.length > 0) {
          this.containerViewChild?.nativeElement.focus();
        }
        break;
      case "ArrowRight":
        event.stopPropagation();
        break;
      default:
        if (this.separator) {
          if (this.separator === event.key || event.key.match(this.separator)) {
            this.addItem(event, inputValue, true);
          }
        }
        break;
    }
  }
  updateMaxedOut() {
    if (this.inputViewChild && this.inputViewChild.nativeElement) {
      if (this.isMaxedOut) {
        this.inputViewChild.nativeElement.blur();
        this.inputViewChild.nativeElement.disabled = true;
      } else {
        if (this.disabled) {
          this.inputViewChild.nativeElement.blur();
        }
        this.inputViewChild.nativeElement.disabled = this.disabled || false;
      }
    }
  }
  static \u0275fac = function Chips_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Chips)(\u0275\u0275directiveInject(DOCUMENT), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(PrimeNGConfig));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _Chips,
    selectors: [["p-chips"]],
    contentQueries: function Chips_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, PrimeTemplate, 4);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.templates = _t);
      }
    },
    viewQuery: function Chips_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.inputViewChild = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.containerViewChild = _t.first);
      }
    },
    hostAttrs: [1, "p-element", "p-inputwrapper"],
    hostVars: 6,
    hostBindings: function Chips_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("p-inputwrapper-filled", ctx.filled)("p-inputwrapper-focus", ctx.focused)("p-chips-clearable", ctx.showClear);
      }
    },
    inputs: {
      style: "style",
      styleClass: "styleClass",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      field: "field",
      placeholder: "placeholder",
      max: [2, "max", "max", numberAttribute],
      maxLength: "maxLength",
      ariaLabel: "ariaLabel",
      ariaLabelledBy: "ariaLabelledBy",
      tabindex: [2, "tabindex", "tabindex", numberAttribute],
      inputId: "inputId",
      allowDuplicate: [2, "allowDuplicate", "allowDuplicate", booleanAttribute],
      caseSensitiveDuplication: [2, "caseSensitiveDuplication", "caseSensitiveDuplication", booleanAttribute],
      inputStyle: "inputStyle",
      inputStyleClass: "inputStyleClass",
      addOnTab: [2, "addOnTab", "addOnTab", booleanAttribute],
      addOnBlur: [2, "addOnBlur", "addOnBlur", booleanAttribute],
      separator: "separator",
      showClear: [2, "showClear", "showClear", booleanAttribute],
      autofocus: [2, "autofocus", "autofocus", booleanAttribute],
      variant: "variant"
    },
    outputs: {
      onAdd: "onAdd",
      onRemove: "onRemove",
      onFocus: "onFocus",
      onBlur: "onBlur",
      onChipClick: "onChipClick",
      onChipContextMenu: "onChipContextMenu",
      onClear: "onClear"
    },
    features: [\u0275\u0275ProvidersFeature([CHIPS_VALUE_ACCESSOR]), \u0275\u0275InputTransformsFeature],
    decls: 8,
    vars: 34,
    consts: [["container", ""], ["inputtext", ""], ["token", ""], [3, "ngClass", "ngStyle"], ["tabindex", "-1", "role", "listbox", 3, "click", "focus", "blur", "keydown", "ngClass"], ["role", "option", 3, "ngClass", "click", "contextmenu", 4, "ngFor", "ngForOf"], ["role", "option", 1, "p-chips-input-token", 3, "ngClass"], ["type", "text", "pAutoFocus", "", 3, "keydown", "input", "paste", "focus", "blur", "disabled", "ngStyle", "autofocus"], [4, "ngIf"], ["role", "option", 3, "click", "contextmenu", "ngClass"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["class", "p-chips-token-label", 4, "ngIf"], [1, "p-chips-token-label"], [3, "styleClass", "click", 4, "ngIf"], ["class", "p-chips-token-icon", 3, "click", 4, "ngIf"], [3, "click", "styleClass"], [1, "p-chips-token-icon", 3, "click"], [4, "ngTemplateOutlet"], ["class", "p-chips-clear-icon", 3, "click", 4, "ngIf"], [1, "p-chips-clear-icon", 3, "click"]],
    template: function Chips_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 3)(1, "ul", 4, 0);
        \u0275\u0275listener("click", function Chips_Template_ul_click_1_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onWrapperClick());
        })("focus", function Chips_Template_ul_focus_1_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onContainerFocus());
        })("blur", function Chips_Template_ul_blur_1_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onContainerBlur());
        })("keydown", function Chips_Template_ul_keydown_1_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onContainerKeyDown($event));
        });
        \u0275\u0275template(3, Chips_li_3_Template, 5, 16, "li", 5);
        \u0275\u0275elementStart(4, "li", 6)(5, "input", 7, 1);
        \u0275\u0275listener("keydown", function Chips_Template_input_keydown_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKeyDown($event));
        })("input", function Chips_Template_input_input_5_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInput());
        })("paste", function Chips_Template_input_paste_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPaste($event));
        })("focus", function Chips_Template_input_focus_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInputFocus($event));
        })("blur", function Chips_Template_input_blur_5_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInputBlur($event));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(7, Chips_li_7_Template, 3, 2, "li", 8);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.styleClass);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(25, _c2, ctx.disabled, ctx.focused, ctx.value && ctx.value.length || (ctx.inputViewChild == null ? null : ctx.inputViewChild.nativeElement.value) && (ctx.inputViewChild == null ? null : ctx.inputViewChild.nativeElement.value.length), ctx.focused))("ngStyle", ctx.style);
        \u0275\u0275attribute("data-pc-name", "chips")("data-pc-section", "root");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(30, _c3, ctx.variant === "filled" || ctx.config.inputStyle() === "filled"));
        \u0275\u0275attribute("aria-labelledby", ctx.ariaLabelledBy)("aria-label", ctx.ariaLabel)("aria-activedescendant", ctx.focused ? ctx.focusedOptionId : void 0)("aria-orientation", "horizontal")("data-pc-section", "container");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.value);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(32, _c4, ctx.showClear && !ctx.disabled));
        \u0275\u0275attribute("data-pc-section", "inputToken");
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.inputStyleClass);
        \u0275\u0275property("disabled", ctx.disabled || ctx.isMaxedOut)("ngStyle", ctx.inputStyle)("autofocus", ctx.autofocus);
        \u0275\u0275attribute("id", ctx.inputId)("maxlength", ctx.maxLength)("placeholder", ctx.value && ctx.value.length ? null : ctx.placeholder)("tabindex", ctx.tabindex);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.value != null && ctx.filled && !ctx.disabled && ctx.showClear);
      }
    },
    dependencies: () => [NgClass, NgForOf, NgIf, NgTemplateOutlet, NgStyle, AutoFocus, TimesCircleIcon, TimesIcon],
    styles: ["@layer primeng{.p-chips{display:inline-flex}.p-chips-multiple-container{margin:0;padding:0;list-style-type:none;cursor:text;overflow:hidden;display:flex;align-items:center;flex-wrap:wrap}.p-chips-token{cursor:default;display:inline-flex;align-items:center;flex:0 0 auto;max-width:100%}.p-chips-token-label{min-width:0%;overflow:auto}.p-chips-token-label::-webkit-scrollbar{display:none}.p-chips-input-token{flex:1 1 auto;display:inline-flex}.p-chips-token-icon{cursor:pointer}.p-chips-input-token input{border:0 none;outline:0 none;background-color:transparent;margin:0;padding:0;box-shadow:none;border-radius:0;width:100%}.p-fluid .p-chips{display:flex}.p-chips-clear-icon{position:absolute;top:50%;margin-top:-.5rem;cursor:pointer}.p-chips-clearable .p-inputtext{position:relative}}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Chips, [{
    type: Component,
    args: [{
      selector: "p-chips",
      template: `
        <div
            [ngClass]="{
                'p-chips p-component p-input-wrapper': true,
                'p-disabled': disabled,
                'p-focus': focused,
                'p-inputwrapper-filled': (value && value.length) || (this.inputViewChild?.nativeElement.value && this.inputViewChild?.nativeElement.value.length),
                'p-inputwrapper-focus': focused
            }"
            [ngStyle]="style"
            [class]="styleClass"
            [attr.data-pc-name]="'chips'"
            [attr.data-pc-section]="'root'"
        >
            <ul
                #container
                [ngClass]="{ 'p-inputtext p-chips-multiple-container': true, 'p-variant-filled': variant === 'filled' || config.inputStyle() === 'filled' }"
                tabindex="-1"
                role="listbox"
                [attr.aria-labelledby]="ariaLabelledBy"
                [attr.aria-label]="ariaLabel"
                [attr.aria-activedescendant]="focused ? focusedOptionId : undefined"
                [attr.aria-orientation]="'horizontal'"
                (click)="onWrapperClick()"
                (focus)="onContainerFocus()"
                (blur)="onContainerBlur()"
                (keydown)="onContainerKeyDown($event)"
                [attr.data-pc-section]="'container'"
            >
                <li
                    #token
                    *ngFor="let item of value; let i = index"
                    [attr.id]="id + '_chips_item_' + i"
                    role="option"
                    [attr.ariaLabel]="item"
                    [attr.aria-selected]="true"
                    [attr.aria-setsize]="value.length"
                    [attr.aria-posinset]="i + 1"
                    [attr.data-p-focused]="focusedIndex === i"
                    [ngClass]="{ 'p-chips-token': true, 'p-focus': focusedIndex === i }"
                    (click)="onItemClick($event, item)"
                    (contextmenu)="onItemContextMenu($event, item)"
                    [attr.data-pc-section]="'token'"
                >
                    <ng-container *ngTemplateOutlet="itemTemplate; context: { $implicit: item }"></ng-container>
                    <span *ngIf="!itemTemplate" class="p-chips-token-label" [attr.data-pc-section]="'label'">{{ field ? resolveFieldData(item, field) : item }}</span>
                    <ng-container *ngIf="!disabled">
                        <TimesCircleIcon [styleClass]="'p-chips-token-icon'" *ngIf="!removeTokenIconTemplate" (click)="removeItem($event, i)" [attr.data-pc-section]="'removeTokenIcon'" [attr.aria-hidden]="true" />
                        <span *ngIf="removeTokenIconTemplate" class="p-chips-token-icon" (click)="removeItem($event, i)" [attr.data-pc-section]="'removeTokenIcon'" [attr.aria-hidden]="true">
                            <ng-template *ngTemplateOutlet="removeTokenIconTemplate"></ng-template>
                        </span>
                    </ng-container>
                </li>
                <li class="p-chips-input-token" [ngClass]="{ 'p-chips-clearable': showClear && !disabled }" [attr.data-pc-section]="'inputToken'" role="option">
                    <input
                        #inputtext
                        type="text"
                        [attr.id]="inputId"
                        [attr.maxlength]="maxLength"
                        [attr.placeholder]="value && value.length ? null : placeholder"
                        [attr.tabindex]="tabindex"
                        (keydown)="onKeyDown($event)"
                        (input)="onInput()"
                        (paste)="onPaste($event)"
                        (focus)="onInputFocus($event)"
                        (blur)="onInputBlur($event)"
                        [disabled]="disabled || isMaxedOut"
                        [ngStyle]="inputStyle"
                        [class]="inputStyleClass"
                        pAutoFocus
                        [autofocus]="autofocus"
                    />
                </li>
                <li *ngIf="value != null && filled && !disabled && showClear">
                    <TimesIcon *ngIf="!clearIconTemplate" [styleClass]="'p-chips-clear-icon'" (click)="clear()" />
                    <span *ngIf="clearIconTemplate" class="p-chips-clear-icon" (click)="clear()">
                        <ng-template *ngTemplateOutlet="clearIconTemplate"></ng-template>
                    </span>
                </li>
            </ul>
        </div>
    `,
      host: {
        class: "p-element p-inputwrapper",
        "[class.p-inputwrapper-filled]": "filled",
        "[class.p-inputwrapper-focus]": "focused",
        "[class.p-chips-clearable]": "showClear"
      },
      providers: [CHIPS_VALUE_ACCESSOR],
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation$1.None,
      styles: ["@layer primeng{.p-chips{display:inline-flex}.p-chips-multiple-container{margin:0;padding:0;list-style-type:none;cursor:text;overflow:hidden;display:flex;align-items:center;flex-wrap:wrap}.p-chips-token{cursor:default;display:inline-flex;align-items:center;flex:0 0 auto;max-width:100%}.p-chips-token-label{min-width:0%;overflow:auto}.p-chips-token-label::-webkit-scrollbar{display:none}.p-chips-input-token{flex:1 1 auto;display:inline-flex}.p-chips-token-icon{cursor:pointer}.p-chips-input-token input{border:0 none;outline:0 none;background-color:transparent;margin:0;padding:0;box-shadow:none;border-radius:0;width:100%}.p-fluid .p-chips{display:flex}.p-chips-clear-icon{position:absolute;top:50%;margin-top:-.5rem;cursor:pointer}.p-chips-clearable .p-inputtext{position:relative}}\n"]
    }]
  }], () => [{
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: ElementRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: PrimeNGConfig
  }], {
    style: [{
      type: Input
    }],
    styleClass: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    field: [{
      type: Input
    }],
    placeholder: [{
      type: Input
    }],
    max: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    maxLength: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input
    }],
    ariaLabelledBy: [{
      type: Input
    }],
    tabindex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    inputId: [{
      type: Input
    }],
    allowDuplicate: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    caseSensitiveDuplication: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    inputStyle: [{
      type: Input
    }],
    inputStyleClass: [{
      type: Input
    }],
    addOnTab: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    addOnBlur: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    separator: [{
      type: Input
    }],
    showClear: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    autofocus: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    variant: [{
      type: Input
    }],
    onAdd: [{
      type: Output
    }],
    onRemove: [{
      type: Output
    }],
    onFocus: [{
      type: Output
    }],
    onBlur: [{
      type: Output
    }],
    onChipClick: [{
      type: Output
    }],
    onChipContextMenu: [{
      type: Output
    }],
    onClear: [{
      type: Output
    }],
    inputViewChild: [{
      type: ViewChild,
      args: ["inputtext"]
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
var ChipsModule = class _ChipsModule {
  static \u0275fac = function ChipsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChipsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ChipsModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [CommonModule, InputTextModule, SharedModule, AutoFocusModule, TimesCircleIcon, TimesIcon, InputTextModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChipsModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, InputTextModule, SharedModule, AutoFocusModule, TimesCircleIcon, TimesIcon],
      exports: [Chips, InputTextModule, SharedModule],
      declarations: [Chips]
    }]
  }], null, null);
})();
var _c02 = () => ({
  minWidth: "136px",
  height: "44px"
});
function SlaDefinitionFormComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "app-button", 7);
    \u0275\u0275listener("btnClick", function SlaDefinitionFormComponent_div_4_Template_app_button_btnClick_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-button", 8);
    \u0275\u0275listener("btnClick", function SlaDefinitionFormComponent_div_4_Template_app_button_btnClick_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave(true));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-button", 9);
    \u0275\u0275listener("btnClick", function SlaDefinitionFormComponent_div_4_Template_app_button_btnClick_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave(false));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(3, _c02));
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(4, _c02));
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(5, _c02));
  }
}
function SlaDefinitionFormComponent_form_5_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "Required field");
    \u0275\u0275elementEnd();
  }
}
function SlaDefinitionFormComponent_form_5_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "SLA name must contain at least 3 characters");
    \u0275\u0275elementEnd();
  }
}
function SlaDefinitionFormComponent_form_5_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "Required field");
    \u0275\u0275elementEnd();
  }
}
function SlaDefinitionFormComponent_form_5_span_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("slaType"));
  }
}
function SlaDefinitionFormComponent_form_5_span_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("priority"));
  }
}
function SlaDefinitionFormComponent_form_5_span_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("targetDays"));
  }
}
function SlaDefinitionFormComponent_form_5_span_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("targetHours"));
  }
}
function SlaDefinitionFormComponent_form_5_span_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("targetMinutes"));
  }
}
function SlaDefinitionFormComponent_form_5_span_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("warningThreshold"));
  }
}
function SlaDefinitionFormComponent_form_5_span_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("calendarType"));
  }
}
function SlaDefinitionFormComponent_form_5_div_51_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("businessCalendarId"));
  }
}
function SlaDefinitionFormComponent_form_5_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "app-input", 42);
    \u0275\u0275template(2, SlaDefinitionFormComponent_form_5_div_51_span_2_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.businessCalendarOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("businessCalendarId"));
  }
}
function SlaDefinitionFormComponent_form_5_app_button_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 43);
    \u0275\u0275listener("btnClick", function SlaDefinitionFormComponent_form_5_app_button_57_Template_app_button_btnClick_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addEscalationLevel());
    });
    \u0275\u0275elementEnd();
  }
}
function SlaDefinitionFormComponent_form_5_div_59_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function SlaDefinitionFormComponent_form_5_div_59_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeEscalationLevel(i_r5));
    });
    \u0275\u0275element(1, "i", 53);
    \u0275\u0275elementEnd();
  }
}
function SlaDefinitionFormComponent_form_5_div_59_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const escalation_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getErrorMessage("triggerType", escalation_r6), "");
  }
}
function SlaDefinitionFormComponent_form_5_div_59_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const escalation_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getErrorMessage("triggerValue", escalation_r6), "");
  }
}
function SlaDefinitionFormComponent_form_5_div_59_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const escalation_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getErrorMessage("notificationChannels", escalation_r6), "");
  }
}
function SlaDefinitionFormComponent_form_5_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 36)(2, "h6", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SlaDefinitionFormComponent_form_5_div_59_button_4_Template, 2, 0, "button", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17)(6, "div", 18);
    \u0275\u0275element(7, "app-input", 47);
    \u0275\u0275template(8, SlaDefinitionFormComponent_form_5_div_59_span_8_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 18);
    \u0275\u0275element(10, "app-input", 48);
    \u0275\u0275template(11, SlaDefinitionFormComponent_form_5_div_59_span_11_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 18);
    \u0275\u0275element(13, "app-input", 49);
    \u0275\u0275template(14, SlaDefinitionFormComponent_form_5_div_59_span_14_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 18);
    \u0275\u0275element(16, "app-input", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 18);
    \u0275\u0275element(18, "app-input", 51);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const escalation_r6 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroupName", i_r5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Escalation Level ", i_r5 + 1, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.escalations.length > 1 && !ctx_r1.isViewMode);
    \u0275\u0275advance(3);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.triggerTypeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("triggerType", escalation_r6));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("inputLabel", ctx_r1.getTriggerValueLabel(escalation_r6))("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("triggerValue", escalation_r6));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.notificationChannelOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("notificationChannels", escalation_r6));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.userOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.teamOptions);
  }
}
function SlaDefinitionFormComponent_form_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 10)(1, "div", 11)(2, "div", 12)(3, "span", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 14)(6, "div", 15)(7, "h6", 16);
    \u0275\u0275text(8, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 17)(10, "div", 18);
    \u0275\u0275element(11, "app-input", 19);
    \u0275\u0275template(12, SlaDefinitionFormComponent_form_5_span_12_Template, 2, 0, "span", 20)(13, SlaDefinitionFormComponent_form_5_span_13_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 18);
    \u0275\u0275element(15, "app-input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 18);
    \u0275\u0275element(17, "app-input", 22);
    \u0275\u0275template(18, SlaDefinitionFormComponent_form_5_span_18_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 18);
    \u0275\u0275element(20, "app-input", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(21, "hr", 24);
    \u0275\u0275elementStart(22, "div", 15)(23, "h6", 16);
    \u0275\u0275text(24, "SLA Configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 17)(26, "div", 18);
    \u0275\u0275element(27, "app-input", 25);
    \u0275\u0275template(28, SlaDefinitionFormComponent_form_5_span_28_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 18);
    \u0275\u0275element(30, "app-input", 26);
    \u0275\u0275template(31, SlaDefinitionFormComponent_form_5_span_31_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 27)(33, "label", 28);
    \u0275\u0275text(34, "Target Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 17)(36, "div", 29);
    \u0275\u0275element(37, "app-input", 30);
    \u0275\u0275template(38, SlaDefinitionFormComponent_form_5_span_38_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 29);
    \u0275\u0275element(40, "app-input", 31);
    \u0275\u0275template(41, SlaDefinitionFormComponent_form_5_span_41_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 29);
    \u0275\u0275element(43, "app-input", 32);
    \u0275\u0275template(44, SlaDefinitionFormComponent_form_5_span_44_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "div", 18);
    \u0275\u0275element(46, "app-input", 33);
    \u0275\u0275template(47, SlaDefinitionFormComponent_form_5_span_47_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 18);
    \u0275\u0275element(49, "app-input", 34);
    \u0275\u0275template(50, SlaDefinitionFormComponent_form_5_span_50_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, SlaDefinitionFormComponent_form_5_div_51_Template, 3, 4, "div", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(52, "hr", 24);
    \u0275\u0275elementStart(53, "div", 15)(54, "div", 36)(55, "h6", 37);
    \u0275\u0275text(56, "Escalation Matrix");
    \u0275\u0275elementEnd();
    \u0275\u0275template(57, SlaDefinitionFormComponent_form_5_app_button_57_Template, 1, 0, "app-button", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 39);
    \u0275\u0275template(59, SlaDefinitionFormComponent_form_5_div_59_Template, 19, 18, "div", 40);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_35_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.slaForm);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isEditMode ? "Edit SLA Definition" : "Create SLA Definition");
    \u0275\u0275advance(7);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_5_0 = ctx_r1.slaForm.get("name")) == null ? null : tmp_5_0.hasError("required")) && ((tmp_5_0 = ctx_r1.slaForm.get("name")) == null ? null : tmp_5_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r1.slaForm.get("name")) == null ? null : tmp_6_0.hasError("minlength")) && ((tmp_6_0 = ctx_r1.slaForm.get("name")) == null ? null : tmp_6_0.touched));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("rows", "3");
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.entityTypeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("entityType"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance(7);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.slaTypeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("slaType"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.priorityOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("priority"));
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("targetDays"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("targetHours"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("targetMinutes"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("warningThreshold"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.calendarTypeOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isFieldInvalid("calendarType"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_35_0 = ctx_r1.slaForm.get("calendarType")) == null ? null : tmp_35_0.value) === "BUSINESS_HOURS");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.escalations.controls);
  }
}
var SlaDefinitionFormComponent = class _SlaDefinitionFormComponent {
  fb;
  slaConfigService;
  toastrService;
  router;
  route;
  cdr;
  sharedService;
  slaForm;
  isEditMode = false;
  isViewMode = false;
  definitionId = null;
  loading = false;
  saving = false;
  breadcrumbItems = [];
  slaTypeOptions = [
    {
      label: "Response Time",
      value: SLAType.RESPONSE_TIME
    },
    {
      label: "Resolution Time",
      value: SLAType.RESOLUTION_TIME
    }
    // { label: 'Acknowledgment Time', value: SLAType.ACKNOWLEDGMENT_TIME }
  ];
  priorityOptions = [{
    label: "Critical",
    value: "CRITICAL"
  }, {
    label: "High",
    value: Priority.HIGH
  }, {
    label: "Medium",
    value: Priority.MEDIUM
  }, {
    label: "Low",
    value: Priority.LOW
  }];
  entityTypeOptions = [{
    label: "Case",
    value: EntityType.CASE
  }, {
    label: "Task",
    value: EntityType.TASK
  }, {
    label: "Inquiry",
    value: EntityType.INQUIRY
  }, {
    label: "Alert",
    value: EntityType.ALERT
  }];
  calendarTypeOptions = [{
    label: "Business Hours",
    value: CalendarType.BUSINESS_HOURS
  }, {
    label: "24x7 Calendar",
    value: CalendarType.TWENTY_FOUR_SEVEN
  }];
  notificationChannelOptions = [{
    label: "Email",
    value: "EMAIL"
  }, {
    label: "In-App",
    value: "IN_APP"
  }, {
    label: "SMS",
    value: "SMS"
  }];
  businessCalendars = [];
  escalationMatrices = [];
  businessCalendarOptions = [];
  escalationMatrixOptions = [];
  caseStatusOptions = [];
  userOptions = [];
  teamOptions = [];
  triggerTypeOptions = [{
    label: "Time After Breach (min)",
    value: "TIME_AFTER_BREACH"
  }, {
    label: "Percentage of Target (%)",
    value: "PERCENTAGE_OF_TARGET"
  }];
  destroy$ = new Subject();
  constructor(fb, slaConfigService, toastrService, router, route, cdr, sharedService) {
    this.fb = fb;
    this.slaConfigService = slaConfigService;
    this.toastrService = toastrService;
    this.router = router;
    this.route = route;
    this.cdr = cdr;
    this.sharedService = sharedService;
  }
  ngOnInit() {
    this.initializeForm();
    this.loadDependencies();
    this.checkRouteMode();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeForm() {
    this.slaForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: ["", Validators.maxLength(500)],
      entityType: [null, Validators.required],
      isActive: [true],
      slaType: [null, Validators.required],
      priority: [null, Validators.required],
      targetDays: [0, [Validators.required, Validators.min(0)]],
      targetHours: [0, [Validators.required, Validators.min(0), Validators.max(23)]],
      targetMinutes: [0, [Validators.required, Validators.min(0), Validators.max(59)]],
      warningThreshold: [80, [Validators.required, Validators.min(1), Validators.max(99)]],
      calendarType: [null, Validators.required],
      businessCalendarId: [null],
      enableNotifications: [true],
      notificationChannels: [["EMAIL"]],
      notificationRecipients: [[]],
      autoPauseStatuses: [[]],
      autoResumeStatuses: [[]],
      escalations: this.fb.array([])
    });
    this.slaForm.get("calendarType")?.valueChanges.pipe(tap((type) => {
      const calCtrl = this.slaForm.get("businessCalendarId");
      if (type === CalendarType.BUSINESS_HOURS) {
        calCtrl?.setValidators(Validators.required);
      } else {
        calCtrl?.clearValidators();
        calCtrl?.setValue(null);
      }
      calCtrl?.updateValueAndValidity();
    }), takeUntil(this.destroy$)).subscribe();
    if (!this.isEditMode) {
      this.addEscalationLevel();
    }
  }
  get escalations() {
    return this.slaForm.get("escalations");
  }
  addEscalationLevel() {
    const level = this.fb.group({
      levelNumber: [this.escalations.length + 1, Validators.required],
      triggerType: ["TIME_AFTER_BREACH", Validators.required],
      triggerValue: [null, [Validators.required, Validators.min(0)]],
      notifyUsers: [[]],
      notifyTeams: [[]],
      notifyRoles: [[]],
      notificationChannels: [["EMAIL"]],
      escalationAction: ["NOTIFY", Validators.required],
      escalationDelayMinutes: [0],
      status: ["ACTIVE"]
    });
    level.get("triggerType")?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((type) => {
      const valCtrl = level.get("triggerValue");
      if (type === "PERCENTAGE_OF_TARGET") {
        valCtrl?.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
      } else {
        valCtrl?.setValidators([Validators.required, Validators.min(0)]);
      }
      valCtrl?.updateValueAndValidity();
      this.cdr.markForCheck();
    });
    this.escalations.push(level);
  }
  getTriggerValueLabel(escalation) {
    const type = escalation.get("triggerType")?.value;
    if (type === "TIME_AFTER_BREACH") {
      return "Trigger Value (Minutes)";
    } else if (type === "PERCENTAGE_OF_TARGET") {
      return "Trigger Value (Percentage)";
    }
    return "Trigger Value";
  }
  removeEscalationLevel(index) {
    this.escalations.removeAt(index);
  }
  isFieldInvalid(fieldName, group) {
    const ctrl = group ? group.get(fieldName) : this.slaForm.get(fieldName);
    let invalid = !!(ctrl && ctrl.invalid && (ctrl.touched || ctrl.dirty || this.saving));
    if (!group && (fieldName === "targetDays" || fieldName === "targetHours" || fieldName === "targetMinutes")) {
      const d = this.slaForm.get("targetDays")?.value || 0;
      const h = this.slaForm.get("targetHours")?.value || 0;
      const m = this.slaForm.get("targetMinutes")?.value || 0;
      const total = d * 1440 + h * 60 + m;
      if (total === 0 && (this.slaForm.get("targetDays")?.touched || this.slaForm.get("targetHours")?.touched || this.slaForm.get("targetMinutes")?.touched || this.saving)) {
        invalid = true;
      }
    }
    return invalid;
  }
  getErrorMessage(fieldName, group) {
    const ctrl = group ? group.get(fieldName) : this.slaForm.get(fieldName);
    if (ctrl?.hasError("required")) {
      return "required field";
    }
    if (ctrl?.hasError("min")) {
      return `Value must be at least ${ctrl.errors?.["min"].min}`;
    }
    if (ctrl?.hasError("max")) {
      return `Value must be at most ${ctrl.errors?.["max"].max}`;
    }
    return "";
  }
  checkRouteMode() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.definitionId = +id;
      this.isEditMode = this.router.url.includes("/edit");
      this.isViewMode = !this.isEditMode;
      this.loadDefinition(this.definitionId);
    }
    this.updateBreadcrumbs();
  }
  updateBreadcrumbs() {
    this.breadcrumbItems = [{
      label: "SLA Management",
      url: "/main/sla"
    }, {
      label: "SLA Definitions",
      url: "/main/sla/config/sla-definitions"
    }, {
      label: this.isEditMode ? "Edit SLA Definition" : "New SLA Definition"
    }];
  }
  loadDependencies() {
    this.loading = true;
    this.sharedService.isLoading.next(true);
    this.slaConfigService.getCasemanagementUsers().pipe(tap((users) => {
      this.userOptions = users || [];
      this.cdr.detectChanges();
    }), catchError(() => of([])), takeUntil(this.destroy$)).subscribe();
    this.slaConfigService.getCasemanagementTeams().pipe(tap((teams) => {
      this.teamOptions = teams || [];
      this.cdr.detectChanges();
    }), catchError(() => of([])), takeUntil(this.destroy$)).subscribe();
    combineLatest([this.slaConfigService.getAllBusinessCalendars(), this.slaConfigService.getAllEscalationMatrices(), this.slaConfigService.getCaseStatuses()]).pipe(tap(([calendars, matrices, statuses]) => {
      this.businessCalendars = calendars || [];
      this.escalationMatrices = matrices || [];
      this.businessCalendarOptions = (calendars || []).map((c) => ({
        label: `${c.name} (${c.timezone})`,
        value: c.id
      }));
      this.escalationMatrixOptions = (matrices || []).map((m) => ({
        label: m.name || "Unnamed Matrix",
        value: m.id
      }));
      this.caseStatusOptions = (statuses || []).map((s) => ({
        label: s.description || s.value || s.code || "Unknown Status",
        value: s.code || s.value
      }));
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.detectChanges();
    }), catchError((err) => {
      console.error("Error loading SLA dependencies:", err);
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.detectChanges();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  getMinutesPerDay(calendarType, businessCalendarId) {
    const type = calendarType || this.slaForm.get("calendarType")?.value;
    if (type === "TWENTY_FOUR_SEVEN") {
      return 24 * 60;
    }
    const calendarId = businessCalendarId !== void 0 ? businessCalendarId : this.slaForm.get("businessCalendarId")?.value;
    const selectedCalendar = this.businessCalendars.find((c) => c.id === calendarId);
    if (selectedCalendar && selectedCalendar.startTime && selectedCalendar.endTime) {
      const [startH, startM] = selectedCalendar.startTime.split(":").map(Number);
      const [endH, endM] = selectedCalendar.endTime.split(":").map(Number);
      const startMinutes = startH * 60 + startM;
      const endMinutes = endH * 60 + endM;
      if (endMinutes > startMinutes) {
        return endMinutes - startMinutes;
      }
    }
    return 9 * 60;
  }
  loadDefinition(id) {
    this.loading = true;
    this.sharedService.isLoading.next(true);
    this.cdr.markForCheck();
    this.slaConfigService.getSLADefinitionById(id).pipe(tap((def) => {
      if (def) {
        const d = Math.floor(def.targetMinutes / 1440);
        const remainingMinsAfterDays = def.targetMinutes % 1440;
        const h = Math.floor(remainingMinsAfterDays / 60);
        const m = remainingMinsAfterDays % 60;
        this.slaForm.patchValue({
          name: def.name,
          description: def.description,
          entityType: def.entityType,
          isActive: def.isActive,
          slaType: def.slaType,
          priority: def.priority,
          targetDays: d,
          targetHours: h,
          targetMinutes: m,
          warningThreshold: def.warningThreshold,
          calendarType: def.calendarType,
          businessCalendarId: def.businessCalendarId,
          enableNotifications: def.enableNotifications,
          notificationChannels: def.notificationChannels,
          notificationRecipients: def.notificationRecipients,
          autoPauseStatuses: def.autoPauseStatuses,
          autoResumeStatuses: def.autoResumeStatuses
        });
        this.slaConfigService.getEscalationMatricesBySlaDefinition(id).subscribe((matrices) => {
          this.escalations.clear();
          if (matrices && matrices.length > 0) {
            matrices.forEach((m2) => {
              const level = this.fb.group({
                levelNumber: [m2.levelNumber, Validators.required],
                triggerType: [m2.triggerType || "TIME_AFTER_BREACH", Validators.required],
                triggerValue: [m2.triggerValue || 0, [Validators.required, Validators.min(0)]],
                notifyUsers: [m2.notifyUsers ? m2.notifyUsers.split(",") : []],
                notifyTeams: [m2.notifyTeams ? m2.notifyTeams.split(",") : []],
                notifyRoles: [m2.notifyRoles ? m2.notifyRoles.split(",") : []],
                notificationChannels: [m2.notificationChannels ? m2.notificationChannels.split(",") : ["EMAIL"]],
                escalationAction: [m2.escalationAction || "NOTIFY", Validators.required],
                escalationDelayMinutes: [m2.escalationDelayMinutes || 0],
                status: [m2.status || "ACTIVE"]
              });
              level.get("triggerType")?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((type) => {
                const valCtrl = level.get("triggerValue");
                if (type === "PERCENTAGE_OF_TARGET") {
                  valCtrl?.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
                } else {
                  valCtrl?.setValidators([Validators.required, Validators.min(0)]);
                }
                valCtrl?.updateValueAndValidity();
                this.cdr.markForCheck();
              });
              const initialType = level.get("triggerType")?.value;
              if (initialType === "PERCENTAGE_OF_TARGET") {
                level.get("triggerValue")?.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
                level.get("triggerValue")?.updateValueAndValidity();
              }
              this.escalations.push(level);
            });
          } else {
            this.addEscalationLevel();
          }
          this.cdr.markForCheck();
        });
        if (this.isViewMode) this.slaForm.disable();
      }
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
    }), catchError(() => {
      this.loading = false;
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onSave(saveAndNew = false) {
    if (this.slaForm.invalid) {
      this.slaForm.markAllAsTouched();
      this.escalations.controls.forEach((group) => {
        group.markAllAsTouched();
      });
      return;
    }
    this.saving = true;
    this.sharedService.isLoading.next(true);
    const val = this.slaForm.getRawValue();
    const minutesPerDay = this.getMinutesPerDay(val.calendarType, val.businessCalendarId);
    const currentUserId = this.sharedService.userId || "system";
    const req = __spreadProps(__spreadValues({}, val), {
      targetMinutes: val.targetDays * minutesPerDay + val.targetHours * 60 + val.targetMinutes,
      updatedBy: currentUserId
    });
    if (!this.isEditMode) {
      req.createdBy = currentUserId;
    }
    delete req.targetDays;
    delete req.targetHours;
    delete req.escalations;
    const obs = this.isEditMode && this.definitionId ? this.slaConfigService.updateSLADefinition(this.definitionId, req) : this.slaConfigService.createSLADefinition(req);
    obs.pipe(switchMap((savedDef) => {
      const escalationRequests = val.escalations.map((e) => __spreadProps(__spreadValues({}, e), {
        slaDefinitionId: savedDef.id,
        notifyUsers: e.notifyUsers?.join(","),
        notifyTeams: e.notifyTeams?.join(","),
        notifyRoles: e.notifyRoles?.join(","),
        notificationChannels: e.notificationChannels?.join(","),
        escalationAction: "NOTIFY",
        // Mandatory backend field
        status: "ACTIVE"
        // Mandatory backend field
      }));
      const matrixObs = escalationRequests.map((er) => this.slaConfigService.createEscalationMatrix(er).pipe(catchError((err) => {
        console.error(`Failed to create escalation level ${er.levelNumber}:`, err);
        return throwError(() => err);
      })));
      return combineLatest(matrixObs.length > 0 ? matrixObs : [of(null)]).pipe(catchError((err) => {
        const msg = "SLA Definition saved, but failed to create escalation levels. Please edit to add them.";
        return throwError(() => new Error(msg));
      }));
    }), tap(() => {
      this.toastrService.success("SLA Definition Saved Successfully");
      if (saveAndNew) {
        this.slaForm.reset({
          isActive: true,
          warningThreshold: 80,
          enableNotifications: true,
          notificationChannels: ["EMAIL"]
        });
        this.escalations.clear();
        this.addEscalationLevel();
        this.saving = false;
      } else {
        this.router.navigate(["/main/sla/config/sla-definitions"]);
      }
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
    }), catchError((err) => {
      this.saving = false;
      const errorMessage = err?.error?.message || err?.error?.error?.message || err?.message || "An error occurred while saving the SLA definition.";
      this.toastrService.error(errorMessage, "Error saving");
      this.sharedService.isLoading.next(false);
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/sla-definitions"]);
  }
  static \u0275fac = function SlaDefinitionFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaDefinitionFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(SharedService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaDefinitionFormComponent,
    selectors: [["app-sla-definition-form"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 6,
    vars: 2,
    consts: [[1, "sla-definition-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex flex-column gap-4", 3, "formGroup", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Save & New", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "flex-column", "gap-4", 3, "formGroup"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "row"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "text", "inputLabel", "SLA Name", "inputPlaceholder", "Enter SLA Name", "formControlName", "name", 3, "hasLabel", "isMandatory"], ["class", "error-msg", 4, "ngIf"], ["inputType", "textarea", "inputLabel", "Description", "inputPlaceholder", "Enter Description", "formControlName", "description", 3, "hasLabel", "rows"], ["inputType", "dropdown", "inputLabel", "Entity Type", "inputPlaceholder", "Select Entity", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "entityType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel"], [1, "my-4"], ["inputType", "dropdown", "inputLabel", "SLA Type", "inputPlaceholder", "Select Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "slaType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Priority", "inputPlaceholder", "Select Priority", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "priority", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-12", "mb-3"], [1, "d-block", "mb-2", "required"], [1, "col-12", "col-md-4"], ["inputType", "number", "inputLabel", "Days", "inputPlaceholder", "0", "formControlName", "targetDays", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Hours", "inputPlaceholder", "0", "formControlName", "targetHours", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Minutes", "inputPlaceholder", "0", "formControlName", "targetMinutes", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Warning Threshold (%)", "formControlName", "warningThreshold", 3, "hasLabel", "isMandatory"], ["inputType", "dropdown", "inputLabel", "Calendar Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "calendarType", 3, "hasLabel", "isMandatory", "dropdownData"], ["class", "col-12 col-md-6 mb-3", 4, "ngIf"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "text-black", "fw-bold", "m-0"], ["buttonType", "button", "buttonText", "Add Escalation Level", 3, "btnClick", 4, "ngIf"], ["formArrayName", "escalations", 1, "flex", "flex-column", "gap-3"], ["class", "p-3 border-1 border-round surface-border bg-light mb-3", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "error-msg"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "inputPlaceholder", "Select Calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "businessCalendarId", 3, "hasLabel", "isMandatory", "dropdownData"], ["buttonType", "button", "buttonText", "Add Escalation Level", 3, "btnClick"], [1, "p-3", "border-1", "border-round", "surface-border", "bg-light", "mb-3", 3, "formGroupName"], [1, "m-0", "text-muted"], ["type", "button", "class", "btn-icon-danger", 3, "click", 4, "ngIf"], ["inputType", "dropdown", "inputLabel", "Trigger Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "triggerType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "number", "formControlName", "triggerValue", 3, "hasLabel", "inputLabel", "isMandatory"], ["inputType", "multidropdown", "inputLabel", "Notification Channels", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notificationChannels", 3, "hasLabel", "dropdownData"], ["inputType", "multidropdown", "inputLabel", "Users to Notify", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notifyUsers", 3, "hasLabel", "dropdownData"], ["inputType", "multidropdown", "inputLabel", "Internal Teams to Notify", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notifyTeams", 3, "hasLabel", "dropdownData"], ["type", "button", 1, "btn-icon-danger", 3, "click"], [1, "pi", "pi-trash"]],
    template: function SlaDefinitionFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3);
        \u0275\u0275listener("btnClick", function SlaDefinitionFormComponent_Template_app_button_btnClick_3_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(4, SlaDefinitionFormComponent_div_4_Template, 4, 6, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, SlaDefinitionFormComponent_form_5_Template, 60, 37, "form", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("ngIf", !ctx.isViewMode);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, CardModule, ButtonModule, InputTextModule, InputTextareaModule, DropdownModule, InputSwitchModule, InputNumberModule, MultiSelectModule, ChipsModule, InputComponent, ButtonComponent],
    styles: ['.sla-definition-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);margin:0}.sla-definition-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.sla-definition-form-container[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#80868e;font-weight:400;font-size:12px;margin-bottom:6px;display:inline-block}.sla-definition-form-container[_ngcontent-%COMP%]     .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .p-chips, .sla-definition-form-container[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container{width:100%}.sla-definition-form-container[_ngcontent-%COMP%]   .button-bar[_ngcontent-%COMP%]{margin-top:1rem}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]{background:transparent;border:none;color:#ef4444;padding:.4rem;border-radius:6px;transition:all .2s ease;cursor:pointer;display:flex;align-items:center;justify-content:center}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]:hover{background:#fee2e2;color:#b91c1c}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.sla-definition-form-container[_ngcontent-%COMP%]   .error-msg[_ngcontent-%COMP%]{color:#ef4444;font-size:11px;margin-top:4px;display:block}.sla-definition-form-container[_ngcontent-%COMP%]     input.is-invalid, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid.p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-inputnumber-input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-inputtextarea, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-inputnumber-input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-inputtextarea{border-color:#ef4444!important;box-shadow:none!important}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaDefinitionFormComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-definition-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, CardModule, ButtonModule, InputTextModule, InputTextareaModule, DropdownModule, InputSwitchModule, InputNumberModule, MultiSelectModule, ChipsModule, PageHeaderComponent, UiButtonComponent, InputComponent, ButtonComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="sla-definition-form-container">
    <div class="ace-page-actions user-add-actions">
        <div class="ace-page-actions__left">
            <app-button buttonType="button" buttonMainStyle="normal-btn-border" buttonStyle="withLeftIcon"
                buttonFontawesomeIcon="fa-arrow-left" buttonText="Back to List" (btnClick)="onCancel()">
            </app-button>
        </div>

        <div class="ace-page-actions__right" *ngIf="!isViewMode">
            <app-button [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }" buttonType="button"
                buttonMainStyle="normal-btn-border" buttonText="Cancel" (btnClick)="onCancel()"></app-button>
            <app-button [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }" buttonType="button"
                buttonMainStyle="normal-btn-border" buttonText="Save & New" (btnClick)="onSave(true)"></app-button>
            <app-button [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }" buttonType="button"
                buttonText="Save" (btnClick)="onSave(false)"></app-button>
        </div>
    </div>

    <form *ngIf="!loading" [formGroup]="slaForm" class="flex flex-column gap-4">
        <div class="section-container ace-template-container">
            <div class="section-title ace-template-container__header">
                <span class="project-font">{{ isEditMode ? 'Edit SLA Definition' : 'Create SLA Definition' }}</span>
            </div>

            <div class="section-content ace-template-container__body">
                <div class="mb-4">
                    <h6 class="text-black fw-bold mb-3">Basic Information</h6>
                    <div class="row">
                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="text" [hasLabel]="true" inputLabel="SLA Name" [isMandatory]="true"
                                inputPlaceholder="Enter SLA Name" formControlName="name"></app-input>
                            <span class="error-msg" *ngIf="slaForm.get('name')?.hasError('required') && slaForm.get('name')?.touched">Required field</span>
                            <span class="error-msg" *ngIf="slaForm.get('name')?.hasError('minlength') && slaForm.get('name')?.touched">SLA name must contain at least 3 characters</span>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="textarea" [hasLabel]="true" inputLabel="Description"
                                inputPlaceholder="Enter Description" [rows]="'3'" formControlName="description"></app-input>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Entity Type"
                                [isMandatory]="true" inputPlaceholder="Select Entity" [dropdownData]="entityTypeOptions"
                                dropdownOptionId="value" dropdownOptionValue="label"
                                formControlName="entityType"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('entityType')">Required field</span>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="toggle" [hasLabel]="true" inputLabel="Active Status"
                                formControlName="isActive"></app-input>
                        </div>
                    </div>
                </div>

                <hr class="my-4">

                <div class="mb-4">
                    <h6 class="text-black fw-bold mb-3">SLA Configuration</h6>
                    <div class="row">
                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="SLA Type" [isMandatory]="true"
                                inputPlaceholder="Select Type" [dropdownData]="slaTypeOptions" dropdownOptionId="value"
                                dropdownOptionValue="label" formControlName="slaType"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('slaType')">{{ getErrorMessage('slaType') }}</span>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Priority" [isMandatory]="true"
                                inputPlaceholder="Select Priority" [dropdownData]="priorityOptions"
                                dropdownOptionId="value" dropdownOptionValue="label"
                                formControlName="priority"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('priority')">{{ getErrorMessage('priority') }}</span>
                        </div>

                        <div class="col-12 mb-3">
                            <label class="d-block mb-2 required">Target Duration</label>
                            <div class="row">
                                <div class="col-12 col-md-4">
                                    <app-input inputType="number" [hasLabel]="true" inputLabel="Days"
                                        inputPlaceholder="0" formControlName="targetDays"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('targetDays')">{{ getErrorMessage('targetDays') }}</span>
                                </div>
                                <div class="col-12 col-md-4">
                                    <app-input inputType="number" [hasLabel]="true" inputLabel="Hours"
                                        inputPlaceholder="0" formControlName="targetHours"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('targetHours')">{{ getErrorMessage('targetHours') }}</span>
                                </div>
                                <div class="col-12 col-md-4">
                                    <app-input inputType="number" [hasLabel]="true" inputLabel="Minutes"
                                        inputPlaceholder="0" formControlName="targetMinutes"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('targetMinutes')">{{ getErrorMessage('targetMinutes') }}</span>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="number" [hasLabel]="true" inputLabel="Warning Threshold (%)"
                                [isMandatory]="true" formControlName="warningThreshold"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('warningThreshold')">{{ getErrorMessage('warningThreshold') }}</span>
                        </div>

                        <div class="col-12 col-md-6 mb-3">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Calendar Type"
                                [isMandatory]="true" [dropdownData]="calendarTypeOptions" dropdownOptionId="value"
                                dropdownOptionValue="label" formControlName="calendarType"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('calendarType')">{{ getErrorMessage('calendarType') }}</span>
                        </div>

                        <div class="col-12 col-md-6 mb-3" *ngIf="slaForm.get('calendarType')?.value === 'BUSINESS_HOURS'">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Business Calendar"
                                [isMandatory]="true" inputPlaceholder="Select Calendar"
                                [dropdownData]="businessCalendarOptions" dropdownOptionId="value"
                                dropdownOptionValue="label" formControlName="businessCalendarId"></app-input>
                            <span class="error-msg" *ngIf="isFieldInvalid('businessCalendarId')">{{ getErrorMessage('businessCalendarId') }}</span>
                        </div>
                    </div>
                </div>

                <hr class="my-4">

                <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h6 class="text-black fw-bold m-0">Escalation Matrix</h6>
                        <app-button *ngIf="!isViewMode" buttonType="button" buttonText="Add Escalation Level"
                            (btnClick)="addEscalationLevel()"></app-button>
                    </div>

                    <div formArrayName="escalations" class="flex flex-column gap-3">
                        <div *ngFor="let escalation of escalations.controls; let i = index" [formGroupName]="i"
                            class="p-3 border-1 border-round surface-border bg-light mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h6 class="m-0 text-muted">Escalation Level {{ i + 1 }}</h6>
                                <button type="button" class="btn-icon-danger" (click)="removeEscalationLevel(i)"
                                    *ngIf="escalations.length > 1 && !isViewMode">
                                    <i class="pi pi-trash"></i>
                                </button>
                            </div>

                            <div class="row">
                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Trigger Type"
                                        [isMandatory]="true" [dropdownData]="triggerTypeOptions" dropdownOptionId="value"
                                        dropdownOptionValue="label" formControlName="triggerType"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('triggerType', escalation)">
                                        {{ getErrorMessage('triggerType', escalation) }}</span>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="number" [hasLabel]="true"
                                        [inputLabel]="getTriggerValueLabel(escalation)" [isMandatory]="true"
                                        formControlName="triggerValue"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('triggerValue', escalation)">
                                        {{ getErrorMessage('triggerValue', escalation) }}</span>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="multidropdown" [hasLabel]="true"
                                        inputLabel="Notification Channels" [dropdownData]="notificationChannelOptions"
                                        dropdownOptionId="value" dropdownOptionValue="label"
                                        formControlName="notificationChannels"></app-input>
                                    <span class="error-msg" *ngIf="isFieldInvalid('notificationChannels', escalation)">
                                        {{ getErrorMessage('notificationChannels', escalation) }}</span>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="multidropdown" [hasLabel]="true" inputLabel="Users to Notify"
                                        [dropdownData]="userOptions" dropdownOptionId="value" dropdownOptionValue="label"
                                        formControlName="notifyUsers"></app-input>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="multidropdown" [hasLabel]="true"
                                        inputLabel="Internal Teams to Notify" [dropdownData]="teamOptions"
                                        dropdownOptionId="value" dropdownOptionValue="label"
                                        formControlName="notifyTeams"></app-input>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>
`,
      styles: ['.sla-definition-form-container{padding:var(--spacing-md, 1rem);margin:0}.sla-definition-form-container .required:after{content:" *";color:red}.sla-definition-form-container label{color:#80868e;font-weight:400;font-size:12px;margin-bottom:6px;display:inline-block}.sla-definition-form-container ::ng-deep .p-dropdown,.sla-definition-form-container ::ng-deep .p-multiselect,.sla-definition-form-container ::ng-deep .p-chips,.sla-definition-form-container ::ng-deep .p-chips .p-chips-multiple-container{width:100%}.sla-definition-form-container .button-bar{margin-top:1rem}.sla-definition-form-container .btn-icon-danger{background:transparent;border:none;color:#ef4444;padding:.4rem;border-radius:6px;transition:all .2s ease;cursor:pointer;display:flex;align-items:center;justify-content:center}.sla-definition-form-container .btn-icon-danger:hover{background:#fee2e2;color:#b91c1c}.sla-definition-form-container .btn-icon-danger i{font-size:1rem}.sla-definition-form-container .error-msg{color:#ef4444;font-size:11px;margin-top:4px;display:block}.sla-definition-form-container ::ng-deep input.is-invalid,.sla-definition-form-container ::ng-deep .is-invalid .p-dropdown,.sla-definition-form-container ::ng-deep .is-invalid.p-dropdown,.sla-definition-form-container ::ng-deep .is-invalid .p-multiselect,.sla-definition-form-container ::ng-deep .is-invalid .p-inputnumber-input,.sla-definition-form-container ::ng-deep .is-invalid .p-inputtextarea,.sla-definition-form-container ::ng-deep .is-invalid-field input,.sla-definition-form-container ::ng-deep .is-invalid-field .p-dropdown,.sla-definition-form-container ::ng-deep .is-invalid-field .p-multiselect,.sla-definition-form-container ::ng-deep .is-invalid-field .p-inputnumber-input,.sla-definition-form-container ::ng-deep .is-invalid-field .p-inputtextarea{border-color:#ef4444!important;box-shadow:none!important}\n']
    }]
  }], () => [{
    type: FormBuilder
  }, {
    type: SlaConfigService
  }, {
    type: ToastrService
  }, {
    type: Router
  }, {
    type: ActivatedRoute
  }, {
    type: ChangeDetectorRef
  }, {
    type: SharedService
  }], null);
})();
export {
  SlaDefinitionFormComponent
};
