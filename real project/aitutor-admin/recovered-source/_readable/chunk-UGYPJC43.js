import { i as K } from "./chunk-AKL4ELOC.js";
import { a as L, c as U } from "./chunk-AHHLLOTN.js";
import { a as Q } from "./chunk-7WX5TWQS.js";
import { a as z } from "./chunk-2RCS2FTY.js";
import { $a as B, A as k, La as q, _b as b, db as j, kf as H } from "./chunk-5S4GQOVQ.js";
import { $b as D, Fa as I, Ga as w, Gd as R, Jb as v, Kc as V, Ma as M, Mc as h, Nb as s, Rd as O, Uc as T, Vc as C, Zb as l, _b as o, dc as A, gc as g, ic as m, pc as x, qb as n, qc as E, ra as d, rb as f, rc as P, va as N, wc as c, xc as F, yc as y } from "./chunk-PUA2KXK5.js";
import { a as _, b as S, k as u } from "./chunk-UD2GZIDF.js";
var G = (i2) => ({ label: i2 }), J = (i2) => [i2];
function W(i2, e) {
  if (i2 & 1 && (l(0, "div", 13), c(1), o()), i2 & 2) {
    let t = m();
    n(), y(" ", t.errorMessage, " ");
  }
}
function X(i2, e) {
  if (i2 & 1 && (l(0, "div", 14), c(1), o()), i2 & 2) {
    let t = m();
    n(), y(" ", t.successMessage, " ");
  }
}
function Z(i2, e) {
  if (i2 & 1) {
    let t = A();
    l(0, "app-dialog-container", 15), g("closeEvent", function() {
      I(t);
      let a = m();
      return w(a.closeDialog());
    }), o();
  }
  if (i2 & 2) {
    let t = m();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var Y = class i {
  constructor(e, t) {
    this.modal = e;
    this.systemConfigService = t;
  }
  destroyRef = d(M);
  pageRefreshService = d(z);
  translationService = d(B);
  table;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.t("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "termName", displayName: this.t("Term Name"), property: "termName", canExport: true, canSort: true }, { fieldName: "termNameNative", displayName: this.t("Term Name (Native)"), property: "termNameNative", canExport: true, canSort: true }, { fieldName: "status", displayName: this.t("Status"), property: "status", canExport: true, canSort: true, severityInfo: U }, { fieldName: "tblAction", displayName: this.t("Action"), property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  tblData = [];
  t(e) {
    return this.translationService.translate(e);
  }
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("terms").pipe(k(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100]);
  }
  loadItems() {
    this.systemConfigService.getTerms(false).subscribe({ next: (e) => {
      this.items = this.extractList(e), this.refreshTable();
    }, error: () => {
      this.errorMessage = this.t("Failed to load terms.");
    } });
  }
  reloadPageData() {
    this.loadItems();
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.termId && this.systemConfigService.getTermById(t.termId).subscribe({ next: (r) => void this.openForm("view", this.normalizeOne(r)), error: () => {
      this.errorMessage = this.t("Failed to load term.");
    } });
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.termId && this.systemConfigService.getTermById(t.termId).subscribe({ next: (r) => void this.openForm("edit", this.normalizeOne(r)), error: () => {
      this.errorMessage = this.t("Failed to load term.");
    } });
  }
  deleteRow = (e) => u(this, null, function* () {
    e && this.systemConfigService.deleteTerm(e).subscribe({ next: () => {
      this.successMessage = this.t("Term deleted."), this.errorMessage = null, this.loadItems();
    }, error: () => {
      this.errorMessage = this.t("Delete failed.");
    } });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return u(this, null, function* () {
      this.modalTitle = e === "create" ? this.t("Add Term") : e === "edit" ? this.t("Edit Term") : this.t("Term Details");
      let r = yield this.modal.getComponentByName("TermFormComponent");
      if (!r) {
        this.errorMessage = this.t("TermFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, termData: t ?? null, onSave: (a) => this.onSaved(e, a), onCancel: () => this.closeDialog() }, this.dialogComponent = r;
    });
  }
  onSaved(e, t) {
    if (e === "view") return;
    let r = { termName: t.termName, termNameNative: t.termNameNative, status: t.status };
    (e === "create" ? this.systemConfigService.createTerm(r) : this.systemConfigService.updateTerm(t.termId, r)).subscribe({ next: () => {
      this.successMessage = e === "create" ? this.t("Term created.") : this.t("Term updated."), this.errorMessage = null, this.loadItems(), this.closeDialog();
    }, error: () => {
      this.errorMessage = this.t("Save failed.");
    } });
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => S(_({}, e), { rowNumber: t + 1, termName: e.termName || "-", termNameNative: e.termNameNative || "-", status: L(e.status || "INACTIVE"), id: e.termId, tblAction: true }));
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  static \u0275fac = function(t) {
    return new (t || i)(f(K), f(Q));
  };
  static \u0275cmp = N({ type: i, selectors: [["app-terms"]], viewQuery: function(t, r) {
    if (t & 1 && x(b, 5), t & 2) {
      let a;
      E(a = P()) && (r.table = a.first);
    }
  }, standalone: true, features: [V], decls: 16, vars: 23, consts: [[1, "container-fluid", "terms-page"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "termId", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, r) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), c(7), T(8, "aceTranslate"), o()(), l(9, "div", 7), D(10, "app-breadcrumb", 8), T(11, "aceTranslate"), o()(), v(12, W, 2, 1, "div", 9)(13, X, 2, 1, "div", 10), l(14, "app-tablev2", 11), g("onAdd", function() {
      return r.onAddNewClick();
    })("onViewClick", function(p) {
      return r.onView(p);
    })("onModifyClick", function(p) {
      return r.onEdit(p);
    }), o(), v(15, Z, 1, 4, "app-dialog-container", 12), o()()()()), t & 2 && (n(7), F(C(8, 15, "Terms")), n(3), s("items", h(21, J, h(19, G, C(11, 17, "Terms")))), n(2), s("ngIf", r.errorMessage), n(), s("ngIf", r.successMessage), n(), s("tblHeader", r.tblHeader)("tblData", r.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", r.deleteRow), n(), s("ngIf", r.dialogComponent));
  }, dependencies: [O, R, q, b, j, H] });
};
export { Y as a };
