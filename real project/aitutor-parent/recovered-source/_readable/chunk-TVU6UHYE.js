import {
  ExpressionBuilderComponent
} from "./chunk-QNJUGEUS.js";
import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  ActionType,
  ActivatedRoute,
  AssignmentRuleService$1,
  CaseDetailsService,
  CommonModule,
  Component,
  DefaultValueAccessor,
  DestroyRef,
  FieldType,
  FormsModule,
  HostListener,
  Injectable,
  InputComponent,
  LogicalOperator,
  MaxValidator,
  MinValidator,
  NgClass,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  NumberValueAccessor,
  Router,
  SharedService,
  StepType,
  ToastrService,
  TooltipDirective,
  TooltipModule2 as TooltipModule,
  ViewChild,
  WorkflowMetadataService,
  WorkflowStatus,
  computed,
  effect,
  inject,
  input,
  output,
  require_sweetalert2_all,
  setClassMetadata,
  signal,
  takeUntilDestroyed,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275declareLet,
  \u0275\u0275defineComponent,
  \u0275\u0275defineInjectable,
  \u0275\u0275element,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275loadQuery,
  \u0275\u0275namespaceSVG,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275propertyInterpolate2,
  \u0275\u0275pureFunction0,
  \u0275\u0275pureFunction2,
  \u0275\u0275queryRefresh,
  \u0275\u0275repeater,
  \u0275\u0275repeaterCreate,
  \u0275\u0275repeaterTrackByIdentity,
  \u0275\u0275repeaterTrackByIndex,
  \u0275\u0275resetView,
  \u0275\u0275resolveWindow,
  \u0275\u0275restoreView,
  \u0275\u0275styleProp,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275textInterpolate4,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-SNAWSAZB.js";
