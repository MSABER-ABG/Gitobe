import { h as u, l as i } from "./chunk-TUP6XBKB.js";
import { $b as p, Rd as c, ma as t, va as s, wa as n } from "./chunk-PUA2KXK5.js";
import "./chunk-UD2GZIDF.js";
var r = class e {
  static \u0275fac = function(o) {
    return new (o || e)();
  };
  static \u0275cmp = s({ type: e, selectors: [["app-course-management"]], decls: 1, vars: 0, template: function(o, C) {
    o & 1 && p(0, "router-outlet");
  }, dependencies: [u], encapsulation: 2 });
};
var d = [{ path: "", component: r, children: [{ path: "", redirectTo: "courses", pathMatch: "full" }, { path: "courses", loadComponent: () => import("./chunk-IREOMQYQ.js").then((e4) => e4.CoursesComponent) }, { path: "courses/:id", loadComponent: () => import("./chunk-GR7K3KHU.js").then((e4) => e4.CourseDetailEditComponent) }] }], m = class e2 {
  static \u0275fac = function(o) {
    return new (o || e2)();
  };
  static \u0275mod = n({ type: e2 });
  static \u0275inj = t({ imports: [i.forChild(d), i] });
};
var l = class e3 {
  static \u0275fac = function(o) {
    return new (o || e3)();
  };
  static \u0275mod = n({ type: e3 });
  static \u0275inj = t({ imports: [c, m] });
};
export { l as CourseManagementModule };
