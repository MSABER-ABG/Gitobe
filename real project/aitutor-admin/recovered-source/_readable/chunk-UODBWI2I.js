import { Fa as g } from "./chunk-5S4GQOVQ.js";
import { M as p, Yd as u, ae as f, la as h, qa as m, r as s, ra as d, x as o } from "./chunk-PUA2KXK5.js";
import { a as l, b as c } from "./chunk-UD2GZIDF.js";
var A = (() => {
  class r {
    http;
    appEnvironment = d(g);
    baseUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_notification_api_url);
    constructor(t) {
      this.http = t;
    }
    buildApiRoot(t, e) {
      let a = (t || "").replace(/\/+$/, ""), n = (e || "").replace(/^\/+/, "").replace(/\/+$/, "");
      return /^https?:\/\//i.test(e || "") ? (e || "").replace(/\/+$/, "") : a ? n ? `${a}/${n}` : a : n ? `/${n}` : "";
    }
    getAllNotificationHistory(t) {
      let e = new u();
      return t.entityId && t.entityId.length > 0 && (e = e.set("entityId", t.entityId[0])), t.channel && t.channel.length > 0 && (e = e.set("channel", t.channel[0])), t.status && t.status.length > 0 && (e = e.set("status", t.status[0])), t.fromDate && (e = e.set("fromDate", t.fromDate)), t.toDate && (e = e.set("toDate", t.toDate)), this.http.get(`${this.baseUrl}/getAllNotifications`, { params: e }).pipe(o((a) => (a.data || []).map((i) => c(l({}, i), { id: i.notificationId || i.id, channel: i.notificationChannel || i.channel, toUser: i.toInAppId || i.toEmailId || i.toUser || "", notificationMessage: i.message || i.notificationMessage, notificationStatus: i.status || i.notificationStatus }))), p((a) => (console.error("Error fetching notifications:", a), s([]))));
    }
    retryNotification(t) {
      return this.http.post(`${this.baseUrl}/retryNotification/${t}`, {});
    }
    getAllTemplates() {
      return this.http.get(`${this.baseUrl}/templates`).pipe(o((t) => t.data || []), p((t) => (console.error("Error fetching templates:", t), s([]))));
    }
    getTemplateById(t) {
      return this.http.get(`${this.baseUrl}/templates/${t}`).pipe(o((e) => e.data), p((e) => (console.error("Error fetching template:", e), s(null))));
    }
    createTemplate(t) {
      return this.http.post(`${this.baseUrl}/templates`, t).pipe(o((e) => e.data));
    }
    updateTemplate(t, e) {
      return this.http.put(`${this.baseUrl}/templates/${t}`, e).pipe(o((a) => a.data));
    }
    deleteTemplate(t) {
      return this.http.delete(`${this.baseUrl}/templates/${t}`).pipe(o(() => {
      }));
    }
    static \u0275fac = function(e) {
      return new (e || r)(m(f));
    };
    static \u0275prov = h({ token: r, factory: r.\u0275fac, providedIn: "root" });
  }
  return r;
})();
export { A as a };
