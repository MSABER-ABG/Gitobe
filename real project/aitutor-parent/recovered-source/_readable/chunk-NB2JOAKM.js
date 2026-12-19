import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  Input,
  NgStyle,
  computed,
  setClassMetadata,
  signal,
  \u0275\u0275NgOnChangesFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275namespaceHTML,
  \u0275\u0275namespaceSVG,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275repeater,
  \u0275\u0275repeaterCreate,
  \u0275\u0275repeaterTrackByIdentity,
  \u0275\u0275styleProp,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
function UiLoadingComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.messageSignal());
  }
}
function UiLoadingComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "div", 5);
    \u0275\u0275template(2, UiLoadingComponent_Conditional_0_Conditional_2_Template, 2, 1, "span", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap("ui-loading-spinner-" + ctx_r0.sizeSignal());
    \u0275\u0275attribute("aria-label", ctx_r0.ariaLabel());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.messageSignal() ? 2 : -1);
  }
}
function UiLoadingComponent_Conditional_1_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, UiLoadingComponent_Conditional_1_Conditional_1_For_2_Template, 1, 1, "div", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.rowIndices());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 21);
  }
}
function UiLoadingComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 15);
    \u0275\u0275element(2, "div", 16);
    \u0275\u0275elementStart(3, "div", 17);
    \u0275\u0275element(4, "div", 18)(5, "div", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 20);
    \u0275\u0275repeaterCreate(7, UiLoadingComponent_Conditional_1_Conditional_2_For_8_Template, 1, 0, "div", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r0.rowIndices());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_3_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 23);
  }
}
function UiLoadingComponent_Conditional_1_Conditional_3_For_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 26);
  }
}
function UiLoadingComponent_Conditional_1_Conditional_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, UiLoadingComponent_Conditional_1_Conditional_3_For_6_For_2_Template, 1, 0, "div", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.columnIndices());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 22);
    \u0275\u0275repeaterCreate(2, UiLoadingComponent_Conditional_1_Conditional_3_For_3_Template, 1, 0, "div", 23, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 24);
    \u0275\u0275repeaterCreate(5, UiLoadingComponent_Conditional_1_Conditional_3_For_6_Template, 3, 0, "div", 25, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.columnIndices());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.rowIndices());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "div", 28)(2, "div", 29)(3, "div", 30);
    \u0275\u0275elementEnd();
  }
}
function UiLoadingComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, UiLoadingComponent_Conditional_1_Conditional_4_For_2_Template, 4, 0, "div", 27, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.rowIndices());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 12);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
  }
}
function UiLoadingComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r0.customStyles());
  }
}
function UiLoadingComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275template(1, UiLoadingComponent_Conditional_1_Conditional_1_Template, 3, 0, "div", 8)(2, UiLoadingComponent_Conditional_1_Conditional_2_Template, 9, 1, "div", 9)(3, UiLoadingComponent_Conditional_1_Conditional_3_Template, 7, 1, "div", 10)(4, UiLoadingComponent_Conditional_1_Conditional_4_Template, 3, 1, "div", 11)(5, UiLoadingComponent_Conditional_1_Conditional_5_Template, 1, 1, "div", 12)(6, UiLoadingComponent_Conditional_1_Conditional_6_Template, 1, 1, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ui-loading-skeleton-shimmer", ctx_r0.shimmerSignal());
    \u0275\u0275attribute("aria-label", ctx_r0.ariaLabel());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "text" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "card" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "table" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "grid" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "circle" ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.variantSignal() === "rectangle" ? 6 : -1);
  }
}
function UiLoadingComponent_Conditional_2_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.messageSignal());
  }
}
function UiLoadingComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 33);
    \u0275\u0275element(2, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, UiLoadingComponent_Conditional_2_Conditional_1_Conditional_3_Template, 2, 1, "span", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.progressPercentage(), "%");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.messageSignal() ? 3 : -1);
  }
}
function UiLoadingComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 36);
    \u0275\u0275element(2, "circle", 37)(3, "circle", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("stroke-dasharray", 2 * 3.14159 * 45)("stroke-dashoffset", ctx_r0.circularProgressOffset());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.progressPercentage(), "%");
  }
}
function UiLoadingComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275template(1, UiLoadingComponent_Conditional_2_Conditional_1_Template, 4, 3, "div", 31)(2, UiLoadingComponent_Conditional_2_Conditional_2_Template, 6, 3, "div", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r0.ariaLabel())("aria-valuenow", ctx_r0.progressPercentage());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.progressVariantSignal() === "linear" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.progressVariantSignal() === "circular" ? 2 : -1);
  }
}
function UiLoadingComponent_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.messageSignal());
  }
}
function UiLoadingComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42);
    \u0275\u0275element(3, "div", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, UiLoadingComponent_Conditional_3_Conditional_4_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ui-loading-overlay-backdrop", ctx_r0.backdropSignal());
    \u0275\u0275attribute("aria-label", ctx_r0.ariaLabel());
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.messageSignal() ? 4 : -1);
  }
}
var UiLoadingComponent = class _UiLoadingComponent {
  type = "spinner";
  variant = "text";
  size = "medium";
  progressVariant = "linear";
  value = 0;
  message = "";
  rows = 3;
  columns = 3;
  shimmer = true;
  height = "";
  width = "";
  backdrop = true;
  typeSignal = signal("spinner");
  variantSignal = signal("text");
  sizeSignal = signal("medium");
  progressVariantSignal = signal("linear");
  valueSignal = signal(0);
  messageSignal = signal("");
  rowsSignal = signal(3);
  columnsSignal = signal(3);
  shimmerSignal = signal(true);
  heightSignal = signal("");
  widthSignal = signal("");
  backdropSignal = signal(true);
  isSpinner = computed(() => this.typeSignal() === "spinner");
  isSkeleton = computed(() => this.typeSignal() === "skeleton");
  isProgress = computed(() => this.typeSignal() === "progress");
  isOverlay = computed(() => this.typeSignal() === "overlay");
  progressPercentage = computed(() => Math.min(100, Math.max(0, this.valueSignal())));
  rowIndices = computed(() => Array.from({
    length: this.rowsSignal()
  }, (_, i) => i));
  columnIndices = computed(() => Array.from({
    length: this.columnsSignal()
  }, (_, i) => i));
  ariaLabel = computed(() => {
    if (this.messageSignal()) return this.messageSignal();
    if (this.typeSignal() === "progress") return `Loading ${this.progressPercentage()}% complete`;
    return "Loading";
  });
  customStyles = computed(() => {
    const styles = {};
    if (this.heightSignal()) styles["height"] = this.heightSignal();
    if (this.widthSignal()) styles["width"] = this.widthSignal();
    return styles;
  });
  circularProgressOffset = computed(() => {
    const circumference = 2 * Math.PI * 45;
    return circumference - this.progressPercentage() / 100 * circumference;
  });
  ngOnInit() {
    this.syncSignals();
  }
  ngOnChanges(changes) {
    this.syncSignals();
  }
  syncSignals() {
    this.typeSignal.set(this.type);
    this.variantSignal.set(this.variant);
    this.sizeSignal.set(this.size);
    this.progressVariantSignal.set(this.progressVariant);
    this.valueSignal.set(this.value);
    this.messageSignal.set(this.message);
    this.rowsSignal.set(this.rows);
    this.columnsSignal.set(this.columns);
    this.shimmerSignal.set(this.shimmer);
    this.heightSignal.set(this.height);
    this.widthSignal.set(this.width);
    this.backdropSignal.set(this.backdrop);
  }
  static \u0275fac = function UiLoadingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UiLoadingComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UiLoadingComponent,
    selectors: [["app-ui-loading"]],
    inputs: {
      type: "type",
      variant: "variant",
      size: "size",
      progressVariant: "progressVariant",
      value: "value",
      message: "message",
      rows: "rows",
      columns: "columns",
      shimmer: "shimmer",
      height: "height",
      width: "width",
      backdrop: "backdrop"
    },
    standalone: true,
    features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature],
    decls: 4,
    vars: 4,
    consts: [["role", "status", 1, "ui-loading-spinner", 3, "class"], ["role", "status", 1, "ui-loading-skeleton", 3, "ui-loading-skeleton-shimmer"], ["role", "progressbar", 1, "ui-loading-progress"], ["role", "status", 1, "ui-loading-overlay", 3, "ui-loading-overlay-backdrop"], ["role", "status", 1, "ui-loading-spinner"], [1, "ui-loading-spinner-circle"], [1, "ui-loading-spinner-message"], ["role", "status", 1, "ui-loading-skeleton"], [1, "ui-loading-skeleton-text-container"], [1, "ui-loading-skeleton-card", 3, "ngStyle"], [1, "ui-loading-skeleton-table", 3, "ngStyle"], [1, "ui-loading-skeleton-grid", 3, "ngStyle"], [1, "ui-loading-skeleton-circle", 3, "ngStyle"], [1, "ui-loading-skeleton-rectangle", 3, "ngStyle"], [1, "ui-loading-skeleton-text", 3, "ngStyle"], [1, "ui-loading-skeleton-card-header"], [1, "ui-loading-skeleton-circle", "ui-loading-skeleton-avatar"], [1, "ui-loading-skeleton-card-title-group"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-title"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-subtitle"], [1, "ui-loading-skeleton-card-body"], [1, "ui-loading-skeleton-text"], [1, "ui-loading-skeleton-table-header"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-table-header-cell"], [1, "ui-loading-skeleton-table-body"], [1, "ui-loading-skeleton-table-row"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-table-cell"], [1, "ui-loading-skeleton-grid-item"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-grid-image"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-grid-title"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-grid-subtitle"], [1, "ui-loading-progress-linear"], [1, "ui-loading-progress-circular"], [1, "ui-loading-progress-linear-track"], [1, "ui-loading-progress-linear-bar"], [1, "ui-loading-progress-message"], ["viewBox", "0 0 100 100", 1, "ui-loading-progress-circular-svg"], ["cx", "50", "cy", "50", "r", "45", "fill", "none", "stroke-width", "8", 1, "ui-loading-progress-circular-track"], ["cx", "50", "cy", "50", "r", "45", "fill", "none", "stroke-width", "8", 1, "ui-loading-progress-circular-bar"], [1, "ui-loading-progress-circular-text"], ["role", "status", 1, "ui-loading-overlay"], [1, "ui-loading-overlay-content"], [1, "ui-loading-spinner", "ui-loading-spinner-large"], [1, "ui-loading-overlay-message"]],
    template: function UiLoadingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, UiLoadingComponent_Conditional_0_Template, 3, 4, "div", 0)(1, UiLoadingComponent_Conditional_1_Template, 7, 9, "div", 1)(2, UiLoadingComponent_Conditional_2_Template, 3, 4, "div", 2)(3, UiLoadingComponent_Conditional_3_Template, 5, 4, "div", 3);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.isSpinner() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isSkeleton() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isProgress() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isOverlay() ? 3 : -1);
      }
    },
    dependencies: [CommonModule, NgStyle],
    styles: ['.ui-loading-spinner[_ngcontent-%COMP%]{display:inline-flex;flex-direction:column;align-items:center;gap:8px}.ui-loading-spinner-circle[_ngcontent-%COMP%]{border:3px solid var(--border-color, #e5e7eb);border-top-color:var(--primary-color, #3b82f6);border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.ui-loading-spinner-small[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:20px;height:20px;border-width:2px}.ui-loading-spinner-medium[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:40px;height:40px;border-width:3px}.ui-loading-spinner-large[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:60px;height:60px;border-width:4px}.ui-loading-spinner-message[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280);text-align:center}@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.ui-loading-skeleton[_ngcontent-%COMP%]{width:100%}.ui-loading-skeleton-text[_ngcontent-%COMP%], .ui-loading-skeleton-rectangle[_ngcontent-%COMP%], .ui-loading-skeleton-circle[_ngcontent-%COMP%]{background-color:var(--bg-tertiary, #f3f4f6);position:relative;overflow:hidden}.ui-loading-skeleton-text[_ngcontent-%COMP%]{height:16px;border-radius:4px;margin-bottom:4px}.ui-loading-skeleton-text[_ngcontent-%COMP%]:last-child{width:80%;margin-bottom:0}.ui-loading-skeleton-rectangle[_ngcontent-%COMP%]{border-radius:8px}.ui-loading-skeleton-circle[_ngcontent-%COMP%]{border-radius:50%}.ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-text[_ngcontent-%COMP%]:after, .ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-rectangle[_ngcontent-%COMP%]:after, .ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-circle[_ngcontent-%COMP%]:after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);animation:_ngcontent-%COMP%_shimmer 1.5s infinite}@keyframes _ngcontent-%COMP%_shimmer{0%{left:-100%}to{left:100%}}.ui-loading-skeleton-card[_ngcontent-%COMP%]{border:1px solid var(--border-color, #e5e7eb);border-radius:12px;padding:24px;background-color:var(--surface-card, #ffffff)}.ui-loading-skeleton-card-header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;margin-bottom:24px}.ui-loading-skeleton-avatar[_ngcontent-%COMP%]{width:48px;height:48px;flex-shrink:0}.ui-loading-skeleton-card-title-group[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:4px}.ui-loading-skeleton-title[_ngcontent-%COMP%]{width:60%;height:20px}.ui-loading-skeleton-subtitle[_ngcontent-%COMP%]{width:40%;height:16px}.ui-loading-skeleton-table[_ngcontent-%COMP%]{border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#fff}.ui-loading-skeleton-table-header[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;padding:16px;background:#f9fafb;border-bottom:1px solid #e5e7eb}.ui-loading-skeleton-table-header-cell[_ngcontent-%COMP%]{height:20px}.ui-loading-skeleton-table-body[_ngcontent-%COMP%]{padding:16px}.ui-loading-skeleton-table-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;margin-bottom:16px}.ui-loading-skeleton-table-row[_ngcontent-%COMP%]:last-child{margin-bottom:0}.ui-loading-skeleton-table-cell[_ngcontent-%COMP%]{height:16px}.ui-loading-skeleton-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px}.ui-loading-skeleton-grid-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.ui-loading-skeleton-grid-image[_ngcontent-%COMP%]{width:100%;height:150px}.ui-loading-skeleton-grid-title[_ngcontent-%COMP%]{width:80%;height:18px}.ui-loading-skeleton-grid-subtitle[_ngcontent-%COMP%]{width:60%;height:14px}.ui-loading-progress[_ngcontent-%COMP%]{width:100%}.ui-loading-progress-linear[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.ui-loading-progress-linear-track[_ngcontent-%COMP%]{width:100%;height:8px;background:#f3f4f6;border-radius:999px;overflow:hidden}.ui-loading-progress-linear-bar[_ngcontent-%COMP%]{height:100%;background:var(--primary-color, #3b82f6);border-radius:999px;transition:width .3s}.ui-loading-progress-message[_ngcontent-%COMP%]{font-size:.875rem;color:#6b7280;text-align:center}.ui-loading-progress-circular[_ngcontent-%COMP%]{position:relative;width:100px;height:100px;margin:0 auto}.ui-loading-progress-circular-svg[_ngcontent-%COMP%]{width:100%;height:100%;transform:rotate(-90deg)}.ui-loading-progress-circular-track[_ngcontent-%COMP%]{stroke:#f3f4f6}.ui-loading-progress-circular-bar[_ngcontent-%COMP%]{stroke:var(--primary-color, #3b82f6);transition:stroke-dashoffset .3s;stroke-linecap:round}.ui-loading-progress-circular-text[_ngcontent-%COMP%]{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:1.125rem;font-weight:600;color:#111827}.ui-loading-overlay[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center}.ui-loading-overlay-backdrop[_ngcontent-%COMP%]{background:#00000080;backdrop-filter:blur(4px)}.ui-loading-overlay-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px;background:#fff;border-radius:12px;box-shadow:0 8px 32px #0003}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UiLoadingComponent, [{
    type: Component,
    args: [{
      selector: "app-ui-loading",
      standalone: true,
      imports: [CommonModule],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `@if (isSpinner()) {\r
<div class="ui-loading-spinner" [class]="'ui-loading-spinner-' + sizeSignal()" role="status"\r
    [attr.aria-label]="ariaLabel()">\r
    <div class="ui-loading-spinner-circle"></div>\r
    @if (messageSignal()) { <span class="ui-loading-spinner-message">{{ messageSignal() }}</span> }\r
</div>\r
}\r
\r
@if (isSkeleton()) {\r
<div class="ui-loading-skeleton" [class.ui-loading-skeleton-shimmer]="shimmerSignal()" role="status"\r
    [attr.aria-label]="ariaLabel()">\r
    @if (variantSignal() === 'text') {\r
    <div class="ui-loading-skeleton-text-container">\r
        @for (row of rowIndices(); track row) { <div class="ui-loading-skeleton-text" [ngStyle]="customStyles()"></div>\r
        }\r
    </div>\r
    }\r
    @if (variantSignal() === 'card') {\r
    <div class="ui-loading-skeleton-card" [ngStyle]="customStyles()">\r
        <div class="ui-loading-skeleton-card-header">\r
            <div class="ui-loading-skeleton-circle ui-loading-skeleton-avatar"></div>\r
            <div class="ui-loading-skeleton-card-title-group">\r
                <div class="ui-loading-skeleton-text ui-loading-skeleton-title"></div>\r
                <div class="ui-loading-skeleton-text ui-loading-skeleton-subtitle"></div>\r
            </div>\r
        </div>\r
        <div class="ui-loading-skeleton-card-body">\r
            @for (row of rowIndices(); track row) { <div class="ui-loading-skeleton-text"></div> }\r
        </div>\r
    </div>\r
    }\r
    @if (variantSignal() === 'table') {\r
    <div class="ui-loading-skeleton-table" [ngStyle]="customStyles()">\r
        <div class="ui-loading-skeleton-table-header">\r
            @for (col of columnIndices(); track col) { <div\r
                class="ui-loading-skeleton-rectangle ui-loading-skeleton-table-header-cell"></div> }\r
        </div>\r
        <div class="ui-loading-skeleton-table-body">\r
            @for (row of rowIndices(); track row) {\r
            <div class="ui-loading-skeleton-table-row">\r
                @for (col of columnIndices(); track col) { <div\r
                    class="ui-loading-skeleton-rectangle ui-loading-skeleton-table-cell"></div> }\r
            </div>\r
            }\r
        </div>\r
    </div>\r
    }\r
    @if (variantSignal() === 'grid') {\r
    <div class="ui-loading-skeleton-grid" [ngStyle]="customStyles()">\r
        @for (item of rowIndices(); track item) {\r
        <div class="ui-loading-skeleton-grid-item">\r
            <div class="ui-loading-skeleton-rectangle ui-loading-skeleton-grid-image"></div>\r
            <div class="ui-loading-skeleton-text ui-loading-skeleton-grid-title"></div>\r
            <div class="ui-loading-skeleton-text ui-loading-skeleton-grid-subtitle"></div>\r
        </div>\r
        }\r
    </div>\r
    }\r
    @if (variantSignal() === 'circle') { <div class="ui-loading-skeleton-circle" [ngStyle]="customStyles()"></div> }\r
    @if (variantSignal() === 'rectangle') { <div class="ui-loading-skeleton-rectangle" [ngStyle]="customStyles()"></div>\r
    }\r
</div>\r
}\r
\r
@if (isProgress()) {\r
<div class="ui-loading-progress" role="progressbar" [attr.aria-label]="ariaLabel()"\r
    [attr.aria-valuenow]="progressPercentage()">\r
    @if (progressVariantSignal() === 'linear') {\r
    <div class="ui-loading-progress-linear">\r
        <div class="ui-loading-progress-linear-track">\r
            <div class="ui-loading-progress-linear-bar" [style.width.%]="progressPercentage()"></div>\r
        </div>\r
        @if (messageSignal()) { <span class="ui-loading-progress-message">{{ messageSignal() }}</span> }\r
    </div>\r
    }\r
    @if (progressVariantSignal() === 'circular') {\r
    <div class="ui-loading-progress-circular">\r
        <svg class="ui-loading-progress-circular-svg" viewBox="0 0 100 100">\r
            <circle class="ui-loading-progress-circular-track" cx="50" cy="50" r="45" fill="none" stroke-width="8">\r
            </circle>\r
            <circle class="ui-loading-progress-circular-bar" cx="50" cy="50" r="45" fill="none" stroke-width="8"\r
                [attr.stroke-dasharray]="2 * 3.14159 * 45" [attr.stroke-dashoffset]="circularProgressOffset()"></circle>\r
        </svg>\r
        <div class="ui-loading-progress-circular-text">{{ progressPercentage() }}%</div>\r
    </div>\r
    }\r
</div>\r
}\r
\r
@if (isOverlay()) {\r
<div class="ui-loading-overlay" [class.ui-loading-overlay-backdrop]="backdropSignal()" role="status"\r
    [attr.aria-label]="ariaLabel()">\r
    <div class="ui-loading-overlay-content">\r
        <div class="ui-loading-spinner ui-loading-spinner-large">\r
            <div class="ui-loading-spinner-circle"></div>\r
        </div>\r
        @if (messageSignal()) { <span class="ui-loading-overlay-message">{{ messageSignal() }}</span> }\r
    </div>\r
</div>\r
}`,
      styles: ['.ui-loading-spinner{display:inline-flex;flex-direction:column;align-items:center;gap:8px}.ui-loading-spinner-circle{border:3px solid var(--border-color, #e5e7eb);border-top-color:var(--primary-color, #3b82f6);border-radius:50%;animation:spin .8s linear infinite}.ui-loading-spinner-small .ui-loading-spinner-circle{width:20px;height:20px;border-width:2px}.ui-loading-spinner-medium .ui-loading-spinner-circle{width:40px;height:40px;border-width:3px}.ui-loading-spinner-large .ui-loading-spinner-circle{width:60px;height:60px;border-width:4px}.ui-loading-spinner-message{font-size:.875rem;color:var(--text-secondary, #6b7280);text-align:center}@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.ui-loading-skeleton{width:100%}.ui-loading-skeleton-text,.ui-loading-skeleton-rectangle,.ui-loading-skeleton-circle{background-color:var(--bg-tertiary, #f3f4f6);position:relative;overflow:hidden}.ui-loading-skeleton-text{height:16px;border-radius:4px;margin-bottom:4px}.ui-loading-skeleton-text:last-child{width:80%;margin-bottom:0}.ui-loading-skeleton-rectangle{border-radius:8px}.ui-loading-skeleton-circle{border-radius:50%}.ui-loading-skeleton-shimmer .ui-loading-skeleton-text:after,.ui-loading-skeleton-shimmer .ui-loading-skeleton-rectangle:after,.ui-loading-skeleton-shimmer .ui-loading-skeleton-circle:after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);animation:shimmer 1.5s infinite}@keyframes shimmer{0%{left:-100%}to{left:100%}}.ui-loading-skeleton-card{border:1px solid var(--border-color, #e5e7eb);border-radius:12px;padding:24px;background-color:var(--surface-card, #ffffff)}.ui-loading-skeleton-card-header{display:flex;align-items:center;gap:16px;margin-bottom:24px}.ui-loading-skeleton-avatar{width:48px;height:48px;flex-shrink:0}.ui-loading-skeleton-card-title-group{flex:1;display:flex;flex-direction:column;gap:4px}.ui-loading-skeleton-title{width:60%;height:20px}.ui-loading-skeleton-subtitle{width:40%;height:16px}.ui-loading-skeleton-table{border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#fff}.ui-loading-skeleton-table-header{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;padding:16px;background:#f9fafb;border-bottom:1px solid #e5e7eb}.ui-loading-skeleton-table-header-cell{height:20px}.ui-loading-skeleton-table-body{padding:16px}.ui-loading-skeleton-table-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;margin-bottom:16px}.ui-loading-skeleton-table-row:last-child{margin-bottom:0}.ui-loading-skeleton-table-cell{height:16px}.ui-loading-skeleton-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px}.ui-loading-skeleton-grid-item{display:flex;flex-direction:column;gap:8px}.ui-loading-skeleton-grid-image{width:100%;height:150px}.ui-loading-skeleton-grid-title{width:80%;height:18px}.ui-loading-skeleton-grid-subtitle{width:60%;height:14px}.ui-loading-progress{width:100%}.ui-loading-progress-linear{display:flex;flex-direction:column;gap:4px}.ui-loading-progress-linear-track{width:100%;height:8px;background:#f3f4f6;border-radius:999px;overflow:hidden}.ui-loading-progress-linear-bar{height:100%;background:var(--primary-color, #3b82f6);border-radius:999px;transition:width .3s}.ui-loading-progress-message{font-size:.875rem;color:#6b7280;text-align:center}.ui-loading-progress-circular{position:relative;width:100px;height:100px;margin:0 auto}.ui-loading-progress-circular-svg{width:100%;height:100%;transform:rotate(-90deg)}.ui-loading-progress-circular-track{stroke:#f3f4f6}.ui-loading-progress-circular-bar{stroke:var(--primary-color, #3b82f6);transition:stroke-dashoffset .3s;stroke-linecap:round}.ui-loading-progress-circular-text{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:1.125rem;font-weight:600;color:#111827}.ui-loading-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center}.ui-loading-overlay-backdrop{background:#00000080;backdrop-filter:blur(4px)}.ui-loading-overlay-content{display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px;background:#fff;border-radius:12px;box-shadow:0 8px 32px #0003}\n']
    }]
  }], null, {
    type: [{
      type: Input
    }],
    variant: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    progressVariant: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    message: [{
      type: Input
    }],
    rows: [{
      type: Input
    }],
    columns: [{
      type: Input
    }],
    shimmer: [{
      type: Input
    }],
    height: [{
      type: Input
    }],
    width: [{
      type: Input
    }],
    backdrop: [{
      type: Input
    }]
  });
})();
export {
  UiLoadingComponent
};
