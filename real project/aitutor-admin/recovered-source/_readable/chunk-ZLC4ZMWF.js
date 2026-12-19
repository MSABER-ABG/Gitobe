import { d as se, i as Y } from "./chunk-AKL4ELOC.js";
import { d as re, e as oe } from "./chunk-MIBTDJ7V.js";
import { a as ie, b as ne, c as U } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as z } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as T, A as j, Ib as te, La as L, Lb as ae, _b as w, db as H, eb as ee, kf as B, x as $ } from "./chunk-5S4GQOVQ.js";
import { l as Z } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as I, Fa as P, Ga as R, Gd as O, Jb as f, Kc as k, Ma as V, Mc as C, Nb as c, Rd as _, Uc as N, Vc as b, Zb as l, _b as o, dc as G, gc as M, ic as g, ma as A, qb as r, ra as h, rb as u, v as p, va as S, wa as F, wc as d, xc as v, yc as X } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as E, b as x, k as m } from "./chunk-UD2GZIDF.js";
function me(i6, t) {
  i6 & 1 && I(0, "div", 11);
}
var W = class i {
  constructor(t) {
    this.translationService = t;
  }
  pageTitle = "";
  pageDescription = "";
  guidanceTitle = "";
  guidanceText = "";
  ngOnInit() {
    this.pageTitle = this.translationService.translate("Instructor Management") || "Instructor Management", this.pageDescription = this.translationService.translate("Instructor Management content goes here") || "Instructor Management content goes here", this.guidanceTitle = this.translationService.translate("Guidance") || "Guidance", this.guidanceText = this.translationService.translate("No guidance materials available for this course.") || "No guidance materials available for this course.";
  }
  static \u0275fac = function(e) {
    return new (e || i)(u(T));
  };
  static \u0275cmp = S({ type: i, selectors: [["app-instructor-management"]], decls: 16, vars: 5, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "card-body"], ["role", "alert", 1, "alert", "alert-info", "mt-4"], [1, "mb-2"], [1, "mb-0"], ["role", "alert", 1, "alert", "alert-danger"]], template: function(e, a) {
    e & 1 && (f(0, me, 1, 0, "div", 0), l(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "h4", 6), d(7), o()(), l(8, "div", 7)(9, "p"), d(10), o(), l(11, "div", 8)(12, "h5", 9), d(13), o(), l(14, "p", 10), d(15), o()()()()()()()), e & 2 && (c("ngIf", false), r(7), v(a.pageTitle), r(3), v(a.pageDescription), r(3), v(a.guidanceTitle), r(2), v(a.guidanceText));
  } });
};
var ve = (i6) => ({ label: i6 }), ge = (i6) => [i6];
function fe(i6, t) {
  if (i6 & 1 && (l(0, "div", 13), d(1), o()), i6 & 2) {
    let e = g();
    r(), X(" ", e.errorMessage, " ");
  }
}
function he(i6, t) {
  if (i6 & 1 && (l(0, "div", 14), d(1), o()), i6 & 2) {
    let e = g();
    r(), X(" ", e.successMessage, " ");
  }
}
function ye(i6, t) {
  if (i6 & 1) {
    let e = G();
    l(0, "app-dialog-container", 15), M("closeEvent", function() {
      P(e);
      let n = g();
      return R(n.closeDialog());
    }), o();
  }
  if (i6 & 2) {
    let e = g();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var q = class i2 {
  constructor(t, e, a) {
    this.modal = t;
    this.svc = e;
    this.translationService = a;
  }
  destroyRef = h(V);
  pageRefreshService = h(z);
  toastr = h($);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("instructors").pipe(j(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "displayNameEn", displayName: this.translationService.translate("Instructor Name"), actualName: "displayNameEn", property: "displayNameEn", canExport: true, canSort: true }, { fieldName: "email", displayName: this.translationService.translate("Email"), actualName: "email", property: "email", canExport: true, canSort: true }, { fieldName: "phone", displayName: this.translationService.translate("Phone"), actualName: "phone", property: "phone", canExport: true, canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, severityInfo: U, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(t) {
    let e = t?.data ?? t;
    e?.id && this.openForm("view", e.id);
  }
  onEdit(t) {
    let e = t?.data ?? t;
    e?.id && this.openForm("edit", e.id);
  }
  deleteRow = (t) => m(this, null, function* () {
    if (t) try {
      yield p(this.svc.deleteInstructor(t)), this.successMessage = this.translationService.translate("Instructor deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete instructor.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return m(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield p(this.svc.getInstructors(0, 100));
        this.items = this.normalizeList(t), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load instructors.");
      }
    });
  }
  reloadPageData() {
    return m(this, null, function* () {
      yield this.loadItems();
    });
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : [];
  }
  normalizeOne(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  openForm(t, e) {
    return m(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Instructor") : t === "edit" ? this.translationService.translate("Edit Instructor") : this.translationService.translate("Instructor Details");
      let a = yield this.modal.getComponentByName("InstructorFormComponent");
      if (!a) {
        this.errorMessage = this.translationService.translate("InstructorFormComponent is not registered.");
        return;
      }
      let n = null;
      if ((t === "view" || t === "edit") && e) try {
        let s = yield p(this.svc.getInstructorById(e));
        n = this.normalizeOne(s);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load instructor details.");
        return;
      }
      this.dialogParams = { mode: t, instructorId: e ?? null, instructorData: n, onSave: (s) => void this.onSaved(t, s), onCancel: () => this.closeDialog() }, this.dialogComponent = a;
    });
  }
  onSaved(t, e) {
    return m(this, null, function* () {
      if (t !== "view") {
        this.errorMessage = null, this.successMessage = null;
        try {
          if (t === "create") yield p(this.svc.createInstructor(e)), this.successMessage = this.translationService.translate("Instructor created.");
          else {
            let a = e?.id;
            if (!a) {
              this.errorMessage = this.translationService.translate("Missing instructor id.");
              return;
            }
            let n = { userName: e.userName ?? null, displayNameEn: e.displayNameEn ?? null, displayNameNative: e.displayNameNative ?? null, email: e.email ?? null, phone: e.phone ?? null, status: e.status ?? null, schoolIds: e.schoolIds ?? null, programIds: e.programIds ?? null };
            yield p(this.svc.updateInstructor(a, n)), this.successMessage = this.translationService.translate("Instructor updated.");
          }
          yield this.loadItems(), this.closeDialog();
        } catch (a) {
          this.successMessage = null;
          let n = t === "create" ? this.translationService.translate("Failed to create instructor.") : this.translationService.translate("Failed to update instructor."), s = this.extractErrorMessage(a, n);
          this.errorMessage = s, this.toastr.error(s);
        }
      }
    });
  }
  extractErrorMessage(t, e) {
    let n = t?.error, s = typeof n?.message == "string" ? n.message.trim() : "";
    if (this.isSafeUserMessage(s)) return s;
    let D = Array.isArray(n?.errors) ? n.errors.map((y) => typeof y == "string" ? y.trim() : typeof y?.message == "string" ? y.message.trim() : "").filter((y) => this.isSafeUserMessage(y)) : [];
    return D.length ? D.join(", ") : e;
  }
  isSafeUserMessage(t) {
    if (!t) return false;
    let e = t.trim();
    return !(!e || e.startsWith("{") || e.startsWith("[") || e.startsWith("<") || /exception|stack trace|org\.|java\.|http:\/\/|https:\/\//i.test(e));
  }
  refreshTable() {
    this.tblData = this.items.map((t, e) => x(E({}, t), { rowNumber: e + 1, status: this.translationService.translate(ie(t.status)), tblAction: true }));
  }
  static \u0275fac = function(e) {
    return new (e || i2)(u(Y), u(oe), u(T));
  };
  static \u0275cmp = S({ type: i2, selectors: [["app-instructors"]], standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, a) {
    e & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), d(7), N(8, "aceTranslate"), o()(), l(9, "div", 7), I(10, "app-breadcrumb", 8), N(11, "aceTranslate"), o()(), f(12, fe, 2, 1, "div", 9)(13, he, 2, 1, "div", 10), l(14, "app-tablev2", 11), M("onAdd", function() {
      return a.onAddNewClick();
    })("onViewClick", function(s) {
      return a.onView(s);
    })("onModifyClick", function(s) {
      return a.onEdit(s);
    }), o(), f(15, ye, 1, 4, "app-dialog-container", 12), o()()()()), e & 2 && (r(7), v(b(8, 15, "Instructors")), r(3), c("items", C(21, ge, C(19, ve, b(11, 17, "Instructors")))), r(2), c("ngIf", a.errorMessage), r(), c("ngIf", a.successMessage), r(), c("tblHeader", a.tblHeader)("tblData", a.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", a.deleteRow), r(), c("ngIf", a.dialogComponent));
  }, dependencies: [_, O, w, L, H, B] });
};
var Se = (i6) => ({ label: i6 }), Ie = (i6) => [i6];
function Me(i6, t) {
  if (i6 & 1 && (l(0, "div", 13), d(1), o()), i6 & 2) {
    let e = g();
    r(), v(e.errorMessage);
  }
}
function Ce(i6, t) {
  if (i6 & 1 && (l(0, "div", 14), d(1), o()), i6 & 2) {
    let e = g();
    r(), v(e.successMessage);
  }
}
function Ne(i6, t) {
  if (i6 & 1) {
    let e = G();
    l(0, "app-dialog-container", 15), M("closeEvent", function() {
      P(e);
      let n = g();
      return R(n.closeDialog());
    }), o();
  }
  if (i6 & 2) {
    let e = g();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var J = class i3 {
  constructor(t, e, a, n) {
    this.guidanceService = t;
    this.courseManagementService = e;
    this.modal = a;
    this.translationService = n;
  }
  destroyRef = h(V);
  pageRefreshService = h(z);
  items = [];
  tblData = [];
  tblHeader = [];
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  editingId = null;
  successMessage = null;
  errorMessage = null;
  courseNameById = /* @__PURE__ */ new Map();
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("guidance").pipe(j(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "titleEn", displayName: this.translationService.translate("Title (EN)"), actualName: "titleEn", property: "titleEn", canExport: true, canSort: true }, { fieldName: "titleNative", displayName: this.translationService.translate("Title (Native)"), actualName: "titleNative", property: "titleNative", canExport: true, canSort: true }, { fieldName: "courseNameText", displayName: this.translationService.translate("Course"), actualName: "courseNameText", property: "courseNameText", canExport: true, canSort: true }, { fieldName: "collectionName", displayName: this.translationService.translate("Collection"), actualName: "collectionName", property: "collectionName", canExport: true, canSort: true }, { fieldName: "activeLabel", displayName: this.translationService.translate("Active"), actualName: "activeLabel", property: "activeLabel", canExport: true, canSort: false, severityInfo: U }, { fieldName: "ingestedLabel", displayName: this.translationService.translate("Ingested"), actualName: "ingestedLabel", property: "ingestedLabel", canExport: true, canSort: false, severityInfo: ne }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(t) {
    let e = t?.data ?? t, a = this.items.find((n) => n.id === e?.id);
    a && this.openForm("view", a);
  }
  onEdit(t) {
    let e = t?.data ?? t, a = this.items.find((n) => n.id === e?.id);
    a && this.openForm("edit", a);
  }
  deleteRow = (t) => m(this, null, function* () {
    if (t) try {
      yield p(this.guidanceService.delete(t)), this.successMessage = this.translationService.translate("Document deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.errorMessage = this.translationService.translate("Failed to delete document."), this.successMessage = null;
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return m(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let [t, e] = yield Promise.all([p(this.guidanceService.getAll()), p(this.courseManagementService.getAllCourses()).catch(() => null)]);
        this.items = this.normalizeList(t), this.courseNameById = this.buildCourseNameMap(e), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load guidance documents.");
      }
    });
  }
  reloadPageData() {
    return m(this, null, function* () {
      yield this.loadItems();
    });
  }
  buildCourseNameMap(t) {
    let e = /* @__PURE__ */ new Map(), a = this.normalizeList(t);
    for (let n of a) {
      let s = n?.id ?? n?.courseId;
      if (!s) continue;
      let D = n?.courseNameEn ?? n?.courseNameNative ?? "";
      D && e.set(String(s), String(D));
    }
    return e;
  }
  openForm(t, e) {
    return m(this, null, function* () {
      this.editingId = e?.id ?? null, this.modalTitle = t === "create" ? this.translationService.translate("Add Guidance Document") : t === "edit" ? this.translationService.translate("Edit Guidance Document") : this.translationService.translate("View Guidance Document");
      let a = this.modal.getComponentByName("GuidanceFormComponent");
      if (!a) {
        this.errorMessage = this.translationService.translate("GuidanceFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: t, guidanceData: e ?? null, onSave: t !== "view" ? (n) => void this.onSaved(t, n) : void 0, onCancel: () => this.closeDialog() }, this.dialogComponent = a;
    });
  }
  onSaved(t, e) {
    return m(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        if (t === "create") yield p(this.guidanceService.save(e)), this.successMessage = this.translationService.translate("Guidance document created.");
        else {
          if (!this.editingId) return;
          yield p(this.guidanceService.update(this.editingId, e)), this.successMessage = this.translationService.translate("Guidance document updated.");
        }
        yield this.loadItems(), this.closeDialog();
      } catch {
        this.errorMessage = t === "create" ? this.translationService.translate("Failed to create document.") : this.translationService.translate("Failed to update document.");
      }
    });
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e?.content && Array.isArray(e.content) ? e.content : [];
  }
  refreshTable() {
    this.tblData = this.items.map((t, e) => {
      let a = t.courseId ? this.courseNameById.get(String(t.courseId)) : void 0;
      return x(E({}, t), { rowNumber: e + 1, courseNameText: t.courseNameEn ?? t.courseNameNative ?? a ?? t.courseId ?? this.translationService.translate("N/A"), activeLabel: t.isActive ? this.translationService.translate("Active") : this.translationService.translate("Inactive"), ingestedLabel: t.isIngested ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true });
    });
  }
  static \u0275fac = function(e) {
    return new (e || i3)(u(se), u(re), u(Y), u(T));
  };
  static \u0275cmp = S({ type: i3, selectors: [["app-guidance"]], standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, a) {
    e & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), d(7), N(8, "aceTranslate"), o()(), l(9, "div", 7), I(10, "app-breadcrumb", 8), N(11, "aceTranslate"), o()(), f(12, Me, 2, 1, "div", 9)(13, Ce, 2, 1, "div", 10), l(14, "app-tablev2", 11), M("onAdd", function() {
      return a.onAddNewClick();
    })("onViewClick", function(s) {
      return a.onView(s);
    })("onModifyClick", function(s) {
      return a.onEdit(s);
    }), o(), f(15, Ne, 1, 4, "app-dialog-container", 12), o()()()()), e & 2 && (r(7), v(b(8, 15, "Guidance Documents")), r(3), c("items", C(21, Ie, C(19, Se, b(11, 17, "Guidance")))), r(2), c("ngIf", a.errorMessage), r(), c("ngIf", a.successMessage), r(), c("tblHeader", a.tblHeader)("tblData", a.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", a.deleteRow), r(), c("ngIf", a.dialogComponent));
  }, dependencies: [_, O, w, L, H, B] });
};
var be = [{ path: "", component: W }, { path: "instructors", component: q }, { path: "guidance", component: J }], Q = class i4 {
  static \u0275fac = function(e) {
    return new (e || i4)();
  };
  static \u0275mod = F({ type: i4 });
  static \u0275inj = A({ imports: [Z.forChild(be), Z] });
};
var de = class i5 {
  static \u0275fac = function(e) {
    return new (e || i5)();
  };
  static \u0275mod = F({ type: i5 });
  static \u0275inj = A({ imports: [_, Q, w, ee, te, ae] });
};
export { de as InstructorManagementModule };
