import { a as f, b as _ } from "./chunk-D36NLVQR.js";
import { a as q } from "./chunk-UODBWI2I.js";
import { a as H } from "./chunk-YYR3NCR6.js";
import { a as G } from "./chunk-LBFPDPYE.js";
import { a as K } from "./chunk-GIUKECF7.js";
import { a as z } from "./chunk-JRVWMEMN.js";
import { a as W } from "./chunk-7SMFM2NG.js";
import { a as $ } from "./chunk-QD3HALKH.js";
import { a as L } from "./chunk-HSK2FYVO.js";
import "./chunk-5S4GQOVQ.js";
import { g as V, i as j } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as g, Dc as M, Ec as P, Fa as C, Fc as B, Ga as x, Gd as T, Jb as b, Kc as O, Nb as c, Pd as U, Rb as w, Rd as F, Uc as I, Wc as D, Zb as e, _b as i, ac as R, bc as k, dc as S, ea as y, f as E, gc as p, ic as m, jd as A, qb as a, rb as u, va as N, wc as o, xc as s } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
function J(r, h) {
  if (r & 1) {
    let t = S();
    e(0, "app-ui-button", 9), p("onClick", function() {
      C(t);
      let n = m();
      return x(n.openRetryDialog());
    }), i();
  }
}
function Q(r, h) {
  r & 1 && (e(0, "div", 10), g(1, "app-ui-loading"), i());
}
function X(r, h) {
  if (r & 1) {
    let t = S();
    e(0, "div")(1, "app-ui-empty-state", 11), p("action", function() {
      C(t);
      let n = m();
      return x(n.goBack());
    }), i()();
  }
  if (r & 2) {
    let t = m();
    a(), c("description", t.error);
  }
}
function Y(r, h) {
  if (r & 1 && (e(0, "app-ui-card", 24)(1, "div", 25), g(2, "i", 26), e(3, "div", 27)(4, "label", 28), o(5, "Reason"), i(), e(6, "div", 29), o(7), i()()()()), r & 2) {
    let t = m(2);
    a(7), s(t.notification.failureReason);
  }
}
function Z(r, h) {
  if (r & 1 && (e(0, "div", 12)(1, "app-ui-card", 13)(2, "div", 14)(3, "div", 15)(4, "label"), o(5, "Entity ID"), i(), e(6, "span"), o(7), i()(), e(8, "div", 15)(9, "label"), o(10, "Status"), i(), g(11, "app-ui-status-badge", 16), i(), e(12, "div", 15)(13, "label"), o(14, "Channel"), i(), e(15, "div", 17), g(16, "i"), e(17, "span"), o(18), i()()(), e(19, "div", 15)(20, "label"), o(21, "Recipient"), i(), e(22, "span"), o(23), i()(), e(24, "div", 15)(25, "label"), o(26, "Created"), i(), e(27, "span"), o(28), I(29, "date"), i()(), e(30, "div", 15)(31, "label"), o(32, "Sent"), i(), e(33, "span"), o(34), I(35, "date"), i()()()(), e(36, "app-ui-card", 18)(37, "div", 19)(38, "div", 20)(39, "label"), o(40, "Subject"), i(), e(41, "div", 21), o(42), i()(), e(43, "div", 20)(44, "label"), o(45, "Message"), i(), e(46, "div", 22), o(47), i()()()(), b(48, Y, 8, 1, "app-ui-card", 23), i()), r & 2) {
    let t = m();
    a(7), s(t.notification.entityId), a(4), c("status", t.getStatusValue(t.notification.notificationStatus))("variant", t.getBadgeVariant(t.notification.notificationStatus)), a(5), w(t.getChannelIcon(t.notification.channel)), a(2), s(t.notification.channel), a(5), s(t.notification.toUser), a(5), s(D(29, 12, t.notification.createdDate, "medium")), a(6), s(D(35, 15, t.notification.sentDate, "medium")), a(8), s(t.notification.subject), a(5), s(t.notification.notificationMessage), a(), c("ngIf", t.notification.failureReason);
  }
}
var gt = (() => {
  class r {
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
    destroy$ = new E();
    notificationId = null;
    constructor(t, l, n, d) {
      this.route = t, this.router = l, this.notificationService = n, this.cdr = d;
    }
    ngOnInit() {
      let t = this.route.snapshot.paramMap.get("id");
      t && (this.notificationId = +t, this.setupBreadcrumb(), this.loadNotification());
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupBreadcrumb() {
      this.breadcrumbItems = [{ label: "SLA Management", url: "/sla" }, { label: "Notifications", url: "/main/sla/notifications" }, { label: "Notification Detail" }];
    }
    loadNotification() {
      this.notificationId && (this.loading = true, this.cdr.markForCheck(), this.notificationService.getAllNotificationHistory({}).pipe(y(this.destroy$)).subscribe({ next: (t) => {
        this.notification = t.find((l) => l.id === this.notificationId) || null, this.notification || (this.error = "Notification not found"), this.loading = false, this.cdr.markForCheck();
      }, error: () => {
        this.error = "Failed to load notification", this.loading = false, this.cdr.markForCheck();
      } }));
    }
    onRefresh() {
      this.loadNotification();
    }
    goBack() {
      this.router.navigate(["/main/sla/notifications"]);
    }
    canRetry() {
      return this.notification?.notificationStatus === f.FAILED;
    }
    openRetryDialog() {
      this.showRetryDialog = true;
    }
    cancelRetry() {
      this.showRetryDialog = false;
    }
    confirmRetry() {
      this.notification && (this.retryInProgress = true, this.notificationService.retryNotification(this.notification.id).pipe(y(this.destroy$)).subscribe({ next: () => {
        this.retryInProgress = false, this.showRetryDialog = false, this.loadNotification();
      }, error: () => {
        this.retryInProgress = false;
      } }));
    }
    getStatusValue(t) {
      switch (t) {
        case f.SENT:
          return "success";
        case f.FAILED:
          return "danger";
        case f.PENDING:
          return "warning";
        default:
          return "info";
      }
    }
    getBadgeVariant(t) {
      return t === f.SENT ? "solid" : "outlined";
    }
    getChannelIcon(t) {
      switch (t) {
        case _.EMAIL:
          return "pi pi-envelope";
        case _.IN_APP:
          return "pi pi-bell";
        case _.SMS:
          return "pi pi-mobile";
        case _.WEBHOOK:
          return "pi pi-globe";
        default:
          return "pi pi-info-circle";
      }
    }
    static \u0275fac = function(l) {
      return new (l || r)(u(V), u(j), u(q), u(A));
    };
    static \u0275cmp = N({ type: r, selectors: [["app-notification-detail"]], standalone: true, features: [O], decls: 11, vars: 10, consts: [[1, "notification-detail-container"], ["title", "Notification Details", "icon", "pi pi-bell", 3, "backClick", "subtitle", "breadcrumbs", "showBackButton", "showActions"], ["actions", ""], ["label", "Refresh", "icon", "pi pi-refresh", "variant", "secondary", 3, "onClick"], ["label", "Retry", "icon", "pi pi-refresh", "variant", "warning", 3, "onClick", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], [4, "ngIf"], ["class", "detail-content flex flex-column gap-4", 4, "ngIf"], ["title", "Confirm Retry", "primaryButtonLabel", "Retry", "primaryButtonVariant", "primary", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], ["label", "Retry", "icon", "pi pi-refresh", "variant", "warning", 3, "onClick"], [1, "flex", "justify-content-center", "p-5"], ["variant", "error", "title", "Error", "actionLabel", "Go Back", 3, "action", "description"], [1, "detail-content", "flex", "flex-column", "gap-4"], ["title", "Basic Information"], [1, "grid", "detail-grid"], [1, "col-12", "md:col-6", "detail-item"], [3, "status", "variant"], [1, "flex", "align-items-center", "gap-2"], ["title", "Message Content"], [1, "flex", "flex-column", "gap-3"], [1, "detail-item"], [1, "message-box", "font-bold"], [1, "message-box"], ["title", "Failure Information", "class", "failure-card", 4, "ngIf"], ["title", "Failure Information", 1, "failure-card"], [1, "failure-box"], [1, "pi", "pi-exclamation-triangle", "text-red-500", "text-2xl"], [1, "flex", "flex-column", "gap-1"], [1, "text-red-700"], [1, "text-red-900"]], template: function(l, n) {
      l & 1 && (e(0, "div", 0)(1, "app-page-header", 1), p("backClick", function() {
        return n.goBack();
      }), R(2, 2), e(3, "app-ui-button", 3), p("onClick", function() {
        return n.onRefresh();
      }), i(), b(4, J, 1, 0, "app-ui-button", 4), k(), i(), b(5, Q, 2, 0, "div", 5)(6, X, 2, 1, "div", 6)(7, Z, 49, 18, "div", 7), e(8, "app-ui-modal", 8), B("visibleChange", function(v) {
        return P(n.showRetryDialog, v) || (n.showRetryDialog = v), v;
      }), p("primaryAction", function() {
        return n.confirmRetry();
      })("secondaryAction", function() {
        return n.cancelRetry();
      }), e(9, "p"), o(10, "Are you sure you want to retry this notification?"), i()()()), l & 2 && (a(), c("subtitle", n.notification ? "Entity: " + n.notification.entityId : "")("breadcrumbs", n.breadcrumbItems)("showBackButton", true)("showActions", true), a(3), c("ngIf", n.canRetry()), a(), c("ngIf", n.loading), a(), c("ngIf", n.error && !n.loading), a(), c("ngIf", !n.loading && !n.error && n.notification), a(), M("visible", n.showRetryDialog), c("showFooter", true));
    }, dependencies: [F, T, U, z, W, H, G, L, $, K], styles: [".notification-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;margin-bottom:1rem}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-weight:600;color:var(--text-secondary, #6b7280);font-size:.875rem;text-transform:uppercase}.notification-detail-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1rem;color:var(--text-primary, #111827)}.notification-detail-container[_ngcontent-%COMP%]   .message-box[_ngcontent-%COMP%]{background:var(--surface-card, #f9fafb);padding:1rem;border-radius:4px;border:1px solid var(--surface-border, #e5e7eb);white-space:pre-wrap}.notification-detail-container[_ngcontent-%COMP%]   .failure-box[_ngcontent-%COMP%]{background:#fef2f2;padding:1rem;border-radius:4px;border:1px solid #fee2e2;display:flex;gap:1rem;align-items:flex-start}"], changeDetection: 0 });
  }
  return r;
})();
export { gt as NotificationDetailComponent };
