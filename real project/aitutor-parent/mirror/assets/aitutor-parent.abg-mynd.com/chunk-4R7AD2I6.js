import {
  environment
} from "./chunk-L2HA4C4Y.js";
import {
  HttpClient,
  HttpHeaders,
  map,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-SQ427LGM.js";

// src/app/services/guardian-learners.service.ts
var GuardianLearnersService = class _GuardianLearnersService {
  http;
  headers = new HttpHeaders({ "X-User-Role": "GUARDIAN" });
  learnerEndpoints = environment.endpoints.learnerManagement;
  learnerBaseUrl = environment.learnerBaseUrl || `${environment.baseUrl.replace(/\/$/, "")}/learner`;
  constructor(http) {
    this.http = http;
  }
  getLearnersByGuardian(parentId, page = 0, size = 10, sort = "displayNameEn,asc") {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.guardianLearners)}/${parentId}/learners`, {
      headers: this.headers,
      params: {
        page,
        size,
        sort
      }
    }).pipe(map((response) => this.normalizePage(response)));
  }
  getLearnerById(learnerId) {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.learners)}/${learnerId}`, { headers: this.headers }).pipe(map((response) => {
      return response?.data ?? response;
    }));
  }
  getClassesWithCoursesByLearner(learnerId) {
    return this.http.get(`${environment.baseUrl}${this.learnerEndpoints.classesByLearner}/${learnerId}/with-courses`, { headers: this.headers }).pipe(map((response) => this.normalizeList(response)));
  }
  getAllCourses() {
    return this.http.get(`${environment.baseUrl}/course/api/v1/courses/all`, { headers: this.headers }).pipe(map((response) => this.normalizeList(response)));
  }
  getStudyStats(learnerId) {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.studySessions)}/${learnerId}/stats`, { headers: this.headers }).pipe(map((response) => {
      const data = response?.data ?? response;
      return {
        todayMinutes: data?.todayMinutes ?? 0,
        weekMinutes: data?.weekMinutes ?? 0,
        last7Days: data?.last7Days ?? []
      };
    }));
  }
  getLoginStats(learnerId) {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.loginHistory)}/${learnerId}/stats`, { headers: this.headers }).pipe(map((response) => {
      const data = response?.data ?? response;
      return {
        currentStreak: data?.currentStreak ?? 0,
        daysActiveThisMonth: data?.daysActiveThisMonth ?? 0,
        totalDaysInMonth: data?.totalDaysInMonth ?? 0
      };
    }));
  }
  getLearnerSettings(learnerId) {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.learnerSettings)}/${learnerId}`, { headers: this.headers }).pipe(map((response) => {
      const data = response?.data ?? response;
      return {
        bedtimeEnabled: data?.bedtimeEnabled ?? false,
        bedtimeTime: data?.bedtimeTime ?? "22:00",
        breakReminderEnabled: data?.breakReminderEnabled ?? false,
        breakIntervalOption: data?.breakIntervalOption ?? "30",
        breakCustomMinutes: data?.breakCustomMinutes ?? 60
      };
    }));
  }
  getCourseEnrollmentsByLearner(learnerId, page = 0, size = 20) {
    return this.http.get(`${this.buildLearnerUrl(this.learnerEndpoints.courseEnrollments)}/learner/${learnerId}/courses`, {
      headers: this.headers,
      params: {
        page,
        size
      }
    }).pipe(map((response) => this.normalizeList(response)));
  }
  normalizePage(response) {
    const payload = response?.data || response || {};
    return {
      content: Array.isArray(payload.content) ? payload.content : [],
      totalElements: Number(payload.totalElements || 0),
      totalPages: Number(payload.totalPages || 0),
      size: Number(payload.size || 10),
      number: Number(payload.number || 0),
      first: Boolean(payload.first),
      last: Boolean(payload.last),
      numberOfElements: Number(payload.numberOfElements || 0),
      empty: Boolean(payload.empty)
    };
  }
  normalizeList(response) {
    if (Array.isArray(response)) {
      return response;
    }
    const payload = response?.data || response || {};
    if (Array.isArray(payload)) {
      return payload;
    }
    return Array.isArray(payload.content) ? payload.content : [];
  }
  buildLearnerUrl(endpoint) {
    if (endpoint.startsWith("/learner/")) {
      const normalizedBase = this.learnerBaseUrl.replace(/\/$/, "");
      const normalizedPath = endpoint.replace(/^\/learner/, "");
      return `${normalizedBase}${normalizedPath}`;
    }
    return `${environment.baseUrl}${endpoint}`;
  }
  static \u0275fac = function GuardianLearnersService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuardianLearnersService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GuardianLearnersService, factory: _GuardianLearnersService.\u0275fac, providedIn: "root" });
};

export {
  GuardianLearnersService
};
//# sourceMappingURL=chunk-4R7AD2I6.js.map
