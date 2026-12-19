import {
  APP_ENVIRONMENT,
  HttpClient,
  HttpParams,
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-SQ427LGM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-notification.service-DZUv5LVo.mjs
var NotificationService = class _NotificationService {
  http;
  appEnvironment = inject(APP_ENVIRONMENT);
  baseUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_notification_api_url);
  constructor(http) {
    this.http = http;
  }
  buildApiRoot(baseUrl, servicePath) {
    const normalizedBase = (baseUrl || "").replace(/\/+$/, "");
    const normalizedPath = (servicePath || "").replace(/^\/+/, "").replace(/\/+$/, "");
    if (/^https?:\/\//i.test(servicePath || "")) {
      return (servicePath || "").replace(/\/+$/, "");
    }
    if (!normalizedBase) {
      return normalizedPath ? `/${normalizedPath}` : "";
    }
    return normalizedPath ? `${normalizedBase}/${normalizedPath}` : normalizedBase;
  }
  getAllNotificationHistory(filter) {
    let params = new HttpParams();
    if (filter.entityId && filter.entityId.length > 0) params = params.set("entityId", filter.entityId[0]);
    if (filter.channel && filter.channel.length > 0) params = params.set("channel", filter.channel[0]);
    if (filter.status && filter.status.length > 0) params = params.set("status", filter.status[0]);
    if (filter.fromDate) params = params.set("fromDate", filter.fromDate);
    if (filter.toDate) params = params.set("toDate", filter.toDate);
    return this.http.get(`${this.baseUrl}/getAllNotifications`, {
      params
    }).pipe(map((response) => {
      const notifications = response.data || [];
      return notifications.map((n) => __spreadProps(__spreadValues({}, n), {
        id: n.notificationId || n.id,
        channel: n.notificationChannel || n.channel,
        toUser: n.toInAppId || n.toEmailId || n.toUser || "",
        notificationMessage: n.message || n.notificationMessage,
        notificationStatus: n.status || n.notificationStatus
      }));
    }), catchError((error) => {
      console.error("Error fetching notifications:", error);
      return of([]);
    }));
  }
  retryNotification(notificationId) {
    return this.http.post(`${this.baseUrl}/retryNotification/${notificationId}`, {});
  }
  // ==================== Notification Templates ====================
  /**
   * Get all notification templates
   */
  getAllTemplates() {
    return this.http.get(`${this.baseUrl}/templates`).pipe(map((response) => response.data || []), catchError((error) => {
      console.error("Error fetching templates:", error);
      return of([]);
    }));
  }
  /**
   * Get template by ID
   */
  getTemplateById(id) {
    return this.http.get(`${this.baseUrl}/templates/${id}`).pipe(map((response) => response.data), catchError((error) => {
      console.error("Error fetching template:", error);
      return of(null);
    }));
  }
  /**
   * Create template
   */
  createTemplate(request) {
    return this.http.post(`${this.baseUrl}/templates`, request).pipe(map((response) => response.data));
  }
  /**
   * Update template
   */
  updateTemplate(id, request) {
    return this.http.put(`${this.baseUrl}/templates/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete template
   */
  deleteTemplate(id) {
    return this.http.delete(`${this.baseUrl}/templates/${id}`).pipe(map(() => void 0));
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _NotificationService,
    factory: _NotificationService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: HttpClient
  }], null);
})();

export {
  NotificationService
};
//# sourceMappingURL=chunk-SWUYTUQC.js.map
