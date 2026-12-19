import { a as r } from "./chunk-PTT3WOP2.js";
import { Yd as l, ae as b, la as p, qa as o, x as i } from "./chunk-PUA2KXK5.js";
var h = class a {
  constructor(t) {
    this.http = t;
  }
  endpoints = r.faq;
  getAll() {
    return this.http.get(`${r.baseUrl}${this.endpoints.all}`).pipe(i((t) => t.data));
  }
  getById(t) {
    return this.http.get(`${r.baseUrl}${this.endpoints.base}/${t}`).pipe(i((e) => e.data));
  }
  create(t) {
    return this.http.post(`${r.baseUrl}${this.endpoints.save}`, t);
  }
  update(t, e) {
    return this.http.put(`${r.baseUrl}${this.endpoints.update}/${t}`, e);
  }
  delete(t) {
    return this.http.delete(`${r.baseUrl}${this.endpoints.delete}/${t}`);
  }
  search(t, e, n, u = "en", m = 20) {
    let s = new l().set("q", t).set("lang", u).set("limit", String(m));
    return e && (s = s.set("category", e)), n && (s = s.set("subject", n)), this.http.get(`${r.baseUrl}${this.endpoints.search}`, { params: s }).pipe(i((c) => c.data));
  }
  static \u0275fac = function(e) {
    return new (e || a)(o(b));
  };
  static \u0275prov = p({ token: a, factory: a.\u0275fac, providedIn: "root" });
};
export { h as a };
