import { a as e } from "./chunk-PTT3WOP2.js";
import { ae as n, la as p, qa as a, x as o } from "./chunk-PUA2KXK5.js";
var s = class i {
  constructor(t) {
    this.http = t;
  }
  endpoints = e.faqSubject;
  getActive() {
    return this.http.get(`${e.baseUrl}${this.endpoints.active}`).pipe(o((t) => t.data));
  }
  getById(t) {
    return this.http.get(`${e.baseUrl}${this.endpoints.base}/${t}`).pipe(o((r) => r.data));
  }
  static \u0275fac = function(r) {
    return new (r || i)(a(n));
  };
  static \u0275prov = p({ token: i, factory: i.\u0275fac, providedIn: "root" });
};
export { s as a };
