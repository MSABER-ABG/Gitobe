import { $b as s, Ea as b, Ha as y, Ia as P, Jb as p, Kc as L, Kd as T, Mb as h, Nb as u, Ob as M, Pb as k, Rb as O, Rd as U, Ub as r, Wb as m, Xb as _, Yb as x, Zb as t, _b as o, ic as l, od as g, qb as n, va as S, wc as C, xc as v, yc as w, zb as d } from "./chunk-PUA2KXK5.js";
function I(i, a) {
  if (i & 1 && (t(0, "span", 6), C(1), o()), i & 2) {
    let e = l(2);
    n(), v(e.messageSignal());
  }
}
function E(i, a) {
  if (i & 1 && (t(0, "div", 4), s(1, "div", 5), p(2, I, 2, 1, "span", 6), o()), i & 2) {
    let e = l();
    O("ui-loading-spinner-" + e.sizeSignal()), h("aria-label", e.ariaLabel()), n(2), r(e.messageSignal() ? 2 : -1);
  }
}
function z(i, a) {
  if (i & 1 && s(0, "div", 14), i & 2) {
    let e = l(3);
    u("ngStyle", e.customStyles());
  }
}
function F(i, a) {
  if (i & 1 && (t(0, "div", 8), _(1, z, 1, 1, "div", 14, m), o()), i & 2) {
    let e = l(2);
    n(), x(e.rowIndices());
  }
}
function V(i, a) {
  i & 1 && s(0, "div", 21);
}
function B(i, a) {
  if (i & 1 && (t(0, "div", 9)(1, "div", 15), s(2, "div", 16), t(3, "div", 17), s(4, "div", 18)(5, "div", 19), o()(), t(6, "div", 20), _(7, V, 1, 0, "div", 21, m), o()()), i & 2) {
    let e = l(2);
    u("ngStyle", e.customStyles()), n(7), x(e.rowIndices());
  }
}
function D(i, a) {
  i & 1 && s(0, "div", 23);
}
function A(i, a) {
  i & 1 && s(0, "div", 26);
}
function N(i, a) {
  if (i & 1 && (t(0, "div", 25), _(1, A, 1, 0, "div", 26, m), o()), i & 2) {
    let e = l(3);
    n(), x(e.columnIndices());
  }
}
function j(i, a) {
  if (i & 1 && (t(0, "div", 10)(1, "div", 22), _(2, D, 1, 0, "div", 23, m), o(), t(4, "div", 24), _(5, N, 3, 0, "div", 25, m), o()()), i & 2) {
    let e = l(2);
    u("ngStyle", e.customStyles()), n(2), x(e.columnIndices()), n(3), x(e.rowIndices());
  }
}
function G(i, a) {
  i & 1 && (t(0, "div", 27), s(1, "div", 28)(2, "div", 29)(3, "div", 30), o());
}
function H(i, a) {
  if (i & 1 && (t(0, "div", 11), _(1, G, 4, 0, "div", 27, m), o()), i & 2) {
    let e = l(2);
    u("ngStyle", e.customStyles()), n(), x(e.rowIndices());
  }
}
function $(i, a) {
  if (i & 1 && s(0, "div", 12), i & 2) {
    let e = l(2);
    u("ngStyle", e.customStyles());
  }
}
function q(i, a) {
  if (i & 1 && s(0, "div", 13), i & 2) {
    let e = l(2);
    u("ngStyle", e.customStyles());
  }
}
function J(i, a) {
  if (i & 1 && (t(0, "div", 7), p(1, F, 3, 0, "div", 8)(2, B, 9, 1, "div", 9)(3, j, 7, 1, "div", 10)(4, H, 3, 1, "div", 11)(5, $, 1, 1, "div", 12)(6, q, 1, 1, "div", 13), o()), i & 2) {
    let e = l();
    k("ui-loading-skeleton-shimmer", e.shimmerSignal()), h("aria-label", e.ariaLabel()), n(), r(e.variantSignal() === "text" ? 1 : -1), n(), r(e.variantSignal() === "card" ? 2 : -1), n(), r(e.variantSignal() === "table" ? 3 : -1), n(), r(e.variantSignal() === "grid" ? 4 : -1), n(), r(e.variantSignal() === "circle" ? 5 : -1), n(), r(e.variantSignal() === "rectangle" ? 6 : -1);
  }
}
function K(i, a) {
  if (i & 1 && (t(0, "span", 35), C(1), o()), i & 2) {
    let e = l(3);
    n(), v(e.messageSignal());
  }
}
function Q(i, a) {
  if (i & 1 && (t(0, "div", 31)(1, "div", 33), s(2, "div", 34), o(), p(3, K, 2, 1, "span", 35), o()), i & 2) {
    let e = l(2);
    n(2), M("width", e.progressPercentage(), "%"), n(), r(e.messageSignal() ? 3 : -1);
  }
}
function R(i, a) {
  if (i & 1 && (t(0, "div", 32), y(), t(1, "svg", 36), s(2, "circle", 37)(3, "circle", 38), o(), P(), t(4, "div", 39), C(5), o()()), i & 2) {
    let e = l(2);
    n(3), h("stroke-dasharray", 2 * 3.14159 * 45)("stroke-dashoffset", e.circularProgressOffset()), n(2), w("", e.progressPercentage(), "%");
  }
}
function W(i, a) {
  if (i & 1 && (t(0, "div", 2), p(1, Q, 4, 3, "div", 31)(2, R, 6, 3, "div", 32), o()), i & 2) {
    let e = l();
    h("aria-label", e.ariaLabel())("aria-valuenow", e.progressPercentage()), n(), r(e.progressVariantSignal() === "linear" ? 1 : -1), n(), r(e.progressVariantSignal() === "circular" ? 2 : -1);
  }
}
function X(i, a) {
  if (i & 1 && (t(0, "span", 43), C(1), o()), i & 2) {
    let e = l(2);
    n(), v(e.messageSignal());
  }
}
function Y(i, a) {
  if (i & 1 && (t(0, "div", 40)(1, "div", 41)(2, "div", 42), s(3, "div", 5), o(), p(4, X, 2, 1, "span", 43), o()()), i & 2) {
    let e = l();
    k("ui-loading-overlay-backdrop", e.backdropSignal()), h("aria-label", e.ariaLabel()), n(4), r(e.messageSignal() ? 4 : -1);
  }
}
var le = (() => {
  class i {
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
    typeSignal = d("spinner");
    variantSignal = d("text");
    sizeSignal = d("medium");
    progressVariantSignal = d("linear");
    valueSignal = d(0);
    messageSignal = d("");
    rowsSignal = d(3);
    columnsSignal = d(3);
    shimmerSignal = d(true);
    heightSignal = d("");
    widthSignal = d("");
    backdropSignal = d(true);
    isSpinner = g(() => this.typeSignal() === "spinner");
    isSkeleton = g(() => this.typeSignal() === "skeleton");
    isProgress = g(() => this.typeSignal() === "progress");
    isOverlay = g(() => this.typeSignal() === "overlay");
    progressPercentage = g(() => Math.min(100, Math.max(0, this.valueSignal())));
    rowIndices = g(() => Array.from({ length: this.rowsSignal() }, (e, c) => c));
    columnIndices = g(() => Array.from({ length: this.columnsSignal() }, (e, c) => c));
    ariaLabel = g(() => this.messageSignal() ? this.messageSignal() : this.typeSignal() === "progress" ? `Loading ${this.progressPercentage()}% complete` : "Loading");
    customStyles = g(() => {
      let e = {};
      return this.heightSignal() && (e.height = this.heightSignal()), this.widthSignal() && (e.width = this.widthSignal()), e;
    });
    circularProgressOffset = g(() => {
      let e = 2 * Math.PI * 45;
      return e - this.progressPercentage() / 100 * e;
    });
    ngOnInit() {
      this.syncSignals();
    }
    ngOnChanges(e) {
      this.syncSignals();
    }
    syncSignals() {
      this.typeSignal.set(this.type), this.variantSignal.set(this.variant), this.sizeSignal.set(this.size), this.progressVariantSignal.set(this.progressVariant), this.valueSignal.set(this.value), this.messageSignal.set(this.message), this.rowsSignal.set(this.rows), this.columnsSignal.set(this.columns), this.shimmerSignal.set(this.shimmer), this.heightSignal.set(this.height), this.widthSignal.set(this.width), this.backdropSignal.set(this.backdrop);
    }
    static \u0275fac = function(c) {
      return new (c || i)();
    };
    static \u0275cmp = S({ type: i, selectors: [["app-ui-loading"]], inputs: { type: "type", variant: "variant", size: "size", progressVariant: "progressVariant", value: "value", message: "message", rows: "rows", columns: "columns", shimmer: "shimmer", height: "height", width: "width", backdrop: "backdrop" }, standalone: true, features: [b, L], decls: 4, vars: 4, consts: [["role", "status", 1, "ui-loading-spinner", 3, "class"], ["role", "status", 1, "ui-loading-skeleton", 3, "ui-loading-skeleton-shimmer"], ["role", "progressbar", 1, "ui-loading-progress"], ["role", "status", 1, "ui-loading-overlay", 3, "ui-loading-overlay-backdrop"], ["role", "status", 1, "ui-loading-spinner"], [1, "ui-loading-spinner-circle"], [1, "ui-loading-spinner-message"], ["role", "status", 1, "ui-loading-skeleton"], [1, "ui-loading-skeleton-text-container"], [1, "ui-loading-skeleton-card", 3, "ngStyle"], [1, "ui-loading-skeleton-table", 3, "ngStyle"], [1, "ui-loading-skeleton-grid", 3, "ngStyle"], [1, "ui-loading-skeleton-circle", 3, "ngStyle"], [1, "ui-loading-skeleton-rectangle", 3, "ngStyle"], [1, "ui-loading-skeleton-text", 3, "ngStyle"], [1, "ui-loading-skeleton-card-header"], [1, "ui-loading-skeleton-circle", "ui-loading-skeleton-avatar"], [1, "ui-loading-skeleton-card-title-group"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-title"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-subtitle"], [1, "ui-loading-skeleton-card-body"], [1, "ui-loading-skeleton-text"], [1, "ui-loading-skeleton-table-header"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-table-header-cell"], [1, "ui-loading-skeleton-table-body"], [1, "ui-loading-skeleton-table-row"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-table-cell"], [1, "ui-loading-skeleton-grid-item"], [1, "ui-loading-skeleton-rectangle", "ui-loading-skeleton-grid-image"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-grid-title"], [1, "ui-loading-skeleton-text", "ui-loading-skeleton-grid-subtitle"], [1, "ui-loading-progress-linear"], [1, "ui-loading-progress-circular"], [1, "ui-loading-progress-linear-track"], [1, "ui-loading-progress-linear-bar"], [1, "ui-loading-progress-message"], ["viewBox", "0 0 100 100", 1, "ui-loading-progress-circular-svg"], ["cx", "50", "cy", "50", "r", "45", "fill", "none", "stroke-width", "8", 1, "ui-loading-progress-circular-track"], ["cx", "50", "cy", "50", "r", "45", "fill", "none", "stroke-width", "8", 1, "ui-loading-progress-circular-bar"], [1, "ui-loading-progress-circular-text"], ["role", "status", 1, "ui-loading-overlay"], [1, "ui-loading-overlay-content"], [1, "ui-loading-spinner", "ui-loading-spinner-large"], [1, "ui-loading-overlay-message"]], template: function(c, f) {
      c & 1 && p(0, E, 3, 4, "div", 0)(1, J, 7, 9, "div", 1)(2, W, 3, 4, "div", 2)(3, Y, 5, 4, "div", 3), c & 2 && (r(f.isSpinner() ? 0 : -1), n(), r(f.isSkeleton() ? 1 : -1), n(), r(f.isProgress() ? 2 : -1), n(), r(f.isOverlay() ? 3 : -1));
    }, dependencies: [U, T], styles: ['.ui-loading-spinner[_ngcontent-%COMP%]{display:inline-flex;flex-direction:column;align-items:center;gap:8px}.ui-loading-spinner-circle[_ngcontent-%COMP%]{border:3px solid var(--border-color, #e5e7eb);border-top-color:var(--primary-color, #3b82f6);border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.ui-loading-spinner-small[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:20px;height:20px;border-width:2px}.ui-loading-spinner-medium[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:40px;height:40px;border-width:3px}.ui-loading-spinner-large[_ngcontent-%COMP%]   .ui-loading-spinner-circle[_ngcontent-%COMP%]{width:60px;height:60px;border-width:4px}.ui-loading-spinner-message[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280);text-align:center}@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.ui-loading-skeleton[_ngcontent-%COMP%]{width:100%}.ui-loading-skeleton-text[_ngcontent-%COMP%], .ui-loading-skeleton-rectangle[_ngcontent-%COMP%], .ui-loading-skeleton-circle[_ngcontent-%COMP%]{background-color:var(--bg-tertiary, #f3f4f6);position:relative;overflow:hidden}.ui-loading-skeleton-text[_ngcontent-%COMP%]{height:16px;border-radius:4px;margin-bottom:4px}.ui-loading-skeleton-text[_ngcontent-%COMP%]:last-child{width:80%;margin-bottom:0}.ui-loading-skeleton-rectangle[_ngcontent-%COMP%]{border-radius:8px}.ui-loading-skeleton-circle[_ngcontent-%COMP%]{border-radius:50%}.ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-text[_ngcontent-%COMP%]:after, .ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-rectangle[_ngcontent-%COMP%]:after, .ui-loading-skeleton-shimmer[_ngcontent-%COMP%]   .ui-loading-skeleton-circle[_ngcontent-%COMP%]:after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);animation:_ngcontent-%COMP%_shimmer 1.5s infinite}@keyframes _ngcontent-%COMP%_shimmer{0%{left:-100%}to{left:100%}}.ui-loading-skeleton-card[_ngcontent-%COMP%]{border:1px solid var(--border-color, #e5e7eb);border-radius:12px;padding:24px;background-color:var(--surface-card, #ffffff)}.ui-loading-skeleton-card-header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;margin-bottom:24px}.ui-loading-skeleton-avatar[_ngcontent-%COMP%]{width:48px;height:48px;flex-shrink:0}.ui-loading-skeleton-card-title-group[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:4px}.ui-loading-skeleton-title[_ngcontent-%COMP%]{width:60%;height:20px}.ui-loading-skeleton-subtitle[_ngcontent-%COMP%]{width:40%;height:16px}.ui-loading-skeleton-table[_ngcontent-%COMP%]{border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#fff}.ui-loading-skeleton-table-header[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;padding:16px;background:#f9fafb;border-bottom:1px solid #e5e7eb}.ui-loading-skeleton-table-header-cell[_ngcontent-%COMP%]{height:20px}.ui-loading-skeleton-table-body[_ngcontent-%COMP%]{padding:16px}.ui-loading-skeleton-table-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;margin-bottom:16px}.ui-loading-skeleton-table-row[_ngcontent-%COMP%]:last-child{margin-bottom:0}.ui-loading-skeleton-table-cell[_ngcontent-%COMP%]{height:16px}.ui-loading-skeleton-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px}.ui-loading-skeleton-grid-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.ui-loading-skeleton-grid-image[_ngcontent-%COMP%]{width:100%;height:150px}.ui-loading-skeleton-grid-title[_ngcontent-%COMP%]{width:80%;height:18px}.ui-loading-skeleton-grid-subtitle[_ngcontent-%COMP%]{width:60%;height:14px}.ui-loading-progress[_ngcontent-%COMP%]{width:100%}.ui-loading-progress-linear[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.ui-loading-progress-linear-track[_ngcontent-%COMP%]{width:100%;height:8px;background:#f3f4f6;border-radius:999px;overflow:hidden}.ui-loading-progress-linear-bar[_ngcontent-%COMP%]{height:100%;background:var(--primary-color, #3b82f6);border-radius:999px;transition:width .3s}.ui-loading-progress-message[_ngcontent-%COMP%]{font-size:.875rem;color:#6b7280;text-align:center}.ui-loading-progress-circular[_ngcontent-%COMP%]{position:relative;width:100px;height:100px;margin:0 auto}.ui-loading-progress-circular-svg[_ngcontent-%COMP%]{width:100%;height:100%;transform:rotate(-90deg)}.ui-loading-progress-circular-track[_ngcontent-%COMP%]{stroke:#f3f4f6}.ui-loading-progress-circular-bar[_ngcontent-%COMP%]{stroke:var(--primary-color, #3b82f6);transition:stroke-dashoffset .3s;stroke-linecap:round}.ui-loading-progress-circular-text[_ngcontent-%COMP%]{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:1.125rem;font-weight:600;color:#111827}.ui-loading-overlay[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center}.ui-loading-overlay-backdrop[_ngcontent-%COMP%]{background:#00000080;backdrop-filter:blur(4px)}.ui-loading-overlay-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px;background:#fff;border-radius:12px;box-shadow:0 8px 32px #0003}'], changeDetection: 0 });
  }
  return i;
})();
export { le as a };
