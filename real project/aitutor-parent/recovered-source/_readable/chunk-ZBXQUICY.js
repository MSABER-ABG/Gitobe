import {
  UiCardComponent
} from "./chunk-U5X5HBTG.js";
import {
  UiStatusBadgeComponent
} from "./chunk-MYLRZCJR.js";
import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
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
  ActivatedRoute,
  CaseDetailsService,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  DefaultValueAccessor,
  FormsModule,
  NgClass,
  NgControlStatus,
  NgModel,
  Router,
  SharedService,
  Subject,
  TitleCasePipe,
  ToastrService,
  catchError,
  forkJoin,
  interval,
  merge,
  of,
  setClassMetadata,
  shareReplay,
  switchMap,
  takeUntil,
  tap,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind1,
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275repeater,
  \u0275\u0275repeaterCreate,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275styleProp,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275textInterpolate2,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
var _forTrack0 = ($index, $item) => $item.id;
function SlaDetailComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function SlaDetailComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openPauseDialog());
    });
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2, " Pause SLA ");
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function SlaDetailComponent_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openResumeDialog());
    });
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275text(2, " Resume SLA ");
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-empty-state", 30);
    \u0275\u0275listener("action", function SlaDetailComponent_Conditional_14_Template_app_ui_empty_state_action_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.notFound ? ctx_r1.goBack() : ctx_r1.onRefresh());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("variant", ctx_r1.notFound ? "no-results" : "error")("title", ctx_r1.notFound ? "SLA Instance Not Found" : "Error Loading SLA Instance")("description", ctx_r1.error)("actionLabel", ctx_r1.notFound ? "Back to List" : "Retry");
  }
}
function SlaDetailComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275elementStart(2, "p", 32);
    \u0275\u0275text(3, "Loading SLA details...");
    \u0275\u0275elementEnd()();
  }
}
function SlaDetailComponent_Conditional_16_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_16_Conditional_44_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1, "Active");
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_16_Conditional_44_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const assign_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Ended: ", \u0275\u0275pipeBind2(2, 1, assign_r5.unassignedAt, "short"), " ");
  }
}
function SlaDetailComponent_Conditional_16_Conditional_44_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 58)(2, "div", 59);
    \u0275\u0275element(3, "i", 60);
    \u0275\u0275elementStart(4, "span", 61);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SlaDetailComponent_Conditional_16_Conditional_44_For_2_Conditional_6_Template, 2, 0, "span", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 63);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SlaDetailComponent_Conditional_16_Conditional_44_For_2_Conditional_10_Template, 3, 4, "div", 64);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const assign_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", assign_r5.isActive);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getUserName(assign_r5.assignedTo) || "Unassigned");
    \u0275\u0275advance();
    \u0275\u0275conditional(assign_r5.isActive ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Started: ", \u0275\u0275pipeBind2(9, 6, assign_r5.assignedAt, "short"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(assign_r5.unassignedAt ? 10 : -1);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275repeaterCreate(1, SlaDetailComponent_Conditional_16_Conditional_44_For_2_Template, 11, 9, "div", 56, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.assignments);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, "No assignment history found.");
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_16_Conditional_46_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 68)(2, "div", 59);
    \u0275\u0275element(3, "i", 69);
    \u0275\u0275elementStart(4, "span", 70);
    \u0275\u0275text(5, "Escalated");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 71);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 72);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r6 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 2, event_r6.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r6.eventDescription);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_46_For_5_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("By: ", ctx_r1.getUserName(event_r7.triggeredBy), "");
  }
}
function SlaDetailComponent_Conditional_16_Conditional_46_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 73)(2, "div", 59);
    \u0275\u0275element(3, "i");
    \u0275\u0275elementStart(4, "span", 70);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 71);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 72);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, SlaDetailComponent_Conditional_16_Conditional_46_For_5_Conditional_11_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("pi " + ctx_r1.getEventIcon(event_r7.eventType));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r7.eventType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 6, event_r7.createdAt, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r7.eventDescription);
    \u0275\u0275advance();
    \u0275\u0275conditional(event_r7.triggeredBy ? 11 : -1);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-ui-card", 35)(1, "div", 65);
    \u0275\u0275repeaterCreate(2, SlaDetailComponent_Conditional_16_Conditional_46_For_3_Template, 11, 5, "div", 66, _forTrack0);
    \u0275\u0275repeaterCreate(4, SlaDetailComponent_Conditional_16_Conditional_46_For_5_Template, 12, 9, "div", 67, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", "Logs & History")("variant", "elevated");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.escalationHistory);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.pauseHistory);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275element(1, "i", 75);
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_16_Conditional_50_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84);
    \u0275\u0275element(1, "i", 85);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Triggered by: ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getUserName(event_r8.triggeredBy));
  }
}
function SlaDetailComponent_Conditional_16_Conditional_50_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 78)(4, "div", 79)(5, "div", 80)(6, "span", 81);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 82);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 83);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SlaDetailComponent_Conditional_16_Conditional_50_For_2_Conditional_13_Template, 6, 1, "div", 84);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.getEventColor(event_r8.eventType));
    \u0275\u0275advance();
    \u0275\u0275classMap("pi " + ctx_r1.getEventIcon(event_r8.eventType));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-left-color", ctx_r1.getEventColor(event_r8.eventType))("background-color", ctx_r1.getEventColor(event_r8.eventType) + "0D");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.getEventColor(event_r8.eventType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r8.eventType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 14, event_r8.createdAt, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r8.eventDescription);
    \u0275\u0275advance();
    \u0275\u0275conditional(event_r8.triggeredBy ? 13 : -1);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275repeaterCreate(1, SlaDetailComponent_Conditional_16_Conditional_50_For_2_Template, 14, 17, "div", 76, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.events);
  }
}
function SlaDetailComponent_Conditional_16_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1, " No activity recorded for this instance. ");
    \u0275\u0275elementEnd();
  }
}
function SlaDetailComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "app-ui-card", 35)(3, "div", 36)(4, "div", 37)(5, "label", 17);
    \u0275\u0275text(6, "Service Level Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 38)(8, "div", 39);
    \u0275\u0275element(9, "div", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 41)(11, "span", 42);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 43);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div", 44)(17, "label");
    \u0275\u0275text(18, "SLA Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 45);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 44)(22, "label");
    \u0275\u0275text(23, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 45)(25, "span", 46);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 44)(29, "label");
    \u0275\u0275text(30, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 45)(32, "span", 46);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 44)(36, "label");
    \u0275\u0275text(37, "Target Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 45);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "date");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "div", 47)(42, "app-ui-card", 35);
    \u0275\u0275template(43, SlaDetailComponent_Conditional_16_Conditional_43_Template, 2, 0, "div", 48)(44, SlaDetailComponent_Conditional_16_Conditional_44_Template, 3, 0, "div", 49)(45, SlaDetailComponent_Conditional_16_Conditional_45_Template, 2, 0, "div", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, SlaDetailComponent_Conditional_16_Conditional_46_Template, 6, 2, "app-ui-card", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 51)(48, "app-ui-card", 35);
    \u0275\u0275template(49, SlaDetailComponent_Conditional_16_Conditional_49_Template, 2, 0, "div", 52)(50, SlaDetailComponent_Conditional_16_Conditional_50_Template, 3, 0, "div", 53)(51, SlaDetailComponent_Conditional_16_Conditional_51_Template, 2, 0, "div", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("title", "Overview")("variant", "elevated");
    \u0275\u0275advance(6);
    \u0275\u0275classMap("progress-" + ctx_r1.getProgressSeverity(ctx_r1.slaInstance.percentageConsumed || 0));
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r1.slaInstance.percentageConsumed, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(13, 23, ctx_r1.slaInstance.percentageConsumed, "1.0-0"), "% Consumed");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("text-danger", (ctx_r1.slaInstance.remainingMinutes || 0) < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatRemainingTime(ctx_r1.slaInstance.remainingMinutes || 0), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.slaInstance.slaType);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.getPriorityClass(ctx_r1.slaInstance.priority || ""));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 26, ctx_r1.slaInstance.priority), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r1.getStatusClass(ctx_r1.slaInstance.status || ""));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 28, ctx_r1.slaInstance.status), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(40, 30, ctx_r1.slaInstance.dueAt, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275property("title", "Assignment History")("variant", "elevated");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingAssignments ? 43 : ctx_r1.assignments.length > 0 ? 44 : 45);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.pauseHistory.length > 0 || ctx_r1.escalationHistory.length > 0 ? 46 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", "Activity Timeline")("variant", "elevated");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingEvents ? 49 : ctx_r1.events.length > 0 ? 50 : 51);
  }
}
function SlaDetailComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.reasonError);
  }
}
function SlaDetailComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.reasonError);
  }
}
var POLLING_INTERVAL_MS = 6e4;
var MIN_REASON_LENGTH = 10;
var MAX_REASON_LENGTH = 500;
var PROGRESS_WARNING_THRESHOLD = 70;
var PROGRESS_DANGER_THRESHOLD = 100;
var HOURS_IN_DAY = 24;
var MINUTES_IN_HOUR = 60;
var SlaDetailComponent = class _SlaDetailComponent {
  route;
  router;
  slaTrackerService;
  cdr;
  toast;
  sharedService;
  caseDetailsService;
  // Data properties
  slaInstance = null;
  events = [];
  assignments = [];
  // Loading states
  loading = false;
  loadingEvents = false;
  loadingAssignments = false;
  error = null;
  notFound = false;
  userOptions = [];
  // Pause/Resume dialog
  showPauseDialog = false;
  showResumeDialog = false;
  actionReason = "";
  reasonError = "";
  // Constants for template
  PROGRESS_WARNING_THRESHOLD = PROGRESS_WARNING_THRESHOLD;
  PROGRESS_DANGER_THRESHOLD = PROGRESS_DANGER_THRESHOLD;
  MIN_REASON_LENGTH = MIN_REASON_LENGTH;
  MAX_REASON_LENGTH = MAX_REASON_LENGTH;
  instanceId = null;
  destroy$ = new Subject();
  constructor(route, router, slaTrackerService, cdr, toast, sharedService, caseDetailsService) {
    this.route = route;
    this.router = router;
    this.slaTrackerService = slaTrackerService;
    this.cdr = cdr;
    this.toast = toast;
    this.sharedService = sharedService;
    this.caseDetailsService = caseDetailsService;
  }
  ngOnInit() {
    this.loadUserOptions();
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const id = params["id"];
      if (id) {
        this.instanceId = +id;
        this.loadData();
        this.setupPolling();
      }
    });
  }
  loadUserOptions() {
    this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").pipe(takeUntil(this.destroy$), catchError(() => of({
      data: []
    }))).subscribe((response) => {
      this.userOptions = response?.data?.map((item) => this.sharedService.normalizeUserOption(item)) ?? [];
      this.cdr.markForCheck();
    });
  }
  getUserName(userId) {
    if (!userId) return "-";
    const user = this.userOptions.find((u) => u.id === userId || u.identity === userId || u.userId === userId || u.value === userId || u.code === userId);
    return user ? this.sharedService.formatUserDisplayName(user, userId) : userId;
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupPolling() {
    merge(interval(POLLING_INTERVAL_MS).pipe(switchMap(() => this.loadSLAInstance()))).pipe(takeUntil(this.destroy$)).subscribe();
  }
  loadData() {
    if (!this.instanceId) return;
    this.loading = true;
    this.error = null;
    this.notFound = false;
    this.cdr.markForCheck();
    this.loadSLAInstance().pipe(switchMap((instance) => {
      if (instance && instance.instanceUuid) {
        return forkJoin({
          events: this.loadEvents(instance.instanceUuid),
          assignments: this.loadAssignments(instance.instanceUuid)
        });
      }
      return of({
        events: [],
        assignments: []
      });
    })).subscribe({
      next: () => {
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
  loadSLAInstance() {
    if (!this.instanceId) return of(null);
    return this.slaTrackerService.getSLAInstanceById(this.instanceId).pipe(tap((instance) => {
      this.slaInstance = instance;
      this.cdr.markForCheck();
    }), catchError((err) => {
      if (err.status === 404) {
        this.notFound = true;
        this.error = "SLA instance not found.";
      } else {
        this.error = "Failed to load SLA instance. Please try again.";
      }
      console.error("Error loading SLA instance:", err);
      this.cdr.markForCheck();
      return of(null);
    }), shareReplay(1));
  }
  loadEvents(uuid) {
    if (!uuid) return of(null);
    this.loadingEvents = true;
    this.cdr.markForCheck();
    return this.slaTrackerService.getSLAEvents(uuid).pipe(tap((events) => {
      this.events = (events || []).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      this.loadingEvents = false;
      this.cdr.markForCheck();
    }), catchError((err) => {
      console.error("Error loading events:", err);
      this.loadingEvents = false;
      this.cdr.markForCheck();
      return of(null);
    }));
  }
  loadAssignments(uuid) {
    if (!uuid) return of(null);
    this.loadingAssignments = true;
    this.cdr.markForCheck();
    return this.slaTrackerService.getSLAAssignments(uuid).pipe(tap((assignments) => {
      this.assignments = (assignments || []).sort((a, b) => new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime());
      this.loadingAssignments = false;
      this.cdr.markForCheck();
    }), catchError((err) => {
      console.error("Error loading assignments:", err);
      this.loadingAssignments = false;
      this.cdr.markForCheck();
      return of(null);
    }));
  }
  onRefresh() {
    this.loadData();
  }
  goBack() {
    this.router.navigate(["/main/sla/instances"]);
  }
  openPauseDialog() {
    this.actionReason = "";
    this.reasonError = "";
    this.showPauseDialog = true;
    this.cdr.markForCheck();
  }
  openResumeDialog() {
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
    if (!this.validateReason() || !this.instanceId) {
      return;
    }
    const request = {
      pausedBy: "current-user",
      // TODO: Get from auth service
      reason: this.actionReason
    };
    this.slaTrackerService.pauseSLAInstance(this.instanceId, request).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.showPauseDialog = false;
        this.toast.success("SLA instance paused successfully");
        this.loadData();
      },
      error: (err) => {
        this.reasonError = "Failed to pause SLA instance. Please try again.";
        this.toast.error("Failed to pause SLA instance", "Error");
        console.error("Error pausing SLA:", err);
        this.cdr.markForCheck();
      }
    });
  }
  confirmResume() {
    if (!this.validateReason() || !this.instanceId) {
      return;
    }
    const request = {
      resumedBy: "current-user",
      // TODO: Get from auth service
      reason: this.actionReason
    };
    this.slaTrackerService.resumeSLAInstance(this.instanceId, request).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.showResumeDialog = false;
        this.toast.success("SLA instance resumed successfully");
        this.loadData();
      },
      error: (err) => {
        this.reasonError = "Failed to resume SLA instance. Please try again.";
        this.toast.error("Failed to resume SLA instance", "Error");
        console.error("Error resuming SLA:", err);
        this.cdr.markForCheck();
      }
    });
  }
  getStatusClass(status) {
    if (!status) return "";
    const s = status.toLowerCase();
    if (s.includes("active") || s.includes("achieved") || s.includes("completed")) return "badge-green";
    if (s.includes("paused")) return "badge-yellow";
    if (s.includes("breached") || s.includes("cancelled")) return "badge-red";
    return "";
  }
  getPriorityClass(priority) {
    if (!priority) return "";
    const p = priority.toLowerCase();
    if (p.includes("critical") || p.includes("high")) return "badge-red";
    if (p.includes("medium")) return "badge-yellow";
    if (p.includes("low")) return "badge-green";
    return "badge-blue";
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
      "CRITICAL": "danger",
      "HIGH": "warning",
      "MEDIUM": "info",
      "LOW": "success"
    };
    return severityMap[priority] || "secondary";
  }
  // Convert status to lowercase for badge component
  getStatusForBadge(status) {
    return status.toLowerCase().replace("_", "-");
  }
  // Convert priority to lowercase for badge component
  getPriorityForBadge(priority) {
    return priority.toLowerCase();
  }
  getProgressSeverity(percentage) {
    if (percentage >= PROGRESS_DANGER_THRESHOLD) return "danger";
    if (percentage >= PROGRESS_WARNING_THRESHOLD) return "warning";
    return "success";
  }
  getEventIcon(eventType) {
    const type = eventType.toUpperCase();
    const iconMap = {
      "CREATED": "pi-plus-circle",
      "STARTED": "pi-play",
      "PAUSED": "pi-pause",
      "RESUMED": "pi-play",
      "AT_RISK": "pi-exclamation-triangle",
      "BREACHED": "pi-times-circle",
      "ACHIEVED": "pi-check-circle",
      "CANCELLED": "pi-ban",
      "ESCALATED": "pi-arrow-up",
      "ASSIGNED": "pi-user-plus"
    };
    for (const key in iconMap) {
      if (type.includes(key)) return iconMap[key];
    }
    return "pi-circle";
  }
  getEventColor(eventType) {
    const type = eventType.toUpperCase();
    const colorMap = {
      "CREATED": "#6366f1",
      // Indigo
      "STARTED": "#10b981",
      // Emerald
      "PAUSED": "#94a3b8",
      // Slate
      "RESUMED": "#059669",
      // Dark Emerald
      "AT_RISK": "#f59e0b",
      // Amber
      "BREACHED": "#e11d48",
      // Rose (Angular Red)
      "ACHIEVED": "#0ea5e9",
      // Sky Blue
      "CANCELLED": "#64748b",
      // Slate
      "ESCALATED": "#8b5cf6",
      // Violet
      "ASSIGNED": "#3b82f6"
      // Blue
    };
    for (const key in colorMap) {
      if (type.includes(key)) return colorMap[key];
    }
    return "#64748b";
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
  canPause() {
    return this.slaInstance?.status === "ACTIVE" && !this.slaInstance?.isPaused;
  }
  canResume() {
    return this.slaInstance?.isPaused === true;
  }
  exportToPDF() {
    console.log("Export to PDF functionality to be implemented");
  }
  get pauseHistory() {
    return this.events.filter((e) => e.eventType === "PAUSED" || e.eventType === "RESUMED");
  }
  get escalationHistory() {
    return this.events.filter((e) => e.eventType === "ESCALATED");
  }
  static \u0275fac = function SlaDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SlaTrackerService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(SharedService), \u0275\u0275directiveInject(CaseDetailsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaDetailComponent,
    selectors: [["app-sla-detail"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 55,
    vars: 34,
    consts: [[1, "sla-detail-container"], [1, "data-table-container", "p-3", "mb-4"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "d-flex", "align-items-center", "gap-3"], ["type", "button", "title", "Back", 1, "btn", "back-btn-custom", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "title", "mb-0"], [1, "text-sm", "text-gray-500"], [1, "d-flex", "gap-2"], ["type", "button", 1, "btn", "btn-sm", "btn-danger"], ["type", "button", 1, "btn", "btn-sm", "btn-success"], [3, "variant", "title", "description", "actionLabel"], [1, "loading-container", "text-center", "py-8"], [3, "visibleChange", "visible", "title", "size", "showFooter", "showDefaultFooter"], ["body", "", 1, "dialog-content"], [1, "mb-3"], [1, "text-primary"], [1, "mb-2"], ["placeholder", "Enter reason for pausing...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "error-text", "text-danger", "d-block", "mt-1"], [1, "char-count", "mt-2", "text-muted", "small", "text-end"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-sm", "btn-secondary", 3, "click"], [1, "btn", "btn-sm", "btn-danger", 3, "click", "disabled"], [1, "pi", "pi-pause", "me-1"], ["placeholder", "Enter reason for resuming...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "btn", "btn-sm", "btn-success", 3, "click", "disabled"], [1, "pi", "pi-play", "me-1"], ["type", "button", 1, "btn", "btn-sm", "btn-danger", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-success", 3, "click"], [3, "action", "variant", "title", "description", "actionLabel"], [1, "pi", "pi-spin", "pi-spinner", "loading-icon"], [1, "mt-3", "text-lg", "text-gray-600"], [1, "content-grid"], [1, "main-column"], [3, "title", "variant"], [1, "overview-grid"], [1, "overview-item", "full-width", "mb-3"], [1, "progress-bar-container"], [1, "progress-bar"], [1, "progress-bar-fill"], [1, "d-flex", "justify-content-between", "mt-2"], [1, "progress-text", "font-bold"], [1, "text-sm"], [1, "overview-item"], [1, "value", "mt-1"], [1, "badge", "badge-pill", 3, "ngClass"], [1, "side-column"], [1, "text-center", "py-4"], [1, "assignment-list"], [1, "text-center", "py-3", "text-sm", "text-gray-500"], [1, "mt-4"], [1, "text-center", "py-5"], [1, "timeline"], [1, "text-center", "py-5", "text-gray-500"], [1, "pi", "pi-spin", "pi-spinner"], [1, "assignment-item", 3, "active"], [1, "assignment-item"], [1, "assignment-header"], [1, "assignee-info"], [1, "pi", "pi-user"], [1, "assignee-name"], [1, "current-tag", "badge", "bg-success", "text-xs"], [1, "assignment-date"], [1, "unassigned-at"], [1, "pause-history-list"], [1, "escalation-item", "escalation-critical"], [1, "pause-history-item"], [1, "escalation-header"], [1, "pi", "pi-arrow-up", "text-danger"], [1, "pause-type"], [1, "pause-time"], [1, "pause-description"], [1, "pause-header"], [1, "pause-user"], [1, "pi", "pi-spin", "pi-spinner", 2, "font-size", "2rem"], [1, "timeline-item"], [1, "timeline-marker"], [1, "timeline-content"], [1, "event-card"], [1, "event-header"], [1, "event-type"], [1, "event-time"], [1, "event-description"], [1, "event-user"], [1, "pi", "pi-user-edit", "me-1"]],
    template: function SlaDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4);
        \u0275\u0275listener("click", function SlaDetailComponent_Template_button_click_4_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(5, "i", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div")(7, "h2", 6);
        \u0275\u0275text(8, "SLA Instance Details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 7);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 8);
        \u0275\u0275template(12, SlaDetailComponent_Conditional_12_Template, 3, 0, "button", 9)(13, SlaDetailComponent_Conditional_13_Template, 3, 0, "button", 10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(14, SlaDetailComponent_Conditional_14_Template, 1, 4, "app-ui-empty-state", 11)(15, SlaDetailComponent_Conditional_15_Template, 4, 0, "div", 12)(16, SlaDetailComponent_Conditional_16_Template, 52, 33);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "app-ui-modal", 13);
        \u0275\u0275twoWayListener("visibleChange", function SlaDetailComponent_Template_app_ui_modal_visibleChange_17_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showPauseDialog, $event) || (ctx.showPauseDialog = $event);
          return $event;
        });
        \u0275\u0275elementStart(18, "div", 14)(19, "p", 15);
        \u0275\u0275text(20, "You are about to pause SLA instance: ");
        \u0275\u0275elementStart(21, "strong", 16);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "p", 17);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "textarea", 18);
        \u0275\u0275twoWayListener("ngModelChange", function SlaDetailComponent_Template_textarea_ngModelChange_25_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.actionReason, $event) || (ctx.actionReason = $event);
          return $event;
        });
        \u0275\u0275listener("input", function SlaDetailComponent_Template_textarea_input_25_listener() {
          return ctx.validateReason();
        });
        \u0275\u0275text(26, "        ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(27, SlaDetailComponent_Conditional_27_Template, 2, 1, "small", 19);
        \u0275\u0275elementStart(28, "div", 20);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "div", 21)(31, "button", 22);
        \u0275\u0275listener("click", function SlaDetailComponent_Template_button_click_31_listener() {
          return ctx.showPauseDialog = false;
        });
        \u0275\u0275text(32, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "button", 23);
        \u0275\u0275listener("click", function SlaDetailComponent_Template_button_click_33_listener() {
          return ctx.confirmPause();
        });
        \u0275\u0275element(34, "i", 24);
        \u0275\u0275text(35, " Pause SLA ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(36, "app-ui-modal", 13);
        \u0275\u0275twoWayListener("visibleChange", function SlaDetailComponent_Template_app_ui_modal_visibleChange_36_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showResumeDialog, $event) || (ctx.showResumeDialog = $event);
          return $event;
        });
        \u0275\u0275elementStart(37, "div", 14)(38, "p", 15);
        \u0275\u0275text(39, "You are about to resume SLA instance: ");
        \u0275\u0275elementStart(40, "strong", 16);
        \u0275\u0275text(41);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(42, "p", 17);
        \u0275\u0275text(43);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "textarea", 25);
        \u0275\u0275twoWayListener("ngModelChange", function SlaDetailComponent_Template_textarea_ngModelChange_44_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.actionReason, $event) || (ctx.actionReason = $event);
          return $event;
        });
        \u0275\u0275listener("input", function SlaDetailComponent_Template_textarea_input_44_listener() {
          return ctx.validateReason();
        });
        \u0275\u0275text(45, "        ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(46, SlaDetailComponent_Conditional_46_Template, 2, 1, "small", 19);
        \u0275\u0275elementStart(47, "div", 20);
        \u0275\u0275text(48);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "div", 21)(50, "button", 22);
        \u0275\u0275listener("click", function SlaDetailComponent_Template_button_click_50_listener() {
          return ctx.showResumeDialog = false;
        });
        \u0275\u0275text(51, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "button", 26);
        \u0275\u0275listener("click", function SlaDetailComponent_Template_button_click_52_listener() {
          return ctx.confirmResume();
        });
        \u0275\u0275element(53, "i", 27);
        \u0275\u0275text(54, " Resume SLA ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate1("ID: ", (ctx.slaInstance == null ? null : ctx.slaInstance.entityId) || "", "");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canPause() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canResume() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error && !ctx.loading ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading && !ctx.slaInstance ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.slaInstance && !ctx.error ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showPauseDialog);
        \u0275\u0275property("title", "Pause SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.slaInstance == null ? null : ctx.slaInstance.entityId);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Please provide a reason for pausing this SLA (minimum ", ctx.MIN_REASON_LENGTH, " characters):");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.actionReason);
        \u0275\u0275property("rows", 4)("maxLength", ctx.MAX_REASON_LENGTH);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reasonError ? 27 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", ctx.actionReason.length, " / ", ctx.MAX_REASON_LENGTH, " characters ");
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !ctx.actionReason || ctx.actionReason.length < ctx.MIN_REASON_LENGTH);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("visible", ctx.showResumeDialog);
        \u0275\u0275property("title", "Resume SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.slaInstance == null ? null : ctx.slaInstance.entityId);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Please provide a reason for resuming this SLA (minimum ", ctx.MIN_REASON_LENGTH, " characters):");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.actionReason);
        \u0275\u0275property("rows", 4)("maxLength", ctx.MAX_REASON_LENGTH);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reasonError ? 46 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" ", ctx.actionReason.length, " / ", ctx.MAX_REASON_LENGTH, " characters ");
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !ctx.actionReason || ctx.actionReason.length < ctx.MIN_REASON_LENGTH);
      }
    },
    dependencies: [CommonModule, NgClass, DecimalPipe, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, UiCardComponent, UiModalComponent, UiEmptyStateComponent],
    styles: ['.sla-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1400px;margin:0 auto}.sla-detail-container[_ngcontent-%COMP%]   .data-table-container[_ngcontent-%COMP%]{background:#fff;border-radius:12px;box-shadow:0 1px 3px #0000001a;border:1px solid #e2e8f0}.sla-detail-container[_ngcontent-%COMP%]   .back-btn-custom[_ngcontent-%COMP%]{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;transition:all .2s}.sla-detail-container[_ngcontent-%COMP%]   .back-btn-custom[_ngcontent-%COMP%]:hover{background:#f1f5f9;color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6)}.sla-detail-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:700;color:#1e293b}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 380px;gap:var(--spacing-lg, 1.5rem);align-items:start}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--spacing-lg, 1.5rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-list[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-list[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--spacing-md, 1rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);background:var(--surface-section, #f8fafc);border-radius:var(--border-radius, 6px);border-left:4px solid var(--primary-color, #3b82f6);transition:all .2s ease}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]:hover, .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]:hover, .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]:hover{background:var(--surface-hover, #f1f5f9)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item.active[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item.active[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item.active[_ngcontent-%COMP%]{border-left-color:var(--success-color, #10b981);background:#f0fdf4}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem;flex-wrap:wrap;gap:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%]{font-weight:600;color:var(--text-color, #1f2937)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%]{font-weight:600;color:var(--text-color, #1f2937);margin-left:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-color-secondary, #6b7280)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6);font-size:1.125rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--spacing-md, 1rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:1rem;background:#f8fafc;border-radius:8px;border:1px solid #f1f5f9}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item.full-width[_ngcontent-%COMP%]{grid-column:1/-1;background:transparent;border:none;padding:0}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--text-color-secondary, #6b7280);text-transform:uppercase;letter-spacing:.5px}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{font-size:1.125rem;color:#1e293b;font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%]{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.badge-pill[_ngcontent-%COMP%]{border-radius:50rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-green[_ngcontent-%COMP%]{background-color:#f0fdf4!important;color:#16a34a!important;border:1px solid #dcfce7!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-red[_ngcontent-%COMP%]{background-color:#fef2f2!important;color:#dc2626!important;border:1px solid #fee2e2!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-yellow[_ngcontent-%COMP%]{background-color:#fffbeb!important;color:#d97706!important;border:1px solid #fef3c7!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-blue[_ngcontent-%COMP%]{background-color:#eff6ff!important;color:#1a73e8!important;border:1px solid #dbeafe!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .text-danger[_ngcontent-%COMP%]{color:var(--danger-color, #ef4444);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .text-warning[_ngcontent-%COMP%]{color:var(--warning-color, #f59e0b);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]{width:100%;margin-top:var(--spacing-xs, .25rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]{height:1.5rem;background-color:var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);overflow:hidden;position:relative}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{height:100%;transition:width .3s ease;border-radius:var(--border-radius, 6px)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-success[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#10b981,#34d399);box-shadow:0 0 10px #10b9814d}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-warning[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#f59e0b,#fbbf24);box-shadow:0 0 10px #f59e0b4d}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-danger[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#ef4444,#f87171);box-shadow:0 0 10px #ef44444d}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]{position:relative;padding:1rem 0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]:before{content:"";position:absolute;top:0;bottom:0;left:15px;width:2px;background:#e2e8f0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]{position:relative;margin-bottom:1.5rem;padding-left:45px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]:last-child{margin-bottom:0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-marker[_ngcontent-%COMP%]{position:absolute;left:0;top:5px;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.875rem;z-index:2;box-shadow:0 0 0 4px #fff}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]{padding:1.25rem;background:#ffffffb3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.8);border-left-width:6px;border-radius:16px;box-shadow:0 8px 32px #1f268712;position:relative;transition:all .3s cubic-bezier(.4,0,.2,1)}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]:hover{background:#ffffffe6;box-shadow:0 12px 40px #1f268726}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]   .event-type[_ngcontent-%COMP%]{font-weight:700;font-size:.9375rem;color:#2d3748;text-transform:uppercase;letter-spacing:.5px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]   .event-time[_ngcontent-%COMP%]{font-size:.8125rem;color:#718096}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-description[_ngcontent-%COMP%]{font-size:.9375rem;color:#4a5568;line-height:1.5}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-user[_ngcontent-%COMP%]{margin-top:.75rem;padding-top:.75rem;border-top:1px dashed #e2e8f0;font-size:.8125rem;color:#718096;display:flex;align-items:center}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-user[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#2d3748;margin-left:4px}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:var(--spacing-md, 1rem);color:var(--text-color, #374151);line-height:1.6}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]{width:100%;padding:.5rem;border:1px solid var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);font-family:inherit;font-size:.9375rem;color:var(--text-color, #1f2937);background:var(--surface-ground, #f9fafb);resize:vertical;margin-bottom:.5rem;transition:border-color .2s ease}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f61a}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]::placeholder{color:var(--text-color-secondary, #9ca3af)}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%]{display:block;color:var(--danger-color, #ef4444);font-size:.875rem;margin-top:.25rem}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .char-count[_ngcontent-%COMP%]{text-align:right;font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}@media (max-width: 1200px){.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}@media (max-width: 768px){.sla-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-sm, .5rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{gap:1rem}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]{padding-left:0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]{gap:.5rem;padding-left:35px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]:before{left:14px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-marker[_ngcontent-%COMP%]{width:28px;height:28px;left:0}}.escalation-critical[_ngcontent-%COMP%]{border-left-color:var(--danger-color, #ef4444)!important}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaDetailComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-detail",
      standalone: true,
      imports: [CommonModule, FormsModule, PageHeaderComponent, UiButtonComponent, UiCardComponent, UiStatusBadgeComponent, UiModalComponent, UiLoadingComponent, UiEmptyStateComponent, DecimalPipe, DatePipe],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="sla-detail-container">\r
    <!-- Header Card -->\r
    <div class="data-table-container p-3 mb-4">\r
        <div class="d-flex align-items-center justify-content-between">\r
            <div class="d-flex align-items-center gap-3">\r
                <button type="button" class="btn back-btn-custom" (click)="goBack()" title="Back">\r
                    <i class="pi pi-arrow-left"></i>\r
                </button>\r
                <div>\r
                    <h2 class="title mb-0">SLA Instance Details</h2>\r
                    <span class="text-sm text-gray-500">ID: {{ slaInstance?.entityId || '' }}</span>\r
                </div>\r
            </div>\r
            <div class="d-flex gap-2">\r
                <!-- <app-ui-button [label]="'Refresh'" [icon]="'pi pi-refresh'" [variant]="'secondary'" [disabled]="loading"\r
                    (onClick)="onRefresh()">\r
                </app-ui-button> -->\r
                @if (canPause()) {\r
                <button type="button" class="btn btn-sm btn-danger" (click)="openPauseDialog()">\r
                    <i class="pi pi-pause me-1"></i> Pause SLA\r
                </button>\r
                }\r
                @if (canResume()) {\r
                <button type="button" class="btn btn-sm btn-success" (click)="openResumeDialog()">\r
                    <i class="pi pi-play me-1"></i> Resume SLA\r
                </button>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Error State -->\r
    @if (error && !loading) {\r
    <app-ui-empty-state [variant]="notFound ? 'no-results' : 'error'"\r
        [title]="notFound ? 'SLA Instance Not Found' : 'Error Loading SLA Instance'" [description]="error"\r
        [actionLabel]="notFound ? 'Back to List' : 'Retry'" (action)="notFound ? goBack() : onRefresh()">\r
    </app-ui-empty-state>\r
    }\r
\r
    <!-- Loading State -->\r
    @if (loading && !slaInstance) {\r
    <div class="loading-container text-center py-8">\r
        <i class="pi pi-spin pi-spinner loading-icon"></i>\r
        <p class="mt-3 text-lg text-gray-600">Loading SLA details...</p>\r
    </div>\r
    }\r
\r
    <!-- Content -->\r
    @if (slaInstance && !error) {\r
    <div class="content-grid">\r
        <!-- Main Column: Primary Actions and Timeline -->\r
        <div class="main-column">\r
            <!-- Overview Card -->\r
            <app-ui-card [title]="'Overview'" [variant]="'elevated'">\r
                <div class="overview-grid">\r
                    <div class="overview-item full-width mb-3">\r
                        <label class="mb-2">Service Level Progress</label>\r
                        <div class="progress-bar-container">\r
                            <div class="progress-bar"\r
                                [class]="'progress-' + getProgressSeverity(slaInstance.percentageConsumed || 0)">\r
                                <div class="progress-bar-fill" [style.width.%]="slaInstance.percentageConsumed"></div>\r
                            </div>\r
                            <div class="d-flex justify-content-between mt-2">\r
                                <span class="progress-text font-bold">{{ slaInstance.percentageConsumed | number:'1.0-0'\r
                                    }}% Consumed</span>\r
                                <span class="text-sm" [class.text-danger]="(slaInstance.remainingMinutes || 0) < 0">\r
                                    {{ formatRemainingTime(slaInstance.remainingMinutes || 0) }}\r
                                </span>\r
                            </div>\r
                        </div>\r
                    </div>\r
\r
                    <div class="overview-item">\r
                        <label>SLA Type</label>\r
                        <div class="value mt-1">{{ slaInstance.slaType }}</div>\r
                    </div>\r
                    <div class="overview-item">\r
                        <label>Priority</label>\r
                        <div class="value mt-1">\r
                            <span class="badge badge-pill" [ngClass]="getPriorityClass(slaInstance.priority || '')">\r
                                {{ slaInstance.priority | titlecase }}\r
                            </span>\r
                        </div>\r
                    </div>\r
                    <div class="overview-item">\r
                        <label>Status</label>\r
                        <div class="value mt-1">\r
                            <span class="badge badge-pill" [ngClass]="getStatusClass(slaInstance.status || '')">\r
                                {{ slaInstance.status | titlecase }}\r
                            </span>\r
                        </div>\r
                    </div>\r
                    <div class="overview-item">\r
                        <label>Target Date</label>\r
                        <div class="value mt-1">{{ slaInstance.dueAt | date:'medium' }}</div>\r
                    </div>\r
                </div>\r
            </app-ui-card>\r
\r
        </div>\r
\r
        <!-- Side Column: Meta Info and History -->\r
        <div class="side-column">\r
            <!-- Assignment Card -->\r
            <app-ui-card [title]="'Assignment History'" [variant]="'elevated'">\r
                @if (loadingAssignments) {\r
                <div class="text-center py-4">\r
                    <i class="pi pi-spin pi-spinner"></i>\r
                </div>\r
                } @else if (assignments.length > 0) {\r
                <div class="assignment-list">\r
                    @for (assign of assignments; track assign.id) {\r
                    <div class="assignment-item" [class.active]="assign.isActive">\r
                        <div class="assignment-header">\r
                            <div class="assignee-info">\r
                                <i class="pi pi-user"></i>\r
                                <span class="assignee-name">{{ getUserName(assign.assignedTo) || 'Unassigned' }}</span>\r
                            </div>\r
                            @if (assign.isActive) {\r
                            <span class="current-tag badge bg-success text-xs">Active</span>\r
                            }\r
                        </div>\r
                        <div class="assignment-date">\r
                            Started: {{ assign.assignedAt | date:'short' }}\r
                        </div>\r
                        @if (assign.unassignedAt) {\r
                        <div class="unassigned-at">\r
                            Ended: {{ assign.unassignedAt | date:'short' }}\r
                        </div>\r
                        }\r
                    </div>\r
                    }\r
                </div>\r
                } @else {\r
                <div class="text-center py-3 text-sm text-gray-500">No assignment history found.</div>\r
                }\r
            </app-ui-card>\r
\r
            <!-- History Summary (Pause/Escalation) -->\r
            @if (pauseHistory.length > 0 || escalationHistory.length > 0) {\r
            <app-ui-card [title]="'Logs & History'" [variant]="'elevated'">\r
                <div class="pause-history-list">\r
                    <!-- Escalations first as they are critical -->\r
                    @for (event of escalationHistory; track event.id) {\r
                    <div class="escalation-item escalation-critical">\r
                        <div class="escalation-header">\r
                            <div class="assignee-info">\r
                                <i class="pi pi-arrow-up text-danger"></i>\r
                                <span class="pause-type">Escalated</span>\r
                            </div>\r
                            <span class="pause-time">{{ event.createdAt | date:'short' }}</span>\r
                        </div>\r
                        <div class="pause-description">{{ event.eventDescription }}</div>\r
                    </div>\r
                    }\r
\r
                    <!-- Pause/Resume -->\r
                    @for (event of pauseHistory; track event.id) {\r
                    <div class="pause-history-item">\r
                        <div class="pause-header">\r
                            <div class="assignee-info">\r
                                <i [class]="'pi ' + getEventIcon(event.eventType)"></i>\r
                                <span class="pause-type">{{ event.eventType }}</span>\r
                            </div>\r
                            <span class="pause-time">{{ event.createdAt | date:'short' }}</span>\r
                        </div>\r
                        <div class="pause-description">{{ event.eventDescription }}</div>\r
                        @if (event.triggeredBy) {\r
                        <div class="pause-user">By: {{ getUserName(event.triggeredBy) }}</div>\r
                        }\r
                    </div>\r
                    }\r
                </div>\r
            </app-ui-card>\r
            }\r
        </div>\r
    </div>\r
\r
    <!-- Activity Timeline (Full Width) -->\r
    <div class="mt-4">\r
        <app-ui-card [title]="'Activity Timeline'" [variant]="'elevated'">\r
            @if (loadingEvents) {\r
            <div class="text-center py-5">\r
                <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>\r
            </div>\r
            } @else if (events.length > 0) {\r
            <div class="timeline">\r
                @for (event of events; track event.id) {\r
                <div class="timeline-item">\r
                    <div class="timeline-marker" [style.background-color]="getEventColor(event.eventType)">\r
                        <i [class]="'pi ' + getEventIcon(event.eventType)"></i>\r
                    </div>\r
                    <div class="timeline-content">\r
                        <div class="event-card" [style.border-left-color]="getEventColor(event.eventType)"\r
                            [style.background-color]="getEventColor(event.eventType) + '0D'">\r
                            <div class="event-header">\r
                                <span class="event-type" [style.color]="getEventColor(event.eventType)">{{\r
                                    event.eventType }}</span>\r
                                <span class="event-time">{{ event.createdAt | date:'medium' }}</span>\r
                            </div>\r
                            <div class="event-description">{{ event.eventDescription }}</div>\r
                            @if (event.triggeredBy) {\r
                            <div class="event-user">\r
                                <i class="pi pi-user-edit me-1"></i>\r
                                <span>Triggered by: <strong>{{ getUserName(event.triggeredBy) }}</strong></span>\r
                            </div>\r
                            }\r
                        </div>\r
                    </div>\r
                </div>\r
                }\r
            </div>\r
            } @else {\r
            <div class="text-center py-5 text-gray-500">\r
                No activity recorded for this instance.\r
            </div>\r
            }\r
        </app-ui-card>\r
    </div>\r
    }\r
</div>\r
\r
<!-- Pause Dialog -->\r
<app-ui-modal [(visible)]="showPauseDialog" [title]="'Pause SLA Instance'" [size]="'medium'" [showFooter]="true"\r
    [showDefaultFooter]="false">\r
    <div body class="dialog-content">\r
        <p class="mb-3">You are about to pause SLA instance: <strong class="text-primary">{{ slaInstance?.entityId\r
                }}</strong></p>\r
        <p class="mb-2">Please provide a reason for pausing this SLA (minimum {{ MIN_REASON_LENGTH }} characters):</p>\r
\r
        <textarea [(ngModel)]="actionReason" [rows]="4" [maxLength]="MAX_REASON_LENGTH"\r
            placeholder="Enter reason for pausing..." class="form-control w-100 no-resize" (input)="validateReason()">\r
        </textarea>\r
\r
        @if (reasonError) {\r
        <small class="error-text text-danger d-block mt-1">{{ reasonError }}</small>\r
        }\r
\r
        <div class="char-count mt-2 text-muted small text-end">\r
            {{ actionReason.length }} / {{ MAX_REASON_LENGTH }} characters\r
        </div>\r
    </div>\r
\r
    <div footer class="d-flex justify-content-end gap-2">\r
        <button class="btn btn-sm btn-secondary" (click)="showPauseDialog = false">Cancel</button>\r
        <button class="btn btn-sm btn-danger" [disabled]="!actionReason || actionReason.length < MIN_REASON_LENGTH"\r
            (click)="confirmPause()">\r
            <i class="pi pi-pause me-1"></i> Pause SLA\r
        </button>\r
    </div>\r
</app-ui-modal>\r
\r
<app-ui-modal [(visible)]="showResumeDialog" [title]="'Resume SLA Instance'" [size]="'medium'" [showFooter]="true"\r
    [showDefaultFooter]="false">\r
    <div body class="dialog-content">\r
        <p class="mb-3">You are about to resume SLA instance: <strong class="text-primary">{{ slaInstance?.entityId\r
                }}</strong></p>\r
        <p class="mb-2">Please provide a reason for resuming this SLA (minimum {{ MIN_REASON_LENGTH }} characters):</p>\r
\r
        <textarea [(ngModel)]="actionReason" [rows]="4" [maxLength]="MAX_REASON_LENGTH"\r
            placeholder="Enter reason for resuming..." class="form-control w-100 no-resize" (input)="validateReason()">\r
        </textarea>\r
\r
        @if (reasonError) {\r
        <small class="error-text text-danger d-block mt-1">{{ reasonError }}</small>\r
        }\r
\r
        <div class="char-count mt-2 text-muted small text-end">\r
            {{ actionReason.length }} / {{ MAX_REASON_LENGTH }} characters\r
        </div>\r
    </div>\r
\r
    <div footer class="d-flex justify-content-end gap-2">\r
        <button class="btn btn-sm btn-secondary" (click)="showResumeDialog = false">Cancel</button>\r
        <button class="btn btn-sm btn-success" [disabled]="!actionReason || actionReason.length < MIN_REASON_LENGTH"\r
            (click)="confirmResume()">\r
            <i class="pi pi-play me-1"></i> Resume SLA\r
        </button>\r
    </div>\r
</app-ui-modal>\r
`,
      styles: ['.sla-detail-container{padding:var(--spacing-md, 1rem);max-width:1400px;margin:0 auto}.sla-detail-container .data-table-container{background:#fff;border-radius:12px;box-shadow:0 1px 3px #0000001a;border:1px solid #e2e8f0}.sla-detail-container .back-btn-custom{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;transition:all .2s}.sla-detail-container .back-btn-custom:hover{background:#f1f5f9;color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6)}.sla-detail-container .title{font-size:1.25rem;font-weight:700;color:#1e293b}.sla-detail-container .content-grid{display:grid;grid-template-columns:1fr 380px;gap:var(--spacing-lg, 1.5rem);align-items:start}.sla-detail-container .content-grid .main-column,.sla-detail-container .content-grid .side-column{display:flex;flex-direction:column;gap:var(--spacing-lg, 1.5rem)}.sla-detail-container .content-grid .side-column .assignment-list,.sla-detail-container .content-grid .side-column .pause-history-list,.sla-detail-container .content-grid .side-column .escalation-list{display:flex;flex-direction:column;gap:var(--spacing-md, 1rem)}.sla-detail-container .content-grid .side-column .assignment-item,.sla-detail-container .content-grid .side-column .pause-history-item,.sla-detail-container .content-grid .side-column .escalation-item{padding:var(--spacing-md, 1rem);background:var(--surface-section, #f8fafc);border-radius:var(--border-radius, 6px);border-left:4px solid var(--primary-color, #3b82f6);transition:all .2s ease}.sla-detail-container .content-grid .side-column .assignment-item:hover,.sla-detail-container .content-grid .side-column .pause-history-item:hover,.sla-detail-container .content-grid .side-column .escalation-item:hover{background:var(--surface-hover, #f1f5f9)}.sla-detail-container .content-grid .side-column .assignment-item.active,.sla-detail-container .content-grid .side-column .pause-history-item.active,.sla-detail-container .content-grid .side-column .escalation-item.active{border-left-color:var(--success-color, #10b981);background:#f0fdf4}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header,.sla-detail-container .content-grid .side-column .assignment-item .pause-header,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header,.sla-detail-container .content-grid .side-column .escalation-item .pause-header,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem;flex-wrap:wrap;gap:.5rem}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .assignee-info,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .assignee-info,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .assignee-info,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .assignee-info,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .assignee-info,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .assignee-info,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .assignee-info,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .assignee-info,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .assignee-info{display:flex;align-items:center;gap:.5rem}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .assignee-info i,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .assignee-info i,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .assignee-info i,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .assignee-info i,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .assignee-info i,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .assignee-info i,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .assignee-info i,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .assignee-info i,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .assignee-info i{color:var(--primary-color, #3b82f6)}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .assignee-info .assignee-name,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .assignee-info .assignee-name{font-weight:600;color:var(--text-color, #1f2937)}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .pause-type,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .pause-type,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .pause-type,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .pause-type,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .pause-type,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .pause-type,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .pause-type,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .pause-type,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .pause-type{font-weight:600;color:var(--text-color, #1f2937);margin-left:.5rem}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .assignment-date,.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .pause-time,.sla-detail-container .content-grid .side-column .assignment-item .assignment-header .escalation-time,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .assignment-date,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .pause-time,.sla-detail-container .content-grid .side-column .assignment-item .pause-header .escalation-time,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .assignment-date,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .pause-time,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header .escalation-time,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .assignment-date,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .pause-time,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header .escalation-time,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .assignment-date,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .pause-time,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header .escalation-time,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .assignment-date,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .pause-time,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header .escalation-time,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .assignment-date,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .pause-time,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header .escalation-time,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .assignment-date,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .pause-time,.sla-detail-container .content-grid .side-column .escalation-item .pause-header .escalation-time,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .assignment-date,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .pause-time,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header .escalation-time{font-size:.875rem;color:var(--text-color-secondary, #6b7280)}.sla-detail-container .content-grid .side-column .assignment-item .assignment-header i,.sla-detail-container .content-grid .side-column .assignment-item .pause-header i,.sla-detail-container .content-grid .side-column .assignment-item .escalation-header i,.sla-detail-container .content-grid .side-column .pause-history-item .assignment-header i,.sla-detail-container .content-grid .side-column .pause-history-item .pause-header i,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-header i,.sla-detail-container .content-grid .side-column .escalation-item .assignment-header i,.sla-detail-container .content-grid .side-column .escalation-item .pause-header i,.sla-detail-container .content-grid .side-column .escalation-item .escalation-header i{color:var(--primary-color, #3b82f6);font-size:1.125rem}.sla-detail-container .content-grid .side-column .assignment-item .assigned-by,.sla-detail-container .content-grid .side-column .assignment-item .unassigned-at,.sla-detail-container .content-grid .side-column .assignment-item .pause-description,.sla-detail-container .content-grid .side-column .assignment-item .pause-user,.sla-detail-container .content-grid .side-column .assignment-item .escalation-description,.sla-detail-container .content-grid .side-column .pause-history-item .assigned-by,.sla-detail-container .content-grid .side-column .pause-history-item .unassigned-at,.sla-detail-container .content-grid .side-column .pause-history-item .pause-description,.sla-detail-container .content-grid .side-column .pause-history-item .pause-user,.sla-detail-container .content-grid .side-column .pause-history-item .escalation-description,.sla-detail-container .content-grid .side-column .escalation-item .assigned-by,.sla-detail-container .content-grid .side-column .escalation-item .unassigned-at,.sla-detail-container .content-grid .side-column .escalation-item .pause-description,.sla-detail-container .content-grid .side-column .escalation-item .pause-user,.sla-detail-container .content-grid .side-column .escalation-item .escalation-description{font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}.sla-detail-container .content-grid .overview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--spacing-md, 1rem)}.sla-detail-container .content-grid .overview-grid .overview-item{display:flex;flex-direction:column;padding:1rem;background:#f8fafc;border-radius:8px;border:1px solid #f1f5f9}.sla-detail-container .content-grid .overview-grid .overview-item.full-width{grid-column:1/-1;background:transparent;border:none;padding:0}.sla-detail-container .content-grid .overview-grid .overview-item label{font-size:.75rem;font-weight:600;color:var(--text-color-secondary, #6b7280);text-transform:uppercase;letter-spacing:.5px}.sla-detail-container .content-grid .overview-grid .overview-item .value{font-size:1.125rem;color:#1e293b;font-weight:600}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge.badge-pill{border-radius:50rem}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge.btn-green{background-color:#f0fdf4!important;color:#16a34a!important;border:1px solid #dcfce7!important}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge.btn-red{background-color:#fef2f2!important;color:#dc2626!important;border:1px solid #fee2e2!important}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge.btn-yellow{background-color:#fffbeb!important;color:#d97706!important;border:1px solid #fef3c7!important}.sla-detail-container .content-grid .overview-grid .overview-item .value .badge.btn-blue{background-color:#eff6ff!important;color:#1a73e8!important;border:1px solid #dbeafe!important}.sla-detail-container .content-grid .overview-grid .overview-item .text-danger{color:var(--danger-color, #ef4444);font-weight:600}.sla-detail-container .content-grid .overview-grid .overview-item .text-warning{color:var(--warning-color, #f59e0b);font-weight:600}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container{width:100%;margin-top:var(--spacing-xs, .25rem)}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container .progress-bar{height:1.5rem;background-color:var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);overflow:hidden;position:relative}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container .progress-bar .progress-bar-fill{height:100%;transition:width .3s ease;border-radius:var(--border-radius, 6px)}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container .progress-bar.progress-success .progress-bar-fill{background:linear-gradient(90deg,#10b981,#34d399);box-shadow:0 0 10px #10b9814d}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container .progress-bar.progress-warning .progress-bar-fill{background:linear-gradient(90deg,#f59e0b,#fbbf24);box-shadow:0 0 10px #f59e0b4d}.sla-detail-container .content-grid .overview-grid .overview-item .progress-bar-container .progress-bar.progress-danger .progress-bar-fill{background:linear-gradient(90deg,#ef4444,#f87171);box-shadow:0 0 10px #ef44444d}.sla-detail-container .timeline{position:relative;padding:1rem 0}.sla-detail-container .timeline:before{content:"";position:absolute;top:0;bottom:0;left:15px;width:2px;background:#e2e8f0}.sla-detail-container .timeline .timeline-item{position:relative;margin-bottom:1.5rem;padding-left:45px}.sla-detail-container .timeline .timeline-item:last-child{margin-bottom:0}.sla-detail-container .timeline .timeline-item .timeline-marker{position:absolute;left:0;top:5px;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.875rem;z-index:2;box-shadow:0 0 0 4px #fff}.sla-detail-container .timeline .timeline-item .timeline-content .event-card{padding:1.25rem;background:#ffffffb3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.8);border-left-width:6px;border-radius:16px;box-shadow:0 8px 32px #1f268712;position:relative;transition:all .3s cubic-bezier(.4,0,.2,1)}.sla-detail-container .timeline .timeline-item .timeline-content .event-card:hover{background:#ffffffe6;box-shadow:0 12px 40px #1f268726}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-header .event-type{font-weight:700;font-size:.9375rem;color:#2d3748;text-transform:uppercase;letter-spacing:.5px}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-header .event-time{font-size:.8125rem;color:#718096}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-description{font-size:.9375rem;color:#4a5568;line-height:1.5}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-user{margin-top:.75rem;padding-top:.75rem;border-top:1px dashed #e2e8f0;font-size:.8125rem;color:#718096;display:flex;align-items:center}.sla-detail-container .timeline .timeline-item .timeline-content .event-card .event-user strong{color:#2d3748;margin-left:4px}.sla-detail-container .dialog-content p{margin-bottom:var(--spacing-md, 1rem);color:var(--text-color, #374151);line-height:1.6}.sla-detail-container .dialog-content p strong{color:var(--primary-color, #3b82f6);font-weight:600}.sla-detail-container .dialog-content .modal-textarea{width:100%;padding:.5rem;border:1px solid var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);font-family:inherit;font-size:.9375rem;color:var(--text-color, #1f2937);background:var(--surface-ground, #f9fafb);resize:vertical;margin-bottom:.5rem;transition:border-color .2s ease}.sla-detail-container .dialog-content .modal-textarea:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f61a}.sla-detail-container .dialog-content .modal-textarea::placeholder{color:var(--text-color-secondary, #9ca3af)}.sla-detail-container .dialog-content .error-text{display:block;color:var(--danger-color, #ef4444);font-size:.875rem;margin-top:.25rem}.sla-detail-container .dialog-content .char-count{text-align:right;font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}@media (max-width: 1200px){.sla-detail-container .content-grid{grid-template-columns:1fr}}@media (max-width: 768px){.sla-detail-container{padding:var(--spacing-sm, .5rem)}.sla-detail-container .content-grid{gap:1rem}.sla-detail-container .timeline{padding-left:0}.sla-detail-container .timeline .timeline-item{gap:.5rem;padding-left:35px}.sla-detail-container .timeline .timeline-item:before{left:14px}.sla-detail-container .timeline .timeline-item .timeline-marker{width:28px;height:28px;left:0}}.escalation-critical{border-left-color:var(--danger-color, #ef4444)!important}\n']
    }]
  }], () => [{
    type: ActivatedRoute
  }, {
    type: Router
  }, {
    type: SlaTrackerService
  }, {
    type: ChangeDetectorRef
  }, {
    type: ToastrService
  }, {
    type: SharedService
  }, {
    type: CaseDetailsService
  }], null);
})();
export {
  SlaDetailComponent
};
