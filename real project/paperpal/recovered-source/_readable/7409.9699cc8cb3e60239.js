"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[7409], { 7409: (e, t, n) => {
  n.r(t), n.d(t, { ForceSignin: () => p });
  var o = n(80263), a = n(26204), i = n(57148), s = n(58793), c = n(9995), l = n(48883), r = n(53239), h = n(23640);
  function d(e2, t2) {
    let n2 = e2.includes("?") ? "&" : "?";
    return "".concat(e2).concat(n2, "referral=").concat(encodeURIComponent(t2));
  }
  let p = (e2) => {
    let [t2, n2] = (0, r.useState)(true), { authState: p2 } = (0, l.Z)(), m = (0, c.useRouter)(), u = (e3) => ["/login", "/sign-up"].some((t3) => e3.startsWith(t3)), g = (0, a.e)(), f = (e3) => e3.startsWith("/extension-sso-callback"), w = (e3) => e3.startsWith("/integrations/callback"), U = (e3) => e3.startsWith("/extensions/browser-extension-install") || e3.startsWith("/extensions/browser-extension-uninstall");
    return (0, r.useEffect)(() => {
      var e3;
      if (f(m.pathname) || U(m.pathname) || w(m.pathname)) return void n2(false);
      let t3 = (0, i.z)((0, s.d)("redirectTo"), "/"), o2 = window.location.hash;
      if ("logged in" === p2.name && u(m.pathname)) m.push(t3 + o2);
      else if ("api service not available" !== p2.name || (null == (e3 = p2.error) ? void 0 : e3.isUnauthorized) || u(m.pathname)) if ("logged out" === p2.name) if (u(m.pathname)) if (g) n2(false);
      else {
        let e4 = "/login" === m.pathname ? "login" : "signup", t4 = new URL(window.location.href);
        window.location.href = "".concat("https://sso.editage.com", "/").concat(e4, "?continue=").concat(t4);
      }
      else if (g) {
        if ("/p/[requestId]" !== m.asPath) {
          let e4 = "/" === m.asPath || "/user-profile" === m.asPath ? "" : "?redirectTo=".concat(encodeURIComponent(m.asPath));
          m.push("/login".concat(e4));
        }
      } else {
        let e4 = document.referrer || window.location.href, t4 = "";
        if (/* @__PURE__ */ ((e5, t5) => ("word-addin" === e5 || "website" === e5) && "paperpal" === t5)((0, s.d)("utm_medium"), (0, s.d)("utm_source"))) {
          let n3 = encodeURIComponent(m.asPath), o3 = encodeURIComponent(d("https://".concat(window.location.host, "/login?redirectTo=").concat(n3), e4));
          t4 = "".concat("https://sso.editage.com", "/login?continue=").concat(o3);
        } else if ("/" === m.asPath || "/user-profile" === m.asPath) t4 = "".concat("https://sso.editage.com", "/login?continue=").concat(encodeURIComponent(d("https://".concat(window.location.host, "/login"), e4)));
        else {
          let n3 = encodeURIComponent(m.asPath), o3 = encodeURIComponent(d("https://".concat(window.location.host, "/login?redirectTo=").concat(n3), e4));
          t4 = "".concat("https://sso.editage.com", "/login?continue=").concat(o3);
        }
        "/p/[requestId]" !== m.asPath && (window.location.href = t4);
      }
      else "checking if logged in" !== p2.name && n2(false);
      else m.push("/login"), n2(false);
    }, [p2.name, m]), !t2 && ("logged in" === p2.name || u(m.pathname) || f(m.pathname) || U(m.pathname) || w(m.pathname)) ? (0, o.jsx)(o.Fragment, { children: e2.children }) : (0, o.jsx)(o.Fragment, { children: (0, o.jsx)(h.U, {}) });
  };
} }]);
