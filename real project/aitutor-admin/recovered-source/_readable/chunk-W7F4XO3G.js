import { b as de, c as se, j as V } from "./chunk-AHHLLOTN.js";
import { a as F } from "./chunk-GVDAW3S5.js";
import "./chunk-WJOIPVYG.js";
import { a as R } from "./chunk-PTT3WOP2.js";
import { $a as E, Ib as le, La as ne, _b as re, db as ie, eb as ae, ib as oe, kf as K, x as te } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { F as ee, e as N, h as W, i as X, j as q, l as O, n as J, s as Q, v as Z } from "./chunk-DHALEJER.js";
import { $b as f, Fa as b, Ga as w, Gd as M, Jb as u, Kc as T, Mb as Y, Nb as r, Pb as S, Rd as A, Uc as s, Vc as p, Zb as l, _b as o, ae as H, dc as D, gc as h, ic as c, kb as G, la as U, qa as j, qb as a, ra as $, rb as x, v as y, va as C, wc as m, xc as I, yc as v, zc as L } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as B, b as z, k as _ } from "./chunk-UD2GZIDF.js";
function ue(n4, e) {
  if (n4 & 1 && (l(0, "div", 6), f(1, "app-input", 18), s(2, "aceTranslate"), o()), n4 & 2) {
    let t = c();
    a(), r("inputType", "text")("hasLabel", true)("inputLabel", p(2, 5, "Creation Date"))("value", t.formatDate(t.data == null ? null : t.data.createdAt))("disabledInput", true);
  }
}
function fe(n4, e) {
  if (n4 & 1 && (l(0, "div", 6), f(1, "app-input", 19), s(2, "aceTranslate"), o()), n4 & 2) {
    let t = c();
    a(), r("hasLabel", true)("inputLabel", p(2, 4, "Is Ingested"))("toggleValue", t.data == null ? null : t.data.isIngested)("disabledInput", true);
  }
}
function ve(n4, e) {
  n4 & 1 && (l(0, "span", 20), m(1, "*"), o());
}
function he(n4, e) {
  n4 & 1 && f(0, "i", 30);
}
function _e(n4, e) {
  n4 & 1 && f(0, "i", 31);
}
function be(n4, e) {
  n4 & 1 && f(0, "i", 32);
}
function we(n4, e) {
  if (n4 & 1 && (l(0, "a", 33), m(1), o()), n4 & 2) {
    let t = c(2);
    r("href", t.fileUrl, G), a(), I(t.data.fileName);
  }
}
function Ie(n4, e) {
  n4 & 1 && (l(0, "span", 34), m(1), s(2, "aceTranslate"), o()), n4 & 2 && (a(), I(p(2, 1, "No file uploaded")));
}
function ke(n4, e) {
  n4 & 1 && (l(0, "span", 35), m(1), s(2, "aceTranslate"), o()), n4 & 2 && (a(), I(p(2, 1, "Click to open in new tab")));
}
function ye(n4, e) {
  if (n4 & 1 && (l(0, "div", 21)(1, "div", 22), u(2, he, 1, 0, "i", 23)(3, _e, 1, 0, "i", 24)(4, be, 1, 0, "i", 25), o(), l(5, "div", 26), u(6, we, 2, 2, "a", 27)(7, Ie, 3, 3, "span", 28)(8, ke, 3, 3, "span", 29), o()()), n4 & 2) {
    let t = c();
    a(2), r("ngIf", t.data == null || t.data.fileName == null ? null : t.data.fileName.endsWith(".pdf")), a(), r("ngIf", t.data == null || t.data.fileName == null ? null : t.data.fileName.endsWith(".docx")), a(), r("ngIf", !(!(t.data == null || t.data.fileName == null) && t.data.fileName.endsWith(".pdf")) && !(!(t.data == null || t.data.fileName == null) && t.data.fileName.endsWith(".docx"))), a(2), r("ngIf", (t.data == null ? null : t.data.fileName) && t.fileUrl), a(), r("ngIf", !(t.data != null && t.data.fileName)), a(), r("ngIf", t.data == null ? null : t.data.fileName);
  }
}
function xe(n4, e) {
  if (n4 & 1 && (l(0, "div", 44), m(1), o()), n4 & 2) {
    let t = c(2);
    a(), v(" ", t.selectedFile.name, " ");
  }
}
function Ce(n4, e) {
  if (n4 & 1 && (l(0, "div", 44), m(1), s(2, "aceTranslate"), o()), n4 & 2) {
    let t = c(2);
    a(), L(" ", p(2, 2, "Current"), ": ", t.data.fileName, " ");
  }
}
function Se(n4, e) {
  n4 & 1 && (l(0, "div", 45), m(1), s(2, "aceTranslate"), o()), n4 & 2 && (a(), v(" ", p(2, 1, "No file chosen"), " "));
}
function De(n4, e) {
  if (n4 & 1 && (l(0, "div", 46), m(1), o()), n4 & 2) {
    let t = c(2);
    a(), v(" ", t.fileError, " ");
  }
}
function Te(n4, e) {
  if (n4 & 1) {
    let t = D();
    l(0, "div", 36), h("dragover", function(d) {
      b(t);
      let g = c();
      return w(g.onDragOver(d));
    })("dragleave", function(d) {
      b(t);
      let g = c();
      return w(g.onDragLeave(d));
    })("drop", function(d) {
      b(t);
      let g = c();
      return w(g.onDrop(d));
    }), l(1, "div", 37)(2, "div", 38), m(3), s(4, "aceTranslate"), o(), l(5, "label", 39), m(6), s(7, "aceTranslate"), l(8, "input", 40), h("change", function(d) {
      b(t);
      let g = c();
      return w(g.onFileSelected(d));
    }), o()(), u(9, xe, 2, 1, "div", 41)(10, Ce, 3, 4, "div", 41)(11, Se, 3, 3, "div", 42)(12, De, 2, 1, "div", 43), o()();
  }
  if (n4 & 2) {
    let t = c();
    S("drag-over", t.dragOver), a(3), v(" ", p(4, 8, "Drag & drop PDF/DOCX here"), " "), a(3), v(" ", p(7, 10, "Choose File"), " "), a(3), r("ngIf", t.selectedFile), a(), r("ngIf", !t.selectedFile && (t.data == null ? null : t.data.fileName)), a(), r("ngIf", !t.selectedFile && !(t.data != null && t.data.fileName)), a(), r("ngIf", t.fileError);
  }
}
function Me(n4, e) {
  if (n4 & 1 && (f(0, "app-button", 47), s(1, "aceTranslate")), n4 & 2) {
    let t = c();
    r("buttonText", p(1, 2, "Save"))("disabled", !t.isSaveEnabled);
  }
}
var k = class n {
  app_language = "en";
  mode = "create";
  data = null;
  fileUrl = "";
  close;
  saveKnowledge;
  translationService = $(E);
  dragOver = false;
  selectedFile = null;
  fileError = "";
  activeOptions = [{ id: true, displayName: this.translationService.translate("Active") }, { id: false, displayName: this.translationService.translate("Inactive") }];
  form = new q({ title: new O("", N.required), isActive: new O(true, N.required) });
  ngOnInit() {
    this.data && this.form.patchValue({ title: this.data.title ?? "", isActive: this.data.isActive ?? true }), this.mode === "view" && this.form.disable({ emitEvent: false });
  }
  get isSaveEnabled() {
    return this.mode === "view" ? false : this.form.valid;
  }
  get lastUpdatedDisplayText() {
    return this.formatDate(this.data?.updatedAt ?? this.data?.createdAt);
  }
  onFileSelected(e) {
    let t = e?.target?.files?.[0] ?? null;
    this.setFile(t);
  }
  onDragOver(e) {
    e.preventDefault(), this.dragOver = true;
  }
  onDragLeave(e) {
    e.preventDefault(), this.dragOver = false;
  }
  onDrop(e) {
    e.preventDefault(), this.dragOver = false;
    let t = e.dataTransfer?.files?.[0] ?? null;
    this.setFile(t);
  }
  setFile(e) {
    if (this.fileError = "", this.selectedFile = null, !e) return;
    let t = e.name.split(".").pop()?.toLowerCase() || "";
    if (!["pdf", "docx"].includes(t)) {
      this.fileError = this.translationService.translate("Only PDF and DOCX files are allowed.");
      return;
    }
    this.selectedFile = e;
  }
  save() {
    return _(this, null, function* () {
      if (this.mode === "view") return;
      if (this.form.markAllAsTouched(), this.form.invalid) {
        V();
        return;
      }
      if (this.mode === "create" && !this.selectedFile) {
        this.fileError = this.translationService.translate("Please upload a PDF or DOCX file."), V();
        return;
      }
      let e = { mode: this.mode, id: this.data?.id ?? null, title: this.form.get("title")?.value?.trim(), isActive: this.toBoolean(this.form.get("isActive")?.value), file: this.selectedFile ?? null };
      yield this.saveKnowledge?.(e);
    });
  }
  cancel() {
    this.close?.();
  }
  formatDate(e) {
    return F(typeof e == "string" ? e : null, "-");
  }
  toBoolean(e) {
    return typeof e == "boolean" ? e : typeof e == "string" ? e.toLowerCase() === "true" : e && typeof e == "object" && "id" in e ? this.toBoolean(e.id) : !!e;
  }
  static \u0275fac = function(t) {
    return new (t || n)();
  };
  static \u0275cmp = C({ type: n, selectors: [["app-knowledge-intake-modal"]], inputs: { app_language: "app_language", mode: "mode", data: "data", fileUrl: "fileUrl", close: "close", saveKnowledge: "saveKnowledge" }, standalone: true, features: [T], decls: 43, vars: 45, consts: [["autocomplete", "off", 3, "ngSubmit", "formGroup"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-md-6"], ["formControlName", "title", 3, "isMandatory", "inputType", "hasLabel", "inputLabel", "inputId", "disabledInput"], ["class", "col-md-6", 4, "ngIf"], ["inputType", "dropdown", "parentFormControl", "isActive", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData", "disabledInput"], ["class", "text-danger", 4, "ngIf"], ["class", "ki-file-view", 4, "ngIf"], ["class", "drop-zone", 3, "drag-over", "dragover", "dragleave", "drop", 4, "ngIf"], [1, "mt-4", "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "small"], [1, "d-flex", "gap-2"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText", "disabled", 4, "ngIf"], [3, "inputType", "hasLabel", "inputLabel", "value", "disabledInput"], ["inputType", "toggle", 3, "hasLabel", "inputLabel", "toggleValue", "disabledInput"], [1, "text-danger"], [1, "ki-file-view"], [1, "ki-file-view__icon-wrap"], ["class", "mdi mdi-file-pdf-box", 4, "ngIf"], ["class", "mdi mdi-file-word-box", 4, "ngIf"], ["class", "mdi mdi-file-document-outline", 4, "ngIf"], [1, "ki-file-view__info"], ["class", "ki-file-view__link", "target", "_blank", 3, "href", 4, "ngIf"], ["class", "ki-file-view__empty", 4, "ngIf"], ["class", "ki-file-view__hint", 4, "ngIf"], [1, "mdi", "mdi-file-pdf-box"], [1, "mdi", "mdi-file-word-box"], [1, "mdi", "mdi-file-document-outline"], ["target", "_blank", 1, "ki-file-view__link", 3, "href"], [1, "ki-file-view__empty"], [1, "ki-file-view__hint"], [1, "drop-zone", 3, "dragover", "dragleave", "drop"], [1, "drop-zone-content"], [1, "drop-zone-text"], [1, "upload-btn"], ["type", "file", "accept", ".pdf,.docx", 1, "drop-zone-input", 3, "change"], ["class", "file-name", 4, "ngIf"], ["class", "file-placeholder", 4, "ngIf"], ["class", "file-error", 4, "ngIf"], [1, "file-name"], [1, "file-placeholder"], [1, "file-error"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText", "disabled"]], template: function(t, i) {
    t & 1 && (l(0, "form", 0), h("ngSubmit", function() {
      return i.save();
    }), l(1, "div", 1)(2, "div", 2)(3, "h6", 3), m(4), s(5, "aceTranslate"), o()(), l(6, "div", 4)(7, "div", 5)(8, "div", 6), f(9, "app-input", 7), s(10, "aceTranslate"), o(), u(11, ue, 3, 7, "div", 8), o()()(), l(12, "div", 1)(13, "div", 2)(14, "h6", 3), m(15), s(16, "aceTranslate"), o()(), l(17, "div", 4)(18, "div", 5)(19, "div", 6), f(20, "app-input", 9), s(21, "aceTranslate"), s(22, "aceTranslate"), o(), u(23, fe, 3, 6, "div", 8), o()()(), l(24, "div", 1)(25, "div", 2)(26, "h6", 3), m(27), s(28, "aceTranslate"), s(29, "aceTranslate"), u(30, ve, 2, 0, "span", 10), o()(), l(31, "div", 4), u(32, ye, 9, 6, "div", 11)(33, Te, 13, 12, "div", 12), o()(), l(34, "div", 13)(35, "div", 14), m(36), s(37, "aceTranslate"), o(), l(38, "div", 15)(39, "app-button", 16), s(40, "aceTranslate"), s(41, "aceTranslate"), h("btnClick", function() {
      return i.cancel();
    }), o(), u(42, Me, 2, 4, "app-button", 17), o()()()), t & 2 && (r("formGroup", i.form), a(4), I(p(5, 25, "Document Information")), a(5), r("isMandatory", true)("inputType", "text")("hasLabel", true)("inputLabel", p(10, 27, "Document Title"))("inputId", "title")("disabledInput", i.mode === "view"), a(2), r("ngIf", i.mode === "view"), a(4), I(p(16, 29, "Settings")), a(5), r("hasLabel", true)("inputLabel", p(21, 31, "Is Active"))("inputPlaceholder", p(22, 33, "-- Select Status --"))("parentFormGroup", i.form)("dropdownData", i.activeOptions)("disabledInput", i.mode === "view"), a(3), r("ngIf", i.mode === "view"), a(4), v(" ", i.mode === "view" ? p(28, 35, "Document") : p(29, 37, "Document Upload"), " "), a(3), r("ngIf", i.mode !== "view"), a(2), r("ngIf", i.mode === "view"), a(), r("ngIf", i.mode !== "view"), a(3), L("", p(37, 39, "Last Updated On"), ": ", i.lastUpdatedDisplayText, ""), a(3), r("buttonText", i.mode === "view" ? p(40, 41, "Close") : p(41, 43, "Cancel")), a(3), r("ngIf", i.mode !== "view"));
  }, dependencies: [A, M, ee, J, W, X, Q, Z, K, le, ae], styles: [`

.drop-zone[_ngcontent-%COMP%] {
  border: 2px dashed var(--grid-rows-border, #dee2e6);
  border-radius: 16px;
  background: var(--white-color, #fff);
  min-height: 220px;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
}
.drop-zone.drag-over[_ngcontent-%COMP%] {
  border-color: var(--default-color, #3333ff);
  background: color-mix(in srgb, var(--default-color, #3333ff) 8%, var(--white-color, #fff));
}
.drop-zone-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}
.drop-zone-content.view-mode[_ngcontent-%COMP%] {
  justify-content: center;
  min-height: 140px;
}
.drop-zone-text[_ngcontent-%COMP%] {
  font-size: 16px;
  color: var(--default-text-color, inherit);
  font-weight: 500;
}
.upload-btn[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 132px;
  height: 42px;
  padding: 0 18px;
  border: 1px solid var(--grid-rows-border, #dee2e6);
  border-radius: 10px;
  background: var(--white-color, #fff);
  color: var(--default-text-color, inherit);
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}
.upload-btn[_ngcontent-%COMP%]:hover {
  border-color: var(--ace-btn-primary, #50c878);
}
.drop-zone-input[_ngcontent-%COMP%] {
  display: none;
}
.file-name[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--default-text-color, inherit);
  word-break: break-word;
  max-width: 100%;
}
.file-placeholder[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--default-text-color, inherit);
  opacity: 0.7;
}
.file-error[_ngcontent-%COMP%] {
  font-size: 13px;
  color: #dc3545;
  font-weight: 500;
}
.ki-file-view[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 0.5rem 0 0.75rem;
}
.ki-file-view__icon-wrap[_ngcontent-%COMP%] {
  font-size: 36px;
  line-height: 1;
  color: #3333ff;
  flex-shrink: 0;
}
.ki-file-view__info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.ki-file-view__link[_ngcontent-%COMP%] {
  color: #3333ff;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  word-break: break-word;
}
.ki-file-view__link[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
.ki-file-view__empty[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--default-text-color, inherit);
  opacity: 0.7;
}
.ki-file-view__hint[_ngcontent-%COMP%] {
  font-size: 12px;
  color: var(--grey-color, #80868e);
}`], changeDetection: 0 });
};
var P = class n2 {
  constructor(e) {
    this.http = e;
  }
  base = `${R.baseUrl}${R.knowledgeIntake.base}`;
  getAll() {
    return this.http.get(this.base);
  }
  getById(e) {
    return this.http.get(`${this.base}/${e}`);
  }
  create(e, t, i) {
    let d = new FormData();
    return d.append("title", e), d.append("isActive", String(t)), d.append("file", i), this.http.post(this.base, d);
  }
  update(e, t, i, d) {
    let g = new FormData();
    return g.append("title", t), g.append("isActive", String(i)), d && g.append("file", d), this.http.put(`${this.base}/${e}`, g);
  }
  delete(e) {
    return this.http.delete(`${this.base}/${e}`, { responseType: "text" });
  }
  getFileUrl(e) {
    return `${this.base}/${e}/file`;
  }
  toggleActive(e, t) {
    return this.http.patch(`${this.base}/${e}/active?enabled=${t}`, {});
  }
  static \u0275fac = function(t) {
    return new (t || n2)(j(H));
  };
  static \u0275prov = U({ token: n2, factory: n2.\u0275fac, providedIn: "root" });
};
function Ee(n4, e) {
  if (n4 & 1) {
    let t = D();
    l(0, "app-dialog-container", 9), h("closeEvent", function() {
      b(t);
      let d = c();
      return w(d.closeDialog());
    }), o();
  }
  if (n4 & 2) {
    let t = c();
    r("component", t.knowledgeDialog)("modalTitle", t.dialogTitle)("isFullViewModal", true)("componentParams", t.dialogParams);
  }
}
var ce = class n3 {
  constructor(e, t, i, d) {
    this.knowledgeIntakeService = e;
    this.toastr = t;
    this.translationService = i;
    this.appLanguageService = d;
  }
  language = "en";
  knowledgeDialog = null;
  dialogTitle = "";
  dialogParams = null;
  records = [];
  tableData = [];
  tableColumns = [];
  breadcrumbItems = [{ label: "" }];
  subscriptions = [];
  ngOnInit() {
    this.language = this.getStoredLanguage(), this.initializeTranslatedLabels(), this.loadRecords(), this.subscriptions.push(this.appLanguageService.selectedLanguage$.subscribe((e) => {
      this.language = e?.isoCode || this.getStoredLanguage(), this.initializeTranslatedLabels();
    }));
  }
  ngOnDestroy() {
    this.subscriptions.forEach((e) => e.unsubscribe());
  }
  fetchData = () => _(this, null, function* () {
    return yield this.loadRecords(), this.tableData;
  });
  openAddRecord() {
    this.dialogTitle = this.translationService.translate("Add Document Link"), this.dialogParams = { mode: "create", data: null, app_language: this.language, close: this.closeDialog.bind(this), saveKnowledge: this.handleSaveFromModal }, this.knowledgeDialog = k;
  }
  viewRecord(e) {
    this.dialogTitle = this.translationService.translate("View Document Link"), this.dialogParams = { mode: "view", data: e, app_language: this.language, fileUrl: e?.id ? this.knowledgeIntakeService.getFileUrl(e.id) : "", close: this.closeDialog.bind(this), saveKnowledge: this.handleSaveFromModal }, this.knowledgeDialog = k;
  }
  editRecord(e) {
    this.dialogTitle = this.translationService.translate("Edit Document Link"), this.dialogParams = { mode: "edit", data: e, app_language: this.language, fileUrl: e?.id ? this.knowledgeIntakeService.getFileUrl(e.id) : "", close: this.closeDialog.bind(this), saveKnowledge: this.handleSaveFromModal }, this.knowledgeDialog = k;
  }
  closeDialog() {
    this.knowledgeDialog = null, this.dialogParams = null, this.dialogTitle = "";
  }
  loadRecords() {
    return _(this, null, function* () {
      try {
        let e = yield y(this.knowledgeIntakeService.getAll()), t = Array.isArray(e) ? e : e?.data ?? [];
        this.records = t, this.mapTableData();
      } catch (e) {
        console.error("Failed to load knowledge intake records", e), this.records = [], this.tableData = [];
      }
    });
  }
  deleteRow = (e) => _(this, null, function* () {
    let t = Number(e);
    if (t) try {
      yield y(this.knowledgeIntakeService.delete(t)), yield this.loadRecords(), this.toastr.success(this.translationService.translate("Document deleted"), "", { positionClass: this.toastPos() });
    } catch (i) {
      console.error("Failed to delete knowledge intake:", i), this.toastr.error(this.translationService.translate("Failed to delete document"), "", { positionClass: this.toastPos() });
    }
  });
  initializeTranslatedLabels() {
    this.breadcrumbItems = [{ label: this.translationService.translate("Document Links") }], this.tableColumns = [{ fieldName: "id", displayName: this.translationService.translate("ID"), property: "id", canExport: true }, { fieldName: "title", displayName: this.translationService.translate("Title"), property: "title", canExport: true }, { fieldName: "isIngestedLabel", displayName: this.translationService.translate("Is Ingested"), property: "isIngestedLabel", canExport: true, severityInfo: de }, { fieldName: "isActiveLabel", displayName: this.translationService.translate("Is Active"), property: "isActiveLabel", canExport: true, severityInfo: se }, { fieldName: "createdAtLabel", displayName: this.translationService.translate("Creation Date"), property: "createdAtLabel", canExport: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Actions"), property: "tblAction", canExport: false }];
  }
  mapTableData() {
    this.tableData = [...this.records].map((e) => z(B({}, e), { isIngestedLabel: e.isIngested ? "Yes" : "No", isActiveLabel: e.isActive ? "Active" : "Inactive", createdAtLabel: this.formatDate(e.createdAt), tblAction: "" }));
  }
  formatDate(e) {
    return F(typeof e == "string" ? e : null, "-");
  }
  handleSaveFromModal = (e) => _(this, null, function* () {
    let t = this.dialogParams?.mode;
    try {
      t === "edit" && e.id ? (yield y(this.knowledgeIntakeService.update(e.id, e.title, e.isActive, e.file)), this.toastr.success(this.translationService.translate("Document updated"), "", { positionClass: this.toastPos() })) : (yield y(this.knowledgeIntakeService.create(e.title, e.isActive, e.file)), this.toastr.success(this.translationService.translate("Document created"), "", { positionClass: this.toastPos() })), yield this.loadRecords(), this.closeDialog();
    } catch (i) {
      console.error("Knowledge intake save failed:", i), this.toastr.error(this.translationService.translate("Failed to save document"), "", { positionClass: this.toastPos() });
    }
  });
  toastPos() {
    return this.getStoredLanguage() === "ar" ? "toast-top-left" : "toast-top-right";
  }
  getStoredLanguage() {
    return this.appLanguageService.getSelectedLanguageCode() || localStorage.getItem("appLang") || "en";
  }
  static \u0275fac = function(t) {
    return new (t || n3)(x(P), x(te), x(E), x(oe));
  };
  static \u0275cmp = C({ type: n3, selectors: [["app-knowledge-intake"]], standalone: true, features: [T], decls: 11, vars: 13, consts: [[1, "knowledge-intake-page", "ace-list-page"], [1, "knowledge-intake-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "knowledge-intake-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], [3, "items"], [1, "section-content", "ace-template-container__body"], ["tblToolbar", "vmd", "dataKey", "id", 3, "onAdd", "onViewClick", "onModifyClick", "tblData", "tblHeader", "refreshData", "dialogDeletePrompt", "hasAdd"], [3, "component", "modalTitle", "isFullViewModal", "componentParams", "closeEvent", 4, "ngIf"], [3, "closeEvent", "component", "modalTitle", "isFullViewModal", "componentParams"]], template: function(t, i) {
    t & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), m(4), s(5, "aceTranslate"), o()(), l(6, "div", 4), f(7, "app-breadcrumb", 5), o()(), l(8, "div", 6)(9, "app-tablev2", 7), h("onAdd", function() {
      return i.openAddRecord();
    })("onViewClick", function(g) {
      return i.viewRecord(g);
    })("onModifyClick", function(g) {
      return i.editRecord(g);
    }), o()(), u(10, Ee, 1, 4, "app-dialog-container", 8), o()), t & 2 && (S("rtl-mode", i.language === "ar"), Y("dir", i.language === "ar" ? "rtl" : "ltr"), a(4), v(" ", p(5, 11, "Document Links"), " "), a(3), r("items", i.breadcrumbItems), a(2), r("tblData", i.tableData)("tblHeader", i.tableColumns)("refreshData", i.fetchData)("dialogDeletePrompt", i.deleteRow)("hasAdd", true), a(), r("ngIf", i.knowledgeDialog));
  }, dependencies: [A, M, K, re, ne, ie], styles: [`/* src/app/layouts/knowledge-intake/knowledge-intake.component.scss */
.no-wrap {
  white-space: nowrap;
}
.knowledge-intake-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.knowledge-intake-title {
  white-space: nowrap;
}
.header-actions {
  display: flex;
  align-items: center;
}
.rtl-mode .knowledge-intake-header {
  direction: rtl;
}
`], encapsulation: 2 });
};
export { ce as KnowledgeIntakeComponent };
