import { a as se } from "./chunk-GVDAW3S5.js";
import { a as oe } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as U } from "./chunk-PTT3WOP2.js";
import { A as ne, Ib as D, La as y, Lc as re, R as ie, _b as k, db as w, dd as ae } from "./chunk-5S4GQOVQ.js";
import { d as te, l as V } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as m, Fa as F, Fd as Q, Ga as M, Gd as W, Jb as T, Ma as L, Nb as p, Oa as B, Ob as G, Pd as X, Rd as Z, Uc as Y, Wc as q, Zb as r, _b as a, ae as ee, dc as I, gc as N, ic as u, jb as O, ma as h, qb as l, ra as v, rb as $, v as H, va as b, wa as x, wc as d, xc as f, yc as K, zc as J } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as z, b as P, k as A } from "./chunk-UD2GZIDF.js";
var C = class i {
  closeEvent = new B();
  id = null;
  rating = null;
  ratingLabel = "";
  ratingEmoji = "";
  comment = "";
  createdAt = null;
  closeDialog() {
    this.closeEvent.emit();
  }
  static \u0275fac = function(e) {
    return new (e || i)();
  };
  static \u0275cmp = b({ type: i, selectors: [["app-user-experience-dialog"]], outputs: { closeEvent: "closeEvent" }, decls: 20, vars: 10, consts: [[1, "form-section", "mb-4"], [1, "form-section-header"], [1, "mdi", "mdi-information-outline", "form-section-icon"], [1, "fs-16", "fw-semibold"], [1, "form-section-body"], [1, "row"], [1, "col-md-6"], ["inputType", "text", "inputLabel", "Rating", 3, "hasLabel", "value", "disabledInput"], ["inputType", "text", "inputLabel", "Submitted At", 3, "hasLabel", "value", "disabledInput"], [1, "mdi", "mdi-comment-text-outline", "form-section-icon"], [1, "pre-text"]], template: function(e, n) {
    e & 1 && (r(0, "div", 0)(1, "div", 1), m(2, "i", 2), r(3, "span", 3), d(4, "Feedback Details"), a()(), r(5, "div", 4)(6, "div", 5)(7, "div", 6), m(8, "app-input", 7), a(), r(9, "div", 6), m(10, "app-input", 8), Y(11, "date"), a()()()(), r(12, "div", 0)(13, "div", 1), m(14, "i", 9), r(15, "span", 3), d(16, "Comment"), a()(), r(17, "div", 4)(18, "div", 10), d(19), a()()()), e & 2 && (l(8), p("hasLabel", true)("value", n.rating ? n.ratingEmoji + " " + n.rating + " \u2014 " + n.ratingLabel : "-")("disabledInput", true), l(2), p("hasLabel", true)("value", n.createdAt ? q(11, 7, n.createdAt, "medium") : "-")("disabledInput", true), l(9), f(n.comment || "No comment provided."));
  }, dependencies: [D, X], styles: [`

.pre-text[_ngcontent-%COMP%] {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
  padding: 0 0 0.75rem;
}`] });
};
function ue(i5, t) {
  if (i5 & 1 && (r(0, "div", 10)(1, "div", 11)(2, "div", 12)(3, "span", 13), d(4), a(), r(5, "span", 14), d(6), a(), r(7, "span", 15), d(8), a()(), m(9, "div", 16), a()()), i5 & 2) {
    let e = t.$implicit;
    l(4), f(e.label), l(2), J("", e.value, "", e.suffix || "", ""), l(2), f(e.description), l(), G("background-color", e.color), p("innerHTML", e.icon, O);
  }
}
function fe(i5, t) {
  if (i5 & 1 && (r(0, "div", 8), T(1, ue, 10, 7, "div", 9), a()), i5 & 2) {
    let e = u();
    l(), p("ngForOf", e.metricCards);
  }
}
function ge(i5, t) {
  if (i5 & 1) {
    let e = I();
    r(0, "app-dialog-container", 17), N("closeEvent", function() {
      F(e);
      let o = u();
      return M(o.closeDetailsDialog());
    }), a();
  }
  if (i5 & 2) {
    let e = u();
    p("component", e.UserExperienceDialogComponent)("componentParams", e.detailsDialogData)("modalTitle", e.detailsDialogData != null && e.detailsDialogData.id ? "Feedback ID: " + e.detailsDialogData.id : "Feedback")("isFullViewModal", true);
  }
}
function he(i5, t) {
  if (i5 & 1) {
    let e = I();
    r(0, "app-tablev2", 18), N("onViewClick", function(o) {
      F(e);
      let c = u();
      return M(c.onViewMessage(o));
    }), a();
  }
  if (i5 & 2) {
    let e = u();
    p("tblData", e.feedbackData)("tblHeader", e.columns);
  }
}
var le = { 1: "\u{1F621}", 2: "\u{1F615}", 3: "\u{1F610}", 4: "\u{1F642}", 5: "\u{1F60D}" }, ve = { 1: "Very unsatisfied", 2: "Unsatisfied", 3: "Neutral", 4: "Satisfied", 5: "Very satisfied" };
function be(i5) {
  if (i5 == null) return "";
  let t = le[i5] ?? "";
  return t ? `${t} ${i5}` : `${i5}`;
}
var E = class i2 {
  constructor(t) {
    this.sanitizer = t;
  }
  destroyRef = v(L);
  pageRefreshService = v(oe);
  http = v(ee);
  loadGrid = true;
  columns = [{ fieldName: "id", displayName: "ID", actualName: "id", property: "id" }, { fieldName: "ratingDisplay", displayName: "Rating", actualName: "ratingDisplay", property: "ratingDisplay", canSort: true }, { fieldName: "comment", displayName: "Comment", actualName: "comment", property: "comment" }, { fieldName: "createdAtDisplay", displayName: "Submitted At", actualName: "createdAtDisplay", property: "createdAtDisplay", canSort: true }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction" }];
  feedbackData = [];
  metricCards = [];
  pageSize = 50;
  showDetailsDialog = false;
  detailsDialogData = null;
  UserExperienceDialogComponent = C;
  icons = { chart: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 16l4-8 4 5 5-6" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6V12L16 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>', star: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="white" stroke-width="1.5" stroke-linejoin="round"/></svg>', smile: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="9" y1="9" x2="9.01" y2="9" stroke="white" stroke-width="2" stroke-linecap="round"/><line x1="15" y1="9" x2="15.01" y2="9" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>' };
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh(["user-experience", "user-interaction", "user-interaction/user-experience"]).pipe(ne(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.fetchFeedback();
  }
  fetchFeedback() {
    return A(this, null, function* () {
      try {
        let t = yield this.fetchAllFeedback();
        this.setFeedbackData(t);
      } catch (t) {
        console.error("Failed to load user experience feedback", t), this.setFeedbackData([]);
      }
    });
  }
  onViewMessage(t) {
    this.detailsDialogData = { id: t?.id ?? null, rating: t?.ratingValue ?? null, ratingLabel: t?.ratingValue ? ve[t.ratingValue] : "", ratingEmoji: t?.ratingValue ? le[t.ratingValue] : "", comment: (t?.commentFull ?? t?.comment ?? "").toString(), createdAt: t?.createdAt ? new Date(t.createdAt) : null }, this.showDetailsDialog = true;
  }
  closeDetailsDialog() {
    this.showDetailsDialog = false, this.detailsDialogData = null;
  }
  fetchAllFeedback() {
    return A(this, null, function* () {
      let t = [], e = 0;
      for (; ; ) {
        let n = yield H(this.http.get(`${U.baseUrl}${U.userExperience.getAll}`, { params: { page: e, size: this.pageSize } })), o = n?.data ?? n ?? {}, c = Array.isArray(o?.content) ? o.content : [];
        if (t.push(...c), o?.last === true || c.length === 0) break;
        e += 1;
      }
      return t;
    });
  }
  setFeedbackData(t) {
    let e = Array.isArray(t) ? t : [];
    this.feedbackData = e.map((n) => {
      let o = (n?.comment ?? "").toString(), c = n?.createdAt ?? n?.created_at ?? null, S = n?.createdAt ? new Date(n.createdAt) : n?.created_at ? new Date(n.created_at) : null, g = typeof n?.rating == "number" ? n.rating : Number(n?.rating) || null;
      return P(z({}, n), { id: n?.id, ratingValue: g, ratingDisplay: be(g), commentFull: o, comment: this.truncateMessage(o, 80), createdAt: S, createdAtDisplay: se(c, "-") });
    }).sort((n, o) => n.createdAt ? o.createdAt ? o.createdAt.getTime() - n.createdAt.getTime() : -1 : 1), this.buildMetricCards();
  }
  buildMetricCards() {
    let t = this.feedbackData, e = t.length, n = /* @__PURE__ */ new Date();
    n.setHours(0, 0, 0, 0);
    let o = t.filter((s) => s.createdAt ? (s.createdAt instanceof Date ? s.createdAt : new Date(s.createdAt)) >= n : false).length, c = t.map((s) => s.ratingValue).filter((s) => typeof s == "number" && s >= 1 && s <= 5), S = c.length > 0 ? (c.reduce((s, j) => s + j, 0) / c.length).toFixed(1) : "0.0", g = c.filter((s) => s === 5).length;
    this.metricCards = [{ label: "Total Feedbacks", value: e, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.chart), description: "Total Feedback Received", color: "#FF9500" }, { label: "Today's Feedbacks", value: o, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.clock), description: "Feedback Submitted Today", color: "#DC3545" }, { label: "Average Rating", value: S, suffix: " \u2605", icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.star), description: "Average across all feedback", color: "#3366FF" }, { label: "5-Star Feedbacks", value: g, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.smile), description: "Number of perfect ratings", color: "#1BC47D" }];
  }
  truncateMessage(t, e) {
    let n = (t ?? "").toString();
    return n.length > e ? n.substring(0, e) + "..." : n;
  }
  static \u0275fac = function(e) {
    return new (e || i2)($(te));
  };
  static \u0275cmp = b({ type: i2, selectors: [["app-user-experience"]], decls: 10, vars: 4, consts: [[1, "user-experience-page", "ace-list-page"], [1, "user-experience-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "user-experience-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], ["class", "metrics-grid mb-3", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "tblData", "tblHeader", "onViewClick", 4, "ngIf"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblData", "tblHeader"]], template: function(e, n) {
    e & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), d(4), a()(), r(5, "div", 4), m(6, "app-breadcrumb"), a()(), T(7, fe, 2, 1, "div", 5)(8, ge, 1, 4, "app-dialog-container", 6)(9, he, 1, 2, "app-tablev2", 7), a()), e & 2 && (l(4), K(" ", "User Experience", " "), l(3), p("ngIf", n.metricCards.length), l(), p("ngIf", n.showDetailsDialog), l(), p("ngIf", n.loadGrid));
  }, dependencies: [k, Q, W, y, w], styles: [`/* src/app/layouts/user-experience/user-experience.component.scss */
.no-wrap {
  white-space: nowrap;
}
.user-experience-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.user-experience-title {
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
.metric-icon svg circle,
.metric-icon svg polygon {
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
var xe = [{ path: "", component: E }], _ = class i3 {
  static \u0275fac = function(e) {
    return new (e || i3)();
  };
  static \u0275mod = x({ type: i3 });
  static \u0275inj = h({ imports: [V.forChild(xe), V] });
};
var ce = class i4 {
  static \u0275fac = function(e) {
    return new (e || i4)();
  };
  static \u0275mod = x({ type: i4 });
  static \u0275inj = h({ imports: [_, D, k, ae, re, ie, Z, y, w] });
};
export { ce as UserExperienceModule };
