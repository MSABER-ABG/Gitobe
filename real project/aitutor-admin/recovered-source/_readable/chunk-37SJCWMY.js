import { a as M } from "./chunk-UODBWI2I.js";
import { a as L } from "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { _b as R } from "./chunk-5S4GQOVQ.js";
import { i as P } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { Fa as d, Ga as f, Gd as S, Jb as x, Kc as A, M as v, Nb as r, Rd as I, Zb as p, _b as n, dc as u, ea as C, f as T, ga as D, gc as b, ic as l, qb as s, r as _, rb as h, v as m, va as w, wc as N, zb as o } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as y, b as g, k as c } from "./chunk-UD2GZIDF.js";
function F(a, j) {
  if (a & 1) {
    let e = u();
    p(0, "div", 6)(1, "app-ui-empty-state", 7), b("action", function() {
      d(e);
      let i = l();
      return f(i.loadTemplates());
    }), n()();
  }
  if (a & 2) {
    let e = l();
    s(), r("description", e.error());
  }
}
function V(a, j) {
  if (a & 1) {
    let e = u();
    p(0, "app-tablev2", 8), b("onModifyClick", function(i) {
      d(e);
      let E = l();
      return f(E.editTemplate(i));
    }), n();
  }
  if (a & 2) {
    let e = l();
    r("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading())("canRefresh", true)("hasAdd", true)("refreshData", e.refreshTemplatesPrompt.bind(e))("dialogDeletePrompt", e.deleteTemplatePrompt.bind(e))("onAddFn", e.createNew.bind(e));
  }
}
var W = (() => {
  class a {
    notificationService;
    router;
    templates = o([]);
    totalRecords = o(0);
    loading = o(false);
    error = o(null);
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "Template ID", property: "notificationTemplateId", actualName: "notificationTemplateId" }, { displayName: "Subject", property: "subject", actualName: "subject" }, { displayName: "Channel", property: "channel", actualName: "channel" }, { displayName: "Created", property: "createdAt", actualName: "createdAt" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    destroy$ = new T();
    constructor(e, t) {
      this.notificationService = e, this.router = t;
    }
    ngOnInit() {
      this.loadTemplates();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadTemplates() {
      this.loading.set(true), this.error.set(null), this.notificationService.getAllTemplates().pipe(D((e) => {
        this.templates.set(e || []), this.totalRecords.set(e?.length || 0), this.syncTableData(e || []), this.loading.set(false);
      }), v((e) => (this.error.set("Failed to load templates. Please try again."), this.loading.set(false), _([]))), C(this.destroy$)).subscribe();
    }
    createNew() {
      this.router.navigate(["/main/sla/config/notification-templates/new"]);
    }
    refreshTemplatesPrompt() {
      return c(this, null, function* () {
        let e = yield m(this.notificationService.getAllTemplates());
        return this.templates.set(e || []), this.totalRecords.set(e?.length || 0), this.syncTableData(e || []), this.tableData;
      });
    }
    deleteTemplatePrompt(e) {
      return c(this, null, function* () {
        try {
          return yield m(this.notificationService.deleteTemplate(e)), yield this.refreshTemplatesPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    editTemplate(e) {
      this.router.navigate(["/main/sla/config/notification-templates", e.notificationTemplateId, "edit"]);
    }
    syncTableData(e) {
      this.tableData = (e || []).map((t) => g(y({}, t), { createdAt: t.createdAt ? new Date(t.createdAt).toLocaleString() : "-", rowToolbar: "md" }));
    }
    static \u0275fac = function(t) {
      return new (t || a)(h(M), h(P));
    };
    static \u0275cmp = w({ type: a, selectors: [["app-template-list"]], standalone: true, features: [A], decls: 7, vars: 2, consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], ["class", "mb-4 mt-1", 4, "ngIf"], ["dataKey", "notificationTemplateId", "tblToolbar", "md", 3, "tblData", "tblHeader", "loading", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "onModifyClick", 4, "ngIf"], [1, "mb-4", "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["dataKey", "notificationTemplateId", "tblToolbar", "md", 3, "onModifyClick", "tblData", "tblHeader", "loading", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(t, i) {
      t & 1 && (p(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), N(4, "Notification Templates"), n()()(), x(5, F, 2, 1, "div", 4)(6, V, 1, 8, "app-tablev2", 5), n()), t & 2 && (s(5), r("ngIf", i.error()), s(), r("ngIf", i.loadGrid && !i.error()));
    }, dependencies: [I, S, L, R], styles: ["[_nghost-%COMP%]{display:block;height:100%}"], changeDetection: 0 });
  }
  return a;
})();
export { W as TemplateListComponent };
