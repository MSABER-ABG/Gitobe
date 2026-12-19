import { a as ve } from "./chunk-QD3HALKH.js";
import { a as fe } from "./chunk-HSK2FYVO.js";
import { a as be } from "./chunk-CCLLOOEM.js";
import { I as se, Ib as Pe, J as pe, K as de, L as me, M as U, N as y, Ra as xe, _b as Me, db as Oe, eb as ye, ta as ge, ua as ue, va as he, wa as _e, xa as Ce } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { D as le, F as ce } from "./chunk-DHALEJER.js";
import { $b as d, Dc as Z, Ec as Q, Ed as re, Fa as C, Fc as q, G as Y, Ga as b, H as z, Jb as O, Kc as J, Lc as ee, M as E, Nb as p, Pb as L, Pd as oe, Rb as W, Rd as ie, Ub as f, Uc as te, Wb as K, Wc as ae, Xb as I, Yb as V, Zb as o, _b as n, da as H, dc as R, ea as M, f as G, ga as D, gc as u, ic as m, jd as ne, la as j, qb as i, r as P, rb as T, va as X, wc as c, xc as _, yc as S } from "./chunk-PUA2KXK5.js";
import { a as Re } from "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { h as De, k as $ } from "./chunk-UD2GZIDF.js";
var Se = De(Re(), 1);
var Ae = (r, g) => g.metric, Fe = () => [1, 2, 3, 4, 5];
function ke(r, g) {
  if (r & 1 && (o(0, "div", 14), d(1, "i", 20), c(2), te(3, "date"), n()), r & 2) {
    let e = m();
    i(2), S(" Last updated: ", ae(3, 1, e.lastUpdated, "short"), " ");
  }
}
function Ne(r, g) {
  if (r & 1 && (o(0, "div", 16)(1, "div", 21)(2, "div", 22), d(3, "i", 23), n(), o(4, "div", 24)(5, "div", 25), c(6, "Total SLAs"), n(), o(7, "div", 26), c(8), n()()(), o(9, "div", 27)(10, "div", 22), d(11, "i", 28), n(), o(12, "div", 24)(13, "div", 25), c(14, "Met"), n(), o(15, "div", 26), c(16), n(), o(17, "div", 29), c(18), n()()(), o(19, "div", 30)(20, "div", 22), d(21, "i", 31), n(), o(22, "div", 24)(23, "div", 25), c(24, "Breached"), n(), o(25, "div", 26), c(26), n(), o(27, "div", 29), c(28), n()()(), o(29, "div", 32)(30, "div", 22), d(31, "i", 33), n(), o(32, "div", 24)(33, "div", 25), c(34, "At Risk"), n(), o(35, "div", 26), c(36), n(), o(37, "div", 29), c(38), n()()(), o(39, "div", 34)(40, "div", 22), d(41, "i", 35), n(), o(42, "div", 24)(43, "div", 25), c(44, "Avg Resolution"), n(), o(45, "div", 26), c(46), n()()()()), r & 2) {
    let e = m();
    i(8), _(e.overviewData.metrics.totalCount), i(8), _(e.overviewData.metrics.metCount), i(2), S(" ", e.formatPercentage(e.overviewData.metrics.metCount / e.overviewData.metrics.totalCount * 100), " "), i(8), _(e.overviewData.metrics.breachedCount), i(2), S(" ", e.formatPercentage(e.overviewData.metrics.breachedCount / e.overviewData.metrics.totalCount * 100), " "), i(8), _(e.overviewData.metrics.atRiskCount), i(2), S(" ", e.formatPercentage(e.overviewData.metrics.atRiskCount / e.overviewData.metrics.totalCount * 100), " "), i(8), _(e.formatDuration(e.overviewData.metrics.averageResolutionTime));
  }
}
function Le(r, g) {
  r & 1 && d(0, "div", 36);
}
function Ie(r, g) {
  r & 1 && (o(0, "div", 16), I(1, Le, 1, 0, "div", 36, K), n()), r & 2 && (i(), V(ee(0, Fe)));
}
function Ve(r, g) {
  if (r & 1) {
    let e = R();
    o(0, "div", 41)(1, "app-input", 50), u("inputChange", function() {
      C(e);
      let a = m(2);
      return b(a.onFilterChange());
    }), n()(), o(2, "div", 41)(3, "app-input", 51), u("inputChange", function() {
      C(e);
      let a = m(2);
      return b(a.onFilterChange());
    }), n()();
  }
  if (r & 2) {
    let e = m(2);
    i(), p("hasLabel", true)("parentFormGroup", e.filterForm), i(2), p("hasLabel", true)("parentFormGroup", e.filterForm);
  }
}
function Ue(r, g) {
  if (r & 1) {
    let e = R();
    o(0, "div", 17)(1, "div", 37), d(2, "i", 38), c(3, " Filters "), n(), o(4, "div", 39)(5, "div", 40)(6, "div", 41)(7, "app-input", 42), u("dropdownChange", function() {
      C(e);
      let a = m();
      return b(a.onFilterChange());
    }), n()(), O(8, Ve, 4, 4), o(9, "div", 41)(10, "app-input", 43), u("dropdownChange", function() {
      C(e);
      let a = m();
      return b(a.onFilterChange());
    }), n()(), o(11, "div", 41)(12, "app-input", 44), u("dropdownChange", function() {
      C(e);
      let a = m();
      return b(a.onFilterChange());
    }), n()(), o(13, "div", 41)(14, "app-input", 45), u("dropdownChange", function() {
      C(e);
      let a = m();
      return b(a.onFilterChange());
    }), n()(), o(15, "div", 41)(16, "app-input", 46), u("dropdownChange", function() {
      C(e);
      let a = m();
      return b(a.onFilterChange());
    }), n()()(), o(17, "div", 47)(18, "button", 48), u("click", function() {
      C(e);
      let a = m();
      return b(a.clearFilters());
    }), d(19, "i", 49), c(20, " Clear All Filters "), n()()()();
  }
  if (r & 2) {
    let e = m();
    i(7), p("hasLabel", true)("parentFormGroup", e.filterForm)("dropdownData", e.dateRangePresetOptions), i(), f(e.isCustomDateRange() ? 8 : -1), i(2), p("hasLabel", true)("parentFormGroup", e.filterForm)("dropdownData", e.slaTypeOptions), i(2), p("hasLabel", true)("parentFormGroup", e.filterForm)("dropdownData", e.priorityOptions), i(2), p("hasLabel", true)("parentFormGroup", e.filterForm)("dropdownData", e.statusOptions), i(2), p("hasLabel", true)("parentFormGroup", e.filterForm)("dropdownData", e.entityTypeOptions);
  }
}
function Be(r, g) {
  if (r & 1) {
    let e = R();
    o(0, "app-ui-empty-state", 52), u("action", function() {
      C(e);
      let a = m();
      return b(a.refresh());
    }), n();
  }
  if (r & 2) {
    let e = m();
    p("description", e.error);
  }
}
function $e(r, g) {
  if (r & 1 && (o(0, "div", 59)(1, "div", 37), c(2, "Distribution Analysis"), n(), o(3, "div", 60)(4, "div", 61)(5, "div", 62), c(6, "SLA Status Distribution"), n(), d(7, "ngx-charts-pie-chart", 63), n(), o(8, "div", 61)(9, "div", 62), c(10, "SLAs by Priority"), n(), d(11, "ngx-charts-bar-vertical", 64), n()()(), o(12, "div", 65)(13, "div", 37), c(14, "Recent Breaches (Last 10)"), n(), o(15, "div", 66), d(16, "app-tablev2", 67), n()()), r & 2) {
    let e = m(2);
    i(7), p("results", e.statusDistributionChartData)("scheme", e.colorScheme)("legend", true)("labels", true)("doughnut", false)("arcWidth", 0.25)("gradient", true)("animations", true), i(4), p("results", e.priorityDistributionChartData)("scheme", e.colorScheme)("legend", false)("xAxis", true)("yAxis", true)("showXAxisLabel", true)("showYAxisLabel", true)("gradient", true)("animations", true), i(5), p("tblData", e.overviewData.recentBreaches)("tblHeader", e.breachesTableHeader)("hasAdd", false)("canExport", false)("canRefresh", false)("paginator", false);
  }
}
function Ge(r, g) {
  r & 1 && d(0, "app-ui-loading", 55), r & 2 && p("type", "skeleton")("rows", 3);
}
function Ye(r, g) {
  if (r & 1 && (o(0, "div", 59)(1, "div", 37), c(2, "SLA Performance Over Time"), n(), o(3, "div", 68), d(4, "ngx-charts-line-chart", 69), n()(), o(5, "div", 65)(6, "div", 37), c(7, "Performance by SLA Type"), n(), o(8, "div", 66), d(9, "app-tablev2", 70), n()()), r & 2) {
    let e = m(2);
    i(4), p("results", e.performanceOverTimeChartData)("scheme", e.colorScheme)("legend", true)("showXAxisLabel", true)("showYAxisLabel", true)("xAxis", true)("yAxis", true)("autoScale", true)("timeline", true)("animations", true), i(5), p("tblData", e.performanceData.slaTypePerformance)("tblHeader", e.performanceTableHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("rows", 10);
  }
}
function ze(r, g) {
  r & 1 && d(0, "app-ui-loading", 55), r & 2 && p("type", "skeleton")("rows", 3);
}
function He(r, g) {
  if (r & 1 && (o(0, "div", 72)(1, "div", 73), c(2), n(), o(3, "div", 74)(4, "div", 75), c(5), n(), o(6, "div", 76), d(7, "i"), o(8, "span"), c(9), n()()(), o(10, "div", 77), c(11), n()()), r & 2) {
    let e = g.$implicit, t = m(3);
    i(2), _(e.metric), i(3), _(e.currentValue), i(), p("ngClass", t.getTrendColor(e.trend, e.metric === "Met SLAs")), i(), W(t.getTrendIcon(e.trend)), i(2), _(t.formatPercentage(t.Math.abs(e.changePercentage))), i(2), S("Previous: ", e.previousValue, "");
  }
}
function je(r, g) {
  if (r & 1 && (o(0, "div", 59)(1, "div", 37), c(2, "SLA Trends Over Time"), n(), o(3, "div", 68), d(4, "ngx-charts-line-chart", 69), n()(), o(5, "div", 65)(6, "div", 37), c(7, "Period Comparison"), n(), o(8, "div", 68)(9, "div", 71), I(10, He, 12, 7, "div", 72, Ae), n()()()), r & 2) {
    let e = m(2);
    i(4), p("results", e.trendsOverTimeChartData)("scheme", e.colorScheme)("legend", true)("showXAxisLabel", true)("showYAxisLabel", true)("xAxis", true)("yAxis", true)("autoScale", true)("timeline", true)("animations", true), i(6), V(e.trendsData.comparisons);
  }
}
function Xe(r, g) {
  r & 1 && d(0, "app-ui-loading", 55), r & 2 && p("type", "skeleton")("rows", 3);
}
function We(r, g) {
  if (r & 1 && (o(0, "div", 78)(1, "div", 68)(2, "div", 79)(3, "div", 80), c(4, "Overall Compliance Score"), n(), o(5, "div", 81), c(6), n()()()(), o(7, "div", 82)(8, "div", 65)(9, "div", 37), c(10, "Compliance by SLA Type"), n(), o(11, "div", 66), d(12, "app-tablev2", 67), n()(), o(13, "div", 65)(14, "div", 37), c(15, "Compliance by Priority"), n(), o(16, "div", 66), d(17, "app-tablev2", 67), n()()(), o(18, "div", 65)(19, "div", 37), c(20, "Escalation Effectiveness"), n(), o(21, "div", 83)(22, "div", 84)(23, "div", 85), c(24, "Total Escalations"), n(), o(25, "div", 86), c(26), n()(), o(27, "div", 84)(28, "div", 85), c(29, "Resolved After Escalation"), n(), o(30, "div", 86), c(31), n()(), o(32, "div", 84)(33, "div", 85), c(34, "Effectiveness Rate"), n(), o(35, "div", 86), c(36), n()(), o(37, "div", 84)(38, "div", 85), c(39, "Avg Resolution After Escalation"), n(), o(40, "div", 86), c(41), n()()()()), r & 2) {
    let e = m(2);
    i(5), L("score--good", e.complianceData.overallComplianceScore >= 90)("score--warn", e.complianceData.overallComplianceScore >= 70 && e.complianceData.overallComplianceScore < 90)("score--bad", e.complianceData.overallComplianceScore < 70), i(), S(" ", e.formatPercentage(e.complianceData.overallComplianceScore), " "), i(6), p("tblData", e.complianceData.complianceBySlaType)("tblHeader", e.complianceBySlaTypeHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("paginator", false), i(5), p("tblData", e.complianceData.complianceByPriority)("tblHeader", e.complianceByPriorityHeader)("hasAdd", false)("canExport", true)("canRefresh", false)("paginator", false), i(9), _(e.complianceData.escalationEffectiveness.totalEscalations), i(5), _(e.complianceData.escalationEffectiveness.resolvedAfterEscalation), i(5), _(e.formatPercentage(e.complianceData.escalationEffectiveness.effectivenessRate)), i(5), _(e.formatDuration(e.complianceData.escalationEffectiveness.averageResolutionTimeAfterEscalation));
  }
}
function Ke(r, g) {
  r & 1 && d(0, "app-ui-loading", 55), r & 2 && p("type", "skeleton")("rows", 3);
}
function Ze(r, g) {
  if (r & 1) {
    let e = R();
    o(0, "p-tabView", 53), q("activeIndexChange", function(a) {
      C(e);
      let l = m();
      return Q(l.activeTabIndex, a) || (l.activeTabIndex = a), b(a);
    }), u("onChange", function(a) {
      C(e);
      let l = m();
      return b(l.onTabChange(a));
    }), o(1, "p-tabPanel", 54), O(2, $e, 17, 23)(3, Ge, 1, 2, "app-ui-loading", 55), n(), o(4, "p-tabPanel", 56), O(5, Ye, 10, 16)(6, ze, 1, 2, "app-ui-loading", 55), n(), o(7, "p-tabPanel", 57), O(8, je, 12, 10)(9, Xe, 1, 2, "app-ui-loading", 55), n(), o(10, "p-tabPanel", 58), O(11, We, 42, 23)(12, Ke, 1, 2, "app-ui-loading", 55), n()();
  }
  if (r & 2) {
    let e = m();
    Z("activeIndex", e.activeTabIndex), i(2), f(!e.loading && e.overviewData ? 2 : 3), i(3), f(!e.loading && e.performanceData ? 5 : 6), i(3), f(!e.loading && e.trendsData ? 8 : 9), i(3), f(!e.loading && e.complianceData ? 11 : 12);
  }
}
var Te = (function(r) {
  return r.OVERVIEW = "OVERVIEW", r.PERFORMANCE = "PERFORMANCE", r.TRENDS = "TRENDS", r.COMPLIANCE = "COMPLIANCE", r;
})(Te || {}), h = (function(r) {
  return r.TODAY = "TODAY", r.LAST_7_DAYS = "LAST_7_DAYS", r.LAST_30_DAYS = "LAST_30_DAYS", r.LAST_90_DAYS = "LAST_90_DAYS", r.CUSTOM = "CUSTOM", r;
})(h || {}), we = (function(r) {
  return r.EXCEL = "EXCEL", r.CSV = "CSV", r.PDF = "PDF", r;
})(we || {});
var Qe = (() => {
  class r {
    DEFAULT_SHEET_NAME = "Report";
    DEFAULT_ORIENTATION = "landscape";
    PDF_MARGIN = 10;
    PDF_FONT_SIZE = 10;
    PDF_TITLE_FONT_SIZE = 16;
    PDF_SUBTITLE_FONT_SIZE = 12;
    DATE_FORMAT_OPTIONS = { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" };
    constructor() {
    }
    exportToExcel(e, t, a) {
      try {
        let l = a?.sheetName || this.DEFAULT_SHEET_NAME, s = y.json_to_sheet(e), v = y.book_new();
        y.book_append_sheet(v, s, l), v.Props = { Title: a?.title || "SLA Report", Subject: "SLA Management Report", Author: "SLA Management System", CreatedDate: /* @__PURE__ */ new Date() };
        let x = this.ensureFileExtension(t, "xlsx");
        U(v, x), console.log(`Excel file exported successfully: ${x}`);
      } catch (l) {
        throw console.error("Error exporting to Excel:", l), new Error("Failed to export data to Excel. Please try again.");
      }
    }
    exportToCsv(e, t, a) {
      try {
        let l = y.json_to_sheet(e), s = y.sheet_to_csv(l), v = new Blob([s], { type: "text/csv;charset=utf-8;" }), x = this.ensureFileExtension(t, "csv");
        this.downloadBlob(v, x), console.log(`CSV file exported successfully: ${x}`);
      } catch (l) {
        throw console.error("Error exporting to CSV:", l), new Error("Failed to export data to CSV. Please try again.");
      }
    }
    exportToPdf(e, t, a) {
      try {
        let l = a?.orientation || this.DEFAULT_ORIENTATION, s = new me({ orientation: l, unit: "mm", format: "a4" });
        a?.title && (s.setFontSize(this.PDF_TITLE_FONT_SIZE), s.text(a.title, this.PDF_MARGIN, this.PDF_MARGIN + 10)), a?.subtitle && (s.setFontSize(this.PDF_SUBTITLE_FONT_SIZE), s.text(a.subtitle, this.PDF_MARGIN, this.PDF_MARGIN + 20));
        let v = (/* @__PURE__ */ new Date()).toLocaleString("en-US", this.DATE_FORMAT_OPTIONS);
        if (s.setFontSize(this.PDF_FONT_SIZE), s.text(`Generated: ${v}`, this.PDF_MARGIN, this.PDF_MARGIN + 30), e && e.length > 0) {
          let B = Object.keys(e[0]), A = e.map((k) => B.map((N) => k[N])), w = this.PDF_MARGIN + 40;
          s.setFontSize(this.PDF_FONT_SIZE), s.text(B.join(" | "), this.PDF_MARGIN, w), w += 10;
          let F = 30;
          A.slice(0, F).forEach((k) => {
            let N = k.map((Ee) => String(Ee || "")).join(" | ");
            s.text(N, this.PDF_MARGIN, w), w += 7;
          }), A.length > F && s.text(`... and ${A.length - F} more rows`, this.PDF_MARGIN, w);
        }
        let x = this.ensureFileExtension(t, "pdf");
        s.save(x), console.log(`PDF file exported successfully: ${x}`);
      } catch (l) {
        throw console.error("Error exporting to PDF:", l), new Error("Failed to export data to PDF. Please try again.");
      }
    }
    exportChartToImage(e, t) {
      return $(this, null, function* () {
        try {
          (yield (0, Se.default)(e, { backgroundColor: "#ffffff", scale: 2 })).toBlob((l) => {
            if (l) {
              let s = this.ensureFileExtension(t, "png");
              this.downloadBlob(l, s), console.log(`Chart image exported successfully: ${s}`);
            }
          });
        } catch (a) {
          throw console.error("Error exporting chart to image:", a), new Error("Failed to export chart as image. Please try again.");
        }
      });
    }
    exportMultiSheetExcel(e, t, a) {
      try {
        let l = y.book_new();
        e.forEach((v) => {
          let x = y.json_to_sheet(v.data);
          y.book_append_sheet(l, x, v.name);
        }), l.Props = { Title: a?.title || "SLA Report", Subject: "SLA Management Report", Author: "SLA Management System", CreatedDate: /* @__PURE__ */ new Date() };
        let s = this.ensureFileExtension(t, "xlsx");
        U(l, s), console.log(`Multi-sheet Excel file exported successfully: ${s}`);
      } catch (l) {
        throw console.error("Error exporting multi-sheet Excel:", l), new Error("Failed to export data to Excel. Please try again.");
      }
    }
    formatDataForExport(e) {
      return e.map((t) => {
        let a = {};
        return Object.keys(t).forEach((l) => {
          let s = t[l];
          s instanceof Date ? a[l] = s.toLocaleString("en-US", this.DATE_FORMAT_OPTIONS) : typeof s == "number" ? a[l] = this.formatNumber(s) : a[l] = s;
        }), a;
      });
    }
    formatNumber(e) {
      return e >= 0 && e <= 100 && e % 1 !== 0 ? e.toFixed(2) + "%" : e >= 1e3 ? e.toLocaleString("en-US") : e.toString();
    }
    ensureFileExtension(e, t) {
      let a = `.${t}`;
      return e.endsWith(a) ? e : `${e}${a}`;
    }
    downloadBlob(e, t) {
      let a = window.URL.createObjectURL(e), l = document.createElement("a");
      l.href = a, l.download = t, l.click(), window.URL.revokeObjectURL(a);
    }
    static \u0275fac = function(t) {
      return new (t || r)();
    };
    static \u0275prov = j({ token: r, factory: r.\u0275fac, providedIn: "root" });
  }
  return r;
})(), Ct = (() => {
  class r {
    slaTrackerService;
    exportService;
    toastr;
    fb;
    cdr;
    DEFAULT_DATE_RANGE_DAYS = 30;
    POLLING_INTERVAL_MS = 6e4;
    CHART_COLORS = { MET: "#10b981", BREACHED: "#ef4444", AT_RISK: "#f59e0b", IN_PROGRESS: "#3b82f6" };
    ReportType = Te;
    DateRangePreset = h;
    ExportFormat = we;
    Math = Math;
    aceActionBtnStyle = { height: "32px", border: "1px solid var(--primary-light-1, #3333ff)", background: "transparent", color: "var(--color-primary, #3333ff)", borderRadius: "999px", padding: "0 0.85rem", fontSize: "13px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", transition: "all 0.18s ease", whiteSpace: "nowrap" };
    showFilters = true;
    loading = false;
    error = null;
    autoRefreshEnabled = false;
    lastUpdated = null;
    activeTabIndex = 0;
    filterForm;
    dateRangePresetOptions = [{ label: "Today", value: h.TODAY }, { label: "Last 7 Days", value: h.LAST_7_DAYS }, { label: "Last 30 Days", value: h.LAST_30_DAYS }, { label: "Last 90 Days", value: h.LAST_90_DAYS }, { label: "Custom Range", value: h.CUSTOM }];
    slaTypeOptions = [];
    priorityOptions = [];
    statusOptions = [];
    entityTypeOptions = [];
    overviewData = null;
    performanceData = null;
    trendsData = null;
    complianceData = null;
    statusDistributionChartData = [];
    priorityDistributionChartData = [];
    performanceOverTimeChartData = [];
    trendsOverTimeChartData = [];
    colorScheme = { name: "sla", selectable: true, group: ge.Ordinal, domain: [this.CHART_COLORS.MET, this.CHART_COLORS.BREACHED, this.CHART_COLORS.AT_RISK, this.CHART_COLORS.IN_PROGRESS] };
    breachesTableHeader = [{ fieldName: "entityId", displayName: "Entity ID", actualName: "entityId", property: "entityId" }, { fieldName: "entityType", displayName: "Entity Type", actualName: "entityType", property: "entityType" }, { fieldName: "slaType", displayName: "SLA Type", actualName: "slaType", property: "slaType" }, { fieldName: "priority", displayName: "Priority", actualName: "priority", property: "priority" }, { fieldName: "targetTime", displayName: "Target Time", actualName: "targetTime", property: "targetTime" }, { fieldName: "actualTime", displayName: "Actual Time", actualName: "actualTime", property: "actualTime" }, { fieldName: "breachDuration", displayName: "Breach Duration", actualName: "breachDuration", property: "breachDuration" }];
    performanceTableHeader = [{ fieldName: "slaType", displayName: "SLA Type", actualName: "slaType", property: "slaType" }, { fieldName: "totalCount", displayName: "Total", actualName: "totalCount", property: "totalCount" }, { fieldName: "metCount", displayName: "Met", actualName: "metCount", property: "metCount" }, { fieldName: "breachedCount", displayName: "Breached", actualName: "breachedCount", property: "breachedCount" }, { fieldName: "successRate", displayName: "Success Rate", actualName: "successRate", property: "successRate" }, { fieldName: "averageResolutionTime", displayName: "Avg Time", actualName: "averageResolutionTime", property: "averageResolutionTime" }, { fieldName: "medianResolutionTime", displayName: "Median Time", actualName: "medianResolutionTime", property: "medianResolutionTime" }];
    complianceBySlaTypeHeader = [{ fieldName: "category", displayName: "SLA Type", actualName: "category", property: "category" }, { fieldName: "totalCount", displayName: "Total", actualName: "totalCount", property: "totalCount" }, { fieldName: "compliantCount", displayName: "Compliant", actualName: "compliantCount", property: "compliantCount" }, { fieldName: "complianceRate", displayName: "Compliance Rate", actualName: "complianceRate", property: "complianceRate" }];
    complianceByPriorityHeader = [{ fieldName: "category", displayName: "Priority", actualName: "category", property: "category" }, { fieldName: "totalCount", displayName: "Total", actualName: "totalCount", property: "totalCount" }, { fieldName: "compliantCount", displayName: "Compliant", actualName: "compliantCount", property: "compliantCount" }, { fieldName: "complianceRate", displayName: "Compliance Rate", actualName: "complianceRate", property: "complianceRate" }];
    destroy$ = new G();
    constructor(e, t, a, l, s) {
      this.slaTrackerService = e, this.exportService = t, this.toastr = a, this.fb = l, this.cdr = s, this.filterForm = this.fb.group({ dateRange: [h.LAST_30_DAYS], startDate: [""], endDate: [""], slaType: [""], priority: [""], status: [""], entityType: [""] });
    }
    ngOnInit() {
      this.initializeFilters(), this.loadReportData().subscribe(), this.filterForm.get("dateRange").valueChanges.pipe(M(this.destroy$)).subscribe((e) => {
        e !== h.CUSTOM && this.filterForm.patchValue({ startDate: "", endDate: "" }, { emitEvent: false }), this.cdr.markForCheck();
      }), this.setupAutoRefresh();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeFilters() {
      this.slaTypeOptions = [{ label: "All Types", value: "" }, { label: "TICKET_RESPONSE", value: "TICKET_RESPONSE" }, { label: "TICKET_RESOLUTION", value: "TICKET_RESOLUTION" }, { label: "CASE_RESOLUTION", value: "CASE_RESOLUTION" }], this.priorityOptions = [{ label: "All Priorities", value: "" }, { label: "CRITICAL", value: "CRITICAL" }, { label: "HIGH", value: "HIGH" }, { label: "MEDIUM", value: "MEDIUM" }, { label: "LOW", value: "LOW" }], this.statusOptions = [{ label: "All Statuses", value: "" }, { label: "IN_PROGRESS", value: "IN_PROGRESS" }, { label: "MET", value: "MET" }, { label: "BREACHED", value: "BREACHED" }, { label: "PAUSED", value: "PAUSED" }], this.entityTypeOptions = [{ label: "All Entity Types", value: "" }, { label: "CASE", value: "CASE" }, { label: "TASK", value: "TASK" }, { label: "INQUIRY", value: "INQUIRY" }, { label: "TICKET", value: "TICKET" }, { label: "INCIDENT", value: "INCIDENT" }];
    }
    setupAutoRefresh() {
      z(P(null), Y(this.POLLING_INTERVAL_MS)).pipe(H(() => this.autoRefreshEnabled ? this.loadReportData() : P(null)), M(this.destroy$)).subscribe();
    }
    loadReportData() {
      let e = this.buildReportFilter();
      switch (this.loading = true, this.error = null, this.cdr.markForCheck(), this.activeTabIndex) {
        case 0:
          return this.loadOverviewReport(e);
        case 1:
          return this.loadPerformanceReport(e);
        case 2:
          return this.loadTrendsReport(e);
        case 3:
          return this.loadComplianceReport(e);
        default:
          return this.loadOverviewReport(e);
      }
    }
    loadOverviewReport(e) {
      return this.slaTrackerService.getOverviewReport(e).pipe(D((t) => {
        this.overviewData = t, this.statusDistributionChartData = t.statusDistribution, this.priorityDistributionChartData = t.priorityDistribution, this.lastUpdated = /* @__PURE__ */ new Date(), this.loading = false, this.cdr.markForCheck();
      }), E(() => (this.error = "Failed to load overview report. Please try again.", this.loading = false, this.cdr.markForCheck(), P(null))), M(this.destroy$));
    }
    loadPerformanceReport(e) {
      return this.slaTrackerService.getPerformanceReport(e).pipe(D((t) => {
        this.performanceData = t, this.preparePerformanceChartData(t), this.lastUpdated = /* @__PURE__ */ new Date(), this.loading = false, this.cdr.markForCheck();
      }), E(() => (this.error = "Failed to load performance report. Please try again.", this.loading = false, this.cdr.markForCheck(), P(null))), M(this.destroy$));
    }
    loadTrendsReport(e) {
      return this.slaTrackerService.getTrendsReport(e).pipe(D((t) => {
        this.trendsData = t, this.prepareTrendsChartData(t), this.lastUpdated = /* @__PURE__ */ new Date(), this.loading = false, this.cdr.markForCheck();
      }), E(() => (this.error = "Failed to load trends report. Please try again.", this.loading = false, this.cdr.markForCheck(), P(null))), M(this.destroy$));
    }
    loadComplianceReport(e) {
      return this.slaTrackerService.getComplianceReport(e).pipe(D((t) => {
        this.complianceData = t, this.lastUpdated = /* @__PURE__ */ new Date(), this.loading = false, this.cdr.markForCheck();
      }), E(() => (this.error = "Failed to load compliance report. Please try again.", this.loading = false, this.cdr.markForCheck(), P(null))), M(this.destroy$));
    }
    buildReportFilter() {
      let e = this.filterForm.getRawValue();
      return { dateRange: this.getDateRange(), slaTypes: e.slaType ? [e.slaType] : [], priorities: e.priority ? [e.priority] : [], statuses: e.status ? [e.status] : [], entityTypes: e.entityType ? [e.entityType] : [] };
    }
    getDateRange() {
      let e = this.filterForm.getRawValue(), t = e.dateRange, a = /* @__PURE__ */ new Date(), l, s = a;
      switch (t) {
        case h.TODAY:
          l = new Date(a.getFullYear(), a.getMonth(), a.getDate());
          break;
        case h.LAST_7_DAYS:
          l = new Date(a.getTime() - 7 * 24 * 60 * 60 * 1e3);
          break;
        case h.LAST_30_DAYS:
          l = new Date(a.getTime() - 30 * 24 * 60 * 60 * 1e3);
          break;
        case h.LAST_90_DAYS:
          l = new Date(a.getTime() - 90 * 24 * 60 * 60 * 1e3);
          break;
        case h.CUSTOM:
          l = e.startDate ? new Date(e.startDate) : new Date(a.getTime() - this.DEFAULT_DATE_RANGE_DAYS * 24 * 60 * 60 * 1e3), s = e.endDate ? new Date(e.endDate) : a;
          break;
        default:
          l = new Date(a.getTime() - this.DEFAULT_DATE_RANGE_DAYS * 24 * 60 * 60 * 1e3);
      }
      return { startDate: l.toISOString(), endDate: s.toISOString(), preset: t };
    }
    preparePerformanceChartData(e) {
      this.performanceOverTimeChartData = [{ name: "Met", series: e.performanceOverTime.map((t) => ({ name: new Date(t.date), value: t.metCount })) }, { name: "Breached", series: e.performanceOverTime.map((t) => ({ name: new Date(t.date), value: t.breachedCount })) }, { name: "At Risk", series: e.performanceOverTime.map((t) => ({ name: new Date(t.date), value: t.atRiskCount })) }];
    }
    prepareTrendsChartData(e) {
      this.trendsOverTimeChartData = [{ name: "Met", series: e.trendsOverTime.map((t) => ({ name: new Date(t.date), value: t.metCount })) }, { name: "Breached", series: e.trendsOverTime.map((t) => ({ name: new Date(t.date), value: t.breachedCount })) }, { name: "At Risk", series: e.trendsOverTime.map((t) => ({ name: new Date(t.date), value: t.atRiskCount })) }];
    }
    onTabChange(e) {
      this.activeTabIndex = e.index, this.loadReportData().subscribe();
    }
    onFilterChange() {
      this.loadReportData().subscribe();
    }
    clearFilters() {
      this.filterForm.reset({ dateRange: h.LAST_30_DAYS, startDate: "", endDate: "", slaType: "", priority: "", status: "", entityType: "" }, { emitEvent: false }), this.loadReportData().subscribe();
    }
    isCustomDateRange() {
      return this.filterForm.get("dateRange")?.value === h.CUSTOM;
    }
    toggleAutoRefresh() {
      this.autoRefreshEnabled = !this.autoRefreshEnabled, this.autoRefreshEnabled && this.loadReportData().subscribe(), this.cdr.markForCheck();
    }
    refresh() {
      this.loadReportData().subscribe();
    }
    exportToExcel() {
      try {
        let e = this.getActiveReportName(), t = this.getActiveReportData();
        if (!t || t.length === 0) {
          this.toastr.warning("No data available to export", "Warning");
          return;
        }
        this.exportService.exportToExcel(t, `${e}_${this.getTimestamp()}`, { sheetName: e, title: `SLA ${e} Report`, subtitle: this.getFilterSummary() }), this.toastr.success("Report exported to Excel successfully", "Exported");
      } catch {
        this.toastr.error("Failed to export report. Please try again.", "Export Error");
      }
    }
    exportToCsv() {
      try {
        let e = this.getActiveReportName(), t = this.getActiveReportData();
        if (!t || t.length === 0) {
          this.toastr.warning("No data available to export", "Warning");
          return;
        }
        this.exportService.exportToCsv(t, `${e}_${this.getTimestamp()}`), this.toastr.success("Report exported to CSV successfully", "Exported");
      } catch {
        this.toastr.error("Failed to export report. Please try again.", "Export Error");
      }
    }
    exportToPdf() {
      try {
        let e = this.getActiveReportName(), t = this.getActiveReportData();
        if (!t || t.length === 0) {
          this.toastr.warning("No data available to export", "Warning");
          return;
        }
        this.exportService.exportToPdf(t, `${e}_${this.getTimestamp()}`, { title: `SLA ${e} Report`, subtitle: this.getFilterSummary(), orientation: "landscape" }), this.toastr.success("Report exported to PDF successfully", "Exported");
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
      let e = this.getDateRange();
      return `Date Range: ${new Date(e.startDate).toLocaleDateString()} \u2013 ${new Date(e.endDate).toLocaleDateString()}`;
    }
    getTimestamp() {
      return (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, -5);
    }
    formatPercentage(e) {
      return `${e.toFixed(2)}%`;
    }
    formatDuration(e) {
      if (e < 60) return `${e}m`;
      if (e < 1440) {
        let l = Math.floor(e / 60), s = e % 60;
        return s > 0 ? `${l}h ${s}m` : `${l}h`;
      }
      let t = Math.floor(e / 1440), a = Math.floor(e % 1440 / 60);
      return a > 0 ? `${t}d ${a}h` : `${t}d`;
    }
    getTrendIcon(e) {
      switch (e) {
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
    getTrendColor(e, t) {
      return e === "STABLE" ? "trend--stable" : t ? e === "UP" ? "trend--up" : "trend--down" : e === "UP" ? "trend--down" : "trend--up";
    }
    static \u0275fac = function(t) {
      return new (t || r)(T(be), T(Qe), T(xe), T(le), T(ne));
    };
    static \u0275cmp = X({ type: r, selectors: [["app-sla-reports"]], standalone: true, features: [J], decls: 26, vars: 16, consts: [[1, "sla-reports-page", "ace-list-page"], [1, "sla-reports-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "reports-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "sla-reports-page__autorefresh", "form-check", "form-switch", "mb-0"], ["type", "checkbox", 1, "form-check-input", 3, "change", "checked"], [1, "form-check-label"], ["buttonType", "button", "buttonText", "Refresh", "btnIcon", "mdi mdi-refresh", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Excel", "btnIcon", "mdi mdi-microsoft-excel", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "CSV", "btnIcon", "mdi mdi-file-delimited-outline", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "PDF", "btnIcon", "mdi mdi-file-pdf-box", 3, "btnClick", "disabled", "buttonCustomStyle"], [1, "last-updated-bar"], [1, "section-container", "metrics-section"], [1, "metrics-grid"], [1, "section-container", "ace-template-container", "ace-filter-section"], ["variant", "error", "title", "Failed to Load Report", "actionLabel", "Retry", 3, "description"], [3, "activeIndex"], [1, "mdi", "mdi-clock-outline"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-format-list-bulleted"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-met"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-sub"], [1, "metric-card", "metric-breached"], [1, "mdi", "mdi-close-circle-outline"], [1, "metric-card", "metric-at-risk"], [1, "mdi", "mdi-alert-outline"], [1, "metric-card", "metric-avg-time"], [1, "mdi", "mdi-clock-fast"], [1, "metric-card", "metric-skeleton"], [1, "section-title"], [1, "mdi", "mdi-tune", "me-1"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], [1, "filter-field"], ["inputLabel", "Date Range", "inputType", "dropdown", "parentFormControl", "dateRange", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "SLA Type", "inputType", "dropdown", "parentFormControl", "slaType", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Priority", "inputType", "dropdown", "parentFormControl", "priority", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Status", "inputType", "dropdown", "parentFormControl", "status", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], ["inputLabel", "Entity Type", "inputType", "dropdown", "parentFormControl", "entityType", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "dropdownChange", "hasLabel", "parentFormGroup", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-off-outline"], ["inputLabel", "Start Date", "inputType", "date", "parentFormControl", "startDate", 3, "inputChange", "hasLabel", "parentFormGroup"], ["inputLabel", "End Date", "inputType", "date", "parentFormControl", "endDate", 3, "inputChange", "hasLabel", "parentFormGroup"], ["variant", "error", "title", "Failed to Load Report", "actionLabel", "Retry", 3, "action", "description"], [3, "activeIndexChange", "onChange", "activeIndex"], ["header", "Overview", "leftIcon", "mdi mdi-chart-pie"], [3, "type", "rows"], ["header", "Performance", "leftIcon", "mdi mdi-chart-line"], ["header", "Trends", "leftIcon", "mdi mdi-chart-bar"], ["header", "Compliance", "leftIcon", "mdi mdi-shield-check-outline"], [1, "section-container", "mb-3"], [1, "section-content", "charts-row"], [1, "chart-card"], [1, "chart-title"], [3, "results", "scheme", "legend", "labels", "doughnut", "arcWidth", "gradient", "animations"], ["xAxisLabel", "Priority", "yAxisLabel", "Count", 3, "results", "scheme", "legend", "xAxis", "yAxis", "showXAxisLabel", "showYAxisLabel", "gradient", "animations"], [1, "section-container"], [1, "section-content", "p-0"], ["tblToolbar", "", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "paginator"], [1, "section-content"], ["xAxisLabel", "Date", "yAxisLabel", "Count", 3, "results", "scheme", "legend", "showXAxisLabel", "showYAxisLabel", "xAxis", "yAxis", "autoScale", "timeline", "animations"], ["tblToolbar", "", 3, "tblData", "tblHeader", "hasAdd", "canExport", "canRefresh", "rows"], [1, "comparisons-grid"], [1, "comparison-card"], [1, "comparison-label"], [1, "comparison-values"], [1, "current-value"], [1, "trend-indicator", 3, "ngClass"], [1, "previous-value"], [1, "section-container", "compliance-score-card", "mb-3"], [1, "compliance-score-inner"], [1, "score-label"], [1, "score-value"], [1, "compliance-tables-row", "mb-3"], [1, "section-content", "escalation-metrics"], [1, "escalation-metric"], [1, "esc-label"], [1, "esc-value"]], template: function(t, a) {
      t & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), c(4, "SLA Reports & Analytics"), n()(), o(5, "div", 4)(6, "button", 5), u("click", function() {
        return a.showFilters = !a.showFilters;
      }), d(7, "i", 6), o(8, "span"), c(9, "Filters"), n()(), o(10, "label", 7)(11, "input", 8), u("change", function() {
        return a.toggleAutoRefresh();
      }), n(), o(12, "span", 9), c(13, "Auto-refresh"), n()(), o(14, "app-button", 10), u("btnClick", function() {
        return a.refresh();
      }), n(), o(15, "app-button", 11), u("btnClick", function() {
        return a.exportToExcel();
      }), n(), o(16, "app-button", 12), u("btnClick", function() {
        return a.exportToCsv();
      }), n(), o(17, "app-button", 13), u("btnClick", function() {
        return a.exportToPdf();
      }), n(), d(18, "app-breadcrumb"), n()(), O(19, ke, 4, 4, "div", 14), o(20, "div", 15), O(21, Ne, 47, 8, "div", 16)(22, Ie, 3, 1, "div", 16), n(), O(23, Ue, 21, 16, "div", 17)(24, Be, 1, 1, "app-ui-empty-state", 18)(25, Ze, 13, 5, "p-tabView", 19), n()), t & 2 && (i(6), L("active", a.showFilters), i(5), p("checked", a.autoRefreshEnabled), i(3), p("disabled", a.loading)("buttonCustomStyle", a.aceActionBtnStyle), i(), p("disabled", a.loading)("buttonCustomStyle", a.aceActionBtnStyle), i(), p("disabled", a.loading)("buttonCustomStyle", a.aceActionBtnStyle), i(), p("disabled", a.loading)("buttonCustomStyle", a.aceActionBtnStyle), i(2), f(a.lastUpdated ? 19 : -1), i(2), f(a.overviewData ? 21 : a.loading ? 22 : -1), i(2), f(a.showFilters ? 23 : -1), i(), f(a.error && !a.loading ? 24 : -1), i(), f(a.error ? -1 : 25));
    }, dependencies: [ie, re, oe, ce, de, pe, se, Ce, ue, he, _e, Oe, Me, Pe, ye, fe, ve], styles: ['@charset "UTF-8";[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.sla-reports-page__autorefresh[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;padding:.25rem .75rem;background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);cursor:pointer;white-space:nowrap}.sla-reports-page__autorefresh[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--ace-text-color);cursor:pointer}.sla-reports-page[_ngcontent-%COMP%]   .last-updated-bar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;font-size:.8125rem;color:var(--label-color, #6f8199);padding:.25rem 0 .5rem}.sla-reports-page[_ngcontent-%COMP%]   .last-updated-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.sla-reports-page[_ngcontent-%COMP%]   .metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5rem;align-items:center}.sla-reports-page[_ngcontent-%COMP%]   .metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-skeleton[_ngcontent-%COMP%]{border-left-color:var(--ace-card-border);height:86px;background:linear-gradient(90deg,var(--ace-card-border) 25%,var(--ace-page-bg) 50%,var(--ace-card-border) 75%);background-size:200% 100%;animation:_ngcontent-%COMP%_sla-shimmer 1.4s infinite}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#3b82f6}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#3b82f61f;color:#2563eb}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-met[_ngcontent-%COMP%]{border-left-color:#10b981}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-met[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#10b9811f;color:#059669}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-breached[_ngcontent-%COMP%]{border-left-color:#ef4444}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-breached[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#ef44441f;color:#dc2626}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-at-risk[_ngcontent-%COMP%]{border-left-color:#f59e0b}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-at-risk[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#f59e0b1f;color:#d97706}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-avg-time[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.sla-reports-page[_ngcontent-%COMP%]   .metric-card.metric-avg-time[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}@keyframes _ngcontent-%COMP%_sla-shimmer{0%{background-position:200% 0}to{background-position:-200% 0}}.sla-reports-page[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.sla-reports-page[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.sla-reports-page[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}.sla-reports-page[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;color:var(--ace-title-color);line-height:1.2}.sla-reports-page[_ngcontent-%COMP%]   .metric-sub[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-top:.1rem}.sla-reports-page[_ngcontent-%COMP%]   .charts-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}.sla-reports-page[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .chart-title[_ngcontent-%COMP%]{font-size:.9375rem;font-weight:600;color:var(--ace-title-color);margin-bottom:1rem}.sla-reports-page[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]     .ngx-charts{height:300px}.sla-reports-page[_ngcontent-%COMP%]   .section-content[_ngcontent-%COMP%]     .ngx-charts{height:340px}.sla-reports-page[_ngcontent-%COMP%]   .comparisons-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:1rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]{padding:1rem;background:var(--ace-page-bg);border-radius:calc(var(--ace-radius) - 2px);border:1px solid var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.45rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]   .current-value[_ngcontent-%COMP%]{font-size:1.375rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .comparison-values[_ngcontent-%COMP%]   .trend-indicator[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.2rem;font-size:.8125rem;font-weight:600}.sla-reports-page[_ngcontent-%COMP%]   .comparison-card[_ngcontent-%COMP%]   .previous-value[_ngcontent-%COMP%]{font-size:.75rem;color:var(--label-color, #6f8199)}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]{text-align:center;padding:1.5rem .5rem}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]   .score-label[_ngcontent-%COMP%]{font-size:1rem;color:var(--label-color, #6f8199);margin-bottom:.5rem}.sla-reports-page[_ngcontent-%COMP%]   .compliance-score-card[_ngcontent-%COMP%]   .compliance-score-inner[_ngcontent-%COMP%]   .score-value[_ngcontent-%COMP%]{font-size:3rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .score--good[_ngcontent-%COMP%]{color:#10b981!important}.sla-reports-page[_ngcontent-%COMP%]   .score--warn[_ngcontent-%COMP%]{color:#f59e0b!important}.sla-reports-page[_ngcontent-%COMP%]   .score--bad[_ngcontent-%COMP%]{color:#ef4444!important}.sla-reports-page[_ngcontent-%COMP%]   .compliance-tables-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:1.25rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]{text-align:center}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]   .esc-label[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--label-color, #6f8199);margin-bottom:.35rem}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metric[_ngcontent-%COMP%]   .esc-value[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:700;color:var(--ace-title-color)}.sla-reports-page[_ngcontent-%COMP%]   .trend--up[_ngcontent-%COMP%]{color:#10b981}.sla-reports-page[_ngcontent-%COMP%]   .trend--down[_ngcontent-%COMP%]{color:#ef4444}.sla-reports-page[_ngcontent-%COMP%]   .trend--stable[_ngcontent-%COMP%]{color:var(--label-color, #6f8199)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav{background:transparent;border-bottom:1px solid var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li .p-tabview-nav-link{background:transparent;border:none;border-bottom:2px solid transparent;color:var(--label-color, #6f8199);font-weight:500;padding:.625rem 1rem;border-radius:0;transition:color .15s,border-color .15s}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li .p-tabview-nav-link:not(.p-disabled):focus{box-shadow:none}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link{color:var(--color-primary, #3333ff);border-bottom-color:var(--color-primary, #3333ff);font-weight:600}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-nav li:not(.p-highlight):hover .p-tabview-nav-link{color:var(--ace-title-color);border-bottom-color:var(--ace-card-border)}.sla-reports-page[_ngcontent-%COMP%]     .p-tabview .p-tabview-panels{padding:1.25rem 0 0;background:transparent}@media (max-width: 1400px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}@media (max-width: 1100px){.sla-reports-page[_ngcontent-%COMP%]   .charts-row[_ngcontent-%COMP%], .sla-reports-page[_ngcontent-%COMP%]   .compliance-tables-row[_ngcontent-%COMP%]{grid-template-columns:1fr}.sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 768px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}.sla-reports-page[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]{flex-wrap:wrap;width:100%}}@media (max-width: 480px){.sla-reports-page[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%], .sla-reports-page[_ngcontent-%COMP%]   .escalation-metrics[_ngcontent-%COMP%]{grid-template-columns:1fr}}'], changeDetection: 0 });
  }
  return r;
})();
export { Ct as SlaReportsComponent };
