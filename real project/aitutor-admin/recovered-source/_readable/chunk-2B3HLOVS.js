import { Fa as m } from "./chunk-5S4GQOVQ.js";
import { M as n, Xd as p, Yd as l, ae as u, la as h, qa as d, r as a, ra as c, x as i } from "./chunk-PUA2KXK5.js";
var I = (() => {
  class o {
    http;
    appEnvironment = c(m);
    baseUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_config_api_url);
    caseApiUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.case_api_url);
    assignmentApiUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.assignment_api_url);
    NETWORK_ERROR_CODES = [0, 408, 502, 503, 504];
    constructor(e) {
      this.http = e;
    }
    buildApiRoot(e, t) {
      let s = (e || "").replace(/\/+$/, ""), r = (t || "").replace(/^\/+/, "").replace(/\/+$/, "");
      return /^https?:\/\//i.test(t || "") ? (t || "").replace(/\/+$/, "") : s ? r ? `${s}/${r}` : s : r ? `/${r}` : "";
    }
    isNetworkError(e) {
      return this.NETWORK_ERROR_CODES.includes(e.status) || e.status === 0 || e.error instanceof ProgressEvent;
    }
    getAllSLADefinitions(e = 0, t = 50) {
      let s = new l().set("page", e.toString()).set("size", t.toString());
      return this.http.get(`${this.baseUrl}/sla-definitions`, { params: s }).pipe(i((r) => r.data || { content: [], totalElements: 0 }), n((r) => (console.error("Error fetching SLA definitions:", r), a({ content: [], totalElements: 0 }))));
    }
    getSLADefinitionById(e) {
      return this.http.get(`${this.baseUrl}/sla-definitions/${e}`).pipe(i((t) => t.data), n((t) => (console.error("Error fetching SLA definition by ID:", t), a(null))));
    }
    createSLADefinition(e) {
      return this.http.post(`${this.baseUrl}/sla-definitions`, e).pipe(i((t) => t.data));
    }
    updateSLADefinition(e, t) {
      return this.http.put(`${this.baseUrl}/sla-definitions/${e}`, t).pipe(i((s) => s.data));
    }
    deleteSLADefinition(e) {
      return this.http.delete(`${this.baseUrl}/sla-definitions/${e}`).pipe(i(() => {
      }));
    }
    getCaseStatuses() {
      return this.http.get(`${this.caseApiUrl}/api/generic/getGenericMasterList?catgId=STATUS`).pipe(n((e) => (console.error("Error fetching case statuses:", e), a([]))));
    }
    getAllBusinessCalendars() {
      return this.http.get(`${this.baseUrl}/business-calendars`).pipe(i((e) => e.data || []), n((e) => (console.error("Error fetching business calendars:", e), a([]))));
    }
    getBusinessCalendarById(e) {
      return this.http.get(`${this.baseUrl}/business-calendars/${e}`).pipe(i((t) => t.data), n((t) => {
        if (this.isNetworkError(t)) return a(null);
        throw t;
      }));
    }
    createBusinessCalendar(e) {
      return this.http.post(`${this.baseUrl}/business-calendars`, e).pipe(i((t) => t.data));
    }
    updateBusinessCalendar(e, t) {
      return this.http.put(`${this.baseUrl}/business-calendars/${e}`, t).pipe(i((s) => s.data));
    }
    deleteBusinessCalendar(e) {
      return this.http.delete(`${this.baseUrl}/business-calendars/${e}`).pipe(i(() => {
      }));
    }
    getAllHolidays(e) {
      let t = new l();
      return e && (t = t.set("businessCalendarId", e.toString())), this.http.get(`${this.baseUrl}/holidays`, { params: t }).pipe(i((s) => s.data || []), n((s) => (console.error("Error fetching holidays:", s), a([]))));
    }
    getHolidayById(e) {
      return this.http.get(`${this.baseUrl}/holidays/${e}`).pipe(i((t) => t.data), n((t) => {
        if (this.isNetworkError(t)) return a(null);
        throw t;
      }));
    }
    createHoliday(e) {
      return this.http.post(`${this.baseUrl}/holidays`, e).pipe(i((t) => t.data));
    }
    updateHoliday(e, t) {
      return this.http.put(`${this.baseUrl}/holidays/${e}`, t).pipe(i((s) => s.data));
    }
    deleteHoliday(e) {
      return this.http.delete(`${this.baseUrl}/holidays/${e}`).pipe(i(() => {
      }));
    }
    importHolidays(e) {
      return this.http.post(`${this.baseUrl}/holidays/import`, e).pipe(i((t) => t.data));
    }
    getAllEscalationMatrices() {
      return a(this.getMockEscalationMatrices());
    }
    getMockEscalationMatrices() {
      return [{ id: 1, name: "Critical Incident Escalation", slaDefinitionId: 1, slaDefinitionName: "Critical Incident SLA", isActive: true, description: "Escalation matrix for critical incidents requiring immediate attention", escalationLevels: [{ id: 1, levelNumber: 1, thresholdPercentage: 50, notificationChannel: "EMAIL", recipientType: "ROLE", recipientValue: "TEAM_LEAD", messageTemplate: "SLA at 50% - Immediate attention required" }, { id: 2, levelNumber: 2, thresholdPercentage: 75, notificationChannel: "EMAIL", recipientType: "ROLE", recipientValue: "MANAGER", messageTemplate: "SLA at 75% - Escalating to manager" }, { id: 3, levelNumber: 3, thresholdPercentage: 90, notificationChannel: "EMAIL", recipientType: "ROLE", recipientValue: "DIRECTOR", messageTemplate: "SLA at 90% - Critical escalation to director" }], createdAt: "2025-01-15T10:00:00", updatedAt: "2025-01-15T10:00:00" }];
    }
    getEscalationMatrixById(e) {
      return this.http.get(`${this.baseUrl}/escalation-matrices/${e}`).pipe(i((t) => t.data), n((t) => (console.error("Error fetching escalation matrix:", t), a(null))));
    }
    getEscalationMatricesBySlaDefinition(e) {
      return this.http.get(`${this.baseUrl}/escalation-matrices/sla-definition/${e}`).pipe(i((t) => t.data || []), n((t) => (console.error("Error fetching escalation matrices for SLA definition:", t), a([]))));
    }
    createEscalationMatrix(e) {
      return this.http.post(`${this.baseUrl}/escalation-matrices`, e);
    }
    updateEscalationMatrix(e, t) {
      return this.http.put(`${this.baseUrl}/escalation-matrices/${e}`, t);
    }
    deleteEscalationMatrix(e) {
      return this.http.delete(`${this.baseUrl}/escalation-matrices/${e}`);
    }
    getAllTeams(e = 0, t = 50) {
      let s = new l().set("page", e.toString()).set("size", t.toString());
      return this.http.get(`${this.baseUrl}/teams`, { params: s }).pipe(i((r) => r.data), n((r) => {
        if (this.isNetworkError(r)) return a({ content: [], totalElements: 0 });
        throw r;
      }));
    }
    getTeamById(e) {
      return this.http.get(`${this.baseUrl}/teams/${e}`).pipe(i((t) => t.data), n((t) => {
        if (this.isNetworkError(t)) return a(null);
        throw t;
      }));
    }
    createTeam(e) {
      return this.http.post(`${this.baseUrl}/teams`, e).pipe(i((t) => t.data));
    }
    updateTeam(e, t) {
      return this.http.put(`${this.baseUrl}/teams/${e}`, t).pipe(i((s) => s.data));
    }
    deleteTeam(e) {
      return this.http.delete(`${this.baseUrl}/teams/${e}`).pipe(i(() => {
      }));
    }
    getAllUsers(e = 0, t = 50) {
      let s = new l().set("page", e.toString()).set("size", t.toString());
      return this.http.get(`${this.baseUrl}/users`, { params: s }).pipe(i((r) => r.data), n((r) => {
        if (this.isNetworkError(r)) return a({ content: [], totalElements: 0 });
        throw r;
      }));
    }
    getUserById(e) {
      return this.http.get(`${this.baseUrl}/users/${e}`).pipe(i((t) => t.data), n((t) => {
        if (this.isNetworkError(t)) return a(null);
        throw t;
      }));
    }
    createUser(e) {
      return this.http.post(`${this.baseUrl}/users`, e).pipe(i((t) => t.data));
    }
    updateUser(e, t) {
      return this.http.put(`${this.baseUrl}/users/${e}`, t).pipe(i((s) => s.data));
    }
    deleteUser(e) {
      return this.http.delete(`${this.baseUrl}/users/${e}`).pipe(i(() => {
      }));
    }
    getCasemanagementUsers() {
      let e = new p({ "X-Tenant-Id": localStorage.getItem("tenantId") || "DEFAULT_TENANT" });
      return this.http.get(`${this.assignmentApiUrl}/api/rules/targets`, { headers: e }).pipe(i((t) => {
        let s = Array.isArray(t) ? t : t?.data || [];
        return Array.isArray(s) ? s.filter((r) => String(r.type || "").trim().toUpperCase() === "USER").map((r) => ({ label: `${r.fullName || r.name || r.userName || r.username || "Unnamed"}${r.teamId ? " (" + r.teamId + ")" : ""}`, value: r.id || r.userId })) : [];
      }), n((t) => (console.error("Error fetching users from assignment service:", t), a([]))));
    }
    getCasemanagementTeams() {
      let e = new p({ "X-Tenant-Id": localStorage.getItem("tenantId") || "DEFAULT_TENANT" });
      return this.http.get(`${this.assignmentApiUrl}/api/rules/targets`, { headers: e }).pipe(i((t) => {
        let s = Array.isArray(t) ? t : t?.data || [];
        return Array.isArray(s) ? s.filter((r) => String(r.type || "").trim().toUpperCase() === "TEAM").map((r) => ({ label: r.name || "Unnamed", value: r.id || r.teamId })) : [];
      }), n((t) => (console.error("Error fetching teams from assignment service:", t), a([]))));
    }
    static \u0275fac = function(t) {
      return new (t || o)(d(u));
    };
    static \u0275prov = h({ token: o, factory: o.\u0275fac, providedIn: "root" });
  }
  return o;
})();
export { I as a };
