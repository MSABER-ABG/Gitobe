import { b as le } from "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as ce } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as m } from "./chunk-PTT3WOP2.js";
import { $a as oe, A as re, Qc as L, Rc as A, db as I, kf as se } from "./chunk-5S4GQOVQ.js";
import { i as ie, l as z } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as y, D as W, Fa as T, Fd as te, Ga as k, Gd as ae, Jb as C, Lc as B, M as G, Ma as q, Mb as X, Mc as j, Nb as p, Ob as J, Pb as Q, Rb as Y, Rd as ne, Uc as b, Vc as f, Yd as D, Zb as d, _b as c, ae as w, dc as Z, gc as ee, ic as u, la as P, ma as _, qa as S, qb as l, r as V, ra as v, v as H, va as K, wa as O, wc as h, x as g, xc as M, yc as x } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { k as N } from "./chunk-UD2GZIDF.js";
var R = class a {
  constructor(e) {
    this.http = e;
  }
  getLearnerCounts() {
    return this.http.get(`${m.baseUrl}${m.dashboard.learnerCounts}`).pipe(g((e) => this.requireData(e, "learner counts")));
  }
  getInstructorCounts() {
    return this.http.get(`${m.baseUrl}${m.dashboard.instructorCounts}`).pipe(g((e) => this.requireData(e, "instructor counts")));
  }
  getCompanyCounts() {
    return this.http.get(`${m.baseUrl}${m.dashboard.companyCounts}`).pipe(g((e) => this.requireData(e, "company counts")));
  }
  getCourseCounts() {
    return this.http.get(`${m.baseUrl}${m.dashboard.courseCounts}`).pipe(g((e) => this.requireData(e, "course counts")));
  }
  getLearnersPerSchool() {
    return this.http.get(`${m.baseUrl}${m.dashboard.learnersPerSchool}`).pipe(g((e) => this.requireData(e, "learners per school")));
  }
  getChatDashboard() {
    return this.http.get(`${m.baseUrl}${m.dashboard.chatDashboard}`).pipe(g((e) => this.requireData(e, "chat dashboard")));
  }
  requireData(e, t) {
    if (e?.data == null) throw new Error(`Dashboard ${t} unavailable`);
    return e.data;
  }
  static \u0275fac = function(t) {
    return new (t || a)(S(w));
  };
  static \u0275prov = P({ token: a, factory: a.\u0275fac, providedIn: "root" });
};
var U = class a2 {
  constructor(e) {
    this.http = e;
  }
  baseUrl = m.topicsApiBaseUrl;
  getTrendingTopics(e, t) {
    let n = new D().set("days", String(e)).set("limit", String(t));
    return this.http.get(`${this.baseUrl}/topics`, { params: n });
  }
  getTopicGeoBreakdown(e, t) {
    let n = new D().set("days", String(t));
    return this.http.get(`${this.baseUrl}/topics/${encodeURIComponent(e)}/geo`, { params: n });
  }
  getTopicChannels(e, t) {
    let n = new D().set("days", String(t));
    return this.http.get(`${this.baseUrl}/topics/${encodeURIComponent(e)}/channels`, { params: n });
  }
  static \u0275fac = function(t) {
    return new (t || a2)(S(w));
  };
  static \u0275prov = P({ token: a2, factory: a2.\u0275fac, providedIn: "root" });
};
var he = (a6) => ({ label: a6 }), ue = (a6) => [a6], de = () => ({ width: "100%", height: "520px" });
function be(a6, e) {
  if (a6 & 1 && (d(0, "div", 23), h(1), c()), a6 & 2) {
    let t = u();
    l(), x(" ", t.errorMessage, `
`);
  }
}
function fe(a6, e) {
  if (a6 & 1 && (d(0, "div", 24), h(1), c()), a6 & 2) {
    let t = u();
    l(), x(" ", t.successMessage, `
`);
  }
}
function ge(a6, e) {
  a6 & 1 && (d(0, "span", 33), h(1), b(2, "aceTranslate"), c()), a6 & 2 && (l(), x(" ", f(2, 1, "Data unavailable"), " "));
}
function ve(a6, e) {
  if (a6 & 1) {
    let t = Z();
    d(0, "div", 25)(1, "div", 26), ee("click", function() {
      let o = T(t).$implicit, s = u();
      return k(s.navigateToMetric(o));
    })("keydown.enter", function() {
      let o = T(t).$implicit, s = u();
      return k(s.navigateToMetric(o));
    })("keydown.space", function(o) {
      let s = T(t).$implicit;
      return u().navigateToMetric(s), k(o.preventDefault());
    }), d(2, "div", 27)(3, "span", 28), h(4), c(), d(5, "span", 29), h(6), c(), C(7, ge, 3, 3, "span", 30), d(8, "span", 31), h(9), c()(), d(10, "div", 32), y(11, "i"), c()()();
  }
  if (a6 & 2) {
    let t = e.$implicit;
    l(), Q("metric-box-clickable", t.route)("metric-box-unavailable", t.unavailable), X("role", t.route ? "button" : null)("tabindex", t.route ? 0 : null), l(3), M(t.label), l(2), M(t.value), l(), p("ngIf", t.unavailable), l(2), M(t.description), l(), J("background-color", t.color), l(), Y(t.icon);
  }
}
function Ce(a6, e) {
  a6 & 1 && (d(0, "div", 34), h(1), b(2, "aceTranslate"), c()), a6 & 2 && (l(), x(" ", f(2, 1, "Data unavailable. Refresh the dashboard to retry."), " "));
}
function ye(a6, e) {
  if (a6 & 1 && y(0, "app-charts", 35), a6 & 2) {
    let t = u();
    p("chartOptions", t.aiTrendsOptions)("chartCustomStyle", B(2, de));
  }
}
function xe(a6, e) {
  a6 & 1 && (d(0, "div", 34), h(1), b(2, "aceTranslate"), c()), a6 & 2 && (l(), x(" ", f(2, 1, "Data unavailable. Refresh the dashboard to retry."), " "));
}
function Me(a6, e) {
  if (a6 & 1 && y(0, "app-charts", 35), a6 & 2) {
    let t = u();
    p("chartOptions", t.performanceResultsOptions)("chartCustomStyle", B(2, de));
  }
}
function Pe(a6, e) {
  a6 & 1 && (d(0, "div", 34), h(1), b(2, "aceTranslate"), c()), a6 & 2 && (l(), x(" ", f(2, 1, "Data unavailable. Refresh the dashboard to retry."), " "));
}
function _e(a6, e) {
  if (a6 & 1 && y(0, "app-apex-chart", 36), a6 & 2) {
    let t = u();
    p("series", t.sentimentSeries)("labels", t.sentimentLabels)("colors", t.sentimentColors)("height", 440)("chartConfig", t.sentimentConfig);
  }
}
function Se(a6, e) {
  a6 & 1 && (d(0, "div", 34), h(1), b(2, "aceTranslate"), c()), a6 & 2 && (l(), x(" ", f(2, 1, "Data unavailable. Refresh the dashboard to retry."), " "));
}
function Oe(a6, e) {
  if (a6 & 1 && y(0, "app-apex-chart", 36), a6 & 2) {
    let t = u();
    p("series", t.schoolSeries)("labels", t.schoolLabels)("colors", t.schoolColors)("height", 440)("chartConfig", t.schoolConfig);
  }
}
var E = class a3 {
  destroyRef = v(q);
  svc = v(R);
  trendingTopicsService = v(U);
  translationService = v(oe);
  router = v(ie);
  pageRefreshService = v(ce);
  systemFeaturesStore = v(le);
  errorMessage = "";
  successMessage = "";
  metricCards = [];
  aiTrendsOptions = {};
  performanceResultsOptions = {};
  heatmapOptions = {};
  heatmapSeries = [];
  sentimentSeries = [0, 0];
  sentimentLabels = ["Likes", "Dislikes"];
  sentimentColors = ["#1BC47D", "#e74c3c"];
  sentimentConfig = {};
  schoolSeries = [];
  schoolLabels = [];
  schoolColors = ["#1f6fff", "#33d6b3", "#f39c12", "#e74c3c", "#4b2ca3", "#8e2f5e", "#2ecc71", "#FF9500"];
  schoolConfig = {};
  learnersPerSchoolUnavailable = false;
  aiDashboardUnavailable = false;
  topTopicsSeries = [];
  topTopicsCategories = [];
  topTopicsCustom = {};
  topicsActivitySeries = [];
  topicsActivityCategories = [];
  topicsActivityCustom = {};
  ngOnInit() {
    this.buildHeatmapChart(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("landing-page").pipe(re(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.refresh(), this.fetchTopicsCharts();
  }
  fetchTopicsCharts() {
    return N(this, null, function* () {
      try {
        let t = ((yield H(this.trendingTopicsService.getTrendingTopics(7, 50)))?.topics ?? []).filter((i) => Array.isArray(i.trendingDates) && i.trendingDates.length > 0), n = [...t].sort((i, r) => r.count - i.count).slice(0, 10);
        this.topTopicsCategories = n.map((i) => i.topic), this.topTopicsSeries = [{ name: this.translationService.translate("Count"), data: n.map((i) => i.count) }];
        let o = {};
        for (let i of t) for (let r of i.trendingDates ?? []) r?.date && (o[r.date] = (o[r.date] || 0) + (r.count || 0));
        let s = Object.keys(o).sort();
        this.topicsActivityCategories = s, this.topicsActivitySeries = [{ name: this.translationService.translate("Total"), data: s.map((i) => o[i]) }], this.topTopicsCustom = { chart: { toolbar: { show: true, tools: { download: true } } }, plotOptions: { bar: { borderRadius: 6, columnWidth: "50%" } }, dataLabels: { enabled: false }, xaxis: { labels: { rotate: -25, style: { fontSize: "11px" } } }, yaxis: { labels: { formatter: (i) => Math.round(i).toString() } } }, this.topicsActivityCustom = { chart: { toolbar: { show: true, tools: { download: true, selection: true, zoom: true, zoomin: true, zoomout: true, pan: true, reset: true } } }, stroke: { curve: "smooth", width: 3 }, fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.05, stops: [0, 80, 100] } }, xaxis: { labels: { rotate: -45, rotateAlways: false, style: { fontSize: "11px" } } }, yaxis: { labels: { formatter: (i) => Math.round(i).toString() } }, tooltip: { x: { format: "dd MMM yyyy" } } };
      } catch (e) {
        console.error("Failed to fetch topics charts:", e);
      }
    });
  }
  refresh() {
    this.errorMessage = "", this.learnersPerSchoolUnavailable = false, this.aiDashboardUnavailable = false;
    let e = this.systemFeaturesStore.getCorporateModeEnabled();
    W({ learner: this.loadDashboardSection(this.svc.getLearnerCounts(), "learner counts"), instructor: this.loadDashboardSection(this.svc.getInstructorCounts(), "instructor counts"), company: e ? V({ data: null, failed: false }) : this.loadDashboardSection(this.svc.getCompanyCounts(), "company counts"), course: this.loadDashboardSection(this.svc.getCourseCounts(), "course counts"), learnersPerSchool: this.loadDashboardSection(this.svc.getLearnersPerSchool(), "learners per school"), chat: this.loadDashboardSection(this.svc.getChatDashboard(), "chat dashboard") }).subscribe({ next: ({ learner: t, instructor: n, company: o, course: s, learnersPerSchool: i, chat: r }) => {
      this.buildMetricCards(t, n, o, s, r), this.aiDashboardUnavailable = r.failed, r.data ? (this.buildAiTrendsChart(r.data), this.buildMessageActivityChart(r.data.charts.hourlyByDayOfWeek ?? []), this.buildSentimentChart(r.data.metrics.totalUpVotes ?? 0, r.data.metrics.totalDownVotes ?? 0)) : this.clearAiDashboardCharts(), this.learnersPerSchoolUnavailable = i.failed, this.buildLearnersPerSchoolChart(i.data ?? []);
    }, error: (t) => {
      console.error("Failed to load dashboard data", t), this.errorMessage = this.translationService.translate("Failed to load dashboard data");
    } });
  }
  loadDashboardSection(e, t) {
    return e.pipe(g((n) => ({ data: n, failed: false })), G((n) => (console.error(`Failed to load dashboard ${t}`, n), V({ data: null, failed: true }))));
  }
  navigateToMetric(e) {
    e.route && this.router.navigateByUrl(e.route);
  }
  buildMetricCards(e, t, n, o, s) {
    let i = s.data?.metrics.averageResponseTime ?? null, r = this.translationService.translate("Unavailable. Refresh the dashboard to retry.");
    this.metricCards = [{ label: this.translationService.translate("Total Guardians"), value: this.formatMetricValue(e.data?.totalGuardians, e.failed), icon: "mdi mdi-account-multiple", color: "#FF9500", description: e.failed ? r : this.translationService.translate("Total Registered Guardians"), route: "/main/guardian-management/guardians", unavailable: e.failed }, { label: this.translationService.translate("Attendance"), value: "87%", icon: "mdi mdi-calendar-check-outline", color: "#E91E63", description: this.translationService.translate("Current Learner Attendance Rate") }, { label: this.translationService.translate("Total Instructors"), value: this.formatMetricValue(t.data?.totalInstructors, t.failed), icon: "mdi mdi-account-tie", color: "#3366FF", description: t.failed ? r : this.translationService.translate("Registered Instructors In The Platform"), route: "/main/instructor-management/instructors", unavailable: t.failed }, ...this.systemFeaturesStore.getCorporateModeEnabled() ? [] : [{ label: this.translationService.translate("Total Companies"), value: this.formatMetricValue(n.data?.totalCompanies, n.failed), icon: "mdi mdi-office-building", color: "#FF6B6B", description: n.failed ? r : this.translationService.translate("Companies Using The System"), route: "/main/company-management/company-list", unavailable: n.failed }], { label: this.translationService.translate("Average AI Response Time"), value: s.failed || i == null ? "-" : `${i} ${this.translationService.translate("seconds")}`, icon: "mdi mdi-clock-outline", color: "#A855F7", description: s.failed ? r : this.translationService.translate("Average AI Answer Generation Time"), unavailable: s.failed }, { label: this.translationService.translate("Total Learners"), value: this.formatMetricValue(e.data?.totalLearners, e.failed), icon: "mdi mdi-school", color: "#1BC47D", description: e.failed ? r : this.translationService.translate("Total Enrolled Learners"), route: "/main/learner-management/learners", unavailable: e.failed }, { label: this.translationService.translate("Total Courses"), value: this.formatMetricValue(o.data?.totalCourses, o.failed), icon: "mdi mdi-book-multiple", color: "#FFD93D", description: o.failed ? r : this.translationService.translate("Courses Currently Available"), route: "/main/course-management/courses", unavailable: o.failed }, { label: this.translationService.translate("Total Classes"), value: this.formatMetricValue(o.data?.totalClasses, o.failed), icon: "mdi mdi-google-classroom", color: "#DC3545", description: o.failed ? r : this.translationService.translate("Total Classes In The Platform"), route: "/main/class-management/classes", unavailable: o.failed }, { label: this.translationService.translate("Users at Daily Limit"), value: this.formatMetricValue(s.data?.metrics.usersAtDailyLimit, s.failed), icon: "mdi mdi-account-cancel", color: "#EF4444", description: s.failed ? r : this.translationService.translate("Learners Currently Blocked By The AI Quota"), unavailable: s.failed }, { label: this.translationService.translate("AI Messages Today"), value: this.formatMetricValue(s.data?.metrics.aiMessagesToday, s.failed), icon: "mdi mdi-message-text", color: "#0EA5E9", description: s.failed ? r : this.translationService.translate("AI Messages Sent Today"), unavailable: s.failed }, { label: this.translationService.translate("Avg Messages per User"), value: this.formatMetricValue(s.data?.metrics.avgMessagesPerUser, s.failed), icon: "mdi mdi-chart-line", color: "#14B8A6", description: s.failed ? r : this.translationService.translate("Average AI Messages Per Active User Today"), unavailable: s.failed }];
  }
  formatMetricValue(e, t) {
    return t || e == null ? "-" : e.toLocaleString();
  }
  clearAiDashboardCharts() {
    this.aiTrendsOptions = { title: { text: this.translationService.translate("AI Performance Trends") }, data: [], series: [] }, this.performanceResultsOptions = { title: { text: this.translationService.translate("AI Message Activity") }, data: [], series: [] }, this.buildSentimentChart(0, 0);
  }
  buildAiTrendsChart(e) {
    let t = e.charts.feedbackTrend ?? [], n = e.charts.dailyAiMessages ?? [], o = /* @__PURE__ */ new Map();
    t.forEach((i) => {
      let r = o.get(i.date) ?? { likes: 0, dislikes: 0, messages: 0 };
      r.likes = i.upVotes ?? 0, r.dislikes = i.downVotes ?? 0, o.set(i.date, r);
    }), n.forEach((i) => {
      let r = o.get(i.date) ?? { likes: 0, dislikes: 0, messages: 0 };
      r.messages = i.value ?? 0, o.set(i.date, r);
    });
    let s = Array.from(o.entries()).sort(([i], [r]) => i.localeCompare(r)).slice(-15).map(([i, r]) => ({ date: i, likes: r.likes, dislikes: r.dislikes, messages: r.messages }));
    this.aiTrendsOptions = { theme: { palette: { fills: ["#33d6b3", "#e74c3c", "#1f6fff"], strokes: ["#33d6b3", "#e74c3c", "#1f6fff"] } }, title: { text: this.translationService.translate("AI Performance Trends") }, data: s.length > 0 ? s : [{ date: this.translationService.translate("No Data"), likes: 0, dislikes: 0, messages: 0 }], legend: { enabled: true, position: "top" }, axes: [{ type: "category", position: "bottom", label: { rotation: 45 }, title: { enabled: false } }, { type: "number", position: "left", min: 0, title: { enabled: false } }], series: [{ type: "bar", xKey: "date", yKey: "likes", yName: this.translationService.translate("Likes"), fill: "#33d6b3" }, { type: "line", xKey: "date", yKey: "dislikes", yName: this.translationService.translate("Dislikes"), stroke: "#e74c3c", marker: { fill: "#e74c3c", enabled: false } }, { type: "line", xKey: "date", yKey: "messages", yName: this.translationService.translate("Total AI Messages"), stroke: "#1f6fff", marker: { fill: "#1f6fff", enabled: false } }] };
  }
  buildMessageActivityChart(e) {
    let t = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], n = ["#1f6fff", "#33d6b3", "#f39c12", "#e74c3c", "#4b2ca3", "#8e2f5e", "#2ecc71"], o = ["12 AM", "2 AM", "4 AM", "6 AM", "8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM", "8 PM", "10 PM"], s = e.length > 0 ? e.map((i) => ({ time: i.timeSlot, Sunday: i.sunday ?? 0, Monday: i.monday ?? 0, Tuesday: i.tuesday ?? 0, Wednesday: i.wednesday ?? 0, Thursday: i.thursday ?? 0, Friday: i.friday ?? 0, Saturday: i.saturday ?? 0 })) : o.map((i) => ({ time: i, Sunday: 0, Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0, Friday: 0, Saturday: 0 }));
    this.performanceResultsOptions = { theme: { palette: { fills: n, strokes: n } }, title: { text: this.translationService.translate("AI Message Activity") }, data: s, legend: { enabled: true, position: "top" }, axes: [{ type: "category", position: "left", reverse: true, title: { enabled: false } }, { type: "number", position: "bottom", title: { enabled: false } }], series: t.map((i, r) => ({ type: "bar", direction: "horizontal", xKey: "time", yKey: i, yName: this.translationService.translate(i), stacked: true, fill: n[r] })) };
  }
  buildHeatmapChart() {
    let e = [this.translationService.translate("Mon"), this.translationService.translate("Tue"), this.translationService.translate("Wed"), this.translationService.translate("Thu"), this.translationService.translate("Fri"), this.translationService.translate("Sat"), this.translationService.translate("Sun")], t = ["8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM"], n = e.map((o) => ({ name: o, data: t.map((s, i) => ({ x: s, y: Math.max(0, 20 - i * 2 + (o === "Wed" ? 4 : 0) + (o === "Fri" ? -3 : 0)) })) }));
    this.heatmapSeries = n, this.heatmapOptions = { chart: { type: "heatmap", toolbar: { show: false } }, dataLabels: { enabled: false }, colors: ["#e8f1ff", "#c6ddff", "#9fc3ff", "#6ea1ff", "#1f6fff"], title: { text: this.translationService.translate("Peak Usage Hours"), style: { fontSize: "16px", fontWeight: 600 } }, grid: { padding: { left: 60, right: 16 } }, plotOptions: { heatmap: { distributed: false, shadeIntensity: 0.5, colorScale: { min: 0, max: 24, ranges: [{ from: 0, to: 6, color: "#e8f1ff" }, { from: 6, to: 12, color: "#c6ddff" }, { from: 12, to: 16, color: "#9fc3ff" }, { from: 16, to: 20, color: "#6ea1ff" }, { from: 20, to: 30, color: "#1f6fff" }] } } }, legend: { position: "top" }, xaxis: { type: "category", title: { text: this.translationService.translate("Time") } }, yaxis: { title: { text: this.translationService.translate("Day"), offsetX: 0 }, labels: { offsetX: 0 } }, tooltip: { y: { formatter: (o) => `${o} ${this.translationService.translate("msgs")}` } } };
  }
  buildLearnersPerSchoolChart(e) {
    let t = e.reduce((n, o) => n + (o.learnerCount ?? 0), 0);
    this.schoolSeries = e.length > 0 ? e.map((n) => n.learnerCount ?? 0) : [0], this.schoolLabels = e.length > 0 ? e.map((n) => n.schoolName) : [this.translationService.translate("No Data")], this.schoolConfig = { plotOptions: { pie: { donut: { size: "55%", labels: { show: true, name: { show: false }, value: { show: false }, total: { show: true, label: this.translationService.translate("Total"), formatter: () => t.toLocaleString() } } } } }, dataLabels: { enabled: true, formatter: (n) => `${n.toFixed(1)}%` }, legend: { position: "bottom" } };
  }
  buildSentimentChart(e, t) {
    let n = e + t;
    this.sentimentSeries = n > 0 ? [e, t] : [0, 0], this.sentimentLabels = [this.translationService.translate("Likes"), this.translationService.translate("Dislikes")], this.sentimentColors = ["#1BC47D", "#e74c3c"], this.sentimentConfig = { plotOptions: { pie: { donut: { size: "55%", labels: { show: true, total: { show: true, label: this.translationService.translate("Total"), formatter: () => n.toLocaleString() } } } } }, dataLabels: { enabled: true, formatter: (o) => `${o.toFixed(1)}%` }, legend: { position: "bottom" } };
  }
  static \u0275fac = function(t) {
    return new (t || a3)();
  };
  static \u0275cmp = K({ type: a3, selectors: [["landing-page"]], decls: 46, vars: 30, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "ace-list-page"], [1, "container-fluid", "mt-2"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "charts-section"], [1, "row", "g-3"], [1, "col-lg-6"], [1, "card", "chart-box"], [1, "card-body", "chart-box-body"], ["class", "chart-unavailable", "role", "status", 4, "ngIf"], [3, "chartOptions", "chartCustomStyle", 4, "ngIf"], [1, "card-body", "chart-box-body", "sentiment-card-body"], [1, "sentiment-title"], ["type", "donut", 3, "series", "labels", "colors", "height", "chartConfig", 4, "ngIf"], [1, "col-md-6"], ["type", "heatmap", 3, "series", "height", "chartConfig"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [1, "metric-card-wrapper"], [1, "metric-box", 3, "click", "keydown.enter", "keydown.space"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], ["class", "metric-unavailable project-font", 4, "ngIf"], [1, "metric-description", "project-font"], [1, "metric-icon"], [1, "metric-unavailable", "project-font"], ["role", "status", 1, "chart-unavailable"], [3, "chartOptions", "chartCustomStyle"], ["type", "donut", 3, "series", "labels", "colors", "height", "chartConfig"]], template: function(t, n) {
    t & 1 && (C(0, be, 2, 1, "div", 0)(1, fe, 2, 1, "div", 1), d(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), h(7), b(8, "aceTranslate"), c()(), d(9, "div", 7), y(10, "app-breadcrumb", 8), b(11, "aceTranslate"), c()(), d(12, "div", 9), C(13, ve, 12, 14, "div", 10), c(), d(14, "div", 11)(15, "div", 12)(16, "div", 13)(17, "div", 14)(18, "div", 15), C(19, Ce, 3, 3, "div", 16)(20, ye, 1, 3, "app-charts", 17), c()()(), d(21, "div", 13)(22, "div", 14)(23, "div", 15), C(24, xe, 3, 3, "div", 16)(25, Me, 1, 3, "app-charts", 17), c()()(), d(26, "div", 13)(27, "div", 14)(28, "div", 18)(29, "h5", 19), h(30), b(31, "aceTranslate"), c(), C(32, Pe, 3, 3, "div", 16)(33, _e, 1, 5, "app-apex-chart", 20), c()()(), d(34, "div", 13)(35, "div", 14)(36, "div", 18)(37, "h5", 19), h(38), b(39, "aceTranslate"), c(), C(40, Se, 3, 3, "div", 16)(41, Oe, 1, 5, "app-apex-chart", 20), c()()(), d(42, "div", 21)(43, "div", 14)(44, "div", 15), y(45, "app-apex-chart", 22), c()()()()()()()), t & 2 && (p("ngIf", n.errorMessage), l(), p("ngIf", n.successMessage), l(6), M(f(8, 18, "Dashboard")), l(3), p("items", j(28, ue, j(26, he, f(11, 20, "Dashboard")))), l(3), p("ngForOf", n.metricCards), l(6), p("ngIf", n.aiDashboardUnavailable), l(), p("ngIf", !n.aiDashboardUnavailable), l(4), p("ngIf", n.aiDashboardUnavailable), l(), p("ngIf", !n.aiDashboardUnavailable), l(5), M(f(31, 22, "Feedback Sentiment")), l(2), p("ngIf", n.aiDashboardUnavailable), l(), p("ngIf", !n.aiDashboardUnavailable), l(5), M(f(39, 24, "Learners Per School")), l(2), p("ngIf", n.learnersPerSchoolUnavailable), l(), p("ngIf", !n.learnersPerSchoolUnavailable), l(4), p("series", n.heatmapSeries)("height", 520)("chartConfig", n.heatmapOptions));
  }, dependencies: [te, ae, L, A, I, se], styles: [`

.metrics-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
}
.metric-card-wrapper[_ngcontent-%COMP%] {
  display: flex;
  min-width: 0;
}
.metric-box[_ngcontent-%COMP%] {
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 20px;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
  min-width: 0;
}
.metric-box-clickable[_ngcontent-%COMP%] {
  cursor: pointer;
}
.metric-box-clickable[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid #333fff;
  outline-offset: 2px;
}
.metric-box-unavailable[_ngcontent-%COMP%] {
  border-color: #f3c8c8;
  background: #fff8f8;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}
.metric-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
  color: #222;
  white-space: normal;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.metric-value[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: #333fff;
  font-feature-settings:
    "ss01" on,
    "cv01" on,
    "cv11" on;
}
.metric-description[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 14px;
  color: #666666;
  white-space: normal;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.metric-unavailable[_ngcontent-%COMP%] {
  width: fit-content;
  padding: 2px 8px;
  border-radius: 999px;
  background: #fff0f0;
  color: #b42318;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 16px;
}
.metric-icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 20px;
  color: #fff;
}
@media (max-width: 1399px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 991px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 575px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .metric-box[_ngcontent-%COMP%] {
    padding: 16px;
  }
}
.charts-section[_ngcontent-%COMP%] {
  margin-top: 16px;
  clear: both;
}
.chart-box[_ngcontent-%COMP%] {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.08);
  border: 1px solid #eef2f7;
  overflow: hidden;
}
.chart-box-body[_ngcontent-%COMP%] {
  padding: 18px 18px 10px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
}
.chart-box-body[_ngcontent-%COMP%]   app-charts[_ngcontent-%COMP%] {
  display: block;
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
}
[_nghost-%COMP%]     .chart-box-body .chart-container {
  position: relative;
  width: 100%;
  height: 100%;
  max-width: 100%;
  box-sizing: border-box;
}
[_nghost-%COMP%]     .chart-box-body ag-charts {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
}
[_nghost-%COMP%]     .kpi-hide-bar {
  display: none !important;
}
[_nghost-%COMP%]     app-metric-cards .progress, 
[_nghost-%COMP%]     app-metric-cards .progress-bar, 
[_nghost-%COMP%]     app-metric-cards .metric-bar, 
[_nghost-%COMP%]     app-metric-cards .bar, 
[_nghost-%COMP%]     app-metric-cards .bar-track, 
[_nghost-%COMP%]     app-metric-cards .bar-container {
  display: none !important;
}
[_nghost-%COMP%]     app-metric-cards .score, 
[_nghost-%COMP%]     app-metric-cards .metric-score, 
[_nghost-%COMP%]     app-metric-cards .score-value, 
[_nghost-%COMP%]     app-metric-cards .metric-percent, 
[_nghost-%COMP%]     app-metric-cards .percent {
  display: none !important;
}
.sentiment-card-body[_ngcontent-%COMP%] {
  align-items: center;
  min-height: 560px;
}
.sentiment-card-body[_ngcontent-%COMP%]   app-apex-chart[_ngcontent-%COMP%] {
  display: block;
  width: 100%;
  flex: 1;
}
.sentiment-title[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0;
  text-align: center;
  width: 100%;
}
.chart-subtitle[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: #666;
  text-align: center;
  margin: 0 0 12px;
  width: 100%;
}
.chart-unavailable[_ngcontent-%COMP%] {
  width: 100%;
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #b42318;
  text-align: center;
  font-weight: 700;
}
html[data-bs-theme=dark]   [_nghost-%COMP%] {
  --dashboard-surface-1: #121a2b;
  --dashboard-surface-2: #192235;
  --dashboard-surface-3: #212c43;
  --dashboard-border: #2d3954;
  --dashboard-text: #edf3ff;
  --dashboard-text-muted: #9aabc4;
  --dashboard-text-soft: #c9d5e8;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .chart-box[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .chart-box[_ngcontent-%COMP%] {
  background: var(--dashboard-surface-2);
  border-color: var(--dashboard-border);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.24);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .sentiment-title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .sentiment-title[_ngcontent-%COMP%] {
  color: var(--dashboard-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .chart-subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .chart-subtitle[_ngcontent-%COMP%] {
  color: var(--dashboard-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .chart-box-body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .chart-box-body[_ngcontent-%COMP%] {
  background: var(--dashboard-surface-2);
  color: var(--dashboard-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box-clickable[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box-clickable[_ngcontent-%COMP%]:hover {
  background: var(--dashboard-surface-3);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box-unavailable[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box-unavailable[_ngcontent-%COMP%] {
  background: #2b2024;
  border-color: #7f3434;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-unavailable[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-unavailable[_ngcontent-%COMP%] {
  background: #3b2525;
  color: #ffb4ab;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .chart-unavailable[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .chart-unavailable[_ngcontent-%COMP%] {
  color: #ffb4ab;
}`] });
};
var Te = [{ path: "", component: E, children: [] }], $ = class a4 {
  static \u0275fac = function(t) {
    return new (t || a4)();
  };
  static \u0275mod = O({ type: a4 });
  static \u0275inj = _({ imports: [z.forChild(Te), z] });
};
var pe = class a5 {
  static \u0275fac = function(t) {
    return new (t || a5)();
  };
  static \u0275mod = O({ type: a5 });
  static \u0275inj = _({ imports: [ne, $, L, A, I] });
};
export { pe as LandingPageModule };
