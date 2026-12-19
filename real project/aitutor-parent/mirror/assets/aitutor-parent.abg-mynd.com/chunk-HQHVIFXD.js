import "./chunk-N3WNIVRV.js";
import {
  AceTranslatePipe,
  BreadcrumbComponent,
  ChartComponent,
  CommonModule,
  MetricCardsComponent,
  NgApexchartsModule,
  NgForOf,
  Router,
  RouterModule,
  TranslationService,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";

// src/app/layouts/landing-page-layout/landing-page-layout.component.ts
function LandingPageLayoutComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37);
    \u0275\u0275listener("click", function LandingPageLayoutComponent_div_9_Template_div_click_1_listener() {
      const card_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToMetric(card_r2));
    })("keydown.enter", function LandingPageLayoutComponent_div_9_Template_div_keydown_enter_1_listener() {
      const card_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToMetric(card_r2));
    })("keydown.space", function LandingPageLayoutComponent_div_9_Template_div_keydown_space_1_listener($event) {
      const card_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.navigateToMetric(card_r2);
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275elementStart(2, "div", 38)(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 40);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 41);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 42);
    \u0275\u0275element(13, "i");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const card_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("metric-box-clickable", card_r2.route);
    \u0275\u0275attribute("role", card_r2.route ? "button" : null)("tabindex", card_r2.route ? 0 : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 11, card_r2.label));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r2.label === "Safety Status" ? \u0275\u0275pipeBind1(8, 13, card_r2.value) : card_r2.value);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 15, card_r2.description));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", card_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(card_r2.icon);
  }
}
var LandingPageLayoutComponent = class _LandingPageLayoutComponent {
  ts;
  router;
  metricCards = [
    {
      label: "Hours on Portal",
      value: "24h 15m",
      icon: "mdi mdi-clock-outline",
      color: "#FF9500",
      description: "Total Time Spent On The Platform",
      route: "/main/child-feedbacks"
    },
    {
      label: "Quizzes Taken",
      value: "38",
      icon: "mdi mdi-clipboard-check-outline",
      color: "#E91E63",
      description: "Completed Quizzes So Far",
      route: "/main/child-feedbacks"
    },
    {
      label: "Questions Asked",
      value: "126",
      icon: "mdi mdi-help-circle-outline",
      color: "#3366FF",
      description: "Questions Asked Across Sessions",
      route: "/main/child-feedbacks"
    },
    {
      label: "Safety Status",
      value: "Attention",
      icon: "mdi mdi-shield-check-outline",
      color: "#FF6B6B",
      description: "Current Learner Safety Indicator",
      route: "/main/child-reports"
    },
    {
      label: "Average Quiz Score",
      value: "87%",
      icon: "mdi mdi-chart-line-variant",
      color: "#1BC47D",
      description: "Average Performance Across Quizzes",
      route: "/main/child-feedbacks"
    }
  ];
  engagementChart = {
    series: [
      {
        name: "Engagement",
        data: [42, 51, 49, 62, 58, 66, 72]
      }
    ],
    chart: {
      type: "area",
      height: 330,
      toolbar: { show: false },
      parentHeightOffset: 0
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    yaxis: {
      title: { text: "Minutes" }
    },
    stroke: {
      curve: "smooth",
      width: 3
    },
    dataLabels: { enabled: false },
    colors: ["#33d6b3"],
    grid: {
      borderColor: "#edf0f4",
      strokeDashArray: 4
    },
    tooltip: {
      y: {
        formatter: (value) => `${value} min`
      }
    }
  };
  progressOverTimeChart = {
    series: [
      {
        name: "Score",
        data: [68, 71, 74, 78, 82, 84, 87, 89]
      }
    ],
    chart: {
      type: "line",
      height: 330,
      toolbar: { show: false },
      parentHeightOffset: 0
    },
    xaxis: {
      categories: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"]
    },
    yaxis: {
      min: 0,
      max: 100,
      title: { text: "Quiz Score (%)" }
    },
    stroke: {
      curve: "smooth",
      width: 3
    },
    markers: {
      size: 4
    },
    dataLabels: { enabled: false },
    colors: ["#4f46e5"],
    grid: {
      borderColor: "#edf0f4",
      strokeDashArray: 4
    },
    tooltip: {
      y: {
        formatter: (value) => `${value}%`
      }
    }
  };
  topicPerformanceChart = {
    series: [
      {
        name: "Performance",
        data: [92, 85, 78, 88, 81]
      }
    ],
    chart: {
      type: "bar",
      height: 330,
      toolbar: { show: false },
      parentHeightOffset: 0
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 6,
        barHeight: "48%"
      }
    },
    xaxis: {
      categories: ["Math", "Science", "English", "History", "Geography"],
      max: 100
    },
    yaxis: {
      labels: {
        maxWidth: 110
      }
    },
    colors: ["#33d6b3"],
    dataLabels: {
      enabled: true,
      formatter: (value) => `${value}%`
    },
    grid: {
      borderColor: "#edf0f4",
      strokeDashArray: 4
    },
    tooltip: {
      y: {
        formatter: (value) => `${value}%`
      }
    }
  };
  heatmapChart = {
    series: [],
    chart: {
      type: "heatmap",
      height: 520,
      toolbar: { show: false },
      parentHeightOffset: 0
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      type: "category"
    },
    colors: ["#e8f1ff", "#c6ddff", "#9fc3ff", "#6ea1ff", "#1f6fff"]
  };
  constructor(ts, router) {
    this.ts = ts;
    this.router = router;
  }
  navigateToMetric(card) {
    if (!card.route)
      return;
    void this.router.navigateByUrl(card.route);
  }
  ngOnInit() {
    this.engagementChart.series[0].name = this.ts.translate("Engagement");
    this.engagementChart.xaxis.categories = this.engagementChart.xaxis.categories.map((day) => this.ts.translate(day));
    this.engagementChart.yaxis.title.text = this.ts.translate("Minutes");
    this.progressOverTimeChart.series[0].name = this.ts.translate("Score");
    this.progressOverTimeChart.yaxis.title.text = this.ts.translate("Quiz Score (%)");
    this.topicPerformanceChart.series[0].name = this.ts.translate("Performance");
    this.topicPerformanceChart.xaxis.categories = this.topicPerformanceChart.xaxis.categories.map((topic) => this.ts.translate(topic));
    this.buildHeatmapChart();
  }
  buildHeatmapChart() {
    const dayKeys = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const slots = ["8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM"].map((slot) => this.ts.translate(slot));
    this.heatmapChart.series = dayKeys.map((dayKey) => ({
      name: this.ts.translate(dayKey),
      data: slots.map((slot, i) => ({
        x: slot,
        y: Math.max(0, 20 - i * 2 + (dayKey === "Wed" ? 4 : 0) + (dayKey === "Fri" ? -3 : 0))
      }))
    }));
  }
  trackMetricCard(index, card) {
    return `${index}-${card.label}`;
  }
  static \u0275fac = function LandingPageLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingPageLayoutComponent)(\u0275\u0275directiveInject(TranslationService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingPageLayoutComponent, selectors: [["app-landing-page-layout"]], decls: 155, vars: 126, consts: [[1, "container-fluid", "mt-2"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "row", "g-3", "dashboard-sections"], [1, "col-lg-6"], [1, "card", "chart-box"], [1, "card-body", "chart-box-body"], [1, "chart-title"], [3, "series", "chart", "xaxis", "yaxis", "stroke", "dataLabels", "colors", "grid", "tooltip"], [1, "col-lg-3"], [1, "card", "chart-box", "info-wrap"], [1, "card-body", "info-card"], [1, "info-title"], [1, "session-item"], ["aria-hidden", "true", 1, "mdi", "mdi-timer-outline", "session-icon"], [1, "label"], [1, "value"], [1, "trend", "up"], [1, "mdi", "mdi-arrow-up"], ["aria-hidden", "true", 1, "mdi", "mdi-calendar-month-outline", "session-icon"], [1, "trend", "down"], [1, "mdi", "mdi-arrow-down"], ["aria-hidden", "true", 1, "mdi", "mdi-weather-sunset-up", "session-icon"], [1, "summary-block"], [3, "series", "chart", "xaxis", "yaxis", "stroke", "dataLabels", "colors", "grid", "tooltip", "markers"], [3, "series", "chart", "xaxis", "yaxis", "plotOptions", "dataLabels", "colors", "grid", "tooltip"], [1, "card-body", "info-card", "quiz-summary-card"], [1, "progress-footer"], [1, "badge"], [1, "footer-note"], [1, "col-lg-12"], [3, "series", "chart", "dataLabels", "xaxis", "colors", "title"], [1, "metric-card-wrapper"], [1, "metric-box", 3, "click", "keydown.enter", "keydown.space"], [1, "metric-info"], [1, "metric-label"], [1, "metric-value"], [1, "metric-description"], [1, "metric-icon"]], template: function LandingPageLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 4);
      \u0275\u0275element(7, "app-breadcrumb");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5);
      \u0275\u0275template(9, LandingPageLayoutComponent_div_9_Template, 14, 17, "div", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "div", 10)(14, "h2", 11);
      \u0275\u0275text(15);
      \u0275\u0275pipe(16, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(17, "apx-chart", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(18, "div", 13)(19, "div", 14)(20, "div", 15)(21, "h3", 16);
      \u0275\u0275text(22);
      \u0275\u0275pipe(23, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 17);
      \u0275\u0275element(25, "i", 18);
      \u0275\u0275elementStart(26, "div")(27, "p", 19);
      \u0275\u0275text(28);
      \u0275\u0275pipe(29, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "p", 20);
      \u0275\u0275text(31, "42m");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "p", 21);
      \u0275\u0275element(33, "i", 22);
      \u0275\u0275text(34, " 8%");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 17);
      \u0275\u0275element(36, "i", 23);
      \u0275\u0275elementStart(37, "div")(38, "p", 19);
      \u0275\u0275text(39);
      \u0275\u0275pipe(40, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "p", 20);
      \u0275\u0275text(42, "5.2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p", 24);
      \u0275\u0275element(44, "i", 25);
      \u0275\u0275text(45, " 2%");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "div", 17);
      \u0275\u0275element(47, "i", 26);
      \u0275\u0275elementStart(48, "div")(49, "p", 19);
      \u0275\u0275text(50);
      \u0275\u0275pipe(51, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "p", 20);
      \u0275\u0275text(53, "7:00 PM");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "p", 21);
      \u0275\u0275element(55, "i", 22);
      \u0275\u0275text(56, " 11%");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(57, "div", 13)(58, "div", 14)(59, "div", 15)(60, "h3", 16);
      \u0275\u0275text(61);
      \u0275\u0275pipe(62, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "div", 27)(64, "h4");
      \u0275\u0275text(65);
      \u0275\u0275pipe(66, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "p");
      \u0275\u0275text(68);
      \u0275\u0275pipe(69, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "p");
      \u0275\u0275text(71);
      \u0275\u0275pipe(72, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "p");
      \u0275\u0275text(74);
      \u0275\u0275pipe(75, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(76, "div", 27)(77, "h4");
      \u0275\u0275text(78);
      \u0275\u0275pipe(79, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "p");
      \u0275\u0275text(81);
      \u0275\u0275pipe(82, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "p");
      \u0275\u0275text(84);
      \u0275\u0275pipe(85, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "p");
      \u0275\u0275text(87);
      \u0275\u0275pipe(88, "aceTranslate");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(89, "div", 7)(90, "div", 8)(91, "div", 9)(92, "div", 10)(93, "h2", 11);
      \u0275\u0275text(94);
      \u0275\u0275pipe(95, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(96, "apx-chart", 28);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(97, "div", 13)(98, "div", 9)(99, "div", 10)(100, "h2", 11);
      \u0275\u0275text(101);
      \u0275\u0275pipe(102, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(103, "apx-chart", 29);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(104, "div", 13)(105, "div", 14)(106, "div", 30)(107, "h3", 16);
      \u0275\u0275text(108);
      \u0275\u0275pipe(109, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "div", 27)(111, "h4");
      \u0275\u0275text(112);
      \u0275\u0275pipe(113, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "p");
      \u0275\u0275text(115);
      \u0275\u0275pipe(116, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "p");
      \u0275\u0275text(118);
      \u0275\u0275pipe(119, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 27)(121, "h4");
      \u0275\u0275text(122);
      \u0275\u0275pipe(123, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "p");
      \u0275\u0275text(125);
      \u0275\u0275pipe(126, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "p");
      \u0275\u0275text(128);
      \u0275\u0275pipe(129, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(130, "div", 27)(131, "h4");
      \u0275\u0275text(132);
      \u0275\u0275pipe(133, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(134, "p");
      \u0275\u0275text(135);
      \u0275\u0275pipe(136, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(137, "div", 31)(138, "span");
      \u0275\u0275text(139);
      \u0275\u0275pipe(140, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(141, "span", 32);
      \u0275\u0275text(142);
      \u0275\u0275pipe(143, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(144, "p", 33);
      \u0275\u0275text(145);
      \u0275\u0275pipe(146, "aceTranslate");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(147, "div", 7)(148, "div", 34)(149, "div", 9)(150, "div", 10)(151, "h2", 11);
      \u0275\u0275text(152);
      \u0275\u0275pipe(153, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(154, "apx-chart", 35);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 66, "Dashboard"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.metricCards)("ngForTrackBy", ctx.trackMetricCard);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 68, "Engagement Overview"));
      \u0275\u0275advance(2);
      \u0275\u0275property("series", ctx.engagementChart.series)("chart", ctx.engagementChart.chart)("xaxis", ctx.engagementChart.xaxis)("yaxis", ctx.engagementChart.yaxis)("stroke", ctx.engagementChart.stroke)("dataLabels", ctx.engagementChart.dataLabels)("colors", ctx.engagementChart.colors)("grid", ctx.engagementChart.grid)("tooltip", ctx.engagementChart.tooltip);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 70, "Session Breakdown"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 72, "Average Session Length"));
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 74, "Sessions Per Week"));
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 76, "Most Active Time"));
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(62, 78, "Search History Summary"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(66, 80, "Top Searches"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(69, 82, "Algebra basics"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(72, 84, "Periodic table"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(75, 86, "Essay writing tips"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(79, 88, "Interests & Recurrent Topics"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(82, 90, "Math problem-solving"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(85, 92, "Science concepts"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(88, 94, "Vocabulary building"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(95, 96, "Progress Over Time"));
      \u0275\u0275advance(2);
      \u0275\u0275property("series", ctx.progressOverTimeChart.series)("chart", ctx.progressOverTimeChart.chart)("xaxis", ctx.progressOverTimeChart.xaxis)("yaxis", ctx.progressOverTimeChart.yaxis)("stroke", ctx.progressOverTimeChart.stroke)("dataLabels", ctx.progressOverTimeChart.dataLabels)("colors", ctx.progressOverTimeChart.colors)("grid", ctx.progressOverTimeChart.grid)("tooltip", ctx.progressOverTimeChart.tooltip)("markers", ctx.progressOverTimeChart.markers);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(102, 98, "By Topic Performance"));
      \u0275\u0275advance(2);
      \u0275\u0275property("series", ctx.topicPerformanceChart.series)("chart", ctx.topicPerformanceChart.chart)("xaxis", ctx.topicPerformanceChart.xaxis)("yaxis", ctx.topicPerformanceChart.yaxis)("plotOptions", ctx.topicPerformanceChart.plotOptions)("dataLabels", ctx.topicPerformanceChart.dataLabels)("colors", ctx.topicPerformanceChart.colors)("grid", ctx.topicPerformanceChart.grid)("tooltip", ctx.topicPerformanceChart.tooltip);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(109, 100, "Quiz Summary"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(113, 102, "Strong Areas"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(116, 104, "Logical reasoning"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(119, 106, "Grammar usage"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(123, 108, "Areas for Improvement"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(126, 110, "Word problems"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(129, 112, "Map-based geography"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(133, 114, "Stable"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(136, 116, "Basic arithmetic"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(140, 118, "Progress Over Time"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(143, 120, "Improving"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(146, 122, "Steady increase in quiz outcomes this month."));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(153, 124, "Engagement Heatmap"));
      \u0275\u0275advance(2);
      \u0275\u0275property("series", ctx.heatmapChart.series)("chart", ctx.heatmapChart.chart)("dataLabels", ctx.heatmapChart.dataLabels)("xaxis", ctx.heatmapChart.xaxis)("colors", ctx.heatmapChart.colors)("title", ctx.heatmapChart.title);
    }
  }, dependencies: [NgForOf, ChartComponent, BreadcrumbComponent, AceTranslatePipe], styles: ['\n\n.container-fluid[_ngcontent-%COMP%] {\n  padding: 20px;\n  min-height: 100vh;\n}\n.metrics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  width: 100%;\n}\n.metric-card-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n.metric-box[_ngcontent-%COMP%] {\n  min-height: 120px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  padding: 0 20px;\n  border-radius: 5px;\n  background-color: #fff;\n  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);\n  border: 1px solid #eef2f7;\n}\n.metric-box-clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.metric-box-clickable[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #333fff;\n  outline-offset: 2px;\n}\n.metric-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  min-width: 0;\n}\n.metric-label[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  line-height: normal;\n  color: #222;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.metric-value[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 18px;\n  color: #333fff;\n  font-feature-settings:\n    "ss01" on,\n    "cv01" on,\n    "cv11" on;\n}\n.metric-description[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 400;\n  line-height: 14px;\n  color: #666666;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.metric-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0;\n  border-radius: 5px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #fff;\n}\n.dashboard-sections[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.chart-box[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.08);\n  border: 1px solid #eef2f7;\n  overflow: hidden;\n}\n.chart-box-body[_ngcontent-%COMP%] {\n  padding: 18px 18px 10px;\n  min-height: 400px;\n}\n.chart-title[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 600;\n  color: var(--bs-card-color);\n  margin: 0 0 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #f0f3f7;\n}\n.info-wrap[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.info-card[_ngcontent-%COMP%] {\n  min-height: 400px;\n  padding: 16px;\n}\n.quiz-summary-card[_ngcontent-%COMP%] {\n  min-height: 400px;\n}\n.info-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  line-height: normal;\n  color: var(--bs-card-color);\n  margin-bottom: 12px;\n}\n.session-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 14px;\n}\n.session-icon[_ngcontent-%COMP%] {\n  color: #4d63ff;\n  font-size: 28px;\n  margin-top: 2px;\n}\n.session-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--bs-card-color);\n  font-size: 13px;\n  font-weight: 600;\n}\n.session-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  margin: 2px 0;\n  color: var(--bs-card-color);\n  font-size: 18px;\n  font-weight: 700;\n}\n.session-item[_ngcontent-%COMP%]   .trend[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 500;\n}\n.session-item[_ngcontent-%COMP%]   .trend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 5px;\n}\n.session-item[_ngcontent-%COMP%]   .trend.up[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.session-item[_ngcontent-%COMP%]   .trend.down[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.summary-block[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.summary-block[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--bs-card-color);\n}\n.summary-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 2px;\n  font-size: 13px;\n  color: #7c8793;\n}\n.progress-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 8px;\n  margin-bottom: 3px;\n  color: var(--bs-card-color);\n  font-weight: 600;\n}\n.badge[_ngcontent-%COMP%] {\n  background: #48cd72;\n  color: #fff;\n  border-radius: 14px;\n  padding: 3px 10px;\n  font-size: 12px;\n}\n.footer-note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #7c8793;\n}\napx-chart[_ngcontent-%COMP%] {\n  display: block;\n}\n@media (max-width: 991px) {\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .chart-box-body[_ngcontent-%COMP%], \n   .info-card[_ngcontent-%COMP%], \n   .quiz-summary-card[_ngcontent-%COMP%] {\n    min-height: auto;\n  }\n}\n@media (max-width: 575px) {\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .metric-box[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n/*# sourceMappingURL=landing-page-layout.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingPageLayoutComponent, { className: "LandingPageLayoutComponent", filePath: "src/app/layouts/landing-page-layout/landing-page-layout.component.ts", lineNumber: 19 });
})();

// src/app/layouts/landing-page-layout/landing-page-layout-routing.module.ts
var routes = [
  {
    path: "",
    component: LandingPageLayoutComponent
  }
];
var LandingPageLayoutRoutingModule = class _LandingPageLayoutRoutingModule {
  static \u0275fac = function LandingPageLayoutRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingPageLayoutRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LandingPageLayoutRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/layouts/landing-page-layout/landing-page-layout.module.ts
var LandingPageLayoutModule = class _LandingPageLayoutModule {
  static \u0275fac = function LandingPageLayoutModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingPageLayoutModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LandingPageLayoutModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    MetricCardsComponent,
    NgApexchartsModule,
    LandingPageLayoutRoutingModule,
    BreadcrumbComponent
  ] });
};
export {
  LandingPageLayoutModule
};
//# sourceMappingURL=chunk-HQHVIFXD.js.map
