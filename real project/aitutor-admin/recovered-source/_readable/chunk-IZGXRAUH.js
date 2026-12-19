import { a as re } from "./chunk-GVDAW3S5.js";
import { a as oe } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as R } from "./chunk-PTT3WOP2.js";
import { $a as S, A as Z, Ib as te, La as k, Lc as ie, R as ee, _b as M, db as I, dd as ne, kf as ae } from "./chunk-5S4GQOVQ.js";
import { d as X, l as P } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as h, Fa as F, Fd as q, Ga as A, Gd as Y, Jb as V, Ma as U, Mc as H, Nb as c, Oa as O, Ob as L, Rd as J, Uc as C, Vc as D, Zb as r, _b as o, ae as W, dc as z, gc as j, ic as g, jb as K, ma as b, qb as a, ra as y, rb as f, v as B, va as w, wa as x, wc as s, xc as p, yc as $, zc as G } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as u, b as v, k as E } from "./chunk-UD2GZIDF.js";
var _ = class n {
  constructor(e) {
    this.translationService = e;
  }
  closeEvent = new O();
  id = null;
  userQuestion = "";
  message = "";
  sentiment = "";
  createdAt = null;
  closeDialog() {
    this.closeEvent.emit();
  }
  t(e) {
    return this.translationService.translate(e);
  }
  static \u0275fac = function(t) {
    return new (t || n)(f(S));
  };
  static \u0275cmp = w({ type: n, selectors: [["app-chatbot-message-dialog"]], outputs: { closeEvent: "closeEvent" }, decls: 28, vars: 9, consts: [[1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-md-6"], [1, "form-label"], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], [1, "pre-text"]], template: function(t, i) {
    t & 1 && (r(0, "div", 0)(1, "div", 1)(2, "h6", 2), s(3), o()(), r(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "label", 6), s(8), o(), h(9, "input", 7), o(), r(10, "div", 5)(11, "label", 6), s(12), o(), h(13, "input", 7), o()()()(), r(14, "div", 0)(15, "div", 1)(16, "h6", 2), s(17), o()(), r(18, "div", 3)(19, "div", 8), s(20), o()()(), r(21, "div", 0)(22, "div", 1)(23, "h6", 2), s(24), o()(), r(25, "div", 3)(26, "div", 8), s(27), o()()()), t & 2 && (a(3), p(i.t("Message Details")), a(5), p(i.t("Sentiment")), a(), c("value", i.sentiment || "-"), a(3), p(i.t("Sent At")), a(), c("value", i.createdAt || "-"), a(4), p(i.t("User Question")), a(3), p(i.userQuestion || i.t("No user question available.")), a(4), p(i.t("Message")), a(3), p(i.message || i.t("No message available.")));
  }, styles: [`

.pre-text[_ngcontent-%COMP%] {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
  padding: 0 0 0.75rem;
}`] });
};
var pe = (n5) => ({ label: n5 }), me = (n5) => [n5];
function de(n5, e) {
  if (n5 & 1 && (r(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "span", 14), s(4), o(), r(5, "span", 15), s(6), o(), r(7, "span", 16), s(8), o()(), h(9, "div", 17), o()()), n5 & 2) {
    let t = e.$implicit;
    a(4), p(t.label), a(2), G("", t.value, "", t.suffix || "", ""), a(2), p(t.description), a(), L("background-color", t.color), c("innerHTML", t.icon, K);
  }
}
function he(n5, e) {
  if (n5 & 1 && (r(0, "div", 9), V(1, de, 10, 7, "div", 10), o()), n5 & 2) {
    let t = g();
    a(), c("ngForOf", t.metricCards);
  }
}
function ge(n5, e) {
  if (n5 & 1) {
    let t = z();
    r(0, "app-dialog-container", 18), C(1, "aceTranslate"), j("closeEvent", function() {
      F(t);
      let l = g();
      return A(l.closeDetailsDialog());
    }), o();
  }
  if (n5 & 2) {
    let t = g();
    c("component", t.ChatbotMessageDialogComponent)("componentParams", t.detailsDialogData)("modalTitle", D(1, 4, "View User Feedback"))("isFullViewModal", true);
  }
}
function fe(n5, e) {
  if (n5 & 1) {
    let t = z();
    r(0, "app-tablev2", 19), j("onViewClick", function(l) {
      F(t);
      let d = g();
      return A(d.onViewMessage(l));
    }), o();
  }
  if (n5 & 2) {
    let t = g();
    c("tblData", t.interactionsData)("tblHeader", t.columns);
  }
}
var T = class n2 {
  constructor(e, t) {
    this.sanitizer = e;
    this.translationService = t;
  }
  destroyRef = y(U);
  pageRefreshService = y(oe);
  http = y(W);
  loadGrid = true;
  metricCards = [];
  icons = { interaction: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', thumbsUp: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3m7-2V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', thumbsDown: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 2H20a2 2 0 012 2v7a2 2 0 01-2 2h-3m-7 2v4a3 3 0 003 3l4-9V2H2.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', trust: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  columns = [{ fieldName: "id", displayName: "ID", actualName: "id", property: "feedbackId" }, { fieldName: "userQuestion", displayName: "User Question", actualName: "userQuestion", property: "userQuestion" }, { fieldName: "message", displayName: "Message", actualName: "message", property: "systemMessageContent" }, { fieldName: "sentiment", displayName: "Liked/Disliked", actualName: "sentiment", property: "sentiment" }, { fieldName: "createdAtDisplay", displayName: "Sent At", actualName: "createdAtDisplay", property: "createdAtDisplay" }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction" }];
  interactionsData = [];
  pageSize = 50;
  showDetailsDialog = false;
  detailsDialogData = null;
  ChatbotMessageDialogComponent = _;
  ngOnInit() {
    this.columns = this.columns.map((e) => v(u({}, e), { displayName: this.translationService.translate(e.displayName) })), this.fetchInteractions(), this.pageRefreshService.onMenuRefresh(["chatbot-interactions", "user-interaction/chatbot-interactions"]).pipe(Z(this.destroyRef)).subscribe(() => this.fetchInteractions());
  }
  fetchInteractions() {
    return E(this, null, function* () {
      try {
        let e = yield this.fetchAllMessageFeedbacks();
        this.setInteractionsData(e);
      } catch (e) {
        console.error("Failed to load message feedbacks", e), this.setInteractionsData([]);
      }
    });
  }
  onViewMessage(e) {
    this.detailsDialogData = { id: e?.feedbackId, userQuestion: (e?.userQuestion ?? "").toString(), message: (e?.message ?? "").toString(), sentiment: e?.sentiment, createdAt: e?.createdAtDisplay ?? "-" }, this.showDetailsDialog = true;
  }
  closeDetailsDialog() {
    this.showDetailsDialog = false, this.detailsDialogData = null;
  }
  fetchAllMessageFeedbacks() {
    return E(this, null, function* () {
      let e = [], t = 0;
      for (; ; ) {
        let i = yield B(this.http.get(`${R.baseUrl}${R.chatbotInteractions.messageFeedback}`, { params: { page: t, size: this.pageSize } })), l = i?.data ?? i ?? {}, d = Array.isArray(l?.content) ? l.content : [];
        if (e.push(...d), l?.last === true || d.length === 0) break;
        t += 1;
      }
      return e;
    });
  }
  setInteractionsData(e) {
    let t = Array.isArray(e) ? e : [];
    this.interactionsData = t.map((i) => {
      let l = i?.systemMessageContent ?? "", d = i?.createdAt ? new Date(i.createdAt) : null, m = this.getSentimentKey(i?.rating ?? i?.sentiment);
      return v(u({}, i), { userQuestion: this.truncateMessage(i?.userQuestion ?? "", 80), message: l, systemMessageContent: this.truncateMessage(l, 80), sentimentKey: m, sentiment: this.mapSentiment(m), createdAt: d, createdAtDisplay: re(i?.createdAt ?? null, "-") });
    }), this.buildMetricCards();
  }
  buildMetricCards() {
    let e = this.interactionsData, t = e.length, i = e.filter((m) => m.sentimentKey === "liked").length, l = e.filter((m) => m.sentimentKey === "disliked").length, d = t > 0 ? +(i / t * 100).toFixed(1) : 0;
    this.metricCards = [{ label: "Total Interactions", value: t, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.interaction), description: "Total message feedbacks received", color: "#FF9500" }, { label: "Liked", value: i, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.thumbsUp), description: "Messages with positive feedback", color: "#1BC47D" }, { label: "Disliked", value: l, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.thumbsDown), description: "Messages with negative feedback", color: "#DC3545" }, { label: "Like Rate", value: d, suffix: "%", icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.trust), description: "Percentage of positive feedback", color: "#3366FF" }].map((m) => v(u({}, m), { label: this.translationService.translate(m.label), description: this.translationService.translate(m.description) }));
  }
  getSentimentKey(e) {
    if (e === 1 || e === "1") return "liked";
    if (e === 0 || e === "0") return "disliked";
    if (typeof e == "string") {
      let t = e.trim().toLowerCase();
      if (t === "liked" || t === "disliked") return t;
    }
    return "";
  }
  mapSentiment(e) {
    return e === "liked" ? this.translationService.translate("Liked") : e === "disliked" ? this.translationService.translate("Disliked") : e ?? "";
  }
  truncateMessage(e, t) {
    let i = (e ?? "").toString();
    return i.length > t ? i.substring(0, t) + "..." : i;
  }
  static \u0275fac = function(t) {
    return new (t || n2)(f(X), f(S));
  };
  static \u0275cmp = w({ type: n2, selectors: [["app-chatbot-interactions"]], decls: 12, vars: 13, consts: [[1, "chatbot-interactions-page", "ace-list-page"], [1, "chatbot-interactions-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "chatbot-interactions-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "metrics-grid mb-3", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "tblData", "tblHeader", "onViewClick", 4, "ngIf"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblData", "tblHeader"]], template: function(t, i) {
    t & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), s(4), C(5, "aceTranslate"), o()(), r(6, "div", 4), h(7, "app-breadcrumb", 5), C(8, "aceTranslate"), o()(), V(9, he, 2, 1, "div", 6)(10, ge, 2, 6, "app-dialog-container", 7)(11, fe, 1, 2, "app-tablev2", 8), o()), t & 2 && (a(4), $(" ", D(5, 5, "User Feedback"), " "), a(3), c("items", H(11, me, H(9, pe, D(8, 7, "User Feedback")))), a(2), c("ngIf", i.metricCards.length), a(), c("ngIf", i.showDetailsDialog), a(), c("ngIf", i.loadGrid));
  }, dependencies: [M, q, Y, k, I, ae], styles: [`/* src/app/layouts/chatbot-interactions/chatbot-interactions.component.scss */
.no-wrap {
  white-space: nowrap;
}
.chatbot-interactions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.chatbot-interactions-title {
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
var ue = [{ path: "", component: T }], N = class n3 {
  static \u0275fac = function(t) {
    return new (t || n3)();
  };
  static \u0275mod = x({ type: n3 });
  static \u0275inj = b({ imports: [P.forChild(ue), P] });
};
var se = class n4 {
  static \u0275fac = function(t) {
    return new (t || n4)();
  };
  static \u0275mod = x({ type: n4 });
  static \u0275inj = b({ imports: [N, te, M, ne, ie, ee, J, k, I] });
};
export { se as ChatbotInteractionsModule };
