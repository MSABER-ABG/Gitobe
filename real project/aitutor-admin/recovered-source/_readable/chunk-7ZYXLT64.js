import { i as L } from "./chunk-AKL4ELOC.js";
import { b as w } from "./chunk-AHHLLOTN.js";
import { a as d } from "./chunk-PTT3WOP2.js";
import { $a as U, La as H, _b as Q, db as Y, kf as z } from "./chunk-5S4GQOVQ.js";
import { $b as F, Fa as N, Ga as E, Gd as R, Jb as h, Kc as k, Mc as D, Nb as s, Rd as j, Uc as C, Vc as _, Zb as l, _b as n, ae as B, dc as V, gc as g, ic as p, la as I, pc as q, qa as M, qb as r, qc as P, ra as S, rb as f, rc as O, va as T, wc as c, x as v, xc as $, yc as b } from "./chunk-PUA2KXK5.js";
import { a as A, b as x, k as y } from "./chunk-UD2GZIDF.js";
var u = class a {
  constructor(e) {
    this.http = e;
  }
  endpoints = d.dailyQuote;
  getAll() {
    return this.http.get(`${d.baseUrl}${this.endpoints.all}`).pipe(v((e) => e.data));
  }
  getById(e) {
    return this.http.get(`${d.baseUrl}${this.endpoints.base}/${e}`).pipe(v((t) => t.data));
  }
  create(e) {
    return this.http.post(`${d.baseUrl}${this.endpoints.save}`, e);
  }
  update(e, t) {
    return this.http.put(`${d.baseUrl}${this.endpoints.update}/${e}`, t);
  }
  delete(e) {
    return this.http.delete(`${d.baseUrl}${this.endpoints.delete}/${e}`);
  }
  static \u0275fac = function(t) {
    return new (t || a)(M(B));
  };
  static \u0275prov = I({ token: a, factory: a.\u0275fac, providedIn: "root" });
};
var W = (a3) => ({ label: a3 }), X = (a3) => [a3];
function Z(a3, e) {
  if (a3 & 1 && (l(0, "div", 13), c(1), n()), a3 & 2) {
    let t = p();
    r(), b(" ", t.errorMessage, " ");
  }
}
function ee(a3, e) {
  if (a3 & 1 && (l(0, "div", 14), c(1), n()), a3 & 2) {
    let t = p();
    r(), b(" ", t.successMessage, " ");
  }
}
function te(a3, e) {
  if (a3 & 1) {
    let t = V();
    l(0, "app-dialog-container", 15), g("closeEvent", function() {
      N(t);
      let o = p();
      return E(o.closeDialog());
    }), n();
  }
  if (a3 & 2) {
    let t = p();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var K = class a2 {
  constructor(e, t) {
    this.modal = e;
    this.svc = t;
  }
  translationService = S(U);
  table;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.t("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "quoteEn", displayName: this.t("Quote (EN)"), property: "quoteEn", canExport: true, canSort: true }, { fieldName: "quoteNative", displayName: this.t("Quote (Native)"), property: "quoteNative", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.t("Active"), property: "isActiveText", canExport: true, canSort: true, severityInfo: w }, { fieldName: "isCurrentlyDisplayedText", displayName: this.t("Displayed"), property: "isCurrentlyDisplayedText", canExport: true, canSort: true, severityInfo: w }, { fieldName: "tblAction", displayName: this.t("Action"), property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  tblData = [];
  t(e) {
    return this.translationService.translate(e);
  }
  ngOnInit() {
    this.loadItems();
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100]);
  }
  loadItems() {
    this.svc.getAll().subscribe({ next: (e) => {
      this.items = this.extractList(e), this.refreshTable();
    }, error: () => this.errorMessage = this.t("Failed to load daily quotes.") });
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("view", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load quote.") });
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("edit", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load quote.") });
  }
  deleteRow = (e) => y(this, null, function* () {
    e && this.svc.delete(e).subscribe({ next: () => {
      this.successMessage = this.t("Quote deleted."), this.errorMessage = null, this.loadItems();
    }, error: () => this.errorMessage = this.t("Delete failed.") });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return y(this, null, function* () {
      this.modalTitle = e === "create" ? this.t("Add Daily Quote") : e === "edit" ? this.t("Edit Daily Quote") : this.t("Quote Details");
      let i = yield this.modal.getComponentByName("DailyQuoteFormComponent");
      if (!i) {
        this.errorMessage = this.t("DailyQuoteFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, quoteData: t ?? null, onSave: (o) => this.onSaved(e, o), onCancel: () => this.closeDialog() }, this.dialogComponent = i;
    });
  }
  onSaved(e, t) {
    if (e === "view") return;
    (e === "create" ? this.svc.create(t) : this.svc.update(t.id, t)).subscribe({ next: () => {
      this.successMessage = e === "create" ? this.t("Quote created.") : this.t("Quote updated."), this.errorMessage = null, this.loadItems(), this.closeDialog();
    }, error: () => this.errorMessage = this.t("Save failed.") });
  }
  refreshTable() {
    let e = Array.isArray(this.items) ? this.items : [];
    this.tblData = e.map((t, i) => x(A({}, t), { rowNumber: i + 1, isActiveText: t.isActive ? "Yes" : "No", isCurrentlyDisplayedText: t.isCurrentlyDisplayed ? "Yes" : "No", tblAction: true }));
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  static \u0275fac = function(t) {
    return new (t || a2)(f(L), f(u));
  };
  static \u0275cmp = T({ type: a2, selectors: [["app-daily-quotes"]], viewQuery: function(t, i) {
    if (t & 1 && q(Q, 5), t & 2) {
      let o;
      P(o = O()) && (i.table = o.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid", "daily-quotes"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, i) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), c(7), C(8, "aceTranslate"), n()(), l(9, "div", 7), F(10, "app-breadcrumb", 8), C(11, "aceTranslate"), n()(), h(12, Z, 2, 1, "div", 9)(13, ee, 2, 1, "div", 10), l(14, "app-tablev2", 11), g("onAdd", function() {
      return i.onAddNewClick();
    })("onViewClick", function(m) {
      return i.onView(m);
    })("onModifyClick", function(m) {
      return i.onEdit(m);
    }), n(), h(15, te, 1, 4, "app-dialog-container", 12), n()()()()), t & 2 && (r(7), $(_(8, 15, "Daily Quotes")), r(3), s("items", D(21, X, D(19, W, _(11, 17, "Daily Quotes")))), r(2), s("ngIf", i.errorMessage), r(), s("ngIf", i.successMessage), r(), s("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", i.deleteRow), r(), s("ngIf", i.dialogComponent));
  }, dependencies: [j, R, H, Q, Y, z] });
};
export { K as a };
