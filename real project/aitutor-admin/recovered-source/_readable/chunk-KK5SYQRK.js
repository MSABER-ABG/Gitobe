import { a as Q, b as R, c as re, d as z } from "./chunk-APXUKP6H.js";
import { b as Xe } from "./chunk-GWP6E3B7.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import { a as Je } from "./chunk-2B3HLOVS.js";
import { $ as je, Ib as tt, Xa as Ze, Z as P, _ as He, ba as Ge, ca as Ke, ea as Qe, eb as et, fa as ze, ja as oe, ka as We, l as Be, q as qe, r as $e, s as ne, sa as Ye, w as ae, x as Ue } from "./chunk-5S4GQOVQ.js";
import { g as Pe, i as Re } from "./chunk-TUP6XBKB.js";
import { D as Ae, F as Ne, a as Ee, e as d, h as Me, i as Oe, n as Fe, s as Ve, t as ke, u as Le, v as De } from "./chunk-DHALEJER.js";
import { $b as C, Ed as Ie, Fa as h, Fd as j, Ga as _, Gb as fe, Gd as G, Jb as m, Jc as be, Kc as ye, Kd as Se, Lc as U, Ld as we, M as F, Mb as O, Mc as N, Nb as o, Oa as V, Pb as he, Pc as xe, Rb as ee, Rd as K, Ta as me, Zb as s, _b as l, ac as _e, bc as ge, cc as Ce, da as pe, dc as w, ea as M, f as se, ga as D, gc as y, ic as c, jd as H, ka as de, ma as ce, md as k, nd as ie, oc as ve, pc as te, qb as a, qc as q, r as L, rb as T, rc as $, s as X, va as B, wa as ue, wc as g, wd as Te, xc as I, y as Z, yc as A } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as Y, b as J } from "./chunk-UD2GZIDF.js";
var ot = ["inputtext"], rt = ["container"], lt = (n, u, e, t) => ({ "p-chips p-component p-input-wrapper": true, "p-disabled": n, "p-focus": u, "p-inputwrapper-filled": e, "p-inputwrapper-focus": t }), st = (n) => ({ "p-inputtext p-chips-multiple-container": true, "p-variant-filled": n }), pt = (n) => ({ "p-chips-clearable": n }), dt = (n) => ({ "p-chips-token": true, "p-focus": n }), ct = (n) => ({ $implicit: n });
function ut(n, u) {
  n & 1 && Ce(0);
}
function mt(n, u) {
  if (n & 1 && (s(0, "span", 12), g(1), l()), n & 2) {
    let e = c().$implicit, t = c();
    O("data-pc-section", "label"), a(), I(t.field ? t.resolveFieldData(e, t.field) : e);
  }
}
function ft(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "TimesCircleIcon", 15), y("click", function(i) {
      h(e);
      let r = c(2).index, p = c();
      return _(p.removeItem(i, r));
    }), l();
  }
  n & 2 && (o("styleClass", "p-chips-token-icon"), O("data-pc-section", "removeTokenIcon")("aria-hidden", true));
}
function ht(n, u) {
}
function _t(n, u) {
  n & 1 && m(0, ht, 0, 0, "ng-template");
}
function gt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "span", 16), y("click", function(i) {
      h(e);
      let r = c(2).index, p = c();
      return _(p.removeItem(i, r));
    }), m(1, _t, 1, 0, null, 17), l();
  }
  if (n & 2) {
    let e = c(3);
    O("data-pc-section", "removeTokenIcon")("aria-hidden", true), a(), o("ngTemplateOutlet", e.removeTokenIconTemplate);
  }
}
function Ct(n, u) {
  if (n & 1 && (_e(0), m(1, ft, 1, 3, "TimesCircleIcon", 13)(2, gt, 2, 3, "span", 14), ge()), n & 2) {
    let e = c(2);
    a(), o("ngIf", !e.removeTokenIconTemplate), a(), o("ngIf", e.removeTokenIconTemplate);
  }
}
function vt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "li", 9, 2), y("click", function(i) {
      let r = h(e).$implicit, p = c();
      return _(p.onItemClick(i, r));
    })("contextmenu", function(i) {
      let r = h(e).$implicit, p = c();
      return _(p.onItemContextMenu(i, r));
    }), m(2, ut, 1, 0, "ng-container", 10)(3, mt, 2, 2, "span", 11)(4, Ct, 3, 2, "ng-container", 8), l();
  }
  if (n & 2) {
    let e = u.$implicit, t = u.index, i = c();
    o("ngClass", N(12, dt, i.focusedIndex === t)), O("id", i.id + "_chips_item_" + t)("ariaLabel", e)("aria-selected", true)("aria-setsize", i.value.length)("aria-posinset", t + 1)("data-p-focused", i.focusedIndex === t)("data-pc-section", "token"), a(2), o("ngTemplateOutlet", i.itemTemplate)("ngTemplateOutletContext", N(14, ct, e)), a(), o("ngIf", !i.itemTemplate), a(), o("ngIf", !i.disabled);
  }
}
function bt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "TimesIcon", 15), y("click", function() {
      h(e);
      let i = c(2);
      return _(i.clear());
    }), l();
  }
  n & 2 && o("styleClass", "p-chips-clear-icon");
}
function yt(n, u) {
}
function xt(n, u) {
  n & 1 && m(0, yt, 0, 0, "ng-template");
}
function Tt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "span", 19), y("click", function() {
      h(e);
      let i = c(2);
      return _(i.clear());
    }), m(1, xt, 1, 0, null, 17), l();
  }
  if (n & 2) {
    let e = c(2);
    a(), o("ngTemplateOutlet", e.clearIconTemplate);
  }
}
function It(n, u) {
  if (n & 1 && (s(0, "li"), m(1, bt, 1, 1, "TimesIcon", 13)(2, Tt, 2, 1, "span", 18), l()), n & 2) {
    let e = c();
    a(), o("ngIf", !e.clearIconTemplate), a(), o("ngIf", e.clearIconTemplate);
  }
}
var St = { provide: Ee, useExisting: de(() => wt), multi: true }, wt = (() => {
  class n {
    document;
    el;
    cd;
    config;
    style;
    styleClass;
    disabled;
    field;
    placeholder;
    max;
    maxLength;
    ariaLabel;
    ariaLabelledBy;
    tabindex;
    inputId;
    allowDuplicate = true;
    caseSensitiveDuplication = true;
    inputStyle;
    inputStyleClass;
    addOnTab;
    addOnBlur;
    separator;
    showClear = false;
    autofocus;
    variant = "outlined";
    onAdd = new V();
    onRemove = new V();
    onFocus = new V();
    onBlur = new V();
    onChipClick = new V();
    onChipContextMenu = new V();
    onClear = new V();
    inputViewChild;
    containerViewChild;
    templates;
    itemTemplate;
    removeTokenIconTemplate;
    clearIconTemplate;
    value;
    onModelChange = () => {
    };
    onModelTouched = () => {
    };
    valueChanged;
    id = Be();
    focused;
    focusedIndex;
    filled;
    get focusedOptionId() {
      return this.focusedIndex !== null ? `${this.id}_chips_item_${this.focusedIndex}` : null;
    }
    get isMaxedOut() {
      return this.max && this.value && this.max === this.value.length;
    }
    constructor(e, t, i, r) {
      this.document = e, this.el = t, this.cd = i, this.config = r;
    }
    ngAfterContentInit() {
      this.templates.forEach((e) => {
        switch (e.getType()) {
          case "item":
            this.itemTemplate = e.template;
            break;
          case "removetokenicon":
            this.removeTokenIconTemplate = e.template;
            break;
          case "clearicon":
            this.clearIconTemplate = e.template;
            break;
          default:
            this.itemTemplate = e.template;
            break;
        }
      }), this.updateFilledState();
    }
    onWrapperClick() {
      this.inputViewChild?.nativeElement.focus();
    }
    onContainerFocus() {
      this.focused = true;
    }
    onContainerBlur() {
      this.focusedIndex = -1, this.focused = false;
    }
    onContainerKeyDown(e) {
      switch (e.code) {
        case "ArrowLeft":
          this.onArrowLeftKeyOn();
          break;
        case "ArrowRight":
          this.onArrowRightKeyOn();
          break;
        case "Backspace":
          this.onBackspaceKeyOn(e);
          break;
        case "Space":
          this.focusedIndex !== null && this.value && this.value.length > 0 && this.onItemClick(e, this.value[this.focusedIndex]);
          break;
        default:
          break;
      }
    }
    onArrowLeftKeyOn() {
      this.inputViewChild.nativeElement.value.length === 0 && this.value && this.value.length > 0 && (this.focusedIndex = this.focusedIndex === null ? this.value.length - 1 : this.focusedIndex - 1, this.focusedIndex < 0 && (this.focusedIndex = 0));
    }
    onArrowRightKeyOn() {
      this.inputViewChild.nativeElement.value.length === 0 && this.value && this.value.length > 0 && (this.focusedIndex === this.value.length - 1 ? (this.focusedIndex = null, this.inputViewChild?.nativeElement.focus()) : this.focusedIndex++);
    }
    onBackspaceKeyOn(e) {
      this.focusedIndex !== null && this.removeItem(e, this.focusedIndex);
    }
    onInput() {
      this.updateFilledState(), this.focusedIndex = null;
    }
    onPaste(e) {
      this.disabled || (this.separator && ((e.clipboardData || this.document.defaultView.clipboardData).getData("Text").split(this.separator).forEach((i) => {
        this.addItem(e, i, true);
      }), this.inputViewChild.nativeElement.value = ""), this.updateFilledState());
    }
    updateFilledState() {
      !this.value || this.value.length === 0 ? this.filled = this.inputViewChild && this.inputViewChild.nativeElement && this.inputViewChild.nativeElement.value != "" : this.filled = true;
    }
    onItemClick(e, t) {
      this.onChipClick.emit({ originalEvent: e, value: t });
    }
    onItemContextMenu(e, t) {
      this.onChipContextMenu.emit({ originalEvent: e, value: t });
    }
    writeValue(e) {
      this.value = e, this.updateMaxedOut(), this.updateFilledState(), this.cd.markForCheck();
    }
    registerOnChange(e) {
      this.onModelChange = e;
    }
    registerOnTouched(e) {
      this.onModelTouched = e;
    }
    setDisabledState(e) {
      this.disabled = e, this.cd.markForCheck();
    }
    resolveFieldData(e, t) {
      if (e && t) {
        if (t.indexOf(".") == -1) return e[t];
        {
          let p = t.split("."), f = e;
          for (var i = 0, r = p.length; i < r; ++i) f = f[p[i]];
          return f;
        }
      } else return null;
    }
    onInputFocus(e) {
      this.focused = true, this.focusedIndex = null, this.onFocus.emit(e);
    }
    onInputBlur(e) {
      this.focused = false, this.focusedIndex = null, this.addOnBlur && this.inputViewChild.nativeElement.value && this.addItem(e, this.inputViewChild.nativeElement.value, false), this.onModelTouched(), this.onBlur.emit(e);
    }
    removeItem(e, t) {
      if (this.disabled) return;
      let i = this.value[t];
      this.value = this.value.filter((r, p) => p != t), this.focusedIndex = null, this.inputViewChild.nativeElement.focus(), this.onModelChange(this.value), this.onRemove.emit({ originalEvent: e, value: i }), this.updateFilledState(), this.updateMaxedOut();
    }
    addItem(e, t, i) {
      if (this.value = this.value || [], t && t.trim().length) {
        let r = this.caseSensitiveDuplication ? this.value.includes(t) : this.value.some((p) => p.toLowerCase() === t.toLowerCase());
        (this.allowDuplicate || !r) && !this.isMaxedOut && (this.value = [...this.value, t], this.onModelChange(this.value), this.onAdd.emit({ originalEvent: e, value: t }));
      }
      this.updateFilledState(), this.updateMaxedOut(), this.inputViewChild.nativeElement.value = "", i && e.preventDefault();
    }
    clear() {
      this.value = null, this.updateFilledState(), this.onModelChange(this.value), this.updateMaxedOut(), this.onClear.emit();
    }
    onKeyDown(e) {
      let t = e.target.value;
      switch (e.code) {
        case "Backspace":
          t.length === 0 && this.value && this.value.length > 0 && (this.focusedIndex !== null ? this.removeItem(e, this.focusedIndex) : this.removeItem(e, this.value.length - 1));
          break;
        case "Enter":
        case "NumpadEnter":
          t && t.trim().length && !this.isMaxedOut && this.addItem(e, t, true);
          break;
        case "Tab":
          this.addOnTab && t && t.trim().length && !this.isMaxedOut && (this.addItem(e, t, true), e.preventDefault());
          break;
        case "ArrowLeft":
          t.length === 0 && this.value && this.value.length > 0 && this.containerViewChild?.nativeElement.focus();
          break;
        case "ArrowRight":
          e.stopPropagation();
          break;
        default:
          this.separator && (this.separator === e.key || e.key.match(this.separator)) && this.addItem(e, t, true);
          break;
      }
    }
    updateMaxedOut() {
      this.inputViewChild && this.inputViewChild.nativeElement && (this.isMaxedOut ? (this.inputViewChild.nativeElement.blur(), this.inputViewChild.nativeElement.disabled = true) : (this.disabled && this.inputViewChild.nativeElement.blur(), this.inputViewChild.nativeElement.disabled = this.disabled || false));
    }
    static \u0275fac = function(t) {
      return new (t || n)(T(Te), T(me), T(H), T(qe));
    };
    static \u0275cmp = B({ type: n, selectors: [["p-chips"]], contentQueries: function(t, i, r) {
      if (t & 1 && ve(r, $e, 4), t & 2) {
        let p;
        q(p = $()) && (i.templates = p);
      }
    }, viewQuery: function(t, i) {
      if (t & 1 && (te(ot, 5), te(rt, 5)), t & 2) {
        let r;
        q(r = $()) && (i.inputViewChild = r.first), q(r = $()) && (i.containerViewChild = r.first);
      }
    }, hostAttrs: [1, "p-element", "p-inputwrapper"], hostVars: 6, hostBindings: function(t, i) {
      t & 2 && he("p-inputwrapper-filled", i.filled)("p-inputwrapper-focus", i.focused)("p-chips-clearable", i.showClear);
    }, inputs: { style: "style", styleClass: "styleClass", disabled: [2, "disabled", "disabled", k], field: "field", placeholder: "placeholder", max: [2, "max", "max", ie], maxLength: "maxLength", ariaLabel: "ariaLabel", ariaLabelledBy: "ariaLabelledBy", tabindex: [2, "tabindex", "tabindex", ie], inputId: "inputId", allowDuplicate: [2, "allowDuplicate", "allowDuplicate", k], caseSensitiveDuplication: [2, "caseSensitiveDuplication", "caseSensitiveDuplication", k], inputStyle: "inputStyle", inputStyleClass: "inputStyleClass", addOnTab: [2, "addOnTab", "addOnTab", k], addOnBlur: [2, "addOnBlur", "addOnBlur", k], separator: "separator", showClear: [2, "showClear", "showClear", k], autofocus: [2, "autofocus", "autofocus", k], variant: "variant" }, outputs: { onAdd: "onAdd", onRemove: "onRemove", onFocus: "onFocus", onBlur: "onBlur", onChipClick: "onChipClick", onChipContextMenu: "onChipContextMenu", onClear: "onClear" }, features: [be([St]), fe], decls: 8, vars: 34, consts: [["container", ""], ["inputtext", ""], ["token", ""], [3, "ngClass", "ngStyle"], ["tabindex", "-1", "role", "listbox", 3, "click", "focus", "blur", "keydown", "ngClass"], ["role", "option", 3, "ngClass", "click", "contextmenu", 4, "ngFor", "ngForOf"], ["role", "option", 1, "p-chips-input-token", 3, "ngClass"], ["type", "text", "pAutoFocus", "", 3, "keydown", "input", "paste", "focus", "blur", "disabled", "ngStyle", "autofocus"], [4, "ngIf"], ["role", "option", 3, "click", "contextmenu", "ngClass"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["class", "p-chips-token-label", 4, "ngIf"], [1, "p-chips-token-label"], [3, "styleClass", "click", 4, "ngIf"], ["class", "p-chips-token-icon", 3, "click", 4, "ngIf"], [3, "click", "styleClass"], [1, "p-chips-token-icon", 3, "click"], [4, "ngTemplateOutlet"], ["class", "p-chips-clear-icon", 3, "click", 4, "ngIf"], [1, "p-chips-clear-icon", 3, "click"]], template: function(t, i) {
      if (t & 1) {
        let r = w();
        s(0, "div", 3)(1, "ul", 4, 0), y("click", function() {
          return h(r), _(i.onWrapperClick());
        })("focus", function() {
          return h(r), _(i.onContainerFocus());
        })("blur", function() {
          return h(r), _(i.onContainerBlur());
        })("keydown", function(f) {
          return h(r), _(i.onContainerKeyDown(f));
        }), m(3, vt, 5, 16, "li", 5), s(4, "li", 6)(5, "input", 7, 1), y("keydown", function(f) {
          return h(r), _(i.onKeyDown(f));
        })("input", function() {
          return h(r), _(i.onInput());
        })("paste", function(f) {
          return h(r), _(i.onPaste(f));
        })("focus", function(f) {
          return h(r), _(i.onInputFocus(f));
        })("blur", function(f) {
          return h(r), _(i.onInputBlur(f));
        }), l()(), m(7, It, 3, 2, "li", 8), l()();
      }
      t & 2 && (ee(i.styleClass), o("ngClass", xe(25, lt, i.disabled, i.focused, i.value && i.value.length || (i.inputViewChild == null ? null : i.inputViewChild.nativeElement.value) && (i.inputViewChild == null ? null : i.inputViewChild.nativeElement.value.length), i.focused))("ngStyle", i.style), O("data-pc-name", "chips")("data-pc-section", "root"), a(), o("ngClass", N(30, st, i.variant === "filled" || i.config.inputStyle() === "filled")), O("aria-labelledby", i.ariaLabelledBy)("aria-label", i.ariaLabel)("aria-activedescendant", i.focused ? i.focusedOptionId : void 0)("aria-orientation", "horizontal")("data-pc-section", "container"), a(2), o("ngForOf", i.value), a(), o("ngClass", N(32, pt, i.showClear && !i.disabled)), O("data-pc-section", "inputToken"), a(), ee(i.inputStyleClass), o("disabled", i.disabled || i.isMaxedOut)("ngStyle", i.inputStyle)("autofocus", i.autofocus), O("id", i.inputId)("maxlength", i.maxLength)("placeholder", i.value && i.value.length ? null : i.placeholder)("tabindex", i.tabindex), a(2), o("ngIf", i.value != null && i.filled && !i.disabled && i.showClear));
    }, dependencies: () => [Ie, j, G, we, Se, He, oe, ae], styles: [`@layer primeng{.p-chips{display:inline-flex}.p-chips-multiple-container{margin:0;padding:0;list-style-type:none;cursor:text;overflow:hidden;display:flex;align-items:center;flex-wrap:wrap}.p-chips-token{cursor:default;display:inline-flex;align-items:center;flex:0 0 auto;max-width:100%}.p-chips-token-label{min-width:0%;overflow:auto}.p-chips-token-label::-webkit-scrollbar{display:none}.p-chips-input-token{flex:1 1 auto;display:inline-flex}.p-chips-token-icon{cursor:pointer}.p-chips-input-token input{border:0 none;outline:0 none;background-color:transparent;margin:0;padding:0;box-shadow:none;border-radius:0;width:100%}.p-fluid .p-chips{display:flex}.p-chips-clear-icon{position:absolute;top:50%;margin-top:-.5rem;cursor:pointer}.p-chips-clearable .p-inputtext{position:relative}}
`], encapsulation: 2, changeDetection: 0 });
  }
  return n;
})(), it = (() => {
  class n {
    static \u0275fac = function(t) {
      return new (t || n)();
    };
    static \u0275mod = ue({ type: n });
    static \u0275inj = ce({ imports: [K, P, ne, je, oe, ae, P, ne] });
  }
  return n;
})();
var le = () => ({ minWidth: "136px", height: "44px" });
function Et(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "div", 6)(1, "app-button", 7), y("btnClick", function() {
      h(e);
      let i = c();
      return _(i.onCancel());
    }), l(), s(2, "app-button", 8), y("btnClick", function() {
      h(e);
      let i = c();
      return _(i.onSave(true));
    }), l(), s(3, "app-button", 9), y("btnClick", function() {
      h(e);
      let i = c();
      return _(i.onSave(false));
    }), l()();
  }
  n & 2 && (a(), o("buttonCustomStyle", U(3, le)), a(), o("buttonCustomStyle", U(4, le)), a(), o("buttonCustomStyle", U(5, le)));
}
function Mt(n, u) {
  n & 1 && (s(0, "span", 41), g(1, "Required field"), l());
}
function Ot(n, u) {
  n & 1 && (s(0, "span", 41), g(1, "Required field"), l());
}
function Ft(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("slaType"));
  }
}
function Vt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("priority"));
  }
}
function kt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("targetDays"));
  }
}
function Lt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("targetHours"));
  }
}
function Dt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("targetMinutes"));
  }
}
function At(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("warningThreshold"));
  }
}
function Nt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(2);
    a(), I(e.getErrorMessage("calendarType"));
  }
}
function Pt(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c(3);
    a(), I(e.getErrorMessage("businessCalendarId"));
  }
}
function Rt(n, u) {
  if (n & 1 && (s(0, "div", 18), C(1, "app-input", 42), m(2, Pt, 2, 1, "span", 20), l()), n & 2) {
    let e = c(2);
    a(), o("hasLabel", true)("isMandatory", true)("dropdownData", e.businessCalendarOptions), a(), o("ngIf", e.isFieldInvalid("businessCalendarId"));
  }
}
function Bt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "app-button", 43), y("btnClick", function() {
      h(e);
      let i = c(2);
      return _(i.addEscalationLevel());
    }), l();
  }
}
function qt(n, u) {
  if (n & 1) {
    let e = w();
    s(0, "button", 52), y("click", function() {
      h(e);
      let i = c().index, r = c(2);
      return _(r.removeEscalationLevel(i));
    }), C(1, "i", 53), l();
  }
}
function $t(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c().$implicit, t = c(2);
    a(), A(" ", t.getErrorMessage("triggerType", e), "");
  }
}
function Ut(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c().$implicit, t = c(2);
    a(), A(" ", t.getErrorMessage("triggerValue", e), "");
  }
}
function Ht(n, u) {
  if (n & 1 && (s(0, "span", 41), g(1), l()), n & 2) {
    let e = c().$implicit, t = c(2);
    a(), A(" ", t.getErrorMessage("notificationChannels", e), "");
  }
}
function jt(n, u) {
  if (n & 1 && (s(0, "div", 44)(1, "div", 36)(2, "h6", 45), g(3), l(), m(4, qt, 2, 0, "button", 46), l(), s(5, "div", 17)(6, "div", 18), C(7, "app-input", 47), m(8, $t, 2, 1, "span", 20), l(), s(9, "div", 18), C(10, "app-input", 48), m(11, Ut, 2, 1, "span", 20), l(), s(12, "div", 18), C(13, "app-input", 49), m(14, Ht, 2, 1, "span", 20), l(), s(15, "div", 18), C(16, "app-input", 50), l(), s(17, "div", 18), C(18, "app-input", 51), l()()()), n & 2) {
    let e = u.$implicit, t = u.index, i = c(2);
    o("formGroupName", t), a(3), A("Escalation Level ", t + 1, ""), a(), o("ngIf", i.escalations.length > 1 && !i.isViewMode), a(3), o("hasLabel", true)("isMandatory", true)("dropdownData", i.triggerTypeOptions), a(), o("ngIf", i.isFieldInvalid("triggerType", e)), a(2), o("hasLabel", true)("inputLabel", i.getTriggerValueLabel(e))("isMandatory", true), a(), o("ngIf", i.isFieldInvalid("triggerValue", e)), a(2), o("hasLabel", true)("dropdownData", i.notificationChannelOptions), a(), o("ngIf", i.isFieldInvalid("notificationChannels", e)), a(2), o("hasLabel", true)("dropdownData", i.userOptions), a(2), o("hasLabel", true)("dropdownData", i.teamOptions);
  }
}
function Gt(n, u) {
  if (n & 1 && (s(0, "form", 10)(1, "div", 11)(2, "div", 12)(3, "span", 13), g(4), l()(), s(5, "div", 14)(6, "div", 15)(7, "h6", 16), g(8, "Basic Information"), l(), s(9, "div", 17)(10, "div", 18), C(11, "app-input", 19), m(12, Mt, 2, 0, "span", 20), l(), s(13, "div", 18), C(14, "app-input", 21), l(), s(15, "div", 18), C(16, "app-input", 22), m(17, Ot, 2, 0, "span", 20), l(), s(18, "div", 18), C(19, "app-input", 23), l()()(), C(20, "hr", 24), s(21, "div", 15)(22, "h6", 16), g(23, "SLA Configuration"), l(), s(24, "div", 17)(25, "div", 18), C(26, "app-input", 25), m(27, Ft, 2, 1, "span", 20), l(), s(28, "div", 18), C(29, "app-input", 26), m(30, Vt, 2, 1, "span", 20), l(), s(31, "div", 27)(32, "label", 28), g(33, "Target Duration"), l(), s(34, "div", 17)(35, "div", 29), C(36, "app-input", 30), m(37, kt, 2, 1, "span", 20), l(), s(38, "div", 29), C(39, "app-input", 31), m(40, Lt, 2, 1, "span", 20), l(), s(41, "div", 29), C(42, "app-input", 32), m(43, Dt, 2, 1, "span", 20), l()()(), s(44, "div", 18), C(45, "app-input", 33), m(46, At, 2, 1, "span", 20), l(), s(47, "div", 18), C(48, "app-input", 34), m(49, Nt, 2, 1, "span", 20), l(), m(50, Rt, 3, 4, "div", 35), l()(), C(51, "hr", 24), s(52, "div", 15)(53, "div", 36)(54, "h6", 37), g(55, "Escalation Matrix"), l(), m(56, Bt, 1, 0, "app-button", 38), l(), s(57, "div", 39), m(58, jt, 19, 18, "div", 40), l()()()()()), n & 2) {
    let e, t = c();
    o("formGroup", t.slaForm), a(4), I(t.isEditMode ? "Edit SLA Definition" : "Create SLA Definition"), a(7), o("hasLabel", true)("isMandatory", true), a(), o("ngIf", t.isFieldInvalid("name")), a(2), o("hasLabel", true)("rows", "3"), a(2), o("hasLabel", true)("isMandatory", true)("dropdownData", t.entityTypeOptions), a(), o("ngIf", t.isFieldInvalid("entityType")), a(2), o("hasLabel", true), a(7), o("hasLabel", true)("isMandatory", true)("dropdownData", t.slaTypeOptions), a(), o("ngIf", t.isFieldInvalid("slaType")), a(2), o("hasLabel", true)("isMandatory", true)("dropdownData", t.priorityOptions), a(), o("ngIf", t.isFieldInvalid("priority")), a(6), o("hasLabel", true), a(), o("ngIf", t.isFieldInvalid("targetDays")), a(2), o("hasLabel", true), a(), o("ngIf", t.isFieldInvalid("targetHours")), a(2), o("hasLabel", true), a(), o("ngIf", t.isFieldInvalid("targetMinutes")), a(2), o("hasLabel", true)("isMandatory", true), a(), o("ngIf", t.isFieldInvalid("warningThreshold")), a(2), o("hasLabel", true)("isMandatory", true)("dropdownData", t.calendarTypeOptions), a(), o("ngIf", t.isFieldInvalid("calendarType")), a(), o("ngIf", ((e = t.slaForm.get("calendarType")) == null ? null : e.value) === "BUSINESS_HOURS"), a(6), o("ngIf", !t.isViewMode), a(2), o("ngForOf", t.escalations.controls);
  }
}
var ki = (() => {
  class n {
    fb;
    slaConfigService;
    toastrService;
    router;
    route;
    cdr;
    sharedService;
    slaForm;
    isEditMode = false;
    isViewMode = false;
    definitionId = null;
    loading = false;
    saving = false;
    breadcrumbItems = [];
    slaTypeOptions = [{ label: "Response Time", value: re.RESPONSE_TIME }, { label: "Resolution Time", value: re.RESOLUTION_TIME }];
    priorityOptions = [{ label: "Critical", value: "CRITICAL" }, { label: "High", value: z.HIGH }, { label: "Medium", value: z.MEDIUM }, { label: "Low", value: z.LOW }];
    entityTypeOptions = [{ label: "Case", value: R.CASE }, { label: "Task", value: R.TASK }, { label: "Inquiry", value: R.INQUIRY }, { label: "Alert", value: R.ALERT }];
    calendarTypeOptions = [{ label: "Business Hours", value: Q.BUSINESS_HOURS }, { label: "24x7 Calendar", value: Q.TWENTY_FOUR_SEVEN }];
    notificationChannelOptions = [{ label: "Email", value: "EMAIL" }, { label: "In-App", value: "IN_APP" }, { label: "SMS", value: "SMS" }];
    businessCalendars = [];
    escalationMatrices = [];
    businessCalendarOptions = [];
    escalationMatrixOptions = [];
    caseStatusOptions = [];
    userOptions = [];
    teamOptions = [];
    triggerTypeOptions = [{ label: "Time After Breach (min)", value: "TIME_AFTER_BREACH" }, { label: "Percentage of Target (%)", value: "PERCENTAGE_OF_TARGET" }];
    destroy$ = new se();
    constructor(e, t, i, r, p, f, b) {
      this.fb = e, this.slaConfigService = t, this.toastrService = i, this.router = r, this.route = p, this.cdr = f, this.sharedService = b;
    }
    ngOnInit() {
      this.initializeForm(), this.loadDependencies(), this.checkRouteMode();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeForm() {
      this.slaForm = this.fb.group({ name: ["", [d.required, d.maxLength(100)]], description: ["", d.maxLength(500)], entityType: [null, d.required], isActive: [true], slaType: [null, d.required], priority: [null, d.required], targetDays: [0, [d.required, d.min(0)]], targetHours: [0, [d.required, d.min(0), d.max(23)]], targetMinutes: [0, [d.required, d.min(0), d.max(59)]], warningThreshold: [80, [d.required, d.min(1), d.max(99)]], calendarType: [null, d.required], businessCalendarId: [null], enableNotifications: [true], notificationChannels: [["EMAIL"]], notificationRecipients: [[]], autoPauseStatuses: [[]], autoResumeStatuses: [[]], escalations: this.fb.array([]) }), this.slaForm.get("calendarType")?.valueChanges.pipe(D((e) => {
        let t = this.slaForm.get("businessCalendarId");
        e === Q.BUSINESS_HOURS ? t?.setValidators(d.required) : (t?.clearValidators(), t?.setValue(null)), t?.updateValueAndValidity();
      }), M(this.destroy$)).subscribe(), this.isEditMode || this.addEscalationLevel();
    }
    get escalations() {
      return this.slaForm.get("escalations");
    }
    addEscalationLevel() {
      let e = this.fb.group({ levelNumber: [this.escalations.length + 1, d.required], triggerType: ["TIME_AFTER_BREACH", d.required], triggerValue: [null, [d.required, d.min(0)]], notifyUsers: [[]], notifyTeams: [[]], notifyRoles: [[]], notificationChannels: [["EMAIL"]], escalationAction: ["NOTIFY", d.required], escalationDelayMinutes: [0], status: ["ACTIVE"] });
      e.get("triggerType")?.valueChanges.pipe(M(this.destroy$)).subscribe((t) => {
        let i = e.get("triggerValue");
        t === "PERCENTAGE_OF_TARGET" ? i?.setValidators([d.required, d.min(0), d.max(100)]) : i?.setValidators([d.required, d.min(0)]), i?.updateValueAndValidity(), this.cdr.markForCheck();
      }), this.escalations.push(e);
    }
    getTriggerValueLabel(e) {
      let t = e.get("triggerType")?.value;
      return t === "TIME_AFTER_BREACH" ? "Trigger Value (Minutes)" : t === "PERCENTAGE_OF_TARGET" ? "Trigger Value (Percentage)" : "Trigger Value";
    }
    removeEscalationLevel(e) {
      this.escalations.removeAt(e);
    }
    isFieldInvalid(e, t) {
      let i = t ? t.get(e) : this.slaForm.get(e), r = !!(i && i.invalid && (i.touched || i.dirty || this.saving));
      if (!t && (e === "targetDays" || e === "targetHours" || e === "targetMinutes")) {
        let p = this.slaForm.get("targetDays")?.value || 0, f = this.slaForm.get("targetHours")?.value || 0, b = this.slaForm.get("targetMinutes")?.value || 0;
        p * 1440 + f * 60 + b === 0 && (this.slaForm.get("targetDays")?.touched || this.slaForm.get("targetHours")?.touched || this.slaForm.get("targetMinutes")?.touched || this.saving) && (r = true);
      }
      return r;
    }
    getErrorMessage(e, t) {
      let i = t ? t.get(e) : this.slaForm.get(e);
      return i?.hasError("required") ? "required field" : i?.hasError("min") ? `Value must be at least ${i.errors?.min.min}` : i?.hasError("max") ? `Value must be at most ${i.errors?.max.max}` : "";
    }
    checkRouteMode() {
      let e = this.route.snapshot.paramMap.get("id");
      e && (this.definitionId = +e, this.isEditMode = this.router.url.includes("/edit"), this.isViewMode = !this.isEditMode, this.loadDefinition(this.definitionId)), this.updateBreadcrumbs();
    }
    updateBreadcrumbs() {
      this.breadcrumbItems = [{ label: "SLA Management", url: "/main/sla" }, { label: "SLA Definitions", url: "/main/sla/config/sla-definitions" }, { label: this.isEditMode ? "Edit SLA Definition" : "New SLA Definition" }];
    }
    loadDependencies() {
      this.loading = true, this.sharedService.isLoading.next(true), this.slaConfigService.getCasemanagementUsers().pipe(D((e) => {
        this.userOptions = e || [], this.cdr.detectChanges();
      }), F(() => L([])), M(this.destroy$)).subscribe(), this.slaConfigService.getCasemanagementTeams().pipe(D((e) => {
        this.teamOptions = e || [], this.cdr.detectChanges();
      }), F(() => L([])), M(this.destroy$)).subscribe(), Z([this.slaConfigService.getAllBusinessCalendars(), this.slaConfigService.getAllEscalationMatrices(), this.slaConfigService.getCaseStatuses()]).pipe(D(([e, t, i]) => {
        this.businessCalendars = e || [], this.escalationMatrices = t || [], this.businessCalendarOptions = (e || []).map((r) => ({ label: `${r.name} (${r.timezone})`, value: r.id })), this.escalationMatrixOptions = (t || []).map((r) => ({ label: r.name || "Unnamed Matrix", value: r.id })), this.caseStatusOptions = (i || []).map((r) => ({ label: r.description || r.value || r.code || "Unknown Status", value: r.code || r.value })), this.loading = false, this.sharedService.isLoading.next(false), this.cdr.detectChanges();
      }), F((e) => (console.error("Error loading SLA dependencies:", e), this.loading = false, this.sharedService.isLoading.next(false), this.cdr.detectChanges(), L(null))), M(this.destroy$)).subscribe();
    }
    getMinutesPerDay(e, t) {
      if ((e || this.slaForm.get("calendarType")?.value) === "TWENTY_FOUR_SEVEN") return 24 * 60;
      let r = t !== void 0 ? t : this.slaForm.get("businessCalendarId")?.value, p = this.businessCalendars.find((f) => f.id === r);
      if (p && p.startTime && p.endTime) {
        let [f, b] = p.startTime.split(":").map(Number), [v, S] = p.endTime.split(":").map(Number), x = f * 60 + b, E = v * 60 + S;
        if (E > x) return E - x;
      }
      return 9 * 60;
    }
    loadDefinition(e) {
      this.loading = true, this.sharedService.isLoading.next(true), this.cdr.markForCheck(), this.slaConfigService.getSLADefinitionById(e).pipe(D((t) => {
        if (t) {
          let i = Math.floor(t.targetMinutes / 1440), r = t.targetMinutes % 1440, p = Math.floor(r / 60), f = r % 60;
          this.slaForm.patchValue({ name: t.name, description: t.description, entityType: t.entityType, isActive: t.isActive, slaType: t.slaType, priority: t.priority, targetDays: i, targetHours: p, targetMinutes: f, warningThreshold: t.warningThreshold, calendarType: t.calendarType, businessCalendarId: t.businessCalendarId, enableNotifications: t.enableNotifications, notificationChannels: t.notificationChannels, notificationRecipients: t.notificationRecipients, autoPauseStatuses: t.autoPauseStatuses, autoResumeStatuses: t.autoResumeStatuses }), this.slaConfigService.getEscalationMatricesBySlaDefinition(e).subscribe((b) => {
            this.escalations.clear(), b && b.length > 0 ? b.forEach((v) => {
              let S = this.fb.group({ levelNumber: [v.levelNumber, d.required], triggerType: [v.triggerType || "TIME_AFTER_BREACH", d.required], triggerValue: [v.triggerValue || 0, [d.required, d.min(0)]], notifyUsers: [v.notifyUsers ? v.notifyUsers.split(",") : []], notifyTeams: [v.notifyTeams ? v.notifyTeams.split(",") : []], notifyRoles: [v.notifyRoles ? v.notifyRoles.split(",") : []], notificationChannels: [v.notificationChannels ? v.notificationChannels.split(",") : ["EMAIL"]], escalationAction: [v.escalationAction || "NOTIFY", d.required], escalationDelayMinutes: [v.escalationDelayMinutes || 0], status: [v.status || "ACTIVE"] });
              S.get("triggerType")?.valueChanges.pipe(M(this.destroy$)).subscribe((E) => {
                let W = S.get("triggerValue");
                E === "PERCENTAGE_OF_TARGET" ? W?.setValidators([d.required, d.min(0), d.max(100)]) : W?.setValidators([d.required, d.min(0)]), W?.updateValueAndValidity(), this.cdr.markForCheck();
              }), S.get("triggerType")?.value === "PERCENTAGE_OF_TARGET" && (S.get("triggerValue")?.setValidators([d.required, d.min(0), d.max(100)]), S.get("triggerValue")?.updateValueAndValidity()), this.escalations.push(S);
            }) : this.addEscalationLevel(), this.cdr.markForCheck();
          }), this.isViewMode && this.slaForm.disable();
        }
        this.loading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      }), F(() => (this.loading = false, this.sharedService.isLoading.next(false), this.cdr.markForCheck(), L(null))), M(this.destroy$)).subscribe();
    }
    onSave(e = false) {
      if (this.slaForm.invalid) {
        this.slaForm.markAllAsTouched(), this.escalations.controls.forEach((b) => {
          b.markAllAsTouched();
        });
        return;
      }
      this.saving = true, this.sharedService.isLoading.next(true);
      let t = this.slaForm.getRawValue(), i = this.getMinutesPerDay(t.calendarType, t.businessCalendarId), r = this.sharedService.userId || "system", p = J(Y({}, t), { targetMinutes: t.targetDays * i + t.targetHours * 60 + t.targetMinutes, updatedBy: r });
      this.isEditMode || (p.createdBy = r), delete p.targetDays, delete p.targetHours, delete p.escalations, (this.isEditMode && this.definitionId ? this.slaConfigService.updateSLADefinition(this.definitionId, p) : this.slaConfigService.createSLADefinition(p)).pipe(pe((b) => {
        let S = t.escalations.map((x) => J(Y({}, x), { slaDefinitionId: b.id, notifyUsers: x.notifyUsers?.join(","), notifyTeams: x.notifyTeams?.join(","), notifyRoles: x.notifyRoles?.join(","), notificationChannels: x.notificationChannels?.join(","), escalationAction: "NOTIFY", status: "ACTIVE" })).map((x) => this.slaConfigService.createEscalationMatrix(x).pipe(F((E) => (console.error(`Failed to create escalation level ${x.levelNumber}:`, E), X(() => E)))));
        return Z(S.length > 0 ? S : [L(null)]).pipe(F((x) => {
          let E = "SLA Definition saved, but failed to create escalation levels. Please edit to add them.";
          return X(() => new Error(E));
        }));
      }), D(() => {
        this.toastrService.success("SLA Definition Saved Successfully"), e ? (this.slaForm.reset({ isActive: true, warningThreshold: 80, enableNotifications: true, notificationChannels: ["EMAIL"] }), this.saving = false) : this.router.navigate(["/main/sla/config/sla-definitions"]), this.sharedService.isLoading.next(false), this.cdr.markForCheck();
      }), F((b) => {
        this.saving = false;
        let v = b?.error?.error?.message || "An error occurred while saving the SLA definition.";
        return this.toastrService.error(v, "Error saving"), this.sharedService.isLoading.next(false), this.cdr.markForCheck(), L(null);
      }), M(this.destroy$)).subscribe();
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/sla-definitions"]);
    }
    static \u0275fac = function(t) {
      return new (t || n)(T(Ae), T(Je), T(Ue), T(Re), T(Pe), T(H), T(Ze));
    };
    static \u0275cmp = B({ type: n, selectors: [["app-sla-definition-form"]], standalone: true, features: [ye], decls: 6, vars: 2, consts: [[1, "sla-definition-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex flex-column gap-4", 3, "formGroup", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Save & New", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "flex-column", "gap-4", 3, "formGroup"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "row"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "text", "inputLabel", "SLA Name", "inputPlaceholder", "Enter SLA Name", "formControlName", "name", 3, "hasLabel", "isMandatory"], ["class", "error-msg", 4, "ngIf"], ["inputType", "textarea", "inputLabel", "Description", "inputPlaceholder", "Enter Description", "formControlName", "description", 3, "hasLabel", "rows"], ["inputType", "dropdown", "inputLabel", "Entity Type", "inputPlaceholder", "Select Entity", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "entityType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel"], [1, "my-4"], ["inputType", "dropdown", "inputLabel", "SLA Type", "inputPlaceholder", "Select Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "slaType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Priority", "inputPlaceholder", "Select Priority", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "priority", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-12", "mb-3"], [1, "d-block", "mb-2", "required"], [1, "col-12", "col-md-4"], ["inputType", "number", "inputLabel", "Days", "inputPlaceholder", "0", "formControlName", "targetDays", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Hours", "inputPlaceholder", "0", "formControlName", "targetHours", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Minutes", "inputPlaceholder", "0", "formControlName", "targetMinutes", 3, "hasLabel"], ["inputType", "number", "inputLabel", "Warning Threshold (%)", "formControlName", "warningThreshold", 3, "hasLabel", "isMandatory"], ["inputType", "dropdown", "inputLabel", "Calendar Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "calendarType", 3, "hasLabel", "isMandatory", "dropdownData"], ["class", "col-12 col-md-6 mb-3", 4, "ngIf"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "text-black", "fw-bold", "m-0"], ["buttonType", "button", "buttonText", "Add Escalation Level", 3, "btnClick", 4, "ngIf"], ["formArrayName", "escalations", 1, "flex", "flex-column", "gap-3"], ["class", "p-3 border-1 border-round surface-border bg-light mb-3", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "error-msg"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "inputPlaceholder", "Select Calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "businessCalendarId", 3, "hasLabel", "isMandatory", "dropdownData"], ["buttonType", "button", "buttonText", "Add Escalation Level", 3, "btnClick"], [1, "p-3", "border-1", "border-round", "surface-border", "bg-light", "mb-3", 3, "formGroupName"], [1, "m-0", "text-muted"], ["type", "button", "class", "btn-icon-danger", 3, "click", 4, "ngIf"], ["inputType", "dropdown", "inputLabel", "Trigger Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "triggerType", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "number", "formControlName", "triggerValue", 3, "hasLabel", "inputLabel", "isMandatory"], ["inputType", "multidropdown", "inputLabel", "Notification Channels", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notificationChannels", 3, "hasLabel", "dropdownData"], ["inputType", "multidropdown", "inputLabel", "Users to Notify", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notifyUsers", 3, "hasLabel", "dropdownData"], ["inputType", "multidropdown", "inputLabel", "Internal Teams to Notify", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notifyTeams", 3, "hasLabel", "dropdownData"], ["type", "button", 1, "btn-icon-danger", 3, "click"], [1, "pi", "pi-trash"]], template: function(t, i) {
      t & 1 && (s(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3), y("btnClick", function() {
        return i.onCancel();
      }), l()(), m(4, Et, 4, 6, "div", 4), l(), m(5, Gt, 59, 36, "form", 5), l()), t & 2 && (a(4), o("ngIf", !i.isViewMode), a(), o("ngIf", !i.loading));
    }, dependencies: [K, j, G, Ne, Fe, Me, Oe, Ve, De, ke, Le, Ye, Ge, P, Xe, Qe, ze, Ke, We, it, tt, et], styles: ['.sla-definition-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);margin:0}.sla-definition-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.sla-definition-form-container[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#80868e;font-weight:400;font-size:12px;margin-bottom:6px;display:inline-block}.sla-definition-form-container[_ngcontent-%COMP%]     .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .p-chips, .sla-definition-form-container[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container{width:100%}.sla-definition-form-container[_ngcontent-%COMP%]   .button-bar[_ngcontent-%COMP%]{margin-top:1rem}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]{background:transparent;border:none;color:#ef4444;padding:.4rem;border-radius:6px;transition:all .2s ease;cursor:pointer;display:flex;align-items:center;justify-content:center}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]:hover{background:#fee2e2;color:#b91c1c}.sla-definition-form-container[_ngcontent-%COMP%]   .btn-icon-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1rem}.sla-definition-form-container[_ngcontent-%COMP%]   .error-msg[_ngcontent-%COMP%]{color:#ef4444;font-size:11px;margin-top:4px;display:block}.sla-definition-form-container[_ngcontent-%COMP%]     input.is-invalid, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid.p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-inputnumber-input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid .p-inputtextarea, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-dropdown, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-multiselect, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-inputnumber-input, .sla-definition-form-container[_ngcontent-%COMP%]     .is-invalid-field .p-inputtextarea{border-color:#ef4444!important;box-shadow:none!important}'], changeDetection: 0 });
  }
  return n;
})();
export { ki as SlaDefinitionFormComponent };
