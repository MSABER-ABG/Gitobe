import { I as f, f as o, la as a } from "./chunk-PUA2KXK5.js";
var l = class s {
  refreshSource = new o();
  requestRefresh(r, t) {
    let e = this.buildRefreshRefs(r, t);
    e.length !== 0 && e.forEach((n) => this.refreshSource.next(n));
  }
  onMenuRefresh(r) {
    let t = new Set((Array.isArray(r) ? r : [r]).map((e) => this.normalizeRef(e)).filter((e) => !!e));
    return this.refreshSource.asObservable().pipe(f((e) => t.has(e)));
  }
  normalizeRef(r) {
    return (r ?? "").trim();
  }
  buildRefreshRefs(r, t) {
    let e = /* @__PURE__ */ new Set(), n = this.normalizeRef(r);
    return n && e.add(n), this.routeToRefs(t).forEach((i) => e.add(i)), [...e];
  }
  routeToRefs(r) {
    let t = (r ?? "").split("?")[0].split("#")[0].replace(/^\/+/, "").replace(/\/+$/, "");
    if (!t) return [];
    let e = t.startsWith("main/") ? t.slice(5) : t, n = /* @__PURE__ */ new Set();
    e && n.add(e);
    let i = e.split("/")[0];
    return i && n.add(i), [...n].filter(Boolean);
  }
  static \u0275fac = function(t) {
    return new (t || s)();
  };
  static \u0275prov = a({ token: s, factory: s.\u0275fac, providedIn: "root" });
};
export { l as a };
