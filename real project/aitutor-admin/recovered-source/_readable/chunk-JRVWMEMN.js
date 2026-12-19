import { a as H } from "./chunk-7SMFM2NG.js";
import { $b as d, Fa as b, Fd as I, Ga as _, Gd as O, Jb as p, Kc as M, Nb as r, Oa as x, Pb as y, Rb as m, Rd as S, Zb as o, _b as s, dc as C, gc as v, ic as c, jc as B, kb as w, kc as P, qb as i, va as k, wc as g, xc as u } from "./chunk-PUA2KXK5.js";
var T = [[["", "actions", ""]]], E = ["[actions]"];
function z(t, l) {
  if (t & 1 && d(0, "i", 21), t & 2) {
    let e = c(2).$implicit;
    m(e.icon);
  }
}
function L(t, l) {
  if (t & 1) {
    let e = C();
    o(0, "a", 19), v("click", function(n) {
      b(e);
      let f = c().$implicit, h = c(2);
      return _(h.handleBreadcrumbClick(f, n));
    })("keydown", function(n) {
      b(e);
      let f = c().$implicit, h = c(2);
      return _(h.handleBreadcrumbKeydown(f, n));
    }), p(1, z, 1, 2, "i", 20), o(2, "span"), g(3), s()();
  }
  if (t & 2) {
    let e = c().$implicit;
    r("href", e.url, w), i(), r("ngIf", e.icon), i(2), u(e.label);
  }
}
function V(t, l) {
  if (t & 1 && d(0, "i", 21), t & 2) {
    let e = c(2).$implicit;
    m(e.icon);
  }
}
function j(t, l) {
  if (t & 1 && (o(0, "span", 22), p(1, V, 1, 2, "i", 20), o(2, "span"), g(3), s()()), t & 2) {
    let e = c().$implicit;
    i(), r("ngIf", e.icon), i(2), u(e.label);
  }
}
function D(t, l) {
  t & 1 && d(0, "i", 23);
}
function $(t, l) {
  if (t & 1 && (o(0, "li", 15), p(1, L, 4, 3, "a", 16)(2, j, 4, 2, "span", 17)(3, D, 1, 0, "i", 18), s()), t & 2) {
    let e = l.$implicit, a = l.index, n = c(2);
    y("breadcrumb-item-active", n.isLastBreadcrumb(a)), i(), r("ngIf", e.url && !n.isLastBreadcrumb(a)), i(), r("ngIf", !e.url || n.isLastBreadcrumb(a)), i(), r("ngIf", !n.isLastBreadcrumb(a));
  }
}
function F(t, l) {
  if (t & 1 && (o(0, "nav", 12)(1, "ol", 13), p(2, $, 4, 5, "li", 14), s()()), t & 2) {
    let e = c();
    i(2), r("ngForOf", e.breadcrumbs);
  }
}
function A(t, l) {
  if (t & 1) {
    let e = C();
    o(0, "app-ui-button", 24), v("onClick", function() {
      b(e);
      let n = c();
      return _(n.handleBackClick());
    }), s();
  }
  if (t & 2) {
    let e = c();
    r("label", e.backButtonLabel)("icon", e.showBackButtonIcon ? "pi pi-arrow-left" : "");
  }
}
function U(t, l) {
  if (t & 1 && d(0, "i", 25), t & 2) {
    let e = c();
    m(e.icon);
  }
}
function K(t, l) {
  if (t & 1 && (o(0, "p", 26), g(1), s()), t & 2) {
    let e = c();
    i(), u(e.subtitle);
  }
}
function N(t, l) {
  t & 1 && (o(0, "div", 27), P(1), s());
}
function q(t, l) {
  t & 1 && (o(0, "div", 28), d(1, "i", 29), s());
}
var te = (() => {
  class t {
    title = "";
    subtitle = "";
    icon = "";
    breadcrumbs = [];
    showBreadcrumbs = true;
    showActions = false;
    showBackButton = false;
    backButtonLabel = "Back";
    showBackButtonIcon = true;
    customClass = "";
    showBorder = true;
    showBackground = false;
    loading = false;
    backClick = new x();
    breadcrumbClick = new x();
    get headerClasses() {
      let e = ["page-header"];
      return this.showBorder && e.push("page-header-bordered"), this.showBackground && e.push("page-header-background"), this.loading && e.push("page-header-loading"), this.customClass && e.push(this.customClass), e.join(" ");
    }
    get shouldShowBreadcrumbs() {
      return this.showBreadcrumbs && this.breadcrumbs.length > 0;
    }
    handleBackClick() {
      this.backClick.emit();
    }
    handleBreadcrumbClick(e, a) {
      e.url && (a.preventDefault(), this.breadcrumbClick.emit(e));
    }
    handleBreadcrumbKeydown(e, a) {
      (a.key === "Enter" || a.key === " ") && (a.preventDefault(), e.url && this.breadcrumbClick.emit(e));
    }
    isLastBreadcrumb(e) {
      return e === this.breadcrumbs.length - 1;
    }
    static \u0275fac = function(a) {
      return new (a || t)();
    };
    static \u0275cmp = k({ type: t, selectors: [["app-page-header"]], inputs: { title: "title", subtitle: "subtitle", icon: "icon", breadcrumbs: "breadcrumbs", showBreadcrumbs: "showBreadcrumbs", showActions: "showActions", showBackButton: "showBackButton", backButtonLabel: "backButtonLabel", showBackButtonIcon: "showBackButtonIcon", customClass: "customClass", showBorder: "showBorder", showBackground: "showBackground", loading: "loading" }, outputs: { backClick: "backClick", breadcrumbClick: "breadcrumbClick" }, standalone: true, features: [M], ngContentSelectors: E, decls: 13, vars: 9, consts: [["role", "banner"], ["class", "page-header-breadcrumbs", "aria-label", "Breadcrumb", 4, "ngIf"], [1, "page-header-main"], [1, "page-header-left"], ["iconPos", "left", "variant", "outlined", "size", "medium", 3, "label", "icon", "onClick", 4, "ngIf"], [1, "page-header-title-section"], [1, "page-header-title-wrapper"], ["class", "page-header-icon", 3, "class", 4, "ngIf"], [1, "page-header-title"], ["class", "page-header-subtitle", 4, "ngIf"], ["class", "page-header-actions", "role", "group", 4, "ngIf"], ["class", "page-header-loading-overlay", 4, "ngIf"], ["aria-label", "Breadcrumb", 1, "page-header-breadcrumbs"], [1, "breadcrumb-list"], ["class", "breadcrumb-item", 3, "breadcrumb-item-active", 4, "ngFor", "ngForOf"], [1, "breadcrumb-item"], ["class", "breadcrumb-link", 3, "href", "click", "keydown", 4, "ngIf"], ["class", "breadcrumb-text", 4, "ngIf"], ["class", "pi pi-chevron-right breadcrumb-separator", "aria-hidden", "true", 4, "ngIf"], [1, "breadcrumb-link", 3, "click", "keydown", "href"], ["class", "breadcrumb-icon", 3, "class", 4, "ngIf"], [1, "breadcrumb-icon"], [1, "breadcrumb-text"], ["aria-hidden", "true", 1, "pi", "pi-chevron-right", "breadcrumb-separator"], ["iconPos", "left", "variant", "outlined", "size", "medium", 3, "onClick", "label", "icon"], [1, "page-header-icon"], [1, "page-header-subtitle"], ["role", "group", 1, "page-header-actions"], [1, "page-header-loading-overlay"], [1, "pi", "pi-spinner", "pi-spin", "loading-spinner"]], template: function(a, n) {
      a & 1 && (B(T), o(0, "header", 0), p(1, F, 3, 1, "nav", 1), o(2, "div", 2)(3, "div", 3), p(4, A, 1, 2, "app-ui-button", 4), o(5, "div", 5)(6, "div", 6), p(7, U, 1, 2, "i", 7), o(8, "h1", 8), g(9), s()(), p(10, K, 2, 1, "p", 9), s()(), p(11, N, 2, 0, "div", 10), s(), p(12, q, 2, 0, "div", 11), s()), a & 2 && (m(n.headerClasses), i(), r("ngIf", n.shouldShowBreadcrumbs), i(3), r("ngIf", n.showBackButton), i(3), r("ngIf", n.icon), i(2), u(n.title), i(), r("ngIf", n.subtitle), i(), r("ngIf", n.showActions), i(), r("ngIf", n.loading));
    }, dependencies: [S, I, O, H], styles: [".page-header[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 24px;background-color:transparent;transition:all .3s ease}.page-header.page-header-bordered[_ngcontent-%COMP%]{border-bottom:1px solid var(--border-color, #e5e7eb)}.page-header.page-header-background[_ngcontent-%COMP%]{background-color:var(--bg-primary, #ffffff);box-shadow:0 1px 3px #0000001a}.page-header.page-header-loading[_ngcontent-%COMP%]{pointer-events:none;opacity:.6}.page-header-breadcrumbs[_ngcontent-%COMP%]{margin-bottom:4px}.breadcrumb-list[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.breadcrumb-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-size:.875rem}.breadcrumb-link[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;color:var(--text-secondary, #6b7280);text-decoration:none;padding:2px 4px;border-radius:4px}.breadcrumb-link[_ngcontent-%COMP%]:hover{color:var(--primary-color, #3b82f6);text-decoration:underline}.breadcrumb-text[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;color:var(--text-primary, #111827);font-weight:500}.breadcrumb-separator[_ngcontent-%COMP%]{font-size:10px;color:var(--text-tertiary, #9ca3af);margin:0 2px}.page-header-main[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;gap:24px}.page-header-left[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:16px;flex:1;min-width:0}.page-header-back-button[_ngcontent-%COMP%]{flex-shrink:0;margin-top:4px}.page-header-title-section[_ngcontent-%COMP%]{flex:1;min-width:0}.page-header-title-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-bottom:0}.page-header-icon[_ngcontent-%COMP%]{font-size:1.5rem;color:var(--primary-color, #3b82f6);flex-shrink:0}.page-header-title[_ngcontent-%COMP%]{margin:0;font-size:1.875rem;font-weight:700;color:var(--text-primary, #111827);line-height:1.25}.page-header-subtitle[_ngcontent-%COMP%]{margin:0;font-size:1rem;color:var(--text-secondary, #6b7280);line-height:1.5}.page-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}.page-header-loading-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:#fffc;z-index:10;backdrop-filter:blur(2px)}.page-header-loading-overlay[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%]{font-size:2rem;color:var(--primary-color, #3b82f6)}@media (max-width: 767px){.page-header-main[_ngcontent-%COMP%]{flex-direction:column;gap:16px}.page-header-left[_ngcontent-%COMP%]{flex-direction:column;gap:8px}.page-header-actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-start}}"], changeDetection: 0 });
  }
  return t;
})();
export { te as a };
