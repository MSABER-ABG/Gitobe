import { i as Me } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { b as xe } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import { a as Se } from "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as Y } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as m } from "./chunk-PTT3WOP2.js";
import { $a as F, A as G, Ib as we, La as be, Qc as Ce, Tb as Ne, _b as U, db as k, eb as ye, kf as _ } from "./chunk-5S4GQOVQ.js";
import { d as me, i as $, l as X } from "./chunk-TUP6XBKB.js";
import { F as he, i as ge, j as ue, l as x, n as ve, s as fe } from "./chunk-DHALEJER.js";
import { $b as u, Fa as B, Fd as pe, Ga as j, Gd as M, Jb as b, Kc as L, Ma as z, Mc as C, Nb as s, Nc as le, Ob as ae, Rd as T, Uc as l, Vc as d, Zb as a, _b as o, ae as ce, dc as V, gc as D, ic as g, jb as oe, jd as de, la as re, ma as R, qa as ne, qb as n, ra as I, rb as f, va as S, wa as H, wc as p, xc as v, yc as N, zc as se } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as w, b as W, k as Q } from "./chunk-UD2GZIDF.js";
function Ie(i8, e) {
  if (i8 & 1 && (a(0, "div", 9), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.errorMessage, `
`);
  }
}
function Le(i8, e) {
  if (i8 & 1 && (a(0, "div", 10), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.successMessage, `
`);
  }
}
var q = class i {
  errorMessage = "";
  successMessage = "";
  ngOnInit() {
  }
  static \u0275fac = function(t) {
    return new (t || i)();
  };
  static \u0275cmp = S({ type: i, selectors: [["app-noise-word-handling"]], decls: 14, vars: 8, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "card-body"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"]], template: function(t, r) {
    t & 1 && (b(0, Ie, 2, 1, "div", 0)(1, Le, 2, 1, "div", 1), a(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h4", 7), p(8), l(9, "aceTranslate"), o()(), a(10, "div", 8)(11, "p"), p(12), l(13, "aceTranslate"), o()()()()()()), t & 2 && (s("ngIf", r.errorMessage), n(), s("ngIf", r.successMessage), n(7), v(d(9, 4, "Noise Word Handling")), n(4), v(d(13, 6, "Noise Word Handling content goes here")));
  }, dependencies: [M, _] });
};
var A = class i2 {
  constructor(e) {
    this.http = e;
  }
  getNoiseWords() {
    return this.http.get(`${m.baseUrl}${m.noiseWords.base}`);
  }
  getNoiseWord(e) {
    return this.http.get(`${m.baseUrl}${m.noiseWords.base}/${e}`);
  }
  createNoiseWord(e) {
    return this.http.post(`${m.baseUrl}${m.noiseWords.base}`, e);
  }
  updateNoiseWord(e, t) {
    return this.http.put(`${m.baseUrl}${m.noiseWords.base}/${e}`, t);
  }
  deleteNoiseWord(e) {
    return this.http.delete(`${m.baseUrl}${m.noiseWords.base}/${e}`);
  }
  toggleEnabled(e, t) {
    return this.http.patch(`${m.baseUrl}${m.noiseWords.base}/${e}/enabled?enabled=${t}`, {});
  }
  getCategories() {
    return this.http.get(`${m.baseUrl}${m.noiseWords.categories}`);
  }
  getNoiseLogs() {
    return this.http.get(`${m.baseUrl}${m.noiseWords.logs}`);
  }
  static \u0275fac = function(t) {
    return new (t || i2)(ne(ce));
  };
  static \u0275prov = re({ token: i2, factory: i2.\u0275fac, providedIn: "root" });
};
var Fe = (i8) => ({ label: i8 }), ke = (i8) => [i8];
function Ee(i8, e) {
  if (i8 & 1 && (a(0, "div", 10), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.errorMessage, " ");
  }
}
function Ae(i8, e) {
  if (i8 & 1 && (a(0, "div", 11), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.successMessage, " ");
  }
}
function Oe(i8, e) {
  if (i8 & 1) {
    let t = V();
    a(0, "app-dialog-container", 12), D("closeEvent", function() {
      B(t);
      let c = g();
      return j(c.closeDialog());
    }), o();
  }
  if (i8 & 2) {
    let t = g();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var O = class i3 {
  constructor(e, t, r) {
    this.modal = e;
    this.svc = t;
    this.translationService = r;
  }
  destroyRef = I(z);
  pageRefreshService = I(Y);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  loading = false;
  noiseWords = [];
  categories = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "name", displayName: "Noise Word Name", actualName: "name", property: "name", canExport: true, canSort: true }, { fieldName: "word", displayName: "Word", actualName: "word", property: "word", canExport: true, canSort: true }, { fieldName: "normalizedWord", displayName: "Normalized", actualName: "normalizedWord", property: "normalizedWord", canExport: true, canSort: true }, { fieldName: "language", displayName: "Language", actualName: "language", property: "language", canExport: true, canSort: true }, { fieldName: "categoryText", displayName: "Category", actualName: "categoryText", property: "categoryText", canExport: true, canSort: true }, { fieldName: "severity", displayName: "Severity", actualName: "severity", property: "severity", canExport: true, canSort: true }, { fieldName: "enabledText", displayName: "Enabled", actualName: "enabledText", property: "enabledText", canExport: true, canSort: true, severityInfo: xe }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  tblData = [];
  successMessageTimer = null;
  ngOnInit() {
    this.tblHeader = this.tblHeader.map((e) => W(w({}, e), { displayName: this.translationService.translate(e.displayName) })), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("noise-word-library").pipe(G(this.destroyRef)).subscribe(() => this.reloadPageData()), this.destroyRef.onDestroy(() => this.clearSuccessMessageTimer());
  }
  reloadPageData() {
    this.loadCategories(), this.loadNoiseWords();
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e, r = this.noiseWords.find((c) => c.id === t?.id);
    r && this.openForm("view", w({}, r));
  }
  onEdit(e) {
    let t = e?.data ?? e, r = this.noiseWords.find((c) => c.id === t?.id);
    r && this.openForm("edit", w({}, r));
  }
  deleteRow = (e) => Q(this, null, function* () {
    e && this.svc.deleteNoiseWord(e).subscribe({ next: () => {
      this.showSuccessMessage(this.translationService.translate("Noise word deleted.")), this.errorMessage = null, this.loadNoiseWords();
    }, error: (t) => {
      console.error("Failed to delete noise word", t), this.errorMessage = this.translationService.translate("Failed to delete noise word."), this.clearSuccessMessage();
    } });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadCategories() {
    this.svc.getCategories().subscribe({ next: (e) => {
      this.categories = e?.data || [], this.refreshTable();
    }, error: (e) => {
      console.error("Failed to load categories", e);
    } });
  }
  loadNoiseWords() {
    this.loading = true, this.svc.getNoiseWords().subscribe({ next: (e) => {
      this.noiseWords = e?.data || [], this.refreshTable(), this.loading = false;
    }, error: (e) => {
      console.error("Failed to load noise words", e), this.errorMessage = this.translationService.translate("Failed to load noise words."), this.loading = false;
    } });
  }
  openForm(e, t) {
    return Q(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Noise Word") : e === "edit" ? this.translationService.translate("Edit Noise Word") : this.translationService.translate("Noise Word Details");
      let r = yield this.modal.getComponentByName("NoiseWordFormComponent");
      if (!r) {
        this.errorMessage = this.translationService.translate("NoiseWordFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, noiseWordData: t ?? null, categories: this.categories, onSave: (c) => this.onSaved(e, c), onCancel: () => this.closeDialog() }, this.dialogComponent = r;
    });
  }
  onSaved(e, t) {
    e !== "view" && (e === "create" ? this.svc.createNoiseWord(t).subscribe({ next: () => {
      this.showSuccessMessage(this.translationService.translate("Noise word created.")), this.errorMessage = null, this.loadNoiseWords(), this.closeDialog();
    }, error: (r) => {
      console.error("Failed to create noise word", r), this.errorMessage = this.translationService.translate("Failed to create noise word."), this.clearSuccessMessage();
    } }) : this.svc.updateNoiseWord(t.id, t).subscribe({ next: () => {
      this.showSuccessMessage(this.translationService.translate("Noise word updated.")), this.errorMessage = null, this.loadNoiseWords(), this.closeDialog();
    }, error: (r) => {
      console.error("Failed to update noise word", r), this.errorMessage = this.translationService.translate("Failed to update noise word."), this.clearSuccessMessage();
    } }));
  }
  showSuccessMessage(e) {
    this.clearSuccessMessageTimer(), this.successMessage = e, this.successMessageTimer = setTimeout(() => this.clearSuccessMessage(), 5e3);
  }
  clearSuccessMessage() {
    this.clearSuccessMessageTimer(), this.successMessage = null;
  }
  clearSuccessMessageTimer() {
    this.successMessageTimer && (clearTimeout(this.successMessageTimer), this.successMessageTimer = null);
  }
  translateLanguage(e) {
    let t = (e ?? "").toString().trim().toLowerCase();
    return t === "en" ? this.translationService.translate("English") : t === "ar" ? this.translationService.translate("Arabic") : t === "fr" ? this.translationService.translate("French") : t === "de" ? this.translationService.translate("German") : e || "-";
  }
  categoryText(e) {
    return e ? this.categories.find((t) => t.categoryId === e)?.categoryDesc ?? this.translationService.translate("Unassigned") : this.translationService.translate("Unassigned");
  }
  refreshTable() {
    this.tblData = this.noiseWords.map((e, t) => W(w({}, e), { rowNumber: t + 1, language: this.translateLanguage(e.language), enabledText: e.enabled ? this.translationService.translate("Yes") : this.translationService.translate("No"), categoryText: e.category || this.categoryText(e.categoryId), tblAction: true }));
  }
  static \u0275fac = function(t) {
    return new (t || i3)(f(Me), f(A), f(F));
  };
  static \u0275cmp = S({ type: i3, selectors: [["app-noise-word-library"]], standalone: true, features: [L], decls: 13, vars: 23, consts: [[1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, r) {
    t & 1 && (a(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), p(4), l(5, "aceTranslate"), o()(), a(6, "div", 4), u(7, "app-breadcrumb", 5), l(8, "aceTranslate"), o()(), b(9, Ee, 2, 1, "div", 6)(10, Ae, 2, 1, "div", 7), a(11, "app-tablev2", 8), D("onAdd", function() {
      return r.onAddNewClick();
    })("onViewClick", function(y) {
      return r.onView(y);
    })("onModifyClick", function(y) {
      return r.onEdit(y);
    }), o(), b(12, Oe, 1, 4, "app-dialog-container", 9), o()), t & 2 && (n(4), v(d(5, 15, "Noise Word Library")), n(3), s("items", C(21, ke, C(19, Fe, d(8, 17, "Library")))), n(2), s("ngIf", r.errorMessage), n(), s("ngIf", r.successMessage), n(), s("tblHeader", r.tblHeader)("tblData", r.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", r.deleteRow), n(), s("ngIf", r.dialogComponent));
  }, dependencies: [T, M, _, k, be, U] });
};
var Re = (i8) => ({ label: i8 }), He = (i8) => [i8];
function Be(i8, e) {
  if (i8 & 1 && (a(0, "div", 13), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.errorMessage, " ");
  }
}
function je(i8, e) {
  if (i8 & 1 && (a(0, "div", 14), p(1), o()), i8 & 2) {
    let t = g();
    n(), N(" ", t.successMessage, " ");
  }
}
function ze(i8, e) {
  if (i8 & 1 && (a(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "span", 20), p(4), o(), a(5, "span", 21), p(6), o(), a(7, "span", 22), p(8), o()(), u(9, "div", 23), o()()), i8 & 2) {
    let t = e.$implicit;
    n(4), v(t.label), n(2), se("", t.value, "", t.suffix || "", ""), n(2), v(t.description), n(), ae("background-color", t.color), s("innerHTML", t.icon, oe);
  }
}
function Ve(i8, e) {
  if (i8 & 1 && (a(0, "div", 15), b(1, ze, 10, 7, "div", 16), o()), i8 & 2) {
    let t = g();
    n(), s("ngForOf", t.metricCards);
  }
}
var P = class i4 {
  constructor(e, t, r, c) {
    this.svc = e;
    this.router = t;
    this.sanitizer = r;
    this.translationService = c;
  }
  destroyRef = I(z);
  pageRefreshService = I(Y);
  loading = false;
  errorMessage = "";
  successMessage = "";
  logs = [];
  metricCards = [];
  icons = { total: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><path d="M12 8v4m0 4h.01" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>', users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', week: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="white" stroke-width="1.5"/><line x1="16" y1="2" x2="16" y2="6" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="8" y1="2" x2="8" y2="6" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="3" y1="10" x2="21" y2="10" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>', today: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><polyline points="12 6 12 12 16 14" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  tblHeader = [{ fieldName: "rowNumber", displayName: "No.", property: "rowNumber", canExport: false }, { fieldName: "originalMessage", property: "originalMessage", displayName: "Original Message", canSort: true }, { fieldName: "sanitizedMessage", property: "sanitizedMessage", displayName: "Sanitized Message", canSort: true }, { fieldName: "detectedWord", property: "detectedWord", displayName: "Detected Word", canSort: true }, { fieldName: "languageDetected", property: "languageDetected", displayName: "Language", canSort: true }, { fieldName: "actionApplied", property: "actionApplied", displayName: "Action Applied", canSort: true }, { fieldName: "category", property: "category", displayName: "Category", canSort: true }, { fieldName: "timestampText", property: "timestampText", displayName: "Timestamp", canSort: true }, { fieldName: "tblAction", displayName: "Action", property: "tblAction", canExport: false, width: "10%" }];
  tblData = [];
  tableMessageMaxLength = 80;
  ngOnInit() {
    this.tblHeader = this.tblHeader.map((e) => W(w({}, e), { displayName: this.translationService.translate(e.displayName) })), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("noise-word-logs").pipe(G(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  refreshData() {
    this.reloadPageData();
  }
  reloadPageData() {
    this.loadLogs();
  }
  onView(e) {
    let t = e?.data ?? e, r = this.logs.find((c) => c.id === t?.id);
    r && this.router.navigate(["/main/noise-word-handling/logs", r.id], { state: { logData: r } });
  }
  loadLogs() {
    this.loading = true, this.svc.getNoiseLogs().subscribe({ next: (e) => {
      this.logs = e?.data || [], this.refreshTable(), this.buildMetricCards(this.logs), this.loading = false;
    }, error: (e) => {
      console.error("Failed to load noise logs", e), this.errorMessage = this.translationService.translate("Failed to load noise logs."), this.loading = false;
    } });
  }
  buildMetricCards(e) {
    let t = e.length, r = new Set(e.map((h) => h.userId).filter(Boolean)).size, c = /* @__PURE__ */ new Date(), y = new Date(c.getFullYear(), c.getMonth(), c.getDate()), ie = new Date(y);
    ie.setDate(y.getDate() - 6);
    let We = e.filter((h) => h.timestamp && new Date(h.timestamp) >= ie).length, De = e.filter((h) => h.timestamp && new Date(h.timestamp) >= y).length;
    this.metricCards = [{ label: "Total Logs", value: t, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.total), description: "Total noise word log entries", color: "#FF9500" }, { label: "Unique Users", value: r, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.users), description: "Distinct users who triggered noise words", color: "#1BC47D" }, { label: "This Week", value: We, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.week), description: "Logs in the last 7 days", color: "#3366FF" }, { label: "Today", value: De, icon: this.sanitizer.bypassSecurityTrustHtml(this.icons.today), description: "Logs recorded today", color: "#DC3545" }].map((h) => W(w({}, h), { label: this.translationService.translate(h.label), description: this.translationService.translate(h.description) }));
  }
  refreshTable() {
    this.tblData = this.logs.map((e, t) => W(w({}, e), { rowNumber: t + 1, originalMessageFull: e.originalMessage ?? "", originalMessage: this.truncateTableText(e.originalMessage, this.tableMessageMaxLength), sanitizedMessage: e.sanitizedMessage || "-", category: e.category || "-", languageDetected: this.translateLanguage(e.languageDetected), timestampText: Se(e.timestamp ?? null, "-"), tblAction: true }));
  }
  translateLanguage(e) {
    let t = (e ?? "").toString().trim().toLowerCase();
    return t === "en" ? this.translationService.translate("English") : t === "ar" ? this.translationService.translate("Arabic") : t === "fr" ? this.translationService.translate("French") : t === "de" ? this.translationService.translate("German") : e || "-";
  }
  truncateTableText(e, t) {
    let r = String(e ?? "");
    return r.length > t ? `${r.slice(0, t).trimEnd()}...` : r;
  }
  static \u0275fac = function(t) {
    return new (t || i4)(f(A), f($), f(me), f(F));
  };
  static \u0275cmp = S({ type: i4, selectors: [["app-noise-word-logs"]], standalone: true, features: [L], decls: 16, vars: 22, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["class", "metrics-grid mb-3", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblHeader", "tblData", "rows", "paginator", "canExport", "canRefresh", "refreshData", "enableColumnSort", "caseInsensitiveSort"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon", 3, "innerHTML"]], template: function(t, r) {
    t & 1 && (a(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), p(7), l(8, "aceTranslate"), o()(), a(9, "div", 7), u(10, "app-breadcrumb", 8), l(11, "aceTranslate"), o()(), b(12, Be, 2, 1, "div", 9)(13, je, 2, 1, "div", 10)(14, Ve, 2, 1, "div", 11), a(15, "app-tablev2", 12), D("onViewClick", function(y) {
      return r.onView(y);
    }), o()()()()()), t & 2 && (n(7), v(d(8, 14, "Noise Word Logs")), n(3), s("items", C(20, He, C(18, Re, d(11, 16, "Logs")))), n(2), s("ngIf", r.errorMessage), n(), s("ngIf", r.successMessage), n(), s("ngIf", r.metricCards.length), n(), s("tblHeader", r.tblHeader)("tblData", r.tblData)("rows", 10)("paginator", true)("canExport", true)("canRefresh", true)("refreshData", r.refreshData.bind(r))("enableColumnSort", true)("caseInsensitiveSort", true));
  }, dependencies: [T, pe, M, _, U, k], styles: [`

.metrics-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  width: 100%;
}
.metric-card-wrapper[_ngcontent-%COMP%] {
  display: flex;
}
.metric-box[_ngcontent-%COMP%] {
  height: 120px;
  display: flex;
  align-items: center;
  border-radius: 5px;
  background-color: var(--white-color);
  box-shadow: 3px 3px 3px var(--default-shadow-color);
  padding: 0 20px;
  justify-content: space-between;
  width: 100%;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.metric-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
}
.metric-value[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: var(--primary-light-1, #80868E);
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
}
.metric-icon[_ngcontent-%COMP%] {
  width: 40px;
  height: 40px;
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
}`] });
};
var $e = (i8) => ({ label: i8, url: "/main/noise-word-handling/logs" }), Ge = (i8) => ({ label: i8 }), Ue = (i8, e) => [i8, e];
function Ye(i8, e) {
  if (i8 & 1) {
    let t = V();
    a(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "span", 5), p(5), l(6, "aceTranslate"), o()(), a(7, "div", 6)(8, "app-button", 7), l(9, "aceTranslate"), D("btnClick", function() {
      B(t);
      let c = g();
      return j(c.goBack());
    }), o(), u(10, "app-breadcrumb", 8), l(11, "aceTranslate"), l(12, "aceTranslate"), o()(), a(13, "form", 9)(14, "div", 10)(15, "div", 11)(16, "div", 12)(17, "div", 13)(18, "h6", 14), p(19), l(20, "aceTranslate"), o()(), a(21, "div", 15), u(22, "app-input", 16), l(23, "aceTranslate"), u(24, "app-input", 17), l(25, "aceTranslate"), u(26, "app-input", 18), l(27, "aceTranslate"), u(28, "app-input", 19), l(29, "aceTranslate"), u(30, "app-input", 20), l(31, "aceTranslate"), o()()()(), a(32, "div", 10)(33, "div", 21)(34, "div", 12)(35, "div", 13)(36, "h6", 14), p(37), l(38, "aceTranslate"), o()(), a(39, "div", 15), u(40, "app-input", 22), o()()(), a(41, "div", 21)(42, "div", 12)(43, "div", 13)(44, "h6", 14), p(45), l(46, "aceTranslate"), o()(), a(47, "div", 15), u(48, "app-input", 23), o()()()()()()();
  }
  if (i8 & 2) {
    let t = g();
    n(5), v(d(6, 33, "Log Details")), n(3), s("buttonText", d(9, 35, "Back")), n(2), s("items", le(61, Ue, C(57, $e, d(11, 37, "Logs")), C(59, Ge, d(12, 39, "Log Details")))), n(3), s("formGroup", t.form), n(6), v(d(20, 41, "Detection Details")), n(3), s("hasLabel", true)("inputLabel", d(23, 43, "Detected Word"))("disabledInput", true)("parentFormGroup", t.form), n(2), s("hasLabel", true)("inputLabel", d(25, 45, "Language"))("disabledInput", true)("parentFormGroup", t.form), n(2), s("hasLabel", true)("inputLabel", d(27, 47, "Action Applied"))("disabledInput", true)("parentFormGroup", t.form), n(2), s("hasLabel", true)("inputLabel", d(29, 49, "Category"))("disabledInput", true)("parentFormGroup", t.form), n(2), s("hasLabel", true)("inputLabel", d(31, 51, "Timestamp"))("disabledInput", true)("parentFormGroup", t.form), n(7), v(d(38, 53, "Original Message")), n(3), s("hasLabel", false)("disabledInput", true)("parentFormGroup", t.form), n(5), v(d(46, 55, "Sanitized Message")), n(3), s("hasLabel", false)("disabledInput", true)("parentFormGroup", t.form);
  }
}
var K = class i5 {
  constructor(e, t, r) {
    this.router = e;
    this.cdr = t;
    this.translationService = r;
  }
  log = null;
  form = new ue({ id: new x({ value: "", disabled: true }), timestamp: new x({ value: "", disabled: true }), detectedWord: new x({ value: "", disabled: true }), languageDetected: new x({ value: "", disabled: true }), actionApplied: new x({ value: "", disabled: true }), category: new x({ value: "", disabled: true }), originalMessage: new x({ value: "", disabled: true }), sanitizedMessage: new x({ value: "", disabled: true }) });
  ngOnInit() {
    let e = history.state;
    if (this.log = e?.logData ?? null, !this.log) {
      this.router.navigate(["/main/noise-word-handling/logs"]);
      return;
    }
    this.form.patchValue({ id: this.log.id?.toString() ?? "", timestamp: this.log.timestamp ? new Date(this.log.timestamp).toLocaleString() : "--", detectedWord: this.log.detectedWord || "--", languageDetected: this.translateLanguage(this.log.languageDetected), actionApplied: this.log.actionApplied ?? "", category: this.log.category || "--", originalMessage: this.log.originalMessage ?? "", sanitizedMessage: this.log.sanitizedMessage ?? "" }, { emitEvent: false }), this.wakeInputs();
  }
  translateLanguage(e) {
    let t = (e ?? "").toString().trim().toLowerCase();
    return t === "en" ? this.translationService.translate("English") : t === "ar" ? this.translationService.translate("Arabic") : t === "fr" ? this.translationService.translate("French") : t === "de" ? this.translationService.translate("German") : e || "--";
  }
  wakeInputs() {
    setTimeout(() => {
      this.form.enable({ emitEvent: false });
      for (let e of Object.keys(this.form.controls)) {
        let t = this.form.get(e);
        t && t.setValue(t.value, { emitEvent: true });
      }
      this.form.disable({ emitEvent: false }), this.cdr.detectChanges();
    }, 0);
  }
  goBack() {
    this.router.navigate(["/main/noise-word-handling/logs"]);
  }
  static \u0275fac = function(t) {
    return new (t || i5)(f($), f(de), f(F));
  };
  static \u0275cmp = S({ type: i5, selectors: [["app-noise-word-log-detail"]], standalone: true, features: [L], decls: 1, vars: 1, consts: [["class", "container-fluid", 4, "ngIf"], [1, "container-fluid"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], [3, "formGroup"], [1, "row"], [1, "col-md-12"], [1, "card", "mb-3"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], ["inputType", "text", "modeType", "view", "parentFormControl", "detectedWord", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "languageDetected", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "actionApplied", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "category", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "timestamp", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], [1, "col-md-6"], ["inputType", "textarea", "modeType", "view", "parentFormControl", "originalMessage", 3, "hasLabel", "disabledInput", "parentFormGroup"], ["inputType", "textarea", "modeType", "view", "parentFormControl", "sanitizedMessage", 3, "hasLabel", "disabledInput", "parentFormGroup"]], template: function(t, r) {
    t & 1 && b(0, Ye, 49, 64, "div", 0), t & 2 && s("ngIf", r.log);
  }, dependencies: [T, M, he, ve, ge, fe, _, ye, we, k] });
};
var qe = [{ path: "", component: q }, { path: "library", component: O }, { path: "logs", component: P }, { path: "logs/:id", component: K }], J = class i6 {
  static \u0275fac = function(t) {
    return new (t || i6)();
  };
  static \u0275mod = H({ type: i6 });
  static \u0275inj = R({ imports: [X.forChild(qe), X] });
};
var _e = class i7 {
  static \u0275fac = function(t) {
    return new (t || i7)();
  };
  static \u0275mod = H({ type: i7 });
  static \u0275inj = R({ imports: [T, J, Ne, Ce, O, P] });
};
export { _e as NoiseWordHandlingModule };
