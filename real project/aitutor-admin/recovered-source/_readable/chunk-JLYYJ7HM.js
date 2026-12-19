import { a as le } from "./chunk-GVDAW3S5.js";
import { a as se } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as ae } from "./chunk-PTT3WOP2.js";
import { $a as ne, La as te, _b as re, db as ie, ib as oe, kf as k, x as ee } from "./chunk-5S4GQOVQ.js";
import { d as W, l as z } from "./chunk-TUP6XBKB.js";
import { E as X, F as Z } from "./chunk-DHALEJER.js";
import { $b as b, Fa as V, Fd as T, Ga as H, Gd as M, Jb as u, Kc as _, Mb as q, Nb as m, Ob as U, Pb as Y, Pd as G, Rd as x, Uc as d, Vc as f, Wc as I, Zb as r, _b as a, ae as J, dc as K, gc as L, ic as v, jb as $, la as B, ma as C, qa as R, qb as o, rb as g, va as y, wa as w, wc as s, x as O, xc as p, yc as S, zc as Q } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as j, b as N } from "./chunk-UD2GZIDF.js";
var D = class i {
  constructor(t) {
    this.http = t;
  }
  chatBaseUrl = `${ae.baseUrl}/chat/api/v1/chat`;
  getSessionDropOffData() {
    return this.http.get(`${this.chatBaseUrl}/conversations/all?page=0&size=1000`).pipe(O((t) => (t?.data?.content || []).map((n) => ({ id: n.id, sessionId: n.sessionId, userId: n.userId || "Unknown", title: n.title || n.subject || "N/A", questionCount: n.questionCount || 0, isDropOff: !!n.dropOff, createdAt: n.createdAt || n.createdDate || null, updatedAt: n.updatedAt || n.updatedDate || null }))));
  }
  getSessionDropOffDetail(t) {
    return this.getSessionDropOffData().pipe(O((e) => e.find((n) => n.id === t) || null));
  }
  getSessionMessages(t) {
    return this.http.get(`${this.chatBaseUrl}/conversations/${t}/messages/all?page=0&size=1000`).pipe(O((e) => {
      let n = e?.data?.content || e?.data || [], l = [], c = null;
      for (let h of n) h.senderType === "USER" ? (c && l.push(c), c = { inputText: h.content || "", responseText: "", createdAt: h.createdAt }) : h.senderType === "SYSTEM" && c && (c.responseText = h.content || "");
      return c && l.push(c), l;
    }));
  }
  static \u0275fac = function(e) {
    return new (e || i)(R(J));
  };
  static \u0275prov = B({ token: i, factory: i.\u0275fac, providedIn: "root" });
};
function fe(i6, t) {
  i6 & 1 && (r(0, "span", 15), s(1), d(2, "aceTranslate"), a()), i6 & 2 && (o(), p(f(2, 1, "Yes - Drop-off")));
}
function ge(i6, t) {
  i6 & 1 && (r(0, "span", 16), s(1), d(2, "aceTranslate"), a()), i6 & 2 && (o(), p(f(2, 1, "No - Engaged")));
}
function ue(i6, t) {
  i6 & 1 && (r(0, "div", 17)(1, "p"), s(2), d(3, "aceTranslate"), a()()), i6 & 2 && (o(2), p(f(3, 1, "No messages found for this session.")));
}
function ve(i6, t) {
  if (i6 & 1 && (r(0, "div")(1, "div", 21), s(2), d(3, "aceTranslate"), a(), r(4, "div", 22), s(5), a(), r(6, "div", 23), s(7), d(8, "date"), a()()), i6 & 2) {
    let e = v().$implicit;
    o(2), p(f(3, 3, "User")), o(3), p(e.inputText), o(2), S(" ", e.createdAt ? I(8, 5, e.createdAt, "medium") : "", " ");
  }
}
function he(i6, t) {
  if (i6 & 1 && (r(0, "div", 24)(1, "div", 25), s(2), d(3, "aceTranslate"), a(), r(4, "div", 22), s(5), a(), r(6, "div", 23), s(7), d(8, "date"), a()()), i6 & 2) {
    let e = v().$implicit;
    o(2), p(f(3, 3, "Avatar")), o(3), p(e.responseText), o(2), S(" ", e.createdAt ? I(8, 5, e.createdAt, "medium") : "", " ");
  }
}
function be(i6, t) {
  if (i6 & 1 && (r(0, "div", 18), u(1, ve, 9, 8, "div", 19)(2, he, 9, 8, "div", 20), a()), i6 & 2) {
    let e = t.$implicit;
    o(), m("ngIf", e.inputText), o(), m("ngIf", e.responseText);
  }
}
var P = class i2 {
  constructor(t) {
    this.sessionDropOffService = t;
  }
  id;
  title;
  questionCount;
  isDropOff;
  createdAt;
  updatedAt;
  isView = false;
  messages = [];
  language = "en";
  ngOnInit() {
    this.language = localStorage.getItem("language") || "en", this.id && this.sessionDropOffService.getSessionMessages(this.id).subscribe({ next: (t) => {
      this.messages = t;
    }, error: () => {
      this.messages = [];
    } });
  }
  static \u0275fac = function(e) {
    return new (e || i2)(g(D));
  };
  static \u0275cmp = y({ type: i2, selectors: [["app-session-drop-off-info"]], inputs: { id: "id", title: "title", questionCount: "questionCount", isDropOff: "isDropOff", createdAt: "createdAt", updatedAt: "updatedAt", isView: "isView" }, standalone: true, features: [_], decls: 44, vars: 28, consts: [[1, "form-section", "mb-4"], [1, "form-section-header"], [1, "mdi", "mdi-information-outline", "form-section-icon"], [1, "fs-16", "fw-semibold"], [1, "form-section-body"], [1, "meta-grid"], [1, "meta-card"], [1, "label", "project-font"], [1, "value", "project-font"], ["class", "badge badge-danger", 4, "ngIf"], ["class", "badge badge-success", 4, "ngIf"], [1, "mdi", "mdi-chat-outline", "form-section-icon"], [1, "messages-container", "project-font"], ["class", "no-messages", 4, "ngIf"], ["class", "message-item", 4, "ngFor", "ngForOf"], [1, "badge", "badge-danger"], [1, "badge", "badge-success"], [1, "no-messages"], [1, "message-item"], [4, "ngIf"], ["style", "margin-top: 0.75rem;", 4, "ngIf"], [1, "message-sender", "user"], [1, "message-content"], [1, "message-timestamp"], [2, "margin-top", "0.75rem"], [1, "message-sender", "avatar"]], template: function(e, n) {
    if (e & 1 && (r(0, "div", 0)(1, "div", 1), b(2, "i", 2), r(3, "span", 3), s(4), d(5, "aceTranslate"), a()(), r(6, "div", 4)(7, "div", 5)(8, "div", 6)(9, "div", 7), s(10), d(11, "aceTranslate"), a(), r(12, "div", 8), s(13), a()(), r(14, "div", 6)(15, "div", 7), s(16), d(17, "aceTranslate"), a(), r(18, "div", 8), s(19), a()(), r(20, "div", 6)(21, "div", 7), s(22), d(23, "aceTranslate"), a(), r(24, "div", 8), u(25, fe, 3, 3, "span", 9)(26, ge, 3, 3, "span", 10), a()(), r(27, "div", 6)(28, "div", 7), s(29), d(30, "aceTranslate"), a(), r(31, "div", 8), s(32), d(33, "date"), a()()()()(), r(34, "div", 0)(35, "div", 1), b(36, "i", 11), r(37, "span", 3), s(38), d(39, "aceTranslate"), a()(), r(40, "div", 4)(41, "div", 12), u(42, ue, 4, 3, "div", 13)(43, be, 3, 2, "div", 14), a()()()), e & 2) {
      let l;
      o(4), p(f(5, 13, "Details")), o(6), p(f(11, 15, "Session Title")), o(3), p(n.title || "-"), o(3), p(f(17, 17, "Question Count")), o(3), p((l = n.questionCount) !== null && l !== void 0 ? l : 0), o(3), p(f(23, 19, "Drop-off Status")), o(3), m("ngIf", n.isDropOff), o(), m("ngIf", !n.isDropOff), o(3), p(f(30, 21, "Created At")), o(3), S(" ", n.createdAt ? I(33, 23, n.createdAt, "medium") : "-", " "), o(6), p(f(39, 26, "Session Content")), o(4), m("ngIf", n.messages.length === 0), o(), m("ngForOf", n.messages);
    }
  }, dependencies: [x, T, M, G, k], styles: [`

.meta-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
@media (max-width: 900px) {
  .meta-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.meta-card[_ngcontent-%COMP%] {
  background: var(--white-color);
  border: 1px solid var(--grid-rows-border);
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 8px 20px rgba(17, 38, 146, 0.06);
}
.label[_ngcontent-%COMP%] {
  font-size: 0.72rem;
  color: var(--label-color);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.25rem;
  font-weight: 700;
}
.value[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 600;
  word-break: break-word;
}
.block-body.pre[_ngcontent-%COMP%] {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
}
.summary-text[_ngcontent-%COMP%] {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-primary-color);
}
.summary-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-bottom: 1rem;
}
.summary-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
}
.summary-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  font-weight: 700;
  color: var(--text-primary-color);
}
.badge[_ngcontent-%COMP%] {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}
.badge.badge-danger[_ngcontent-%COMP%] {
  background-color: #ffe5e5;
  color: #dc3545;
}
.badge.badge-success[_ngcontent-%COMP%] {
  background-color: #e5f9f0;
  color: #1bc47d;
}
.messages-container[_ngcontent-%COMP%] {
  background: var(--white-color);
  border: 1px solid var(--grid-rows-border);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 8px 20px rgba(17, 38, 146, 0.06);
  max-height: 500px;
  overflow-y: auto;
}
.messages-container[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 6px;
}
.messages-container[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  background: transparent;
}
.messages-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 3px;
}
.messages-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
.message-item[_ngcontent-%COMP%] {
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--grid-rows-border);
}
.message-item[_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}
.message-sender[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--label-color);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.375rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.message-sender.user[_ngcontent-%COMP%] {
  color: #0066cc;
}
.message-sender.avatar[_ngcontent-%COMP%] {
  color: #7c3aed;
}
.message-sender[_ngcontent-%COMP%]::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
.message-content[_ngcontent-%COMP%] {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-primary-color);
  margin-bottom: 0.5rem;
  word-break: break-word;
}
.message-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
.message-timestamp[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  color: #9ca3af;
  margin-top: 0.375rem;
}
.no-messages[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 150px;
  background: #fafafa;
  border-radius: 8px;
  color: #999;
  font-size: 0.95rem;
  text-align: center;
}`] });
};
function Se(i6, t) {
  if (i6 & 1 && (r(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "span", 14), s(4), a(), r(5, "span", 15), s(6), a(), r(7, "span", 16), s(8), a()(), b(9, "div", 17), a()()), i6 & 2) {
    let e = t.$implicit;
    o(4), p(e.label), o(2), Q("", e.value, "", e.suffix || "", ""), o(2), p(e.description), o(), U("background-color", e.color), m("innerHTML", e.icon, $);
  }
}
function xe(i6, t) {
  if (i6 & 1 && (r(0, "div", 9), u(1, Se, 10, 7, "div", 10), a()), i6 & 2) {
    let e = v();
    o(), m("ngForOf", e.metricCards);
  }
}
function De(i6, t) {
  if (i6 & 1) {
    let e = K();
    r(0, "app-dialog-container", 18), L("closeEvent", function() {
      V(e);
      let l = v();
      return H(l.closeDialog());
    }), a();
  }
  if (i6 & 2) {
    let e = v();
    m("component", e.sessionDropOffMgmt)("modalTitle", e.sessionDropOffDialogTitle)("componentParams", e.componentParams)("isFullViewModal", true);
  }
}
var E = class i3 {
  constructor(t, e, n, l, c, h) {
    this.sessionDropOffService = t;
    this.translationService = e;
    this.appLanguageService = n;
    this.toastr = l;
    this.sanitizer = c;
    this.pageRefreshService = h;
  }
  metricCards = [];
  sessionDropOffData = [];
  filteredSessionDropOffData = [];
  language = "en";
  search = "";
  filter = {};
  showFilter = false;
  sessionDropOffMgmt = null;
  sessionDropOffDialogTitle = "";
  componentParams = null;
  breadcrumbItems = [{ label: "" }];
  icons = { interaction: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="3.5" fill="currentColor"/><path d="M4 20C4 15.58 7.58 12 12 12C16.42 12 20 15.58 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>', clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6V12L16 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  subscriptions = [];
  filterFields = [{ key: "title", label: "" }];
  tableColumns = [];
  displayDialog = false;
  isSideNavExpanded = false;
  ngOnInit() {
    this.language = this.getStoredLanguage(), this.initializeTranslatedLabels(), this.loadSessionDropOffData(), this.subscriptions.push(this.appLanguageService.selectedLanguage$.subscribe((t) => {
      this.language = t?.isoCode || this.getStoredLanguage(), this.initializeTranslatedLabels(), this.buildMetricCards(), this.applyFilter();
    })), this.subscriptions.push(this.pageRefreshService.onMenuRefresh(["session-drop-off", "session-drop-off/session-drop-off-list", "user-interaction", "user-interaction/session-drop-off", "user-interaction/session-drop-off-list"]).subscribe(() => this.loadSessionDropOffData()));
  }
  ngOnDestroy() {
    this.subscriptions.forEach((t) => t.unsubscribe());
  }
  loadSessionDropOffData() {
    this.sessionDropOffService.getSessionDropOffData().subscribe({ next: (t) => {
      this.sessionDropOffData = t.map((e) => {
        let n = this.normalizeDate(e.createdAt), l = this.normalizeDate(e.updatedAt);
        return N(j({}, e), { tblAction: "view", createdAt: n, createdAtDisplay: le(typeof e.createdAt == "string" ? e.createdAt : e.createdAt?.toString() ?? null, "N/A"), updatedAt: l });
      }).sort((e, n) => {
        let l = e.updatedAt || null, c = n.updatedAt || null;
        return !l && !c ? 0 : l ? c ? c.getTime() - l.getTime() : -1 : 1;
      }), this.buildMetricCards(), this.applyFilter();
    }, error: () => {
      this.sessionDropOffData = [], this.filteredSessionDropOffData = [], this.toastr.error(this.translationService.translate("Failed to load session drop-off data"));
    } });
  }
  initializeTranslatedLabels() {
    this.breadcrumbItems = [{ label: this.translationService.translate("Session Drop-Off") }], this.filterFields = [{ key: "title", label: this.translationService.translate("Title") }], this.tableColumns = [{ fieldName: "id", displayName: this.translationService.translate("ID"), property: "id", canSort: true }, { fieldName: "title", displayName: this.translationService.translate("Title"), property: "title", canSort: true }, { fieldName: "createdAtDisplay", displayName: this.translationService.translate("Created At"), property: "createdAtDisplay", canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), property: "tblAction" }];
  }
  buildMetricCards() {
    let t = this.sessionDropOffData, e = t.length, n = t.filter((c) => c.isDropOff).length, l = e > 0 ? +(n / e * 100).toFixed(1) : 0;
    this.metricCards = [{ label: this.translationService.translate("Total Sessions"), value: e, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.interaction), description: this.translationService.translate("Total User Sessions"), color: "#FF9500" }, { label: this.translationService.translate("Drop-off Sessions"), value: n, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.users), description: this.translationService.translate("Total Drop-Off Sessions"), color: "#DC3545" }, { label: this.translationService.translate("Drop-off Rate"), value: l, suffix: "%", icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.clock), description: this.translationService.translate("Percentage Of Drop-Off Sessions"), color: "#FF6B6B" }];
  }
  onSearchChange(t) {
    this.search = t, this.applyFilter();
  }
  toggleFilter() {
    this.showFilter = !this.showFilter;
  }
  onFilterChange(t) {
    this.filter = t || {}, this.applyFilter();
  }
  normalizeDate(t) {
    if (!t) return null;
    if (t instanceof Date) return t;
    let e = t.replace(/\.(\d{3})\d+$/, ".$1"), n = new Date(e);
    return isNaN(n.getTime()) ? null : n;
  }
  applyFilter() {
    let t = [...this.sessionDropOffData];
    t = t.filter((e) => e.isDropOff === true);
    for (let e of this.filterFields) {
      let n = (this.filter[e.key] || "").toLowerCase().trim();
      n && (t = t.filter((l) => String(l[e.key] ?? "").toLowerCase().includes(n)));
    }
    if (this.search?.trim()) {
      let e = this.search.toLowerCase().trim();
      t = t.filter((n) => String(n.title ?? "").toLowerCase().includes(e));
    }
    this.filteredSessionDropOffData = t;
  }
  viewItem(t) {
    this.sessionDropOffMgmt = P, this.sessionDropOffDialogTitle = this.translationService.translate("Session Drop-Off"), this.componentParams = { id: t.id, title: t.title, questionCount: t.questionCount, isDropOff: t.isDropOff, createdAt: t.createdAt, updatedAt: t.updatedAt, isView: true };
  }
  closeDialog() {
    this.sessionDropOffMgmt = null, this.componentParams = null;
  }
  getStoredLanguage() {
    return this.appLanguageService.getSelectedLanguageCode() || localStorage.getItem("appLang") || "en";
  }
  static \u0275fac = function(e) {
    return new (e || i3)(g(D), g(ne), g(oe), g(ee), g(W), g(se));
  };
  static \u0275cmp = y({ type: i3, selectors: [["app-session-drop-off-list"]], standalone: true, features: [_], decls: 11, vars: 11, consts: [[1, "session-drop-off-list", "ace-list-page"], [1, "session-drop-off-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "session-drop-off-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "metrics-grid mb-3", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "onRefreshClick", "tblData", "tblHeader"], [3, "component", "modalTitle", "componentParams", "isFullViewModal", "closeEvent", 4, "ngIf"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"], [3, "closeEvent", "component", "modalTitle", "componentParams", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), s(4), d(5, "aceTranslate"), a()(), r(6, "div", 4), b(7, "app-breadcrumb", 5), a()(), u(8, xe, 2, 1, "div", 6), r(9, "app-tablev2", 7), L("onViewClick", function(c) {
      return n.viewItem(c);
    })("onRefreshClick", function() {
      return n.loadSessionDropOffData();
    }), a(), u(10, De, 1, 4, "app-dialog-container", 8), a()), e & 2 && (Y("rtl-mode", n.language === "ar"), q("dir", n.language === "ar" ? "rtl" : "ltr"), o(4), S(" ", f(5, 9, "Session Drop-Off"), " "), o(3), m("items", n.breadcrumbItems), o(), m("ngIf", n.metricCards.length), o(), m("tblData", n.filteredSessionDropOffData)("tblHeader", n.tableColumns), o(), m("ngIf", n.sessionDropOffMgmt));
  }, dependencies: [x, T, M, k, re, te, ie], styles: [`/* src/app/layouts/session-drop-off/session-drop-off/session-drop-off-list/session-drop-off-list.component.scss */
.no-wrap {
  white-space: nowrap;
}
.rtl-mode {
  direction: rtl;
}
.session-drop-off-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.session-drop-off-title {
  white-space: nowrap;
}
.header-actions {
  display: flex;
  align-items: center;
}
.rtl-mode .session-drop-off-header {
  direction: rtl;
}
.rtl-mode .header-actions {
  justify-content: flex-start;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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
.rtl-mode .metric-icon {
  order: -1;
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
var Oe = [{ path: "", redirectTo: "session-drop-off-list", pathMatch: "full" }, { path: "session-drop-off-list", component: E }], F = class i4 {
  static \u0275fac = function(e) {
    return new (e || i4)();
  };
  static \u0275mod = w({ type: i4 });
  static \u0275inj = C({ imports: [z.forChild(Oe), z] });
};
var de = class i5 {
  static \u0275fac = function(e) {
    return new (e || i5)();
  };
  static \u0275mod = w({ type: i5 });
  static \u0275inj = C({ imports: [x, F, Z, X] });
};
export { de as SessionDropOffModule };
