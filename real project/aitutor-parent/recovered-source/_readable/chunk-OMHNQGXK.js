import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  Dialog,
  DialogModule,
  EventEmitter,
  Input,
  NgIf,
  Output,
  PrimeTemplate,
  ViewChild,
  effect,
  setClassMetadata,
  signal,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275loadQuery,
  \u0275\u0275nextContext,
  \u0275\u0275projection,
  \u0275\u0275projectionDef,
  \u0275\u0275property,
  \u0275\u0275queryRefresh,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate1,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
var _c0 = ["modalDialog"];
var _c1 = [[["", "body", ""]], "*", [["", "footer", ""]]];
var _c2 = ["[body]", "*", "[footer]"];
function UiModalComponent_ng_template_4_div_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "button", 7);
    \u0275\u0275listener("click", function UiModalComponent_ng_template_4_div_0_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSecondaryClick());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 8);
    \u0275\u0275listener("click", function UiModalComponent_ng_template_4_div_0_div_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onPrimaryClick());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.secondaryButtonDisabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.secondaryButtonLabel, " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.primaryButtonDisabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.primaryButtonLabel, " ");
  }
}
function UiModalComponent_ng_template_4_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275projection(1, 2);
    \u0275\u0275template(2, UiModalComponent_ng_template_4_div_0_div_2_Template, 5, 4, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.showDefaultFooter);
  }
}
function UiModalComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, UiModalComponent_ng_template_4_div_0_Template, 3, 1, "div", 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r1.showFooter);
  }
}
var UiModalComponent = class _UiModalComponent {
  visible = false;
  title = "";
  size = "medium";
  showHeader = true;
  showFooter = false;
  showDefaultFooter = true;
  showCloseButton = true;
  closeOnBackdropClick = true;
  primaryButtonLabel = "OK";
  secondaryButtonLabel = "Cancel";
  primaryButtonDisabled = false;
  secondaryButtonDisabled = false;
  visibleChange = new EventEmitter();
  primaryAction = new EventEmitter();
  secondaryAction = new EventEmitter();
  modalClose = new EventEmitter();
  modalDialog;
  visibleSignal = signal(false);
  constructor() {
    effect(() => {
      if (this.visibleSignal()) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });
  }
  ngOnInit() {
    this.visibleSignal.set(this.visible);
  }
  ngOnChanges(changes) {
    if (changes["visible"]) this.visibleSignal.set(this.visible);
  }
  ngAfterViewInit() {
  }
  ngOnDestroy() {
    document.body.style.overflow = "";
  }
  close() {
    this.visibleSignal.set(false);
    this.visibleChange.emit(false);
    this.modalClose.emit();
  }
  onBackdropClick(event) {
    if (event.target === event.currentTarget && this.closeOnBackdropClick) {
      this.close();
    }
  }
  onPrimaryClick() {
    this.primaryAction.emit();
  }
  onSecondaryClick() {
    this.secondaryAction.emit();
  }
  sizeClass() {
    return `modal-${this.size}`;
  }
  static \u0275fac = function UiModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiModalComponent,
    selectors: [["app-ui-modal"]],
    viewQuery: function UiModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.modalDialog = _t.first);
      }
    },
    inputs: {
      visible: "visible",
      title: "title",
      size: "size",
      showHeader: "showHeader",
      showFooter: "showFooter",
      showDefaultFooter: "showDefaultFooter",
      showCloseButton: "showCloseButton",
      closeOnBackdropClick: "closeOnBackdropClick",
      primaryButtonLabel: "primaryButtonLabel",
      secondaryButtonLabel: "secondaryButtonLabel",
      primaryButtonDisabled: "primaryButtonDisabled",
      secondaryButtonDisabled: "secondaryButtonDisabled"
    },
    outputs: {
      visibleChange: "visibleChange",
      primaryAction: "primaryAction",
      secondaryAction: "secondaryAction",
      modalClose: "modalClose"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    ngContentSelectors: _c2,
    decls: 5,
    vars: 10,
    consts: [[3, "visibleChange", "onHide", "visible", "header", "modal", "closable", "showHeader", "styleClass", "dismissableMask", "draggable", "resizable", "appendTo"], [1, "ui-modal-content-wrapper"], ["pTemplate", "footer"], ["class", "ui-modal-footer-wrapper", 4, "ngIf"], [1, "ui-modal-footer-wrapper"], ["class", "ui-modal-footer-defaults", 4, "ngIf"], [1, "ui-modal-footer-defaults"], ["type", "button", 1, "ui-modal-btn", "secondary", 3, "click", "disabled"], ["type", "button", 1, "ui-modal-btn", "primary", 3, "click", "disabled"]],
    template: function UiModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c1);
        \u0275\u0275elementStart(0, "p-dialog", 0);
        \u0275\u0275twoWayListener("visibleChange", function UiModalComponent_Template_p_dialog_visibleChange_0_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.visible, $event) || (ctx.visible = $event);
          return $event;
        });
        \u0275\u0275listener("onHide", function UiModalComponent_Template_p_dialog_onHide_0_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275projection(2);
        \u0275\u0275projection(3, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, UiModalComponent_ng_template_4_Template, 1, 1, "ng-template", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275twoWayProperty("visible", ctx.visible);
        \u0275\u0275property("header", ctx.title)("modal", true)("closable", ctx.showCloseButton)("showHeader", ctx.showHeader)("styleClass", "ui-modal-prime " + ctx.sizeClass())("dismissableMask", ctx.closeOnBackdropClick)("draggable", false)("resizable", false)("appendTo", "body");
      }
    },
    dependencies: [CommonModule, NgIf, DialogModule, Dialog, PrimeTemplate],
    styles: [".ui-modal-prime.p-dialog{background-color:var(--surface-card, #ffffff);border-radius:12px;box-shadow:0 20px 25px -5px #0000001a;border:none;max-height:90vh;width:90%}  .ui-modal-prime.p-dialog .p-dialog-header{padding:16px 24px;border-bottom:1px solid var(--border-color, #e5e7eb);background:transparent;color:var(--text-primary, #111827);border-top-left-radius:12px;border-top-right-radius:12px}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-title{font-size:1.25rem;font-weight:600}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close{width:2rem;height:2rem;border-radius:4px;transition:all .2s}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:hover{background-color:#f3f4f6;color:#111827}  .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:focus{box-shadow:none}  .ui-modal-prime.p-dialog .p-dialog-content{padding:24px;background:transparent}  .ui-modal-prime.p-dialog .p-dialog-footer{padding:16px 24px;border-top:1px solid var(--border-color, #e5e7eb);background-color:#f9fafb;border-bottom-left-radius:12px;border-bottom-right-radius:12px}  .ui-modal-prime.p-dialog.modal-small{max-width:400px}  .ui-modal-prime.p-dialog.modal-medium{max-width:600px}  .ui-modal-prime.p-dialog.modal-large{max-width:900px}  .ui-modal-prime.p-dialog.modal-full-screen{max-width:100%;height:100%;border-radius:0}  .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-header,   .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-footer{border-radius:0}.ui-modal-footer-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:flex-end;gap:12px;width:100%}.ui-modal-footer-wrapper[_ngcontent-%COMP%]   .ui-modal-footer-defaults[_ngcontent-%COMP%]{display:flex;gap:12px}.ui-modal-btn[_ngcontent-%COMP%]{padding:8px 16px;border-radius:6px;font-weight:500;font-size:.875rem;cursor:pointer;border:1px solid transparent;transition:all .2s}.ui-modal-btn.primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6);color:#fff}.ui-modal-btn.primary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:var(--primary-dark-color, #2563eb)}.ui-modal-btn.secondary[_ngcontent-%COMP%]{background-color:#fff;border-color:var(--border-color, #d1d5db);color:var(--text-primary, #374151)}.ui-modal-btn.secondary[_ngcontent-%COMP%]:hover:not(:disabled){background-color:#f9fafb;border-color:#9ca3af}.ui-modal-btn[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}"],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiModalComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-modal",
      standalone: true,
      imports: [CommonModule, DialogModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<p-dialog [(visible)]="visible" [header]="title" [modal]="true" [closable]="showCloseButton" [showHeader]="showHeader"
    [styleClass]="'ui-modal-prime ' + sizeClass()" [dismissableMask]="closeOnBackdropClick" [draggable]="false"
    [resizable]="false" (onHide)="close()" [appendTo]="'body'">

    <div class="ui-modal-content-wrapper">
        <ng-content select="[body]"></ng-content>
        <ng-content></ng-content>
    </div>

    <ng-template pTemplate="footer">
        <div *ngIf="showFooter" class="ui-modal-footer-wrapper">
            <ng-content select="[footer]"></ng-content>
            <div *ngIf="showDefaultFooter" class="ui-modal-footer-defaults">
                <button type="button" class="ui-modal-btn secondary" [disabled]="secondaryButtonDisabled"
                    (click)="onSecondaryClick()">
                    {{ secondaryButtonLabel }}
                </button>
                <button type="button" class="ui-modal-btn primary" [disabled]="primaryButtonDisabled"
                    (click)="onPrimaryClick()">
                    {{ primaryButtonLabel }}
                </button>
            </div>
        </div>
    </ng-template>
</p-dialog>`,
      styles: ["::ng-deep .ui-modal-prime.p-dialog{background-color:var(--surface-card, #ffffff);border-radius:12px;box-shadow:0 20px 25px -5px #0000001a;border:none;max-height:90vh;width:90%}::ng-deep .ui-modal-prime.p-dialog .p-dialog-header{padding:16px 24px;border-bottom:1px solid var(--border-color, #e5e7eb);background:transparent;color:var(--text-primary, #111827);border-top-left-radius:12px;border-top-right-radius:12px}::ng-deep .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-title{font-size:1.25rem;font-weight:600}::ng-deep .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close{width:2rem;height:2rem;border-radius:4px;transition:all .2s}::ng-deep .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:hover{background-color:#f3f4f6;color:#111827}::ng-deep .ui-modal-prime.p-dialog .p-dialog-header .p-dialog-header-icons .p-dialog-header-close:focus{box-shadow:none}::ng-deep .ui-modal-prime.p-dialog .p-dialog-content{padding:24px;background:transparent}::ng-deep .ui-modal-prime.p-dialog .p-dialog-footer{padding:16px 24px;border-top:1px solid var(--border-color, #e5e7eb);background-color:#f9fafb;border-bottom-left-radius:12px;border-bottom-right-radius:12px}::ng-deep .ui-modal-prime.p-dialog.modal-small{max-width:400px}::ng-deep .ui-modal-prime.p-dialog.modal-medium{max-width:600px}::ng-deep .ui-modal-prime.p-dialog.modal-large{max-width:900px}::ng-deep .ui-modal-prime.p-dialog.modal-full-screen{max-width:100%;height:100%;border-radius:0}::ng-deep .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-header,::ng-deep .ui-modal-prime.p-dialog.modal-full-screen .p-dialog-footer{border-radius:0}.ui-modal-footer-wrapper{display:flex;align-items:center;justify-content:flex-end;gap:12px;width:100%}.ui-modal-footer-wrapper .ui-modal-footer-defaults{display:flex;gap:12px}.ui-modal-btn{padding:8px 16px;border-radius:6px;font-weight:500;font-size:.875rem;cursor:pointer;border:1px solid transparent;transition:all .2s}.ui-modal-btn.primary{background-color:var(--primary-color, #3b82f6);color:#fff}.ui-modal-btn.primary:hover:not(:disabled){background-color:var(--primary-dark-color, #2563eb)}.ui-modal-btn.secondary{background-color:#fff;border-color:var(--border-color, #d1d5db);color:var(--text-primary, #374151)}.ui-modal-btn.secondary:hover:not(:disabled){background-color:#f9fafb;border-color:#9ca3af}.ui-modal-btn:disabled{opacity:.5;cursor:not-allowed}\n"]
    }]
  }], () => [], {
    visible: [{
      type: Input
    }],
    title: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    showHeader: [{
      type: Input
    }],
    showFooter: [{
      type: Input
    }],
    showDefaultFooter: [{
      type: Input
    }],
    showCloseButton: [{
      type: Input
    }],
    closeOnBackdropClick: [{
      type: Input
    }],
    primaryButtonLabel: [{
      type: Input
    }],
    secondaryButtonLabel: [{
      type: Input
    }],
    primaryButtonDisabled: [{
      type: Input
    }],
    secondaryButtonDisabled: [{
      type: Input
    }],
    visibleChange: [{
      type: Output
    }],
    primaryAction: [{
      type: Output
    }],
    secondaryAction: [{
      type: Output
    }],
    modalClose: [{
      type: Output
    }],
    modalDialog: [{
      type: ViewChild,
      args: ["modalDialog"]
    }]
  });
})();
export {
  UiModalComponent
};
