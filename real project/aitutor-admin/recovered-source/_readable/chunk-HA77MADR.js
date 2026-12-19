import { i as $t, j as lt } from "./chunk-AHHLLOTN.js";
import { a as Bt, b as Rt } from "./chunk-GWP6E3B7.js";
import { a as je } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as y } from "./chunk-PTT3WOP2.js";
import { $a as q, A as Ve, Da as de, Ea as ce, Ib as ge, La as jt, Qc as Ht, Rb as Nt, Sb as Ut, Tb as Gt, Y as Ot, Z as Ft, _b as Re, aa as Dt, ba as Lt, c as At, d as Xe, da as Vt, db as me, ea as zt, eb as ue, f as et, g as tt, h as nt, kf as Z, m as at, n as se, o as E, p as It, q as kt, qa as ze, r as pe, ra as Be, s as rt, t as ot, u as j, v as Et } from "./chunk-5S4GQOVQ.js";
import { l as it } from "./chunk-TUP6XBKB.js";
import { E as De, F as Le, c as Tt, e as ee, h as St, i as Oe, j as Te, l as A, m as Pt, n as Mt, s as Fe } from "./chunk-DHALEJER.js";
import { $b as v, Dc as D, Ec as L, Ed as ke, Fa as g, Fc as V, Ga as h, Gb as ht, Gd as k, Jb as _, Jc as oe, Kc as z, Kd as Ee, Lc as M, Ld as wt, Ma as Me, Mb as ye, Mc as B, Nb as p, Nc as _t, Oa as Ce, Pb as re, Qb as J, Rb as Y, Rd as P, Ta as mt, Ub as w, Uc as d, V as ct, Vc as c, Wb as xe, Xb as K, Xc as we, Yb as W, Zb as o, _b as l, ac as Qe, ae as R, bc as Je, cc as Ye, dc as T, gc as b, ic as m, jd as le, kb as ae, la as H, ma as te, md as Ct, nd as yt, ob as ut, oc as ft, pc as vt, qa as $, qb as r, qc as Ae, ra as ne, rb as x, rc as Ie, v as Ze, va as I, vc as X, wa as ie, wb as gt, wc as f, wd as xt, x as Q, xc as C, yc as S, zc as bt } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as U, b as G, k as F } from "./chunk-UD2GZIDF.js";
var Ne = class i {
  constructor(t) {
    this.http = t;
  }
  getAvatars() {
    return this.http.get(`${y.baseUrl}${y.avatarConfiguration.getAvatars}`);
  }
  getAvatarConfiguration(t) {
    return this.http.get(`${y.baseUrl}${y.avatarConfiguration.getByAvatar}/${t}`);
  }
  updateKnowledgeBase(t, e) {
    return this.http.put(`${y.baseUrl}${y.avatarConfiguration.updateKnowledgeBase}`, { avatarId: t, knowledgeBase: e });
  }
  static \u0275fac = function(e) {
    return new (e || i)($(R));
  };
  static \u0275prov = H({ token: i, factory: i.\u0275fac, providedIn: "root" });
};
var nn = (i12) => ({ label: i12 }), an = (i12) => [i12];
function rn(i12, t) {
  if (i12 & 1 && (o(0, "div", 22), f(1), l()), i12 & 2) {
    let e = m();
    r(), C(e.errorMessage);
  }
}
function on(i12, t) {
  if (i12 & 1 && (o(0, "div", 23), f(1), l()), i12 & 2) {
    let e = m();
    r(), C(e.successMessage);
  }
}
var he = class i2 {
  constructor(t, e, n) {
    this.avatarSvc = t;
    this.cdr = e;
    this.translationService = n;
  }
  avatars = [];
  loading = false;
  saving = false;
  errorMessage = "";
  successMessage = "";
  form = new Te({ selectedAvatarId: new A(""), knowledgeBaseValue: new A({ value: "", disabled: true }) });
  wakeScheduled = false;
  get selectedAvatarIdCtrl() {
    return this.form.controls.selectedAvatarId;
  }
  get kbCtrl() {
    return this.form.controls.knowledgeBaseValue;
  }
  ngOnInit() {
    this.loadAvatars(), this.selectedAvatarIdCtrl.valueChanges.subscribe((t) => {
      if (this.successMessage = "", this.errorMessage = "", !t) {
        this.kbCtrl.setValue("", { emitEvent: false }), this.kbCtrl.disable({ emitEvent: false }), this.wakeInputs();
        return;
      }
      this.loadKnowledgeBase(t);
    });
  }
  loadAvatars() {
    this.loading = true, this.errorMessage = "", this.avatarSvc.getAvatars().subscribe({ next: (t) => {
      this.avatars = t?.data ?? [], this.loading = false, this.wakeInputs();
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load avatars."), this.loading = false;
    } });
  }
  loadKnowledgeBase(t) {
    this.loading = true, this.kbCtrl.disable({ emitEvent: false }), this.avatarSvc.getAvatarConfiguration(t).subscribe({ next: (e) => {
      let n = e?.data?.knowledgeBase ?? "";
      this.kbCtrl.setValue(n, { emitEvent: false }), this.kbCtrl.enable({ emitEvent: false }), this.wakeInputs(), this.loading = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load avatar configuration."), this.kbCtrl.setValue("", { emitEvent: false }), this.kbCtrl.enable({ emitEvent: false }), this.wakeInputs(), this.loading = false;
    } });
  }
  onFileSelected(t) {
    let e = t.target.files?.[0];
    if (!e) return;
    let n = new FileReader();
    n.onload = () => {
      this.kbCtrl.setValue(String(n.result ?? ""), { emitEvent: false }), this.wakeInputs();
    }, n.readAsText(e);
  }
  resetContent() {
    let t = this.selectedAvatarIdCtrl.value;
    t && this.loadKnowledgeBase(t);
  }
  save() {
    let t = this.selectedAvatarIdCtrl.value;
    if (!t) {
      this.errorMessage = this.translationService.translate("Please choose an avatar first.");
      return;
    }
    this.saving = true, this.errorMessage = "", this.successMessage = "", this.avatarSvc.updateKnowledgeBase(t, this.kbCtrl.value ?? "").subscribe({ next: () => {
      this.successMessage = this.translationService.translate("Knowledge base updated."), this.saving = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to update knowledge base."), this.saving = false;
    } });
  }
  wakeInputs() {
    this.wakeScheduled || (this.wakeScheduled = true, setTimeout(() => {
      this.wakeScheduled = false;
      for (let t of Object.keys(this.form.controls)) {
        let e = this.form.get(t);
        if (!e) continue;
        let n = e.disabled;
        n && e.enable({ emitEvent: false }), e.setValue(e.value, { emitEvent: true }), n && e.disable({ emitEvent: false });
      }
      this.cdr.detectChanges();
    }, 0));
  }
  static \u0275fac = function(e) {
    return new (e || i2)(x(Ne), x(le), x(q));
  };
  static \u0275cmp = I({ type: i2, selectors: [["app-knowledge-base"]], standalone: true, features: [z], decls: 35, vars: 44, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", 4, "ngIf"], ["class", "alert alert-success", 4, "ngIf"], [1, "card", 3, "formGroup"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-6"], ["inputType", "dropdown", "parentFormControl", "selectedAvatarId", "dropdownOptionId", "id", "dropdownOptionValue", "name", 3, "hasLabel", "modeType", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData"], [1, "form-label"], ["type", "file", "accept", ".txt", 1, "form-control", 3, "change", "disabled"], ["inputType", "textarea", "parentFormControl", "knowledgeBaseValue", 3, "hasLabel", "modeType", "inputLabel", "parentFormGroup", "disabledInput"], [1, "d-flex", "justify-content-end", "gap-2", "mt-4"], ["buttonType", "button", "buttonMainStyle", "btn btn-outline-secondary", 3, "btnClick", "buttonText", "disabled"], ["buttonType", "button", "buttonMainStyle", "btn btn-primary", 3, "btnClick", "buttonText", "disabled"], [1, "alert", "alert-danger"], [1, "alert", "alert-success"]], template: function(e, n) {
    e & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), f(7), d(8, "aceTranslate"), l()(), o(9, "div", 7), v(10, "app-breadcrumb", 8), d(11, "aceTranslate"), l()(), _(12, rn, 2, 1, "div", 9)(13, on, 2, 1, "div", 10), o(14, "div", 11)(15, "div", 12)(16, "div", 13)(17, "div", 14), v(18, "app-input", 15), d(19, "aceTranslate"), d(20, "aceTranslate"), l(), o(21, "div", 14)(22, "label", 16), f(23), d(24, "aceTranslate"), l(), o(25, "input", 17), b("change", function(s) {
      return n.onFileSelected(s);
    }), l()(), o(26, "div", 2), v(27, "app-input", 18), d(28, "aceTranslate"), l()(), o(29, "div", 19)(30, "app-button", 20), d(31, "aceTranslate"), b("btnClick", function() {
      return n.resetContent();
    }), l(), o(32, "app-button", 21), d(33, "aceTranslate"), d(34, "aceTranslate"), b("btnClick", function() {
      return n.save();
    }), l()()()()()()()()), e & 2 && (r(7), C(c(8, 22, "Knowledge Base")), r(3), p("items", B(42, an, B(40, nn, c(11, 24, "Knowledge Base")))), r(2), p("ngIf", n.errorMessage), r(), p("ngIf", n.successMessage), r(), p("formGroup", n.form), r(4), p("hasLabel", true)("modeType", "update")("inputLabel", c(19, 26, "Select Avatar"))("inputPlaceholder", c(20, 28, "-- Select Avatar --"))("parentFormGroup", n.form)("dropdownData", n.avatars), r(5), C(c(24, 30, "Upload Knowledge Base (.txt)")), r(2), p("disabled", !n.selectedAvatarIdCtrl.value || n.loading), r(2), p("hasLabel", true)("modeType", "update")("inputLabel", c(28, 32, "Knowledge Base Content"))("parentFormGroup", n.form)("disabledInput", !n.selectedAvatarIdCtrl.value || n.loading), r(3), p("buttonText", c(31, 34, "Reset"))("disabled", !n.selectedAvatarIdCtrl.value || n.loading), r(2), p("buttonText", n.saving ? c(33, 36, "Saving...") : c(34, 38, "Save"))("disabled", !n.selectedAvatarIdCtrl.value || n.saving));
  }, dependencies: [P, k, Le, Oe, Fe, ue, ge, me, Z], styles: [`

.knowledge-base-page[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {
  font-family:
    "SFMono-Regular",
    Consolas,
    "Liberation Mono",
    Menlo,
    monospace;
}
.knowledge-base-page[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
  background-color: #3333ff;
  border-color: #3333ff;
}`] });
};
var ln = (i12, t) => ({ showTransitionParams: i12, hideTransitionParams: t }), sn = (i12) => ({ value: "open", params: i12 }), Wt = (i12) => ({ $implicit: i12 });
function pn(i12, t) {
  i12 & 1 && Ye(0);
}
function dn(i12, t) {
  if (i12 & 1 && (Qe(0), _(1, pn, 1, 0, "ng-container", 8), Je()), i12 & 2) {
    let e = m(2);
    r(), p("ngTemplateOutlet", e.headlessTemplate)("ngTemplateOutletContext", B(2, Wt, e.confirmation));
  }
}
function cn(i12, t) {
  i12 & 1 && Ye(0);
}
function mn(i12, t) {
  if (i12 & 1 && (Qe(0), _(1, cn, 1, 0, "ng-container", 8), Je()), i12 & 2) {
    let e = m(3);
    r(), p("ngTemplateOutlet", e.contentTemplate)("ngTemplateOutletContext", B(2, Wt, e.confirmation));
  }
}
function un(i12, t) {
  if (i12 & 1 && v(0, "i", 14), i12 & 2) {
    let e = m(4);
    Y(e.confirmation == null ? null : e.confirmation.icon), p("ngClass", "p-confirm-popup-icon");
  }
}
function gn(i12, t) {
  if (i12 & 1 && (_(0, un, 1, 3, "i", 12), o(1, "span", 13), f(2), l()), i12 & 2) {
    let e = m(3);
    p("ngIf", e.confirmation == null ? null : e.confirmation.icon), r(2), C(e.confirmation == null ? null : e.confirmation.message);
  }
}
function hn(i12, t) {
  if (i12 & 1 && v(0, "i"), i12 & 2) {
    let e = m(4);
    Y(e.confirmation == null ? null : e.confirmation.rejectIcon);
  }
}
function fn(i12, t) {
}
function vn(i12, t) {
  i12 & 1 && _(0, fn, 0, 0, "ng-template", null, 3, we);
}
function bn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "button", 15), b("click", function() {
      g(e);
      let a = m(3);
      return h(a.reject());
    }), _(1, hn, 1, 2, "i", 16)(2, vn, 2, 0, null, 17), l();
  }
  if (i12 & 2) {
    let e = m(3);
    Y((e.confirmation == null ? null : e.confirmation.rejectButtonStyleClass) || "p-button-text"), p("label", e.rejectButtonLabel)("ngClass", "p-confirm-popup-reject p-button-sm"), ye("aria-label", e.rejectButtonLabel), r(), p("ngIf", e.confirmation == null ? null : e.confirmation.rejectIcon)("ngIfElse", e.rejecticon), r(), p("ngTemplateOutlet", e.rejectIconTemplate);
  }
}
function _n(i12, t) {
  if (i12 & 1 && v(0, "i"), i12 & 2) {
    let e = m(4);
    Y(e.confirmation == null ? null : e.confirmation.acceptIcon);
  }
}
function Cn(i12, t) {
}
function yn(i12, t) {
  i12 & 1 && _(0, Cn, 0, 0, "ng-template", null, 4, we);
}
function xn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "button", 15), b("click", function() {
      g(e);
      let a = m(3);
      return h(a.accept());
    }), _(1, _n, 1, 2, "i", 16)(2, yn, 2, 0, null, 17), l();
  }
  if (i12 & 2) {
    let e = m(3);
    Y(e.confirmation == null ? null : e.confirmation.acceptButtonStyleClass), p("label", e.acceptButtonLabel)("ngClass", "p-confirm-popup-accept p-button-sm"), ye("aria-label", e.acceptButtonLabel), r(), p("ngIf", e.confirmation == null ? null : e.confirmation.acceptIcon)("ngIfElse", e.accepticon), r(), p("ngTemplateOutlet", e.acceptIconTemplate);
  }
}
function wn(i12, t) {
  if (i12 & 1 && (o(0, "div", 9, 1), _(2, mn, 2, 4, "ng-container", 7)(3, gn, 3, 2, "ng-template", null, 2, we), l(), o(5, "div", 10), _(6, bn, 3, 8, "button", 11)(7, xn, 3, 8, "button", 11), l()), i12 & 2) {
    let e = X(4), n = m(2);
    r(2), p("ngIf", n.contentTemplate)("ngIfElse", e), r(4), p("ngIf", (n.confirmation == null ? null : n.confirmation.rejectVisible) !== false), r(), p("ngIf", (n.confirmation == null ? null : n.confirmation.acceptVisible) !== false);
  }
}
function Tn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 6), b("click", function(a) {
      g(e);
      let s = m();
      return h(s.onOverlayClick(a));
    })("@animation.start", function(a) {
      g(e);
      let s = m();
      return h(s.onAnimationStart(a));
    })("@animation.done", function(a) {
      g(e);
      let s = m();
      return h(s.onAnimationEnd(a));
    }), _(1, dn, 2, 4, "ng-container", 7)(2, wn, 8, 4, "ng-template", null, 0, we), l();
  }
  if (i12 & 2) {
    let e = X(3), n = m();
    Y(n.styleClass), p("ngClass", "p-confirm-popup p-component")("ngStyle", n.style)("@animation", B(10, sn, _t(7, ln, n.showTransitionOptions, n.hideTransitionOptions))), r(), p("ngIf", n.headlessTemplate)("ngIfElse", e);
  }
}
var qt = (() => {
  class i12 {
    el;
    confirmationService;
    renderer;
    cd;
    config;
    overlayService;
    document;
    key;
    defaultFocus = "accept";
    showTransitionOptions = ".12s cubic-bezier(0, 0, 0.2, 1)";
    hideTransitionOptions = ".1s linear";
    autoZIndex = true;
    baseZIndex = 0;
    style;
    styleClass;
    get visible() {
      return this._visible;
    }
    set visible(e) {
      this._visible = e, this.cd.markForCheck();
    }
    templates;
    container;
    subscription;
    confirmation;
    contentTemplate;
    acceptIconTemplate;
    rejectIconTemplate;
    headlessTemplate;
    _visible;
    documentClickListener;
    documentResizeListener;
    scrollHandler;
    window;
    constructor(e, n, a, s, u, N, Pe) {
      this.el = e, this.confirmationService = n, this.renderer = a, this.cd = s, this.config = u, this.overlayService = N, this.document = Pe, this.window = this.document.defaultView, this.subscription = this.confirmationService.requireConfirmation$.subscribe((_e) => {
        if (!_e) {
          this.hide();
          return;
        }
        _e.key === this.key && (this.confirmation = _e, this.confirmation.accept && (this.confirmation.acceptEvent = new Ce(), this.confirmation.acceptEvent.subscribe(this.confirmation.accept)), this.confirmation.reject && (this.confirmation.rejectEvent = new Ce(), this.confirmation.rejectEvent.subscribe(this.confirmation.reject)), this.visible = true);
      });
    }
    ngAfterContentInit() {
      this.templates?.forEach((e) => {
        switch (e.getType()) {
          case "content":
            this.contentTemplate = e.template;
            break;
          case "rejecticon":
            this.rejectIconTemplate = e.template;
            break;
          case "accepticon":
            this.acceptIconTemplate = e.template;
            break;
          case "headless":
            this.headlessTemplate = e.template;
            break;
        }
      });
    }
    onEscapeKeydown(e) {
      this.confirmation && this.confirmation.closeOnEscape && this.reject();
    }
    onAnimationStart(e) {
      if (e.toState === "open") {
        this.container = e.element, this.renderer.appendChild(this.document.body, this.container), this.align(), this.bindListeners();
        let n = this.getElementToFocus();
        n && n.focus();
      }
    }
    onAnimationEnd(e) {
      switch (e.toState) {
        case "void":
          this.onContainerDestroy();
          break;
      }
    }
    getElementToFocus() {
      switch (this.defaultFocus) {
        case "accept":
          return j.findSingle(this.container, ".p-confirm-popup-accept");
        case "reject":
          return j.findSingle(this.container, ".p-confirm-popup-reject");
        case "none":
          return null;
      }
    }
    align() {
      if (this.autoZIndex && at.set("overlay", this.container, this.config.zIndex.overlay), !this.confirmation) return;
      j.absolutePosition(this.container, this.confirmation?.target, false);
      let e = j.getOffset(this.container), n = j.getOffset(this.confirmation?.target), a = 0;
      e.left < n.left && (a = n.left - e.left), this.container.style.setProperty("--overlayArrowLeft", `${a}px`), e.top < n.top && j.addClass(this.container, "p-confirm-popup-flipped");
    }
    hide() {
      this.visible = false;
    }
    accept() {
      this.confirmation?.acceptEvent && this.confirmation.acceptEvent.emit(), this.hide();
    }
    reject() {
      this.confirmation?.rejectEvent && this.confirmation.rejectEvent.emit(), this.hide();
    }
    onOverlayClick(e) {
      this.overlayService.add({ originalEvent: e, target: this.el.nativeElement });
    }
    bindListeners() {
      setTimeout(() => {
        this.bindDocumentClickListener(), this.bindDocumentResizeListener(), this.bindScrollListener();
      });
    }
    unbindListeners() {
      this.unbindDocumentClickListener(), this.unbindDocumentResizeListener(), this.unbindScrollListener();
    }
    bindDocumentClickListener() {
      if (!this.documentClickListener) {
        let e = j.isIOS() ? "touchstart" : "click", n = this.el ? this.el.nativeElement.ownerDocument : this.document;
        this.documentClickListener = this.renderer.listen(n, e, (a) => {
          if (this.confirmation && this.confirmation.dismissableMask !== false) {
            let s = this.confirmation.target;
            this.container !== a.target && !this.container?.contains(a.target) && s !== a.target && !s.contains(a.target) && this.hide();
          }
        });
      }
    }
    unbindDocumentClickListener() {
      this.documentClickListener && (this.documentClickListener(), this.documentClickListener = null);
    }
    onWindowResize() {
      this.visible && !j.isTouchDevice() && this.hide();
    }
    bindDocumentResizeListener() {
      this.documentResizeListener || (this.documentResizeListener = this.renderer.listen(this.window, "resize", this.onWindowResize.bind(this)));
    }
    unbindDocumentResizeListener() {
      this.documentResizeListener && (this.documentResizeListener(), this.documentResizeListener = null);
    }
    bindScrollListener() {
      this.scrollHandler || (this.scrollHandler = new Et(this.confirmation?.target, () => {
        this.visible && this.hide();
      })), this.scrollHandler.bindScrollListener();
    }
    unbindScrollListener() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    }
    unsubscribeConfirmationSubscriptions() {
      this.confirmation && (this.confirmation.acceptEvent && this.confirmation.acceptEvent.unsubscribe(), this.confirmation.rejectEvent && this.confirmation.rejectEvent.unsubscribe());
    }
    onContainerDestroy() {
      this.unbindListeners(), this.unsubscribeConfirmationSubscriptions(), this.autoZIndex && at.clear(this.container), this.confirmation = null, this.container = null;
    }
    restoreAppend() {
      this.container && this.renderer.removeChild(this.document.body, this.container), this.onContainerDestroy();
    }
    get acceptButtonLabel() {
      return this.confirmation?.acceptLabel || this.config.getTranslation(ot.ACCEPT);
    }
    get rejectButtonLabel() {
      return this.confirmation?.rejectLabel || this.config.getTranslation(ot.REJECT);
    }
    ngOnDestroy() {
      this.restoreAppend(), this.subscription && this.subscription.unsubscribe();
    }
    static \u0275fac = function(n) {
      return new (n || i12)(x(mt), x(se), x(gt), x(le), x(kt), x(It), x(xt));
    };
    static \u0275cmp = I({ type: i12, selectors: [["p-confirmPopup"]], contentQueries: function(n, a, s) {
      if (n & 1 && ft(s, pe, 4), n & 2) {
        let u;
        Ae(u = Ie()) && (a.templates = u);
      }
    }, hostAttrs: [1, "p-element"], hostBindings: function(n, a) {
      n & 1 && b("keydown.escape", function(u) {
        return a.onEscapeKeydown(u);
      }, false, ut);
    }, inputs: { key: "key", defaultFocus: "defaultFocus", showTransitionOptions: "showTransitionOptions", hideTransitionOptions: "hideTransitionOptions", autoZIndex: [2, "autoZIndex", "autoZIndex", Ct], baseZIndex: [2, "baseZIndex", "baseZIndex", yt], style: "style", styleClass: "styleClass", visible: "visible" }, features: [ht], decls: 1, vars: 1, consts: [["notHeadless", ""], ["content", ""], ["withoutContentTemplate", ""], ["rejecticon", ""], ["accepticon", ""], ["role", "alertdialog", 3, "ngClass", "ngStyle", "class", "click", 4, "ngIf"], ["role", "alertdialog", 3, "click", "ngClass", "ngStyle"], [4, "ngIf", "ngIfElse"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "p-confirm-popup-content"], [1, "p-confirm-popup-footer"], ["type", "button", "pButton", "", 3, "label", "ngClass", "class", "click", 4, "ngIf"], [3, "ngClass", "class", 4, "ngIf"], [1, "p-confirm-popup-message"], [3, "ngClass"], ["type", "button", "pButton", "", 3, "click", "label", "ngClass"], [3, "class", 4, "ngIf", "ngIfElse"], [4, "ngTemplateOutlet"]], template: function(n, a) {
      n & 1 && _(0, Tn, 4, 12, "div", 5), n & 2 && p("ngIf", a.visible);
    }, dependencies: [ke, k, wt, Ee, Dt], styles: [`@layer primeng{.p-confirm-popup{position:absolute;margin-top:10px;top:0;left:0}.p-confirm-popup-flipped{margin-top:0;margin-bottom:10px}.p-confirm-popup:after,.p-confirm-popup:before{bottom:100%;left:calc(var(--overlayArrowLeft, 0) + 1.25rem);content:" ";height:0;width:0;position:absolute;pointer-events:none}.p-confirm-popup:after{border-width:8px;margin-left:-8px}.p-confirm-popup:before{border-width:10px;margin-left:-10px}.p-confirm-popup-flipped:after,.p-confirm-popup-flipped:before{bottom:auto;top:100%}.p-confirm-popup.p-confirm-popup-flipped:after{border-bottom-color:transparent}.p-confirm-popup.p-confirm-popup-flipped:before{border-bottom-color:transparent}.p-confirm-popup .p-confirm-popup-content{display:flex;align-items:center}}
`], encapsulation: 2, data: { animation: [At("animation", [tt("void", et({ transform: "scaleY(0.8)", opacity: 0 })), tt("open", et({ transform: "translateY(0)", opacity: 1 })), nt("void => open", Xe("{{showTransitionParams}}")), nt("open => void", Xe("{{hideTransitionParams}}"))])] }, changeDetection: 0 });
  }
  return i12;
})(), Zt = (() => {
  class i12 {
    static \u0275fac = function(n) {
      return new (n || i12)();
    };
    static \u0275mod = ie({ type: i12 });
    static \u0275inj = te({ imports: [P, Lt, rt, rt] });
  }
  return i12;
})();
var He = class i3 {
  constructor(t) {
    this.http = t;
  }
  base = y.baseUrl;
  ep = y.avatarManagement;
  getAvatars() {
    return this.http.get(`${this.base}${this.ep.getAvatars}`);
  }
  getAvatarById(t) {
    return this.http.get(`${this.base}${this.ep.getAvatarById}/${t}`);
  }
  createAvatar(t, e, n) {
    let a = this.buildFormData(t, e, n);
    return this.http.post(`${this.base}${this.ep.createAvatar}`, a);
  }
  editAvatar(t, e, n, a) {
    let s = this.buildFormData(e, n, a);
    return this.http.put(`${this.base}${this.ep.editAvatar}/${t}`, s);
  }
  deleteAvatar(t) {
    return this.http.delete(`${this.base}${this.ep.deleteAvatar}/${t}`);
  }
  setDefault(t) {
    return this.http.put(`${this.base}${this.ep.setDefault}/${t}`, {});
  }
  buildFormData(t, e, n) {
    let a = new FormData();
    t && a.append("thumbnail", t), e && a.append("glbModel", e);
    let s = { name: n.name, description: n.description, gender: n.gender, personalityTags: n.personalityTags ? n.personalityTags.split(",").map((u) => u.trim()).filter(Boolean) : [], bgColor: n.bgColor || null, mediaAssetId: n.mediaAssetId || null, languageId: n.languageId || null };
    return a.append("fileAttribs", JSON.stringify(s)), a;
  }
  static \u0275fac = function(e) {
    return new (e || i3)($(R));
  };
  static \u0275prov = H({ token: i3, factory: i3.\u0275fac, providedIn: "root" });
};
var $e = class i4 {
  constructor(t) {
    this.http = t;
  }
  getAvatars() {
    return this.http.get(`${y.baseUrl}${y.avatarPersonalization.getAvatars}`);
  }
  getMediaAssets() {
    return this.http.get(`${y.baseUrl}${y.avatarPersonalization.getMediaAssets}`);
  }
  selectAvatar(t) {
    return this.http.put(`${y.baseUrl}${y.avatarPersonalization.selectAvatar}`, { avatarId: t });
  }
  assignMediaAsset(t, e) {
    return this.http.put(`${y.baseUrl}${y.avatarPersonalization.assignMediaAsset}`, { avatarId: t, mediaAssetId: e });
  }
  uploadMediaAsset(t, e, n) {
    let a = new FormData();
    return a.append("file", t), a.append("name", e), a.append("assetType", n), this.http.post(`${y.baseUrl}${y.avatarPersonalization.uploadMediaAsset}`, a);
  }
  deleteMediaAsset(t) {
    return this.http.delete(`${y.baseUrl}${y.avatarPersonalization.deleteMediaAsset}/${t}`);
  }
  static \u0275fac = function(e) {
    return new (e || i4)($(R));
  };
  static \u0275prov = H({ token: i4, factory: i4.\u0275fac, providedIn: "root" });
};
var In = ["fileInput"], dt = (i12, t) => t.id, kn = () => ({ width: "65rem" }), En = () => ({ padding: "0", "max-height": "420px", "overflow-y": "auto" }), On = () => ({ width: "70rem" }), Fn = () => ({ "max-height": "80vh", "overflow-y": "auto", padding: "28px 32px" }), Qt = () => ({ width: "100%" }), Yt = () => [1, 2, 3, 4], Dn = () => ({ width: "24px", height: "24px", padding: "0", background: "transparent", border: "none", color: "#6b7280" });
function Ln(i12, t) {
  i12 & 1 && (o(0, "div", 47), v(1, "div", 48), o(2, "div", 49), v(3, "div", 50)(4, "div", 51), l()());
}
function Vn(i12, t) {
  i12 & 1 && (o(0, "div", 14), K(1, Ln, 5, 0, "div", 47, xe), l()), i12 & 2 && (r(), W(M(0, Yt)));
}
function zn(i12, t) {
  i12 & 1 && (o(0, "div", 54), v(1, "i", 67), l());
}
function Bn(i12, t) {
  if (i12 & 1 && (o(0, "span", 68), f(1), l()), i12 & 2) {
    let e = t.$implicit;
    r(), C(e);
  }
}
function Rn(i12, t) {
  if (i12 & 1 && (o(0, "div", 66), K(1, Bn, 2, 1, "span", 68, xe), l()), i12 & 2) {
    let e = m().$implicit;
    r(), W(e.personalityTags);
  }
}
function jn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 53), b("click", function() {
      let a = g(e).$implicit, s = m(2);
      return h(s.selectAvatar(a.id));
    }), _(1, zn, 2, 0, "div", 54), o(2, "div", 55), v(3, "img", 56), o(4, "div", 57)(5, "button", 58), d(6, "aceTranslate"), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).playAvatarSound(s), h(a.stopPropagation());
    }), v(7, "i", 59), l(), o(8, "button", 58), d(9, "aceTranslate"), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).openThemeModal(s.id), h(a.stopPropagation());
    }), v(10, "i", 60), l(), o(11, "button", 58), d(12, "aceTranslate"), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).openEditAvatarDialog(s), h(a.stopPropagation());
    }), v(13, "i", 61), l(), o(14, "button", 62), d(15, "aceTranslate"), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).deleteAvatarConfirm(a, s), h(a.stopPropagation());
    }), v(16, "i", 63), l()()(), o(17, "div", 64)(18, "span", 65), f(19), l(), _(20, Rn, 3, 0, "div", 66), l()();
  }
  if (i12 & 2) {
    let e = t.$implicit, n = m(2);
    re("avatar-card--selected", e.id === n.selectedAvatarId), r(), w(e.id === n.selectedAvatarId ? 1 : -1), r(), p("ngStyle", n.getAvatarBackgroundStyle(e)), r(), p("src", e.thumbnail, ae)("alt", e.name), r(2), p("title", c(6, 16, "Play Audio")), r(2), re("fa-play", !e.isPlaying)("fa-pause", e.isPlaying), r(), p("title", c(9, 18, "Background Theme")), r(3), p("title", c(12, 20, "Edit Avatar")), r(3), p("title", c(15, 22, "Delete")), r(5), C(e.name), r(), w(e.personalityTags != null && e.personalityTags.length ? 20 : -1);
  }
}
function Nn(i12, t) {
  if (i12 & 1 && (o(0, "div", 14), K(1, jn, 21, 24, "div", 52, dt), l()), i12 & 2) {
    let e = m();
    r(), W(e.avatars);
  }
}
function Un(i12, t) {
  i12 & 1 && (o(0, "div", 15), v(1, "i", 69), o(2, "p", 70), f(3), d(4, "aceTranslate"), l()()), i12 & 2 && (r(3), C(c(4, 1, "No avatars available")));
}
function Gn(i12, t) {
  i12 & 1 && v(0, "div", 71);
}
function Hn(i12, t) {
  i12 & 1 && (o(0, "div", 20), K(1, Gn, 1, 0, "div", 71, xe), l()), i12 & 2 && (r(), W(M(0, Yt)));
}
function $n(i12, t) {
  i12 & 1 && (o(0, "div", 75), v(1, "i", 79), l());
}
function Kn(i12, t) {
  i12 & 1 && (o(0, "div", 77), v(1, "i", 80), l());
}
function Wn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 73), b("click", function() {
      let a = g(e).$implicit, s = m(2);
      return h(s.selectTheme(a));
    }), v(1, "img", 74), _(2, $n, 2, 0, "div", 75), o(3, "span", 76), f(4), l(), _(5, Kn, 2, 0, "div", 77), o(6, "button", 78), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).deleteTheme(a, s), h(a.stopPropagation());
    }), v(7, "i", 63), l()();
  }
  if (i12 & 2) {
    let e = t.$implicit, n = m(2);
    re("theme-card--selected", e.id === n.selectedThemeId), r(), p("src", e.previewPath, ae)("alt", e.name), r(), w(e.isVideo ? 2 : -1), r(2), C(e.name), r(), w(e.id === n.selectedThemeId ? 5 : -1);
  }
}
function qn(i12, t) {
  if (i12 & 1 && (o(0, "div", 20), K(1, Wn, 8, 7, "div", 72, dt), l()), i12 & 2) {
    let e = m();
    r(), W(e.themes);
  }
}
function Zn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 73), b("click", function() {
      let a = g(e).$implicit, s = m(2);
      return h(s.selectTheme(a));
    }), v(1, "img", 74), o(2, "span", 76), f(3), l(), o(4, "button", 78), b("click", function(a) {
      let s = g(e).$implicit;
      return m(2).deleteTheme(a, s), h(a.stopPropagation());
    }), v(5, "i", 63), l()();
  }
  if (i12 & 2) {
    let e = t.$implicit, n = m(2);
    re("theme-card--selected", e.id === n.selectedThemeId), r(), p("src", e.previewPath, ae)("alt", e.name), r(2), C(e.name);
  }
}
function Qn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 20), K(1, Zn, 6, 5, "div", 72, dt), o(3, "div", 81), b("click", function() {
      g(e);
      let a = m();
      return h(a.showUploadForm = true);
    }), v(4, "i", 82), o(5, "span", 83), f(6), d(7, "aceTranslate"), l()()();
  }
  if (i12 & 2) {
    let e = m();
    r(), W(e.customizedThemes), r(5), C(c(7, 1, "Add New"));
  }
}
function Jn(i12, t) {
  i12 & 1 && (v(0, "i", 94), o(1, "p", 95), f(2), d(3, "aceTranslate"), l()), i12 & 2 && (r(2), S(" ", c(3, 1, "Drag and drop or click to browse"), " "));
}
function Yn(i12, t) {
  if (i12 & 1 && (v(0, "img", 96), d(1, "aceTranslate")), i12 & 2) {
    let e = m(3);
    p("src", e.filePreviewUrl, ae)("alt", c(1, 2, "Preview"));
  }
}
function Xn(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 89), _(1, Yn, 2, 4, "img", 96), o(2, "span", 97), f(3), l(), o(4, "app-button", 98), b("btnClick", function() {
      g(e);
      let a = m(2);
      return h(a.clearFile());
    }), l()();
  }
  if (i12 & 2) {
    let e = m(2);
    r(), w(e.filePreviewUrl ? 1 : -1), r(2), C(e.selectedFile.name), r(), p("buttonCustomStyle", M(3, Dn));
  }
}
function ei(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 21)(1, "div", 84)(2, "app-input", 85), d(3, "aceTranslate"), b("inputChange", function(a) {
      g(e);
      let s = m();
      return h(s.themeName = a);
    }), l()(), o(4, "div", 84)(5, "app-input", 86), d(6, "aceTranslate"), b("optionSelected", function(a) {
      g(e);
      let s = m();
      return h(s.onSelect(a, null));
    }), l()(), o(7, "div", 84)(8, "label", 87), f(9), d(10, "aceTranslate"), l(), o(11, "div", 88), b("dragover", function(a) {
      g(e);
      let s = m();
      return h(s.onDragOver(a));
    })("dragleave", function(a) {
      g(e);
      let s = m();
      return h(s.onDragLeave(a));
    })("drop", function(a) {
      g(e);
      let s = m();
      return h(s.onDrop(a));
    })("click", function() {
      g(e);
      let a = X(15);
      return h(a.click());
    }), _(12, Jn, 4, 3)(13, Xn, 5, 4, "div", 89), o(14, "input", 90, 2), b("change", function(a) {
      g(e);
      let s = m();
      return h(s.onFileSelect(a));
    }), l()()(), o(16, "div", 91)(17, "app-button", 92), d(18, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return h(a.addAvatarTheme());
    }), l(), o(19, "app-button", 93), d(20, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return a.showUploadForm = false, h(a.resetTheme());
    }), l()()();
  }
  if (i12 & 2) {
    let e = m();
    r(2), p("hasLabel", true)("inputLabel", c(3, 15, "Theme Name"))("value", e.themeName), r(3), p("hasLabel", true)("inputLabel", c(6, 17, "Theme Type"))("dropdownData", e.themeTypes)("value", e.themeType), r(4), C(c(10, 19, "Theme File")), r(2), re("upload-dropzone--active", e.isDragging), r(), w(e.selectedFile ? 13 : 12), r(2), p("accept", e.allowedFileTypes), r(3), p("buttonText", c(18, 21, "Upload Theme"))("disabled", !e.selectedFile || !e.themeName || e.uploading), r(2), p("buttonText", c(20, 23, "Cancel"));
  }
}
function ti(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 99)(1, "app-button", 92), d(2, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m(2);
      return h(a.updateTheme());
    }), l(), o(3, "app-button", 93), d(4, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m(2);
      return h(a.dialogVisible = false);
    }), l()();
  }
  if (i12 & 2) {
    let e = m(2);
    r(), p("buttonText", c(2, 3, "Apply Theme"))("disabled", !e.selectedThemeId), r(2), p("buttonText", c(4, 5, "Cancel"));
  }
}
function ni(i12, t) {
  if (i12 & 1 && _(0, ti, 5, 7, "div", 99), i12 & 2) {
    let e = m();
    w(e.showUploadForm ? -1 : 0);
  }
}
function ii(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "span", 100), f(1), o(2, "i", 101), b("click", function() {
      let a = g(e).$index, s = m(2);
      return h(s.removeTag(a));
    }), l()();
  }
  if (i12 & 2) {
    let e = t.$implicit;
    r(), S(" ", e, " ");
  }
}
function ai(i12, t) {
  if (i12 & 1 && (o(0, "div", 36), K(1, ii, 3, 1, "span", 100, xe), l()), i12 & 2) {
    let e = m();
    r(), W(e.avatarPersonalityTags);
  }
}
function ri(i12, t) {
  i12 & 1 && (o(0, "span", 31), f(1, "*"), l());
}
function oi(i12, t) {
  i12 & 1 && (o(0, "div", 39), v(1, "i", 102), o(2, "span"), f(3), d(4, "aceTranslate"), l()()), i12 & 2 && (r(3), C(c(4, 1, "Click to upload (.jpg, .png)")));
}
function li(i12, t) {
  if (i12 & 1 && (o(0, "span"), f(1), l()), i12 & 2) {
    let e = m(2);
    r(), C(e.thumbnailFile.name);
  }
}
function si(i12, t) {
  if (i12 & 1 && (o(0, "div", 40), v(1, "img", 103), _(2, li, 2, 1, "span"), l()), i12 & 2) {
    let e = m();
    r(), p("src", e.thumbnailPreviewUrl, ae), r(), w(e.thumbnailFile ? 2 : -1);
  }
}
function pi(i12, t) {
  i12 & 1 && (o(0, "span", 31), f(1, "*"), l());
}
function di(i12, t) {
  i12 & 1 && (o(0, "div", 39), v(1, "i", 104), o(2, "span"), f(3), d(4, "aceTranslate"), l()()), i12 & 2 && (r(3), C(c(4, 1, "Click to upload (.glb)")));
}
function ci(i12, t) {
  if (i12 & 1 && (o(0, "div", 40), v(1, "i", 105), o(2, "span"), f(3), l()()), i12 & 2) {
    let e = m();
    r(3), C(e.glbFileName);
  }
}
function mi(i12, t) {
  i12 & 1 && (o(0, "div", 39), v(1, "i", 104), o(2, "span"), f(3), d(4, "aceTranslate"), l()()), i12 & 2 && (r(3), C(c(4, 1, "Current model kept. Click to replace.")));
}
function ui(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 99)(1, "app-button", 93), d(2, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return a.avatarDialogVisible = false, h(a.resetAvatarForm());
    }), l(), o(3, "app-button", 92), d(4, "aceTranslate"), d(5, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return h(a.saveAvatar());
    }), l()();
  }
  if (i12 & 2) {
    let e = m();
    r(), p("buttonText", c(2, 3, "Cancel")), r(2), p("buttonText", e.editingAvatar ? c(4, 5, "Update") : c(5, 7, "Create"))("disabled", e.avatarFormLoading);
  }
}
var fe = class i5 {
  constructor(t, e, n, a, s, u) {
    this.messageService = t;
    this.confirmationService = e;
    this.mgmtSvc = n;
    this.svc = a;
    this.http = s;
    this.translationService = u;
  }
  destroyRef = ne(Me);
  pageRefreshService = ne(je);
  fileInput;
  avatars = [];
  themes = [];
  customizedThemes = [];
  loading = true;
  selectedAvatarId = null;
  checked = true;
  dialogVisible = false;
  activeThemeTab = 0;
  themesLoading = false;
  selectedTheme = null;
  selectedThemeId = null;
  showUploadForm = false;
  themeTypes = [];
  themeType = "IMAGE";
  isDragging = false;
  selectedFile = null;
  themeName = "";
  allowedFileTypes = "";
  filePreviewUrl = null;
  imageExts = [".jpg", ".png", ".jpeg"];
  videoExts = [".mp4"];
  saving = false;
  uploading = false;
  avatarDialogVisible = false;
  editingAvatar = null;
  avatarFormLoading = false;
  avatarName = "";
  avatarDescription = "";
  avatarPersonalityTags = [];
  thumbnailFile = null;
  glbFile = null;
  avatarGender = 1;
  selectedLanguageId = null;
  thumbnailPreviewUrl = null;
  glbFileName = null;
  tagInput = "";
  languages = [];
  genderOptions = [{ label: "Female", value: 1 }, { label: "Male", value: 0 }];
  audioElement = null;
  allThemes = [];
  uploadedThemeIds = /* @__PURE__ */ new Set();
  ngOnInit() {
    this.reloadPageData(), this.genderOptions = [{ label: this.translationService.translate("Female"), value: 1 }, { label: this.translationService.translate("Male"), value: 0 }], this.themeTypes = [{ id: "IMAGE", value: this.translationService.translate("Image") }], this.themeType = this.themeTypes[0].id, this.allowedFileTypes = this.imageExts.join(","), this.pageRefreshService.onMenuRefresh("avatar-configuration/personalization").pipe(Ve(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  ngOnDestroy() {
    this.cleanupAudio(), this.filePreviewUrl && URL.revokeObjectURL(this.filePreviewUrl), this.thumbnailPreviewUrl && URL.revokeObjectURL(this.thumbnailPreviewUrl);
  }
  reloadPageData() {
    this.fetchAvatars(), this.fetchLanguages();
  }
  fetchAvatars() {
    this.loading = true, this.mgmtSvc.getAvatars().subscribe({ next: (t) => {
      this.avatars = (t?.data ?? []).map((n) => G(U({}, n), { personalityTags: this.parseTagsArray(n.personalityTags) })), this.loading = false;
      let e = this.avatars.find((n) => n.isSelected);
      e && (this.selectedAvatarId = e.id);
    }, error: () => {
      this.showError(this.translationService.translate("Failed to load avatars")), this.loading = false;
    } });
  }
  parseTagsArray(t) {
    if (!t) return [];
    try {
      let e = JSON.parse(t);
      return Array.isArray(e) ? e : [];
    } catch {
      return t.split(",").map((e) => e.trim()).filter(Boolean);
    }
  }
  selectAvatar(t) {
    this.selectedAvatarId = t;
  }
  setDefaultAvatar() {
    return F(this, null, function* () {
      if (!this.selectedAvatarId) {
        this.showError(this.translationService.translate("Please select an avatar first"));
        return;
      }
      this.saving = true, this.mgmtSvc.setDefault(this.selectedAvatarId).subscribe({ next: () => {
        this.avatars.forEach((t) => t.isSelected = t.id === this.selectedAvatarId), this.showSuccess(this.translationService.translate("Personalization successfully updated!")), this.saving = false;
      }, error: () => {
        this.showError(this.translationService.translate("Failed to update personalization")), this.saving = false;
      } });
    });
  }
  playAvatarSound(t) {
    if (t.audioDemoPath) {
      if (this.audioElement && this.audioElement.src === t.audioDemoPath) {
        this.audioElement.paused ? (this.audioElement.play(), t.isPlaying = true) : (this.audioElement.pause(), t.isPlaying = false);
        return;
      }
      this.cleanupAudio(), this.audioElement = new Audio(t.audioDemoPath), this.audioElement.play(), t.isPlaying = true, this.audioElement.onended = () => {
        t.isPlaying = false, this.audioElement = null;
      };
    }
  }
  cleanupAudio() {
    this.audioElement && (this.audioElement.pause(), this.avatars.forEach((t) => t.isPlaying = false), this.audioElement = null);
  }
  openThemeModal(t) {
    this.selectedAvatarId = t, this.dialogVisible = true, this.activeThemeTab = 0, this.selectedThemeId = null, this.selectedTheme = null, this.showUploadForm = false, this.loadThemes();
  }
  onThemeTabChange(t) {
    this.activeThemeTab = t.index, this.showUploadForm = false, t.index === 1 && this.customizedThemes.length === 0 && this.loadCustomThemes();
  }
  loadThemes() {
    this.themesLoading = true, this.svc.getMediaAssets().subscribe({ next: (t) => {
      let e = (t?.data ?? []).filter((n) => n.assetType !== "THUMBNAIL" && n.assetType !== "OTHER");
      this.partitionThemes(e.map((n) => this.toThemeCard(n))), this.themesLoading = false;
    }, error: () => {
      this.showError(this.translationService.translate("Failed to load themes")), this.themesLoading = false;
    } });
  }
  loadCustomThemes() {
    this.customizedThemes = this.allThemes.filter((t) => t.isCustom);
  }
  partitionThemes(t) {
    this.allThemes = t, this.themes = t.filter((e) => !e.isCustom), this.customizedThemes = t.filter((e) => e.isCustom);
  }
  toThemeCard(t) {
    let e = t.assetType === "VIDEO", n = G(U({}, t), { isVideo: e, isCustom: this.isCustomTheme(t), previewPath: e ? this.getVideoThemePlaceholder(t.name) : t.filePath });
    return e && this.hydrateVideoPreview(n), n;
  }
  isCustomTheme(t) {
    return !!t.isCustom || this.uploadedThemeIds.has(t.id);
  }
  hydrateVideoPreview(t) {
    this.generateVideoThumbnail(t.filePath).then((e) => {
      e && (t.previewPath = e);
    });
  }
  generateVideoThumbnail(t) {
    return new Promise((e) => {
      if (typeof document > "u") {
        e(null);
        return;
      }
      let n = document.createElement("video"), a = window.setTimeout(() => {
        s(), e(null);
      }, 1500), s = () => {
        window.clearTimeout(a), n.pause(), n.removeAttribute("src"), n.load();
      }, u = () => {
        s(), e(null);
      };
      n.crossOrigin = "anonymous", n.muted = true, n.preload = "metadata", n.playsInline = true, n.addEventListener("loadeddata", () => {
        try {
          let N = document.createElement("canvas");
          N.width = 180, N.height = 140;
          let Pe = N.getContext("2d");
          if (!Pe) {
            u();
            return;
          }
          Pe.drawImage(n, 0, 0, N.width, N.height);
          let _e = N.toDataURL("image/png");
          s(), e(_e);
        } catch {
          u();
        }
      }, { once: true }), n.addEventListener("error", u, { once: true }), n.src = t, n.load();
    });
  }
  getVideoThemePlaceholder(t) {
    let n = `
      <svg xmlns="http://www.w3.org/2000/svg" width="180" height="140" viewBox="0 0 180 140">
        <defs>
          <linearGradient id="themeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#111827" />
            <stop offset="100%" stop-color="#374151" />
          </linearGradient>
        </defs>
        <rect width="180" height="140" fill="url(#themeGradient)" rx="12" />
        <circle cx="90" cy="64" r="24" fill="rgba(255,255,255,0.16)" />
        <polygon points="84,52 108,64 84,76" fill="#FFFFFF" />
        <text x="90" y="118" fill="#F9FAFB" font-size="12" text-anchor="middle" font-family="Arial, sans-serif">${t || "Video Theme"}</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(n)}`;
  }
  selectTheme(t) {
    this.selectedTheme = t, this.selectedThemeId = t.id;
  }
  updateTheme() {
    !this.selectedTheme || !this.selectedAvatarId || this.svc.assignMediaAsset(this.selectedAvatarId, this.selectedTheme.id).subscribe({ next: () => {
      let t = this.avatars.find((e) => e.id === this.selectedAvatarId);
      t && this.selectedTheme && (t.mediaAsset = this.toAvatarMediaAsset(this.selectedTheme)), this.showSuccess(this.translationService.translate("Personalization successfully updated!")), this.dialogVisible = false;
    }, error: () => {
      this.showError(this.translationService.translate("Failed to update theme"));
    } });
  }
  onSelect(t, e) {
    this.themeType = t, this.allowedFileTypes = this.imageExts.join(","), this.resetTheme();
  }
  onDragOver(t) {
    t.preventDefault(), this.isDragging = true;
  }
  onDragLeave(t) {
    t.preventDefault(), this.isDragging = false;
  }
  onDrop(t) {
    t.preventDefault(), this.isDragging = false, t.dataTransfer?.files.length && this.validateAndSetFile(t.dataTransfer.files[0]);
  }
  onFileSelect(t) {
    let e = t.target;
    e.files?.length && this.validateAndSetFile(e.files[0]);
  }
  validateAndSetFile(t) {
    (this.themeType === "IMAGE" ? this.imageExts : this.videoExts).some((n) => t.name.toLowerCase().endsWith(n)) ? (this.selectedFile = t, this.filePreviewUrl && URL.revokeObjectURL(this.filePreviewUrl), this.themeType === "IMAGE" ? this.filePreviewUrl = URL.createObjectURL(t) : this.filePreviewUrl = null) : (this.selectedFile = null, this.filePreviewUrl = null, this.showError(this.translationService.translate("Invalid file selection")));
  }
  clearFile() {
    this.selectedFile = null, this.filePreviewUrl && (URL.revokeObjectURL(this.filePreviewUrl), this.filePreviewUrl = null);
  }
  addAvatarTheme() {
    !this.selectedFile || !this.themeName || (this.uploading = true, this.svc.uploadMediaAsset(this.selectedFile, this.themeName, this.themeType).subscribe({ next: (t) => {
      if (this.showSuccess(this.translationService.translate("Theme uploaded successfully")), t?.data) {
        this.uploadedThemeIds.add(t.data.id);
        let e = this.toThemeCard(t.data);
        e.isCustom = true, this.partitionThemes([e, ...this.allThemes.filter((n) => n.id !== e.id)]);
      }
      this.showUploadForm = false, this.resetTheme(), this.uploading = false;
    }, error: () => {
      this.showError(this.translationService.translate("Failed to upload theme")), this.uploading = false;
    } }));
  }
  deleteTheme(t, e) {
    e && this.confirmationService.confirm({ target: t.target, message: this.translationService.translate("Delete this theme?"), icon: "none", acceptLabel: this.translationService.translate("Delete"), rejectLabel: this.translationService.translate("Cancel"), acceptButtonStyleClass: "p-button-danger p-button-sm ml-2", rejectButtonStyleClass: "p-button-outlined p-button-sm", accept: () => {
      this.svc.deleteMediaAsset(e.id).subscribe({ next: () => {
        this.showSuccess(this.translationService.translate("Theme successfully deleted!")), this.uploadedThemeIds.delete(e.id), this.partitionThemes(this.allThemes.filter((n) => n.id !== e.id));
      }, error: () => {
        this.showError(this.translationService.translate("Failed to delete theme"));
      } });
    } });
  }
  resetTheme() {
    this.selectedFile = null, this.themeName = "", this.clearFile();
  }
  toAvatarMediaAsset(t) {
    return { id: t.id, name: t.name, assetType: t.assetType, filePath: t.filePath, mimeType: t.mimeType };
  }
  getAvatarBackgroundStyle(t) {
    return t.mediaAsset?.filePath ? { "background-image": `url(${t.mediaAsset.filePath})`, "background-size": "cover", "background-position": "center" } : { "background-color": t.bgColor || "#FFFFFF" };
  }
  showSuccess(t) {
    this.messageService.add({ severity: "success", summary: this.translationService.translate("Success"), detail: t });
  }
  showError(t) {
    this.messageService.add({ severity: "error", summary: this.translationService.translate("Error"), detail: t });
  }
  fetchLanguages() {
    this.http.get(`${y.baseUrl}${y.avatarManagement.getLanguages}`).subscribe({ next: (t) => {
      this.languages = t?.data || t || [];
    }, error: () => {
      console.warn(this.translationService.translate("Failed to load languages"));
    } });
  }
  openAddAvatarDialog() {
    this.editingAvatar = null, this.resetAvatarForm(), this.avatarDialogVisible = true;
  }
  openEditAvatarDialog(t) {
    this.editingAvatar = t, this.avatarName = t.name, this.avatarDescription = t.description || "", this.avatarPersonalityTags = [...t.personalityTags], this.avatarGender = t.gender ?? 1, this.selectedLanguageId = t.languageId ?? null, this.thumbnailFile = null, this.glbFile = null, this.thumbnailPreviewUrl = t.thumbnail, this.glbFileName = null, this.avatarDialogVisible = true;
  }
  resetAvatarForm() {
    this.avatarName = "", this.avatarDescription = "", this.avatarPersonalityTags = [], this.thumbnailFile = null, this.glbFile = null, this.avatarGender = 1, this.selectedLanguageId = null, this.tagInput = "", this.thumbnailPreviewUrl && this.editingAvatar === null && URL.revokeObjectURL(this.thumbnailPreviewUrl), this.thumbnailPreviewUrl = null, this.glbFileName = null;
  }
  onThumbnailSelected(t) {
    let e = t.target;
    if (e.files?.length) {
      let n = e.files[0];
      [".jpg", ".jpeg", ".png"].some((s) => n.name.toLowerCase().endsWith(s)) ? (this.thumbnailFile = n, this.thumbnailPreviewUrl && !this.editingAvatar && URL.revokeObjectURL(this.thumbnailPreviewUrl), this.thumbnailPreviewUrl = URL.createObjectURL(n)) : this.showError(this.translationService.translate("Invalid file type. Use .jpg, .jpeg, or .png"));
    }
  }
  onGlbSelected(t) {
    let e = t.target;
    if (e.files?.length) {
      let n = e.files[0];
      n.name.toLowerCase().endsWith(".glb") ? (this.glbFile = n, this.glbFileName = n.name) : this.showError(this.translationService.translate("Invalid file type. Use .glb"));
    }
  }
  onTagInput(t) {
    let e = t.target.value;
    if (e.includes(",")) {
      let n = e.split(",").map((a) => a.trim()).filter(Boolean);
      for (let a of n) this.avatarPersonalityTags.includes(a) || this.avatarPersonalityTags.push(a);
      this.tagInput = "";
    }
  }
  onTagKeydown(t) {
    if (t.key === "Enter") {
      t.preventDefault();
      let e = this.tagInput.trim();
      e && !this.avatarPersonalityTags.includes(e) && this.avatarPersonalityTags.push(e), this.tagInput = "";
    }
  }
  removeTag(t) {
    this.avatarPersonalityTags.splice(t, 1);
  }
  saveAvatar() {
    if (!this.avatarName) {
      this.showError(this.translationService.translate("Avatar name is required"));
      return;
    }
    if (!this.editingAvatar && (!this.thumbnailFile || !this.glbFile)) {
      this.showError(this.translationService.translate("Thumbnail and 3D model are required"));
      return;
    }
    if (!this.selectedLanguageId) {
      this.showError(this.translationService.translate("Language is required"));
      return;
    }
    let t = { name: this.avatarName, description: this.avatarDescription, gender: this.avatarGender, personalityTags: this.avatarPersonalityTags.join(", "), bgColor: "#FFFFFF", mediaAssetId: null, languageId: this.selectedLanguageId };
    this.avatarFormLoading = true, this.editingAvatar ? this.mgmtSvc.editAvatar(this.editingAvatar.id, this.thumbnailFile, this.glbFile, t).subscribe({ next: () => {
      this.showSuccess(this.translationService.translate("Avatar updated successfully")), this.avatarDialogVisible = false, this.resetAvatarForm(), this.fetchAvatars(), this.avatarFormLoading = false;
    }, error: (e) => {
      let n = e?.error?.message || this.translationService.translate("Failed to save avatar");
      this.showError(n), this.avatarFormLoading = false;
    } }) : this.mgmtSvc.createAvatar(this.thumbnailFile, this.glbFile, t).subscribe({ next: () => {
      this.showSuccess(this.translationService.translate("Avatar created successfully")), this.avatarDialogVisible = false, this.resetAvatarForm(), this.fetchAvatars(), this.avatarFormLoading = false;
    }, error: (e) => {
      let n = e?.error?.message || this.translationService.translate("Failed to save avatar");
      this.showError(n), this.avatarFormLoading = false;
    } });
  }
  deleteAvatarConfirm(t, e) {
    if (e.isSelected) {
      this.showError(this.translationService.translate("Cannot delete the default avatar. Set another avatar as default first."));
      return;
    }
    this.confirmationService.confirm({ target: t.target, message: this.translationService.translate("Are you sure you want to delete this avatar?"), icon: "none", acceptLabel: this.translationService.translate("Delete"), rejectLabel: this.translationService.translate("Cancel"), acceptButtonStyleClass: "p-button-danger p-button-sm ml-2", rejectButtonStyleClass: "p-button-outlined p-button-sm", accept: () => {
      this.mgmtSvc.deleteAvatar(e.id).subscribe({ next: () => {
        this.showSuccess(this.translationService.translate("Avatar deleted successfully")), this.fetchAvatars();
      }, error: (n) => {
        let a = n?.error?.message || this.translationService.translate("Failed to delete avatar");
        this.showError(a);
      } });
    } });
  }
  static \u0275fac = function(e) {
    return new (e || i5)(x(E), x(se), x(He), x($e), x(R), x(q));
  };
  static \u0275cmp = I({ type: i5, selectors: [["app-personalization"]], viewQuery: function(e, n) {
    if (e & 1 && vt(In, 5), e & 2) {
      let a;
      Ae(a = Ie()) && (n.fileInput = a.first);
    }
  }, standalone: true, features: [oe([E, se]), z], decls: 124, vars: 116, consts: [["thumbnailInput", ""], ["glbInput", ""], ["fileInput", ""], [1, "ace-list-page"], [1, "personalization-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "personalization-title", "ace-list-title", "no-wrap"], [1, "header-actions", "ace-list-actions"], [1, "margin-top-20"], [1, "section-container", "ace-template-container", "h-100"], [1, "section-content", "ace-template-container__body"], [1, "avatar-section-header"], ["type", "button", 1, "add-avatar-plus-btn", 3, "click", "title"], ["aria-hidden", "true", 1, "fa", "fa-plus"], [1, "avatar-grid"], [1, "empty-state"], ["appendTo", "body", 3, "visibleChange", "header", "modal", "visible", "contentStyle"], [1, "dialog-inner-content"], [3, "onChange", "activeIndex"], [3, "header"], [1, "theme-grid"], [1, "upload-form"], ["pTemplate", "footer"], ["appendTo", "body", 3, "visibleChange", "onHide", "header", "modal", "visible", "contentStyle"], [1, "avatar-form"], [1, "card", "mb-3"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "avatar-form__row"], [1, "avatar-form__field"], [1, "text-danger"], ["type", "text", "pInputText", "", 3, "ngModelChange", "ngModel", "placeholder"], ["optionLabel", "label", "optionValue", "value", "appendTo", "body", 3, "ngModelChange", "options", "ngModel", "placeholder"], ["pInputTextarea", "", "rows", "2", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "text", "pInputText", "", 3, "ngModelChange", "input", "keydown", "ngModel", "placeholder"], [1, "tag-badges"], ["class", "text-danger", 4, "ngIf"], [1, "file-upload-zone", 3, "click"], [1, "file-upload-placeholder"], [1, "file-upload-preview"], ["type", "file", "accept", ".jpg,.jpeg,.png", "hidden", "", 3, "change"], ["type", "file", "accept", ".glb", "hidden", "", 3, "change"], ["optionLabel", "name", "optionValue", "id", "appendTo", "body", 3, "ngModelChange", "options", "ngModel", "placeholder"], [1, "text-muted", "d-block", "mt-1"], [1, "section-actions"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "btnClick", "buttonText", "disabled"], [1, "avatar-card", "avatar-card--skeleton"], [1, "skeleton-thumbnail"], [1, "skeleton-footer"], [1, "skeleton-text"], [1, "skeleton-actions"], [1, "avatar-card", 3, "avatar-card--selected"], [1, "avatar-card", 3, "click"], [1, "avatar-card__badge"], [1, "avatar-card__thumbnail", 3, "ngStyle"], [3, "src", "alt"], [1, "avatar-card__overlay"], ["type", "button", 1, "avatar-card__action-btn", 3, "click", "title"], [1, "fa-solid"], [1, "fa-solid", "fa-palette"], [1, "fa-solid", "fa-pen"], ["type", "button", 1, "avatar-card__action-btn", "avatar-card__action-btn--danger", 3, "click", "title"], [1, "fa-solid", "fa-trash"], [1, "avatar-card__footer"], [1, "avatar-card__name"], [1, "avatar-card__tags"], [1, "fa", "fa-check"], [1, "avatar-tag"], [1, "fa", "fa-user-slash", "empty-state__icon"], [1, "empty-state__text"], [1, "theme-card", "theme-card--skeleton"], [1, "theme-card", 3, "theme-card--selected"], [1, "theme-card", 3, "click"], [1, "theme-card__img", 3, "src", "alt"], [1, "theme-card__play-overlay"], [1, "theme-card__name"], [1, "theme-card__check"], ["type", "button", 1, "theme-card__delete-btn", 3, "click"], [1, "fa", "fa-play"], [1, "fa", "fa-check-circle"], [1, "theme-card", "theme-card--add", 3, "click"], [1, "fa", "fa-plus-circle", "theme-card--add-icon"], [1, "theme-card--add-text"], [1, "upload-form__field"], ["inputType", "text", 3, "inputChange", "hasLabel", "inputLabel", "value"], ["inputType", "dropdown", "dropdownOptionId", "id", "dropdownOptionValue", "value", 3, "optionSelected", "hasLabel", "inputLabel", "dropdownData", "value"], [1, "upload-form__label"], [1, "upload-dropzone", 3, "dragover", "dragleave", "drop", "click"], [1, "upload-dropzone__preview"], ["type", "file", "hidden", "", 3, "change", "accept"], [1, "upload-form__actions"], ["buttonType", "button", "buttonMainStyle", "btn btn-primary", 3, "btnClick", "buttonText", "disabled"], ["buttonType", "button", "buttonMainStyle", "btn btn-danger", 3, "btnClick", "buttonText"], [1, "fa", "fa-cloud-upload-alt", "upload-dropzone__icon"], [1, "upload-dropzone__text"], [1, "upload-dropzone__preview-img", 3, "src", "alt"], [1, "upload-dropzone__preview-name"], ["buttonType", "iconBtn", "buttonFontawesomeIcon", "fa-xmark", 3, "btnClick", "buttonCustomStyle"], [1, "modal-actions"], [1, "tag-badge"], [1, "fa", "fa-times", "tag-badge__remove", 3, "click"], [1, "fa", "fa-image"], ["alt", "Preview", 3, "src"], [1, "fa", "fa-cube"], [1, "fa", "fa-cube", 2, "font-size", "24px", "color", "#6366f1"]], template: function(e, n) {
    if (e & 1) {
      let a = T();
      o(0, "div", 3), v(1, "p-toast")(2, "p-confirmPopup"), o(3, "div", 4)(4, "div", 5)(5, "span", 6), f(6), d(7, "aceTranslate"), l()(), o(8, "div", 7), v(9, "app-breadcrumb"), l()(), o(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "div", 11)(14, "button", 12), d(15, "aceTranslate"), d(16, "aceTranslate"), b("click", function() {
        return g(a), h(n.openAddAvatarDialog());
      }), v(17, "i", 13), l()(), _(18, Vn, 3, 1, "div", 14)(19, Nn, 3, 0, "div", 14)(20, Un, 5, 3, "div", 15), o(21, "p-dialog", 16), d(22, "aceTranslate"), V("visibleChange", function(u) {
        return g(a), L(n.dialogVisible, u) || (n.dialogVisible = u), h(u);
      }), v(23, "p-confirmPopup"), o(24, "div", 17)(25, "app-tab-view", 18), b("onChange", function(u) {
        return g(a), h(n.onThemeTabChange(u));
      }), o(26, "app-tab-panel", 19), d(27, "aceTranslate"), _(28, Hn, 3, 1, "div", 20)(29, qn, 3, 0, "div", 20), l(), o(30, "app-tab-panel", 19), d(31, "aceTranslate"), _(32, Qn, 8, 3, "div", 20)(33, ei, 21, 25, "div", 21), l()()(), _(34, ni, 1, 1, "ng-template", 22), l(), o(35, "p-dialog", 23), d(36, "aceTranslate"), d(37, "aceTranslate"), V("visibleChange", function(u) {
        return g(a), L(n.avatarDialogVisible, u) || (n.avatarDialogVisible = u), h(u);
      }), b("onHide", function() {
        return g(a), h(n.resetAvatarForm());
      }), o(38, "div", 24)(39, "div", 25)(40, "div", 26)(41, "h6", 27), f(42), d(43, "aceTranslate"), l()(), o(44, "div", 28)(45, "div", 29)(46, "div", 30)(47, "label"), f(48), d(49, "aceTranslate"), o(50, "span", 31), f(51, "*"), l()(), o(52, "input", 32), d(53, "aceTranslate"), V("ngModelChange", function(u) {
        return g(a), L(n.avatarName, u) || (n.avatarName = u), h(u);
      }), l()(), o(54, "div", 30)(55, "label"), f(56), d(57, "aceTranslate"), o(58, "span", 31), f(59, "*"), l()(), o(60, "p-dropdown", 33), d(61, "aceTranslate"), V("ngModelChange", function(u) {
        return g(a), L(n.avatarGender, u) || (n.avatarGender = u), h(u);
      }), l()()(), o(62, "div", 30)(63, "label"), f(64), d(65, "aceTranslate"), l(), o(66, "textarea", 34), d(67, "aceTranslate"), V("ngModelChange", function(u) {
        return g(a), L(n.avatarDescription, u) || (n.avatarDescription = u), h(u);
      }), l()(), o(68, "div", 30)(69, "label"), f(70), d(71, "aceTranslate"), l(), o(72, "input", 35), d(73, "aceTranslate"), V("ngModelChange", function(u) {
        return g(a), L(n.tagInput, u) || (n.tagInput = u), h(u);
      }), b("input", function(u) {
        return g(a), h(n.onTagInput(u));
      })("keydown", function(u) {
        return g(a), h(n.onTagKeydown(u));
      }), l(), _(74, ai, 3, 0, "div", 36), l()()(), o(75, "div", 25)(76, "div", 26)(77, "h6", 27), f(78), d(79, "aceTranslate"), l()(), o(80, "div", 28)(81, "div", 29)(82, "div", 30)(83, "label"), f(84), d(85, "aceTranslate"), _(86, ri, 2, 0, "span", 37), l(), o(87, "div", 38), b("click", function() {
        g(a);
        let u = X(91);
        return h(u.click());
      }), _(88, oi, 5, 3, "div", 39)(89, si, 3, 2, "div", 40), o(90, "input", 41, 0), b("change", function(u) {
        return g(a), h(n.onThumbnailSelected(u));
      }), l()()(), o(92, "div", 30)(93, "label"), f(94), d(95, "aceTranslate"), _(96, pi, 2, 0, "span", 37), l(), o(97, "div", 38), b("click", function() {
        g(a);
        let u = X(102);
        return h(u.click());
      }), _(98, di, 5, 3, "div", 39)(99, ci, 4, 1, "div", 40)(100, mi, 5, 3, "div", 39), o(101, "input", 42, 1), b("change", function(u) {
        return g(a), h(n.onGlbSelected(u));
      }), l()()()()()(), o(103, "div", 25)(104, "div", 26)(105, "h6", 27), f(106), d(107, "aceTranslate"), l()(), o(108, "div", 28)(109, "div", 30)(110, "label"), f(111), d(112, "aceTranslate"), o(113, "span", 31), f(114, "*"), l()(), o(115, "p-dropdown", 43), d(116, "aceTranslate"), V("ngModelChange", function(u) {
        return g(a), L(n.selectedLanguageId, u) || (n.selectedLanguageId = u), h(u);
      }), l(), o(117, "small", 44), f(118), d(119, "aceTranslate"), l()()()()(), _(120, ui, 6, 9, "ng-template", 22), l(), o(121, "div", 45)(122, "app-button", 46), d(123, "aceTranslate"), b("btnClick", function() {
        return g(a), h(n.setDefaultAvatar());
      }), l()()()()()();
    }
    e & 2 && (r(6), S(" ", c(7, 60, "Personalization"), " "), r(8), p("title", c(15, 62, "Add Avatar")), ye("aria-label", c(16, 64, "Add Avatar")), r(4), w(n.loading ? 18 : -1), r(), w(!n.loading && n.avatars.length > 0 ? 19 : -1), r(), w(!n.loading && n.avatars.length === 0 ? 20 : -1), r(), J(M(110, kn)), p("header", c(22, 66, "Background Theme"))("modal", true), D("visible", n.dialogVisible), p("contentStyle", M(111, En)), r(4), p("activeIndex", n.activeThemeTab), r(), p("header", c(27, 68, "System Themes")), r(2), w(n.themesLoading ? 28 : 29), r(2), p("header", c(31, 70, "Custom Themes")), r(2), w(n.showUploadForm ? 33 : 32), r(3), J(M(112, On)), p("header", n.editingAvatar ? c(36, 72, "Edit Avatar") : c(37, 74, "Add Avatar"))("modal", true), D("visible", n.avatarDialogVisible), p("contentStyle", M(113, Fn)), r(7), C(c(43, 76, "General Information")), r(6), S("", c(49, 78, "Avatar Name"), " "), r(4), D("ngModel", n.avatarName), p("placeholder", c(53, 80, "Enter avatar name")), r(4), S("", c(57, 82, "Avatar Gender"), " "), r(4), J(M(114, Qt)), p("options", n.genderOptions), D("ngModel", n.avatarGender), p("placeholder", c(61, 84, "Select gender")), r(4), C(c(65, 86, "Description")), r(2), D("ngModel", n.avatarDescription), p("placeholder", c(67, 88, "Enter description")), r(4), C(c(71, 90, "Personality Tags")), r(2), D("ngModel", n.tagInput), p("placeholder", c(73, 92, "e.g. Friendly, Smart, Warm")), r(2), w(n.avatarPersonalityTags.length > 0 ? 74 : -1), r(4), C(c(79, 94, "Avatar Assets")), r(6), S("", c(85, 96, "Thumbnail Image"), " "), r(2), p("ngIf", !n.editingAvatar), r(2), w(n.thumbnailPreviewUrl ? -1 : 88), r(), w(n.thumbnailPreviewUrl ? 89 : -1), r(5), S("", c(95, 98, "3D Model"), " "), r(2), p("ngIf", !n.editingAvatar), r(2), w(!n.glbFileName && !n.editingAvatar ? 98 : -1), r(), w(n.glbFileName ? 99 : -1), r(), w(!n.glbFileName && n.editingAvatar ? 100 : -1), r(6), C(c(107, 100, "Language Settings")), r(5), S("", c(112, 102, "Languages"), " "), r(4), J(M(115, Qt)), p("options", n.languages), D("ngModel", n.selectedLanguageId), p("placeholder", c(116, 104, "Select language")), r(3), S(" ", c(119, 106, "Voice is resolved automatically from the selected language and avatar gender. Manage voices in Language Definition."), " "), r(4), p("buttonText", c(123, 108, "Save"))("disabled", !n.selectedAvatarId || n.saving));
  }, dependencies: [P, k, Ee, De, Tt, St, Pt, ce, de, pe, Be, ze, Zt, qt, zt, Vt, Ft, Ot, Rt, Bt, Z, Ut, Nt, ue, ge, me], styles: [`

.no-wrap[_ngcontent-%COMP%] {
  white-space: nowrap;
}
.personalization-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.personalization-title[_ngcontent-%COMP%] {
  white-space: nowrap;
}
.header-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
}
.margin-top-20[_ngcontent-%COMP%] {
  margin-top: 20px;
}
.avatar-section-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}
.add-avatar-plus-btn[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: 1px solid #5bc47a;
  border-radius: 8px;
  background: #fff;
  color: #2fa45c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.add-avatar-plus-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 16px;
  line-height: 1;
}
.add-avatar-plus-btn[_ngcontent-%COMP%]:hover {
  background: #f2fbf5;
  border-color: #3fb567;
}
.add-avatar-plus-btn[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(63, 181, 103, 0.2);
}
.section-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
}
.avatar-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 8px;
}
@media (max-width: 1200px) {
  .avatar-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 768px) {
  .avatar-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 480px) {
  .avatar-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.avatar-card[_ngcontent-%COMP%] {
  position: relative;
  border: 2px solid #e6edf3;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  background: var(--white-color, #fff);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}
.avatar-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}
.avatar-card--selected[_ngcontent-%COMP%] {
  border-color: var(--primary-light, #33f);
  box-shadow: 0 4px 14px rgba(51, 51, 255, 0.12);
}
.avatar-card__badge[_ngcontent-%COMP%] {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary-light, #33f);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  z-index: 2;
  box-shadow: 0 2px 6px rgba(51, 51, 255, 0.3);
}
.avatar-card__thumbnail[_ngcontent-%COMP%] {
  height: 200px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background-color: #f5f7fb;
  overflow: hidden;
  position: relative;
}
.avatar-card__thumbnail[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  position: relative;
  z-index: 0;
}
.avatar-card__overlay[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.2s ease;
  z-index: 1;
}
.avatar-card[_ngcontent-%COMP%]:hover   .avatar-card__overlay[_ngcontent-%COMP%] {
  opacity: 1;
}
.avatar-card__action-btn[_ngcontent-%COMP%] {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: #374151;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.15s ease, transform 0.15s ease;
}
.avatar-card__action-btn[_ngcontent-%COMP%]:hover {
  background: #fff;
  transform: scale(1.1);
}
.avatar-card__action-btn--danger[_ngcontent-%COMP%] {
  color: #ef4444;
}
.avatar-card__action-btn--danger[_ngcontent-%COMP%]:hover {
  background: #fef2f2;
}
.avatar-card__footer[_ngcontent-%COMP%] {
  padding: 12px 14px;
  border-top: 1px solid #e6edf3;
  background: var(--white-color, #fff);
}
.avatar-card__name[_ngcontent-%COMP%] {
  font-weight: 600;
  font-size: 14px;
  color: var(--Text-color, #333);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.avatar-card--skeleton[_ngcontent-%COMP%] {
  pointer-events: none;
  border-color: #f0f0f0;
}
.skeleton-thumbnail[_ngcontent-%COMP%] {
  height: 180px;
  background:
    linear-gradient(
      90deg,
      #f0f0f0 25%,
      #e8e8e8 50%,
      #f0f0f0 75%);
  background-size: 200% 100%;
  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;
}
.skeleton-footer[_ngcontent-%COMP%] {
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #f0f0f0;
}
.skeleton-text[_ngcontent-%COMP%] {
  height: 16px;
  width: 80px;
  background: #f0f0f0;
  border-radius: 4px;
  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;
}
.skeleton-actions[_ngcontent-%COMP%] {
  height: 32px;
  width: 70px;
  background: #f0f0f0;
  border-radius: 8px;
  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;
}
@keyframes _ngcontent-%COMP%_shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
.empty-state[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #9ca3af;
}
.empty-state__icon[_ngcontent-%COMP%] {
  font-size: 48px;
  margin-bottom: 16px;
}
.empty-state__text[_ngcontent-%COMP%] {
  font-size: 15px;
  font-weight: 500;
}
  .p-confirm-popup .p-confirm-popup-icon {
  display: none !important;
}
  .p-confirm-popup .p-confirm-popup-footer {
  gap: 8px;
}
  .p-dropdown {
  width: 100% !important;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  min-height: 42px;
}
  .p-dropdown .p-dropdown-label {
  padding: 10px 14px;
  font-size: 14px;
  color: #374151;
}
  .p-dropdown .p-dropdown-label.p-placeholder {
  color: #9ca3af;
}
  .p-dropdown .p-dropdown-trigger {
  width: 2.5rem;
  color: #6b7280;
}
  .p-dropdown-panel {
  border: 1px solid #e6edf3;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  background: #fff;
}
  .p-dropdown-panel .p-dropdown-items {
  padding: 4px 0;
}
  .p-dropdown-panel .p-dropdown-item {
  padding: 10px 14px;
  font-size: 14px;
  color: #374151;
  border-radius: 0;
}
  .p-dropdown-panel .p-dropdown-item:hover {
  background: #f3f4f6;
}
  .p-dropdown-panel .p-dropdown-item.p-highlight {
  background: var(--primary-light, #33f);
  color: #fff;
}
  .p-highlight {
  height: auto !important;
}
  p-multiselect, 
  .p-multiselect {
  display: flex !important;
  width: 100% !important;
  border: 1px solid #d1d5db !important;
  border-radius: 8px !important;
  min-height: 42px;
  background: #fff;
  position: relative;
  overflow: hidden;
}
  p-multiselect .p-multiselect-label-container, 
  .p-multiselect .p-multiselect-label-container {
  overflow: hidden;
  flex: 1;
}
  p-multiselect .p-multiselect-label, 
  .p-multiselect .p-multiselect-label {
  padding: 10px 14px;
  font-size: 14px;
  color: #374151;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
  p-multiselect .p-multiselect-label.p-placeholder, 
  .p-multiselect .p-multiselect-label.p-placeholder {
  color: #9ca3af;
}
  p-multiselect .p-multiselect-trigger, 
  .p-multiselect .p-multiselect-trigger {
  width: 2.5rem;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
  .p-multiselect-panel {
  border: 1px solid #e6edf3;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  background: #fff;
}
  .p-multiselect-panel .p-multiselect-items {
  padding: 4px 0;
}
  .p-multiselect-panel .p-multiselect-item {
  padding: 10px 14px;
  font-size: 14px;
  color: #374151;
}
  .p-multiselect-panel .p-multiselect-item:hover {
  background: #f3f4f6;
}
  .p-multiselect-panel .p-multiselect-item.p-highlight {
  background: rgba(51, 51, 255, 0.08);
  color: var(--primary-light, #33f);
}
  .p-dialog {
  border-radius: 12px;
  overflow: hidden;
}
  .p-dialog-header {
  padding: 16px 20px !important;
  background: var(--white-color, #fff) !important;
  border-bottom: 1px solid #e6edf3;
}
  .p-dialog-title {
  font-size: 16px !important;
  font-weight: 600 !important;
  color: var(--Text-color, #333) !important;
}
  .p-dialog-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.dialog-inner-content[_ngcontent-%COMP%] {
  padding: 0 20px 20px;
  background: var(--white-color, #fff);
}
  .p-dialog-footer {
  padding: 12px 20px !important;
  border-top: 1px solid #e6edf3 !important;
  background: var(--white-color, #fff) !important;
}
.modal-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
.theme-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  max-height: 360px;
  overflow-y: auto;
  padding: 8px 4px;
  margin-top: 4px;
}
@media (max-width: 992px) {
  .theme-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 768px) {
  .theme-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
}
.theme-card[_ngcontent-%COMP%] {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  height: 160px;
  background: #f5f7fb;
}
.theme-card[_ngcontent-%COMP%]:hover {
  border-color: var(--primary-light, #33f);
  box-shadow: 0 4px 12px rgba(51, 51, 255, 0.1);
}
.theme-card--selected[_ngcontent-%COMP%] {
  border-color: var(--primary-light, #33f);
  box-shadow: 0 4px 12px rgba(51, 51, 255, 0.15);
}
.theme-card--skeleton[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      90deg,
      #f0f0f0 25%,
      #e8e8e8 50%,
      #f0f0f0 75%);
  background-size: 200% 100%;
  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;
  pointer-events: none;
}
.theme-card__img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.theme-card__name[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px 12px 8px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  color: #fff;
  font-size: 13px;
  font-weight: 500;
}
.theme-card__check[_ngcontent-%COMP%] {
  position: absolute;
  top: 8px;
  right: 8px;
  color: var(--primary-light, #33f);
  font-size: 22px;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
}
.theme-card__play-overlay[_ngcontent-%COMP%] {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  pointer-events: none;
}
.theme-card__delete-btn[_ngcontent-%COMP%] {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  min-width: 24px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.2s ease;
}
.theme-card__delete-btn[_ngcontent-%COMP%]:hover {
  background: rgba(0, 0, 0, 0.8);
}
.theme-card--add[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 2px dashed #c7ced6;
  background: var(--white-color, #fff);
  transition: border-color 0.2s ease, background 0.2s ease;
}
.theme-card--add[_ngcontent-%COMP%]:hover {
  border-color: var(--primary-light, #33f);
  background: rgba(51, 51, 255, 0.03);
  box-shadow: none;
}
.theme-card--add-icon[_ngcontent-%COMP%] {
  font-size: 32px;
  color: var(--primary-light, #33f);
}
.theme-card--add-text[_ngcontent-%COMP%] {
  font-weight: 600;
  font-size: 14px;
  color: var(--Text-color, #333);
}
.upload-form[_ngcontent-%COMP%] {
  margin-top: 12px;
}
.upload-form__field[_ngcontent-%COMP%] {
  margin-bottom: 16px;
}
.upload-form__label[_ngcontent-%COMP%] {
  display: block;
  font-weight: 600;
  font-size: 14px;
  color: var(--Text-color, #333);
  margin-bottom: 6px;
}
.upload-form__actions[_ngcontent-%COMP%] {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
.upload-dropzone[_ngcontent-%COMP%] {
  border: 2px dashed #c7ced6;
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
  background: var(--white-color, #fff);
}
.upload-dropzone[_ngcontent-%COMP%]:hover {
  border-color: var(--primary-light, #33f);
}
.upload-dropzone--active[_ngcontent-%COMP%] {
  border-color: var(--primary-light, #33f);
  background: rgba(51, 51, 255, 0.04);
}
.upload-dropzone__icon[_ngcontent-%COMP%] {
  font-size: 36px;
  color: var(--primary-light, #33f);
  margin-bottom: 12px;
  display: block;
}
.upload-dropzone__text[_ngcontent-%COMP%] {
  color: #6b7280;
  font-size: 14px;
  margin: 0;
}
.upload-dropzone__preview[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.upload-dropzone__preview-img[_ngcontent-%COMP%] {
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e6edf3;
}
.upload-dropzone__preview-name[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--Text-color, #333);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[_nghost-%COMP%]     app-tab-view .tab-header {
  border-bottom: 1px solid #e6edf3;
  margin-bottom: 0;
}
[_nghost-%COMP%]     app-tab-view .tab-btn {
  padding: 10px 20px;
  font-weight: 500;
  font-size: 14px;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;
}
[_nghost-%COMP%]     app-tab-view .tab-btn.active {
  color: var(--primary-light, #33f);
  border-bottom-color: var(--primary-light, #33f);
}
[dir=rtl][_nghost-%COMP%]   .avatar-card__badge[_ngcontent-%COMP%], [dir=rtl]   [_nghost-%COMP%]   .avatar-card__badge[_ngcontent-%COMP%] {
  right: auto;
  left: 10px;
}
[dir=rtl][_nghost-%COMP%]   .theme-card__check[_ngcontent-%COMP%], [dir=rtl]   [_nghost-%COMP%]   .theme-card__check[_ngcontent-%COMP%] {
  right: auto;
  left: 8px;
}
[dir=rtl][_nghost-%COMP%]   .theme-card__delete-btn[_ngcontent-%COMP%], [dir=rtl]   [_nghost-%COMP%]   .theme-card__delete-btn[_ngcontent-%COMP%] {
  right: auto;
  left: 8px;
}
@media (max-width: 768px) {
  .theme-panel[_ngcontent-%COMP%] {
    padding: 14px;
  }
  .upload-dropzone[_ngcontent-%COMP%] {
    padding: 24px 16px;
  }
}
.avatar-card__tags[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 8px;
}
.avatar-tag[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  background: #f0f1f3;
  border-radius: 12px;
  font-size: 11px;
  color: #4b5563;
  font-weight: 500;
}
.tag-remove[_ngcontent-%COMP%] {
  cursor: pointer;
  font-size: 10px;
  color: #9ca3af;
}
.tag-remove[_ngcontent-%COMP%]:hover {
  color: #ef4444;
}
.avatar-form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.avatar-form__section[_ngcontent-%COMP%] {
  border: 1px solid #e6edf3;
  border-radius: 12px;
  background: #fff;
}
.avatar-form__section-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background: #f8f9fb;
  border-bottom: 1px solid #e6edf3;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}
.avatar-form__section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--primary-light, #33f);
  width: 18px;
  text-align: center;
}
.avatar-form__section-body[_ngcontent-%COMP%] {
  padding: 20px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.avatar-form__row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.avatar-form__field[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.avatar-form__field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}
.avatar-form__field[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%], 
.avatar-form__field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
}
.avatar-form__field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {
  resize: vertical;
  min-height: 70px;
}
.tag-badges[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}
.tag-badge[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: var(--primary-light, #33f);
  color: #fff;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}
.tag-badge__remove[_ngcontent-%COMP%] {
  cursor: pointer;
  font-size: 10px;
  opacity: 0.7;
}
.tag-badge__remove[_ngcontent-%COMP%]:hover {
  opacity: 1;
}
.tag-badge--accent[_ngcontent-%COMP%] {
  background: #10b981;
}
.file-upload-zone[_ngcontent-%COMP%] {
  border: 2px dashed #d1d5db;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.file-upload-zone[_ngcontent-%COMP%]:hover {
  border-color: #6366f1;
}
.file-upload-placeholder[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #9ca3af;
}
.file-upload-placeholder[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 24px;
}
.file-upload-placeholder[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 13px;
}
.file-upload-preview[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.file-upload-preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  max-height: 60px;
  max-width: 100%;
  border-radius: 8px;
  object-fit: contain;
}
.file-upload-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 12px;
  color: #6b7280;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect {
  background: #252630 !important;
  border-color: rgba(148, 163, 184, 0.22) !important;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-dropdown-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-dropdown-label, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-multiselect-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-multiselect-label, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-dropdown-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-dropdown-label, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-multiselect-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-multiselect-label, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-dropdown-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-dropdown-label, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-multiselect-label, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-multiselect-label {
  color: #f8fafc;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-dropdown-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-dropdown-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-multiselect-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-multiselect-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-dropdown-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-dropdown-trigger, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown .p-multiselect-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown .p-multiselect-trigger, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-dropdown-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-dropdown-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-multiselect-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-multiselect-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-dropdown-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-dropdown-trigger, 
html[data-bs-theme=dark][_nghost-%COMP%]     p-multiselect .p-multiselect-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     p-multiselect .p-multiselect-trigger, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-dropdown-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-dropdown-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-multiselect-label.p-placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-multiselect-label.p-placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-dropdown-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-dropdown-trigger, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect .p-multiselect-trigger, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect .p-multiselect-trigger {
  color: #94a3b8;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel {
  background: #1f2028;
  border-color: rgba(148, 163, 184, 0.22);
  box-shadow: 0 18px 44px rgba(2, 6, 23, 0.34);
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item {
  color: #e2e8f0;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item:hover {
  background: #2a2b34;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item.p-highlight, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-dropdown-item.p-highlight, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item.p-highlight, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-dropdown-item.p-highlight {
  background: rgba(99, 102, 241, 0.22);
  color: #c7d2fe;
}
html[data-bs-theme=dark][_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item.p-highlight, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-dropdown-panel .p-multiselect-item.p-highlight, 
html[data-bs-theme=dark][_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item.p-highlight, html[data-bs-theme=dark]   [_nghost-%COMP%]     .p-multiselect-panel .p-multiselect-item.p-highlight {
  background: rgba(99, 102, 241, 0.18);
  color: #c7d2fe;
}`] });
};
var ve = class i6 {
  constructor(t) {
    this.http = t;
  }
  base = y.baseUrl;
  ep = y.languageDefinition;
  getActiveLanguages() {
    return this.http.get(`${this.base}${this.ep.getActiveLanguages}`).pipe(Q((t) => t?.data ?? []));
  }
  getAllLanguages() {
    return this.http.get(`${this.base}${this.ep.getAllLanguages}`).pipe(Q((t) => t?.data ?? []));
  }
  getLanguageById(t) {
    return this.http.get(`${this.base}${this.ep.getLanguageById}/${t}`).pipe(Q((e) => e?.data ?? null));
  }
  addLanguage(t) {
    return this.http.post(`${this.base}${this.ep.addLanguage}`, t).pipe(Q((e) => e?.data));
  }
  editLanguage(t, e) {
    return this.http.put(`${this.base}${this.ep.editLanguage}/${t}`, e).pipe(Q((n) => n?.data));
  }
  deleteLanguage(t) {
    return this.http.delete(`${this.base}${this.ep.deleteLanguage}/${t}`).pipe(Q(() => {
    }));
  }
  static \u0275fac = function(e) {
    return new (e || i6)($(R));
  };
  static \u0275prov = H({ token: i6, factory: i6.\u0275fac, providedIn: "root" });
};
var gi = () => ({ width: "48rem" }), hi = () => ({ "max-height": "75vh", "overflow-y": "auto", padding: "24px 28px" });
function fi(i12, t) {
  i12 & 1 && (o(0, "div", 28), f(1), d(2, "aceTranslate"), l()), i12 & 2 && (r(), S(" ", c(2, 1, "No voices configured yet. This language will not be selectable on avatars until at least one voice is added."), " "));
}
function vi(i12, t) {
  if (i12 & 1 && (o(0, "div", 29), f(1), d(2, "aceTranslate"), l()), i12 & 2) {
    let e = m();
    r(), bt("", c(2, 2, "Last Updated On"), ": ", e.lastUpdatedDisplayText, "");
  }
}
function bi(i12, t) {
  if (i12 & 1 && v(0, "app-button", 30), i12 & 2) {
    let e = m();
    p("buttonText", e.actionButtonText);
  }
}
function _i(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "div", 31)(1, "app-button", 18), d(2, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return h(a.cancelVoiceEdit());
    }), l(), o(3, "app-button", 32), d(4, "aceTranslate"), d(5, "aceTranslate"), b("btnClick", function() {
      g(e);
      let a = m();
      return h(a.saveVoiceDraft());
    }), l()();
  }
  if (i12 & 2) {
    let e = m();
    r(), p("buttonText", c(2, 2, "Cancel")), r(2), p("buttonText", e.voiceEditingRowKey !== null ? c(4, 4, "Update Voice") : c(5, 6, "Add Voice"));
  }
}
var Ke = class i7 {
  constructor(t, e, n, a) {
    this.cdr = t;
    this.languageService = e;
    this.messageService = n;
    this.translationService = a;
    this.initializeTranslatedOptions(), this.buildVoiceTableHeader();
  }
  mode = "create";
  languageData = null;
  onSave;
  onCancel;
  saved = new Ce();
  formSubmitted = false;
  saving = false;
  directions = [];
  genderOptions = [];
  activeOptions = [];
  get nameErrors() {
    return { required: this.translationService.translate("Language name is required.") };
  }
  get codeErrors() {
    return { required: this.translationService.translate("Language code is required.") };
  }
  get directionErrors() {
    return { required: this.translationService.translate("Direction is required.") };
  }
  get voiceNameErrors() {
    return { required: this.translationService.translate("Voice name is required.") };
  }
  get voiceIdErrors() {
    return { required: this.translationService.translate("Voice ID is required.") };
  }
  get voiceGenderErrors() {
    return { required: this.translationService.translate("Voice gender is required.") };
  }
  voices = [];
  voicesTableData = [];
  voicesTableHeader = [];
  nextRowKey = 1;
  voiceFormVisible = false;
  voiceEditingRowKey = null;
  voiceFormSubmitted = false;
  form = new Te({ name: new A("", { nonNullable: true, validators: [ee.required] }), code: new A("", { nonNullable: true, validators: [ee.required] }), direction: new A("ltr", { nonNullable: true, validators: [ee.required] }), isActive: new A(true, { nonNullable: true }) });
  voiceForm = new Te({ voiceId: new A("", { nonNullable: true, validators: [ee.required] }), name: new A("", { nonNullable: true, validators: [ee.required] }), accent: new A("", { nonNullable: true }), gender: new A(1, { nonNullable: true, validators: [ee.required] }), isDefault: new A(false, { nonNullable: true }) });
  lastAppliedMode = null;
  lastAppliedKey = void 0;
  wakeScheduled = false;
  get isViewOnly() {
    return this.mode === "view";
  }
  get modeType() {
    return this.isViewOnly ? "view" : "update";
  }
  get actionButtonText() {
    return this.mode === "edit" ? this.translationService.translate("Update") : this.translationService.translate("Create");
  }
  get voiceTableToolbar() {
    return this.isViewOnly ? "" : "md";
  }
  get lastUpdatedDisplayText() {
    return $t(this.languageData, "--");
  }
  ngDoCheck() {
    let t = this.languageData?.id ?? this.languageData;
    if (!(this.lastAppliedMode !== this.mode || this.lastAppliedKey !== t)) {
      this.applyDisabledState();
      return;
    }
    if (this.lastAppliedMode = this.mode, this.lastAppliedKey = t, this.mode === "create") {
      this.form.reset({ name: "", code: "", direction: "ltr", isActive: true }, { emitEvent: false }), this.voices = [], this.refreshVoicesTable(), this.formSubmitted = false, this.cancelVoiceEdit(), this.applyDisabledState(), this.wakeInputs();
      return;
    }
    if (this.languageData) {
      this.form.patchValue({ name: this.languageData.name ?? "", code: this.languageData.code ?? "", direction: this.languageData.direction ?? "ltr", isActive: this.languageData.isActive ?? true }, { emitEvent: false }), this.voices = (this.languageData.voices ?? []).map((n) => this.buildVoiceRow({ id: n.id ?? null, voiceId: n.voiceId ?? "", name: n.name ?? "", accent: n.accent ?? "", gender: typeof n.gender == "number" ? n.gender : 1, isDefault: !!n.isDefault })), this.refreshVoicesTable(), this.formSubmitted = false, this.cancelVoiceEdit(), this.applyDisabledState(), this.wakeInputs();
      return;
    }
    this.applyDisabledState();
  }
  applyDisabledState() {
    this.isViewOnly ? this.form.disable({ emitEvent: false }) : this.form.enable({ emitEvent: false });
  }
  wakeInputs() {
    this.wakeScheduled || (this.wakeScheduled = true, setTimeout(() => {
      this.wakeScheduled = false;
      let t = this.isViewOnly;
      t && this.form.enable({ emitEvent: false });
      for (let e of Object.keys(this.form.controls)) {
        let n = this.form.get(e);
        n && n.setValue(n.value, { emitEvent: true });
      }
      t && this.form.disable({ emitEvent: false }), this.cdr.detectChanges();
    }, 0));
  }
  buildVoiceTableHeader() {
    this.voicesTableHeader = [{ fieldName: "name", displayName: this.translationService.translate("Voice Name"), property: "name", canSort: true, canExport: true }, { fieldName: "voiceId", displayName: this.translationService.translate("Voice ID (11Labs)"), property: "voiceId", canSort: false, canExport: true }, { fieldName: "accent", displayName: this.translationService.translate("Voice Accent"), property: "accent", canSort: true, canExport: true }, { fieldName: "genderLabel", displayName: this.translationService.translate("Voice Gender"), property: "genderLabel", canSort: true, canExport: true }, { fieldName: "defaultLabel", displayName: this.translationService.translate("Default"), property: "defaultLabel", canSort: false, canExport: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Actions"), property: "tblAction", canSort: false, canExport: false }];
  }
  buildVoiceRow(t) {
    return { id: t.id ?? null, rowKey: t.rowKey ?? this.nextRowKey++, voiceId: t.voiceId, name: t.name, accent: t.accent ?? "", gender: t.gender, genderLabel: this.genderLabel(t.gender), isDefault: !!t.isDefault, defaultLabel: t.isDefault ? this.translationService.translate("Default") : "", tblAction: "" };
  }
  refreshVoicesTable() {
    this.voicesTableData = this.voices.map((t) => G(U({}, t), { genderLabel: this.genderLabel(t.gender), defaultLabel: t.isDefault ? this.translationService.translate("Default") : "" }));
  }
  refreshVoicesTableAsync = () => F(this, null, function* () {
    return this.refreshVoicesTable(), this.voicesTableData;
  });
  openAddVoice() {
    this.isViewOnly || (this.voiceEditingRowKey = null, this.voiceForm.reset({ voiceId: "", name: "", accent: "", gender: 1, isDefault: this.voices.length === 0 }), this.voiceFormSubmitted = false, this.voiceFormVisible = true);
  }
  openEditVoice(t) {
    if (this.isViewOnly || !t) return;
    let e = this.voices.find((n) => n.rowKey === t.rowKey);
    e && (this.voiceEditingRowKey = e.rowKey, this.voiceForm.reset({ voiceId: e.voiceId, name: e.name, accent: e.accent ?? "", gender: e.gender ?? 1, isDefault: !!e.isDefault }), this.voiceFormSubmitted = false, this.voiceFormVisible = true);
  }
  cancelVoiceEdit() {
    this.voiceFormVisible = false, this.voiceEditingRowKey = null, this.voiceFormSubmitted = false, this.voiceForm.reset({ voiceId: "", name: "", accent: "", gender: 1, isDefault: false });
  }
  saveVoiceDraft() {
    if (this.voiceFormSubmitted = true, this.voiceForm.invalid) {
      this.voiceForm.markAllAsTouched(), lt();
      return;
    }
    let t = this.voiceForm.getRawValue(), e = this.voiceEditingRowKey !== null ? this.voices.findIndex((s) => s.rowKey === this.voiceEditingRowKey) : -1, n = e >= 0 ? this.voices[e] : null, a = this.buildVoiceRow({ id: n?.id ?? null, rowKey: n?.rowKey, voiceId: t.voiceId.trim(), name: t.name.trim(), accent: (t.accent ?? "").trim(), gender: t.gender, isDefault: !!t.isDefault });
    a.isDefault && this.voices.forEach((s) => {
      s.isDefault = false, s.defaultLabel = "";
    }), e >= 0 ? this.voices[e] = a : this.voices.push(a), !this.voices.some((s) => s.isDefault) && this.voices.length > 0 && (this.voices[0].isDefault = true, this.voices[0].defaultLabel = this.translationService.translate("Default")), this.refreshVoicesTable(), this.cancelVoiceEdit();
  }
  deleteVoiceByRowKey = (t) => F(this, null, function* () {
    if (this.isViewOnly) return;
    let e = Number(t), n = this.voices.findIndex((s) => s.rowKey === e);
    if (n < 0) return;
    this.voices.splice(n, 1)[0]?.isDefault && this.voices.length > 0 && !this.voices.some((s) => s.isDefault) && (this.voices[0].isDefault = true), this.refreshVoicesTable();
  });
  genderLabel(t) {
    return t === 0 ? this.translationService.translate("Male") : this.translationService.translate("Female");
  }
  save() {
    if (this.isViewOnly) return;
    if (this.formSubmitted = true, this.form.invalid) {
      this.form.markAllAsTouched(), lt();
      return;
    }
    let t = this.form.getRawValue(), e = { name: t.name.trim(), code: t.code.trim(), direction: t.direction, isActive: this.toBoolean(t.isActive), voices: this.voices.map((s) => ({ id: s.id ?? void 0, voiceId: s.voiceId, name: s.name, accent: s.accent || null, gender: s.gender, isDefault: s.isDefault })) };
    this.saving = true;
    let n = this.languageData?.id;
    (this.mode === "edit" && n ? this.languageService.editLanguage(n, e) : this.languageService.addLanguage(e)).pipe(ct(() => this.saving = false)).subscribe({ next: (s) => {
      this.messageService.add({ severity: "success", summary: this.translationService.translate("Success"), detail: this.mode === "edit" ? this.translationService.translate("Language updated successfully") : this.translationService.translate("Language created successfully") }), this.saved.emit(s), this.onSave?.(s);
    }, error: (s) => {
      let u = s?.error?.message || this.translationService.translate("Failed to save language");
      this.messageService.add({ severity: "error", summary: this.translationService.translate("Error"), detail: u });
    } });
  }
  cancel() {
    this.onCancel?.();
  }
  toBoolean(t) {
    return typeof t == "boolean" ? t : typeof t == "string" ? t.toLowerCase() === "true" : t && typeof t == "object" && "id" in t ? this.toBoolean(t.id) : !!t;
  }
  initializeTranslatedOptions() {
    this.directions = [{ value: "ltr", label: this.translationService.translate("LTR") }, { value: "rtl", label: this.translationService.translate("RTL") }], this.genderOptions = [{ value: 1, label: this.translationService.translate("Female") }, { value: 0, label: this.translationService.translate("Male") }], this.activeOptions = [{ id: true, displayName: this.translationService.translate("Active") }, { id: false, displayName: this.translationService.translate("Inactive") }];
  }
  static \u0275fac = function(e) {
    return new (e || i7)(x(le), x(ve), x(E), x(q));
  };
  static \u0275cmp = I({ type: i7, selectors: [["app-language-definition-form"]], inputs: { mode: "mode", languageData: "languageData", onSave: "onSave", onCancel: "onCancel" }, outputs: { saved: "saved" }, standalone: true, features: [oe([E]), z], decls: 78, vars: 137, consts: [["position", "top-right"], [3, "ngSubmit", "formGroup"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-md-6"], ["inputType", "text", "parentFormControl", "name", 3, "isMandatory", "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "text", "parentFormControl", "code", 3, "isMandatory", "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "dropdown", "parentFormControl", "direction", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], [1, "card-body", "voices-table-wrapper"], ["dataKey", "rowKey", 3, "onAdd", "onModifyClick", "tblData", "tblHeader", "tblToolbar", "refreshData", "dialogDeletePrompt", "hasAdd"], ["class", "text-muted small mt-2", 4, "ngIf"], ["inputType", "dropdown", "parentFormControl", "isActive", "dropdownOptionId", "id", "dropdownOptionValue", "displayName", 3, "hasLabel", "inputLabel", "inputPlaceholder", "disabledInput", "modeType", "parentFormGroup", "dropdownData"], [1, "mt-4", "d-flex", "align-items-center", 3, "ngClass"], ["class", "text-muted small", 4, "ngIf"], [1, "d-flex", "gap-2"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText", 4, "ngIf"], ["appendTo", "body", 3, "visibleChange", "onHide", "header", "modal", "visible", "contentStyle", "closable"], [1, "card", "mb-0"], ["inputType", "text", "parentFormControl", "name", 3, "isMandatory", "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "text", "parentFormControl", "voiceId", 3, "isMandatory", "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "formSubmitted", "errorMessages"], ["inputType", "text", "parentFormControl", "accent", 3, "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup"], ["inputType", "dropdown", "parentFormControl", "gender", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "isMandatory", "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], ["inputType", "toggle", "parentFormControl", "isDefault", 3, "hasLabel", "inputLabel", "parentFormGroup"], ["pTemplate", "footer"], [1, "text-muted", "small", "mt-2"], [1, "text-muted", "small"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText"], [1, "d-flex", "justify-content-end", "gap-2"], ["buttonMainStyle", "btn btn-primary", "buttonType", "button", 3, "btnClick", "buttonText"]], template: function(e, n) {
    e & 1 && (v(0, "p-toast", 0), o(1, "form", 1), b("ngSubmit", function() {
      return n.save();
    }), o(2, "div", 2)(3, "div", 3)(4, "h6", 4), f(5), d(6, "aceTranslate"), l()(), o(7, "div", 5)(8, "div", 6)(9, "div", 7), v(10, "app-input", 8), d(11, "aceTranslate"), d(12, "aceTranslate"), l(), o(13, "div", 7), v(14, "app-input", 9), d(15, "aceTranslate"), d(16, "aceTranslate"), l(), o(17, "div", 7), v(18, "app-input", 10), d(19, "aceTranslate"), d(20, "aceTranslate"), l()()()(), o(21, "div", 2)(22, "div", 3)(23, "h6", 4), f(24), d(25, "aceTranslate"), l()(), o(26, "div", 11)(27, "app-tablev2", 12), b("onAdd", function() {
      return n.openAddVoice();
    })("onModifyClick", function(s) {
      return n.openEditVoice(s);
    }), l(), _(28, fi, 3, 3, "div", 13), l()(), o(29, "div", 2)(30, "div", 3)(31, "h6", 4), f(32), d(33, "aceTranslate"), l()(), o(34, "div", 5)(35, "div", 6)(36, "div", 7), v(37, "app-input", 14), d(38, "aceTranslate"), d(39, "aceTranslate"), l()()()(), o(40, "div", 15), _(41, vi, 3, 4, "div", 16), o(42, "div", 17)(43, "app-button", 18), d(44, "aceTranslate"), d(45, "aceTranslate"), b("btnClick", function() {
      return n.cancel();
    }), l(), _(46, bi, 1, 1, "app-button", 19), l()()(), o(47, "p-dialog", 20), d(48, "aceTranslate"), d(49, "aceTranslate"), V("visibleChange", function(s) {
      return L(n.voiceFormVisible, s) || (n.voiceFormVisible = s), s;
    }), b("onHide", function() {
      return n.cancelVoiceEdit();
    }), o(50, "form", 1), b("ngSubmit", function() {
      return n.saveVoiceDraft();
    }), o(51, "div", 21)(52, "div", 3)(53, "h6", 4), f(54), d(55, "aceTranslate"), l()(), o(56, "div", 5)(57, "div", 6)(58, "div", 7), v(59, "app-input", 22), d(60, "aceTranslate"), d(61, "aceTranslate"), l(), o(62, "div", 7), v(63, "app-input", 23), d(64, "aceTranslate"), d(65, "aceTranslate"), l(), o(66, "div", 7), v(67, "app-input", 24), d(68, "aceTranslate"), d(69, "aceTranslate"), l(), o(70, "div", 7), v(71, "app-input", 25), d(72, "aceTranslate"), d(73, "aceTranslate"), l(), o(74, "div", 7), v(75, "app-input", 26), d(76, "aceTranslate"), l()()()()(), _(77, _i, 6, 8, "ng-template", 27), l()), e & 2 && (r(), p("formGroup", n.form), r(4), C(c(6, 85, "Language Details")), r(5), p("isMandatory", true)("hasLabel", true)("inputLabel", c(11, 87, "Language Name"))("inputPlaceholder", c(12, 89, "e.g. Arabic - KSA"))("disabledInput", n.isViewOnly)("modeType", n.modeType)("parentFormGroup", n.form)("formSubmitted", n.formSubmitted)("errorMessages", n.nameErrors), r(4), p("isMandatory", true)("hasLabel", true)("inputLabel", c(15, 91, "Language Code"))("inputPlaceholder", c(16, 93, "e.g. ar-SA"))("disabledInput", n.isViewOnly)("modeType", n.modeType)("parentFormGroup", n.form)("formSubmitted", n.formSubmitted)("errorMessages", n.codeErrors), r(4), p("hasLabel", true)("inputLabel", c(19, 95, "Direction"))("inputPlaceholder", c(20, 97, "-- Select Direction --"))("disabledInput", n.isViewOnly)("modeType", n.modeType)("parentFormGroup", n.form)("dropdownData", n.directions), r(6), C(c(25, 99, "Voices")), r(3), p("tblData", n.voicesTableData)("tblHeader", n.voicesTableHeader)("tblToolbar", n.voiceTableToolbar)("refreshData", n.refreshVoicesTableAsync)("dialogDeletePrompt", n.deleteVoiceByRowKey)("hasAdd", !n.isViewOnly), r(), p("ngIf", n.voices.length === 0), r(4), C(c(33, 101, "Settings")), r(5), p("hasLabel", true)("inputLabel", c(38, 103, "Active"))("inputPlaceholder", c(39, 105, "-- Select Status --"))("disabledInput", n.isViewOnly)("modeType", n.modeType)("parentFormGroup", n.form)("dropdownData", n.activeOptions), r(3), p("ngClass", n.mode === "create" ? "justify-content-end" : "justify-content-between"), r(), p("ngIf", n.mode !== "create"), r(2), p("buttonText", n.isViewOnly ? c(44, 107, "Close") : c(45, 109, "Cancel")), r(3), p("ngIf", !n.isViewOnly), r(), J(M(135, gi)), p("header", n.voiceEditingRowKey !== null ? c(48, 111, "Edit Voice") : c(49, 113, "Add Voice"))("modal", true), D("visible", n.voiceFormVisible), p("contentStyle", M(136, hi))("closable", true), r(3), p("formGroup", n.voiceForm), r(4), C(c(55, 115, "Voice Details")), r(5), p("isMandatory", true)("hasLabel", true)("inputLabel", c(60, 117, "Voice Name"))("inputPlaceholder", c(61, 119, "e.g. Sarah"))("parentFormGroup", n.voiceForm)("formSubmitted", n.voiceFormSubmitted)("errorMessages", n.voiceNameErrors), r(4), p("isMandatory", true)("hasLabel", true)("inputLabel", c(64, 121, "Voice ID (11Labs)"))("inputPlaceholder", c(65, 123, "e.g. EXAVITQu4vr4xnSDxMHj"))("parentFormGroup", n.voiceForm)("formSubmitted", n.voiceFormSubmitted)("errorMessages", n.voiceIdErrors), r(4), p("hasLabel", true)("inputLabel", c(68, 125, "Voice Accent"))("inputPlaceholder", c(69, 127, "e.g. American"))("parentFormGroup", n.voiceForm), r(4), p("isMandatory", true)("hasLabel", true)("inputLabel", c(72, 129, "Voice Gender"))("inputPlaceholder", c(73, 131, "-- Select Gender --"))("parentFormGroup", n.voiceForm)("dropdownData", n.genderOptions)("formSubmitted", n.voiceFormSubmitted)("errorMessages", n.voiceGenderErrors), r(4), p("hasLabel", true)("inputLabel", c(76, 133, "Set as Default"))("parentFormGroup", n.voiceForm));
  }, dependencies: [P, ke, k, De, Mt, Oe, Le, Fe, ce, de, pe, Be, ze, Z, ge, ue, Re], styles: [`

.voices-table-wrapper[_ngcontent-%COMP%]   app-tablev2[_ngcontent-%COMP%] {
  display: block;
}`] });
};
var Ci = (i12) => ({ label: i12 }), yi = (i12) => [i12];
function xi(i12, t) {
  if (i12 & 1) {
    let e = T();
    o(0, "app-dialog-container", 12), b("closeEvent", function() {
      g(e);
      let a = m();
      return h(a.closeDialog());
    }), l();
  }
  if (i12 & 2) {
    let e = m();
    p("component", e.languageDialog)("componentParams", e.dialogParams)("modalTitle", e.dialogTitle)("isFullViewModal", true);
  }
}
var be = class i8 {
  constructor(t, e, n) {
    this.languageService = t;
    this.messageService = e;
    this.translationService = n;
  }
  destroyRef = ne(Me);
  pageRefreshService = ne(je);
  languages = [];
  tableData = [];
  tableColumns = [];
  languageDialog = null;
  dialogParams = null;
  dialogTitle = "";
  ngOnInit() {
    this.buildHeaders(), this.reloadPageData(), this.pageRefreshService.onMenuRefresh("avatar-configuration/language-definition").pipe(Ve(this.destroyRef)).subscribe(() => void this.reloadPageData());
  }
  fetchData = () => F(this, null, function* () {
    return yield this.reloadPageData(), this.tableData;
  });
  reloadPageData() {
    return F(this, null, function* () {
      yield this.loadLanguages();
    });
  }
  loadLanguages() {
    return F(this, null, function* () {
      try {
        let t = yield Ze(this.languageService.getAllLanguages());
        this.languages = t ?? [], this.mapTableData();
      } catch (t) {
        console.error("Failed to load languages", t), this.messageService.add({ severity: "error", summary: this.translationService.translate("Error"), detail: this.translationService.translate("Failed to load languages") }), this.languages = [], this.tableData = [];
      }
    });
  }
  mapTableData() {
    this.tableData = this.languages.map((t) => G(U({}, t), { voiceCount: t.voices?.length ?? 0, activeLabel: t.isActive ? this.translationService.translate("Active") : this.translationService.translate("Inactive"), tblAction: "" }));
  }
  openAddLanguage() {
    this.openDialog("create", null);
  }
  viewLanguage(t) {
    this.openDialog("view", t);
  }
  editLanguage(t) {
    this.openDialog("edit", t);
  }
  openDialog(t, e) {
    this.dialogTitle = t === "create" ? this.translationService.translate("Add Language") : t === "edit" ? this.translationService.translate("Edit Language") : this.translationService.translate("View Language"), this.dialogParams = { mode: t, languageData: e ? G(U({}, e), { voices: e.voices ? [...e.voices] : [] }) : null, onSave: () => this.onSaved(), onCancel: () => this.closeDialog() }, this.languageDialog = Ke;
  }
  closeDialog() {
    this.languageDialog = null, this.dialogParams = null, this.dialogTitle = "";
  }
  onSaved() {
    this.closeDialog(), this.loadLanguages();
  }
  deleteRow = (t) => F(this, null, function* () {
    let e = Number(t);
    if (e) try {
      yield Ze(this.languageService.deleteLanguage(e)), this.messageService.add({ severity: "success", summary: this.translationService.translate("Success"), detail: this.translationService.translate("Language deleted successfully") }), yield this.loadLanguages();
    } catch (n) {
      let a = n?.error?.message || this.translationService.translate("Failed to delete language");
      this.messageService.add({ severity: "error", summary: this.translationService.translate("Error"), detail: a });
    }
  });
  buildHeaders() {
    this.tableColumns = [{ fieldName: "id", displayName: this.translationService.translate("ID"), property: "id", canSort: true, canExport: true }, { fieldName: "name", displayName: this.translationService.translate("Language Name"), property: "name", canSort: true, canExport: true }, { fieldName: "code", displayName: this.translationService.translate("Language Code"), property: "code", canSort: true, canExport: true }, { fieldName: "direction", displayName: this.translationService.translate("Direction"), property: "direction", canSort: true, canExport: true }, { fieldName: "voiceCount", displayName: this.translationService.translate("Voices"), property: "voiceCount", canSort: true, canExport: true }, { fieldName: "activeLabel", displayName: this.translationService.translate("Status"), property: "activeLabel", canSort: true, canExport: true }, { fieldName: "tblAction", displayName: this.translationService.translate("Actions"), property: "tblAction", canSort: false, canExport: false }];
  }
  static \u0275fac = function(e) {
    return new (e || i8)(x(ve), x(E), x(q));
  };
  static \u0275cmp = I({ type: i8, selectors: [["app-language-definitions"]], standalone: true, features: [oe([E]), z], decls: 15, vars: 22, consts: [["position", "top-right"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onAdd", "onViewClick", "onModifyClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort", "refreshData", "dialogDeletePrompt", "hasAdd"], [3, "component", "componentParams", "modalTitle", "isFullViewModal", "closeEvent", 4, "ngIf"], [3, "closeEvent", "component", "componentParams", "modalTitle", "isFullViewModal"]], template: function(e, n) {
    e & 1 && (v(0, "p-toast", 0), o(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "span", 7), f(8), d(9, "aceTranslate"), l()(), o(10, "div", 8), v(11, "app-breadcrumb", 9), d(12, "aceTranslate"), l()(), o(13, "app-tablev2", 10), b("onAdd", function() {
      return n.openAddLanguage();
    })("onViewClick", function(s) {
      return n.viewLanguage(s);
    })("onModifyClick", function(s) {
      return n.editLanguage(s);
    }), l(), _(14, xi, 1, 4, "app-dialog-container", 11), l()()()()), e & 2 && (r(8), C(c(9, 14, "Language Definitions")), r(3), p("items", B(20, yi, B(18, Ci, c(12, 16, "Language Definitions")))), r(2), p("tblHeader", n.tableColumns)("tblData", n.tableData)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true)("refreshData", n.fetchData)("dialogDeletePrompt", n.deleteRow)("hasAdd", true), r(), p("ngIf", n.languageDialog));
  }, dependencies: [P, k, ce, de, Z, me, jt, Re], styles: [`

.ace-list-page[_ngcontent-%COMP%] {
  padding: 16px 8px;
}`] });
};
function wi(i12, t) {
  if (i12 & 1 && (o(0, "div", 9), f(1), l()), i12 & 2) {
    let e = m();
    r(), S(" ", e.errorMessage, `
`);
  }
}
function Ti(i12, t) {
  if (i12 & 1 && (o(0, "div", 10), f(1), l()), i12 & 2) {
    let e = m();
    r(), S(" ", e.successMessage, `
`);
  }
}
var We = class i9 {
  errorMessage = "";
  successMessage = "";
  ngOnInit() {
  }
  static \u0275fac = function(e) {
    return new (e || i9)();
  };
  static \u0275cmp = I({ type: i9, selectors: [["app-avatar-configuration"]], standalone: true, features: [z], decls: 12, vars: 2, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "card"], [1, "card-header"], [1, "card-title"], [1, "card-body"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"]], template: function(e, n) {
    e & 1 && (_(0, wi, 2, 1, "div", 0)(1, Ti, 2, 1, "div", 1), o(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h4", 7), f(8, "Avatar Configuration"), l()(), o(9, "div", 8)(10, "p"), f(11, "Avatar Configuration content goes here"), l()()()()()()), e & 2 && (p("ngIf", n.errorMessage), r(), p("ngIf", n.successMessage));
  }, dependencies: [P, k] });
};
var Si = [{ path: "", component: We }, { path: "personalization", component: fe }, { path: "knowledge-base", component: he }, { path: "language-definition", component: be }], qe = class i10 {
  static \u0275fac = function(e) {
    return new (e || i10)();
  };
  static \u0275mod = ie({ type: i10 });
  static \u0275inj = te({ imports: [it.forChild(Si), it] });
};
var en = class i11 {
  static \u0275fac = function(e) {
    return new (e || i11)();
  };
  static \u0275mod = ie({ type: i11 });
  static \u0275inj = te({ imports: [P, Gt, Ht, qe, he, fe, be] });
};
export { en as AvatarConfigurationModule };
