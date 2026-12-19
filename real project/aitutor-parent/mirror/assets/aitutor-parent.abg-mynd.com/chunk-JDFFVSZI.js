import {
  APP_ENVIRONMENT,
  HttpClient,
  HttpParams,
  Injectable,
  Observable,
  catchError,
  inject,
  of,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-SQ427LGM.js";
import {
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-sla-tracker.service-VgfIuZKJ.mjs
var SlaTrackerService = class _SlaTrackerService {
  http;
  appEnvironment = inject(APP_ENVIRONMENT);
  apiUrl = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.sla_tracker_api_url || "/sla-tracker/api/v1/tracker");
  constructor(http) {
    this.http = http;
  }
  unwrap(response) {
    if (response == null) return null;
    return response.data ?? response;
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
  listSLAs(filter) {
    let params = new HttpParams();
    if (filter.status) params = params.set("status", filter.status);
    if (filter.priority) params = params.set("priority", filter.priority);
    if (filter.assigneeUser) params = params.set("assigneeUser", filter.assigneeUser);
    if (filter.assigneeTeam) params = params.set("assigneeTeam", filter.assigneeTeam);
    if (filter.entityType) params = params.set("entityType", filter.entityType);
    params = params.set("page", (filter.page || 0).toString());
    params = params.set("size", (filter.size || 20).toString());
    if (filter.sortBy) params = params.set("sortBy", filter.sortBy);
    if (filter.sortDirection) params = params.set("sortDirection", filter.sortDirection);
    if (filter.searchTerm) params = params.set("entityId", filter.searchTerm);
    return this.http.get(`${this.apiUrl}/sla/list`, {
      params
    });
  }
  getSLAMetrics() {
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/dashboard/metrics`).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
          } else {
            observer.next({
              totalActive: 0,
              totalAtRisk: 0,
              totalBreached: 0,
              totalPaused: 0,
              totalAchieved: 0,
              compliancePercentage: 0
            });
          }
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
  // Support for legacy component call signature
  getAllSLAInstances(page, size, filters) {
    const filterObj = __spreadValues({
      page,
      size
    }, filters);
    return new Observable((observer) => {
      this.listSLAs(filterObj).subscribe({
        next: (response) => {
          const data = this.unwrap(response);
          if (data) {
            observer.next(data);
          } else {
            observer.next({
              content: [],
              totalElements: 0,
              totalPages: 0,
              size,
              number: page,
              first: true,
              last: true
            });
          }
          observer.complete();
        },
        error: (err) => {
          observer.error(err);
        }
      });
    });
  }
  getSLAStatus(entityId) {
    return this.http.get(`${this.apiUrl}/sla/${entityId}/status`);
  }
  getSLAInstanceById(id) {
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/sla-instances/${id}`).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
          } else {
            observer.next(null);
          }
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
  // Accepts UUID
  getSLAEvents(uuid) {
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/sla/${uuid}/events`).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            const mappedEvents = data.map((e) => ({
              id: e.id,
              eventType: e.eventType,
              eventDescription: e.comments || e.eventDescription,
              triggeredBy: e.triggeredBy,
              createdAt: e.eventTimestamp || e.createdAt,
              slaInstanceId: e.slaInstanceId,
              // Might be missing in backend response
              eventData: JSON.stringify(e.metadata)
            }));
            observer.next(mappedEvents);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
  getSLAAssignments(uuid) {
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/sla/${uuid}/assignments`).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            const mappedAssignments = data.map((a) => ({
              id: a.id,
              assignedTo: a.assignedToUser,
              assignedTeam: a.assignedToTeam,
              assignedBy: a.assignedBy,
              assignedAt: a.assignedAt,
              unassignedAt: a.unassignedAt,
              isActive: !a.unassignedAt,
              slaInstanceId: 0
              // Placeholder as it might not be in response
            }));
            observer.next(mappedAssignments);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
  pauseSLAInstance(id, request) {
    return this.http.put(`${this.apiUrl}/sla-instances/${id}/pause`, request);
  }
  resumeSLAInstance(id, request) {
    return this.http.put(`${this.apiUrl}/sla-instances/${id}/resume`, request);
  }
  buildReportParams(filter) {
    let params = new HttpParams();
    params = params.set("startDate", filter.dateRange.startDate);
    params = params.set("endDate", filter.dateRange.endDate);
    if (filter.dateRange.preset) params = params.set("datePreset", filter.dateRange.preset);
    if (filter.slaTypes && filter.slaTypes.length > 0) {
      params = params.set("slaTypes", filter.slaTypes.join(","));
    }
    if (filter.priorities && filter.priorities.length > 0) {
      params = params.set("priorities", filter.priorities.join(","));
    }
    if (filter.statuses && filter.statuses.length > 0) {
      params = params.set("statuses", filter.statuses.join(","));
    }
    if (filter.entityTypes && filter.entityTypes.length > 0) {
      params = params.set("entityTypes", filter.entityTypes.join(","));
    }
    return params;
  }
  getOverviewReport(filter) {
    const params = this.buildReportParams(filter);
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/reports/overview`, {
        params
      }).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
            observer.complete();
          } else {
            observer.error(new Error("Overview report data unavailable"));
          }
        },
        error: (err) => {
          observer.error(err);
        }
      });
    }).pipe(catchError(() => of(this.emptyOverviewReport())));
  }
  getPerformanceReport(filter) {
    const params = this.buildReportParams(filter);
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/reports/performance`, {
        params
      }).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
            observer.complete();
          } else {
            observer.error(new Error("Performance report data unavailable"));
          }
        },
        error: (err) => {
          observer.error(err);
        }
      });
    }).pipe(catchError(() => of({
      performanceOverTime: [],
      slaTypePerformance: []
    })));
  }
  getTrendsReport(filter) {
    const params = this.buildReportParams(filter);
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/reports/trends`, {
        params
      }).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
            observer.complete();
          } else {
            observer.error(new Error("Trends report data unavailable"));
          }
        },
        error: (err) => {
          observer.error(err);
        }
      });
    }).pipe(catchError(() => of({
      trendsOverTime: [],
      comparisons: [],
      heatmapData: []
    })));
  }
  getComplianceReport(filter) {
    const params = this.buildReportParams(filter);
    return new Observable((observer) => {
      this.http.get(`${this.apiUrl}/reports/compliance`, {
        params
      }).subscribe({
        next: (res) => {
          const data = this.unwrap(res);
          if (data) {
            observer.next(data);
            observer.complete();
          } else {
            observer.error(new Error("Compliance report data unavailable"));
          }
        },
        error: (err) => {
          observer.error(err);
        }
      });
    }).pipe(catchError(() => of({
      overallComplianceScore: 0,
      complianceBySlaType: [],
      complianceByPriority: [],
      complianceByEntityType: [],
      nonComplianceReasons: [],
      escalationEffectiveness: {
        totalEscalations: 0,
        resolvedAfterEscalation: 0,
        averageResolutionTimeAfterEscalation: 0,
        effectivenessRate: 0
      }
    })));
  }
  emptyOverviewReport() {
    return {
      metrics: {
        totalCount: 0,
        metCount: 0,
        breachedCount: 0,
        atRiskCount: 0,
        inProgressCount: 0,
        successRate: 0,
        averageResolutionTime: 0,
        medianResolutionTime: 0
      },
      statusDistribution: [],
      priorityDistribution: [],
      recentBreaches: []
    };
  }
  static \u0275fac = function SlaTrackerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaTrackerService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SlaTrackerService,
    factory: _SlaTrackerService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaTrackerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: HttpClient
  }], null);
})();

export {
  SlaTrackerService
};
//# sourceMappingURL=chunk-JDFFVSZI.js.map
