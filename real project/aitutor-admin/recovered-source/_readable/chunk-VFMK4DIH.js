import { i as se, j as de } from "./chunk-AHHLLOTN.js";
import "./chunk-WJOIPVYG.js";
import { a as m } from "./chunk-PTT3WOP2.js";
import { $a as L, Ib as ae, La as oe, _b as le, db as ne, eb as re, ib as ie, kf as I, x as C } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { D as ee, F as te, e as J, i as Q, n as X, s as Z } from "./chunk-DHALEJER.js";
import { $b as y, Ed as W, Fa as j, Ga as B, Gd as k, Jb as w, Kc as T, Lc as G, Mb as M, Mc as q, Nb as l, Pb as V, Rd as K, Uc as d, Vc as c, Zb as s, _b as a, ae as Y, dc as R, gc as g, ic as x, la as O, lc as H, qa as U, qb as r, rb as p, v as D, va as _, w as N, wc as u, xc as $, yc as f, zc as z } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as F, b as A, k as S } from "./chunk-UD2GZIDF.js";
var b = class n {
  constructor(t) {
    this.http = t;
  }
  getKnowledgeSources() {
    return this.http.get(`${m.baseUrl}${m.knowledgeSource.base}`);
  }
  addKnowledgeSource(t) {
    return this.http.post(`${m.baseUrl}${m.knowledgeSource.add}`, t);
  }
  deleteKnowledgeSource(t) {
    return this.http.delete(`${m.baseUrl}${m.knowledgeSource.base}${t}`);
  }
  markKnowledgeSourceAsLoaded(t) {
    return this.http.post(`${m.baseUrl}${m.knowledgeSource.base}mark-as-loaded`, t);
  }
  loadSourcesFromAPI(t) {
    return this.http.post(m.knowledgeSourceLoadingUrl, t, { headers: { "Content-Type": "application/json" } }).pipe(N(5 * 60 * 1e3));
  }
  static \u0275fac = function(e) {
    return new (e || n)(U(Y));
  };
  static \u0275prov = O({ token: n, factory: n.\u0275fac, providedIn: "root" });
};
var fe = () => ({ width: "100%", height: "45px" });
function he(n4, t) {
  n4 & 1 && (s(0, "small", 16), u(1), d(2, "aceTranslate"), a()), n4 & 2 && (r(), f(" ", c(2, 1, "URLIsRequired"), " "));
}
function be(n4, t) {
  n4 & 1 && (s(0, "small", 16), u(1), d(2, "aceTranslate"), a()), n4 & 2 && (r(), f(" ", c(2, 1, "PleaseEnterValidURL"), " "));
}
function we(n4, t) {
  n4 & 1 && (y(0, "app-button", 17), d(1, "aceTranslate")), n4 & 2 && l("buttonText", c(1, 1, "Save"));
}
var E = class n2 {
  constructor(t, e, o, i) {
    this.fb = t;
    this.svc = e;
    this.toastr = o;
    this.translationService = i;
  }
  mode = "add";
  data = null;
  close;
  saveKnowledgeSource;
  form;
  saving = false;
  get lastUpdatedDisplayText() {
    return se(this.data, "--");
  }
  ngOnInit() {
    this.form = this.fb.group({ url: [this.data?.url ?? "", [J.required, this.urlValidator.bind(this)]] }), this.mode === "view" && this.form.disable();
  }
  urlValidator(t) {
    let e = t?.value;
    return e ? /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(e) ? null : { invalidUrl: true } : null;
  }
  save() {
    return S(this, null, function* () {
      if (this.mode === "view") return;
      if (this.form.invalid) {
        this.toastr.warning(this.translationService.translate("PleaseEnterValidUrl") || "Please enter a valid URL"), this.form.markAllAsTouched(), de();
        return;
      }
      let t = { url: (this.form.get("url")?.value || "").trim() };
      this.saving = true;
      try {
        yield this.svc.addKnowledgeSource(t).toPromise(), this.toastr.success(this.translationService.translate("KnowledgeSourceAdded") || "Knowledge source added successfully"), yield this.saveKnowledgeSource?.(t), this.close?.();
      } catch {
        this.toastr.error(this.translationService.translate("ErrorAddingKnowledgeSource") || "Error adding knowledge source");
      } finally {
        this.saving = false;
      }
    });
  }
  cancel() {
    this.close?.();
  }
  static \u0275fac = function(e) {
    return new (e || n2)(p(ee), p(b), p(C), p(L));
  };
  static \u0275cmp = _({ type: n2, selectors: [["app-knowledge-source-form"]], inputs: { mode: "mode", data: "data", close: "close", saveKnowledgeSource: "saveKnowledgeSource" }, standalone: true, features: [T], decls: 27, vars: 27, consts: [[3, "ngSubmit", "formGroup"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-12"], [1, "project-font", "project-label", "d-block", "mb-2"], [1, "required"], ["inputType", "text", "inputClass", "w-100", 3, "inputChange", "hasLabel", "disabledInput", "inputCustomStyle", "inputPlaceholder", "value"], ["class", "text-danger", 4, "ngIf"], [1, "mt-4", "d-flex", "justify-content-between", "align-items-center"], [1, "text-muted", "small"], [1, "d-flex", "gap-2"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText", 4, "ngIf"], [1, "text-danger"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText"]], template: function(e, o) {
    if (e & 1 && (s(0, "form", 0), g("ngSubmit", function() {
      return o.save();
    }), s(1, "div", 1)(2, "div", 2)(3, "h6", 3), u(4), d(5, "aceTranslate"), a()(), s(6, "div", 4)(7, "div", 5)(8, "div", 6)(9, "label", 7), u(10), d(11, "aceTranslate"), s(12, "span", 8), u(13, "*"), a()(), s(14, "app-input", 9), d(15, "aceTranslate"), g("inputChange", function(h) {
      let v, P;
      return (v = o.form.get("url")) == null || v.setValue(h), (P = o.form.get("url")) == null ? null : P.markAsTouched();
    }), a(), w(16, he, 3, 3, "small", 10)(17, be, 3, 3, "small", 10), a()()()(), s(18, "div", 11)(19, "div", 12), u(20), d(21, "aceTranslate"), a(), s(22, "div", 13)(23, "app-button", 14), d(24, "aceTranslate"), d(25, "aceTranslate"), g("btnClick", function() {
      return o.cancel();
    }), a(), w(26, we, 2, 3, "app-button", 15), a()()()), e & 2) {
      let i, h, v;
      l("formGroup", o.form), r(4), $(c(5, 14, "External Link")), r(6), f(" ", c(11, 16, "URL"), " "), r(4), H("inputPlaceholder", c(15, 18, "EnterKnowledgeSourceURL")), l("hasLabel", false)("disabledInput", o.mode === "view" || o.saving)("inputCustomStyle", G(26, fe))("value", (i = o.form.get("url")) == null ? null : i.value), r(2), l("ngIf", ((h = o.form.get("url")) == null ? null : h.hasError("required")) && ((h = o.form.get("url")) == null ? null : h.touched)), r(), l("ngIf", ((v = o.form.get("url")) == null ? null : v.hasError("invalidUrl")) && ((v = o.form.get("url")) == null ? null : v.touched)), r(3), z("", c(21, 20, "Last Updated On"), ": ", o.lastUpdatedDisplayText, ""), r(3), l("buttonText", o.mode === "view" ? c(24, 22, "Close") : c(25, 24, "Cancel")), r(3), l("ngIf", o.mode !== "view");
    }
  }, dependencies: [K, k, te, X, Q, Z, I, re, ae], styles: [`

.knowledge-source-form[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%] {
  color: #dc3545;
}`] });
};
var ye = (n4) => ({ spinner: n4 });
function _e(n4, t) {
  if (n4 & 1) {
    let e = R();
    s(0, "app-dialog-container", 12), g("closeEvent", function() {
      j(e);
      let i = x();
      return B(i.closeDialog());
    }), a();
  }
  if (n4 & 2) {
    let e = x();
    l("component", e.knowledgeDialog)("modalTitle", e.dialogTitle)("isFullViewModal", true)("componentParams", e.dialogParams);
  }
}
var Te = [{ value: "Loaded", severity: "green" }, { value: "Not Loaded", severity: "red" }], ue = class n3 {
  constructor(t, e, o, i) {
    this.knowledgeSourceService = t;
    this.toastr = e;
    this.translationService = o;
    this.appLanguageService = i;
  }
  knowledgeSources = [];
  tblHeader = [];
  tblData = [];
  sourcesLoading = false;
  language = "en";
  knowledgeDialog = null;
  dialogParams = null;
  dialogTitle = "";
  breadcrumbItems = [{ label: "" }];
  subscriptions = [];
  ngOnInit() {
    this.language = this.getStoredLanguage(), this.syncLabels(), this.initializeTableHeaders(), this.loadKnowledgeSources(), this.subscriptions.push(this.appLanguageService.selectedLanguage$.subscribe((t) => {
      this.language = t?.isoCode || this.getStoredLanguage(), this.syncLabels(), this.initializeTableHeaders();
    }));
  }
  ngOnDestroy() {
    this.subscriptions.forEach((t) => t.unsubscribe());
  }
  fetchData = () => S(this, null, function* () {
    return yield this.loadKnowledgeSources(), this.tblData;
  });
  getStoredLanguage() {
    return this.appLanguageService.getSelectedLanguageCode() || localStorage.getItem("appLang") || "en";
  }
  syncLabels() {
    this.dialogTitle = this.translationService.translate("External Links"), this.breadcrumbItems = [{ label: this.translationService.translate("External Links") }];
  }
  initializeTableHeaders() {
    this.tblHeader = [{ displayName: this.translationService.translate("ID"), fieldName: "id", property: "id", canSort: true, canExport: true }, { displayName: this.translationService.translate("URL"), fieldName: "url", property: "url", canSort: true, canExport: true }, { displayName: this.translationService.translate("Status"), fieldName: "statusDisplay", property: "statusDisplay", canSort: true, canExport: true, severityInfo: Te }, { displayName: this.translationService.translate("Actions"), fieldName: "tblAction", property: "tblAction", canSort: false, canExport: false }];
  }
  loadKnowledgeSources() {
    return S(this, null, function* () {
      this.sourcesLoading = true;
      try {
        let t = yield D(this.knowledgeSourceService.getKnowledgeSources());
        this.knowledgeSources = (t || []).map((e) => A(F({}, e), { tblAction: "delete", statusDisplay: e.isLoaded ? "Loaded" : "Not Loaded" })), this.tblData = [...this.knowledgeSources];
      } catch (t) {
        console.error("Error loading knowledge sources:", t), this.toastr.error(this.translationService.translate("ErrorLoadingKnowledgeSources") || "Error loading knowledge sources"), this.tblData = [];
      } finally {
        this.sourcesLoading = false;
      }
    });
  }
  openAddSourceDialog() {
    this.dialogTitle = this.translationService.translate("Add External Link"), this.dialogParams = { mode: "add", data: null, close: this.closeDialog.bind(this), saveKnowledgeSource: this.handleSaveFromModal }, this.knowledgeDialog = E;
  }
  closeDialog() {
    this.knowledgeDialog = null, this.dialogParams = null;
  }
  handleSaveFromModal = (t) => S(this, null, function* () {
    yield this.loadKnowledgeSources();
  });
  deleteRow = (t) => S(this, null, function* () {
    let e = Number(t);
    if (e) try {
      yield D(this.knowledgeSourceService.deleteKnowledgeSource(e)), this.toastr.success(this.translationService.translate("KnowledgeSourceDeleted") || "Knowledge source deleted successfully"), yield this.loadKnowledgeSources();
    } catch (o) {
      console.error("Error deleting knowledge source:", o), this.toastr.error(this.translationService.translate("ErrorDeletingKnowledgeSource") || "Error deleting knowledge source");
    }
  });
  loadSourcesFromAPI() {
    let t = this.knowledgeSources.filter((e) => !e.isLoaded).map((e) => ({ id: e.id, url: e.url }));
    if (t.length === 0) {
      this.toastr.warning(this.translationService.translate("No sources to load"));
      return;
    }
    this.sourcesLoading = true, this.knowledgeSourceService.loadSourcesFromAPI(t).subscribe({ next: (e) => {
      if (e.ok) {
        this.toastr.success(e.message);
        let o = (e.results || []).filter((i) => i.success).map((i) => i.id);
        o.length > 0 ? this.knowledgeSourceService.markKnowledgeSourceAsLoaded(o).subscribe({ next: () => {
          this.toastr.success(this.translationService.translate("Knowledge sources marked as loaded")), this.loadKnowledgeSources(), this.sourcesLoading = false;
        }, error: (i) => {
          console.error("Error marking sources as loaded:", i), this.toastr.error(this.translationService.translate("Error marking sources as loaded")), this.sourcesLoading = false;
        } }) : this.sourcesLoading = false;
      } else this.toastr.error(e.message || this.translationService.translate("Failed to load sources")), this.sourcesLoading = false;
    }, error: (e) => {
      console.error("Error loading sources from API:", e), this.toastr.error(this.translationService.translate("ErrorLoadingKnowledgeSourcesFromAPI") || "Error loading sources from API"), this.sourcesLoading = false;
    } });
  }
  static \u0275fac = function(e) {
    return new (e || n3)(p(b), p(C), p(L), p(ie));
  };
  static \u0275cmp = _({ type: n3, selectors: [["app-knowledge-sources"]], standalone: true, features: [T], decls: 16, vars: 20, consts: [[1, "knowledge-sources-page", "ace-list-page"], [1, "knowledge-sources-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "knowledge-sources-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], [1, "button-group", "d-flex", "align-items-center", "gap-2"], ["type", "button", 1, "btn-load", 3, "click", "disabled"], [1, "pi", "pi-download", 3, "ngClass"], [3, "items"], [1, "section-content", "ace-template-container__body"], ["tblToolbar", "d", "dataKey", "id", 3, "onAdd", "tblData", "tblHeader", "refreshData", "dialogDeletePrompt", "hasAdd"], [3, "component", "modalTitle", "isFullViewModal", "componentParams", "closeEvent", 4, "ngIf"], [3, "closeEvent", "component", "modalTitle", "isFullViewModal", "componentParams"]], template: function(e, o) {
    e & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), u(4), d(5, "aceTranslate"), a()(), s(6, "div", 4)(7, "div", 5)(8, "button", 6), g("click", function() {
      return o.loadSourcesFromAPI();
    }), y(9, "i", 7), u(10), d(11, "aceTranslate"), a()(), y(12, "app-breadcrumb", 8), a()(), s(13, "div", 9)(14, "app-tablev2", 10), g("onAdd", function() {
      return o.openAddSourceDialog();
    }), a()(), w(15, _e, 1, 4, "app-dialog-container", 11), a()), e & 2 && (V("rtl-mode", o.language === "ar"), M("dir", o.language === "ar" ? "rtl" : "ltr"), r(4), f(" ", c(5, 14, "External Links"), " "), r(4), l("disabled", o.sourcesLoading), r(), l("ngClass", q(18, ye, o.sourcesLoading)), r(), f(" ", c(11, 16, "LoadSources"), " "), r(2), l("items", o.breadcrumbItems), r(2), l("tblData", o.tblData)("tblHeader", o.tblHeader)("refreshData", o.fetchData)("dialogDeletePrompt", o.deleteRow)("hasAdd", true), r(), l("ngIf", o.knowledgeDialog));
  }, dependencies: [K, W, k, I, le, oe, ne], styles: [`/* src/app/layouts/knowledge-sources/knowledge-sources.component.scss */
.no-wrap {
  white-space: nowrap;
}
.knowledge-sources-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.knowledge-sources-title {
  white-space: nowrap;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.rtl-mode .knowledge-sources-header {
  direction: rtl;
}
.rtl-mode .header-actions {
  flex-direction: row-reverse;
}
.spinner {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.btn-load {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
  border: none;
  background-color: rgba(51, 51, 255, 0.08);
  color: var(--default-chart-label-color);
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-load i {
  font-size: 14px;
  display: flex;
  align-items: center;
}
.btn-load:hover {
  background-color: rgba(51, 51, 255, 0.15);
}
.btn-load:active {
  transform: scale(0.98);
}
.btn-load:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
`], encapsulation: 2 });
};
export { ue as KnowledgeSourcesComponent };
