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

// node_modules/@ace/ace/fesm2022/ace-ace-sla-config.service-DnLcNbKT.mjs
var SlaConfigService = class _SlaConfigService {
  http;
  appEnvironment = inject(APP_ENVIRONMENT);
  baseUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_config_api_url || "/sla-config/api/v1/config");
  caseApiUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.case_api_url || "/case-management");
  // Network error codes that indicate backend unavailability
  NETWORK_ERROR_CODES = [0, 408, 502, 503, 504];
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
  /**
   * Check if error is a network error (backend unavailable)
   * @param error HTTP error response
   * @returns true if network error, false otherwise
   */
  isNetworkError(error) {
    return this.NETWORK_ERROR_CODES.includes(error.status) || error.status === 0 || error.error instanceof ProgressEvent;
  }
  // ==================== SLA Definitions ====================
  /**
   * Get all SLA definitions
   * Returns empty array if backend is unavailable
   */
  getAllSLADefinitions(page = 0, size = 50) {
    const params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    return this.http.get(`${this.baseUrl}/sla-definitions`, {
      params
    }).pipe(map((response) => response.data || {
      content: [],
      totalElements: 0
    }), catchError((error) => {
      console.error("Error fetching SLA definitions:", error);
      return of({
        content: [],
        totalElements: 0
      });
    }));
  }
  /**
   * Get SLA definition by ID
   * Returns null if backend is unavailable
   */
  getSLADefinitionById(id) {
    return this.http.get(`${this.baseUrl}/sla-definitions/${id}`).pipe(map((response) => response.data), catchError((error) => {
      console.error("Error fetching SLA definition by ID:", error);
      return of(null);
    }));
  }
  /**
   * Create SLA definition
   */
  createSLADefinition(request) {
    return this.http.post(`${this.baseUrl}/sla-definitions`, request).pipe(map((response) => response.data));
  }
  /**
   * Update SLA definition
   */
  updateSLADefinition(id, request) {
    return this.http.put(`${this.baseUrl}/sla-definitions/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete SLA definition
   */
  deleteSLADefinition(id) {
    return this.http.delete(`${this.baseUrl}/sla-definitions/${id}`).pipe(map(() => void 0));
  }
  // ==================== Generic / Reference Data ====================
  /**
   * Get available case statuses for auto-pause configuration
   */
  getCaseStatuses() {
    return this.http.get(`${this.caseApiUrl}/api/generic/getGenericMasterList?catgId=STATUS`).pipe(catchError((error) => {
      console.error("Error fetching case statuses:", error);
      return of([]);
    }));
  }
  // ==================== Business Calendars ====================
  /**
   * Get all business calendars
   * Returns empty array if backend is unavailable
   */
  getAllBusinessCalendars() {
    return this.http.get(`${this.baseUrl}/business-calendars`).pipe(map((response) => response.data || []), catchError((error) => {
      console.error("Error fetching business calendars:", error);
      return of([]);
    }));
  }
  /**
   * Get business calendar by ID
   * Returns null if backend is unavailable
   */
  getBusinessCalendarById(id) {
    return this.http.get(`${this.baseUrl}/business-calendars/${id}`).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of(null);
      }
      throw error;
    }));
  }
  /**
   * Create business calendar
   */
  createBusinessCalendar(request) {
    return this.http.post(`${this.baseUrl}/business-calendars`, request).pipe(map((response) => response.data));
  }
  /**
   * Update business calendar
   */
  updateBusinessCalendar(id, request) {
    return this.http.put(`${this.baseUrl}/business-calendars/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete business calendar
   */
  deleteBusinessCalendar(id) {
    return this.http.delete(`${this.baseUrl}/business-calendars/${id}`).pipe(map(() => void 0));
  }
  // ==================== Holidays ====================
  /**
   * Get all holidays
   * Returns empty array if backend is unavailable
   */
  getAllHolidays(businessCalendarId) {
    let params = new HttpParams();
    if (businessCalendarId) {
      params = params.set("businessCalendarId", businessCalendarId.toString());
    }
    return this.http.get(`${this.baseUrl}/holidays`, {
      params
    }).pipe(map((response) => response.data || []), catchError((error) => {
      console.error("Error fetching holidays:", error);
      return of([]);
    }));
  }
  /**
   * Get holiday by ID
   * Returns null if backend is unavailable
   */
  getHolidayById(id) {
    return this.http.get(`${this.baseUrl}/holidays/${id}`).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of(null);
      }
      throw error;
    }));
  }
  /**
   * Create holiday
   */
  createHoliday(request) {
    return this.http.post(`${this.baseUrl}/holidays`, request).pipe(map((response) => response.data));
  }
  /**
   * Update holiday
   */
  updateHoliday(id, request) {
    return this.http.put(`${this.baseUrl}/holidays/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete holiday
   */
  deleteHoliday(id) {
    return this.http.delete(`${this.baseUrl}/holidays/${id}`).pipe(map(() => void 0));
  }
  /**
   * Import holidays from file
   */
  importHolidays(holidays) {
    return this.http.post(`${this.baseUrl}/holidays/import`, holidays).pipe(map((response) => response.data));
  }
  // ==================== Escalation Matrices ====================
  /**
   * Get all escalation matrices
   * Returns mock data until backend is properly implemented
   * TODO: Replace with real backend call once API is ready
   */
  getAllEscalationMatrices() {
    return this.http.get(`${this.baseUrl}/escalation-matrices`).pipe(map((response) => {
      const data = response?.data ?? response;
      return Array.isArray(data) ? data : data?.content || [];
    }), catchError((error) => {
      console.error("Error fetching escalation matrices:", error);
      return of([]);
    }));
  }
  /**
   * Get escalation matrix by ID
   * Returns null if backend is unavailable
   */
  getEscalationMatrixById(id) {
    return this.http.get(`${this.baseUrl}/escalation-matrices/${id}`).pipe(map((response) => response.data), catchError((error) => {
      console.error("Error fetching escalation matrix:", error);
      return of(null);
    }));
  }
  /**
   * Get escalation matrices by SLA definition ID
   */
  getEscalationMatricesBySlaDefinition(slaDefinitionId) {
    return this.http.get(`${this.baseUrl}/escalation-matrices/sla-definition/${slaDefinitionId}`).pipe(map((response) => response.data || []), catchError((error) => {
      console.error("Error fetching escalation matrices for SLA definition:", error);
      return of([]);
    }));
  }
  /**
   * Create escalation matrix
   */
  createEscalationMatrix(request) {
    return this.http.post(`${this.baseUrl}/escalation-matrices`, request).pipe(map((response) => response.data));
  }
  /**
   * Update escalation matrix
   */
  updateEscalationMatrix(id, request) {
    return this.http.put(`${this.baseUrl}/escalation-matrices/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete escalation matrix
   */
  deleteEscalationMatrix(id) {
    return this.http.delete(`${this.baseUrl}/escalation-matrices/${id}`);
  }
  // ==================== Teams ====================
  /**
   * Get all teams
   */
  getAllTeams(page = 0, size = 50) {
    const params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    return this.http.get(`${this.baseUrl}/teams`, {
      params
    }).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of({
          content: [],
          totalElements: 0
        });
      }
      throw error;
    }));
  }
  /**
   * Get team by ID
   */
  getTeamById(id) {
    return this.http.get(`${this.baseUrl}/teams/${id}`).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of(null);
      }
      throw error;
    }));
  }
  /**
   * Create team
   */
  createTeam(request) {
    return this.http.post(`${this.baseUrl}/teams`, request).pipe(map((response) => response.data));
  }
  /**
   * Update team
   */
  updateTeam(id, request) {
    return this.http.put(`${this.baseUrl}/teams/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete team
   */
  deleteTeam(id) {
    return this.http.delete(`${this.baseUrl}/teams/${id}`).pipe(map(() => void 0));
  }
  // ==================== Users ====================
  /**
   * Get all users
   */
  getAllUsers(page = 0, size = 50) {
    const params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    return this.http.get(`${this.baseUrl}/users`, {
      params
    }).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of({
          content: [],
          totalElements: 0
        });
      }
      throw error;
    }));
  }
  /**
   * Get user by ID
   */
  getUserById(id) {
    return this.http.get(`${this.baseUrl}/users/${id}`).pipe(map((response) => response.data), catchError((error) => {
      if (this.isNetworkError(error)) {
        return of(null);
      }
      throw error;
    }));
  }
  /**
   * Create user
   */
  createUser(request) {
    return this.http.post(`${this.baseUrl}/users`, request).pipe(map((response) => response.data));
  }
  /**
   * Update user
   */
  updateUser(id, request) {
    return this.http.put(`${this.baseUrl}/users/${id}`, request).pipe(map((response) => response.data));
  }
  /**
   * Delete user
   */
  deleteUser(id) {
    return this.http.delete(`${this.baseUrl}/users/${id}`).pipe(map(() => void 0));
  }
  /**
   * Get users from assignment service targets
   */
  getCasemanagementUsers() {
    return this.http.get(`${this.baseUrl}/users/casemanagement`).pipe(map((response) => {
      const users = Array.isArray(response) ? response : response?.data || [];
      if (Array.isArray(users)) {
        return users.map((u) => ({
          label: u.fullName || u.name || u.userName || u.username || u.email || "Unnamed",
          value: u.identity || u.userIdentity || u.id || u.userId
        }));
      }
      return [];
    }), catchError((error) => {
      console.error("Error fetching users from assignment service:", error);
      return of([]);
    }));
  }
  getCasemanagementTeams() {
    return this.getAllTeams(0, 1e3).pipe(map((response) => {
      const teams = Array.isArray(response) ? response : response?.content || [];
      if (Array.isArray(teams)) {
        return teams.map((team) => ({
          label: team.teamName || team.name || "Unnamed",
          value: team.id || team.teamId
        }));
      }
      return [];
    }), catchError((error) => {
      console.error("Error fetching teams from assignment service:", error);
      return of([]);
    }));
  }
  static \u0275fac = function SlaConfigService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaConfigService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SlaConfigService,
    factory: _SlaConfigService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaConfigService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: HttpClient
  }], null);
})();

export {
  SlaConfigService
};
//# sourceMappingURL=chunk-B7LYGKCN.js.map
