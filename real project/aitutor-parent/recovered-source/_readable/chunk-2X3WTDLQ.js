import {
  UiCardComponent
} from "./chunk-U5X5HBTG.js";
import {
  UiStatusBadgeComponent
} from "./chunk-MYLRZCJR.js";
import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
import {
  NotificationChannel,
  NotificationStatus
} from "./chunk-LXP3BGZX.js";
import {
  NotificationService
} from "./chunk-SWUYTUQC.js";
import {
  UiModalComponent
} from "./chunk-OMHNQGXK.js";
import {
  UiEmptyStateComponent
} from "./chunk-UKWXXUPD.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  ActivatedRoute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  NgIf,
  Router,
  Subject,
  setClassMetadata,
  takeUntil,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
function NotificationDetailComponent_app_ui_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ui-button", 9);
    \u0275\u0275listener("onClick", function NotificationDetailComponent_app_ui_button_4_Template_app_ui_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openRetryDialog());
    });
    \u0275\u0275elementEnd();
  }
}
function NotificationDetailComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function NotificationDetailComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "app-ui-empty-state", 11);
    \u0275\u0275listener("action", function NotificationDetailComponent_div_6_Template_app_ui_empty_state_action_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("description", ctx_r1.error);
  }
}
function NotificationDetailComponent_div_7_app_ui_card_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-ui-card", 24)(1, "div", 25);
    \u0275\u0275element(2, "i", 26);
    \u0275\u0275elementStart(3, "div", 27)(4, "label", 28);
    \u0275\u0275text(5, "Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 29);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.notification.failureReason);
  }
}
function NotificationDetailComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "app-ui-card", 13)(2, "div", 14)(3, "div", 15)(4, "label");
    \u0275\u0275text(5, "Entity ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 15)(9, "label");
    \u0275\u0275text(10, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "app-ui-status-badge", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 15)(13, "label");
    \u0275\u0275text(14, "Channel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 17);
    \u0275\u0275element(16, "i");
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 15)(20, "label");
    \u0275\u0275text(21, "Recipient");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 15)(25, "label");
    \u0275\u0275text(26, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 15)(31, "label");
    \u0275\u0275text(32, "Sent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(36, "app-ui-card", 18)(37, "div", 19)(38, "div", 20)(39, "label");
    \u0275\u0275text(40, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 21);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 20)(44, "label");
    \u0275\u0275text(45, "Message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 22);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(48, NotificationDetailComponent_div_7_app_ui_card_48_Template, 8, 1, "app-ui-card", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.notification.entityId);
    \u0275\u0275advance(4);
    \u0275\u0275property("status", ctx_r1.getStatusValue(ctx_r1.notification.notificationStatus))("variant", ctx_r1.getBadgeVariant(ctx_r1.notification.notificationStatus));
    \u0275\u0275advance(5);
    \u0275\u0275classMap(ctx_r1.getChannelIcon(ctx_r1.notification.channel));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.notification.channel);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.notification.toUser);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(29, 12, ctx_r1.notification.createdDate, "medium"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(35, 15, ctx_r1.notification.sentDate, "medium"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.notification.subject);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.notification.notificationMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.notification.failureReason);
  }
}
var NotificationDetailComponent = class _NotificationDetailComponent {
  route;
  router;
  notificationService;
  cdr;
  notification = null;
  loading = false;
  error = null;
  breadcrumbItems = [];
  showRetryDialog = false;
  retryInProgress = false;
  destroy$ = new Subject();
  notificationId = null;
  constructor(route, router, notificationService, cdr) {
    this.route = route;
    this.router = router;
    this.notificationService = notificationService;
    this.cdr = cdr;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.notificationId = +id;
      this.setupBreadcrumb();
      this.loadNotification();
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupBreadcrumb() {
    this.breadcrumbItems = [{
      label: "SLA Management",
      url: "/sla"
    }, {
      label: "Notifications",
      url: "/main/sla/notifications"
    }, {
      label: "Notification Detail"
    }];
  }
  loadNotification() {
    if (!this.notificationId) return;
    this.loading = true;
    this.cdr.markForCheck();
    this.notificationService.getAllNotificationHistory({}).pipe(takeUntil(this.destroy$)).subscribe({
      next: (list) => {
        this.notification = list.find((n) => n.id === this.notificationId) || null;
        if (!this.notification) this.error = "Notification not found";
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = "Failed to load notification";
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
  onRefresh() {
    this.loadNotification();
  }
  goBack() {
    this.router.navigate(["/main/sla/notifications"]);
  }
  canRetry() {
    return this.notification?.notificationStatus === NotificationStatus.FAILED;
  }
  openRetryDialog() {
    this.showRetryDialog = true;
  }
  cancelRetry() {
    this.showRetryDialog = false;
  }
  confirmRetry() {
    if (!this.notification) return;
    this.retryInProgress = true;
    this.notificationService.retryNotification(this.notification.id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.retryInProgress = false;
        this.showRetryDialog = false;
        this.loadNotification();
      },
      error: () => {
        this.retryInProgress = false;
      }
    });
  }
  getStatusValue(status) {
    switch (status) {
      case NotificationStatus.SENT:
        return "success";
      case NotificationStatus.FAILED:
        return "danger";
      case NotificationStatus.PENDING:
        return "warning";
      default:
        return "info";
    }
  }
  getBadgeVariant(status) {
    return status === NotificationStatus.SENT ? "solid" : "outlined";
  }
  getChannelIcon(channel) {
    switch (channel) {
      case NotificationChannel.EMAIL:
        return "pi pi-envelope";
      case NotificationChannel.IN_APP:
        return "pi pi-bell";
      case NotificationChannel.SMS:
        return "pi pi-mobile";
      case NotificationChannel.WEBHOOK:
        return "pi pi-globe";
      default:
        return "pi pi-info-circle";
    }
  }
  static \u0275fac = function NotificationDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _NotificationDetailComponent,
    selectors: [["app-notification-detail"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 11,
    vars: 10,
    consts: [[1, "notification-detail-container"], ["title", "Notification Details", "icon", "pi pi-bell", 3, "backClick", "subtitle", "breadcrumbs", "showBackButton", "showActions"], ["actions", ""], ["label", "Refresh", "icon", "pi pi-refresh", "variant", "secondary", 3, "onClick"], ["label", "Retry", "icon", "pi pi-refresh", "variant", "warning", 3, "onClick", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], [4, "ngIf"], ["class", "detail-content flex flex-column gap-4", 4, "ngIf"], ["title", "Confirm Retry", "primaryButtonLabel", "Retry", "primaryButtonVariant", "primary", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], ["label", "Retry", "icon", "pi pi-refresh", "variant", "warning", 3, "onClick"], [1, "flex", "justify-content-center", "p-5"], ["variant", "error", "title", "Error", "actionLabel", "Go Back", 3, "action", "description"], [1, "detail-content", "flex", "flex-column", "gap-4"], ["title", "Basic Information"], [1, "grid", "detail-grid"], [1, "col-12", "md:col-6", "detail-item"], [3, "status", "variant"], [1, "flex", "align-items-center", "gap-2"], ["title", "Message Content"], [1, "flex", "flex-column", "gap-3"], [1, "detail-item"], [1, "message-box", "font-bold"], [1, "message-box"], ["title", "Failure Information", "class", "failure-card", 4, "ngIf"], ["title", "Failure Information", 1, "failure-card"], [1, "failure-box"], [1, "pi", "pi-exclamation-triangle", "text-red-500", "text-2xl"], [1, "flex", "flex-column", "gap-1"], [1, "text-red-700"], [1, "text-red-900"]],
    template: function NotificationDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1);
        \u0275\u0275listener("backClick", function NotificationDetailComponent_Template_app_page_header_backClick_1_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementContainerStart(2, 2);
        \u0275\u0275elementStart(3, "app-ui-button", 3);
        \u0275\u0275listener("onClick", function NotificationDetailComponent_Template_app_ui_button_onClick_3_listener() {
          return ctx.onRefresh();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, NotificationDetailComponent_app_ui_button_4_Template, 1, 0, "app-ui-button", 4);
        \u0275\u0275elementContainerEnd();
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, NotificationDetailComponent_div_5_Template, 2, 0, "div", 5)(6, NotificationDetailComponent_div_6_Template, 2, 1, "div", 6)(7, NotificationDetailComponent_div_7_Template, 49, 18, "div", 7);
        \u0275\u0275elementStart(8, "app-ui-modal", 8);
        \u0275\u0275twoWayListener("visibleChange", function NotificationDetailComponent_Template_app_ui_modal_visibleChange_8_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.showRetryDialog, $event) || (ctx.showRetryDialog = $event);
          return $event;
        });
        \u0275\u0275listener("primaryAction", function NotificationDetailComponent_Template_app_ui_modal_primaryAction_8_listener() {
          return ctx.confirmRetry();
        })("secondaryAction", function NotificationDetailComponent_Template_app_ui_modal_secondaryAction_8_listener() {
          return ctx.cancelRetry();
        });
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Are you sure you want to retry this notification?");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("subtitle", ctx.notification ? "Entity: " + ctx.notification.entityId : "")("breadcrumbs", ctx.breadcrumbItems)("showBackButton", true)("showActions", true);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.canRetry());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.notification);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("visible", ctx.showRetryDialog);
        \u0275\u0275property("showFooter", true);
      }
    },
    dependencies: [CommonModule, NgIf, DatePipe, PageHeaderComponent, UiButtonComponent, UiCardComponent, UiStatusBadgeComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent],
    styles: [".notification-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;margin-bottom:1rem}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-weight:600;color:var(--text-secondary, #6b7280);font-size:.875rem;text-transform:uppercase}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1rem;color:var(--text-primary, #111827)}.notification-detail-container[_ngcontent-%COMP%]   .message-box[_ngcontent-%COMP%]{background:var(--surface-card, #f9fafb);padding:1rem;border-radius:4px;border:1px solid var(--surface-border, #e5e7eb);white-space:pre-wrap}.notification-detail-container[_ngcontent-%COMP%]   .failure-box[_ngcontent-%COMP%]{background:#fef2f2;padding:1rem;border-radius:4px;border:1px solid #fee2e2;display:flex;gap:1rem;align-items:flex-start}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationDetailComponent, [{
    type: Component,
    args: [{
      selector: "app-notification-detail",
      standalone: true,
      imports: [CommonModule, PageHeaderComponent, UiButtonComponent, UiCardComponent, UiStatusBadgeComponent, UiLoadingComponent, UiEmptyStateComponent, UiModalComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<div class="notification-detail-container">
    <app-page-header title="Notification Details" [subtitle]="notification ? 'Entity: ' + notification.entityId : ''"
        icon="pi pi-bell" [breadcrumbs]="breadcrumbItems" [showBackButton]="true" [showActions]="true"
        (backClick)="goBack()">
        <ng-container actions>
            <app-ui-button label="Refresh" icon="pi pi-refresh" variant="secondary"
                (onClick)="onRefresh()"></app-ui-button>
            <app-ui-button *ngIf="canRetry()" label="Retry" icon="pi pi-refresh" variant="warning"
                (onClick)="openRetryDialog()"></app-ui-button>
        </ng-container>
    </app-page-header>

    <div *ngIf="loading" class="flex justify-content-center p-5">
        <app-ui-loading></app-ui-loading>
    </div>

    <div *ngIf="error && !loading">
        <app-ui-empty-state variant="error" title="Error" [description]="error" actionLabel="Go Back"
            (action)="goBack()"></app-ui-empty-state>
    </div>

    <div *ngIf="!loading && !error && notification" class="detail-content flex flex-column gap-4">
        <app-ui-card title="Basic Information">
            <div class="grid detail-grid">
                <div class="col-12 md:col-6 detail-item">
                    <label>Entity ID</label>
                    <span>{{ notification.entityId }}</span>
                </div>
                <div class="col-12 md:col-6 detail-item">
                    <label>Status</label>
                    <app-ui-status-badge [status]="getStatusValue(notification.notificationStatus)"
                        [variant]="getBadgeVariant(notification.notificationStatus)"></app-ui-status-badge>
                </div>
                <div class="col-12 md:col-6 detail-item">
                    <label>Channel</label>
                    <div class="flex align-items-center gap-2">
                        <i [class]="getChannelIcon(notification.channel)"></i>
                        <span>{{ notification.channel }}</span>
                    </div>
                </div>
                <div class="col-12 md:col-6 detail-item">
                    <label>Recipient</label>
                    <span>{{ notification.toUser }}</span>
                </div>
                <div class="col-12 md:col-6 detail-item">
                    <label>Created</label>
                    <span>{{ notification.createdDate | date:'medium' }}</span>
                </div>
                <div class="col-12 md:col-6 detail-item">
                    <label>Sent</label>
                    <span>{{ notification.sentDate | date:'medium' }}</span>
                </div>
            </div>
        </app-ui-card>

        <app-ui-card title="Message Content">
            <div class="flex flex-column gap-3">
                <div class="detail-item">
                    <label>Subject</label>
                    <div class="message-box font-bold">{{ notification.subject }}</div>
                </div>
                <div class="detail-item">
                    <label>Message</label>
                    <div class="message-box">{{ notification.notificationMessage }}</div>
                </div>
            </div>
        </app-ui-card>

        <app-ui-card *ngIf="notification.failureReason" title="Failure Information" class="failure-card">
            <div class="failure-box">
                <i class="pi pi-exclamation-triangle text-red-500 text-2xl"></i>
                <div class="flex flex-column gap-1">
                    <label class="text-red-700">Reason</label>
                    <div class="text-red-900">{{ notification.failureReason }}</div>
                </div>
            </div>
        </app-ui-card>
    </div>

    <app-ui-modal [(visible)]="showRetryDialog" title="Confirm Retry" [showFooter]="true" primaryButtonLabel="Retry"
        primaryButtonVariant="primary" secondaryButtonLabel="Cancel" (primaryAction)="confirmRetry()"
        (secondaryAction)="cancelRetry()">
        <p>Are you sure you want to retry this notification?</p>
    </app-ui-modal>
</div>`,
      styles: [".notification-detail-container{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.notification-detail-container .detail-grid .detail-item{display:flex;flex-direction:column;gap:.5rem;margin-bottom:1rem}.notification-detail-container .detail-grid .detail-item label{font-weight:600;color:var(--text-secondary, #6b7280);font-size:.875rem;text-transform:uppercase}.notification-detail-container .detail-grid .detail-item span{font-size:1rem;color:var(--text-primary, #111827)}.notification-detail-container .message-box{background:var(--surface-card, #f9fafb);padding:1rem;border-radius:4px;border:1px solid var(--surface-border, #e5e7eb);white-space:pre-wrap}.notification-detail-container .failure-box{background:#fef2f2;padding:1rem;border-radius:4px;border:1px solid #fee2e2;display:flex;gap:1rem;align-items:flex-start}\n"]
    }]
  }], () => [{
    type: ActivatedRoute
  }, {
    type: Router
  }, {
    type: NotificationService
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  NotificationDetailComponent
};
