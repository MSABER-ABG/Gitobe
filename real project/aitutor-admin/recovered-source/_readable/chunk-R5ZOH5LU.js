import { la as c } from "./chunk-PUA2KXK5.js";
import { a as r, b as a } from "./chunk-UD2GZIDF.js";
var o = "auth-token", n = "auth-refreshtoken", i = "auth-user", g = class t {
  signOut() {
    window.sessionStorage.clear();
  }
  saveToken(e) {
    window.sessionStorage.removeItem(o), window.sessionStorage.setItem(o, e);
    let s = this.getUser();
    s.id && this.saveUser(a(r({}, s), { accessToken: e }));
  }
  getToken() {
    return window.sessionStorage.getItem(o);
  }
  saveRefreshToken(e) {
    window.sessionStorage.removeItem(n), window.sessionStorage.setItem(n, e);
  }
  getRefreshToken() {
    return window.sessionStorage.getItem(n);
  }
  saveUser(e) {
    window.sessionStorage.removeItem(i), window.sessionStorage.setItem(i, JSON.stringify(e));
  }
  getUser() {
    let e = window.sessionStorage.getItem(i);
    return e ? JSON.parse(e) : {};
  }
  static \u0275fac = function(s) {
    return new (s || t)();
  };
  static \u0275prov = c({ token: t, factory: t.\u0275fac, providedIn: "root" });
};
export { g as a };
