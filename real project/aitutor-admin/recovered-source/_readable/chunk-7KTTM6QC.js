import { Ib as j, P as K, Za as Y, hc as l, ic as h, kc as g, lc as W } from "./chunk-5S4GQOVQ.js";
import { E as q, c as Q, h as z, m as H } from "./chunk-DHALEJER.js";
import { $b as v, Fa as _, Ga as m, Gc as P, Gd as U, Jb as b, Kc as I, Lc as k, Nb as f, Pb as T, Ra as V, Rd as G, Sa as M, Ub as O, Vb as N, Xb as B, Yb as R, Zb as a, _b as p, dc as x, gc as C, ic as r, od as S, qb as s, qd as $, ra as L, va as A, wc as u, yc as D, zb as F } from "./chunk-PUA2KXK5.js";
import { a as y, b as w } from "./chunk-UD2GZIDF.js";
var J = () => [];
function ee(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "div", 2)(1, "span", 9), u(2, "Match:"), p(), a(3, "button", 10), C("click", function() {
      _(e);
      let n = r();
      return m(n.toggleLogicalOperator());
    }), a(4, "span", 11), u(5, " ALL "), p(), a(6, "span", 12), u(7, "/"), p(), a(8, "span", 11), u(9, " ANY "), p()()();
  }
  if (i & 2) {
    let e = r();
    s(3), T("active", e.logicalOperator() === e.LogicalOperator.AND), f("disabled", e.isReadOnly()), s(), T("active", e.logicalOperator() === e.LogicalOperator.AND), s(4), T("active", e.logicalOperator() === e.LogicalOperator.OR);
  }
}
function te(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "button", 14), C("click", function() {
      _(e);
      let n = r(2);
      return m(n.addCondition());
    }), v(1, "i", 15), u(2, " Add Condition "), p();
  }
}
function ne(i, c) {
  if (i & 1 && (a(0, "div", 4), v(1, "i", 8), a(2, "p"), u(3, "No conditions defined"), p(), b(4, te, 3, 0, "button", 13), p()), i & 2) {
    let e = r();
    s(4), f("ngIf", !e.isReadOnly());
  }
}
function oe(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "button", 25), C("click", function() {
      _(e);
      let n = r().$index, o = r(2);
      return m(o.toggleConditionLogic(n));
    }), u(1), p();
  }
  if (i & 2) {
    let e = r().$index, t = r(2);
    T("or-operator", t.getConditionLogic(e) === t.LogicalOperator.OR), f("disabled", t.isReadOnly()), s(), D(" ", t.getConditionLogic(e), " ");
  }
}
function ie(i, c) {
  if (i & 1) {
    let e = x();
    P(0), a(1, "app-input", 21), C("optionSelected", function(n) {
      _(e);
      let o = r(2).$index, d = r(2);
      return m(d.updateConditionValue(o, n));
    }), p();
  }
  if (i & 2) {
    let e = r(2).$implicit, t = r(2), n = t.allFieldOptions()[e.leftKey];
    s(), f("dropdownData", n || k(8, J))("ngModel", e.rightValue)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Value")("inputPlaceholder", "Select Value")("filterDropdown", true)("readOnlyInput", t.isReadOnly());
  }
}
function re(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "app-input", 29), C("ngModelChange", function(n) {
      _(e);
      let o = r(2).$index, d = r(2);
      return m(d.updateConditionValue(o, n));
    }), p();
  }
  if (i & 2) {
    let e = r(2).$implicit, t = r(2);
    f("inputLabel", "Value")("ngModel", e.rightValue)("inputPlaceholder", t.getValuePlaceholder(e));
  }
}
function le(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "div", 28)(1, "label"), u(2, "Value"), p(), a(3, "input", 30), C("ngModelChange", function(n) {
      _(e);
      let o = r(2).$index, d = r(2);
      return m(d.updateConditionValue(o, n));
    }), p()();
  }
  if (i & 2) {
    let e = r(2).$implicit, t = r(2);
    s(3), f("ngModel", e.rightValue)("disabled", t.isReadOnly());
  }
}
function ae(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "app-input", 29), C("ngModelChange", function(n) {
      _(e);
      let o = r(2).$index, d = r(2);
      return m(d.updateConditionValue(o, n));
    }), p();
  }
  if (i & 2) {
    let e = r(2).$implicit, t = r(2);
    f("inputLabel", "Value")("ngModel", e.rightValue)("inputPlaceholder", t.getValuePlaceholder(e));
  }
}
function de(i, c) {
  if (i & 1 && (a(0, "div", 23), P(1), b(2, ie, 2, 9, "app-input", 26)(3, re, 1, 3, "app-input", 27)(4, le, 4, 2, "div", 28)(5, ae, 1, 3, "app-input", 27), p()), i & 2) {
    let e = r().$implicit, t = r(2), n = t.getFieldMetadata(e.leftKey);
    s(2), O(n != null && n.lookupCategory ? 2 : e.type === t.FieldType.NUMBER ? 3 : e.type === t.FieldType.DATE ? 4 : 5);
  }
}
function pe(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "div", 31)(1, "button", 32), C("click", function() {
      _(e);
      let n = r().$index, o = r(2);
      return m(o.removeCondition(n));
    }), v(2, "i", 33), p()();
  }
}
function se(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "div", 16), b(1, oe, 2, 4, "button", 17), a(2, "div", 18)(3, "div", 19)(4, "div", 20)(5, "app-input", 21), C("optionSelected", function(n) {
      let o = _(e).$index, d = r(2);
      return m(d.updateConditionField(o, n));
    }), p()(), a(6, "div", 20)(7, "app-input", 21), C("optionSelected", function(n) {
      let o = _(e).$index, d = r(2);
      return m(d.updateConditionOperator(o, n));
    }), p()()(), a(8, "div", 22)(9, "div", 20), b(10, de, 6, 1, "div", 23), p(), b(11, pe, 3, 0, "div", 24), p()()();
  }
  if (i & 2) {
    let e = c.$implicit, t = c.$index, n = r(2);
    s(), O(t > 0 ? 1 : -1), s(4), f("dropdownData", n.availableFields())("ngModel", e.leftKey)("dropdownOptionValue", "label")("dropdownOptionId", "key")("inputLabel", "Field")("inputPlaceholder", "Select Field")("filterDropdown", true)("readOnlyInput", n.isReadOnly()), s(2), f("dropdownData", n.operatorsByFieldTypeOptions()[(e.type || n.FieldType.STRING).toLowerCase()] || k(19, J))("ngModel", e.operator)("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Operator")("inputPlaceholder", "Select Operator")("filterDropdown", true)("readOnlyInput", n.isReadOnly()), s(3), O(n.shouldShowValueInput(e) ? 10 : -1), s(), f("ngIf", !n.isReadOnly());
  }
}
function ce(i, c) {
  if (i & 1 && B(0, se, 12, 20, "div", 16, N), i & 2) {
    let e = r();
    R(e.conditions());
  }
}
function ue(i, c) {
  if (i & 1) {
    let e = x();
    a(0, "div", 5)(1, "button", 34), C("click", function() {
      _(e);
      let n = r();
      return m(n.addCondition());
    }), v(2, "i", 15), u(3, " Add Condition "), p()();
  }
}
function ge(i, c) {
  i & 1 && u(0, " Conditions will be evaluated sequentially from top to bottom ");
}
function _e(i, c) {
  i & 1 && u(0, " All conditions must be true for the workflow to proceed ");
}
function me(i, c) {
  i & 1 && u(0, " Any condition can be true for the workflow to proceed ");
}
var ve = (() => {
  class i {
    conditions = M([]);
    logicalOperator = M(h.AND);
    entityType = M("CASE");
    isReadOnly = M(false);
    conditionsChange = V();
    logicalOperatorChange = V();
    Operator = l;
    LogicalOperator = h;
    FieldType = g;
    caseDetailsService = L(Y);
    workflowMetadataService = L(W);
    operatorsByType = { [g.STRING]: [l.EQUALS, l.NOT_EQUALS, l.CONTAINS, l.GREATER_THAN, l.LESS_THAN], [g.NUMBER]: [l.EQUALS, l.NOT_EQUALS, l.GREATER_THAN, l.LESS_THAN, l.GREATER_THAN_OR_EQUAL, l.LESS_THAN_OR_EQUAL], [g.DATE]: [l.EQUALS, l.NOT_EQUALS, l.GREATER_THAN, l.LESS_THAN], [g.BOOLEAN]: [l.EQUALS, l.NOT_EQUALS] };
    availableFields = S(() => this.workflowMetadataService.entityFields()[this.entityType()] || []);
    lookupOptions = F({});
    allFieldOptions = S(() => {
      let e = {}, t = this.availableFields(), n = this.lookupOptions();
      return t.forEach((o) => {
        o.lookupCategory && n[o.lookupCategory] && (e[o.key] = n[o.lookupCategory]);
      }), e;
    });
    operatorsByFieldTypeOptions = S(() => {
      let e = {};
      return Object.entries(this.operatorsByType).forEach(([t, n]) => {
        e[t.toLowerCase()] = n.map((o) => ({ label: this.getOperatorLabel(o), value: o }));
      }), e;
    });
    constructor() {
      $(() => {
        let e = this.conditions(), t = this.availableFields();
        t.length > 0 && e.forEach((n) => {
          let o = t.find((d) => d.key === n.leftKey);
          o?.lookupCategory && this.loadLookupOptions(o.lookupCategory);
        });
      });
    }
    ngOnInit() {
      this.workflowMetadataService.getEntityFieldsMetadata().subscribe({ error: (e) => console.error("ExpressionBuilder: Failed to load field metadata", e) });
    }
    addCondition() {
      let t = this.availableFields()[0], n = { leftKey: t?.key || "priority", operator: l.EQUALS, rightValue: "", type: t?.type || g.STRING };
      t?.lookupCategory && this.loadLookupOptions(t.lookupCategory);
      let o = [...this.conditions(), n];
      this.conditionsChange.emit(o);
    }
    removeCondition(e) {
      let t = this.conditions().filter((n, o) => o !== e);
      this.conditionsChange.emit(t);
    }
    updateConditionField(e, t) {
      let n = this.availableFields().find((d) => d.key === t);
      if (!n) return;
      n.lookupCategory && this.loadLookupOptions(n.lookupCategory);
      let o = this.conditions().map((d, E) => {
        if (E === e) {
          let X = String(n.type || g.STRING).toLowerCase(), Z = this.operatorsByType[X] || this.operatorsByType[g.STRING];
          return w(y({}, d), { leftKey: t, type: n.type, operator: Z[0], rightValue: "" });
        }
        return d;
      });
      this.conditionsChange.emit(o);
    }
    updateConditionOperator(e, t) {
      let n = this.conditions().map((o, d) => d === e ? w(y({}, o), { operator: t }) : o);
      this.conditionsChange.emit(n);
    }
    canAddCondition() {
      let e = this.conditions();
      return e.length === 0 ? true : e.every((t) => !t.leftKey || !t.operator ? false : this.shouldShowValueInput(t) ? t.rightValue !== void 0 && t.rightValue !== null && t.rightValue !== "" : true);
    }
    updateConditionValue(e, t) {
      let n = this.conditions().map((o, d) => {
        if (d === e) {
          let E = t;
          return o.type === g.NUMBER && t !== "" && (E = Number(t)), w(y({}, o), { rightValue: E });
        }
        return o;
      });
      this.conditionsChange.emit(n);
    }
    toggleLogicalOperator() {
      let e = this.logicalOperator() === h.AND ? h.OR : h.AND, t = this.conditions().map((n, o) => o > 0 ? w(y({}, n), { logic: e }) : n);
      this.conditionsChange.emit(t), this.logicalOperatorChange.emit(e);
    }
    getConditionLogic(e) {
      return this.conditions()[e].logic || this.logicalOperator() || h.AND;
    }
    toggleConditionLogic(e) {
      let n = this.getConditionLogic(e) === h.AND ? h.OR : h.AND, o = this.conditions().map((d, E) => E === e ? w(y({}, d), { logic: n }) : d);
      this.conditionsChange.emit(o);
    }
    isMixedLogic() {
      if (this.conditions().length <= 1) return false;
      let e = this.getConditionLogic(1);
      for (let t = 2; t < this.conditions().length; t++) if (this.getConditionLogic(t) !== e) return true;
      return false;
    }
    getOperatorsForCondition(e) {
      let t = String(e.type || g.STRING).toLowerCase();
      return this.operatorsByType[t] || this.operatorsByType[g.STRING];
    }
    getOperatorOptions(e) {
      return this.getOperatorsForCondition(e).map((t) => ({ label: this.getOperatorLabel(t), value: t }));
    }
    getFieldLabel(e) {
      return this.availableFields().find((t) => t.key === e)?.label || e;
    }
    loadLookupOptions(e) {
      this.lookupOptions()[e] || this.caseDetailsService.getDropdownDataUsingFieldId(e).subscribe({ next: (t) => {
        if (!t.hasError && t.data) {
          let n = t.data.map((o) => ({ label: o.valueDesc || o.value || o.id, value: o.id || o.value }));
          this.lookupOptions.update((o) => w(y({}, o), { [e]: n }));
        }
      }, error: (t) => console.error(`Failed to load lookup for ${e}`, t) });
    }
    getFieldMetadata(e) {
      return this.availableFields().find((t) => t.key === e);
    }
    getFieldOptions(e) {
      return this.allFieldOptions()[e] || null;
    }
    getOperatorLabel(e) {
      return { [l.EQUALS]: "Equals", [l.NOT_EQUALS]: "Not Equals", [l.GREATER_THAN]: "Greater Than", [l.LESS_THAN]: "Less Than", [l.GREATER_THAN_OR_EQUAL]: "Greater Than or Equal", [l.LESS_THAN_OR_EQUAL]: "Less Than or Equal", [l.CONTAINS]: "Contains" }[e];
    }
    shouldShowValueInput(e) {
      return true;
    }
    getValuePlaceholder(e) {
      switch (e.type) {
        case g.NUMBER:
          return "Enter number";
        case g.DATE:
          return "Enter date (YYYY-MM-DD)";
        default:
          return "Enter value";
      }
    }
    getSelectedValueLabel(e) {
      if (!e.rightValue && e.rightValue !== 0) return "";
      let t = this.getFieldOptions(e.leftKey);
      if (t) {
        let n = t.find((o) => String(o.value) === String(e.rightValue));
        return n ? n.label : String(e.rightValue);
      }
      return String(e.rightValue);
    }
    static \u0275fac = function(t) {
      return new (t || i)();
    };
    static \u0275cmp = A({ type: i, selectors: [["app-expression-builder"]], inputs: { conditions: [1, "conditions"], logicalOperator: [1, "logicalOperator"], entityType: [1, "entityType"], isReadOnly: [1, "isReadOnly"] }, outputs: { conditionsChange: "conditionsChange", logicalOperatorChange: "logicalOperatorChange" }, standalone: true, features: [I], decls: 16, vars: 4, consts: [[1, "expression-builder"], [1, "builder-header"], [1, "logical-operator-toggle"], [1, "conditions-list"], [1, "empty-state"], [1, "builder-footer"], [1, "help-section"], [1, "help-item"], [1, "pi", "pi-info-circle"], [1, "toggle-label"], [1, "toggle-btn", 3, "click", "disabled"], [1, "toggle-option"], [1, "toggle-divider"], ["class", "btn btn-sm btn-primary", 3, "click", 4, "ngIf"], [1, "btn", "btn-sm", "btn-primary", 3, "click"], [1, "pi", "pi-plus"], [1, "condition-row"], ["type", "button", 1, "logical-badge-toggle", 3, "or-operator", "disabled"], [1, "condition-fields"], [1, "d-flex", "flex-column", "flex-md-row", "gap-3", "w-100", "mb-3"], [1, "flex-grow-1", "w-100"], ["inputType", "dropdown", 3, "optionSelected", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], [1, "d-flex", "align-items-end", "gap-3", "w-100"], [1, "w-100"], ["class", "pb-1", 4, "ngIf"], ["type", "button", 1, "logical-badge-toggle", 3, "click", "disabled"], ["inputType", "dropdown", 3, "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "readOnlyInput"], ["inputType", "text", 3, "inputLabel", "ngModel", "inputPlaceholder"], [1, "form-group", "mb-0"], ["inputType", "text", 3, "ngModelChange", "inputLabel", "ngModel", "inputPlaceholder"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "pb-1"], ["title", "Remove condition", 1, "btn-icon", "btn-danger", "mt-1", "btn-square-40", 3, "click"], [1, "pi", "pi-trash"], [1, "btn", "btn-sm", "btn-outline-primary", 3, "click"]], template: function(t, n) {
      t & 1 && (a(0, "div", 0)(1, "div", 1)(2, "h4"), u(3, "Conditions"), p(), b(4, ee, 10, 7, "div", 2), p(), a(5, "div", 3), b(6, ne, 5, 1, "div", 4)(7, ce, 2, 0), p(), b(8, ue, 4, 0, "div", 5), a(9, "div", 6)(10, "div", 7), v(11, "i", 8), a(12, "span"), b(13, ge, 1, 0)(14, _e, 1, 0)(15, me, 1, 0), p()()()()), t & 2 && (s(4), O(n.conditions().length > 1 ? 4 : -1), s(2), O(n.conditions().length === 0 ? 6 : 7), s(2), O(n.conditions().length > 0 && n.canAddCondition() && !n.isReadOnly() ? 8 : -1), s(5), O(n.isMixedLogic() ? 13 : n.logicalOperator() === n.LogicalOperator.AND ? 14 : 15));
    }, dependencies: [G, U, q, Q, z, H, K, j], styles: [".expression-builder[_ngcontent-%COMP%]{padding:1rem;background:#f8f9fa;border-radius:4px;border:1px solid var(--border-color, #e0e0e0)}.builder-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}.builder-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:.9rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--text-secondary)}.logical-operator-toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.logical-operator-toggle[_ngcontent-%COMP%]   .toggle-label[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary)}.toggle-btn[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:600;transition:all .2s ease}.toggle-btn[_ngcontent-%COMP%]:hover{border-color:#007bff}.toggle-option[_ngcontent-%COMP%]{color:var(--text-secondary);transition:color .2s ease}.toggle-option.active[_ngcontent-%COMP%]{color:#007bff}.toggle-divider[_ngcontent-%COMP%]{color:var(--border-color, #e0e0e0)}.conditions-list[_ngcontent-%COMP%]{margin-bottom:1rem}.empty-state[_ngcontent-%COMP%]{text-align:center;padding:2rem;background:#fff;border:2px dashed var(--border-color, #e0e0e0);border-radius:4px}.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:2rem;color:var(--text-secondary);margin-bottom:.5rem}.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.5rem 0 1rem;color:var(--text-secondary)}.condition-row[_ngcontent-%COMP%]{margin-bottom:.75rem}.logical-badge[_ngcontent-%COMP%]{display:inline-block;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem}.logical-badge-toggle[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.25rem;padding:.25rem .75rem;background:#007bff;color:#fff;font-size:.75rem;font-weight:600;border-radius:12px;margin-bottom:.5rem;border:none;cursor:pointer;transition:all .2s ease;outline:none}.logical-badge-toggle[_ngcontent-%COMP%]:hover{background:#0056b3;transform:scale(1.05)}.logical-badge-toggle.or-operator[_ngcontent-%COMP%]{background:#28a745}.logical-badge-toggle.or-operator[_ngcontent-%COMP%]:hover{background:#1e7e34}.condition-fields[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem;padding:1rem;background:#fff;border:1px solid var(--border-color, #e0e0e0);border-radius:4px}.field-group[_ngcontent-%COMP%]{display:flex;flex-direction:column}.field-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--text-secondary);margin-bottom:.25rem;text-transform:uppercase;letter-spacing:.5px}.remove-group[_ngcontent-%COMP%]{display:flex;align-items:flex-end}.form-control[_ngcontent-%COMP%]{padding:.5rem;border:1px solid var(--border-color, #e0e0e0);border-radius:4px;font-size:.875rem}.form-control[_ngcontent-%COMP%]:focus{outline:none;border-color:#007bff}.btn[_ngcontent-%COMP%]{padding:.5rem 1rem;border:none;border-radius:4px;cursor:pointer;font-size:.875rem;font-weight:500;transition:all .2s ease;display:inline-flex;align-items:center;gap:.5rem}.btn.btn-sm[_ngcontent-%COMP%]{padding:.375rem .75rem;font-size:.8125rem}.btn.btn-primary[_ngcontent-%COMP%]{background:#007bff;color:#fff}.btn.btn-primary[_ngcontent-%COMP%]:hover{background:#0056b3}.btn.btn-outline-primary[_ngcontent-%COMP%]{background:transparent;color:#007bff;border:1px solid #007bff}.btn.btn-outline-primary[_ngcontent-%COMP%]:hover{background:#007bff;color:#fff}.btn-icon[_ngcontent-%COMP%]{width:36px;height:36px;padding:0;border:1px solid var(--border-color, #e0e0e0);background:#fff;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s ease}.btn-icon.btn-danger[_ngcontent-%COMP%]{color:#dc3545}.btn-icon.btn-danger[_ngcontent-%COMP%]:hover{background:#dc3545;color:#fff;border-color:#dc3545}.btn-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.875rem}.btn-square-40[_ngcontent-%COMP%]{width:40px!important;height:40px!important}.builder-footer[_ngcontent-%COMP%]{padding-top:.75rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-section[_ngcontent-%COMP%]{margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border-color, #e0e0e0)}.help-item[_ngcontent-%COMP%]{display:flex;align-items:start;gap:.5rem;font-size:.8125rem;color:var(--text-secondary)}.help-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#007bff;margin-top:.125rem}.condition-fields[_ngcontent-%COMP%]   .flex-grow-1[_ngcontent-%COMP%]{min-width:0}[_nghost-%COMP%]     .p-dropdown{width:100%!important;display:flex!important;align-items:center!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label{padding:.5rem!important;font-size:.875rem!important;height:100%!important;display:block!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;line-height:1.5!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label.p-placeholder{color:#999!important}"] });
  }
  return i;
})();
export { ve as a };
