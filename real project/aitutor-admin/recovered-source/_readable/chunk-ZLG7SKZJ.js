import { i as ce } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import { a as se } from "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as ae } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as f } from "./chunk-PTT3WOP2.js";
import { $a as ee, A as X, Ib as ie, La as Z, Lb as oe, _b as x, db as te, eb as ne, kf as re } from "./chunk-5S4GQOVQ.js";
import { d as J, l as I } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as M, Fa as z, Fd as Y, Ga as B, Gd as K, Jb as O, Kc as W, Ma as q, Mc as D, Nb as l, Ob as $, Rd as C, Uc as T, Vc as Q, Zb as s, _b as r, ae as G, dc as L, gc as k, ic as m, jb as V, la as E, ma as g, qa as H, qb as o, ra as h, rb as w, va as R, wa as v, wc as d, xc as b, yc as P, zc as U } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as F, b as j, k as _ } from "./chunk-UD2GZIDF.js";
var y = class t {
  constructor(n) {
    this.http = n;
  }
  getOutOfScopeQuestions() {
    return this.http.get(`${f.baseUrl}${f.outOfScope.getAll}`);
  }
  getOutOfScopeQuestion(n) {
    return this.http.get(`${f.baseUrl}${f.outOfScope.getAll}/${n}`);
  }
  static \u0275fac = function(e) {
    return new (e || t)(H(G));
  };
  static \u0275prov = E({ token: t, factory: t.\u0275fac, providedIn: "root" });
};
var ue = (t5) => ({ label: t5 }), fe = (t5) => [t5];
function ge(t5, n) {
  if (t5 & 1 && (s(0, "div", 14), d(1), r()), t5 & 2) {
    let e = m();
    o(), P(" ", e.errorMessage, " ");
  }
}
function he(t5, n) {
  if (t5 & 1 && (s(0, "div", 15), d(1), r()), t5 & 2) {
    let e = m();
    o(), P(" ", e.successMessage, " ");
  }
}
function ve(t5, n) {
  if (t5 & 1 && (s(0, "div", 18)(1, "div", 19)(2, "div", 20)(3, "span", 21), d(4), r(), s(5, "span", 22), d(6), r(), s(7, "span", 23), d(8), r()(), M(9, "div", 24), r()()), t5 & 2) {
    let e = n.$implicit;
    o(4), b(e.label), o(2), U("", e.value, "", e.suffix || "", ""), o(2), b(e.description), o(), $("background-color", e.color), l("innerHTML", e.icon, V);
  }
}
function we(t5, n) {
  if (t5 & 1 && (s(0, "div", 16), O(1, ve, 10, 7, "div", 17), r()), t5 & 2) {
    let e = m();
    o(), l("ngForOf", e.metricCards);
  }
}
function Oe(t5, n) {
  if (t5 & 1) {
    let e = L();
    s(0, "app-dialog-container", 25), k("closeEvent", function() {
      z(e);
      let a = m();
      return B(a.closeDialog());
    }), r();
  }
  if (t5 & 2) {
    let e = m();
    l("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var u = class t2 {
  constructor(n, e, i) {
    this.svc = n;
    this.modal = e;
    this.sanitizer = i;
  }
  destroyRef = h(q);
  pageRefreshService = h(ae);
  loading = false;
  errorMessage = "";
  successMessage = "";
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  metricCards = [];
  translationService = h(ee);
  icons = { total: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><path d="M12 8v4m0 4h.01" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>', users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', week: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="white" stroke-width="1.5"/><line x1="16" y1="2" x2="16" y2="6" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="8" y1="2" x2="8" y2="6" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="3" y1="10" x2="21" y2="10" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>', today: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><polyline points="12 6 12 12 16 14" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  tblHeader = [];
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", property: "rowNumber", displayName: this.translationService.translate("No."), canSort: false, width: "70px", canExport: false }, { fieldName: "userId", property: "userId", displayName: this.translationService.translate("Learner ID"), canSort: true }, { fieldName: "question", property: "question", displayName: this.translationService.translate("Question"), canSort: true }, { fieldName: "createdAtText", property: "createdAtText", displayName: this.translationService.translate("Created At"), canSort: true }, { fieldName: "tblAction", property: "tblAction", displayName: this.translationService.translate("Actions"), canExport: false, width: "12%" }];
  }
  tblData = [];
  refreshData = () => _(this, null, function* () {
    this.refresh();
  });
  ngOnInit() {
    this.initializeHeaders(), this.modalTitle = this.translationService.translate("Out of Scope Question"), this.reloadPageData(), this.pageRefreshService.onMenuRefresh(["out-of-scope", "out-of-scope-questions", "user-interaction", "user-interaction/out-of-scope", "user-interaction/out-of-scope-questions"]).pipe(X(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.refresh();
  }
  refresh() {
    this.loading = true, this.errorMessage = "", this.svc.getOutOfScopeQuestions().subscribe({ next: (n) => {
      let e = n?.data ?? [], i = [...e].sort((a, c) => this.toTime(c.createdAt) - this.toTime(a.createdAt) || (c.id ?? 0) - (a.id ?? 0));
      this.tblData = i.map((a, c) => j(F({}, a), { rowNumber: c + 1, createdAtText: this.formatDate(a.createdAt), tblAction: true })), this.buildMetricCards(e), this.loading = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load out-of-scope questions."), this.loading = false;
    } });
  }
  toTime(n) {
    let e = n ? new Date(n).getTime() : NaN;
    return Number.isNaN(e) ? 0 : e;
  }
  onView(n) {
    return _(this, null, function* () {
      let e = n?.data ?? n;
      if (!e) return;
      let i = yield this.modal.getComponentByName("OutOfScopeQuestionFormComponent");
      if (!i) {
        this.errorMessage = this.translationService.translate("OutOfScopeQuestionFormComponent is not registered.");
        return;
      }
      this.modalTitle = this.translationService.translate("Question Details"), this.dialogParams = { mode: "view", questionData: e }, this.dialogComponent = i;
    });
  }
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  formatDate(n) {
    return se(typeof n == "string" ? n : null, "-");
  }
  buildMetricCards(n) {
    let e = n.length, i = new Set(n.map((p) => p.userId).filter(Boolean)).size, a = /* @__PURE__ */ new Date(), c = new Date(a.getFullYear(), a.getMonth(), a.getDate()), A = new Date(c);
    A.setDate(c.getDate() - 6);
    let pe = n.filter((p) => p.createdAt && new Date(p.createdAt) >= A).length, de = n.filter((p) => p.createdAt && new Date(p.createdAt) >= c).length;
    this.metricCards = [{ label: this.translationService.translate("Total Questions"), value: e, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.total), description: this.translationService.translate("Total out-of-scope questions logged"), color: "#FF9500" }, { label: this.translationService.translate("Distinct Users"), value: i, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.users), description: this.translationService.translate("Distinct learners who triggered out-of-scope"), color: "#1BC47D" }, { label: this.translationService.translate("This Week"), value: pe, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.week), description: this.translationService.translate("Questions in the last 7 days"), color: "#3366FF" }, { label: this.translationService.translate("Today"), value: de, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.today), description: this.translationService.translate("Questions submitted today"), color: "#DC3545" }];
  }
  static \u0275fac = function(e) {
    return new (e || t2)(w(y), w(ce), w(J));
  };
  static \u0275cmp = R({ type: t2, selectors: [["app-out-of-scope-questions"]], standalone: true, features: [W], decls: 17, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["class", "metrics-grid mb-3", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "refreshData"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, i) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), d(7), T(8, "aceTranslate"), r()(), s(9, "div", 7), M(10, "app-breadcrumb", 8), T(11, "aceTranslate"), r()(), O(12, ge, 2, 1, "div", 9)(13, he, 2, 1, "div", 10)(14, we, 2, 1, "div", 11), s(15, "app-tablev2", 12), k("onViewClick", function(c) {
      return i.onView(c);
    }), r(), O(16, Oe, 1, 4, "app-dialog-container", 13), r()()()()), e & 2 && (o(7), b(Q(8, 15, "Out of Scope Questions")), o(3), l("items", D(21, fe, D(19, ue, Q(11, 17, "Out of Scope Questions")))), o(2), l("ngIf", i.errorMessage), o(), l("ngIf", i.successMessage), o(), l("ngIf", i.metricCards.length), o(), l("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("refreshData", i.refreshData), o(), l("ngIf", i.dialogComponent));
  }, dependencies: [C, Y, K, Z, x, te, re], styles: [`

.modal-body[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:disabled {
  background-color: #f8f9fa;
  cursor: not-allowed;
}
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
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
  padding: 0 20px;
  justify-content: space-between;
  width: 100%;
  min-width: 0;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 20px;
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
.metric-icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  color: white;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], 
.metric-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   line[_ngcontent-%COMP%], 
.metric-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   polyline[_ngcontent-%COMP%], 
.metric-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%] {
  stroke: white !important;
}
@media (max-width: 768px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 480px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .metric-box[_ngcontent-%COMP%] {
    padding: 16px;
  }
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%] {
  background: #192235;
  border-color: #2d3954;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.24);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%] {
  color: #edf3ff;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%] {
  color: #9aabc4;
}`] });
};
var be = [{ path: "", component: u }], S = class t3 {
  static \u0275fac = function(e) {
    return new (e || t3)();
  };
  static \u0275mod = v({ type: t3 });
  static \u0275inj = g({ imports: [I.forChild(be), I] });
};
var le = class t4 {
  static \u0275fac = function(e) {
    return new (e || t4)();
  };
  static \u0275mod = v({ type: t4 });
  static \u0275inj = g({ imports: [C, S, u, x, ne, ie, oe] });
};
export { le as OutOfScopeQuestionsModule };
