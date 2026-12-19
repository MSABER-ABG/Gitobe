import { c as y, g as L } from "./utils.B3KshGJL.js";
function Q(e, i) {
  for (var a = 0; a < i.length; a++) {
    const o = i[a];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const n in o) if (n !== "default" && !(n in e)) {
        const c = Object.getOwnPropertyDescriptor(o, n);
        c && Object.defineProperty(e, n, c.get ? c : { enumerable: true, get: () => o[n] });
      }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
var p = {}, _ = {};
Object.defineProperty(_, "__esModule", { value: true });
_.regionAPIs = void 0;
_.regionAPIs = /* @__PURE__ */ new Map([["us", "https://api-iam.intercom.io"], ["eu", "https://api-iam.eu.intercom.io"], ["ap", "https://api-iam.au.intercom.io"]]);
var w = {}, z = y && y.__awaiter || function(e, i, a, o) {
  function n(c) {
    return c instanceof a ? c : new a(function(d) {
      d(c);
    });
  }
  return new (a || (a = Promise))(function(c, d) {
    function S(r) {
      try {
        h(o.next(r));
      } catch (f) {
        d(f);
      }
    }
    function b(r) {
      try {
        h(o.throw(r));
      } catch (f) {
        d(f);
      }
    }
    function h(r) {
      r.done ? c(r.value) : n(r.value).then(S, b);
    }
    h((o = o.apply(e, i || [])).next());
  });
};
Object.defineProperty(w, "__esModule", { value: true });
w.ref = w.init = void 0;
const I = "_intercom_npm_loader", g = function() {
  g.loaderQueue(arguments);
};
g.q = [];
g.loaderQueue = function(e) {
  g.q.push(e);
};
const v = function() {
  var e, i, a = document;
  if (!a.getElementById(I)) {
    var o = a.createElement("script");
    o.type = "text/javascript", o.async = true, o.id = I, o.src = "https://widget.intercom.io/widget/" + ((e = window.intercomSettings) === null || e === void 0 ? void 0 : e.app_id);
    var n = a.getElementsByTagName("script")[0];
    (i = n.parentNode) === null || i === void 0 || i.insertBefore(o, n);
  }
}, O = () => document.readyState === "complete" || document.readyState === "interactive", F = () => z(void 0, void 0, void 0, function* () {
  var e = window, i = e.Intercom;
  e.intercomSettings && (e.intercomSettings.installation_type = "npm-package"), typeof i == "function" ? (i("reattach_activator"), i("update", e.intercomSettings)) : (e.Intercom = g, O() ? v() : (document.addEventListener("readystatechange", function() {
    O() && v();
  }), e.attachEvent ? e.attachEvent("onload", v) : e.addEventListener("load", v, false)));
});
w.init = F;
w.ref = void 0;
(function(e) {
  var i = y && y.__rest || function(t, u) {
    var m = {};
    for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && u.indexOf(s) < 0 && (m[s] = t[s]);
    if (t != null && typeof Object.getOwnPropertySymbols == "function") for (var l = 0, s = Object.getOwnPropertySymbols(t); l < s.length; l++) u.indexOf(s[l]) < 0 && Object.prototype.propertyIsEnumerable.call(t, s[l]) && (m[s[l]] = t[s[l]]);
    return m;
  };
  Object.defineProperty(e, "__esModule", { value: true }), e.onUserEmailSupplied = e.showConversation = e.showTicket = e.startChecklist = e.startSurvey = e.showNews = e.showArticle = e.startTour = e.getVisitorId = e.trackEvent = e.onUnreadCountChange = e.onShow = e.onHide = e.showNewMessage = e.showMessages = e.showSpace = e.show = e.hide = e.update = e.shutdown = e.boot = e.Intercom = void 0;
  const a = _, o = w, n = (t, ...u) => {
    typeof window !== void 0 && window.Intercom ? window.Intercom(t, ...u) : console.warn("Please ensure Intercom is setup and running on client-side!");
  }, c = (t) => {
    if (typeof t != "object") {
      console.warn("Intercom initialiser called with invalid parameters.");
      return;
    }
    const { region: u = "us" } = t, m = i(t, ["region"]);
    typeof window < "u" && !o.ref && (window.intercomSettings = Object.assign(Object.assign({}, m), { api_base: a.regionAPIs.get(u) }), (0, o.init)());
  };
  e.Intercom = c, e.default = e.Intercom;
  const d = (t) => n("boot", t);
  e.boot = d;
  const S = () => n("shutdown");
  e.shutdown = S;
  const b = (t) => n("update", t);
  e.update = b;
  const h = () => n("hide");
  e.hide = h;
  const r = () => n("show");
  e.show = r;
  const f = (t) => n("showSpace", t);
  e.showSpace = f;
  const E = () => n("showMessages");
  e.showMessages = E;
  const j = (t) => n("showNewMessage", t);
  e.showNewMessage = j;
  const C = (t) => n("onHide", t);
  e.onHide = C;
  const M = (t) => n("onShow", t);
  e.onShow = M;
  const k = (t) => n("onUnreadCountChange", t);
  e.onUnreadCountChange = k;
  const P = (...t) => n("trackEvent", ...t);
  e.trackEvent = P;
  const N = () => n("getVisitorId");
  e.getVisitorId = N;
  const T = (t) => n("startTour", t);
  e.startTour = T;
  const A = (t) => n("showArticle", t);
  e.showArticle = A;
  const U = (t) => n("showNews", t);
  e.showNews = U;
  const H = (t) => n("startSurvey", t);
  e.startSurvey = H;
  const V = (t) => n("startChecklist", t);
  e.startChecklist = V;
  const q = (t) => n("showTicket", t);
  e.showTicket = q;
  const B = (t) => n("showConversation", t);
  e.showConversation = B;
  const D = (t) => n("onUserEmailSupplied", t);
  e.onUserEmailSupplied = D;
})(p);
const G = L(p), W = Q({ __proto__: null, default: G }, [p]);
export { W as i };
