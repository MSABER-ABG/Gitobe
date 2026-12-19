import { kb as v, nb as M } from "./chunk-5S4GQOVQ.js";
import { i as h, l as c } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as m, Rd as p, Zb as s, _b as g, ma as r, qb as d, rb as n, va as u, wa as a, wc as l, xc as f } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var y = (() => {
  class e {
    authService;
    commonService;
    router;
    statusMessage = "Signing you out...";
    constructor(o, t, i) {
      this.authService = o, this.commonService = t, this.router = i;
    }
    ngOnInit() {
      this.authService.logout().subscribe({ next: () => this.finalizeLogout(), error: () => this.finalizeLogout() });
    }
    finalizeLogout() {
      sessionStorage.clear(), localStorage.removeItem("accessToken"), this.commonService.clearCookieOnLogout(), this.statusMessage = "Signed out. Redirecting to login...", setTimeout(() => this.navigateToFirstMatch(["/login", "/auth/login"]), 300);
    }
    navigateToFirstMatch(o) {
      let [t, ...i] = o;
      t && this.router.navigateByUrl(t).catch(() => this.navigateToFirstMatch(i));
    }
    static \u0275fac = function(t) {
      return new (t || e)(n(v), n(M), n(h));
    };
    static \u0275cmp = u({ type: e, selectors: [["app-logout"]], decls: 5, vars: 1, consts: [[1, "logout-page"], [1, "logout-card"], ["role", "status", "aria-hidden", "true", 1, "spinner-border", "text-primary"]], template: function(t, i) {
      t & 1 && (s(0, "div", 0)(1, "div", 1), m(2, "div", 2), s(3, "h4"), l(4), g()()()), t & 2 && (d(4), f(i.statusMessage));
    }, styles: [".logout-page[_ngcontent-%COMP%]{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f5f7fb;padding:1rem}.logout-card[_ngcontent-%COMP%]{min-width:320px;max-width:520px;background:#fff;border:1px solid #e6eaf2;border-radius:12px;padding:1.25rem 1.5rem;display:flex;align-items:center;gap:.8rem}.logout-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:500;color:#3e556e}"] });
  }
  return e;
})(), S = [{ path: "", component: y }], x = (() => {
  class e {
    static \u0275fac = function(t) {
      return new (t || e)();
    };
    static \u0275mod = a({ type: e });
    static \u0275inj = r({ imports: [c.forChild(S), c] });
  }
  return e;
})(), w = (() => {
  class e {
    static \u0275fac = function(t) {
      return new (t || e)();
    };
    static \u0275mod = a({ type: e });
    static \u0275inj = r({ imports: [p, x] });
  }
  return e;
})();
export { w as LogoutModule };
