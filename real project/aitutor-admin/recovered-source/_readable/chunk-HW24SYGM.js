import { a as J } from "./chunk-WZX3NKUR.js";
import { h as ee, i as te } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { b as Z } from "./chunk-AHHLLOTN.js";
import { a as W } from "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as X } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as Q, A as F, Ib as K, La as H, _b as _, db as z, ib as Y, kf as $ } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { F as U, i as G, j as k, l as S, s as B } from "./chunk-DHALEJER.js";
import { $b as M, Fa as q, Ga as D, Gd as V, Jb as y, Kc as O, Ma as j, Mc as C, Nb as s, Rd as R, Uc as c, Vc as u, Zb as d, _b as l, dc as N, gc as m, ic as g, pc as E, qb as o, qc as x, ra as f, rb as p, rc as L, va as A, wc as v, xc as P, yc as b } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as I, b as T, k as h } from "./chunk-UD2GZIDF.js";
var ae = (r2) => ({ label: r2 }), oe = (r2) => [r2];
function ne(r2, e) {
  if (r2 & 1 && (d(0, "div", 17), v(1), l()), r2 & 2) {
    let t = g();
    o(), b(" ", t.errorMessage, " ");
  }
}
function se(r2, e) {
  if (r2 & 1 && (d(0, "div", 18), v(1), l()), r2 & 2) {
    let t = g();
    o(), b(" ", t.successMessage, " ");
  }
}
function le(r2, e) {
  if (r2 & 1) {
    let t = N();
    d(0, "app-dialog-container", 19), m("closeEvent", function() {
      q(t);
      let a = g();
      return D(a.closeDialog());
    }), l();
  }
  if (r2 & 2) {
    let t = g();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var ie = class r {
  constructor(e, t, i, a, n, w) {
    this.modal = e;
    this.svc = t;
    this.subjectService = i;
    this.categoryService = a;
    this.appLanguageService = n;
    this.translationService = w;
  }
  destroyRef = f(j);
  pageRefreshService = f(X);
  table;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  subjects = [];
  categories = [];
  filterForm = new k({ subjectId: new S("", { nonNullable: true }), categoryId: new S("", { nonNullable: true }) });
  selectedSubjectId = "";
  selectedCategoryId = "";
  language = "en";
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.language = this.getCurrentLanguageCode(), this.tblHeader = this.buildTableHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("faq").pipe(F(this.destroyRef)).subscribe(() => this.reloadPageData()), this.appLanguageService.selectedLanguage$.pipe(F(this.destroyRef)).subscribe((e) => {
      this.language = e?.isoCode || this.getCurrentLanguageCode();
    }), this.loadFilters();
  }
  onSubjectFilterChange(e) {
    this.selectedSubjectId = this.toId(e), this.refreshTable();
  }
  onCategoryFilterChange(e) {
    this.selectedCategoryId = this.toId(e), this.refreshTable();
  }
  toId(e) {
    return e == null ? "" : typeof e == "object" ? e.id ?? "" : String(e);
  }
  get subjectFilterOptions() {
    return [{ id: "", nameEn: this.t("All Subjects") }, ...this.subjects];
  }
  get categoryFilterOptions() {
    return [{ id: "", displayName: this.t("All Categories") }, ...this.categories.map((e) => ({ id: e.id ?? "", displayName: this.localizedText(e.nameEn, e.nameNative, e.id ?? "") }))];
  }
  loadFilters() {
    this.subjectService.getActive().subscribe({ next: (e) => this.subjects = e ?? [], error: () => this.subjects = [] }), this.categoryService.getActive().subscribe({ next: (e) => this.categories = e ?? [], error: () => this.categories = [] });
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100]);
  }
  loadItems() {
    this.svc.getAll().subscribe({ next: (e) => {
      this.items = this.extractList(e), this.refreshTable();
    }, error: () => this.errorMessage = this.t("Failed to load user guides.") });
  }
  reloadPageData() {
    this.loadItems();
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("view", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load user guide.") });
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (i) => void this.openForm("edit", this.normalizeOne(i)), error: () => this.errorMessage = this.t("Failed to load user guide.") });
  }
  deleteRow = (e) => h(this, null, function* () {
    e && this.svc.delete(e).subscribe({ next: () => {
      this.successMessage = this.t("User guide deleted."), this.errorMessage = null, this.loadItems();
    }, error: () => this.errorMessage = this.t("Delete failed.") });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return h(this, null, function* () {
      this.modalTitle = e === "create" ? this.t("Add User Guide") : e === "edit" ? this.t("Edit User Guide") : this.t("User Guide Details");
      let i = yield this.modal.getComponentByName("FaqFormComponent");
      if (!i) {
        this.errorMessage = this.t("FaqFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, faqData: t ?? null, onSave: (a) => this.onSaved(e, a), onCancel: () => this.closeDialog() }, this.dialogComponent = i;
    });
  }
  onSaved(e, t) {
    if (e === "view") return;
    (e === "create" ? this.svc.create(t) : this.svc.update(t.id, t)).subscribe({ next: () => {
      this.successMessage = e === "create" ? this.t("User guide created.") : this.t("User guide updated."), this.errorMessage = null, this.loadItems(), this.closeDialog();
    }, error: () => this.errorMessage = this.t("Save failed.") });
  }
  refreshTable() {
    let e = this.applyFilters(Array.isArray(this.items) ? this.items : []);
    this.tblData = e.map((t, i) => T(I({}, t), { rowNumber: i + 1, isActiveText: t.isActive ? this.t("Yes") : this.t("No"), tblAction: true }));
  }
  buildTableHeaders() {
    return [{ fieldName: "rowNumber", displayName: this.t("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "questionEn", displayName: this.t("Question (English)"), property: "questionEn", canExport: true, canSort: true }, { fieldName: "questionNative", displayName: this.t("Question (Native)"), property: "questionNative", canExport: true, canSort: true }, { fieldName: "sortOrder", displayName: this.t("Sort Order"), property: "sortOrder", canExport: true, canSort: true, width: "10%" }, { fieldName: "isActiveText", displayName: this.t("Active"), property: "isActiveText", canExport: true, canSort: true, severityInfo: Z }, { fieldName: "tblAction", displayName: this.t("Action"), property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  }
  t(e) {
    return this.translationService.translate(e);
  }
  localizedText(e, t, i = "") {
    return this.language === "ar" ? (t ?? "").trim() || (e ?? "").trim() || i : (e ?? "").trim() || (t ?? "").trim() || i;
  }
  getCurrentLanguageCode() {
    return (localStorage.getItem("appLang") || "en").toLowerCase();
  }
  applyFilters(e) {
    let t = this.selectedSubjectId, i = this.selectedCategoryId;
    return e.filter((a) => {
      let n = !t || a.subject?.id === t, w = !i || (a.categories ?? []).some((re) => re.id === i);
      return n && w;
    });
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  static \u0275fac = function(t) {
    return new (t || r)(p(te), p(J), p(W), p(ee), p(Y), p(Q));
  };
  static \u0275cmp = A({ type: r, selectors: [["app-faqs"]], viewQuery: function(t, i) {
    if (t & 1 && E(_, 5), t & 2) {
      let a;
      x(a = L()) && (i.table = a.first);
    }
  }, standalone: true, features: [O], decls: 25, vars: 42, consts: [[1, "container-fluid", "faqs"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "row", "mb-3", 3, "formGroup"], [1, "col-md-4"], ["inputType", "dropdown", "modeType", "update", "parentFormControl", "subjectId", "dropdownOptionId", "id", "dropdownOptionValue", "nameEn", 3, "optionSelected", "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData"], ["inputType", "dropdown", "modeType", "update", "parentFormControl", "categoryId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "optionSelected", "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, i) {
    t & 1 && (d(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), c(8, "aceTranslate"), l()(), d(9, "div", 7), M(10, "app-breadcrumb", 8), c(11, "aceTranslate"), l()(), y(12, ne, 2, 1, "div", 9)(13, se, 2, 1, "div", 10), d(14, "div", 11)(15, "div", 12)(16, "app-input", 13), c(17, "aceTranslate"), c(18, "aceTranslate"), m("optionSelected", function(n) {
      return i.onSubjectFilterChange(n);
    }), l()(), d(19, "div", 12)(20, "app-input", 14), c(21, "aceTranslate"), c(22, "aceTranslate"), m("optionSelected", function(n) {
      return i.onCategoryFilterChange(n);
    }), l()()(), d(23, "app-tablev2", 15), m("onAdd", function() {
      return i.onAddNewClick();
    })("onViewClick", function(n) {
      return i.onView(n);
    })("onModifyClick", function(n) {
      return i.onEdit(n);
    }), l(), y(24, le, 1, 4, "app-dialog-container", 16), l()()()()), t & 2 && (o(7), P(u(8, 26, "User Guide Library")), o(3), s("items", C(40, oe, C(38, ae, u(11, 28, "User Guide Library")))), o(2), s("ngIf", i.errorMessage), o(), s("ngIf", i.successMessage), o(), s("formGroup", i.filterForm), o(2), s("hasLabel", true)("inputLabel", u(17, 30, "Filter by Subject"))("inputPlaceholder", u(18, 32, "-- All Subjects --"))("parentFormGroup", i.filterForm)("dropdownData", i.subjectFilterOptions), o(4), s("hasLabel", true)("inputLabel", u(21, 34, "Filter by Category"))("inputPlaceholder", u(22, 36, "-- All Categories --"))("parentFormGroup", i.filterForm)("dropdownData", i.categoryFilterOptions), o(3), s("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", i.deleteRow), o(), s("ngIf", i.dialogComponent));
  }, dependencies: [R, V, U, G, B, H, _, z, K, $] });
};
export { ie as FaqsComponent };
