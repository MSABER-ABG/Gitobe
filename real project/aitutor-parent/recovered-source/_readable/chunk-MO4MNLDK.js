import {
  SlaTrackerService
} from "./chunk-JDFFVSZI.js";
import {
  ExportService
} from "./chunk-YTSDGMMK.js";
import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  AceNotificationService,
  BarVerticalComponent,
  BreadcrumbComponent,
  ButtonComponent,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  FormBuilder,
  InputComponent,
  LineChartComponent,
  NgClass,
  NgxChartsModule,
  PieChartComponent,
  ReactiveFormsModule,
  ScaleType,
  Subject,
  TabPanel,
  TabView,
  TabViewModule,
  Tablev2Component,
  catchError,
  interval,
  merge,
  of,
  setClassMetadata,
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
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275repeater,
  \u0275\u0275repeaterCreate,
  \u0275\u0275repeaterTrackByIdentity,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
var _forTrack0 = ($index, $item) => $item.metric;
var _c0 = () => [1, 2, 3, 4, 5];
function SlaReportsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Last updated: ", \u0275\u0275pipeBind2(3, 1, ctx_r0.lastUpdated, "short"), " ");
  }
}
function SlaReportsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 21)(2, "div", 22);
    \u0275\u0275element(3, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 24)(5, "div", 25);
    \u0275\u0275text(6, "Total SLAs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 26);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 27)(10, "div", 22);
    \u0275\u0275element(11, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 24)(13, "div", 25);
    \u0275\u0275text(14, "Met");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 26);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 29);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 30)(20, "div", 22);
    \u0275\u0275element(21, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 24)(23, "div", 25);
    \u0275\u0275text(24, "Breached");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 26);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 29);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 32)(30, "div", 22);
    \u0275\u0275element(31, "i", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 24)(33, "div", 25);
    \u0275\u0275text(34, "At Risk");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 26);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 29);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 34)(40, "div", 22);
    \u0275\u0275element(41, "i", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 24)(43, "div", 25);
    \u0275\u0275text(44, "Avg Resolution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 26);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.overviewData.metrics.totalCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.overviewData.metrics.metCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatPercentage(ctx_r0.overviewData.metrics.metCount / ctx_r0.overviewData.metrics.totalCount * 100), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.overviewData.metrics.breachedCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatPercentage(ctx_r0.overviewData.metrics.breachedCount / ctx_r0.overviewData.metrics.totalCount * 100), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.overviewData.metrics.atRiskCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatPercentage(ctx_r0.overviewData.metrics.atRiskCount / ctx_r0.overviewData.metrics.totalCount * 100), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(ctx_r0.overviewData.metrics.averageResolutionTime));
  }
}
function SlaReportsComponent_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 36);
  }
}
function SlaReportsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, SlaReportsComponent_Conditional_22_For_2_Template, 1, 0, "div", 36, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function SlaReportsComponent_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "app-input", 50);
    \u0275\u0275listener("inputChange", function SlaReportsComponent_Conditional_23_Conditional_8_Template_app_input_inputChange_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 41)(3, "app-input", 51);
    \u0275\u0275listener("inputChange", function SlaReportsComponent_Conditional_23_Conditional_8_Template_app_input_inputChange_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm);
  }
}
function SlaReportsComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275text(3, " Filters ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 39)(5, "div", 40)(6, "div", 41)(7, "app-input", 42);
    \u0275\u0275listener("dropdownChange", function SlaReportsComponent_Conditional_23_Template_app_input_dropdownChange_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, SlaReportsComponent_Conditional_23_Conditional_8_Template, 4, 4);
    \u0275\u0275elementStart(9, "div", 41)(10, "app-input", 43);
    \u0275\u0275listener("dropdownChange", function SlaReportsComponent_Conditional_23_Template_app_input_dropdownChange_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 41)(12, "app-input", 44);
    \u0275\u0275listener("dropdownChange", function SlaReportsComponent_Conditional_23_Template_app_input_dropdownChange_12_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 41)(14, "app-input", 45);
    \u0275\u0275listener("dropdownChange", function SlaReportsComponent_Conditional_23_Template_app_input_dropdownChange_14_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 41)(16, "app-input", 46);
    \u0275\u0275listener("dropdownChange", function SlaReportsComponent_Conditional_23_Template_app_input_dropdownChange_16_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilterChange());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 47)(18, "button", 48);
    \u0275\u0275listener("click", function SlaReportsComponent_Conditional_23_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearFilters());
    });
    \u0275\u0275element(19, "i", 49);
    \u0275\u0275text(20, " Clear All Filters ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm)("dropdownData", ctx_r0.dateRangePresetOptions);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isCustomDateRange() ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm)("dropdownData", ctx_r0.slaTypeOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm)("dropdownData", ctx_r0.priorityOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm)("dropdownData", ctx_r0.statusOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r0.filterForm)("dropdownData", ctx_r0.entityTypeOptions);
  }
}
function SlaReportsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-empty-state", 52);
    \u0275\u0275listener("action", function SlaReportsComponent_Conditional_24_Template_app_ui_empty_state_action_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.refresh());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("description", ctx_r0.error);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 37);
    \u0275\u0275text(2, "Distribution Analysis");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 60)(4, "div", 61)(5, "div", 62);
    \u0275\u0275text(6, "SLA Status Distribution");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "ngx-charts-pie-chart", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 61)(9, "div", 62);
    \u0275\u0275text(10, "SLAs by Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "ngx-charts-bar-vertical", 64);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 65)(13, "div", 37);
    \u0275\u0275text(14, "Recent Breaches (Last 10)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 66);
    \u0275\u0275element(16, "app-tablev2", 67);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("results", ctx_r0.statusDistributionChartData)("scheme", ctx_r0.colorScheme)("legend", true)("labels", true)("doughnut", false)("arcWidth", 0.25)("gradient", true)("animations", true);
    \u0275\u0275advance(4);
    \u0275\u0275property("results", ctx_r0.priorityDistributionChartData)("scheme", ctx_r0.colorScheme)("legend", false)("xAxis", true)("yAxis", true)("showXAxisLabel", true)("showYAxisLabel", true)("gradient", true)("animations", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("tblData", ctx_r0.overviewData.recentBreaches)("tblHeader", ctx_r0.breachesTableHeader)("hasAdd", false)("canExport", false)("canRefresh", false)("paginator", false);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading", 55);
  }
  if (rf & 2) {
    \u0275\u0275property("type", "skeleton")("rows", 3);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 37);
    \u0275\u0275text(2, "SLA Performance Over Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 68);
    \u0275\u0275element(4, "ngx-charts-line-chart", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 65)(6, "div", 37);
    \u0275\u0275text(7, "Performance by SLA Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 66);
    \u0275\u0275element(9, "app-tablev2", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("results", ctx_r0.performanceOverTimeChartData)("scheme", ctx_r0.colorScheme)("legend", true)("showXAxisLabel", true)("showYAxisLabel", true)("xAxis", true)("yAxis", true)("autoScale", true)("timeline", true)("animations", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("tblData", ctx_r0.performanceData.slaTypePerformance)("tblHeader", ctx_r0.performanceTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", 10);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading", 55);
  }
  if (rf & 2) {
    \u0275\u0275property("type", "skeleton")("rows", 3);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_8_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72)(1, "div", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 74)(4, "div", 75);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 76);
    \u0275\u0275element(7, "i");
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 77);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const comparison_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(comparison_r6.metric);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(comparison_r6.currentValue);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getTrendColor(comparison_r6.trend, comparison_r6.metric === "Met SLAs"));
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.getTrendIcon(comparison_r6.trend));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatPercentage(ctx_r0.Math.abs(comparison_r6.changePercentage)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Previous: ", comparison_r6.previousValue, "");
  }
}
function SlaReportsComponent_Conditional_25_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 37);
    \u0275\u0275text(2, "SLA Trends Over Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 68);
    \u0275\u0275element(4, "ngx-charts-line-chart", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 65)(6, "div", 37);
    \u0275\u0275text(7, "Period Comparison");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 68)(9, "div", 71);
    \u0275\u0275repeaterCreate(10, SlaReportsComponent_Conditional_25_Conditional_8_For_11_Template, 12, 7, "div", 72, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("results", ctx_r0.trendsOverTimeChartData)("scheme", ctx_r0.colorScheme)("legend", true)("showXAxisLabel", true)("showYAxisLabel", true)("xAxis", true)("yAxis", true)("autoScale", true)("timeline", true)("animations", true);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r0.trendsData.comparisons);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading", 55);
  }
  if (rf & 2) {
    \u0275\u0275property("type", "skeleton")("rows", 3);
  }
}
function SlaReportsComponent_Conditional_25_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "div", 68)(2, "div", 79)(3, "div", 80);
    \u0275\u0275text(4, "Overall Compliance Score");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 81);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 82)(8, "div", 65)(9, "div", 37);
    \u0275\u0275text(10, "Compliance by SLA Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 66);
    \u0275\u0275element(12, "app-tablev2", 67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 65)(14, "div", 37);
    \u0275\u0275text(15, "Compliance by Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 66);
    \u0275\u0275element(17, "app-tablev2", 67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 65)(19, "div", 37);
    \u0275\u0275text(20, "Escalation Effectiveness");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 83)(22, "div", 84)(23, "div", 85);
    \u0275\u0275text(24, "Total Escalations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 86);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 84)(28, "div", 85);
    \u0275\u0275text(29, "Resolved After Escalation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 86);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 84)(33, "div", 85);
    \u0275\u0275text(34, "Effectiveness Rate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 86);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 84)(38, "div", 85);
    \u0275\u0275text(39, "Avg Resolution After Escalation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 86);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("score--good", ctx_r0.complianceData.overallComplianceScore >= 90)("score--warn", ctx_r0.complianceData.overallComplianceScore >= 70 && ctx_r0.complianceData.overallComplianceScore < 90)("score--bad", ctx_r0.complianceData.overallComplianceScore < 70);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatPercentage(ctx_r0.complianceData.overallComplianceScore), " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("tblData", ctx_r0.complianceData.complianceBySlaType)("tblHeader", ctx_r0.complianceBySlaTypeHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("paginator", false);
    \u0275\u0275advance(5);
    \u0275\u0275property("tblData", ctx_r0.complianceData.complianceByPriority)("tblHeader", ctx_r0.complianceByPriorityHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("paginator", false);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.complianceData.escalationEffectiveness.totalEscalations);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.complianceData.escalationEffectiveness.resolvedAfterEscalation);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.formatPercentage(ctx_r0.complianceData.escalationEffectiveness.effectivenessRate));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.formatDuration(ctx_r0.complianceData.escalationEffectiveness.averageResolutionTimeAfterEscalation));
  }
}
function SlaReportsComponent_Conditional_25_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-ui-loading", 55);
  }
  if (rf & 2) {
    \u0275\u0275property("type", "skeleton")("rows", 3);
  }
}
function SlaReportsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tabView", 53);
    \u0275\u0275twoWayListener("activeIndexChange", function SlaReportsComponent_Conditional_25_Template_p_tabView_activeIndexChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.activeTabIndex, $event) || (ctx_r0.activeTabIndex = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function SlaReportsComponent_Conditional_25_Template_p_tabView_onChange_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onTabChange($event));
    });
    \u0275\u0275elementStart(1, "p-tabPanel", 54);
    \u0275\u0275template(2, SlaReportsComponent_Conditional_25_Conditional_2_Template, 17, 23)(3, SlaReportsComponent_Conditional_25_Conditional_3_Template, 1, 2, "app-ui-loading", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-tabPanel", 56);
    \u0275\u0275template(5, SlaReportsComponent_Conditional_25_Conditional_5_Template, 10, 16)(6, SlaReportsComponent_Conditional_25_Conditional_6_Template, 1, 2, "app-ui-loading", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p-tabPanel", 57);
    \u0275\u0275template(8, SlaReportsComponent_Conditional_25_Conditional_8_Template, 12, 10)(9, SlaReportsComponent_Conditional_25_Conditional_9_Template, 1, 2, "app-ui-loading", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p-tabPanel", 58);
    \u0275\u0275template(11, SlaReportsComponent_Conditional_25_Conditional_11_Template, 42, 23)(12, SlaReportsComponent_Conditional_25_Conditional_12_Template, 1, 2, "app-ui-loading", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275twoWayProperty("activeIndex", ctx_r0.activeTabIndex);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.loading && ctx_r0.overviewData ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r0.loading && ctx_r0.performanceData ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r0.loading && ctx_r0.trendsData ? 8 : 9);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r0.loading && ctx_r0.complianceData ? 11 : 12);
  }
}
var ReportType;
(function(ReportType2) {
  ReportType2["OVERVIEW"] = "OVERVIEW";
  ReportType2["PERFORMANCE"] = "PERFORMANCE";
  ReportType2["TRENDS"] = "TRENDS";
  ReportType2["COMPLIANCE"] = "COMPLIANCE";
})(ReportType || (ReportType = {}));
var DateRangePreset;
(function(DateRangePreset2) {
  DateRangePreset2["TODAY"] = "TODAY";
  DateRangePreset2["LAST_7_DAYS"] = "LAST_7_DAYS";
  DateRangePreset2["LAST_30_DAYS"] = "LAST_30_DAYS";
  DateRangePreset2["LAST_90_DAYS"] = "LAST_90_DAYS";
  DateRangePreset2["CUSTOM"] = "CUSTOM";
})(DateRangePreset || (DateRangePreset = {}));
var ExportFormat;
(function(ExportFormat2) {
  ExportFormat2["EXCEL"] = "EXCEL";
  ExportFormat2["CSV"] = "CSV";
  ExportFormat2["PDF"] = "PDF";
})(ExportFormat || (ExportFormat = {}));
var AggregationPeriod;
(function(AggregationPeriod2) {
  AggregationPeriod2["DAILY"] = "DAILY";
  AggregationPeriod2["WEEKLY"] = "WEEKLY";
  AggregationPeriod2["MONTHLY"] = "MONTHLY";
})(AggregationPeriod || (AggregationPeriod = {}));
var SlaReportsComponent = class _SlaReportsComponent {
  slaTrackerService;
  exportService;
  toastr;
  fb;
  cdr;
  DEFAULT_DATE_RANGE_DAYS = 30;
  POLLING_INTERVAL_MS = 6e4;
  CHART_COLORS = {
    MET: "#10b981",
    BREACHED: "#ef4444",
    AT_RISK: "#f59e0b",
    IN_PROGRESS: "#3b82f6"
  };
  ReportType = ReportType;
  DateRangePreset = DateRangePreset;
  ExportFormat = ExportFormat;
  Math = Math;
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
  // State
  showFilters = true;
  loading = false;
  error = null;
  autoRefreshEnabled = false;
  lastUpdated = null;
  activeTabIndex = 0;
  // Filter form
  filterForm;
  // Filter options
  dateRangePresetOptions = [{
    label: "Today",
    value: DateRangePreset.TODAY
  }, {
    label: "Last 7 Days",
    value: DateRangePreset.LAST_7_DAYS
  }, {
    label: "Last 30 Days",
    value: DateRangePreset.LAST_30_DAYS
  }, {
    label: "Last 90 Days",
    value: DateRangePreset.LAST_90_DAYS
  }, {
    label: "Custom Range",
    value: DateRangePreset.CUSTOM
  }];
  slaTypeOptions = [];
  priorityOptions = [];
  statusOptions = [];
  entityTypeOptions = [];
  // Report data
  overviewData = null;
  performanceData = null;
  trendsData = null;
  complianceData = null;
  // Chart data
  statusDistributionChartData = [];
  priorityDistributionChartData = [];
  performanceOverTimeChartData = [];
  trendsOverTimeChartData = [];
  colorScheme = {
    name: "sla",
    selectable: true,
    group: ScaleType.Ordinal,
    domain: [this.CHART_COLORS.MET, this.CHART_COLORS.BREACHED, this.CHART_COLORS.AT_RISK, this.CHART_COLORS.IN_PROGRESS]
  };
  // Table headers
  breachesTableHeader = [{
    fieldName: "entityId",
    displayName: "Entity ID",
    actualName: "entityId",
    property: "entityId"
  }, {
    fieldName: "entityType",
    displayName: "Entity Type",
    actualName: "entityType",
    property: "entityType"
  }, {
    fieldName: "slaType",
    displayName: "SLA Type",
    actualName: "slaType",
    property: "slaType"
  }, {
    fieldName: "priority",
    displayName: "Priority",
    actualName: "priority",
    property: "priority"
  }, {
    fieldName: "targetTime",
    displayName: "Target Time",
    actualName: "targetTime",
    property: "targetTime"
  }, {
    fieldName: "actualTime",
    displayName: "Actual Time",
    actualName: "actualTime",
    property: "actualTime"
  }, {
    fieldName: "breachDuration",
    displayName: "Breach Duration",
    actualName: "breachDuration",
    property: "breachDuration"
  }];
  performanceTableHeader = [{
    fieldName: "slaType",
    displayName: "SLA Type",
    actualName: "slaType",
    property: "slaType"
  }, {
    fieldName: "totalCount",
    displayName: "Total",
    actualName: "totalCount",
    property: "totalCount"
  }, {
    fieldName: "metCount",
    displayName: "Met",
    actualName: "metCount",
    property: "metCount"
  }, {
    fieldName: "breachedCount",
    displayName: "Breached",
    actualName: "breachedCount",
    property: "breachedCount"
  }, {
    fieldName: "successRate",
    displayName: "Success Rate",
    actualName: "successRate",
    property: "successRate"
  }, {
    fieldName: "averageResolutionTime",
    displayName: "Avg Time",
    actualName: "averageResolutionTime",
    property: "averageResolutionTime"
  }, {
    fieldName: "medianResolutionTime",
    displayName: "Median Time",
    actualName: "medianResolutionTime",
    property: "medianResolutionTime"
  }];
  complianceBySlaTypeHeader = [{
    fieldName: "category",
    displayName: "SLA Type",
    actualName: "category",
    property: "category"
  }, {
    fieldName: "totalCount",
    displayName: "Total",
    actualName: "totalCount",
    property: "totalCount"
  }, {
    fieldName: "compliantCount",
    displayName: "Compliant",
    actualName: "compliantCount",
    property: "compliantCount"
  }, {
    fieldName: "complianceRate",
    displayName: "Compliance Rate",
    actualName: "complianceRate",
    property: "complianceRate"
  }];
  complianceByPriorityHeader = [{
    fieldName: "category",
    displayName: "Priority",
    actualName: "category",
    property: "category"
  }, {
    fieldName: "totalCount",
    displayName: "Total",
    actualName: "totalCount",
    property: "totalCount"
  }, {
    fieldName: "compliantCount",
    displayName: "Compliant",
    actualName: "compliantCount",
    property: "compliantCount"
  }, {
    fieldName: "complianceRate",
    displayName: "Compliance Rate",
    actualName: "complianceRate",
    property: "complianceRate"
  }];
  destroy$ = new Subject();
  constructor(slaTrackerService, exportService, toastr, fb, cdr) {
    this.slaTrackerService = slaTrackerService;
    this.exportService = exportService;
    this.toastr = toastr;
    this.fb = fb;
    this.cdr = cdr;
    this.filterForm = this.fb.group({
      dateRange: [DateRangePreset.LAST_30_DAYS],
      startDate: [""],
      endDate: [""],
      slaType: [""],
      priority: [""],
      status: [""],
      entityType: [""]
    });
  }
  ngOnInit() {
    this.initializeFilters();
    this.loadReportData().subscribe();
    this.filterForm.get("dateRange").valueChanges.pipe(takeUntil(this.destroy$)).subscribe((val) => {
      if (val !== DateRangePreset.CUSTOM) {
        this.filterForm.patchValue({
          startDate: "",
          endDate: ""
        }, {
          emitEvent: false
        });
      }
      this.cdr.markForCheck();
    });
    this.setupAutoRefresh();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeFilters() {
    this.slaTypeOptions = [{
      label: "All Types",
      value: ""
    }, {
      label: "TICKET_RESPONSE",
      value: "TICKET_RESPONSE"
    }, {
      label: "TICKET_RESOLUTION",
      value: "TICKET_RESOLUTION"
    }, {
      label: "CASE_RESOLUTION",
      value: "CASE_RESOLUTION"
    }];
    this.priorityOptions = [{
      label: "All Priorities",
      value: ""
    }, {
      label: "CRITICAL",
      value: "CRITICAL"
    }, {
      label: "HIGH",
      value: "HIGH"
    }, {
      label: "MEDIUM",
      value: "MEDIUM"
    }, {
      label: "LOW",
      value: "LOW"
    }];
    this.statusOptions = [{
      label: "All Statuses",
      value: ""
    }, {
      label: "IN_PROGRESS",
      value: "IN_PROGRESS"
    }, {
      label: "MET",
      value: "MET"
    }, {
      label: "BREACHED",
      value: "BREACHED"
    }, {
      label: "PAUSED",
      value: "PAUSED"
    }];
    this.entityTypeOptions = [{
      label: "All Entity Types",
      value: ""
    }, {
      label: "CASE",
      value: "CASE"
    }, {
      label: "TASK",
      value: "TASK"
    }, {
      label: "INQUIRY",
      value: "INQUIRY"
    }, {
      label: "TICKET",
      value: "TICKET"
    }, {
      label: "INCIDENT",
      value: "INCIDENT"
    }];
  }
  setupAutoRefresh() {
    merge(of(null), interval(this.POLLING_INTERVAL_MS)).pipe(switchMap(() => this.autoRefreshEnabled ? this.loadReportData() : of(null)), takeUntil(this.destroy$)).subscribe();
  }
  loadReportData() {
    const filter = this.buildReportFilter();
    this.loading = true;
    this.error = null;
    this.cdr.markForCheck();
    switch (this.activeTabIndex) {
      case 0:
        return this.loadOverviewReport(filter);
      case 1:
        return this.loadPerformanceReport(filter);
      case 2:
        return this.loadTrendsReport(filter);
      case 3:
        return this.loadComplianceReport(filter);
      default:
        return this.loadOverviewReport(filter);
    }
  }
  loadOverviewReport(filter) {
    return this.slaTrackerService.getOverviewReport(filter).pipe(tap((data) => {
      this.overviewData = data;
      this.statusDistributionChartData = data.statusDistribution;
      this.priorityDistributionChartData = data.priorityDistribution;
      this.lastUpdated = /* @__PURE__ */ new Date();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load overview report. Please try again.";
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$));
  }
  loadPerformanceReport(filter) {
    return this.slaTrackerService.getPerformanceReport(filter).pipe(tap((data) => {
      this.performanceData = data;
      this.preparePerformanceChartData(data);
      this.lastUpdated = /* @__PURE__ */ new Date();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load performance report. Please try again.";
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$));
  }
  loadTrendsReport(filter) {
    return this.slaTrackerService.getTrendsReport(filter).pipe(tap((data) => {
      this.trendsData = data;
      this.prepareTrendsChartData(data);
      this.lastUpdated = /* @__PURE__ */ new Date();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load trends report. Please try again.";
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$));
  }
  loadComplianceReport(filter) {
    return this.slaTrackerService.getComplianceReport(filter).pipe(tap((data) => {
      this.complianceData = data;
      this.lastUpdated = /* @__PURE__ */ new Date();
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.error = "Failed to load compliance report. Please try again.";
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$));
  }
  buildReportFilter() {
    const v = this.filterForm.getRawValue();
    return {
      dateRange: this.getDateRange(),
      slaTypes: v.slaType ? [v.slaType] : [],
      priorities: v.priority ? [v.priority] : [],
      statuses: v.status ? [v.status] : [],
      entityTypes: v.entityType ? [v.entityType] : []
    };
  }
  getDateRange() {
    const v = this.filterForm.getRawValue();
    const preset = v.dateRange;
    const now = /* @__PURE__ */ new Date();
    let startDate;
    let endDate = now;
    switch (preset) {
      case DateRangePreset.TODAY:
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case DateRangePreset.LAST_7_DAYS:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
        break;
      case DateRangePreset.LAST_30_DAYS:
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
        break;
      case DateRangePreset.LAST_90_DAYS:
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1e3);
        break;
      case DateRangePreset.CUSTOM:
        startDate = v.startDate ? new Date(v.startDate) : new Date(now.getTime() - this.DEFAULT_DATE_RANGE_DAYS * 24 * 60 * 60 * 1e3);
        endDate = v.endDate ? new Date(v.endDate) : now;
        break;
      default:
        startDate = new Date(now.getTime() - this.DEFAULT_DATE_RANGE_DAYS * 24 * 60 * 60 * 1e3);
    }
    return {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      preset
    };
  }
  preparePerformanceChartData(data) {
    this.performanceOverTimeChartData = [{
      name: "Met",
      series: data.performanceOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.metCount
      }))
    }, {
      name: "Breached",
      series: data.performanceOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.breachedCount
      }))
    }, {
      name: "At Risk",
      series: data.performanceOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.atRiskCount
      }))
    }];
  }
  prepareTrendsChartData(data) {
    this.trendsOverTimeChartData = [{
      name: "Met",
      series: data.trendsOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.metCount
      }))
    }, {
      name: "Breached",
      series: data.trendsOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.breachedCount
      }))
    }, {
      name: "At Risk",
      series: data.trendsOverTime.map((d) => ({
        name: new Date(d.date),
        value: d.atRiskCount
      }))
    }];
  }
  onTabChange(event) {
    this.activeTabIndex = event.index;
    this.loadReportData().subscribe();
  }
  onFilterChange() {
    this.loadReportData().subscribe();
  }
  clearFilters() {
    this.filterForm.reset({
      dateRange: DateRangePreset.LAST_30_DAYS,
      startDate: "",
      endDate: "",
      slaType: "",
      priority: "",
      status: "",
      entityType: ""
    }, {
      emitEvent: false
    });
    this.loadReportData().subscribe();
  }
  isCustomDateRange() {
    return this.filterForm.get("dateRange")?.value === DateRangePreset.CUSTOM;
  }
  toggleAutoRefresh() {
    this.autoRefreshEnabled = !this.autoRefreshEnabled;
    if (this.autoRefreshEnabled) this.loadReportData().subscribe();
    this.cdr.markForCheck();
  }
  refresh() {
    this.loadReportData().subscribe();
  }
  exportToExcel() {
    try {
      const reportName = this.getActiveReportName();
      const data = this.getActiveReportData();
      if (!data || data.length === 0) {
        this.toastr.warning("No data available to export", "Warning");
        return;
      }
      this.exportService.exportToExcel(data, `${reportName}_${this.getTimestamp()}`, {
        sheetName: reportName,
        title: `SLA ${reportName} Report`,
        subtitle: this.getFilterSummary()
      });
      this.toastr.success("Report exported to Excel successfully", "Exported");
    } catch {
      this.toastr.error("Failed to export report. Please try again.", "Export Error");
    }
  }
  exportToCsv() {
    try {
      const reportName = this.getActiveReportName();
      const data = this.getActiveReportData();
      if (!data || data.length === 0) {
        this.toastr.warning("No data available to export", "Warning");
        return;
      }
      this.exportService.exportToCsv(data, `${reportName}_${this.getTimestamp()}`);
      this.toastr.success("Report exported to CSV successfully", "Exported");
    } catch {
      this.toastr.error("Failed to export report. Please try again.", "Export Error");
    }
  }
  exportToPdf() {
    try {
      const reportName = this.getActiveReportName();
      const data = this.getActiveReportData();
      if (!data || data.length === 0) {
        this.toastr.warning("No data available to export", "Warning");
        return;
      }
      this.exportService.exportToPdf(data, `${reportName}_${this.getTimestamp()}`, {
        title: `SLA ${reportName} Report`,
        subtitle: this.getFilterSummary(),
        orientation: "landscape"
      });
      this.toastr.success("Report exported to PDF successfully", "Exported");
    } catch {
      this.toastr.error("Failed to export report. Please try again.", "Export Error");
    }
  }
  getActiveReportName() {
    switch (this.activeTabIndex) {
      case 0:
        return "Overview";
      case 1:
        return "Performance";
      case 2:
        return "Trends";
      case 3:
        return "Compliance";
      default:
        return "Report";
    }
  }
  getActiveReportData() {
    switch (this.activeTabIndex) {
      case 0:
        return this.overviewData?.recentBreaches || [];
      case 1:
        return this.performanceData?.slaTypePerformance || [];
      case 2:
        return this.trendsData?.comparisons || [];
      case 3:
        return this.complianceData?.complianceBySlaType || [];
      default:
        return [];
    }
  }
  getFilterSummary() {
    const dr = this.getDateRange();
    return `Date Range: ${new Date(dr.startDate).toLocaleDateString()} \u2013 ${new Date(dr.endDate).toLocaleDateString()}`;
  }
  getTimestamp() {
    return (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, -5);
  }
  formatPercentage(value) {
    return `${value.toFixed(2)}%`;
  }
  formatDuration(minutes) {
    if (minutes < 60) return `${minutes}m`;
    if (minutes < 1440) {
      const h2 = Math.floor(minutes / 60);
      const m = minutes % 60;
      return m > 0 ? `${h2}h ${m}m` : `${h2}h`;
    }
    const d = Math.floor(minutes / 1440);
    const h = Math.floor(minutes % 1440 / 60);
    return h > 0 ? `${d}d ${h}h` : `${d}d`;
  }
  getTrendIcon(trend) {
    switch (trend) {
      case "UP":
        return "mdi mdi-trending-up";
      case "DOWN":
        return "mdi mdi-trending-down";
      case "STABLE":
        return "mdi mdi-trending-neutral";
      default:
        return "mdi mdi-trending-neutral";
    }
  }
  getTrendColor(trend, isPositive) {
    if (trend === "STABLE") return "trend--stable";
    if (isPositive) return trend === "UP" ? "trend--up" : "trend--down";
    else return trend === "UP" ? "trend--down" : "trend--up";
  }
  static \u0275fac = function SlaReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaReportsComponent)(\u0275\u0275directiveInject(SlaTrackerService), \u0275\u0275directiveInject(ExportService), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaReportsComponent,
    selectors: [["app-sla-reports"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 26,
    vars: 16,
    consts: [[1, "sla-reports-page", "ace-list-page"], [1, "sla-reports-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "reports-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "sla-reports-page__autorefresh", "form-check", "form-switch", "mb-0"], ["type", "checkbox", 1, "form-check-input", 3, "change", "checked"], [1, "form-check-label"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "mdi mdi-refresh", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Excel", "btnIcon", "mdi mdi-microsoft-excel", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "CSV", "btnIcon", "mdi mdi-file-delimited-outline", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "PDF", "btnIcon", "mdi mdi-file-pdf-box", 3, "btnClick", "disabled", "buttonCustomStyle"], [1, "last-updated-bar"], [1, "section-container", "metrics-section"], [1, "metrics-grid"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["variant", "error", "title", "Failed to Load Report", "actionLabel", "Retry", 3, "description"], [3, "activeIndex"], [1, "mdi", "mdi-clock-outline"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-format-list-bulleted"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-met"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-sub"], [1, "metric-card", "metric-breached"], [1, "mdi", "mdi-close-circle-outline"], [1, "metric-card", "metric-at-risk"], [1, "mdi", "mdi-alert-outline"], [1, "metric-card", "metric-avg-time"], [1, "mdi", "mdi-clock-fast"], [1, "metric-card", "metric-skeleton"], [1, "section-title"], [1, "mdi", "mdi-tune", "me-1"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], [1, "filter-field"], ["inputLabel", "Date Range", "inputType", "dropdown", "parentFormControl", "dateRange", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "SLA Type", "inputType", "dropdown", "parentFormControl", "slaType", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Priority", "inputType", "dropdown", "parentFormControl", "priority", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Status", "inputType", "dropdown", "parentFormControl", "status", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Entity Type", "inputType", "dropdown", "parentFormControl", "entityType", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-off-outline"], ["inputLabel", "Start Date", "inputType", "date", "parentFormControl", "startDate", 3, "inputChange", "hasLabel", "parentFormGroup"], ["inputLabel", "End Date", "inputType", "date", "parentFormControl", "endDate", 3, "inputChange", "hasLabel", "parentFormGroup"], ["variant", "error", "title", "Failed to Load Report", "actionLabel", "Retry", 3, "action", "description"], [3, "activeIndexChange", "onChange", "activeIndex"], ["header", "Overview", "leftIcon", "mdi mdi-chart-pie"], [3, "type", "rows"], ["header", "Performance", "leftIcon", "mdi mdi-chart-line"], ["header", "Trends", "leftIcon", "mdi mdi-chart-bar"], ["header", "Compliance", "leftIcon", "mdi mdi-shield-check-outline"], [1, "section-container", "mb-3"], [1, "section-content", "charts-row"], [1, "chart-card"], [1, "chart-title"], [3, "results", "scheme", "legend", "labels", "doughnut", "arcWidth", "gradient", "animations"], ["xAxisLabel", "Priority", "yAxisLabel", "Count", 3, "results", "scheme", "legend", "xAxis", "yAxis", "showXAxisLabel", "showYAxisLabel", "gradient", "animations"], [1, "section-container"], [1, "section-content", "p-0"], ["tblToolbar", "", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "paginator"], [1, "section-content"], ["xAxisLabel", "Date", "yAxisLabel", "Count", 3, "results", "scheme", "legend", "showXAxisLabel", "showYAxisLabel", "xAxis", "yAxis", "autoScale", "timeline", "animations"], ["tblToolbar", "", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], [1, "comparisons-grid"], [1, "comparison-card"], [1, "comparison-label"], [1, "comparison-values"], [1, "current-value"], [1, "trend-indicator", 3, "ngClass"], [1, "previous-value"], [1, "section-container", "compliance-score-card", "mb-3"], [1, "compliance-score-inner"], [1, "score-label"], [1, "score-value"], [1, "compliance-tables-row", "mb-3"], [1, "section-content", "escalation-metrics"], [1, "escalation-metric"], [1, "esc-label"], [1, "esc-value"]],
    template: function SlaReportsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "SLA Reports & Analytics");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
        \u0275\u0275listener("click", function SlaReportsComponent_Template_button_click_6_listener() {
          return ctx.showFilters = !ctx.showFilters;
        });
        \u0275\u0275element(7, "i", 6);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Filters");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "label", 7)(11, "input", 8);
        \u0275\u0275listener("change", function SlaReportsComponent_Template_input_change_11_listener() {
          return ctx.toggleAutoRefresh();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "span", 9);
        \u0275\u0275text(13, "Auto-refresh");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "app-button", 10);
        \u0275\u0275listener("btnClick", function SlaReportsComponent_Template_app_button_btnClick_14_listener() {
          return ctx.refresh();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "app-button", 11);
        \u0275\u0275listener("btnClick", function SlaReportsComponent_Template_app_button_btnClick_15_listener() {
          return ctx.exportToExcel();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "app-button", 12);
        \u0275\u0275listener("btnClick", function SlaReportsComponent_Template_app_button_btnClick_16_listener() {
          return ctx.exportToCsv();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "app-button", 13);
        \u0275\u0275listener("btnClick", function SlaReportsComponent_Template_app_button_btnClick_17_listener() {
          return ctx.exportToPdf();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(18, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(19, SlaReportsComponent_Conditional_19_Template, 4, 4, "div", 14);
        \u0275\u0275elementStart(20, "div", 15);
        \u0275\u0275template(21, SlaReportsComponent_Conditional_21_Template, 47, 8, "div", 16)(22, SlaReportsComponent_Conditional_22_Template, 3, 1, "div", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275template(23, SlaReportsComponent_Conditional_23_Template, 21, 16, "div", 17)(24, SlaReportsComponent_Conditional_24_Template, 1, 1, "app-ui-empty-state", 18)(25, SlaReportsComponent_Conditional_25_Template, 13, 5, "p-tabView", 19);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", ctx.showFilters);
        \u0275\u0275advance(5);
        \u0275\u0275property("checked", ctx.autoRefreshEnabled);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.loading)("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading)("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading)("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading)("buttonCustomStyle", ctx.aceActionBtnStyle);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.lastUpdated ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.overviewData ? 21 : ctx.loading ? 22 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showFilters ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error && !ctx.loading ? 24 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.error ? 25 : -1);
      }
    },
    dependencies: [CommonModule, NgClass, DatePipe, ReactiveFormsModule, TabViewModule, TabView, TabPanel, NgxChartsModule, BarVerticalComponent, LineChartComponent, PieChartComponent, BreadcrumbComponent, Tablev2Component, InputComponent, ButtonComponent, UiLoadingComponent, UiEmptyStateComponent],
    styles: ['@charset "UTF-8";[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.sla-reports-page__autorefresh[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;padding:.25rem .75rem;background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);cursor:pointer;white-space:nowrap}.sla-reports-page__autorefresh[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--ace-text-color);cursor:pointer}.sla-reports-page[_ngcontent-%COMP%]   .last-updated-bar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;font-size:.8125rem;color:var(--label-color, #6f8199);padding:.25rem 0 .5rem}.sla-reports-page[_ngcontent-%COMP%]   .last-updated-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.sla-reports-page[_ngcontent-%COMP%]   .metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}.sla-reports-page[_ngcontent-%COMP%]   .metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-skeleton[_ngcontent-%COMP%]{border-left-color:var(--ace-card-border);height:86px;background:linear-gradient(90deg,var(--ace-card-border) 25%,var(--ace-page-bg) 50%,var(--ace-card-border) 75%);background-size:200% 100%;animation:_ngcontent-%COMP%_sla-shimmer 1.4s infinite}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#3b82f6}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#3b82f61f;color:#2563eb}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-met[_ngcontent-%COMP%]{border-left-color:#10b981}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-met[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#10b9811f;color:#059669}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-breached[_ngcontent-%COMP%]{border-left-color:#ef4444}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-breached[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-at-risk[_ngcontent-%COMP%]{border-left-color:#f59e0b}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-at-risk[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-avg-time[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-avg-time[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}@keyframes _ngcontent-%COMP%_sla-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}.sla-reports-page[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.sla-reports-page[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.sla-reports-page[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}.sla-reports-page[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;color:var(--ace-title-color);line-height:1.2}.sla-reports-page[_ngcontent-%COMP%]   .metric-sub[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-top:.1rem}.sla-reports-page[_ngcontent-%COMP%]   .charts-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}.sla-reports-page[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .chart-title[_ngcontent-%COMP%]{font-size:.9375rem;font-weight:600;color:var(--ace-title-color);margin-bottom:1rem}.sla-reports-page[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]     .ngx-charts{height:300px}.sla-reports-page[_ngcontent-%COMP%]   .section-content[_ngcontent-%COMP%]     .ngx-charts{height:340px}.sla-reports-page[_ngcontent-%COMP%]   .comparisons-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:1rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]{padding:1rem;background:var(--ace-page-bg);border-radius:calc(var(--ace-radius) - 2px);border:1px solid var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.45rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]   .current-value[_ngcontent-%COMP%]{font-size:1.375rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]   .trend-indicator[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.2rem;font-size:.8125rem;font-weight:600}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .previous-value[_ngcontent-%COMP%]{font-size:.75rem;color:var(--label-color, #6f8199)}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]{text-align:center;padding:1.5rem .5rem}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]   .score-label[_ngcontent-%COMP%]{font-size:1rem;color:var(--label-color, #6f8199);margin-bottom:.5rem}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]   .score-value[_ngcontent-%COMP%]{font-size:3rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .score--good[_ngcontent-%COMP%]{color:#10b981!important}.sla-reports-page[_ngcontent-%COMP%]   .score--warn[_ngcontent-%COMP%]{color:#f59e0b!important}.sla-reports-page[_ngcontent-%COMP%]   .score--bad[_ngcontent-%COMP%]{color:#ef4444!important}.sla-reports-page[_ngcontent-%COMP%]   .compliance-tables-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:1.25rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]{text-align:center}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]   .esc-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.35rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]   .esc-value[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .trend--up[_ngcontent-%COMP%]{color:#10b981}.sla-reports-page[_ngcontent-%COMP%]   .trend--down[_ngcontent-%COMP%]{color:#ef4444}.sla-reports-page[_ngcontent-%COMP%]   .trend--stable[_ngcontent-%COMP%]{color:var(--label-color, #6f8199)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav{background:transparent;border-bottom:1px solid var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li .p-tabview-nav-link{background:transparent;border:none;border-bottom:2px solid transparent;color:var(--label-color, #6f8199);font-weight:500;padding:.625rem 1rem;border-radius:0;transition:color .15s,border-color .15s}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li .p-tabview-nav-link:not(.p-disabled):focus{box-shadow:none}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link{color:var(--color-primary, #3333ff);border-bottom-color:var(--color-primary, #3333ff);font-weight:600}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li:not(.p-highlight):hover .p-tabview-nav-link{color:var(--ace-title-color);border-bottom-color:var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-panels{padding:1.25rem 0 0;background:transparent}@media (max-width: 1400px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@media (max-width: 1100px){.sla-reports-page[_ngcontent-%COMP%]   .charts-row[_ngcontent-%COMP%], .sla-reports-page[_ngcontent-%COMP%]   .compliance-tables-row[_ngcontent-%COMP%]{grid-template-columns:1fr}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 768px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.sla-reports-page[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]{flex-wrap:wrap;width:100%}}@media (max-width: 480px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%], .sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{grid-template-columns:1fr}}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaReportsComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-reports",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, TabViewModule, NgxChartsModule, BreadcrumbComponent, Tablev2Component, InputComponent, ButtonComponent, UiLoadingComponent, UiEmptyStateComponent, DatePipe, DecimalPipe],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="sla-reports-page ace-list-page">\r
\r
  <!-- \u2500\u2500 Page header \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  <div class="sla-reports-header ace-list-header">\r
    <div class="bread-crumbs project-font">\r
      <span class="reports-title ace-list-title">SLA Reports &amp; Analytics</span>\r
    </div>\r
    <div class="header-actions ace-list-actions">\r
\r
      <button type="button" class="ace-filter-chip" [class.active]="showFilters"\r
        (click)="showFilters = !showFilters">\r
        <i class="mdi mdi-tune"></i>\r
        <span>Filters</span>\r
      </button>\r
\r
      <!-- Auto-refresh toggle (Bootstrap form-switch, no PrimeNG) -->\r
      <label class="sla-reports-page__autorefresh form-check form-switch mb-0">\r
        <input class="form-check-input" type="checkbox"\r
          [checked]="autoRefreshEnabled"\r
          (change)="toggleAutoRefresh()">\r
        <span class="form-check-label">Auto-refresh</span>\r
      </label>\r
\r
      <app-button\r
        buttonType="button"\r
        buttonText="Refresh"\r
        btnIcon="mdi mdi-refresh"\r
        [disabled]="loading"\r
        [buttonCustomStyle]="aceActionBtnStyle"\r
        (btnClick)="refresh()">\r
      </app-button>\r
      <app-button\r
        buttonType="button"\r
        buttonText="Excel"\r
        btnIcon="mdi mdi-microsoft-excel"\r
        [disabled]="loading"\r
        [buttonCustomStyle]="aceActionBtnStyle"\r
        (btnClick)="exportToExcel()">\r
      </app-button>\r
      <app-button\r
        buttonType="button"\r
        buttonText="CSV"\r
        btnIcon="mdi mdi-file-delimited-outline"\r
        [disabled]="loading"\r
        [buttonCustomStyle]="aceActionBtnStyle"\r
        (btnClick)="exportToCsv()">\r
      </app-button>\r
      <app-button\r
        buttonType="button"\r
        buttonText="PDF"\r
        btnIcon="mdi mdi-file-pdf-box"\r
        [disabled]="loading"\r
        [buttonCustomStyle]="aceActionBtnStyle"\r
        (btnClick)="exportToPdf()">\r
      </app-button>\r
\r
      <app-breadcrumb></app-breadcrumb>\r
    </div>\r
  </div>\r
\r
  <!-- \u2500\u2500 Last-updated bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  @if (lastUpdated) {\r
  <div class="last-updated-bar">\r
    <i class="mdi mdi-clock-outline"></i>\r
    Last updated: {{ lastUpdated | date:'short' }}\r
  </div>\r
  }\r
\r
  <!-- \u2500\u2500 Metric cards \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  <div class="section-container metrics-section">\r
    @if (overviewData) {\r
    <div class="metrics-grid">\r
\r
      <div class="metric-card metric-total">\r
        <div class="metric-icon"><i class="mdi mdi-format-list-bulleted"></i></div>\r
        <div class="metric-body">\r
          <div class="metric-label">Total SLAs</div>\r
          <div class="metric-value">{{ overviewData.metrics.totalCount }}</div>\r
        </div>\r
      </div>\r
\r
      <div class="metric-card metric-met">\r
        <div class="metric-icon"><i class="mdi mdi-check-circle-outline"></i></div>\r
        <div class="metric-body">\r
          <div class="metric-label">Met</div>\r
          <div class="metric-value">{{ overviewData.metrics.metCount }}</div>\r
          <div class="metric-sub">\r
            {{ formatPercentage((overviewData.metrics.metCount / overviewData.metrics.totalCount) * 100) }}\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="metric-card metric-breached">\r
        <div class="metric-icon"><i class="mdi mdi-close-circle-outline"></i></div>\r
        <div class="metric-body">\r
          <div class="metric-label">Breached</div>\r
          <div class="metric-value">{{ overviewData.metrics.breachedCount }}</div>\r
          <div class="metric-sub">\r
            {{ formatPercentage((overviewData.metrics.breachedCount / overviewData.metrics.totalCount) * 100) }}\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="metric-card metric-at-risk">\r
        <div class="metric-icon"><i class="mdi mdi-alert-outline"></i></div>\r
        <div class="metric-body">\r
          <div class="metric-label">At Risk</div>\r
          <div class="metric-value">{{ overviewData.metrics.atRiskCount }}</div>\r
          <div class="metric-sub">\r
            {{ formatPercentage((overviewData.metrics.atRiskCount / overviewData.metrics.totalCount) * 100) }}\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="metric-card metric-avg-time">\r
        <div class="metric-icon"><i class="mdi mdi-clock-fast"></i></div>\r
        <div class="metric-body">\r
          <div class="metric-label">Avg Resolution</div>\r
          <div class="metric-value">{{ formatDuration(overviewData.metrics.averageResolutionTime) }}</div>\r
        </div>\r
      </div>\r
\r
    </div>\r
    } @else if (loading) {\r
    <div class="metrics-grid">\r
      @for (i of [1,2,3,4,5]; track i) {\r
      <div class="metric-card metric-skeleton"></div>\r
      }\r
    </div>\r
    }\r
  </div>\r
\r
  <!-- \u2500\u2500 Filter panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  @if (showFilters) {\r
  <div class="section-container ace-template-container ace-filter-section">\r
    <div class="section-title">\r
      <i class="mdi mdi-tune me-1"></i> Filters\r
    </div>\r
    <div class="section-content ace-template-container__body">\r
      <div class="ace-filter-grid">\r
\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="Date Range"\r
            inputType="dropdown"\r
            [parentFormGroup]="filterForm" parentFormControl="dateRange"\r
            [dropdownData]="dateRangePresetOptions"\r
            dropdownOptionId="value" dropdownOptionValue="label"\r
            (dropdownChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
\r
        @if (isCustomDateRange()) {\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="Start Date"\r
            inputType="date"\r
            [parentFormGroup]="filterForm" parentFormControl="startDate"\r
            (inputChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="End Date"\r
            inputType="date"\r
            [parentFormGroup]="filterForm" parentFormControl="endDate"\r
            (inputChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
        }\r
\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="SLA Type"\r
            inputType="dropdown"\r
            [parentFormGroup]="filterForm" parentFormControl="slaType"\r
            [dropdownData]="slaTypeOptions"\r
            dropdownOptionId="value" dropdownOptionValue="label"\r
            (dropdownChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="Priority"\r
            inputType="dropdown"\r
            [parentFormGroup]="filterForm" parentFormControl="priority"\r
            [dropdownData]="priorityOptions"\r
            dropdownOptionId="value" dropdownOptionValue="label"\r
            (dropdownChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="Status"\r
            inputType="dropdown"\r
            [parentFormGroup]="filterForm" parentFormControl="status"\r
            [dropdownData]="statusOptions"\r
            dropdownOptionId="value" dropdownOptionValue="label"\r
            (dropdownChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
\r
        <div class="filter-field">\r
          <app-input\r
            [hasLabel]="true" inputLabel="Entity Type"\r
            inputType="dropdown"\r
            [parentFormGroup]="filterForm" parentFormControl="entityType"\r
            [dropdownData]="entityTypeOptions"\r
            dropdownOptionId="value" dropdownOptionValue="label"\r
            (dropdownChange)="onFilterChange()">\r
          </app-input>\r
        </div>\r
\r
      </div>\r
\r
      <div class="ace-filter-actions">\r
        <button type="button" class="ace-filter-clear-btn" (click)="clearFilters()">\r
          <i class="mdi mdi-filter-off-outline"></i>\r
          Clear All Filters\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
  }\r
\r
  <!-- \u2500\u2500 Error state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  @if (error && !loading) {\r
  <app-ui-empty-state variant="error" title="Failed to Load Report" [description]="error"\r
    actionLabel="Retry" (action)="refresh()">\r
  </app-ui-empty-state>\r
  }\r
\r
  <!-- \u2500\u2500 Report tabs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
  @if (!error) {\r
  <p-tabView [(activeIndex)]="activeTabIndex" (onChange)="onTabChange($event)">\r
\r
    <!-- Overview -->\r
    <p-tabPanel header="Overview" leftIcon="mdi mdi-chart-pie">\r
      @if (!loading && overviewData) {\r
\r
      <div class="section-container mb-3">\r
        <div class="section-title">Distribution Analysis</div>\r
        <div class="section-content charts-row">\r
          <div class="chart-card">\r
            <div class="chart-title">SLA Status Distribution</div>\r
            <ngx-charts-pie-chart [results]="statusDistributionChartData" [scheme]="colorScheme"\r
              [legend]="true" [labels]="true" [doughnut]="false" [arcWidth]="0.25"\r
              [gradient]="true" [animations]="true">\r
            </ngx-charts-pie-chart>\r
          </div>\r
          <div class="chart-card">\r
            <div class="chart-title">SLAs by Priority</div>\r
            <ngx-charts-bar-vertical [results]="priorityDistributionChartData" [scheme]="colorScheme"\r
              [legend]="false" [xAxis]="true" [yAxis]="true"\r
              [showXAxisLabel]="true" [showYAxisLabel]="true"\r
              xAxisLabel="Priority" yAxisLabel="Count"\r
              [gradient]="true" [animations]="true">\r
            </ngx-charts-bar-vertical>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="section-container">\r
        <div class="section-title">Recent Breaches (Last 10)</div>\r
        <div class="section-content p-0">\r
          <app-tablev2\r
            [tblData]="overviewData.recentBreaches"\r
            [tblHeader]="breachesTableHeader"\r
            tblToolbar="" [hasAdd]="false" [canExport]="false"\r
            [canRefresh]="false" [paginator]="false">\r
          </app-tablev2>\r
        </div>\r
      </div>\r
\r
      } @else {\r
      <app-ui-loading [type]="'skeleton'" [rows]="3"></app-ui-loading>\r
      }\r
    </p-tabPanel>\r
\r
    <!-- Performance -->\r
    <p-tabPanel header="Performance" leftIcon="mdi mdi-chart-line">\r
      @if (!loading && performanceData) {\r
\r
      <div class="section-container mb-3">\r
        <div class="section-title">SLA Performance Over Time</div>\r
        <div class="section-content">\r
          <ngx-charts-line-chart [results]="performanceOverTimeChartData" [scheme]="colorScheme"\r
            [legend]="true" [showXAxisLabel]="true" [showYAxisLabel]="true"\r
            [xAxis]="true" [yAxis]="true" xAxisLabel="Date" yAxisLabel="Count"\r
            [autoScale]="true" [timeline]="true" [animations]="true">\r
          </ngx-charts-line-chart>\r
        </div>\r
      </div>\r
\r
      <div class="section-container">\r
        <div class="section-title">Performance by SLA Type</div>\r
        <div class="section-content p-0">\r
          <app-tablev2\r
            [tblData]="performanceData.slaTypePerformance"\r
            [tblHeader]="performanceTableHeader"\r
            tblToolbar="" [hasAdd]="false" [canExport]="true"\r
            [canRefresh]="false" [rows]="10">\r
          </app-tablev2>\r
        </div>\r
      </div>\r
\r
      } @else {\r
      <app-ui-loading [type]="'skeleton'" [rows]="3"></app-ui-loading>\r
      }\r
    </p-tabPanel>\r
\r
    <!-- Trends -->\r
    <p-tabPanel header="Trends" leftIcon="mdi mdi-chart-bar">\r
      @if (!loading && trendsData) {\r
\r
      <div class="section-container mb-3">\r
        <div class="section-title">SLA Trends Over Time</div>\r
        <div class="section-content">\r
          <ngx-charts-line-chart [results]="trendsOverTimeChartData" [scheme]="colorScheme"\r
            [legend]="true" [showXAxisLabel]="true" [showYAxisLabel]="true"\r
            [xAxis]="true" [yAxis]="true" xAxisLabel="Date" yAxisLabel="Count"\r
            [autoScale]="true" [timeline]="true" [animations]="true">\r
          </ngx-charts-line-chart>\r
        </div>\r
      </div>\r
\r
      <div class="section-container">\r
        <div class="section-title">Period Comparison</div>\r
        <div class="section-content">\r
          <div class="comparisons-grid">\r
            @for (comparison of trendsData.comparisons; track comparison.metric) {\r
            <div class="comparison-card">\r
              <div class="comparison-label">{{ comparison.metric }}</div>\r
              <div class="comparison-values">\r
                <div class="current-value">{{ comparison.currentValue }}</div>\r
                <div class="trend-indicator" [ngClass]="getTrendColor(comparison.trend, comparison.metric === 'Met SLAs')">\r
                  <i [class]="getTrendIcon(comparison.trend)"></i>\r
                  <span>{{ formatPercentage(Math.abs(comparison.changePercentage)) }}</span>\r
                </div>\r
              </div>\r
              <div class="previous-value">Previous: {{ comparison.previousValue }}</div>\r
            </div>\r
            }\r
          </div>\r
        </div>\r
      </div>\r
\r
      } @else {\r
      <app-ui-loading [type]="'skeleton'" [rows]="3"></app-ui-loading>\r
      }\r
    </p-tabPanel>\r
\r
    <!-- Compliance -->\r
    <p-tabPanel header="Compliance" leftIcon="mdi mdi-shield-check-outline">\r
      @if (!loading && complianceData) {\r
\r
      <div class="section-container compliance-score-card mb-3">\r
        <div class="section-content">\r
          <div class="compliance-score-inner">\r
            <div class="score-label">Overall Compliance Score</div>\r
            <div class="score-value"\r
              [class.score--good]="complianceData.overallComplianceScore >= 90"\r
              [class.score--warn]="complianceData.overallComplianceScore >= 70 && complianceData.overallComplianceScore < 90"\r
              [class.score--bad]="complianceData.overallComplianceScore < 70">\r
              {{ formatPercentage(complianceData.overallComplianceScore) }}\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="compliance-tables-row mb-3">\r
        <div class="section-container">\r
          <div class="section-title">Compliance by SLA Type</div>\r
          <div class="section-content p-0">\r
            <app-tablev2\r
              [tblData]="complianceData.complianceBySlaType"\r
              [tblHeader]="complianceBySlaTypeHeader"\r
              tblToolbar="" [hasAdd]="false" [canExport]="true"\r
              [canRefresh]="false" [paginator]="false">\r
            </app-tablev2>\r
          </div>\r
        </div>\r
        <div class="section-container">\r
          <div class="section-title">Compliance by Priority</div>\r
          <div class="section-content p-0">\r
            <app-tablev2\r
              [tblData]="complianceData.complianceByPriority"\r
              [tblHeader]="complianceByPriorityHeader"\r
              tblToolbar="" [hasAdd]="false" [canExport]="true"\r
              [canRefresh]="false" [paginator]="false">\r
            </app-tablev2>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="section-container">\r
        <div class="section-title">Escalation Effectiveness</div>\r
        <div class="section-content escalation-metrics">\r
          <div class="escalation-metric">\r
            <div class="esc-label">Total Escalations</div>\r
            <div class="esc-value">{{ complianceData.escalationEffectiveness.totalEscalations }}</div>\r
          </div>\r
          <div class="escalation-metric">\r
            <div class="esc-label">Resolved After Escalation</div>\r
            <div class="esc-value">{{ complianceData.escalationEffectiveness.resolvedAfterEscalation }}</div>\r
          </div>\r
          <div class="escalation-metric">\r
            <div class="esc-label">Effectiveness Rate</div>\r
            <div class="esc-value">{{ formatPercentage(complianceData.escalationEffectiveness.effectivenessRate) }}</div>\r
          </div>\r
          <div class="escalation-metric">\r
            <div class="esc-label">Avg Resolution After Escalation</div>\r
            <div class="esc-value">{{ formatDuration(complianceData.escalationEffectiveness.averageResolutionTimeAfterEscalation) }}</div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      } @else {\r
      <app-ui-loading [type]="'skeleton'" [rows]="3"></app-ui-loading>\r
      }\r
    </p-tabPanel>\r
\r
  </p-tabView>\r
  }\r
\r
</div>\r
`,
      styles: ['@charset "UTF-8";:host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.ace-filter-chip{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip i{font-size:12px;color:var(--label-color)}.ace-filter-chip:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip:hover i{color:var(--ace-title-color)}.ace-filter-chip.active{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active i{color:var(--primary-light-1, #3333ff)}.ace-action-btn{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn i{font-size:13px}.ace-action-btn:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section{animation:aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label span{line-height:1}.ace-filter-actions{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn i{font-size:12px}.ace-filter-clear-btn:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn:disabled{opacity:.45;cursor:not-allowed}@keyframes aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip span,.ace-action-btn span{display:none}.ace-filter-grid{grid-template-columns:1fr}.ace-filter-actions{justify-content:stretch}.ace-filter-clear-btn{width:100%}}.sla-reports-page__autorefresh{display:flex;align-items:center;gap:.4rem;padding:.25rem .75rem;background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);cursor:pointer;white-space:nowrap}.sla-reports-page__autorefresh .form-check-label{font-size:.8125rem;color:var(--ace-text-color);cursor:pointer}.sla-reports-page .last-updated-bar{display:flex;align-items:center;gap:.4rem;font-size:.8125rem;color:var(--label-color, #6f8199);padding:.25rem 0 .5rem}.sla-reports-page .last-updated-bar i{font-size:.875rem}.sla-reports-page .metrics-section{padding:1rem 1.5rem}.sla-reports-page .metrics-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}.sla-reports-page .metric-card{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.sla-reports-page .metric-card.metric-skeleton{border-left-color:var(--ace-card-border);height:86px;background:linear-gradient(90deg,var(--ace-card-border) 25%,var(--ace-page-bg) 50%,var(--ace-card-border) 75%);background-size:200% 100%;animation:sla-shimmer 1.4s infinite}.sla-reports-page .metric-card.metric-total{border-left-color:#3b82f6}.sla-reports-page .metric-card.metric-total .metric-icon{background:#3b82f61f;color:#2563eb}.sla-reports-page .metric-card.metric-met{border-left-color:#10b981}.sla-reports-page .metric-card.metric-met .metric-icon{background:#10b9811f;color:#059669}.sla-reports-page .metric-card.metric-breached{border-left-color:#ef4444}.sla-reports-page .metric-card.metric-breached .metric-icon{background:#ef44441f;color:#dc2626}.sla-reports-page .metric-card.metric-at-risk{border-left-color:#f59e0b}.sla-reports-page .metric-card.metric-at-risk .metric-icon{background:#f59e0b1f;color:#d97706}.sla-reports-page .metric-card.metric-avg-time{border-left-color:#8b5cf6}.sla-reports-page .metric-card.metric-avg-time .metric-icon{background:#8b5cf61f;color:#7c3aed}@keyframes sla-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}.sla-reports-page .metric-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.sla-reports-page .metric-body{flex:1;min-width:0}.sla-reports-page .metric-label{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}.sla-reports-page .metric-value{font-size:1.75rem;font-weight:700;color:var(--ace-title-color);line-height:1.2}.sla-reports-page .metric-sub{font-size:.8125rem;color:var(--label-color, #6f8199);margin-top:.1rem}.sla-reports-page .charts-row{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}.sla-reports-page .chart-card .chart-title{font-size:.9375rem;font-weight:600;color:var(--ace-title-color);margin-bottom:1rem}.sla-reports-page .chart-card ::ng-deep .ngx-charts{height:300px}.sla-reports-page .section-content ::ng-deep .ngx-charts{height:340px}.sla-reports-page .comparisons-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:1rem}.sla-reports-page .comparison-card{padding:1rem;background:var(--ace-page-bg);border-radius:calc(var(--ace-radius) - 2px);border:1px solid var(--ace-card-border)}.sla-reports-page .comparison-card .comparison-label{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.45rem}.sla-reports-page .comparison-card .comparison-values{display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem}.sla-reports-page .comparison-card .comparison-values .current-value{font-size:1.375rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page .comparison-card .comparison-values .trend-indicator{display:flex;align-items:center;gap:.2rem;font-size:.8125rem;font-weight:600}.sla-reports-page .comparison-card .previous-value{font-size:.75rem;color:var(--label-color, #6f8199)}.sla-reports-page .compliance-score-card .compliance-score-inner{text-align:center;padding:1.5rem .5rem}.sla-reports-page .compliance-score-card .compliance-score-inner .score-label{font-size:1rem;color:var(--label-color, #6f8199);margin-bottom:.5rem}.sla-reports-page .compliance-score-card .compliance-score-inner .score-value{font-size:3rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page .score--good{color:#10b981!important}.sla-reports-page .score--warn{color:#f59e0b!important}.sla-reports-page .score--bad{color:#ef4444!important}.sla-reports-page .compliance-tables-row{display:grid;grid-template-columns:repeat(2,1fr);gap:1.25rem}.sla-reports-page .escalation-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}.sla-reports-page .escalation-metric{text-align:center}.sla-reports-page .escalation-metric .esc-label{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.35rem}.sla-reports-page .escalation-metric .esc-value{font-size:1.5rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page .trend--up{color:#10b981}.sla-reports-page .trend--down{color:#ef4444}.sla-reports-page .trend--stable{color:var(--label-color, #6f8199)}.sla-reports-page ::ng-deep .p-tabview .p-tabview-nav{background:transparent;border-bottom:1px solid var(--ace-card-border)}.sla-reports-page ::ng-deep .p-tabview .p-tabview-nav li .p-tabview-nav-link{background:transparent;border:none;border-bottom:2px solid transparent;color:var(--label-color, #6f8199);font-weight:500;padding:.625rem 1rem;border-radius:0;transition:color .15s,border-color .15s}.sla-reports-page ::ng-deep .p-tabview .p-tabview-nav li .p-tabview-nav-link:not(.p-disabled):focus{box-shadow:none}.sla-reports-page ::ng-deep .p-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link{color:var(--color-primary, #3333ff);border-bottom-color:var(--color-primary, #3333ff);font-weight:600}.sla-reports-page ::ng-deep .p-tabview .p-tabview-nav li:not(.p-highlight):hover .p-tabview-nav-link{color:var(--ace-title-color);border-bottom-color:var(--ace-card-border)}.sla-reports-page ::ng-deep .p-tabview .p-tabview-panels{padding:1.25rem 0 0;background:transparent}@media (max-width: 1400px){.sla-reports-page .metrics-grid{grid-template-columns:repeat(3,1fr)}}@media (max-width: 1100px){.sla-reports-page .charts-row,.sla-reports-page .compliance-tables-row{grid-template-columns:1fr}.sla-reports-page .escalation-metrics{grid-template-columns:repeat(2,1fr)}}@media (max-width: 768px){.sla-reports-page .metrics-grid{grid-template-columns:repeat(2,1fr)}.sla-reports-page .header-actions{flex-wrap:wrap;width:100%}}@media (max-width: 480px){.sla-reports-page .metrics-grid,.sla-reports-page .escalation-metrics{grid-template-columns:1fr}}\n']
    }]
  }], () => [{
    type: SlaTrackerService
  }, {
    type: ExportService
  }, {
    type: AceNotificationService
  }, {
    type: FormBuilder
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  SlaReportsComponent
};
