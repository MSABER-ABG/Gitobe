import { h as L, i as Q } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { b as G } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as B } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as H, A as O, La as k, _b as _, db as U, kf as j } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as x, Fa as A, Ga as M, Gd as V, Jb as v, Kc as P, Ma as T, Mc as h, Nb as s, Rd as R, Uc as C, Vc as b, Zb as l, _b as n, dc as N, gc as y, ic as d, pc as D, qb as o, qc as I, ra as g, rb as c, rc as E, va as w, wc as p, xc as q, yc as f } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as F, b as S, k as u } from "./chunk-UD2GZIDF.js";
var Y = (a2) => ({ label: a2 }), K = (a2) => [a2];
function J(a2, e) {
  if (a2 & 1 && (l(0, "div", 13), p(1), n()), a2 & 2) {
    let t = d();
    o(), f(" ", t.errorMessage, " ");
  }
}
function W(a2, e) {
  if (a2 & 1 && (l(0, "div", 14), p(1), n()), a2 & 2) {
    let t = d();
    o(), f(" ", t.successMessage, " ");
  }
}
function X(a2, e) {
  if (a2 & 1) {
    let t = N();
    l(0, "app-dialog-container", 15), y("closeEvent", function() {
      A(t);
      let r = d();
      return M(r.closeDialog());
    }), n();
  }
  if (a2 & 2) {
    let t = d();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var z = class a {
  constructor(e, t, i) {
    this.modal = e;
    this.svc = t;
    this.translationService = i;
  }
  destroyRef = g(T);
  pageRefreshService = g(B);
  table;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.tblHeader = this.buildTableHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("faq-categories").pipe(O(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100]);
  }
  loadItems() {
    this.svc.getAll().subscribe({ next: (e) => {
      this.items = this.extractList(e), this.refreshTable();
    }, error: () => this.errorMessage = this.t("Failed to load user guide categories.") });
  }
  reloadPageData() {
    this.loadItems();
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("view", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load category.") });
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("edit", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load category.") });
  }
  deleteRow = (e) => u(this, null, function* () {
    e && this.svc.delete(e).subscribe({ next: () => {
      this.successMessage = this.t("Category deleted."), this.errorMessage = null, this.loadItems();
    }, error: () => this.errorMessage = this.t("Delete failed.") });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return u(this, null, function* () {
      this.modalTitle = e === "create" ? this.t("Add User Guide Category") : e === "edit" ? this.t("Edit User Guide Category") : this.t("User Guide Category Details");
      let i = yield this.modal.getComponentByName("FaqCategoryFormComponent");
      if (!i) {
        this.errorMessage = this.t("FaqCategoryFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, categoryData: t ?? null, onSave: (r) => this.onSaved(e, r), onCancel: () => this.closeDialog() }, this.dialogComponent = i;
    });
  }
  onSaved(e, t) {
    if (e === "view") return;
    (e === "create" ? this.svc.create(t) : this.svc.update(t.id, t)).subscribe({ next: () => {
      this.successMessage = e === "create" ? this.t("Category created.") : this.t("Category updated."), this.errorMessage = null, this.loadItems(), this.closeDialog();
    }, error: () => this.errorMessage = this.t("Save failed.") });
  }
  refreshTable() {
    let e = Array.isArray(this.items) ? this.items : [];
    this.tblData = e.map((t, i) => S(F({}, t), { rowNumber: i + 1, isActiveText: t.isActive ? this.t("Yes") : this.t("No"), tblAction: true }));
  }
  buildTableHeaders() {
    return [{ fieldName: "rowNumber", displayName: this.t("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "nameEn", displayName: this.t("Name (English)"), property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.t("Name (Native)"), property: "nameNative", canExport: true, canSort: true }, { fieldName: "slug", displayName: this.t("Slug"), property: "slug", canExport: true, canSort: true }, { fieldName: "sortOrder", displayName: this.t("Sort Order"), property: "sortOrder", canExport: true, canSort: true, width: "10%" }, { fieldName: "isActiveText", displayName: this.t("Active"), property: "isActiveText", canExport: true, canSort: true, severityInfo: G }, { fieldName: "tblAction", displayName: this.t("Action"), property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  }
  t(e) {
    return this.translationService.translate(e);
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  static \u0275fac = function(t) {
    return new (t || a)(c(Q), c(L), c(H));
  };
  static \u0275cmp = w({ type: a, selectors: [["app-faq-categories"]], viewQuery: function(t, i) {
    if (t & 1 && D(_, 5), t & 2) {
      let r;
      I(r = E()) && (i.table = r.first);
    }
  }, standalone: true, features: [P], decls: 16, vars: 23, consts: [[1, "container-fluid", "faq-categories"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, i) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), p(7), C(8, "aceTranslate"), n()(), l(9, "div", 7), x(10, "app-breadcrumb", 8), C(11, "aceTranslate"), n()(), v(12, J, 2, 1, "div", 9)(13, W, 2, 1, "div", 10), l(14, "app-tablev2", 11), y("onAdd", function() {
      return i.onAddNewClick();
    })("onViewClick", function(m) {
      return i.onView(m);
    })("onModifyClick", function(m) {
      return i.onEdit(m);
    }), n(), v(15, X, 1, 4, "app-dialog-container", 12), n()()()()), t & 2 && (o(7), q(b(8, 15, "User Guide Library Categories")), o(3), s("items", h(21, K, h(19, Y, b(11, 17, "User Guide Library Categories")))), o(2), s("ngIf", i.errorMessage), o(), s("ngIf", i.successMessage), o(), s("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", i.deleteRow), o(), s("ngIf", i.dialogComponent));
  }, dependencies: [R, V, k, _, U, j], styles: [`@charset "UTF-8";


`] });
};
export { z as FaqCategoriesComponent };
