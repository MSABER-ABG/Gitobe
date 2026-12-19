import {
  NotificationService
} from "./chunk-SWUYTUQC.js";
import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  ChangeDetectionStrategy,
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
function TemplateListComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "app-ui-empty-state", 7);
    \u0275\u0275listener("action", function TemplateListComponent_div_5_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadTemplates());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.error());
  }
}
function TemplateListComponent_app_tablev2_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-tablev2", 8);
    \u0275\u0275listener("onModifyClick", function TemplateListComponent_app_tablev2_6_Template_app_tablev2_onModifyClick_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editTemplate($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tblData", ctx_r1.tableData)("tblHeader", ctx_r1.tableHeader)("loading", ctx_r1.loading())("canRefresh", true)("hasAdd", true)("refreshData", ctx_r1.refreshTemplatesPrompt.bind(ctx_r1))("dialogDeletePrompt", ctx_r1.deleteTemplatePrompt.bind(ctx_r1))("onAddFn", ctx_r1.createNew.bind(ctx_r1));
  }
}
var TemplateListComponent = class _TemplateListComponent {
  notificationService;
  router;
  templates = signal([]);
  totalRecords = signal(0);
  loading = signal(false);
  error = signal(null);
  loadGrid = true;
  tableData = [];
  tableHeader = [{
    displayName: "Template ID",
    property: "notificationTemplateId",
    actualName: "notificationTemplateId"
  }, {
    displayName: "Subject",
    property: "subject",
    actualName: "subject"
  }, {
    displayName: "Channel",
    property: "channel",
    actualName: "channel"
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
  destroy$ = new Subject();
  constructor(notificationService, router) {
    this.notificationService = notificationService;
    this.router = router;
  }
  ngOnInit() {
    this.loadTemplates();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadTemplates() {
    this.loading.set(true);
    this.error.set(null);
    this.notificationService.getAllTemplates().pipe(tap((templates) => {
      this.templates.set(templates || []);
      this.totalRecords.set(templates?.length || 0);
      this.syncTableData(templates || []);
      this.loading.set(false);
    }), catchError((err) => {
      this.error.set("Failed to load templates. Please try again.");
      this.loading.set(false);
      return of([]);
    }), takeUntil(this.destroy$)).subscribe();
  }
  createNew() {
    this.router.navigate(["/main/sla/config/notification-templates/new"]);
  }
  refreshTemplatesPrompt() {
    return __async(this, null, function* () {
      const templates = yield firstValueFrom(this.notificationService.getAllTemplates());
      this.templates.set(templates || []);
      this.totalRecords.set(templates?.length || 0);
      this.syncTableData(templates || []);
      return this.tableData;
    });
  }
  deleteTemplatePrompt(templateId) {
    return __async(this, null, function* () {
      try {
        yield firstValueFrom(this.notificationService.deleteTemplate(templateId));
        yield this.refreshTemplatesPrompt();
        return true;
      } catch {
        return false;
      }
    });
  }
  editTemplate(template) {
    this.router.navigate(["/main/sla/config/notification-templates", template.notificationTemplateId, "edit"]);
  }
  syncTableData(templates) {
    this.tableData = (templates || []).map((template) => __spreadProps(__spreadValues({}, template), {
      createdAt: template.createdAt ? new Date(template.createdAt).toLocaleString() : "-",
      rowToolbar: "md"
    }));
  }
  static \u0275fac = function TemplateListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TemplateListComponent)(\u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TemplateListComponent,
    selectors: [["app-template-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 7,
    vars: 2,
    consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], ["class", "mb-4 mt-1", 4, "ngIf"], ["dataKey", "notificationTemplateId", "tblToolbar", "md", 3, "tblData", "tblHeader", "loading", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn", "onModifyClick", 4, "ngIf"], [1, "mb-4", "mt-1"], ["variant", "error", "title", "Error", "actionLabel", "Retry", 3, "action", "description"], ["dataKey", "notificationTemplateId", "tblToolbar", "md", 3, "onModifyClick", "tblData", "tblHeader", "loading", "canRefresh", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]],
    template: function TemplateListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Notification Templates");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(5, TemplateListComponent_div_5_Template, 2, 1, "div", 4)(6, TemplateListComponent_app_tablev2_6_Template, 1, 8, "app-tablev2", 5);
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TemplateListComponent, [{
    type: Component,
    args: [{
      selector: "app-template-list",
      standalone: true,
      imports: [CommonModule, UiLoadingComponent, UiEmptyStateComponent, Tablev2Component],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<div class="ace-list-page">\r\n    <div class="ace-list-header">\r\n        <div class="bread-crumbs project-font">\r\n            <span class="ace-list-title">Notification Templates</span>\r\n        </div>\r\n    </div>\r\n\r\n    <div *ngIf="error()" class="mb-4 mt-1">\r\n        <app-ui-empty-state variant="error" title="Error" [description]="error()!" actionLabel="Retry"\r\n            (action)="loadTemplates()"></app-ui-empty-state>\r\n    </div>\r\n\r\n    <app-tablev2 *ngIf="loadGrid && !error()" [tblData]="tableData" [tblHeader]="tableHeader" [loading]="loading()"\r\n        [canRefresh]="true" [hasAdd]="true" [refreshData]="refreshTemplatesPrompt.bind(this)"\r\n        [dialogDeletePrompt]="deleteTemplatePrompt.bind(this)" [onAddFn]="createNew.bind(this)"\r\n        dataKey="notificationTemplateId" tblToolbar="md" (onModifyClick)="editTemplate($event)">\r\n    </app-tablev2>\r\n</div>\r\n',
      styles: [":host{display:block;height:100%}\n"]
    }]
  }], () => [{
    type: NotificationService
  }, {
    type: Router
  }], null);
})();
export {
  TemplateListComponent
};
