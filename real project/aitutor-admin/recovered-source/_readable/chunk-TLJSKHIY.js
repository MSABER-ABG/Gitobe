import { c as Z, i as ee } from "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import { a as W, c as X } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import { b as Y } from "./chunk-4XSBQIQD.js";
import { a as Q } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as q } from "./chunk-PTT3WOP2.js";
import { $a as G, A as z, La as J, _b as K, db as U, x as H } from "./chunk-5S4GQOVQ.js";
import { h as $, l as f } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as M, Fa as R, Ga as O, Gd as L, Jb as E, Kc as B, Ma as j, Mc as I, Nb as l, Rd as N, Zb as c, _b as s, dc as k, gc as D, ic as g, ma as v, qb as i, ra as h, rb as w, v as p, va as S, wa as y, wc as C, xc as V, yc as x } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as F, b as P, k as m } from "./chunk-UD2GZIDF.js";
var b = class o {
  static \u0275fac = function(t) {
    return new (t || o)();
  };
  static \u0275cmp = S({ type: o, selectors: [["app-school-management"]], decls: 1, vars: 0, template: function(t, a) {
    t & 1 && M(0, "router-outlet");
  }, dependencies: [$], encapsulation: 2 });
};
var oe = (o5) => ({ label: o5 }), re = (o5) => [o5];
function ne(o5, e) {
  if (o5 & 1 && (c(0, "div", 13), C(1), s()), o5 & 2) {
    let t = g();
    i(), x(" ", t.errorMessage, " ");
  }
}
function ie(o5, e) {
  if (o5 & 1 && (c(0, "div", 14), C(1), s()), o5 & 2) {
    let t = g();
    i(), x(" ", t.successMessage, " ");
  }
}
function se(o5, e) {
  if (o5 & 1) {
    let t = k();
    c(0, "app-dialog-container", 15), D("closeEvent", function() {
      R(t);
      let n = g();
      return O(n.closeDialog());
    }), s();
  }
  if (o5 & 2) {
    let t = g();
    l("component", t.dialogComponent)("componentParams", t.dialogParams)("modalTitle", t.modalTitle)("isFullViewModal", true);
  }
}
var d = class o2 {
  constructor(e, t) {
    this.modal = e;
    this.svc = t;
  }
  destroyRef = h(j);
  translationService = h(G);
  pageRefreshService = h(Q);
  toastr = h(H);
  brandingTerms = Y(q);
  modalTitle = this.translationService.translate("");
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = this.buildTableHeaders();
  tblData = [];
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("schools").pipe(z(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  buildTableHeaders() {
    let e = this.brandingTerms.entities.school;
    return [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "nameEn", displayName: `${e} Name (EN)`, actualName: "nameEn", property: "nameEn", canExport: true, canSort: true }, { fieldName: "nameNative", displayName: `${e} Name (Native)`, actualName: "nameNative", property: "nameNative", canExport: true, canSort: true }, { fieldName: "code", displayName: this.translationService.translate("Code"), actualName: "code", property: "code", canExport: true, canSort: true }, { fieldName: "email", displayName: this.translationService.translate("Email"), actualName: "email", property: "email", canExport: true, canSort: true }, { fieldName: "phone", displayName: this.translationService.translate("Phone"), actualName: "phone", property: "phone", canExport: true, canSort: true }, { fieldName: "status", displayName: this.translationService.translate("Status"), actualName: "status", property: "status", canExport: true, canSort: true, severityInfo: X }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "15%" }];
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
  deleteRow = (e) => m(this, null, function* () {
    if (e) try {
      yield p(this.svc.deleteSchool(e)), this.successMessage = this.translationService.translate("School deleted."), this.errorMessage = null, this.toastr.success(this.successMessage), yield this.loadItems();
    } catch (t) {
      this.successMessage = null;
      let a = this.extractErrorMessage(t, this.translationService.translate("Cannot delete school because related records are attached. Remove or reassign them first."));
      this.errorMessage = a, this.toastr.error(a);
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return m(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let e = yield p(this.svc.getSchools(0, 100));
        this.items = this.normalizeList(e), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load schools.");
      }
    });
  }
  reloadPageData() {
    return m(this, null, function* () {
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
    return m(this, null, function* () {
      this.modalTitle = e === "create" ? this.translationService.translate("Add School") : e === "edit" ? this.translationService.translate("Edit School") : this.translationService.translate("School Details");
      let a = yield this.modal.getComponentByName("SchoolFormComponent");
      if (!a) {
        this.errorMessage = this.translationService.translate("SchoolFormComponent is not registered.");
        return;
      }
      let n = null;
      if ((e === "view" || e === "edit") && t) try {
        let r = yield p(this.svc.getSchoolById(t));
        n = this.normalizeOne(r);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load school details.");
        return;
      }
      this.dialogParams = { mode: e, schoolId: t ?? null, schoolData: n, onSave: (r) => this.onSaved(e, r), onCancel: () => this.closeDialog() }, this.dialogComponent = a;
    });
  }
  onSaved(e, t) {
    return m(this, null, function* () {
      if (e === "view") return null;
      this.errorMessage = null, this.successMessage = null;
      try {
        if (e === "create") {
          let a = { nameEn: t?.nameEn ?? "", nameNative: t?.nameNative ?? null, programId: t?.programId ?? null, code: t?.code ?? null, address: t?.address ?? null, phone: t?.phone ?? null, email: t?.email ?? null, status: t?.status ?? null };
          yield p(this.svc.createSchool(a)), this.successMessage = this.translationService.translate("School created.");
        } else {
          let a = t?.id;
          if (!a) {
            let r = this.translationService.translate("Missing school id.");
            return this.errorMessage = r, r;
          }
          let n = { nameEn: t.nameEn ?? null, nameNative: t.nameNative ?? null, programId: t.programId ?? null, code: t.code ?? null, address: t.address ?? null, phone: t.phone ?? null, email: t.email ?? null, status: t.status ?? null };
          yield p(this.svc.updateSchool(a, n)), this.successMessage = this.translationService.translate("School updated.");
        }
        return yield this.loadItems(), this.closeDialog(), null;
      } catch (a) {
        this.successMessage = null;
        let n = e === "create" ? this.translationService.translate("Failed to create school.") : this.translationService.translate("Failed to update school."), r = this.extractErrorMessage(a, n);
        return this.errorMessage = r, r;
      }
    });
  }
  extractErrorMessage(e, t) {
    let a = [e?.originalError?.error, e?.error, e];
    for (let n of a) {
      let r = this.extractMessageFromBody(n);
      if (r) return r;
    }
    return t;
  }
  extractMessageFromBody(e) {
    if (!e) return "";
    if (typeof e == "string") {
      let n = this.tryParseJson(e);
      return n ? this.extractMessageFromBody(n) : e.trim();
    }
    if (e?.errors && typeof e.errors == "object") {
      let r = (Array.isArray(e.errors) ? e.errors : Object.entries(e.errors).map(([u, _]) => `${u}: ${Array.isArray(_) ? _.join(", ") : _}`)).map((u) => typeof u == "string" ? u.trim() : u?.message?.trim?.() ?? "").filter(Boolean).join(" | ");
      if (r) return r;
    }
    let t = typeof e?.message == "string" ? e.message.trim() : "", a = typeof e?.devMessage == "string" ? e.devMessage.trim() : "";
    return a && this.isGenericErrorMessage(t) ? a : t && a ? `${t}: ${a}` : t || a || "";
  }
  isGenericErrorMessage(e) {
    return /^(something went wrong|please try again|internal server error|error)$/i.test(e.trim());
  }
  tryParseJson(e) {
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  refreshTable() {
    this.tblData = this.items.map((e, t) => P(F({}, e), { rowNumber: t + 1, status: this.translationService.translate(W(e.status)), tblAction: true }));
  }
  static \u0275fac = function(t) {
    return new (t || o2)(w(ee), w(Z));
  };
  static \u0275cmp = S({ type: o2, selectors: [["app-schools"]], standalone: true, features: [B], decls: 14, vars: 19, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(t, a) {
    t & 1 && (c(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), C(7), s()(), c(8, "div", 7), M(9, "app-breadcrumb", 8), s()(), E(10, ne, 2, 1, "div", 9)(11, ie, 2, 1, "div", 10), c(12, "app-tablev2", 11), D("onAdd", function() {
      return a.onAddNewClick();
    })("onViewClick", function(r) {
      return a.onView(r);
    })("onModifyClick", function(r) {
      return a.onEdit(r);
    }), s(), E(13, se, 1, 4, "app-dialog-container", 12), s()()()()), t & 2 && (i(7), V(a.brandingTerms.navigation.schools), i(2), l("items", I(17, re, I(15, oe, a.brandingTerms.navigation.schools))), i(), l("ngIf", a.errorMessage), i(), l("ngIf", a.successMessage), i(), l("tblHeader", a.tblHeader)("tblData", a.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", a.deleteRow), i(), l("ngIf", a.dialogComponent));
  }, dependencies: [N, L, J, K, U] });
};
var le = [{ path: "", component: b, children: [{ path: "", redirectTo: "schools", pathMatch: "full" }, { path: "schools", component: d }] }], T = class o3 {
  static \u0275fac = function(t) {
    return new (t || o3)();
  };
  static \u0275mod = y({ type: o3 });
  static \u0275inj = v({ imports: [f.forChild(le), f] });
};
var te = class o4 {
  static \u0275fac = function(t) {
    return new (t || o4)();
  };
  static \u0275mod = y({ type: o4 });
  static \u0275inj = v({ imports: [N, f, T, d] });
};
export { te as SchoolManagementModule };
