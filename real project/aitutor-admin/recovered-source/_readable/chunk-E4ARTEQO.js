import { c as Fe, i as X } from "./chunk-AKL4ELOC.js";
import { a as Pe, d as Oe, f as Q, g as Le } from "./chunk-MIBTDJ7V.js";
import { a as Ee, b as R, c as Me, h as oe, j as Ae } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import { a as we } from "./chunk-7WX5TWQS.js";
import { b as W } from "./chunk-4XSBQIQD.js";
import { a as De } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as J } from "./chunk-PTT3WOP2.js";
import { $a as G, Ib as $, La as q, Lb as Ne, Rb as xe, Sb as _e, _b as V, db as U, eb as H, ib as Te, kf as K } from "./chunk-5S4GQOVQ.js";
import { g as be, h as Ie, i as Y, l as ie } from "./chunk-TUP6XBKB.js";
import { F as Se, e as D, i as ve, j as fe, l as _, n as Ce, s as ye } from "./chunk-DHALEJER.js";
import { $b as S, Dc as pe, Ec as me, Fa as b, Fc as ue, Fd as ge, Ga as I, Gd as z, Jb as w, Kc as F, Mc as O, Nb as d, Nc as he, Ob as le, Rb as ce, Rd as L, Uc as p, Vc as m, Zb as s, _b as c, dc as P, gc as N, ic as h, ma as j, qb as o, rb as f, v as g, va as A, wa as k, wc as v, xc as T, yc as E, zc as de } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as M, b as B, k as y } from "./chunk-UD2GZIDF.js";
var Z = class i {
  static \u0275fac = function(t) {
    return new (t || i)();
  };
  static \u0275cmp = A({ type: i, selectors: [["app-class-management"]], standalone: true, features: [F], decls: 1, vars: 0, template: function(t, a) {
    t & 1 && S(0, "router-outlet");
  }, dependencies: [Ie], encapsulation: 2 });
};
var qe = (i6) => ({ label: i6 }), Ge = (i6) => [i6];
function Ue(i6, e) {
  if (i6 & 1 && (s(0, "div", 13), v(1), c()), i6 & 2) {
    let t = h();
    o(), E(" ", t.errorMessage, " ");
  }
}
function He(i6, e) {
  if (i6 & 1 && (s(0, "div", 14), v(1), c()), i6 & 2) {
    let t = h();
    o(), E(" ", t.successMessage, " ");
  }
}
function $e(i6, e) {
  if (i6 & 1) {
    let t = P();
    s(0, "app-dialog-container", 15), N("closeEvent", function() {
      b(t);
      let r = h();
      return I(r.closeDialog());
    }), c();
  }
  if (i6 & 2) {
    let t = h();
    d("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var te = class i2 {
  constructor(e, t, a, r, l, C) {
    this.modal = e;
    this.svc = t;
    this.router = a;
    this.translationService = r;
    this.appLanguageService = l;
    this.pageRefreshService = C;
  }
  brandingTerms = W(J);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  language = "en";
  subscriptions = [];
  items = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.language = this.getCurrentLanguageCode(), this.initializeHeaders(), this.subscriptions.push(this.appLanguageService.selectedLanguage$.subscribe((e) => {
      this.language = e?.isoCode || this.getCurrentLanguageCode(), this.initializeHeaders(), this.refreshTable();
    }), this.pageRefreshService.onMenuRefresh("classes").subscribe(() => {
      this.reloadPageData();
    })), this.reloadPageData();
  }
  ngOnDestroy() {
    this.subscriptions.forEach((e) => e.unsubscribe());
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onEdit(e) {
    let t = e?.data ?? e;
    t?.id && this.router.navigate(["/main/class-management/classes", t.id]);
  }
  deleteRow = (e) => y(this, null, function* () {
    if (e) try {
      yield g(this.svc.deleteCohort(e)), this.successMessage = this.translationService.translate("Cohort deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete cohort.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return y(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let e = yield g(this.svc.getCohorts(0, 2e3));
        this.items = this.normalizeList(e), this.refreshTable();
      } catch (e) {
        this.items = [], this.tblData = [];
        let t = this.svc.cohortsListUrl(0, 2e3);
        console.error("Failed to load cohorts", { url: t, status: e?.status, message: e?.error?.message ?? e?.message, error: e }), this.errorMessage = this.translationService.translate("Failed to load cohorts. Please try again.");
      }
    });
  }
  reloadPageData() {
    return y(this, null, function* () {
      yield this.loadItems();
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
    return y(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Create Class") : this.translationService.translate("Edit Class");
      let a = yield this.modal.getComponentByName("CohortFormComponent");
      if (!a) {
        this.errorMessage = this.translationService.translate("CohortFormComponent is not registered.");
        return;
      }
      let r = null;
      if (e === "edit" && t) try {
        let l = yield g(this.svc.getCohortById(t));
        r = this.normalizeOne(l);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load cohort details.");
        return;
      }
      this.dialogParams = { mode: e, cohortId: t ?? null, cohortData: r, onSave: (l) => void this.onSaved(e, l, t), onCancel: () => this.closeDialog() }, this.dialogComponent = a;
    });
  }
  onSaved(e, t, a) {
    return y(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      let r = this.toCohortPayload(t);
      try {
        if (e === "create") yield g(this.svc.createCohort(r)), this.successMessage = this.translationService.translate("Cohort created.");
        else {
          if (!a) {
            this.errorMessage = this.translationService.translate("Missing cohort id.");
            return;
          }
          yield g(this.svc.updateCohort(a, r)), this.successMessage = this.translationService.translate("Cohort updated.");
        }
        yield this.loadItems(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = e === "create" ? this.translationService.translate("Failed to create cohort.") : this.translationService.translate("Failed to update cohort.");
      }
    });
  }
  toCohortPayload(e) {
    return { nameEn: e.nameEn, nameNative: e.nameNative, titleEn: e.nameEn, titleNative: e.nameNative, schoolId: e.schoolId, programId: e.programId, programStageId: e.programStageId, academicYearId: e.academicYearId, status: this.toStatusValue(e.status) };
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => B(M({}, e), { rowNumber: t + 1, classNameText: this.localizedText(e.nameEn, e.nameNative, e.nameEn ?? e.id ?? "-"), schoolNameText: this.localizedText(e.schoolNameEn, e?.schoolNameNative, e.schoolNameEn ?? e.schoolId ?? "-"), programNameText: this.localizedText(e.programNameEn, e?.programNameNative, e.programNameEn ?? e.programId ?? "-"), programStageNameText: this.localizedText(e.programStageNameEn, e?.programStageNameNative, e.programStageNameEn ?? e.programStageId ?? "-"), academicYearName: e.academicYearLabel ?? e.academicYearName ?? e.academicYearId, status: this.statusText(e.status), tblAction: true }));
  }
  statusText(e) {
    return typeof e == "boolean" ? e ? this.translationService.translate("Active") : this.translationService.translate("Inactive") : Ee(e ?? "ACTIVE");
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "classNameText", displayName: this.translationService.translate("Class"), actualName: "classNameText", property: "classNameText", canExport: true, canSort: true }, { fieldName: "schoolNameText", displayName: this.brandingTerms.entities.school, actualName: "schoolNameText", property: "schoolNameText", canExport: true, canSort: true }, { fieldName: "programNameText", displayName: this.translationService.translate("Program"), actualName: "programNameText", property: "programNameText", canExport: true, canSort: true }, { fieldName: "programStageNameText", displayName: this.translationService.translate("Program Stage"), actualName: "programStageNameText", property: "programStageNameText", canExport: true, canSort: true }, { fieldName: "academicYearName", displayName: this.translationService.translate("Academic Year"), actualName: "academicYearName", property: "academicYearName", canExport: true, canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, canSort: true, severityInfo: Me }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  }
  localizedText(e, t, a = "-") {
    return this.language === "ar" ? (t ?? "").trim() || (e ?? "").trim() || a : (e ?? "").trim() || (t ?? "").trim() || a;
  }
  getCurrentLanguageCode() {
    return this.appLanguageService.getSelectedLanguageCode() || localStorage.getItem("appLang") || "en";
  }
  toStatusValue(e) {
    return typeof e == "string" ? e.toUpperCase() === "ACTIVE" : !!e;
  }
  static \u0275fac = function(t) {
    return new (t || i2)(f(X), f(Q), f(Y), f(G), f(Te), f(De));
  };
  static \u0275cmp = A({ type: i2, selectors: [["app-classes"]], standalone: true, features: [F], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "md", 3, "onAdd", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, a) {
    t & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), p(8, "aceTranslate"), c()(), s(9, "div", 7), S(10, "app-breadcrumb", 8), p(11, "aceTranslate"), c()(), w(12, Ue, 2, 1, "div", 9)(13, He, 2, 1, "div", 10), s(14, "app-tablev2", 11), N("onAdd", function() {
      return a.onAddNewClick();
    })("onModifyClick", function(l) {
      return a.onEdit(l);
    }), c(), w(15, $e, 1, 4, "app-dialog-container", 12), c()()()()), t & 2 && (o(7), T(m(8, 15, "Classes")), o(3), d("items", O(21, Ge, O(19, qe, m(11, 17, "Classes")))), o(2), d("ngIf", a.errorMessage), o(), d("ngIf", a.successMessage), o(), d("tblHeader", a.tblHeader)("tblData", a.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", a.deleteRow), o(), d("ngIf", a.dialogComponent));
  }, dependencies: [L, z, V, q, U, K] });
};
var Ke = (i6) => ({ label: i6, url: "/main/class-management/classes" }), We = (i6) => ({ label: i6 }), Je = (i6, e) => [i6, e];
function Qe(i6, e) {
  i6 & 1 && (s(0, "div", 2)(1, "span", 3), v(2), p(3, "aceTranslate"), c()()), i6 & 2 && (o(2), T(m(3, 1, "Loading class...")));
}
function Xe(i6, e) {
  if (i6 & 1 && (s(0, "div", 19), v(1), c()), i6 & 2) {
    let t = h(2);
    o(), E(" ", t.errorMessage, " ");
  }
}
function Ze(i6, e) {
  if (i6 & 1 && (s(0, "div", 20), v(1), c()), i6 & 2) {
    let t = h(2);
    o(), E(" ", t.successMessage, " ");
  }
}
function et(i6, e) {
  if (i6 & 1 && (s(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "span", 26), v(4), c(), s(5, "span", 27), v(6), c(), s(7, "span", 28), v(8), c()(), s(9, "div", 29), S(10, "i"), c()()()), i6 & 2) {
    let t = e.$implicit;
    o(4), T(t.label), o(2), T(t.value), o(2), T(t.description), o(), le("background-color", t.color), o(), ce(t.icon);
  }
}
function tt(i6, e) {
  if (i6 & 1 && (s(0, "div", 21), w(1, et, 11, 7, "div", 22), c()), i6 & 2) {
    let t = h(2);
    o(), d("ngForOf", t.metricCards);
  }
}
function at(i6, e) {
  i6 & 1 && (s(0, "div", 57), v(1), p(2, "aceTranslate"), c()), i6 & 2 && (o(), E(" ", m(2, 1, "Select a program to load stages."), " "));
}
function rt(i6, e) {
  if (i6 & 1) {
    let t = P();
    s(0, "app-tab-view", 30), ue("activeIndexChange", function(r) {
      b(t);
      let l = h(2);
      return me(l.activeTabIndex, r) || (l.activeTabIndex = r), I(r);
    }), s(1, "app-tab-panel", 31), p(2, "aceTranslate"), s(3, "form", 32)(4, "div", 33)(5, "div", 34)(6, "div", 35)(7, "div", 36)(8, "h6", 37), v(9), p(10, "aceTranslate"), c()(), s(11, "div", 38)(12, "div", 5)(13, "div", 34)(14, "app-input", 39), N("optionSelected", function(r) {
      b(t);
      let l = h(2);
      return I(l.onSchoolChange(r));
    }), c()(), s(15, "div", 34), S(16, "app-input", 40), p(17, "aceTranslate"), c(), s(18, "div", 34)(19, "app-input", 41), p(20, "aceTranslate"), p(21, "aceTranslate"), N("optionSelected", function(r) {
      b(t);
      let l = h(2);
      return I(l.onProgramChange(r));
    }), c()(), s(22, "div", 34), S(23, "app-input", 42), p(24, "aceTranslate"), p(25, "aceTranslate"), p(26, "aceTranslate"), w(27, at, 3, 3, "div", 43), c()()()()(), s(28, "div", 34)(29, "div", 35)(30, "div", 36)(31, "h6", 37), v(32), p(33, "aceTranslate"), c()(), s(34, "div", 38)(35, "div", 5)(36, "div", 34), S(37, "app-input", 44), p(38, "aceTranslate"), c(), s(39, "div", 34), S(40, "app-input", 45), p(41, "aceTranslate"), c()()()()(), s(42, "div", 34)(43, "div", 35)(44, "div", 36)(45, "h6", 37), v(46), p(47, "aceTranslate"), c()(), s(48, "div", 38)(49, "div", 5)(50, "div", 34), S(51, "app-input", 46), p(52, "aceTranslate"), c(), s(53, "div", 34), S(54, "app-input", 47), p(55, "aceTranslate"), c(), s(56, "div", 34), S(57, "app-input", 48), p(58, "aceTranslate"), c()()()()()(), s(59, "div", 49)(60, "div", 50), v(61), p(62, "aceTranslate"), c(), s(63, "div", 51)(64, "app-button", 52), p(65, "aceTranslate"), N("btnClick", function() {
      b(t);
      let r = h(2);
      return I(r.cancelEdit());
    }), c(), s(66, "app-button", 53), p(67, "aceTranslate"), p(68, "aceTranslate"), N("btnClick", function() {
      b(t);
      let r = h(2);
      return I(r.save());
    }), c()()()()(), s(69, "app-tab-panel", 31), p(70, "aceTranslate"), s(71, "div", 54)(72, "div", 36)(73, "h6", 37), v(74), p(75, "aceTranslate"), c()(), s(76, "app-tablev2", 55), N("onAdd", function() {
      b(t);
      let r = h(2);
      return I(r.onAddLearner());
    }), c()()(), s(77, "app-tab-panel", 31), p(78, "aceTranslate"), s(79, "div", 54)(80, "div", 36)(81, "h6", 37), v(82), p(83, "aceTranslate"), c()(), s(84, "app-tablev2", 56), N("onAdd", function() {
      b(t);
      let r = h(2);
      return I(r.onAddCourse());
    })("onViewClick", function(r) {
      b(t);
      let l = h(2);
      return I(l.onViewCourse(r));
    }), c()()()();
  }
  if (i6 & 2) {
    let t = h(2);
    pe("activeIndex", t.activeTabIndex), o(), d("header", m(2, 101, "Overview")), o(2), d("formGroup", t.viewForm), o(6), T(m(10, 103, "Academic Link")), o(5), d("hasLabel", true)("inputLabel", t.brandingTerms.entities.school)("disabledInput", false)("modeType", t.modeType)("parentFormGroup", t.viewForm)("dropdownData", t.schoolOptions)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(2), d("hasLabel", true)("inputLabel", m(17, 105, "Academic Year"))("disabledInput", false)("modeType", t.modeType)("parentFormGroup", t.viewForm)("dropdownData", t.academicYearOptions)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(3), d("hasLabel", true)("inputLabel", m(20, 107, "Program"))("inputPlaceholder", t.canSelectProgram ? m(21, 109, "-- Select Program --") : "-- Select " + t.brandingTerms.entities.school + " First --")("disabledInput", !t.canSelectProgram)("modeType", t.modeType)("parentFormGroup", t.viewForm)("dropdownData", t.programOptions)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(4), d("hasLabel", true)("inputLabel", m(24, 111, "Program Stage"))("inputPlaceholder", t.canSelectStage ? m(25, 113, "-- Select Program Stage --") : m(26, 115, "-- Select Program First --"))("disabledInput", !t.canSelectStage)("modeType", t.modeType)("parentFormGroup", t.viewForm)("dropdownData", t.stageOptions)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(4), d("ngIf", !t.canSelectStage), o(5), T(m(33, 117, "Class Name")), o(5), d("isMandatory", true)("hasLabel", true)("inputLabel", m(38, 119, "Class Name (English)"))("disabledInput", false)("modeType", t.modeType)("parentFormGroup", t.viewForm)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(3), d("isMandatory", true)("hasLabel", true)("inputLabel", m(41, 121, "Class Name (Native)"))("disabledInput", false)("modeType", t.modeType)("parentFormGroup", t.viewForm)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(6), T(m(47, 123, "Settings")), o(5), d("hasLabel", true)("inputLabel", m(52, 125, "Status"))("disabledInput", false)("modeType", t.modeType)("parentFormGroup", t.viewForm)("dropdownData", t.statusOptions)("formSubmitted", t.formSubmitted)("errorMessages", t.requiredErrors), o(3), d("hasLabel", true)("inputLabel", m(55, 127, "Created At"))("disabledInput", true)("modeType", t.modeType)("parentFormGroup", t.viewForm), o(3), d("hasLabel", true)("inputLabel", m(58, 129, "Updated At"))("disabledInput", true)("modeType", t.modeType)("parentFormGroup", t.viewForm), o(4), de(" ", m(62, 131, "Last Updated On"), ": ", t.lastUpdatedDisplayText, " "), o(3), d("buttonText", m(65, 133, "Cancel")), o(2), d("buttonText", t.isSaving ? m(67, 135, "Saving...") : m(68, 137, "Save")), o(3), d("header", m(70, 139, "Learners")), o(5), T(m(75, 141, "Learners")), o(2), d("tblHeader", t.learnerTblHeader)("tblData", t.learnerTblData)("rows", 10)("paginator", true)("hasAdd", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", t.deleteLearnerFromClass), o(), d("header", m(78, 143, "Courses")), o(5), T(m(83, 145, "Courses")), o(2), d("tblHeader", t.courseTblHeader)("tblData", t.courseTblData)("rows", 10)("paginator", true)("hasAdd", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("tblActionButtons", t.courseActionButtons);
  }
}
function it(i6, e) {
  if (i6 & 1) {
    let t = P();
    s(0, "app-dialog-container", 58), N("closeEvent", function() {
      b(t);
      let r = h(2);
      return I(r.closeDialog());
    }), c();
  }
  if (i6 & 2) {
    let t = h(2);
    d("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
function ot(i6, e) {
  if (i6 & 1) {
    let t = P();
    s(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "div", 7)(4, "div", 8)(5, "div", 9)(6, "span", 10), v(7), c()(), s(8, "div", 11)(9, "app-button", 12), p(10, "aceTranslate"), N("btnClick", function() {
      b(t);
      let r = h();
      return I(r.cancelEdit());
    }), c(), S(11, "app-breadcrumb", 13), p(12, "aceTranslate"), c()(), w(13, Xe, 2, 1, "div", 14)(14, Ze, 2, 1, "div", 15)(15, tt, 2, 1, "div", 16)(16, rt, 85, 147, "app-tab-view", 17)(17, it, 1, 4, "app-dialog-container", 18), c()()()();
  }
  if (i6 & 2) {
    let t = h();
    o(7), T(t.pageTitle), o(2), d("buttonText", m(10, 8, "Back to Classes")), o(2), d("items", he(16, Je, O(12, Ke, m(12, 10, "Classes")), O(14, We, t.pageTitle))), o(2), d("ngIf", t.errorMessage), o(), d("ngIf", t.successMessage), o(), d("ngIf", t.cohortData), o(), d("ngIf", t.cohortData), o(), d("ngIf", t.dialogComponent);
  }
}
var ae = class i3 {
  constructor(e, t, a, r, l, C, u, n, x, ne) {
    this.route = e;
    this.router = t;
    this.svc = a;
    this.courseSvc = r;
    this.modal = l;
    this.schoolSvc = C;
    this.curriculumSvc = u;
    this.systemConfigSvc = n;
    this.translationService = x;
    this.dialogService = ne;
  }
  brandingTerms = W(J);
  cohortId = "";
  cohortData = null;
  isLoading = false;
  isSaving = false;
  formSubmitted = false;
  errorMessage = null;
  successMessage = null;
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  activeTabIndex = 0;
  schoolOptions = [];
  schoolProgramIdsBySchool = /* @__PURE__ */ new Map();
  allProgramOptions = [];
  programOptions = [];
  stageOptions = [];
  academicYearOptions = [];
  statusOptions = [{ id: "ACTIVE", displayName: "Active" }, { id: "INACTIVE", displayName: "Inactive" }];
  metricCards = [];
  cohortLearners = [];
  learnerTblData = [];
  courseTblData = [];
  courseById = /* @__PURE__ */ new Map();
  cascadeSchoolId = null;
  cascadeProgramId = null;
  debugCascade = true;
  learnerTblHeader = [{ fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "learnerName", displayName: "Learner Name", actualName: "learnerName", property: "learnerName", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: "Active", actualName: "isActiveText", property: "isActiveText", canExport: true, canSort: true, severityInfo: R }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  courseTblHeader = [{ fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "courseNameEn", displayName: "Course Name", actualName: "courseNameEn", property: "courseNameEn", canExport: true, canSort: true }, { fieldName: "courseNameNative", displayName: "Native Name", actualName: "courseNameNative", property: "courseNameNative", canExport: true, canSort: true }, { fieldName: "courseType", displayName: "Type", actualName: "courseType", property: "courseType", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: "Active", actualName: "isActiveText", property: "isActiveText", canExport: true, canSort: true, severityInfo: R }, { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  courseActionButtons = [];
  viewForm = new fe({ nameEn: new _("", { nonNullable: true, validators: [D.required] }), nameNative: new _("", { nonNullable: true, validators: [D.required] }), schoolId: new _(null, D.required), programId: new _(null, D.required), programStageId: new _(null, D.required), academicYearId: new _(null, D.required), status: new _(null, D.required), createdAt: new _(""), updatedAt: new _("") });
  requiredErrors = { required: "This field is required." };
  get modeType() {
    return "update";
  }
  get pageTitle() {
    return this.cohortData?.nameEn ?? "Class Details";
  }
  get selectedProgramId() {
    return this.extractId(this.viewForm.get("programId")?.value) ?? this.cascadeProgramId;
  }
  get selectedSchoolId() {
    return this.extractId(this.viewForm.get("schoolId")?.value) ?? this.cascadeSchoolId;
  }
  get canSelectProgram() {
    return !!(this.selectedSchoolId || this.viewForm.get("schoolId")?.value);
  }
  get canSelectStage() {
    return !!(this.selectedProgramId || this.viewForm.get("programId")?.value);
  }
  get lastUpdatedDisplayText() {
    return oe(this.cohortData?.updatedAt ?? this.cohortData?.createdAt ?? null, "--");
  }
  ngOnInit() {
    if (this.translateStaticLabels(), this.configureCourseActionButtons(), this.viewForm.get("schoolId")?.valueChanges.subscribe((e) => {
      let t = this.extractId(e);
      t !== this.cascadeSchoolId && (this.cascadeSchoolId = t, this.refreshProgramOptionsForSchool(t, true), this.hydrateSchoolProgramMapFromDetail(t));
    }), this.viewForm.get("programId")?.valueChanges.subscribe((e) => {
      let t = this.extractId(e);
      t !== this.cascadeProgramId && (this.cascadeProgramId = t, this.viewForm.patchValue({ programStageId: null }, { emitEvent: false }), this.stageOptions = [], t && this.loadStagesForProgram(t));
    }), this.cohortId = this.route.snapshot.paramMap.get("id") ?? "", !this.cohortId) {
      this.router.navigate(["/main/class-management/classes"]);
      return;
    }
    this.applyInitialTab(), this.load();
  }
  onProgramChange(e) {
    let t = this.extractId(e);
    this.logCascade("onProgramChange", { rawProgram: e, extractedProgramId: t, currentSchoolId: this.selectedSchoolId }), this.cascadeProgramId = t, this.viewForm.patchValue({ programId: t }, { emitEvent: false }), this.viewForm.patchValue({ programStageId: null }, { emitEvent: false }), this.stageOptions = [], t && this.loadStagesForProgram(t);
  }
  onSchoolChange(e) {
    let t = this.extractId(e);
    this.logCascade("onSchoolChange", { rawSchool: e, extractedSchoolId: t, currentProgramId: this.selectedProgramId }), this.cascadeSchoolId = t, this.cascadeProgramId = null, this.viewForm.patchValue({ schoolId: t }, { emitEvent: false }), this.refreshProgramOptionsForSchool(t, true), this.hydrateSchoolProgramMapFromDetail(t);
  }
  save() {
    return y(this, null, function* () {
      if (!this.cohortData || (this.errorMessage = null, this.successMessage = null, this.formSubmitted = true, this.viewForm.markAllAsTouched(), Ae(), this.viewForm.invalid)) return;
      let e = this.viewForm.getRawValue(), t = this.extractId(e.schoolId), a = this.extractId(e.programId), r = this.extractId(e.programStageId), l = this.extractId(e.academicYearId), C = this.extractStatusValue(e.status);
      if (!t || !a || !r || !l || C === null) {
        this.errorMessage = `Please select valid ${this.brandingTerms.entities.school}, Program, Program Stage, Academic Year, and Status.`;
        return;
      }
      let u = { nameEn: e.nameEn, nameNative: e.nameNative, titleEn: e.nameEn, titleNative: e.nameNative, schoolId: t, programId: a, programStageId: r, academicYearId: l, status: C };
      this.isSaving = true;
      try {
        yield g(this.svc.updateCohort(this.cohortId, u)), this.successMessage = "Class updated.", yield this.load(), this.router.navigate(["/main/class-management/classes", this.cohortId], { replaceUrl: true }), this.applyModeState();
      } catch (n) {
        this.errorMessage = this.toClassUpdateErrorMessage(n);
      } finally {
        this.isSaving = false;
      }
    });
  }
  cancelEdit() {
    this.formSubmitted = false, this.errorMessage = null, this.successMessage = null, this.router.navigate(["/main/class-management/classes"]);
  }
  onAddLearner() {
    return y(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      let e = yield this.modal.getComponentByName("BulkEnrollLearnersFormComponent");
      if (!e) {
        this.errorMessage = "BulkEnrollLearnersFormComponent is not registered.";
        return;
      }
      this.modalTitle = this.translationService.translate("Add Existing Learners"), this.dialogParams = { cohortId: this.cohortId, schoolId: this.cohortData?.schoolId, programId: this.cohortData?.programId, programStageId: this.cohortData?.programStageId, onSave: (t) => void this.enrollLearners(t), onCancel: () => this.closeDialog() }, this.dialogComponent = e;
    });
  }
  onAddCourse() {
    return y(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      let e = yield this.modal.getComponentByName("BulkCourseFormComponent");
      if (!e) {
        this.errorMessage = "BulkCourseFormComponent is not registered.";
        return;
      }
      this.modalTitle = this.translationService.translate("Add Existing Courses"), this.dialogParams = { classId: this.cohortId, existingCourseIds: this.currentCourseIds(), onSave: (t) => void this.attachCourses(t), onCancel: () => this.closeDialog() }, this.dialogComponent = e;
    });
  }
  onViewCourse(e) {
    let t = e?.data ?? e, a = t?.courseId ?? t?.id;
    a && this.router.navigate(["/main/course-management/courses", a], { queryParams: { returnToClassId: this.cohortId, returnTab: "courses" } });
  }
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  enrollLearners(e) {
    return y(this, null, function* () {
      if (e.length) {
        this.errorMessage = null, this.successMessage = null;
        try {
          yield g(this.svc.batchEnrollCohortLearners(this.cohortId, e)), this.successMessage = "Learners enrolled.", this.closeDialog(), yield this.load();
        } catch (t) {
          this.errorMessage = t?.error?.message ?? "Failed to enroll learners.";
        }
      }
    });
  }
  attachCourses(e) {
    return y(this, null, function* () {
      if (!this.cohortData || !e.length) return;
      this.errorMessage = null, this.successMessage = null;
      let t = yield this.findProgramStageMismatchedCourses(e);
      if (t.length > 0) {
        let l = t.slice(0, 3).join(", "), C = t.length > 3 ? ` and ${t.length - 3} more` : "";
        this.errorMessage = `Cannot add courses from a different program stage: ${l}${C}.`;
        return;
      }
      let a = Array.from(/* @__PURE__ */ new Set([...this.currentCourseIds(), ...e])), r = { nameEn: this.cohortData.nameEn, nameNative: this.cohortData.nameNative, titleEn: this.cohortData.nameEn, titleNative: this.cohortData.nameNative, schoolId: this.cohortData.schoolId, programId: this.cohortData.programId, programStageId: this.cohortData.programStageId, academicYearId: this.cohortData.academicYearId, courseIds: a };
      try {
        yield g(this.svc.updateCohort(this.cohortId, r)), this.successMessage = "Courses added.", this.closeDialog(), yield this.load();
      } catch {
        this.errorMessage = "Failed to add courses.";
      }
    });
  }
  findProgramStageMismatchedCourses(e) {
    return y(this, null, function* () {
      let t = (this.cohortData?.programStageId ?? "").trim();
      if (!t || !e.length) return [];
      let a = this.courseById;
      if (!a.size) try {
        let C = yield g(this.courseSvc.getAllCourses());
        a = new Map(this.normalizeList(C).filter((u) => !!u?.id).map((u) => [u.id, u]));
      } catch {
        return [];
      }
      let r = /* @__PURE__ */ new Map();
      try {
        let C = yield g(this.curriculumSvc.getSubjects(0, 2e3));
        r = new Map(this.normalizeList(C).map((u) => {
          let n = (u?.id ?? u?.subjectId ?? "").toString().trim(), x = (u?.programStageId ?? u?.programmeStageId ?? "").toString().trim();
          return n && x ? [n, x] : null;
        }).filter((u) => !!u));
      } catch {
        r = /* @__PURE__ */ new Map();
      }
      let l = [];
      for (let C of e) {
        let u = a.get(C);
        if (!u) continue;
        let n = (u.subjectId ?? "").trim(), x = n ? r.get(n) ?? "" : "", ne = (u.programmeStageId ?? "").trim(), se = x || ne;
        (!se || se !== t) && l.push(u.courseNameEn ?? C);
      }
      return l;
    });
  }
  load() {
    return y(this, null, function* () {
      this.isLoading = true, this.errorMessage = null;
      try {
        let [e, t, a, r, l, C] = yield Promise.all([g(this.svc.getCohortById(this.cohortId)), g(this.svc.getCohortLearnersByCohortId(this.cohortId)), g(this.courseSvc.getAllCourses()), g(this.schoolSvc.getAllSchools()), g(this.curriculumSvc.getPrograms(0, 1e3)), g(this.systemConfigSvc.getAll())]);
        this.cohortData = this.unwrap(e), this.cohortLearners = this.normalizeList(t), this.courseById = new Map(this.normalizeList(a).filter((n) => !!n.id).map((n) => [n.id, n])), this.buildLearnerTable(), this.buildCourseTable();
        let u = this.normalizeList(r);
        if (this.schoolOptions = u.map((n) => ({ id: n.id, displayName: n.nameEn ?? n.schoolNameEn ?? n.id })), this.schoolProgramIdsBySchool = new Map(u.filter((n) => !!n?.id).map((n) => [n.id, this.extractSchoolProgramIds(n)])), this.allProgramOptions = this.normalizeList(l).filter((n) => n?.isActive).map((n) => ({ id: n.id, displayName: n.nameEn ?? n.programNameEn ?? n.id })), this.academicYearOptions = this.normalizeList(C).map((n) => {
          let x = n.label ?? n.academicYearLabel ?? n.nameEn ?? n.id;
          return { id: n.id, displayName: n.isCurrent ? `${x} (current academic year)` : x };
        }), !this.cohortData) {
          this.errorMessage = "Class not found.";
          return;
        }
        this.refreshProgramOptionsForSchool(this.cohortData.schoolId ?? null, false, this.cohortData.programId, this.cohortData.programNameEn), yield this.loadStagesForProgram(this.cohortData.programId), this.patchForm(), this.buildMetricCards(), this.formSubmitted = false, this.applyModeState();
      } catch {
        this.errorMessage = "Failed to load class details.";
      } finally {
        this.isLoading = false;
      }
    });
  }
  loadStagesForProgram(e) {
    return y(this, null, function* () {
      this.logCascade("loadStagesForProgram:start", { schoolId: this.selectedSchoolId, programId: e });
      try {
        let t = yield g(this.curriculumSvc.getProgramStagesByProgram(e, 0, 1e3));
        this.stageOptions = this.normalizeList(t).filter((a) => a?.isActive).map((a) => ({ id: a.id, displayName: a.nameEn ?? a.stageCode ?? a.id })), this.logCascade("loadStagesForProgram:success", { schoolId: this.selectedSchoolId, programId: e, stageCount: this.stageOptions.length, stageIds: this.stageOptions.map((a) => a.id), rawResponse: t });
      } catch {
        this.stageOptions = [], this.logCascade("loadStagesForProgram:error", { schoolId: this.selectedSchoolId, programId: e });
      }
    });
  }
  detachCourseFromClass = (e) => y(this, null, function* () {
    if (e) {
      this.errorMessage = null, this.successMessage = null;
      try {
        yield g(this.courseSvc.detachClass(e)), this.successMessage = "Course detached from class.", yield this.load();
      } catch (t) {
        this.errorMessage = t?.error?.message ?? t?.message ?? "Failed to detach course from class.";
      }
    }
  });
  confirmRemoveCourseFromClass(e) {
    let t = e?.courseId ?? e?.id;
    t && this.dialogService.openDialog({ title: this.translationService.translate("Remove Course"), content: this.translationService.translate("Remove this course from this class?") }).afterClosed().subscribe((a) => {
      (a?.event === "confirm" || a === true) && this.detachCourseFromClass(t);
    });
  }
  patchForm() {
    this.cohortData && (this.refreshProgramOptionsForSchool(this.cohortData.schoolId ?? null, false, this.cohortData.programId, this.cohortData.programNameEn), this.ensureOption(this.schoolOptions, this.cohortData.schoolId, this.cohortData.schoolNameEn), this.ensureOption(this.programOptions, this.cohortData.programId, this.cohortData.programNameEn), this.ensureOption(this.stageOptions, this.cohortData.programStageId, this.cohortData.programStageNameEn), this.ensureOption(this.academicYearOptions, this.cohortData.academicYearId, this.cohortData.academicYearLabel ?? this.cohortData.academicYearName), this.viewForm.patchValue({ nameEn: this.cohortData.nameEn ?? "", nameNative: this.cohortData.nameNative ?? "", schoolId: this.cohortData.schoolId, programId: this.cohortData.programId, programStageId: this.cohortData.programStageId, academicYearId: this.cohortData.academicYearId, status: this.normalizeStatusValue(this.cohortData.status), createdAt: this.formatDateTime(this.cohortData.createdAt), updatedAt: this.formatDateTime(this.cohortData.updatedAt) }, { emitEvent: false }), this.cascadeSchoolId = this.cohortData.schoolId ?? null, this.cascadeProgramId = this.cohortData.programId ?? null);
  }
  buildMetricCards() {
    let e = Array.isArray(this.cohortData?.courses) ? this.cohortData.courses.length : 0;
    this.metricCards = [{ label: this.translationService.translate("Learners"), value: this.cohortLearners.length, icon: "mdi mdi-school", color: "#3366FF", description: this.translationService.translate("Learners Enrolled In This Class") }, { label: this.translationService.translate("Program Stage"), value: this.cohortData?.programStageNameEn ?? "-", icon: "mdi mdi-layers-outline", color: "#1BC47D", description: this.translationService.translate("Current Academic Stage") }, { label: this.translationService.translate("Courses"), value: e, icon: "mdi mdi-book-multiple", color: "#FFD93D", description: this.translationService.translate("Courses Linked To This Class") }, { label: this.translationService.translate("Status"), value: this.statusText(this.cohortData?.status), icon: "mdi mdi-information-outline", color: "#FF9500", description: this.cohortData?.academicYearLabel ?? this.cohortData?.academicYearName ?? this.translationService.translate("Academic Year") }];
  }
  applyModeState() {
    this.viewForm.enable({ emitEvent: false }), this.viewForm.get("createdAt")?.disable({ emitEvent: false }), this.viewForm.get("updatedAt")?.disable({ emitEvent: false });
  }
  buildLearnerTable() {
    this.learnerTblData = this.cohortLearners.map((e, t) => B(M({}, e), { rowNumber: t + 1, learnerName: this.learnerName(e), isActiveText: this.activeText(e.status), tblAction: true }));
  }
  deleteLearnerFromClass = (e) => y(this, null, function* () {
    if (e) {
      this.errorMessage = null, this.successMessage = null;
      try {
        yield g(this.svc.deleteCohortLearner(e)), this.successMessage = "Learner removed from class.", yield this.load();
      } catch {
        this.errorMessage = "Failed to remove learner from class.";
      }
    }
  });
  buildCourseTable() {
    let e = Array.isArray(this.cohortData?.courses) ? this.cohortData.courses : [];
    this.courseTblData = e.map((t, a) => {
      let r = t.courseId ?? t.id ?? "", l = r ? this.courseById.get(r) : null;
      return B(M(M({}, l), t), { id: r || String(a), rowNumber: a + 1, courseId: r, courseNameEn: l?.courseNameEn ?? this.courseName(t), courseNameNative: l?.courseNameNative ?? t.courseNameNative ?? t.nameNative ?? "", courseType: this.courseTypeText(l?.requirementType ?? l?.courseRequirement ?? t.requirementType ?? t.courseRequirement), isActiveText: this.activeText(l?.status ?? t.status), tblAction: true });
    });
  }
  applyInitialTab() {
    let e = (this.route.snapshot.queryParamMap.get("tab") ?? "").trim().toLowerCase();
    if (e === "courses") {
      this.activeTabIndex = 2;
      return;
    }
    if (e === "learners") {
      this.activeTabIndex = 1;
      return;
    }
    this.activeTabIndex = 0;
  }
  currentCourseIds() {
    return (Array.isArray(this.cohortData?.courses) ? this.cohortData.courses : []).map((t) => t.courseId ?? t.id).filter((t) => !!t);
  }
  learnerName(e) {
    return e.learnerDisplayNameEn ?? e.learnerNameEn ?? e.displayNameEn ?? e.learnerDisplayNameNative ?? e.learnerNameNative ?? e.displayNameNative ?? e.learnerId ?? "";
  }
  courseName(e) {
    return e.courseNameEn ?? e.nameEn ?? e.courseNameNative ?? e.nameNative ?? e.courseId ?? e.id ?? "";
  }
  normalizeList(e) {
    let t = e?.data ?? e;
    return Array.isArray(t) ? t : Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : [];
  }
  unwrap(e) {
    return e && typeof e == "object" && "data" in e ? e.data ?? null : e ?? null;
  }
  ensureOption(e, t, a) {
    !t || e.some((r) => r.id === t) || e.push({ id: t, displayName: a ?? t });
  }
  extractId(e) {
    let t = this.resolveOptionValue(e);
    return t == null ? null : String(t).trim() || null;
  }
  resolveOptionValue(e, t = 0) {
    if (e == null || t > 5) return null;
    if (typeof e == "string" || typeof e == "number") return e;
    if (typeof e != "object") return null;
    if ("id" in e && (typeof e.id == "string" || typeof e.id == "number")) return e.id;
    let a = [e.programId, e.programmeId, e.value, e.option, e.data, e.item, e.target?.value];
    for (let r of a) {
      let l = this.resolveOptionValue(r, t + 1);
      if (l != null) return l;
    }
    return null;
  }
  statusText(e) {
    if (typeof e == "boolean") return e ? this.translationService.translate("Active") : this.translationService.translate("Inactive");
    if (!e) return "";
    let t = String(e).trim().toUpperCase();
    return t === "ACTIVE" ? this.translationService.translate("Active") : t === "INACTIVE" ? this.translationService.translate("Inactive") : e;
  }
  activeText(e) {
    return typeof e == "boolean" ? e ? "Yes" : "No" : e && String(e).toUpperCase() === "ACTIVE" ? "Yes" : "No";
  }
  courseTypeText(e) {
    return (typeof e == "string" ? e.trim().toUpperCase() : "") === "OPTIONAL" ? this.translationService.translate("Optional") : this.translationService.translate("Mandatory");
  }
  formatDateTime(e) {
    return oe(e, "--");
  }
  normalizeStatusValue(e) {
    if (e === true) return "ACTIVE";
    if (e === false) return "INACTIVE";
    if (!e) return null;
    let t = String(e).toUpperCase();
    return t === "ACTIVE" || t === "INACTIVE" ? t : null;
  }
  extractStatusValue(e) {
    if (!e) return null;
    if (typeof e == "string") {
      let r = e.toUpperCase();
      return r === "ACTIVE" ? true : r === "INACTIVE" ? false : null;
    }
    let t = e.id ?? e.value ?? null;
    if (!t) return null;
    let a = String(t).toUpperCase();
    return a === "ACTIVE" ? true : a === "INACTIVE" ? false : a === "TRUE" ? true : a === "FALSE" ? false : null;
  }
  toClassUpdateErrorMessage(e) {
    let t = e?.error?.message ?? e?.message ?? "", a = String(t).toLowerCase();
    return a.includes("program stage") ? "Program stage is not valid for the selected program." : a.includes("program") ? "Program is not valid for the selected school." : a.includes("school") ? `${this.brandingTerms.entities.school} selection is not valid.` : a.includes("academic year") ? "Academic year selection is not valid." : a.includes("status") ? "Status is not valid. Please select Active or Inactive." : "Unable to update class. Please review the form fields and try again.";
  }
  extractSchoolProgramIds(e) {
    let t = /* @__PURE__ */ new Set(), a = (r) => {
      let l = this.extractProgramIdFromUnknown(r);
      l && t.add(l);
    };
    return a(e?.programId), a(e?.programmeId), a(e?.programID), a(e?.programmeID), a(e?.program?.id), a(e?.programme?.id), Array.isArray(e?.programIds) && e.programIds.forEach((r) => a(r)), Array.isArray(e?.programmeIds) && e.programmeIds.forEach((r) => a(r)), Array.isArray(e?.programs) && e.programs.forEach((r) => a(r?.id ?? r)), Array.isArray(e?.programMappings) && e.programMappings.forEach((r) => a(r?.programId ?? r?.programmeId ?? r?.program ?? r)), Array.isArray(e?.schoolPrograms) && e.schoolPrograms.forEach((r) => a(r?.programId ?? r?.programmeId ?? r?.program ?? r)), Array.from(t);
  }
  extractProgramIdFromUnknown(e) {
    if (e == null) return "";
    if (typeof e == "string" || typeof e == "number") return String(e).trim();
    if (typeof e != "object") return "";
    let t = [e.id, e.programId, e.programmeId, e.programID, e.programmeID, e.value, e.program?.id, e.programme?.id, e.data, e.option, e.item];
    for (let a of t) {
      let r = this.extractProgramIdFromUnknown(a);
      if (r) return r;
    }
    return "";
  }
  hydrateSchoolProgramMapFromDetail(e) {
    e && (this.logCascade("hydrateSchoolProgramMapFromDetail:start", { schoolId: e }), this.schoolSvc.getSchoolById(e).subscribe({ next: (t) => {
      let a = t?.data ?? t, r = this.extractSchoolProgramIds(a);
      r.length && (this.schoolProgramIdsBySchool.set(e, r), this.refreshProgramOptionsForSchool(e, false), this.logCascade("hydrateSchoolProgramMapFromDetail:success", { schoolId: e, mappedProgramIds: r, rawSchool: a }));
    }, error: (t) => {
      this.logCascade("hydrateSchoolProgramMapFromDetail:error", { schoolId: e, error: t });
    } }));
  }
  refreshProgramOptionsForSchool(e, t, a, r) {
    let l = this.programOptions.length, C = this.selectedProgramId;
    if (!e) this.programOptions = [];
    else {
      let n = this.schoolProgramIdsBySchool.get(e) ?? [];
      this.programOptions = n.length ? this.allProgramOptions.filter((x) => n.includes(x.id)) : [...this.allProgramOptions], this.logCascade("refreshProgramOptionsForSchool:mapping", { schoolId: e, allowedProgramIds: n, allProgramCount: this.allProgramOptions.length });
    }
    if (a && !this.programOptions.some((n) => n.id === a) && (this.programOptions = [...this.programOptions, { id: a, displayName: r ?? a }]), t) {
      if (this.cascadeProgramId = null, this.viewForm.patchValue({ programId: null, programStageId: null }, { emitEvent: false }), this.stageOptions = [], this.programOptions.length === 1) {
        let n = this.programOptions[0].id;
        this.cascadeProgramId = n, this.viewForm.patchValue({ programId: n }, { emitEvent: false }), this.logCascade("refreshProgramOptionsForSchool:autoSelectProgram", { schoolId: e, autoProgramId: n }), this.loadStagesForProgram(n);
      }
      this.logCascade("refreshProgramOptionsForSchool:clearedDependents", { schoolId: e, beforeProgramCount: l, afterProgramCount: this.programOptions.length });
      return;
    }
    let u = this.selectedProgramId;
    u && !this.programOptions.some((n) => n.id === u) && (this.viewForm.patchValue({ programId: null, programStageId: null }, { emitEvent: false }), this.stageOptions = []), this.logCascade("refreshProgramOptionsForSchool:done", { schoolId: e, clearDependents: t, beforeProgramCount: l, afterProgramCount: this.programOptions.length, selectedProgramBefore: C, selectedProgramAfter: this.selectedProgramId });
  }
  logCascade(e, t) {
    this.debugCascade && console.log(`[ClassDetailCascade] ${e}`, t ?? "");
  }
  translateStaticLabels() {
    this.statusOptions = [{ id: "ACTIVE", displayName: this.translationService.translate("Active") }, { id: "INACTIVE", displayName: this.translationService.translate("Inactive") }], this.learnerTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "learnerName", displayName: this.translationService.translate("Learner Name"), actualName: "learnerName", property: "learnerName", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, canSort: true, severityInfo: R }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }], this.courseTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "courseNameEn", displayName: this.translationService.translate("Course Name"), actualName: "courseNameEn", property: "courseNameEn", canExport: true, canSort: true }, { fieldName: "courseNameNative", displayName: this.translationService.translate("Native Name"), actualName: "courseNameNative", property: "courseNameNative", canExport: true, canSort: true }, { fieldName: "courseType", displayName: this.translationService.translate("Type"), actualName: "courseType", property: "courseType", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, canSort: true, severityInfo: R }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
  }
  configureCourseActionButtons() {
    this.courseActionButtons = [{ title: this.translationService.translate("Remove"), icon: "fa-trash", className: "action-delete", onClick: (e) => this.confirmRemoveCourseFromClass(e) }];
  }
  static \u0275fac = function(t) {
    return new (t || i3)(f(be), f(Y), f(Q), f(Oe), f(X), f(Fe), f(Pe), f(we), f(G), f(Le));
  };
  static \u0275cmp = A({ type: i3, selectors: [["app-class-detail"]], standalone: true, features: [F], decls: 2, vars: 2, consts: [["class", "text-center py-5", 4, "ngIf"], ["class", "container-fluid", 4, "ngIf"], [1, "text-center", "py-5"], [1, "text-muted"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger mt-2", "role", "alert", 4, "ngIf"], ["class", "alert alert-success mt-2", "role", "alert", 4, "ngIf"], ["class", "metrics-grid mb-3", 4, "ngIf"], [3, "activeIndex", "activeIndexChange", 4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "mt-2"], ["role", "alert", 1, "alert", "alert-success", "mt-2"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon"], [3, "activeIndexChange", "activeIndex"], [3, "header"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-md-6"], [1, "card", "h-100"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], ["inputType", "dropdown", "parentFormControl", "schoolId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "optionSelected", "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["inputType", "dropdown", "parentFormControl", "academicYearId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["inputType", "dropdown", "parentFormControl", "programId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "optionSelected", "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["inputType", "dropdown", "parentFormControl", "programStageId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["class", "form-text", 4, "ngIf"], ["inputType", "text", "parentFormControl", "nameEn", 3, "isMandatory", "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "text", "parentFormControl", "nameNative", 3, "isMandatory", "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "dropdown", "parentFormControl", "status", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["inputType", "text", "parentFormControl", "createdAt", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "text", "parentFormControl", "updatedAt", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "small", "mb-2"], [1, "mt-4", "d-flex", "gap-2"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "btnClick", "buttonText"], [1, "card"], ["dataKey", "id", "tblToolbar", "d", 3, "onAdd", "tblHeader", "tblData", "rows", "paginator", "hasAdd", "canExport", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], ["dataKey", "id", "tblToolbar", "v", 3, "onAdd", "onViewClick", "tblHeader", "tblData", "rows", "paginator", "hasAdd", "canExport", "enableColumnSort", "caseInsensitiveSort", "tblActionButtons"], [1, "form-text"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, a) {
    t & 1 && w(0, Qe, 4, 3, "div", 0)(1, ot, 18, 19, "div", 1), t & 2 && (d("ngIf", a.isLoading), o(), d("ngIf", !a.isLoading));
  }, dependencies: [L, ge, z, Se, Ce, ve, ye, U, $, H, V, q, _e, xe, K], styles: [`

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
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 20px;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}
.metric-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
  color: #222;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.metric-value[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: #333fff;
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.metric-icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 20px;
  color: #fff;
}
@media (max-width: 991px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 575px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .metric-box[_ngcontent-%COMP%] {
    padding: 16px;
  }
}
[_nghost-%COMP%]     app-tablev2 .table-responsive.box-color.mb-3.relative {
  margin-bottom: 0 !important;
}
[_nghost-%COMP%]     app-tablev2 .table-responsive.box-color {
  border-top: 0 !important;
  border-radius: 0 !important;
  border: none !important;
}`] });
};
var nt = [{ path: "", component: Z }, { path: "classes", component: te }, { path: "classes/:id", component: ae }, { path: "class", redirectTo: "classes", pathMatch: "full" }, { path: "class/:id", redirectTo: "classes/:id", pathMatch: "full" }], re = class i4 {
  static \u0275fac = function(t) {
    return new (t || i4)();
  };
  static \u0275mod = k({ type: i4 });
  static \u0275inj = j({ imports: [ie.forChild(nt), ie] });
};
var Be = class i5 {
  static \u0275fac = function(t) {
    return new (t || i5)();
  };
  static \u0275mod = k({ type: i5 });
  static \u0275inj = j({ imports: [L, re, V, H, $, Ne] });
};
export { Be as ClassManagementModule };