var import_sweetalert2 = __toESM(require_sweetalert2_all(), 1);
var _c0 = ["canvas"];
var _c1 = (a0, a1) => ({
  x: a0,
  y: a1
});
function WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1__svg_ng_container_1__svg_text_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const connectionLabel_r6 = ctx.ngIf;
    const targetNode_r7 = \u0275\u0275nextContext().ngIf;
    const connection_r3 = \u0275\u0275nextContext().$implicit;
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275classProp("label-true", connection_r3.type === "TRUE")("label-false", connection_r3.type === "FALSE");
    \u0275\u0275attribute("x", ctx_r4.getConnectionMidpoint(node_r4, targetNode_r7).x)("y", ctx_r4.getConnectionMidpoint(node_r4, targetNode_r7).y - 12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", connectionLabel_r6, " ");
  }
}
function WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1__svg_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "path", 20);
    \u0275\u0275listener("click", function WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1__svg_ng_container_1_Template_path_click_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const connection_r3 = \u0275\u0275nextContext().$implicit;
      const node_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onConnectionClick(node_r4.id, connection_r3.targetId, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "path", 21);
    \u0275\u0275template(3, WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1__svg_ng_container_1__svg_text_3_Template, 2, 7, "text", 22);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    const targetNode_r7 = ctx.ngIf;
    const connection_r3 = \u0275\u0275nextContext().$implicit;
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("d", ctx_r4.getConnectionPath(node_r4, targetNode_r7));
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ((tmp_8_0 = ctx_r4.selectedConnection()) == null ? null : tmp_8_0.sourceId) === node_r4.id && ((tmp_8_0 = ctx_r4.selectedConnection()) == null ? null : tmp_8_0.targetId) === connection_r3.targetId)("connection-true", connection_r3.type === "TRUE")("connection-false", connection_r3.type === "FALSE");
    \u0275\u0275attribute("d", ctx_r4.getConnectionPath(node_r4, targetNode_r7));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.getConnectionLabel(node_r4.type, connection_r3));
  }
}
function WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1__svg_ng_container_1_Template, 4, 9, "ng-container", 19);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const connection_r3 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.getTargetNode(connection_r3.targetId));
  }
}
function WorkflowCanvasComponent__svg_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, WorkflowCanvasComponent__svg_ng_container_18__svg_ng_container_1_Template, 2, 1, "ng-container", 16);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const node_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", node_r4.connections);
  }
}
function WorkflowCanvasComponent__svg_path_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 24);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275attribute("d", ctx_r4.getConnectionPath(ctx_r4.connectionSource(), \u0275\u0275pureFunction2(1, _c1, ctx_r4.connectionEndX(), ctx_r4.connectionEndY())));
  }
}
function WorkflowCanvasComponent_div_20_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275text(2, " Invalid ");
    \u0275\u0275elementEnd();
  }
}
function WorkflowCanvasComponent_div_20_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function WorkflowCanvasComponent_div_20_button_12_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const node_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.deleteNode(node_r9.id, $event));
    });
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementEnd();
  }
}
function WorkflowCanvasComponent_div_20_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275listener("mouseup", function WorkflowCanvasComponent_div_20_div_13_Template_div_mouseup_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const node_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.completeConnection(node_r9, $event));
    });
    \u0275\u0275elementEnd();
  }
}
function WorkflowCanvasComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function WorkflowCanvasComponent_div_20_Template_div_click_0_listener($event) {
      const node_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onNodeClick(node_r9, $event));
    })("mousedown", function WorkflowCanvasComponent_div_20_Template_div_mousedown_0_listener($event) {
      const node_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onNodeMouseDown(node_r9, $event));
    });
    \u0275\u0275elementStart(1, "div", 26);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 27)(6, "div", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, WorkflowCanvasComponent_div_20_div_8_Template, 3, 0, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 30)(10, "button", 31);
    \u0275\u0275listener("mousedown", function WorkflowCanvasComponent_div_20_Template_button_mousedown_10_listener($event) {
      const node_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.startConnection(node_r9, $event));
    });
    \u0275\u0275element(11, "i", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, WorkflowCanvasComponent_div_20_button_12_Template, 2, 0, "button", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, WorkflowCanvasComponent_div_20_div_13_Template, 1, 0, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_12_0;
    let tmp_15_0;
    const node_r9 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", node_r9.position.x, "px")("top", node_r9.position.y, "px")("border-color", (tmp_5_0 = ctx_r4.getNodeTemplate(node_r9.type)) == null ? null : tmp_5_0.color);
    \u0275\u0275classProp("selected", ctx_r4.selectedNodeId() === node_r9.id)("dragging", ((tmp_7_0 = ctx_r4.draggedNode()) == null ? null : tmp_7_0.id) === node_r9.id);
    \u0275\u0275attribute("data-type", node_r9.type);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", (tmp_9_0 = ctx_r4.getNodeTemplate(node_r9.type)) == null ? null : tmp_9_0.color);
    \u0275\u0275advance();
    \u0275\u0275classMap((tmp_10_0 = ctx_r4.getNodeTemplate(node_r9.type)) == null ? null : tmp_10_0.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(node_r9.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = ctx_r4.getNodeTemplate(node_r9.type)) == null ? null : tmp_12_0.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !node_r9.isValid);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", node_r9.type !== "START" && node_r9.type !== "END");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.isConnecting() && ((tmp_15_0 = ctx_r4.connectionSource()) == null ? null : tmp_15_0.id) !== node_r9.id);
  }
}
function WorkflowCanvasComponent_ng_container_21_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 40);
    \u0275\u0275listener("click", function WorkflowCanvasComponent_ng_container_21_ng_container_1_ng_container_1_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const selected_r13 = \u0275\u0275nextContext(2).ngIf;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.deleteConnection(selected_r13.sourceId, selected_r13.targetId, $event));
    });
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const sourceNode_r14 = ctx.ngIf;
    const targetNode_r15 = \u0275\u0275nextContext().ngIf;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("left", ctx_r4.getConnectionMidpoint(sourceNode_r14, targetNode_r15).x, "px")("top", ctx_r4.getConnectionMidpoint(sourceNode_r14, targetNode_r15).y, "px");
  }
}
function WorkflowCanvasComponent_ng_container_21_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, WorkflowCanvasComponent_ng_container_21_ng_container_1_ng_container_1_Template, 3, 4, "ng-container", 19);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const selected_r13 = \u0275\u0275nextContext().ngIf;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.getTargetNode(selected_r13.sourceId));
  }
}
function WorkflowCanvasComponent_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, WorkflowCanvasComponent_ng_container_21_ng_container_1_Template, 2, 1, "ng-container", 19);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const selected_r13 = ctx.ngIf;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.getTargetNode(selected_r13.targetId));
  }
}
var _forTrack0 = ($index, $item) => $item.type;
function NodePaletteComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275listener("click", function NodePaletteComponent_For_8_Template_div_click_0_listener() {
      const template_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addNode(template_r2));
    });
    \u0275\u0275elementStart(1, "div", 5);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 6)(4, "div", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 8);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const template_r2 = ctx.$implicit;
    \u0275\u0275styleProp("border-left-color", template_r2.color);
    \u0275\u0275property("title", template_r2.description);
    \u0275\u0275attribute("data-node-type", template_r2.type);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", template_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(template_r2.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(template_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(template_r2.description);
  }
}
var _c2 = () => [];
function NodeConfigPanelComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "app-expression-builder", 9);
    \u0275\u0275listener("conditionsChange", function NodeConfigPanelComponent_Conditional_15_Template_app_expression_builder_conditionsChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateConditions($event));
    })("logicalOperatorChange", function NodeConfigPanelComponent_Conditional_15_Template_app_expression_builder_logicalOperatorChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateLogicalOperator($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("conditions", ctx_r1.node().config.conditions || \u0275\u0275pureFunction0(3, _c2))("logicalOperator", ctx_r1.getLogicalOperator())("entityType", ctx_r1.entityType());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label");
    \u0275\u0275text(2, "Assign To (User or Role)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-input", 10);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Conditional_7_Template_app_input_optionSelected_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("assignTo", $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("dropdownData", ctx_r1.assignmentTargets())("ngModel", ((tmp_3_0 = ctx_r1.node().config.action) == null ? null : tmp_3_0.params == null ? null : tmp_3_0.params["assignTo"]) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select a user or role")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label");
    \u0275\u0275text(2, "Notification Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 12);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("subject", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 5)(5, "label");
    \u0275\u0275text(6, "Notification Message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "textarea", 13);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template_textarea_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("message", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 5)(9, "label");
    \u0275\u0275text(10, "Recipient (User or Role)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "app-input", 10);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template_app_input_optionSelected_11_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("recipientId", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 5)(13, "label");
    \u0275\u0275text(14, "Notification Channel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-input", 14);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template_app_input_optionSelected_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("channel", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 5)(17, "label");
    \u0275\u0275text(18, "Action Link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 15);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_8_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("actionUrl", $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "small", 16);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_4_0;
    let tmp_7_0;
    let tmp_14_0;
    let tmp_20_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ((tmp_2_0 = ctx_r1.node().config.action) == null ? null : tmp_2_0.params == null ? null : tmp_2_0.params["subject"]) || "")("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ((tmp_4_0 = ctx_r1.node().config.action) == null ? null : tmp_4_0.params == null ? null : tmp_4_0.params["message"]) || "")("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance(4);
    \u0275\u0275property("dropdownData", ctx_r1.notificationRecipients())("ngModel", ((tmp_7_0 = ctx_r1.node().config.action) == null ? null : tmp_7_0.params == null ? null : tmp_7_0.params["recipientId"]) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select a user or role")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance(4);
    \u0275\u0275property("dropdownData", ctx_r1.notificationChannelOptions)("ngModel", ((tmp_14_0 = ctx_r1.node().config.action) == null ? null : tmp_14_0.params == null ? null : tmp_14_0.params["channel"]) || "IN_APP")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select Channel")("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance(4);
    \u0275\u0275propertyInterpolate2("placeholder", "/main/workflow/approvals/", "{{", "entityId", "}}", "");
    \u0275\u0275property("ngModel", ((tmp_20_0 = ctx_r1.node().config.action) == null ? null : tmp_20_0.params == null ? null : tmp_20_0.params["actionUrl"]) || "")("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate4(" Supports placeholders such as ", "{{", "entityId", "}}", " and ", "{{", "contextData.businessRequestId", "}}", ". Used by in-app and email notifications. ");
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label");
    \u0275\u0275text(2, "Escalation Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 17);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_9_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("escalationLevel", $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ((tmp_2_0 = ctx_r1.node().config.action) == null ? null : tmp_2_0.params == null ? null : tmp_2_0.params["escalationLevel"]) || 1)("disabled", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label");
    \u0275\u0275text(2, "Reason / Comments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 18);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_10_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParam("reason", $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ((tmp_2_0 = ctx_r1.node().config.action) == null ? null : tmp_2_0.params == null ? null : tmp_2_0.params["reason"]) || "")("disabled", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function NodeConfigPanelComponent_Conditional_16_Conditional_11_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addFieldUpdate());
    });
    \u0275\u0275element(1, "i", 23);
    \u0275\u0275elementEnd();
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "No fields selected for update");
    \u0275\u0275elementEnd();
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "app-input", 26);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_5_Template_app_input_optionSelected_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const update_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateActionParam(update_r10.field, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const update_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    const options_r12 = ctx_r1.getFieldOptions(update_r10.field);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", options_r12 || \u0275\u0275pureFunction0(8, _c2))("ngModel", update_r10.value)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Value")("inputPlaceholder", "Select Value")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-input", 32);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_6_Template_app_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const update_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateActionParam(update_r10.field, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const update_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("inputLabel", "Value")("ngModel", update_r10.value)("inputPlaceholder", "Value")("readOnlyInput", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const update_r10 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeFieldUpdate(update_r10.field));
    });
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275elementEnd();
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 25)(2, "app-input", 26);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Template_app_input_optionSelected_2_listener($event) {
      \u0275\u0275restoreView(_r9);
      const update_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.changeFieldUpdateKey(update_r10.field, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 27);
    \u0275\u0275declareLet(4);
    \u0275\u0275template(5, NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_5_Template, 2, 9, "app-input", 28)(6, NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Conditional_6_Template, 1, 4, "app-input", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 30);
    \u0275\u0275template(8, NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_button_8_Template, 2, 0, "button", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const update_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("tooltip", update_r10.field && ((tmp_13_0 = ctx_r1.getFieldMetadata(update_r10.field)) == null ? null : tmp_13_0.label) !== "Case ID" ? (tmp_13_0 = ctx_r1.getFieldMetadata(update_r10.field)) == null ? null : tmp_13_0.label : "");
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r1.actionFields())("ngModel", update_r10.field)("dropdownOptionValue", "label")("dropdownOptionId", "key")("inputLabel", "Field")("inputPlaceholder", "Select Field")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275property("tooltip", ctx_r1.getFieldValueLabel(update_r10.field, update_r10.value));
    const fieldMetadata_r15 = ctx_r1.getFieldMetadata(update_r10.field);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((fieldMetadata_r15 == null ? null : fieldMetadata_r15.lookupCategory) ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Conditional_0_Template, 9, 12, "div", 24);
  }
  if (rf & 2) {
    const update_r10 = ctx.$implicit;
    \u0275\u0275conditional(update_r10.field !== "reason" && update_r10.field !== "target" ? 0 : -1);
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 19)(2, "label");
    \u0275\u0275text(3, "Field Updates");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, NodeConfigPanelComponent_Conditional_16_Conditional_11_button_4_Template, 2, 0, "button", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, NodeConfigPanelComponent_Conditional_16_Conditional_11_Conditional_5_Template, 2, 0, "p", 16);
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275repeaterCreate(7, NodeConfigPanelComponent_Conditional_16_Conditional_11_For_8_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getFieldUpdates().length === 0 ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.getFieldUpdates());
  }
}
function NodeConfigPanelComponent_Conditional_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label");
    \u0275\u0275text(2, "Additional Parameters (JSON)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 35);
    \u0275\u0275listener("input", function NodeConfigPanelComponent_Conditional_16_Conditional_12_Template_textarea_input_3_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateActionParamsJson($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small", 36);
    \u0275\u0275text(5, "Enter additional parameters as JSON");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.getActionParamsJson());
  }
}
function NodeConfigPanelComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "h4");
    \u0275\u0275text(2, "Action Configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5)(4, "label");
    \u0275\u0275text(5, "Action Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-input", 10);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_16_Template_app_input_optionSelected_6_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateActionType($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, NodeConfigPanelComponent_Conditional_16_Conditional_7_Template, 4, 7, "div", 5)(8, NodeConfigPanelComponent_Conditional_16_Conditional_8_Template, 22, 26)(9, NodeConfigPanelComponent_Conditional_16_Conditional_9_Template, 4, 2, "div", 5)(10, NodeConfigPanelComponent_Conditional_16_Conditional_10_Template, 4, 2, "div", 5)(11, NodeConfigPanelComponent_Conditional_16_Conditional_11_Template, 9, 2, "div", 11)(12, NodeConfigPanelComponent_Conditional_16_Conditional_12_Template, 6, 1, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_8_0;
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("dropdownData", ctx_r1.actionOptions())("ngModel", ((tmp_2_0 = ctx_r1.node().config.action) == null ? null : tmp_2_0.type) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select Action Type")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r1.node().config.action) == null ? null : tmp_8_0.type) === ctx_r1.ActionType.ASSIGN_CASE || ((tmp_8_0 = ctx_r1.node().config.action) == null ? null : tmp_8_0.type) === ctx_r1.ActionType.ASSIGN_INQUIRY || ((tmp_8_0 = ctx_r1.node().config.action) == null ? null : tmp_8_0.type) === ctx_r1.ActionType.ASSIGN_TASK || ((tmp_8_0 = ctx_r1.node().config.action) == null ? null : tmp_8_0.type) === ctx_r1.ActionType.ASSIGN_ALERT ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_9_0 = ctx_r1.node().config.action) == null ? null : tmp_9_0.type) === ctx_r1.ActionType.SEND_NOTIFICATION ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_10_0 = ctx_r1.node().config.action) == null ? null : tmp_10_0.type) === ctx_r1.ActionType.ESCALATE_CASE ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.node().config.action) == null ? null : tmp_11_0.type) !== ctx_r1.ActionType.UPDATE_CASE && ((tmp_11_0 = ctx_r1.node().config.action) == null ? null : tmp_11_0.type) !== ctx_r1.ActionType.SEND_NOTIFICATION ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_12_0 = ctx_r1.node().config.action) == null ? null : tmp_12_0.type) === ctx_r1.ActionType.UPDATE_CASE || ((tmp_12_0 = ctx_r1.node().config.action) == null ? null : tmp_12_0.type) === ctx_r1.ActionType.UPDATE_INQUIRY || ((tmp_12_0 = ctx_r1.node().config.action) == null ? null : tmp_12_0.type) === ctx_r1.ActionType.UPDATE_TASK || ((tmp_12_0 = ctx_r1.node().config.action) == null ? null : tmp_12_0.type) === ctx_r1.ActionType.UPDATE_ALERT ? 11 : 12);
  }
}
function NodeConfigPanelComponent_Conditional_17_Conditional_6_For_2_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function NodeConfigPanelComponent_Conditional_17_Conditional_6_For_2_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const $index_r19 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeApprover($index_r19));
    });
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275elementEnd();
  }
}
function NodeConfigPanelComponent_Conditional_17_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, NodeConfigPanelComponent_Conditional_17_Conditional_6_For_2_button_3_Template, 2, 0, "button", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approver_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getApproverLabel(approver_r20));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275repeaterCreate(1, NodeConfigPanelComponent_Conditional_17_Conditional_6_For_2_Template, 4, 2, "div", 39, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.node().config.approvers);
  }
}
function NodeConfigPanelComponent_Conditional_17_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1, "No approvers added yet");
    \u0275\u0275elementEnd();
  }
}
function NodeConfigPanelComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "h4");
    \u0275\u0275text(2, "Approval Configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5)(4, "label");
    \u0275\u0275text(5, "Approvers");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, NodeConfigPanelComponent_Conditional_17_Conditional_6_Template, 3, 0, "div", 37)(7, NodeConfigPanelComponent_Conditional_17_Conditional_7_Template, 2, 0, "p", 16);
    \u0275\u0275elementStart(8, "div", 38)(9, "app-input", 10);
    \u0275\u0275listener("optionSelected", function NodeConfigPanelComponent_Conditional_17_Template_app_input_optionSelected_9_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addApprover($event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.node().config.approvers && ctx_r1.node().config.approvers.length > 0 ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275property("dropdownData", ctx_r1.assignmentTargets())("ngModel", "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Add Approver")("filterDropdown", true)("readOnlyInput", ctx_r1.isReadOnly());
  }
}
function NodeConfigPanelComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "h4");
    \u0275\u0275text(2, "Wait Configuration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5)(4, "label");
    \u0275\u0275text(5, "Timeout (seconds)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 42);
    \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Conditional_18_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateTimeout(+$event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small", 16);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", ctx_r1.node().config.timeout || 3600)("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Current: ", (ctx_r1.node().config.timeout || 3600) / 60, " minutes ");
  }
}
function NodeConfigPanelComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 43);
    \u0275\u0275element(2, "i", 44);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.node().type === ctx_r1.StepType.START ? "Start" : "End", " nodes have no additional configuration");
  }
}
function NodeConfigPanelComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "h4");
    \u0275\u0275text(2, "Parallel Execution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 43);
    \u0275\u0275element(4, "i", 44);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Connect multiple nodes to execute them in parallel");
    \u0275\u0275elementEnd()()();
  }
}
function WorkflowDesignerComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function WorkflowDesignerComponent_Conditional_6_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.workflow().workflowName, $event) || (ctx_r1.workflow().workflowName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function WorkflowDesignerComponent_Conditional_6_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateWorkflowMetadata($event, ctx_r1.workflow().workflowDescription || ""));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function WorkflowDesignerComponent_Conditional_6_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.workflow().workflowDescription, $event) || (ctx_r1.workflow().workflowDescription = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function WorkflowDesignerComponent_Conditional_6_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateWorkflowMetadata(ctx_r1.workflow().workflowName, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-input", 30);
    \u0275\u0275listener("optionSelected", function WorkflowDesignerComponent_Conditional_6_Template_app_input_optionSelected_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateWorkflowEntityType($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-input", 31);
    \u0275\u0275listener("optionSelected", function WorkflowDesignerComponent_Conditional_6_Template_app_input_optionSelected_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateWorkflowStatus($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_5_0;
    let tmp_8_0;
    let tmp_15_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.workflow().workflowName);
    \u0275\u0275property("tooltip", ((tmp_2_0 = ctx_r1.workflow()) == null ? null : tmp_2_0.workflowName) || "")("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.workflow().workflowDescription);
    \u0275\u0275property("tooltip", ((tmp_5_0 = ctx_r1.workflow()) == null ? null : tmp_5_0.workflowDescription) || "")("disabled", ctx_r1.isReadOnly());
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r1.availableEntityTypeOptions())("ngModel", ((tmp_8_0 = ctx_r1.workflow()) == null ? null : tmp_8_0.entityType) || "")("readOnlyInput", ctx_r1.isReadOnly())("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Entity Type")("filterDropdown", true);
    \u0275\u0275advance();
    \u0275\u0275property("dropdownData", ctx_r1.workflowStatusOptions)("ngModel", ((tmp_15_0 = ctx_r1.workflow()) == null ? null : tmp_15_0.workflowStatus) || "")("readOnlyInput", ctx_r1.isReadOnly())("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Status");
  }
}
function WorkflowDesignerComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275text(2, " Unsaved changes");
    \u0275\u0275elementEnd();
  }
}
function WorkflowDesignerComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function WorkflowDesignerComponent_Conditional_16_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 37);
    \u0275\u0275listener("click", function WorkflowDesignerComponent_Conditional_16_Conditional_6_For_2_Template_li_click_0_listener() {
      const validationError_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.focusValidationError(validationError_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const validationError_r5 = ctx.$implicit;
    \u0275\u0275classProp("focusable", validationError_r5.startsWith("Step "));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", validationError_r5, " ");
  }
}
function WorkflowDesignerComponent_Conditional_16_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, WorkflowDesignerComponent_Conditional_16_Conditional_6_For_2_Template, 2, 3, "li", 36, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.validationErrors());
  }
}
function WorkflowDesignerComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "button", 34);
    \u0275\u0275listener("click", function WorkflowDesignerComponent_Conditional_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleValidationDetails());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275element(3, "i", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, WorkflowDesignerComponent_Conditional_16_Conditional_6_Template, 3, 0, "ul");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.validationErrors().length, " item(s) need attention");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.showValidationDetails() ? "pi-chevron-up" : "pi-chevron-down");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showValidationDetails() ? 6 : -1);
  }
}
function WorkflowDesignerComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "app-node-palette", 39);
    \u0275\u0275listener("nodeAdded", function WorkflowDesignerComponent_div_18_Template_app_node_palette_nodeAdded_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNodeAdded($event));
    });
    \u0275\u0275elementEnd()();
  }
}
function WorkflowDesignerComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "i", 40);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading workflow...");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowDesignerComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-workflow-canvas", 41);
    \u0275\u0275listener("nodeSelected", function WorkflowDesignerComponent_Conditional_21_Template_app_workflow_canvas_nodeSelected_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNodeSelected($event));
    })("nodeDeleted", function WorkflowDesignerComponent_Conditional_21_Template_app_workflow_canvas_nodeDeleted_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNodeDeleted($event));
    })("nodesUpdated", function WorkflowDesignerComponent_Conditional_21_Template_app_workflow_canvas_nodesUpdated_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onNodesUpdated($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("nodes", ctx_r1.canvasNodes())("selectedNodeId", ((tmp_2_0 = ctx_r1.selectedNode()) == null ? null : tmp_2_0.id) || null)("isReadOnly", ctx_r1.isReadOnly());
  }
}
function WorkflowDesignerComponent_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-node-config-panel", 44);
    \u0275\u0275listener("nodeUpdated", function WorkflowDesignerComponent_Conditional_27_Conditional_1_Template_app_node_config_panel_nodeUpdated_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onNodeUpdated($event));
    })("closed", function WorkflowDesignerComponent_Conditional_27_Conditional_1_Template_app_node_config_panel_closed_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeConfigPanel());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("node", ctx_r1.selectedNode())("entityType", ((tmp_3_0 = ctx_r1.workflow()) == null ? null : tmp_3_0.entityType) || "CASE")("isReadOnly", ctx_r1.isReadOnly());
  }
}
function WorkflowDesignerComponent_Conditional_27_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Select a node to configure");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowDesignerComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, WorkflowDesignerComponent_Conditional_27_Conditional_1_Template, 1, 3, "app-node-config-panel", 42)(2, WorkflowDesignerComponent_Conditional_27_Conditional_2_Template, 4, 0, "div", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedNode() ? 1 : 2);
  }
}
function WorkflowDesignerComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25)(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(ctx_r1.workflow().workflowStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.workflow().workflowStatus, " ");
  }
}
var WorkflowValidatorService = class _WorkflowValidatorService {
  /**
   * Validate entire workflow
   */
  validateWorkflow(workflow) {
    const errors = [];
    if (!workflow.workflowName || workflow.workflowName.trim().length === 0) {
      errors.push("Workflow name is required");
    }
    if (!workflow.steps || workflow.steps.length === 0) {
      errors.push("Workflow must have at least one step");
    } else {
      workflow.steps.forEach((step, index) => {
        const stepErrors = this.validateStep(step);
        stepErrors.forEach((err) => errors.push(`Step ${index + 1} (${step.name}): ${err}`));
      });
      const hasStart = workflow.steps.some((s) => s.type === StepType.START);
      if (!hasStart) {
        errors.push("Workflow must have a START node");
      }
      const hasEnd = workflow.steps.some((s) => s.type === StepType.END);
      if (!hasEnd) {
        errors.push("Workflow must have at least one END node");
      }
      const orphanedNodes = this.findOrphanedNodes(workflow.steps);
      if (orphanedNodes.length > 0) {
        errors.push(`Orphaned nodes found: ${orphanedNodes.map((n) => n.name).join(", ")}`);
      }
      if (this.hasCircularReference(workflow.steps)) {
        errors.push("Circular reference detected in workflow");
      }
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }
  /**
   * Validate individual step
   */
  validateStep(step) {
    const errors = [];
    if (!step.name || step.name.trim().length === 0) {
      errors.push("Step name is required");
    }
    if (!step.type) {
      errors.push("Step type is required");
    }
    switch (step.type) {
      case StepType.CONDITION:
      case StepType.DECISION:
        if (!step.config?.conditions || step.config.conditions.length === 0) {
          errors.push("Conditions are required");
        }
        break;
      case StepType.ACTION:
        if (!step.config?.action) {
          errors.push("Action configuration is required");
        } else if (!step.config.action.type) {
          errors.push("Action type is required");
        } else {
          const params = step.config.action.params || {};
          if (step.config.action.type === "SEND_NOTIFICATION") {
            if (!params["recipientId"]) errors.push("Notification recipient is required");
            if (!params["message"] && !params["notificationTemplateId"]) {
              errors.push("Notification message or template is required");
            }
            if (!params["channel"]) errors.push("Notification channel is required");
          }
          if (String(step.config.action.type).startsWith("ASSIGN_") && !params["assignTo"]) {
            errors.push("Assignment target is required");
          }
        }
        break;
      case StepType.APPROVAL:
        if (!step.config?.approvers || step.config.approvers.length === 0) {
          errors.push("At least one approver is required");
        }
        break;
      case StepType.WAIT:
        if (!step.config?.timeout || step.config.timeout <= 0) {
          errors.push("Valid timeout is required");
        }
        break;
    }
    return errors;
  }
  /**
   * Find nodes that are not connected to the workflow
   */
  findOrphanedNodes(steps) {
    const startNode = steps.find((s) => s.type === StepType.START);
    if (!startNode) return [];
    const reachable = /* @__PURE__ */ new Set();
    const queue = [startNode.id];
    while (queue.length > 0) {
      const currentId = queue.shift();
      if (reachable.has(currentId)) continue;
      reachable.add(currentId);
      const current = steps.find((s) => s.id === currentId);
      if (!current) continue;
      if (current.next) queue.push(current.next);
      if (current.onTrue) queue.push(current.onTrue);
      if (current.onFalse) queue.push(current.onFalse);
      if (current.nextSteps) {
        current.nextSteps.forEach((id) => queue.push(id));
      }
    }
    return steps.filter((s) => !reachable.has(s.id) && s.type !== StepType.START);
  }
  /**
   * Check for circular references
   */
  hasCircularReference(steps) {
    const visited = /* @__PURE__ */ new Set();
    const recursionStack = /* @__PURE__ */ new Set();
    const dfs = (stepId) => {
      if (recursionStack.has(stepId)) return true;
      if (visited.has(stepId)) return false;
      visited.add(stepId);
      recursionStack.add(stepId);
      const step = steps.find((s) => s.id === stepId);
      if (!step) return false;
      const nextSteps = [step.next, step.onTrue, step.onFalse, ...step.nextSteps || []].filter(Boolean);
      for (const nextId of nextSteps) {
        if (dfs(nextId)) return true;
      }
      recursionStack.delete(stepId);
      return false;
    };
    const startNode = steps.find((s) => s.type === StepType.START);
    return startNode ? dfs(startNode.id) : false;
  }
  static \u0275fac = function WorkflowValidatorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowValidatorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _WorkflowValidatorService,
    factory: _WorkflowValidatorService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowValidatorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ConnectionType;
(function(ConnectionType2) {
  ConnectionType2["DEFAULT"] = "DEFAULT";
  ConnectionType2["TRUE"] = "TRUE";
  ConnectionType2["FALSE"] = "FALSE";
  ConnectionType2["PARALLEL"] = "PARALLEL";
})(ConnectionType || (ConnectionType = {}));
var NODE_TEMPLATES = [{
  type: StepType.START,
  icon: "pi pi-play",
  label: "Start",
  description: "Workflow entry point",
  color: "#4CAF50",
  defaultConfig: {}
}, {
  type: StepType.END,
  icon: "pi pi-stop",
  label: "End",
  description: "Workflow completion",
  color: "#F44336",
  defaultConfig: {}
}, {
  type: StepType.CONDITION,
  icon: "pi pi-question",
  label: "Condition",
  description: "Evaluate conditions",
  color: "#FF9800",
  defaultConfig: {
    conditions: [],
    logicalOperator: LogicalOperator.AND
  }
}, {
  type: StepType.ACTION,
  icon: "pi pi-cog",
  label: "Action",
  description: "Execute an action",
  color: "#2196F3",
  defaultConfig: {
    action: {
      type: ActionType.ASSIGN_CASE,
      params: {}
    }
  }
}, {
  type: StepType.DECISION,
  icon: "pi pi-directions",
  label: "Decision",
  description: "Branch based on condition",
  color: "#9C27B0",
  defaultConfig: {
    conditions: [],
    logicalOperator: LogicalOperator.AND
  }
}, {
  type: StepType.APPROVAL,
  icon: "pi pi-check-circle",
  label: "Approval",
  description: "Request human approval",
  color: "#00BCD4",
  defaultConfig: {
    approvers: []
  }
}, {
  type: StepType.PARALLEL,
  icon: "pi pi-clone",
  label: "Parallel",
  description: "Execute multiple paths",
  color: "#607D8B",
  defaultConfig: {}
}, {
  type: StepType.WAIT,
  icon: "pi pi-clock",
  label: "Wait",
  description: "Wait for duration",
  color: "#795548",
  defaultConfig: {
    timeout: 3600
  }
}];
var WorkflowEngineService = class _WorkflowEngineService {
  /**
   * Convert workflow definition to visual nodes
   */
  convertToNodes(workflow) {
    if (!workflow.steps) return [];
    return workflow.steps.map((step) => {
      let config = step.config;
      if (typeof config === "string" && (config.startsWith("{") || config.startsWith("["))) {
        try {
          config = JSON.parse(config);
        } catch (e) {
          console.error(`Failed to parse config for step ${step.id}:`, e);
        }
      }
      return {
        id: step.id,
        type: step.type,
        name: step.name,
        position: step.position || {
          x: 0,
          y: 0
        },
        config: config || {},
        connections: this.getConnections(step),
        isValid: true,
        validationErrors: []
      };
    }).map((node, index, arr) => {
      const hasPositions = arr.some((n) => n.position.x !== 0 || n.position.y !== 0);
      if (!hasPositions) {
        return __spreadProps(__spreadValues({}, node), {
          position: {
            x: 100 + index * 200,
            y: 200
          }
        });
      }
      if (node.position.x === 0 && node.position.y === 0) {
        return __spreadProps(__spreadValues({}, node), {
          position: {
            x: 100 + index * 200,
            y: 200
          }
        });
      }
      return node;
    });
  }
  /**
   * Convert visual nodes back to workflow steps
   */
  convertToSteps(nodes) {
    return nodes.map((node) => ({
      id: node.id,
      type: node.type,
      name: node.name,
      position: node.position,
      config: node.config,
      next: this.getNextStep(node, "DEFAULT"),
      onTrue: this.getNextStep(node, "TRUE"),
      onFalse: this.getNextStep(node, "FALSE"),
      nextSteps: this.getNextSteps(node)
    }));
  }
  /**
   * Get connections for a step
   */
  getConnections(step) {
    const connections = [];
    if (step.next) {
      connections.push({
        sourceId: step.id,
        targetId: step.next,
        type: ConnectionType.DEFAULT
      });
    }
    if (step.onTrue) {
      connections.push({
        sourceId: step.id,
        targetId: step.onTrue,
        label: "True",
        type: ConnectionType.TRUE
      });
    }
    if (step.onFalse) {
      connections.push({
        sourceId: step.id,
        targetId: step.onFalse,
        label: "False",
        type: ConnectionType.FALSE
      });
    }
    if (step.nextSteps && step.nextSteps.length > 0) {
      step.nextSteps.forEach((targetId) => {
        if (targetId !== step.next) {
          connections.push({
            sourceId: step.id,
            targetId,
            type: ConnectionType.DEFAULT
          });
        }
      });
    }
    return connections;
  }
  /**
   * Get next step ID for a connection type
   */
  getNextStep(node, type) {
    const connection = node.connections.find((c) => c.type === type);
    return connection?.targetId;
  }
  /**
   * Get all next step IDs (for parallel nodes)
   */
  getNextSteps(node) {
    return node.connections.filter((c) => c.type === "DEFAULT" || c.type === "PARALLEL").map((c) => c.targetId);
  }
  /**
   * Generate unique node ID
   */
  generateNodeId() {
    return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  /**
   * Auto-layout nodes
   */
  autoLayout(nodes) {
    const startNode = nodes.find((n) => n.type === StepType.START);
    if (!startNode) return nodes;
    const positioned = /* @__PURE__ */ new Set();
    const result = [...nodes];
    const layout = (nodeId, x, y, level) => {
      if (positioned.has(nodeId)) return;
      const node = result.find((n) => n.id === nodeId);
      if (!node) return;
      node.position = {
        x,
        y
      };
      positioned.add(nodeId);
      const nextNodes = node.connections.map((c) => c.targetId);
      nextNodes.forEach((nextId, index) => {
        layout(nextId, x + 250, y + index * 150 - (nextNodes.length - 1) * 75, level + 1);
      });
    };
    layout(startNode.id, 50, 200, 0);
    return result;
  }
  /**
   * Export workflow to JSON
   */
  exportWorkflow(workflow) {
    return JSON.stringify(workflow, null, 2);
  }
  /**
   * Import workflow from JSON
   */
  importWorkflow(json) {
    try {
      const workflow = JSON.parse(json);
      if (!workflow.name || !workflow.steps) {
        throw new Error("Invalid workflow format");
      }
      return workflow;
    } catch (error) {
      throw new Error("Failed to parse workflow JSON: " + error.message);
    }
  }
  static \u0275fac = function WorkflowEngineService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowEngineService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _WorkflowEngineService,
    factory: _WorkflowEngineService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowEngineService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var WorkflowCanvasComponent = class _WorkflowCanvasComponent {
  canvasRef;
  // Inputs
  nodes = input.required();
  selectedNodeId = input(null);
  isReadOnly = input(false);
  // Outputs
  nodeSelected = output();
  nodeDeleted = output();
  nodesUpdated = output();
  // Canvas state - Default zoom: 0.8
  zoom = signal(0.8);
  panX = signal(0);
  panY = signal(0);
  // Drag state
  isDragging = signal(false);
  draggedNode = signal(null);
  dragStartX = signal(0);
  dragStartY = signal(0);
  // Pan state
  isPanning = signal(false);
  panStartX = signal(0);
  panStartY = signal(0);
  // Connection state
  isConnecting = signal(false);
  connectionSource = signal(null);
  connectionEndX = signal(0);
  connectionEndY = signal(0);
  // Connection selection
  selectedConnection = signal(null);
  // Helper methods for template
  getTargetNode(targetId) {
    return this.nodes().find((n) => n.id === targetId);
  }
  getConnectionLabel(sourceType, connection) {
    if (sourceType === StepType.APPROVAL) {
      if (connection.type === "TRUE") return "Approved";
      if (connection.type === "FALSE") return "Rejected";
      return "";
    }
    if (sourceType === StepType.CONDITION) {
      if (connection.type === "TRUE") return "Yes";
      if (connection.type === "FALSE") return "No";
    }
    return connection.label || "";
  }
  // Calculate coordinates in canvas space (taking zoom and pan into account)
  getCanvasCoordinates(event) {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const x = (event.clientX - rect.left - this.panX()) / this.zoom();
    const y = (event.clientY - rect.top - this.panY()) / this.zoom();
    return {
      x,
      y
    };
  }
  getBezierParams(startX, startY, endX, endY) {
    const dist = Math.abs(endX - startX) + Math.abs(endY - startY);
    const controlDist = Math.min(dist * 0.5, 150);
    return {
      cp1x: startX + controlDist,
      cp1y: startY,
      cp2x: endX - controlDist,
      cp2y: endY
    };
  }
  /**
   * Calculate n8n-style smooth Bezier curve path
   */
  getConnectionPath(source, target) {
    if (!source?.position) return "";
    const startX = source.position.x + 120;
    const startY = source.position.y + 35;
    let endX;
    let endY;
    if ("position" in target) {
      if (!target.position) return "";
      endX = target.position.x;
      endY = target.position.y + 35;
    } else {
      endX = target.x;
      endY = target.y;
    }
    const {
      cp1x,
      cp1y,
      cp2x,
      cp2y
    } = this.getBezierParams(startX, startY, endX, endY);
    return `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`;
  }
  /**
   * Calculate midpoint of the Bezier curve for placing delete button
   */
  getConnectionMidpoint(source, target) {
    if (!source?.position || !target?.position) return {
      x: 0,
      y: 0
    };
    const startX = source.position.x + 120;
    const startY = source.position.y + 35;
    const endX = target.position.x;
    const endY = target.position.y + 35;
    const {
      cp1x,
      cp1y,
      cp2x,
      cp2y
    } = this.getBezierParams(startX, startY, endX, endY);
    const t = 0.5;
    const mt = 1 - t;
    const x = mt * mt * mt * startX + 3 * mt * mt * t * cp1x + 3 * mt * t * t * cp2x + t * t * t * endX;
    const y = mt * mt * mt * startY + 3 * mt * mt * t * cp1y + 3 * mt * t * t * cp2y + t * t * t * endY;
    return {
      x,
      y
    };
  }
  ngAfterViewInit() {
    this.setupCanvasEvents();
    setTimeout(() => this.fitView(), 100);
  }
  /**
   * Fit view to content
   */
  fitView() {
    const nodes = this.nodes();
    if (nodes.length === 0) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((n) => {
      if (!n.position) return;
      minX = Math.min(minX, n.position.x);
      minY = Math.min(minY, n.position.y);
      maxX = Math.max(maxX, n.position.x + 120);
      maxY = Math.max(maxY, n.position.y + 80);
    });
    const padding = 50;
    const width = maxX - minX + padding * 2;
    const height = maxY - minY + padding * 2;
    const canvasRect = this.canvasRef.nativeElement.getBoundingClientRect();
    const zoomX = canvasRect.width / width;
    const zoomY = canvasRect.height / height;
    const newZoom = Math.min(zoomX, zoomY, 1);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const viewportCenterX = canvasRect.width / 2;
    const viewportCenterY = canvasRect.height / 2;
    const newPanX = viewportCenterX - centerX * newZoom;
    const newPanY = viewportCenterY - centerY * newZoom;
    this.zoom.set(Math.max(0.6, newZoom));
    this.panX.set(newPanX);
    this.panY.set(newPanY);
  }
  setupCanvasEvents() {
    const canvas = this.canvasRef.nativeElement;
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      this.zoom.update((z) => Math.max(0.1, Math.min(3, z * delta)));
    });
  }
  getNodeTemplate(type) {
    return NODE_TEMPLATES.find((t) => t.type === type);
  }
  onNodeClick(node, event) {
    event.stopPropagation();
    this.nodeSelected.emit(node);
    this.selectedConnection.set(null);
  }
  onCanvasClick() {
    this.nodeSelected.emit(null);
    this.selectedConnection.set(null);
  }
  onConnectionClick(sourceId, targetId, event) {
    event.stopPropagation();
    this.selectedConnection.set({
      sourceId,
      targetId
    });
    this.nodeSelected.emit(null);
  }
  deleteConnection(sourceId, targetId, event) {
    if (event) event.stopPropagation();
    const nodes = this.nodes();
    const updatedNodes = nodes.map((n) => {
      if (n.id === sourceId) {
        return __spreadProps(__spreadValues({}, n), {
          connections: n.connections.filter((c) => c.targetId !== targetId)
        });
      }
      return n;
    });
    this.nodesUpdated.emit(updatedNodes);
    this.selectedConnection.set(null);
  }
  onNodeMouseDown(node, event) {
    event.stopPropagation();
    if (this.isConnecting() || this.isReadOnly()) return;
    this.isDragging.set(true);
    this.draggedNode.set(node);
    const pos = this.getCanvasCoordinates(event);
    this.dragStartX.set(pos.x - node.position.x);
    this.dragStartY.set(pos.y - node.position.y);
  }
  onCanvasMouseMove(event) {
    if (this.isPanning()) {
      const deltaX = event.clientX - this.panStartX();
      const deltaY = event.clientY - this.panStartY();
      this.panX.update((x) => x + deltaX);
      this.panY.update((y) => y + deltaY);
      this.panStartX.set(event.clientX);
      this.panStartY.set(event.clientY);
      return;
    }
    const pos = this.getCanvasCoordinates(event);
    if (this.isDragging() && this.draggedNode()) {
      const node = this.draggedNode();
      const newX = pos.x - this.dragStartX();
      const newY = pos.y - this.dragStartY();
      const updatedNodes = this.nodes().map((n) => n.id === node.id ? __spreadProps(__spreadValues({}, n), {
        position: {
          x: newX,
          y: newY
        }
      }) : n);
      this.nodesUpdated.emit(updatedNodes);
    } else if (this.isConnecting()) {
      this.connectionEndX.set(pos.x);
      this.connectionEndY.set(pos.y);
    }
  }
  onCanvasMouseUp() {
    this.isDragging.set(false);
    this.draggedNode.set(null);
    this.isPanning.set(false);
    this.isConnecting.set(false);
    this.connectionSource.set(null);
  }
  onCanvasMouseDown(event) {
    if (event.button === 1 || event.button === 0 && event.shiftKey) {
      this.isPanning.set(true);
      this.panStartX.set(event.clientX);
      this.panStartY.set(event.clientY);
    }
  }
  deleteNode(nodeId, event) {
    event.stopPropagation();
    import_sweetalert2.default.fire({
      title: "Delete Node?",
      text: "Are you sure you want to delete this node and all its connections?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.nodeDeleted.emit(nodeId);
      }
    });
  }
  startConnection(node, event) {
    event.stopPropagation();
    this.isConnecting.set(true);
    this.connectionSource.set(node);
    const startX = node.position.x + 120;
    const startY = node.position.y + 35;
    this.connectionEndX.set(startX);
    this.connectionEndY.set(startY);
  }
  completeConnection(targetNode, event) {
    event.stopPropagation();
    const sourceTemplate = this.connectionSource();
    if (!sourceTemplate) {
      this.isConnecting.set(false);
      this.connectionSource.set(null);
      return;
    }
    const source = this.nodes().find((n) => n.id === sourceTemplate.id);
    if (!source || source.id === targetNode.id) {
      this.isConnecting.set(false);
      this.connectionSource.set(null);
      return;
    }
    if (source.connections.some((c) => c.targetId === targetNode.id)) {
      this.isConnecting.set(false);
      this.connectionSource.set(null);
      return;
    }
    let type = "DEFAULT";
    let label = "";
    if (source.type === StepType.DECISION) {
      const hasTrue = source.connections.some((c) => c.type === "TRUE");
      const hasFalse = source.connections.some((c) => c.type === "FALSE");
      if (!hasTrue) {
        type = "TRUE";
        label = "True";
      } else if (!hasFalse) {
        type = "FALSE";
        label = "False";
      } else {
        import_sweetalert2.default.fire({
          title: "Limit reached",
          text: "Decision nodes can only have one True and one False path.",
          icon: "info"
        });
        this.isConnecting.set(false);
        this.connectionSource.set(null);
        return;
      }
    } else if (source.type === StepType.CONDITION) {
      if (source.connections.length >= 1) {
        import_sweetalert2.default.fire({
          title: "Limit reached",
          text: "Condition nodes can only have one outgoing path (Success path).",
          icon: "info"
        });
        this.isConnecting.set(false);
        this.connectionSource.set(null);
        return;
      }
      type = "TRUE";
      label = "True";
    } else if (source.type === StepType.APPROVAL) {
      const hasTrue = source.connections.some((c) => c.type === "TRUE");
      const hasFalse = source.connections.some((c) => c.type === "FALSE");
      if (!hasTrue) {
        type = "TRUE";
        label = "True";
      } else if (!hasFalse) {
        type = "FALSE";
        label = "False";
      } else {
        import_sweetalert2.default.fire({
          title: "Limit reached",
          text: "APPROVAL nodes support exactly 2 outgoing connections: Approved and Rejected.",
          icon: "info"
        });
        this.isConnecting.set(false);
        this.connectionSource.set(null);
        return;
      }
    } else if (source.type === StepType.PARALLEL) {
      type = "DEFAULT";
    } else {
      if (source.connections.length >= 1) {
        import_sweetalert2.default.fire({
          title: "Limit reached",
          text: "This node type only supports a single outgoing path.",
          icon: "info"
        });
        this.isConnecting.set(false);
        this.connectionSource.set(null);
        return;
      }
      type = "DEFAULT";
    }
    const updatedNodes = this.nodes().map((n) => {
      if (n.id === source.id) {
        return __spreadProps(__spreadValues({}, n), {
          connections: [...n.connections, {
            sourceId: source.id,
            targetId: targetNode.id,
            type,
            label
          }]
        });
      }
      return n;
    });
    this.nodesUpdated.emit(updatedNodes);
    this.isConnecting.set(false);
    this.connectionSource.set(null);
  }
  resetView() {
    this.fitView();
  }
  zoomIn() {
    this.zoom.update((z) => Math.min(3, z * 1.2));
  }
  zoomOut() {
    this.zoom.update((z) => Math.max(0.1, z / 1.2));
  }
  static \u0275fac = function WorkflowCanvasComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowCanvasComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowCanvasComponent,
    selectors: [["app-workflow-canvas"]],
    viewQuery: function WorkflowCanvasComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.canvasRef = _t.first);
      }
    },
    inputs: {
      nodes: [1, "nodes"],
      selectedNodeId: [1, "selectedNodeId"],
      isReadOnly: [1, "isReadOnly"]
    },
    outputs: {
      nodeSelected: "nodeSelected",
      nodeDeleted: "nodeDeleted",
      nodesUpdated: "nodesUpdated"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 22,
    vars: 7,
    consts: [["canvas", ""], [1, "canvas-container", "workflow-canvas"], [1, "canvas-controls"], ["title", "Zoom In", 1, "control-btn", 3, "click"], [1, "pi", "pi-plus"], ["title", "Zoom Out", 1, "control-btn", 3, "click"], [1, "pi", "pi-minus"], ["title", "Reset View", 1, "control-btn", 3, "click"], [1, "pi", "pi-refresh"], [1, "zoom-level"], [1, "canvas", 3, "click", "mousedown", "mousemove", "mouseup", "mouseleave"], [1, "canvas-content"], [1, "grid-background"], [1, "connections-layer", 2, "position", "absolute", "width", "100%", "height", "100%", "top", "0", "left", "0", "pointer-events", "none", "overflow", "visible"], ["id", "arrowhead", "markerWidth", "12", "markerHeight", "12", "refX", "10", "refY", "3", "orient", "auto"], ["d", "M0,0 L0,6 L9,3 z", "fill", "#666"], [4, "ngFor", "ngForOf"], ["class", "connection-line connection-active", "fill", "none", "stroke-width", "2", "stroke-dasharray", "5,5", 4, "ngIf"], ["class", "workflow-node", 3, "selected", "dragging", "left", "top", "border-color", "click", "mousedown", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["stroke", "rgba(255,255,255,0.001)", "stroke-width", "25", "fill", "none", 1, "connection-hit-area", 2, "pointer-events", "all", "cursor", "pointer", 3, "click"], ["fill", "none", "stroke-width", "2", "marker-end", "url(#arrowhead)", 1, "connection-line"], ["class", "connection-label", "text-anchor", "middle", 3, "label-true", "label-false", 4, "ngIf"], ["text-anchor", "middle", 1, "connection-label"], ["fill", "none", "stroke-width", "2", "stroke-dasharray", "5,5", 1, "connection-line", "connection-active"], [1, "workflow-node", 3, "click", "mousedown"], [1, "node-header"], [1, "node-body"], [1, "node-type"], ["class", "node-error", 4, "ngIf"], [1, "node-actions"], ["title", "Connect to another node", 1, "node-action-btn", "connect-btn", 3, "mousedown"], [1, "pi", "pi-link"], ["class", "node-action-btn delete-btn", "title", "Delete node", 3, "click", 4, "ngIf"], ["class", "connection-target", 3, "mouseup", 4, "ngIf"], [1, "node-error"], [1, "pi", "pi-exclamation-triangle"], ["title", "Delete node", 1, "node-action-btn", "delete-btn", 3, "click"], [1, "pi", "pi-trash"], [1, "connection-target", 3, "mouseup"], ["title", "Delete Connection", 1, "connection-delete-btn", 2, "z-index", "100", 3, "click"]],
    template: function WorkflowCanvasComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "button", 3);
        \u0275\u0275listener("click", function WorkflowCanvasComponent_Template_button_click_2_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.zoomIn());
        });
        \u0275\u0275element(3, "i", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 5);
        \u0275\u0275listener("click", function WorkflowCanvasComponent_Template_button_click_4_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.zoomOut());
        });
        \u0275\u0275element(5, "i", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "button", 7);
        \u0275\u0275listener("click", function WorkflowCanvasComponent_Template_button_click_6_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.resetView());
        });
        \u0275\u0275element(7, "i", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 9);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 10, 0);
        \u0275\u0275listener("click", function WorkflowCanvasComponent_Template_div_click_10_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCanvasClick());
        })("mousedown", function WorkflowCanvasComponent_Template_div_mousedown_10_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCanvasMouseDown($event));
        })("mousemove", function WorkflowCanvasComponent_Template_div_mousemove_10_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCanvasMouseMove($event));
        })("mouseup", function WorkflowCanvasComponent_Template_div_mouseup_10_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCanvasMouseUp());
        })("mouseleave", function WorkflowCanvasComponent_Template_div_mouseleave_10_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCanvasMouseUp());
        });
        \u0275\u0275elementStart(12, "div", 11);
        \u0275\u0275element(13, "div", 12);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(14, "svg", 13)(15, "defs")(16, "marker", 14);
        \u0275\u0275element(17, "path", 15);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(18, WorkflowCanvasComponent__svg_ng_container_18_Template, 2, 1, "ng-container", 16)(19, WorkflowCanvasComponent__svg_path_19_Template, 1, 4, "path", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, WorkflowCanvasComponent_div_20_Template, 14, 20, "div", 18)(21, WorkflowCanvasComponent_ng_container_21_Template, 2, 1, "ng-container", 19);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1("", (ctx.zoom() * 100).toFixed(0), "%");
        \u0275\u0275advance(3);
        \u0275\u0275styleProp("transform", "translate(" + ctx.panX() + "px, " + ctx.panY() + "px) scale(" + ctx.zoom() + ")");
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.nodes());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isConnecting() && ctx.connectionSource());
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.nodes());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedConnection());
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf],
    styles: [".canvas-container[_ngcontent-%COMP%]{position:relative;width:100%;height:100%;overflow:hidden}.canvas-controls[_ngcontent-%COMP%]{position:absolute;top:1rem;right:1rem;display:flex;gap:.5rem;align-items:center;background:#fff;padding:.5rem;border-radius:4px;box-shadow:0 2px 8px #0000001a;z-index:10}.control-btn[_ngcontent-%COMP%]{width:32px;height:32px;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.control-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0;border-color:#007bff}.control-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.zoom-level[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary);min-width:50px;text-align:center}.canvas[_ngcontent-%COMP%]{width:100%;height:100%;cursor:grab;position:relative}.canvas[_ngcontent-%COMP%]:active{cursor:grabbing}.canvas-content[_ngcontent-%COMP%]{position:relative;width:100%;height:100%;transform-origin:0 0;transition:transform .1s ease-out}.grid-background[_ngcontent-%COMP%]{position:absolute;top:-5000px;left:-5000px;width:10000px;height:10000px;background-image:linear-gradient(to right,#e0e0e0 1px,transparent 1px),linear-gradient(to bottom,#e0e0e0 1px,transparent 1px);background-size:20px 20px;opacity:.3;pointer-events:none}.connections-layer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:visible}.connection-line[_ngcontent-%COMP%]{stroke:#666;fill:none}.connection-line.connection-true[_ngcontent-%COMP%]{stroke:#28a745}.connection-line.connection-false[_ngcontent-%COMP%]{stroke:#dc3545}.connection-line.connection-active[_ngcontent-%COMP%]{stroke:#007bff}.connection-line.selected[_ngcontent-%COMP%]{stroke:#007bff;filter:drop-shadow(0 0 3px rgba(0,123,255,.5))}.connection-label[_ngcontent-%COMP%]{font-size:10px;font-weight:600;pointer-events:none;-webkit-user-select:none;user-select:none;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round}.connection-label.label-true[_ngcontent-%COMP%]{fill:#28a745}.connection-label.label-false[_ngcontent-%COMP%]{fill:#dc3545}.connection-hit-area[_ngcontent-%COMP%]{cursor:pointer;pointer-events:stroke}.connection-hit-area[_ngcontent-%COMP%]:hover + .connection-line[_ngcontent-%COMP%]{stroke:#007bff;stroke-width:3}.connection-delete-btn[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%,-50%);width:24px;height:24px;background:#fff;border:1px solid #dc3545;border-radius:50%;color:#dc3545;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:50;box-shadow:0 2px 4px #0000001a;font-size:.75rem}.connection-delete-btn[_ngcontent-%COMP%]:hover{background:#dc3545;color:#fff}.workflow-node[_ngcontent-%COMP%]{position:absolute;width:120px;font-size:.75rem;background:#fff;border:2px solid;border-radius:8px;box-shadow:0 2px 8px #0000001a;cursor:move;transition:box-shadow .2s ease}.workflow-node[_ngcontent-%COMP%]:hover{box-shadow:0 4px 16px #00000026}.workflow-node.selected[_ngcontent-%COMP%]{box-shadow:0 0 0 3px #007bff4d}.workflow-node.dragging[_ngcontent-%COMP%]{opacity:.8;cursor:grabbing}.node-header[_ngcontent-%COMP%]{padding:.5rem;color:#fff;font-weight:600;font-size:.875rem;border-radius:6px 6px 0 0;padding:.375rem .5rem;font-size:.75rem;align-items:center;gap:.5rem}.node-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.node-body[_ngcontent-%COMP%]{padding:.375rem .5rem}.node-type[_ngcontent-%COMP%]{font-size:.75rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.5px}.node-error[_ngcontent-%COMP%]{margin-top:.5rem;padding:.25rem .5rem;background:#f8d7da;color:#721c24;border-radius:4px;font-size:.75rem;display:flex;align-items:center;gap:.25rem}.node-actions[_ngcontent-%COMP%]{display:flex;gap:.25rem;padding:.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.node-action-btn[_ngcontent-%COMP%]{flex:1;padding:.375rem;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;font-size:.75rem;transition:all .2s ease}.node-action-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0}.node-action-btn.connect-btn[_ngcontent-%COMP%]:hover{background:#e3f2fd;border-color:#007bff;color:#007bff}.node-action-btn.delete-btn[_ngcontent-%COMP%]:hover{background:#ffebee;border-color:#dc3545;color:#dc3545}.connection-target[_ngcontent-%COMP%]{position:absolute;inset:0;border:3px dashed #007bff;border-radius:8px;background:#007bff1a;cursor:pointer;animation:_ngcontent-%COMP%_pulse 1s infinite}@keyframes _ngcontent-%COMP%_pulse{0%,to{opacity:1}50%{opacity:.5}}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowCanvasComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-canvas",
      standalone: true,
      imports: [CommonModule],
      template: `<div class="canvas-container workflow-canvas">\r
  <!-- Canvas Controls -->\r
  <div class="canvas-controls">\r
    <button class="control-btn" (click)="zoomIn()" title="Zoom In">\r
      <i class="pi pi-plus"></i>\r
    </button>\r
    <button class="control-btn" (click)="zoomOut()" title="Zoom Out">\r
      <i class="pi pi-minus"></i>\r
    </button>\r
    <button class="control-btn" (click)="resetView()" title="Reset View">\r
      <i class="pi pi-refresh"></i>\r
    </button>\r
    <span class="zoom-level">{{ (zoom() * 100).toFixed(0) }}%</span>\r
  </div>\r
\r
  <!-- Canvas -->\r
  <div #canvas class="canvas" (click)="onCanvasClick()" (mousedown)="onCanvasMouseDown($event)"\r
    (mousemove)="onCanvasMouseMove($event)" (mouseup)="onCanvasMouseUp()" (mouseleave)="onCanvasMouseUp()">\r
\r
    <div class="canvas-content"\r
      [style.transform]="'translate(' + panX() + 'px, ' + panY() + 'px) scale(' + zoom() + ')'">\r
\r
      <!-- Grid Background -->\r
      <div class="grid-background"></div>\r
\r
      <!-- Connections (Behind Nodes) -->\r
      <svg class="connections-layer"\r
        style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; pointer-events: none; overflow: visible;">\r
        <defs>\r
          <marker id="arrowhead" markerWidth="12" markerHeight="12" refX="10" refY="3" orient="auto">\r
            <path d="M0,0 L0,6 L9,3 z" fill="#666" />\r
          </marker>\r
        </defs>\r
\r
        <ng-container *ngFor="let node of nodes()">\r
          <ng-container *ngFor="let connection of node.connections">\r
            <ng-container *ngIf="getTargetNode(connection.targetId) as targetNode">\r
\r
              <!-- HIT AREA: Fat, almost-transparent path for clicking -->\r
              <path [attr.d]="getConnectionPath(node, targetNode)" class="connection-hit-area"\r
                stroke="rgba(255,255,255,0.001)" stroke-width="25" fill="none"\r
                style="pointer-events: all; cursor: pointer;"\r
                (click)="onConnectionClick(node.id, connection.targetId, $event)">\r
              </path>\r
\r
              <!-- VISIBLE: Thin path for display -->\r
              <path [attr.d]="getConnectionPath(node, targetNode)" class="connection-line"\r
                [class.selected]="selectedConnection()?.sourceId === node.id && selectedConnection()?.targetId === connection.targetId"\r
                [class.connection-true]="connection.type === 'TRUE'"\r
                [class.connection-false]="connection.type === 'FALSE'" fill="none" stroke-width="2"\r
                marker-end="url(#arrowhead)">\r
              </path>\r
\r
              <!-- LABEL: True/False text -->\r
              <text *ngIf="getConnectionLabel(node.type, connection) as connectionLabel"\r
                [attr.x]="getConnectionMidpoint(node, targetNode).x"\r
                [attr.y]="getConnectionMidpoint(node, targetNode).y - 12"\r
                class="connection-label"\r
                [class.label-true]="connection.type === 'TRUE'"\r
                [class.label-false]="connection.type === 'FALSE'"\r
                text-anchor="middle">\r
                {{ connectionLabel }}\r
              </text>\r
\r
            </ng-container>\r
          </ng-container>\r
        </ng-container>\r
\r
        <!-- Active connection being drawn -->\r
        <path *ngIf="isConnecting() && connectionSource()"\r
          [attr.d]="getConnectionPath(connectionSource()!, {x: connectionEndX(), y: connectionEndY()})"\r
          class="connection-line connection-active" fill="none" stroke-width="2" stroke-dasharray="5,5">\r
        </path>\r
      </svg>\r
\r
      <!-- Nodes (On top of connections) -->\r
      <div *ngFor="let node of nodes()" class="workflow-node" [class.selected]="selectedNodeId() === node.id"\r
        [attr.data-type]="node.type"\r
        [class.dragging]="draggedNode()?.id === node.id" [style.left.px]="node.position.x"\r
        [style.top.px]="node.position.y" [style.border-color]="getNodeTemplate(node.type)?.color"\r
        (click)="onNodeClick(node, $event)" (mousedown)="onNodeMouseDown(node, $event)">\r
\r
        <div class="node-header" [style.background]="getNodeTemplate(node.type)?.color">\r
          <i [class]="getNodeTemplate(node.type)?.icon"></i>\r
          <span>{{ node.name }}</span>\r
        </div>\r
\r
        <div class="node-body">\r
          <div class="node-type">{{ getNodeTemplate(node.type)?.label }}</div>\r
\r
          <div *ngIf="!node.isValid" class="node-error">\r
            <i class="pi pi-exclamation-triangle"></i>\r
            Invalid\r
          </div>\r
        </div>\r
\r
        <div class="node-actions">\r
          <button class="node-action-btn connect-btn" (mousedown)="startConnection(node, $event)"\r
            title="Connect to another node">\r
            <i class="pi pi-link"></i>\r
          </button>\r
\r
          <button *ngIf="node.type !== 'START' && node.type !== 'END'" class="node-action-btn delete-btn"\r
            (click)="deleteNode(node.id, $event)" title="Delete node">\r
            <i class="pi pi-trash"></i>\r
          </button>\r
        </div>\r
\r
        <!-- Connection target indicator -->\r
        <div *ngIf="isConnecting() && connectionSource()?.id !== node.id" class="connection-target"\r
          (mouseup)="completeConnection(node, $event)">\r
        </div>\r
      </div>\r
\r
      <!-- DELETE BUTTON (Topmost Layer) -->\r
      <ng-container *ngIf="selectedConnection() as selected">\r
        <ng-container *ngIf="getTargetNode(selected.targetId) as targetNode">\r
          <ng-container *ngIf="getTargetNode(selected.sourceId) as sourceNode">\r
            <div class="connection-delete-btn" [style.left.px]="getConnectionMidpoint(sourceNode, targetNode).x"\r
              [style.top.px]="getConnectionMidpoint(sourceNode, targetNode).y" style="z-index: 100;"\r
              (click)="deleteConnection(selected.sourceId, selected.targetId, $event)" title="Delete Connection">\r
              <i class="pi pi-trash"></i>\r
            </div>\r
          </ng-container>\r
        </ng-container>\r
      </ng-container>\r
\r
    </div>\r
  </div>\r
</div>`,
      styles: [".canvas-container{position:relative;width:100%;height:100%;overflow:hidden}.canvas-controls{position:absolute;top:1rem;right:1rem;display:flex;gap:.5rem;align-items:center;background:#fff;padding:.5rem;border-radius:4px;box-shadow:0 2px 8px #0000001a;z-index:10}.control-btn{width:32px;height:32px;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.control-btn:hover{background:#f0f0f0;border-color:#007bff}.control-btn i{font-size:.875rem}.zoom-level{font-size:.875rem;color:var(--text-secondary);min-width:50px;text-align:center}.canvas{width:100%;height:100%;cursor:grab;position:relative}.canvas:active{cursor:grabbing}.canvas-content{position:relative;width:100%;height:100%;transform-origin:0 0;transition:transform .1s ease-out}.grid-background{position:absolute;top:-5000px;left:-5000px;width:10000px;height:10000px;background-image:linear-gradient(to right,#e0e0e0 1px,transparent 1px),linear-gradient(to bottom,#e0e0e0 1px,transparent 1px);background-size:20px 20px;opacity:.3;pointer-events:none}.connections-layer{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:visible}.connection-line{stroke:#666;fill:none}.connection-line.connection-true{stroke:#28a745}.connection-line.connection-false{stroke:#dc3545}.connection-line.connection-active{stroke:#007bff}.connection-line.selected{stroke:#007bff;filter:drop-shadow(0 0 3px rgba(0,123,255,.5))}.connection-label{font-size:10px;font-weight:600;pointer-events:none;-webkit-user-select:none;user-select:none;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round}.connection-label.label-true{fill:#28a745}.connection-label.label-false{fill:#dc3545}.connection-hit-area{cursor:pointer;pointer-events:stroke}.connection-hit-area:hover+.connection-line{stroke:#007bff;stroke-width:3}.connection-delete-btn{position:absolute;transform:translate(-50%,-50%);width:24px;height:24px;background:#fff;border:1px solid #dc3545;border-radius:50%;color:#dc3545;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:50;box-shadow:0 2px 4px #0000001a;font-size:.75rem}.connection-delete-btn:hover{background:#dc3545;color:#fff}.workflow-node{position:absolute;width:120px;font-size:.75rem;background:#fff;border:2px solid;border-radius:8px;box-shadow:0 2px 8px #0000001a;cursor:move;transition:box-shadow .2s ease}.workflow-node:hover{box-shadow:0 4px 16px #00000026}.workflow-node.selected{box-shadow:0 0 0 3px #007bff4d}.workflow-node.dragging{opacity:.8;cursor:grabbing}.node-header{padding:.5rem;color:#fff;font-weight:600;font-size:.875rem;border-radius:6px 6px 0 0;padding:.375rem .5rem;font-size:.75rem;align-items:center;gap:.5rem}.node-header i{font-size:1rem}.node-body{padding:.375rem .5rem}.node-type{font-size:.75rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.5px}.node-error{margin-top:.5rem;padding:.25rem .5rem;background:#f8d7da;color:#721c24;border-radius:4px;font-size:.75rem;display:flex;align-items:center;gap:.25rem}.node-actions{display:flex;gap:.25rem;padding:.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.node-action-btn{flex:1;padding:.375rem;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;font-size:.75rem;transition:all .2s ease}.node-action-btn:hover{background:#f0f0f0}.node-action-btn.connect-btn:hover{background:#e3f2fd;border-color:#007bff;color:#007bff}.node-action-btn.delete-btn:hover{background:#ffebee;border-color:#dc3545;color:#dc3545}.connection-target{position:absolute;inset:0;border:3px dashed #007bff;border-radius:8px;background:#007bff1a;cursor:pointer;animation:pulse 1s infinite}@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}\n"]
    }]
  }], null, {
    canvasRef: [{
      type: ViewChild,
      args: ["canvas", {
        static: false
      }]
    }]
  });
})();
var NodePaletteComponent = class _NodePaletteComponent {
  nodeAdded = output();
  templates = NODE_TEMPLATES;
  /**
   * Handle node template click
   */
  addNode(template) {
    this.nodeAdded.emit(template.type);
  }
  static \u0275fac = function NodePaletteComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NodePaletteComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _NodePaletteComponent,
    selectors: [["app-node-palette"]],
    outputs: {
      nodeAdded: "nodeAdded"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 9,
    vars: 0,
    consts: [[1, "node-palette"], [1, "palette-header"], [1, "palette-content"], [1, "node-template", 3, "border-left-color", "title"], [1, "node-template", 3, "click", "title"], [1, "node-icon"], [1, "node-info"], [1, "node-label"], [1, "node-description"]],
    template: function NodePaletteComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3");
        \u0275\u0275text(3, "Node Palette");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p");
        \u0275\u0275text(5, "Drag or click to add nodes");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 2);
        \u0275\u0275repeaterCreate(7, NodePaletteComponent_For_8_Template, 8, 10, "div", 3, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275repeater(ctx.templates);
      }
    },
    dependencies: [CommonModule],
    styles: [".node-palette[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column}.palette-header[_ngcontent-%COMP%]{padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.palette-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 .5rem;font-size:1.1rem;font-weight:600}.palette-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font-size:.875rem;color:var(--text-secondary)}.palette-content[_ngcontent-%COMP%]{flex:1;overflow-y:auto;padding:1rem}.node-template[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:1rem;margin-bottom:.75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-left:4px solid;border-radius:4px;cursor:pointer;transition:all .2s ease}.node-template[_ngcontent-%COMP%]:hover{transform:translate(4px);box-shadow:0 2px 8px #0000001a}.node-template[_ngcontent-%COMP%]:active{transform:translate(2px)}.node-icon[_ngcontent-%COMP%]{font-size:1.5rem;display:flex;align-items:center;justify-content:center;width:40px;height:40px;background:#0000000d;border-radius:50%}.node-info[_ngcontent-%COMP%]{flex:1}.node-label[_ngcontent-%COMP%]{font-weight:600;font-size:.9rem;margin-bottom:.25rem}.node-description[_ngcontent-%COMP%]{font-size:.8rem;color:var(--text-secondary);line-height:1.3}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NodePaletteComponent, [{
    type: Component,
    args: [{
      selector: "app-node-palette",
      standalone: true,
      imports: [CommonModule],
      template: '<div class="node-palette">\r\n  <div class="palette-header">\r\n    <h3>Node Palette</h3>\r\n    <p>Drag or click to add nodes</p>\r\n  </div>\r\n\r\n  <div class="palette-content">\r\n    @for (template of templates; track template.type) {\r\n      <div \r\n        class="node-template"\r\n        [attr.data-node-type]="template.type"\r\n        [style.border-left-color]="template.color"\r\n        (click)="addNode(template)"\r\n        [title]="template.description">\r\n        <div class="node-icon" [style.color]="template.color">\r\n          <i [class]="template.icon"></i>\r\n        </div>\r\n        <div class="node-info">\r\n          <div class="node-label">{{ template.label }}</div>\r\n          <div class="node-description">{{ template.description }}</div>\r\n        </div>\r\n      </div>\r\n    }\r\n  </div>\r\n</div>\r\n',
      styles: [".node-palette{height:100%;display:flex;flex-direction:column}.palette-header{padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.palette-header h3{margin:0 0 .5rem;font-size:1.1rem;font-weight:600}.palette-header p{margin:0;font-size:.875rem;color:var(--text-secondary)}.palette-content{flex:1;overflow-y:auto;padding:1rem}.node-template{display:flex;align-items:center;gap:1rem;padding:1rem;margin-bottom:.75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-left:4px solid;border-radius:4px;cursor:pointer;transition:all .2s ease}.node-template:hover{transform:translate(4px);box-shadow:0 2px 8px #0000001a}.node-template:active{transform:translate(2px)}.node-icon{font-size:1.5rem;display:flex;align-items:center;justify-content:center;width:40px;height:40px;background:#0000000d;border-radius:50%}.node-info{flex:1}.node-label{font-weight:600;font-size:.9rem;margin-bottom:.25rem}.node-description{font-size:.8rem;color:var(--text-secondary);line-height:1.3}\n"]
    }]
  }], null, null);
})();
var NodeConfigPanelComponent = class _NodeConfigPanelComponent {
  node = input.required();
  entityType = input("CASE");
  isReadOnly = input(false);
  nodeUpdated = output();
  closed = output();
  // Expose enums to template
  StepType = StepType;
  ActionType = ActionType;
  FieldType = FieldType;
  workflowMetadataService = inject(WorkflowMetadataService);
  // Available metadata based on entityType
  availableFields = computed(() => {
    return this.workflowMetadataService.entityFields()[this.entityType()] || [];
  });
  // Available action options based on entityType
  actionOptions = computed(() => {
    return this.workflowMetadataService.entityActions()[this.entityType()] || [];
  });
  // Fields available for Action node (excludes system fields like case_id for updates)
  actionFields = computed(() => {
    const fields = this.availableFields();
    const node = this.node();
    if (node.type === StepType.ACTION) {
      const actionType = node.config.action?.type;
      if (actionType === ActionType.UPDATE_CASE) {
        return fields.filter((f) => f.key !== "case_id");
      } else if (actionType === ActionType.UPDATE_INQUIRY) {
        return fields.filter((f) => f.key !== "inquiry_id");
      } else if (actionType === ActionType.UPDATE_TASK) {
        return fields.filter((f) => f.key !== "task_id");
      } else if (actionType === ActionType.UPDATE_ALERT) {
        return fields.filter((f) => f.key !== "alert_id");
      }
    }
    return fields;
  });
  notificationChannelOptions = [{
    label: "In-App Notification",
    value: "IN_APP"
  }, {
    label: "Email",
    value: "EMAIL"
  }, {
    label: "Both",
    value: "BOTH"
  }];
  // Lookup options cache
  lookupOptions = signal({});
  // Assignment targets (Users/Teams) - Flattened for select-box compatibility
  assignmentTargets = signal([]);
  notificationRecipients = signal([]);
  caseDetailsService = inject(CaseDetailsService);
  assignmentRuleService = inject(AssignmentRuleService$1);
  toastrService = inject(ToastrService);
  constructor() {
    this.loadAssignmentTargets();
    this.loadNotificationRecipients();
    effect(() => {
      const node = this.node();
      console.log(`NodeConfigPanel: selected node changed to ${node?.name} (${node?.id})`, node?.config);
    });
  }
  ngOnInit() {
    this.workflowMetadataService.getEntityFieldsMetadata().subscribe({
      error: (err) => console.error("NodeConfigPanel: Failed to load field metadata", err)
    });
    this.workflowMetadataService.getEntityActionsMetadata().subscribe({
      error: (err) => console.error("NodeConfigPanel: Failed to load action metadata", err)
    });
  }
  // Computed
  isConditionNode = computed(() => {
    const type = this.node().type;
    return type === StepType.CONDITION || type === StepType.DECISION;
  });
  getLogicalOperator() {
    return this.node()?.config?.logicalOperator || LogicalOperator.AND;
  }
  isActionNode = computed(() => {
    return this.node().type === StepType.ACTION;
  });
  isApprovalNode = computed(() => {
    return this.node().type === StepType.APPROVAL;
  });
  isWaitNode = computed(() => {
    return this.node().type === StepType.WAIT;
  });
  /**
   * Update node name
   */
  updateName(name) {
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      name
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Update action type
   */
  updateActionType(actionType) {
    const defaultParams = {};
    if (actionType === ActionType.ASSIGN_CASE || actionType === ActionType.ASSIGN_INQUIRY || actionType === ActionType.ASSIGN_TASK || actionType === ActionType.ASSIGN_ALERT || actionType === ActionType.UPDATE_ALERT) {
      defaultParams["assignType"] = "USER";
    } else if (actionType === ActionType.SEND_NOTIFICATION) {
      defaultParams["channel"] = "IN_APP";
    } else if (actionType === ActionType.ESCALATE_CASE) {
      defaultParams["escalationLevel"] = 1;
    }
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        action: {
          type: actionType,
          params: defaultParams
        }
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Update action parameter
   */
  updateActionParam(key, value) {
    const currentParams = __spreadValues({}, this.node().config.action?.params || {});
    currentParams[key] = value;
    if (key === "assignTo") {
      const target = this.assignmentTargets().find((t) => t.value === value);
      if (target && target.type) {
        currentParams["assignType"] = target.type;
      }
    }
    if (key === "recipientId") {
      const target = this.notificationRecipients().find((t) => t.value === value);
      if (target && target.type) {
        currentParams["recipientType"] = target.type;
      }
    }
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        action: {
          type: this.node().config.action?.type || ActionType.ASSIGN_CASE,
          params: currentParams
        }
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Get action params as JSON string (excluding target and reason)
   */
  getActionParamsJson() {
    const params = this.node().config.action?.params || {};
    const target = params["target"];
    const reason = params["reason"];
    const otherParams = {};
    Object.keys(params).forEach((key) => {
      if (key !== "target" && key !== "reason") {
        otherParams[key] = params[key];
      }
    });
    return Object.keys(otherParams).length > 0 ? JSON.stringify(otherParams, null, 2) : "";
  }
  /**
   * Get field updates for UPDATE_CASE (flat map to list)
   */
  getFieldUpdates() {
    const params = this.node().config.action?.params || {};
    const infraKeys = ["target", "reason", "caseId", "entityId", "entityType", "contextData"];
    return Object.keys(params).filter((key) => !infraKeys.includes(key)).map((key) => ({
      field: key,
      value: params[key]
    }));
  }
  /**
   * Add a new field update row
   */
  addFieldUpdate() {
    const fields = this.actionFields();
    if (fields.length === 0) return;
    const firstField = fields[0];
    this.updateActionParam(firstField.key, "");
    if (firstField.lookupCategory) {
      this.loadLookupOptions(firstField.lookupCategory);
    }
  }
  /**
   * Change a field key in UPDATE_CASE
   */
  changeFieldUpdateKey(oldKey, newKey) {
    if (oldKey === newKey) return;
    const params = __spreadValues({}, this.node().config.action?.params || {});
    delete params[oldKey];
    params[newKey] = "";
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        action: {
          type: this.node().config.action?.type || ActionType.UPDATE_CASE,
          params
        }
      })
    });
    this.nodeUpdated.emit(updated);
    const fieldMD = this.availableFields().find((f) => f.key === newKey);
    if (fieldMD?.lookupCategory) {
      this.loadLookupOptions(fieldMD.lookupCategory);
    }
  }
  /**
   * Remove a field update
   */
  removeFieldUpdate(field) {
    const params = __spreadValues({}, this.node().config.action?.params || {});
    delete params[field];
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        action: {
          type: this.node().config.action?.type || ActionType.UPDATE_CASE,
          params
        }
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Load users and teams for assignment actions
   */
  loadAssignmentTargets() {
    this.assignmentRuleService.getWorkflowUsersAndRoles().subscribe({
      next: (data) => {
        const list = Array.isArray(data) ? data : data?.data || [];
        const formatted = list.filter((target) => target?.type === "USER" || target?.type === "ROLE").map((t) => ({
          label: t.type === "ROLE" ? `[ROLE] ${t.name}` : `[USER] ${t.name}`,
          value: String(t.id),
          type: t.type
        }));
        this.assignmentTargets.set(formatted);
      },
      error: (err) => console.error("Failed to load assignment targets", err)
    });
  }
  /**
   * Load users and user groups for notification recipients
   */
  loadNotificationRecipients() {
    this.assignmentRuleService.getWorkflowUsersAndRoles().subscribe({
      next: (data) => {
        const list = Array.isArray(data) ? data : data?.data || [];
        const options = list.filter((target) => target?.type === "USER" || target?.type === "ROLE").map((target) => ({
          label: target.type === "ROLE" ? `[ROLE] ${target.name}` : `[USER] ${target.name}`,
          value: String(target.id),
          type: target.type
        }));
        this.notificationRecipients.set(options);
      },
      error: (err) => console.error("Failed to load notification recipients", err)
    });
  }
  /**
   * Load lookup options
   */
  loadLookupOptions(categoryCode) {
    if (this.lookupOptions()[categoryCode]) return;
    this.caseDetailsService.getDropdownDataUsingFieldId(categoryCode).subscribe({
      next: (response) => {
        if (!response.hasError && response.data) {
          const options = response.data.map((item) => ({
            label: item.value,
            value: item.id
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
   * Get options for a field
   */
  getFieldOptions(fieldKey) {
    const field = this.availableFields().find((f) => f.key === fieldKey);
    if (field?.lookupCategory) {
      const options = this.lookupOptions()[field.lookupCategory];
      if (!options) {
        this.loadLookupOptions(field.lookupCategory);
      }
      return options || null;
    }
    return null;
  }
  /**
   * Get field metadata
   */
  getFieldMetadata(fieldKey) {
    const metadata = this.availableFields().find((f) => f.key === fieldKey);
    if (!metadata) {
      console.warn(`No metadata found for field: ${fieldKey}`);
    }
    return metadata;
  }
  /**
   * Update action params from JSON string
   */
  updateActionParamsJson(jsonString) {
    try {
      const newParams = jsonString.trim() ? JSON.parse(jsonString) : {};
      const currentParams = this.node().config.action?.params || {};
      const updated = __spreadProps(__spreadValues({}, this.node()), {
        config: __spreadProps(__spreadValues({}, this.node().config), {
          action: {
            type: this.node().config.action?.type || ActionType.ASSIGN_CASE,
            params: __spreadValues({}, newParams)
          }
        })
      });
      this.nodeUpdated.emit(updated);
    } catch (error) {
      console.error("Invalid JSON:", error);
    }
  }
  /**
   * Update timeout
   */
  updateTimeout(timeout) {
    if (timeout <= 0) {
      this.toastrService.warning("Timeout must be a positive number of seconds.");
      return;
    }
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        timeout
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Add approver
   */
  addApprover(approver) {
    const approverId = String(approver ?? "").trim();
    if (!approverId) return;
    const target = this.assignmentTargets().find((item) => String(item.value) === approverId);
    if (!target) {
      this.toastrService.warning("Select a valid user or role.");
      return;
    }
    const storedApprover = `${target.type}:${approverId}`;
    const approvers = this.node().config.approvers || [];
    if (approvers.includes(storedApprover)) {
      this.toastrService.warning("This approver is already added.");
      return;
    }
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        approvers: [...approvers, storedApprover]
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Remove approver
   */
  removeApprover(index) {
    const approvers = [...this.node().config.approvers || []];
    approvers.splice(index, 1);
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        approvers
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Update conditions
   */
  updateConditions(conditions) {
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        conditions
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Update logical operator
   */
  updateLogicalOperator(logicalOperator) {
    const updated = __spreadProps(__spreadValues({}, this.node()), {
      config: __spreadProps(__spreadValues({}, this.node().config), {
        logicalOperator
      })
    });
    this.nodeUpdated.emit(updated);
  }
  /**
   * Get readability label for action type (for tooltips)
   */
  getActionLabel(type) {
    if (!type) return "Select Action Type";
    const labels = {
      [ActionType.ASSIGN_CASE]: "Assign Case",
      [ActionType.SEND_NOTIFICATION]: "Send Notification",
      [ActionType.UPDATE_CASE]: "Update Case",
      [ActionType.ASSIGN_INQUIRY]: "Assign Inquiry",
      [ActionType.UPDATE_INQUIRY]: "Update Inquiry",
      [ActionType.ASSIGN_TASK]: "Assign Task",
      [ActionType.UPDATE_TASK]: "Update Task",
      [ActionType.ASSIGN_ALERT]: "Assign Alert",
      [ActionType.UPDATE_ALERT]: "Update Alert"
    };
    return labels[type] || type;
  }
  /**
   * Get readable label for selected target (User/Team)
   */
  getSelectedTargetLabel(targetId) {
    if (!targetId) return "Select Target";
    const normalizedId = String(targetId);
    const found = this.assignmentTargets().find((item) => String(item.value) === normalizedId);
    return found ? found.label : "Unknown user or role";
  }
  getApproverLabel(storedApprover) {
    const value = String(storedApprover ?? "");
    const separatorIndex = value.indexOf(":");
    const targetId = separatorIndex > 0 ? value.substring(separatorIndex + 1) : value;
    return this.getSelectedTargetLabel(targetId);
  }
  /**
   * Helper to get label for a specific field's value (for tooltips)
   */
  getFieldValueLabel(fieldKey, value) {
    if (value === void 0 || value === null || value === "") return "";
    const options = this.getFieldOptions(fieldKey);
    if (options) {
      const opt = options.find((o) => o.value === value);
      return opt ? opt.label : value;
    }
    return String(value);
  }
  /**
   * Close panel
   */
  close() {
    this.closed.emit();
  }
  static \u0275fac = function NodeConfigPanelComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NodeConfigPanelComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _NodeConfigPanelComponent,
    selectors: [["app-node-config-panel"]],
    inputs: {
      node: [1, "node"],
      entityType: [1, "entityType"],
      isReadOnly: [1, "isReadOnly"]
    },
    outputs: {
      nodeUpdated: "nodeUpdated",
      closed: "closed"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 21,
    vars: 10,
    consts: [[1, "config-panel"], [1, "panel-header"], [1, "close-btn", 3, "click"], [1, "pi", "pi-times"], [1, "panel-content"], [1, "form-group"], ["type", "text", "placeholder", "Enter node name", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], [1, "config-section"], [3, "conditionsChange", "logicalOperatorChange", "conditions", "logicalOperator", "entityType"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "filterDropdown", "readOnlyInput"], [1, "field-updates-section"], ["type", "text", "placeholder", "Approval required", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["rows", "3", "placeholder", "Enter notification message...", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "readOnlyInput"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [1, "help-text"], ["type", "number", "min", "1", "max", "5", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["rows", "2", "placeholder", "Enter reason for this action", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "section-header"], ["class", "btn-icon btn-primary", 3, "click", 4, "ngIf"], [1, "updates-list"], [1, "btn-icon", "btn-primary", 3, "click"], [1, "pi", "pi-plus"], [1, "update-row"], ["placement", "bottom", 1, "field-select", 3, "tooltip"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["placement", "bottom", 1, "value-input", 3, "tooltip"], ["inputType", "dropdown", 3, "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["inputType", "text", 3, "inputLabel", "ngModel", "inputPlaceholder", "readOnlyInput"], [1, "pb-1"], ["class", "btn-icon btn-danger", 3, "click", 4, "ngIf"], ["inputType", "text", 3, "ngModelChange", "inputLabel", "ngModel", "inputPlaceholder", "readOnlyInput"], [1, "btn-icon", "btn-danger", 3, "click"], [1, "pi", "pi-trash"], ["rows", "4", "placeholder", '{"key": "value"}', "disabled", "", 1, "form-control", 3, "input", "value"], [1, "form-text"], [1, "approver-list"], [1, "add-approver"], [1, "approver-item"], ["class", "remove-btn", 3, "click", 4, "ngIf"], [1, "remove-btn", 3, "click"], ["type", "number", "min", "1", "placeholder", "Enter timeout in seconds", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "info-box"], [1, "pi", "pi-info-circle"]],
    template: function NodeConfigPanelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3");
        \u0275\u0275text(3, "Node Configuration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275listener("click", function NodeConfigPanelComponent_Template_button_click_4_listener() {
          return ctx.close();
        });
        \u0275\u0275element(5, "i", 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "label");
        \u0275\u0275text(9, "Node Name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "input", 6);
        \u0275\u0275listener("ngModelChange", function NodeConfigPanelComponent_Template_input_ngModelChange_10_listener($event) {
          return ctx.updateName($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 5)(12, "label");
        \u0275\u0275text(13, "Node Type");
        \u0275\u0275elementEnd();
        \u0275\u0275element(14, "input", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, NodeConfigPanelComponent_Conditional_15_Template, 2, 4, "div", 8)(16, NodeConfigPanelComponent_Conditional_16_Template, 13, 12, "div", 8)(17, NodeConfigPanelComponent_Conditional_17_Template, 10, 8, "div", 8)(18, NodeConfigPanelComponent_Conditional_18_Template, 9, 3, "div", 8)(19, NodeConfigPanelComponent_Conditional_19_Template, 5, 1, "div", 8)(20, NodeConfigPanelComponent_Conditional_20_Template, 7, 0, "div", 8);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngModel", ctx.node().name)("tooltip", ctx.node().name)("disabled", ctx.isReadOnly());
        \u0275\u0275advance(4);
        \u0275\u0275property("value", ctx.node().type);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isConditionNode() ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isActionNode() ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isApprovalNode() ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isWaitNode() ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.node().type === ctx.StepType.START || ctx.node().type === ctx.StepType.END ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.node().type === ctx.StepType.PARALLEL ? 20 : -1);
      }
    },
    dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel, ExpressionBuilderComponent, TooltipModule, TooltipDirective, InputComponent],
    styles: [".config-panel[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column}.panel-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1.1rem;font-weight:600}.close-btn[_ngcontent-%COMP%]{width:32px;height:32px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;transition:background .2s ease}.close-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0}.close-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.panel-content[_ngcontent-%COMP%]{flex:1;overflow-y:auto;padding:1rem}.form-group[_ngcontent-%COMP%]{margin-bottom:1.5rem}.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:block;margin-bottom:.5rem;font-weight:600;font-size:.875rem;color:var(--text-primary)}.form-control[_ngcontent-%COMP%]{width:100%;padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}select.form-control[_ngcontent-%COMP%]{cursor:pointer}.help-text[_ngcontent-%COMP%]{display:block;margin-top:.25rem;font-size:.75rem;color:var(--text-secondary)}.config-section[_ngcontent-%COMP%]{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.config-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.placeholder-box[_ngcontent-%COMP%], .info-box[_ngcontent-%COMP%]{padding:1rem;background:#f8f9fa;border:1px dashed var(--border-color, #e0e0e0);border-radius:4px;display:flex;align-items:center;gap:.75rem;color:var(--text-secondary);font-size:.875rem}.placeholder-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .info-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.25rem;color:#007bff}.approver-list[_ngcontent-%COMP%]{margin-bottom:1rem}.approver-item[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.5rem .75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;margin-bottom:.5rem}.approver-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:.875rem}.remove-btn[_ngcontent-%COMP%]{width:24px;height:24px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#dc3545;transition:background .2s ease}.remove-btn[_ngcontent-%COMP%]:hover{background:#ffebee}.remove-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.add-approver[_ngcontent-%COMP%]{display:flex;gap:.5rem}.add-approver[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover{background:#0056b3}.field-updates-section[_ngcontent-%COMP%]{margin-top:1.5rem}.field-updates-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem}.field-updates-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{margin-bottom:0;font-weight:600;font-size:.875rem;color:var(--text-primary)}.updates-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.update-row[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:flex-end;padding:.75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.update-row[_ngcontent-%COMP%]   .field-select[_ngcontent-%COMP%]{flex:1.2;min-width:0}.update-row[_ngcontent-%COMP%]   .value-input[_ngcontent-%COMP%]{flex:1.5;min-width:0}.btn-icon[_ngcontent-%COMP%]{width:28px;height:28px;border-radius:4px;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;transition:all .2s ease}.btn-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.btn-icon.btn-primary[_ngcontent-%COMP%]{background:#e7f1ff;color:#007bff}.btn-icon.btn-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn-icon.btn-danger[_ngcontent-%COMP%]{color:#dc3545}.btn-icon.btn-danger[_ngcontent-%COMP%]:hover{background:#ffebee}  .workflow-dropdown{width:100%!important;height:40px!important;background:#fff!important;border:1px solid #e0e0e0!important;border-radius:4px!important;display:flex!important;align-items:center!important}  .workflow-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}  .workflow-dropdown .p-dropdown-label.p-placeholder{color:#999!important}  .workflow-dropdown .p-dropdown-trigger{width:2.5rem!important;color:#6c757d!important}  .workflow-dropdown-panel{width:100%!important;min-width:300px!important;border-radius:8px!important;box-shadow:0 10px 25px #00000026!important;border:1px solid #e0e0e0!important;z-index:10001!important;background:#fff!important}  .workflow-dropdown-panel .p-dropdown-header{padding:.5rem!important;background:#f8f9fa!important;border-bottom:1px solid #eee!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container{width:100%!important;display:flex!important;align-items:center!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter{width:100%!important;padding:.5rem 2rem .5rem .75rem!important;font-size:.875rem!important;border-radius:4px!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter-icon{right:1rem!important;color:#6c757d!important}  .workflow-dropdown-panel .p-dropdown-items-wrapper{max-height:300px!important}  .workflow-dropdown-panel .p-dropdown-items{padding:.25rem 0!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item{padding:.75rem 1rem!important;font-size:.875rem!important;transition:background .2s ease!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item:hover{background:#f0f7ff!important;color:#007bff!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item.p-highlight{background:#e7f1ff!important;color:#007bff!important;font-weight:600!important}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NodeConfigPanelComponent, [{
    type: Component,
    args: [{
      selector: "app-node-config-panel",
      standalone: true,
      imports: [CommonModule, FormsModule, ExpressionBuilderComponent, TooltipModule, InputComponent],
      template: `<div class="config-panel">\r
  <div class="panel-header">\r
    <h3>Node Configuration</h3>\r
    <button class="close-btn" (click)="close()">\r
      <i class="pi pi-times"></i>\r
    </button>\r
  </div>\r
\r
  <div class="panel-content">\r
    <!-- Node Name -->\r
    <div class="form-group">\r
      <label>Node Name</label>\r
      <input type="text" class="form-control" [ngModel]="node().name" (ngModelChange)="updateName($event)"\r
        placeholder="Enter node name" [tooltip]="node().name" placement="bottom" [disabled]="isReadOnly()">\r
    </div>\r
\r
    <!-- Node Type (Read-only) -->\r
    <div class="form-group">\r
      <label>Node Type</label>\r
      <input type="text" class="form-control" [value]="node().type" readonly>\r
    </div>\r
\r
    <!-- Condition Configuration -->\r
    @if (isConditionNode()) {\r
    <div class="config-section">\r
      <app-expression-builder [conditions]="node().config.conditions || []" [logicalOperator]="getLogicalOperator()"\r
        [entityType]="entityType()" (conditionsChange)="updateConditions($event)"\r
        (logicalOperatorChange)="updateLogicalOperator($event)">\r
      </app-expression-builder>\r
    </div>\r
    }\r
\r
    <!-- Action Configuration -->\r
    @if (isActionNode()) {\r
    <div class="config-section">\r
      <h4>Action Configuration</h4>\r
\r
      <div class="form-group">\r
        <label>Action Type</label>\r
        <app-input inputType="dropdown" [dropdownData]="actionOptions()"\r
          [ngModel]="node().config.action?.type || ''" (optionSelected)="updateActionType($event)"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Select Action Type'" [filterDropdown]="true"\r
          [readOnlyInput]="isReadOnly()"></app-input>\r
      </div>\r
\r
      <!-- Specialized Configuration for ASSIGNMENTS -->\r
      @if (node().config.action?.type === ActionType.ASSIGN_CASE || node().config.action?.type ===\r
      ActionType.ASSIGN_INQUIRY || node().config.action?.type === ActionType.ASSIGN_TASK ||\r
      node().config.action?.type === ActionType.ASSIGN_ALERT)\r
      {\r
      <div class="form-group">\r
        <label>Assign To (User or Role)</label>
        <app-input inputType="dropdown" [dropdownData]="assignmentTargets()"\r
          [ngModel]="node().config.action?.params?.['assignTo'] || ''" (optionSelected)="updateActionParam('assignTo', $event)"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Select a user or role'" [filterDropdown]="true"
          [readOnlyInput]="isReadOnly()"></app-input>\r
      </div>\r
      }\r
\r
      <!-- Specialized Configuration for SEND_NOTIFICATION -->
      @if (node().config.action?.type === ActionType.SEND_NOTIFICATION) {
      <div class="form-group">
        <label>Notification Subject</label>
        <input type="text" class="form-control"
          [ngModel]="node().config.action?.params?.['subject'] || ''"
          (ngModelChange)="updateActionParam('subject', $event)"
          placeholder="Approval required" [disabled]="isReadOnly()">
      </div>
      <div class="form-group">
        <label>Notification Message</label>\r
        <textarea class="form-control" rows="3" [ngModel]="node().config.action?.params?.['message'] || ''"\r
          (ngModelChange)="updateActionParam('message', $event)" placeholder="Enter notification message..."\r
          [disabled]="isReadOnly()"></textarea>\r
      </div>\r
      <div class="form-group">\r
        <label>Recipient (User or Role)</label>
        <app-input inputType="dropdown" [dropdownData]="notificationRecipients()"\r
          [ngModel]="node().config.action?.params?.['recipientId'] || ''" (optionSelected)="updateActionParam('recipientId', $event)"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Select a user or role'" [filterDropdown]="true"
          [readOnlyInput]="isReadOnly()"></app-input>\r
      </div>\r
      <div class="form-group">
        <label>Notification Channel</label>
        <app-input inputType="dropdown" [dropdownData]="notificationChannelOptions"\r
          [ngModel]="node().config.action?.params?.['channel'] || 'IN_APP'" (optionSelected)="updateActionParam('channel', $event)"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Select Channel'"\r
          [readOnlyInput]="isReadOnly()"></app-input>\r
      </div>
      <div class="form-group">
        <label>Action Link</label>
        <input type="text" class="form-control"
          [ngModel]="node().config.action?.params?.['actionUrl'] || ''"
          (ngModelChange)="updateActionParam('actionUrl', $event)"
          placeholder="/main/workflow/approvals/{{'{{'}}entityId{{'}}'}}"
          [disabled]="isReadOnly()">
        <small class="help-text">
          Supports placeholders such as {{'{{'}}entityId{{'}}'}} and
          {{'{{'}}contextData.businessRequestId{{'}}'}}. Used by in-app and email notifications.
        </small>
      </div>
      }
\r
      <!-- Specialized Configuration for ESCALATE_CASE -->\r
      @if (node().config.action?.type === ActionType.ESCALATE_CASE) {\r
      <div class="form-group">\r
        <label>Escalation Level</label>\r
        <input type="number" class="form-control" [ngModel]="node().config.action?.params?.['escalationLevel'] || 1"\r
          (ngModelChange)="updateActionParam('escalationLevel', $event)" min="1" max="5" [disabled]="isReadOnly()">\r
      </div>\r
      }\r
\r
      <!-- Common Reason for other actions -->\r
      @if (node().config.action?.type !== ActionType.UPDATE_CASE && node().config.action?.type !==\r
      ActionType.SEND_NOTIFICATION) {\r
      <div class="form-group">\r
        <label>Reason / Comments</label>\r
        <textarea class="form-control" rows="2" [ngModel]="node().config.action?.params?.['reason'] || ''"\r
          (ngModelChange)="updateActionParam('reason', $event)" placeholder="Enter reason for this action"\r
          [disabled]="isReadOnly()"></textarea>\r
      </div>\r
      }\r
\r
      <!-- Dynamic Field Updates for Entity Updates -->\r
      @if (node().config.action?.type === ActionType.UPDATE_CASE || node().config.action?.type ===\r
      ActionType.UPDATE_INQUIRY || node().config.action?.type === ActionType.UPDATE_TASK ||\r
      node().config.action?.type === ActionType.UPDATE_ALERT) {\r
      <div class="field-updates-section">\r
        <div class="section-header">\r
          <label>Field Updates</label>\r
          <button class="btn-icon btn-primary" (click)="addFieldUpdate()" *ngIf="!isReadOnly()">\r
            <i class="pi pi-plus"></i>\r
          </button>\r
        </div>\r
\r
        @if (getFieldUpdates().length === 0) {\r
        <p class="help-text">No fields selected for update</p>\r
        }\r
\r
        <div class="updates-list">\r
          @for (update of getFieldUpdates(); track $index) {\r
          @if (update.field !== 'reason' && update.field !== 'target') {\r
          <div class="update-row">\r
            <div class="field-select"\r
              [tooltip]="(update.field && getFieldMetadata(update.field)?.label !== 'Case ID') ? getFieldMetadata(update.field)?.label : ''"\r
              placement="bottom">\r
              <app-input inputType="dropdown" [dropdownData]="actionFields()"\r
                [ngModel]="update.field" (optionSelected)="changeFieldUpdateKey(update.field, $event)"\r
                [dropdownOptionValue]="'label'" [dropdownOptionId]="'key'"\r
                [inputLabel]="'Field'" [inputPlaceholder]="'Select Field'"\r
                [filterDropdown]="true" [readOnlyInput]="isReadOnly()"></app-input>\r
            </div>\r
\r
            <div class="value-input" [tooltip]="getFieldValueLabel(update.field, update.value)" placement="bottom">\r
              @let fieldMetadata = getFieldMetadata(update.field);\r
              @if (fieldMetadata?.lookupCategory) {\r
              @let options = getFieldOptions(update.field);\r
              <app-input inputType="dropdown" [dropdownData]="options || []"\r
                [ngModel]="update.value" (optionSelected)="updateActionParam(update.field, $event)"\r
                [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
                [inputLabel]="'Value'" [inputPlaceholder]="'Select Value'"\r
                [filterDropdown]="true" [readOnlyInput]="isReadOnly()"></app-input>\r
              } @else {\r
              <app-input inputType="text" [inputLabel]="'Value'" [ngModel]="update.value"\r
                (ngModelChange)="updateActionParam(update.field, $event)" [inputPlaceholder]="'Value'"\r
                [readOnlyInput]="isReadOnly()"></app-input>\r
              }\r
            </div>\r
\r
            <div class="pb-1">\r
              <button class="btn-icon btn-danger" (click)="removeFieldUpdate(update.field)" *ngIf="!isReadOnly()">\r
                <i class="pi pi-trash"></i>\r
              </button>\r
            </div>\r
          </div>\r
          }\r
          }\r
        </div>\r
      </div>\r
      } @else {\r
      <div class="form-group">\r
        <label>Additional Parameters (JSON)</label>\r
        <textarea class="form-control" rows="4" [value]="getActionParamsJson()"\r
          (input)="updateActionParamsJson($any($event.target).value)" placeholder='{"key": "value"}'\r
          disabled></textarea>\r
        <small class="form-text">Enter additional parameters as JSON</small>\r
      </div>\r
      }\r
    </div>\r
    }\r
\r
    <!-- Approval Configuration -->\r
    @if (isApprovalNode()) {\r
    <div class="config-section">\r
      <h4>Approval Configuration</h4>\r
\r
      <div class="form-group">\r
        <label>Approvers</label>\r
\r
        @if (node().config.approvers && node().config.approvers!.length > 0) {\r
        <div class="approver-list">\r
          @for (approver of node().config.approvers!; track $index) {\r
          <div class="approver-item">\r
            <span>{{ getApproverLabel(approver) }}</span>
            <button class="remove-btn" (click)="removeApprover($index)" *ngIf="!isReadOnly()">\r
              <i class="pi pi-times"></i>\r
            </button>\r
          </div>\r
          }\r
        </div>\r
        } @else {\r
        <p class="help-text">No approvers added yet</p>\r
        }\r
\r
        <div class="add-approver">\r
          <app-input inputType="dropdown" [dropdownData]="assignmentTargets()"\r
            [ngModel]="''" (optionSelected)="addApprover($event)"\r
            [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
            [inputPlaceholder]="'Add Approver'" [filterDropdown]="true"\r
            [readOnlyInput]="isReadOnly()"></app-input>\r
        </div>\r
      </div>\r
    </div>\r
    }\r
\r
    <!-- Wait Configuration -->\r
    @if (isWaitNode()) {\r
    <div class="config-section">\r
      <h4>Wait Configuration</h4>\r
\r
      <div class="form-group">\r
        <label>Timeout (seconds)</label>\r
        <input type="number" class="form-control" [ngModel]="node().config.timeout || 3600"\r
          (ngModelChange)="updateTimeout(+$event)" min="1" placeholder="Enter timeout in seconds"\r
          [disabled]="isReadOnly()">\r
        <small class="help-text">\r
          Current: {{ (node().config.timeout || 3600) / 60 }} minutes\r
        </small>\r
      </div>\r
    </div>\r
    }\r
\r
    <!-- Start/End Nodes -->\r
    @if (node().type === StepType.START || node().type === StepType.END) {\r
    <div class="config-section">\r
      <div class="info-box">\r
        <i class="pi pi-info-circle"></i>\r
        <span>{{ node().type === StepType.START ? 'Start' : 'End' }} nodes have no additional configuration</span>\r
      </div>\r
    </div>\r
    }\r
\r
    <!-- Parallel Node -->\r
    @if (node().type === StepType.PARALLEL) {\r
    <div class="config-section">\r
      <h4>Parallel Execution</h4>\r
      <div class="info-box">\r
        <i class="pi pi-info-circle"></i>\r
        <span>Connect multiple nodes to execute them in parallel</span>\r
      </div>\r
    </div>\r
    }\r
  </div>\r
</div>\r
`,
      styles: [".config-panel{height:100%;display:flex;flex-direction:column}.panel-header{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.panel-header h3{margin:0;font-size:1.1rem;font-weight:600}.close-btn{width:32px;height:32px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;transition:background .2s ease}.close-btn:hover{background:#f0f0f0}.close-btn i{font-size:1rem}.panel-content{flex:1;overflow-y:auto;padding:1rem}.form-group{margin-bottom:1.5rem}.form-group label{display:block;margin-bottom:.5rem;font-weight:600;font-size:.875rem;color:var(--text-primary)}.form-control{width:100%;padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control:focus{outline:none;border-color:#007bff}select.form-control{cursor:pointer}.help-text{display:block;margin-top:.25rem;font-size:.75rem;color:var(--text-secondary)}.config-section{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.config-section h4{margin:0 0 1rem;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.placeholder-box,.info-box{padding:1rem;background:#f8f9fa;border:1px dashed var(--border-color, #e0e0e0);border-radius:4px;display:flex;align-items:center;gap:.75rem;color:var(--text-secondary);font-size:.875rem}.placeholder-box i,.info-box i{font-size:1.25rem;color:#007bff}.approver-list{margin-bottom:1rem}.approver-item{display:flex;justify-content:space-between;align-items:center;padding:.5rem .75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;margin-bottom:.5rem}.approver-item span{font-size:.875rem}.remove-btn{width:24px;height:24px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#dc3545;transition:background .2s ease}.remove-btn:hover{background:#ffebee}.remove-btn i{font-size:.75rem}.add-approver{display:flex;gap:.5rem}.add-approver input{flex:1}.btn{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap}.btn.btn-sm{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary{background:#007bff;color:#fff}.btn.btn-primary:hover{background:#0056b3}.field-updates-section{margin-top:1.5rem}.field-updates-section .section-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem}.field-updates-section .section-header label{margin-bottom:0;font-weight:600;font-size:.875rem;color:var(--text-primary)}.updates-list{display:flex;flex-direction:column;gap:.75rem}.update-row{display:flex;gap:.5rem;align-items:flex-end;padding:.75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.update-row .field-select{flex:1.2;min-width:0}.update-row .value-input{flex:1.5;min-width:0}.btn-icon{width:28px;height:28px;border-radius:4px;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;transition:all .2s ease}.btn-icon i{font-size:.875rem}.btn-icon.btn-primary{background:#e7f1ff;color:#007bff}.btn-icon.btn-primary:hover{background:#007bff;color:#fff}.btn-icon.btn-danger{color:#dc3545}.btn-icon.btn-danger:hover{background:#ffebee}::ng-deep .workflow-dropdown{width:100%!important;height:40px!important;background:#fff!important;border:1px solid #e0e0e0!important;border-radius:4px!important;display:flex!important;align-items:center!important}::ng-deep .workflow-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}::ng-deep .workflow-dropdown .p-dropdown-label.p-placeholder{color:#999!important}::ng-deep .workflow-dropdown .p-dropdown-trigger{width:2.5rem!important;color:#6c757d!important}::ng-deep .workflow-dropdown-panel{width:100%!important;min-width:300px!important;border-radius:8px!important;box-shadow:0 10px 25px #00000026!important;border:1px solid #e0e0e0!important;z-index:10001!important;background:#fff!important}::ng-deep .workflow-dropdown-panel .p-dropdown-header{padding:.5rem!important;background:#f8f9fa!important;border-bottom:1px solid #eee!important}::ng-deep .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container{width:100%!important;display:flex!important;align-items:center!important}::ng-deep .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter{width:100%!important;padding:.5rem 2rem .5rem .75rem!important;font-size:.875rem!important;border-radius:4px!important}::ng-deep .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter-icon{right:1rem!important;color:#6c757d!important}::ng-deep .workflow-dropdown-panel .p-dropdown-items-wrapper{max-height:300px!important}::ng-deep .workflow-dropdown-panel .p-dropdown-items{padding:.25rem 0!important}::ng-deep .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item{padding:.75rem 1rem!important;font-size:.875rem!important;transition:background .2s ease!important}::ng-deep .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item:hover{background:#f0f7ff!important;color:#007bff!important}::ng-deep .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item.p-highlight{background:#e7f1ff!important;color:#007bff!important;font-weight:600!important}\n"]
    }]
  }], () => [], null);
})();
var WorkflowDesignerComponent = class _WorkflowDesignerComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  workflowService = inject(WorkflowService);
  validatorService = inject(WorkflowValidatorService);
  engineService = inject(WorkflowEngineService);
  toastrService = inject(ToastrService);
  sharedService = inject(SharedService);
  workflowMetadataService = inject(WorkflowMetadataService);
  destroyRef = inject(DestroyRef);
  // State
  workflowId = signal(null);
  workflow = signal(null);
  nodes = signal([]);
  selectedNode = signal(null);
  isConfigPanelOpen = signal(false);
  isLoading = signal(false);
  isSaving = signal(false);
  isReadOnly = signal(false);
  error = signal(null);
  isDirty = signal(false);
  showValidationDetails = signal(false);
  availableEntityTypes = computed(() => {
    const fieldEntityTypes = Object.keys(this.workflowMetadataService.entityFields());
    const actionEntityTypes = Object.keys(this.workflowMetadataService.entityActions());
    return Array.from(/* @__PURE__ */ new Set([...fieldEntityTypes, ...actionEntityTypes])).sort((left, right) => this.formatEntityTypeLabel(left).localeCompare(this.formatEntityTypeLabel(right)));
  });
  availableEntityTypeOptions = computed(() => {
    return this.availableEntityTypes().map((type) => ({
      label: this.formatEntityTypeLabel(type),
      value: type
    }));
  });
  workflowStatusOptions = [{
    label: "Draft",
    value: WorkflowStatus.DRAFT
  }, {
    label: "Active",
    value: WorkflowStatus.ACTIVE
  }, {
    label: "Inactive",
    value: WorkflowStatus.INACTIVE
  }];
  // Computed
  isValid = computed(() => {
    const wf = this.workflow();
    if (!wf) return false;
    const steps = this.engineService.convertToSteps(this.nodes());
    const result = this.validatorService.validateWorkflow(__spreadProps(__spreadValues({}, wf), {
      steps
    }));
    return result.isValid;
  });
  validationErrors = computed(() => {
    const wf = this.workflow();
    if (!wf) return [];
    const steps = this.engineService.convertToSteps(this.nodes());
    const result = this.validatorService.validateWorkflow(__spreadProps(__spreadValues({}, wf), {
      steps
    }));
    return result.errors;
  });
  canvasNodes = computed(() => {
    const steps = this.engineService.convertToSteps(this.nodes());
    const validityById = new Map(steps.map((step) => [step.id, this.validatorService.validateStep(step).length === 0]));
    return this.nodes().map((node) => __spreadProps(__spreadValues({}, node), {
      isValid: validityById.get(node.id) ?? true
    }));
  });
  canSave = computed(() => {
    return this.workflow() !== null && !this.isSaving();
  });
  ngOnInit() {
    this.workflowMetadataService.getEntityFieldsMetadata().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      error: (err) => console.error("WorkflowDesigner: Failed to load field metadata", err)
    });
    this.workflowMetadataService.getEntityActionsMetadata().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      error: (err) => console.error("WorkflowDesigner: Failed to load action metadata", err)
    });
    const id = this.route.snapshot.paramMap.get("id");
    const mode = this.route.snapshot.queryParamMap.get("mode");
    if (mode === "view") {
      this.isReadOnly.set(true);
    }
    if (id) {
      this.workflowId.set(id);
      this.loadWorkflow(id);
    } else {
      this.createNewWorkflow();
    }
  }
  /**
   * Load existing workflow
   */
  loadWorkflow(id) {
    this.isLoading.set(true);
    this.error.set(null);
    this.workflowService.getWorkflow(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (workflow) => {
        console.log("Loaded workflow:", workflow);
        if (workflow.steps) {
          console.log("Workflow steps:", workflow.steps);
          workflow.steps.forEach((s) => console.log(`Step ${s.name} config:`, s.config));
        }
        this.workflow.set(workflow);
        this.nodes.set(this.engineService.convertToNodes(workflow));
        this.syncSelectedNode();
        this.isLoading.set(false);
        this.isDirty.set(false);
      },
      error: (err) => {
        this.error.set(err.message || "Failed to load workflow");
        this.isLoading.set(false);
      }
    });
  }
  /**
   * Create new workflow with default START and END nodes
   */
  createNewWorkflow() {
    const startNode = {
      id: this.engineService.generateNodeId(),
      type: StepType.START,
      name: "Start",
      position: {
        x: 50,
        y: 200
      },
      config: {},
      connections: [],
      isValid: true
    };
    const endNode = {
      id: this.engineService.generateNodeId(),
      type: StepType.END,
      name: "End",
      position: {
        x: 500,
        y: 200
      },
      config: {},
      connections: [],
      isValid: true
    };
    const workflow = {
      workflowName: "New Workflow",
      workflowDescription: "",
      tenantId: "DEFAULT_TENANT",
      versionNo: 1,
      entityType: "CASE",
      workflowStatus: WorkflowStatus.DRAFT,
      steps: []
    };
    this.workflow.set(workflow);
    this.nodes.set([startNode, endNode]);
    this.isDirty.set(false);
  }
  /**
   * Handle node added from palette
   */
  onNodeAdded(nodeType) {
    const existingNodes = this.nodes();
    if (nodeType === StepType.START && existingNodes.some((n) => n.type === StepType.START)) {
      this.toastrService.warning("A Start node already exists in this workflow.", "Duplicate Node");
      return;
    }
    if (nodeType === StepType.END && existingNodes.some((n) => n.type === StepType.END)) {
      this.toastrService.warning("An End node already exists in this workflow.", "Duplicate Node");
      return;
    }
    const template = NODE_TEMPLATES.find((t) => t.type === nodeType);
    if (!template) return;
    const newNode = {
      id: this.engineService.generateNodeId(),
      type: nodeType,
      name: template.label,
      position: {
        x: 260 + (existingNodes.length - 2) % 3 * 220,
        y: 120 + Math.floor((existingNodes.length - 2) / 3) * 150
      },
      config: __spreadValues({}, template.defaultConfig),
      connections: [],
      isValid: true
    };
    this.nodes.update((nodes) => [...nodes, newNode]);
    this.selectedNode.set(newNode);
    this.isConfigPanelOpen.set(true);
    this.markDirty();
  }
  /**
   * Handle node selected on canvas
   */
  onNodeSelected(node) {
    this.selectedNode.set(node);
    if (node) {
      this.isConfigPanelOpen.set(true);
    }
  }
  /**
   * Handle node updated from config panel
   */
  onNodeUpdated(updatedNode) {
    this.nodes.update((nodes) => nodes.map((n) => n.id === updatedNode.id ? updatedNode : n));
    this.selectedNode.set(updatedNode);
    this.markDirty();
  }
  updateWorkflowEntityType(entityType) {
    const current = this.workflow();
    if (!current || !entityType || current.entityType === entityType) {
      return;
    }
    this.workflow.set(__spreadProps(__spreadValues({}, current), {
      entityType
    }));
    this.markDirty();
  }
  updateWorkflowStatus(workflowStatus) {
    const current = this.workflow();
    if (!current || !workflowStatus || current.workflowStatus === workflowStatus) {
      return;
    }
    if (workflowStatus === WorkflowStatus.ACTIVE && !this.isValid()) {
      this.showValidationDetails.set(true);
      this.toastrService.warning("Resolve the validation items before activating this workflow.");
      return;
    }
    this.workflow.set(__spreadProps(__spreadValues({}, current), {
      workflowStatus
    }));
    this.markDirty();
  }
  /**
   * Handle node deleted
   */
  onNodeDeleted(nodeId) {
    this.nodes.update((nodes) => nodes.filter((n) => n.id !== nodeId));
    this.markDirty();
    if (this.selectedNode()?.id === nodeId) {
      this.selectedNode.set(null);
      this.isConfigPanelOpen.set(false);
    }
  }
  /**
   * Handle nodes updated from canvas (position changes, connections)
   */
  onNodesUpdated(updatedNodes) {
    this.nodes.set(updatedNodes);
    this.syncSelectedNode();
    this.markDirty();
  }
  /**
   * Sync selected node with the fresh object from nodes array
   */
  syncSelectedNode() {
    const currentSelected = this.selectedNode();
    if (currentSelected) {
      const freshNode = this.nodes().find((n) => n.id === currentSelected.id);
      if (freshNode) {
        if (freshNode !== currentSelected) {
          this.selectedNode.set(freshNode);
        }
      } else {
        this.selectedNode.set(null);
        this.isConfigPanelOpen.set(false);
      }
    }
  }
  formatEntityTypeLabel(entityType) {
    return entityType.split("_").filter(Boolean).map((segment) => segment.charAt(0) + segment.slice(1).toLowerCase()).join(" ");
  }
  toggleConfigPanel() {
    if (!this.selectedNode() && !this.isConfigPanelOpen()) {
      return;
    }
    this.isConfigPanelOpen.update((isOpen) => !isOpen);
  }
  closeConfigPanel() {
    this.isConfigPanelOpen.set(false);
  }
  /**
   * Save workflow
   */
  saveWorkflow() {
    const workflow = this.workflow();
    if (!workflow) return;
    if (!this.isValid()) {
      this.showValidationDetails.set(true);
      const errorMessage = this.validationErrors().map((err) => `\u2022 ${err}`).join("\n");
      this.toastrService.warning(errorMessage, "Cannot save workflow");
      return;
    }
    const steps = this.engineService.convertToSteps(this.nodes());
    const updatedWorkflow = __spreadProps(__spreadValues({}, workflow), {
      steps,
      versionNo: this.workflowId() ? (workflow.versionNo || 0) + 1 : workflow.versionNo || 1
    });
    this.isSaving.set(true);
    this.error.set(null);
    const userIdentifier = this.sharedService.getUserIdentifier();
    const saveObservable = this.workflowId() ? this.workflowService.updateWorkflow(this.workflowId(), __spreadProps(__spreadValues({}, updatedWorkflow), {
      updatedBy: userIdentifier
    })) : this.workflowService.createWorkflow({
      workflowName: workflow.workflowName,
      workflowDescription: workflow.workflowDescription || "No description",
      entityType: workflow.entityType,
      versionNo: workflow.versionNo,
      workflowStatus: workflow.workflowStatus,
      steps,
      createdBy: userIdentifier,
      updatedBy: userIdentifier
    });
    saveObservable.subscribe({
      next: (saved) => {
        this.workflow.set(saved);
        this.workflowId.set(saved.id);
        this.nodes.set(this.engineService.convertToNodes(saved));
        this.syncSelectedNode();
        this.isSaving.set(false);
        this.isDirty.set(false);
        this.toastrService.success("Workflow saved successfully", "Success!");
        if (!this.route.snapshot.paramMap.get("id")) {
          this.router.navigate(["/main/workflow-builder/designer", saved.id], {
            replaceUrl: true
          });
        }
      },
      error: (err) => {
        this.error.set(err.message || "Failed to save workflow");
        this.isSaving.set(false);
        this.toastrService.error("Failed to save workflow: " + err.message, "Error");
      }
    });
  }
  /**
   * Update workflow metadata
   */
  updateWorkflowMetadata(workflowName, workflowDescription) {
    this.workflow.update((wf) => wf ? __spreadProps(__spreadValues({}, wf), {
      workflowName,
      workflowDescription
    }) : null);
    this.markDirty();
  }
  /**
   * Auto-layout nodes
   */
  autoLayout() {
    const layouted = this.engineService.autoLayout(this.nodes());
    this.nodes.set(layouted);
    this.markDirty();
    this.toastrService.success("Workflow layout updated.");
  }
  /**
   * Export workflow
   */
  exportWorkflow() {
    const workflow = this.workflow();
    if (!workflow) return;
    const steps = this.engineService.convertToSteps(this.nodes());
    const exportData = __spreadProps(__spreadValues({}, workflow), {
      steps
    });
    const json = this.engineService.exportWorkflow(exportData);
    const blob = new Blob([json], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${workflow.workflowName.replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  /**
   * Import workflow
   */
  importWorkflow(event) {
    const input2 = event.target;
    const file = input2.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result;
        const imported = this.engineService.importWorkflow(json);
        this.workflow.set(imported);
        this.nodes.set(this.engineService.convertToNodes(imported));
        input2.value = "";
      } catch (error) {
        this.error.set("Failed to import workflow: " + error.message);
      }
    };
    reader.readAsText(file);
  }
  /**
   * Navigate back to list
   */
  getStatusBadgeClass(status) {
    if (!status) return "";
    const statusMap = {
      "ACTIVE": "badge-green",
      "INACTIVE": "badge-red",
      "DRAFT": "badge-blue-light",
      "ARCHIVED": "badge-yellow"
    };
    return statusMap[status] || "";
  }
  goBack() {
    if (this.isDirty() && !window.confirm("You have unsaved workflow changes. Leave without saving?")) {
      return;
    }
    this.router.navigate(["/main/workflow-builder/list"]);
  }
  toggleValidationDetails() {
    this.showValidationDetails.update((value) => !value);
  }
  focusValidationError(validationError) {
    const stepName = validationError.match(/^Step \d+ \((.+)\):/)?.[1];
    if (!stepName) {
      return;
    }
    const node = this.nodes().find((item) => item.name === stepName);
    if (node) {
      this.selectedNode.set(node);
      this.isConfigPanelOpen.set(true);
    }
  }
  markDirty() {
    if (!this.isLoading() && !this.isReadOnly()) {
      this.isDirty.set(true);
    }
  }
  protectUnsavedChanges(event) {
    if (this.isDirty()) {
      event.preventDefault();
    }
  }
  saveWithShortcut(event) {
    event.preventDefault();
    if (!this.isReadOnly() && this.canSave()) {
      this.saveWorkflow();
    }
  }
  static \u0275fac = function WorkflowDesignerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowDesignerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowDesignerComponent,
    selectors: [["app-workflow-designer"]],
    hostBindings: function WorkflowDesignerComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("beforeunload", function WorkflowDesignerComponent_beforeunload_HostBindingHandler($event) {
          return ctx.protectUnsavedChanges($event);
        }, false, \u0275\u0275resolveWindow)("keydown.control.s", function WorkflowDesignerComponent_keydown_control_s_HostBindingHandler($event) {
          return ctx.saveWithShortcut($event);
        }, false, \u0275\u0275resolveWindow);
      }
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 38,
    vars: 24,
    consts: [[1, "workflow-designer"], [1, "designer-header"], [1, "header-left"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "workflow-metadata"], [1, "header-right"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "pi", "pi-sitemap"], ["title", "Save workflow (Ctrl+S)", 1, "btn", "btn-sm", "btn-primary", 3, "click", "disabled"], [1, "pi", "pi-save"], [1, "unsaved-indicator"], [1, "alert", "alert-danger"], [1, "validation-summary"], [1, "designer-content"], ["class", "palette-panel", 4, "ngIf"], [1, "canvas-panel"], [1, "loading-overlay"], [3, "nodes", "selectedNodeId", "isReadOnly"], [1, "config-rail"], ["type", "button", 1, "config-toggle", 3, "click"], [1, "pi", 3, "ngClass"], [1, "config-panel"], [1, "designer-footer"], [1, "footer-left"], [1, "status-item"], [1, "pi", "pi-check-circle"], [1, "footer-right"], ["type", "text", "placeholder", "Workflow Name", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["type", "text", "placeholder", "Description", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "readOnlyInput", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "filterDropdown"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "readOnlyInput", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder"], [1, "pi", "pi-circle-fill"], [1, "pi", "pi-times-circle"], ["type", "button", 1, "validation-summary-toggle", 3, "click"], [1, "pi", "pi-exclamation-triangle"], [3, "focusable"], [3, "click"], [1, "palette-panel"], [3, "nodeAdded"], [1, "pi", "pi-spin", "pi-spinner"], [3, "nodeSelected", "nodeDeleted", "nodesUpdated", "nodes", "selectedNodeId", "isReadOnly"], [3, "node", "entityType", "isReadOnly"], [1, "no-selection"], [3, "nodeUpdated", "closed", "node", "entityType", "isReadOnly"], [1, "pi", "pi-info-circle"], [1, "badge", 3, "ngClass"]],
    template: function WorkflowDesignerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
        \u0275\u0275listener("click", function WorkflowDesignerComponent_Template_button_click_3_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(4, "i", 4);
        \u0275\u0275text(5, " Back ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, WorkflowDesignerComponent_Conditional_6_Template, 5, 19, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 6)(8, "button", 7);
        \u0275\u0275listener("click", function WorkflowDesignerComponent_Template_button_click_8_listener() {
          return ctx.autoLayout();
        });
        \u0275\u0275element(9, "i", 8);
        \u0275\u0275text(10, " Auto Layout ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "button", 9);
        \u0275\u0275listener("click", function WorkflowDesignerComponent_Template_button_click_11_listener() {
          return ctx.saveWorkflow();
        });
        \u0275\u0275element(12, "i", 10);
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(14, WorkflowDesignerComponent_Conditional_14_Template, 3, 0, "span", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(15, WorkflowDesignerComponent_Conditional_15_Template, 3, 1, "div", 12)(16, WorkflowDesignerComponent_Conditional_16_Template, 7, 3, "div", 13);
        \u0275\u0275elementStart(17, "div", 14);
        \u0275\u0275template(18, WorkflowDesignerComponent_div_18_Template, 2, 0, "div", 15);
        \u0275\u0275elementStart(19, "div", 16);
        \u0275\u0275template(20, WorkflowDesignerComponent_Conditional_20_Template, 4, 0, "div", 17)(21, WorkflowDesignerComponent_Conditional_21_Template, 1, 3, "app-workflow-canvas", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 19)(23, "button", 20);
        \u0275\u0275listener("click", function WorkflowDesignerComponent_Template_button_click_23_listener() {
          return ctx.toggleConfigPanel();
        });
        \u0275\u0275element(24, "i", 21);
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(27, WorkflowDesignerComponent_Conditional_27_Template, 3, 1, "div", 22);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "div", 23)(29, "div", 24)(30, "span", 25);
        \u0275\u0275element(31, "i", 8);
        \u0275\u0275text(32);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "span", 25);
        \u0275\u0275element(34, "i", 26);
        \u0275\u0275text(35);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "div", 27);
        \u0275\u0275template(37, WorkflowDesignerComponent_Conditional_37_Template, 3, 2, "span", 25);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.workflow() ? 6 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", !ctx.canSave() || ctx.isReadOnly());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isSaving() ? "Saving..." : "Save", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isDirty() ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.isReadOnly() && !ctx.isValid() ? 16 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isReadOnly());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isLoading() ? 20 : 21);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("open", ctx.isConfigPanelOpen());
        \u0275\u0275advance();
        \u0275\u0275classProp("disabled", !ctx.selectedNode() && !ctx.isConfigPanelOpen());
        \u0275\u0275attribute("aria-expanded", ctx.isConfigPanelOpen())("aria-label", ctx.isConfigPanelOpen() ? "Hide node configuration" : "Show node configuration");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.isConfigPanelOpen() ? "pi-angle-right" : "pi-angle-left");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.isConfigPanelOpen() ? "Hide config" : "Show config");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isConfigPanelOpen() ? 27 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", ctx.nodes().length, " nodes ");
        \u0275\u0275advance(2);
        \u0275\u0275classProp("text-success", ctx.isValid())("text-danger", !ctx.isValid());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isValid() ? "Valid" : "Invalid", " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.workflow() ? 37 : -1);
      }
    },
    dependencies: [CommonModule, NgClass, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, WorkflowCanvasComponent, NodePaletteComponent, NodeConfigPanelComponent, TooltipModule, TooltipDirective, InputComponent],
    styles: ['.workflow-designer[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100vh;background:var(--bg-color, #f5f5f5)}.designer-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1.5rem;background:#fff;border-bottom:1px solid var(--border-color, #e0e0e0);box-shadow:0 2px 4px #0000000d}.header-left[_ngcontent-%COMP%], .header-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem}.workflow-metadata[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center}.workflow-metadata[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .workflow-metadata[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{border:1px solid #e0e0e0;font-size:.875rem;padding:.375rem .5rem;border-radius:4px}.workflow-metadata[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .workflow-metadata[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{outline:2px solid #007bff;border-color:#007bff}.workflow-metadata[_ngcontent-%COMP%]   input[placeholder="Workflow Name"][_ngcontent-%COMP%]{font-weight:600;font-size:1rem;min-width:200px}.validation-errors[_ngcontent-%COMP%]{padding:.5rem 1rem;background:#fff3cd;border-bottom:1px solid #ffc107;max-height:80px;overflow-y:auto;font-size:.8rem}.validation-errors[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:.25rem 0 0;padding-left:1.25rem;display:flex;flex-wrap:wrap;gap:1rem}.validation-errors[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{margin:0}.designer-content[_ngcontent-%COMP%]{display:flex;flex:1;overflow:hidden}.palette-panel[_ngcontent-%COMP%]{width:250px;background:#fff;border-right:1px solid var(--border-color, #e0e0e0);overflow-y:auto}.canvas-panel[_ngcontent-%COMP%]{flex:1;position:relative;overflow:hidden;background:var(--canvas-bg, #fafafa)}.config-rail[_ngcontent-%COMP%]{display:flex;align-items:stretch;background:transparent;border-left:1px solid var(--border-color, #e0e0e0)}.config-rail.open[_ngcontent-%COMP%]{background:#fff}.config-toggle[_ngcontent-%COMP%]{width:44px;border:none;border-left:1px solid var(--border-color, #e0e0e0);background:#fff;color:#495057;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem .5rem;transition:background .2s ease,color .2s ease}.config-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{writing-mode:vertical-rl;transform:rotate(180deg);font-size:.75rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase}.config-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.9rem}.config-toggle[_ngcontent-%COMP%]:hover:not(.disabled){background:#f3f7ff;color:#0056b3}.config-toggle.disabled[_ngcontent-%COMP%]{cursor:default;color:#adb5bd}.loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#ffffffe6}.loading-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:3rem;color:#007bff;margin-bottom:1rem}.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1.1rem;color:var(--text-secondary)}.config-panel[_ngcontent-%COMP%]{width:350px;background:#fff;overflow-y:auto}.no-selection[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--text-secondary)}.no-selection[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:3rem;margin-bottom:1rem;opacity:.5}.no-selection[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1rem}.designer-footer[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1.5rem;background:#fff;border-top:1px solid var(--border-color, #e0e0e0);font-size:.875rem}.footer-left[_ngcontent-%COMP%], .footer-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem}.status-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;color:var(--text-secondary)}.status-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.status-item.text-success[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#28a745}.status-item.text-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#dc3545}.badge[_ngcontent-%COMP%]{padding:.4rem 1.2rem;border-radius:20px;font-size:.75rem;font-weight:800;letter-spacing:.5px;text-transform:uppercase;box-shadow:0 2px 4px #0000000d}.badge.badge-active[_ngcontent-%COMP%]{background:#e6f4ea;color:#1e8e3e}.badge.badge-draft[_ngcontent-%COMP%]{background:#fef7e0;color:#f29900}.badge.badge-inactive[_ngcontent-%COMP%]{background:#fce8e6;color:#d93025}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled){background:#0056b3}.btn.btn-outline-primary[_ngcontent-%COMP%]{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn.btn-outline-secondary[_ngcontent-%COMP%]{background:transparent;color:#6c757d;border:1px solid #6c757d}.btn.btn-outline-secondary[_ngcontent-%COMP%]:hover{background:#6c757d;color:#fff}.alert[_ngcontent-%COMP%]{padding:.75rem;border-radius:4px;margin:.5rem 1.5rem;font-size:.9rem}.alert.alert-danger[_ngcontent-%COMP%]{background:#f8d7da;color:#721c24;border:1px solid #f5c6cb}.alert.alert-warning[_ngcontent-%COMP%]{background:#fff3cd;color:#856404;border:1px solid #ffc107}.form-control[_ngcontent-%COMP%]{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}.unsaved-indicator[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.35rem;color:#9a6700;font-size:.78rem;white-space:nowrap}.unsaved-indicator[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.45rem}.validation-summary[_ngcontent-%COMP%]{background:#fff8e6;border-bottom:1px solid #f0cf77;color:#684b00}.validation-summary[_ngcontent-%COMP%]   .validation-summary-toggle[_ngcontent-%COMP%]{width:100%;padding:.65rem 1.5rem;border:0;background:transparent;color:inherit;display:flex;justify-content:space-between;align-items:center;font-weight:600;cursor:pointer}.validation-summary[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:0;padding:0 2.75rem .75rem;font-size:.82rem}.validation-summary[_ngcontent-%COMP%]   li.focusable[_ngcontent-%COMP%]{cursor:pointer;text-decoration:underline;text-underline-offset:2px}']
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowDesignerComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-designer",
      standalone: true,
      imports: [CommonModule, FormsModule, WorkflowCanvasComponent, NodePaletteComponent, NodeConfigPanelComponent, TooltipModule, InputComponent],
      template: `<div class="workflow-designer">\r
  <!-- Header -->\r
  <div class="designer-header">\r
    <div class="header-left">\r
      <button class="btn btn-sm btn-outline-secondary" (click)="goBack()">\r
        <i class="pi pi-arrow-left"></i> Back\r
      </button>\r
\r
      @if (workflow()) {\r
      <div class="workflow-metadata">\r
        <input type="text" class="form-control" [(ngModel)]="workflow()!.workflowName"\r
          (ngModelChange)="updateWorkflowMetadata($event, workflow()!.workflowDescription || '')"
          placeholder="Workflow Name" [tooltip]="workflow()?.workflowName || ''" placement="bottom"\r
          [disabled]="isReadOnly()">\r
\r
        <input type="text" class="form-control" [(ngModel)]="workflow()!.workflowDescription"\r
          (ngModelChange)="updateWorkflowMetadata(workflow()!.workflowName, $event)"
          placeholder="Description" [tooltip]="workflow()?.workflowDescription || ''" placement="bottom"\r
          [disabled]="isReadOnly()">\r
\r
        <app-input inputType="dropdown" [dropdownData]="availableEntityTypeOptions()"\r
          [ngModel]="workflow()?.entityType || ''"\r
          (optionSelected)="updateWorkflowEntityType($event)"\r
          [readOnlyInput]="isReadOnly()"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Entity Type'" [filterDropdown]="true"></app-input>\r
\r
        <app-input inputType="dropdown" [dropdownData]="workflowStatusOptions"\r
          [ngModel]="workflow()?.workflowStatus || ''"\r
          (optionSelected)="updateWorkflowStatus($event)"\r
          [readOnlyInput]="isReadOnly()"\r
          [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'"\r
          [inputPlaceholder]="'Status'"></app-input>\r
      </div>\r
      }\r
    </div>\r
\r
    <div class="header-right">\r
      <button class="btn btn-sm btn-outline-primary" (click)="autoLayout()">\r
        <i class="pi pi-sitemap"></i> Auto Layout\r
      </button>\r
\r
      <!-- <label class="btn btn-sm btn-outline-primary" style="margin: 0; cursor: pointer;">\r
        <i class="pi pi-upload"></i> Import\r
        <input type="file" accept=".json" (change)="importWorkflow($event)" style="display: none;">\r
      </label>\r
\r
      <button class="btn btn-sm btn-outline-primary" (click)="exportWorkflow()">\r
        <i class="pi pi-download"></i> Export\r
      </button> -->\r
\r
      <button class="btn btn-sm btn-primary" (click)="saveWorkflow()" [disabled]="!canSave() || isReadOnly()"
        title="Save workflow (Ctrl+S)">
        <i class="pi pi-save"></i>\r
        {{ isSaving() ? 'Saving...' : 'Save' }}\r
      </button>
      @if (isDirty()) {
      <span class="unsaved-indicator"><i class="pi pi-circle-fill"></i> Unsaved changes</span>
      }
    </div>\r
  </div>\r
\r
\r
\r
  <!-- Error Message -->\r
  @if (error()) {
  <div class="alert alert-danger">\r
    <i class="pi pi-times-circle"></i> {{ error() }}\r
  </div>
  }

  @if (!isReadOnly() && !isValid()) {
  <div class="validation-summary">
    <button type="button" class="validation-summary-toggle" (click)="toggleValidationDetails()">
      <span><i class="pi pi-exclamation-triangle"></i> {{ validationErrors().length }} item(s) need attention</span>
      <i class="pi" [ngClass]="showValidationDetails() ? 'pi-chevron-up' : 'pi-chevron-down'"></i>
    </button>
    @if (showValidationDetails()) {
    <ul>
      @for (validationError of validationErrors(); track validationError) {
      <li (click)="focusValidationError(validationError)" [class.focusable]="validationError.startsWith('Step ')">
        {{ validationError }}
      </li>
      }
    </ul>
    }
  </div>
  }
\r
  <!-- Main Content -->\r
  <div class="designer-content">\r
    <!-- Node Palette (Left Sidebar) -->\r
    <div class="palette-panel" *ngIf="!isReadOnly()">\r
      <app-node-palette (nodeAdded)="onNodeAdded($event)"></app-node-palette>\r
    </div>\r
\r
    <!-- Canvas (Center) -->\r
    <div class="canvas-panel">\r
      @if (isLoading()) {\r
      <div class="loading-overlay">\r
        <i class="pi pi-spin pi-spinner"></i>\r
        <p>Loading workflow...</p>\r
      </div>\r
      } @else {\r
      <app-workflow-canvas [nodes]="canvasNodes()" [selectedNodeId]="selectedNode()?.id || null"
        (nodeSelected)="onNodeSelected($event)" (nodeDeleted)="onNodeDeleted($event)"\r
        (nodesUpdated)="onNodesUpdated($event)" [isReadOnly]="isReadOnly()">\r
      </app-workflow-canvas>\r
      }\r
    </div>\r
\r
    <!-- Configuration Panel (Right Sidebar) -->\r
    <div class="config-rail" [class.open]="isConfigPanelOpen()">\r
      <button type="button" class="config-toggle" [class.disabled]="!selectedNode() && !isConfigPanelOpen()"\r
        [attr.aria-expanded]="isConfigPanelOpen()"\r
        [attr.aria-label]="isConfigPanelOpen() ? 'Hide node configuration' : 'Show node configuration'"\r
        (click)="toggleConfigPanel()">\r
        <i class="pi" [ngClass]="isConfigPanelOpen() ? 'pi-angle-right' : 'pi-angle-left'"></i>\r
        <span>{{ isConfigPanelOpen() ? 'Hide config' : 'Show config' }}</span>\r
      </button>\r
\r
      @if (isConfigPanelOpen()) {\r
      <div class="config-panel">\r
        @if (selectedNode()) {\r
        <app-node-config-panel [node]="selectedNode()!" [entityType]="workflow()?.entityType || 'CASE'"\r
          (nodeUpdated)="onNodeUpdated($event)" (closed)="closeConfigPanel()" [isReadOnly]="isReadOnly()">\r
        </app-node-config-panel>\r
        } @else {\r
        <div class="no-selection">\r
          <i class="pi pi-info-circle"></i>\r
          <p>Select a node to configure</p>\r
        </div>\r
        }\r
      </div>\r
      }\r
    </div>\r
  </div>\r
\r
  <!-- Status Bar -->\r
  <div class="designer-footer">\r
    <div class="footer-left">\r
      <span class="status-item">\r
        <i class="pi pi-sitemap"></i>\r
        {{ nodes().length }} nodes\r
      </span>\r
      <span class="status-item">\r
        <i class="pi pi-check-circle" [class.text-success]="isValid()" [class.text-danger]="!isValid()"></i>\r
        {{ isValid() ? 'Valid' : 'Invalid' }}\r
      </span>\r
    </div>\r
\r
    <div class="footer-right">\r
      @if (workflow()) {\r
      <span class="status-item">\r
        <span class="badge" [ngClass]="getStatusBadgeClass(workflow()!.workflowStatus)">\r
          {{ workflow()!.workflowStatus }}\r
        </span>\r
      </span>\r
      }\r
    </div>\r
  </div>\r
</div>\r
`,
      styles: ['.workflow-designer{display:flex;flex-direction:column;height:100vh;background:var(--bg-color, #f5f5f5)}.designer-header{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1.5rem;background:#fff;border-bottom:1px solid var(--border-color, #e0e0e0);box-shadow:0 2px 4px #0000000d}.header-left,.header-right{display:flex;align-items:center;gap:1rem}.workflow-metadata{display:flex;gap:.5rem;align-items:center}.workflow-metadata input,.workflow-metadata select{border:1px solid #e0e0e0;font-size:.875rem;padding:.375rem .5rem;border-radius:4px}.workflow-metadata input:focus,.workflow-metadata select:focus{outline:2px solid #007bff;border-color:#007bff}.workflow-metadata input[placeholder="Workflow Name"]{font-weight:600;font-size:1rem;min-width:200px}.validation-errors{padding:.5rem 1rem;background:#fff3cd;border-bottom:1px solid #ffc107;max-height:80px;overflow-y:auto;font-size:.8rem}.validation-errors ul{margin:.25rem 0 0;padding-left:1.25rem;display:flex;flex-wrap:wrap;gap:1rem}.validation-errors li{margin:0}.designer-content{display:flex;flex:1;overflow:hidden}.palette-panel{width:250px;background:#fff;border-right:1px solid var(--border-color, #e0e0e0);overflow-y:auto}.canvas-panel{flex:1;position:relative;overflow:hidden;background:var(--canvas-bg, #fafafa)}.config-rail{display:flex;align-items:stretch;background:transparent;border-left:1px solid var(--border-color, #e0e0e0)}.config-rail.open{background:#fff}.config-toggle{width:44px;border:none;border-left:1px solid var(--border-color, #e0e0e0);background:#fff;color:#495057;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem .5rem;transition:background .2s ease,color .2s ease}.config-toggle span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:.75rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase}.config-toggle i{font-size:.9rem}.config-toggle:hover:not(.disabled){background:#f3f7ff;color:#0056b3}.config-toggle.disabled{cursor:default;color:#adb5bd}.loading-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#ffffffe6}.loading-overlay i{font-size:3rem;color:#007bff;margin-bottom:1rem}.loading-overlay p{font-size:1.1rem;color:var(--text-secondary)}.config-panel{width:350px;background:#fff;overflow-y:auto}.no-selection{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--text-secondary)}.no-selection i{font-size:3rem;margin-bottom:1rem;opacity:.5}.no-selection p{font-size:1rem}.designer-footer{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1.5rem;background:#fff;border-top:1px solid var(--border-color, #e0e0e0);font-size:.875rem}.footer-left,.footer-right{display:flex;align-items:center;gap:1.5rem}.status-item{display:flex;align-items:center;gap:.5rem;color:var(--text-secondary)}.status-item i{font-size:1rem}.status-item.text-success i{color:#28a745}.status-item.text-danger i{color:#dc3545}.badge{padding:.4rem 1.2rem;border-radius:20px;font-size:.75rem;font-weight:800;letter-spacing:.5px;text-transform:uppercase;box-shadow:0 2px 4px #0000000d}.badge.badge-active{background:#e6f4ea;color:#1e8e3e}.badge.badge-draft{background:#fef7e0;color:#f29900}.badge.badge-inactive{background:#fce8e6;color:#d93025}.btn{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn:disabled{opacity:.5;cursor:not-allowed}.btn.btn-sm{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary{background:#007bff;color:#fff}.btn.btn-primary:hover:not(:disabled){background:#0056b3}.btn.btn-outline-primary{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary:hover{background:#007bff;color:#fff}.btn.btn-outline-secondary{background:transparent;color:#6c757d;border:1px solid #6c757d}.btn.btn-outline-secondary:hover{background:#6c757d;color:#fff}.alert{padding:.75rem;border-radius:4px;margin:.5rem 1.5rem;font-size:.9rem}.alert.alert-danger{background:#f8d7da;color:#721c24;border:1px solid #f5c6cb}.alert.alert-warning{background:#fff3cd;color:#856404;border:1px solid #ffc107}.form-control{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control:focus{outline:none;border-color:#007bff}.unsaved-indicator{display:inline-flex;align-items:center;gap:.35rem;color:#9a6700;font-size:.78rem;white-space:nowrap}.unsaved-indicator i{font-size:.45rem}.validation-summary{background:#fff8e6;border-bottom:1px solid #f0cf77;color:#684b00}.validation-summary .validation-summary-toggle{width:100%;padding:.65rem 1.5rem;border:0;background:transparent;color:inherit;display:flex;justify-content:space-between;align-items:center;font-weight:600;cursor:pointer}.validation-summary ul{margin:0;padding:0 2.75rem .75rem;font-size:.82rem}.validation-summary li.focusable{cursor:pointer;text-decoration:underline;text-underline-offset:2px}\n']
    }]
  }], null, {
    protectUnsavedChanges: [{
      type: HostListener,
      args: ["window:beforeunload", ["$event"]]
    }],
    saveWithShortcut: [{
      type: HostListener,
      args: ["window:keydown.control.s", ["$event"]]
    }]
  });
})();
export {
  WorkflowDesignerComponent
};
