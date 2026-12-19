import {
  APP_ENVIRONMENT,
  HttpClient,
  HttpParams,
  Injectable,
  SharedService,
  WorkflowStatus,
  catchError,
  inject,
  map,
  setClassMetadata,
  switchMap,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-SQ427LGM.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-workflow.service-DiMD-wHP.mjs
var WorkflowService = class _WorkflowService {
  http = inject(HttpClient);
  appEnvironment = inject(APP_ENVIRONMENT);
  workflowApiRoot = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.workflow_api_url);
  baseUrl = `${this.workflowApiRoot}/api/workflow-definitions`;
  instanceUrl = `${this.workflowApiRoot}/api/workflow-instance`;
  triggerUrl = `${this.workflowApiRoot}/api/workflow/triggers`;
  controlUrl = `${this.workflowApiRoot}/api/v1/workflow/control`;
  businessApprovalUrl = `${this.workflowApiRoot}/api/business-approval-requests`;
  sharedService = inject(SharedService);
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
  getHeaders() {
    let userIdentifier = this.sharedService.userId;
    const currentUserStr = window.sessionStorage.getItem("currentUser");
    if (currentUserStr) {
      try {
        const parsed = JSON.parse(currentUserStr);
        if (typeof parsed === "object" && parsed !== null) {
          userIdentifier = parsed.wuUserName || parsed.userName || parsed.wuEmail || parsed.email || parsed.wuUserId || parsed.userId || parsed.id || currentUserStr;
        } else {
          userIdentifier = String(parsed);
        }
      } catch {
        userIdentifier = currentUserStr;
      }
    }
    return {
      "X-Tenant-Id": "DEFAULT_TENANT",
      "X-User-Id": userIdentifier || "SYSTEM"
    };
  }
  /**
   * Get pending approvals for a specific user
   */
  getPendingApprovals(userId) {
    return this.http.get(`${this.controlUrl}/pending/${userId}`, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  getPendingBusinessApprovals() {
    return this.http.get(`${this.businessApprovalUrl}/pending`, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data || [];
    }), catchError(this.handleError));
  }
  getScreenBusinessApprovals(screenKey) {
    return this.http.get(`${this.businessApprovalUrl}/screen/${screenKey}/all`, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data || [];
    }), catchError(this.handleError));
  }
  approveBusinessRequest(requestId, remarks) {
    return this.http.post(`${this.businessApprovalUrl}/${requestId}/approve`, {
      remarks: remarks || ""
    }, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data;
    }), catchError(this.handleError));
  }
  rejectBusinessRequest(requestId, remarks) {
    return this.http.post(`${this.businessApprovalUrl}/${requestId}/reject`, {
      remarks: remarks || ""
    }, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * Submit approval decision
   */
  submitApproval(requestId, approved, comments) {
    let params = new HttpParams().set("approved", approved.toString());
    if (comments) params = params.set("comments", comments);
    return this.http.post(`${this.controlUrl}/approval/${requestId}`, null, {
      params,
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Get all workflow triggers
   */
  getTriggers(eventType, workflowId) {
    let params = new HttpParams();
    if (eventType) params = params.set("eventType", eventType);
    if (workflowId) params = params.set("workflowId", workflowId);
    return this.http.get(this.triggerUrl, {
      params,
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Get trigger by ID
   */
  getTrigger(id) {
    return this.http.get(`${this.triggerUrl}/${id}`, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Create new trigger
   */
  createTrigger(request) {
    return this.http.post(this.triggerUrl, request, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Update trigger
   */
  updateTrigger(id, request) {
    return this.http.put(`${this.triggerUrl}/${id}`, request, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Delete trigger
   */
  deleteTrigger(id) {
    return this.http.delete(`${this.triggerUrl}/${id}`, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Toggle trigger active status
   */
  toggleTrigger(id, active) {
    return this.http.patch(`${this.triggerUrl}/${id}/status`, null, {
      params: {
        active: active.toString()
      },
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Get available event types and metadata
   */
  getEventTypes() {
    return this.http.get(`${this.triggerUrl}/event-types`, {
      headers: this.getHeaders()
    }).pipe(catchError(this.handleError));
  }
  /**
   * Get all workflow definitions using the search/list endpoint
   */
  getWorkflows(status, searchTerm) {
    const searchRequest = {
      pageNumber: 0,
      pageSize: 100,
      status: status || "",
      searchTerm: searchTerm || "",
      sortBy: "id",
      sortMethod: "desc",
      filters: {}
    };
    return this.http.post(`${this.baseUrl}/list`, searchRequest, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      const tableData = response.data[0];
      if (!tableData || !tableData.data) return [];
      return tableData.data.map((row) => ({
        id: String(row["Workflow ID"]),
        workflowName: row["Workflow Name"],
        tenantId: row["Tenant ID"] || "DEFAULT_TENANT",
        referenceType: row["Module"],
        entityType: row["Entity Type"] || row["Module"],
        createdBy: row["Owner"],
        updatedBy: row["Updated By"],
        createdAt: row["Created At"],
        updatedAt: row["Updated At"],
        workflowStatus: row["Status"],
        versionNo: row["Version"] || 1,
        steps: []
        // Steps are not included in summary list
      }));
    }), catchError(this.handleError));
  }
  /**
   * Get workflow by ID
   */
  getWorkflow(id) {
    return this.http.get(`${this.baseUrl}/${id}`).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return this.transformWorkflow(response.data);
    }), catchError(this.handleError));
  }
  /**
   * Create or Update workflow
   * Both use the same /createWorkflow endpoint in the backend
   */
  saveWorkflow(request) {
    const payload = this.prepareRequest(request);
    return this.http.post(`${this.baseUrl}/createWorkflow`, payload, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return this.transformWorkflow(response.data);
    }), catchError(this.handleError));
  }
  /**
   * Create new workflow (Legacy wrapper)
   */
  createWorkflow(request) {
    return this.saveWorkflow(request);
  }
  /**
   * Update existing workflow (Legacy wrapper)
   */
  updateWorkflow(id, request) {
    return this.saveWorkflow(__spreadProps(__spreadValues({}, request), {
      id
    }));
  }
  /**
   * Delete workflow
   */
  deleteWorkflow(id) {
    return this.http.delete(`${this.baseUrl}/${id}`, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
    }), catchError(this.handleError));
  }
  /**
   * Activate workflow (Sets status to ACTIVE and increments version)
   */
  activateWorkflow(id) {
    return this.getWorkflow(id).pipe(map((wf) => __spreadProps(__spreadValues({}, wf), {
      workflowStatus: WorkflowStatus.ACTIVE,
      versionNo: (wf.versionNo || 0) + 1
    })), switchMap((updated) => this.saveWorkflow(updated)));
  }
  /**
   * Deactivate workflow (Sets status to INACTIVE and increments version)
   */
  deactivateWorkflow(id) {
    return this.getWorkflow(id).pipe(map((wf) => __spreadProps(__spreadValues({}, wf), {
      workflowStatus: WorkflowStatus.INACTIVE,
      versionNo: (wf.versionNo || 0) + 1
    })), switchMap((updated) => this.saveWorkflow(updated)));
  }
  /**
   * Execute workflow
   */
  executeWorkflow(request) {
    const url = `${this.instanceUrl}/start`;
    return this.http.post(url, request, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * Get all instances of a workflow definition
   */
  getWorkflowInstances(workflowId) {
    return this.http.get(`${this.instanceUrl}/definition/${workflowId}`, {
      headers: this.getHeaders()
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data || [];
    }), catchError(this.handleError));
  }
  /**
   * Progress workflow
   */
  progressWorkflow(referenceType, referenceId, chosenAction) {
    let params = new HttpParams().set("chosenAction", chosenAction);
    return this.http.post(`${this.instanceUrl}/progress/${referenceType}/${referenceId}`, null, {
      params
    }).pipe(map((response) => {
      if (response.hasError) {
        throw new Error(response.message);
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * Map string dates and parse workflowJson
   */
  transformWorkflow(workflow) {
    if (!workflow) return {};
    const transformed = __spreadProps(__spreadValues({}, workflow), {
      createdAt: workflow.createdAt ? new Date(workflow.createdAt) : void 0,
      updatedAt: workflow.updatedAt ? new Date(workflow.updatedAt) : void 0
    });
    if (transformed.workflowJson) {
      try {
        transformed.steps = JSON.parse(transformed.workflowJson);
      } catch (e) {
        console.error("Failed to parse workflowJson:", e);
      }
    }
    return transformed;
  }
  /**
   * Stringify steps into workflowJson and ensure strict mapping to backend DTO
   */
  prepareRequest(request) {
    const payload = {
      workflowName: request.workflowName || request.name,
      workflowDescription: request.workflowDescription || request.description || "No description",
      tenantId: request.tenantId || "DEFAULT_TENANT",
      versionNo: request.versionNo || 1,
      workflowStatus: request.workflowStatus || WorkflowStatus.DRAFT,
      entityType: request.entityType || "CASE"
    };
    if (request.createdBy) payload["createdBy"] = request.createdBy;
    if (request.updatedBy) payload["updatedBy"] = request.updatedBy;
    if ("id" in request && request.id) {
      payload["id"] = request.id;
    }
    if (request.steps) {
      payload["workflowJson"] = JSON.stringify(request.steps);
    } else if (request.workflowJson) {
      payload["workflowJson"] = request.workflowJson;
    }
    if (request.referenceType) {
      payload["referenceType"] = Array.isArray(request.referenceType) ? request.referenceType : [request.referenceType];
    }
    return payload;
  }
  /**
   * Handle HTTP errors
   */
  handleError(error) {
    console.error("Workflow API Error:", error);
    const message = error.error?.message || error.message || "An error occurred";
    return throwError(() => new Error(message));
  }
  static \u0275fac = function WorkflowService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _WorkflowService,
    factory: _WorkflowService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  WorkflowService
};
//# sourceMappingURL=chunk-4ERPQUM4.js.map
