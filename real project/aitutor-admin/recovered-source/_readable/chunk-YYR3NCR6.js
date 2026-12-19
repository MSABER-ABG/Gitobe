import { $b as g, Fa as _, Ga as x, Gd as P, Jb as d, Kc as O, Mb as v, Nb as o, Oa as y, Rb as p, Rd as k, Zb as i, _b as r, dc as b, gc as h, ic as a, jc as M, kc as C, qb as n, va as w, wc as f, xc as u } from "./chunk-PUA2KXK5.js";
var I = ["*", [["", "header-actions", ""]], [["", "footer", ""]], [["", "footer", ""]]], T = ["*", "[header-actions]", "[footer]", "[footer]"];
function S(t, c) {
  t & 1 && (i(0, "div", 6), g(1, "i", 7), r());
}
function E(t, c) {
  if (t & 1 && g(0, "i", 15), t & 2) {
    let e = a(3);
    p(e.icon);
  }
}
function U(t, c) {
  if (t & 1 && (i(0, "h3", 16), f(1), r()), t & 2) {
    let e = a(3);
    n(), u(e.title);
  }
}
function V(t, c) {
  if (t & 1 && (i(0, "p", 17), f(1), r()), t & 2) {
    let e = a(3);
    n(), u(e.subtitle);
  }
}
function D(t, c) {
  t & 1 && (i(0, "div", 18), C(1, 1), r());
}
function H(t, c) {
  if (t & 1 && (i(0, "div", 8)(1, "div", 9), d(2, E, 1, 2, "i", 10), i(3, "div", 11), d(4, U, 2, 1, "h3", 12)(5, V, 2, 1, "p", 13), r()(), d(6, D, 2, 0, "div", 14), r()), t & 2) {
    let e = a(2);
    n(2), o("ngIf", e.icon), n(2), o("ngIf", e.title), n(), o("ngIf", e.subtitle), n(), o("ngIf", e.showHeaderActions);
  }
}
function j(t, c) {
  t & 1 && (i(0, "div", 19), C(1, 2), r());
}
function z(t, c) {
  if (t & 1) {
    let e = b();
    i(0, "div", 1), h("click", function(l) {
      _(e);
      let m = a();
      return x(m.handleCardClick(l));
    })("keydown", function(l) {
      _(e);
      let m = a();
      return x(m.handleKeyDown(l));
    }), d(1, S, 2, 0, "div", 2)(2, H, 7, 4, "div", 3), i(3, "div", 4), C(4), r(), d(5, j, 2, 0, "div", 5), r();
  }
  if (t & 2) {
    let e = a();
    p(e.cardClasses), v("role", e.clickable ? "button" : null)("tabindex", e.clickable ? 0 : null)("aria-busy", e.loading), n(), o("ngIf", e.loading), n(), o("ngIf", e.shouldShowHeader), n(3), o("ngIf", e.showFooter);
  }
}
function F(t, c) {
  t & 1 && (i(0, "div", 6), g(1, "i", 7), r());
}
function B(t, c) {
  if (t & 1 && (i(0, "div"), g(1, "i", 26), r()), t & 2) {
    let e = a(2);
    p("metric-icon " + e.metricIconBgClass), n(), p(e.metricIcon);
  }
}
function A(t, c) {
  if (t & 1 && (i(0, "div"), g(1, "i", 26), i(2, "span"), f(3), r()()), t & 2) {
    let e = a(2);
    p("metric-trend " + e.trendClass), n(), p(e.trendIcon), n(2), u(e.metricTrend);
  }
}
function L(t, c) {
  t & 1 && (i(0, "div", 27), C(1, 3), r());
}
function K(t, c) {
  if (t & 1) {
    let e = b();
    i(0, "div", 1), h("click", function(l) {
      _(e);
      let m = a();
      return x(m.handleCardClick(l));
    })("keydown", function(l) {
      _(e);
      let m = a();
      return x(m.handleKeyDown(l));
    }), d(1, F, 2, 0, "div", 2), i(2, "div", 20), d(3, B, 2, 4, "div", 21), i(4, "div", 22)(5, "div", 23), f(6), r(), i(7, "div", 24), f(8), r(), d(9, A, 4, 5, "div", 21), r()(), d(10, L, 2, 0, "div", 25), r();
  }
  if (t & 2) {
    let e = a();
    p(e.cardClasses), v("role", e.clickable ? "button" : null)("tabindex", e.clickable ? 0 : null)("aria-label", e.metricLabel + ": " + e.metricValue), n(), o("ngIf", e.loading), n(2), o("ngIf", e.metricIcon), n(3), u(e.metricValue), n(2), u(e.metricLabel), n(), o("ngIf", e.metricTrend), n(), o("ngIf", e.showFooter);
  }
}
var W = (() => {
  class t {
    variant = "default";
    title = "";
    subtitle = "";
    icon = "";
    showHeader = true;
    showFooter = false;
    showHeaderActions = false;
    customClass = "";
    clickable = false;
    loading = false;
    padding = "medium";
    metricValue = "";
    metricLabel = "";
    metricIcon = "";
    metricTrend = "";
    metricTrendDirection = "neutral";
    metricIconBg = "primary";
    cardClick = new y();
    get cardClasses() {
      let e = ["ui-card"];
      return e.push(`ui-card-${this.variant}`), e.push(`ui-card-padding-${this.padding}`), this.clickable && e.push("ui-card-clickable"), this.loading && e.push("ui-card-loading"), this.customClass && e.push(this.customClass), e.join(" ");
    }
    get shouldShowHeader() {
      return this.showHeader && (!!this.title || !!this.subtitle || !!this.icon || this.showHeaderActions);
    }
    get trendClass() {
      if (!this.metricTrend) return "";
      switch (this.metricTrendDirection) {
        case "up":
          return "trend-up";
        case "down":
          return "trend-down";
        default:
          return "trend-neutral";
      }
    }
    get trendIcon() {
      if (!this.metricTrend) return "";
      switch (this.metricTrendDirection) {
        case "up":
          return "pi pi-arrow-up";
        case "down":
          return "pi pi-arrow-down";
        default:
          return "pi pi-minus";
      }
    }
    get metricIconBgClass() {
      return `metric-icon-bg-${this.metricIconBg}`;
    }
    handleCardClick(e) {
      this.clickable && !this.loading && this.cardClick.emit(e);
    }
    handleKeyDown(e) {
      this.clickable && !this.loading && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.cardClick.emit(e));
    }
    static \u0275fac = function(s) {
      return new (s || t)();
    };
    static \u0275cmp = w({ type: t, selectors: [["app-ui-card"]], inputs: { variant: "variant", title: "title", subtitle: "subtitle", icon: "icon", showHeader: "showHeader", showFooter: "showFooter", showHeaderActions: "showHeaderActions", customClass: "customClass", clickable: "clickable", loading: "loading", padding: "padding", metricValue: "metricValue", metricLabel: "metricLabel", metricIcon: "metricIcon", metricTrend: "metricTrend", metricTrendDirection: "metricTrendDirection", metricIconBg: "metricIconBg" }, outputs: { cardClick: "cardClick" }, standalone: true, features: [O], ngContentSelectors: T, decls: 2, vars: 2, consts: [[3, "class", "click", "keydown", 4, "ngIf"], [3, "click", "keydown"], ["class", "card-loading-overlay", 4, "ngIf"], ["class", "card-header", 4, "ngIf"], [1, "card-body"], ["class", "card-footer", 4, "ngIf"], [1, "card-loading-overlay"], [1, "pi", "pi-spinner", "pi-spin", "loading-spinner"], [1, "card-header"], [1, "card-header-content"], ["class", "card-header-icon", "aria-hidden", "true", 3, "class", 4, "ngIf"], [1, "card-header-text"], ["class", "card-title", 4, "ngIf"], ["class", "card-subtitle", 4, "ngIf"], ["class", "card-header-actions", 4, "ngIf"], ["aria-hidden", "true", 1, "card-header-icon"], [1, "card-title"], [1, "card-subtitle"], [1, "card-header-actions"], [1, "card-footer"], [1, "metric-card-content"], [3, "class", 4, "ngIf"], [1, "metric-details"], [1, "metric-value"], [1, "metric-label"], ["class", "metric-card-footer", 4, "ngIf"], ["aria-hidden", "true"], [1, "metric-card-footer"]], template: function(s, l) {
      s & 1 && (M(I), d(0, z, 6, 8, "div", 0)(1, K, 11, 11, "div", 0)), s & 2 && (o("ngIf", l.variant !== "metric"), n(), o("ngIf", l.variant === "metric"));
    }, dependencies: [k, P], styles: [".ui-card[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;background-color:var(--bg-primary, #ffffff);border-radius:var(--border-radius-lg, 8px);transition:all .3s ease;overflow:visible}.ui-card.ui-card-default[_ngcontent-%COMP%]{box-shadow:0 1px 3px #0000001a,0 1px 2px #0000000f;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-elevated[_ngcontent-%COMP%]{box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f;border:none}.ui-card.ui-card-elevated[_ngcontent-%COMP%]:hover{box-shadow:0 10px 15px -3px #0000001a,0 4px 6px -2px #0000000d}.ui-card.ui-card-outlined[_ngcontent-%COMP%]{box-shadow:none;border:2px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-flat[_ngcontent-%COMP%]{box-shadow:none;border:none;background-color:var(--bg-secondary, #f9fafb)}.ui-card.ui-card-metric[_ngcontent-%COMP%]{box-shadow:0 1px 3px #0000001a;border:1px solid var(--border-color, #e5e7eb)}.ui-card.ui-card-metric[_ngcontent-%COMP%]:hover{box-shadow:0 4px 6px -1px #0000001a}.ui-card-clickable[_ngcontent-%COMP%]{cursor:pointer;-webkit-user-select:none;user-select:none}.ui-card-clickable[_ngcontent-%COMP%]:hover:not(.ui-card-loading){transform:translateY(-2px);box-shadow:0 10px 15px -3px #0000001a}.ui-card-clickable[_ngcontent-%COMP%]:active:not(.ui-card-loading){transform:translateY(0)}.ui-card-loading[_ngcontent-%COMP%]{pointer-events:none;opacity:.6}.card-loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.card-loading-overlay[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%]{font-size:2rem;color:var(--primary-color, #3b82f6)}.card-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px;border-bottom:1px solid var(--border-color, #e5e7eb);gap:16px}.card-header-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex:1;min-width:0}.card-header-icon[_ngcontent-%COMP%]{font-size:1.25rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.card-header-text[_ngcontent-%COMP%]{flex:1;min-width:0}.card-title[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600;color:var(--text-primary, #111827);line-height:1.25}.card-subtitle[_ngcontent-%COMP%]{margin:4px 0 0;font-size:.875rem;color:var(--text-secondary, #6b7280);line-height:1.5}.card-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0}.card-body[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column}.ui-card-padding-none[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:0}.ui-card-padding-small[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:12px}.ui-card-padding-medium[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:16px}.ui-card-padding-large[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{padding:24px}.card-footer[_ngcontent-%COMP%]{padding:8px 16px 16px;border-top:1px solid var(--border-color, #e5e7eb);background-color:var(--bg-secondary, #f9fafb)}.metric-card-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;padding:24px}.metric-icon[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:8px;flex-shrink:0}.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.5rem;color:#fff}.metric-icon-bg-primary[_ngcontent-%COMP%]{background-color:var(--primary-color, #3b82f6)}.metric-icon-bg-success[_ngcontent-%COMP%]{background-color:var(--success-color, #10b981)}.metric-icon-bg-danger[_ngcontent-%COMP%]{background-color:var(--danger-color, #ef4444)}.metric-icon-bg-warning[_ngcontent-%COMP%]{background-color:var(--warning-color, #f59e0b)}.metric-icon-bg-info[_ngcontent-%COMP%]{background-color:var(--info-color, #3b82f6)}.metric-details[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-value[_ngcontent-%COMP%]{font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);margin-bottom:4px}.metric-label[_ngcontent-%COMP%]{font-size:.875rem;color:var(--text-secondary, #6b7280);margin-bottom:4px}.metric-trend[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;font-size:.875rem;font-weight:500;padding:2px 8px;border-radius:9999px}.metric-trend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:.75rem}.metric-trend.trend-up[_ngcontent-%COMP%]{color:#059669;background-color:#d1fae5}.metric-trend.trend-down[_ngcontent-%COMP%]{color:#dc2626;background-color:#fee2e2}.metric-trend.trend-neutral[_ngcontent-%COMP%]{color:#6b7280;background-color:#f3f4f6}.metric-card-footer[_ngcontent-%COMP%]{padding:8px 24px 24px;border-top:1px solid var(--border-color, #e5e7eb)}@media (max-width: 767px){.card-header[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:8px}.card-header-actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-end}.metric-card-content[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:16px}}"], changeDetection: 0 });
  }
  return t;
})();
export { W as a };
