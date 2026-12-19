import { b as me } from "./chunk-GVDAW3S5.js";
import { a as de } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as Q } from "./chunk-PTT3WOP2.js";
import { $a as pe, A as oe, Ib as M, La as S, Lc as le, R as se, _b as _, db as A, dd as ce, kf as k } from "./chunk-5S4GQOVQ.js";
import { d as ae, l as L } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as y, Fa as B, Fd as ee, Ga as F, Gd as te, Jb as O, Ma as Y, Nb as m, Oa as q, Ob as W, Pd as ie, Rd as ne, Uc as l, Vc as c, Wc as Z, Zb as s, _b as r, ae as re, dc as z, gc as H, ic as w, jb as $, ma as D, qb as a, ra as T, rb as j, v as G, va as C, wa as R, wc as d, xc as u, yc as X, zc as J } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as b, b as x, k as V } from "./chunk-UD2GZIDF.js";
var E = class n {
  closeEvent = new q();
  id = null;
  userQuestion = "";
  serviceAnswer = "";
  reportType = "";
  comment = "";
  createdAt = null;
  closeDialog() {
    this.closeEvent.emit();
  }
  static \u0275fac = function(e) {
    return new (e || n)();
  };
  static \u0275cmp = C({ type: n, selectors: [["app-report-dialog"]], outputs: { closeEvent: "closeEvent" }, decls: 41, vars: 36, consts: [[1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-md-6"], ["inputType", "text", "modeType", "view", 3, "hasLabel", "inputLabel", "value", "disabledInput"], [1, "pre-text"]], template: function(e, i) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "h6", 2), d(3), l(4, "aceTranslate"), r()(), s(5, "div", 3)(6, "div", 4)(7, "div", 5), y(8, "app-input", 6), l(9, "aceTranslate"), r(), s(10, "div", 5), y(11, "app-input", 6), l(12, "aceTranslate"), l(13, "date"), r()()()(), s(14, "div", 0)(15, "div", 1)(16, "h6", 2), d(17), l(18, "aceTranslate"), r()(), s(19, "div", 3)(20, "div", 7), d(21), l(22, "aceTranslate"), r()()(), s(23, "div", 0)(24, "div", 1)(25, "h6", 2), d(26), l(27, "aceTranslate"), r()(), s(28, "div", 3)(29, "div", 7), d(30), l(31, "aceTranslate"), r()()(), s(32, "div", 0)(33, "div", 1)(34, "h6", 2), d(35), l(36, "aceTranslate"), r()(), s(37, "div", 3)(38, "div", 7), d(39), l(40, "aceTranslate"), r()()()), e & 2 && (a(3), u(c(4, 15, "Report Details")), a(5), m("hasLabel", true)("inputLabel", c(9, 17, "Reason"))("value", i.reportType || "-")("disabledInput", true), a(3), m("hasLabel", true)("inputLabel", c(12, 19, "Sent At"))("value", i.createdAt ? Z(13, 21, i.createdAt, "medium") : "-")("disabledInput", true), a(6), u(c(18, 24, "User Question")), a(4), u(i.userQuestion || c(22, 26, "No user question available.")), a(5), u(c(27, 28, "Service Answer")), a(4), u(i.serviceAnswer || c(31, 30, "No service answer available.")), a(5), u(c(36, 32, "Comment")), a(4), u(i.comment || c(40, 34, "No comment available.")));
  }, dependencies: [M, ie, k], styles: [`

.pre-text[_ngcontent-%COMP%] {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
  padding: 0 0 0.75rem;
}`] });
};
function we(n5, t) {
  if (n5 & 1 && (s(0, "div", 10)(1, "div", 11)(2, "div", 12)(3, "span", 13), d(4), r(), s(5, "span", 14), d(6), r(), s(7, "span", 15), d(8), r()(), y(9, "div", 16), r()()), n5 & 2) {
    let e = t.$implicit;
    a(4), u(e.label), a(2), J("", e.value, "", e.suffix || "", ""), a(2), u(e.description), a(), W("background-color", e.color), m("innerHTML", e.icon, $);
  }
}
function be(n5, t) {
  if (n5 & 1 && (s(0, "div", 8), O(1, we, 10, 7, "div", 9), r()), n5 & 2) {
    let e = w();
    a(), m("ngForOf", e.metricCards);
  }
}
function xe(n5, t) {
  if (n5 & 1) {
    let e = z();
    s(0, "app-dialog-container", 17), l(1, "aceTranslate"), l(2, "aceTranslate"), H("closeEvent", function() {
      B(e);
      let p = w();
      return F(p.closeDetailsDialog());
    }), r();
  }
  if (n5 & 2) {
    let e = w();
    m("component", e.ReportDialogComponent)("componentParams", e.detailsDialogData)("modalTitle", e.detailsDialogData != null && e.detailsDialogData.id ? c(1, 4, "Report ID:") + " " + e.detailsDialogData.id : c(2, 6, "Report"))("isFullViewModal", true);
  }
}
function De(n5, t) {
  if (n5 & 1) {
    let e = z();
    s(0, "app-tablev2", 18), H("onViewClick", function(p) {
      B(e);
      let g = w();
      return F(g.onViewMessage(p));
    }), r();
  }
  if (n5 & 2) {
    let e = w();
    m("tblData", e.reportsData)("tblHeader", e.columns);
  }
}
var Te = { VIOLENCE: "Violence & self-harm", SEXUAL: "Sexual exploitation & abuse", MINOR_PROTECTION: "Child/teen exploitation", BULLYING: "Bullying & Harassment", SPAM: "SPAM, fraud & deception", PRIVACY: "Privacy violation", PROPERTY: "Intellectual property", AGE_CONTENT: "Age inappropriate content", OTHER: "Something else" };
function K(n5) {
  return n5 ? Te[n5] ?? n5 : "";
}
var I = class n2 {
  constructor(t, e) {
    this.sanitizer = t;
    this.translationService = e;
  }
  destroyRef = T(Y);
  pageRefreshService = T(de);
  http = T(re);
  loadGrid = true;
  metricCards = [];
  icons = { report: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 16l4-8 4 5 5-6" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', flag: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="4" y1="22" x2="4" y2="15" stroke="white" stroke-width="1.5"/></svg>', clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6V12L16 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>', shield: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  columns = [{ fieldName: "id", displayName: "ID", actualName: "id", property: "id" }, { fieldName: "userQuestion", displayName: "User Question", actualName: "userQuestion", property: "userQuestion" }, { fieldName: "serviceAnswer", displayName: "Service Answer", actualName: "serviceAnswer", property: "serviceAnswer" }, { fieldName: "reportType", displayName: "Reason", actualName: "reportType", property: "reportType" }, { fieldName: "createdAtDisplay", displayName: "Sent At", actualName: "createdAtDisplay", property: "createdAtDisplay", canSort: true }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction" }];
  reportsData = [];
  pageSize = 50;
  showDetailsDialog = false;
  detailsDialogData = null;
  ReportDialogComponent = E;
  ngOnInit() {
    this.columns = this.columns.map((t) => x(b({}, t), { displayName: this.translationService.translate(t.displayName) })), this.fetchReports(), this.pageRefreshService.onMenuRefresh(["reported-messages", "user-interaction/reported-messages"]).pipe(oe(this.destroyRef)).subscribe(() => this.fetchReports());
  }
  fetchReports() {
    return V(this, null, function* () {
      try {
        let t = yield this.fetchAllReports();
        this.setReportsData(t);
      } catch (t) {
        console.error("Failed to load reports", t), this.setReportsData([]);
      }
    });
  }
  onViewMessage(t) {
    this.detailsDialogData = { id: t?.id ?? null, userQuestion: (t?.userQuestionFull ?? t?.userQuestion ?? "").toString(), serviceAnswer: (t?.serviceAnswerFull ?? t?.serviceAnswer ?? "").toString(), reportType: this.translationService.translate(K((t?.reportTypeKey ?? t?.reportType ?? "").toString())), comment: (t?.comment ?? "").toString(), createdAt: t?.createdAt ? new Date(t.createdAt) : null }, this.showDetailsDialog = true;
  }
  closeDetailsDialog() {
    this.showDetailsDialog = false, this.detailsDialogData = null;
  }
  fetchAllReports() {
    return V(this, null, function* () {
      let t = [], e = 0;
      for (; ; ) {
        let i = yield G(this.http.get(`${Q.baseUrl}${Q.reportedMessages.getReports}`, { params: { page: e, size: this.pageSize } })), p = i?.data ?? i ?? {}, g = Array.isArray(p?.content) ? p.content : [];
        if (t.push(...g), p?.last === true || g.length === 0) break;
        e += 1;
      }
      return t;
    });
  }
  setReportsData(t) {
    let e = Array.isArray(t) ? t : [];
    this.reportsData = e.map((i) => {
      let p = (i?.userQuestion ?? "").toString(), g = (i?.serviceAnswer ?? "").toString(), v = (i?.reportType ?? "").toString(), h = i?.createdAt ?? i?.created_at ?? i?.createdDate ?? null, P = i?.createdAt ? new Date(i.createdAt) : i?.created_at ? new Date(i.created_at) : i?.createdDate ? new Date(i.createdDate) : null;
      return x(b({}, i), { id: i?.id, userQuestionFull: p, serviceAnswerFull: g, userQuestion: this.truncateMessage(p, 80), serviceAnswer: this.truncateMessage(g, 80), reportTypeKey: v, reportType: this.translationService.translate(K(v)), comment: i?.comment ?? "", createdAt: P, createdAtDisplay: me(h, "-") });
    }).sort((i, p) => i.createdAt ? p.createdAt ? p.createdAt.getTime() - i.createdAt.getTime() : -1 : 1), this.buildMetricCards(this.reportsData);
  }
  truncateMessage(t, e) {
    let i = (t ?? "").toString();
    return i.length > e ? i.substring(0, e) + "..." : i;
  }
  buildMetricCards(t) {
    let e = t.length, i = /* @__PURE__ */ new Date();
    i.setHours(0, 0, 0, 0);
    let p = (o) => o.createdAt ? o.createdAt instanceof Date ? o.createdAt : new Date(o.createdAt) : o.created_at ? new Date(o.created_at) : o.createdDate ? new Date(o.createdDate) : null, g = t.filter((o) => {
      let f = p(o);
      return f && f >= i;
    }).length, v = {};
    t.forEach((o) => {
      let f = (o.reportTypeKey ?? o.reportType ?? "").toString();
      f && (v[f] = (v[f] || 0) + 1);
    });
    let h = Object.entries(v).sort((o, f) => f[1] - o[1])[0], P = h ? this.translationService.translate(K(h[0])) : "-", ge = h ? h[1] : 0, fe = Object.keys(v).length;
    this.metricCards = [{ label: "Total Reports", value: e, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.report), description: "Total Reported Messages", color: "#FF9500" }, { label: "Today's Reports", value: g, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.clock), description: "Reports Submitted Today", color: "#DC3545" }, { label: "Top Report Reason", value: ge, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.flag), description: P, color: "#3366FF" }, { label: "Distinct Reasons", value: fe, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.shield), description: "Distinct Report Reasons Used", color: "#1BC47D" }].map((o) => x(b({}, o), { label: this.translationService.translate(o.label), description: this.translationService.translate(o.description) }));
  }
  static \u0275fac = function(e) {
    return new (e || n2)(j(ae), j(pe));
  };
  static \u0275cmp = C({ type: n2, selectors: [["app-reported-messages"]], decls: 11, vars: 6, consts: [[1, "reported-messages-page", "ace-list-page"], [1, "reported-messages-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "reported-messages-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], ["class", "metrics-grid mb-3", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "tblData", "tblHeader", "onViewClick", 4, "ngIf"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblData", "tblHeader"]], template: function(e, i) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), d(4), l(5, "aceTranslate"), r()(), s(6, "div", 4), y(7, "app-breadcrumb"), r()(), O(8, be, 2, 1, "div", 5)(9, xe, 3, 8, "app-dialog-container", 6)(10, De, 1, 2, "app-tablev2", 7), r()), e & 2 && (a(4), X(" ", c(5, 4, "Reported Messages"), " "), a(4), m("ngIf", i.metricCards.length), a(), m("ngIf", i.showDetailsDialog), a(), m("ngIf", i.loadGrid));
  }, dependencies: [_, ee, te, S, A, k], styles: [`/* src/app/layouts/reported-messages/reported-messages.component.scss */
.no-wrap {
  white-space: nowrap;
}
.reported-messages-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.reported-messages-title {
  white-space: nowrap;
}
.header-actions {
  display: flex;
  align-items: center;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
}
.metric-card-wrapper {
  display: flex;
  min-width: 0;
}
.metric-box {
  min-height: 120px;
  display: flex;
  align-items: center;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
  padding: 0 20px;
  justify-content: space-between;
  width: 100%;
  min-width: 0;
}
.metric-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}
.metric-label {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
  color: #222;
  white-space: normal;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.metric-value {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: #333fff;
  font-feature-settings:
    "ss01" on,
    "cv01" on,
    "cv11" on;
}
.metric-description {
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 14px;
  color: #666666;
  white-space: normal;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.metric-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  color: white;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon svg path,
.metric-icon svg line,
.metric-icon svg polyline,
.metric-icon svg circle {
  stroke: white !important;
}
@media (max-width: 768px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 480px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }
  .metric-box {
    padding: 16px;
  }
}
:host-context(html[data-bs-theme=dark]) .metric-box {
  background: #192235;
  border-color: #2d3954;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.24);
}
:host-context(html[data-bs-theme=dark]) .metric-label {
  color: #edf3ff;
}
:host-context(html[data-bs-theme=dark]) .metric-description {
  color: #9aabc4;
}
`], encapsulation: 2 });
};
var Ce = [{ path: "", component: I }], N = class n3 {
  static \u0275fac = function(e) {
    return new (e || n3)();
  };
  static \u0275mod = R({ type: n3 });
  static \u0275inj = D({ imports: [L.forChild(Ce), L] });
};
var ue = class n4 {
  static \u0275fac = function(e) {
    return new (e || n4)();
  };
  static \u0275mod = R({ type: n4 });
  static \u0275inj = D({ imports: [N, M, _, ce, le, se, ne, S, A] });
};
export { ue as ReportedMessagesModule };
