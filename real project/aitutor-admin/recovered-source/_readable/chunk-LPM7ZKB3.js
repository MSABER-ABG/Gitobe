import { b as n } from "./chunk-7WX5TWQS.js";
import { i } from "./chunk-TUP6XBKB.js";
import { la as o, qa as a } from "./chunk-PUA2KXK5.js";
var s = class e {
  constructor(r, t) {
    this.systemFeaturesStore = r;
    this.router = t;
  }
  canActivate(r) {
    let t = r.data.platformFeature;
    return this.systemFeaturesStore.isEnabled(t) ? true : (this.router.navigate(["/main/landing-page"]), false);
  }
  static \u0275fac = function(t) {
    return new (t || e)(a(n), a(i));
  };
  static \u0275prov = o({ token: e, factory: e.\u0275fac, providedIn: "root" });
};
export { s as a };
