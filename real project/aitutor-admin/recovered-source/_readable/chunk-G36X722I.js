import { a as E } from "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { a as A } from "./chunk-2B3HLOVS.js";
import { _b as L } from "./chunk-5S4GQOVQ.js";
import { i as R } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { Fa as l, Ga as d, Gd as I, Jb as x, Kc as N, M as U, Nb as o, Rd as T, Zb as c, _b as n, dc as h, ea as S, f as C, ga as D, gc as y, ic as s, qb as p, r as v, rb as f, v as u, va as w, wc as P, zb as i } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as _, b, k as g } from "./chunk-UD2GZIDF.js";
function M(a, V) {
  if (a & 1) {
    let e = h();
    c(0, "div", 6)(1, "app-ui-empty-state", 7), y("action", function() {
      l(e);
      let r = s();
      return d(r.loadUsers());
    }), n()();
  }
  if (a & 2) {
    let e = s();
    p(), o("description", e.error());
  }
}
function F(a, V) {
  if (a & 1) {
    let e = h();
    c(0, "app-tablev2", 8), y("pageChange", function(r) {
      l(e);
      let m = s();
      return d(m.onPageChange(r));
    })("onModifyClick", function(r) {
      l(e);
      let m = s();
      return d(m.editUser(r));
    }), n();
  }
  if (a & 2) {
    let e = s();
    o("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading())("serverSidePaging", true)("totalRecords", e.totalRecords())("rows", e.pageSize())("canRefresh", true)("hasAdd", true)("refreshData", e.refreshUsersPrompt.bind(e))("dialogDeletePrompt", e.deleteUserPrompt.bind(e))("onAddFn", e.createNew.bind(e));
  }
}
var W = (() => {
  class a {
    slaConfigService;
    router;
    users = i([]);
    totalRecords = i(0);
    loading = i(false);
    error = i(null);
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "User ID", property: "userId", actualName: "userId" }, { displayName: "Username", property: "username", actualName: "username" }, { displayName: "Email", property: "email", actualName: "email" }, { displayName: "Role", property: "role", actualName: "role" }, { displayName: "Status", property: "status", actualName: "status" }, { displayName: "Team ID", property: "teamId", actualName: "teamId" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    currentPage = i(0);
    pageSize = i(10);
    destroy$ = new C();
    constructor(e, t) {
      this.slaConfigService = e, this.router = t;
    }
    ngOnInit() {
      this.loadUsers();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadUsers() {
      this.loading.set(true), this.error.set(null), this.slaConfigService.getAllUsers(this.currentPage(), this.pageSize()).pipe(D((e) => {
        this.users.set(e.content || []), this.totalRecords.set(e.totalElements || 0), this.syncTableData(e.content || []), this.loading.set(false);
      }), U((e) => (this.error.set("Failed to load users. Please try again."), this.loading.set(false), v(null))), S(this.destroy$)).subscribe();
    }
    onPageChange(e) {
      this.currentPage.set(e.pageIndex), this.pageSize.set(e.pageSize), this.loadUsers();
    }
    createNew() {
      this.router.navigate(["/main/sla/config/users/new"]);
    }
    editUser(e) {
      this.router.navigate(["/main/sla/config/users", e.id, "edit"]);
    }
    refreshUsersPrompt() {
      return g(this, null, function* () {
        let e = yield u(this.slaConfigService.getAllUsers(this.currentPage(), this.pageSize()));
        return this.users.set(e.content || []), this.totalRecords.set(e.totalElements || 0), this.syncTableData(e.content || []), this.tableData;
      });
    }
    deleteUserPrompt(e) {
      return g(this, null, function* () {
        try {
          return yield u(this.slaConfigService.deleteUser(e)), yield this.refreshUsersPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    syncTableData(e) {
      this.tableData = (e || []).map((t) => b(_({}, t), { status: t.status || "-", rowToolbar: "md" }));
    }
    static \u0275fac = function(t) {
      return new (t || a)(f(A), f(R));
    };
    static \u0275cmp = w({ type: a, selectors: [["app-user-list"]], standalone: true, features: [N], decls: 7, vars: 2, consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], ["class", "mb-4 mt-1", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "md", 3, "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "pageChange", "onModifyClick", 4, "ngIf"], [1, "mb-4", "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["dataKey", "id", "tblToolbar", "md", 3, "pageChange", "onModifyClick", "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(t, r) {
      t & 1 && (c(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), P(4, "Users"), n()()(), x(5, M, 2, 1, "div", 4)(6, F, 1, 11, "app-tablev2", 5), n()), t & 2 && (p(5), o("ngIf", r.error()), p(), o("ngIf", r.loadGrid && !r.error()));
    }, dependencies: [T, I, E, L], styles: ["[_nghost-%COMP%]{display:block;height:100%}"], changeDetection: 0 });
  }
  return a;
})();
export { W as UserListComponent };
