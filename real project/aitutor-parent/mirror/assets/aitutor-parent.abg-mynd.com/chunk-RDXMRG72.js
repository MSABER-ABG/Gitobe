import {
  CommonModule,
  Component,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  setClassMetadata,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-SQ427LGM.js";

// node_modules/@ace/ace/fesm2022/ace-ace-sla-navigation.component-CQ8LExqf.mjs
var SlaNavigationComponent = class _SlaNavigationComponent {
  static \u0275fac = function SlaNavigationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SlaNavigationComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _SlaNavigationComponent,
    selectors: [["app-sla-navigation"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 8,
    vars: 0,
    consts: [[1, "sla-nav-container", "mb-4"], [1, "sla-nav"], ["routerLink", "/main/sla/instances", "routerLinkActive", "active", 1, "nav-item"], [1, "pi", "pi-list", "me-2"], ["routerLink", "/main/sla/config/sla-definitions", "routerLinkActive", "active", 1, "nav-item"], [1, "pi", "pi-cog", "me-2"]],
    template: function SlaNavigationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1)(2, "a", 2);
        \u0275\u0275element(3, "i", 3);
        \u0275\u0275text(4, "SLA Instances ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "a", 4);
        \u0275\u0275element(6, "i", 5);
        \u0275\u0275text(7, "SLA Definitions ");
        \u0275\u0275elementEnd()()();
      }
    },
    dependencies: [CommonModule, RouterModule, RouterLink, RouterLinkActive],
    styles: [".sla-nav-container[_ngcontent-%COMP%]{background:#f1f5f9;border-radius:12px;padding:6px;margin-bottom:2rem;border:1px solid #e2e8f0}.sla-nav[_ngcontent-%COMP%]{display:flex;width:100%;gap:6px}.nav-item[_ngcontent-%COMP%]{flex:1;display:flex;align-items:center;justify-content:center;padding:12px 24px;color:#64748b;text-decoration:none;font-weight:600;font-size:.95rem;border-radius:8px;transition:all .4s cubic-bezier(.4,0,.2,1);border:1px solid transparent}.nav-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:1.1rem;transition:transform .3s ease}.nav-item[_ngcontent-%COMP%]:hover{color:#334155;background:#ffffff80}.nav-item[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{transform:translateY(-1px)}.nav-item.active[_ngcontent-%COMP%]{background:#fff;color:#2563eb;box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f;border:1px solid #e2e8f0}.nav-item.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:#2563eb}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SlaNavigationComponent, [{
    type: Component,
    args: [{
      selector: "app-sla-navigation",
      standalone: true,
      imports: [CommonModule, RouterModule],
      template: `
    <div class="sla-nav-container mb-4">
      <nav class="sla-nav">
        <a routerLink="/main/sla/instances" routerLinkActive="active" class="nav-item">
          <i class="pi pi-list me-2"></i>SLA Instances  
        </a>
        <a routerLink="/main/sla/config/sla-definitions" routerLinkActive="active" class="nav-item">
          <i class="pi pi-cog me-2"></i>SLA Definitions
        </a>
      </nav>  
    </div>
  `,
      styles: [".sla-nav-container{background:#f1f5f9;border-radius:12px;padding:6px;margin-bottom:2rem;border:1px solid #e2e8f0}.sla-nav{display:flex;width:100%;gap:6px}.nav-item{flex:1;display:flex;align-items:center;justify-content:center;padding:12px 24px;color:#64748b;text-decoration:none;font-weight:600;font-size:.95rem;border-radius:8px;transition:all .4s cubic-bezier(.4,0,.2,1);border:1px solid transparent}.nav-item i{font-size:1.1rem;transition:transform .3s ease}.nav-item:hover{color:#334155;background:#ffffff80}.nav-item:hover i{transform:translateY(-1px)}.nav-item.active{background:#fff;color:#2563eb;box-shadow:0 4px 6px -1px #0000001a,0 2px 4px -1px #0000000f;border:1px solid #e2e8f0}.nav-item.active i{color:#2563eb}\n"]
    }]
  }], null, null);
})();

export {
  SlaNavigationComponent
};
//# sourceMappingURL=chunk-RDXMRG72.js.map
