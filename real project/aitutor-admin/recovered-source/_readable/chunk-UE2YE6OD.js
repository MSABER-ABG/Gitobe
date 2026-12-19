import { a as at } from "./chunk-R5ZOH5LU.js";
import { a as it, b as ue, i as $ } from "./chunk-AKL4ELOC.js";
import { a as G, g as rt } from "./chunk-MIBTDJ7V.js";
import { b as H, e as et, f as tt, h as Ae, j as nt } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import { a as Ze } from "./chunk-LPM7ZKB3.js";
import { b as Xe } from "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as Q } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as te } from "./chunk-PTT3WOP2.js";
import { $a as V, A as Y, Ib as ce, La as z, Lb as Je, Rb as de, Sb as pe, Va as Ke, _b as O, db as B, eb as ae, kf as U, x as ke } from "./chunk-5S4GQOVQ.js";
import { g as le, h as We, i as X, l as fe } from "./chunk-TUP6XBKB.js";
import { D as Fe, F as je, i as Re, n as Oe, s as De } from "./chunk-DHALEJER.js";
import { $b as _, Dc as xe, Ec as Me, Ed as Le, Fa as y, Fc as Pe, Fd as se, Ga as S, Gd as A, Jb as T, Kc as k, Lc as Ie, Ma as q, Mb as j, Mc as L, Nb as c, Nc as re, Rd as F, Uc as d, Vc as p, Zb as s, _b as l, ac as Ce, ae as Ne, bc as we, dc as P, gc as b, ic as m, jd as Ee, ma as ye, pc as W, qb as a, qc as K, ra as E, rb as C, rc as J, v, va as D, wa as Se, wc as u, xc as f, yc as w, zc as Te } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as N, b as R, d as Qe, k as h } from "./chunk-UD2GZIDF.js";
var Ve = class r {
  errorMessage = "";
  successMessage = "";
  ngOnInit() {
  }
  static \u0275fac = function(e) {
    return new (e || r)();
  };
  static \u0275cmp = D({ type: r, selectors: [["app-program-management"]], decls: 1, vars: 0, template: function(e, n) {
    e & 1 && _(0, "router-outlet");
  }, dependencies: [We] });
};
var mt = (r14) => ({ label: r14 }), gt = (r14) => [r14];
function vt(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function ht(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function ft(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var Be = class r2 {
  constructor(t, e) {
    this.modal = t;
    this.curriculumService = e;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  table;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  programs = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "nameEn", displayName: this.translationService.translate("Program Name (EN)"), actualName: "nameEn", property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Program Name (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "curriculumProvider", displayName: this.translationService.translate("Program Provider"), actualName: "curriculumProvider", property: "curriculumProvider", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  tblData = [];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("program").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100, 500]);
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
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumService.deleteProgram(t)), this.successMessage = this.translationService.translate("Program deleted."), this.errorMessage = null, yield this.loadPrograms();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete program.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadPrograms() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumService.getPrograms(0, 2e3));
        this.programs = this.normalizePrograms(t), this.refreshTable();
      } catch {
        this.programs = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load programs.");
      }
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadPrograms();
    });
  }
  normalizePrograms(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : [];
  }
  normalizeProgram(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  openForm(t, e) {
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Program") : t === "edit" ? this.translationService.translate("Edit Program") : this.translationService.translate("Program Details");
      let n = yield this.modal.getComponentByName("ProgramFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("ProgramFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((t === "view" || t === "edit") && e) try {
        let o = yield v(this.curriculumService.getProgramById(e));
        i = this.normalizeProgram(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load program details.");
        return;
      }
      this.dialogParams = { mode: t, programId: e ?? null, programData: i, onSave: (o) => void this.onSaved(t, o), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = N({ nameEn: e?.nameEn ?? "", nameNative: e?.nameNative ?? "", curriculumProvider: e?.curriculumProvider ?? null, description: e?.description ?? null, isActive: !!e?.isActive, experienceModes: e?.experienceModes ?? [] }, e?.id ? { id: e.id } : {});
      try {
        if (t === "create") yield v(this.curriculumService.createProgram(n)), this.successMessage = this.translationService.translate("Program created.");
        else {
          let i = e?.id;
          if (!i) {
            this.errorMessage = this.translationService.translate("Missing program id.");
            return;
          }
          yield v(this.curriculumService.updateProgram(i, n)), this.successMessage = this.translationService.translate("Program updated.");
        }
        yield this.loadPrograms(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create program.") : this.translationService.translate("Failed to update program.");
      }
    });
  }
  refreshTable() {
    this.tblData = this.programs.map((t, e) => R(N({}, t), { rowNumber: e + 1, isActiveText: t.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  static \u0275fac = function(e) {
    return new (e || r2)(C($), C(G));
  };
  static \u0275cmp = D({ type: r2, selectors: [["app-programs-component"]], viewQuery: function(e, n) {
    if (e & 1 && W(O, 5), e & 2) {
      let i;
      K(i = J()) && (n.table = i.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, vt, 2, 1, "div", 9)(13, ht, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, ft, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Programs")), a(3), c("items", L(21, gt, L(19, mt, p(11, 17, "Programs")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var bt = (r14) => ({ label: r14 }), _t = (r14) => [r14];
function yt(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function St(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Ct(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var Ue = class r3 {
  constructor(t, e, n) {
    this.modal = t;
    this.curriculumService = e;
    this.systemFeaturesStore = n;
    this.companyPortalEnabled = this.systemFeaturesStore.getCompanyPortalEnabled(), this.tblHeader = this.getTableHeader();
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  table;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  programs = [];
  programStages = [];
  companyPortalEnabled;
  baseTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), property: "rowNumber", canExport: false, canSort: false }, { fieldName: "fullNameEn", displayName: this.translationService.translate("Stage Name"), property: "fullNameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Stage Name (Native)"), property: "nameNative", canExport: true, canSort: true }, { fieldName: "stageCode", displayName: this.translationService.translate("Stage Code"), property: "stageCode", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), property: "orderIndex", canExport: true, canSort: true }, { fieldName: "mandatoryInternshipText", displayName: this.translationService.translate("Mandatory Internship"), property: "mandatoryInternshipText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), property: "tblAction", canExport: false, width: "15%", canSort: false }];
  tblHeader = this.baseTblHeader.slice();
  tblData = [];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("program-stages").pipe(Y(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100, 500]);
  }
  loadPrograms() {
    this.curriculumService.getPrograms(0, 2e3).subscribe({ next: (t) => {
      this.programs = this.extractList(t).filter((e) => e?.isActive), this.refreshTable();
    }, error: () => this.errorMessage = "Failed to load programs." });
  }
  loadProgramStages() {
    this.curriculumService.getProgramStages(0, 2e3).subscribe({ next: (t) => {
      this.programStages = this.extractList(t), this.refreshTable();
    }, error: () => this.errorMessage = "Failed to load program stages." });
  }
  reloadPageData() {
    this.loadPrograms(), this.loadProgramStages();
  }
  onAddNewClick() {
    this.successMessage = null, this.errorMessage = null, this.openForm("create");
  }
  onView(t) {
    let e = t?.data ?? t;
    e?.id && this.curriculumService.getProgramStageById(e.id).subscribe({ next: (n) => void this.openForm("view", n), error: () => this.errorMessage = "Failed to load program stage." });
  }
  onEdit(t) {
    let e = t?.data ?? t;
    e?.id && this.curriculumService.getProgramStageById(e.id).subscribe({ next: (n) => void this.openForm("edit", n), error: () => this.errorMessage = "Failed to load program stage." });
  }
  deleteRow = (t) => h(this, null, function* () {
    t && this.curriculumService.deleteProgramStage(t).subscribe({ next: () => {
      this.successMessage = this.translationService.translate("Program stage deleted."), this.errorMessage = null, this.loadProgramStages();
    }, error: () => this.errorMessage = "Delete failed." });
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openForm(t, e) {
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Program Stage") : t === "edit" ? this.translationService.translate("Edit Program Stage") : this.translationService.translate("Program Stage Details");
      let n = yield this.modal.getComponentByName("ProgramStageFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("ProgramStageFormComponent is not registered.");
        return;
      }
      this.dialogParams = { mode: t, programStageData: e ?? null, programs: this.programs, existingStages: this.programStages, onSave: (i) => this.onSaved(t, i), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    if (t === "view") return;
    (t === "create" ? this.curriculumService.createProgramStage(e) : this.curriculumService.updateProgramStage(e.id, e)).subscribe({ next: () => {
      this.successMessage = t === "create" ? this.translationService.translate("Program stage created.") : this.translationService.translate("Program stage updated."), this.errorMessage = null, this.loadProgramStages(), this.closeDialog();
    }, error: () => this.errorMessage = "Save failed." });
  }
  programText(t) {
    return this.programs.find((e) => e.id === t)?.nameEn ?? "\u2014";
  }
  refreshTable() {
    let t = Array.isArray(this.programStages) ? this.programStages : [], e = new Map(this.programs.map((n) => [n.id, n.nameEn]));
    this.tblData = t.slice().sort((n, i) => (n.orderIndex ?? 0) - (i.orderIndex ?? 0)).map((n, i) => {
      let o = e.get(n.programId) ?? "", g = typeof n.isMandatoryInternship == "boolean" ? n.isMandatoryInternship : !!n.mandatoryInternship;
      return R(N({}, n), { rowNumber: i + 1, fullNameEn: o ? `${o} / ${n.nameEn}` : n.nameEn, mandatoryInternshipText: g ? this.translationService.translate("Yes") : this.translationService.translate("No"), isActiveText: n.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true });
    });
  }
  getTableHeader() {
    return this.companyPortalEnabled ? this.baseTblHeader.slice() : this.baseTblHeader.filter((t) => t.fieldName !== "mandatoryInternshipText");
  }
  extractList(t) {
    return t ? Array.isArray(t) ? t : Array.isArray(t?.data?.content) ? t.data.content : Array.isArray(t?.content) ? t.content : Array.isArray(t?.data) ? t.data : Array.isArray(t?.items) ? t.items : Array.isArray(t?.data?.items) ? t.data.items : [] : [];
  }
  static \u0275fac = function(e) {
    return new (e || r3)(C($), C(G), C(Xe));
  };
  static \u0275cmp = D({ type: r3, selectors: [["app-program-stage"]], viewQuery: function(e, n) {
    if (e & 1 && W(O, 5), e & 2) {
      let i;
      K(i = J()) && (n.table = i.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid", "program-stage"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, yt, 2, 1, "div", 9)(13, St, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, Ct, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Program Stages")), a(3), c("items", L(21, _t, L(19, bt, p(11, 17, "Program Stages")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var wt = (r14) => ({ label: r14 }), Tt = (r14) => [r14];
function xt(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function Mt(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Pt(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var Ge = class r4 {
  constructor(t, e, n) {
    this.modal = t;
    this.curriculumService = e;
    this.router = n;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  table;
  subjectSaveInProgress = false;
  uploadPollIntervalMs = 15e3;
  uploadPollMaxAttempts = 48;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  programs = [];
  stages = [];
  subjects = [];
  tblData = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "fullNameEn", displayName: this.translationService.translate("Subject Name"), actualName: "fullNameEn", property: "fullNameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Subject Name (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "code", displayName: this.translationService.translate("Subject Code"), actualName: "code", property: "code", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("subjects").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100, 500]);
  }
  loadAllData() {
    return h(this, null, function* () {
      try {
        let [t, e] = yield Promise.all([v(this.curriculumService.getPrograms(0, 2e3)), v(this.curriculumService.getProgramStages(0, 2e3))]);
        this.programs = this.normalizeList(t), this.stages = this.normalizeList(e);
      } catch {
        this.programs = [], this.stages = [];
      }
      yield this.loadSubjects();
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadAllData();
    });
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
  onCurriculum(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/subjects/curriculum", e.id]);
  }
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumService.deleteSubject(t)), this.successMessage = this.translationService.translate("Subject deleted."), this.errorMessage = null, yield this.loadSubjects();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete subject.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadSubjects() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumService.getSubjects(0, 2e3));
        this.subjects = this.normalizeList(t), this.refreshTable();
      } catch {
        this.subjects = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load subjects.");
      }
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
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Subject") : t === "edit" ? this.translationService.translate("Edit Subject") : this.translationService.translate("Subject Details");
      let n = yield this.modal.getComponentByName("SubjectFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("SubjectFormComponent is not registered.");
        return;
      }
      let i = null, o = [];
      if ((t === "view" || t === "edit") && e) try {
        let [g, I] = yield Promise.all([v(this.curriculumService.getSubjectById(e)), v(this.curriculumService.getSubjectGuidanceMaterials(e))]);
        i = this.normalizeOne(g), o = this.normalizeList(I);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load subject details.");
        return;
      }
      this.dialogParams = { mode: t, subjectId: e ?? null, subjectData: i, guidanceItems: o, onSave: (g) => void this.onSaved(t, g), onDeleteGuidance: (g) => void this.onDeleteGuidance(e ?? "", g), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t === "view" || this.subjectSaveInProgress) return;
      this.subjectSaveInProgress = true, this.errorMessage = null, this.successMessage = null;
      let n = N({ programStageId: e?.programStageId ?? "", nameEn: e?.nameEn ?? "", nameNative: e?.nameNative ?? "", code: e?.code ?? null, isActive: !!e?.isActive }, e?.id ? { id: e.id } : {});
      try {
        let i;
        if (t === "create") i = yield v(this.curriculumService.createSubject(n)), this.successMessage = this.translationService.translate("Subject created.");
        else {
          let x = e?.id;
          if (!x) {
            this.errorMessage = this.translationService.translate("Missing subject id.");
            return;
          }
          i = yield v(this.curriculumService.updateSubject(x, n)), this.successMessage = this.translationService.translate("Subject updated.");
        }
        let g = (this.normalizeOne(i) ?? { id: e?.id })?.id ?? e?.id, I = Array.isArray(e?.guidanceFiles) ? e.guidanceFiles : [];
        yield this.loadSubjects(), this.closeDialog(), g && I.length > 0 && (this.successMessage = this.translationService.translate("Guidance upload is processing in the background."), this.processSubjectGuidanceUpload(g, I, t));
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create subject.") : this.translationService.translate("Failed to update subject.");
      } finally {
        this.subjectSaveInProgress = false;
      }
    });
  }
  processSubjectGuidanceUpload(t, e, n) {
    return h(this, null, function* () {
      try {
        let i = yield v(this.curriculumService.uploadSubjectGuidanceMaterials(t, e));
        this.successMessage = this.translationService.translate("Guidance upload is processing in the background."), (yield this.refreshSubjectGuidanceMaterials(t, i)) && (this.successMessage = n === "create" ? this.translationService.translate("Subject created and guidance materials uploaded.") : this.translationService.translate("Subject updated and guidance materials uploaded."));
      } catch {
        this.errorMessage = n === "create" ? this.translationService.translate("Subject created, but guidance upload failed.") : this.translationService.translate("Subject updated, but guidance upload failed.");
      }
    });
  }
  refreshSubjectGuidanceMaterials(t, e) {
    return h(this, null, function* () {
      let n = new Set(this.normalizeList(e).map((i) => i.resourceId ?? i.resource?.id ?? i.id).filter((i) => !!i));
      for (let i = 0; i < this.uploadPollMaxAttempts; i += 1) {
        let o = yield v(this.curriculumService.getSubjectGuidanceMaterials(t)), g = this.normalizeList(o), I = n.size > 0 ? g.filter((x) => n.has(x.resourceId) || n.has(x.resource?.id ?? "") || n.has(x.id)) : g;
        if (I.length > 0 && I.every((x) => this.isGuidanceReady(x))) return true;
        yield this.delay(this.uploadPollIntervalMs);
      }
      return false;
    });
  }
  isGuidanceReady(t) {
    let e = t?.resource;
    return ue({ status: e?.status, ingestionStatus: t?.ingestionStatus, defaultUrl: e?.fileViewUrl || e?.fileUrl, requiresNative: false });
  }
  delay(t) {
    return new Promise((e) => setTimeout(e, t));
  }
  onDeleteGuidance(t, e) {
    return h(this, null, function* () {
      if (!(!t || !e)) try {
        yield v(this.curriculumService.deleteSubjectGuidanceMaterial(t, e)), this.successMessage = this.translationService.translate("Subject guidance material deleted."), this.errorMessage = null;
      } catch {
        this.errorMessage = this.translationService.translate("Failed to delete subject guidance material.");
      }
    });
  }
  refreshTable() {
    let t = new Map(this.programs.map((n) => [n.id, n.nameEn])), e = new Map(this.stages.map((n) => [n.id, n]));
    this.tblData = this.subjects.map((n, i) => {
      let o = e.get(n.programStageId), g = o?.nameEn ?? n.programStageNameEn ?? "", x = [o ? t.get(o.programId) ?? "" : "", g, n.nameEn].filter(Boolean);
      return R(N({}, n), { rowNumber: i + 1, fullNameEn: x.join(" / "), isActiveText: n.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), curriculumAction: true, tblAction: true });
    });
  }
  static \u0275fac = function(e) {
    return new (e || r4)(C($), C(G), C(X));
  };
  static \u0275cmp = D({ type: r4, selectors: [["app-subjects-component"]], viewQuery: function(e, n) {
    if (e & 1 && W(O, 5), e & 2) {
      let i;
      K(i = J()) && (n.table = i.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "onCustomButtonClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, xt, 2, 1, "div", 9)(13, Mt, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    })("onCustomButtonClick", function(o) {
      return n.onCurriculum(o);
    }), l(), T(15, Pt, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Subjects")), a(3), c("items", L(21, Tt, L(19, wt, p(11, 17, "Subjects")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var It = (r14) => ({ label: r14, url: "/main/program-management/subjects" }), Et = (r14) => ({ label: r14 }), Lt = (r14, t) => [r14, t], Nt = () => [];
function Rt(r14, t) {
  if (r14 & 1 && (s(0, "div", 17), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function Ot(r14, t) {
  if (r14 & 1 && (s(0, "div", 18), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.curriculum == null ? null : e.curriculum.subjectNameNative, " ");
  }
}
function Dt(r14, t) {
  r14 & 1 && (s(0, "div", 18), u(1), d(2, "aceTranslate"), l()), r14 & 2 && (a(), f(p(2, 1, "No topics found for this subject.")));
}
function Ft(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 19)(1, "div", 20)(2, "div")(3, "h6", 21), u(4), l(), s(5, "small", 18), u(6), l()()(), s(7, "app-tablev2", 22), b("onViewClick", function(i) {
      let o;
      y(e);
      let g = m();
      return S(g.viewLesson((o = i == null ? null : i.data) !== null && o !== void 0 ? o : i));
    }), l()();
  }
  if (r14 & 2) {
    let e = t.$implicit, n = m();
    a(4), f(e.nameEn), a(2), f(e.nameNative), a(), c("tblHeader", n.lessonTblHeader)("tblData", n.lessonTblDataByTopicId[e.topicId] || Ie(10, Nt))("rows", 10)("paginator", true)("canRefresh", false)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
  }
}
var ze = class r5 {
  constructor(t, e, n) {
    this.route = t;
    this.router = e;
    this.curriculumSvc = n;
  }
  translationService = E(V);
  subjectId = "";
  curriculum = null;
  topicTblData = [];
  lessonTblDataByTopicId = {};
  errorMessage = null;
  topicTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "nameEn", displayName: this.translationService.translate("Topic"), actualName: "nameEn", property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Topic (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), actualName: "orderIndex", property: "orderIndex", canExport: true, canSort: true }, { fieldName: "lessonCount", displayName: this.translationService.translate("Lessons"), actualName: "lessonCount", property: "lessonCount", canExport: true, canSort: true }];
  lessonTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "code", displayName: this.translationService.translate("Code"), actualName: "code", property: "code", canExport: true, canSort: true }, { fieldName: "nameEn", displayName: this.translationService.translate("Lesson"), actualName: "nameEn", property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Lesson (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), actualName: "orderIndex", property: "orderIndex", canExport: true, canSort: true }, { fieldName: "chapterPdfTitle", displayName: this.translationService.translate("Chapter PDF"), actualName: "chapterPdfTitle", property: "chapterPdfTitle", canExport: true, canSort: true }];
  ngOnInit() {
    this.subjectId = this.route.snapshot.paramMap.get("subjectId") ?? "", this.loadCurriculum();
  }
  loadCurriculum() {
    return h(this, null, function* () {
      if (!this.subjectId) {
        this.errorMessage = this.translationService.translate("Missing subject id.");
        return;
      }
      this.errorMessage = null;
      try {
        let t = yield v(this.curriculumSvc.getSubjectCurriculum(this.subjectId));
        this.curriculum = this.normalizeOne(t), this.refreshTables();
      } catch {
        this.curriculum = null, this.topicTblData = [], this.lessonTblDataByTopicId = {}, this.errorMessage = this.translationService.translate("Failed to load subject curriculum.");
      }
    });
  }
  backToSubjects() {
    this.router.navigate(["/main/program-management/subjects"]);
  }
  viewLesson(t) {
    t?.lessonId && this.router.navigate(["/main/program-management/lessons/view", t.lessonId]);
  }
  openChapterPdf(t) {
    let e = t?.chapterPdf?.fileViewUrl;
    e && window.open(e, "_blank");
  }
  refreshTables() {
    let t = this.curriculum?.topics ?? [];
    this.topicTblData = t.map((e, n) => R(N({}, e), { rowNumber: n + 1, lessonCount: e.lessons?.length ?? 0 })), this.lessonTblDataByTopicId = t.reduce((e, n) => (e[n.topicId] = this.mapLessons(n), e), {});
  }
  mapLessons(t) {
    return (t.lessons ?? []).map((e, n) => R(N({}, e), { rowNumber: n + 1, chapterPdfTitle: e.chapterPdf?.titleEn ?? "None", hasChapterPdf: !!e.chapterPdf?.fileViewUrl, tblAction: true }));
  }
  normalizeOne(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  static \u0275fac = function(e) {
    return new (e || r5)(C(le), C(X), C(G));
  };
  static \u0275cmp = D({ type: r5, selectors: [["app-subject-curriculum"]], standalone: true, features: [k], decls: 29, vars: 38, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger mt-2", "role", "alert", 4, "ngIf"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "mb-1"], ["class", "text-muted", 4, "ngIf"], [3, "header"], ["dataKey", "topicId", "tblToolbar", "", "exportFileName", "subject-curriculum-topics", 3, "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "refreshData"], ["class", "mb-4", 4, "ngFor", "ngForOf"], ["role", "alert", 1, "alert", "alert-danger", "mt-2"], [1, "text-muted"], [1, "mb-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "mb-0"], ["dataKey", "lessonId", "tblToolbar", "v", "exportFileName", "subject-curriculum-lessons", 3, "onViewClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7)(10, "app-button", 8), d(11, "aceTranslate"), b("btnClick", function() {
      return n.backToSubjects();
    }), l(), _(12, "app-breadcrumb", 9), d(13, "aceTranslate"), d(14, "aceTranslate"), l()(), T(15, Rt, 2, 1, "div", 10), s(16, "div", 11)(17, "div")(18, "h5", 12), u(19), l(), T(20, Ot, 2, 1, "div", 13), l()(), s(21, "app-tab-view")(22, "app-tab-panel", 14), d(23, "aceTranslate"), _(24, "app-tablev2", 15), l(), s(25, "app-tab-panel", 14), d(26, "aceTranslate"), T(27, Dt, 3, 3, "div", 13)(28, Ft, 8, 11, "div", 16), l()()()()()()), e & 2 && (a(7), f(p(8, 19, "Subject Curriculum")), a(3), c("buttonText", p(11, 21, "Back")), a(2), c("items", re(35, Lt, L(31, It, p(13, 23, "Subjects")), L(33, Et, p(14, 25, "Curriculum")))), a(3), c("ngIf", n.errorMessage), a(4), f((n.curriculum == null ? null : n.curriculum.subjectNameEn) || "Subject Curriculum"), a(), c("ngIf", n.curriculum == null ? null : n.curriculum.subjectNameNative), a(2), c("header", p(23, 27, "Topics")), a(2), c("tblHeader", n.topicTblHeader)("tblData", n.topicTblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("refreshData", n.loadCurriculum.bind(n)), a(), c("header", p(26, 29, "Lessons By Topic")), a(2), c("ngIf", !(!(n.curriculum == null || n.curriculum.topics == null) && n.curriculum.topics.length)), a(), c("ngForOf", n.curriculum == null ? null : n.curriculum.topics));
  }, dependencies: [F, se, A, B, ae, O, pe, de, U] });
};
var jt = (r14) => ({ label: r14 }), kt = (r14) => [r14];
function At(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function Vt(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Bt(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var $e = class r6 {
  constructor(t, e) {
    this.modal = t;
    this.curriculumService = e;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  table;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  learningObjectives = [];
  tblData = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "descriptionEn", displayName: this.translationService.translate("Objective Description"), actualName: "descriptionEn", property: "descriptionEn", canExport: true, canSort: true }, { fieldName: "topicNameEn", displayName: this.translationService.translate("Topic Name"), actualName: "topicNameEn", property: "topicNameEn", canExport: true, canSort: true }, { fieldName: "difficultyLevel", displayName: this.translationService.translate("Difficulty"), actualName: "difficultyLevel", property: "difficultyLevel", canExport: true, severityInfo: tt, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("learning-objectives").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100, 500]);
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
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumService.deleteLearningObjective(t)), this.successMessage = this.translationService.translate("Learning objective deleted."), this.errorMessage = null, yield this.loadLearningObjectives();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete learning objective.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadLearningObjectives() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumService.getLearningObjectives(0, 2e3));
        this.learningObjectives = this.normalizeList(t), this.refreshTable();
      } catch {
        this.learningObjectives = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load learning objectives.");
      }
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadLearningObjectives();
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
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Learning Objective") : t === "edit" ? this.translationService.translate("Edit Learning Objective") : this.translationService.translate("Learning Objective Details");
      let n = yield this.modal.getComponentByName("LearningObjectiveFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("LearningObjectiveFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((t === "view" || t === "edit") && e) try {
        let o = yield v(this.curriculumService.getLearningObjectiveById(e));
        i = this.normalizeOne(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load learning objective details.");
        return;
      }
      this.dialogParams = { mode: t, learningObjectiveId: e ?? null, learningObjectiveData: i, onSave: (o) => void this.onSaved(t, o), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = N({ topicId: e?.topicId ?? "", code: e?.code ?? null, descriptionEn: e?.descriptionEn ?? "", descriptionNative: e?.descriptionNative ?? "", difficultyLevel: e?.difficultyLevel ?? void 0, isActive: !!e?.isActive }, e?.id ? { id: e.id } : {});
      try {
        if (t === "create") yield v(this.curriculumService.createLearningObjective(n)), this.successMessage = this.translationService.translate("Learning objective created.");
        else {
          let i = e?.id;
          if (!i) {
            this.errorMessage = this.translationService.translate("Missing learning objective id.");
            return;
          }
          yield v(this.curriculumService.updateLearningObjective(i, n)), this.successMessage = this.translationService.translate("Learning objective updated.");
        }
        yield this.loadLearningObjectives(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create learning objective.") : this.translationService.translate("Failed to update learning objective.");
      }
    });
  }
  refreshTable() {
    this.tblData = this.learningObjectives.map((t, e) => R(N({}, t), { rowNumber: e + 1, difficultyLevel: this.translateDifficulty(t.difficultyLevel), isActiveText: t.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  translateDifficulty(t) {
    let e = (t ?? "").toString().trim().toLowerCase();
    return e === "basic" ? this.translationService.translate("Basic") : e === "intermediate" ? this.translationService.translate("Intermediate") : e === "advanced" ? this.translationService.translate("Advanced") : t || "-";
  }
  static \u0275fac = function(e) {
    return new (e || r6)(C($), C(G));
  };
  static \u0275cmp = D({ type: r6, selectors: [["app-learning-objectives-component"]], viewQuery: function(e, n) {
    if (e & 1 && W(O, 5), e & 2) {
      let i;
      K(i = J()) && (n.table = i.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, At, 2, 1, "div", 9)(13, Vt, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, Bt, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Learning Objectives")), a(3), c("items", L(21, kt, L(19, jt, p(11, 17, "Learning Objectives")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var Ut = (r14) => ({ label: r14 }), Gt = (r14) => [r14];
function zt(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function $t(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Ht(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var He = class r7 {
  constructor(t, e, n) {
    this.modal = t;
    this.curriculumService = e;
    this.router = n;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  table;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  programs = [];
  stages = [];
  subjects = [];
  topics = [];
  tblData = [];
  allTblData = [];
  searchTerm = "";
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "fullNameEn", displayName: this.translationService.translate("Topic Name"), actualName: "fullNameEn", property: "fullNameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Topic Name (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), actualName: "orderIndex", property: "orderIndex", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("topics").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  ngAfterViewInit() {
    this.table && (this.table.rowsPerPageOptions = [10, 25, 50, 100, 500]);
  }
  loadAllData() {
    return h(this, null, function* () {
      try {
        let [t, e, n] = yield Promise.all([v(this.curriculumService.getPrograms(0, 2e3)), v(this.curriculumService.getProgramStages(0, 2e3)), v(this.curriculumService.getSubjects(0, 2e3))]);
        this.programs = this.normalizeList(t), this.stages = this.normalizeList(e), this.subjects = this.normalizeList(n);
      } catch {
        this.programs = [], this.stages = [], this.subjects = [];
      }
      yield this.loadTopics();
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadAllData();
    });
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/topics/view", e.id]);
  }
  onEdit(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/topics/edit", e.id]);
  }
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumService.deleteTopic(t)), this.successMessage = this.translationService.translate("Topic deleted."), this.errorMessage = null, yield this.loadTopics();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete topic.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadTopics() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumService.getTopics(0, 2e3));
        this.topics = this.normalizeTopics(t), this.refreshTable();
      } catch {
        this.topics = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load topics.");
      }
    });
  }
  normalizeTopics(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.content) ? e.content ?? [] : t && typeof t == "object" && Array.isArray(t.content) ? t.content : [];
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : t && Array.isArray(t.content) ? t.content : [];
  }
  normalizeTopic(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  openForm(t, e) {
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Topic") : t === "edit" ? this.translationService.translate("Edit Topic") : this.translationService.translate("Topic Details");
      let n = yield this.modal.getComponentByName("TopicFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("TopicFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((t === "view" || t === "edit") && e) try {
        let o = yield v(this.curriculumService.getTopicById(e));
        i = this.normalizeTopic(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load topic details.");
        return;
      }
      this.dialogParams = { mode: t, topicId: e ?? null, topicData: i, existingTopics: this.topics, onSave: (o) => this.onSaved(t, o), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = N({ subjectId: e?.subjectId ?? "", nameEn: e?.nameEn ?? "", nameNative: e?.nameNative ?? "", descriptionEn: e?.descriptionEn ?? null, descriptionNative: e?.descriptionNative ?? null, orderIndex: e?.orderIndex ?? null, isActive: !!e?.isActive }, e?.id ? { id: e.id } : {}), i = Array.isArray(e?.resources) ? e.resources : [], o = false;
      try {
        if (t === "create") {
          let g = yield v(this.curriculumService.createTopic(n)), x = this.normalizeTopic(g)?.id;
          if (o = true, !x) {
            this.errorMessage = this.translationService.translate("Topic created, but the response did not include a topic id."), yield this.loadTopics();
            return;
          }
          for (let M of i) yield v(this.curriculumService.uploadTopicResource(x, M.file, M.nativeFile, M.titleEn, M.titleNative, M.description, M.downloadable, M.visibleToLearners, false));
          this.successMessage = this.translationService.translate("Topic created.");
        } else {
          let g = e?.id;
          if (!g) {
            this.errorMessage = this.translationService.translate("Missing topic id.");
            return;
          }
          yield v(this.curriculumService.updateTopic(g, n)), this.successMessage = this.translationService.translate("Topic updated.");
        }
        yield this.loadTopics(), this.closeDialog();
      } catch (g) {
        throw this.successMessage = null, t === "create" && o ? this.errorMessage = g?.error?.message ?? g?.message ?? this.translationService.translate("Topic was created, but one or more resources could not be uploaded.") : this.errorMessage = t === "create" ? this.translationService.translate("Failed to create topic.") : this.translationService.translate("Failed to update topic."), g;
      }
    });
  }
  onSearch(t) {
    this.searchTerm = t.target?.value ?? "", this.applySearch();
  }
  applySearch() {
    let t = this.searchTerm.trim().toLowerCase();
    if (!t) {
      this.tblData = [...this.allTblData];
      return;
    }
    let e = t.split(/[\s\/]+/).filter((n) => n.length > 0);
    this.tblData = this.allTblData.filter((n) => {
      let i = [n.fullNameEn, n.nameNative, n.orderIndex, n.isActiveText].map((o) => String(o ?? "").toLowerCase()).join(" ");
      return e.every((o) => i.includes(o));
    });
  }
  refreshTable() {
    let t = new Map(this.programs.map((i) => [i.id, i.nameEn])), e = new Map(this.stages.map((i) => [i.id, i])), n = new Map(this.subjects.map((i) => [i.id, i]));
    this.allTblData = this.topics.map((i, o) => {
      let g = n.get(i.subjectId), I = g?.nameEn ?? i.subjectNameEn ?? "", x = g ? e.get(g.programStageId) : void 0, M = x?.nameEn ?? "", he = [x ? t.get(x.programId) ?? "" : "", M, I, i.nameEn].filter(Boolean);
      return R(N({}, i), { rowNumber: o + 1, fullNameEn: he.join(" / "), isActiveText: i.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true });
    }), this.tblData = [...this.allTblData];
  }
  static \u0275fac = function(e) {
    return new (e || r7)(C($), C(G), C(X));
  };
  static \u0275cmp = D({ type: r7, selectors: [["app-topics-component"]], viewQuery: function(e, n) {
    if (e & 1 && W(O, 5), e & 2) {
      let i;
      K(i = J()) && (n.table = i.first);
    }
  }, standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, zt, 2, 1, "div", 9)(13, $t, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, Ht, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Topics")), a(3), c("items", L(21, Gt, L(19, Ut, p(11, 17, "Topics")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var qt = (r14) => ({ label: r14 }), Yt = (r14) => [r14];
function Qt(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function Wt(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Kt(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var ge = class r8 {
  constructor(t, e, n) {
    this.modal = t;
    this.curriculumSvc = e;
    this.router = n;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  lessons = [];
  programs = [];
  stages = [];
  subjects = [];
  topics = [];
  tblData = [];
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "code", displayName: this.translationService.translate("Code"), actualName: "code", property: "code", canExport: true, canSort: true }, { fieldName: "fullNameEn", displayName: this.translationService.translate("Lesson Name"), actualName: "fullNameEn", property: "fullNameEn", canExport: true, canSort: true }, { fieldName: "topicNameText", displayName: this.translationService.translate("Topic"), actualName: "topicNameText", property: "topicNameText", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), actualName: "orderIndex", property: "orderIndex", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("lessons").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  onAddNewClick() {
    this.openForm("create");
  }
  onView(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/lessons/view", e.id]);
  }
  onEdit(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/lessons/edit", e.id]);
  }
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumSvc.deleteLesson(t)), this.successMessage = this.translationService.translate("Lesson deleted."), this.errorMessage = null, yield this.loadLessons();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete lesson.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadAllData() {
    return h(this, null, function* () {
      try {
        let [t, e, n, i] = yield Promise.all([v(this.curriculumSvc.getPrograms(0, 2e3)), v(this.curriculumSvc.getProgramStages(0, 2e3)), v(this.curriculumSvc.getSubjects(0, 2e3)), v(this.curriculumSvc.getTopics(0, 2e3))]);
        this.programs = this.normalizeList(t), this.stages = this.normalizeList(e), this.subjects = this.normalizeList(n), this.topics = this.normalizeList(i);
      } catch {
        this.programs = [], this.stages = [], this.subjects = [], this.topics = [];
      }
      yield this.loadLessons();
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadAllData();
    });
  }
  loadLessons() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumSvc.getLessons(0, 2e3));
        this.lessons = this.normalizeList(t), this.refreshTable();
      } catch {
        this.lessons = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load lessons.");
      }
    });
  }
  openForm(t, e) {
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Lesson") : t === "edit" ? this.translationService.translate("Edit Lesson") : this.translationService.translate("Lesson Details");
      let n = this.modal.getComponentByName("LessonFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("LessonFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((t === "view" || t === "edit") && e) try {
        let o = yield v(this.curriculumSvc.getLessonById(e));
        i = this.normalizeOne(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load lesson details.");
        return;
      }
      this.dialogParams = { mode: t, lessonId: e ?? null, lessonData: i, existingLessons: this.lessons, onSave: (o) => void this.onSaved(t, o), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t !== "view") {
        this.errorMessage = null, this.successMessage = null;
        try {
          if (t === "create") {
            let n = e, { resources: i = [] } = n, o = Qe(n, ["resources"]), g = yield v(this.curriculumSvc.createLesson(o)), x = this.normalizeOne(g)?.id;
            if (!x) {
              this.errorMessage = this.translationService.translate("Lesson created, but the response did not include a lesson id."), yield this.loadLessons();
              return;
            }
            for (let M of i) yield v(this.curriculumSvc.uploadLessonResource(x, M.file, M.nativeFile, M.titleEn, M.titleNative, M.description, M.resourceType, false, M.orderIndex, M.downloadable, M.visibleToLearners));
            this.successMessage = this.translationService.translate("Lesson created.");
          } else {
            let i = e?.id;
            if (!i) {
              this.errorMessage = this.translationService.translate("Missing lesson id.");
              return;
            }
            yield v(this.curriculumSvc.updateLesson(i, e)), this.successMessage = this.translationService.translate("Lesson updated.");
          }
          yield this.loadLessons(), this.closeDialog();
        } catch {
          this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create lesson.") : this.translationService.translate("Failed to update lesson.");
        }
      }
    });
  }
  refreshTable() {
    let t = new Map(this.programs.map((o) => [o.id, o.nameEn])), e = new Map(this.stages.map((o) => [o.id, o])), n = new Map(this.subjects.map((o) => [o.id, o])), i = new Map(this.topics.map((o) => [o.id, o]));
    this.tblData = this.lessons.map((o, g) => {
      let I = i.get(o.topicId), x = I?.nameEn ?? o.topicId ?? "", M = I?.subjectId ? n.get(I.subjectId) : void 0, Ye = M?.nameEn ?? "", he = M?.programStageId ? e.get(M.programStageId) : void 0, ct = he?.nameEn ?? "", dt = he?.programId ? t.get(he.programId) ?? "" : "", pt = o.nameEn ?? o.id ?? "", ut = [dt, ct, Ye, x, pt].filter(Boolean).join(" / ");
      return R(N({}, o), { rowNumber: g + 1, fullNameEn: ut, topicNameText: x || o.topicId, isActiveText: o.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true });
    });
  }
  normalizeOne(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  normalizeList(t) {
    let e = this.normalizeOne(t);
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : [];
  }
  static \u0275fac = function(e) {
    return new (e || r8)(C($), C(G), C(X));
  };
  static \u0275cmp = D({ type: r8, selectors: [["app-lessons"]], standalone: true, features: [k], decls: 16, vars: 24, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger mt-2", "role", "alert", 4, "ngIf"], ["class", "alert alert-success mt-2", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", "exportFileName", "lessons", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "refreshData", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "mt-2"], ["role", "alert", 1, "alert", "alert-success", "mt-2"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, Qt, 2, 1, "div", 9)(13, Wt, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, Kt, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 16, "Lessons")), a(3), c("items", L(22, Yt, L(20, qt, p(11, 18, "Lessons")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("refreshData", n.loadAllData.bind(n))("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var en = ["learningObjectiveDropdown"], tn = (r14) => ({ label: r14, url: "/main/program-management/lessons" }), nn = (r14) => ({ label: r14 }), ot = (r14, t) => [r14, t], rn = () => [];
function an(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 17), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.errorMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function on(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 19), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.infoMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.infoMessage, " ");
  }
}
function sn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 20), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.successMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function ln(r14, t) {
  r14 & 1 && (s(0, "div", 21)(1, "div", 22)(2, "span", 23), u(3), d(4, "aceTranslate"), l()()()), r14 & 2 && (a(3), f(p(4, 1, "Loading...")));
}
function cn(r14, t) {
  r14 & 1 && (s(0, "div", 56), u(1), d(2, "aceTranslate"), l()), r14 & 2 && (a(), w(" ", p(2, 1, "At least one learning objective is required."), " "));
}
function dn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 57)(1, "button", 58), d(2, "aceTranslate"), d(3, "aceTranslate"), b("click", function() {
      y(e);
      let i = m(2);
      return S(i.openLearningObjectiveModal());
    }), _(4, "i", 59), l()();
  }
  r14 & 2 && (a(), c("title", p(2, 2, "Add Learning Objective")), j("aria-label", p(3, 4, "Add Learning Objective")));
}
function pn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 60)(1, "button", 61), d(2, "aceTranslate"), d(3, "aceTranslate"), b("click", function() {
      y(e);
      let i = m(2);
      return S(i.openUploadModal());
    }), _(4, "i", 59), l()();
  }
  r14 & 2 && (a(), c("title", p(2, 2, "Upload Lesson Resource")), j("aria-label", p(3, 4, "Upload Lesson Resource")));
}
function un(r14, t) {
  r14 & 1 && (s(0, "div", 62), u(1), d(2, "aceTranslate"), l()), r14 & 2 && (a(), w(" ", p(2, 1, "No records found"), " "));
}
function mn(r14, t) {
  if (r14 & 1 && (s(0, "div", 91), u(1), l()), r14 & 2) {
    let e = m().$implicit, n = m(3);
    a(), w(" ", n.getLessonResourceSubtitle(e), " ");
  }
}
function gn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "button", 92), d(1, "aceTranslate"), d(2, "aceTranslate"), b("click", function(i) {
      y(e);
      let o = m().$implicit, g = m(3);
      return S(g.confirmDeleteResource(i, o.resourceId));
    }), _(3, "i", 93), l();
  }
  r14 & 2 && (c("title", p(1, 2, "Delete")), j("aria-label", p(2, 4, "Delete")));
}
function vn(r14, t) {
  if (r14 & 1 && (s(0, "div", 94)(1, "span"), u(2), l()()), r14 & 2) {
    let e = m().$implicit, n = m(3);
    a(), j("title", n.getLessonResourceSubtitle(e)), a(), w(" ", n.getLessonResourceSubtitle(e), " ");
  }
}
function hn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 65), b("click", function() {
      let i = y(e).$implicit, o = m(3);
      return S(o.openResourceDetails(i));
    })("keydown.enter", function() {
      let i = y(e).$implicit, o = m(3);
      return S(o.openResourceDetails(i));
    })("keydown.space", function(i) {
      let o = y(e).$implicit, g = m(3);
      return i.preventDefault(), S(g.openResourceDetails(o));
    }), s(1, "div", 66)(2, "div", 67)(3, "div", 68), _(4, "i", 69), l(), s(5, "div", 70)(6, "div", 71), u(7), l(), T(8, mn, 2, 1, "div", 72), l()(), s(9, "div", 73)(10, "span", 74), u(11), d(12, "aceTranslate"), l(), T(13, gn, 4, 6, "button", 75), l()(), s(14, "div", 76)(15, "div", 77)(16, "span"), u(17), l()(), T(18, vn, 3, 2, "div", 78), s(19, "p", 79)(20, "span"), u(21), l()()(), s(22, "div", 80)(23, "div", 81)(24, "span", 82), u(25), d(26, "aceTranslate"), l(), s(27, "strong"), u(28), l()(), s(29, "div", 83)(30, "span", 82), u(31), d(32, "aceTranslate"), l(), s(33, "strong"), u(34), l()(), s(35, "div", 83)(36, "span", 82), u(37), d(38, "aceTranslate"), l(), s(39, "span", 84), _(40, "i", 69), s(41, "strong"), u(42), l()()(), s(43, "div", 83)(44, "span", 82), u(45), d(46, "aceTranslate"), l(), s(47, "span", 84), _(48, "i", 69), s(49, "strong"), u(50), l()()(), s(51, "div", 83)(52, "span", 82), u(53), d(54, "aceTranslate"), l(), s(55, "strong"), u(56), l()(), s(57, "div", 83)(58, "span", 82), u(59), d(60, "aceTranslate"), l(), s(61, "strong"), u(62), l()()(), s(63, "div", 85)(64, "div", 86)(65, "button", 87), d(66, "aceTranslate"), b("click", function(i) {
      let o = y(e).$implicit, g = m(3);
      return i.stopPropagation(), S(g.openResourceDetails(o));
    }), _(67, "i", 88), s(68, "span"), u(69), d(70, "aceTranslate"), l()(), s(71, "button", 87), d(72, "aceTranslate"), b("click", function(i) {
      let o = y(e).$implicit, g = m(3);
      return S(g.downloadResourceFile(i, o));
    }), _(73, "i", 89), s(74, "span"), u(75), d(76, "aceTranslate"), l()()(), s(77, "div", 90), u(78), l()()();
  }
  if (r14 & 2) {
    let e, n = t.$implicit, i = m(3);
    c("ngClass", re(60, ot, i.getLessonResourceCardClass(n), i.hasResourceFile(n) ? "" : "lesson-resource-card--disabled")), j("role", "button")("tabindex", 0), a(4), c("ngClass", i.getLessonResourceTypeIcon(n)), a(3), w(" ", i.getLessonResourceTitle(n), " "), a(), c("ngIf", i.getLessonResourceSubtitle(n)), a(3), w(" ", p(12, 38, i.getLessonResourceTypeLabel(n)), " "), a(2), c("ngIf", i.isEditMode), a(3), j("title", i.getLessonResourceTitle(n)), a(), w(" ", i.getLessonResourceTitle(n), " "), a(), c("ngIf", i.getLessonResourceSubtitle(n)), a(2), j("title", i.getLessonResourceDescription(n)), a(), w(" ", i.getLessonResourceDescription(n), " "), a(4), f(p(26, 40, "Author")), a(3), f((n.resource == null ? null : n.resource.uploadedBy) || "-"), a(3), f(p(32, 42, "Order")), a(3), f((e = n.orderIndex) !== null && e !== void 0 ? e : "-"), a(3), f(p(38, 44, "Learner View")), a(2), c("ngClass", n.resource != null && n.resource.isVisibleToLearners ? "lesson-resource-card__state--enabled" : "lesson-resource-card__state--disabled"), a(), c("ngClass", n.resource != null && n.resource.isVisibleToLearners ? "mdi-check-circle" : "mdi-close-circle"), a(2), f(i.getLearnerViewStatus(n)), a(3), f(p(46, 46, "Learner Download")), a(2), c("ngClass", n.resource != null && n.resource.isDownloadable ? "lesson-resource-card__state--enabled" : "lesson-resource-card__state--disabled"), a(), c("ngClass", n.resource != null && n.resource.isDownloadable ? "mdi-check-circle" : "mdi-close-circle"), a(2), f(i.getLearnerDownloadStatus(n)), a(3), f(p(54, 48, "Status")), a(3), f(i.getLessonResourceFileStatus(n)), a(3), f(p(60, 50, "Ingestion Status")), a(3), f(i.getLessonResourceStatus(n)), a(3), c("disabled", !i.hasResourceFile(n))("title", i.getLessonResourceActionTitle(n, "View")), j("aria-label", p(66, 52, "View")), a(4), f(p(70, 54, "View")), a(2), c("disabled", !i.canDownloadLessonResource(n))("title", i.getLessonResourceActionTitle(n, "Download")), j("aria-label", p(72, 56, "Download")), a(4), f(p(76, 58, "Download")), a(3), w(" ", i.formatLessonResourceSize(n.resource == null ? null : n.resource.fileSizeBytes), " ");
  }
}
function fn(r14, t) {
  if (r14 & 1 && (s(0, "div", 63), T(1, hn, 79, 63, "div", 64), l()), r14 & 2) {
    let e = m(2);
    a(), c("ngForOf", e.resources);
  }
}
function bn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-button", 95), d(1, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m(2);
      return S(i.saveLesson());
    }), l();
  }
  r14 & 2 && c("buttonText", p(1, 1, "Save"));
}
function _n(r14, t) {
  if (r14 & 1) {
    let e = P();
    Ce(0), s(1, "app-tab-view", 24), Pe("activeIndexChange", function(i) {
      y(e);
      let o = m();
      return Me(o.activeTabIndex, i) || (o.activeTabIndex = i), S(i);
    }), s(2, "app-tab-panel", 25), d(3, "aceTranslate"), s(4, "div", 26)(5, "div", 27)(6, "h6", 28), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 29)(10, "form", 30)(11, "div", 2)(12, "div", 31)(13, "app-input", 32), d(14, "aceTranslate"), d(15, "aceTranslate"), b("optionSelected", function(i) {
      y(e);
      let o = m();
      return S(o.onTopicSelected(i));
    }), l()(), s(16, "div", 31), _(17, "app-input", 33), d(18, "aceTranslate"), l(), s(19, "div", 31), _(20, "app-input", 34), d(21, "aceTranslate"), l(), s(22, "div", 31), _(23, "app-input", 35), d(24, "aceTranslate"), l(), s(25, "div", 31), _(26, "app-input", 36), d(27, "aceTranslate"), l(), s(28, "div", 31), _(29, "app-input", 37), d(30, "aceTranslate"), l(), s(31, "div", 31), _(32, "app-input", 38), d(33, "aceTranslate"), l(), s(34, "div", 31)(35, "div", 39)(36, "div", 40)(37, "app-multi-dropdown-select-all", 41, 0), d(39, "aceTranslate"), d(40, "aceTranslate"), b("selectionChange", function(i) {
      y(e);
      let o = m();
      return S(o.onLearningObjectiveSelectionChange(i));
    }), l(), T(41, cn, 3, 3, "div", 42), l(), T(42, dn, 5, 6, "div", 43), l()()()()()(), s(43, "div", 26)(44, "div", 27)(45, "h6", 28), u(46), d(47, "aceTranslate"), l()(), s(48, "div", 29)(49, "div", 2)(50, "div", 31), _(51, "app-input", 44), d(52, "aceTranslate"), d(53, "aceTranslate"), l(), s(54, "div", 31), _(55, "app-input", 45), d(56, "aceTranslate"), d(57, "aceTranslate"), s(58, "small", 46), u(59), d(60, "aceTranslate"), l()()()()()(), s(61, "app-tab-panel", 25), d(62, "aceTranslate"), s(63, "div", 47), T(64, pn, 5, 6, "div", 48)(65, un, 3, 3, "div", 49)(66, fn, 2, 1, "div", 50), l()()(), s(67, "div", 51)(68, "div", 52), u(69), d(70, "aceTranslate"), l(), s(71, "div", 53)(72, "app-button", 54), d(73, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m();
      return S(i.cancel());
    }), l(), T(74, bn, 2, 3, "app-button", 55), l()(), we();
  }
  if (r14 & 2) {
    let e, n, i = m();
    a(), xe("activeIndex", i.activeTabIndex), a(), c("header", p(3, 74, "Lesson Information")), a(5), f(p(8, 76, "Lesson Information")), a(3), c("formGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(14, 78, "Topic"))("inputPlaceholder", p(15, 80, "-- Select Topic --"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form)("dropdownData", i.topicOptions), a(4), c("hasLabel", true)("inputLabel", p(18, 82, "Lesson Code"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(21, 84, "Lesson Name (English)"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(24, 86, "Lesson Name (Native)"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(27, 88, "Description (English)"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(30, 90, "Description (Native)"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(3), c("hasLabel", true)("inputLabel", p(33, 92, "Order"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form), a(5), c("hasLabel", true)("dropdownLabel", p(39, 94, "Learning Objectives *"))("placeholder", p(40, 96, "-- Select Learning Objectives --"))("disabled", !i.isEditMode)("data", i.learningObjectiveOptions)("selectedOptions", (e = (e = i.form.get("learningObjectiveIds")) == null ? null : e.value) !== null && e !== void 0 ? e : Ie(116, rn))("selectedDisplayOptions", i.selectedLearningObjectiveDisplayOptions), a(4), c("ngIf", i.formSubmitted && !(!((n = i.form.get("learningObjectiveIds")) == null || n.value == null) && n.value.length)), a(), c("ngIf", i.isEditMode), a(4), f(p(47, 98, "Settings")), a(5), c("hasLabel", true)("inputLabel", p(52, 100, "Active"))("inputPlaceholder", p(53, 102, "-- Select Status --"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form)("dropdownData", i.activeOptions), a(4), c("hasLabel", true)("inputLabel", p(56, 104, "Unlocks after lesson"))("inputPlaceholder", p(57, 106, "-- Optional: select a prerequisite lesson --"))("disabledInput", !i.isEditMode)("modeType", i.isEditMode ? "update" : "view")("parentFormGroup", i.form)("dropdownData", i.prerequisiteLessonOptions), a(4), f(p(60, 108, "Learners must complete the selected lesson before they can start this lesson.")), a(2), c("header", p(62, 110, "Lesson Resources")), a(3), c("ngIf", i.isEditMode), a(), c("ngIf", i.resources.length === 0), a(), c("ngIf", i.resources.length > 0), a(3), Te(" ", p(70, 112, "Last Updated On"), ": ", i.lastUpdatedDisplayText, " "), a(3), c("buttonText", p(73, 114, "Cancel")), a(2), c("ngIf", i.isEditMode);
  }
}
function yn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 96), d(1, "aceTranslate"), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true)("showBackButton", e.showDialogBackButton)("backButtonText", p(1, 6, "Back to Lesson"));
  }
}
var be = class r9 {
  constructor(t, e, n, i, o, g, I, x, M) {
    this.http = t;
    this.route = e;
    this.router = n;
    this.fb = i;
    this.curriculumSvc = o;
    this.cdr = g;
    this.modal = I;
    this.toastr = x;
    this.dialogService = M;
  }
  translationService = E(V);
  lessonId = "";
  lesson = null;
  resources = [];
  topicOptions = [];
  learningObjectiveOptions = [];
  isEditMode = false;
  loading = true;
  errorMessage = null;
  infoMessage = null;
  successMessage = null;
  lastUpdatedDisplayText = "\u2014";
  activeTabIndex = 0;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  showDialogBackButton = false;
  form;
  activeOptions = [{ id: true, displayName: this.translationService.translate("Active") }, { id: false, displayName: this.translationService.translate("Inactive") }];
  prerequisiteLessonOptions = [];
  formSubmitted = false;
  learningObjectiveDropdown;
  wakeScheduled = false;
  uploadPollIntervalMs = 15e3;
  uploadPollMaxAttempts = 48;
  get selectedLearningObjectiveDisplayOptions() {
    return (Array.isArray(this.lesson?.learningObjectives) ? this.lesson.learningObjectives : []).map((e) => ({ id: e.id ?? "", displayName: `${e.code ? `${e.code} - ` : ""}${e.descriptionEn ?? e.id ?? ""}` })).filter((e) => !!e.id);
  }
  ngOnInit() {
    return h(this, null, function* () {
      if (this.isEditMode = this.route.snapshot.url.some((t) => t.path === "edit"), this.lessonId = this.route.snapshot.paramMap.get("id") ?? "", !this.lessonId) {
        this.errorMessage = this.translationService.translate("No lesson ID provided."), this.loading = false;
        return;
      }
      this.buildForm(), yield Promise.all([this.loadTopics(), this.loadLesson(), this.loadResources()]), this.loading = false;
    });
  }
  buildForm() {
    let t = !this.isEditMode;
    this.form = this.fb.group({ id: [{ value: null, disabled: true }], topicId: [{ value: null, disabled: t }], code: [{ value: null, disabled: t }], nameEn: [{ value: null, disabled: t }], nameNative: [{ value: null, disabled: t }], descriptionEn: [{ value: null, disabled: t }], descriptionNative: [{ value: null, disabled: t }], orderIndex: [{ value: null, disabled: t }], learningObjectiveIds: [{ value: [], disabled: t }], isActive: [{ value: false, disabled: t }], prerequisiteLessonId: [{ value: null, disabled: t }] });
  }
  loadLesson() {
    return h(this, null, function* () {
      try {
        let t = yield v(this.curriculumSvc.getLessonById(this.lessonId));
        this.lesson = t?.data ?? t, this.lastUpdatedDisplayText = Ae(this.lesson?.updatedAt);
        let e = [];
        this.lesson?.topicId && (e.push(this.loadLearningObjectives(this.lesson.topicId)), e.push(this.loadPrerequisiteLessonOptions(this.lesson.topicId))), yield Promise.all(e), this.patchForm();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load lesson details."), this.lastUpdatedDisplayText = "\u2014";
      }
    });
  }
  loadTopics() {
    return h(this, null, function* () {
      try {
        let [t, e, n, i] = yield Promise.all([v(this.curriculumSvc.getTopics(0, 2e3)), v(this.curriculumSvc.getSubjects(0, 1e3)), v(this.curriculumSvc.getProgramStages(0, 1e3)), v(this.curriculumSvc.getPrograms(0, 1e3))]), o = this.normalizeList(t), g = new Map(this.normalizeList(e).map((M) => [M.id, M])), I = new Map(this.normalizeList(n).map((M) => [M.id, M])), x = new Map(this.normalizeList(i).map((M) => [M.id, M]));
        this.topicOptions = o.filter((M) => M.isActive).map((M) => ({ id: M.id, displayName: this.buildTopicDisplayName(M, g, I, x) }));
      } catch {
        this.topicOptions = [];
      }
    });
  }
  normalizeList(t) {
    let e = t?.data ?? t;
    return Array.isArray(e) ? e : Array.isArray(e?.content) ? e.content : Array.isArray(t?.content) ? t.content : [];
  }
  buildTopicDisplayName(t, e, n, i) {
    let o = e.get(t.subjectId), g = o ? n.get(o.programStageId) : void 0;
    return [g ? i.get(g.programId)?.nameEn : "", g?.nameEn, o?.nameEn, t.nameEn].filter(Boolean).join(" / ") || t.id || "";
  }
  loadPrerequisiteLessonOptions(t) {
    return h(this, null, function* () {
      try {
        let e = yield v(this.curriculumSvc.getLessonsByTopic(t)), n = e?.data ?? e, i = Array.isArray(n) ? n : Array.isArray(n?.content) ? n.content : Array.isArray(e?.content) ? e.content : [];
        this.prerequisiteLessonOptions = i.filter((o) => o.isActive && !!o.id && o.id !== this.lessonId).map((o) => ({ id: o.id, displayName: `${o.code ? `${o.code} - ` : ""}${o.nameEn ?? o.id}` }));
      } catch {
        this.prerequisiteLessonOptions = [];
      }
    });
  }
  loadResources() {
    return h(this, null, function* () {
      try {
        let t = yield v(this.curriculumSvc.getLessonResources(this.lessonId)), e = t?.data ?? t;
        this.resources = Array.isArray(e) ? e : [];
      } catch {
        this.resources = [], this.errorMessage = this.translationService.translate("Failed to load lesson resources.");
      }
    });
  }
  patchForm() {
    this.lesson && (this.form.patchValue({ id: this.lesson.id ?? null, topicId: this.lesson.topicId ?? null, code: this.lesson.code ?? null, nameEn: this.lesson.nameEn ?? null, nameNative: this.lesson.nameNative ?? null, descriptionEn: this.lesson.descriptionEn ?? null, descriptionNative: this.lesson.descriptionNative ?? null, orderIndex: this.lesson.orderIndex ?? null, learningObjectiveIds: (this.lesson.learningObjectives ?? []).map((t) => t.id).filter(Boolean), isActive: this.lesson.isActive ?? false, prerequisiteLessonId: this.lesson.prerequisiteLessonId ?? null }, { emitEvent: false }), this.isEditMode || this.form.disable({ emitEvent: false }), this.wakeInputs());
  }
  wakeInputs() {
    this.wakeScheduled || (this.wakeScheduled = true, setTimeout(() => {
      this.wakeScheduled = false, this.form.enable({ emitEvent: false }), Object.keys(this.form.controls).forEach((t) => {
        let e = this.form.get(t);
        e && e.setValue(e.value, { emitEvent: true });
      }), this.isEditMode || this.form.disable({ emitEvent: false }), this.form.get("id")?.disable({ emitEvent: false }), this.cdr.detectChanges();
    }, 0));
  }
  openUploadModal() {
    this.modalTitle = this.translationService.translate("Upload Lesson Resource"), this.showDialogBackButton = false;
    let t = this.modal.getComponentByName("LessonResourceUploadFormComponent");
    if (!t) {
      this.errorMessage = this.translationService.translate("LessonResourceUploadFormComponent is not registered.");
      return;
    }
    this.dialogParams = { onSave: (e) => this.handleUpload(e), onCancel: () => this.closeDialog() }, this.dialogComponent = t;
  }
  openLearningObjectiveModal() {
    if (!this.isEditMode) return;
    this.learningObjectiveDropdown?.closePanel();
    let t = this.extractId(this.form.get("topicId")?.value) ?? this.lesson?.topicId ?? null;
    if (!t) {
      this.errorMessage = this.translationService.translate("Please select a topic first.");
      return;
    }
    let e = this.modal.getComponentByName("LearningObjectiveFormComponent");
    if (!e) {
      this.errorMessage = this.translationService.translate("LearningObjectiveFormComponent is not registered.");
      return;
    }
    this.modalTitle = this.translationService.translate("Add Learning Objective"), this.showDialogBackButton = true, this.dialogParams = { mode: "create", topicId: t, learningObjectiveData: null, onSave: (n) => this.handleLearningObjectiveCreate(n, t), onCancel: () => this.closeDialog() }, this.dialogComponent = e;
  }
  handleUpload(t) {
    return h(this, null, function* () {
      this.errorMessage = null, this.infoMessage = null, this.successMessage = null;
      let e = this.translationService.translate("Upload started in the background. You can continue working while it finishes."), n = this.translationService.translate("Failed to upload lesson resource."), i = Array.isArray(t.file) ? t.file[0] : t.file, o = t.resourceType === "video" && this.isVideoFile(t.file) && this.isVideoFile(t.nativeFile) ? `${this.translationService.translate("Uploaded videos:")} ${i.name} / ${t.nativeFile.name}` : this.translationService.translate("Lesson resource uploaded successfully.");
      this.infoMessage = e, this.closeDialog(), this.toastr.info(e, void 0, { positionClass: "toast-top-right" }), this.curriculumSvc.uploadLessonResource(this.lessonId, t.file, t.nativeFile, t.titleEn, t.titleNative, t.description, t.resourceType, false, t.orderIndex, t.downloadable, t.visibleToLearners).subscribe({ next: (g) => h(this, null, function* () {
        this.infoMessage = null, this.successMessage = null, (yield this.refreshUploadedResourceUrls(g)) ? this.toastr.success(o, void 0, { positionClass: "toast-top-right" }) : this.infoMessage = this.translationService.translate("Resource is processing.");
      }), error: (g) => {
        this.infoMessage = null, this.errorMessage = g?.error?.message ?? g?.message ?? n, this.toastr.error(this.errorMessage, void 0, { positionClass: "toast-top-right" });
      } });
    });
  }
  openResourceDetails(t) {
    let e = this.modal.getComponentByName("LessonResourceViewFormComponent");
    if (!e) {
      this.errorMessage = this.translationService.translate("LessonResourceViewFormComponent is not registered.");
      return;
    }
    this.modalTitle = this.translationService.translate("Lesson Resource Details"), this.showDialogBackButton = false, this.dialogParams = { resourceData: t, onSave: (n) => this.handleResourceUpdate(t, n), onViewDefaultFile: (n) => this.viewResourceFile(n, "default"), onDownloadDefaultFile: (n) => this.downloadResourceFileVariant(n, "default"), onViewNativeFile: (n) => this.viewResourceFile(n, "native"), onDownloadNativeFile: (n) => this.downloadResourceFileVariant(n, "native"), onCancel: () => this.closeDialog() }, this.dialogComponent = e;
  }
  handleResourceUpdate(t, e) {
    return h(this, null, function* () {
      let n = t?.resource?.id;
      if (!n) {
        this.errorMessage = this.translationService.translate("Missing resource id.");
        return;
      }
      let i = { titleEn: e.titleEn, titleNative: e.titleNative, description: e.description, resourceType: (t.resource?.resourceType ?? t.resourceType ?? "document").toString(), status: (t.resource?.status ?? "ready").toString(), isDownloadable: e.downloadable, isVisibleToLearners: e.visibleToLearners };
      this.errorMessage = null, this.successMessage = null;
      try {
        yield v(this.curriculumSvc.updateResource(n, i)), this.successMessage = this.translationService.translate("Lesson resource updated successfully."), yield this.loadResources(), this.closeDialog();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to update lesson resource.");
      }
    });
  }
  viewResourceFile(t, e = "default") {
    let n = this.getLessonResourcePreviewUrl(t, e);
    if (!n) {
      this.errorMessage = this.translationService.translate(e === "native" ? "Native language file not available for this resource." : "File not available for this resource.");
      return;
    }
    window.open(n, "_blank", "noopener,noreferrer");
  }
  downloadResourceFile(t, e) {
    return h(this, null, function* () {
      t.stopPropagation(), yield this.downloadResourceFileVariant(e, "default");
    });
  }
  downloadResourceFileVariant(t, e) {
    return h(this, null, function* () {
      if (this.isScormResource(t)) {
        this.errorMessage = this.translationService.translate("SCORM download is not available.");
        return;
      }
      let n = this.getLessonResourceDownloadUrl(t, e);
      if (!n) {
        this.errorMessage = this.translationService.translate(e === "native" ? "Native language file not available for this resource." : "File not available for this resource.");
        return;
      }
      this.errorMessage = null;
      try {
        let i = yield v(this.http.get(n, { responseType: "blob" })), o = URL.createObjectURL(i), g = document.createElement("a");
        g.href = o, g.download = this.buildLessonResourceFileName(t, n, e), document.body.appendChild(g), g.click(), document.body.removeChild(g), URL.revokeObjectURL(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to download lesson resource file.");
      }
    });
  }
  deleteResource = (t) => h(this, null, function* () {
    if (t) {
      this.errorMessage = null, this.successMessage = null;
      try {
        yield v(this.curriculumSvc.deleteLessonResource(this.lessonId, t)), this.successMessage = this.translationService.translate("Lesson resource removed successfully."), yield this.loadResources();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to remove lesson resource.");
      }
    }
  });
  confirmDeleteResource(t, e) {
    t.stopPropagation(), e && this.dialogService.openDialog({ title: this.translationService.translate("Confirm Delete"), content: this.translationService.translate("Are you sure you want to delete this lesson resource?") }).afterClosed().subscribe((n) => {
      (n?.event === "confirm" || n === true) && this.deleteResource(e);
    });
  }
  onTopicSelected(t) {
    return h(this, null, function* () {
      let e = this.extractId(t);
      if (this.form.patchValue({ topicId: e, learningObjectiveIds: [], prerequisiteLessonId: null }, { emitEvent: false }), !e) {
        this.learningObjectiveOptions = [], this.prerequisiteLessonOptions = [];
        return;
      }
      yield Promise.all([this.loadLearningObjectives(e), this.loadPrerequisiteLessonOptions(e)]), this.cdr.detectChanges();
    });
  }
  onLearningObjectiveSelectionChange(t) {
    let e = (t ?? []).map((n) => this.extractId(n)).filter((n) => !!n);
    this.form.patchValue({ learningObjectiveIds: e }, { emitEvent: false }), this.cdr.detectChanges();
  }
  handleLearningObjectiveCreate(t, e) {
    return h(this, null, function* () {
      this.errorMessage = null;
      let n = { topicId: this.extractId(t?.topicId) ?? e, code: t?.code ?? null, descriptionEn: t?.descriptionEn ?? "", descriptionNative: t?.descriptionNative ?? "", difficultyLevel: t?.difficultyLevel ?? void 0, isActive: t?.isActive ?? true };
      if (!n.topicId || !n.descriptionEn || !n.descriptionNative) {
        this.errorMessage = this.translationService.translate("Learning Objective is missing required fields.");
        return;
      }
      try {
        let i = yield v(this.curriculumSvc.createLearningObjective(n)), o = i?.data ?? i;
        yield this.loadLearningObjectives(n.topicId);
        let g = o?.id ?? null;
        if (g && this.learningObjectiveOptions.some((I) => I.id === g)) {
          let I = this.form.get("learningObjectiveIds")?.value ?? [];
          this.form.patchValue({ learningObjectiveIds: [.../* @__PURE__ */ new Set([...Array.isArray(I) ? I : [], g])] }, { emitEvent: false });
        }
        this.closeDialog(), this.cdr.detectChanges();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to create learning objective.");
      }
    });
  }
  loadLearningObjectives(t) {
    return h(this, null, function* () {
      if (!t) {
        this.learningObjectiveOptions = [];
        return;
      }
      try {
        let e = yield v(this.curriculumSvc.getLearningObjectivesByTopicId(t, 0, 2e3)), n = e?.data ?? e, i = Array.isArray(n) ? n : Array.isArray(n?.content) ? n.content : Array.isArray(e?.content) ? e.content : [];
        this.learningObjectiveOptions = i.filter((o) => o.isActive).map((o) => ({ id: o.id, topicId: o.topicId, displayName: `${o.code ? `${o.code} - ` : ""}${o.descriptionEn ?? o.id}` }));
      } catch {
        this.learningObjectiveOptions = [];
      }
    });
  }
  saveLesson() {
    return h(this, null, function* () {
      if (!this.isEditMode || !this.lesson?.id) return;
      this.formSubmitted = true, this.errorMessage = null, this.successMessage = null;
      let t = this.form.getRawValue(), e = this.extractId(t.topicId) ?? this.lesson.topicId, n = Array.isArray(t.learningObjectiveIds) ? t.learningObjectiveIds.filter((o) => typeof o == "string") : [];
      if (!e || n.length === 0) {
        this.form.markAllAsTouched(), nt(), this.errorMessage = this.translationService.translate("At least one learning objective is required.");
        return;
      }
      let i = R(N({}, this.lesson), { topicId: e, code: t.code ?? void 0, nameEn: t.nameEn, nameNative: t.nameNative, descriptionEn: t.descriptionEn ?? void 0, descriptionNative: t.descriptionNative ?? void 0, orderIndex: t.orderIndex ?? void 0, learningObjectiveIds: n, isActive: this.toBoolean(t.isActive), prerequisiteLessonId: this.extractId(t.prerequisiteLessonId) ?? null });
      try {
        yield v(this.curriculumSvc.updateLesson(this.lesson.id, i)), this.toastr.success(this.translationService.translate("Lesson updated successfully.")), yield this.loadLesson();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to update lesson.");
      }
    });
  }
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null, this.showDialogBackButton = false;
  }
  cancel() {
    this.goBack();
  }
  goBack() {
    this.router.navigate(["/main/program-management/lessons"]);
  }
  toBoolean(t) {
    return typeof t == "boolean" ? t : typeof t == "string" ? t.toLowerCase() === "true" : t && typeof t == "object" && "id" in t ? this.toBoolean(t.id) : !!t;
  }
  extractId(t) {
    return t ? typeof t == "string" ? t : t.id ?? t.value ?? null : null;
  }
  translateResourceType(t) {
    let e = (t ?? "").toString().trim().toLowerCase();
    return e ? e === "scorm" ? this.translationService.translate("Scorm") : e === "video" ? this.translationService.translate("Video") : e === "image" ? this.translationService.translate("Image") : e === "pdf" ? this.translationService.translate("PDF") : e === "document" ? this.translationService.translate("Document") : t || "-" : "-";
  }
  getLearnerViewStatus(t) {
    return t?.resource?.isVisibleToLearners ? this.translationService.translate("Enabled") : this.translationService.translate("Disabled");
  }
  getLearnerDownloadStatus(t) {
    return t?.resource?.isDownloadable ? this.translationService.translate("Enabled") : this.translationService.translate("Disabled");
  }
  hasResourceFile(t) {
    return this.isLessonResourceReady(t);
  }
  getLessonResourceOpenUrl(t, e = "default") {
    return this.resolveResourceUrl(e === "native" ? t?.resource?.nativeFileViewUrl || t?.resource?.nativeFilePath || "" : t?.resource?.fileViewUrl || t?.resource?.fileUrl || this.getDefaultLessonResourcePath(t?.resource) || "");
  }
  getLessonResourceTitle(t) {
    return t?.resource?.titleEn || t?.resource?.titleNative || t?.resourceId || this.translationService.translate("Document");
  }
  getLessonResourceSubtitle(t) {
    return t?.resource?.titleNative || "";
  }
  getLessonResourceDescription(t) {
    return t?.resource?.description || "-";
  }
  getLessonResourceCategory(t) {
    let e = (t?.resource?.resourceType ?? t?.resourceType ?? t?.resourceRole ?? "").toString().toLowerCase(), n = (t?.resource?.mimeType ?? "").toString().toLowerCase(), i = this.getLessonResourceOpenUrl(t).toLowerCase();
    return e === "pdf" || n.includes("pdf") || i.endsWith(".pdf") ? "pdf" : e === "image" || n.startsWith("image/") ? "image" : e === "video" || n.startsWith("video/") ? "video" : n.includes("presentation") || n.includes("powerpoint") || /\.(ppt|pptx|pps|ppsx)$/i.test(i) ? "presentation" : n.includes("word") || n.includes("msword") || /\.(doc|docx|rtf)$/i.test(i) ? "word" : n.includes("excel") || n.includes("spreadsheet") || /\.(xls|xlsx|csv)$/i.test(i) ? "sheet" : "document";
  }
  isScormResource(t) {
    return (t?.resource?.resourceType ?? t?.resourceType ?? t?.resourceRole ?? "").toString().trim().toLowerCase() === "scorm";
  }
  canDownloadLessonResource(t) {
    return this.hasResourceFile(t) && !this.isScormResource(t);
  }
  getLessonResourceStatus(t) {
    return this.translateIngestionStatus(t?.ingestionStatus ?? t?.resource?.status);
  }
  getLessonResourceFileStatus(t) {
    let e = (t?.ingestionStatus ?? t?.resource?.status ?? "").toString().trim().toLowerCase();
    return e === "failed" || e === "error" ? this.translationService.translate("Failed") : this.isLessonResourceReady(t) ? this.translationService.translate("Completed") : this.translationService.translate("Processing...");
  }
  getLessonResourceActionTitle(t, e) {
    return this.isLessonResourceReady(t) ? this.translationService.translate(e) : this.translationService.translate("File is still processing. View and download will be available shortly.");
  }
  getLessonResourceTypeLabel(t) {
    let e = this.getLessonResourceCategory(t);
    return e === "pdf" ? this.translationService.translate("PDF") : e === "image" ? this.translationService.translate("Image") : e === "video" ? this.translationService.translate("Video") : e === "presentation" ? this.translationService.translate("Presentation") : e === "word" ? this.translationService.translate("Word") : e === "sheet" ? this.translationService.translate("Spreadsheet") : this.translationService.translate("Document");
  }
  getLessonResourceTypeIcon(t) {
    let e = this.getLessonResourceCategory(t);
    return e === "pdf" ? "mdi-file-pdf-box" : e === "image" ? "mdi-file-image" : e === "video" ? "mdi-file-video" : e === "presentation" ? "mdi-file-powerpoint" : e === "word" ? "mdi-file-word" : e === "sheet" ? "mdi-file-excel" : "mdi-file-document-outline";
  }
  getLessonResourceCardClass(t) {
    return `lesson-resource-card--${this.getLessonResourceCategory(t)}`;
  }
  formatLessonResourceSize(t) {
    if (!t || t <= 0) return "-";
    let e = ["B", "KB", "MB", "GB"], n = t, i = 0;
    for (; n >= 1024 && i < e.length - 1; ) n /= 1024, i += 1;
    return `${n >= 10 || i === 0 ? n.toFixed(0) : n.toFixed(1)} ${e[i]}`;
  }
  getLessonResourcePreviewUrl(t, e = "default") {
    let n = this.getLessonResourceOpenUrl(t, e);
    if (!n) return "";
    let i = this.getLessonResourceCategory(t);
    return i === "presentation" || i === "word" || i === "sheet" ? `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(n)}` : n;
  }
  getLessonResourceDownloadUrl(t, e = "default") {
    let n = this.getLessonResourceFileUrl(t, e);
    return e === "default" && this.getLessonResourceCategory(t) === "pdf" && n ? n : this.getLessonResourceOpenUrl(t, e) || n;
  }
  getLessonResourceFileUrl(t, e = "default") {
    return this.resolveResourceUrl(e === "native" ? t?.resource?.nativeFilePath || "" : t?.resource?.fileUrl || this.getDefaultLessonResourcePath(t?.resource) || "");
  }
  buildLessonResourceFileName(t, e, n) {
    let o = `${(t?.resource?.titleEn || t?.resource?.titleNative || t?.resourceId || "lesson-resource").toString().trim() || "lesson-resource"}${n === "native" ? "-native" : ""}`.replace(/[\\/:*?"<>|]+/g, "-"), g = e.split("?")[0], I = g.includes(".") ? g.split(".").pop()?.trim() : "";
    return I ? `${o}.${I}` : `${o}.file`;
  }
  isVideoFile(t) {
    if (!t) return false;
    let e = Array.isArray(t) ? t[0] : t;
    if (!e) return false;
    let n = (e.type || "").toLowerCase(), i = e.name.toLowerCase();
    return n.startsWith("video/") || /\.(mp4|mkv|avi|mov|webm)$/i.test(i);
  }
  refreshUploadedResourceUrls(t) {
    return h(this, null, function* () {
      let e = this.resolveUploadedResourceId(t);
      for (let n = 0; n < this.uploadPollMaxAttempts; n += 1) {
        yield this.loadResources();
        let i = e ? this.resources.find((o) => o.id === e || o.resourceId === e || o.resource?.id === e) : null;
        if (!e) return this.resources.some((o) => this.hasResolvedResourceUrls(o));
        if (i && this.hasResolvedResourceUrls(i)) return true;
        yield this.delay(this.uploadPollIntervalMs);
      }
      return false;
    });
  }
  resolveUploadedResourceId(t) {
    let e = t?.data ?? t ?? {}, n = e?.resource ?? e, i = n?.id ?? n?.resourceId ?? e?.resourceId ?? e?.id;
    return i != null ? String(i) : null;
  }
  hasResolvedResourceUrls(t) {
    return this.isLessonResourceReady(t);
  }
  isLessonResourceReady(t) {
    return ue({ status: t?.resource?.status, ingestionStatus: t?.ingestionStatus, defaultUrl: this.getLessonResourceOpenUrl(t, "default"), nativeUrl: this.getLessonResourceOpenUrl(t, "native"), requiresNative: true });
  }
  translateIngestionStatus(t) {
    let e = (t ?? "").toString().trim().toLowerCase();
    return e ? e === "pending" ? this.translationService.translate("Pending") : e === "processing" || e === "in_progress" || e === "uploading" ? this.translationService.translate("Processing...") : e === "completed" || e === "complete" || e === "success" || e === "succeeded" || e === "ingested" ? this.translationService.translate("Completed") : e === "failed" || e === "error" ? this.translationService.translate("Failed") : e === "active" ? this.translationService.translate("Active") : e === "inactive" ? this.translationService.translate("Inactive") : t?.toString() || "-" : "-";
  }
  delay(t) {
    return new Promise((e) => setTimeout(e, t));
  }
  getDefaultLessonResourcePath(t) {
    return (t?.filePath ?? "").toString().trim();
  }
  resolveResourceUrl(t) {
    let e = (t ?? "").toString().trim();
    if (!e) return "";
    if (/^https?:\/\//i.test(e)) return e;
    let n = e.replace(/^\/+/, ""), i = (te.baseUrl ?? te.programServiceBaseUrl ?? "").replace(/\/+$/, "");
    return n.startsWith("media/") ? `${i}/${n}` : `${i}/media/${n}`;
  }
  static \u0275fac = function(e) {
    return new (e || r9)(C(Ne), C(le), C(X), C(Fe), C(G), C(Ee), C($), C(ke), C(rt));
  };
  static \u0275cmp = D({ type: r9, selectors: [["app-lesson-view"]], viewQuery: function(e, n) {
    if (e & 1 && W(en, 5), e & 2) {
      let i;
      K(i = J()) && (n.learningObjectiveDropdown = i.first);
    }
  }, standalone: true, features: [k], decls: 23, vars: 28, consts: [["learningObjectiveDropdown", ""], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "alert alert-info alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], [4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "showBackButton", "backButtonText", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "alert-dismissible", "fade", "show"], ["type", "button", 1, "btn-close", 3, "click"], ["role", "alert", 1, "alert", "alert-info", "alert-dismissible", "fade", "show"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], [1, "text-center", "py-5"], ["role", "status", 1, "spinner-border", "text-primary"], [1, "visually-hidden"], [3, "activeIndexChange", "activeIndex"], [3, "header"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [3, "formGroup"], [1, "col-md-6"], ["inputType", "dropdown", "parentFormControl", "topicId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "optionSelected", "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], ["inputType", "text", "parentFormControl", "code", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "text", "parentFormControl", "nameEn", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "text", "parentFormControl", "nameNative", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "textarea", "parentFormControl", "descriptionEn", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "textarea", "parentFormControl", "descriptionNative", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "number", "parentFormControl", "orderIndex", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], [1, "learning-objective-row"], [1, "learning-objective-row__field", 2, "margin-top", "5px"], ["optionId", "id", "optionValue", "displayName", 3, "selectionChange", "hasLabel", "dropdownLabel", "placeholder", "disabled", "data", "selectedOptions", "selectedDisplayOptions"], ["class", "text-danger small mt-1", 4, "ngIf"], ["class", "learning-objective-row__add-wrap mb-1", 4, "ngIf"], ["inputType", "dropdown", "parentFormControl", "isActive", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], ["inputType", "dropdown", "parentFormControl", "prerequisiteLessonId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], [1, "form-text", "text-muted", "d-block", "mt-1"], [1, "lesson-resource-section", "mb-4"], ["class", "lesson-resource-toolbar", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "lesson-resource-grid", 4, "ngIf"], [1, "mt-4", "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "small"], [1, "d-flex", "gap-2", "ms-auto"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "buttonText", "btnClick", 4, "ngIf"], [1, "text-danger", "small", "mt-1"], [1, "learning-objective-row__add-wrap", "mb-1"], ["type", "button", 1, "learning-objective-row__add-btn", 3, "click", "title"], ["aria-hidden", "true", 1, "fa", "fa-plus"], [1, "lesson-resource-toolbar"], ["type", "button", 1, "lesson-resource-add-btn", 3, "click", "title"], [1, "text-muted"], [1, "lesson-resource-grid"], ["class", "lesson-resource-card", 3, "ngClass", "click", "keydown.enter", "keydown.space", 4, "ngFor", "ngForOf"], [1, "lesson-resource-card", 3, "click", "keydown.enter", "keydown.space", "ngClass"], [1, "lesson-resource-card__top"], [1, "lesson-resource-card__icon-wrap"], [1, "lesson-resource-card__icon"], [1, "mdi", 3, "ngClass"], [1, "lesson-resource-card__title-group"], [1, "lesson-resource-card__title"], ["class", "lesson-resource-card__subtitle", 4, "ngIf"], [1, "lesson-resource-card__top-actions"], [1, "lesson-resource-card__badge"], ["class", "lesson-resource-card__delete-btn", "type", "button", 3, "title", "click", 4, "ngIf"], [1, "lesson-resource-card__content"], [1, "lesson-resource-card__headline"], ["class", "lesson-resource-card__subheadline", 4, "ngIf"], [1, "lesson-resource-card__description"], [1, "lesson-resource-card__meta"], [1, "lesson-resource-card__meta-item", "lesson-resource-card__meta-item--full"], [1, "lesson-resource-card__label"], [1, "lesson-resource-card__meta-item"], [1, "lesson-resource-card__state", 3, "ngClass"], [1, "lesson-resource-card__footer"], [1, "lesson-resource-card__footer-actions"], ["type", "button", 1, "lesson-resource-card__action-btn", 3, "click", "disabled", "title"], [1, "mdi", "mdi-eye-outline"], [1, "mdi", "mdi-download"], [1, "lesson-resource-card__filesize"], [1, "lesson-resource-card__subtitle"], ["type", "button", 1, "lesson-resource-card__delete-btn", 3, "click", "title"], [1, "fa-regular", "fa-trash-can"], [1, "lesson-resource-card__subheadline"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "btnClick", "buttonText"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal", "showBackButton", "backButtonText"]], template: function(e, n) {
    e & 1 && (s(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "span", 7), u(7), d(8, "aceTranslate"), d(9, "aceTranslate"), l()(), s(10, "div", 8)(11, "app-button", 9), d(12, "aceTranslate"), b("btnClick", function() {
      return n.goBack();
    }), l(), _(13, "app-breadcrumb", 10), d(14, "aceTranslate"), d(15, "aceTranslate"), d(16, "aceTranslate"), l()(), T(17, an, 3, 1, "div", 11)(18, on, 3, 1, "div", 12)(19, sn, 3, 1, "div", 13)(20, ln, 5, 3, "div", 14)(21, _n, 75, 117, "ng-container", 15)(22, yn, 2, 8, "app-dialog-container", 16), l()()()()), e & 2 && (a(7), w(" ", n.isEditMode ? p(8, 9, "Edit Lesson") : p(9, 11, "Lesson Details"), " "), a(4), c("buttonText", p(12, 13, "Back to Lessons")), a(2), c("items", re(25, ot, L(21, tn, p(14, 15, "Lessons")), L(23, nn, n.isEditMode ? p(15, 17, "Edit Lesson") : p(16, 19, "Lesson Details")))), a(4), c("ngIf", n.errorMessage), a(), c("ngIf", n.infoMessage), a(), c("ngIf", n.successMessage), a(), c("ngIf", n.loading), a(), c("ngIf", !n.loading && n.lesson), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, Le, se, A, je, Oe, Re, De, B, ae, z, ce, it, pe, de, U], styles: [`

.learning-objective-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}
.learning-objective-row__field[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
}
.learning-objective-row__add-wrap[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-end;
  height: 100%;
}
.learning-objective-row__add-btn[_ngcontent-%COMP%] {
  width: 30px;
  height: 30px;
  border: 1px solid #5bc47a;
  border-radius: 8px;
  background: #fff;
  color: #2fa45c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.learning-objective-row__add-btn[_ngcontent-%COMP%]:hover {
  background: #f2fbf5;
  border-color: #3fb567;
}
.learning-objective-row__add-btn[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(63, 181, 103, 0.2);
}
.lesson-resource-section[_ngcontent-%COMP%] {
  margin-top: 0.5rem;
  --resource-surface: #ffffff;
  --resource-border: #e9edf5;
  --resource-shadow: 0 12px 32px rgba(80, 98, 138, 0.12);
  --resource-shadow-hover: 0 18px 38px rgba(80, 98, 138, 0.18);
  --resource-text: #1f2a44;
  --resource-muted: #67748e;
  --resource-line: #edf1f7;
}
.lesson-resource-toolbar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1rem;
}
.lesson-resource-add-btn[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: 1px solid #5bc47a;
  border-radius: 8px;
  background: #fff;
  color: #2fa45c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.lesson-resource-add-btn[_ngcontent-%COMP%]:hover {
  background: #f2fbf5;
  border-color: #3fb567;
}
.lesson-resource-add-btn[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(63, 181, 103, 0.2);
}
.lesson-resource-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.7rem;
}
.lesson-resource-card[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--resource-border);
  border-radius: 1.1rem;
  padding: 0.8rem;
  background: var(--resource-surface);
  box-shadow: var(--resource-shadow);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-height: 255px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}
.lesson-resource-card[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 100%;
  width: 100%;
  pointer-events: none;
  background:
    radial-gradient(
      circle at top right,
      rgba(99, 102, 241, 0.08),
      transparent 34%),
    radial-gradient(
      circle at bottom left,
      rgba(14, 165, 233, 0.08),
      transparent 28%);
}
.lesson-resource-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-4px);
  box-shadow: var(--resource-shadow-hover);
  border-color: #d8deeb;
}
.lesson-resource-card[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(251, 146, 60, 0.16), var(--resource-shadow-hover);
}
.lesson-resource-card--disabled[_ngcontent-%COMP%] {
  cursor: default;
}
.lesson-resource-card--disabled[_ngcontent-%COMP%]:hover {
  transform: none;
}
.lesson-resource-card__top[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.7rem;
}
.lesson-resource-card__icon-wrap[_ngcontent-%COMP%] {
  display: block;
  min-width: 0;
}
.lesson-resource-card__icon[_ngcontent-%COMP%] {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f4f6fb;
  color: var(--resource-text);
  font-size: 1.1rem;
  flex: 0 0 auto;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
.lesson-resource-card__top-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}
.lesson-resource-card__badge[_ngcontent-%COMP%] {
  padding: 0.28rem 0.55rem;
  border-radius: 999px;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: #eef2ff;
  color: #3730a3;
}
.lesson-resource-card__content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 1 1 auto;
  padding-top: 0.2rem;
}
.lesson-resource-card__title[_ngcontent-%COMP%], 
.lesson-resource-card__subtitle[_ngcontent-%COMP%] {
  display: none;
}
.lesson-resource-card__headline[_ngcontent-%COMP%] {
  font-size: clamp(0.95rem, 1.1vw, 1.1rem);
  font-weight: 500;
  color: var(--resource-text);
  line-height: 1.08;
  letter-spacing: -0.03em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lesson-resource-card__subheadline[_ngcontent-%COMP%] {
  color: #44516d;
  font-size: 0.7rem;
  margin-top: 0.15rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lesson-resource-card__description[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--resource-muted);
  font-size: 0.68rem;
  line-height: 1.25;
  margin-top: 0.3rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lesson-resource-card__meta[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  padding: 0.65rem 0 0;
  border-top: 1px solid var(--resource-line);
}
.lesson-resource-card__meta-item--full[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.lesson-resource-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  display: block;
  color: var(--resource-text);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4;
  word-break: break-word;
}
.lesson-resource-card__label[_ngcontent-%COMP%] {
  display: block;
  margin-bottom: 0.15rem;
  color: #90a0bb;
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}
.lesson-resource-card__state[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.4;
}
.lesson-resource-card__state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  line-height: 1;
}
.lesson-resource-card__state[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}
.lesson-resource-card__state--enabled[_ngcontent-%COMP%] {
  color: #16a34a;
}
.lesson-resource-card__state--disabled[_ngcontent-%COMP%] {
  color: #dc2626;
}
.lesson-resource-card__state[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.lesson-resource-card__state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.82rem;
  line-height: 1;
}
.lesson-resource-card__state--enabled[_ngcontent-%COMP%], 
.lesson-resource-card__state--enabled[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #16a34a;
}
.lesson-resource-card__state--disabled[_ngcontent-%COMP%], 
.lesson-resource-card__state--disabled[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #dc2626;
}
.lesson-resource-card__footer[_ngcontent-%COMP%] {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding-top: 0.1rem;
}
.lesson-resource-card__footer-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}
.lesson-resource-card__action-btn[_ngcontent-%COMP%] {
  border: 0;
  background: transparent;
  color: #6d28d9;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease, opacity 0.2s ease;
}
.lesson-resource-card__action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: #5b21b6;
}
.lesson-resource-card__action-btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.lesson-resource-card__filesize[_ngcontent-%COMP%] {
  color: #7b8aa5;
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
}
.lesson-resource-card__delete-btn[_ngcontent-%COMP%] {
  width: 2.15rem;
  height: 2.15rem;
  border: 1px solid #fecaca;
  border-radius: 0.85rem;
  background: #fff5f5;
  color: #dc2626;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.lesson-resource-card--pdf[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #fef2f2;
  color: #dc2626;
}
.lesson-resource-card--pdf[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #fee2e2;
  color: #b91c1c;
}
.lesson-resource-card--image[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #eff6ff;
  color: #2563eb;
}
.lesson-resource-card--image[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #dbeafe;
  color: #1d4ed8;
}
.lesson-resource-card--video[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #ecfeff;
  color: #0891b2;
}
.lesson-resource-card--video[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #cffafe;
  color: #0f766e;
}
.lesson-resource-card--presentation[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #fff7ed;
  color: #ea580c;
}
.lesson-resource-card--presentation[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #fed7aa;
  color: #c2410c;
}
.lesson-resource-card--word[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #eff6ff;
  color: #1d4ed8;
}
.lesson-resource-card--word[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #bfdbfe;
  color: #1e40af;
}
.lesson-resource-card--sheet[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #ecfdf5;
  color: #16a34a;
}
.lesson-resource-card--sheet[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #bbf7d0;
  color: #15803d;
}
.lesson-resource-card--document[_ngcontent-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #f8fafc;
  color: #475569;
}
.lesson-resource-card--document[_ngcontent-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: #e2e8f0;
  color: #334155;
}
@media (max-width: 576px) {
  .lesson-resource-card[_ngcontent-%COMP%] {
    min-height: 235px;
    padding: 0.75rem;
  }
  .lesson-resource-card__top[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .lesson-resource-card__top-actions[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: space-between;
  }
  .lesson-resource-card__meta[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .lesson-resource-card__footer[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
  }
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-section[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-section[_ngcontent-%COMP%] {
  --resource-surface: #1f2028;
  --resource-border: rgba(148, 163, 184, 0.18);
  --resource-shadow: 0 18px 44px rgba(2, 6, 23, 0.34);
  --resource-shadow-hover: 0 22px 52px rgba(2, 6, 23, 0.42);
  --resource-text: #f8fafc;
  --resource-muted: #cbd5e1;
  --resource-line: rgba(148, 163, 184, 0.18);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-add-btn[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-add-btn[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .learning-objective-row__add-btn[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .learning-objective-row__add-btn[_ngcontent-%COMP%] {
  background: #252630;
  border-color: rgba(91, 196, 122, 0.45);
  color: #86efac;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-add-btn[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-add-btn[_ngcontent-%COMP%]:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]   .learning-objective-row__add-btn[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .learning-objective-row__add-btn[_ngcontent-%COMP%]:hover {
  background: rgba(34, 197, 94, 0.16);
  border-color: rgba(74, 222, 128, 0.56);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card[_ngcontent-%COMP%]:hover {
  border-color: rgba(148, 163, 184, 0.3);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__icon[_ngcontent-%COMP%] {
  background: #252630;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__badge[_ngcontent-%COMP%] {
  background: rgba(99, 102, 241, 0.18);
  color: #c7d2fe;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__subheadline[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__subheadline[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__filesize[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__filesize[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__label[_ngcontent-%COMP%] {
  color: #94a3b8;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .lesson-resource-card__delete-btn[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .lesson-resource-card__delete-btn[_ngcontent-%COMP%] {
  background: rgba(127, 29, 29, 0.24);
  border-color: rgba(248, 113, 113, 0.26);
  color: #fca5a5;
}`] });
};
var Sn = (r14) => ({ label: r14, url: "/main/program-management/topics" }), Cn = (r14) => ({ label: r14 }), st = (r14, t) => [r14, t];
function wn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 17), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.errorMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function Tn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 19), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.infoMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.infoMessage, " ");
  }
}
function xn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 20), u(1), s(2, "button", 18), b("click", function() {
      y(e);
      let i = m();
      return S(i.successMessage = null);
    }), l()();
  }
  if (r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function Mn(r14, t) {
  r14 & 1 && (s(0, "div", 21)(1, "div", 22)(2, "span", 23), u(3), d(4, "aceTranslate"), l()()()), r14 & 2 && (a(3), f(p(4, 1, "Loading...")));
}
function Pn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 48)(1, "button", 49), d(2, "aceTranslate"), d(3, "aceTranslate"), b("click", function() {
      y(e);
      let i = m(2);
      return S(i.openUploadModal());
    }), _(4, "i", 50), l()();
  }
  r14 & 2 && (a(), c("title", p(2, 2, "Upload Resource")), j("aria-label", p(3, 4, "Upload Resource")));
}
function In(r14, t) {
  r14 & 1 && (s(0, "div", 51), u(1), d(2, "aceTranslate"), l()), r14 & 2 && (a(), w(" ", p(2, 1, "No records found"), " "));
}
function En(r14, t) {
  if (r14 & 1 && (s(0, "div", 80), u(1), l()), r14 & 2) {
    let e = m().$implicit;
    a(), w(" ", e.resource == null ? null : e.resource.titleNative, " ");
  }
}
function Ln(r14, t) {
  r14 & 1 && _(0, "i", 84);
}
function Nn(r14, t) {
  r14 & 1 && _(0, "i", 85);
}
function Rn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "button", 81), d(1, "aceTranslate"), d(2, "aceTranslate"), b("click", function(i) {
      y(e);
      let o = m().$implicit, g = m(3);
      return i.stopPropagation(), S(g.confirmDeleteResource(i, o.resourceId));
    }), T(3, Ln, 1, 0, "i", 82)(4, Nn, 1, 0, "i", 83), l();
  }
  if (r14 & 2) {
    let e = m().$implicit, n = m(3);
    c("disabled", n.deletingResourceId === e.resourceId)("title", p(1, 5, "Delete")), j("aria-label", p(2, 7, "Delete")), a(3), c("ngIf", n.deletingResourceId !== e.resourceId), a(), c("ngIf", n.deletingResourceId === e.resourceId);
  }
}
function On(r14, t) {
  if (r14 & 1 && (s(0, "div", 86)(1, "span"), u(2), l()()), r14 & 2) {
    let e = m().$implicit;
    a(), j("title", e.resource == null ? null : e.resource.titleNative), a(), w(" ", e.resource == null ? null : e.resource.titleNative, " ");
  }
}
function Dn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 54), b("click", function() {
      let i = y(e).$implicit, o = m(3);
      return S(o.openResourceDetails(i));
    })("keydown.enter", function() {
      let i = y(e).$implicit, o = m(3);
      return S(o.openResourceDetails(i));
    })("keydown.space", function(i) {
      let o = y(e).$implicit, g = m(3);
      return i.preventDefault(), S(g.openResourceDetails(o));
    }), s(1, "div", 55)(2, "div", 56)(3, "div", 57), _(4, "i", 58), l(), s(5, "div", 59)(6, "div", 60), u(7), d(8, "aceTranslate"), l(), T(9, En, 2, 1, "div", 61), l()(), s(10, "div", 62)(11, "span", 63), u(12), d(13, "aceTranslate"), l(), T(14, Rn, 5, 9, "button", 64), l()(), s(15, "div", 65)(16, "div", 66)(17, "span"), d(18, "aceTranslate"), u(19), d(20, "aceTranslate"), l()(), T(21, On, 3, 2, "div", 67), s(22, "p", 68)(23, "span"), u(24), l()()(), s(25, "div", 69)(26, "div", 70)(27, "span", 71), u(28), d(29, "aceTranslate"), l(), s(30, "strong"), u(31), l()(), s(32, "div", 72)(33, "span", 71), u(34), d(35, "aceTranslate"), l(), s(36, "span", 73), _(37, "i", 58), s(38, "strong"), u(39), l()()(), s(40, "div", 72)(41, "span", 71), u(42), d(43, "aceTranslate"), l(), s(44, "span", 73), _(45, "i", 58), s(46, "strong"), u(47), l()()(), s(48, "div", 72)(49, "span", 71), u(50), d(51, "aceTranslate"), l(), s(52, "strong"), u(53), l()(), s(54, "div", 72)(55, "span", 71), u(56), d(57, "aceTranslate"), l(), s(58, "strong"), u(59), l()()(), s(60, "div", 74)(61, "div", 75)(62, "button", 76), d(63, "aceTranslate"), b("click", function(i) {
      let o = y(e).$implicit, g = m(3);
      return i.stopPropagation(), S(g.openResourceDetails(o));
    }), _(64, "i", 77), s(65, "span"), u(66), d(67, "aceTranslate"), l()(), s(68, "button", 76), d(69, "aceTranslate"), b("click", function(i) {
      let o = y(e).$implicit, g = m(3);
      return S(g.downloadResourceFile(i, o));
    }), _(70, "i", 78), s(71, "span"), u(72), d(73, "aceTranslate"), l()()(), s(74, "div", 79), u(75), l()()();
  }
  if (r14 & 2) {
    let e = t.$implicit, n = m(3);
    c("ngClass", re(62, st, n.getResourceCardClass(e), n.hasResourceFile(e) ? "" : "topic-resource-card--disabled")), j("role", "button")("tabindex", 0), a(4), c("ngClass", n.getResourceTypeIcon(e)), a(3), w(" ", (e.resource == null ? null : e.resource.titleEn) || (e.resource == null ? null : e.resource.titleNative) || p(8, 36, "Document"), " "), a(2), c("ngIf", e.resource == null ? null : e.resource.titleNative), a(3), w(" ", p(13, 38, n.getResourceTypeLabel(e)), " "), a(2), c("ngIf", n.isEditMode), a(3), j("title", (e.resource == null ? null : e.resource.titleEn) || (e.resource == null ? null : e.resource.titleNative) || p(18, 40, "Document")), a(2), w(" ", (e.resource == null ? null : e.resource.titleEn) || (e.resource == null ? null : e.resource.titleNative) || p(20, 42, "Document"), " "), a(2), c("ngIf", e.resource == null ? null : e.resource.titleNative), a(2), j("title", (e.resource == null ? null : e.resource.description) || "-"), a(), w(" ", (e.resource == null ? null : e.resource.description) || "-", " "), a(4), f(p(29, 44, "Author")), a(3), f((e.resource == null ? null : e.resource.uploadedBy) || "-"), a(3), f(p(35, 46, "Learner View")), a(2), c("ngClass", e.resource != null && e.resource.isVisibleToLearners ? "topic-resource-card__state--enabled" : "topic-resource-card__state--disabled"), a(), c("ngClass", e.resource != null && e.resource.isVisibleToLearners ? "mdi-check-circle" : "mdi-close-circle"), a(2), f(n.getLearnerViewStatus(e)), a(3), f(p(43, 48, "Learner Download")), a(2), c("ngClass", e.resource != null && e.resource.isDownloadable ? "topic-resource-card__state--enabled" : "topic-resource-card__state--disabled"), a(), c("ngClass", e.resource != null && e.resource.isDownloadable ? "mdi-check-circle" : "mdi-close-circle"), a(2), f(n.getLearnerDownloadStatus(e)), a(3), f(p(51, 50, "Status")), a(3), f(n.translateResourceFileStatus(e)), a(3), f(p(57, 52, "Ingestion Status")), a(3), f(n.translateResourceStatus(e)), a(3), c("disabled", !n.hasResourceFile(e))("title", n.getResourceActionTitle(e, "View")), j("aria-label", p(63, 54, "View")), a(4), f(p(67, 56, "View")), a(2), c("disabled", !n.canDownloadResource(e))("title", n.getResourceActionTitle(e, "Download")), j("aria-label", p(69, 58, "Download")), a(4), f(p(73, 60, "Download")), a(3), w(" ", n.formatFileSize(e.resource == null ? null : e.resource.fileSizeBytes), " ");
  }
}
function Fn(r14, t) {
  if (r14 & 1 && (s(0, "div", 52), T(1, Dn, 76, 65, "div", 53), l()), r14 & 2) {
    let e = m(2);
    a(), c("ngForOf", e.resources);
  }
}
function jn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-button", 87), d(1, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m(2);
      return S(i.saveTopic());
    }), l();
  }
  r14 & 2 && c("buttonText", p(1, 1, "Save"));
}
function kn(r14, t) {
  if (r14 & 1) {
    let e = P();
    Ce(0), s(1, "app-tab-view", 24), Pe("activeIndexChange", function(i) {
      y(e);
      let o = m();
      return Me(o.activeTabIndex, i) || (o.activeTabIndex = i), S(i);
    }), s(2, "app-tab-panel", 25), d(3, "aceTranslate"), s(4, "div", 26)(5, "div", 27)(6, "h6", 28), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 29)(10, "form", 30)(11, "div", 1)(12, "div", 31), _(13, "app-input", 32), d(14, "aceTranslate"), d(15, "aceTranslate"), l(), s(16, "div", 31), _(17, "app-input", 33), d(18, "aceTranslate"), l(), s(19, "div", 31), _(20, "app-input", 34), d(21, "aceTranslate"), l(), s(22, "div", 31), _(23, "app-input", 35), d(24, "aceTranslate"), l(), s(25, "div", 31), _(26, "app-input", 36), d(27, "aceTranslate"), l(), s(28, "div", 31), _(29, "app-input", 37), d(30, "aceTranslate"), l()()()()(), s(31, "div", 26)(32, "div", 27)(33, "h6", 28), u(34), d(35, "aceTranslate"), l()(), s(36, "div", 29)(37, "form", 30)(38, "div", 1)(39, "div", 31), _(40, "app-input", 38), d(41, "aceTranslate"), d(42, "aceTranslate"), l()()()()()(), s(43, "app-tab-panel", 25), d(44, "aceTranslate"), s(45, "div", 39), T(46, Pn, 5, 6, "div", 40)(47, In, 3, 3, "div", 41)(48, Fn, 2, 1, "div", 42), l()()(), s(49, "div", 43)(50, "div", 44), u(51), d(52, "aceTranslate"), l(), s(53, "div", 45)(54, "app-button", 46), d(55, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m();
      return S(i.goBack());
    }), l(), T(56, jn, 2, 3, "app-button", 47), l()(), we();
  }
  if (r14 & 2) {
    let e = m();
    a(), xe("activeIndex", e.activeTabIndex), a(), c("header", p(3, 53, "Topic Information")), a(5), f(p(8, 55, "Topic Information")), a(3), c("formGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(14, 57, "Subject"))("inputPlaceholder", p(15, 59, "-- Select Subject --"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form)("dropdownData", e.subjects), a(4), c("hasLabel", true)("inputLabel", p(18, 61, "Order"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(21, 63, "Topic Name (EN)"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(24, 65, "Topic Name (Native)"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(27, 67, "Topic Description (EN)"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(30, 69, "Topic Description (Native)"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form), a(5), f(p(35, 71, "Settings")), a(3), c("formGroup", e.form), a(3), c("hasLabel", true)("inputLabel", p(41, 73, "Active"))("inputPlaceholder", p(42, 75, "-- Select Status --"))("disabledInput", !e.isEditMode)("modeType", e.isEditMode ? "update" : "view")("parentFormGroup", e.form)("dropdownData", e.activeOptions), a(3), c("header", p(44, 77, "Topic Resources")), a(3), c("ngIf", e.isEditMode), a(), c("ngIf", e.resources.length === 0), a(), c("ngIf", e.resources.length > 0), a(3), Te(" ", p(52, 79, "Last Updated On"), ": ", e.lastUpdatedDisplayText, " "), a(3), c("buttonText", p(55, 81, "Cancel")), a(2), c("ngIf", e.isEditMode);
  }
}
function An(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 88), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
function Vn(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "div", 89)(1, "div", 90), d(2, "aceTranslate"), s(3, "div", 91), u(4), d(5, "aceTranslate"), l(), s(6, "div", 92), u(7), d(8, "aceTranslate"), l(), s(9, "div", 93)(10, "app-button", 94), d(11, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m();
      return S(i.cancelDeleteResource());
    }), l(), s(12, "app-button", 46), d(13, "aceTranslate"), b("btnClick", function() {
      y(e);
      let i = m();
      return S(i.confirmDeleteResourceAction());
    }), l()()()();
  }
  r14 & 2 && (a(), j("aria-label", p(2, 5, "Confirm Delete")), a(3), f(p(5, 7, "Confirm Delete")), a(3), f(p(8, 9, "Are you sure you want to delete this record?")), a(3), c("buttonText", p(11, 11, "Cancel")), a(2), c("buttonText", p(13, 13, "Delete")));
}
var _e = class r10 {
  constructor(t, e, n, i, o, g, I, x) {
    this.http = t;
    this.route = e;
    this.router = n;
    this.fb = i;
    this.curriculumService = o;
    this.cdr = g;
    this.modal = I;
    this.toastr = x;
  }
  translationService = E(V);
  topicId = "";
  topic = null;
  resources = [];
  lessons = [];
  lessonTblData = [];
  isEditMode = false;
  subjects = [];
  lessonTblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "code", displayName: this.translationService.translate("Code"), actualName: "code", property: "code", canExport: true, canSort: true }, { fieldName: "nameEn", displayName: this.translationService.translate("Lesson Name"), actualName: "nameEn", property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: this.translationService.translate("Lesson Name (Native)"), actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "orderIndex", displayName: this.translationService.translate("Order"), actualName: "orderIndex", property: "orderIndex", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Status"), actualName: "isActiveText", property: "isActiveText", canExport: true, canSort: true, severityInfo: H }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  loading = true;
  errorMessage = null;
  infoMessage = null;
  successMessage = null;
  lastUpdatedDisplayText = "\u2014";
  deletingResourceId = null;
  showDeleteConfirm = false;
  pendingDeleteResourceId = null;
  activeOptions = [{ id: true, displayName: this.translationService.translate("Active") }, { id: false, displayName: this.translationService.translate("Inactive") }];
  form;
  wakeScheduled = false;
  uploadPollIntervalMs = 15e3;
  uploadPollMaxAttempts = 48;
  activeTabIndex = 0;
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  ngOnInit() {
    return h(this, null, function* () {
      if (this.isEditMode = this.route.snapshot.url.some((t) => t.path === "edit"), this.buildForm(), this.topicId = this.route.snapshot.paramMap.get("id") ?? "", !this.topicId) {
        this.errorMessage = this.translationService.translate("No topic ID provided."), this.loading = false;
        return;
      }
      yield Promise.all([this.loadSubjects(), this.loadTopic(), this.loadResources(), this.loadLessons()]), this.loading = false;
    });
  }
  buildForm() {
    let t = !this.isEditMode;
    this.form = this.fb.group({ id: [{ value: null, disabled: true }], subjectId: [{ value: null, disabled: t }], nameEn: [{ value: null, disabled: t }], nameNative: [{ value: null, disabled: t }], descriptionEn: [{ value: null, disabled: t }], descriptionNative: [{ value: null, disabled: t }], orderIndex: [{ value: null, disabled: t }], isActive: [{ value: false, disabled: t }] });
  }
  patchForm() {
    this.topic && (this.form.patchValue({ id: this.topic.id ?? null, subjectId: this.topic.subjectId ?? null, nameEn: this.topic.nameEn ?? null, nameNative: this.topic.nameNative ?? null, descriptionEn: this.topic.descriptionEn ?? null, descriptionNative: this.topic.descriptionNative ?? null, orderIndex: this.topic.orderIndex ?? null, isActive: this.topic.isActive ?? false }, { emitEvent: false }), this.isEditMode || this.form.disable({ emitEvent: false }), this.wakeInputs());
  }
  wakeInputs() {
    this.wakeScheduled || (this.wakeScheduled = true, setTimeout(() => {
      this.wakeScheduled = false, this.form.enable({ emitEvent: false }), Object.keys(this.form.controls).forEach((t) => {
        let e = this.form.get(t);
        e && e.setValue(e.value, { emitEvent: true });
      }), this.isEditMode || this.form.disable({ emitEvent: false }), this.form.get("id")?.disable({ emitEvent: false }), this.cdr.detectChanges();
    }, 0));
  }
  loadTopic() {
    return h(this, null, function* () {
      try {
        let t = yield v(this.curriculumService.getTopicById(this.topicId)), e = t?.data ?? t;
        this.topic = e, this.lastUpdatedDisplayText = Ae(this.topic?.updatedAt), this.patchForm();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load topic details."), this.lastUpdatedDisplayText = "\u2014";
      }
    });
  }
  loadSubjects() {
    return h(this, null, function* () {
      try {
        let [t, e, n] = yield Promise.all([v(this.curriculumService.getSubjects(0, 1e3)), v(this.curriculumService.getProgramStages(0, 1e3)), v(this.curriculumService.getPrograms(0, 1e3))]), i = this.normalizeList(e), o = this.normalizeList(n), g = new Map(i.map((x) => [x.id, x])), I = new Map(o.map((x) => [x.id, x]));
        this.subjects = this.normalizeList(t).filter((x) => x.isActive).map((x) => R(N({}, x), { displayName: this.buildSubjectDisplayName(x, g, I) }));
      } catch {
        this.subjects = [];
      }
    });
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : t && Array.isArray(t.content) ? t.content : [];
  }
  buildSubjectDisplayName(t, e, n) {
    let i = e.get(t.programStageId), o = i ? n.get(i.programId)?.nameEn : "", g = i?.nameEn ?? t.programStageNameEn ?? "";
    return [o, g, t.nameEn].filter(Boolean).join(" / ") || t.id || "";
  }
  loadResources() {
    return h(this, null, function* () {
      try {
        let t = yield v(this.curriculumService.getTopicResources(this.topicId)), e = t?.data ?? t;
        this.resources = Array.isArray(e) ? e : [];
      } catch {
        this.resources = [], this.errorMessage = this.translationService.translate("Failed to load resources.");
      }
    });
  }
  loadLessons() {
    return h(this, null, function* () {
      try {
        let t = yield v(this.curriculumService.getLessonsByTopic(this.topicId)), e = t?.data ?? t;
        this.lessons = Array.isArray(e) ? e : [], this.refreshLessonTable();
      } catch {
        this.lessons = [], this.lessonTblData = [], this.errorMessage = this.translationService.translate("Failed to load lessons.");
      }
    });
  }
  refreshLessonTable() {
    this.lessonTblData = this.lessons.map((t, e) => R(N({}, t), { rowNumber: e + 1, isActiveText: t.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  openUploadModal() {
    this.modalTitle = this.translationService.translate("Upload Resource");
    let t = this.modal.getComponentByName("TopicResourceUploadFormComponent");
    if (!t) {
      this.errorMessage = this.translationService.translate("TopicResourceUploadFormComponent is not registered.");
      return;
    }
    this.dialogParams = { onSave: (e) => this.handleUpload(e), onCancel: () => this.closeDialog() }, this.dialogComponent = t;
  }
  openLessonModal(t, e) {
    this.modalTitle = t === "create" ? this.translationService.translate("Add Lesson") : t === "edit" ? this.translationService.translate("Edit Lesson") : this.translationService.translate("Lesson Details");
    let n = this.modal.getComponentByName("LessonFormComponent");
    if (!n) {
      this.errorMessage = this.translationService.translate("LessonFormComponent is not registered.");
      return;
    }
    this.dialogParams = { mode: t, lessonId: e?.id ?? null, lessonData: e ?? null, topicId: this.topicId, existingLessons: this.lessons, onSave: (i) => this.handleLessonSave(t, i), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
  }
  handleLessonSave(t, e) {
    return h(this, null, function* () {
      if (t !== "view") {
        this.errorMessage = null, this.successMessage = null;
        try {
          if (t === "create") yield v(this.curriculumService.createLesson(e)), this.successMessage = this.translationService.translate("Lesson created successfully.");
          else {
            let n = e?.id;
            if (!n) {
              this.errorMessage = this.translationService.translate("Missing lesson id.");
              return;
            }
            yield v(this.curriculumService.updateLesson(n, e)), this.successMessage = this.translationService.translate("Lesson updated successfully.");
          }
          yield this.loadLessons(), this.closeDialog();
        } catch {
          this.errorMessage = t === "create" ? this.translationService.translate("Failed to create lesson.") : this.translationService.translate("Failed to update lesson.");
        }
      }
    });
  }
  handleUpload(t) {
    return h(this, null, function* () {
      this.errorMessage = null, this.infoMessage = null, this.successMessage = null;
      let e = this.translationService.translate("Upload started in the background. You can continue working while it finishes."), n = this.translationService.translate("Failed to upload resource."), i = this.isVideoFile(t.file) && this.isVideoFile(t.nativeFile) ? `${this.translationService.translate("Uploaded videos:")} ${t.file.name} / ${t.nativeFile.name}` : this.translationService.translate("Resource uploaded successfully.");
      this.infoMessage = e, this.closeDialog(), this.toastr.info(e, void 0, { positionClass: "toast-top-right" }), this.curriculumService.uploadTopicResource(this.topicId, t.file, t.nativeFile, t.titleEn, t.titleNative, t.description, t.downloadable, t.visibleToLearners, false).subscribe({ next: (o) => h(this, null, function* () {
        this.infoMessage = null, this.successMessage = null, (yield this.refreshUploadedResourceUrls(o)) ? this.toastr.success(i, void 0, { positionClass: "toast-top-right" }) : this.infoMessage = this.translationService.translate("Resource is processing.");
      }), error: (o) => {
        this.infoMessage = null, this.errorMessage = o?.error?.message ?? o?.message ?? n, this.toastr.error(this.errorMessage, void 0, { positionClass: "toast-top-right" });
      } });
    });
  }
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  openResourceDetails(t) {
    let e = this.modal.getComponentByName("TopicResourceViewFormComponent");
    if (!e) {
      this.errorMessage = this.translationService.translate("TopicResourceViewFormComponent is not registered.");
      return;
    }
    this.modalTitle = this.translationService.translate("Topic Resource Details"), this.dialogParams = { resourceData: t, onSave: (n) => this.handleResourceUpdate(t, n), onViewDefaultFile: (n) => this.viewResourceFile(n, "default"), onDownloadDefaultFile: (n) => this.downloadResourceFileVariant(n, "default"), onViewNativeFile: (n) => this.viewResourceFile(n, "native"), onDownloadNativeFile: (n) => this.downloadResourceFileVariant(n, "native"), onCancel: () => this.closeDialog() }, this.dialogComponent = e;
  }
  handleResourceUpdate(t, e) {
    return h(this, null, function* () {
      let n = t?.resource?.id;
      if (!n) {
        this.errorMessage = this.translationService.translate("Missing resource id.");
        return;
      }
      let i = { titleEn: e.titleEn, titleNative: e.titleNative, description: e.description, resourceType: t.resource.resourceType, status: t.resource.status, isDownloadable: e.downloadable, isVisibleToLearners: e.visibleToLearners };
      this.errorMessage = null, this.successMessage = null;
      try {
        yield v(this.curriculumService.updateResource(n, i)), this.successMessage = this.translationService.translate("Resource updated successfully."), yield this.loadResources(), this.closeDialog();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to update resource.");
      }
    });
  }
  viewResourceFile(t, e = "default") {
    let n = t?.data ?? t, i = this.getResourcePreviewUrl(n, e);
    i && window.open(i, "_blank", "noopener,noreferrer");
  }
  downloadResourceFile(t, e) {
    return h(this, null, function* () {
      t.stopPropagation(), yield this.downloadResourceFileVariant(e, "default");
    });
  }
  downloadResourceFileVariant(t, e) {
    return h(this, null, function* () {
      if (this.isScormResource(t)) {
        this.errorMessage = this.translationService.translate("SCORM download is not available.");
        return;
      }
      let n = this.getResourceDownloadUrl(t, e);
      if (!n) {
        this.errorMessage = this.translationService.translate(e === "native" ? "Native language file not available for this resource." : "File not available for this resource.");
        return;
      }
      this.errorMessage = null;
      try {
        let i = yield v(this.http.get(n, { responseType: "blob" })), o = URL.createObjectURL(i), g = document.createElement("a");
        g.href = o, g.download = this.buildResourceFileName(t, n, e), document.body.appendChild(g), g.click(), document.body.removeChild(g), URL.revokeObjectURL(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to download topic resource file.");
      }
    });
  }
  confirmDeleteResource(t, e) {
    t.stopPropagation(), !(!e || this.deletingResourceId) && (this.pendingDeleteResourceId = e, this.showDeleteConfirm = true);
  }
  cancelDeleteResource() {
    this.showDeleteConfirm = false, this.pendingDeleteResourceId = null;
  }
  confirmDeleteResourceAction() {
    if (!this.pendingDeleteResourceId) return;
    let t = this.pendingDeleteResourceId;
    this.showDeleteConfirm = false, this.pendingDeleteResourceId = null, this.deleteResource(t);
  }
  deleteResource = (t) => h(this, null, function* () {
    if (!(!t || this.deletingResourceId)) {
      this.errorMessage = null, this.successMessage = null, this.deletingResourceId = t;
      try {
        yield v(this.curriculumService.deleteTopicResource(this.topicId, t)), this.successMessage = this.translationService.translate("Resource unlinked successfully."), yield this.loadResources();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to unlink resource.");
      } finally {
        this.deletingResourceId = null;
      }
    }
  });
  deleteLesson = (t) => h(this, null, function* () {
    if (t) {
      this.errorMessage = null, this.successMessage = null;
      try {
        yield v(this.curriculumService.deleteLesson(t)), this.successMessage = this.translationService.translate("Lesson deleted successfully."), yield this.loadLessons();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to delete lesson.");
      }
    }
  });
  viewLesson(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/lessons/view", e.id]);
  }
  editLesson(t) {
    let e = t?.data ?? t;
    e?.id && this.router.navigate(["/main/program-management/lessons/edit", e.id]);
  }
  saveTopic() {
    return h(this, null, function* () {
      if (!this.isEditMode || !this.topic?.id) return;
      this.errorMessage = null, this.successMessage = null;
      let t = this.form.getRawValue(), e = R(N({}, this.topic), { subjectId: this.extractId(t.subjectId) ?? this.topic.subjectId, nameEn: t.nameEn, nameNative: t.nameNative, descriptionEn: t.descriptionEn, descriptionNative: t.descriptionNative, orderIndex: t.orderIndex, isActive: this.toBoolean(t.isActive) });
      try {
        yield v(this.curriculumService.updateTopic(this.topic.id, e)), this.successMessage = this.translationService.translate("Topic updated successfully."), yield this.loadTopic();
      } catch {
        this.errorMessage = this.translationService.translate("Failed to update topic.");
      }
    });
  }
  goBack() {
    this.router.navigate(["/main/program-management/topics"]);
  }
  toBoolean(t) {
    return typeof t == "boolean" ? t : typeof t == "string" ? t.toLowerCase() === "true" : t && typeof t == "object" && "id" in t ? this.toBoolean(t.id) : !!t;
  }
  extractId(t) {
    return t ? typeof t == "string" ? t : t.id ?? t.value ?? null : null;
  }
  translateResourceStatus(t) {
    return this.translateIngestionStatus(t?.ingestionStatus ?? t?.resource?.status);
  }
  translateResourceFileStatus(t) {
    let e = (t?.ingestionStatus ?? t?.resource?.status ?? "").toString().trim().toLowerCase();
    return e === "failed" || e === "error" ? this.translationService.translate("Failed") : this.isResourceReady(t) ? this.translationService.translate("Completed") : this.translationService.translate("Processing...");
  }
  getLearnerViewStatus(t) {
    return t?.resource?.isVisibleToLearners ? this.translationService.translate("Enabled") : this.translationService.translate("Disabled");
  }
  getLearnerDownloadStatus(t) {
    return t?.resource?.isDownloadable ? this.translationService.translate("Enabled") : this.translationService.translate("Disabled");
  }
  getResourceOpenUrl(t, e = "default") {
    return this.resolveResourceUrl(e === "native" ? t?.resource?.nativeFileViewUrl || t?.resource?.nativeFilePath || "" : t?.resource?.fileViewUrl || t?.resource?.fileUrl || this.getDefaultResourcePath(t?.resource) || "");
  }
  hasResourceFile(t) {
    return this.isResourceReady(t);
  }
  getResourceCategory(t) {
    let e = (t?.resource?.resourceType ?? "").toString().toLowerCase(), n = (t?.resource?.mimeType ?? "").toString().toLowerCase(), i = this.getResourceOpenUrl(t).toLowerCase();
    return e === "pdf" || n.includes("pdf") || i.endsWith(".pdf") ? "pdf" : e === "image" || n.startsWith("image/") ? "image" : e === "video" || n.startsWith("video/") ? "video" : n.includes("presentation") || n.includes("powerpoint") || /\.(ppt|pptx|pps|ppsx)$/i.test(i) ? "presentation" : n.includes("word") || n.includes("msword") || /\.(doc|docx|rtf)$/i.test(i) ? "word" : n.includes("excel") || n.includes("spreadsheet") || /\.(xls|xlsx|csv)$/i.test(i) ? "sheet" : "document";
  }
  isScormResource(t) {
    return (t?.resource?.resourceType ?? "").toString().trim().toLowerCase() === "scorm";
  }
  canDownloadResource(t) {
    return this.hasResourceFile(t) && !this.isScormResource(t);
  }
  getResourceActionTitle(t, e) {
    return this.isResourceReady(t) ? this.translationService.translate(e) : this.translationService.translate("File is still processing. View and download will be available shortly.");
  }
  getResourceTypeLabel(t) {
    let e = this.getResourceCategory(t);
    return e === "pdf" ? this.translationService.translate("PDF") : e === "image" ? this.translationService.translate("Image") : e === "video" ? this.translationService.translate("Video") : e === "presentation" ? this.translationService.translate("Presentation") : e === "word" ? this.translationService.translate("Word") : e === "sheet" ? this.translationService.translate("Spreadsheet") : this.translationService.translate("Document");
  }
  getResourceTypeIcon(t) {
    let e = this.getResourceCategory(t);
    return e === "pdf" ? "mdi-file-pdf-box" : e === "image" ? "mdi-file-image" : e === "video" ? "mdi-file-video" : e === "presentation" ? "mdi-file-powerpoint" : e === "word" ? "mdi-file-word" : e === "sheet" ? "mdi-file-excel" : "mdi-file-document-outline";
  }
  getResourceCardClass(t) {
    return `topic-resource-card--${this.getResourceCategory(t)}`;
  }
  formatFileSize(t) {
    if (!t || t <= 0) return "-";
    let e = ["B", "KB", "MB", "GB"], n = t, i = 0;
    for (; n >= 1024 && i < e.length - 1; ) n /= 1024, i += 1;
    return `${n >= 10 || i === 0 ? n.toFixed(0) : n.toFixed(1)} ${e[i]}`;
  }
  isResourceReady(t) {
    return ue({ status: t?.resource?.status, ingestionStatus: t?.ingestionStatus, defaultUrl: this.getResourceOpenUrl(t, "default"), nativeUrl: this.getResourceOpenUrl(t, "native"), requiresNative: true });
  }
  translateIngestionStatus(t) {
    let e = (t ?? "").toString().trim().toLowerCase();
    return e ? e === "pending" ? this.translationService.translate("Pending") : e === "processing" || e === "in_progress" || e === "uploading" ? this.translationService.translate("Processing...") : e === "completed" || e === "complete" || e === "success" || e === "succeeded" || e === "ingested" ? this.translationService.translate("Completed") : e === "failed" || e === "error" ? this.translationService.translate("Failed") : e === "active" ? this.translationService.translate("Active") : e === "inactive" ? this.translationService.translate("Inactive") : t?.toString() || "-" : "-";
  }
  getResourcePreviewUrl(t, e = "default") {
    let n = this.getResourceOpenUrl(t, e);
    if (!n) return "";
    let i = this.getResourceCategory(t);
    return i === "presentation" || i === "word" || i === "sheet" ? `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(n)}` : n;
  }
  getResourceDownloadUrl(t, e = "default") {
    let n = this.resolveResourceUrl(e === "native" ? t?.resource?.nativeFilePath || "" : t?.resource?.fileUrl || this.getDefaultResourcePath(t?.resource) || "");
    return e === "default" && this.getResourceCategory(t) === "pdf" && n ? n : this.getResourceOpenUrl(t, e) || n;
  }
  buildResourceFileName(t, e, n) {
    let o = `${(t?.resource?.titleEn || t?.resource?.titleNative || t?.resourceId || "topic-resource").toString().trim() || "topic-resource"}${n === "native" ? "-native" : ""}`.replace(/[\\/:*?"<>|]+/g, "-"), g = e.split("?")[0], I = g.includes(".") ? g.split(".").pop()?.trim() : "";
    return I ? `${o}.${I}` : `${o}.file`;
  }
  resolveResourceUrl(t) {
    let e = (t ?? "").toString().trim();
    if (!e) return "";
    if (/^https?:\/\//i.test(e)) return e;
    let n = e.replace(/^\/+/, ""), i = (te.baseUrl ?? te.programServiceBaseUrl ?? "").replace(/\/+$/, "");
    return n.startsWith("media/") ? `${i}/${n}` : `${i}/media/${n}`;
  }
  isVideoFile(t) {
    if (!t) return false;
    let e = (t.type || "").toLowerCase(), n = t.name.toLowerCase();
    return e.startsWith("video/") || /\.(mp4|mkv|avi|mov|webm)$/i.test(n);
  }
  refreshUploadedResourceUrls(t) {
    return h(this, null, function* () {
      let e = this.resolveUploadedResourceId(t);
      for (let n = 0; n < this.uploadPollMaxAttempts; n += 1) {
        yield this.loadResources();
        let i = e ? this.resources.find((o) => o.id === e || o.resourceId === e || o.resource?.id === e) : null;
        if (!e) return this.resources.some((o) => this.hasResolvedResourceUrls(o));
        if (i && this.hasResolvedResourceUrls(i)) return true;
        yield this.delay(this.uploadPollIntervalMs);
      }
      return false;
    });
  }
  resolveUploadedResourceId(t) {
    let e = t?.data ?? t ?? {}, n = e?.resource ?? e, i = n?.id ?? n?.resourceId ?? e?.resourceId ?? e?.id;
    return i != null ? String(i) : null;
  }
  hasResolvedResourceUrls(t) {
    return this.isResourceReady(t);
  }
  delay(t) {
    return new Promise((e) => setTimeout(e, t));
  }
  getDefaultResourcePath(t) {
    return (t?.filePath ?? "").toString().trim();
  }
  static \u0275fac = function(e) {
    return new (e || r10)(C(Ne), C(le), C(X), C(Fe), C(G), C(Ee), C($), C(ke));
  };
  static \u0275cmp = D({ type: r10, selectors: [["app-topic-view"]], standalone: true, features: [k], decls: 24, vars: 29, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "alert alert-info alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], [4, "ngIf"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["class", "topic-delete-modal-backdrop", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "alert-dismissible", "fade", "show"], ["type", "button", 1, "btn-close", 3, "click"], ["role", "alert", 1, "alert", "alert-info", "alert-dismissible", "fade", "show"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], [1, "text-center", "py-5"], ["role", "status", 1, "spinner-border", "text-primary"], [1, "visually-hidden"], [3, "activeIndexChange", "activeIndex"], [3, "header"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [3, "formGroup"], [1, "col-md-6"], ["inputType", "dropdown", "parentFormControl", "subjectId", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], ["inputType", "number", "parentFormControl", "orderIndex", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "text", "parentFormControl", "nameEn", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "text", "parentFormControl", "nameNative", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "textarea", "parentFormControl", "descriptionEn", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "textarea", "parentFormControl", "descriptionNative", 3, "hasLabel", "inputLabel", "disabledInput", "modeType", "parentFormGroup"], ["inputType", "dropdown", "parentFormControl", "isActive", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], [1, "topic-resource-section", "mb-4"], ["class", "topic-resource-toolbar", 4, "ngIf"], ["class", "text-muted", 4, "ngIf"], ["class", "topic-resource-grid", 4, "ngIf"], [1, "mt-4", "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "small"], [1, "d-flex", "gap-2", "ms-auto"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "buttonText", "btnClick", 4, "ngIf"], [1, "topic-resource-toolbar"], ["type", "button", 1, "topic-resource-add-btn", 3, "click", "title"], ["aria-hidden", "true", 1, "fa", "fa-plus"], [1, "text-muted"], [1, "topic-resource-grid"], ["class", "topic-resource-card", 3, "ngClass", "click", "keydown.enter", "keydown.space", 4, "ngFor", "ngForOf"], [1, "topic-resource-card", 3, "click", "keydown.enter", "keydown.space", "ngClass"], [1, "topic-resource-card__top"], [1, "topic-resource-card__icon-wrap"], [1, "topic-resource-card__icon"], [1, "mdi", 3, "ngClass"], [1, "topic-resource-card__title-group"], [1, "topic-resource-card__title"], ["class", "topic-resource-card__subtitle", 4, "ngIf"], [1, "topic-resource-card__top-actions"], [1, "topic-resource-card__badge"], ["class", "topic-resource-card__delete-btn", "type", "button", 3, "disabled", "title", "click", 4, "ngIf"], [1, "topic-resource-card__content"], [1, "topic-resource-card__headline"], ["class", "topic-resource-card__subheadline", 4, "ngIf"], [1, "topic-resource-card__description"], [1, "topic-resource-card__meta"], [1, "topic-resource-card__meta-item", "topic-resource-card__meta-item--full"], [1, "topic-resource-card__label"], [1, "topic-resource-card__meta-item"], [1, "topic-resource-card__state", 3, "ngClass"], [1, "topic-resource-card__footer"], [1, "topic-resource-card__footer-actions"], ["type", "button", 1, "topic-resource-card__action-btn", 3, "click", "disabled", "title"], [1, "mdi", "mdi-eye-outline"], [1, "mdi", "mdi-download"], [1, "topic-resource-card__filesize"], [1, "topic-resource-card__subtitle"], ["type", "button", 1, "topic-resource-card__delete-btn", 3, "click", "disabled", "title"], ["class", "fa-regular fa-trash-can", 4, "ngIf"], ["class", "fa-solid fa-spinner fa-spin", 4, "ngIf"], [1, "fa-regular", "fa-trash-can"], [1, "fa-solid", "fa-spinner", "fa-spin"], [1, "topic-resource-card__subheadline"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "btnClick", "buttonText"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"], [1, "topic-delete-modal-backdrop"], ["role", "dialog", "aria-modal", "true", 1, "topic-delete-modal"], [1, "topic-delete-modal__title"], [1, "topic-delete-modal__message"], [1, "topic-delete-modal__actions"], ["buttonMainStyle", "btn btn-outline-secondary", "buttonType", "button", 3, "btnClick", "buttonText"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), d(9, "aceTranslate"), l()(), s(10, "div", 7)(11, "app-button", 8), d(12, "aceTranslate"), b("btnClick", function() {
      return n.goBack();
    }), l(), _(13, "app-breadcrumb", 9), d(14, "aceTranslate"), d(15, "aceTranslate"), d(16, "aceTranslate"), l()(), T(17, wn, 3, 1, "div", 10)(18, Tn, 3, 1, "div", 11)(19, xn, 3, 1, "div", 12)(20, Mn, 5, 3, "div", 13)(21, kn, 57, 83, "ng-container", 14)(22, An, 1, 4, "app-dialog-container", 15)(23, Vn, 14, 15, "div", 16), l()()()()), e & 2 && (a(7), f(n.isEditMode ? p(8, 10, "Edit Topic") : p(9, 12, "Topic Details")), a(4), c("buttonText", p(12, 14, "Back to Topics")), a(2), c("items", re(26, st, L(22, Sn, p(14, 16, "Topics")), L(24, Cn, n.isEditMode ? p(15, 18, "Edit Topic") : p(16, 20, "Topic Details")))), a(4), c("ngIf", n.errorMessage), a(), c("ngIf", n.infoMessage), a(), c("ngIf", n.successMessage), a(), c("ngIf", n.loading), a(), c("ngIf", !n.loading && n.topic), a(), c("ngIf", n.dialogComponent), a(), c("ngIf", n.showDeleteConfirm));
  }, dependencies: [F, Le, se, A, je, Oe, Re, De, ae, z, ce, B, pe, de, U], styles: [`

.topic-resource-section[_ngcontent-%COMP%] {
  margin-top: 0.5rem;
  --resource-surface: #ffffff;
  --resource-border: #e9edf5;
  --resource-shadow: 0 12px 32px rgba(80, 98, 138, 0.12);
  --resource-shadow-hover: 0 18px 38px rgba(80, 98, 138, 0.18);
  --resource-text: #1f2a44;
  --resource-muted: #67748e;
  --resource-panel: #fafbff;
  --resource-line: #edf1f7;
}
.topic-resource-toolbar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1rem;
}
.topic-resource-add-btn[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: 1px solid #5bc47a;
  border-radius: 8px;
  background: #fff;
  color: #2fa45c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.topic-resource-add-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 16px;
  line-height: 1;
}
.topic-resource-add-btn[_ngcontent-%COMP%]:hover {
  background: #f2fbf5;
  border-color: #3fb567;
}
.topic-resource-add-btn[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(63, 181, 103, 0.2);
}
.topic-resource-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.7rem;
}
.topic-resource-card[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--resource-border);
  border-radius: 1.1rem;
  padding: 0.8rem;
  background: var(--resource-surface);
  box-shadow: var(--resource-shadow);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-height: 255px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}
.topic-resource-card[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 100%;
  width: 100%;
  pointer-events: none;
  background:
    radial-gradient(
      circle at top right,
      rgba(99, 102, 241, 0.08),
      transparent 34%),
    radial-gradient(
      circle at bottom left,
      rgba(14, 165, 233, 0.08),
      transparent 28%);
}
.topic-resource-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-4px);
  box-shadow: var(--resource-shadow-hover);
  border-color: #d8deeb;
}
.topic-resource-card[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(251, 146, 60, 0.16), var(--resource-shadow-hover);
}
.topic-resource-card--disabled[_ngcontent-%COMP%] {
  cursor: default;
}
.topic-resource-card--disabled[_ngcontent-%COMP%]:hover {
  transform: none;
}
.topic-resource-card__top[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.7rem;
}
.topic-resource-card__icon-wrap[_ngcontent-%COMP%] {
  display: block;
  min-width: 0;
}
.topic-resource-card__icon[_ngcontent-%COMP%] {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f4f6fb;
  color: var(--resource-text);
  font-size: 1.1rem;
  flex: 0 0 auto;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
.topic-resource-card__top-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}
.topic-resource-card__badge[_ngcontent-%COMP%] {
  padding: 0.28rem 0.55rem;
  border-radius: 999px;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: #eef2ff;
  color: #3730a3;
}
.topic-resource-card__content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  flex: 1 1 auto;
  padding-top: 0.2rem;
}
.topic-resource-card__title[_ngcontent-%COMP%] {
  display: none;
}
.topic-resource-card__subtitle[_ngcontent-%COMP%] {
  display: none;
}
.topic-resource-card__headline[_ngcontent-%COMP%] {
  font-size: clamp(0.95rem, 1.1vw, 1.1rem);
  font-weight: 500;
  color: var(--resource-text);
  line-height: 1.08;
  letter-spacing: -0.03em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.topic-resource-card__subheadline[_ngcontent-%COMP%] {
  color: #44516d;
  font-size: 0.7rem;
  margin-top: 0.15rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.topic-resource-card__description[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--resource-muted);
  font-size: 0.68rem;
  line-height: 1.25;
  margin-top: 0.3rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.topic-resource-card__meta[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  padding: 0.65rem 0 0;
  border-top: 1px solid var(--resource-line);
}
.topic-resource-card__meta-item--full[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.topic-resource-card__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  display: block;
  color: var(--resource-text);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4;
  word-break: break-word;
}
.topic-resource-card__label[_ngcontent-%COMP%] {
  display: block;
  margin-bottom: 0.15rem;
  color: #90a0bb;
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}
.topic-resource-card__state[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.4;
}
.topic-resource-card__state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  line-height: 1;
}
.topic-resource-card__state[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}
.topic-resource-card__state--enabled[_ngcontent-%COMP%] {
  color: #16a34a;
}
.topic-resource-card__state--disabled[_ngcontent-%COMP%] {
  color: #dc2626;
}
.topic-resource-card__state[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.topic-resource-card__state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.82rem;
  line-height: 1;
}
.topic-resource-card__state--enabled[_ngcontent-%COMP%], 
.topic-resource-card__state--enabled[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #16a34a;
}
.topic-resource-card__state--disabled[_ngcontent-%COMP%], 
.topic-resource-card__state--disabled[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #dc2626;
}
.topic-resource-card__footer[_ngcontent-%COMP%] {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding-top: 0.1rem;
}
.topic-resource-card__footer-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}
.topic-resource-card__action-btn[_ngcontent-%COMP%] {
  border: 0;
  background: transparent;
  color: #6d28d9;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease, opacity 0.2s ease;
}
.topic-resource-card__action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: #5b21b6;
}
.topic-resource-card__action-btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.topic-resource-card__action-btn--danger[_ngcontent-%COMP%] {
  color: #dc2626;
}
.topic-resource-card__action-btn--danger[_ngcontent-%COMP%]:hover:not(:disabled) {
  color: #b91c1c;
}
.topic-resource-card__filesize[_ngcontent-%COMP%] {
  color: #7b8aa5;
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
}
.topic-resource-card__delete-btn[_ngcontent-%COMP%] {
  width: 2.15rem;
  height: 2.15rem;
  border: 1px solid #fecaca;
  border-radius: 0.85rem;
  background: #fff5f5;
  color: #dc2626;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.topic-resource-card__delete-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #fee2e2;
  border-color: #fca5a5;
}
.topic-resource-card__delete-btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.topic-resource-card--pdf[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #fef2f2;
  color: #dc2626;
}
.topic-resource-card--pdf[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #fee2e2;
  color: #b91c1c;
}
.topic-resource-card--image[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #eff6ff;
  color: #2563eb;
}
.topic-resource-card--image[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #dbeafe;
  color: #1d4ed8;
}
.topic-resource-card--video[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #ecfeff;
  color: #0891b2;
}
.topic-resource-card--video[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #cffafe;
  color: #0f766e;
}
.topic-resource-card--presentation[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #fff7ed;
  color: #ea580c;
}
.topic-resource-card--presentation[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #fed7aa;
  color: #c2410c;
}
.topic-resource-card--word[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #eff6ff;
  color: #1d4ed8;
}
.topic-resource-card--word[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #bfdbfe;
  color: #1e40af;
}
.topic-resource-card--sheet[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #ecfdf5;
  color: #16a34a;
}
.topic-resource-card--sheet[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #bbf7d0;
  color: #15803d;
}
.topic-resource-card--document[_ngcontent-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #f8fafc;
  color: #475569;
}
.topic-resource-card--document[_ngcontent-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: #e2e8f0;
  color: #334155;
}
@media (max-width: 576px) {
  .topic-resource-card[_ngcontent-%COMP%] {
    min-height: 235px;
    padding: 0.75rem;
  }
  .topic-resource-card__top[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .topic-resource-card__top-actions[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: space-between;
  }
  .topic-resource-card__meta[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .topic-resource-card__footer[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
  }
}
.topic-delete-modal-backdrop[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 1100;
}
.topic-delete-modal[_ngcontent-%COMP%] {
  width: min(420px, 100%);
  background: #fff;
  border-radius: 1rem;
  padding: 1.25rem;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22);
}
.topic-delete-modal__title[_ngcontent-%COMP%] {
  color: #1f2a44;
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.topic-delete-modal__message[_ngcontent-%COMP%] {
  color: #67748e;
  font-size: 0.92rem;
  line-height: 1.45;
}
.topic-delete-modal__actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-section[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-section[_ngcontent-%COMP%] {
  --resource-surface: #1f2028;
  --resource-border: rgba(148, 163, 184, 0.18);
  --resource-shadow: 0 18px 44px rgba(2, 6, 23, 0.34);
  --resource-shadow-hover: 0 22px 52px rgba(2, 6, 23, 0.42);
  --resource-text: #f8fafc;
  --resource-muted: #cbd5e1;
  --resource-panel: #252630;
  --resource-line: rgba(148, 163, 184, 0.18);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-add-btn[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-add-btn[_ngcontent-%COMP%] {
  background: #252630;
  border-color: rgba(91, 196, 122, 0.45);
  color: #86efac;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-add-btn[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-add-btn[_ngcontent-%COMP%]:hover {
  background: rgba(34, 197, 94, 0.16);
  border-color: rgba(74, 222, 128, 0.56);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card[_ngcontent-%COMP%]:hover {
  border-color: rgba(148, 163, 184, 0.3);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__icon[_ngcontent-%COMP%] {
  background: #252630;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__badge[_ngcontent-%COMP%] {
  background: rgba(99, 102, 241, 0.18);
  color: #c7d2fe;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__subheadline[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__subheadline[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__filesize[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__filesize[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__label[_ngcontent-%COMP%] {
  color: #94a3b8;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__delete-btn[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__delete-btn[_ngcontent-%COMP%] {
  background: rgba(127, 29, 29, 0.24);
  border-color: rgba(248, 113, 113, 0.26);
  color: #fca5a5;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-resource-card__delete-btn[_ngcontent-%COMP%]:hover:not(:disabled), html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-resource-card__delete-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: rgba(220, 38, 38, 0.3);
  border-color: rgba(248, 113, 113, 0.42);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-delete-modal[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-delete-modal[_ngcontent-%COMP%] {
  background: #1f2028;
  color: #f8fafc;
  box-shadow: 0 24px 60px rgba(2, 6, 23, 0.42);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-delete-modal__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-delete-modal__title[_ngcontent-%COMP%] {
  color: #f8fafc;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .topic-delete-modal__message[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .topic-delete-modal__message[_ngcontent-%COMP%] {
  color: #cbd5e1;
}`] });
};
var Bn = (r14) => ({ label: r14 }), Un = (r14) => [r14];
function Gn(r14, t) {
  if (r14 & 1 && (s(0, "div", 13), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.errorMessage, " ");
  }
}
function zn(r14, t) {
  if (r14 & 1 && (s(0, "div", 14), u(1), l()), r14 & 2) {
    let e = m();
    a(), w(" ", e.successMessage, " ");
  }
}
function $n(r14, t) {
  if (r14 & 1) {
    let e = P();
    s(0, "app-dialog-container", 15), b("closeEvent", function() {
      y(e);
      let i = m();
      return S(i.closeDialog());
    }), l();
  }
  if (r14 & 2) {
    let e = m();
    c("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var ve = class r11 {
  constructor(t, e, n, i) {
    this.modal = t;
    this.curriculumService = e;
    this.tokenStorageService = n;
    this.userConfigService = i;
  }
  translationService = E(V);
  destroyRef = E(q);
  pageRefreshService = E(Q);
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  gameContents = [];
  currentAdminEmail = null;
  tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "titleEn", displayName: this.translationService.translate("Title (En)"), actualName: "titleEn", property: "titleEn", canExport: true, canSort: true }, { fieldName: "gameType", displayName: this.translationService.translate("Game Type"), actualName: "gameType", property: "gameType", canExport: true, canSort: true }, { fieldName: "difficultyLevel", displayName: this.translationService.translate("Difficulty"), actualName: "difficultyLevel", property: "difficultyLevel", canExport: true, severityInfo: et, canSort: true }, { fieldName: "language", displayName: this.translationService.translate("Language"), actualName: "language", property: "language", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: H, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
  tblData = [];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("game-content").pipe(Y(this.destroyRef)).subscribe(() => void this.reloadPageData());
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
  deleteRow = (t) => h(this, null, function* () {
    if (t) try {
      yield v(this.curriculumService.deleteGameContent(t)), this.successMessage = this.translationService.translate("Game content deleted."), this.errorMessage = null, yield this.loadGameContents();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete game content.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadGameContents() {
    return h(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield v(this.curriculumService.getGameContentAll());
        this.gameContents = this.normalizeList(t), this.refreshTable();
      } catch {
        this.gameContents = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load game content.");
      }
    });
  }
  reloadPageData() {
    return h(this, null, function* () {
      yield this.loadGameContents();
    });
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : [];
  }
  normalizeItem(t) {
    return (t && typeof t == "object" && "data" in t ? t.data : t) ?? null;
  }
  openForm(t, e) {
    return h(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Game Content") : t === "edit" ? this.translationService.translate("Edit Game Content") : this.translationService.translate("Game Content Details");
      let n = yield this.modal.getComponentByName("GameContentFormComponent");
      if (!n) {
        this.errorMessage = this.translationService.translate("GameContentFormComponent is not registered.");
        return;
      }
      let i = null;
      if ((t === "view" || t === "edit") && e) try {
        let o = yield v(this.curriculumService.getGameContentById(e));
        i = this.normalizeItem(o);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load game content details.");
        return;
      }
      this.dialogParams = { mode: t, gameContentId: e ?? null, gameContentData: i, onSave: (o) => void this.onSaved(t, o), onCancel: () => this.closeDialog() }, this.dialogComponent = n;
    });
  }
  onSaved(t, e) {
    return h(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let n = yield this.resolveCurrentUserEmail(), i = N({ subjectId: e?.subjectId ?? null, topicId: e?.topicId ?? null, learningObjectiveId: e?.learningObjectiveId ?? null, gameType: e?.gameType ?? "DRAG_THE_WORDS", titleEn: e?.titleEn ?? "", titleNative: e?.titleNative ?? "", difficultyLevel: e?.difficultyLevel ?? "EASY", language: e?.language ?? "en", contentJson: e?.contentJson ?? "{}", isActive: !!e?.isActive, createdBy: e?.createdBy || n || "ADMIN", updatedBy: n || "ADMIN" }, e?.id ? { id: e.id } : {});
      try {
        if (t === "create") yield v(this.curriculumService.createGameContent(i)), this.successMessage = this.translationService.translate("Game content created.");
        else {
          let o = e?.id;
          if (!o) {
            this.errorMessage = this.translationService.translate("Missing game content id.");
            return;
          }
          yield v(this.curriculumService.updateGameContent(o, i)), this.successMessage = this.translationService.translate("Game content updated.");
        }
        yield this.loadGameContents(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create game content.") : this.translationService.translate("Failed to update game content.");
      }
    });
  }
  refreshTable() {
    this.tblData = this.gameContents.map((t, e) => R(N({}, t), { rowNumber: e + 1, gameType: this.translateGameType(t.gameType), difficultyLevel: this.translateDifficulty(t.difficultyLevel), language: this.translateLanguage(t.language), isActiveText: t.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  translateGameType(t) {
    let e = (t ?? "").toString().trim().toUpperCase();
    return e === "DRAG_THE_WORDS" ? this.translationService.translate("Drag the Words") : e === "MATCHING" ? this.translationService.translate("Matching") : e === "FLASH_CARDS" ? this.translationService.translate("Flash Cards") : t || "-";
  }
  translateDifficulty(t) {
    let e = (t ?? "").toString().trim().toUpperCase();
    return e === "EASY" ? this.translationService.translate("Easy") : e === "MEDIUM" ? this.translationService.translate("Medium") : e === "HARD" ? this.translationService.translate("Hard") : t || "-";
  }
  translateLanguage(t) {
    let e = (t ?? "").toString().trim().toLowerCase();
    return e === "en" ? this.translationService.translate("English") : e === "ar" ? this.translationService.translate("Arabic") : e === "fr" ? this.translationService.translate("French") : e === "de" ? this.translationService.translate("German") : t || "-";
  }
  resolveCurrentUserEmail() {
    return h(this, null, function* () {
      if (this.currentAdminEmail) return this.currentAdminEmail;
      try {
        let t = yield v(this.userConfigService.getUserProfile());
        this.currentAdminEmail = this.emailFromProfile(t);
      } catch {
        this.currentAdminEmail = null;
      }
      return this.currentAdminEmail = this.currentAdminEmail || this.emailFromLocalAuth(), this.currentAdminEmail;
    });
  }
  emailFromLocalAuth() {
    let t = this.tokenStorageService.getUser?.() ?? {};
    return this.firstNonBlank(t.email, t.emailId, t.userEmail, t.username, t.identity, this.emailFromStorage("auth-user"), this.emailFromStorage("currentUser"), this.cookieValue(`${te.appVar}_identity`), this.cookieValue("identity"), this.emailFromToken(this.tokenStorageService.getToken?.()), this.emailFromToken(this.cookieValue(`${te.appVar}_accessToken`)), this.emailFromToken(this.cookieValue("accessToken")));
  }
  emailFromProfile(t) {
    let e = this.unwrapObject(t);
    return e ? this.firstNonBlank(e.email, e.emailId, e.userEmail, e.username, e.userName, e.identity, e.id) : null;
  }
  emailFromStorage(t) {
    try {
      let e = window.sessionStorage.getItem(t) || window.localStorage.getItem(t);
      if (!e) return null;
      let n = JSON.parse(e);
      return this.firstNonBlank(n.email, n.emailId, n.userEmail, n.username);
    } catch {
      return null;
    }
  }
  cookieValue(t) {
    try {
      if (!t) return null;
      let e = `${encodeURIComponent(t)}=`, n = document.cookie.split("; ").find((i) => i.startsWith(e));
      return n ? decodeURIComponent(n.slice(e.length)) : null;
    } catch {
      return null;
    }
  }
  emailFromToken(t) {
    try {
      if (!t) return null;
      let n = (t.startsWith("Bearer ") ? t.slice(7) : t).split(".")[1];
      if (!n) return null;
      let i = JSON.parse(atob(n.replace(/-/g, "+").replace(/_/g, "/")));
      return this.firstNonBlank(i.email, i.emailId, i.userEmail, i.sub, i.preferred_username);
    } catch {
      return null;
    }
  }
  firstNonBlank(...t) {
    for (let e of t) {
      let n = typeof e == "string" ? e.trim() : "";
      if (n) return n;
    }
    return null;
  }
  unwrapObject(t) {
    if (!t || typeof t != "object") return null;
    let e = t, n = e.data ?? e.content ?? e;
    return n && typeof n == "object" && !Array.isArray(n) ? n : null;
  }
  static \u0275fac = function(e) {
    return new (e || r11)(C($), C(G), C(at), C(Ke));
  };
  static \u0275cmp = D({ type: r11, selectors: [["app-game-content-component"]], standalone: true, features: [k], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "hasAdd", "enableColumnSort", "caseInsensitiveSort", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), u(7), d(8, "aceTranslate"), l()(), s(9, "div", 7), _(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), T(12, Gn, 2, 1, "div", 9)(13, zn, 2, 1, "div", 10), s(14, "app-tablev2", 11), b("onAdd", function() {
      return n.onAddNewClick();
    })("onViewClick", function(o) {
      return n.onView(o);
    })("onModifyClick", function(o) {
      return n.onEdit(o);
    }), l(), T(15, $n, 1, 4, "app-dialog-container", 12), l()()()()), e & 2 && (a(7), f(p(8, 15, "Game Content")), a(3), c("items", L(21, Un, L(19, Bn, p(11, 17, "Game Content")))), a(2), c("ngIf", n.errorMessage), a(), c("ngIf", n.successMessage), a(), c("tblHeader", n.tblHeader)("tblData", n.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("hasAdd", true)("enableColumnSort", true)("caseInsensitiveSort", true)("dialogDeletePrompt", n.deleteRow), a(), c("ngIf", n.dialogComponent));
  }, dependencies: [F, A, z, O, B, U] });
};
var Hn = [{ path: "", component: Ve, children: [{ path: "", redirectTo: "programs", pathMatch: "full" }, { path: "program", redirectTo: "programs", pathMatch: "full" }, { path: "programs", component: Be }, { path: "program-stages", component: Ue }, { path: "subjects", component: Ge }, { path: "subjects/curriculum/:subjectId", component: ze }, { path: "topics", component: He }, { path: "lessons", component: ge }, { path: "lessons/view/:id", component: be }, { path: "lessons/edit/:id", component: be }, { path: "topics/view/:id", component: _e }, { path: "topics/edit/:id", component: _e }, { path: "learning-objectives", component: $e }, { path: "game-content", component: ve, canActivate: [Ze], data: { platformFeature: "gamification" } }] }], qe = class r12 {
  static \u0275fac = function(e) {
    return new (e || r12)();
  };
  static \u0275mod = Se({ type: r12 });
  static \u0275inj = ye({ imports: [fe.forChild(Hn), fe] });
};
var lt = class r13 {
  static \u0275fac = function(e) {
    return new (e || r13)();
  };
  static \u0275mod = Se({ type: r13 });
  static \u0275inj = ye({ imports: [F, fe, qe, O, ae, ce, Je, ve, ge] });
};
export { lt as ProgramManagementModule };
