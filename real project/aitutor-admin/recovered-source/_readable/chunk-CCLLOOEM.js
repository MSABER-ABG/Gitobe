import { Fa as g } from "./chunk-5S4GQOVQ.js";
import { Yd as o, ae as m, c as i, la as d, qa as u, ra as l } from "./chunk-PUA2KXK5.js";
import { a as c } from "./chunk-UD2GZIDF.js";
var U = (() => {
  class r {
    http;
    appEnvironment = l(g);
    apiUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_tracker_api_url);
    constructor(e) {
      this.http = e;
    }
    buildApiRoot(e, t) {
      let s = (e || "").replace(/\/+$/, ""), a = (t || "").replace(/^\/+/, "").replace(/\/+$/, "");
      return /^https?:\/\//i.test(t || "") ? (t || "").replace(/\/+$/, "") : s ? a ? `${s}/${a}` : s : a ? `/${a}` : "";
    }
    listSLAs(e) {
      let t = new o();
      return e.status && (t = t.set("status", e.status)), e.priority && (t = t.set("priority", e.priority)), e.assigneeUser && (t = t.set("assigneeUser", e.assigneeUser)), e.assigneeTeam && (t = t.set("assigneeTeam", e.assigneeTeam)), e.entityType && (t = t.set("entityType", e.entityType)), t = t.set("page", (e.page || 0).toString()), t = t.set("size", (e.size || 20).toString()), e.sortBy && (t = t.set("sortBy", e.sortBy)), e.sortDirection && (t = t.set("sortDirection", e.sortDirection)), e.searchTerm && (t = t.set("entityId", e.searchTerm)), this.http.get(`${this.apiUrl}/sla/list`, { params: t });
    }
    getSLAMetrics() {
      return new i((e) => {
        this.http.get(`${this.apiUrl}/sla/metrics`).subscribe({ next: (t) => {
          t.success && t.data ? e.next(t.data) : e.next({ totalActive: 0, totalAtRisk: 0, totalBreached: 0, totalPaused: 0, totalAchieved: 0, compliancePercentage: 0 }), e.complete();
        }, error: (t) => e.error(t) });
      });
    }
    getAllSLAInstances(e, t, s) {
      let a = c({ page: e, size: t }, s);
      return new i((n) => {
        this.listSLAs(a).subscribe({ next: (p) => {
          p.success && p.data ? n.next(p.data) : n.next({ content: [], totalElements: 0, totalPages: 0, size: t, number: e, first: true, last: true }), n.complete();
        }, error: (p) => {
          n.error(p);
        } });
      });
    }
    getSLAStatus(e) {
      return this.http.get(`${this.apiUrl}/sla/${e}/status`);
    }
    getSLAInstanceById(e) {
      return new i((t) => {
        this.http.get(`${this.apiUrl}/sla-instances/${e}`).subscribe({ next: (s) => {
          s.success && s.data ? t.next(s.data) : t.next(null), t.complete();
        }, error: (s) => t.error(s) });
      });
    }
    getSLAEvents(e) {
      return new i((t) => {
        this.http.get(`${this.apiUrl}/sla/${e}/events`).subscribe({ next: (s) => {
          if (s.success && s.data) {
            let a = s.data.map((n) => ({ id: n.id, eventType: n.eventType, eventDescription: n.comments || n.eventDescription, triggeredBy: n.triggeredBy, createdAt: n.eventTimestamp || n.createdAt, slaInstanceId: n.slaInstanceId, eventData: JSON.stringify(n.metadata) }));
            t.next(a);
          } else t.next([]);
          t.complete();
        }, error: (s) => t.error(s) });
      });
    }
    getSLAAssignments(e) {
      return new i((t) => {
        this.http.get(`${this.apiUrl}/sla/${e}/assignments`).subscribe({ next: (s) => {
          if (s.success && s.data) {
            let a = s.data.map((n) => ({ id: n.id, assignedTo: n.assignedToUser, assignedTeam: n.assignedToTeam, assignedBy: n.assignedBy, assignedAt: n.assignedAt, unassignedAt: n.unassignedAt, isActive: !n.unassignedAt, slaInstanceId: 0 }));
            t.next(a);
          } else t.next([]);
          t.complete();
        }, error: (s) => t.error(s) });
      });
    }
    pauseSLAInstance(e, t) {
      return this.http.put(`${this.apiUrl}/sla-instances/${e}/pause`, t);
    }
    resumeSLAInstance(e, t) {
      return this.http.put(`${this.apiUrl}/sla-instances/${e}/resume`, t);
    }
    buildReportParams(e) {
      let t = new o();
      return t = t.set("startDate", e.dateRange.startDate), t = t.set("endDate", e.dateRange.endDate), e.dateRange.preset && (t = t.set("datePreset", e.dateRange.preset)), e.slaTypes && e.slaTypes.length > 0 && (t = t.set("slaTypes", e.slaTypes.join(","))), e.priorities && e.priorities.length > 0 && (t = t.set("priorities", e.priorities.join(","))), e.statuses && e.statuses.length > 0 && (t = t.set("statuses", e.statuses.join(","))), e.entityTypes && e.entityTypes.length > 0 && (t = t.set("entityTypes", e.entityTypes.join(","))), t;
    }
    getOverviewReport(e) {
      let t = this.buildReportParams(e);
      return new i((s) => {
        this.http.get(`${this.apiUrl}/reports/overview`, { params: t }).subscribe({ next: (a) => {
          a.success && a.data ? (s.next(a.data), s.complete()) : s.error(new Error("Overview report data unavailable"));
        }, error: (a) => {
          s.error(a);
        } });
      });
    }
    getPerformanceReport(e) {
      let t = this.buildReportParams(e);
      return new i((s) => {
        this.http.get(`${this.apiUrl}/reports/performance`, { params: t }).subscribe({ next: (a) => {
          a.success && a.data ? (s.next(a.data), s.complete()) : s.error(new Error("Performance report data unavailable"));
        }, error: (a) => {
          s.error(a);
        } });
      });
    }
    getTrendsReport(e) {
      let t = this.buildReportParams(e);
      return new i((s) => {
        this.http.get(`${this.apiUrl}/reports/trends`, { params: t }).subscribe({ next: (a) => {
          a.success && a.data ? (s.next(a.data), s.complete()) : s.error(new Error("Trends report data unavailable"));
        }, error: (a) => {
          s.error(a);
        } });
      });
    }
    getComplianceReport(e) {
      let t = this.buildReportParams(e);
      return new i((s) => {
        this.http.get(`${this.apiUrl}/reports/compliance`, { params: t }).subscribe({ next: (a) => {
          a.success && a.data ? (s.next(a.data), s.complete()) : s.error(new Error("Compliance report data unavailable"));
        }, error: (a) => {
          s.error(a);
        } });
      });
    }
    static \u0275fac = function(t) {
      return new (t || r)(u(m));
    };
    static \u0275prov = d({ token: r, factory: r.\u0275fac, providedIn: "root" });
  }
  return r;
})();
export { U as a };
