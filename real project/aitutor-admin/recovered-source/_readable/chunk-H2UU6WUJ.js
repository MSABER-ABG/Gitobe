import { c as de, i as q } from "./chunk-AKL4ELOC.js";
import { a as ce, b as K } from "./chunk-MIBTDJ7V.js";
import { a as W, c as le, d as me } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import { a as se } from "./chunk-7WX5TWQS.js";
import { b as ie } from "./chunk-4XSBQIQD.js";
import { a as U } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as oe } from "./chunk-PTT3WOP2.js";
import { $a as z, A as j, Ib as ae, La as Y, Lb as ne, _b as _, db as H, eb as re, kf as B, x as te } from "./chunk-5S4GQOVQ.js";
import { l as $ } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as k, Fa as x, Ga as A, Gd as V, Jb as M, Kc as R, Ma as F, Mc as N, Nb as c, Rd as w, Uc as P, Vc as T, Zb as l, _b as s, dc as O, gc as C, ic as u, ma as L, qb as o, ra as b, rb as f, v as m, va as E, wa as D, wc as h, xc as ee, yc as S } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as g, b as y, k as p } from "./chunk-UD2GZIDF.js";
function ue(a6, e) {
  if (a6 & 1 && (l(0, "div", 9), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.errorMessage, `
`);
  }
}
function he(a6, e) {
  if (a6 & 1 && (l(0, "div", 10), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.successMessage, `
`);
  }
}
var G = class a {
  errorMessage = "";
  successMessage = "";
  ngOnInit() {
  }
  static \u0275fac = function(t) {
    return new (t || a)();
  };
  static \u0275cmp = E({ type: a, selectors: [["app-learner-management"]], decls: 12, vars: 2, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "card-body"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"]], template: function(t, r) {
    t & 1 && (M(0, ue, 2, 1, "div", 0)(1, he, 2, 1, "div", 1), l(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h4", 7), h(8, "Learner Management"), s()(), l(9, "div", 8)(10, "p"), h(11, "Learner Management content goes here"), s()()()()()()), t & 2 && (c("ngIf", r.errorMessage), o(), c("ngIf", r.successMessage));
  } });
};
var ye = (a6) => ({ label: a6 }), be = (a6) => [a6];
function Me(a6, e) {
  if (a6 & 1 && (l(0, "div", 13), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.errorMessage, " ");
  }
}
function Ee(a6, e) {
  if (a6 & 1 && (l(0, "div", 14), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.successMessage, " ");
  }
}
function Ce(a6, e) {
  if (a6 & 1) {
    let t = O();
    l(0, "app-dialog-container", 15), C("closeEvent", function() {
      x(t);
      let n = u();
      return A(n.closeDialog());
    }), s();
  }
  if (a6 & 2) {
    let t = u();
    c("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var Q = class a2 {
  constructor(e, t, r) {
    this.modal = e;
    this.svc = t;
    this.schoolSvc = r;
  }
  destroyRef = b(F);
  pageRefreshService = b(U);
  brandingTerms = ie(oe);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  translationService = b(z);
  toastr = b(te);
  items = [];
  tblHeader = [];
  tblData = [];
  schoolMap = /* @__PURE__ */ new Map();
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("learners").pipe(j(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  reloadPageData() {
    this.schoolSvc.getAllSchools().subscribe({ next: (e) => {
      this.schoolMap.clear();
      for (let t of e ?? []) t.id && this.schoolMap.set(t.id, t.nameEn ?? "");
      this.loadItems();
    }, error: () => void this.loadItems() });
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "displayNameEn", displayName: this.translationService.translate("Learner Name"), actualName: "displayNameEn", property: "displayNameEn", canExport: true, canSort: true }, { fieldName: "email", displayName: this.translationService.translate("Email"), actualName: "email", property: "email", canExport: true, canSort: true }, { fieldName: "schoolName", displayName: this.brandingTerms.entities.school, actualName: "schoolName", property: "schoolName", canExport: true, canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, severityInfo: le, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.openForm("view", t.id);
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.openForm("edit", t.id);
  }
  deleteRow = (e) => p(this, null, function* () {
    if (e) try {
      yield m(this.svc.deleteLearner(e)), this.successMessage = this.translationService.translate("Learner deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete learner.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return p(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let e = yield m(this.svc.getLearners(0, 100));
        this.items = this.normalizeList(e), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load learners.");
      }
    });
  }
  normalizeList(e) {
    let t = e && typeof e == "object" && "data" in e ? e.data : e;
    return Array.isArray(t) ? t : t && Array.isArray(t.content) ? t.content : [];
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  openForm(e, t) {
    return p(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Learner") : e === "edit" ? this.translationService.translate("Edit Learner") : this.translationService.translate("Learner Details");
      let r = yield this.modal.getComponentByName("LearnerFormComponent");
      if (!r) {
        this.errorMessage = this.translationService.translate("LearnerFormComponent is not registered.");
        return;
      }
      let n = null;
      if ((e === "view" || e === "edit") && t) try {
        let i = yield m(this.svc.getLearnerById(t));
        n = this.normalizeOne(i);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load learner details.");
        return;
      }
      this.dialogParams = { mode: e, learnerId: t ?? null, learnerData: n, onSave: (i) => e === "create" ? void this.createLearnerAndOpenEnrollmentStep(i) : void this.onSaved(e, i), onCancel: () => this.closeDialog() }, this.dialogComponent = r;
    });
  }
  onSaved(e, t) {
    return p(this, null, function* () {
      if (e !== "view") {
        this.errorMessage = null, this.successMessage = null;
        try {
          if (e === "create") {
            let r = this.buildLearnerDto(t);
            yield m(this.svc.createLearner(r)), this.successMessage = this.translationService.translate("Learner created.");
          } else {
            let r = t?.id;
            if (!r) {
              this.errorMessage = this.translationService.translate("Missing learner id.");
              return;
            }
            if (t?.schoolChanged) {
              yield this.openEnrollmentForSchoolChange(r, t);
              return;
            }
            let n = this.buildLearnerDto(t);
            yield m(this.svc.updateLearner(r, n)), this.successMessage = this.translationService.translate("Learner updated."), yield this.loadItems();
          }
          yield this.loadItems(), this.closeDialog();
        } catch (r) {
          this.successMessage = null;
          let n = e === "create" ? this.translationService.translate("Unable to create learner. Verify the learner identity information and try again.") : this.translationService.translate("Failed to update learner."), i = this.extractErrorMessage(r, n);
          this.errorMessage = i, this.toastr.error(i);
        }
      }
    });
  }
  createLearnerAndOpenEnrollmentStep(e) {
    return p(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = this.normalizeOne(yield m(this.svc.createLearner(this.buildLearnerDto(e))));
        if (!t?.id) {
          this.errorMessage = this.translationService.translate("Learner was created, but its id was not returned."), this.toastr.error(this.errorMessage);
          return;
        }
        yield this.loadItems(), yield this.openProgramEnrollmentStep(t.id, g(g({}, e), t));
      } catch (t) {
        let r = this.extractErrorMessage(t, this.translationService.translate("Unable to create learner. Verify the learner identity information and try again."));
        this.errorMessage = r, this.toastr.error(r);
      }
    });
  }
  openProgramEnrollmentStep(e, t) {
    return p(this, null, function* () {
      let r = yield this.modal.getComponentByName("ProgramEnrollmentFormComponent");
      if (!r) {
        this.errorMessage = this.translationService.translate("ProgramEnrollmentFormComponent is not registered.");
        return;
      }
      this.modalTitle = this.translationService.translate("Program Enrollment (Step 2 of 2)"), this.dialogParams = { mode: "create", prefilledLearnerId: e, prefilledLearner: t, allowSkip: true, onSave: (n) => p(this, null, function* () {
        try {
          return yield m(this.svc.createProgramEnrollment(y(g({}, n), { learnerId: e }))), this.successMessage = this.translationService.translate("Learner and program enrollment created."), yield this.loadItems(), this.closeDialog(), null;
        } catch (i) {
          return this.extractErrorMessage(i, this.translationService.translate("Failed to create program enrollment."));
        }
      }), onCancel: () => {
        this.successMessage = this.translationService.translate("Learner created. Program enrollment can be added later."), this.closeDialog();
      } }, this.dialogComponent = r;
    });
  }
  openEnrollmentForSchoolChange(e, t) {
    return p(this, null, function* () {
      let r = yield this.modal.getComponentByName("ProgramEnrollmentFormComponent");
      if (!r) {
        this.errorMessage = this.translationService.translate("ProgramEnrollmentFormComponent is not registered.");
        return;
      }
      let n;
      try {
        let i = yield m(this.svc.getProgramEnrollmentsByLearner(e, 0, 100)), d = this.normalizeList(i);
        n = d.find((I) => I.status === "ENROLLED") ?? d[0];
      } catch {
        n = void 0;
      }
      this.modalTitle = this.translationService.translate("Program Enrollment (Step 2 of 2)"), this.dialogParams = { mode: n ? "edit" : "create", enrollmentData: n ?? null, prefilledLearnerId: e, prefilledLearner: y(g({}, t), { id: e }), resetProgramSelection: true, allowSkip: !n, warningMessage: this.translationService.translate("School changed. Review and update the program enrollment before continuing."), onSave: (i) => p(this, null, function* () {
        try {
          yield m(this.svc.updateLearner(e, this.buildLearnerDto(t)));
          let d = { learnerId: e, programmeId: i?.programmeId ?? "", programStageId: i?.programStageId ?? "", academicYearId: i?.academicYearId ?? null, status: i?.status ?? null, progressPercentage: i?.progressPercentage ?? null };
          return n?.id ? yield m(this.svc.updateProgramEnrollment(n.id, d)) : yield m(this.svc.createProgramEnrollment(d)), this.successMessage = this.translationService.translate("Learner and program enrollment updated."), yield this.loadItems(), this.closeDialog(), null;
        } catch (d) {
          return this.extractErrorMessage(d, this.translationService.translate("Something went wrong."));
        }
      }), onCancel: () => this.closeDialog() }, this.dialogComponent = r;
    });
  }
  buildLearnerDto(e) {
    return g({ email: this.blankToNull(e?.email), userName: this.blankToNull(e?.userName), mobile: this.blankToNull(e?.mobile), displayNameEn: this.blankToNull(e?.displayNameEn), displayNameNative: this.blankToNull(e?.displayNameNative), dob: this.blankToNull(e?.dob), learnerNumber: this.blankToNull(e?.learnerNumber), preferredLanguage: this.blankToNull(e?.preferredLanguage), timezone: this.blankToNull(e?.timezone), status: e?.status ?? null, address: this.blankToNull(e?.address), nationality: this.blankToNull(e?.nationality), medicalDisabilities: this.blankToNull(e?.medicalDisabilities), schoolId: e?.schoolId ?? null, programId: e?.schoolChanged ? null : e?.programId ?? null }, e?.id ? { id: e.id } : {});
  }
  blankToNull(e) {
    if (typeof e != "string") return e == null ? null : String(e);
    let t = e.trim();
    return t || null;
  }
  extractErrorMessage(e, t) {
    let n = e?.error, i = n?.data && typeof n.data == "object" && !Array.isArray(n.data) ? Object.values(n.data).map((v) => typeof v == "string" ? v.trim() : "").filter((v) => this.isSafeUserMessage(v)) : [];
    if (i.length) return i.join(", ");
    let d = typeof n?.message == "string" ? n.message.trim() : "";
    if (this.isSafeUserMessage(d)) return d;
    let I = Array.isArray(n?.errors) ? n.errors.map((v) => typeof v == "string" ? v.trim() : typeof v?.message == "string" ? v.message.trim() : "").filter((v) => this.isSafeUserMessage(v)) : [];
    return I.length ? I.join(", ") : t;
  }
  isSafeUserMessage(e) {
    if (!e) return false;
    let t = e.trim();
    return !(!t || t.startsWith("{") || t.startsWith("[") || t.startsWith("<") || /http failure response|exception|stack trace|org\.|java\.|http:\/\/|https:\/\//i.test(t));
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => y(g({}, e), { rowNumber: t + 1, status: this.translationService.translate(W(e.status)), schoolName: e.schoolId ? this.schoolMap.get(e.schoolId) ?? "" : "", tblAction: true }));
  }
  static \u0275fac = function(t) {
    return new (t || a2)(f(q), f(K), f(de));
  };
  static \u0275cmp = E({ type: a2, selectors: [["app-learners-component"]], standalone: true, features: [R], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, r) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), h(7), P(8, "aceTranslate"), s()(), l(9, "div", 7), k(10, "app-breadcrumb", 8), P(11, "aceTranslate"), s()(), M(12, Me, 2, 1, "div", 9)(13, Ee, 2, 1, "div", 10), l(14, "app-tablev2", 11), C("onAdd", function() {
      return r.onAddNewClick();
    })("onViewClick", function(i) {
      return r.onView(i);
    })("onModifyClick", function(i) {
      return r.onEdit(i);
    }), s(), M(15, Ce, 1, 4, "app-dialog-container", 12), s()()()()), t & 2 && (o(7), S(" ", T(8, 15, "Learners"), " "), o(3), c("items", N(21, be, N(19, ye, T(11, 17, "Learners")))), o(2), c("ngIf", r.errorMessage), o(), c("ngIf", r.successMessage), o(), c("tblHeader", r.tblHeader)("tblData", r.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", r.deleteRow), o(), c("ngIf", r.dialogComponent));
  }, dependencies: [w, V, Y, _, H, B] });
};
var Ne = (a6) => ({ label: a6 }), Pe = (a6) => [a6];
function Te(a6, e) {
  if (a6 & 1 && (l(0, "div", 13), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.errorMessage, " ");
  }
}
function we(a6, e) {
  if (a6 & 1 && (l(0, "div", 14), h(1), s()), a6 & 2) {
    let t = u();
    o(), S(" ", t.successMessage, " ");
  }
}
function _e(a6, e) {
  if (a6 & 1) {
    let t = O();
    l(0, "app-dialog-container", 15), C("closeEvent", function() {
      x(t);
      let n = u();
      return A(n.closeDialog());
    }), s();
  }
  if (a6 & 2) {
    let t = u();
    c("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var X = class a3 {
  constructor(e, t, r, n, i) {
    this.modal = e;
    this.svc = t;
    this.curriculumSvc = r;
    this.systemConfigSvc = n;
    this.translationService = i;
  }
  destroyRef = b(F);
  pageRefreshService = b(U);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  programs = [];
  programStages = [];
  academicYears = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("program-enrollments").pipe(j(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.loadPrograms(), this.loadProgramStages(), this.loadAcademicYears(), this.loadItems();
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "learnerFullName", displayName: this.translationService.translate("Learner Name"), actualName: "learnerFullName", property: "learnerFullName", canExport: true, canSort: true }, { fieldName: "programmeName", displayName: this.translationService.translate("Program"), actualName: "programmeName", property: "programmeName", canExport: true, canSort: true }, { fieldName: "programStageName", displayName: this.translationService.translate("Stage"), actualName: "programStageName", property: "programStageName", canExport: true, canSort: true }, { fieldName: "academicYearLabel", displayName: this.translationService.translate("Academic Year"), actualName: "academicYearLabel", property: "academicYearLabel", canExport: true, canSort: true }, { fieldName: "progressPercentage", displayName: this.translationService.translate("Progress (%)"), actualName: "progressPercentage", property: "progressPercentage", canExport: true, canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, severityInfo: me, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(e) {
    let t = e?.data ?? e;
    t?.id && this.openForm("view", t.id);
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.openForm("edit", t.id);
  }
  deleteRow = (e) => p(this, null, function* () {
    if (e) try {
      yield m(this.svc.deleteProgramEnrollment(e)), this.successMessage = this.translationService.translate("Program enrollment deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete program enrollment.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return p(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let e = yield m(this.svc.getProgramEnrollments(0, 100));
        this.items = this.normalizeList(e).map((t) => y(g({}, t), { programmeId: t?.programmeId ?? t?.programId ?? t?.programmeID ?? null })), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load program enrollments.");
      }
    });
  }
  normalizeList(e) {
    let t = e && typeof e == "object" && "data" in e ? e.data : e;
    return Array.isArray(t) ? t : t && Array.isArray(t.content) ? t.content : [];
  }
  normalizeOne(e) {
    return (e && typeof e == "object" && "data" in e ? e.data : e) ?? null;
  }
  openForm(e, t) {
    return p(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add Program Enrollment") : e === "edit" ? this.translationService.translate("Edit Program Enrollment") : this.translationService.translate("Program Enrollment Details");
      let r = yield this.modal.getComponentByName("ProgramEnrollmentFormComponent");
      if (!r) {
        this.errorMessage = this.translationService.translate("ProgramEnrollmentFormComponent is not registered.");
        return;
      }
      let n = null;
      if ((e === "view" || e === "edit") && t) try {
        let i = yield m(this.svc.getProgramEnrollmentById(t)), d = this.normalizeOne(i);
        n = d ? y(g({}, d), { programmeId: d.programmeId ?? d.programId ?? d.programmeID ?? null }) : null;
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load program enrollment details.");
        return;
      }
      this.dialogParams = { mode: e, enrollmentId: t ?? null, enrollmentData: n, onSave: (i) => this.onSaved(e, i), onCancel: () => this.closeDialog() }, this.dialogComponent = r;
    });
  }
  onSaved(e, t) {
    return p(this, null, function* () {
      if (e === "view") return null;
      this.errorMessage = null, this.successMessage = null;
      let r = g(y(g({ learnerId: t?.learnerId ?? "", programmeId: t?.programmeId ?? "" }, t?.programmeId ? { programme: t.programmeId } : {}), { programStageId: t?.programStageId ?? "", academicYearId: t?.academicYearId ?? null, status: t?.status ?? null, progressPercentage: t?.progressPercentage ?? null }), t?.id ? { id: t.id } : {});
      try {
        if (e === "create") yield m(this.svc.createProgramEnrollment(r)), this.successMessage = this.translationService.translate("Program enrollment created.");
        else {
          let n = t?.id;
          if (!n) return this.errorMessage = this.translationService.translate("Missing enrollment id."), this.translationService.translate("Missing enrollment id.");
          yield m(this.svc.updateProgramEnrollment(n, r)), this.successMessage = this.translationService.translate("Program enrollment updated.");
        }
        return yield this.loadItems(), this.closeDialog(), null;
      } catch (n) {
        this.successMessage = null;
        let i = n?.error?.devMessage || n?.error?.message;
        return i && i !== "Internal server error" ? i : e === "create" ? this.translationService.translate("Failed to create program enrollment.") : this.translationService.translate("Failed to update program enrollment.");
      }
    });
  }
  loadPrograms() {
    this.curriculumSvc.getPrograms(0, 100).subscribe({ next: (e) => {
      this.programs = this.extractList(e), this.refreshTable();
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load programs.");
    } });
  }
  loadProgramStages() {
    this.curriculumSvc.getProgramStages(0, 100).subscribe({ next: (e) => {
      this.programStages = this.extractList(e), this.refreshTable();
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load program stages.");
    } });
  }
  loadAcademicYears() {
    this.systemConfigSvc.getAll().subscribe({ next: (e) => {
      this.academicYears = this.extractList(e), this.refreshTable();
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load academic years.");
    } });
  }
  programName(e) {
    return this.programs.find((t) => t.id === e)?.nameEn ?? this.translationService.translate("N/A");
  }
  stageName(e) {
    return this.programStages.find((t) => t.id === e)?.nameEn ?? this.translationService.translate("N/A");
  }
  academicYearName(e) {
    return e ? this.academicYears.find((t) => t.id === e)?.label ?? this.translationService.translate("N/A") : this.translationService.translate("N/A");
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => y(g({}, e), { rowNumber: t + 1, programmeName: this.programName(e.programmeId), programStageName: this.stageName(e.programStageId), academicYearLabel: this.academicYearName(e.academicYearId), status: this.translationService.translate(W(e.status)), tblAction: true }));
  }
  extractList(e) {
    return e ? Array.isArray(e) ? e : Array.isArray(e?.data?.content) ? e.data.content : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data) ? e.data : Array.isArray(e?.items) ? e.items : Array.isArray(e?.data?.items) ? e.data.items : [] : [];
  }
  static \u0275fac = function(t) {
    return new (t || a3)(f(q), f(K), f(ce), f(se), f(z));
  };
  static \u0275cmp = E({ type: a3, selectors: [["app-program-enrollments-component"]], standalone: true, features: [R], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, r) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), h(7), P(8, "aceTranslate"), s()(), l(9, "div", 7), k(10, "app-breadcrumb", 8), P(11, "aceTranslate"), s()(), M(12, Te, 2, 1, "div", 9)(13, we, 2, 1, "div", 10), l(14, "app-tablev2", 11), C("onAdd", function() {
      return r.onAddNewClick();
    })("onViewClick", function(i) {
      return r.onView(i);
    })("onModifyClick", function(i) {
      return r.onEdit(i);
    }), s(), M(15, _e, 1, 4, "app-dialog-container", 12), s()()()()), t & 2 && (o(7), ee(T(8, 15, "Program Enrollments")), o(3), c("items", N(21, Pe, N(19, Ne, T(11, 17, "Program Enrollments")))), o(2), c("ngIf", r.errorMessage), o(), c("ngIf", r.successMessage), o(), c("tblHeader", r.tblHeader)("tblData", r.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", r.deleteRow), o(), c("ngIf", r.dialogComponent));
  }, dependencies: [w, V, Y, _, H, B] });
};
var Ie = [{ path: "", component: G }, { path: "learners", component: Q }, { path: "program-enrollments", component: X }], Z = class a4 {
  static \u0275fac = function(t) {
    return new (t || a4)();
  };
  static \u0275mod = D({ type: a4 });
  static \u0275inj = L({ imports: [$.forChild(Ie), $] });
};
var ge = class a5 {
  static \u0275fac = function(t) {
    return new (t || a5)();
  };
  static \u0275mod = D({ type: a5 });
  static \u0275inj = L({ imports: [w, Z, _, re, ae, ne] });
};
export { ge as LearnerManagementModule };
