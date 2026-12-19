import {
  AuthService,
  CommonModule,
  CommonService$1,
  Component,
  NgModule,
  Router,
  RouterModule,
  setClassMetadata,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-logout.module-CM1FQD20.mjs
var LogoutComponent = class _LogoutComponent {
  authService;
  commonService;
  router;
  statusMessage = "Signing you out...";
  constructor(authService, commonService, router) {
    this.authService = authService;
    this.commonService = commonService;
    this.router = router;
  }
  ngOnInit() {
    this.authService.logout().subscribe({
      next: () => this.finalizeLogout(),
      error: () => this.finalizeLogout()
    });
  }
  finalizeLogout() {
    sessionStorage.clear();
    localStorage.removeItem("accessToken");
    this.commonService.clearCookieOnLogout();
    this.statusMessage = "Signed out. Redirecting to login...";
    setTimeout(() => this.navigateToFirstMatch(["/login", "/auth/login"]), 300);
  }
  navigateToFirstMatch(urls) {
    const [next, ...rest] = urls;
    if (!next) return;
    this.router.navigateByUrl(next).catch(() => this.navigateToFirstMatch(rest));
  }
  static \u0275fac = function LogoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LogoutComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(CommonService$1), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _LogoutComponent,
    selectors: [["app-logout"]],
    decls: 5,
    vars: 1,
    consts: [[1, "logout-page"], [1, "logout-card"], ["role", "status", "aria-hidden", "true", 1, "spinner-border", "text-primary"]],
    template: function LogoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "div", 2);
        \u0275\u0275elementStart(3, "h4");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.statusMessage);
      }
    },
    styles: [".logout-page[_ngcontent-%COMP%]{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f5f7fb;padding:1rem}.logout-card[_ngcontent-%COMP%]{min-width:320px;max-width:520px;background:#fff;border:1px solid #e6eaf2;border-radius:12px;padding:1.25rem 1.5rem;display:flex;align-items:center;gap:.8rem}.logout-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:500;color:#3e556e}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LogoutComponent, [{
    type: Component,
    args: [{
      selector: "app-logout",
      template: '<div class="logout-page">\r\n  <div class="logout-card">\r\n    <div class="spinner-border text-primary" role="status" aria-hidden="true"></div>\r\n    <h4>{{ statusMessage }}</h4>\r\n  </div>\r\n</div>\r\n\r\n',
      styles: [".logout-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f5f7fb;padding:1rem}.logout-card{min-width:320px;max-width:520px;background:#fff;border:1px solid #e6eaf2;border-radius:12px;padding:1.25rem 1.5rem;display:flex;align-items:center;gap:.8rem}.logout-card h4{margin:0;font-size:1rem;font-weight:500;color:#3e556e}\n"]
    }]
  }], () => [{
    type: AuthService
  }, {
    type: CommonService$1
  }, {
    type: Router
  }], null);
})();
var routes = [{
  path: "",
  component: LogoutComponent
}];
var LogoutRoutingModule = class _LogoutRoutingModule {
  static \u0275fac = function LogoutRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LogoutRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _LogoutRoutingModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [RouterModule.forChild(routes), RouterModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LogoutRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();
var LogoutModule = class _LogoutModule {
  static \u0275fac = function LogoutModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LogoutModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _LogoutModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [CommonModule, LogoutRoutingModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LogoutModule, [{
    type: NgModule,
    args: [{
      declarations: [LogoutComponent],
      imports: [CommonModule, LogoutRoutingModule],
      exports: [LogoutComponent]
    }]
  }], null, null);
})();
export {
  LogoutModule
};
//# sourceMappingURL=chunk-PZYNNL4M.js.map
