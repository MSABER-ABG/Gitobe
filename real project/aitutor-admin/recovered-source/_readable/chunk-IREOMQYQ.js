import { i as Q } from "./chunk-AKL4ELOC.js";
import { d as G, f as J } from "./chunk-MIBTDJ7V.js";
import { a as K, c as $ } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as Y } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as q, La as F, _b as H, db as B, ib as k, kf as U } from "./chunk-5S4GQOVQ.js";
import { i as z } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as P, Fa as h, Ga as C, Gd as j, Jb as L, Kc as V, Mc as D, Nb as l, Rd as O, Uc as T, Vc as b, Zb as m, _b as c, dc as w, gc as I, ic as u, qb as o, rb as d, v as p, va as M, wc as f, xc as R, yc as N } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as g, b as v, k as s } from "./chunk-UD2GZIDF.js";
var ee = (i2) => ({ label: i2 }), te = (i2) => [i2];
function ae(i2, e) {
  if (i2 & 1 && (m(0, "div", 14), f(1), c()), i2 & 2) {
    let t = u();
    o(), N(" ", t.errorMessage, " ");
  }
}
function re(i2, e) {
  if (i2 & 1 && (m(0, "div", 15), f(1), c()), i2 & 2) {
    let t = u();
    o(), N(" ", t.successMessage, " ");
  }
}
function ie(i2, e) {
  i2 & 1 && (m(0, "div", 16), f(1), T(2, "aceTranslate"), c()), i2 & 2 && (o(), N(" ", b(2, 1, "Loading courses..."), " "));
}
function ne(i2, e) {
  if (i2 & 1) {
    let t = w();
    m(0, "app-tablev2", 17), I("onAdd", function() {
      h(t);
      let a = u();
      return C(a.onAddNewClick());
    })("onViewClick", function(a) {
      h(t);
      let n = u();
      return C(n.onView(a));
    })("onModifyClick", function(a) {
      h(t);
      let n = u();
      return C(n.onEdit(a));
    }), c();
  }
  if (i2 & 2) {
    let t = u();
    l("tblHeader", t.tblHeader)("tblData", t.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", t.deleteRow)("refreshData", t.refreshData.bind(t));
  }
}
function se(i2, e) {
  if (i2 & 1) {
    let t = w();
    m(0, "app-dialog-container", 18), I("closeEvent", function() {
      h(t);
      let a = u();
      return C(a.closeDialog());
    }), c();
  }
  if (i2 & 2) {
    let t = u();
    l("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var W = class i {
  constructor(e, t, r, a, n, y, x) {
    this.svc = e;
    this.cohortSvc = t;
    this.modal = r;
    this.router = a;
    this.translationService = n;
    this.appLanguageService = y;
    this.pageRefreshService = x;
  }
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  language = "en";
  subscriptions = [];
  isLoading = false;
  items = [];
  errorMessage = null;
  successMessage = null;
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.language = this.getCurrentLanguageCode(), this.initializeHeaders(), this.subscriptions.push(this.appLanguageService.selectedLanguage$.subscribe((e) => {
      this.language = e?.isoCode || this.getCurrentLanguageCode(), this.initializeHeaders(), this.refreshTable();
    }), this.pageRefreshService.onMenuRefresh("courses").subscribe(() => {
      this.reloadPageData();
    })), this.reloadPageData();
  }
  ngOnDestroy() {
    this.subscriptions.forEach((e) => e.unsubscribe());
  }
  refreshData() {
    this.reloadPageData();
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.router.navigate(["/main/course-management/courses", t.id]);
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.router.navigate(["/main/course-management/courses", t.id]);
  }
  deleteRow = (e) => s(this, null, function* () {
    if (e) {
      this.errorMessage = null, this.successMessage = null;
      try {
        yield p(this.svc.deleteCourse(e)), this.successMessage = this.translationService.translate("Course deleted."), yield this.loadCourses();
      } catch (t) {
        this.errorMessage = t?.error?.message ?? t?.message ?? this.translationService.translate("Failed to delete course.");
      }
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openView(e) {
    return s(this, null, function* () {
      this.modalTitle = this.translationService.translate("Course Details");
      let t = this.modal.getComponentByName("CourseViewFormComponent");
      if (!t) return;
      let r = yield this.loadCourseById(e);
      r && (this.dialogParams = { courseData: r, onCancel: () => this.closeDialog() }, this.dialogComponent = t);
    });
  }
  openForm(e, t) {
    return s(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Create Course") : e === "edit" ? this.translationService.translate("Edit Course") : this.translationService.translate("Course Details");
      let r = this.modal.getComponentByName("CourseFormComponent");
      if (!r) return;
      let a = t ? yield this.loadCourseById(t) : null;
      t && !a || (this.dialogParams = { mode: e, courseData: a, onSave: (n) => this.onSaved(e, n, t), onCancel: () => this.closeDialog() }, this.dialogComponent = r);
    });
  }
  onSaved(e, t, r) {
    return s(this, null, function* () {
      if (e !== "view") {
        this.errorMessage = null, this.successMessage = null;
        try {
          if (e === "create") yield p(this.svc.createCourse(t)), this.successMessage = this.translationService.translate("Course created.");
          else {
            if (!r) {
              this.errorMessage = this.translationService.translate("Missing course id.");
              return;
            }
            yield p(this.svc.updateCourse(r, t)), this.successMessage = this.translationService.translate("Course updated.");
          }
          yield this.loadCourses(), this.closeDialog();
        } catch (a) {
          throw this.errorMessage = a?.error?.message ?? a?.message ?? this.translationService.translate("Failed to save course."), a;
        }
      }
    });
  }
  loadCourseById(e) {
    return s(this, null, function* () {
      try {
        let t = yield p(this.svc.getCourseById(e));
        return this.normalizeOne(t);
      } catch (t) {
        return this.errorMessage = t?.error?.message ?? t?.message ?? this.translationService.translate("Failed to load course."), null;
      }
    });
  }
  loadCourses() {
    return s(this, null, function* () {
      this.isLoading = true;
      try {
        let e = yield p(this.svc.getAllCourses());
        this.items = this.normalizeList(e), yield this.populateLearnerCountsFromClass(), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [];
      } finally {
        this.isLoading = false;
      }
    });
  }
  reloadPageData() {
    return s(this, null, function* () {
      yield this.loadCourses();
    });
  }
  normalizeList(e) {
    let t = e && typeof e == "object" && "data" in e ? e.data : e;
    return Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : Array.isArray(t) ? t : [];
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  populateLearnerCountsFromClass() {
    return s(this, null, function* () {
      let e = Array.from(new Set(this.items.map((a) => a.cohortId).filter((a) => !!a && a.trim().length > 0)));
      if (e.length === 0) {
        this.items = this.items.map((a) => v(g({}, a), { learnerCount: 0 }));
        return;
      }
      let t = /* @__PURE__ */ new Map();
      yield Promise.all(e.map((a) => s(this, null, function* () {
        try {
          let n = yield p(this.cohortSvc.getCohortLearnersByCohortId(a));
          t.set(a, this.normalizeAnyList(n));
        } catch {
          t.set(a, []);
        }
      })));
      let r = /* @__PURE__ */ new Map();
      this.items = yield Promise.all(this.items.map((a) => s(this, null, function* () {
        let n = (a.cohortId ?? "").trim();
        if (!n) return v(g({}, a), { learnerCount: a.learnerCount ?? 0 });
        let y = t.get(n) ?? [];
        if (!this.isOptionalCourse(a)) return v(g({}, a), { learnerCount: y.length });
        let x = (a.id ?? "").trim();
        if (!x || y.length === 0) return v(g({}, a), { learnerCount: 0 });
        let E = 0;
        return yield Promise.all(y.filter((_) => !!_?.learnerId).map((_) => s(this, null, function* () {
          let A = String(_.learnerId).trim(), S = `${n}::${A}`;
          if (!r.has(S)) try {
            let Z = yield p(this.svc.getEnrollmentStatusByClassAndLearner(n, A));
            r.set(S, Z);
          } catch {
            r.set(S, []);
          }
          let X = r.get(S) ?? [];
          this.isLearnerEnrolledInCourse(X, x) && (E += 1);
        }))), v(g({}, a), { learnerCount: E });
      })));
    });
  }
  isOptionalCourse(e) {
    return (e?.requirementType ?? e?.courseRequirement ?? "").toString().trim().toUpperCase() === "OPTIONAL";
  }
  isLearnerEnrolledInCourse(e, t) {
    return t ? e.some((r) => {
      let a = (r.courseId ?? "").toString().trim(), n = (r.requirementType ?? "").toString().trim().toUpperCase();
      return a !== t || n && n !== "OPTIONAL" ? false : r.isEnrolled === true || r.enrolled === true;
    }) : false;
  }
  normalizeAnyList(e) {
    let t = e && typeof e == "object" && "data" in e ? e.data : e;
    return Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : Array.isArray(t) ? t : [];
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => ({ id: e.id, rowNumber: t + 1, courseNameEn: e.courseNameEn, courseNameNative: e.courseNameNative, courseNameText: this.localizedText(e.courseNameEn, e.courseNameNative, e.courseNameEn ?? e.id ?? "-"), cohortNameText: this.localizedText(e.cohortNameEn ?? e.cohortTitleEn, e.cohortNameNative ?? e.cohortTitleNative, e.cohortId ?? "-"), programmeStageNameText: this.localizedText(e.programmeStageNameEn, e.programmeStageNameNative, e.programmeStageId ?? "-"), subjectNameText: this.localizedText(e.subjectNameEn, e.subjectNameNative, e.subjectId ?? "-"), instructorDisplayNameText: this.localizedText(e.instructorDisplayNameEn, e.instructorDisplayNameNative, e.instructorId ?? "-"), academicYearText: e.academicYearName ?? e.academicYearDescription ?? e.academicYearId ?? "-", term: e.termName ?? e.termNameNative ?? e.term ?? "-", courseRequirementText: e.requirementType === "OPTIONAL" ? this.translationService.translate("Optional") : this.translationService.translate("Mandatory"), learnerCount: e.learnerCount ?? 0, startDateText: e.startDate ?? "-", expiryDateText: e.expiryDate ?? "-", canEnrollUntilText: e.requirementType === "OPTIONAL" ? e.canEnrollUntil ?? this.translationService.translate("Not set") : "-", status: this.localizedStatus(e.status), tblAction: true }));
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "courseNameText", displayName: this.translationService.translate("Course Name"), actualName: "courseNameText", property: "courseNameText", canExport: true, canSort: true }, { fieldName: "cohortNameText", displayName: this.translationService.translate("Class"), actualName: "cohortNameText", property: "cohortNameText", canExport: true, canSort: true }, { fieldName: "subjectNameText", displayName: this.translationService.translate("Subject"), actualName: "subjectNameText", property: "subjectNameText", canExport: true, canSort: true }, { fieldName: "instructorDisplayNameText", displayName: this.translationService.translate("Instructor"), actualName: "instructorDisplayNameText", property: "instructorDisplayNameText", canExport: true, canSort: true }, { fieldName: "courseRequirementText", displayName: this.translationService.translate("Requirement"), actualName: "courseRequirementText", property: "courseRequirementText", canExport: true, canSort: true }, { property: "learnerCount", displayName: this.translationService.translate("Learners"), canExport: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, canSort: true, severityInfo: $ }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "10%" }];
  }
  localizedStatus(e) {
    let t = (e ?? "").toUpperCase();
    return t === "ACTIVE" ? this.translationService.translate("Active") : t === "INACTIVE" ? this.translationService.translate("Inactive") : t === "PLANNED" ? this.translationService.translate("Planned") : t === "CLOSED" ? this.translationService.translate("Closed") : K(e);
  }
  localizedText(e, t, r = "-") {
    return this.language === "ar" ? (t ?? "").trim() || (e ?? "").trim() || r : (e ?? "").trim() || (t ?? "").trim() || r;
  }
  getCurrentLanguageCode() {
    return this.appLanguageService.getSelectedLanguageCode() || localStorage.getItem("appLang") || "en";
  }
  static \u0275fac = function(t) {
    return new (t || i)(d(G), d(J), d(Q), d(z), d(q), d(k), d(Y));
  };
  static \u0275cmp = M({ type: i, selectors: [["app-courses"]], standalone: true, features: [V], decls: 17, vars: 15, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger mt-2", "role", "alert", 4, "ngIf"], ["class", "alert alert-success mt-2", "role", "alert", 4, "ngIf"], ["class", "text-center py-4 project-font", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "md", 3, "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt", "refreshData", "onAdd", "onViewClick", "onModifyClick", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "mt-2"], ["role", "alert", 1, "alert", "alert-success", "mt-2"], [1, "text-center", "py-4", "project-font"], ["dataKey", "id", "tblToolbar", "md", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt", "refreshData"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, r) {
    t & 1 && (m(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), f(7), T(8, "aceTranslate"), c()(), m(9, "div", 7), P(10, "app-breadcrumb", 8), T(11, "aceTranslate"), c()(), L(12, ae, 2, 1, "div", 9)(13, re, 2, 1, "div", 10)(14, ie, 3, 3, "div", 11)(15, ne, 1, 11, "app-tablev2", 12)(16, se, 1, 4, "app-dialog-container", 13), c()()()()), t & 2 && (o(7), R(b(8, 7, "Courses")), o(3), l("items", D(13, te, D(11, ee, b(11, 9, "Courses")))), o(2), l("ngIf", r.errorMessage), o(), l("ngIf", r.successMessage), o(), l("ngIf", r.isLoading && !r.tblData.length), o(), l("ngIf", !r.isLoading || !!r.tblData.length), o(), l("ngIf", r.dialogComponent));
  }, dependencies: [O, j, F, H, B, U] });
};
export { W as CoursesComponent };
