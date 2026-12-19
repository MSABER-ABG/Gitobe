import { Fa as m, Xa as k, fc as g } from "./chunk-5S4GQOVQ.js";
import { M as s, Yd as f, ae as E, da as w, la as u, ra as l, s as c, x as a } from "./chunk-PUA2KXK5.js";
import { a as p, b as d } from "./chunk-UD2GZIDF.js";
var N = (() => {
  class h {
    http = l(E);
    appEnvironment = l(m);
    workflowApiRoot = this.buildApiRoot(this.appEnvironment?.baseUrl, this.appEnvironment?.workflow_api_url);
    baseUrl = `${this.workflowApiRoot}/api/workflow-definitions`;
    instanceUrl = `${this.workflowApiRoot}/api/workflow-instance`;
    triggerUrl = `${this.workflowApiRoot}/api/workflow/triggers`;
    controlUrl = `${this.workflowApiRoot}/api/v1/workflow/control`;
    businessApprovalUrl = `${this.workflowApiRoot}/api/business-approval-requests`;
    sharedService = l(k);
    buildApiRoot(r, e) {
      let t = (r || "").replace(/\/+$/, ""), i = (e || "").replace(/^\/+/, "").replace(/\/+$/, "");
      return /^https?:\/\//i.test(e || "") ? (e || "").replace(/\/+$/, "") : t ? i ? `${t}/${i}` : t : i ? `/${i}` : "";
    }
    getHeaders() {
      let r = this.sharedService.userId, e = window.sessionStorage.getItem("currentUser");
      if (e) try {
        let t = JSON.parse(e);
        typeof t == "object" && t !== null ? r = t.wuUserName || t.userName || t.wuEmail || t.email || t.wuUserId || t.userId || t.id || e : r = String(t);
      } catch {
        r = e;
      }
      return { "X-Tenant-Id": "DEFAULT_TENANT", "X-User-Id": r || "SYSTEM" };
    }
    getPendingApprovals(r) {
      return this.http.get(`${this.controlUrl}/pending/${r}`, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    getPendingBusinessApprovals() {
      return this.http.get(`${this.businessApprovalUrl}/pending`, { headers: this.getHeaders() }).pipe(a((r) => {
        if (r.hasError) throw new Error(r.message);
        return r.data || [];
      }), s(this.handleError));
    }
    getScreenBusinessApprovals(r) {
      return this.http.get(`${this.businessApprovalUrl}/screen/${r}/all`, { headers: this.getHeaders() }).pipe(a((e) => {
        if (e.hasError) throw new Error(e.message);
        return e.data || [];
      }), s(this.handleError));
    }
    approveBusinessRequest(r, e) {
      return this.http.post(`${this.businessApprovalUrl}/${r}/approve`, { remarks: e || "" }, { headers: this.getHeaders() }).pipe(a((t) => {
        if (t.hasError) throw new Error(t.message);
        return t.data;
      }), s(this.handleError));
    }
    rejectBusinessRequest(r, e) {
      return this.http.post(`${this.businessApprovalUrl}/${r}/reject`, { remarks: e || "" }, { headers: this.getHeaders() }).pipe(a((t) => {
        if (t.hasError) throw new Error(t.message);
        return t.data;
      }), s(this.handleError));
    }
    submitApproval(r, e, t) {
      let i = new f().set("approved", e.toString());
      return t && (i = i.set("comments", t)), this.http.post(`${this.controlUrl}/approval/${r}`, null, { params: i, headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    getTriggers(r, e) {
      let t = new f();
      return r && (t = t.set("eventType", r)), e && (t = t.set("workflowId", e)), this.http.get(this.triggerUrl, { params: t, headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    getTrigger(r) {
      return this.http.get(`${this.triggerUrl}/${r}`, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    createTrigger(r) {
      return this.http.post(this.triggerUrl, r, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    updateTrigger(r, e) {
      return this.http.put(`${this.triggerUrl}/${r}`, e, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    deleteTrigger(r) {
      return this.http.delete(`${this.triggerUrl}/${r}`, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    toggleTrigger(r, e) {
      return this.http.patch(`${this.triggerUrl}/${r}/status`, null, { params: { active: e.toString() }, headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    getEventTypes() {
      return this.http.get(`${this.triggerUrl}/event-types`, { headers: this.getHeaders() }).pipe(s(this.handleError));
    }
    getWorkflows(r, e) {
      let t = { pageNumber: 0, pageSize: 100, status: r || "", searchTerm: e || "", sortBy: "id", sortMethod: "desc", filters: {} };
      return this.http.post(`${this.baseUrl}/list`, t, { headers: this.getHeaders() }).pipe(a((i) => {
        if (i.hasError) throw new Error(i.message);
        let n = i.data[0];
        return !n || !n.data ? [] : n.data.map((o) => ({ id: String(o["Workflow ID"]), workflowName: o["Workflow Name"], tenantId: o["Tenant ID"] || "DEFAULT_TENANT", referenceType: o.Module, entityType: o["Entity Type"] || o.Module, createdBy: o.Owner, updatedBy: o["Updated By"], createdAt: o["Created At"], updatedAt: o["Updated At"], workflowStatus: o.Status, versionNo: o.Version || 1, steps: [] }));
      }), s(this.handleError));
    }
    getWorkflow(r) {
      return this.http.get(`${this.baseUrl}/${r}`).pipe(a((e) => {
        if (e.hasError) throw new Error(e.message);
        return this.transformWorkflow(e.data);
      }), s(this.handleError));
    }
    saveWorkflow(r) {
      let e = this.prepareRequest(r);
      return this.http.post(`${this.baseUrl}/createWorkflow`, e, { headers: this.getHeaders() }).pipe(a((t) => {
        if (t.hasError) throw new Error(t.message);
        return this.transformWorkflow(t.data);
      }), s(this.handleError));
    }
    createWorkflow(r) {
      return this.saveWorkflow(r);
    }
    updateWorkflow(r, e) {
      return this.saveWorkflow(d(p({}, e), { id: r }));
    }
    deleteWorkflow(r) {
      return this.http.delete(`${this.baseUrl}/${r}`, { headers: this.getHeaders() }).pipe(a((e) => {
        if (e.hasError) throw new Error(e.message);
      }), s(this.handleError));
    }
    activateWorkflow(r) {
      return this.getWorkflow(r).pipe(a((e) => d(p({}, e), { workflowStatus: g.ACTIVE, versionNo: (e.versionNo || 0) + 1 })), w((e) => this.saveWorkflow(e)));
    }
    deactivateWorkflow(r) {
      return this.getWorkflow(r).pipe(a((e) => d(p({}, e), { workflowStatus: g.INACTIVE, versionNo: (e.versionNo || 0) + 1 })), w((e) => this.saveWorkflow(e)));
    }
    executeWorkflow(r) {
      let e = `${this.instanceUrl}/start`;
      return this.http.post(e, r, { headers: this.getHeaders() }).pipe(a((t) => {
        if (t.hasError) throw new Error(t.message);
        return t.data;
      }), s(this.handleError));
    }
    getWorkflowInstances(r) {
      return this.http.get(`${this.instanceUrl}/definition/${r}`, { headers: this.getHeaders() }).pipe(a((e) => {
        if (e.hasError) throw new Error(e.message);
        return e.data || [];
      }), s(this.handleError));
    }
    progressWorkflow(r, e, t) {
      let i = new f().set("chosenAction", t);
      return this.http.post(`${this.instanceUrl}/progress/${r}/${e}`, null, { params: i }).pipe(a((n) => {
        if (n.hasError) throw new Error(n.message);
        return n.data;
      }), s(this.handleError));
    }
    transformWorkflow(r) {
      if (!r) return {};
      let e = d(p({}, r), { createdAt: r.createdAt ? new Date(r.createdAt) : void 0, updatedAt: r.updatedAt ? new Date(r.updatedAt) : void 0 });
      if (e.workflowJson) try {
        e.steps = JSON.parse(e.workflowJson);
      } catch (t) {
        console.error("Failed to parse workflowJson:", t);
      }
      return e;
    }
    prepareRequest(r) {
      let e = { workflowName: r.workflowName || r.name, workflowDescription: r.workflowDescription || r.description || "No description", tenantId: r.tenantId || "DEFAULT_TENANT", versionNo: r.versionNo || 1, workflowStatus: r.workflowStatus || g.DRAFT, entityType: r.entityType || "CASE" };
      return r.createdBy && (e.createdBy = r.createdBy), r.updatedBy && (e.updatedBy = r.updatedBy), "id" in r && r.id && (e.id = r.id), r.steps ? e.workflowJson = JSON.stringify(r.steps) : r.workflowJson && (e.workflowJson = r.workflowJson), r.referenceType && (e.referenceType = Array.isArray(r.referenceType) ? r.referenceType : [r.referenceType]), e;
    }
    handleError(r) {
      console.error("Workflow API Error:", r);
      let e = r.error?.message || r.message || "An error occurred";
      return c(() => new Error(e));
    }
    static \u0275fac = function(e) {
      return new (e || h)();
    };
    static \u0275prov = u({ token: h, factory: h.\u0275fac, providedIn: "root" });
  }
  return h;
})();
export { N as a };
