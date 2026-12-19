import { a as te } from "./chunk-UGYPJC43.js";
import { i as ee } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { b as $ } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import { a as E } from "./chunk-GVDAW3S5.js";
import { a as X } from "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as Z } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as G, A as K, La as U, _b as N, db as J, kf as W } from "./chunk-5S4GQOVQ.js";
import { h as L, l as I } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as y, Fa as R, Ga as V, Gd as z, Jb as D, Kc as q, Ma as O, Mc as w, Nb as s, Rd as v, Uc as x, Vc as T, Zb as c, _b as n, dc as j, gc as M, ic as m, ma as d, pc as k, qb as o, qc as B, ra as p, rb as _, rc as H, va as u, wa as f, wc as g, xc as Q, yc as S } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as F, b as P, k as b } from "./chunk-UD2GZIDF.js";
var h = class i {
  static \u0275fac = function(t) {
    return new (t || i)();
  };
  static \u0275cmp = u({ type: i, selectors: [["app-academic-configuration"]], decls: 1, vars: 0, template: function(t, a) {
    t & 1 && y(0, "router-outlet");
  }, dependencies: [L] });
};
var re = (i5) => ({ label: i5 }), oe = (i5) => [i5];
function ne(i5, e) {
  if (i5 & 1 && (c(0, "div", 13), g(1), n()), i5 & 2) {
    let t = m();
    o(), S(" ", t.errorMessage, " ");
  }
}
function se(i5, e) {
  if (i5 & 1 && (c(0, "div", 14), g(1), n()), i5 & 2) {
    let t = m();
    o(), S(" ", t.successMessage, " ");
  }
}
function ce(i5, e) {
  if (i5 & 1) {
    let t = j();
    c(0, "app-dialog-container", 15), M("closeEvent", function() {
      R(t);
      let r = m();
      return V(r.closeDialog());
    }), n();
  }
  if (i5 & 2) {
    let t = m();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var l = class i2 {
  constructor(e, t) {
    this.modal = e;
    this.svc = t;
  }
  destroyRef = p(O);
  pageRefreshService = p(Z);
  translationService = p(G);
  table;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.t("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "label", displayName: this.t("Label"), property: "label", canExport: true, canSort: true }, { fieldName: "startDate", displayName: this.t("Start Date"), property: "startDate", canExport: true, canSort: true }, { fieldName: "endDate", displayName: this.t("End Date"), property: "endDate", canExport: true, canSort: true }, { fieldName: "isCurrentText", displayName: this.t("Current"), property: "isCurrentText", canExport: true, canSort: true, severityInfo: $ }, { fieldName: "tblAction", displayName: this.t("Action"), property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  tblData = [];
  t(e) {
    return this.translationService.translate(e);
  }
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("academic-years").pipe(K(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100]);
  }
  loadItems() {
    this.svc.getAll().subscribe({ next: (e) => {
      this.items = this.extractList(e), this.refreshTable();
    }, error: () => this.errorMessage = this.t("Failed to load academic years.") });
  }
  reloadPageData() {
    this.loadItems();
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (a) => void this.openForm("view", this.normalizeOne(a)), error: () => this.errorMessage = this.t("Failed to load academic year.") });
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.svc.getById(t.id).subscribe({ next: (a) => void this.openForm("edit", this.normalizeOne(a)), error: () => this.errorMessage = this.t("Failed to load academic year.") });
  }
  deleteRow = (e) => b(this, null, function* () {
    e && this.svc.delete(e).subscribe({ next: () => {
      this.successMessage = this.t("Academic year deleted."), this.errorMessage = null, this.loadItems();
    }, error: () => this.errorMessage = this.t("Delete failed.") });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return b(this, null, function* () {
      this.modalTitle = e === "create" ? this.t("Add Academic Year") : e === "edit" ? this.t("Edit Academic Year") : this.t("Academic Year Details");
      let a = yield this.modal.getComponentByName("AcademicYearFormComponent");
      if (!a) {
        this.errorMessage = this.t("AcademicYearFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: e, academicYearData: t ?? null, onSave: (r) => this.onSaved(e, r), onCancel: () => this.closeDialog() }, this.dialogComponent = a;
    });
  }
  onSaved(e, t) {
    if (e === "view") return;
    (e === "create" ? this.svc.save(t) : this.svc.update(t.id, t)).subscribe({ next: () => {
      this.successMessage = e === "create" ? this.t("Academic year created.") : this.t("Academic year updated."), this.errorMessage = null, this.loadItems(), this.closeDialog();
    }, error: () => this.errorMessage = this.t("Save failed.") });
  }
  refreshTable() {
    let e = Array.isArray(this.items) ? this.items : [];
    this.tblData = e.map((t, a) => P(F({}, t), { rowNumber: a + 1, startDate: E(t.startDate, "-"), endDate: E(t.endDate, "-"), isCurrentText: t.isCurrent ? "Yes" : "No", tblAction: true }));
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  static \u0275fac = function(t) {
    return new (t || i2)(_(ee), _(X));
  };
  static \u0275cmp = u({ type: i2, selectors: [["app-academic-years"]], viewQuery: function(t, a) {
    if (t & 1 && k(N, 5), t & 2) {
      let r;
      B(r = H()) && (a.table = r.first);
    }
  }, standalone: true, features: [q], decls: 16, vars: 23, consts: [[1, "container-fluid", "academic-years"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, a) {
    t & 1 && (c(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), g(7), x(8, "aceTranslate"), n()(), c(9, "div", 7), y(10, "app-breadcrumb", 8), x(11, "aceTranslate"), n()(), D(12, ne, 2, 1, "div", 9)(13, se, 2, 1, "div", 10), c(14, "app-tablev2", 11), M("onAdd", function() {
      return a.onAddNewClick();
    })("onViewClick", function(A) {
      return a.onView(A);
    })("onModifyClick", function(A) {
      return a.onEdit(A);
    }), n(), D(15, ce, 1, 4, "app-dialog-container", 12), n()()()()), t & 2 && (o(7), Q(T(8, 15, "Academic Years")), o(3), s("items", w(21, oe, w(19, re, T(11, 17, "Academic Years")))), o(2), s("ngIf", a.errorMessage), o(), s("ngIf", a.successMessage), o(), s("tblHeader", a.tblHeader)("tblData", a.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", a.deleteRow), o(), s("ngIf", a.dialogComponent));
  }, dependencies: [v, z, U, N, J, W] });
};
var le = [{ path: "", component: h }, { path: "academic-years", component: l }, { path: "terms", component: te }], C = class i3 {
  static \u0275fac = function(t) {
    return new (t || i3)();
  };
  static \u0275mod = f({ type: i3 });
  static \u0275inj = d({ imports: [I.forChild(le), I] });
};
var ie = class i4 {
  static \u0275fac = function(t) {
    return new (t || i4)();
  };
  static \u0275mod = f({ type: i4 });
  static \u0275inj = d({ imports: [v, C, l] });
};
export { ie as AcademicConfigurationModule };
