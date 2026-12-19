import {
  CaseDetailsService,
  CommonModule,
  Component,
  DefaultValueAccessor,
  FieldType,
  FormsModule,
  InputComponent,
  LogicalOperator,
  NgControlStatus,
  NgIf,
  NgModel,
  Operator,
  TooltipModule2 as TooltipModule,
  WorkflowMetadataService,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275declareLet,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275repeater,
  \u0275\u0275repeaterCreate,
  \u0275\u0275repeaterTrackByIndex,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
var _c0 = () => [];
function ExpressionBuilderComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "span", 9);
    \u0275\u0275text(2, "Match:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 10);
    \u0275\u0275listener("click", function ExpressionBuilderComponent_Conditional_4_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLogicalOperator());
    });
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5, " ALL ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 12);
    \u0275\u0275text(7, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 11);
    \u0275\u0275text(9, " ANY ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.logicalOperator() === ctx_r1.LogicalOperator.AND);
    \u0275\u0275property("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.logicalOperator() === ctx_r1.LogicalOperator.AND);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.logicalOperator() === ctx_r1.LogicalOperator.OR);
  }
}
function ExpressionBuilderComponent_Conditional_6_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function ExpressionBuilderComponent_Conditional_6_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addCondition());
    });
    \u0275\u0275element(1, "i", 15);
    \u0275\u0275text(2, " Add Condition ");
    \u0275\u0275elementEnd();
  }
}
function ExpressionBuilderComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "i", 8);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No conditions defined");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ExpressionBuilderComponent_Conditional_6_button_4_Template, 3, 0, "button", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r1.isReadOnly());
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const $index_r6 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleConditionLogic($index_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const $index_r6 = \u0275\u0275nextContext().$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("or-operator", ctx_r1.getConditionLogic($index_r6) === ctx_r1.LogicalOperator.OR);
    \u0275\u0275property("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getConditionLogic($index_r6), " ");
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "app-input", 21);
    \u0275\u0275listener("optionSelected", function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_2_Template_app_input_optionSelected_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const $index_r6 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionValue($index_r6, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const options_r9 = ctx_r1.allFieldOptions()[condition_r8.leftKey];
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", options_r9 || \u0275\u0275pureFunction0(8, _c0))("ngModel", condition_r8.rightValue)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Value")("inputPlaceholder", "Select Value")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-input", 29);
    \u0275\u0275listener("ngModelChange", function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_3_Template_app_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const $index_r6 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionValue($index_r6, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("inputLabel", "Value")("ngModel", condition_r8.rightValue)("inputPlaceholder", ctx_r1.getValuePlaceholder(condition_r8));
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "label");
    \u0275\u0275text(2, "Value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 30);
    \u0275\u0275listener("ngModelChange", function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_4_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r11);
      const $index_r6 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionValue($index_r6, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const condition_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", condition_r8.rightValue)("disabled", ctx_r1.isReadOnly());
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-input", 29);
    \u0275\u0275listener("ngModelChange", function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_5_Template_app_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const $index_r6 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionValue($index_r6, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("inputLabel", "Value")("ngModel", condition_r8.rightValue)("inputPlaceholder", ctx_r1.getValuePlaceholder(condition_r8));
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275declareLet(1);
    \u0275\u0275template(2, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_2_Template, 2, 9, "app-input", 26)(3, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_3_Template, 1, 3, "app-input", 27)(4, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_4_Template, 4, 2, "div", 28)(5, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Conditional_5_Template, 1, 3, "app-input", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const condition_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const fieldMetadata_r13 = ctx_r1.getFieldMetadata(condition_r8.leftKey);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((fieldMetadata_r13 == null ? null : fieldMetadata_r13.lookupCategory) ? 2 : condition_r8.type === ctx_r1.FieldType.NUMBER ? 3 : condition_r8.type === ctx_r1.FieldType.DATE ? 4 : 5);
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "button", 32);
    \u0275\u0275listener("click", function ExpressionBuilderComponent_Conditional_7_For_1_div_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const $index_r6 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeCondition($index_r6));
    });
    \u0275\u0275element(2, "i", 33);
    \u0275\u0275elementEnd()();
  }
}
function ExpressionBuilderComponent_Conditional_7_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275template(1, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_1_Template, 2, 4, "button", 17);
    \u0275\u0275elementStart(2, "div", 18)(3, "div", 19)(4, "div", 20)(5, "app-input", 21);
    \u0275\u0275listener("optionSelected", function ExpressionBuilderComponent_Conditional_7_For_1_Template_app_input_optionSelected_5_listener($event) {
      const $index_r6 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionField($index_r6, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 20)(7, "app-input", 21);
    \u0275\u0275listener("optionSelected", function ExpressionBuilderComponent_Conditional_7_For_1_Template_app_input_optionSelected_7_listener($event) {
      const $index_r6 = \u0275\u0275restoreView(_r4).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateConditionOperator($index_r6, $event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 22)(9, "div", 20);
    \u0275\u0275template(10, ExpressionBuilderComponent_Conditional_7_For_1_Conditional_10_Template, 6, 1, "div", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ExpressionBuilderComponent_Conditional_7_For_1_div_11_Template, 3, 0, "div", 24);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const condition_r8 = ctx.$implicit;
    const $index_r6 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional($index_r6 > 0 ? 1 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("dropdownData", ctx_r1.availableFields())("ngModel", condition_r8.leftKey)("dropdownOptionValue", "label")("dropdownOptionId", "key")("inputLabel", "Field")("inputPlaceholder", "Select Field")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance(2);
    \u0275\u0275property("dropdownData", ctx_r1.operatorsByFieldTypeOptions()[(condition_r8.type || ctx_r1.FieldType.STRING).toLowerCase()] || \u0275\u0275pureFunction0(19, _c0))("ngModel", condition_r8.operator)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Operator")("inputPlaceholder", "Select Operator")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.shouldShowValueInput(condition_r8) ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isReadOnly());
  }
}
function ExpressionBuilderComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ExpressionBuilderComponent_Conditional_7_For_1_Template, 12, 20, "div", 16, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.conditions());
  }
}
function ExpressionBuilderComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "button", 34);
    \u0275\u0275listener("click", function ExpressionBuilderComponent_Conditional_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addCondition());
    });
    \u0275\u0275element(2, "i", 15);
    \u0275\u0275text(3, " Add Condition ");
    \u0275\u0275elementEnd()();
  }
}
function ExpressionBuilderComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Conditions will be evaluated sequentially from top to bottom ");
  }
}
function ExpressionBuilderComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " All conditions must be true for the workflow to proceed ");
  }
}
function ExpressionBuilderComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Any condition can be true for the workflow to proceed ");
  }
}
var ExpressionBuilderComponent = class _ExpressionBuilderComponent {
  // Inputs
  conditions = input([]);
  logicalOperator = input(LogicalOperator.AND);
  entityType = input("CASE");
  isReadOnly = input(false);
  // Outputs
  conditionsChange = output();
  logicalOperatorChange = output();
  // Expose enums to template
  Operator = Operator;
  LogicalOperator = LogicalOperator;
  FieldType = FieldType;
  // Services
  caseDetailsService = inject(CaseDetailsService);
  workflowMetadataService = inject(WorkflowMetadataService);
  // Available operators by field type
  operatorsByType = {
    [FieldType.STRING]: [Operator.EQUALS, Operator.NOT_EQUALS, Operator.CONTAINS, Operator.GREATER_THAN, Operator.LESS_THAN],
    [FieldType.NUMBER]: [Operator.EQUALS, Operator.NOT_EQUALS, Operator.GREATER_THAN, Operator.LESS_THAN, Operator.GREATER_THAN_OR_EQUAL, Operator.LESS_THAN_OR_EQUAL],
    [FieldType.DATE]: [Operator.EQUALS, Operator.NOT_EQUALS, Operator.GREATER_THAN, Operator.LESS_THAN],
    [FieldType.BOOLEAN]: [Operator.EQUALS, Operator.NOT_EQUALS]
  };
  // Computed state reacting to signal from metadata service
  availableFields = computed(() => {
    return this.workflowMetadataService.entityFields()[this.entityType()] || [];
  });
  // Map to store lookup options: { categoryCode: [{ label, value }] }
  lookupOptions = signal({});
  // Computed map of field key to its options
  allFieldOptions = computed(() => {
    const optionsMap = {};
    const fields = this.availableFields();
    const lookups = this.lookupOptions();
    fields.forEach((f) => {
      if (f.lookupCategory && lookups[f.lookupCategory]) {
        optionsMap[f.key] = lookups[f.lookupCategory];
      }
    });
    return optionsMap;
  });
  // Computed map of field types to their operator options
  operatorsByFieldTypeOptions = computed(() => {
    const optionsMap = {};
    Object.entries(this.operatorsByType).forEach(([type, ops]) => {
      optionsMap[type.toLowerCase()] = ops.map((op) => ({
        label: this.getOperatorLabel(op),
        value: op
      }));
    });
    return optionsMap;
  });
  constructor() {
    effect(() => {
      const conds = this.conditions();
      const fields = this.availableFields();
      if (fields.length > 0) {
        conds.forEach((c) => {
          const field = fields.find((f) => f.key === c.leftKey);
          if (field?.lookupCategory) {
            this.loadLookupOptions(field.lookupCategory);
          }
        });
      }
    });
  }
  ngOnInit() {
    this.workflowMetadataService.getEntityFieldsMetadata().subscribe({
      error: (err) => console.error("ExpressionBuilder: Failed to load field metadata", err)
    });
  }
  /**
   * Add new condition
   */
  addCondition() {
    const fields = this.availableFields();
    const firstField = fields[0];
    const newCondition = {
      leftKey: firstField?.key || "priority",
      operator: Operator.EQUALS,
      rightValue: "",
      type: firstField?.type || FieldType.STRING
    };
    if (firstField?.lookupCategory) {
      this.loadLookupOptions(firstField.lookupCategory);
    }
    const updated = [...this.conditions(), newCondition];
    this.conditionsChange.emit(updated);
  }
  /**
   * Remove condition
   */
  removeCondition(index) {
    const updated = this.conditions().filter((_, i) => i !== index);
    this.conditionsChange.emit(updated);
  }
  /**
   * Update condition field
   */
  updateConditionField(index, fieldKey) {
    const field = this.availableFields().find((f) => f.key === fieldKey);
    if (!field) return;
    if (field.lookupCategory) {
      this.loadLookupOptions(field.lookupCategory);
    }
    const updated = this.conditions().map((c, i) => {
      if (i === index) {
        const rawType = String(field.type || FieldType.STRING).toLowerCase();
        const operators = this.operatorsByType[rawType] || this.operatorsByType[FieldType.STRING];
        return __spreadProps(__spreadValues({}, c), {
          leftKey: fieldKey,
          type: field.type,
          operator: operators[0],
          // Default to first operator
          rightValue: ""
          // Reset value when field changes
        });
      }
      return c;
    });
    this.conditionsChange.emit(updated);
  }
  /**
   * Update condition operator
   */
  updateConditionOperator(index, operator) {
    const updated = this.conditions().map((c, i) => i === index ? __spreadProps(__spreadValues({}, c), {
      operator
    }) : c);
    this.conditionsChange.emit(updated);
  }
  /**
   * Check if all existing conditions have been completely filled
   */
  canAddCondition() {
    const currentConditions = this.conditions();
    if (currentConditions.length === 0) return true;
    return currentConditions.every((c) => {
      if (!c.leftKey || !c.operator) return false;
      if (this.shouldShowValueInput(c)) {
        return c.rightValue !== void 0 && c.rightValue !== null && c.rightValue !== "";
      }
      return true;
    });
  }
  updateConditionValue(index, value) {
    const updated = this.conditions().map((c, i) => {
      if (i === index) {
        let convertedValue = value;
        if (c.type === FieldType.NUMBER && value !== "") {
          convertedValue = Number(value);
        }
        return __spreadProps(__spreadValues({}, c), {
          rightValue: convertedValue
        });
      }
      return c;
    });
    this.conditionsChange.emit(updated);
  }
  /**
   * Toggle logical operator
   */
  toggleLogicalOperator() {
    const newOperator = this.logicalOperator() === LogicalOperator.AND ? LogicalOperator.OR : LogicalOperator.AND;
    const updated = this.conditions().map((c, i) => {
      if (i > 0) {
        return __spreadProps(__spreadValues({}, c), {
          logic: newOperator
        });
      }
      return c;
    });
    this.conditionsChange.emit(updated);
    this.logicalOperatorChange.emit(newOperator);
  }
  getConditionLogic(index) {
    const cond = this.conditions()[index];
    return cond.logic || this.logicalOperator() || LogicalOperator.AND;
  }
  toggleConditionLogic(index) {
    const currentLogic = this.getConditionLogic(index);
    const newLogic = currentLogic === LogicalOperator.AND ? LogicalOperator.OR : LogicalOperator.AND;
    const updated = this.conditions().map((c, i) => i === index ? __spreadProps(__spreadValues({}, c), {
      logic: newLogic
    }) : c);
    this.conditionsChange.emit(updated);
  }
  isMixedLogic() {
    if (this.conditions().length <= 1) return false;
    const firstLogic = this.getConditionLogic(1);
    for (let i = 2; i < this.conditions().length; i++) {
      if (this.getConditionLogic(i) !== firstLogic) {
        return true;
      }
    }
    return false;
  }
  /**
   * Get operators for a condition
   */
  getOperatorsForCondition(condition) {
    const rawType = String(condition.type || FieldType.STRING).toLowerCase();
    return this.operatorsByType[rawType] || this.operatorsByType[FieldType.STRING];
  }
  /**
   * Get operators as label/value options for select-box
   */
  getOperatorOptions(condition) {
    return this.getOperatorsForCondition(condition).map((op) => ({
      label: this.getOperatorLabel(op),
      value: op
    }));
  }
  /**
   * Get field label
   */
  getFieldLabel(fieldKey) {
    return this.availableFields().find((f) => f.key === fieldKey)?.label || fieldKey;
  }
  /**
   * Load lookup options for a category
   */
  loadLookupOptions(categoryCode) {
    if (this.lookupOptions()[categoryCode]) return;
    this.caseDetailsService.getDropdownDataUsingFieldId(categoryCode).subscribe({
      next: (response) => {
        if (!response.hasError && response.data) {
          const options = response.data.map((item) => ({
            label: item.valueDesc || item.value || item.id,
            value: item.id || item.value
          }));
          this.lookupOptions.update((opt) => __spreadProps(__spreadValues({}, opt), {
            [categoryCode]: options
          }));
        }
      },
      error: (err) => console.error(`Failed to load lookup for ${categoryCode}`, err)
    });
  }
  /**
   * Get metadata for a field
   */
  getFieldMetadata(fieldKey) {
    return this.availableFields().find((f) => f.key === fieldKey);
  }
  /**
   * Get options for a field
   */
  getFieldOptions(fieldKey) {
    return this.allFieldOptions()[fieldKey] || null;
  }
  /**
   * Get operator label
   */
  getOperatorLabel(operator) {
    const labels = {
      [Operator.EQUALS]: "Equals",
      [Operator.NOT_EQUALS]: "Not Equals",
      [Operator.GREATER_THAN]: "Greater Than",
      [Operator.LESS_THAN]: "Less Than",
      [Operator.GREATER_THAN_OR_EQUAL]: "Greater Than or Equal",
      [Operator.LESS_THAN_OR_EQUAL]: "Less Than or Equal",
      [Operator.CONTAINS]: "Contains"
    };
    return labels[operator];
  }
  /**
   * Check if value input should be shown
   */
  shouldShowValueInput(condition) {
    return true;
  }
  /**
   * Get placeholder for value input
   */
  getValuePlaceholder(condition) {
    switch (condition.type) {
      case FieldType.NUMBER:
        return "Enter number";
      case FieldType.DATE:
        return "Enter date (YYYY-MM-DD)";
      default:
        return "Enter value";
    }
  }
  /**
   * Get label for selected value (useful for tooltips)
   */
  getSelectedValueLabel(condition) {
    if (!condition.rightValue && condition.rightValue !== 0) return "";
    const options = this.getFieldOptions(condition.leftKey);
    if (options) {
      const selected = options.find((opt) => String(opt.value) === String(condition.rightValue));
      return selected ? selected.label : String(condition.rightValue);
    }
    return String(condition.rightValue);
  }
  static \u0275fac = function ExpressionBuilderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExpressionBuilderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _ExpressionBuilderComponent,
    selectors: [["app-expression-builder"]],
    inputs: {
      conditions: [1, "conditions"],
      logicalOperator: [1, "logicalOperator"],
      entityType: [1, "entityType"],
      isReadOnly: [1, "isReadOnly"]
    },
    outputs: {
      conditionsChange: "conditionsChange",
      logicalOperatorChange: "logicalOperatorChange"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 16,
    vars: 4,
    consts: [[1, "expression-builder"], [1, "builder-header"], [1, "logical-operator-toggle"], [1, "conditions-list"], [1, "empty-state"], [1, "builder-footer"], [1, "help-section"], [1, "help-item"], [1, "pi", "pi-info-circle"], [1, "toggle-label"], [1, "toggle-btn", 3, "click", "disabled"], [1, "toggle-option"], [1, "toggle-divider"], ["class", "btn btn-sm btn-primary", 3, "click", 4, "ngIf"], [1, "btn", "btn-sm", "btn-primary", 3, "click"], [1, "pi", "pi-plus"], [1, "condition-row"], ["type", "button", 1, "logical-badge-toggle", 3, "or-operator", "disabled"], [1, "condition-fields"], [1, "d-flex", "flex-column", "flex-md-row", "gap-3", "w-100", "mb-3"], [1, "flex-grow-1", "w-100"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], [1, "d-flex", "align-items-end", "gap-3", "w-100"], [1, "w-100"], ["class", "pb-1", 4, "ngIf"], ["type", "button", 1, "logical-badge-toggle", 3, "click", "disabled"], ["inputType", "dropdown", 3, "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["inputType", "text", 3, "inputLabel", "ngModel", "inputPlaceholder"], [1, "form-group", "mb-0"], ["inputType", "text", 3, "ngModelChange", "inputLabel", "ngModel", "inputPlaceholder"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "pb-1"], ["title", "Remove condition", 1, "btn-icon", "btn-danger", "mt-1", "btn-square-40", 3, "click"], [1, "pi", "pi-trash"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click"]],
    template: function ExpressionBuilderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h4");
        \u0275\u0275text(3, "Conditions");
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, ExpressionBuilderComponent_Conditional_4_Template, 10, 7, "div", 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3);
        \u0275\u0275template(6, ExpressionBuilderComponent_Conditional_6_Template, 5, 1, "div", 4)(7, ExpressionBuilderComponent_Conditional_7_Template, 2, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, ExpressionBuilderComponent_Conditional_8_Template, 4, 0, "div", 5);
        \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
        \u0275\u0275element(11, "i", 8);
        \u0275\u0275elementStart(12, "span");
        \u0275\u0275template(13, ExpressionBuilderComponent_Conditional_13_Template, 1, 0)(14, ExpressionBuilderComponent_Conditional_14_Template, 1, 0)(15, ExpressionBuilderComponent_Conditional_15_Template, 1, 0);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.conditions().length > 1 ? 4 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.conditions().length === 0 ? 6 : 7);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.conditions().length > 0 && ctx.canAddCondition() && !ctx.isReadOnly() ? 8 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.isMixedLogic() ? 13 : ctx.logicalOperator() === ctx.LogicalOperator.AND ? 14 : 15);
      }
    },
    dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TooltipModule, InputComponent],
    styles: [".expression-builder[_ngcontent-%COMP%]{padding:1rem;background:#f8f9fa;border-radius:4px;border:1px solid var(--border-color, #e0e0e0)}.builder-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}.builder-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.logical-operator-toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.logical-operator-toggle[_ngcontent-%COMP%]   .toggle-label[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary)}.toggle-btn[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:600;transition:all .2s ease}.toggle-btn[_ngcontent-%COMP%]:hover{border-color:#007bff}.toggle-option[_ngcontent-%COMP%]{color:var(--text-secondary);transition:color .2s ease}.toggle-option.active[_ngcontent-%COMP%]{color:#007bff}.toggle-divider[_ngcontent-%COMP%]{color:var(--border-color, #e0e0e0)}.conditions-list[_ngcontent-%COMP%]{margin-bottom:1rem}.empty-state[_ngcontent-%COMP%]{text-align:center;padding:2rem;background:#fff;border:2px dashed var(--border-color, #e0e0e0);border-radius:4px}.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:2rem;color:var(--text-secondary);margin-bottom:.5rem}.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.5rem 0 1rem;color:var(--text-secondary)}.condition-row[_ngcontent-%COMP%]{margin-bottom:.75rem}.logical-badge[_ngcontent-%COMP%]{display:inline-block;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem}.logical-badge-toggle[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem;border:none;cursor:pointer;transition:all .2s ease;outline:none}.logical-badge-toggle[_ngcontent-%COMP%]:hover{background:#0056b3;transform:scale(1.05)}.logical-badge-toggle.or-operator[_ngcontent-%COMP%]{background:#28a745}.logical-badge-toggle.or-operator[_ngcontent-%COMP%]:hover{background:#1e7e34}.condition-fields[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem;padding:1rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.field-group[_ngcontent-%COMP%]{display:flex;flex-direction:column}.field-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--text-secondary);margin-bottom:.25rem;text-transform:uppercase;letter-spacing:.5px}.remove-group[_ngcontent-%COMP%]{display:flex;align-items:flex-end}.form-control[_ngcontent-%COMP%]{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover{background:#0056b3}.btn.btn-outline-primary[_ngcontent-%COMP%]{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn-icon[_ngcontent-%COMP%]{width:36px;height:36px;padding:0;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.btn-icon.btn-danger[_ngcontent-%COMP%]{color:#dc3545}.btn-icon.btn-danger[_ngcontent-%COMP%]:hover{background:#dc3545;color:#fff;border-color:#dc3545}.btn-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.btn-square-40[_ngcontent-%COMP%]{width:40px!important;height:40px!important}.builder-footer[_ngcontent-%COMP%]{padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-section[_ngcontent-%COMP%]{margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-item[_ngcontent-%COMP%]{display:flex;align-items:start;gap:.5rem;font-size:.8125rem;color:var(--text-secondary)}.help-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#007bff;margin-top:.125rem}.condition-fields[_ngcontent-%COMP%]   .flex-grow-1[_ngcontent-%COMP%]{min-width:0}[_nghost-%COMP%]     .p-dropdown{width:100%!important;display:flex!important;align-items:center!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label.p-placeholder{color:#999!important}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpressionBuilderComponent, [{
    type: Component,
    args: [{
      selector: "app-expression-builder",
      standalone: true,
      imports: [CommonModule, FormsModule, TooltipModule, InputComponent],
      template: `<div class="expression-builder">\r
  <!-- Header with Logical Operator Toggle -->\r
  <div class="builder-header">\r
    <h4>Conditions</h4>\r
\r
    @if (conditions().length > 1) {\r
    <div class="logical-operator-toggle">\r
      <span class="toggle-label">Match:</span>\r
      <button class="toggle-btn" [class.active]="logicalOperator() === LogicalOperator.AND"\r
        (click)="toggleLogicalOperator()" [disabled]="isReadOnly()">\r
        <span class="toggle-option" [class.active]="logicalOperator() === LogicalOperator.AND">\r
          ALL\r
        </span>\r
        <span class="toggle-divider">/</span>\r
        <span class="toggle-option" [class.active]="logicalOperator() === LogicalOperator.OR">\r
          ANY\r
        </span>\r
      </button>\r
    </div>\r
    }\r
  </div>\r
\r
  <!-- Conditions List -->\r
  <div class="conditions-list">\r
    @if (conditions().length === 0) {\r
    <div class="empty-state">\r
      <i class="pi pi-info-circle"></i>\r
      <p>No conditions defined</p>\r
      <button class="btn btn-sm btn-primary" (click)="addCondition()" *ngIf="!isReadOnly()">\r
        <i class="pi pi-plus"></i> Add Condition\r
      </button>\r
    </div>\r
    } @else {\r
    @for (condition of conditions(); track $index) {\r
    <div class="condition-row">\r
      <!-- Logical Operator Badge (for 2nd+ conditions) -->\r
      @if ($index > 0) {\r
      <button type="button" class="logical-badge-toggle"\r
        [class.or-operator]="getConditionLogic($index) === LogicalOperator.OR" (click)="toggleConditionLogic($index)"\r
        [disabled]="isReadOnly()">\r
        {{ getConditionLogic($index) }}\r
      </button>\r
      }\r
\r
      <div class="condition-fields">\r
        <!-- Row 1: Field, Operator -->\r
        <div class="d-flex flex-column flex-md-row gap-3 w-100 mb-3">\r
          <!-- Field Selector -->\r
          <div class="flex-grow-1 w-100">\r
            <app-input inputType="dropdown" [dropdownData]="availableFields()"\r
              [ngModel]="condition.leftKey" (optionSelected)="updateConditionField($index, $event)"\r
              [dropdownOptionValue]="'label'" [dropdownOptionId]="'key'"\r
              [inputLabel]="'Field'" [inputPlaceholder]="'Select Field'"\r
              [filterDropdown]="true" [readOnlyInput]="isReadOnly()"></app-input>\r
          </div>\r
\r
          <!-- Operator Selector -->\r
          <div class="flex-grow-1 w-100">\r
            <app-input inputType="dropdown"\r
              [dropdownData]="operatorsByFieldTypeOptions()[(condition.type || FieldType.STRING).toLowerCase()] || []"\r
              [ngModel]="condition.operator" (optionSelected)="updateConditionOperator($index, $any($event))"\r
              [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
              [inputLabel]="'Operator'" [inputPlaceholder]="'Select Operator'"\r
              [filterDropdown]="true" [readOnlyInput]="isReadOnly()"></app-input>\r
          </div>\r
        </div>\r
\r
        <!-- Row 2: Value Input & Remove Button -->\r
        <div class="d-flex align-items-end gap-3 w-100">\r
          <!-- Value Input Container -->\r
          <div class="flex-grow-1 w-100">\r
            @if (shouldShowValueInput(condition)) {\r
            <div class="w-100">\r
              @let fieldMetadata = getFieldMetadata(condition.leftKey);\r
\r
              @if (fieldMetadata?.lookupCategory) {\r
              @let options = allFieldOptions()[condition.leftKey];\r
              <app-input inputType="dropdown" [dropdownData]="options || []"\r
                [ngModel]="condition.rightValue" (optionSelected)="updateConditionValue($index, $event)"\r
                [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
                [inputLabel]="'Value'" [inputPlaceholder]="'Select Value'"\r
                [filterDropdown]="true" [readOnlyInput]="isReadOnly()"></app-input>\r
              } @else if (condition.type === FieldType.NUMBER) {\r
              <app-input inputType="text" [inputLabel]="'Value'" [ngModel]="condition.rightValue"\r
                (ngModelChange)="updateConditionValue($index, $event)"\r
                [inputPlaceholder]="getValuePlaceholder(condition)"></app-input>\r
              } @else if (condition.type === FieldType.DATE) {\r
              <div class="form-group mb-0">\r
                <label>Value</label>\r
                <input type="date" class="form-control" [ngModel]="condition.rightValue"\r
                  (ngModelChange)="updateConditionValue($index, $event)" [disabled]="isReadOnly()">\r
              </div>\r
              } @else {\r
              <app-input inputType="text" [inputLabel]="'Value'" [ngModel]="condition.rightValue"\r
                (ngModelChange)="updateConditionValue($index, $event)"\r
                [inputPlaceholder]="getValuePlaceholder(condition)"></app-input>\r
              }\r
            </div>\r
            }\r
          </div>\r
\r
          <!-- Remove Button -->\r
          <div class="pb-1" *ngIf="!isReadOnly()">\r
            <button class="btn-icon btn-danger mt-1 btn-square-40" (click)="removeCondition($index)"\r
              title="Remove condition">\r
              <i class="pi pi-trash"></i>\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
    }\r
    }\r
  </div>\r
\r
  <!-- Add Condition Button -->\r
  @if (conditions().length > 0 && canAddCondition() && !isReadOnly()) {\r
  <div class="builder-footer">\r
    <button class="btn btn-sm btn-outline-primary" (click)="addCondition()">\r
      <i class="pi pi-plus"></i> Add Condition\r
    </button>\r
  </div>\r
  }\r
\r
  <!-- Help Text -->\r
  <div class="help-section">\r
    <div class="help-item">\r
      <i class="pi pi-info-circle"></i>\r
      <span>\r
        @if (isMixedLogic()) {\r
        Conditions will be evaluated sequentially from top to bottom\r
        } @else if (logicalOperator() === LogicalOperator.AND) {\r
        All conditions must be true for the workflow to proceed\r
        } @else {\r
        Any condition can be true for the workflow to proceed\r
        }\r
      </span>\r
    </div>\r
  </div>\r
</div>`,
      styles: [".expression-builder{padding:1rem;background:#f8f9fa;border-radius:4px;border:1px solid var(--border-color, #e0e0e0)}.builder-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}.builder-header h4{margin:0;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.logical-operator-toggle{display:flex;align-items:center;gap:.5rem}.logical-operator-toggle .toggle-label{font-size:.875rem;color:var(--text-secondary)}.toggle-btn{display:flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:600;transition:all .2s ease}.toggle-btn:hover{border-color:#007bff}.toggle-option{color:var(--text-secondary);transition:color .2s ease}.toggle-option.active{color:#007bff}.toggle-divider{color:var(--border-color, #e0e0e0)}.conditions-list{margin-bottom:1rem}.empty-state{text-align:center;padding:2rem;background:#fff;border:2px dashed var(--border-color, #e0e0e0);border-radius:4px}.empty-state i{font-size:2rem;color:var(--text-secondary);margin-bottom:.5rem}.empty-state p{margin:.5rem 0 1rem;color:var(--text-secondary)}.condition-row{margin-bottom:.75rem}.logical-badge{display:inline-block;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem}.logical-badge-toggle{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem;border:none;cursor:pointer;transition:all .2s ease;outline:none}.logical-badge-toggle:hover{background:#0056b3;transform:scale(1.05)}.logical-badge-toggle.or-operator{background:#28a745}.logical-badge-toggle.or-operator:hover{background:#1e7e34}.condition-fields{display:flex;flex-direction:column;gap:.75rem;padding:1rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.field-group{display:flex;flex-direction:column}.field-group label{font-size:.75rem;font-weight:600;color:var(--text-secondary);margin-bottom:.25rem;text-transform:uppercase;letter-spacing:.5px}.remove-group{display:flex;align-items:flex-end}.form-control{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control:focus{outline:none;border-color:#007bff}.btn{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn.btn-sm{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary{background:#007bff;color:#fff}.btn.btn-primary:hover{background:#0056b3}.btn.btn-outline-primary{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary:hover{background:#007bff;color:#fff}.btn-icon{width:36px;height:36px;padding:0;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.btn-icon.btn-danger{color:#dc3545}.btn-icon.btn-danger:hover{background:#dc3545;color:#fff;border-color:#dc3545}.btn-icon i{font-size:.875rem}.btn-square-40{width:40px!important;height:40px!important}.builder-footer{padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-section{margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-item{display:flex;align-items:start;gap:.5rem;font-size:.8125rem;color:var(--text-secondary)}.help-item i{color:#007bff;margin-top:.125rem}.condition-fields .flex-grow-1{min-width:0}:host ::ng-deep .p-dropdown{width:100%!important;display:flex!important;align-items:center!important}:host ::ng-deep .p-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}:host ::ng-deep .p-dropdown .p-dropdown-label.p-placeholder{color:#999!important}\n"]
    }]
  }], () => [], null);
})();
export {
  ExpressionBuilderComponent
};
