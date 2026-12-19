import { a as Ue } from "./chunk-7KTTM6QC.js";
import { a as Le } from "./chunk-SYK3KPMT.js";
import { A as te, Ib as ve, O as he, P as we, Xa as ze, Za as $e, ec as Ye, fc as j, gc as w, ic as ne, jc as O, kc as je, lc as xe, x as Ce, ya as Qe } from "./chunk-5S4GQOVQ.js";
import { g as Fe, i as We } from "./chunk-TUP6XBKB.js";
import { A as Re, E as _e, c as me, h as ue, m as ge, o as De, z as Ve } from "./chunk-DHALEJER.js";
import { $b as y, Bc as Te, Dc as se, Ec as de, Ed as Ae, Fa as m, Fc as ce, Fd as Ie, Ga as u, Gc as pe, Gd as ee, Ha as F, Jb as S, Kc as Q, Lc as fe, Ma as be, Mb as V, Nb as _, Nc as Ee, Ob as U, Pb as R, Ra as W, Rb as ae, Rd as K, Sa as L, Ub as P, Vb as le, Wb as Se, Xb as J, Yb as H, Zb as s, _b as l, ac as z, bc as $, dc as k, gc as C, ic as c, la as ie, nb as re, nc as ke, od as I, pc as Oe, qb as d, qc as Pe, qd as Ne, ra as A, rc as Me, va as G, wc as g, xc as Y, yc as D, zb as b } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as h, b as v, h as He } from "./chunk-UD2GZIDF.js";
var B = He(Qe(), 1);
var Ke = ["canvas"], Ze = (i, f) => ({ x: i, y: f });
function et(i, f) {
  if (i & 1 && (F(), s(0, "text", 23), g(1), l()), i & 2) {
    let e = f.ngIf, t = c().ngIf, n = c().$implicit, o = c().$implicit, r = c();
    R("label-true", n.type === "TRUE")("label-false", n.type === "FALSE"), V("x", r.getConnectionMidpoint(o, t).x)("y", r.getConnectionMidpoint(o, t).y - 12), d(), D(" ", e, " ");
  }
}
function tt(i, f) {
  if (i & 1) {
    let e = k();
    F(), z(0), s(1, "path", 20), C("click", function(n) {
      m(e);
      let o = c().$implicit, r = c().$implicit, a = c();
      return u(a.onConnectionClick(r.id, o.targetId, n));
    }), l(), y(2, "path", 21), S(3, et, 2, 7, "text", 22), $();
  }
  if (i & 2) {
    let e, t = f.ngIf, n = c().$implicit, o = c().$implicit, r = c();
    d(), V("d", r.getConnectionPath(o, t)), d(), R("selected", ((e = r.selectedConnection()) == null ? null : e.sourceId) === o.id && ((e = r.selectedConnection()) == null ? null : e.targetId) === n.targetId)("connection-true", n.type === "TRUE")("connection-false", n.type === "FALSE"), V("d", r.getConnectionPath(o, t)), d(), _("ngIf", r.getConnectionLabel(o.type, n));
  }
}
function nt(i, f) {
  if (i & 1 && (F(), z(0), S(1, tt, 4, 9, "ng-container", 19), $()), i & 2) {
    let e = f.$implicit, t = c(2);
    d(), _("ngIf", t.getTargetNode(e.targetId));
  }
}
function ot(i, f) {
  if (i & 1 && (F(), z(0), S(1, nt, 2, 1, "ng-container", 16), $()), i & 2) {
    let e = f.$implicit;
    d(), _("ngForOf", e.connections);
  }
}
function it(i, f) {
  if (i & 1 && (F(), y(0, "path", 24)), i & 2) {
    let e = c();
    V("d", e.getConnectionPath(e.connectionSource(), Ee(1, Ze, e.connectionEndX(), e.connectionEndY())));
  }
}
function rt(i, f) {
  i & 1 && (s(0, "div", 35), y(1, "i", 36), g(2, " Invalid "), l());
}
function at(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "button", 37), C("click", function(n) {
      m(e);
      let o = c().$implicit, r = c();
      return u(r.deleteNode(o.id, n));
    }), y(1, "i", 38), l();
  }
}
function lt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 39), C("mouseup", function(n) {
      m(e);
      let o = c().$implicit, r = c();
      return u(r.completeConnection(o, n));
    }), l();
  }
}
function st(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 25), C("click", function(n) {
      let o = m(e).$implicit, r = c();
      return u(r.onNodeClick(o, n));
    })("mousedown", function(n) {
      let o = m(e).$implicit, r = c();
      return u(r.onNodeMouseDown(o, n));
    }), s(1, "div", 26), y(2, "i"), s(3, "span"), g(4), l()(), s(5, "div", 27)(6, "div", 28), g(7), l(), S(8, rt, 3, 0, "div", 29), l(), s(9, "div", 30)(10, "button", 31), C("mousedown", function(n) {
      let o = m(e).$implicit, r = c();
      return u(r.startConnection(o, n));
    }), y(11, "i", 32), l(), S(12, at, 2, 0, "button", 33), l(), S(13, lt, 1, 0, "div", 34), l();
  }
  if (i & 2) {
    let e, t, n, o, r, a, p = f.$implicit, x = c();
    U("left", p.position.x, "px")("top", p.position.y, "px")("border-color", (e = x.getNodeTemplate(p.type)) == null ? null : e.color), R("selected", x.selectedNodeId() === p.id)("dragging", ((t = x.draggedNode()) == null ? null : t.id) === p.id), V("data-type", p.type), d(), U("background", (n = x.getNodeTemplate(p.type)) == null ? null : n.color), d(), ae((o = x.getNodeTemplate(p.type)) == null ? null : o.icon), d(2), Y(p.name), d(3), Y((r = x.getNodeTemplate(p.type)) == null ? null : r.label), d(), _("ngIf", !p.isValid), d(4), _("ngIf", p.type !== "START" && p.type !== "END"), d(), _("ngIf", x.isConnecting() && ((a = x.connectionSource()) == null ? null : a.id) !== p.id);
  }
}
function dt(i, f) {
  if (i & 1) {
    let e = k();
    z(0), s(1, "div", 40), C("click", function(n) {
      m(e);
      let o = c(2).ngIf, r = c();
      return u(r.deleteConnection(o.sourceId, o.targetId, n));
    }), y(2, "i", 38), l(), $();
  }
  if (i & 2) {
    let e = f.ngIf, t = c().ngIf, n = c(2);
    d(), U("left", n.getConnectionMidpoint(e, t).x, "px")("top", n.getConnectionMidpoint(e, t).y, "px");
  }
}
function ct(i, f) {
  if (i & 1 && (z(0), S(1, dt, 3, 4, "ng-container", 19), $()), i & 2) {
    let e = c().ngIf, t = c();
    d(), _("ngIf", t.getTargetNode(e.sourceId));
  }
}
function pt(i, f) {
  if (i & 1 && (z(0), S(1, ct, 2, 1, "ng-container", 19), $()), i & 2) {
    let e = f.ngIf, t = c();
    d(), _("ngIf", t.getTargetNode(e.targetId));
  }
}
var ft = (i, f) => f.type;
function mt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 4), C("click", function() {
      let n = m(e).$implicit, o = c();
      return u(o.addNode(n));
    }), s(1, "div", 5), y(2, "i"), l(), s(3, "div", 6)(4, "div", 7), g(5), l(), s(6, "div", 8), g(7), l()()();
  }
  if (i & 2) {
    let e = f.$implicit;
    U("border-left-color", e.color), _("title", e.description), V("data-node-type", e.type), d(), U("color", e.color), d(), ae(e.icon), d(3), Y(e.label), d(2), Y(e.description);
  }
}
var Be = () => [];
function ut(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 8)(1, "app-expression-builder", 9), C("conditionsChange", function(n) {
      m(e);
      let o = c();
      return u(o.updateConditions(n));
    })("logicalOperatorChange", function(n) {
      m(e);
      let o = c();
      return u(o.updateLogicalOperator(n));
    }), l()();
  }
  if (i & 2) {
    let e = c();
    d(), _("conditions", e.node().config.conditions || fe(3, Be))("logicalOperator", e.getLogicalOperator())("entityType", e.entityType());
  }
}
function gt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "label"), g(2, "Assign To (User or Role)"), l(), s(3, "app-input", 10), C("optionSelected", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("assignTo", n));
    }), l()();
  }
  if (i & 2) {
    let e, t = c(2);
    d(3), _("dropdownData", t.assignmentTargets())("ngModel", ((e = t.node().config.action) == null || e.params == null ? null : e.params.assignTo) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select a user or role")("filterDropdown", true)("readOnlyInput", t.isReadOnly());
  }
}
function _t(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "label"), g(2, "Notification Subject"), l(), s(3, "input", 12), C("ngModelChange", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("subject", n));
    }), l()(), s(4, "div", 5)(5, "label"), g(6, "Notification Message"), l(), s(7, "textarea", 13), C("ngModelChange", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("message", n));
    }), l()(), s(8, "div", 5)(9, "label"), g(10, "Recipient (User or Role)"), l(), s(11, "app-input", 10), C("optionSelected", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("recipientId", n));
    }), l()(), s(12, "div", 5)(13, "label"), g(14, "Notification Channel"), l(), s(15, "app-input", 14), C("optionSelected", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("channel", n));
    }), l()(), s(16, "div", 5)(17, "label"), g(18, "Action Link"), l(), s(19, "input", 15), C("ngModelChange", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("actionUrl", n));
    }), l(), s(20, "small", 16), g(21), l()();
  }
  if (i & 2) {
    let e, t, n, o, r, a = c(2);
    d(3), _("ngModel", ((e = a.node().config.action) == null || e.params == null ? null : e.params.subject) || "")("disabled", a.isReadOnly()), d(4), _("ngModel", ((t = a.node().config.action) == null || t.params == null ? null : t.params.message) || "")("disabled", a.isReadOnly()), d(4), _("dropdownData", a.notificationRecipients())("ngModel", ((n = a.node().config.action) == null || n.params == null ? null : n.params.recipientId) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select a user or role")("filterDropdown", true)("readOnlyInput", a.isReadOnly()), d(4), _("dropdownData", a.notificationChannelOptions)("ngModel", ((o = a.node().config.action) == null || o.params == null ? null : o.params.channel) || "IN_APP")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select Channel")("readOnlyInput", a.isReadOnly()), d(4), ke("placeholder", "/main/workflow/approvals/", "{{", "entityId", "}}", ""), _("ngModel", ((r = a.node().config.action) == null || r.params == null ? null : r.params.actionUrl) || "")("disabled", a.isReadOnly()), d(2), Te(" Supports placeholders such as ", "{{", "entityId", "}}", " and ", "{{", "contextData.businessRequestId", "}}", ". Used by in-app and email notifications. ");
  }
}
function Ct(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "label"), g(2, "Escalation Level"), l(), s(3, "input", 17), C("ngModelChange", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("escalationLevel", n));
    }), l()();
  }
  if (i & 2) {
    let e, t = c(2);
    d(3), _("ngModel", ((e = t.node().config.action) == null || e.params == null ? null : e.params.escalationLevel) || 1)("disabled", t.isReadOnly());
  }
}
function ht(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "label"), g(2, "Reason / Comments"), l(), s(3, "textarea", 18), C("ngModelChange", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParam("reason", n));
    }), l()();
  }
  if (i & 2) {
    let e, t = c(2);
    d(3), _("ngModel", ((e = t.node().config.action) == null || e.params == null ? null : e.params.reason) || "")("disabled", t.isReadOnly());
  }
}
function wt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "button", 22), C("click", function() {
      m(e);
      let n = c(3);
      return u(n.addFieldUpdate());
    }), y(1, "i", 23), l();
  }
}
function vt(i, f) {
  i & 1 && (s(0, "p", 16), g(1, "No fields selected for update"), l());
}
function xt(i, f) {
  if (i & 1) {
    let e = k();
    pe(0), s(1, "app-input", 26), C("optionSelected", function(n) {
      m(e);
      let o = c(2).$implicit, r = c(3);
      return u(r.updateActionParam(o.field, n));
    }), l();
  }
  if (i & 2) {
    let e = c(2).$implicit, t = c(3), n = t.getFieldOptions(e.field);
    d(), _("dropdownData", n || fe(8, Be))("ngModel", e.value)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Value")("inputPlaceholder", "Select Value")("filterDropdown", true)("readOnlyInput", t.isReadOnly());
  }
}
function yt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "app-input", 32), C("ngModelChange", function(n) {
      m(e);
      let o = c(2).$implicit, r = c(3);
      return u(r.updateActionParam(o.field, n));
    }), l();
  }
  if (i & 2) {
    let e = c(2).$implicit, t = c(3);
    _("inputLabel", "Value")("ngModel", e.value)("inputPlaceholder", "Value")("readOnlyInput", t.isReadOnly());
  }
}
function bt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "button", 33), C("click", function() {
      m(e);
      let n = c(2).$implicit, o = c(3);
      return u(o.removeFieldUpdate(n.field));
    }), y(1, "i", 34), l();
  }
}
function St(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 24)(1, "div", 25)(2, "app-input", 26), C("optionSelected", function(n) {
      m(e);
      let o = c().$implicit, r = c(3);
      return u(r.changeFieldUpdateKey(o.field, n));
    }), l()(), s(3, "div", 27), pe(4), S(5, xt, 2, 9, "app-input", 28)(6, yt, 1, 4, "app-input", 29), l(), s(7, "div", 30), S(8, bt, 2, 0, "button", 31), l()();
  }
  if (i & 2) {
    let e, t = c().$implicit, n = c(3);
    d(), _("tooltip", t.field && ((e = n.getFieldMetadata(t.field)) == null ? null : e.label) !== "Case ID" ? (e = n.getFieldMetadata(t.field)) == null ? null : e.label : ""), d(), _("dropdownData", n.actionFields())("ngModel", t.field)("dropdownOptionValue", "label")("dropdownOptionId", "key")("inputLabel", "Field")("inputPlaceholder", "Select Field")("filterDropdown", true)("readOnlyInput", n.isReadOnly()), d(), _("tooltip", n.getFieldValueLabel(t.field, t.value));
    let o = n.getFieldMetadata(t.field);
    d(2), P(o != null && o.lookupCategory ? 5 : 6), d(3), _("ngIf", !n.isReadOnly());
  }
}
function kt(i, f) {
  if (i & 1 && S(0, St, 9, 12, "div", 24), i & 2) {
    let e = f.$implicit;
    P(e.field !== "reason" && e.field !== "target" ? 0 : -1);
  }
}
function Ot(i, f) {
  if (i & 1 && (s(0, "div", 11)(1, "div", 19)(2, "label"), g(3, "Field Updates"), l(), S(4, wt, 2, 0, "button", 20), l(), S(5, vt, 2, 0, "p", 16), s(6, "div", 21), J(7, kt, 1, 1, null, null, le), l()()), i & 2) {
    let e = c(2);
    d(4), _("ngIf", !e.isReadOnly()), d(), P(e.getFieldUpdates().length === 0 ? 5 : -1), d(2), H(e.getFieldUpdates());
  }
}
function Pt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "label"), g(2, "Additional Parameters (JSON)"), l(), s(3, "textarea", 35), C("input", function(n) {
      m(e);
      let o = c(2);
      return u(o.updateActionParamsJson(n.target.value));
    }), l(), s(4, "small", 36), g(5, "Enter additional parameters as JSON"), l()();
  }
  if (i & 2) {
    let e = c(2);
    d(3), _("value", e.getActionParamsJson());
  }
}
function Mt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 8)(1, "h4"), g(2, "Action Configuration"), l(), s(3, "div", 5)(4, "label"), g(5, "Action Type"), l(), s(6, "app-input", 10), C("optionSelected", function(n) {
      m(e);
      let o = c();
      return u(o.updateActionType(n));
    }), l()(), S(7, gt, 4, 7, "div", 5)(8, _t, 22, 26)(9, Ct, 4, 2, "div", 5)(10, ht, 4, 2, "div", 5)(11, Ot, 9, 2, "div", 11)(12, Pt, 6, 1, "div", 5), l();
  }
  if (i & 2) {
    let e, t, n, o, r, a, p = c();
    d(6), _("dropdownData", p.actionOptions())("ngModel", ((e = p.node().config.action) == null ? null : e.type) || "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Select Action Type")("filterDropdown", true)("readOnlyInput", p.isReadOnly()), d(), P(((t = p.node().config.action) == null ? null : t.type) === p.ActionType.ASSIGN_CASE || ((t = p.node().config.action) == null ? null : t.type) === p.ActionType.ASSIGN_INQUIRY || ((t = p.node().config.action) == null ? null : t.type) === p.ActionType.ASSIGN_TASK || ((t = p.node().config.action) == null ? null : t.type) === p.ActionType.ASSIGN_ALERT ? 7 : -1), d(), P(((n = p.node().config.action) == null ? null : n.type) === p.ActionType.SEND_NOTIFICATION ? 8 : -1), d(), P(((o = p.node().config.action) == null ? null : o.type) === p.ActionType.ESCALATE_CASE ? 9 : -1), d(), P(((r = p.node().config.action) == null ? null : r.type) !== p.ActionType.UPDATE_CASE && ((r = p.node().config.action) == null ? null : r.type) !== p.ActionType.SEND_NOTIFICATION ? 10 : -1), d(), P(((a = p.node().config.action) == null ? null : a.type) === p.ActionType.UPDATE_CASE || ((a = p.node().config.action) == null ? null : a.type) === p.ActionType.UPDATE_INQUIRY || ((a = p.node().config.action) == null ? null : a.type) === p.ActionType.UPDATE_TASK || ((a = p.node().config.action) == null ? null : a.type) === p.ActionType.UPDATE_ALERT ? 11 : 12);
  }
}
function Tt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "button", 41), C("click", function() {
      m(e);
      let n = c().$index, o = c(3);
      return u(o.removeApprover(n));
    }), y(1, "i", 3), l();
  }
}
function Et(i, f) {
  if (i & 1 && (s(0, "div", 39)(1, "span"), g(2), l(), S(3, Tt, 2, 0, "button", 40), l()), i & 2) {
    let e = f.$implicit, t = c(3);
    d(2), Y(t.getApproverLabel(e)), d(), _("ngIf", !t.isReadOnly());
  }
}
function Nt(i, f) {
  if (i & 1 && (s(0, "div", 37), J(1, Et, 4, 2, "div", 39, le), l()), i & 2) {
    let e = c(2);
    d(), H(e.node().config.approvers);
  }
}
function At(i, f) {
  i & 1 && (s(0, "p", 16), g(1, "No approvers added yet"), l());
}
function It(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 8)(1, "h4"), g(2, "Approval Configuration"), l(), s(3, "div", 5)(4, "label"), g(5, "Approvers"), l(), S(6, Nt, 3, 0, "div", 37)(7, At, 2, 0, "p", 16), s(8, "div", 38)(9, "app-input", 10), C("optionSelected", function(n) {
      m(e);
      let o = c();
      return u(o.addApprover(n));
    }), l()()()();
  }
  if (i & 2) {
    let e = c();
    d(6), P(e.node().config.approvers && e.node().config.approvers.length > 0 ? 6 : 7), d(3), _("dropdownData", e.assignmentTargets())("ngModel", "")("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Add Approver")("filterDropdown", true)("readOnlyInput", e.isReadOnly());
  }
}
function Dt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 8)(1, "h4"), g(2, "Wait Configuration"), l(), s(3, "div", 5)(4, "label"), g(5, "Timeout (seconds)"), l(), s(6, "input", 42), C("ngModelChange", function(n) {
      m(e);
      let o = c();
      return u(o.updateTimeout(+n));
    }), l(), s(7, "small", 16), g(8), l()()();
  }
  if (i & 2) {
    let e = c();
    d(6), _("ngModel", e.node().config.timeout || 3600)("disabled", e.isReadOnly()), d(2), D(" Current: ", (e.node().config.timeout || 3600) / 60, " minutes ");
  }
}
function Vt(i, f) {
  if (i & 1 && (s(0, "div", 8)(1, "div", 43), y(2, "i", 44), s(3, "span"), g(4), l()()()), i & 2) {
    let e = c();
    d(4), D("", e.node().type === e.StepType.START ? "Start" : "End", " nodes have no additional configuration");
  }
}
function Rt(i, f) {
  i & 1 && (s(0, "div", 8)(1, "h4"), g(2, "Parallel Execution"), l(), s(3, "div", 43), y(4, "i", 44), s(5, "span"), g(6, "Connect multiple nodes to execute them in parallel"), l()()());
}
function Ft(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 5)(1, "input", 28), ce("ngModelChange", function(n) {
      m(e);
      let o = c();
      return de(o.workflow().workflowName, n) || (o.workflow().workflowName = n), u(n);
    }), C("ngModelChange", function(n) {
      m(e);
      let o = c();
      return u(o.updateWorkflowMetadata(n, o.workflow().workflowDescription || ""));
    }), l(), s(2, "input", 29), ce("ngModelChange", function(n) {
      m(e);
      let o = c();
      return de(o.workflow().workflowDescription, n) || (o.workflow().workflowDescription = n), u(n);
    }), C("ngModelChange", function(n) {
      m(e);
      let o = c();
      return u(o.updateWorkflowMetadata(o.workflow().workflowName, n));
    }), l(), s(3, "app-input", 30), C("optionSelected", function(n) {
      m(e);
      let o = c();
      return u(o.updateWorkflowEntityType(n));
    }), l(), s(4, "app-input", 31), C("optionSelected", function(n) {
      m(e);
      let o = c();
      return u(o.updateWorkflowStatus(n));
    }), l()();
  }
  if (i & 2) {
    let e, t, n, o, r = c();
    d(), se("ngModel", r.workflow().workflowName), _("tooltip", ((e = r.workflow()) == null ? null : e.workflowName) || "")("disabled", r.isReadOnly()), d(), se("ngModel", r.workflow().workflowDescription), _("tooltip", ((t = r.workflow()) == null ? null : t.workflowDescription) || "")("disabled", r.isReadOnly()), d(), _("dropdownData", r.availableEntityTypeOptions())("ngModel", ((n = r.workflow()) == null ? null : n.entityType) || "")("readOnlyInput", r.isReadOnly())("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Entity Type")("filterDropdown", true), d(), _("dropdownData", r.workflowStatusOptions)("ngModel", ((o = r.workflow()) == null ? null : o.workflowStatus) || "")("readOnlyInput", r.isReadOnly())("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputPlaceholder", "Status");
  }
}
function Wt(i, f) {
  i & 1 && (s(0, "span", 11), y(1, "i", 32), g(2, " Unsaved changes"), l());
}
function Lt(i, f) {
  if (i & 1 && (s(0, "div", 12), y(1, "i", 33), g(2), l()), i & 2) {
    let e = c();
    d(2), D(" ", e.error(), " ");
  }
}
function Ut(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "li", 37), C("click", function() {
      let n = m(e).$implicit, o = c(3);
      return u(o.focusValidationError(n));
    }), g(1), l();
  }
  if (i & 2) {
    let e = f.$implicit;
    R("focusable", e.startsWith("Step ")), d(), D(" ", e, " ");
  }
}
function zt(i, f) {
  if (i & 1 && (s(0, "ul"), J(1, Ut, 2, 3, "li", 36, Se), l()), i & 2) {
    let e = c(2);
    d(), H(e.validationErrors());
  }
}
function $t(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 13)(1, "button", 34), C("click", function() {
      m(e);
      let n = c();
      return u(n.toggleValidationDetails());
    }), s(2, "span"), y(3, "i", 35), g(4), l(), y(5, "i", 21), l(), S(6, zt, 3, 0, "ul"), l();
  }
  if (i & 2) {
    let e = c();
    d(4), D(" ", e.validationErrors().length, " item(s) need attention"), d(), _("ngClass", e.showValidationDetails() ? "pi-chevron-up" : "pi-chevron-down"), d(), P(e.showValidationDetails() ? 6 : -1);
  }
}
function Yt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "div", 38)(1, "app-node-palette", 39), C("nodeAdded", function(n) {
      m(e);
      let o = c();
      return u(o.onNodeAdded(n));
    }), l()();
  }
}
function jt(i, f) {
  i & 1 && (s(0, "div", 17), y(1, "i", 40), s(2, "p"), g(3, "Loading workflow..."), l()());
}
function Bt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "app-workflow-canvas", 41), C("nodeSelected", function(n) {
      m(e);
      let o = c();
      return u(o.onNodeSelected(n));
    })("nodeDeleted", function(n) {
      m(e);
      let o = c();
      return u(o.onNodeDeleted(n));
    })("nodesUpdated", function(n) {
      m(e);
      let o = c();
      return u(o.onNodesUpdated(n));
    }), l();
  }
  if (i & 2) {
    let e, t = c();
    _("nodes", t.canvasNodes())("selectedNodeId", ((e = t.selectedNode()) == null ? null : e.id) || null)("isReadOnly", t.isReadOnly());
  }
}
function Xt(i, f) {
  if (i & 1) {
    let e = k();
    s(0, "app-node-config-panel", 44), C("nodeUpdated", function(n) {
      m(e);
      let o = c(2);
      return u(o.onNodeUpdated(n));
    })("closed", function() {
      m(e);
      let n = c(2);
      return u(n.closeConfigPanel());
    }), l();
  }
  if (i & 2) {
    let e, t = c(2);
    _("node", t.selectedNode())("entityType", ((e = t.workflow()) == null ? null : e.entityType) || "CASE")("isReadOnly", t.isReadOnly());
  }
}
function qt(i, f) {
  i & 1 && (s(0, "div", 43), y(1, "i", 45), s(2, "p"), g(3, "Select a node to configure"), l()());
}
function Gt(i, f) {
  if (i & 1 && (s(0, "div", 22), S(1, Xt, 1, 3, "app-node-config-panel", 42)(2, qt, 4, 0, "div", 43), l()), i & 2) {
    let e = c();
    d(), P(e.selectedNode() ? 1 : 2);
  }
}
function Jt(i, f) {
  if (i & 1 && (s(0, "span", 25)(1, "span", 46), g(2), l()()), i & 2) {
    let e = c();
    d(), _("ngClass", e.getStatusBadgeClass(e.workflow().workflowStatus)), d(), D(" ", e.workflow().workflowStatus, " ");
  }
}
var Ht = (() => {
  class i {
    validateWorkflow(e) {
      let t = [];
      if ((!e.workflowName || e.workflowName.trim().length === 0) && t.push("Workflow name is required"), !e.steps || e.steps.length === 0) t.push("Workflow must have at least one step");
      else {
        e.steps.forEach((a, p) => {
          this.validateStep(a).forEach((T) => t.push(`Step ${p + 1} (${a.name}): ${T}`));
        }), e.steps.some((a) => a.type === w.START) || t.push("Workflow must have a START node"), e.steps.some((a) => a.type === w.END) || t.push("Workflow must have at least one END node");
        let r = this.findOrphanedNodes(e.steps);
        r.length > 0 && t.push(`Orphaned nodes found: ${r.map((a) => a.name).join(", ")}`), this.hasCircularReference(e.steps) && t.push("Circular reference detected in workflow");
      }
      return { isValid: t.length === 0, errors: t };
    }
    validateStep(e) {
      let t = [];
      switch ((!e.name || e.name.trim().length === 0) && t.push("Step name is required"), e.type || t.push("Step type is required"), e.type) {
        case w.CONDITION:
        case w.DECISION:
          (!e.config?.conditions || e.config.conditions.length === 0) && t.push("Conditions are required");
          break;
        case w.ACTION:
          if (!e.config?.action) t.push("Action configuration is required");
          else if (!e.config.action.type) t.push("Action type is required");
          else {
            let n = e.config.action.params || {};
            e.config.action.type === "SEND_NOTIFICATION" && (n.recipientId || t.push("Notification recipient is required"), !n.message && !n.notificationTemplateId && t.push("Notification message or template is required"), n.channel || t.push("Notification channel is required")), String(e.config.action.type).startsWith("ASSIGN_") && !n.assignTo && t.push("Assignment target is required");
          }
          break;
        case w.APPROVAL:
          (!e.config?.approvers || e.config.approvers.length === 0) && t.push("At least one approver is required");
          break;
        case w.WAIT:
          (!e.config?.timeout || e.config.timeout <= 0) && t.push("Valid timeout is required");
          break;
      }
      return t;
    }
    findOrphanedNodes(e) {
      let t = e.find((r) => r.type === w.START);
      if (!t) return [];
      let n = /* @__PURE__ */ new Set(), o = [t.id];
      for (; o.length > 0; ) {
        let r = o.shift();
        if (n.has(r)) continue;
        n.add(r);
        let a = e.find((p) => p.id === r);
        a && (a.next && o.push(a.next), a.onTrue && o.push(a.onTrue), a.onFalse && o.push(a.onFalse), a.nextSteps && a.nextSteps.forEach((p) => o.push(p)));
      }
      return e.filter((r) => !n.has(r.id) && r.type !== w.START);
    }
    hasCircularReference(e) {
      let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), o = (a) => {
        if (n.has(a)) return true;
        if (t.has(a)) return false;
        t.add(a), n.add(a);
        let p = e.find((T) => T.id === a);
        if (!p) return false;
        let x = [p.next, p.onTrue, p.onFalse, ...p.nextSteps || []].filter(Boolean);
        for (let T of x) if (o(T)) return true;
        return n.delete(a), false;
      }, r = e.find((a) => a.type === w.START);
      return r ? o(r.id) : false;
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275prov = ie({ token: i, factory: i.\u0275fac, providedIn: "root" });
  }
  return i;
})(), Z = (function(i) {
  return i.DEFAULT = "DEFAULT", i.TRUE = "TRUE", i.FALSE = "FALSE", i.PARALLEL = "PARALLEL", i;
})(Z || {}), ye = [{ type: w.START, icon: "pi pi-play", label: "Start", description: "Workflow entry point", color: "#4CAF50", defaultConfig: {} }, { type: w.END, icon: "pi pi-stop", label: "End", description: "Workflow completion", color: "#F44336", defaultConfig: {} }, { type: w.CONDITION, icon: "pi pi-question", label: "Condition", description: "Evaluate conditions", color: "#FF9800", defaultConfig: { conditions: [], logicalOperator: ne.AND } }, { type: w.ACTION, icon: "pi pi-cog", label: "Action", description: "Execute an action", color: "#2196F3", defaultConfig: { action: { type: O.ASSIGN_CASE, params: {} } } }, { type: w.DECISION, icon: "pi pi-directions", label: "Decision", description: "Branch based on condition", color: "#9C27B0", defaultConfig: { conditions: [], logicalOperator: ne.AND } }, { type: w.APPROVAL, icon: "pi pi-check-circle", label: "Approval", description: "Request human approval", color: "#00BCD4", defaultConfig: { approvers: [] } }, { type: w.PARALLEL, icon: "pi pi-clone", label: "Parallel", description: "Execute multiple paths", color: "#607D8B", defaultConfig: {} }, { type: w.WAIT, icon: "pi pi-clock", label: "Wait", description: "Wait for duration", color: "#795548", defaultConfig: { timeout: 3600 } }], Qt = (() => {
  class i {
    convertToNodes(e) {
      return e.steps ? e.steps.map((t) => {
        let n = t.config;
        if (typeof n == "string" && (n.startsWith("{") || n.startsWith("["))) try {
          n = JSON.parse(n);
        } catch (o) {
          console.error(`Failed to parse config for step ${t.id}:`, o);
        }
        return { id: t.id, type: t.type, name: t.name, position: t.position || { x: 0, y: 0 }, config: n || {}, connections: this.getConnections(t), isValid: true, validationErrors: [] };
      }).map((t, n, o) => o.some((a) => a.position.x !== 0 || a.position.y !== 0) ? t.position.x === 0 && t.position.y === 0 ? v(h({}, t), { position: { x: 100 + n * 200, y: 200 } }) : t : v(h({}, t), { position: { x: 100 + n * 200, y: 200 } })) : [];
    }
    convertToSteps(e) {
      return e.map((t) => ({ id: t.id, type: t.type, name: t.name, position: t.position, config: t.config, next: this.getNextStep(t, "DEFAULT"), onTrue: this.getNextStep(t, "TRUE"), onFalse: this.getNextStep(t, "FALSE"), nextSteps: this.getNextSteps(t) }));
    }
    getConnections(e) {
      let t = [];
      return e.next && t.push({ sourceId: e.id, targetId: e.next, type: Z.DEFAULT }), e.onTrue && t.push({ sourceId: e.id, targetId: e.onTrue, label: "True", type: Z.TRUE }), e.onFalse && t.push({ sourceId: e.id, targetId: e.onFalse, label: "False", type: Z.FALSE }), e.nextSteps && e.nextSteps.length > 0 && e.nextSteps.forEach((n) => {
        n !== e.next && t.push({ sourceId: e.id, targetId: n, type: Z.DEFAULT });
      }), t;
    }
    getNextStep(e, t) {
      return e.connections.find((o) => o.type === t)?.targetId;
    }
    getNextSteps(e) {
      return e.connections.filter((t) => t.type === "DEFAULT" || t.type === "PARALLEL").map((t) => t.targetId);
    }
    generateNodeId() {
      return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    autoLayout(e) {
      let t = e.find((a) => a.type === w.START);
      if (!t) return e;
      let n = /* @__PURE__ */ new Set(), o = [...e], r = (a, p, x, T) => {
        if (n.has(a)) return;
        let N = o.find((M) => M.id === a);
        if (!N) return;
        N.position = { x: p, y: x }, n.add(a);
        let E = N.connections.map((M) => M.targetId);
        E.forEach((M, X) => {
          r(M, p + 250, x + X * 150 - (E.length - 1) * 75, T + 1);
        });
      };
      return r(t.id, 50, 200, 0), o;
    }
    exportWorkflow(e) {
      return JSON.stringify(e, null, 2);
    }
    importWorkflow(e) {
      try {
        let t = JSON.parse(e);
        if (!t.name || !t.steps) throw new Error("Invalid workflow format");
        return t;
      } catch (t) {
        throw new Error("Failed to parse workflow JSON: " + t.message);
      }
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275prov = ie({ token: i, factory: i.\u0275fac, providedIn: "root" });
  }
  return i;
})(), Kt = (() => {
  class i {
    canvasRef;
    nodes = L.required();
    selectedNodeId = L(null);
    isReadOnly = L(false);
    nodeSelected = W();
    nodeDeleted = W();
    nodesUpdated = W();
    zoom = b(0.8);
    panX = b(0);
    panY = b(0);
    isDragging = b(false);
    draggedNode = b(null);
    dragStartX = b(0);
    dragStartY = b(0);
    isPanning = b(false);
    panStartX = b(0);
    panStartY = b(0);
    isConnecting = b(false);
    connectionSource = b(null);
    connectionEndX = b(0);
    connectionEndY = b(0);
    selectedConnection = b(null);
    getTargetNode(e) {
      return this.nodes().find((t) => t.id === e);
    }
    getConnectionLabel(e, t) {
      if (e === w.APPROVAL) return t.type === "TRUE" ? "Approved" : t.type === "FALSE" ? "Rejected" : "";
      if (e === w.CONDITION) {
        if (t.type === "TRUE") return "Yes";
        if (t.type === "FALSE") return "No";
      }
      return t.label || "";
    }
    getCanvasCoordinates(e) {
      let t = this.canvasRef.nativeElement.getBoundingClientRect(), n = (e.clientX - t.left - this.panX()) / this.zoom(), o = (e.clientY - t.top - this.panY()) / this.zoom();
      return { x: n, y: o };
    }
    getBezierParams(e, t, n, o) {
      let r = Math.abs(n - e) + Math.abs(o - t), a = Math.min(r * 0.5, 150);
      return { cp1x: e + a, cp1y: t, cp2x: n - a, cp2y: o };
    }
    getConnectionPath(e, t) {
      if (!e?.position) return "";
      let n = e.position.x + 120, o = e.position.y + 35, r, a;
      if ("position" in t) {
        if (!t.position) return "";
        r = t.position.x, a = t.position.y + 35;
      } else r = t.x, a = t.y;
      let { cp1x: p, cp1y: x, cp2x: T, cp2y: N } = this.getBezierParams(n, o, r, a);
      return `M ${n} ${o} C ${p} ${x}, ${T} ${N}, ${r} ${a}`;
    }
    getConnectionMidpoint(e, t) {
      if (!e?.position || !t?.position) return { x: 0, y: 0 };
      let n = e.position.x + 120, o = e.position.y + 35, r = t.position.x, a = t.position.y + 35, { cp1x: p, cp1y: x, cp2x: T, cp2y: N } = this.getBezierParams(n, o, r, a), E = 0.5, M = 1 - E, X = M * M * M * n + 3 * M * M * E * p + 3 * M * E * E * T + E * E * E * r, oe = M * M * M * o + 3 * M * M * E * x + 3 * M * E * E * N + E * E * E * a;
      return { x: X, y: oe };
    }
    ngAfterViewInit() {
      this.setupCanvasEvents(), setTimeout(() => this.fitView(), 100);
    }
    fitView() {
      let e = this.nodes();
      if (e.length === 0) return;
      let t = 1 / 0, n = 1 / 0, o = -1 / 0, r = -1 / 0;
      e.forEach((q) => {
        q.position && (t = Math.min(t, q.position.x), n = Math.min(n, q.position.y), o = Math.max(o, q.position.x + 120), r = Math.max(r, q.position.y + 80));
      });
      let a = 50, p = o - t + a * 2, x = r - n + a * 2, T = this.canvasRef.nativeElement.getBoundingClientRect(), N = T.width / p, E = T.height / x, M = Math.min(N, E, 1), X = (t + o) / 2, oe = (n + r) / 2, Xe = T.width / 2, qe = T.height / 2, Ge = Xe - X * M, Je = qe - oe * M;
      this.zoom.set(Math.max(0.6, M)), this.panX.set(Ge), this.panY.set(Je);
    }
    setupCanvasEvents() {
      this.canvasRef.nativeElement.addEventListener("wheel", (t) => {
        t.preventDefault();
        let n = t.deltaY > 0 ? 0.9 : 1.1;
        this.zoom.update((o) => Math.max(0.1, Math.min(3, o * n)));
      });
    }
    getNodeTemplate(e) {
      return ye.find((t) => t.type === e);
    }
    onNodeClick(e, t) {
      t.stopPropagation(), this.nodeSelected.emit(e), this.selectedConnection.set(null);
    }
    onCanvasClick() {
      this.nodeSelected.emit(null), this.selectedConnection.set(null);
    }
    onConnectionClick(e, t, n) {
      n.stopPropagation(), this.selectedConnection.set({ sourceId: e, targetId: t }), this.nodeSelected.emit(null);
    }
    deleteConnection(e, t, n) {
      n && n.stopPropagation();
      let r = this.nodes().map((a) => a.id === e ? v(h({}, a), { connections: a.connections.filter((p) => p.targetId !== t) }) : a);
      this.nodesUpdated.emit(r), this.selectedConnection.set(null);
    }
    onNodeMouseDown(e, t) {
      if (t.stopPropagation(), this.isConnecting() || this.isReadOnly()) return;
      this.isDragging.set(true), this.draggedNode.set(e);
      let n = this.getCanvasCoordinates(t);
      this.dragStartX.set(n.x - e.position.x), this.dragStartY.set(n.y - e.position.y);
    }
    onCanvasMouseMove(e) {
      if (this.isPanning()) {
        let n = e.clientX - this.panStartX(), o = e.clientY - this.panStartY();
        this.panX.update((r) => r + n), this.panY.update((r) => r + o), this.panStartX.set(e.clientX), this.panStartY.set(e.clientY);
        return;
      }
      let t = this.getCanvasCoordinates(e);
      if (this.isDragging() && this.draggedNode()) {
        let n = this.draggedNode(), o = t.x - this.dragStartX(), r = t.y - this.dragStartY(), a = this.nodes().map((p) => p.id === n.id ? v(h({}, p), { position: { x: o, y: r } }) : p);
        this.nodesUpdated.emit(a);
      } else this.isConnecting() && (this.connectionEndX.set(t.x), this.connectionEndY.set(t.y));
    }
    onCanvasMouseUp() {
      this.isDragging.set(false), this.draggedNode.set(null), this.isPanning.set(false), this.isConnecting.set(false), this.connectionSource.set(null);
    }
    onCanvasMouseDown(e) {
      (e.button === 1 || e.button === 0 && e.shiftKey) && (this.isPanning.set(true), this.panStartX.set(e.clientX), this.panStartY.set(e.clientY));
    }
    deleteNode(e, t) {
      t.stopPropagation(), B.default.fire({ title: "Delete Node?", text: "Are you sure you want to delete this node and all its connections?", icon: "warning", showCancelButton: true, confirmButtonColor: "#d33", cancelButtonColor: "#3085d6", confirmButtonText: "Yes, delete it!" }).then((n) => {
        n.isConfirmed && this.nodeDeleted.emit(e);
      });
    }
    startConnection(e, t) {
      t.stopPropagation(), this.isConnecting.set(true), this.connectionSource.set(e);
      let n = e.position.x + 120, o = e.position.y + 35;
      this.connectionEndX.set(n), this.connectionEndY.set(o);
    }
    completeConnection(e, t) {
      t.stopPropagation();
      let n = this.connectionSource();
      if (!n) {
        this.isConnecting.set(false), this.connectionSource.set(null);
        return;
      }
      let o = this.nodes().find((x) => x.id === n.id);
      if (!o || o.id === e.id) {
        this.isConnecting.set(false), this.connectionSource.set(null);
        return;
      }
      if (o.connections.some((x) => x.targetId === e.id)) {
        this.isConnecting.set(false), this.connectionSource.set(null);
        return;
      }
      let r = "DEFAULT", a = "";
      if (o.type === w.DECISION) {
        let x = o.connections.some((N) => N.type === "TRUE"), T = o.connections.some((N) => N.type === "FALSE");
        if (!x) r = "TRUE", a = "True";
        else if (!T) r = "FALSE", a = "False";
        else {
          B.default.fire({ title: "Limit reached", text: "Decision nodes can only have one True and one False path.", icon: "info" }), this.isConnecting.set(false), this.connectionSource.set(null);
          return;
        }
      } else if (o.type === w.CONDITION) {
        if (o.connections.length >= 1) {
          B.default.fire({ title: "Limit reached", text: "Condition nodes can only have one outgoing path (Success path).", icon: "info" }), this.isConnecting.set(false), this.connectionSource.set(null);
          return;
        }
        r = "TRUE", a = "True";
      } else if (o.type === w.APPROVAL) {
        let x = o.connections.some((N) => N.type === "TRUE"), T = o.connections.some((N) => N.type === "FALSE");
        if (!x) r = "TRUE", a = "True";
        else if (!T) r = "FALSE", a = "False";
        else {
          B.default.fire({ title: "Limit reached", text: "APPROVAL nodes support exactly 2 outgoing connections: Approved and Rejected.", icon: "info" }), this.isConnecting.set(false), this.connectionSource.set(null);
          return;
        }
      } else if (o.type === w.PARALLEL) r = "DEFAULT";
      else {
        if (o.connections.length >= 1) {
          B.default.fire({ title: "Limit reached", text: "This node type only supports a single outgoing path.", icon: "info" }), this.isConnecting.set(false), this.connectionSource.set(null);
          return;
        }
        r = "DEFAULT";
      }
      let p = this.nodes().map((x) => x.id === o.id ? v(h({}, x), { connections: [...x.connections, { sourceId: o.id, targetId: e.id, type: r, label: a }] }) : x);
      this.nodesUpdated.emit(p), this.isConnecting.set(false), this.connectionSource.set(null);
    }
    resetView() {
      this.fitView();
    }
    zoomIn() {
      this.zoom.update((e) => Math.min(3, e * 1.2));
    }
    zoomOut() {
      this.zoom.update((e) => Math.max(0.1, e / 1.2));
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = G({ type: i, selectors: [["app-workflow-canvas"]], viewQuery: function(t, n) {
      if (t & 1 && Oe(Ke, 5), t & 2) {
        let o;
        Pe(o = Me()) && (n.canvasRef = o.first);
      }
    }, inputs: { nodes: [1, "nodes"], selectedNodeId: [1, "selectedNodeId"], isReadOnly: [1, "isReadOnly"] }, outputs: { nodeSelected: "nodeSelected", nodeDeleted: "nodeDeleted", nodesUpdated: "nodesUpdated" }, standalone: true, features: [Q], decls: 22, vars: 7, consts: [["canvas", ""], [1, "canvas-container", "workflow-canvas"], [1, "canvas-controls"], ["title", "Zoom In", 1, "control-btn", 3, "click"], [1, "pi", "pi-plus"], ["title", "Zoom Out", 1, "control-btn", 3, "click"], [1, "pi", "pi-minus"], ["title", "Reset View", 1, "control-btn", 3, "click"], [1, "pi", "pi-refresh"], [1, "zoom-level"], [1, "canvas", 3, "click", "mousedown", "mousemove", "mouseup", "mouseleave"], [1, "canvas-content"], [1, "grid-background"], [1, "connections-layer", 2, "position", "absolute", "width", "100%", "height", "100%", "top", "0", "left", "0", "pointer-events", "none", "overflow", "visible"], ["id", "arrowhead", "markerWidth", "12", "markerHeight", "12", "refX", "10", "refY", "3", "orient", "auto"], ["d", "M0,0 L0,6 L9,3 z", "fill", "#666"], [4, "ngFor", "ngForOf"], ["class", "connection-line connection-active", "fill", "none", "stroke-width", "2", "stroke-dasharray", "5,5", 4, "ngIf"], ["class", "workflow-node", 3, "selected", "dragging", "left", "top", "border-color", "click", "mousedown", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["stroke", "rgba(255,255,255,0.001)", "stroke-width", "25", "fill", "none", 1, "connection-hit-area", 2, "pointer-events", "all", "cursor", "pointer", 3, "click"], ["fill", "none", "stroke-width", "2", "marker-end", "url(#arrowhead)", 1, "connection-line"], ["class", "connection-label", "text-anchor", "middle", 3, "label-true", "label-false", 4, "ngIf"], ["text-anchor", "middle", 1, "connection-label"], ["fill", "none", "stroke-width", "2", "stroke-dasharray", "5,5", 1, "connection-line", "connection-active"], [1, "workflow-node", 3, "click", "mousedown"], [1, "node-header"], [1, "node-body"], [1, "node-type"], ["class", "node-error", 4, "ngIf"], [1, "node-actions"], ["title", "Connect to another node", 1, "node-action-btn", "connect-btn", 3, "mousedown"], [1, "pi", "pi-link"], ["class", "node-action-btn delete-btn", "title", "Delete node", 3, "click", 4, "ngIf"], ["class", "connection-target", 3, "mouseup", 4, "ngIf"], [1, "node-error"], [1, "pi", "pi-exclamation-triangle"], ["title", "Delete node", 1, "node-action-btn", "delete-btn", 3, "click"], [1, "pi", "pi-trash"], [1, "connection-target", 3, "mouseup"], ["title", "Delete Connection", 1, "connection-delete-btn", 2, "z-index", "100", 3, "click"]], template: function(t, n) {
      if (t & 1) {
        let o = k();
        s(0, "div", 1)(1, "div", 2)(2, "button", 3), C("click", function() {
          return m(o), u(n.zoomIn());
        }), y(3, "i", 4), l(), s(4, "button", 5), C("click", function() {
          return m(o), u(n.zoomOut());
        }), y(5, "i", 6), l(), s(6, "button", 7), C("click", function() {
          return m(o), u(n.resetView());
        }), y(7, "i", 8), l(), s(8, "span", 9), g(9), l()(), s(10, "div", 10, 0), C("click", function() {
          return m(o), u(n.onCanvasClick());
        })("mousedown", function(a) {
          return m(o), u(n.onCanvasMouseDown(a));
        })("mousemove", function(a) {
          return m(o), u(n.onCanvasMouseMove(a));
        })("mouseup", function() {
          return m(o), u(n.onCanvasMouseUp());
        })("mouseleave", function() {
          return m(o), u(n.onCanvasMouseUp());
        }), s(12, "div", 11), y(13, "div", 12), F(), s(14, "svg", 13)(15, "defs")(16, "marker", 14), y(17, "path", 15), l()(), S(18, ot, 2, 1, "ng-container", 16)(19, it, 1, 4, "path", 17), l(), S(20, st, 14, 20, "div", 18)(21, pt, 2, 1, "ng-container", 19), l()()();
      }
      t & 2 && (d(9), D("", (n.zoom() * 100).toFixed(0), "%"), d(3), U("transform", "translate(" + n.panX() + "px, " + n.panY() + "px) scale(" + n.zoom() + ")"), d(6), _("ngForOf", n.nodes()), d(), _("ngIf", n.isConnecting() && n.connectionSource()), d(), _("ngForOf", n.nodes()), d(), _("ngIf", n.selectedConnection()));
    }, dependencies: [K, Ie, ee], styles: [".canvas-container[_ngcontent-%COMP%]{position:relative;width:100%;height:100%;overflow:hidden}.canvas-controls[_ngcontent-%COMP%]{position:absolute;top:1rem;right:1rem;display:flex;gap:.5rem;align-items:center;background:#fff;padding:.5rem;border-radius:4px;box-shadow:0 2px 8px #0000001a;z-index:10}.control-btn[_ngcontent-%COMP%]{width:32px;height:32px;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.control-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0;border-color:#007bff}.control-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.zoom-level[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary);min-width:50px;text-align:center}.canvas[_ngcontent-%COMP%]{width:100%;height:100%;cursor:grab;position:relative}.canvas[_ngcontent-%COMP%]:active{cursor:grabbing}.canvas-content[_ngcontent-%COMP%]{position:relative;width:100%;height:100%;transform-origin:0 0;transition:transform .1s ease-out}.grid-background[_ngcontent-%COMP%]{position:absolute;top:-5000px;left:-5000px;width:10000px;height:10000px;background-image:linear-gradient(to right,#e0e0e0 1px,transparent 1px),linear-gradient(to bottom,#e0e0e0 1px,transparent 1px);background-size:20px 20px;opacity:.3;pointer-events:none}.connections-layer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:visible}.connection-line[_ngcontent-%COMP%]{stroke:#666;fill:none}.connection-line.connection-true[_ngcontent-%COMP%]{stroke:#28a745}.connection-line.connection-false[_ngcontent-%COMP%]{stroke:#dc3545}.connection-line.connection-active[_ngcontent-%COMP%]{stroke:#007bff}.connection-line.selected[_ngcontent-%COMP%]{stroke:#007bff;filter:drop-shadow(0 0 3px rgba(0,123,255,.5))}.connection-label[_ngcontent-%COMP%]{font-size:10px;font-weight:600;pointer-events:none;-webkit-user-select:none;user-select:none;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round}.connection-label.label-true[_ngcontent-%COMP%]{fill:#28a745}.connection-label.label-false[_ngcontent-%COMP%]{fill:#dc3545}.connection-hit-area[_ngcontent-%COMP%]{cursor:pointer;pointer-events:stroke}.connection-hit-area[_ngcontent-%COMP%]:hover + .connection-line[_ngcontent-%COMP%]{stroke:#007bff;stroke-width:3}.connection-delete-btn[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%,-50%);width:24px;height:24px;background:#fff;border:1px solid #dc3545;border-radius:50%;color:#dc3545;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:50;box-shadow:0 2px 4px #0000001a;font-size:.75rem}.connection-delete-btn[_ngcontent-%COMP%]:hover{background:#dc3545;color:#fff}.workflow-node[_ngcontent-%COMP%]{position:absolute;width:120px;font-size:.75rem;background:#fff;border:2px solid;border-radius:8px;box-shadow:0 2px 8px #0000001a;cursor:move;transition:box-shadow .2s ease}.workflow-node[_ngcontent-%COMP%]:hover{box-shadow:0 4px 16px #00000026}.workflow-node.selected[_ngcontent-%COMP%]{box-shadow:0 0 0 3px #007bff4d}.workflow-node.dragging[_ngcontent-%COMP%]{opacity:.8;cursor:grabbing}.node-header[_ngcontent-%COMP%]{padding:.5rem;color:#fff;font-weight:600;font-size:.875rem;border-radius:6px 6px 0 0;padding:.375rem .5rem;font-size:.75rem;align-items:center;gap:.5rem}.node-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.node-body[_ngcontent-%COMP%]{padding:.375rem .5rem}.node-type[_ngcontent-%COMP%]{font-size:.75rem;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.5px}.node-error[_ngcontent-%COMP%]{margin-top:.5rem;padding:.25rem .5rem;background:#f8d7da;color:#721c24;border-radius:4px;font-size:.75rem;display:flex;align-items:center;gap:.25rem}.node-actions[_ngcontent-%COMP%]{display:flex;gap:.25rem;padding:.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.node-action-btn[_ngcontent-%COMP%]{flex:1;padding:.375rem;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;font-size:.75rem;transition:all .2s ease}.node-action-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0}.node-action-btn.connect-btn[_ngcontent-%COMP%]:hover{background:#e3f2fd;border-color:#007bff;color:#007bff}.node-action-btn.delete-btn[_ngcontent-%COMP%]:hover{background:#ffebee;border-color:#dc3545;color:#dc3545}.connection-target[_ngcontent-%COMP%]{position:absolute;inset:0;border:3px dashed #007bff;border-radius:8px;background:#007bff1a;cursor:pointer;animation:_ngcontent-%COMP%_pulse 1s infinite}@keyframes _ngcontent-%COMP%_pulse{0%,to{opacity:1}50%{opacity:.5}}"] });
  }
  return i;
})(), Zt = (() => {
  class i {
    nodeAdded = W();
    templates = ye;
    addNode(e) {
      this.nodeAdded.emit(e.type);
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = G({ type: i, selectors: [["app-node-palette"]], outputs: { nodeAdded: "nodeAdded" }, standalone: true, features: [Q], decls: 9, vars: 0, consts: [[1, "node-palette"], [1, "palette-header"], [1, "palette-content"], [1, "node-template", 3, "border-left-color", "title"], [1, "node-template", 3, "click", "title"], [1, "node-icon"], [1, "node-info"], [1, "node-label"], [1, "node-description"]], template: function(t, n) {
      t & 1 && (s(0, "div", 0)(1, "div", 1)(2, "h3"), g(3, "Node Palette"), l(), s(4, "p"), g(5, "Drag or click to add nodes"), l()(), s(6, "div", 2), J(7, mt, 8, 10, "div", 3, ft), l()()), t & 2 && (d(7), H(n.templates));
    }, dependencies: [K], styles: [".node-palette[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column}.palette-header[_ngcontent-%COMP%]{padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.palette-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 .5rem;font-size:1.1rem;font-weight:600}.palette-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;font-size:.875rem;color:var(--text-secondary)}.palette-content[_ngcontent-%COMP%]{flex:1;overflow-y:auto;padding:1rem}.node-template[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:1rem;margin-bottom:.75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-left:4px solid;border-radius:4px;cursor:pointer;transition:all .2s ease}.node-template[_ngcontent-%COMP%]:hover{transform:translate(4px);box-shadow:0 2px 8px #0000001a}.node-template[_ngcontent-%COMP%]:active{transform:translate(2px)}.node-icon[_ngcontent-%COMP%]{font-size:1.5rem;display:flex;align-items:center;justify-content:center;width:40px;height:40px;background:#0000000d;border-radius:50%}.node-info[_ngcontent-%COMP%]{flex:1}.node-label[_ngcontent-%COMP%]{font-weight:600;font-size:.9rem;margin-bottom:.25rem}.node-description[_ngcontent-%COMP%]{font-size:.8rem;color:var(--text-secondary);line-height:1.3}"] });
  }
  return i;
})(), en = (() => {
  class i {
    node = L.required();
    entityType = L("CASE");
    isReadOnly = L(false);
    nodeUpdated = W();
    closed = W();
    StepType = w;
    ActionType = O;
    FieldType = je;
    workflowMetadataService = A(xe);
    availableFields = I(() => this.workflowMetadataService.entityFields()[this.entityType()] || []);
    actionOptions = I(() => this.workflowMetadataService.entityActions()[this.entityType()] || []);
    actionFields = I(() => {
      let e = this.availableFields(), t = this.node();
      if (t.type === w.ACTION) {
        let n = t.config.action?.type;
        if (n === O.UPDATE_CASE) return e.filter((o) => o.key !== "case_id");
        if (n === O.UPDATE_INQUIRY) return e.filter((o) => o.key !== "inquiry_id");
        if (n === O.UPDATE_TASK) return e.filter((o) => o.key !== "task_id");
        if (n === O.UPDATE_ALERT) return e.filter((o) => o.key !== "alert_id");
      }
      return e;
    });
    notificationChannelOptions = [{ label: "In-App Notification", value: "IN_APP" }, { label: "Email", value: "EMAIL" }, { label: "Both", value: "BOTH" }];
    lookupOptions = b({});
    assignmentTargets = b([]);
    notificationRecipients = b([]);
    caseDetailsService = A($e);
    assignmentRuleService = A(Ye);
    toastrService = A(Ce);
    constructor() {
      this.loadAssignmentTargets(), this.loadNotificationRecipients(), Ne(() => {
        let e = this.node();
        console.log(`NodeConfigPanel: selected node changed to ${e?.name} (${e?.id})`, e?.config);
      });
    }
    ngOnInit() {
      this.workflowMetadataService.getEntityFieldsMetadata().subscribe({ error: (e) => console.error("NodeConfigPanel: Failed to load field metadata", e) }), this.workflowMetadataService.getEntityActionsMetadata().subscribe({ error: (e) => console.error("NodeConfigPanel: Failed to load action metadata", e) });
    }
    isConditionNode = I(() => {
      let e = this.node().type;
      return e === w.CONDITION || e === w.DECISION;
    });
    getLogicalOperator() {
      return this.node()?.config?.logicalOperator || ne.AND;
    }
    isActionNode = I(() => this.node().type === w.ACTION);
    isApprovalNode = I(() => this.node().type === w.APPROVAL);
    isWaitNode = I(() => this.node().type === w.WAIT);
    updateName(e) {
      let t = v(h({}, this.node()), { name: e });
      this.nodeUpdated.emit(t);
    }
    updateActionType(e) {
      let t = {};
      e === O.ASSIGN_CASE || e === O.ASSIGN_INQUIRY || e === O.ASSIGN_TASK || e === O.ASSIGN_ALERT || e === O.UPDATE_ALERT ? t.assignType = "USER" : e === O.SEND_NOTIFICATION ? t.channel = "IN_APP" : e === O.ESCALATE_CASE && (t.escalationLevel = 1);
      let n = v(h({}, this.node()), { config: v(h({}, this.node().config), { action: { type: e, params: t } }) });
      this.nodeUpdated.emit(n);
    }
    updateActionParam(e, t) {
      let n = h({}, this.node().config.action?.params || {});
      if (n[e] = t, e === "assignTo") {
        let r = this.assignmentTargets().find((a) => a.value === t);
        r && r.type && (n.assignType = r.type);
      }
      if (e === "recipientId") {
        let r = this.notificationRecipients().find((a) => a.value === t);
        r && r.type && (n.recipientType = r.type);
      }
      let o = v(h({}, this.node()), { config: v(h({}, this.node().config), { action: { type: this.node().config.action?.type || O.ASSIGN_CASE, params: n } }) });
      this.nodeUpdated.emit(o);
    }
    getActionParamsJson() {
      let e = this.node().config.action?.params || {}, t = e.target, n = e.reason, o = {};
      return Object.keys(e).forEach((r) => {
        r !== "target" && r !== "reason" && (o[r] = e[r]);
      }), Object.keys(o).length > 0 ? JSON.stringify(o, null, 2) : "";
    }
    getFieldUpdates() {
      let e = this.node().config.action?.params || {}, t = ["target", "reason", "caseId", "entityId", "entityType", "contextData"];
      return Object.keys(e).filter((n) => !t.includes(n)).map((n) => ({ field: n, value: e[n] }));
    }
    addFieldUpdate() {
      let e = this.actionFields();
      if (e.length === 0) return;
      let t = e[0];
      this.updateActionParam(t.key, ""), t.lookupCategory && this.loadLookupOptions(t.lookupCategory);
    }
    changeFieldUpdateKey(e, t) {
      if (e === t) return;
      let n = h({}, this.node().config.action?.params || {});
      delete n[e], n[t] = "";
      let o = v(h({}, this.node()), { config: v(h({}, this.node().config), { action: { type: this.node().config.action?.type || O.UPDATE_CASE, params: n } }) });
      this.nodeUpdated.emit(o);
      let r = this.availableFields().find((a) => a.key === t);
      r?.lookupCategory && this.loadLookupOptions(r.lookupCategory);
    }
    removeFieldUpdate(e) {
      let t = h({}, this.node().config.action?.params || {});
      delete t[e];
      let n = v(h({}, this.node()), { config: v(h({}, this.node().config), { action: { type: this.node().config.action?.type || O.UPDATE_CASE, params: t } }) });
      this.nodeUpdated.emit(n);
    }
    loadAssignmentTargets() {
      this.assignmentRuleService.getWorkflowUsersAndRoles().subscribe({ next: (e) => {
        let n = (Array.isArray(e) ? e : e?.data || []).filter((o) => o?.type === "USER" || o?.type === "ROLE").map((o) => ({ label: o.type === "ROLE" ? `[ROLE] ${o.name}` : `[USER] ${o.name}`, value: String(o.id), type: o.type }));
        this.assignmentTargets.set(n);
      }, error: (e) => console.error("Failed to load assignment targets", e) });
    }
    loadNotificationRecipients() {
      this.assignmentRuleService.getWorkflowUsersAndRoles().subscribe({ next: (e) => {
        let n = (Array.isArray(e) ? e : e?.data || []).filter((o) => o?.type === "USER" || o?.type === "ROLE").map((o) => ({ label: o.type === "ROLE" ? `[ROLE] ${o.name}` : `[USER] ${o.name}`, value: String(o.id), type: o.type }));
        this.notificationRecipients.set(n);
      }, error: (e) => console.error("Failed to load notification recipients", e) });
    }
    loadLookupOptions(e) {
      this.lookupOptions()[e] || this.caseDetailsService.getDropdownDataUsingFieldId(e).subscribe({ next: (t) => {
        if (!t.hasError && t.data) {
          let n = t.data.map((o) => ({ label: o.value, value: o.id }));
          this.lookupOptions.update((o) => v(h({}, o), { [e]: n }));
        }
      }, error: (t) => console.error(`Failed to load lookup for ${e}`, t) });
    }
    getFieldOptions(e) {
      let t = this.availableFields().find((n) => n.key === e);
      if (t?.lookupCategory) {
        let n = this.lookupOptions()[t.lookupCategory];
        return n || this.loadLookupOptions(t.lookupCategory), n || null;
      }
      return null;
    }
    getFieldMetadata(e) {
      let t = this.availableFields().find((n) => n.key === e);
      return t || console.warn(`No metadata found for field: ${e}`), t;
    }
    updateActionParamsJson(e) {
      try {
        let t = e.trim() ? JSON.parse(e) : {}, n = this.node().config.action?.params || {}, o = v(h({}, this.node()), { config: v(h({}, this.node().config), { action: { type: this.node().config.action?.type || O.ASSIGN_CASE, params: h({}, t) } }) });
        this.nodeUpdated.emit(o);
      } catch (t) {
        console.error("Invalid JSON:", t);
      }
    }
    updateTimeout(e) {
      if (e <= 0) {
        this.toastrService.warning("Timeout must be a positive number of seconds.");
        return;
      }
      let t = v(h({}, this.node()), { config: v(h({}, this.node().config), { timeout: e }) });
      this.nodeUpdated.emit(t);
    }
    addApprover(e) {
      let t = String(e ?? "").trim();
      if (!t) return;
      let n = this.assignmentTargets().find((p) => String(p.value) === t);
      if (!n) {
        this.toastrService.warning("Select a valid user or role.");
        return;
      }
      let o = `${n.type}:${t}`, r = this.node().config.approvers || [];
      if (r.includes(o)) {
        this.toastrService.warning("This approver is already added.");
        return;
      }
      let a = v(h({}, this.node()), { config: v(h({}, this.node().config), { approvers: [...r, o] }) });
      this.nodeUpdated.emit(a);
    }
    removeApprover(e) {
      let t = [...this.node().config.approvers || []];
      t.splice(e, 1);
      let n = v(h({}, this.node()), { config: v(h({}, this.node().config), { approvers: t }) });
      this.nodeUpdated.emit(n);
    }
    updateConditions(e) {
      let t = v(h({}, this.node()), { config: v(h({}, this.node().config), { conditions: e }) });
      this.nodeUpdated.emit(t);
    }
    updateLogicalOperator(e) {
      let t = v(h({}, this.node()), { config: v(h({}, this.node().config), { logicalOperator: e }) });
      this.nodeUpdated.emit(t);
    }
    getActionLabel(e) {
      return e ? { [O.ASSIGN_CASE]: "Assign Case", [O.SEND_NOTIFICATION]: "Send Notification", [O.UPDATE_CASE]: "Update Case", [O.ASSIGN_INQUIRY]: "Assign Inquiry", [O.UPDATE_INQUIRY]: "Update Inquiry", [O.ASSIGN_TASK]: "Assign Task", [O.UPDATE_TASK]: "Update Task", [O.ASSIGN_ALERT]: "Assign Alert", [O.UPDATE_ALERT]: "Update Alert" }[e] || e : "Select Action Type";
    }
    getSelectedTargetLabel(e) {
      if (!e) return "Select Target";
      let t = String(e), n = this.assignmentTargets().find((o) => String(o.value) === t);
      return n ? n.label : "Unknown user or role";
    }
    getApproverLabel(e) {
      let t = String(e ?? ""), n = t.indexOf(":"), o = n > 0 ? t.substring(n + 1) : t;
      return this.getSelectedTargetLabel(o);
    }
    getFieldValueLabel(e, t) {
      if (t == null || t === "") return "";
      let n = this.getFieldOptions(e);
      if (n) {
        let o = n.find((r) => r.value === t);
        return o ? o.label : t;
      }
      return String(t);
    }
    close() {
      this.closed.emit();
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = G({ type: i, selectors: [["app-node-config-panel"]], inputs: { node: [1, "node"], entityType: [1, "entityType"], isReadOnly: [1, "isReadOnly"] }, outputs: { nodeUpdated: "nodeUpdated", closed: "closed" }, standalone: true, features: [Q], decls: 21, vars: 10, consts: [[1, "config-panel"], [1, "panel-header"], [1, "close-btn", 3, "click"], [1, "pi", "pi-times"], [1, "panel-content"], [1, "form-group"], ["type", "text", "placeholder", "Enter node name", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], [1, "config-section"], [3, "conditionsChange", "logicalOperatorChange", "conditions", "logicalOperator", "entityType"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "filterDropdown", "readOnlyInput"], [1, "field-updates-section"], ["type", "text", "placeholder", "Approval required", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["rows", "3", "placeholder", "Enter notification message...", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "readOnlyInput"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [1, "help-text"], ["type", "number", "min", "1", "max", "5", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["rows", "2", "placeholder", "Enter reason for this action", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "section-header"], ["class", "btn-icon btn-primary", 3, "click", 4, "ngIf"], [1, "updates-list"], [1, "btn-icon", "btn-primary", 3, "click"], [1, "pi", "pi-plus"], [1, "update-row"], ["placement", "bottom", 1, "field-select", 3, "tooltip"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["placement", "bottom", 1, "value-input", 3, "tooltip"], ["inputType", "dropdown", 3, "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["inputType", "text", 3, "inputLabel", "ngModel", "inputPlaceholder", "readOnlyInput"], [1, "pb-1"], ["class", "btn-icon btn-danger", 3, "click", 4, "ngIf"], ["inputType", "text", 3, "ngModelChange", "inputLabel", "ngModel", "inputPlaceholder", "readOnlyInput"], [1, "btn-icon", "btn-danger", 3, "click"], [1, "pi", "pi-trash"], ["rows", "4", "placeholder", '{"key": "value"}', "disabled", "", 1, "form-control", 3, "input", "value"], [1, "form-text"], [1, "approver-list"], [1, "add-approver"], [1, "approver-item"], ["class", "remove-btn", 3, "click", 4, "ngIf"], [1, "remove-btn", 3, "click"], ["type", "number", "min", "1", "placeholder", "Enter timeout in seconds", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "info-box"], [1, "pi", "pi-info-circle"]], template: function(t, n) {
      t & 1 && (s(0, "div", 0)(1, "div", 1)(2, "h3"), g(3, "Node Configuration"), l(), s(4, "button", 2), C("click", function() {
        return n.close();
      }), y(5, "i", 3), l()(), s(6, "div", 4)(7, "div", 5)(8, "label"), g(9, "Node Name"), l(), s(10, "input", 6), C("ngModelChange", function(r) {
        return n.updateName(r);
      }), l()(), s(11, "div", 5)(12, "label"), g(13, "Node Type"), l(), y(14, "input", 7), l(), S(15, ut, 2, 4, "div", 8)(16, Mt, 13, 12, "div", 8)(17, It, 10, 8, "div", 8)(18, Dt, 9, 3, "div", 8)(19, Vt, 5, 1, "div", 8)(20, Rt, 7, 0, "div", 8), l()()), t & 2 && (d(10), _("ngModel", n.node().name)("tooltip", n.node().name)("disabled", n.isReadOnly()), d(4), _("value", n.node().type), d(), P(n.isConditionNode() ? 15 : -1), d(), P(n.isActionNode() ? 16 : -1), d(), P(n.isApprovalNode() ? 17 : -1), d(), P(n.isWaitNode() ? 18 : -1), d(), P(n.node().type === n.StepType.START || n.node().type === n.StepType.END ? 19 : -1), d(), P(n.node().type === n.StepType.PARALLEL ? 20 : -1));
    }, dependencies: [K, ee, _e, me, De, ue, Re, Ve, ge, Ue, we, he, ve], styles: [".config-panel[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column}.panel-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 1rem;border-bottom:1px solid var(--border-color, #e0e0e0)}.panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1.1rem;font-weight:600}.close-btn[_ngcontent-%COMP%]{width:32px;height:32px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;transition:background .2s ease}.close-btn[_ngcontent-%COMP%]:hover{background:#f0f0f0}.close-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.panel-content[_ngcontent-%COMP%]{flex:1;overflow-y:auto;padding:1rem}.form-group[_ngcontent-%COMP%]{margin-bottom:1.5rem}.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:block;margin-bottom:.5rem;font-weight:600;font-size:.875rem;color:var(--text-primary)}.form-control[_ngcontent-%COMP%]{width:100%;padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}select.form-control[_ngcontent-%COMP%]{cursor:pointer}.help-text[_ngcontent-%COMP%]{display:block;margin-top:.25rem;font-size:.75rem;color:var(--text-secondary)}.config-section[_ngcontent-%COMP%]{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border-color, #e0e0e0)}.config-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.placeholder-box[_ngcontent-%COMP%], .info-box[_ngcontent-%COMP%]{padding:1rem;background:#f8f9fa;border:1px dashed var(--border-color, #e0e0e0);border-radius:4px;display:flex;align-items:center;gap:.75rem;color:var(--text-secondary);font-size:.875rem}.placeholder-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .info-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.25rem;color:#007bff}.approver-list[_ngcontent-%COMP%]{margin-bottom:1rem}.approver-item[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.5rem .75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;margin-bottom:.5rem}.approver-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:.875rem}.remove-btn[_ngcontent-%COMP%]{width:24px;height:24px;border:none;background:transparent;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#dc3545;transition:background .2s ease}.remove-btn[_ngcontent-%COMP%]:hover{background:#ffebee}.remove-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.add-approver[_ngcontent-%COMP%]{display:flex;gap:.5rem}.add-approver[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover{background:#0056b3}.field-updates-section[_ngcontent-%COMP%]{margin-top:1.5rem}.field-updates-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem}.field-updates-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{margin-bottom:0;font-weight:600;font-size:.875rem;color:var(--text-primary)}.updates-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.update-row[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:flex-end;padding:.75rem;background:#f8f9fa;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.update-row[_ngcontent-%COMP%]   .field-select[_ngcontent-%COMP%]{flex:1.2;min-width:0}.update-row[_ngcontent-%COMP%]   .value-input[_ngcontent-%COMP%]{flex:1.5;min-width:0}.btn-icon[_ngcontent-%COMP%]{width:28px;height:28px;border-radius:4px;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;transition:all .2s ease}.btn-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.btn-icon.btn-primary[_ngcontent-%COMP%]{background:#e7f1ff;color:#007bff}.btn-icon.btn-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn-icon.btn-danger[_ngcontent-%COMP%]{color:#dc3545}.btn-icon.btn-danger[_ngcontent-%COMP%]:hover{background:#ffebee}  .workflow-dropdown{width:100%!important;height:40px!important;background:#fff!important;border:1px solid #e0e0e0!important;border-radius:4px!important;display:flex!important;align-items:center!important}  .workflow-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}  .workflow-dropdown .p-dropdown-label.p-placeholder{color:#999!important}  .workflow-dropdown .p-dropdown-trigger{width:2.5rem!important;color:#6c757d!important}  .workflow-dropdown-panel{width:100%!important;min-width:300px!important;border-radius:8px!important;box-shadow:0 10px 25px #00000026!important;border:1px solid #e0e0e0!important;z-index:10001!important;background:#fff!important}  .workflow-dropdown-panel .p-dropdown-header{padding:.5rem!important;background:#f8f9fa!important;border-bottom:1px solid #eee!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container{width:100%!important;display:flex!important;align-items:center!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter{width:100%!important;padding:.5rem 2rem .5rem .75rem!important;font-size:.875rem!important;border-radius:4px!important}  .workflow-dropdown-panel .p-dropdown-header .p-dropdown-filter-container .p-dropdown-filter-icon{right:1rem!important;color:#6c757d!important}  .workflow-dropdown-panel .p-dropdown-items-wrapper{max-height:300px!important}  .workflow-dropdown-panel .p-dropdown-items{padding:.25rem 0!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item{padding:.75rem 1rem!important;font-size:.875rem!important;transition:background .2s ease!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item:hover{background:#f0f7ff!important;color:#007bff!important}  .workflow-dropdown-panel .p-dropdown-items .p-dropdown-item.p-highlight{background:#e7f1ff!important;color:#007bff!important;font-weight:600!important}"] });
  }
  return i;
})(), vn = (() => {
  class i {
    route = A(Fe);
    router = A(We);
    workflowService = A(Le);
    validatorService = A(Ht);
    engineService = A(Qt);
    toastrService = A(Ce);
    sharedService = A(ze);
    workflowMetadataService = A(xe);
    destroyRef = A(be);
    workflowId = b(null);
    workflow = b(null);
    nodes = b([]);
    selectedNode = b(null);
    isConfigPanelOpen = b(false);
    isLoading = b(false);
    isSaving = b(false);
    isReadOnly = b(false);
    error = b(null);
    isDirty = b(false);
    showValidationDetails = b(false);
    availableEntityTypes = I(() => {
      let e = Object.keys(this.workflowMetadataService.entityFields()), t = Object.keys(this.workflowMetadataService.entityActions());
      return Array.from(/* @__PURE__ */ new Set([...e, ...t])).sort((n, o) => this.formatEntityTypeLabel(n).localeCompare(this.formatEntityTypeLabel(o)));
    });
    availableEntityTypeOptions = I(() => this.availableEntityTypes().map((e) => ({ label: this.formatEntityTypeLabel(e), value: e })));
    workflowStatusOptions = [{ label: "Draft", value: j.DRAFT }, { label: "Active", value: j.ACTIVE }, { label: "Inactive", value: j.INACTIVE }];
    isValid = I(() => {
      let e = this.workflow();
      if (!e) return false;
      let t = this.engineService.convertToSteps(this.nodes());
      return this.validatorService.validateWorkflow(v(h({}, e), { steps: t })).isValid;
    });
    validationErrors = I(() => {
      let e = this.workflow();
      if (!e) return [];
      let t = this.engineService.convertToSteps(this.nodes());
      return this.validatorService.validateWorkflow(v(h({}, e), { steps: t })).errors;
    });
    canvasNodes = I(() => {
      let e = this.engineService.convertToSteps(this.nodes()), t = new Map(e.map((n) => [n.id, this.validatorService.validateStep(n).length === 0]));
      return this.nodes().map((n) => v(h({}, n), { isValid: t.get(n.id) ?? true }));
    });
    canSave = I(() => this.workflow() !== null && !this.isSaving());
    ngOnInit() {
      this.workflowMetadataService.getEntityFieldsMetadata().pipe(te(this.destroyRef)).subscribe({ error: (n) => console.error("WorkflowDesigner: Failed to load field metadata", n) }), this.workflowMetadataService.getEntityActionsMetadata().pipe(te(this.destroyRef)).subscribe({ error: (n) => console.error("WorkflowDesigner: Failed to load action metadata", n) });
      let e = this.route.snapshot.paramMap.get("id");
      this.route.snapshot.queryParamMap.get("mode") === "view" && this.isReadOnly.set(true), e ? (this.workflowId.set(e), this.loadWorkflow(e)) : this.createNewWorkflow();
    }
    loadWorkflow(e) {
      this.isLoading.set(true), this.error.set(null), this.workflowService.getWorkflow(e).pipe(te(this.destroyRef)).subscribe({ next: (t) => {
        console.log("Loaded workflow:", t), t.steps && (console.log("Workflow steps:", t.steps), t.steps.forEach((n) => console.log(`Step ${n.name} config:`, n.config))), this.workflow.set(t), this.nodes.set(this.engineService.convertToNodes(t)), this.syncSelectedNode(), this.isLoading.set(false), this.isDirty.set(false);
      }, error: (t) => {
        this.error.set(t.message || "Failed to load workflow"), this.isLoading.set(false);
      } });
    }
    createNewWorkflow() {
      let e = { id: this.engineService.generateNodeId(), type: w.START, name: "Start", position: { x: 50, y: 200 }, config: {}, connections: [], isValid: true }, t = { id: this.engineService.generateNodeId(), type: w.END, name: "End", position: { x: 500, y: 200 }, config: {}, connections: [], isValid: true }, n = { workflowName: "New Workflow", workflowDescription: "", tenantId: "DEFAULT_TENANT", versionNo: 1, entityType: "CASE", workflowStatus: j.DRAFT, steps: [] };
      this.workflow.set(n), this.nodes.set([e, t]), this.isDirty.set(false);
    }
    onNodeAdded(e) {
      let t = this.nodes();
      if (e === w.START && t.some((r) => r.type === w.START)) {
        this.toastrService.warning("A Start node already exists in this workflow.", "Duplicate Node");
        return;
      }
      if (e === w.END && t.some((r) => r.type === w.END)) {
        this.toastrService.warning("An End node already exists in this workflow.", "Duplicate Node");
        return;
      }
      let n = ye.find((r) => r.type === e);
      if (!n) return;
      let o = { id: this.engineService.generateNodeId(), type: e, name: n.label, position: { x: 260 + (t.length - 2) % 3 * 220, y: 120 + Math.floor((t.length - 2) / 3) * 150 }, config: h({}, n.defaultConfig), connections: [], isValid: true };
      this.nodes.update((r) => [...r, o]), this.selectedNode.set(o), this.isConfigPanelOpen.set(true), this.markDirty();
    }
    onNodeSelected(e) {
      this.selectedNode.set(e), e && this.isConfigPanelOpen.set(true);
    }
    onNodeUpdated(e) {
      this.nodes.update((t) => t.map((n) => n.id === e.id ? e : n)), this.selectedNode.set(e), this.markDirty();
    }
    updateWorkflowEntityType(e) {
      let t = this.workflow();
      !t || !e || t.entityType === e || (this.workflow.set(v(h({}, t), { entityType: e })), this.markDirty());
    }
    updateWorkflowStatus(e) {
      let t = this.workflow();
      if (!(!t || !e || t.workflowStatus === e)) {
        if (e === j.ACTIVE && !this.isValid()) {
          this.showValidationDetails.set(true), this.toastrService.warning("Resolve the validation items before activating this workflow.");
          return;
        }
        this.workflow.set(v(h({}, t), { workflowStatus: e })), this.markDirty();
      }
    }
    onNodeDeleted(e) {
      this.nodes.update((t) => t.filter((n) => n.id !== e)), this.markDirty(), this.selectedNode()?.id === e && (this.selectedNode.set(null), this.isConfigPanelOpen.set(false));
    }
    onNodesUpdated(e) {
      this.nodes.set(e), this.syncSelectedNode(), this.markDirty();
    }
    syncSelectedNode() {
      let e = this.selectedNode();
      if (e) {
        let t = this.nodes().find((n) => n.id === e.id);
        t ? t !== e && this.selectedNode.set(t) : (this.selectedNode.set(null), this.isConfigPanelOpen.set(false));
      }
    }
    formatEntityTypeLabel(e) {
      return e.split("_").filter(Boolean).map((t) => t.charAt(0) + t.slice(1).toLowerCase()).join(" ");
    }
    toggleConfigPanel() {
      !this.selectedNode() && !this.isConfigPanelOpen() || this.isConfigPanelOpen.update((e) => !e);
    }
    closeConfigPanel() {
      this.isConfigPanelOpen.set(false);
    }
    saveWorkflow() {
      let e = this.workflow();
      if (!e) return;
      if (!this.isValid()) {
        this.showValidationDetails.set(true);
        let a = this.validationErrors().map((p) => `\u2022 ${p}`).join(`
`);
        this.toastrService.warning(a, "Cannot save workflow");
        return;
      }
      let t = this.engineService.convertToSteps(this.nodes()), n = v(h({}, e), { steps: t, versionNo: this.workflowId() ? (e.versionNo || 0) + 1 : e.versionNo || 1 });
      this.isSaving.set(true), this.error.set(null);
      let o = this.sharedService.getUserIdentifier();
      (this.workflowId() ? this.workflowService.updateWorkflow(this.workflowId(), v(h({}, n), { updatedBy: o })) : this.workflowService.createWorkflow({ workflowName: e.workflowName, workflowDescription: e.workflowDescription || "No description", entityType: e.entityType, versionNo: e.versionNo, workflowStatus: e.workflowStatus, steps: t, createdBy: o, updatedBy: o })).subscribe({ next: (a) => {
        this.workflow.set(a), this.workflowId.set(a.id), this.nodes.set(this.engineService.convertToNodes(a)), this.syncSelectedNode(), this.isSaving.set(false), this.isDirty.set(false), this.toastrService.success("Workflow saved successfully", "Success!"), this.route.snapshot.paramMap.get("id") || this.router.navigate(["/main/workflow-builder/designer", a.id], { replaceUrl: true });
      }, error: (a) => {
        this.error.set(a.message || "Failed to save workflow"), this.isSaving.set(false), this.toastrService.error("Failed to save workflow: " + a.message, "Error");
      } });
    }
    updateWorkflowMetadata(e, t) {
      this.workflow.update((n) => n ? v(h({}, n), { workflowName: e, workflowDescription: t }) : null), this.markDirty();
    }
    autoLayout() {
      let e = this.engineService.autoLayout(this.nodes());
      this.nodes.set(e), this.markDirty(), this.toastrService.success("Workflow layout updated.");
    }
    exportWorkflow() {
      let e = this.workflow();
      if (!e) return;
      let t = this.engineService.convertToSteps(this.nodes()), n = v(h({}, e), { steps: t }), o = this.engineService.exportWorkflow(n), r = new Blob([o], { type: "application/json" }), a = URL.createObjectURL(r), p = document.createElement("a");
      p.href = a, p.download = `${e.workflowName.replace(/\s+/g, "_")}.json`, p.click(), URL.revokeObjectURL(a);
    }
    importWorkflow(e) {
      let t = e.target, n = t.files?.[0];
      if (!n) return;
      let o = new FileReader();
      o.onload = (r) => {
        try {
          let a = r.target?.result, p = this.engineService.importWorkflow(a);
          this.workflow.set(p), this.nodes.set(this.engineService.convertToNodes(p)), t.value = "";
        } catch (a) {
          this.error.set("Failed to import workflow: " + a.message);
        }
      }, o.readAsText(n);
    }
    getStatusBadgeClass(e) {
      return e && { ACTIVE: "badge-green", INACTIVE: "badge-red", DRAFT: "badge-blue-light", ARCHIVED: "badge-yellow" }[e] || "";
    }
    goBack() {
      this.isDirty() && !window.confirm("You have unsaved workflow changes. Leave without saving?") || this.router.navigate(["/main/workflow-builder/list"]);
    }
    toggleValidationDetails() {
      this.showValidationDetails.update((e) => !e);
    }
    focusValidationError(e) {
      let t = e.match(/^Step \d+ \((.+)\):/)?.[1];
      if (!t) return;
      let n = this.nodes().find((o) => o.name === t);
      n && (this.selectedNode.set(n), this.isConfigPanelOpen.set(true));
    }
    markDirty() {
      !this.isLoading() && !this.isReadOnly() && this.isDirty.set(true);
    }
    protectUnsavedChanges(e) {
      this.isDirty() && e.preventDefault();
    }
    saveWithShortcut(e) {
      e.preventDefault(), !this.isReadOnly() && this.canSave() && this.saveWorkflow();
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = G({ type: i, selectors: [["app-workflow-designer"]], hostBindings: function(t, n) {
      t & 1 && C("beforeunload", function(r) {
        return n.protectUnsavedChanges(r);
      }, false, re)("keydown.control.s", function(r) {
        return n.saveWithShortcut(r);
      }, false, re);
    }, standalone: true, features: [Q], decls: 38, vars: 24, consts: [[1, "workflow-designer"], [1, "designer-header"], [1, "header-left"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "workflow-metadata"], [1, "header-right"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click"], [1, "pi", "pi-sitemap"], ["title", "Save workflow (Ctrl+S)", 1, "btn", "btn-sm", "btn-primary", 3, "click", "disabled"], [1, "pi", "pi-save"], [1, "unsaved-indicator"], [1, "alert", "alert-danger"], [1, "validation-summary"], [1, "designer-content"], ["class", "palette-panel", 4, "ngIf"], [1, "canvas-panel"], [1, "loading-overlay"], [3, "nodes", "selectedNodeId", "isReadOnly"], [1, "config-rail"], ["type", "button", 1, "config-toggle", 3, "click"], [1, "pi", 3, "ngClass"], [1, "config-panel"], [1, "designer-footer"], [1, "footer-left"], [1, "status-item"], [1, "pi", "pi-check-circle"], [1, "footer-right"], ["type", "text", "placeholder", "Workflow Name", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["type", "text", "placeholder", "Description", "placement", "bottom", 1, "form-control", 3, "ngModelChange", "ngModel", "tooltip", "disabled"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "readOnlyInput", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder", "filterDropdown"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "readOnlyInput", "dropdownOptionValue", "dropdownOptionId", "inputPlaceholder"], [1, "pi", "pi-circle-fill"], [1, "pi", "pi-times-circle"], ["type", "button", 1, "validation-summary-toggle", 3, "click"], [1, "pi", "pi-exclamation-triangle"], [3, "focusable"], [3, "click"], [1, "palette-panel"], [3, "nodeAdded"], [1, "pi", "pi-spin", "pi-spinner"], [3, "nodeSelected", "nodeDeleted", "nodesUpdated", "nodes", "selectedNodeId", "isReadOnly"], [3, "node", "entityType", "isReadOnly"], [1, "no-selection"], [3, "nodeUpdated", "closed", "node", "entityType", "isReadOnly"], [1, "pi", "pi-info-circle"], [1, "badge", 3, "ngClass"]], template: function(t, n) {
      t & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3), C("click", function() {
        return n.goBack();
      }), y(4, "i", 4), g(5, " Back "), l(), S(6, Ft, 5, 19, "div", 5), l(), s(7, "div", 6)(8, "button", 7), C("click", function() {
        return n.autoLayout();
      }), y(9, "i", 8), g(10, " Auto Layout "), l(), s(11, "button", 9), C("click", function() {
        return n.saveWorkflow();
      }), y(12, "i", 10), g(13), l(), S(14, Wt, 3, 0, "span", 11), l()(), S(15, Lt, 3, 1, "div", 12)(16, $t, 7, 3, "div", 13), s(17, "div", 14), S(18, Yt, 2, 0, "div", 15), s(19, "div", 16), S(20, jt, 4, 0, "div", 17)(21, Bt, 1, 3, "app-workflow-canvas", 18), l(), s(22, "div", 19)(23, "button", 20), C("click", function() {
        return n.toggleConfigPanel();
      }), y(24, "i", 21), s(25, "span"), g(26), l()(), S(27, Gt, 3, 1, "div", 22), l()(), s(28, "div", 23)(29, "div", 24)(30, "span", 25), y(31, "i", 8), g(32), l(), s(33, "span", 25), y(34, "i", 26), g(35), l()(), s(36, "div", 27), S(37, Jt, 3, 2, "span", 25), l()()()), t & 2 && (d(6), P(n.workflow() ? 6 : -1), d(5), _("disabled", !n.canSave() || n.isReadOnly()), d(2), D(" ", n.isSaving() ? "Saving..." : "Save", " "), d(), P(n.isDirty() ? 14 : -1), d(), P(n.error() ? 15 : -1), d(), P(!n.isReadOnly() && !n.isValid() ? 16 : -1), d(2), _("ngIf", !n.isReadOnly()), d(2), P(n.isLoading() ? 20 : 21), d(2), R("open", n.isConfigPanelOpen()), d(), R("disabled", !n.selectedNode() && !n.isConfigPanelOpen()), V("aria-expanded", n.isConfigPanelOpen())("aria-label", n.isConfigPanelOpen() ? "Hide node configuration" : "Show node configuration"), d(), _("ngClass", n.isConfigPanelOpen() ? "pi-angle-right" : "pi-angle-left"), d(2), Y(n.isConfigPanelOpen() ? "Hide config" : "Show config"), d(), P(n.isConfigPanelOpen() ? 27 : -1), d(5), D(" ", n.nodes().length, " nodes "), d(2), R("text-success", n.isValid())("text-danger", !n.isValid()), d(), D(" ", n.isValid() ? "Valid" : "Invalid", " "), d(2), P(n.workflow() ? 37 : -1));
    }, dependencies: [K, Ae, ee, _e, me, ue, ge, Kt, Zt, en, we, he, ve], styles: ['.workflow-designer[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100vh;background:var(--bg-color, #f5f5f5)}.designer-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1.5rem;background:#fff;border-bottom:1px solid var(--border-color, #e0e0e0);box-shadow:0 2px 4px #0000000d}.header-left[_ngcontent-%COMP%], .header-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem}.workflow-metadata[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center}.workflow-metadata[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .workflow-metadata[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{border:1px solid #e0e0e0;font-size:.875rem;padding:.375rem .5rem;border-radius:4px}.workflow-metadata[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .workflow-metadata[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{outline:2px solid #007bff;border-color:#007bff}.workflow-metadata[_ngcontent-%COMP%]   input[placeholder="Workflow Name"][_ngcontent-%COMP%]{font-weight:600;font-size:1rem;min-width:200px}.validation-errors[_ngcontent-%COMP%]{padding:.5rem 1rem;background:#fff3cd;border-bottom:1px solid #ffc107;max-height:80px;overflow-y:auto;font-size:.8rem}.validation-errors[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:.25rem 0 0;padding-left:1.25rem;display:flex;flex-wrap:wrap;gap:1rem}.validation-errors[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{margin:0}.designer-content[_ngcontent-%COMP%]{display:flex;flex:1;overflow:hidden}.palette-panel[_ngcontent-%COMP%]{width:250px;background:#fff;border-right:1px solid var(--border-color, #e0e0e0);overflow-y:auto}.canvas-panel[_ngcontent-%COMP%]{flex:1;position:relative;overflow:hidden;background:var(--canvas-bg, #fafafa)}.config-rail[_ngcontent-%COMP%]{display:flex;align-items:stretch;background:transparent;border-left:1px solid var(--border-color, #e0e0e0)}.config-rail.open[_ngcontent-%COMP%]{background:#fff}.config-toggle[_ngcontent-%COMP%]{width:44px;border:none;border-left:1px solid var(--border-color, #e0e0e0);background:#fff;color:#495057;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem .5rem;transition:background .2s ease,color .2s ease}.config-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{writing-mode:vertical-rl;transform:rotate(180deg);font-size:.75rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase}.config-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.9rem}.config-toggle[_ngcontent-%COMP%]:hover:not(.disabled){background:#f3f7ff;color:#0056b3}.config-toggle.disabled[_ngcontent-%COMP%]{cursor:default;color:#adb5bd}.loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#ffffffe6}.loading-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:3rem;color:#007bff;margin-bottom:1rem}.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1.1rem;color:var(--text-secondary)}.config-panel[_ngcontent-%COMP%]{width:350px;background:#fff;overflow-y:auto}.no-selection[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--text-secondary)}.no-selection[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:3rem;margin-bottom:1rem;opacity:.5}.no-selection[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:1rem}.designer-footer[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1.5rem;background:#fff;border-top:1px solid var(--border-color, #e0e0e0);font-size:.875rem}.footer-left[_ngcontent-%COMP%], .footer-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem}.status-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;color:var(--text-secondary)}.status-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.status-item.text-success[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#28a745}.status-item.text-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#dc3545}.badge[_ngcontent-%COMP%]{padding:.4rem 1.2rem;border-radius:20px;font-size:.75rem;font-weight:800;letter-spacing:.5px;text-transform:uppercase;box-shadow:0 2px 4px #0000000d}.badge.badge-active[_ngcontent-%COMP%]{background:#e6f4ea;color:#1e8e3e}.badge.badge-draft[_ngcontent-%COMP%]{background:#fef7e0;color:#f29900}.badge.badge-inactive[_ngcontent-%COMP%]{background:#fce8e6;color:#d93025}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled){background:#0056b3}.btn.btn-outline-primary[_ngcontent-%COMP%]{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn.btn-outline-secondary[_ngcontent-%COMP%]{background:transparent;color:#6c757d;border:1px solid #6c757d}.btn.btn-outline-secondary[_ngcontent-%COMP%]:hover{background:#6c757d;color:#fff}.alert[_ngcontent-%COMP%]{padding:.75rem;border-radius:4px;margin:.5rem 1.5rem;font-size:.9rem}.alert.alert-danger[_ngcontent-%COMP%]{background:#f8d7da;color:#721c24;border:1px solid #f5c6cb}.alert.alert-warning[_ngcontent-%COMP%]{background:#fff3cd;color:#856404;border:1px solid #ffc107}.form-control[_ngcontent-%COMP%]{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}.unsaved-indicator[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.35rem;color:#9a6700;font-size:.78rem;white-space:nowrap}.unsaved-indicator[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.45rem}.validation-summary[_ngcontent-%COMP%]{background:#fff8e6;border-bottom:1px solid #f0cf77;color:#684b00}.validation-summary[_ngcontent-%COMP%]   .validation-summary-toggle[_ngcontent-%COMP%]{width:100%;padding:.65rem 1.5rem;border:0;background:transparent;color:inherit;display:flex;justify-content:space-between;align-items:center;font-weight:600;cursor:pointer}.validation-summary[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:0;padding:0 2.75rem .75rem;font-size:.82rem}.validation-summary[_ngcontent-%COMP%]   li.focusable[_ngcontent-%COMP%]{cursor:pointer;text-decoration:underline;text-underline-offset:2px}'] });
  }
  return i;
})();
export { vn as WorkflowDesignerComponent };
