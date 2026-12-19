import { a as V } from "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { a as E } from "./chunk-2B3HLOVS.js";
import { _b as M } from "./chunk-5S4GQOVQ.js";
import { i as R } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { Fa as l, Ga as d, Gd as A, Jb as x, Kc as N, M as v, Nb as n, Rd as L, Zb as p, _b as s, dc as u, ea as S, f as C, ga as D, gc as y, ic as o, jd as I, qb as m, r as T, rb as c, v as f, va as w, wc as P, zb as r } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as _, b, k as h } from "./chunk-UD2GZIDF.js";
function U(i, F) {
  if (i & 1) {
    let e = u();
    p(0, "div", 6)(1, "app-ui-empty-state", 7), y("action", function() {
      l(e);
      let a = o();
      return d(a.loadTeams());
    }), s()();
  }
  if (i & 2) {
    let e = o();
    m(), n("description", e.error());
  }
}
function k(i, F) {
  if (i & 1) {
    let e = u();
    p(0, "app-tablev2", 8), y("pageChange", function(a) {
      l(e);
      let g = o();
      return d(g.onPageChange(a));
    })("onModifyClick", function(a) {
      l(e);
      let g = o();
      return d(g.editTeam(a));
    }), s();
  }
  if (i & 2) {
    let e = o();
    n("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading())("serverSidePaging", true)("totalRecords", e.totalRecords())("rows", e.pageSize())("canRefresh", true)("hasAdd", true)("refreshData", e.refreshTeamsPrompt.bind(e))("dialogDeletePrompt", e.deleteTeamPrompt.bind(e))("onAddFn", e.createNew.bind(e));
  }
}
var X = (() => {
  class i {
    slaConfigService;
    router;
    cdr;
    teams = r([]);
    totalRecords = r(0);
    loading = r(false);
    error = r(null);
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "Team ID", property: "teamId", actualName: "teamId" }, { displayName: "Team Name", property: "teamName", actualName: "teamName" }, { displayName: "Status", property: "status", actualName: "status" }, { displayName: "Team Lead ID", property: "teamLeadUserId", actualName: "teamLeadUserId" }, { displayName: "Created", property: "createdAt", actualName: "createdAt" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    currentPage = r(0);
    pageSize = r(10);
    destroy$ = new C();
    constructor(e, t, a) {
      this.slaConfigService = e, this.router = t, this.cdr = a;
    }
    ngOnInit() {
      this.loadTeams();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadTeams() {
      this.loading.set(true), this.error.set(null), this.slaConfigService.getAllTeams(this.currentPage(), this.pageSize()).pipe(D((e) => {
        this.teams.set(e.content || []), this.totalRecords.set(e.totalElements || 0), this.syncTableData(e.content || []), this.loading.set(false);
      }), v((e) => (this.error.set("Failed to load teams. Please try again."), this.loading.set(false), T(null))), S(this.destroy$)).subscribe();
    }
    onPageChange(e) {
      this.currentPage.set(e.pageIndex), this.pageSize.set(e.pageSize), this.loadTeams();
    }
    createNew() {
      this.router.navigate(["/main/sla/config/teams/new"]);
    }
    editTeam(e) {
      this.router.navigate(["/main/sla/config/teams", e.id, "edit"]);
    }
    refreshTeamsPrompt() {
      return h(this, null, function* () {
        let e = yield f(this.slaConfigService.getAllTeams(this.currentPage(), this.pageSize()));
        return this.teams.set(e.content || []), this.totalRecords.set(e.totalElements || 0), this.syncTableData(e.content || []), this.tableData;
      });
    }
    deleteTeamPrompt(e) {
      return h(this, null, function* () {
        try {
          return yield f(this.slaConfigService.deleteTeam(e)), yield this.refreshTeamsPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    syncTableData(e) {
      this.tableData = (e || []).map((t) => b(_({}, t), { status: t.status || "-", createdAt: t.createdAt ? new Date(t.createdAt).toLocaleString() : "-", rowToolbar: "md" }));
    }
    static \u0275fac = function(t) {
      return new (t || i)(c(E), c(R), c(I));
    };
    static \u0275cmp = w({ type: i, selectors: [["app-team-list"]], standalone: true, features: [N], decls: 7, vars: 2, consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], ["class", "mb-4 mt-1", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "md", 3, "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "pageChange", "onModifyClick", 4, "ngIf"], [1, "mb-4", "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["dataKey", "id", "tblToolbar", "md", 3, "pageChange", "onModifyClick", "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(t, a) {
      t & 1 && (p(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), P(4, "Teams"), s()()(), x(5, U, 2, 1, "div", 4)(6, k, 1, 11, "app-tablev2", 5), s()), t & 2 && (m(5), n("ngIf", a.error()), m(), n("ngIf", a.loadGrid && !a.error()));
    }, dependencies: [L, A, V, M], styles: ["[_nghost-%COMP%]{display:block;height:100%}"], changeDetection: 0 });
  }
  return i;
})();
export { X as TeamListComponent };
