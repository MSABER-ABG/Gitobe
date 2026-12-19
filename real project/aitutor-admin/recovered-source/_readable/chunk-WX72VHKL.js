import { a as Cn } from "./chunk-YYR3NCR6.js";
import "./chunk-LBFPDPYE.js";
import { a as mn } from "./chunk-GIUKECF7.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import { a as _n } from "./chunk-QD3HALKH.js";
import "./chunk-HSK2FYVO.js";
import { a as dn } from "./chunk-CCLLOOEM.js";
import { Xa as Pn, Za as Mn, x as gn } from "./chunk-5S4GQOVQ.js";
import { g as sn, i as ln } from "./chunk-TUP6XBKB.js";
import { E as rn, c as on, h as an, m as cn } from "./chunk-DHALEJER.js";
import { $b as m, D as V, Dc as w, Ec as D, Ed as Q, Fa as T, Fc as A, G as W, Ga as k, H as X, Jb as M, Kc as q, M as x, Nb as P, Nd as Z, Ob as S, Pb as U, Pd as nn, Qd as tn, Rb as R, Rd as en, Ub as C, Uc as u, Vc as z, Wc as f, Xb as y, Yb as E, Zb as e, _b as o, aa as K, da as H, dc as L, ea as b, f as j, ga as I, gc as O, ic as d, jd as J, qb as i, r as v, rb as h, va as Y, wc as r, xc as _, yc as p, zc as B } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var F = (c, s) => s.id;
function fn(c, s) {
  if (c & 1) {
    let n = L();
    e(0, "button", 28), O("click", function() {
      T(n);
      let t = d();
      return k(t.openPauseDialog());
    }), m(1, "i", 24), r(2, " Pause SLA "), o();
  }
}
function bn(c, s) {
  if (c & 1) {
    let n = L();
    e(0, "button", 29), O("click", function() {
      T(n);
      let t = d();
      return k(t.openResumeDialog());
    }), m(1, "i", 27), r(2, " Resume SLA "), o();
  }
}
function xn(c, s) {
  if (c & 1) {
    let n = L();
    e(0, "app-ui-empty-state", 30), O("action", function() {
      T(n);
      let t = d();
      return k(t.notFound ? t.goBack() : t.onRefresh());
    }), o();
  }
  if (c & 2) {
    let n = d();
    P("variant", n.notFound ? "no-results" : "error")("title", n.notFound ? "SLA Instance Not Found" : "Error Loading SLA Instance")("description", n.error)("actionLabel", n.notFound ? "Back to List" : "Retry");
  }
}
function Sn(c, s) {
  c & 1 && (e(0, "div", 12), m(1, "i", 31), e(2, "p", 32), r(3, "Loading SLA details..."), o()());
}
function yn(c, s) {
  c & 1 && (e(0, "div", 48), m(1, "i", 55), o());
}
function En(c, s) {
  c & 1 && (e(0, "span", 62), r(1, "Active"), o());
}
function wn(c, s) {
  if (c & 1 && (e(0, "div", 64), r(1), u(2, "date"), o()), c & 2) {
    let n = d().$implicit;
    i(), p(" Ended: ", f(2, 1, n.unassignedAt, "short"), " ");
  }
}
function Dn(c, s) {
  if (c & 1 && (e(0, "div", 57)(1, "div", 58)(2, "div", 59), m(3, "i", 60), e(4, "span", 61), r(5), o()(), M(6, En, 2, 0, "span", 62), o(), e(7, "div", 63), r(8), u(9, "date"), o(), M(10, wn, 3, 4, "div", 64), o()), c & 2) {
    let n = s.$implicit, a = d(3);
    U("active", n.isActive), i(5), _(a.getUserName(n.assignedTo) || "Unassigned"), i(), C(n.isActive ? 6 : -1), i(2), p(" Started: ", f(9, 6, n.assignedAt, "short"), " "), i(2), C(n.unassignedAt ? 10 : -1);
  }
}
function An(c, s) {
  if (c & 1 && (e(0, "div", 49), y(1, Dn, 11, 9, "div", 56, F), o()), c & 2) {
    let n = d(2);
    i(), E(n.assignments);
  }
}
function In(c, s) {
  c & 1 && (e(0, "div", 50), r(1, "No assignment history found."), o());
}
function Tn(c, s) {
  if (c & 1 && (e(0, "div", 66)(1, "div", 68)(2, "div", 59), m(3, "i", 69), e(4, "span", 70), r(5, "Escalated"), o()(), e(6, "span", 71), r(7), u(8, "date"), o()(), e(9, "div", 72), r(10), o()()), c & 2) {
    let n = s.$implicit;
    i(7), _(f(8, 2, n.createdAt, "short")), i(3), _(n.eventDescription);
  }
}
function kn(c, s) {
  if (c & 1 && (e(0, "div", 74), r(1), o()), c & 2) {
    let n = d().$implicit, a = d(3);
    i(), p("By: ", a.getUserName(n.triggeredBy), "");
  }
}
function Rn(c, s) {
  if (c & 1 && (e(0, "div", 67)(1, "div", 73)(2, "div", 59), m(3, "i"), e(4, "span", 70), r(5), o()(), e(6, "span", 71), r(7), u(8, "date"), o()(), e(9, "div", 72), r(10), o(), M(11, kn, 2, 1, "div", 74), o()), c & 2) {
    let n = s.$implicit, a = d(3);
    i(3), R("pi " + a.getEventIcon(n.eventType)), i(2), _(n.eventType), i(2), _(f(8, 6, n.createdAt, "short")), i(3), _(n.eventDescription), i(), C(n.triggeredBy ? 11 : -1);
  }
}
function Ln(c, s) {
  if (c & 1 && (e(0, "app-ui-card", 35)(1, "div", 65), y(2, Tn, 11, 5, "div", 66, F), y(4, Rn, 12, 9, "div", 67, F), o()()), c & 2) {
    let n = d(2);
    P("title", "Logs & History")("variant", "elevated"), i(2), E(n.escalationHistory), i(2), E(n.pauseHistory);
  }
}
function Nn(c, s) {
  c & 1 && (e(0, "div", 52), m(1, "i", 75), o());
}
function Fn(c, s) {
  if (c & 1 && (e(0, "div", 84), m(1, "i", 85), e(2, "span"), r(3, "Triggered by: "), e(4, "strong"), r(5), o()()()), c & 2) {
    let n = d().$implicit, a = d(3);
    i(5), _(a.getUserName(n.triggeredBy));
  }
}
function Hn(c, s) {
  if (c & 1 && (e(0, "div", 76)(1, "div", 77), m(2, "i"), o(), e(3, "div", 78)(4, "div", 79)(5, "div", 80)(6, "span", 81), r(7), o(), e(8, "span", 82), r(9), u(10, "date"), o()(), e(11, "div", 83), r(12), o(), M(13, Fn, 6, 1, "div", 84), o()()()), c & 2) {
    let n = s.$implicit, a = d(3);
    i(), S("background-color", a.getEventColor(n.eventType)), i(), R("pi " + a.getEventIcon(n.eventType)), i(2), S("border-left-color", a.getEventColor(n.eventType))("background-color", a.getEventColor(n.eventType) + "0D"), i(2), S("color", a.getEventColor(n.eventType)), i(), _(n.eventType), i(2), _(f(10, 14, n.createdAt, "medium")), i(3), _(n.eventDescription), i(), C(n.triggeredBy ? 13 : -1);
  }
}
function Un(c, s) {
  if (c & 1 && (e(0, "div", 53), y(1, Hn, 14, 17, "div", 76, F), o()), c & 2) {
    let n = d(2);
    i(), E(n.events);
  }
}
function Bn(c, s) {
  c & 1 && (e(0, "div", 54), r(1, " No activity recorded for this instance. "), o());
}
function zn(c, s) {
  if (c & 1 && (e(0, "div", 33)(1, "div", 34)(2, "app-ui-card", 35)(3, "div", 36)(4, "div", 37)(5, "label", 17), r(6, "Service Level Progress"), o(), e(7, "div", 38)(8, "div", 39), m(9, "div", 40), o(), e(10, "div", 41)(11, "span", 42), r(12), u(13, "number"), o(), e(14, "span", 43), r(15), o()()()(), e(16, "div", 44)(17, "label"), r(18, "SLA Type"), o(), e(19, "div", 45), r(20), o()(), e(21, "div", 44)(22, "label"), r(23, "Priority"), o(), e(24, "div", 45)(25, "span", 46), r(26), u(27, "titlecase"), o()()(), e(28, "div", 44)(29, "label"), r(30, "Status"), o(), e(31, "div", 45)(32, "span", 46), r(33), u(34, "titlecase"), o()()(), e(35, "div", 44)(36, "label"), r(37, "Target Date"), o(), e(38, "div", 45), r(39), u(40, "date"), o()()()()(), e(41, "div", 47)(42, "app-ui-card", 35), M(43, yn, 2, 0, "div", 48)(44, An, 3, 0, "div", 49)(45, In, 2, 0, "div", 50), o(), M(46, Ln, 6, 2, "app-ui-card", 35), o()(), e(47, "div", 51)(48, "app-ui-card", 35), M(49, Nn, 2, 0, "div", 52)(50, Un, 3, 0, "div", 53)(51, Bn, 2, 0, "div", 54), o()()), c & 2) {
    let n = d();
    i(2), P("title", "Overview")("variant", "elevated"), i(6), R("progress-" + n.getProgressSeverity(n.slaInstance.percentageConsumed || 0)), i(), S("width", n.slaInstance.percentageConsumed, "%"), i(3), p("", f(13, 23, n.slaInstance.percentageConsumed, "1.0-0"), "% Consumed"), i(2), U("text-danger", (n.slaInstance.remainingMinutes || 0) < 0), i(), p(" ", n.formatRemainingTime(n.slaInstance.remainingMinutes || 0), " "), i(5), _(n.slaInstance.slaType), i(5), P("ngClass", n.getPriorityClass(n.slaInstance.priority || "")), i(), p(" ", z(27, 26, n.slaInstance.priority), " "), i(6), P("ngClass", n.getStatusClass(n.slaInstance.status || "")), i(), p(" ", z(34, 28, n.slaInstance.status), " "), i(6), _(f(40, 30, n.slaInstance.dueAt, "medium")), i(3), P("title", "Assignment History")("variant", "elevated"), i(), C(n.loadingAssignments ? 43 : n.assignments.length > 0 ? 44 : 45), i(3), C(n.pauseHistory.length > 0 || n.escalationHistory.length > 0 ? 46 : -1), i(2), P("title", "Activity Timeline")("variant", "elevated"), i(), C(n.loadingEvents ? 49 : n.events.length > 0 ? 50 : 51);
  }
}
function Gn(c, s) {
  if (c & 1 && (e(0, "small", 19), r(1), o()), c & 2) {
    let n = d();
    i(), _(n.reasonError);
  }
}
function $n(c, s) {
  if (c & 1 && (e(0, "small", 19), r(1), o()), c & 2) {
    let n = d();
    i(), _(n.reasonError);
  }
}
var jn = 6e4, G = 10, $ = 500, On = 70, pn = 100, un = 24, N = 60, rt = (() => {
  class c {
    route;
    router;
    slaTrackerService;
    cdr;
    toast;
    sharedService;
    caseDetailsService;
    slaInstance = null;
    events = [];
    assignments = [];
    loading = false;
    loadingEvents = false;
    loadingAssignments = false;
    error = null;
    notFound = false;
    userOptions = [];
    showPauseDialog = false;
    showResumeDialog = false;
    actionReason = "";
    reasonError = "";
    PROGRESS_WARNING_THRESHOLD = On;
    PROGRESS_DANGER_THRESHOLD = pn;
    MIN_REASON_LENGTH = G;
    MAX_REASON_LENGTH = $;
    instanceId = null;
    destroy$ = new j();
    constructor(n, a, t, l, g, vn, hn) {
      this.route = n, this.router = a, this.slaTrackerService = t, this.cdr = l, this.toast = g, this.sharedService = vn, this.caseDetailsService = hn;
    }
    ngOnInit() {
      this.loadUserOptions(), this.route.params.pipe(b(this.destroy$)).subscribe((n) => {
        let a = n.id;
        a && (this.instanceId = +a, this.loadData(), this.setupPolling());
      });
    }
    loadUserOptions() {
      this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").pipe(b(this.destroy$), x(() => v({ data: [] }))).subscribe((n) => {
        this.userOptions = n?.data?.map((a) => this.sharedService.normalizeUserOption(a)) ?? [], this.cdr.markForCheck();
      });
    }
    getUserName(n) {
      if (!n) return "-";
      let a = this.userOptions.find((t) => t.id === n || t.identity === n || t.userId === n || t.value === n || t.code === n);
      return a ? this.sharedService.formatUserDisplayName(a, n) : n;
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupPolling() {
      X(W(jn).pipe(H(() => this.loadSLAInstance()))).pipe(b(this.destroy$)).subscribe();
    }
    loadData() {
      this.instanceId && (this.loading = true, this.error = null, this.notFound = false, this.cdr.markForCheck(), this.loadSLAInstance().pipe(H((n) => n && n.instanceUuid ? V({ events: this.loadEvents(n.instanceUuid), assignments: this.loadAssignments(n.instanceUuid) }) : v({ events: [], assignments: [] }))).subscribe({ next: () => {
        this.loading = false, this.cdr.markForCheck();
      }, error: () => {
        this.loading = false, this.cdr.markForCheck();
      } }));
    }
    loadSLAInstance() {
      return this.instanceId ? this.slaTrackerService.getSLAInstanceById(this.instanceId).pipe(I((n) => {
        this.slaInstance = n, this.cdr.markForCheck();
      }), x((n) => (n.status === 404 ? (this.notFound = true, this.error = "SLA instance not found.") : this.error = "Failed to load SLA instance. Please try again.", console.error("Error loading SLA instance:", n), this.cdr.markForCheck(), v(null))), K(1)) : v(null);
    }
    loadEvents(n) {
      return n ? (this.loadingEvents = true, this.cdr.markForCheck(), this.slaTrackerService.getSLAEvents(n).pipe(I((a) => {
        this.events = (a || []).sort((t, l) => new Date(l.createdAt).getTime() - new Date(t.createdAt).getTime()), this.loadingEvents = false, this.cdr.markForCheck();
      }), x((a) => (console.error("Error loading events:", a), this.loadingEvents = false, this.cdr.markForCheck(), v(null))))) : v(null);
    }
    loadAssignments(n) {
      return n ? (this.loadingAssignments = true, this.cdr.markForCheck(), this.slaTrackerService.getSLAAssignments(n).pipe(I((a) => {
        this.assignments = (a || []).sort((t, l) => new Date(l.assignedAt).getTime() - new Date(t.assignedAt).getTime()), this.loadingAssignments = false, this.cdr.markForCheck();
      }), x((a) => (console.error("Error loading assignments:", a), this.loadingAssignments = false, this.cdr.markForCheck(), v(null))))) : v(null);
    }
    onRefresh() {
      this.loadData();
    }
    goBack() {
      this.router.navigate(["/main/sla/instances"]);
    }
    openPauseDialog() {
      this.actionReason = "", this.reasonError = "", this.showPauseDialog = true, this.cdr.markForCheck();
    }
    openResumeDialog() {
      this.actionReason = "", this.reasonError = "", this.showResumeDialog = true, this.cdr.markForCheck();
    }
    validateReason() {
      return !this.actionReason || this.actionReason.trim().length < G ? (this.reasonError = `Reason must be at least ${G} characters.`, false) : this.actionReason.length > $ ? (this.reasonError = `Reason must not exceed ${$} characters.`, false) : (this.reasonError = "", true);
    }
    confirmPause() {
      if (!this.validateReason() || !this.instanceId) return;
      let n = { pausedBy: "current-user", reason: this.actionReason };
      this.slaTrackerService.pauseSLAInstance(this.instanceId, n).pipe(b(this.destroy$)).subscribe({ next: () => {
        this.showPauseDialog = false, this.toast.success("SLA instance paused successfully"), this.loadData();
      }, error: (a) => {
        this.reasonError = "Failed to pause SLA instance. Please try again.", this.toast.error("Failed to pause SLA instance", "Error"), console.error("Error pausing SLA:", a), this.cdr.markForCheck();
      } });
    }
    confirmResume() {
      if (!this.validateReason() || !this.instanceId) return;
      let n = { resumedBy: "current-user", reason: this.actionReason };
      this.slaTrackerService.resumeSLAInstance(this.instanceId, n).pipe(b(this.destroy$)).subscribe({ next: () => {
        this.showResumeDialog = false, this.toast.success("SLA instance resumed successfully"), this.loadData();
      }, error: (a) => {
        this.reasonError = "Failed to resume SLA instance. Please try again.", this.toast.error("Failed to resume SLA instance", "Error"), console.error("Error resuming SLA:", a), this.cdr.markForCheck();
      } });
    }
    getStatusClass(n) {
      if (!n) return "";
      let a = n.toLowerCase();
      return a.includes("active") || a.includes("achieved") || a.includes("completed") ? "badge-green" : a.includes("paused") ? "badge-yellow" : a.includes("breached") || a.includes("cancelled") ? "badge-red" : "";
    }
    getPriorityClass(n) {
      if (!n) return "";
      let a = n.toLowerCase();
      return a.includes("critical") || a.includes("high") ? "badge-red" : a.includes("medium") ? "badge-yellow" : a.includes("low") ? "badge-green" : "badge-blue";
    }
    getStatusSeverity(n) {
      return { ACTIVE: "success", AT_RISK: "warning", BREACHED: "danger", PAUSED: "secondary", ACHIEVED: "info", CANCELLED: "contrast" }[n] || "secondary";
    }
    getPrioritySeverity(n) {
      return { CRITICAL: "danger", HIGH: "warning", MEDIUM: "info", LOW: "success" }[n] || "secondary";
    }
    getStatusForBadge(n) {
      return n.toLowerCase().replace("_", "-");
    }
    getPriorityForBadge(n) {
      return n.toLowerCase();
    }
    getProgressSeverity(n) {
      return n >= pn ? "danger" : n >= On ? "warning" : "success";
    }
    getEventIcon(n) {
      let a = n.toUpperCase(), t = { CREATED: "pi-plus-circle", STARTED: "pi-play", PAUSED: "pi-pause", RESUMED: "pi-play", AT_RISK: "pi-exclamation-triangle", BREACHED: "pi-times-circle", ACHIEVED: "pi-check-circle", CANCELLED: "pi-ban", ESCALATED: "pi-arrow-up", ASSIGNED: "pi-user-plus" };
      for (let l in t) if (a.includes(l)) return t[l];
      return "pi-circle";
    }
    getEventColor(n) {
      let a = n.toUpperCase(), t = { CREATED: "#6366f1", STARTED: "#10b981", PAUSED: "#94a3b8", RESUMED: "#059669", AT_RISK: "#f59e0b", BREACHED: "#e11d48", ACHIEVED: "#0ea5e9", CANCELLED: "#64748b", ESCALATED: "#8b5cf6", ASSIGNED: "#3b82f6" };
      for (let l in t) if (a.includes(l)) return t[l];
      return "#64748b";
    }
    formatRemainingTime(n) {
      return n < 0 ? `Overdue by ${this.formatDuration(Math.abs(n))}` : this.formatDuration(n);
    }
    formatDuration(n) {
      let a = Math.floor(n / (un * N)), t = Math.floor(n % (un * N) / N), l = Math.floor(n % N), g = [];
      return a > 0 && g.push(`${a}d`), t > 0 && g.push(`${t}h`), (l > 0 || g.length === 0) && g.push(`${l}m`), g.join(" ");
    }
    canPause() {
      return this.slaInstance?.status === "ACTIVE" && !this.slaInstance?.isPaused;
    }
    canResume() {
      return this.slaInstance?.isPaused === true;
    }
    exportToPDF() {
      console.log("Export to PDF functionality to be implemented");
    }
    get pauseHistory() {
      return this.events.filter((n) => n.eventType === "PAUSED" || n.eventType === "RESUMED");
    }
    get escalationHistory() {
      return this.events.filter((n) => n.eventType === "ESCALATED");
    }
    static \u0275fac = function(a) {
      return new (a || c)(h(sn), h(ln), h(dn), h(J), h(gn), h(Pn), h(Mn));
    };
    static \u0275cmp = Y({ type: c, selectors: [["app-sla-detail"]], standalone: true, features: [q], decls: 55, vars: 34, consts: [[1, "sla-detail-container"], [1, "data-table-container", "p-3", "mb-4"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "d-flex", "align-items-center", "gap-3"], ["type", "button", "title", "Back", 1, "btn", "back-btn-custom", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "title", "mb-0"], [1, "text-sm", "text-gray-500"], [1, "d-flex", "gap-2"], ["type", "button", 1, "btn", "btn-sm", "btn-danger"], ["type", "button", 1, "btn", "btn-sm", "btn-success"], [3, "variant", "title", "description", "actionLabel"], [1, "loading-container", "text-center", "py-8"], [3, "visibleChange", "visible", "title", "size", "showFooter", "showDefaultFooter"], ["body", "", 1, "dialog-content"], [1, "mb-3"], [1, "text-primary"], [1, "mb-2"], ["placeholder", "Enter reason for pausing...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "error-text", "text-danger", "d-block", "mt-1"], [1, "char-count", "mt-2", "text-muted", "small", "text-end"], ["footer", "", 1, "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-sm", "btn-secondary", 3, "click"], [1, "btn", "btn-sm", "btn-danger", 3, "click", "disabled"], [1, "pi", "pi-pause", "me-1"], ["placeholder", "Enter reason for resuming...", 1, "form-control", "w-100", "no-resize", 3, "ngModelChange", "input", "ngModel", "rows", "maxLength"], [1, "btn", "btn-sm", "btn-success", 3, "click", "disabled"], [1, "pi", "pi-play", "me-1"], ["type", "button", 1, "btn", "btn-sm", "btn-danger", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-success", 3, "click"], [3, "action", "variant", "title", "description", "actionLabel"], [1, "pi", "pi-spin", "pi-spinner", "loading-icon"], [1, "mt-3", "text-lg", "text-gray-600"], [1, "content-grid"], [1, "main-column"], [3, "title", "variant"], [1, "overview-grid"], [1, "overview-item", "full-width", "mb-3"], [1, "progress-bar-container"], [1, "progress-bar"], [1, "progress-bar-fill"], [1, "d-flex", "justify-content-between", "mt-2"], [1, "progress-text", "font-bold"], [1, "text-sm"], [1, "overview-item"], [1, "value", "mt-1"], [1, "badge", "badge-pill", 3, "ngClass"], [1, "side-column"], [1, "text-center", "py-4"], [1, "assignment-list"], [1, "text-center", "py-3", "text-sm", "text-gray-500"], [1, "mt-4"], [1, "text-center", "py-5"], [1, "timeline"], [1, "text-center", "py-5", "text-gray-500"], [1, "pi", "pi-spin", "pi-spinner"], [1, "assignment-item", 3, "active"], [1, "assignment-item"], [1, "assignment-header"], [1, "assignee-info"], [1, "pi", "pi-user"], [1, "assignee-name"], [1, "current-tag", "badge", "bg-success", "text-xs"], [1, "assignment-date"], [1, "unassigned-at"], [1, "pause-history-list"], [1, "escalation-item", "escalation-critical"], [1, "pause-history-item"], [1, "escalation-header"], [1, "pi", "pi-arrow-up", "text-danger"], [1, "pause-type"], [1, "pause-time"], [1, "pause-description"], [1, "pause-header"], [1, "pause-user"], [1, "pi", "pi-spin", "pi-spinner", 2, "font-size", "2rem"], [1, "timeline-item"], [1, "timeline-marker"], [1, "timeline-content"], [1, "event-card"], [1, "event-header"], [1, "event-type"], [1, "event-time"], [1, "event-description"], [1, "event-user"], [1, "pi", "pi-user-edit", "me-1"]], template: function(a, t) {
      a & 1 && (e(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4), O("click", function() {
        return t.goBack();
      }), m(5, "i", 5), o(), e(6, "div")(7, "h2", 6), r(8, "SLA Instance Details"), o(), e(9, "span", 7), r(10), o()()(), e(11, "div", 8), M(12, fn, 3, 0, "button", 9)(13, bn, 3, 0, "button", 10), o()()(), M(14, xn, 1, 4, "app-ui-empty-state", 11)(15, Sn, 4, 0, "div", 12)(16, zn, 52, 33), o(), e(17, "app-ui-modal", 13), A("visibleChange", function(g) {
        return D(t.showPauseDialog, g) || (t.showPauseDialog = g), g;
      }), e(18, "div", 14)(19, "p", 15), r(20, "You are about to pause SLA instance: "), e(21, "strong", 16), r(22), o()(), e(23, "p", 17), r(24), o(), e(25, "textarea", 18), A("ngModelChange", function(g) {
        return D(t.actionReason, g) || (t.actionReason = g), g;
      }), O("input", function() {
        return t.validateReason();
      }), r(26, "        "), o(), M(27, Gn, 2, 1, "small", 19), e(28, "div", 20), r(29), o()(), e(30, "div", 21)(31, "button", 22), O("click", function() {
        return t.showPauseDialog = false;
      }), r(32, "Cancel"), o(), e(33, "button", 23), O("click", function() {
        return t.confirmPause();
      }), m(34, "i", 24), r(35, " Pause SLA "), o()()(), e(36, "app-ui-modal", 13), A("visibleChange", function(g) {
        return D(t.showResumeDialog, g) || (t.showResumeDialog = g), g;
      }), e(37, "div", 14)(38, "p", 15), r(39, "You are about to resume SLA instance: "), e(40, "strong", 16), r(41), o()(), e(42, "p", 17), r(43), o(), e(44, "textarea", 25), A("ngModelChange", function(g) {
        return D(t.actionReason, g) || (t.actionReason = g), g;
      }), O("input", function() {
        return t.validateReason();
      }), r(45, "        "), o(), M(46, $n, 2, 1, "small", 19), e(47, "div", 20), r(48), o()(), e(49, "div", 21)(50, "button", 22), O("click", function() {
        return t.showResumeDialog = false;
      }), r(51, "Cancel"), o(), e(52, "button", 26), O("click", function() {
        return t.confirmResume();
      }), m(53, "i", 27), r(54, " Resume SLA "), o()()()), a & 2 && (i(10), p("ID: ", (t.slaInstance == null ? null : t.slaInstance.entityId) || "", ""), i(2), C(t.canPause() ? 12 : -1), i(), C(t.canResume() ? 13 : -1), i(), C(t.error && !t.loading ? 14 : -1), i(), C(t.loading && !t.slaInstance ? 15 : -1), i(), C(t.slaInstance && !t.error ? 16 : -1), i(), w("visible", t.showPauseDialog), P("title", "Pause SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false), i(5), _(t.slaInstance == null ? null : t.slaInstance.entityId), i(2), p("Please provide a reason for pausing this SLA (minimum ", t.MIN_REASON_LENGTH, " characters):"), i(), w("ngModel", t.actionReason), P("rows", 4)("maxLength", t.MAX_REASON_LENGTH), i(2), C(t.reasonError ? 27 : -1), i(2), B(" ", t.actionReason.length, " / ", t.MAX_REASON_LENGTH, " characters "), i(4), P("disabled", !t.actionReason || t.actionReason.length < t.MIN_REASON_LENGTH), i(3), w("visible", t.showResumeDialog), P("title", "Resume SLA Instance")("size", "medium")("showFooter", true)("showDefaultFooter", false), i(5), _(t.slaInstance == null ? null : t.slaInstance.entityId), i(2), p("Please provide a reason for resuming this SLA (minimum ", t.MIN_REASON_LENGTH, " characters):"), i(), w("ngModel", t.actionReason), P("rows", 4)("maxLength", t.MAX_REASON_LENGTH), i(2), C(t.reasonError ? 46 : -1), i(2), B(" ", t.actionReason.length, " / ", t.MAX_REASON_LENGTH, " characters "), i(4), P("disabled", !t.actionReason || t.actionReason.length < t.MIN_REASON_LENGTH));
    }, dependencies: [en, Q, tn, Z, nn, rn, on, an, cn, Cn, mn, _n], styles: ['.sla-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1400px;margin:0 auto}.sla-detail-container[_ngcontent-%COMP%]   .data-table-container[_ngcontent-%COMP%]{background:#fff;border-radius:12px;box-shadow:0 1px 3px #0000001a;border:1px solid #e2e8f0}.sla-detail-container[_ngcontent-%COMP%]   .back-btn-custom[_ngcontent-%COMP%]{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;transition:all .2s}.sla-detail-container[_ngcontent-%COMP%]   .back-btn-custom[_ngcontent-%COMP%]:hover{background:#f1f5f9;color:var(--primary-color, #3b82f6);border-color:var(--primary-color, #3b82f6)}.sla-detail-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:700;color:#1e293b}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 380px;gap:var(--spacing-lg, 1.5rem);align-items:start}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .main-column[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--spacing-lg, 1.5rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-list[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-list[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--spacing-md, 1rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);background:var(--surface-section, #f8fafc);border-radius:var(--border-radius, 6px);border-left:4px solid var(--primary-color, #3b82f6);transition:all .2s ease}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]:hover, .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]:hover, .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]:hover{background:var(--surface-hover, #f1f5f9)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item.active[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item.active[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item.active[_ngcontent-%COMP%]{border-left-color:var(--success-color, #10b981);background:#f0fdf4}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem;flex-wrap:wrap;gap:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignee-info[_ngcontent-%COMP%]   .assignee-name[_ngcontent-%COMP%]{font-weight:600;color:var(--text-color, #1f2937)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-type[_ngcontent-%COMP%]{font-weight:600;color:var(--text-color, #1f2937);margin-left:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .assignment-date[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .pause-time[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   .escalation-time[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-color-secondary, #6b7280)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assignment-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6);font-size:1.125rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .assignment-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .pause-history-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .assigned-by[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .unassigned-at[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-description[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .pause-user[_ngcontent-%COMP%], .sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .side-column[_ngcontent-%COMP%]   .escalation-item[_ngcontent-%COMP%]   .escalation-description[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--spacing-md, 1rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:1rem;background:#f8fafc;border-radius:8px;border:1px solid #f1f5f9}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item.full-width[_ngcontent-%COMP%]{grid-column:1/-1;background:transparent;border:none;padding:0}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--text-color-secondary, #6b7280);text-transform:uppercase;letter-spacing:.5px}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{font-size:1.125rem;color:#1e293b;font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%]{padding:.5rem 1rem;border-radius:20px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;min-width:90px;justify-content:center}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.badge-pill[_ngcontent-%COMP%]{border-radius:50rem}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-green[_ngcontent-%COMP%]{background-color:#f0fdf4!important;color:#16a34a!important;border:1px solid #dcfce7!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-red[_ngcontent-%COMP%]{background-color:#fef2f2!important;color:#dc2626!important;border:1px solid #fee2e2!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-yellow[_ngcontent-%COMP%]{background-color:#fffbeb!important;color:#d97706!important;border:1px solid #fef3c7!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .badge.btn-blue[_ngcontent-%COMP%]{background-color:#eff6ff!important;color:#1a73e8!important;border:1px solid #dbeafe!important}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .text-danger[_ngcontent-%COMP%]{color:var(--danger-color, #ef4444);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .text-warning[_ngcontent-%COMP%]{color:var(--warning-color, #f59e0b);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]{width:100%;margin-top:var(--spacing-xs, .25rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]{height:1.5rem;background-color:var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);overflow:hidden;position:relative}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{height:100%;transition:width .3s ease;border-radius:var(--border-radius, 6px)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-success[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#10b981,#34d399);box-shadow:0 0 10px #10b9814d}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-warning[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#f59e0b,#fbbf24);box-shadow:0 0 10px #f59e0b4d}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]   .overview-grid[_ngcontent-%COMP%]   .overview-item[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-bar.progress-danger[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%]{background:linear-gradient(90deg,#ef4444,#f87171);box-shadow:0 0 10px #ef44444d}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]{position:relative;padding:1rem 0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]:before{content:"";position:absolute;top:0;bottom:0;left:15px;width:2px;background:#e2e8f0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]{position:relative;margin-bottom:1.5rem;padding-left:45px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]:last-child{margin-bottom:0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-marker[_ngcontent-%COMP%]{position:absolute;left:0;top:5px;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.875rem;z-index:2;box-shadow:0 0 0 4px #fff}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]{padding:1.25rem;background:#ffffffb3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.8);border-left-width:6px;border-radius:16px;box-shadow:0 8px 32px #1f268712;position:relative;transition:all .3s cubic-bezier(.4,0,.2,1)}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]:hover{background:#ffffffe6;box-shadow:0 12px 40px #1f268726}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]   .event-type[_ngcontent-%COMP%]{font-weight:700;font-size:.9375rem;color:#2d3748;text-transform:uppercase;letter-spacing:.5px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-header[_ngcontent-%COMP%]   .event-time[_ngcontent-%COMP%]{font-size:.8125rem;color:#718096}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-description[_ngcontent-%COMP%]{font-size:.9375rem;color:#4a5568;line-height:1.5}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-user[_ngcontent-%COMP%]{margin-top:.75rem;padding-top:.75rem;border-top:1px dashed #e2e8f0;font-size:.8125rem;color:#718096;display:flex;align-items:center}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   .event-card[_ngcontent-%COMP%]   .event-user[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#2d3748;margin-left:4px}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:var(--spacing-md, 1rem);color:var(--text-color, #374151);line-height:1.6}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--primary-color, #3b82f6);font-weight:600}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]{width:100%;padding:.5rem;border:1px solid var(--surface-border, #e5e7eb);border-radius:var(--border-radius, 6px);font-family:inherit;font-size:.9375rem;color:var(--text-color, #1f2937);background:var(--surface-ground, #f9fafb);resize:vertical;margin-bottom:.5rem;transition:border-color .2s ease}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--primary-color, #3b82f6);box-shadow:0 0 0 2px #3b82f61a}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .modal-textarea[_ngcontent-%COMP%]::placeholder{color:var(--text-color-secondary, #9ca3af)}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%]{display:block;color:var(--danger-color, #ef4444);font-size:.875rem;margin-top:.25rem}.sla-detail-container[_ngcontent-%COMP%]   .dialog-content[_ngcontent-%COMP%]   .char-count[_ngcontent-%COMP%]{text-align:right;font-size:.875rem;color:var(--text-color-secondary, #6b7280);margin-top:.25rem}@media (max-width: 1200px){.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}@media (max-width: 768px){.sla-detail-container[_ngcontent-%COMP%]{padding:var(--spacing-sm, .5rem)}.sla-detail-container[_ngcontent-%COMP%]   .content-grid[_ngcontent-%COMP%]{gap:1rem}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]{padding-left:0}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]{gap:.5rem;padding-left:35px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]:before{left:14px}.sla-detail-container[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-marker[_ngcontent-%COMP%]{width:28px;height:28px;left:0}}.escalation-critical[_ngcontent-%COMP%]{border-left-color:var(--danger-color, #ef4444)!important}'], changeDetection: 0 });
  }
  return c;
})();
export { rt as SlaDetailComponent };
