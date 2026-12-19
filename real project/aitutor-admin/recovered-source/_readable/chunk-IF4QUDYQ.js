import { f as X, g as ie, i as O } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { a as J, g as Q } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import { a as W } from "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as H } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as R, A as F, La as V, _b as k, db as A, kf as j } from "./chunk-5S4GQOVQ.js";
import { h as ne, l as K } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as x, Fa as d, Ga as m, Gd as L, Jb as E, Kc as P, Ma as T, Mc as b, Nb as s, Rd as M, Uc as h, Vc as f, Zb as p, _b as l, dc as S, gc as _, ic as o, ma as Y, qb as r, ra as C, rb as y, v as u, va as D, wa as q, wc as v, xc as N, yc as I } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as te, k as g } from "./chunk-UD2GZIDF.js";
var Z = class a {
  static \u0275fac = function(t) {
    return new (t || a)();
  };
  static \u0275cmp = D({ type: a, selectors: [["app-company-management"]], decls: 1, vars: 0, template: function(t, n) {
    t & 1 && x(0, "router-outlet");
  }, dependencies: [ne], encapsulation: 2 });
};
var le = (a7) => ({ label: a7 }), ce = (a7) => [a7];
function pe(a7, e) {
  if (a7 & 1 && (p(0, "div", 14), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.errorMessage, " ");
  }
}
function de(a7, e) {
  if (a7 & 1 && (p(0, "div", 15), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.successMessage, " ");
  }
}
function me(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-tablev2", 16), _("onAdd", function() {
      d(t);
      let i = o();
      return m(i.onAddNewClick());
    })("pageChange", function(i) {
      d(t);
      let c = o();
      return m(c.onPageChange(i));
    })("onViewClick", function(i) {
      d(t);
      let c = o();
      return m(c.onView(i));
    })("onModifyClick", function(i) {
      d(t);
      let c = o();
      return m(c.onEdit(i));
    })("colFilter", function() {
      d(t);
      let i = o();
      return m(i.onTableFilter());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("tblHeader", t.tableHeader)("tblData", t.tableData)("rows", t.pageSize)("paginator", true)("serverSidePaging", true)("totalRecords", t.totalRecords)("canExport", true)("canRefresh", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", t.deleteCompany);
  }
}
function ue(a7, e) {
  a7 & 1 && (p(0, "div", 17), v(1), h(2, "aceTranslate"), l()), a7 & 2 && (r(), N(f(2, 1, "Loading companies...")));
}
function ve(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-dialog-container", 18), _("closeEvent", function() {
      d(t);
      let i = o();
      return m(i.closeDialog());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var z = class a2 {
  constructor(e, t) {
    this.modal = e;
    this.companyService = t;
  }
  destroyRef = C(T);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  list = [];
  isLoading = false;
  loadGrid = false;
  pageSize = 10;
  currentPage = 0;
  totalRecords = 0;
  defaultSort = "id,desc";
  translationService = C(R);
  pageRefreshService = C(H);
  tableHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canSort: false }, { fieldName: "companyNameEn", displayName: this.translationService.translate("Company English Name"), actualName: "companyNameEn", property: "companyNameEn", canSort: true }, { fieldName: "companyNameNative", displayName: this.translationService.translate("Company Native Name"), actualName: "companyNameNative", property: "companyNameNative", canSort: true }, { fieldName: "email", displayName: this.translationService.translate("Email"), actualName: "email", property: "email", canSort: true }, { fieldName: "userName", displayName: this.translationService.translate("User"), actualName: "userName", property: "userName", canSort: true }, { fieldName: "address", displayName: this.translationService.translate("Address"), actualName: "address", property: "address", canSort: true }, { fieldName: "action", displayName: this.translationService.translate("Action"), actualName: "action", property: "tblAction", canSort: false }];
  tableData = [];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("companies").pipe(F(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.loadList();
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = this.getId(e?.data ?? e);
    t && this.openForm("view", t);
  }
  onEdit(e) {
    let t = this.getId(e?.data ?? e);
    t && this.openForm("edit", t);
  }
  deleteCompany = (e) => g(this, null, function* () {
    let t = this.getId(e);
    if (!t) return Promise.resolve(false);
    try {
      return yield u(this.companyService.delete(t)), this.successMessage = this.translationService.translate("Company deleted."), this.errorMessage = null, this.loadList(), true;
    } catch {
      return this.errorMessage = this.translationService.translate("Failed to delete company."), this.successMessage = null, this.loadList(), false;
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadList() {
    this.isLoading = true, this.companyService.getPage(this.currentPage, this.pageSize, this.defaultSort).subscribe({ next: (e) => {
      this.list = e.content ?? [], this.totalRecords = e.totalElements ?? this.list.length, this.mapTableData(), this.isLoading = false;
    }, error: () => {
      this.list = [], this.tableData = [], this.totalRecords = 0, this.loadGrid = true, this.isLoading = false, this.errorMessage = this.translationService.translate("Failed to load companies.");
    } });
  }
  onPageChange(e) {
    this.currentPage = e.pageIndex ?? 0, this.pageSize = e.pageSize ?? this.pageSize, this.loadList();
  }
  onTableFilter() {
  }
  mapTableData() {
    this.tableData = this.list.map((e, t) => ({ id: e.companyId ?? e.id, rowNumber: this.currentPage * this.pageSize + t + 1, companyId: e.companyId ?? e.id, companyNameEn: e.companyNameEn ?? e.companyName ?? "", companyNameNative: e.companyNameNative ?? "", email: e.email ?? "", userName: this.getPersonName(e.user, e.username), managerName: e.hasManager || e.manager ? this.getPersonName(e.manager) : "-", address: e.address ?? "", tblAction: true, action: true, rowToolbar: "mdv" })), this.loadGrid = true;
  }
  openForm(e, t) {
    return g(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Company") : e === "edit" ? this.translationService.translate("Edit Company") : this.translationService.translate("Company Details");
      let n = this.modal.getComponentByName("CompanyFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("CompanyFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((e === "view" || e === "edit") && t) try {
        i = yield u(this.companyService.getById(t));
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load company details.");
        return;
      }
      this.dialogParams = { mode: e, companyData: i, onSave: (c) => void this.onSaved(e, c), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(e, t) {
    return g(this, null, function* () {
      if (e === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = this.mapPerson(t.user), i = this.mapPerson(t.manager), c = te({ companyNameEn: t.companyNameEn ?? "", companyNameNative: t.companyNameNative ?? "", address: t.address ?? "", email: t.email ?? "", phoneNumber: t.phoneNumber ?? n.phone ?? "" }, e === "create" ? te({ hasManager: !!t.hasManager, user: n }, t.hasManager ? { manager: i } : {}) : {});
      try {
        if (e === "create") yield u(this.companyService.create(c)), this.successMessage = this.translationService.translate("Company created.");
        else {
          let w = t.id;
          if (!w) {
            this.errorMessage = this.translationService.translate("Missing company id.");
            return;
          }
          yield u(this.companyService.update(w, c)), this.successMessage = this.translationService.translate("Company updated.");
        }
        this.loadList(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = e === "create" ? this.translationService.translate("Failed to create company.") : this.translationService.translate("Failed to update company.");
      }
    });
  }
  getId(e) {
    return e == null ? "" : typeof e == "string" ? e : typeof e.companyId == "string" ? e.companyId : typeof e.id == "string" ? e.id : "";
  }
  getPersonName(e, t = "") {
    return [e?.firstNameEn ?? "", e?.lastNameEn ?? ""].map((i) => i.trim()).filter((i) => !!i).join(" ") || t || this.translationService.translate("N/A");
  }
  mapPerson(e) {
    return { firstNameEn: e?.firstNameEn ?? "", firstNameNative: e?.firstNameNative ?? "", lastNameEn: e?.lastNameEn ?? "", lastNameNative: e?.lastNameNative ?? "", email: e?.email ?? "", phone: e?.phone ?? "" };
  }
  static \u0275fac = function(t) {
    return new (t || a2)(y(O), y(ie));
  };
  static \u0275cmp = D({ type: a2, selectors: [["app-company-list"]], standalone: true, features: [P], decls: 17, vars: 15, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "mdv", 3, "tblHeader", "tblData", "rows", "paginator", "serverSidePaging", "totalRecords", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt", "onAdd", "pageChange", "onViewClick", "onModifyClick", "colFilter", 4, "ngIf"], ["class", "text-center py-4 project-font", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], ["dataKey", "id", "tblToolbar", "mdv", 3, "onAdd", "pageChange", "onViewClick", "onModifyClick", "colFilter", "tblHeader", "tblData", "rows", "paginator", "serverSidePaging", "totalRecords", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [1, "text-center", "py-4", "project-font"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, n) {
    t & 1 && (p(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), h(8, "aceTranslate"), l()(), p(9, "div", 7), x(10, "app-breadcrumb", 8), h(11, "aceTranslate"), l()(), E(12, pe, 2, 1, "div", 9)(13, de, 2, 1, "div", 10)(14, me, 1, 12, "app-tablev2", 11)(15, ue, 3, 3, "div", 12)(16, ve, 1, 4, "app-dialog-container", 13), l()()()()), t & 2 && (r(7), N(f(8, 7, "Companies")), r(3), s("items", b(13, ce, b(11, le, f(11, 9, "Companies")))), r(2), s("ngIf", n.errorMessage), r(), s("ngIf", n.successMessage), r(), s("ngIf", n.loadGrid), r(), s("ngIf", n.isLoading && !n.tableData.length), r(), s("ngIf", n.dialogComponent));
  }, dependencies: [M, L, V, k, A, j], styles: [`

.company-list-page[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.company-list-page[_ngcontent-%COMP%]   .company-search[_ngcontent-%COMP%] {
  width: 240px;
  min-height: 40px;
}`] });
};
var fe = (a7) => ({ label: a7 }), ye = (a7) => [a7];
function Ce(a7, e) {
  if (a7 & 1 && (p(0, "div", 14), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.errorMessage, " ");
  }
}
function Se(a7, e) {
  if (a7 & 1 && (p(0, "div", 15), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.successMessage, " ");
  }
}
function _e(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-tablev2", 16), _("onAdd", function() {
      d(t);
      let i = o();
      return m(i.onAddNewClick());
    })("pageChange", function(i) {
      d(t);
      let c = o();
      return m(c.onPageChange(i));
    })("onViewClick", function(i) {
      d(t);
      let c = o();
      return m(c.onView(i));
    })("onModifyClick", function(i) {
      d(t);
      let c = o();
      return m(c.onEdit(i));
    })("colFilter", function() {
      d(t);
      let i = o();
      return m(i.onTableFilter());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("tblHeader", t.tableHeader)("tblData", t.tableData)("rows", t.pageSize)("paginator", true)("serverSidePaging", true)("totalRecords", t.totalRecords)("canExport", true)("canRefresh", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", t.deleteIntern);
  }
}
function Ne(a7, e) {
  a7 & 1 && (p(0, "div", 17), v(1), h(2, "aceTranslate"), l()), a7 & 2 && (r(), N(f(2, 1, "Loading intern company overview...")));
}
function Ie(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-dialog-container", 18), _("closeEvent", function() {
      d(t);
      let i = o();
      return m(i.closeDialog());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var B = class a3 {
  constructor(e, t, n) {
    this.internService = e;
    this.modal = t;
    this.translationService = n;
  }
  destroyRef = C(T);
  pageRefreshService = C(H);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  list = [];
  tableData = [];
  isLoading = false;
  loadGrid = false;
  pageSize = 10;
  currentPage = 0;
  totalRecords = 0;
  searchTerm = "";
  tableHeader = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("intern-company-list").pipe(F(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.loadList();
  }
  initializeHeaders() {
    this.tableHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canSort: false }, { fieldName: "studentName", displayName: this.translationService.translate("Learner Name"), actualName: "studentName", property: "studentName", canSort: true }, { fieldName: "programName", displayName: this.translationService.translate("Program Name"), actualName: "programName", property: "programName", canSort: true }, { fieldName: "companyName", displayName: this.translationService.translate("Company Name"), actualName: "companyName", property: "companyName", canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", severityInfo: Q, canSort: true }, { fieldName: "plannedStartDate", displayName: this.translationService.translate("Planned Start Date"), actualName: "plannedStartDate", property: "plannedStartDate", canSort: true }, { fieldName: "plannedEndDate", displayName: this.translationService.translate("Planned End Date"), actualName: "plannedEndDate", property: "plannedEndDate", canSort: true }, { fieldName: "action", displayName: this.translationService.translate("Action"), actualName: "action", property: "tblAction", canSort: false }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = this.extractRow(e);
    (t?.id ?? "") && this.openForm("view", t);
  }
  onEdit(e) {
    let t = this.extractRow(e);
    t && (t.id || t.studentId) && this.openForm(t.id ? "edit" : "create", t);
  }
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(e, t) {
    return g(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Intern") : e === "edit" ? this.translationService.translate("Edit Intern") : this.translationService.translate("Intern Details");
      let n = this.modal.getComponentByName("InternFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("InternFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((e === "view" || e === "edit") && t?.id) try {
        i = yield u(this.internService.getById(t.id));
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load intern details.");
        return;
      }
      let c = e === "create" ? { studentId: t?.studentId ?? "", programId: t?.programId ?? "", displayNameEn: t?.studentName ?? "", displayNameNative: t?.studentName ?? "", programNameEn: t?.programName ?? "", programName: t?.programName ?? "" } : null;
      this.dialogParams = { mode: e, internData: i, prefillData: c, onSave: (w) => void this.onSaved(e, w), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  deleteIntern = (e) => g(this, null, function* () {
    let t = this.getId(e);
    if (!t) return Promise.resolve(false);
    try {
      return yield u(this.internService.delete(t)), this.successMessage = this.translationService.translate("Intern deleted."), this.errorMessage = null, this.loadList(), true;
    } catch {
      return this.errorMessage = this.translationService.translate("Failed to delete intern."), this.successMessage = null, this.loadList(), false;
    }
  });
  loadList() {
    let e = this.tableData.length > 0;
    this.isLoading = true, e || (this.loadGrid = false, this.tableData = []), this.internService.getOverview(this.currentPage, this.pageSize, this.searchTerm).subscribe({ next: (t) => {
      this.list = t.content ?? [], this.totalRecords = t.totalElements ?? this.list.length, this.mapTableData(), this.isLoading = false;
    }, error: () => {
      this.list = [], this.tableData = [], this.totalRecords = 0, this.loadGrid = true, this.isLoading = false, this.errorMessage = this.translationService.translate("Failed to load intern overview.");
    } });
  }
  onPageChange(e) {
    this.currentPage = e.pageIndex ?? 0, this.pageSize = e.pageSize ?? this.pageSize, this.loadList();
  }
  onTableFilter() {
  }
  onSaved(e, t) {
    return g(this, null, function* () {
      if (e === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = { studentId: t.studentId ?? "", programId: t.programId ?? "", companyId: t.companyId ?? "", plannedStartDate: t.plannedStartDate ?? "", plannedEndDate: t.plannedEndDate ?? "" };
      try {
        if (e === "create") yield u(this.internService.create(n)), this.successMessage = this.translationService.translate("Intern created.");
        else {
          let i = t.id;
          if (!i) {
            this.errorMessage = this.translationService.translate("Missing intern id.");
            return;
          }
          yield u(this.internService.update(i, n)), this.successMessage = this.translationService.translate("Intern updated.");
        }
        this.loadList(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = e === "create" ? this.translationService.translate("Failed to create intern.") : this.translationService.translate("Failed to update intern.");
      }
    });
  }
  mapTableData() {
    this.tableData = this.list.map((e, t) => {
      let n = e.displayNameEn ?? e.displayNameNative ?? String(e.studentId ?? this.translationService.translate("N/A")), i = e.programNameEn ?? e.programName ?? String(e.programId ?? e.curriculumId ?? this.translationService.translate("N/A")), c = e.companyNameEn ?? e.companyNameNative ?? this.translationService.translate("N/A"), w = !!e.id, ee = !!(e.status ?? "").toString().trim();
      return { id: e.id ?? null, studentId: e.studentId ? String(e.studentId) : "", programId: e.programId ?? (e.curriculumId ? String(e.curriculumId) : ""), studentName: n, programName: i, rowNumber: this.currentPage * this.pageSize + t + 1, companyName: c, status: this.translationService.translate(J(e.status) || "N/A"), plannedStartDate: this.formatDate(e.plannedStartDate), plannedEndDate: this.formatDate(e.plannedEndDate), tblAction: ee, action: ee, rowToolbar: ee ? w ? "mdv" : "m" : "" };
    }), this.loadGrid = true;
  }
  formatDate(e) {
    return W(e, this.translationService.translate("N/A"));
  }
  extractRow(e) {
    return e?.data ?? e ?? null;
  }
  getId(e) {
    let t = this.extractRow(e);
    return t == null ? "" : typeof t == "string" ? t : typeof t.id == "string" ? t.id : "";
  }
  static \u0275fac = function(t) {
    return new (t || a3)(y(X), y(O), y(R));
  };
  static \u0275cmp = D({ type: a3, selectors: [["app-intern-company-list"]], standalone: true, features: [P], decls: 17, vars: 15, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "mdv", 3, "tblHeader", "tblData", "rows", "paginator", "serverSidePaging", "totalRecords", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt", "onAdd", "pageChange", "onViewClick", "onModifyClick", "colFilter", 4, "ngIf"], ["class", "text-center py-4 project-font", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], ["dataKey", "id", "tblToolbar", "mdv", 3, "onAdd", "pageChange", "onViewClick", "onModifyClick", "colFilter", "tblHeader", "tblData", "rows", "paginator", "serverSidePaging", "totalRecords", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [1, "text-center", "py-4", "project-font"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, n) {
    t & 1 && (p(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), h(8, "aceTranslate"), l()(), p(9, "div", 7), x(10, "app-breadcrumb", 8), h(11, "aceTranslate"), l()(), E(12, Ce, 2, 1, "div", 9)(13, Se, 2, 1, "div", 10)(14, _e, 1, 12, "app-tablev2", 11)(15, Ne, 3, 3, "div", 12)(16, Ie, 1, 4, "app-dialog-container", 13), l()()()()), t & 2 && (r(7), N(f(8, 7, "Intern Company List")), r(3), s("items", b(13, ye, b(11, fe, f(11, 9, "Intern Company List")))), r(2), s("ngIf", n.errorMessage), r(), s("ngIf", n.successMessage), r(), s("ngIf", n.loadGrid), r(), s("ngIf", n.isLoading && !n.tableData.length), r(), s("ngIf", n.dialogComponent));
  }, dependencies: [M, L, V, k, A, j], styles: [`

.user-list-cbt[_ngcontent-%COMP%] {
  min-height: 100%;
}`] });
};
var be = (a7) => ({ label: a7 }), De = (a7) => [a7];
function xe(a7, e) {
  if (a7 & 1 && (p(0, "div", 14), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.errorMessage, " ");
  }
}
function Me(a7, e) {
  if (a7 & 1 && (p(0, "div", 15), v(1), l()), a7 & 2) {
    let t = o();
    r(), I(" ", t.successMessage, " ");
  }
}
function we(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-tablev2", 16), _("onAdd", function() {
      d(t);
      let i = o();
      return m(i.onAddNewClick());
    })("onViewClick", function(i) {
      d(t);
      let c = o();
      return m(c.onView(i));
    })("onModifyClick", function(i) {
      d(t);
      let c = o();
      return m(c.onEdit(i));
    })("colFilter", function() {
      d(t);
      let i = o();
      return m(i.onTableFilter());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("tblData", t.tableData)("tblHeader", t.tableHeader)("canExport", true)("canRefresh", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", t.deleteIntern);
  }
}
function Te(a7, e) {
  a7 & 1 && (p(0, "div", 17), v(1), h(2, "aceTranslate"), l()), a7 & 2 && (r(), N(f(2, 1, "Loading interns...")));
}
function Ee(a7, e) {
  if (a7 & 1) {
    let t = S();
    p(0, "app-dialog-container", 18), _("closeEvent", function() {
      d(t);
      let i = o();
      return m(i.closeDialog());
    }), l();
  }
  if (a7 & 2) {
    let t = o();
    s("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var G = class a4 {
  constructor(e, t, n) {
    this.modal = e;
    this.internService = t;
    this.translationService = n;
  }
  destroyRef = C(T);
  pageRefreshService = C(H);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  list = [];
  isLoading = false;
  loadGrid = false;
  tableHeader = [];
  tableData = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("intern-list").pipe(F(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.loadList();
  }
  initializeHeaders() {
    this.tableHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canSort: false }, { fieldName: "studentName", displayName: this.translationService.translate("Student Name"), actualName: "studentName", property: "studentName", canSort: true }, { fieldName: "programName", displayName: this.translationService.translate("Program Name"), actualName: "programName", property: "programName", canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", severityInfo: Q, canSort: true }, { fieldName: "plannedStartDate", displayName: this.translationService.translate("Planned Start Date"), actualName: "plannedStartDate", property: "plannedStartDate", canSort: true }, { fieldName: "plannedEndDate", displayName: this.translationService.translate("Planned End Date"), actualName: "plannedEndDate", property: "plannedEndDate", canSort: true }, { fieldName: "actualStartDate", displayName: this.translationService.translate("Actual Start Date"), actualName: "actualStartDate", property: "actualStartDate", canSort: true }, { fieldName: "actualEndDate", displayName: this.translationService.translate("Actual End Date"), actualName: "actualEndDate", property: "actualEndDate", canSort: true }, { fieldName: "action", displayName: this.translationService.translate("Action"), actualName: "action", property: "tblAction", canSort: false }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = this.getId(e?.data ?? e);
    t && this.openForm("view", t);
  }
  onEdit(e) {
    let t = this.getId(e?.data ?? e);
    t && this.openForm("edit", t);
  }
  deleteIntern = (e) => g(this, null, function* () {
    let t = this.getId(e);
    if (!t) return Promise.resolve(false);
    try {
      return yield u(this.internService.delete(t)), this.successMessage = this.translationService.translate("Intern deleted."), this.errorMessage = null, this.loadList(), true;
    } catch {
      return this.errorMessage = this.translationService.translate("Failed to delete intern."), this.successMessage = null, this.loadList(), false;
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadList() {
    let e = this.tableData.length > 0;
    this.isLoading = true, e || (this.loadGrid = false, this.tableData = []), this.internService.getAll().subscribe({ next: (t) => {
      this.list = t ?? [], this.mapTableData(), this.isLoading = false;
    }, error: () => {
      this.list = [], this.tableData = [], this.loadGrid = true, this.isLoading = false, this.errorMessage = this.translationService.translate("Failed to load interns.");
    } });
  }
  onTableFilter() {
  }
  mapTableData() {
    this.tableData = this.list.map((e, t) => ({ id: e.id, rowNumber: t + 1, studentName: e.displayNameEn ?? String(e.studentId ?? this.translationService.translate("N/A")), programName: e.programNameEn ?? e.programName ?? String(e.curriculumId ?? e.programId ?? this.translationService.translate("N/A")), status: this.translationService.translate(J(e.status)), plannedStartDate: this.formatDate(e.plannedStartDate), plannedEndDate: this.formatDate(e.plannedEndDate), actualStartDate: this.formatDate(e.actualStartDate), actualEndDate: this.formatDate(e.actualEndDate), tblAction: "actions", action: "actions", rowToolbar: "mdv" })), this.loadGrid = true;
  }
  openForm(e, t) {
    return g(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Intern") : e === "edit" ? this.translationService.translate("Edit Intern") : this.translationService.translate("Intern Details");
      let n = this.modal.getComponentByName("InternFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("InternFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((e === "view" || e === "edit") && t) try {
        i = yield u(this.internService.getById(t));
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load intern details.");
        return;
      }
      this.dialogParams = { mode: e, internData: i, onSave: (c) => void this.onSaved(e, c), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(e, t) {
    return g(this, null, function* () {
      if (e === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = { studentId: t.studentId ?? "", programId: t.programId ?? "", companyId: t.companyId ?? "", plannedStartDate: t.plannedStartDate ?? "", plannedEndDate: t.plannedEndDate ?? "" };
      try {
        if (e === "create") yield u(this.internService.create(n)), this.successMessage = this.translationService.translate("Intern created.");
        else {
          let i = t.id;
          if (!i) {
            this.errorMessage = this.translationService.translate("Missing intern id.");
            return;
          }
          yield u(this.internService.update(i, n)), this.successMessage = this.translationService.translate("Intern updated.");
        }
        this.loadList(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = e === "create" ? this.translationService.translate("Failed to create intern.") : this.translationService.translate("Failed to update intern.");
      }
    });
  }
  formatDate(e) {
    return W(e, this.translationService.translate("N/A"));
  }
  getId(e) {
    return e == null ? "" : typeof e == "string" ? e : typeof e.id == "string" ? e.id : "";
  }
  static \u0275fac = function(t) {
    return new (t || a4)(y(O), y(X), y(R));
  };
  static \u0275cmp = D({ type: a4, selectors: [["app-intern-list"]], standalone: true, features: [P], decls: 17, vars: 15, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "mdv", 3, "tblData", "tblHeader", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt", "onAdd", "onViewClick", "onModifyClick", "colFilter", 4, "ngIf"], ["class", "text-center py-4 project-font", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], ["dataKey", "id", "tblToolbar", "mdv", 3, "onAdd", "onViewClick", "onModifyClick", "colFilter", "tblData", "tblHeader", "canExport", "canRefresh", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [1, "text-center", "py-4", "project-font"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, n) {
    t & 1 && (p(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), h(8, "aceTranslate"), l()(), p(9, "div", 7), x(10, "app-breadcrumb", 8), h(11, "aceTranslate"), l()(), E(12, xe, 2, 1, "div", 9)(13, Me, 2, 1, "div", 10)(14, we, 1, 8, "app-tablev2", 11)(15, Te, 3, 3, "div", 12)(16, Ee, 1, 4, "app-dialog-container", 13), l()()()()), t & 2 && (r(7), N(f(8, 7, "Interns List")), r(3), s("items", b(13, De, b(11, be, f(11, 9, "Interns List")))), r(2), s("ngIf", n.errorMessage), r(), s("ngIf", n.successMessage), r(), s("ngIf", n.loadGrid), r(), s("ngIf", n.isLoading && !n.tableData.length), r(), s("ngIf", n.dialogComponent));
  }, dependencies: [M, L, V, k, A, j], styles: [`

.intern-list-page[_ngcontent-%COMP%]   .ace-list-header[_ngcontent-%COMP%] {
  margin-bottom: 14px;
}`] });
};
var Pe = [{ path: "", component: Z, children: [{ path: "", redirectTo: "company-list", pathMatch: "full" }, { path: "company-list", component: z }, { path: "intern-company-list", component: G }, { path: "intern-list", component: B }] }], $ = class a5 {
  static \u0275fac = function(t) {
    return new (t || a5)();
  };
  static \u0275mod = q({ type: a5 });
  static \u0275inj = Y({ imports: [K.forChild(Pe), K] });
};
var se = class a6 {
  static \u0275fac = function(t) {
    return new (t || a6)();
  };
  static \u0275mod = q({ type: a6 });
  static \u0275inj = Y({ imports: [M, K, $, z, B, G] });
};
export { se as CompanyManagementModule };
