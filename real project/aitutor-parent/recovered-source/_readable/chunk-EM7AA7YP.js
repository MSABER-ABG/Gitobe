import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgIf,
  Router,
  Subject,
  Tablev2Component,
  catchError,
  firstValueFrom,
  of,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
function TeamListComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "app-ui-empty-state", 7);
    \u0275\u0275listener("action", function TeamListComponent_div_5_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadTeams());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.error());
  }
}
function TeamListComponent_app_tablev2_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tablev2", 8);
    \u0275\u0275listener("pageChange", function TeamListComponent_app_tablev2_6_Template_app_tablev2_pageChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPageChange($event));
    })("onModifyClick", function TeamListComponent_app_tablev2_6_Template_app_tablev2_onModifyClick_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editTeam($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tblData", ctx_r1.tableData)("tblHeader", ctx_r1.tableHeader)("loading", ctx_r1.loading())("serverSidePaging", true)("totalRecords", ctx_r1.totalRecords())("rows", ctx_r1.pageSize())("canRefresh", true)("hasAdd", true)("refreshData", ctx_r1.refreshTeamsPrompt.bind(ctx_r1))("dialogDeletePrompt", ctx_r1.deleteTeamPrompt.bind(ctx_r1))("onAddFn", ctx_r1.createNew.bind(ctx_r1));
  }
}
var TeamListComponent = class _TeamListComponent {
  slaConfigService;
  router;
  cdr;
  teams = signal([]);
  totalRecords = signal(0);
  loading = signal(false);
  error = signal(null);
  loadGrid = true;
  tableData = [];
  tableHeader = [{
    displayName: "Team ID",
    property: "teamId",
    actualName: "teamId"
  }, {
    displayName: "Team Name",
    property: "teamName",
    actualName: "teamName"
  }, {
    displayName: "Status",
    property: "status",
    actualName: "status"
  }, {
    displayName: "Team Lead ID",
    property: "teamLeadUserId",
    actualName: "teamLeadUserId"
  }, {
    displayName: "Created",
    property: "createdAt",
    actualName: "createdAt"
  }, {
    displayName: "Action",
    property: "tblAction",
    actualName: "action",
    width: "120px"
  }];
  currentPage = signal(0);
  pageSize = signal(10);
  destroy$ = new Subject();
  constructor(slaConfigService, router, cdr) {
    this.slaConfigService = slaConfigService;
    this.router = router;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.loadTeams();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadTeams() {
    this.loading.set(true);
    this.error.set(null);
    this.slaConfigService.getAllTeams(this.currentPage(), this.pageSize()).pipe(tap((response) => {
      this.teams.set(response.content || []);
      this.totalRecords.set(response.totalElements || 0);
      this.syncTableData(response.content || []);
      this.loading.set(false);
    }), catchError((err) => {
      this.error.set("Failed to load teams. Please try again.");
      this.loading.set(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onPageChange(event) {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadTeams();
  }
  createNew() {
    this.router.navigate(["/main/sla/config/teams/new"]);
  }
  editTeam(team) {
    this.router.navigate(["/main/sla/config/teams", team.id, "edit"]);
  }
  refreshTeamsPrompt() {
    return __async(this, null, function* () {
      const response = yield firstValueFrom(this.slaConfigService.getAllTeams(this.currentPage(), this.pageSize()));
      this.teams.set(response.content || []);
      this.totalRecords.set(response.totalElements || 0);
      this.syncTableData(response.content || []);
      return this.tableData;
    });
  }
  deleteTeamPrompt(teamId) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.slaConfigService.deleteTeam(teamId));
        yield this.refreshTeamsPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  syncTableData(teams) {
    this.tableData = (teams || []).map((team) => __spreadProps(__spreadValues({}, team), {
      status: team.status || "-",
      createdAt: team.createdAt ? new Date(team.createdAt).toLocaleString() : "-",
      rowToolbar: "md"
    }));
  }
  static \u0275fac = function TeamListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamListComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TeamListComponent,
    selectors: [["app-team-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 7,
    vars: 2,
    consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], ["class", "mb-4 mt-1", 4, "ngIf"], ["dataKey", "id", "tblToolbar", "md", 3, "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "pageChange", "onModifyClick", 4, "ngIf"], [1, "mb-4", "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["dataKey", "id", "tblToolbar", "md", 3, "pageChange", "onModifyClick", "tblData", "tblHeader", "loading", "serverSidePaging", "totalRecords", "rows", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]],
    template: function TeamListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Teams");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(5, TeamListComponent_div_5_Template, 2, 1, "div", 4)(6, TeamListComponent_app_tablev2_6_Template, 1, 11, "app-tablev2", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.error());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loadGrid && !ctx.error());
      }
    },
    dependencies: [CommonModule, NgIf, UiEmptyStateComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{display:block;height:100%}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamListComponent, [{
    type: Component,
    args: [{
      selector: "app-team-list",
      standalone: true,
      imports: [CommonModule, UiLoadingComponent, UiEmptyStateComponent, Tablev2Component],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<div class="ace-list-page">\r\n    <div class="ace-list-header">\r\n        <div class="bread-crumbs project-font">\r\n            <span class="ace-list-title">Teams</span>\r\n        </div>\r\n    </div>\r\n\r\n    <div *ngIf="error()" class="mb-4 mt-1">\r\n        <app-ui-empty-state variant="error" title="Error" [description]="error()!" actionLabel="Retry"\r\n            (action)="loadTeams()"></app-ui-empty-state>\r\n    </div>\r\n\r\n    <app-tablev2 *ngIf="loadGrid && !error()" [tblData]="tableData" [tblHeader]="tableHeader"\r\n        [loading]="loading()" [serverSidePaging]="true" [totalRecords]="totalRecords()" [rows]="pageSize()"\r\n        [canRefresh]="true" [hasAdd]="true" [refreshData]="refreshTeamsPrompt.bind(this)"\r\n        [dialogDeletePrompt]="deleteTeamPrompt.bind(this)" [onAddFn]="createNew.bind(this)" dataKey="id"\r\n        tblToolbar="md" (pageChange)="onPageChange($event)" (onModifyClick)="editTeam($event)">\r\n    </app-tablev2>\r\n</div>\r\n',
      styles: [":host{display:block;height:100%}\n"]
    }]
  }], () => [{
    type: SlaConfigService
  }, {
    type: Router
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  TeamListComponent
};
