import { i as K } from "./chunk-AKL4ELOC.js";
import { b as Y } from "./chunk-MIBTDJ7V.js";
import { b as f } from "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import { a as B } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { $a as j, A as O, Ib as $, La as k, Lb as ee, _b as w, db as H, eb as Z, kf as z } from "./chunk-5S4GQOVQ.js";
import { l as X } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as P, Fa as G, Ga as R, Gd as V, Jb as h, Kc as L, Ma as F, Mc as C, Nb as l, Rd as b, Uc as T, Vc as _, Zb as o, _b as s, dc as A, gc as M, ic as d, ma as D, qb as n, ra as S, rb as g, v as u, va as N, wa as I, wc as m, xc as E, yc as v } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as y, b as x, k as p } from "./chunk-UD2GZIDF.js";
function ne(a6, t) {
  if (a6 & 1 && (o(0, "div", 9), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.errorMessage, `
`);
  }
}
function re(a6, t) {
  if (a6 & 1 && (o(0, "div", 10), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.successMessage, `
`);
  }
}
var U = class a {
  errorMessage = "";
  successMessage = "";
  ngOnInit() {
  }
  static \u0275fac = function(e) {
    return new (e || a)();
  };
  static \u0275cmp = N({ type: a, selectors: [["app-guardian-management"]], decls: 12, vars: 2, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "card-body"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"]], template: function(e, i) {
    e & 1 && (h(0, ne, 2, 1, "div", 0)(1, re, 2, 1, "div", 1), o(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h4", 7), m(8, "Guardian Management"), s()(), o(9, "div", 8)(10, "p"), m(11, "Guardian Management content goes here"), s()()()()()()), e & 2 && (l("ngIf", i.errorMessage), n(), l("ngIf", i.successMessage));
  } });
};
var de = (a6) => ({ label: a6 }), me = (a6) => [a6];
function pe(a6, t) {
  if (a6 & 1 && (o(0, "div", 13), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.errorMessage, " ");
  }
}
function ue(a6, t) {
  if (a6 & 1 && (o(0, "div", 14), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.successMessage, " ");
  }
}
function ve(a6, t) {
  if (a6 & 1) {
    let e = A();
    o(0, "app-dialog-container", 15), M("closeEvent", function() {
      G(e);
      let r = d();
      return R(r.closeDialog());
    }), s();
  }
  if (a6 & 2) {
    let e = d();
    l("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var J = class a2 {
  constructor(t, e, i) {
    this.modal = t;
    this.svc = e;
    this.translationService = i;
  }
  destroyRef = S(F);
  pageRefreshService = S(B);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("guardians").pipe(O(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "firstName", displayName: this.translationService.translate("First Name"), actualName: "firstName", property: "firstName", canExport: true, canSort: true }, { fieldName: "lastName", displayName: this.translationService.translate("Last Name"), actualName: "lastName", property: "lastName", canExport: true, canSort: true }, { fieldName: "email", displayName: this.translationService.translate("Email"), actualName: "email", property: "email", canExport: true, canSort: true }, { fieldName: "relationshipType", displayName: this.translationService.translate("Relationship Type"), actualName: "relationshipType", property: "relationshipType", canExport: true, canSort: true }, { fieldName: "isActiveText", displayName: this.translationService.translate("Active"), actualName: "isActiveText", property: "isActiveText", canExport: true, severityInfo: f, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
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
  deleteRow = (t) => p(this, null, function* () {
    if (t) try {
      yield u(this.svc.deleteGuardian(t)), this.successMessage = this.translationService.translate("Guardian deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete guardian.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return p(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield u(this.svc.getGuardians(0, 100));
        this.items = this.normalizeList(t), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load guardians.");
      }
    });
  }
  reloadPageData() {
    return p(this, null, function* () {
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
    return p(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Guardian") : t === "edit" ? this.translationService.translate("Edit Guardian") : this.translationService.translate("Guardian Details");
      let i = yield this.modal.getComponentByName("GuardianFormComponent");
      if (!i) {
        this.errorMessage = this.translationService.translate("GuardianFormComponent is not registered.");
        return;
      }
      let r = null;
      if ((t === "view" || t === "edit") && e) try {
        let c = yield u(this.svc.getGuardianById(e));
        r = this.normalizeOne(c);
      } catch {
        this.errorMessage = this.translationService.translate("Failed to load guardian details.");
        return;
      }
      this.dialogParams = { mode: t, guardianId: e ?? null, guardianData: r, onSave: (c) => void this.onSaved(t, c), onCancel: () => this.closeDialog() }, this.dialogComponent = i;
    });
  }
  onSaved(t, e) {
    return p(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let i = y({ firstName: e?.firstName ?? "", lastName: e?.lastName ?? "", email: e?.email ?? "", userName: e?.userName ?? null, mobile: e?.mobile ?? null, phone: e?.phone ?? null, relationshipType: e?.relationshipType ?? null, learnerIds: Array.isArray(e?.learnerIds) ? e.learnerIds : [], isActive: !!e?.isActive }, e?.id ? { id: e.id } : {});
      try {
        if (t === "create") yield u(this.svc.createGuardian(i)), this.successMessage = this.translationService.translate("Guardian created.");
        else {
          let r = e?.id;
          if (!r) {
            this.errorMessage = this.translationService.translate("Missing guardian id.");
            return;
          }
          yield u(this.svc.updateGuardian(r, i)), this.successMessage = this.translationService.translate("Guardian updated.");
        }
        yield this.loadItems(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create guardian.") : this.translationService.translate("Failed to update guardian.");
      }
    });
  }
  refreshTable() {
    this.tblData = this.items.map((t, e) => x(y({}, t), { rowNumber: e + 1, isActiveText: t.isActive ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  static \u0275fac = function(e) {
    return new (e || a2)(g(K), g(Y), g(j));
  };
  static \u0275cmp = N({ type: a2, selectors: [["app-guardians-component"]], standalone: true, features: [L], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, i) {
    e & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), m(7), T(8, "aceTranslate"), s()(), o(9, "div", 7), P(10, "app-breadcrumb", 8), T(11, "aceTranslate"), s()(), h(12, pe, 2, 1, "div", 9)(13, ue, 2, 1, "div", 10), o(14, "app-tablev2", 11), M("onAdd", function() {
      return i.onAddNewClick();
    })("onViewClick", function(c) {
      return i.onView(c);
    })("onModifyClick", function(c) {
      return i.onEdit(c);
    }), s(), h(15, ve, 1, 4, "app-dialog-container", 12), s()()()()), e & 2 && (n(7), E(_(8, 15, "Guardians")), n(3), l("items", C(21, me, C(19, de, _(11, 17, "Guardians")))), n(2), l("ngIf", i.errorMessage), n(), l("ngIf", i.successMessage), n(), l("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", i.deleteRow), n(), l("ngIf", i.dialogComponent));
  }, dependencies: [b, V, k, w, H, z] });
};
var ge = (a6) => ({ label: a6 }), he = (a6) => [a6];
function fe(a6, t) {
  if (a6 & 1 && (o(0, "div", 13), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.errorMessage, " ");
  }
}
function ye(a6, t) {
  if (a6 & 1 && (o(0, "div", 14), m(1), s()), a6 & 2) {
    let e = d();
    n(), v(" ", e.successMessage, " ");
  }
}
function Se(a6, t) {
  if (a6 & 1) {
    let e = A();
    o(0, "app-dialog-container", 15), M("closeEvent", function() {
      G(e);
      let r = d();
      return R(r.closeDialog());
    }), s();
  }
  if (a6 & 2) {
    let e = d();
    l("component", e.dialogComponent)("componentParams", e.dialogParams)("modalTitle", e.modalTitle)("isFullViewModal", true);
  }
}
var Q = class a3 {
  constructor(t, e, i) {
    this.modal = t;
    this.svc = e;
    this.translationService = i;
  }
  destroyRef = S(F);
  pageRefreshService = S(B);
  modalTitle = "";
  dialogComponent = null;
  dialogParams = null;
  errorMessage = null;
  successMessage = null;
  items = [];
  tblHeader = [];
  tblData = [];
  ngOnInit() {
    this.initializeHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("learner-guardian-relationships").pipe(O(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "learnerFullName", displayName: this.translationService.translate("Learner Name"), actualName: "learnerFullName", property: "learnerFullName", canExport: true, canSort: true }, { fieldName: "guardianFullName", displayName: this.translationService.translate("Guardian Name"), actualName: "guardianFullName", property: "guardianFullName", canExport: true, canSort: true }, { fieldName: "isPrimaryText", displayName: this.translationService.translate("Primary"), actualName: "isPrimaryText", property: "isPrimaryText", canExport: true, severityInfo: f, canSort: true }, { fieldName: "canViewProgressText", displayName: this.translationService.translate("Can View Progress"), actualName: "canViewProgressText", property: "canViewProgressText", canExport: true, severityInfo: f, canSort: true }, { fieldName: "canReceiveNotificationsText", displayName: this.translationService.translate("Can Receive Notifications"), actualName: "canReceiveNotificationsText", property: "canReceiveNotificationsText", canExport: true, severityInfo: f, canSort: true }, { fieldName: "canManageAccountText", displayName: this.translationService.translate("Can Manage"), actualName: "canManageAccountText", property: "canManageAccountText", canExport: true, severityInfo: f, canSort: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }];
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
  deleteRow = (t) => p(this, null, function* () {
    if (t) try {
      yield u(this.svc.deleteLearnerGuardian(t)), this.successMessage = this.translationService.translate("Relationship deleted."), this.errorMessage = null, yield this.loadItems();
    } catch {
      this.successMessage = null, this.errorMessage = this.translationService.translate("Failed to delete relationship.");
    }
  });
  closeDialog() {
    this.dialogComponent = null, this.dialogParams = null;
  }
  loadItems() {
    return p(this, null, function* () {
      this.errorMessage = null, this.successMessage = null;
      try {
        let t = yield u(this.svc.getLearnerGuardians(0, 100));
        this.items = this.normalizeList(t), this.refreshTable();
      } catch {
        this.items = [], this.tblData = [], this.errorMessage = this.translationService.translate("Failed to load relationships.");
      }
    });
  }
  reloadPageData() {
    return p(this, null, function* () {
      yield this.loadItems();
    });
  }
  normalizeList(t) {
    let e = t && typeof t == "object" && "data" in t ? t.data : t;
    return Array.isArray(e) ? e : e && Array.isArray(e.content) ? e.content : [];
  }
  openForm(t, e) {
    return p(this, null, function* () {
      this.modalTitle = t === "create" ? this.translationService.translate("Add Relationship") : t === "edit" ? this.translationService.translate("Edit Relationship") : this.translationService.translate("Relationship Details");
      let i = yield this.modal.getComponentByName("LearnerGuardianRelationshipFormComponent");
      if (!i) {
        this.errorMessage = this.translationService.translate("LearnerGuardianRelationshipFormComponent is not registered.");
        return;
      }
      let r = null;
      if ((t === "view" || t === "edit") && e) {
        let c = this.items.find((ie) => ie.id === e);
        if (c) r = c;
        else {
          this.errorMessage = this.translationService.translate("Failed to load relationship details.");
          return;
        }
      }
      this.dialogParams = { mode: t, relationshipId: e ?? null, relationshipData: r, onSave: (c) => void this.onSaved(t, c), onCancel: () => this.closeDialog() }, this.dialogComponent = i;
    });
  }
  onSaved(t, e) {
    return p(this, null, function* () {
      if (t === "view") return;
      this.errorMessage = null, this.successMessage = null;
      let i = y({ learnerId: e?.learnerId ?? "", guardianId: e?.guardianId ?? "", isPrimary: !!e?.isPrimary, canViewProgress: !!e?.canViewProgress, canReceiveNotifications: !!e?.canReceiveNotifications, canManageAccount: !!e?.canManageAccount }, e?.id ? { id: e.id } : {});
      try {
        if (t === "create") yield u(this.svc.createLearnerGuardian(i)), this.successMessage = this.translationService.translate("Relationship created.");
        else {
          let r = e?.id;
          if (!r) {
            this.errorMessage = this.translationService.translate("Missing relationship id.");
            return;
          }
          yield u(this.svc.updateLearnerGuardian(r, i)), this.successMessage = this.translationService.translate("Relationship updated.");
        }
        yield this.loadItems(), this.closeDialog();
      } catch {
        this.successMessage = null, this.errorMessage = t === "create" ? this.translationService.translate("Failed to create relationship.") : this.translationService.translate("Failed to update relationship.");
      }
    });
  }
  refreshTable() {
    this.tblData = this.items.map((t, e) => x(y({}, t), { rowNumber: e + 1, learnerFullName: this.formatFullName(t.learnerFirstName, t.learnerLastName), guardianFullName: this.formatFullName(t.guardianFirstName, t.guardianLastName), isPrimaryText: t.isPrimary ? this.translationService.translate("Yes") : this.translationService.translate("No"), canViewProgressText: t.canViewProgress ? this.translationService.translate("Yes") : this.translationService.translate("No"), canReceiveNotificationsText: t.canReceiveNotifications ? this.translationService.translate("Yes") : this.translationService.translate("No"), canManageAccountText: t.canManageAccount ? this.translationService.translate("Yes") : this.translationService.translate("No"), tblAction: true }));
  }
  formatFullName(t, e) {
    return [t, e].map((i) => (i ?? "").trim()).filter((i) => !!i && i.toLowerCase() !== "undefined").join(" ");
  }
  static \u0275fac = function(e) {
    return new (e || a3)(g(K), g(Y), g(j));
  };
  static \u0275cmp = N({ type: a3, selectors: [["app-learner-guardian-relationships-component"]], standalone: true, features: [L], decls: 16, vars: 23, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "hasAdd", "dialogDeletePrompt"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, i) {
    e & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), m(7), T(8, "aceTranslate"), s()(), o(9, "div", 7), P(10, "app-breadcrumb", 8), T(11, "aceTranslate"), s()(), h(12, fe, 2, 1, "div", 9)(13, ye, 2, 1, "div", 10), o(14, "app-tablev2", 11), M("onAdd", function() {
      return i.onAddNewClick();
    })("onViewClick", function(c) {
      return i.onView(c);
    })("onModifyClick", function(c) {
      return i.onEdit(c);
    }), s(), h(15, Se, 1, 4, "app-dialog-container", 12), s()()()()), e & 2 && (n(7), E(_(8, 15, "Learner Guardian Relationships")), n(3), l("items", C(21, he, C(19, ge, _(11, 17, "Learner Guardian Relationships")))), n(2), l("ngIf", i.errorMessage), n(), l("ngIf", i.successMessage), n(), l("tblHeader", i.tblHeader)("tblData", i.tblData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("hasAdd", true)("dialogDeletePrompt", i.deleteRow), n(), l("ngIf", i.dialogComponent));
  }, dependencies: [b, V, k, w, H, z] });
};
var Ne = [{ path: "", component: U }, { path: "guardians", component: J }, { path: "learner-guardian-relationships", component: Q }], W = class a4 {
  static \u0275fac = function(e) {
    return new (e || a4)();
  };
  static \u0275mod = I({ type: a4 });
  static \u0275inj = D({ imports: [X.forChild(Ne), X] });
};
var ae = class a5 {
  static \u0275fac = function(e) {
    return new (e || a5)();
  };
  static \u0275mod = I({ type: a5 });
  static \u0275inj = D({ imports: [b, W, w, Z, $, ee] });
};
export { ae as GuardianManagementModule };
