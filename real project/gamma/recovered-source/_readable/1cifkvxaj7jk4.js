;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9707efa1-da28-d564-25e4-ca30e862ca8d");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 910560, (e, t, n) => {
  "trimStart" in String.prototype || (String.prototype.trimStart = String.prototype.trimLeft), "trimEnd" in String.prototype || (String.prototype.trimEnd = String.prototype.trimRight), "description" in Symbol.prototype || Object.defineProperty(Symbol.prototype, "description", { configurable: true, get: function() {
    var e2 = /\((.*)\)/.exec(this.toString());
    return e2 ? e2[1] : void 0;
  } }), Array.prototype.flat || (Array.prototype.flat = function(e2, t2) {
    return t2 = this.concat.apply([], this), e2 > 1 && t2.some(Array.isArray) ? t2.flat(e2 - 1) : t2;
  }, Array.prototype.flatMap = function(e2, t2) {
    return this.map(e2, t2).flat();
  }), Promise.prototype.finally || (Promise.prototype.finally = function(e2) {
    if ("function" != typeof e2) return this.then(e2, e2);
    var t2 = this.constructor || Promise;
    return this.then(function(n2) {
      return t2.resolve(e2()).then(function() {
        return n2;
      });
    }, function(n2) {
      return t2.resolve(e2()).then(function() {
        throw n2;
      });
    });
  }), Object.fromEntries || (Object.fromEntries = function(e2) {
    return Array.from(e2).reduce(function(e3, t2) {
      return e3[t2[0]] = t2[1], e3;
    }, {});
  }), Array.prototype.at || (Array.prototype.at = function(e2) {
    var t2 = Math.trunc(e2) || 0;
    if (t2 < 0 && (t2 += this.length), !(t2 < 0 || t2 >= this.length)) return this[t2];
  }), Object.hasOwn || (Object.hasOwn = function(e2, t2) {
    if (null == e2) throw TypeError("Cannot convert undefined or null to object");
    return Object.prototype.hasOwnProperty.call(Object(e2), t2);
  }), "canParse" in URL || (URL.canParse = function(e2, t2) {
    try {
      return new URL(e2, t2), true;
    } catch (e3) {
      return false;
    }
  });
}, 820011, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { default: function() {
    return o;
  }, isEqualNode: function() {
    return l;
  } };
  for (var a in r) Object.defineProperty(n, a, { enumerable: true, get: r[a] });
  let i = e.r(626016);
  function l(e2, t2) {
    if (e2 instanceof HTMLElement && t2 instanceof HTMLElement) {
      let n2 = t2.getAttribute("nonce");
      if (n2 && !e2.getAttribute("nonce")) {
        let r2 = t2.cloneNode(true);
        return r2.setAttribute("nonce", ""), r2.nonce = n2, n2 === e2.nonce && e2.isEqualNode(r2);
      }
    }
    return e2.isEqualNode(t2);
  }
  function o() {
    return { mountedInstances: /* @__PURE__ */ new Set(), updateHead: (e2) => {
      let t2 = {};
      e2.forEach((e3) => {
        if ("link" === e3.type && e3.props["data-optimized-fonts"]) if (document.querySelector(`style[data-href="${e3.props["data-href"]}"]`)) return;
        else e3.props.href = e3.props["data-href"], e3.props["data-href"] = void 0;
        let n3 = t2[e3.type] || [];
        n3.push(e3), t2[e3.type] = n3;
      });
      let n2 = t2.title ? t2.title[0] : null, r2 = "";
      if (n2) {
        let { children: e3 } = n2.props;
        r2 = "string" == typeof e3 ? e3 : Array.isArray(e3) ? e3.join("") : "";
      }
      r2 !== document.title && (document.title = r2), ["meta", "base", "link", "style", "script"].forEach((e3) => {
        !(function(e4, t3) {
          let n3 = document.querySelector("head");
          if (!n3) return;
          let r3 = new Set(n3.querySelectorAll(`${e4}[data-next-head]`));
          if ("meta" === e4) {
            let e5 = n3.querySelector("meta[charset]");
            null !== e5 && r3.add(e5);
          }
          let a2 = [];
          for (let e5 = 0; e5 < t3.length; e5++) {
            let n4 = (function({ type: e6, props: t4 }) {
              let n5 = document.createElement(e6);
              (0, i.setAttributesFromProps)(n5, t4);
              let { children: r4, dangerouslySetInnerHTML: a3 } = t4;
              return a3 ? n5.innerHTML = a3.__html || "" : r4 && (n5.textContent = "string" == typeof r4 ? r4 : Array.isArray(r4) ? r4.join("") : ""), n5;
            })(t3[e5]);
            n4.setAttribute("data-next-head", "");
            let o2 = true;
            for (let e6 of r3) if (l(e6, n4)) {
              r3.delete(e6), o2 = false;
              break;
            }
            o2 && a2.push(n4);
          }
          for (let e5 of r3) e5.parentNode?.removeChild(e5);
          for (let e5 of a2) "meta" === e5.tagName.toLowerCase() && null !== e5.getAttribute("charset") && n3.prepend(e5), n3.appendChild(e5);
        })(e3, t2[e3] || []);
      });
    } };
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 723788, (e, t, n) => {
  "use strict";
  let r, a, i, l, o, s, u, c, f, d, p, h;
  Object.defineProperty(n, "__esModule", { value: true });
  var m = { emitter: function() {
    return B;
  }, hydrate: function() {
    return ed;
  }, initialize: function() {
    return q;
  }, router: function() {
    return r;
  }, version: function() {
    return U;
  } };
  for (var g in m) Object.defineProperty(n, g, { enumerable: true, get: m[g] });
  let v = e.r(731640), y = e.r(391398);
  e.r(910560);
  let b = v._(e.r(191788)), _ = v._(e.r(681912)), S = e.r(713584), w = v._(e.r(547194)), E = e.r(425479), k = e.r(101280), T = e.r(478690), x = e.r(398928), P = e.r(889129), C = e.r(528035), N = v._(e.r(820011)), R = v._(e.r(687020)), A = e.r(145117), O = e.r(926990), L = e.r(653910), I = e.r(813521), D = e.r(544691), M = e.r(668186), z = e.r(701085), F = e.r(818126), $ = e.r(396773), j = e.r(945290);
  e.r(339651), e.r(68934);
  let U = "16.4.5", B = (0, w.default)(), H = false;
  class W extends b.default.Component {
    componentDidCatch(e2, t2) {
      this.props.fn(e2, t2);
    }
    componentDidMount() {
      this.scrollToHash(), r.isSsr && (a.isFallback || a.nextExport && ((0, T.isDynamicRoute)(r.pathname) || location.search || 1) || a.props && a.props.__N_SSG && (location.search || 1)) && r.replace(r.pathname + "?" + String((0, x.assign)((0, x.urlQueryToSearchParams)(r.query), new URLSearchParams(location.search))), i, { _h: 1, shallow: !a.isFallback && !H }).catch((e2) => {
        if (!e2.cancelled) throw e2;
      });
    }
    componentDidUpdate() {
      this.scrollToHash();
    }
    scrollToHash() {
      let { hash: e2 } = location;
      if (!(e2 = e2 && e2.substring(1))) return;
      let t2 = document.getElementById(e2);
      t2 && setTimeout(() => t2.scrollIntoView(), 0);
    }
    render() {
      return this.props.children;
    }
  }
  async function q(t2 = {}) {
    a = JSON.parse(document.getElementById("__NEXT_DATA__").textContent), window.__NEXT_DATA__ = a, h = a.defaultLocale;
    let n2 = a.assetPrefix || "";
    if (self.__next_set_public_path__(`${n2}/_next/`), i = (0, P.getURL)(), (0, M.hasBasePath)(i) && (i = (0, D.removeBasePath)(i)), a.scriptLoader) {
      let { initScriptLoader: t3 } = e.r(161457);
      t3(a.scriptLoader);
    }
    l = new R.default(a.buildId, n2);
    let u2 = ([e2, t3]) => l.routeLoader.onEntrypoint(e2, t3);
    return window.__NEXT_P && window.__NEXT_P.map((e2) => setTimeout(() => u2(e2), 0)), window.__NEXT_P = [], window.__NEXT_P.push = u2, (s = (0, N.default)()).getIsSsr = () => r.isSsr, o = document.getElementById("__next"), { assetPrefix: n2 };
  }
  function V(e2, t2) {
    return (0, y.jsx)(e2, { ...t2 });
  }
  function Q({ children: e2 }) {
    let t2 = b.default.useMemo(() => (0, F.adaptForAppRouterInstance)(r), []);
    return (0, y.jsx)(W, { fn: (e3) => X({ App: f, err: e3 }).catch((e4) => console.error("Error rendering page: ", e4)), children: (0, y.jsx)(z.AppRouterContext.Provider, { value: t2, children: (0, y.jsx)($.SearchParamsContext.Provider, { value: (0, F.adaptForSearchParams)(r), children: (0, y.jsx)(F.PathnameContextProviderAdapter, { router: r, isAutoExport: self.__NEXT_DATA__.autoExport ?? false, children: (0, y.jsx)($.PathParamsContext.Provider, { value: (0, F.adaptForPathParams)(r), children: (0, y.jsx)(E.RouterContext.Provider, { value: (0, O.makePublicRouterInstance)(r), children: (0, y.jsx)(S.HeadManagerContext.Provider, { value: s, children: (0, y.jsx)(I.ImageConfigContext.Provider, { value: { deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], imageSizes: [32, 48, 64, 96, 128, 256, 384], qualities: [75], path: "/_next/image", loader: "default", dangerouslyAllowSVG: false, unoptimized: false }, children: e2 }) }) }) }) }) }) }) });
  }
  let G = (e2) => (t2) => {
    let n2 = { ...t2, Component: p, err: a.err, router: r };
    return (0, y.jsx)(Q, { children: V(e2, n2) });
  };
  function X(t2) {
    let { App: n2, err: o2 } = t2;
    return console.error(o2), console.error("A client-side exception has occurred, see here for more info: https://nextjs.org/docs/messages/client-side-exception-occurred"), l.loadPage("/_error").then(({ page: r2, styleSheets: a2 }) => u?.Component === r2 ? e.A(648761).then((r3) => e.A(828805).then((e2) => (t2.App = n2 = e2.default, r3))).then((e2) => ({ ErrorComponent: e2.default, styleSheets: [] })) : { ErrorComponent: r2, styleSheets: a2 }).then(({ ErrorComponent: e2, styleSheets: l2 }) => {
      let s2 = G(n2), u2 = { Component: e2, AppTree: s2, router: r, ctx: { err: o2, pathname: a.page, query: a.query, asPath: i, AppTree: s2 } };
      return Promise.resolve(t2.props?.err ? t2.props : (0, P.loadGetInitialProps)(n2, u2)).then((n3) => ec({ ...t2, err: o2, Component: e2, styleSheets: l2, props: n3 }));
    });
  }
  function K({ callback: e2 }) {
    return b.default.useLayoutEffect(() => e2(), [e2]), null;
  }
  let Y = "beforeRender", J = "afterRender", Z = "afterHydrate", ee = "routeChange", et = "Next.js-hydration", en = "Next.js-route-change-to-render", er = "Next.js-render", ea = null, ei = true;
  function el() {
    [Y, Z, J, ee].forEach((e2) => performance.clearMarks(e2));
  }
  function eo() {
    P.ST && (performance.mark(Z), performance.getEntriesByName(Y, "mark").length && (performance.measure("Next.js-before-hydration", "navigationStart", Y), performance.measure(et, Y, Z)), d && performance.getEntriesByName(et).forEach(d), el());
  }
  function es() {
    if (!P.ST) return;
    performance.mark(J);
    let e2 = performance.getEntriesByName(ee, "mark");
    e2.length && (performance.getEntriesByName(Y, "mark").length && (performance.measure(en, e2[0].name, Y), performance.measure(er, Y, J), d && (performance.getEntriesByName(er).forEach(d), performance.getEntriesByName(en).forEach(d))), el(), [en, er].forEach((e3) => performance.clearMeasures(e3)));
  }
  function eu({ callbacks: e2, children: t2 }) {
    return b.default.useLayoutEffect(() => e2.forEach((e3) => e3()), [e2]), t2;
  }
  function ec(e2) {
    var t2, n2;
    let a2, i2, { App: l2, Component: s2, props: f2, err: d2 } = e2, p2 = "initial" in e2 ? void 0 : e2.styleSheets;
    s2 = s2 || u.Component;
    let h2 = { ...f2 = f2 || u.props, Component: s2, err: d2, router: r };
    u = h2;
    let m2 = new Promise((e3, t3) => {
      c && c(), i2 = () => {
        c = null, e3();
      }, c = () => {
        c = null;
        let e4 = Error("Cancel rendering route");
        e4.cancelled = true, t3(e4);
      };
    });
    function g2() {
      i2();
    }
    !(function() {
      let e3;
      if (!p2) return;
      let t3 = new Set((e3 = document.querySelectorAll("style[data-n-href]"), [].slice.call(e3)).map((e4) => e4.getAttribute("data-n-href"))), n3 = document.querySelector("noscript[data-n-css]"), r2 = n3?.getAttribute("data-n-css");
      p2.forEach(({ href: e4, text: n4 }) => {
        if (!t3.has(e4)) {
          let t4 = document.createElement("style");
          t4.setAttribute("data-n-href", e4), t4.setAttribute("media", "x"), r2 && t4.setAttribute("nonce", r2), document.head.appendChild(t4), t4.appendChild(document.createTextNode(n4));
        }
      });
    })();
    let v2 = (0, y.jsxs)(y.Fragment, { children: [(0, y.jsx)(K, { callback: function() {
      if (e2.scroll) {
        let { x: t3, y: n3 } = e2.scroll;
        (0, k.disableSmoothScrollDuringRouteTransition)(() => {
          window.scrollTo(t3, n3);
        });
      }
    } }), (0, y.jsxs)(Q, { children: [V(l2, h2), (0, y.jsx)(C.Portal, { type: "next-route-announcer", children: (0, y.jsx)(A.RouteAnnouncer, {}) })] })] });
    return t2 = o, n2 = (e3) => (0, y.jsx)(eu, { callbacks: [e3, g2], children: v2 }), P.ST && performance.mark(Y), a2 = n2(ei ? eo : es), ea ? (0, b.default.startTransition)(() => {
      ea.render(a2);
    }) : (ea = _.default.hydrateRoot(t2, a2, { onRecoverableError: j.onRecoverableError }), ei = false), m2;
  }
  async function ef(e2) {
    if (e2.err && (void 0 === e2.Component || !e2.isHydratePass)) return void await X(e2);
    try {
      await ec(e2);
    } catch (n2) {
      let t2 = (0, L.getProperError)(n2);
      if (t2.cancelled) throw t2;
      await X({ ...e2, err: t2 });
    }
  }
  async function ed(e2) {
    let t2 = a.err;
    try {
      let e3 = await l.routeLoader.whenEntrypoint("/_app");
      if ("error" in e3) throw e3.error;
      let { component: t3, exports: n3 } = e3;
      f = t3, n3 && n3.reportWebVitals && (d = ({ id: e4, name: t4, startTime: r3, value: a2, duration: i2, entryType: l2, entries: o2, attribution: s2 }) => {
        let u2, c2 = `${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`;
        o2 && o2.length && (u2 = o2[0].startTime);
        let f2 = { id: e4 || c2, name: t4, startTime: r3 || u2, value: null == a2 ? i2 : a2, label: "mark" === l2 || "measure" === l2 ? "custom" : "web-vital" };
        s2 && (f2.attribution = s2), n3.reportWebVitals(f2);
      });
      let r2 = await l.routeLoader.whenEntrypoint(a.page);
      if ("error" in r2) throw r2.error;
      p = r2.component;
    } catch (e3) {
      t2 = (0, L.getProperError)(e3);
    }
    window.__NEXT_PRELOADREADY && await window.__NEXT_PRELOADREADY(a.dynamicIds), r = (0, O.createRouter)(a.page, a.query, i, { initialProps: a.props, pageLoader: l, App: f, Component: p, wrapApp: G, err: t2, isFallback: !!a.isFallback, subscription: (e3, t3, n3) => ef(Object.assign({}, e3, { App: t3, scroll: n3 })), locale: a.locale, locales: a.locales, defaultLocale: h, domainLocales: a.domainLocales, isPreview: a.isPreview }), H = await r._initialMatchesMiddlewarePromise;
    let n2 = { App: f, initial: true, Component: p, props: a.props, err: t2, isHydratePass: true };
    e2?.beforeRender && await e2.beforeRender(), ef(n2);
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 910783, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), e.r(983033), e.r(267398);
  let r = e.r(723788);
  window.next = { version: r.version, turbopack: true, get router() {
    return r.router;
  }, emitter: r.emitter }, self.__next_set_public_path__ = () => {
  }, self.__webpack_hash__ = "", (0, r.initialize)({}).then(() => (self.__turbopack_load_page_chunks__ = (t2, n2) => {
    Promise.all(n2.map((t3) => e.l(t3))).catch((e2) => console.error("failed to load chunks for page " + t2, e2));
  }, (0, r.hydrate)())).catch((e2) => {
    console.error("Error was not caught", e2);
  }), ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 687020, (e, t, n) => {
  "use strict";
  var r = e.i(350461);
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "default", { enumerable: true, get: function() {
    return h;
  } });
  let a = e.r(731640), i = e.r(344113), l = e.r(450169), o = a._(e.r(516544)), s = e.r(514862), u = e.r(478690), c = e.r(469590), f = e.r(523486), d = e.r(255447);
  e.r(558784);
  let p = e.r(861741);
  class h {
    constructor(e2, t2) {
      this.routeLoader = (0, d.createRouteLoader)(t2), this.buildId = e2, this.assetPrefix = t2, this.promisedSsgManifest = new Promise((e3) => {
        window.__SSG_MANIFEST ? e3(window.__SSG_MANIFEST) : window.__SSG_MANIFEST_CB = () => {
          e3(window.__SSG_MANIFEST);
        };
      });
    }
    getPageList() {
      return (0, d.getClientBuildManifest)().then((e2) => e2.sortedPages);
    }
    getMiddleware() {
      if (r.default.env.__NEXT_MIDDLEWARE_MATCHERS) {
        let e2 = r.default.env.__NEXT_MIDDLEWARE_MATCHERS;
        return window.__MIDDLEWARE_MATCHERS = e2 || void 0, window.__MIDDLEWARE_MATCHERS;
      }
      if (window.__MIDDLEWARE_MATCHERS) return window.__MIDDLEWARE_MATCHERS;
      {
        let e2 = new Promise((e3) => {
          let t2 = self.__MIDDLEWARE_MATCHERS_CB;
          self.__MIDDLEWARE_MATCHERS_CB = () => {
            e3(self.__MIDDLEWARE_MATCHERS), t2 && t2();
          };
        });
        return (0, p.resolvePromiseWithTimeout)(e2, (0, d.markAssetError)(Error("Failed to load client middleware manifest")), void 0);
      }
    }
    getDataHref(e2) {
      var t2;
      let n2, { asPath: r2, href: a2, locale: d2 } = e2, { pathname: p2, query: h2, search: m } = (0, c.parseRelativeUrl)(a2), { pathname: g } = (0, c.parseRelativeUrl)(r2), v = (0, f.removeTrailingSlash)(p2);
      if ("/" !== v[0]) throw Error(`Route name should start with a "/", got "${v}"`);
      return t2 = e2.skipInterpolation ? g : (0, u.isDynamicRoute)(v) ? (0, l.interpolateAs)(p2, g, h2).result : v, n2 = (0, o.default)((0, f.removeTrailingSlash)((0, s.addLocale)(t2, d2)), ".json"), (0, i.addBasePath)(`/_next/data/${this.buildId}${n2}${m}`, true);
    }
    _isSsg(e2) {
      return this.promisedSsgManifest.then((t2) => t2.has(e2));
    }
    loadPage(e2) {
      return this.routeLoader.loadRoute(e2).then((e3) => {
        if ("component" in e3) return { page: e3.component, mod: e3.exports, styleSheets: e3.styles.map((e4) => ({ href: e4.href, text: e4.content })) };
        throw e3.error;
      });
    }
    prefetch(e2) {
      return this.routeLoader.prefetch(e2);
    }
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 528035, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "Portal", { enumerable: true, get: function() {
    return i;
  } });
  let r = e.r(191788), a = e.r(730943), i = ({ children: e2, type: t2 }) => {
    let [n2, i2] = (0, r.useState)(null);
    return (0, r.useEffect)(() => {
      let e3 = document.createElement(t2);
      return document.body.appendChild(e3), i2(e3), () => {
        document.body.removeChild(e3);
      };
    }, [t2]), n2 ? (0, a.createPortal)(e2, n2) : null;
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 945290, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { isRecoverableError: function() {
    return c;
  }, onRecoverableError: function() {
    return f;
  } };
  for (var a in r) Object.defineProperty(n, a, { enumerable: true, get: r[a] });
  let i = e.r(731640), l = e.r(14760), o = i._(e.r(653910)), s = e.r(665288), u = /* @__PURE__ */ new WeakSet();
  function c(e2) {
    return u.has(e2);
  }
  let f = (e2) => {
    let t2 = (0, o.default)(e2) && "cause" in e2 ? e2.cause : e2;
    (0, l.isBailoutToCSRError)(t2) || (0, s.reportGlobalError)(t2);
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 665288, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "reportGlobalError", { enumerable: true, get: function() {
    return r;
  } });
  let r = "function" == typeof reportError ? reportError : (e2) => {
    globalThis.console.error(e2);
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 983033, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  let r = (0, e.r(420262).getDeploymentId)();
  globalThis.NEXT_DEPLOYMENT_ID = r, ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 145117, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { RouteAnnouncer: function() {
    return c;
  }, default: function() {
    return f;
  } };
  for (var a in r) Object.defineProperty(n, a, { enumerable: true, get: r[a] });
  let i = e.r(731640), l = e.r(391398), o = i._(e.r(191788)), s = e.r(926990), u = { border: 0, clip: "rect(0 0 0 0)", height: "1px", margin: "-1px", overflow: "hidden", padding: 0, position: "absolute", top: 0, width: "1px", whiteSpace: "nowrap", wordWrap: "normal" }, c = () => {
    let { asPath: e2 } = (0, s.useRouter)(), [t2, n2] = o.default.useState(""), r2 = o.default.useRef(e2);
    return o.default.useEffect(() => {
      if (r2.current !== e2) if (r2.current = e2, document.title) n2(document.title);
      else {
        let t3 = document.querySelector("h1");
        n2((t3?.innerText ?? t3?.textContent) || e2);
      }
    }, [e2]), (0, l.jsx)("p", { "aria-live": "assertive", id: "__next-route-announcer__", role: "alert", style: u, children: t2 });
  }, f = c;
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 339651, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "default", { enumerable: true, get: function() {
    return i;
  } });
  let r = e.r(731640)._(e.r(547194));
  class a {
    constructor(e2, t2, n2) {
      this.name = e2, this.attributes = t2.attributes ?? {}, this.startTime = t2.startTime ?? Date.now(), this.onSpanEnd = n2, this.state = { state: "inprogress" };
    }
    end(e2) {
      if ("ended" === this.state.state) throw Error("Span has already ended");
      this.state = { state: "ended", endTime: e2 ?? Date.now() }, this.onSpanEnd(this);
    }
  }
  let i = new class {
    startSpan(e2, t2) {
      return new a(e2, t2, this.handleSpanEnd);
    }
    onSpanEnd(e2) {
      return this._emitter.on("spanend", e2), () => {
        this._emitter.off("spanend", e2);
      };
    }
    constructor() {
      this._emitter = (0, r.default)(), this.handleSpanEnd = (e2) => {
        this._emitter.emit("spanend", e2);
      };
    }
  }();
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 267398, (e, t, n) => {
  "use strict";
  {
    let n2 = e.r(837672);
    t.exports = Array.isArray(n2) ? n2 : [n2];
  }
}, 558784, (e, t, n) => {
  "use strict";
  var r, a = e.i(350461);
  Object.defineProperty(n, "__esModule", { value: true });
  var i = { APP_CLIENT_INTERNALS: function() {
    return ea;
  }, APP_PATHS_MANIFEST: function() {
    return _;
  }, APP_PATH_ROUTES_MANIFEST: function() {
    return S;
  }, AdapterOutputType: function() {
    return f;
  }, BARREL_OPTIMIZATION_PREFIX: function() {
    return X;
  }, BLOCKED_PAGES: function() {
    return W;
  }, BUILD_ID_FILE: function() {
    return H;
  }, BUILD_MANIFEST: function() {
    return w;
  }, CLIENT_PUBLIC_FILES_PATH: function() {
    return q;
  }, CLIENT_REFERENCE_MANIFEST: function() {
    return K;
  }, CLIENT_STATIC_FILES_PATH: function() {
    return V;
  }, CLIENT_STATIC_FILES_RUNTIME_MAIN: function() {
    return en;
  }, CLIENT_STATIC_FILES_RUNTIME_MAIN_APP: function() {
    return er;
  }, CLIENT_STATIC_FILES_RUNTIME_POLYFILLS: function() {
    return eo;
  }, CLIENT_STATIC_FILES_RUNTIME_POLYFILLS_SYMBOL: function() {
    return es;
  }, CLIENT_STATIC_FILES_RUNTIME_REACT_REFRESH: function() {
    return ei;
  }, CLIENT_STATIC_FILES_RUNTIME_WEBPACK: function() {
    return el;
  }, COMPILER_INDEXES: function() {
    return c;
  }, COMPILER_NAMES: function() {
    return u;
  }, CONFIG_FILES: function() {
    return B;
  }, DEFAULT_RUNTIME_WEBPACK: function() {
    return eu;
  }, DEFAULT_SANS_SERIF_FONT: function() {
    return eh;
  }, DEFAULT_SERIF_FONT: function() {
    return ep;
  }, DEV_CLIENT_MIDDLEWARE_MANIFEST: function() {
    return $;
  }, DEV_CLIENT_PAGES_MANIFEST: function() {
    return I;
  }, DYNAMIC_CSS_MANIFEST: function() {
    return et;
  }, EDGE_RUNTIME_WEBPACK: function() {
    return ec;
  }, EDGE_UNSUPPORTED_NODE_APIS: function() {
    return eb;
  }, EXPORT_DETAIL: function() {
    return P;
  }, EXPORT_MARKER: function() {
    return x;
  }, FUNCTIONS_CONFIG_MANIFEST: function() {
    return E;
  }, IMAGES_MANIFEST: function() {
    return O;
  }, INTERCEPTION_ROUTE_REWRITE_MANIFEST: function() {
    return ee;
  }, MIDDLEWARE_BUILD_MANIFEST: function() {
    return J;
  }, MIDDLEWARE_MANIFEST: function() {
    return M;
  }, MIDDLEWARE_REACT_LOADABLE_MANIFEST: function() {
    return Z;
  }, MODERN_BROWSERSLIST_TARGET: function() {
    return o.default;
  }, NEXT_BUILTIN_DOCUMENT: function() {
    return G;
  }, NEXT_FONT_MANIFEST: function() {
    return T;
  }, PAGES_MANIFEST: function() {
    return b;
  }, PHASE_ANALYZE: function() {
    return p;
  }, PHASE_DEVELOPMENT_SERVER: function() {
    return g;
  }, PHASE_EXPORT: function() {
    return d;
  }, PHASE_INFO: function() {
    return y;
  }, PHASE_PRODUCTION_BUILD: function() {
    return h;
  }, PHASE_PRODUCTION_SERVER: function() {
    return m;
  }, PHASE_TEST: function() {
    return v;
  }, PREFETCH_HINTS: function() {
    return N;
  }, PRERENDER_MANIFEST: function() {
    return C;
  }, PREVIEW_PROPS_MANIFEST: function() {
    return R;
  }, REACT_LOADABLE_MANIFEST: function() {
    return j;
  }, REQUEST_INSIGHTS_DEV_ENDPOINT: function() {
    return D;
  }, ROUTES_MANIFEST: function() {
    return A;
  }, RSC_MODULE_TYPES: function() {
    return ey;
  }, SERVER_DIRECTORY: function() {
    return U;
  }, SERVER_FILES_MANIFEST: function() {
    return L;
  }, SERVER_PROPS_ID: function() {
    return ed;
  }, SERVER_REFERENCE_MANIFEST: function() {
    return Y;
  }, STATIC_PROPS_ID: function() {
    return ef;
  }, STATIC_STATUS_PAGES: function() {
    return em;
  }, STRING_LITERAL_DROP_BUNDLE: function() {
    return Q;
  }, SUBRESOURCE_INTEGRITY_MANIFEST: function() {
    return k;
  }, SYSTEM_ENTRYPOINTS: function() {
    return e_;
  }, TRACE_OUTPUT_VERSION: function() {
    return eg;
  }, TURBOPACK_CLIENT_BUILD_MANIFEST: function() {
    return F;
  }, TURBOPACK_CLIENT_MIDDLEWARE_MANIFEST: function() {
    return z;
  }, TURBO_TRACE_DEFAULT_MEMORY_LIMIT: function() {
    return ev;
  }, UNDERSCORE_GLOBAL_ERROR_ROUTE: function() {
    return s.UNDERSCORE_GLOBAL_ERROR_ROUTE;
  }, UNDERSCORE_GLOBAL_ERROR_ROUTE_ENTRY: function() {
    return s.UNDERSCORE_GLOBAL_ERROR_ROUTE_ENTRY;
  }, UNDERSCORE_NOT_FOUND_ROUTE: function() {
    return s.UNDERSCORE_NOT_FOUND_ROUTE;
  }, UNDERSCORE_NOT_FOUND_ROUTE_ENTRY: function() {
    return s.UNDERSCORE_NOT_FOUND_ROUTE_ENTRY;
  } };
  for (var l in i) Object.defineProperty(n, l, { enumerable: true, get: i[l] });
  let o = e.r(731640)._(e.r(934221)), s = e.r(232063), u = { client: "client", server: "server", edgeServer: "edge-server" }, c = { [u.client]: 0, [u.server]: 1, [u.edgeServer]: 2 };
  var f = ((r = {}).PAGES = "PAGES", r.PAGES_API = "PAGES_API", r.APP_PAGE = "APP_PAGE", r.APP_ROUTE = "APP_ROUTE", r.PRERENDER = "PRERENDER", r.STATIC_FILE = "STATIC_FILE", r.MIDDLEWARE = "MIDDLEWARE", r);
  let d = "phase-export", p = "phase-analyze", h = "phase-production-build", m = "phase-production-server", g = "phase-development-server", v = "phase-test", y = "phase-info", b = "pages-manifest.json", _ = "app-paths-manifest.json", S = "app-path-routes-manifest.json", w = "build-manifest.json", E = "functions-config-manifest.json", k = "subresource-integrity-manifest", T = "next-font-manifest", x = "export-marker.json", P = "export-detail.json", C = "prerender-manifest.json", N = "prefetch-hints.json", R = "preview-props.json", A = "routes-manifest.json", O = "images-manifest.json", L = "required-server-files", I = "_devPagesManifest.json", D = "/_next/development/request-insights", M = "middleware-manifest.json", z = "_clientMiddlewareManifest.js", F = "client-build-manifest.json", $ = "_devMiddlewareManifest.json", j = "react-loadable-manifest.json", U = "server", B = ["next.config.js", "next.config.mjs", "next.config.ts", ...a.default?.features?.typescript ? ["next.config.mts"] : []], H = "BUILD_ID", W = ["/_document", "/_app", "/_error"], q = "public", V = "static", Q = "__NEXT_DROP_CLIENT_FILE__", G = "__NEXT_BUILTIN_DOCUMENT__", X = "__barrel_optimize__", K = "client-reference-manifest", Y = "server-reference-manifest", J = "middleware-build-manifest", Z = "middleware-react-loadable-manifest", ee = "interception-route-rewrite-manifest", et = "dynamic-css-manifest", en = "main", er = `${en}-app`, ea = "app-pages-internals", ei = "react-refresh", el = "webpack", eo = "polyfills", es = Symbol(eo), eu = "webpack-runtime", ec = "edge-runtime-webpack", ef = "__N_SSG", ed = "__N_SSP", ep = { name: "Times New Roman", xAvgCharWidth: 821, azAvgWidth: 854.3953488372093, unitsPerEm: 2048 }, eh = { name: "Arial", xAvgCharWidth: 904, azAvgWidth: 934.5116279069767, unitsPerEm: 2048 }, em = ["/500"], eg = 1, ev = 6e3, ey = { client: "client", server: "server" }, eb = ["clearImmediate", "setImmediate", "BroadcastChannel", "ByteLengthQueuingStrategy", "CompressionStream", "CountQueuingStrategy", "DecompressionStream", "DomException", "MessageChannel", "MessageEvent", "MessagePort", "ReadableByteStreamController", "ReadableStreamBYOBRequest", "ReadableStreamDefaultController", "TransformStreamDefaultController", "WritableStreamDefaultController"], e_ = /* @__PURE__ */ new Set([en, ei, er]);
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), t.exports = n.default);
}, 232063, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { UNDERSCORE_GLOBAL_ERROR_ROUTE: function() {
    return o;
  }, UNDERSCORE_GLOBAL_ERROR_ROUTE_ENTRY: function() {
    return s;
  }, UNDERSCORE_NOT_FOUND_ROUTE: function() {
    return i;
  }, UNDERSCORE_NOT_FOUND_ROUTE_ENTRY: function() {
    return l;
  } };
  for (var a in r) Object.defineProperty(n, a, { enumerable: true, get: r[a] });
  let i = "/_not-found", l = `${i}/page`, o = "/_global-error", s = `${o}/page`;
}, 934221, (e, t, n) => {
  "use strict";
  t.exports = ["chrome 111", "edge 111", "firefox 111", "safari 16.4"];
}, 818126, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = { PathnameContextProviderAdapter: function() {
    return m;
  }, adaptForAppRouterInstance: function() {
    return d;
  }, adaptForPathParams: function() {
    return h;
  }, adaptForSearchParams: function() {
    return p;
  } };
  for (var a in r) Object.defineProperty(n, a, { enumerable: true, get: r[a] });
  let i = e.r(871650), l = e.r(391398), o = i._(e.r(191788)), s = e.r(396773), u = e.r(931235), c = e.r(566717), f = e.r(394599);
  function d(e2) {
    return { back() {
      e2.back();
    }, forward() {
      e2.forward();
    }, refresh() {
      e2.reload();
    }, hmrRefresh() {
    }, push(t2, { scroll: n2 } = {}) {
      e2.push(t2, void 0, { scroll: n2 });
    }, replace(t2, { scroll: n2 } = {}) {
      e2.replace(t2, void 0, { scroll: n2 });
    }, prefetch(t2) {
      e2.prefetch(t2);
    }, bfcacheId: "0" };
  }
  function p(e2) {
    return e2.isReady && e2.query ? (0, c.asPathToSearchParams)(e2.asPath) : new URLSearchParams();
  }
  function h(e2) {
    if (!e2.isReady || !e2.query) return null;
    let t2 = {};
    for (let n2 of Object.keys((0, f.getRouteRegex)(e2.pathname).groups)) t2[n2] = e2.query[n2];
    return t2;
  }
  function m({ children: e2, router: t2, ...n2 }) {
    let r2 = (0, o.useRef)(n2.isAutoExport), a2 = (0, o.useMemo)(() => {
      let e3, n3 = r2.current;
      if (n3 && (r2.current = false), (0, u.isDynamicRoute)(t2.pathname) && (t2.isFallback || n3 && !t2.isReady)) return null;
      try {
        e3 = new URL(t2.asPath, "http://f");
      } catch (e4) {
        return "/";
      }
      return e3.pathname;
    }, [t2.asPath, t2.isFallback, t2.isReady, t2.pathname]);
    return (0, l.jsx)(s.PathnameContext.Provider, { value: a2, children: e2 });
  }
}, 566717, (e, t, n) => {
  "use strict";
  function r(e2) {
    return new URL(e2, "http://n").searchParams;
  }
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "asPathToSearchParams", { enumerable: true, get: function() {
    return r;
  } });
}, 857647, (e, t, n) => {
  "use strict";
  var r, a = e.i(350461), i = e.r(252659), l = e.r(191788), o = e.r(730943);
  function s(e10) {
    var t10 = "https://react.dev/errors/" + e10;
    if (1 < arguments.length) {
      t10 += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n10 = 2; n10 < arguments.length; n10++) t10 += "&args[]=" + encodeURIComponent(arguments[n10]);
    }
    return "Minified React error #" + e10 + "; visit " + t10 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e10) {
    return !(!e10 || 1 !== e10.nodeType && 9 !== e10.nodeType && 11 !== e10.nodeType);
  }
  function c(e10) {
    var t10 = e10, n10 = e10;
    if (e10.alternate) for (; t10.return; ) t10 = t10.return;
    else {
      e10 = t10;
      do
        0 != (4098 & (t10 = e10).flags) && (n10 = t10.return), e10 = t10.return;
      while (e10);
    }
    return 3 === t10.tag ? n10 : null;
  }
  function f(e10) {
    if (13 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10) return t10.dehydrated;
    }
    return null;
  }
  function d(e10) {
    if (31 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10) return t10.dehydrated;
    }
    return null;
  }
  function p(e10) {
    if (c(e10) !== e10) throw Error(s(188));
  }
  var h = Object.assign, m = /* @__PURE__ */ Symbol.for("react.element"), g = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), b = /* @__PURE__ */ Symbol.for("react.strict_mode"), _ = /* @__PURE__ */ Symbol.for("react.profiler"), S = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), E = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.suspense_list"), x = /* @__PURE__ */ Symbol.for("react.memo"), P = /* @__PURE__ */ Symbol.for("react.lazy");
  /* @__PURE__ */ Symbol.for("react.scope");
  var C = /* @__PURE__ */ Symbol.for("react.activity");
  /* @__PURE__ */ Symbol.for("react.legacy_hidden"), /* @__PURE__ */ Symbol.for("react.tracing_marker");
  var N = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel");
  /* @__PURE__ */ Symbol.for("react.view_transition");
  var R = Symbol.iterator;
  function A(e10) {
    return null === e10 || "object" != typeof e10 ? null : "function" == typeof (e10 = R && e10[R] || e10["@@iterator"]) ? e10 : null;
  }
  var O = /* @__PURE__ */ Symbol.for("react.client.reference"), L = Array.isArray, I = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = { pending: false, data: null, method: null, action: null }, z = [], F = -1;
  function $(e10) {
    return { current: e10 };
  }
  function j(e10) {
    0 > F || (e10.current = z[F], z[F] = null, F--);
  }
  function U(e10, t10) {
    z[++F] = e10.current, e10.current = t10;
  }
  var B = $(null), H = $(null), W = $(null), q = $(null);
  function V(e10, t10) {
    switch (U(W, t10), U(H, e10), U(B, null), t10.nodeType) {
      case 9:
      case 11:
        e10 = (e10 = t10.documentElement) && (e10 = e10.namespaceURI) ? ug(e10) : 0;
        break;
      default:
        if (e10 = t10.tagName, t10 = t10.namespaceURI) e10 = uv(t10 = ug(t10), e10);
        else switch (e10) {
          case "svg":
            e10 = 1;
            break;
          case "math":
            e10 = 2;
            break;
          default:
            e10 = 0;
        }
    }
    j(B), U(B, e10);
  }
  function Q() {
    j(B), j(H), j(W);
  }
  function G(e10) {
    null !== e10.memoizedState && U(q, e10);
    var t10 = B.current, n10 = uv(t10, e10.type);
    t10 !== n10 && (U(H, e10), U(B, n10));
  }
  function X(e10) {
    H.current === e10 && (j(B), j(H)), q.current === e10 && (j(q), u7._currentValue = M);
  }
  function K(e10) {
    if (void 0 === tD) try {
      throw Error();
    } catch (e11) {
      var t10 = e11.stack.trim().match(/\n( *(at )?)/);
      tD = t10 && t10[1] || "", tM = -1 < e11.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e11.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
    return "\n" + tD + e10 + tM;
  }
  var Y = false;
  function J(e10, t10) {
    if (!e10 || Y) return "";
    Y = true;
    var n10 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r10 = { DetermineComponentFrameRoot: function() {
        try {
          if (t10) {
            var n11 = function() {
              throw Error();
            };
            if (Object.defineProperty(n11.prototype, "props", { set: function() {
              throw Error();
            } }), "object" == typeof Reflect && Reflect.construct) {
              try {
                Reflect.construct(n11, []);
              } catch (e11) {
                var r11 = e11;
              }
              Reflect.construct(e10, [], n11);
            } else {
              try {
                n11.call();
              } catch (e11) {
                r11 = e11;
              }
              e10.call(n11.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (e11) {
              r11 = e11;
            }
            (n11 = e10()) && "function" == typeof n11.catch && n11.catch(function() {
            });
          }
        } catch (e11) {
          if (e11 && r11 && "string" == typeof e11.stack) return [e11.stack, r11.stack];
        }
        return [null, null];
      } };
      r10.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a10 = Object.getOwnPropertyDescriptor(r10.DetermineComponentFrameRoot, "name");
      a10 && a10.configurable && Object.defineProperty(r10.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var i10 = r10.DetermineComponentFrameRoot(), l10 = i10[0], o10 = i10[1];
      if (l10 && o10) {
        var s10 = l10.split("\n"), u10 = o10.split("\n");
        for (a10 = r10 = 0; r10 < s10.length && !s10[r10].includes("DetermineComponentFrameRoot"); ) r10++;
        for (; a10 < u10.length && !u10[a10].includes("DetermineComponentFrameRoot"); ) a10++;
        if (r10 === s10.length || a10 === u10.length) for (r10 = s10.length - 1, a10 = u10.length - 1; 1 <= r10 && 0 <= a10 && s10[r10] !== u10[a10]; ) a10--;
        for (; 1 <= r10 && 0 <= a10; r10--, a10--) if (s10[r10] !== u10[a10]) {
          if (1 !== r10 || 1 !== a10) do
            if (r10--, a10--, 0 > a10 || s10[r10] !== u10[a10]) {
              var c2 = "\n" + s10[r10].replace(" at new ", " at ");
              return e10.displayName && c2.includes("<anonymous>") && (c2 = c2.replace("<anonymous>", e10.displayName)), c2;
            }
          while (1 <= r10 && 0 <= a10);
          break;
        }
      }
    } finally {
      Y = false, Error.prepareStackTrace = n10;
    }
    return (n10 = e10 ? e10.displayName || e10.name : "") ? K(n10) : "";
  }
  function Z(e10) {
    try {
      var t10 = "", n10 = null;
      do
        t10 += (function(e11, t11) {
          switch (e11.tag) {
            case 26:
            case 27:
            case 5:
              return K(e11.type);
            case 16:
              return K("Lazy");
            case 13:
              return e11.child !== t11 && null !== t11 ? K("Suspense Fallback") : K("Suspense");
            case 19:
              return K("SuspenseList");
            case 0:
            case 15:
              return J(e11.type, false);
            case 11:
              return J(e11.type.render, false);
            case 1:
              return J(e11.type, true);
            case 31:
              return K("Activity");
            default:
              return "";
          }
        })(e10, n10), n10 = e10, e10 = e10.return;
      while (e10);
      return t10;
    } catch (e11) {
      return "\nError generating stack: " + e11.message + "\n" + e11.stack;
    }
  }
  var ee = Object.prototype.hasOwnProperty, et = i.unstable_scheduleCallback, en = i.unstable_cancelCallback, er = i.unstable_shouldYield, ea = i.unstable_requestPaint, ei = i.unstable_now, el = i.unstable_getCurrentPriorityLevel, eo = i.unstable_ImmediatePriority, es = i.unstable_UserBlockingPriority, eu = i.unstable_NormalPriority, ec = i.unstable_LowPriority, ef = i.unstable_IdlePriority, ed = (i.log, i.unstable_setDisableYieldValue, null), ep = null, eh = Math.clz32 ? Math.clz32 : function(e10) {
    return 0 == (e10 >>>= 0) ? 32 : 31 - (em(e10) / eg | 0) | 0;
  }, em = Math.log, eg = Math.LN2, ev = 256, ey = 262144, eb = 4194304;
  function e_(e10) {
    var t10 = 42 & e10;
    if (0 !== t10) return t10;
    switch (e10 & -e10) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return 261888 & e10;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return 3932160 & e10;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return 62914560 & e10;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e10;
    }
  }
  function eS(e10, t10, n10) {
    var r10 = e10.pendingLanes;
    if (0 === r10) return 0;
    var a10 = 0, i10 = e10.suspendedLanes, l10 = e10.pingedLanes;
    e10 = e10.warmLanes;
    var o10 = 134217727 & r10;
    return 0 !== o10 ? 0 != (r10 = o10 & ~i10) ? a10 = e_(r10) : 0 != (l10 &= o10) ? a10 = e_(l10) : n10 || 0 != (n10 = o10 & ~e10) && (a10 = e_(n10)) : 0 != (o10 = r10 & ~i10) ? a10 = e_(o10) : 0 !== l10 ? a10 = e_(l10) : n10 || 0 != (n10 = r10 & ~e10) && (a10 = e_(n10)), 0 === a10 ? 0 : 0 !== t10 && t10 !== a10 && 0 == (t10 & i10) && ((i10 = a10 & -a10) >= (n10 = t10 & -t10) || 32 === i10 && 0 != (4194048 & n10)) ? t10 : a10;
  }
  function ew(e10, t10) {
    return 0 == (e10.pendingLanes & ~(e10.suspendedLanes & ~e10.pingedLanes) & t10);
  }
  function eE() {
    var e10 = eb;
    return 0 == (62914560 & (eb <<= 1)) && (eb = 4194304), e10;
  }
  function ek(e10) {
    for (var t10 = [], n10 = 0; 31 > n10; n10++) t10.push(e10);
    return t10;
  }
  function eT(e10, t10) {
    e10.pendingLanes |= t10, 268435456 !== t10 && (e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.warmLanes = 0);
  }
  function ex(e10, t10, n10) {
    e10.pendingLanes |= t10, e10.suspendedLanes &= ~t10;
    var r10 = 31 - eh(t10);
    e10.entangledLanes |= t10, e10.entanglements[r10] = 1073741824 | e10.entanglements[r10] | 261930 & n10;
  }
  function eP(e10, t10) {
    var n10 = e10.entangledLanes |= t10;
    for (e10 = e10.entanglements; n10; ) {
      var r10 = 31 - eh(n10), a10 = 1 << r10;
      a10 & t10 | e10[r10] & t10 && (e10[r10] |= t10), n10 &= ~a10;
    }
  }
  function eC(e10, t10) {
    var n10 = t10 & -t10;
    return 0 != ((n10 = 0 != (42 & n10) ? 1 : eN(n10)) & (e10.suspendedLanes | t10)) ? 0 : n10;
  }
  function eN(e10) {
    switch (e10) {
      case 2:
        e10 = 1;
        break;
      case 8:
        e10 = 4;
        break;
      case 32:
        e10 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e10 = 128;
        break;
      case 268435456:
        e10 = 134217728;
        break;
      default:
        e10 = 0;
    }
    return e10;
  }
  function eR(e10) {
    return 2 < (e10 &= -e10) ? 8 < e10 ? 0 != (134217727 & e10) ? 32 : 268435456 : 8 : 2;
  }
  function eA() {
    var e10 = D.p;
    return 0 !== e10 ? e10 : void 0 === (e10 = window.event) ? 32 : ch(e10.type);
  }
  function eO(e10, t10) {
    var n10 = D.p;
    try {
      return D.p = e10, t10();
    } finally {
      D.p = n10;
    }
  }
  var eL = Math.random().toString(36).slice(2), eI = "__reactFiber$" + eL, eD = "__reactProps$" + eL, eM = "__reactContainer$" + eL, ez = "__reactEvents$" + eL, eF = "__reactListeners$" + eL, e$ = "__reactHandles$" + eL, ej = "__reactResources$" + eL, eU = "__reactMarker$" + eL;
  function eB(e10) {
    delete e10[eI], delete e10[eD], delete e10[ez], delete e10[eF], delete e10[e$];
  }
  function eH(e10) {
    var t10 = e10[eI];
    if (t10) return t10;
    for (var n10 = e10.parentNode; n10; ) {
      if (t10 = n10[eM] || n10[eI]) {
        if (n10 = t10.alternate, null !== t10.child || null !== n10 && null !== n10.child) for (e10 = uD(e10); null !== e10; ) {
          if (n10 = e10[eI]) return n10;
          e10 = uD(e10);
        }
        return t10;
      }
      n10 = (e10 = n10).parentNode;
    }
    return null;
  }
  function eW(e10) {
    if (e10 = e10[eI] || e10[eM]) {
      var t10 = e10.tag;
      if (5 === t10 || 6 === t10 || 13 === t10 || 31 === t10 || 26 === t10 || 27 === t10 || 3 === t10) return e10;
    }
    return null;
  }
  function eq(e10) {
    var t10 = e10.tag;
    if (5 === t10 || 26 === t10 || 27 === t10 || 6 === t10) return e10.stateNode;
    throw Error(s(33));
  }
  function eV(e10) {
    var t10 = e10[ej];
    return t10 || (t10 = e10[ej] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t10;
  }
  function eQ(e10) {
    e10[eU] = true;
  }
  var eG = /* @__PURE__ */ new Set(), eX = {};
  function eK(e10, t10) {
    eY(e10, t10), eY(e10 + "Capture", t10);
  }
  function eY(e10, t10) {
    for (eX[e10] = t10, e10 = 0; e10 < t10.length; e10++) eG.add(t10[e10]);
  }
  var eJ = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), eZ = {}, e0 = {};
  function e1(e10, t10, n10) {
    if (ee.call(e0, t10) || !ee.call(eZ, t10) && (eJ.test(t10) ? e0[t10] = true : (eZ[t10] = true, false))) if (null === n10) e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case "undefined":
        case "function":
        case "symbol":
          e10.removeAttribute(t10);
          return;
        case "boolean":
          var r10 = t10.toLowerCase().slice(0, 5);
          if ("data-" !== r10 && "aria-" !== r10) return void e10.removeAttribute(t10);
      }
      e10.setAttribute(t10, "" + n10);
    }
  }
  function e2(e10, t10, n10) {
    if (null === n10) e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(t10);
          return;
      }
      e10.setAttribute(t10, "" + n10);
    }
  }
  function e3(e10, t10, n10, r10) {
    if (null === r10) e10.removeAttribute(n10);
    else {
      switch (typeof r10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(n10);
          return;
      }
      e10.setAttributeNS(t10, n10, "" + r10);
    }
  }
  function e4(e10) {
    switch (typeof e10) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
      case "object":
        return e10;
      default:
        return "";
    }
  }
  function e8(e10) {
    var t10 = e10.type;
    return (e10 = e10.nodeName) && "input" === e10.toLowerCase() && ("checkbox" === t10 || "radio" === t10);
  }
  function e6(e10) {
    if (!e10._valueTracker) {
      var t10 = e8(e10) ? "checked" : "value";
      e10._valueTracker = (function(e11, t11, n10) {
        var r10 = Object.getOwnPropertyDescriptor(e11.constructor.prototype, t11);
        if (!e11.hasOwnProperty(t11) && void 0 !== r10 && "function" == typeof r10.get && "function" == typeof r10.set) {
          var a10 = r10.get, i10 = r10.set;
          return Object.defineProperty(e11, t11, { configurable: true, get: function() {
            return a10.call(this);
          }, set: function(e12) {
            n10 = "" + e12, i10.call(this, e12);
          } }), Object.defineProperty(e11, t11, { enumerable: r10.enumerable }), { getValue: function() {
            return n10;
          }, setValue: function(e12) {
            n10 = "" + e12;
          }, stopTracking: function() {
            e11._valueTracker = null, delete e11[t11];
          } };
        }
      })(e10, t10, "" + e10[t10]);
    }
  }
  function e5(e10) {
    if (!e10) return false;
    var t10 = e10._valueTracker;
    if (!t10) return true;
    var n10 = t10.getValue(), r10 = "";
    return e10 && (r10 = e8(e10) ? e10.checked ? "true" : "false" : e10.value), (e10 = r10) !== n10 && (t10.setValue(e10), true);
  }
  function e9(e10) {
    if (void 0 === (e10 = e10 || ("u" > typeof document ? document : void 0))) return null;
    try {
      return e10.activeElement || e10.body;
    } catch (t10) {
      return e10.body;
    }
  }
  var e7 = /[\n"\\]/g;
  function te(e10) {
    return e10.replace(e7, function(e11) {
      return "\\" + e11.charCodeAt(0).toString(16) + " ";
    });
  }
  function tt(e10, t10, n10, r10, a10, i10, l10, o10) {
    e10.name = "", null != l10 && "function" != typeof l10 && "symbol" != typeof l10 && "boolean" != typeof l10 ? e10.type = l10 : e10.removeAttribute("type"), null != t10 ? "number" === l10 ? (0 === t10 && "" === e10.value || e10.value != t10) && (e10.value = "" + e4(t10)) : e10.value !== "" + e4(t10) && (e10.value = "" + e4(t10)) : "submit" !== l10 && "reset" !== l10 || e10.removeAttribute("value"), null != t10 ? tr(e10, l10, e4(t10)) : null != n10 ? tr(e10, l10, e4(n10)) : null != r10 && e10.removeAttribute("value"), null == a10 && null != i10 && (e10.defaultChecked = !!i10), null != a10 && (e10.checked = a10 && "function" != typeof a10 && "symbol" != typeof a10), null != o10 && "function" != typeof o10 && "symbol" != typeof o10 && "boolean" != typeof o10 ? e10.name = "" + e4(o10) : e10.removeAttribute("name");
  }
  function tn(e10, t10, n10, r10, a10, i10, l10, o10) {
    if (null != i10 && "function" != typeof i10 && "symbol" != typeof i10 && "boolean" != typeof i10 && (e10.type = i10), null != t10 || null != n10) {
      if (("submit" === i10 || "reset" === i10) && null == t10) return void e6(e10);
      n10 = null != n10 ? "" + e4(n10) : "", t10 = null != t10 ? "" + e4(t10) : n10, o10 || t10 === e10.value || (e10.value = t10), e10.defaultValue = t10;
    }
    r10 = "function" != typeof (r10 = null != r10 ? r10 : a10) && "symbol" != typeof r10 && !!r10, e10.checked = o10 ? e10.checked : !!r10, e10.defaultChecked = !!r10, null != l10 && "function" != typeof l10 && "symbol" != typeof l10 && "boolean" != typeof l10 && (e10.name = l10), e6(e10);
  }
  function tr(e10, t10, n10) {
    "number" === t10 && e9(e10.ownerDocument) === e10 || e10.defaultValue === "" + n10 || (e10.defaultValue = "" + n10);
  }
  function ta(e10, t10, n10, r10) {
    if (e10 = e10.options, t10) {
      t10 = {};
      for (var a10 = 0; a10 < n10.length; a10++) t10["$" + n10[a10]] = true;
      for (n10 = 0; n10 < e10.length; n10++) a10 = t10.hasOwnProperty("$" + e10[n10].value), e10[n10].selected !== a10 && (e10[n10].selected = a10), a10 && r10 && (e10[n10].defaultSelected = true);
    } else {
      for (n10 = "" + e4(n10), t10 = null, a10 = 0; a10 < e10.length; a10++) {
        if (e10[a10].value === n10) {
          e10[a10].selected = true, r10 && (e10[a10].defaultSelected = true);
          return;
        }
        null !== t10 || e10[a10].disabled || (t10 = e10[a10]);
      }
      null !== t10 && (t10.selected = true);
    }
  }
  function ti(e10, t10, n10) {
    if (null != t10 && ((t10 = "" + e4(t10)) !== e10.value && (e10.value = t10), null == n10)) {
      e10.defaultValue !== t10 && (e10.defaultValue = t10);
      return;
    }
    e10.defaultValue = null != n10 ? "" + e4(n10) : "";
  }
  function tl(e10, t10, n10, r10) {
    if (null == t10) {
      if (null != r10) {
        if (null != n10) throw Error(s(92));
        if (L(r10)) {
          if (1 < r10.length) throw Error(s(93));
          r10 = r10[0];
        }
        n10 = r10;
      }
      null == n10 && (n10 = ""), t10 = n10;
    }
    e10.defaultValue = n10 = e4(t10), (r10 = e10.textContent) === n10 && "" !== r10 && null !== r10 && (e10.value = r10), e6(e10);
  }
  function to(e10, t10) {
    if (t10) {
      var n10 = e10.firstChild;
      if (n10 && n10 === e10.lastChild && 3 === n10.nodeType) {
        n10.nodeValue = t10;
        return;
      }
    }
    e10.textContent = t10;
  }
  var ts = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function tu(e10, t10, n10) {
    var r10 = 0 === t10.indexOf("--");
    null == n10 || "boolean" == typeof n10 || "" === n10 ? r10 ? e10.setProperty(t10, "") : "float" === t10 ? e10.cssFloat = "" : e10[t10] = "" : r10 ? e10.setProperty(t10, n10) : "number" != typeof n10 || 0 === n10 || ts.has(t10) ? "float" === t10 ? e10.cssFloat = n10 : e10[t10] = ("" + n10).trim() : e10[t10] = n10 + "px";
  }
  function tc(e10, t10, n10) {
    if (null != t10 && "object" != typeof t10) throw Error(s(62));
    if (e10 = e10.style, null != n10) {
      for (var r10 in n10) !n10.hasOwnProperty(r10) || null != t10 && t10.hasOwnProperty(r10) || (0 === r10.indexOf("--") ? e10.setProperty(r10, "") : "float" === r10 ? e10.cssFloat = "" : e10[r10] = "");
      for (var a10 in t10) r10 = t10[a10], t10.hasOwnProperty(a10) && n10[a10] !== r10 && tu(e10, a10, r10);
    } else for (var i10 in t10) t10.hasOwnProperty(i10) && tu(e10, i10, t10[i10]);
  }
  function tf(e10) {
    if (-1 === e10.indexOf("-")) return false;
    switch (e10) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var td = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), tp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function th(e10) {
    return tp.test("" + e10) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e10;
  }
  function tm() {
  }
  var tg = null;
  function tv(e10) {
    return (e10 = e10.target || e10.srcElement || window).correspondingUseElement && (e10 = e10.correspondingUseElement), 3 === e10.nodeType ? e10.parentNode : e10;
  }
  var ty = null, tb = null;
  function t_(e10) {
    var t10 = eW(e10);
    if (t10 && (e10 = t10.stateNode)) {
      var n10 = e10[eD] || null;
      switch (e10 = t10.stateNode, t10.type) {
        case "input":
          if (tt(e10, n10.value, n10.defaultValue, n10.defaultValue, n10.checked, n10.defaultChecked, n10.type, n10.name), t10 = n10.name, "radio" === n10.type && null != t10) {
            for (n10 = e10; n10.parentNode; ) n10 = n10.parentNode;
            for (n10 = n10.querySelectorAll('input[name="' + te("" + t10) + '"][type="radio"]'), t10 = 0; t10 < n10.length; t10++) {
              var r10 = n10[t10];
              if (r10 !== e10 && r10.form === e10.form) {
                var a10 = r10[eD] || null;
                if (!a10) throw Error(s(90));
                tt(r10, a10.value, a10.defaultValue, a10.defaultValue, a10.checked, a10.defaultChecked, a10.type, a10.name);
              }
            }
            for (t10 = 0; t10 < n10.length; t10++) (r10 = n10[t10]).form === e10.form && e5(r10);
          }
          break;
        case "textarea":
          ti(e10, n10.value, n10.defaultValue);
          break;
        case "select":
          null != (t10 = n10.value) && ta(e10, !!n10.multiple, t10, false);
      }
    }
  }
  var tS = false;
  function tw(e10, t10, n10) {
    if (tS) return e10(t10, n10);
    tS = true;
    try {
      return e10(t10);
    } finally {
      if (tS = false, (null !== ty || null !== tb) && (sc(), ty && (t10 = ty, e10 = tb, tb = ty = null, t_(t10), e10))) for (t10 = 0; t10 < e10.length; t10++) t_(e10[t10]);
    }
  }
  function tE(e10, t10) {
    var n10 = e10.stateNode;
    if (null === n10) return null;
    var r10 = n10[eD] || null;
    if (null === r10) return null;
    switch (n10 = r10[t10], t10) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r10 = !r10.disabled) || (r10 = "button" !== (e10 = e10.type) && "input" !== e10 && "select" !== e10 && "textarea" !== e10), e10 = !r10;
        break;
      default:
        e10 = false;
    }
    if (e10) return null;
    if (n10 && "function" != typeof n10) throw Error(s(231, t10, typeof n10));
    return n10;
  }
  var tk = "u" > typeof window && void 0 !== window.document && void 0 !== window.document.createElement, tT = false;
  if (tk) try {
    var tx = {};
    Object.defineProperty(tx, "passive", { get: function() {
      tT = true;
    } }), window.addEventListener("test", tx, tx), window.removeEventListener("test", tx, tx);
  } catch (e10) {
    tT = false;
  }
  var tP = null, tC = null, tN = null;
  function tR() {
    if (tN) return tN;
    var e10, t10, n10 = tC, r10 = n10.length, a10 = "value" in tP ? tP.value : tP.textContent, i10 = a10.length;
    for (e10 = 0; e10 < r10 && n10[e10] === a10[e10]; e10++) ;
    var l10 = r10 - e10;
    for (t10 = 1; t10 <= l10 && n10[r10 - t10] === a10[i10 - t10]; t10++) ;
    return tN = a10.slice(e10, 1 < t10 ? 1 - t10 : void 0);
  }
  function tA(e10) {
    var t10 = e10.keyCode;
    return "charCode" in e10 ? 0 === (e10 = e10.charCode) && 13 === t10 && (e10 = 13) : e10 = t10, 10 === e10 && (e10 = 13), 32 <= e10 || 13 === e10 ? e10 : 0;
  }
  function tO() {
    return true;
  }
  function tL() {
    return false;
  }
  function tI(e10) {
    function t10(t11, n10, r10, a10, i10) {
      for (var l10 in this._reactName = t11, this._targetInst = r10, this.type = n10, this.nativeEvent = a10, this.target = i10, this.currentTarget = null, e10) e10.hasOwnProperty(l10) && (t11 = e10[l10], this[l10] = t11 ? t11(a10) : a10[l10]);
      return this.isDefaultPrevented = (null != a10.defaultPrevented ? a10.defaultPrevented : false === a10.returnValue) ? tO : tL, this.isPropagationStopped = tL, this;
    }
    return h(t10.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e11 = this.nativeEvent;
      e11 && (e11.preventDefault ? e11.preventDefault() : "unknown" != typeof e11.returnValue && (e11.returnValue = false), this.isDefaultPrevented = tO);
    }, stopPropagation: function() {
      var e11 = this.nativeEvent;
      e11 && (e11.stopPropagation ? e11.stopPropagation() : "unknown" != typeof e11.cancelBubble && (e11.cancelBubble = true), this.isPropagationStopped = tO);
    }, persist: function() {
    }, isPersistent: tO }), t10;
  }
  var tD, tM, tz, tF, t$, tj = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e10) {
    return e10.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, tU = tI(tj), tB = h({}, tj, { view: 0, detail: 0 }), tH = tI(tB), tW = h({}, tB, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: t1, button: 0, buttons: 0, relatedTarget: function(e10) {
    return void 0 === e10.relatedTarget ? e10.fromElement === e10.srcElement ? e10.toElement : e10.fromElement : e10.relatedTarget;
  }, movementX: function(e10) {
    return "movementX" in e10 ? e10.movementX : (e10 !== t$ && (t$ && "mousemove" === e10.type ? (tz = e10.screenX - t$.screenX, tF = e10.screenY - t$.screenY) : tF = tz = 0, t$ = e10), tz);
  }, movementY: function(e10) {
    return "movementY" in e10 ? e10.movementY : tF;
  } }), tq = tI(tW), tV = tI(h({}, tW, { dataTransfer: 0 })), tQ = tI(h({}, tB, { relatedTarget: 0 })), tG = tI(h({}, tj, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), tX = tI(h({}, tj, { clipboardData: function(e10) {
    return "clipboardData" in e10 ? e10.clipboardData : window.clipboardData;
  } })), tK = tI(h({}, tj, { data: 0 })), tY = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, tJ = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, tZ = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function t0(e10) {
    var t10 = this.nativeEvent;
    return t10.getModifierState ? t10.getModifierState(e10) : !!(e10 = tZ[e10]) && !!t10[e10];
  }
  function t1() {
    return t0;
  }
  var t2 = tI(h({}, tB, { key: function(e10) {
    if (e10.key) {
      var t10 = tY[e10.key] || e10.key;
      if ("Unidentified" !== t10) return t10;
    }
    return "keypress" === e10.type ? 13 === (e10 = tA(e10)) ? "Enter" : String.fromCharCode(e10) : "keydown" === e10.type || "keyup" === e10.type ? tJ[e10.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: t1, charCode: function(e10) {
    return "keypress" === e10.type ? tA(e10) : 0;
  }, keyCode: function(e10) {
    return "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  }, which: function(e10) {
    return "keypress" === e10.type ? tA(e10) : "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  } })), t3 = tI(h({}, tW, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), t4 = tI(h({}, tB, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: t1 })), t8 = tI(h({}, tj, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), t6 = tI(h({}, tW, { deltaX: function(e10) {
    return "deltaX" in e10 ? e10.deltaX : "wheelDeltaX" in e10 ? -e10.wheelDeltaX : 0;
  }, deltaY: function(e10) {
    return "deltaY" in e10 ? e10.deltaY : "wheelDeltaY" in e10 ? -e10.wheelDeltaY : "wheelDelta" in e10 ? -e10.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), t5 = tI(h({}, tj, { newState: 0, oldState: 0 })), t9 = [9, 13, 27, 32], t7 = tk && "CompositionEvent" in window, ne = null;
  tk && "documentMode" in document && (ne = document.documentMode);
  var nt = tk && "TextEvent" in window && !ne, nn = tk && (!t7 || ne && 8 < ne && 11 >= ne), nr = false;
  function na(e10, t10) {
    switch (e10) {
      case "keyup":
        return -1 !== t9.indexOf(t10.keyCode);
      case "keydown":
        return 229 !== t10.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function ni(e10) {
    return "object" == typeof (e10 = e10.detail) && "data" in e10 ? e10.data : null;
  }
  var nl = false, no = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function ns(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return "input" === t10 ? !!no[e10.type] : "textarea" === t10;
  }
  function nu(e10, t10, n10, r10) {
    ty ? tb ? tb.push(r10) : tb = [r10] : ty = r10, 0 < (t10 = un(t10, "onChange")).length && (n10 = new tU("onChange", "change", null, n10, r10), e10.push({ event: n10, listeners: t10 }));
  }
  var nc = null, nf = null;
  function nd(e10) {
    s4(e10, 0);
  }
  function np(e10) {
    if (e5(eq(e10))) return e10;
  }
  function nh(e10, t10) {
    if ("change" === e10) return t10;
  }
  var nm = false;
  if (tk) {
    if (tk) {
      var ng = "oninput" in document;
      if (!ng) {
        var nv = document.createElement("div");
        nv.setAttribute("oninput", "return;"), ng = "function" == typeof nv.oninput;
      }
      r = ng;
    } else r = false;
    nm = r && (!document.documentMode || 9 < document.documentMode);
  }
  function ny() {
    nc && (nc.detachEvent("onpropertychange", nb), nf = nc = null);
  }
  function nb(e10) {
    if ("value" === e10.propertyName && np(nf)) {
      var t10 = [];
      nu(t10, nf, e10, tv(e10)), tw(nd, t10);
    }
  }
  function n_(e10, t10, n10) {
    "focusin" === e10 ? (ny(), nc = t10, nf = n10, nc.attachEvent("onpropertychange", nb)) : "focusout" === e10 && ny();
  }
  function nS(e10) {
    if ("selectionchange" === e10 || "keyup" === e10 || "keydown" === e10) return np(nf);
  }
  function nw(e10, t10) {
    if ("click" === e10) return np(t10);
  }
  function nE(e10, t10) {
    if ("input" === e10 || "change" === e10) return np(t10);
  }
  var nk = "function" == typeof Object.is ? Object.is : function(e10, t10) {
    return e10 === t10 && (0 !== e10 || 1 / e10 == 1 / t10) || e10 != e10 && t10 != t10;
  };
  function nT(e10, t10) {
    if (nk(e10, t10)) return true;
    if ("object" != typeof e10 || null === e10 || "object" != typeof t10 || null === t10) return false;
    var n10 = Object.keys(e10), r10 = Object.keys(t10);
    if (n10.length !== r10.length) return false;
    for (r10 = 0; r10 < n10.length; r10++) {
      var a10 = n10[r10];
      if (!ee.call(t10, a10) || !nk(e10[a10], t10[a10])) return false;
    }
    return true;
  }
  function nx(e10) {
    for (; e10 && e10.firstChild; ) e10 = e10.firstChild;
    return e10;
  }
  function nP(e10, t10) {
    var n10, r10 = nx(e10);
    for (e10 = 0; r10; ) {
      if (3 === r10.nodeType) {
        if (n10 = e10 + r10.textContent.length, e10 <= t10 && n10 >= t10) return { node: r10, offset: t10 - e10 };
        e10 = n10;
      }
      e: {
        for (; r10; ) {
          if (r10.nextSibling) {
            r10 = r10.nextSibling;
            break e;
          }
          r10 = r10.parentNode;
        }
        r10 = void 0;
      }
      r10 = nx(r10);
    }
  }
  function nC(e10) {
    e10 = null != e10 && null != e10.ownerDocument && null != e10.ownerDocument.defaultView ? e10.ownerDocument.defaultView : window;
    for (var t10 = e9(e10.document); t10 instanceof e10.HTMLIFrameElement; ) {
      try {
        var n10 = "string" == typeof t10.contentWindow.location.href;
      } catch (e11) {
        n10 = false;
      }
      if (n10) e10 = t10.contentWindow;
      else break;
      t10 = e9(e10.document);
    }
    return t10;
  }
  function nN(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t10 && ("input" === t10 && ("text" === e10.type || "search" === e10.type || "tel" === e10.type || "url" === e10.type || "password" === e10.type) || "textarea" === t10 || "true" === e10.contentEditable);
  }
  var nR = tk && "documentMode" in document && 11 >= document.documentMode, nA = null, nO = null, nL = null, nI = false;
  function nD(e10, t10, n10) {
    var r10 = n10.window === n10 ? n10.document : 9 === n10.nodeType ? n10 : n10.ownerDocument;
    nI || null == nA || nA !== e9(r10) || (r10 = "selectionStart" in (r10 = nA) && nN(r10) ? { start: r10.selectionStart, end: r10.selectionEnd } : { anchorNode: (r10 = (r10.ownerDocument && r10.ownerDocument.defaultView || window).getSelection()).anchorNode, anchorOffset: r10.anchorOffset, focusNode: r10.focusNode, focusOffset: r10.focusOffset }, nL && nT(nL, r10) || (nL = r10, 0 < (r10 = un(nO, "onSelect")).length && (t10 = new tU("onSelect", "select", null, t10, n10), e10.push({ event: t10, listeners: r10 }), t10.target = nA)));
  }
  function nM(e10, t10) {
    var n10 = {};
    return n10[e10.toLowerCase()] = t10.toLowerCase(), n10["Webkit" + e10] = "webkit" + t10, n10["Moz" + e10] = "moz" + t10, n10;
  }
  var nz = { animationend: nM("Animation", "AnimationEnd"), animationiteration: nM("Animation", "AnimationIteration"), animationstart: nM("Animation", "AnimationStart"), transitionrun: nM("Transition", "TransitionRun"), transitionstart: nM("Transition", "TransitionStart"), transitioncancel: nM("Transition", "TransitionCancel"), transitionend: nM("Transition", "TransitionEnd") }, nF = {}, n$ = {};
  function nj(e10) {
    if (nF[e10]) return nF[e10];
    if (!nz[e10]) return e10;
    var t10, n10 = nz[e10];
    for (t10 in n10) if (n10.hasOwnProperty(t10) && t10 in n$) return nF[e10] = n10[t10];
    return e10;
  }
  tk && (n$ = document.createElement("div").style, "AnimationEvent" in window || (delete nz.animationend.animation, delete nz.animationiteration.animation, delete nz.animationstart.animation), "TransitionEvent" in window || delete nz.transitionend.transition);
  var nU = nj("animationend"), nB = nj("animationiteration"), nH = nj("animationstart"), nW = nj("transitionrun"), nq = nj("transitionstart"), nV = nj("transitioncancel"), nQ = nj("transitionend"), nG = /* @__PURE__ */ new Map(), nX = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function nK(e10, t10) {
    nG.set(e10, t10), eK(t10, [e10]);
  }
  nX.push("scrollEnd");
  var nY = "function" == typeof reportError ? reportError : function(e10) {
    if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
      var t10 = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: "object" == typeof e10 && null !== e10 && "string" == typeof e10.message ? String(e10.message) : String(e10), error: e10 });
      if (!window.dispatchEvent(t10)) return;
    } else if ("object" == typeof a.default && "function" == typeof a.default.emit) return void a.default.emit("uncaughtException", e10);
    console.error(e10);
  }, nJ = [], nZ = 0, n0 = 0;
  function n1() {
    for (var e10 = nZ, t10 = n0 = nZ = 0; t10 < e10; ) {
      var n10 = nJ[t10];
      nJ[t10++] = null;
      var r10 = nJ[t10];
      nJ[t10++] = null;
      var a10 = nJ[t10];
      nJ[t10++] = null;
      var i10 = nJ[t10];
      if (nJ[t10++] = null, null !== r10 && null !== a10) {
        var l10 = r10.pending;
        null === l10 ? a10.next = a10 : (a10.next = l10.next, l10.next = a10), r10.pending = a10;
      }
      0 !== i10 && n8(n10, a10, i10);
    }
  }
  function n2(e10, t10, n10, r10) {
    nJ[nZ++] = e10, nJ[nZ++] = t10, nJ[nZ++] = n10, nJ[nZ++] = r10, n0 |= r10, e10.lanes |= r10, null !== (e10 = e10.alternate) && (e10.lanes |= r10);
  }
  function n3(e10, t10, n10, r10) {
    return n2(e10, t10, n10, r10), n6(e10);
  }
  function n4(e10, t10) {
    return n2(e10, null, null, t10), n6(e10);
  }
  function n8(e10, t10, n10) {
    e10.lanes |= n10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= n10);
    for (var a10 = false, i10 = e10.return; null !== i10; ) i10.childLanes |= n10, null !== (r10 = i10.alternate) && (r10.childLanes |= n10), 22 === i10.tag && (null === (e10 = i10.stateNode) || 1 & e10._visibility || (a10 = true)), e10 = i10, i10 = i10.return;
    return 3 === e10.tag ? (i10 = e10.stateNode, a10 && null !== t10 && (a10 = 31 - eh(n10), null === (r10 = (e10 = i10.hiddenUpdates)[a10]) ? e10[a10] = [t10] : r10.push(t10), t10.lane = 536870912 | n10), i10) : null;
  }
  function n6(e10) {
    if (50 < sn) throw sn = 0, sr = null, Error(s(185));
    for (var t10 = e10.return; null !== t10; ) t10 = (e10 = t10).return;
    return 3 === e10.tag ? e10.stateNode : null;
  }
  var n5 = {};
  function n9(e10, t10, n10, r10) {
    this.tag = e10, this.key = n10, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t10, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r10, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function n7(e10, t10, n10, r10) {
    return new n9(e10, t10, n10, r10);
  }
  function re(e10) {
    return !(!(e10 = e10.prototype) || !e10.isReactComponent);
  }
  function rt(e10, t10) {
    var n10 = e10.alternate;
    return null === n10 ? ((n10 = n7(e10.tag, t10, e10.key, e10.mode)).elementType = e10.elementType, n10.type = e10.type, n10.stateNode = e10.stateNode, n10.alternate = e10, e10.alternate = n10) : (n10.pendingProps = t10, n10.type = e10.type, n10.flags = 0, n10.subtreeFlags = 0, n10.deletions = null), n10.flags = 65011712 & e10.flags, n10.childLanes = e10.childLanes, n10.lanes = e10.lanes, n10.child = e10.child, n10.memoizedProps = e10.memoizedProps, n10.memoizedState = e10.memoizedState, n10.updateQueue = e10.updateQueue, t10 = e10.dependencies, n10.dependencies = null === t10 ? null : { lanes: t10.lanes, firstContext: t10.firstContext }, n10.sibling = e10.sibling, n10.index = e10.index, n10.ref = e10.ref, n10.refCleanup = e10.refCleanup, n10;
  }
  function rn(e10, t10) {
    e10.flags &= 65011714;
    var n10 = e10.alternate;
    return null === n10 ? (e10.childLanes = 0, e10.lanes = t10, e10.child = null, e10.subtreeFlags = 0, e10.memoizedProps = null, e10.memoizedState = null, e10.updateQueue = null, e10.dependencies = null, e10.stateNode = null) : (e10.childLanes = n10.childLanes, e10.lanes = n10.lanes, e10.child = n10.child, e10.subtreeFlags = 0, e10.deletions = null, e10.memoizedProps = n10.memoizedProps, e10.memoizedState = n10.memoizedState, e10.updateQueue = n10.updateQueue, e10.type = n10.type, e10.dependencies = null === (t10 = n10.dependencies) ? null : { lanes: t10.lanes, firstContext: t10.firstContext }), e10;
  }
  function rr(e10, t10, n10, r10, a10, i10) {
    var l10 = 0;
    if (r10 = e10, "function" == typeof e10) re(e10) && (l10 = 1);
    else if ("string" == typeof e10) l10 = !(function(e11, t11, n11) {
      if (1 === n11 || null != t11.itemProp) return false;
      switch (e11) {
        case "meta":
        case "title":
          return true;
        case "style":
          if ("string" != typeof t11.precedence || "string" != typeof t11.href || "" === t11.href) break;
          return true;
        case "link":
          if ("string" != typeof t11.rel || "string" != typeof t11.href || "" === t11.href || t11.onLoad || t11.onError) break;
          if ("stylesheet" === t11.rel) return e11 = t11.disabled, "string" == typeof t11.precedence && null == e11;
          return true;
        case "script":
          if (t11.async && "function" != typeof t11.async && "symbol" != typeof t11.async && !t11.onLoad && !t11.onError && t11.src && "string" == typeof t11.src) return true;
      }
      return false;
    })(e10, n10, B.current) ? "html" === e10 || "head" === e10 || "body" === e10 ? 27 : 5 : 26;
    else e: switch (e10) {
      case C:
        return (e10 = n7(31, n10, t10, a10)).elementType = C, e10.lanes = i10, e10;
      case y:
        return ra(n10.children, a10, i10, t10);
      case b:
        l10 = 8, a10 |= 24;
        break;
      case _:
        return (e10 = n7(12, n10, t10, 2 | a10)).elementType = _, e10.lanes = i10, e10;
      case k:
        return (e10 = n7(13, n10, t10, a10)).elementType = k, e10.lanes = i10, e10;
      case T:
        return (e10 = n7(19, n10, t10, a10)).elementType = T, e10.lanes = i10, e10;
      default:
        if ("object" == typeof e10 && null !== e10) switch (e10.$$typeof) {
          case w:
            l10 = 10;
            break e;
          case S:
            l10 = 9;
            break e;
          case E:
            l10 = 11;
            break e;
          case x:
            l10 = 14;
            break e;
          case P:
            l10 = 16, r10 = null;
            break e;
        }
        l10 = 29, n10 = Error(s(130, null === e10 ? "null" : typeof e10, "")), r10 = null;
    }
    return (t10 = n7(l10, n10, t10, a10)).elementType = e10, t10.type = r10, t10.lanes = i10, t10;
  }
  function ra(e10, t10, n10, r10) {
    return (e10 = n7(7, e10, r10, t10)).lanes = n10, e10;
  }
  function ri(e10, t10, n10) {
    return (e10 = n7(6, e10, null, t10)).lanes = n10, e10;
  }
  function rl(e10) {
    var t10 = n7(18, null, null, 0);
    return t10.stateNode = e10, t10;
  }
  function ro(e10, t10, n10) {
    return (t10 = n7(4, null !== e10.children ? e10.children : [], e10.key, t10)).lanes = n10, t10.stateNode = { containerInfo: e10.containerInfo, pendingChildren: null, implementation: e10.implementation }, t10;
  }
  var rs = /* @__PURE__ */ new WeakMap();
  function ru(e10, t10) {
    if ("object" == typeof e10 && null !== e10) {
      var n10 = rs.get(e10);
      return void 0 !== n10 ? n10 : (t10 = { value: e10, source: t10, stack: Z(t10) }, rs.set(e10, t10), t10);
    }
    return { value: e10, source: t10, stack: Z(t10) };
  }
  var rc = [], rf = 0, rd = null, rp = 0, rh = [], rm = 0, rg = null, rv = 1, ry = "";
  function rb(e10, t10) {
    rc[rf++] = rp, rc[rf++] = rd, rd = e10, rp = t10;
  }
  function r_(e10, t10, n10) {
    rh[rm++] = rv, rh[rm++] = ry, rh[rm++] = rg, rg = e10;
    var r10 = rv;
    e10 = ry;
    var a10 = 32 - eh(r10) - 1;
    r10 &= ~(1 << a10), n10 += 1;
    var i10 = 32 - eh(t10) + a10;
    if (30 < i10) {
      var l10 = a10 - a10 % 5;
      i10 = (r10 & (1 << l10) - 1).toString(32), r10 >>= l10, a10 -= l10, rv = 1 << 32 - eh(t10) + a10 | n10 << a10 | r10, ry = i10 + e10;
    } else rv = 1 << i10 | n10 << a10 | r10, ry = e10;
  }
  function rS(e10) {
    null !== e10.return && (rb(e10, 1), r_(e10, 1, 0));
  }
  function rw(e10) {
    for (; e10 === rd; ) rd = rc[--rf], rc[rf] = null, rp = rc[--rf], rc[rf] = null;
    for (; e10 === rg; ) rg = rh[--rm], rh[rm] = null, ry = rh[--rm], rh[rm] = null, rv = rh[--rm], rh[rm] = null;
  }
  function rE(e10, t10) {
    rh[rm++] = rv, rh[rm++] = ry, rh[rm++] = rg, rv = t10.id, ry = t10.overflow, rg = e10;
  }
  var rk = null, rT = null, rx = false, rP = null, rC = false, rN = Error(s(519));
  function rR(e10) {
    var t10 = Error(s(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", ""));
    throw rM(ru(t10, e10)), rN;
  }
  function rA(e10) {
    var t10 = e10.stateNode, n10 = e10.type, r10 = e10.memoizedProps;
    switch (t10[eI] = e10, t10[eD] = r10, n10) {
      case "dialog":
        s8("cancel", t10), s8("close", t10);
        break;
      case "iframe":
      case "object":
      case "embed":
        s8("load", t10);
        break;
      case "video":
      case "audio":
        for (n10 = 0; n10 < s2.length; n10++) s8(s2[n10], t10);
        break;
      case "source":
        s8("error", t10);
        break;
      case "img":
      case "image":
      case "link":
        s8("error", t10), s8("load", t10);
        break;
      case "details":
        s8("toggle", t10);
        break;
      case "input":
        s8("invalid", t10), tn(t10, r10.value, r10.defaultValue, r10.checked, r10.defaultChecked, r10.type, r10.name, true);
        break;
      case "select":
        s8("invalid", t10);
        break;
      case "textarea":
        s8("invalid", t10), tl(t10, r10.value, r10.defaultValue, r10.children);
    }
    "string" != typeof (n10 = r10.children) && "number" != typeof n10 && "bigint" != typeof n10 || t10.textContent === "" + n10 || true === r10.suppressHydrationWarning || us(t10.textContent, n10) ? (null != r10.popover && (s8("beforetoggle", t10), s8("toggle", t10)), null != r10.onScroll && s8("scroll", t10), null != r10.onScrollEnd && s8("scrollend", t10), null != r10.onClick && (t10.onclick = tm), t10 = true) : t10 = false, t10 || rR(e10, true);
  }
  function rO(e10) {
    for (rk = e10.return; rk; ) switch (rk.tag) {
      case 5:
      case 31:
      case 13:
        rC = false;
        return;
      case 27:
      case 3:
        rC = true;
        return;
      default:
        rk = rk.return;
    }
  }
  function rL(e10) {
    if (e10 !== rk) return false;
    if (!rx) return rO(e10), rx = true, false;
    var t10, n10 = e10.tag;
    if ((t10 = 3 !== n10 && 27 !== n10) && ((t10 = 5 === n10) && (t10 = "form" === (t10 = e10.type) || "button" === t10 || uy(e10.type, e10.memoizedProps)), t10 = !t10), t10 && rT && rR(e10), rO(e10), 13 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null)) throw Error(s(317));
      rT = uI(e10);
    } else if (31 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null)) throw Error(s(317));
      rT = uI(e10);
    } else 27 === n10 ? (n10 = rT, uT(e10.type) ? (e10 = uL, uL = null, rT = e10) : rT = n10) : rT = rk ? uO(e10.stateNode.nextSibling) : null;
    return true;
  }
  function rI() {
    rT = rk = null, rx = false;
  }
  function rD() {
    var e10 = rP;
    return null !== e10 && (null === oJ ? oJ = e10 : oJ.push.apply(oJ, e10), rP = null), e10;
  }
  function rM(e10) {
    null === rP ? rP = [e10] : rP.push(e10);
  }
  var rz = $(null), rF = null, r$ = null;
  function rj(e10, t10, n10) {
    U(rz, t10._currentValue), t10._currentValue = n10;
  }
  function rU(e10) {
    e10._currentValue = rz.current, j(rz);
  }
  function rB(e10, t10, n10) {
    for (; null !== e10; ) {
      var r10 = e10.alternate;
      if ((e10.childLanes & t10) !== t10 ? (e10.childLanes |= t10, null !== r10 && (r10.childLanes |= t10)) : null !== r10 && (r10.childLanes & t10) !== t10 && (r10.childLanes |= t10), e10 === n10) break;
      e10 = e10.return;
    }
  }
  function rH(e10, t10, n10, r10) {
    var a10 = e10.child;
    for (null !== a10 && (a10.return = e10); null !== a10; ) {
      var i10 = a10.dependencies;
      if (null !== i10) {
        var l10 = a10.child;
        i10 = i10.firstContext;
        e: for (; null !== i10; ) {
          var o10 = i10;
          i10 = a10;
          for (var u10 = 0; u10 < t10.length; u10++) if (o10.context === t10[u10]) {
            i10.lanes |= n10, null !== (o10 = i10.alternate) && (o10.lanes |= n10), rB(i10.return, n10, e10), r10 || (l10 = null);
            break e;
          }
          i10 = o10.next;
        }
      } else if (18 === a10.tag) {
        if (null === (l10 = a10.return)) throw Error(s(341));
        l10.lanes |= n10, null !== (i10 = l10.alternate) && (i10.lanes |= n10), rB(l10, n10, e10), l10 = null;
      } else l10 = a10.child;
      if (null !== l10) l10.return = a10;
      else for (l10 = a10; null !== l10; ) {
        if (l10 === e10) {
          l10 = null;
          break;
        }
        if (null !== (a10 = l10.sibling)) {
          a10.return = l10.return, l10 = a10;
          break;
        }
        l10 = l10.return;
      }
      a10 = l10;
    }
  }
  function rW(e10, t10, n10, r10) {
    e10 = null;
    for (var a10 = t10, i10 = false; null !== a10; ) {
      if (!i10) {
        if (0 != (524288 & a10.flags)) i10 = true;
        else if (0 != (262144 & a10.flags)) break;
      }
      if (10 === a10.tag) {
        var l10 = a10.alternate;
        if (null === l10) throw Error(s(387));
        if (null !== (l10 = l10.memoizedProps)) {
          var o10 = a10.type;
          nk(a10.pendingProps.value, l10.value) || (null !== e10 ? e10.push(o10) : e10 = [o10]);
        }
      } else if (a10 === q.current) {
        if (null === (l10 = a10.alternate)) throw Error(s(387));
        l10.memoizedState.memoizedState !== a10.memoizedState.memoizedState && (null !== e10 ? e10.push(u7) : e10 = [u7]);
      }
      a10 = a10.return;
    }
    null !== e10 && rH(t10, e10, n10, r10), t10.flags |= 262144;
  }
  function rq(e10) {
    for (e10 = e10.firstContext; null !== e10; ) {
      if (!nk(e10.context._currentValue, e10.memoizedValue)) return true;
      e10 = e10.next;
    }
    return false;
  }
  function rV(e10) {
    rF = e10, r$ = null, null !== (e10 = e10.dependencies) && (e10.firstContext = null);
  }
  function rQ(e10) {
    return rX(rF, e10);
  }
  function rG(e10, t10) {
    return null === rF && rV(e10), rX(e10, t10);
  }
  function rX(e10, t10) {
    var n10 = t10._currentValue;
    if (t10 = { context: t10, memoizedValue: n10, next: null }, null === r$) {
      if (null === e10) throw Error(s(308));
      r$ = t10, e10.dependencies = { lanes: 0, firstContext: t10 }, e10.flags |= 524288;
    } else r$ = r$.next = t10;
    return n10;
  }
  var rK = "u" > typeof AbortController ? AbortController : function() {
    var e10 = [], t10 = this.signal = { aborted: false, addEventListener: function(t11, n10) {
      e10.push(n10);
    } };
    this.abort = function() {
      t10.aborted = true, e10.forEach(function(e11) {
        return e11();
      });
    };
  }, rY = i.unstable_scheduleCallback, rJ = i.unstable_NormalPriority, rZ = { $$typeof: w, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function r0() {
    return { controller: new rK(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function r1(e10) {
    e10.refCount--, 0 === e10.refCount && rY(rJ, function() {
      e10.controller.abort();
    });
  }
  var r2 = null, r3 = 0, r4 = 0, r8 = null;
  function r6() {
    if (0 == --r3 && null !== r2) {
      null !== r8 && (r8.status = "fulfilled");
      var e10 = r2;
      r2 = null, r4 = 0, r8 = null;
      for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
    }
  }
  var r5 = I.S;
  I.S = function(e10, t10) {
    o1 = ei(), "object" == typeof t10 && null !== t10 && "function" == typeof t10.then && (function(e11) {
      if (null === r2) {
        var t11 = r2 = [];
        r3 = 0, r4 = sY(), r8 = { status: "pending", value: void 0, then: function(e12) {
          t11.push(e12);
        } };
      }
      r3++, e11.then(r6, r6);
    })(t10), null !== r5 && r5(e10, t10);
  };
  var r9 = $(null);
  function r7() {
    var e10 = r9.current;
    return null !== e10 ? e10 : oM.pooledCache;
  }
  function ae(e10, t10) {
    null === t10 ? U(r9, r9.current) : U(r9, t10.pool);
  }
  function at() {
    var e10 = r7();
    return null === e10 ? null : { parent: rZ._currentValue, pool: e10 };
  }
  var an = Error(s(460)), ar = Error(s(474)), aa = Error(s(542)), ai = { then: function() {
  } };
  function al(e10) {
    return "fulfilled" === (e10 = e10.status) || "rejected" === e10;
  }
  function ao(e10, t10, n10) {
    switch (void 0 === (n10 = e10[n10]) ? e10.push(t10) : n10 !== t10 && (t10.then(tm, tm), t10 = n10), t10.status) {
      case "fulfilled":
        return t10.value;
      case "rejected":
        throw af(e10 = t10.reason), e10;
      default:
        if ("string" == typeof t10.status) t10.then(tm, tm);
        else {
          if (null !== (e10 = oM) && 100 < e10.shellSuspendCounter) throw Error(s(482));
          (e10 = t10).status = "pending", e10.then(function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "fulfilled", n11.value = e11;
            }
          }, function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "rejected", n11.reason = e11;
            }
          });
        }
        switch (t10.status) {
          case "fulfilled":
            return t10.value;
          case "rejected":
            throw af(e10 = t10.reason), e10;
        }
        throw au = t10, an;
    }
  }
  function as(e10) {
    try {
      return (0, e10._init)(e10._payload);
    } catch (e11) {
      if (null !== e11 && "object" == typeof e11 && "function" == typeof e11.then) throw au = e11, an;
      throw e11;
    }
  }
  var au = null;
  function ac() {
    if (null === au) throw Error(s(459));
    var e10 = au;
    return au = null, e10;
  }
  function af(e10) {
    if (e10 === an || e10 === aa) throw Error(s(483));
  }
  var ad = null, ap = 0;
  function ah(e10) {
    var t10 = ap;
    return ap += 1, null === ad && (ad = []), ao(ad, e10, t10);
  }
  function am(e10, t10) {
    e10.ref = void 0 !== (t10 = t10.props.ref) ? t10 : null;
  }
  function ag(e10, t10) {
    if (t10.$$typeof === m) throw Error(s(525));
    throw Error(s(31, "[object Object]" === (e10 = Object.prototype.toString.call(t10)) ? "object with keys {" + Object.keys(t10).join(", ") + "}" : e10));
  }
  function av(e10) {
    function t10(t11, n11) {
      if (e10) {
        var r11 = t11.deletions;
        null === r11 ? (t11.deletions = [n11], t11.flags |= 16) : r11.push(n11);
      }
    }
    function n10(n11, r11) {
      if (!e10) return null;
      for (; null !== r11; ) t10(n11, r11), r11 = r11.sibling;
      return null;
    }
    function r10(e11) {
      for (var t11 = /* @__PURE__ */ new Map(); null !== e11; ) null !== e11.key ? t11.set(e11.key, e11) : t11.set(e11.index, e11), e11 = e11.sibling;
      return t11;
    }
    function a10(e11, t11) {
      return (e11 = rt(e11, t11)).index = 0, e11.sibling = null, e11;
    }
    function i10(t11, n11, r11) {
      return (t11.index = r11, e10) ? null !== (r11 = t11.alternate) ? (r11 = r11.index) < n11 ? (t11.flags |= 67108866, n11) : r11 : (t11.flags |= 67108866, n11) : (t11.flags |= 1048576, n11);
    }
    function l10(t11) {
      return e10 && null === t11.alternate && (t11.flags |= 67108866), t11;
    }
    function o10(e11, t11, n11, r11) {
      return null === t11 || 6 !== t11.tag ? (t11 = ri(n11, e11.mode, r11)).return = e11 : (t11 = a10(t11, n11)).return = e11, t11;
    }
    function u10(e11, t11, n11, r11) {
      var i11 = n11.type;
      return i11 === y ? f2(e11, t11, n11.props.children, r11, n11.key) : (null !== t11 && (t11.elementType === i11 || "object" == typeof i11 && null !== i11 && i11.$$typeof === P && as(i11) === t11.type) ? am(t11 = a10(t11, n11.props), n11) : am(t11 = rr(n11.type, n11.key, n11.props, null, e11.mode, r11), n11), t11.return = e11, t11);
    }
    function c2(e11, t11, n11, r11) {
      return null === t11 || 4 !== t11.tag || t11.stateNode.containerInfo !== n11.containerInfo || t11.stateNode.implementation !== n11.implementation ? (t11 = ro(n11, e11.mode, r11)).return = e11 : (t11 = a10(t11, n11.children || [])).return = e11, t11;
    }
    function f2(e11, t11, n11, r11, i11) {
      return null === t11 || 7 !== t11.tag ? (t11 = ra(n11, e11.mode, r11, i11)).return = e11 : (t11 = a10(t11, n11)).return = e11, t11;
    }
    function d2(e11, t11, n11) {
      if ("string" == typeof t11 && "" !== t11 || "number" == typeof t11 || "bigint" == typeof t11) return (t11 = ri("" + t11, e11.mode, n11)).return = e11, t11;
      if ("object" == typeof t11 && null !== t11) {
        switch (t11.$$typeof) {
          case g:
            return am(n11 = rr(t11.type, t11.key, t11.props, null, e11.mode, n11), t11), n11.return = e11, n11;
          case v:
            return (t11 = ro(t11, e11.mode, n11)).return = e11, t11;
          case P:
            return d2(e11, t11 = as(t11), n11);
        }
        if (L(t11) || A(t11)) return (t11 = ra(t11, e11.mode, n11, null)).return = e11, t11;
        if ("function" == typeof t11.then) return d2(e11, ah(t11), n11);
        if (t11.$$typeof === w) return d2(e11, rG(e11, t11), n11);
        ag(e11, t11);
      }
      return null;
    }
    function p2(e11, t11, n11, r11) {
      var a11 = null !== t11 ? t11.key : null;
      if ("string" == typeof n11 && "" !== n11 || "number" == typeof n11 || "bigint" == typeof n11) return null !== a11 ? null : o10(e11, t11, "" + n11, r11);
      if ("object" == typeof n11 && null !== n11) {
        switch (n11.$$typeof) {
          case g:
            return n11.key === a11 ? u10(e11, t11, n11, r11) : null;
          case v:
            return n11.key === a11 ? c2(e11, t11, n11, r11) : null;
          case P:
            return p2(e11, t11, n11 = as(n11), r11);
        }
        if (L(n11) || A(n11)) return null !== a11 ? null : f2(e11, t11, n11, r11, null);
        if ("function" == typeof n11.then) return p2(e11, t11, ah(n11), r11);
        if (n11.$$typeof === w) return p2(e11, t11, rG(e11, n11), r11);
        ag(e11, n11);
      }
      return null;
    }
    function h2(e11, t11, n11, r11, a11) {
      if ("string" == typeof r11 && "" !== r11 || "number" == typeof r11 || "bigint" == typeof r11) return o10(t11, e11 = e11.get(n11) || null, "" + r11, a11);
      if ("object" == typeof r11 && null !== r11) {
        switch (r11.$$typeof) {
          case g:
            return u10(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, a11);
          case v:
            return c2(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, a11);
          case P:
            return h2(e11, t11, n11, r11 = as(r11), a11);
        }
        if (L(r11) || A(r11)) return f2(t11, e11 = e11.get(n11) || null, r11, a11, null);
        if ("function" == typeof r11.then) return h2(e11, t11, n11, ah(r11), a11);
        if (r11.$$typeof === w) return h2(e11, t11, n11, rG(t11, r11), a11);
        ag(t11, r11);
      }
      return null;
    }
    return function(o11, u11, c3, f3) {
      try {
        ap = 0;
        var m2 = (function o12(u12, c4, f4, m3) {
          if ("object" == typeof f4 && null !== f4 && f4.type === y && null === f4.key && (f4 = f4.props.children), "object" == typeof f4 && null !== f4) {
            switch (f4.$$typeof) {
              case g:
                e: {
                  for (var b3 = f4.key; null !== c4; ) {
                    if (c4.key === b3) {
                      if ((b3 = f4.type) === y) {
                        if (7 === c4.tag) {
                          n10(u12, c4.sibling), (m3 = a10(c4, f4.props.children)).return = u12, u12 = m3;
                          break e;
                        }
                      } else if (c4.elementType === b3 || "object" == typeof b3 && null !== b3 && b3.$$typeof === P && as(b3) === c4.type) {
                        n10(u12, c4.sibling), am(m3 = a10(c4, f4.props), f4), m3.return = u12, u12 = m3;
                        break e;
                      }
                      n10(u12, c4);
                      break;
                    }
                    t10(u12, c4), c4 = c4.sibling;
                  }
                  f4.type === y ? (m3 = ra(f4.props.children, u12.mode, m3, f4.key)).return = u12 : (am(m3 = rr(f4.type, f4.key, f4.props, null, u12.mode, m3), f4), m3.return = u12), u12 = m3;
                }
                return l10(u12);
              case v:
                e: {
                  for (b3 = f4.key; null !== c4; ) {
                    if (c4.key === b3) if (4 === c4.tag && c4.stateNode.containerInfo === f4.containerInfo && c4.stateNode.implementation === f4.implementation) {
                      n10(u12, c4.sibling), (m3 = a10(c4, f4.children || [])).return = u12, u12 = m3;
                      break e;
                    } else {
                      n10(u12, c4);
                      break;
                    }
                    t10(u12, c4), c4 = c4.sibling;
                  }
                  (m3 = ro(f4, u12.mode, m3)).return = u12, u12 = m3;
                }
                return l10(u12);
              case P:
                return o12(u12, c4, f4 = as(f4), m3);
            }
            if (L(f4)) return (function(a11, l11, o13, s10) {
              for (var u13 = null, c5 = null, f5 = l11, m4 = l11 = 0, g2 = null; null !== f5 && m4 < o13.length; m4++) {
                f5.index > m4 ? (g2 = f5, f5 = null) : g2 = f5.sibling;
                var v2 = p2(a11, f5, o13[m4], s10);
                if (null === v2) {
                  null === f5 && (f5 = g2);
                  break;
                }
                e10 && f5 && null === v2.alternate && t10(a11, f5), l11 = i10(v2, l11, m4), null === c5 ? u13 = v2 : c5.sibling = v2, c5 = v2, f5 = g2;
              }
              if (m4 === o13.length) return n10(a11, f5), rx && rb(a11, m4), u13;
              if (null === f5) {
                for (; m4 < o13.length; m4++) null !== (f5 = d2(a11, o13[m4], s10)) && (l11 = i10(f5, l11, m4), null === c5 ? u13 = f5 : c5.sibling = f5, c5 = f5);
                return rx && rb(a11, m4), u13;
              }
              for (f5 = r10(f5); m4 < o13.length; m4++) null !== (g2 = h2(f5, a11, m4, o13[m4], s10)) && (e10 && null !== g2.alternate && f5.delete(null === g2.key ? m4 : g2.key), l11 = i10(g2, l11, m4), null === c5 ? u13 = g2 : c5.sibling = g2, c5 = g2);
              return e10 && f5.forEach(function(e11) {
                return t10(a11, e11);
              }), rx && rb(a11, m4), u13;
            })(u12, c4, f4, m3);
            if (A(f4)) {
              if ("function" != typeof (b3 = A(f4))) throw Error(s(150));
              return (function(a11, l11, o13, u13) {
                if (null == o13) throw Error(s(151));
                for (var c5 = null, f5 = null, m4 = l11, g2 = l11 = 0, v2 = null, y2 = o13.next(); null !== m4 && !y2.done; g2++, y2 = o13.next()) {
                  m4.index > g2 ? (v2 = m4, m4 = null) : v2 = m4.sibling;
                  var b4 = p2(a11, m4, y2.value, u13);
                  if (null === b4) {
                    null === m4 && (m4 = v2);
                    break;
                  }
                  e10 && m4 && null === b4.alternate && t10(a11, m4), l11 = i10(b4, l11, g2), null === f5 ? c5 = b4 : f5.sibling = b4, f5 = b4, m4 = v2;
                }
                if (y2.done) return n10(a11, m4), rx && rb(a11, g2), c5;
                if (null === m4) {
                  for (; !y2.done; g2++, y2 = o13.next()) null !== (y2 = d2(a11, y2.value, u13)) && (l11 = i10(y2, l11, g2), null === f5 ? c5 = y2 : f5.sibling = y2, f5 = y2);
                  return rx && rb(a11, g2), c5;
                }
                for (m4 = r10(m4); !y2.done; g2++, y2 = o13.next()) null !== (y2 = h2(m4, a11, g2, y2.value, u13)) && (e10 && null !== y2.alternate && m4.delete(null === y2.key ? g2 : y2.key), l11 = i10(y2, l11, g2), null === f5 ? c5 = y2 : f5.sibling = y2, f5 = y2);
                return e10 && m4.forEach(function(e11) {
                  return t10(a11, e11);
                }), rx && rb(a11, g2), c5;
              })(u12, c4, f4 = b3.call(f4), m3);
            }
            if ("function" == typeof f4.then) return o12(u12, c4, ah(f4), m3);
            if (f4.$$typeof === w) return o12(u12, c4, rG(u12, f4), m3);
            ag(u12, f4);
          }
          return "string" == typeof f4 && "" !== f4 || "number" == typeof f4 || "bigint" == typeof f4 ? (f4 = "" + f4, null !== c4 && 6 === c4.tag ? (n10(u12, c4.sibling), (m3 = a10(c4, f4)).return = u12) : (n10(u12, c4), (m3 = ri(f4, u12.mode, m3)).return = u12), l10(u12 = m3)) : n10(u12, c4);
        })(o11, u11, c3, f3);
        return ad = null, m2;
      } catch (e11) {
        if (e11 === an || e11 === aa) throw e11;
        var b2 = n7(29, e11, null, o11.mode);
        return b2.lanes = f3, b2.return = o11, b2;
      } finally {
      }
    };
  }
  var ay = av(true), ab = av(false), a_ = false;
  function aS(e10) {
    e10.updateQueue = { baseState: e10.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function aw(e10, t10) {
    e10 = e10.updateQueue, t10.updateQueue === e10 && (t10.updateQueue = { baseState: e10.baseState, firstBaseUpdate: e10.firstBaseUpdate, lastBaseUpdate: e10.lastBaseUpdate, shared: e10.shared, callbacks: null });
  }
  function aE(e10) {
    return { lane: e10, tag: 0, payload: null, callback: null, next: null };
  }
  function ak(e10, t10, n10) {
    var r10 = e10.updateQueue;
    if (null === r10) return null;
    if (r10 = r10.shared, 0 != (2 & oD)) {
      var a10 = r10.pending;
      return null === a10 ? t10.next = t10 : (t10.next = a10.next, a10.next = t10), r10.pending = t10, t10 = n6(e10), n8(e10, null, n10), t10;
    }
    return n2(e10, r10, t10, n10), n6(e10);
  }
  function aT(e10, t10, n10) {
    if (null !== (t10 = t10.updateQueue) && (t10 = t10.shared, 0 != (4194048 & n10))) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, n10 |= r10, t10.lanes = n10, eP(e10, n10);
    }
  }
  function ax(e10, t10) {
    var n10 = e10.updateQueue, r10 = e10.alternate;
    if (null !== r10 && n10 === (r10 = r10.updateQueue)) {
      var a10 = null, i10 = null;
      if (null !== (n10 = n10.firstBaseUpdate)) {
        do {
          var l10 = { lane: n10.lane, tag: n10.tag, payload: n10.payload, callback: null, next: null };
          null === i10 ? a10 = i10 = l10 : i10 = i10.next = l10, n10 = n10.next;
        } while (null !== n10);
        null === i10 ? a10 = i10 = t10 : i10 = i10.next = t10;
      } else a10 = i10 = t10;
      n10 = { baseState: r10.baseState, firstBaseUpdate: a10, lastBaseUpdate: i10, shared: r10.shared, callbacks: r10.callbacks }, e10.updateQueue = n10;
      return;
    }
    null === (e10 = n10.lastBaseUpdate) ? n10.firstBaseUpdate = t10 : e10.next = t10, n10.lastBaseUpdate = t10;
  }
  var aP = false;
  function aC() {
    if (aP) {
      var e10 = r8;
      if (null !== e10) throw e10;
    }
  }
  function aN(e10, t10, n10, r10) {
    aP = false;
    var a10 = e10.updateQueue;
    a_ = false;
    var i10 = a10.firstBaseUpdate, l10 = a10.lastBaseUpdate, o10 = a10.shared.pending;
    if (null !== o10) {
      a10.shared.pending = null;
      var s10 = o10, u10 = s10.next;
      s10.next = null, null === l10 ? i10 = u10 : l10.next = u10, l10 = s10;
      var c2 = e10.alternate;
      null !== c2 && (o10 = (c2 = c2.updateQueue).lastBaseUpdate) !== l10 && (null === o10 ? c2.firstBaseUpdate = u10 : o10.next = u10, c2.lastBaseUpdate = s10);
    }
    if (null !== i10) {
      var f2 = a10.baseState;
      for (l10 = 0, c2 = u10 = s10 = null, o10 = i10; ; ) {
        var d2 = -536870913 & o10.lane, p2 = d2 !== o10.lane;
        if (p2 ? (oF & d2) === d2 : (r10 & d2) === d2) {
          0 !== d2 && d2 === r4 && (aP = true), null !== c2 && (c2 = c2.next = { lane: 0, tag: o10.tag, payload: o10.payload, callback: null, next: null });
          e: {
            var m2 = e10, g2 = o10;
            switch (d2 = t10, g2.tag) {
              case 1:
                if ("function" == typeof (m2 = g2.payload)) {
                  f2 = m2.call(n10, f2, d2);
                  break e;
                }
                f2 = m2;
                break e;
              case 3:
                m2.flags = -65537 & m2.flags | 128;
              case 0:
                if (null == (d2 = "function" == typeof (m2 = g2.payload) ? m2.call(n10, f2, d2) : m2)) break e;
                f2 = h({}, f2, d2);
                break e;
              case 2:
                a_ = true;
            }
          }
          null !== (d2 = o10.callback) && (e10.flags |= 64, p2 && (e10.flags |= 8192), null === (p2 = a10.callbacks) ? a10.callbacks = [d2] : p2.push(d2));
        } else p2 = { lane: d2, tag: o10.tag, payload: o10.payload, callback: o10.callback, next: null }, null === c2 ? (u10 = c2 = p2, s10 = f2) : c2 = c2.next = p2, l10 |= d2;
        if (null === (o10 = o10.next)) if (null === (o10 = a10.shared.pending)) break;
        else o10 = (p2 = o10).next, p2.next = null, a10.lastBaseUpdate = p2, a10.shared.pending = null;
      }
      null === c2 && (s10 = f2), a10.baseState = s10, a10.firstBaseUpdate = u10, a10.lastBaseUpdate = c2, null === i10 && (a10.shared.lanes = 0), oV |= l10, e10.lanes = l10, e10.memoizedState = f2;
    }
  }
  function aR(e10, t10) {
    if ("function" != typeof e10) throw Error(s(191, e10));
    e10.call(t10);
  }
  function aA(e10, t10) {
    var n10 = e10.callbacks;
    if (null !== n10) for (e10.callbacks = null, e10 = 0; e10 < n10.length; e10++) aR(n10[e10], t10);
  }
  var aO = $(null), aL = $(0);
  function aI(e10, t10) {
    U(aL, e10 = oW), U(aO, t10), oW = e10 | t10.baseLanes;
  }
  function aD() {
    U(aL, oW), U(aO, aO.current);
  }
  function aM() {
    oW = aL.current, j(aO), j(aL);
  }
  var az = $(null), aF = null;
  function a$(e10) {
    var t10 = e10.alternate;
    U(aW, 1 & aW.current), U(az, e10), null === aF && (null === t10 || null !== aO.current ? aF = e10 : null !== t10.memoizedState && (aF = e10));
  }
  function aj(e10) {
    U(aW, aW.current), U(az, e10), null === aF && (aF = e10);
  }
  function aU(e10) {
    22 === e10.tag ? (U(aW, aW.current), U(az, e10), null === aF && (aF = e10)) : aB();
  }
  function aB() {
    U(aW, aW.current), U(az, az.current);
  }
  function aH(e10) {
    j(az), aF === e10 && (aF = null), j(aW);
  }
  var aW = $(0);
  function aq(e10) {
    for (var t10 = e10; null !== t10; ) {
      if (13 === t10.tag) {
        var n10 = t10.memoizedState;
        if (null !== n10 && (null === (n10 = n10.dehydrated) || uR(n10) || uA(n10))) return t10;
      } else if (19 === t10.tag && ("forwards" === t10.memoizedProps.revealOrder || "backwards" === t10.memoizedProps.revealOrder || "unstable_legacy-backwards" === t10.memoizedProps.revealOrder || "together" === t10.memoizedProps.revealOrder)) {
        if (0 != (128 & t10.flags)) return t10;
      } else if (null !== t10.child) {
        t10.child.return = t10, t10 = t10.child;
        continue;
      }
      if (t10 === e10) break;
      for (; null === t10.sibling; ) {
        if (null === t10.return || t10.return === e10) return null;
        t10 = t10.return;
      }
      t10.sibling.return = t10.return, t10 = t10.sibling;
    }
    return null;
  }
  var aV = 0, aQ = null, aG = null, aX = null, aK = false, aY = false, aJ = false, aZ = 0, a0 = 0, a1 = null, a2 = 0;
  function a3() {
    throw Error(s(321));
  }
  function a4(e10, t10) {
    if (null === t10) return false;
    for (var n10 = 0; n10 < t10.length && n10 < e10.length; n10++) if (!nk(e10[n10], t10[n10])) return false;
    return true;
  }
  function a8(e10, t10, n10, r10, a10, i10) {
    return aV = i10, aQ = t10, t10.memoizedState = null, t10.updateQueue = null, t10.lanes = 0, I.H = null === e10 || null === e10.memoizedState ? lr : la, aJ = false, i10 = n10(r10, a10), aJ = false, aY && (i10 = a5(t10, n10, r10, a10)), a6(e10), i10;
  }
  function a6(e10) {
    I.H = ln;
    var t10 = null !== aG && null !== aG.next;
    if (aV = 0, aX = aG = aQ = null, aK = false, a0 = 0, a1 = null, t10) throw Error(s(300));
    null === e10 || l_ || null !== (e10 = e10.dependencies) && rq(e10) && (l_ = true);
  }
  function a5(e10, t10, n10, r10) {
    aQ = e10;
    var a10 = 0;
    do {
      if (aY && (a1 = null), a0 = 0, aY = false, 25 <= a10) throw Error(s(301));
      if (a10 += 1, aX = aG = null, null != e10.updateQueue) {
        var i10 = e10.updateQueue;
        i10.lastEffect = null, i10.events = null, i10.stores = null, null != i10.memoCache && (i10.memoCache.index = 0);
      }
      I.H = li, i10 = t10(n10, r10);
    } while (aY);
    return i10;
  }
  function a9() {
    var e10 = I.H, t10 = e10.useState()[0];
    return t10 = "function" == typeof t10.then ? il(t10) : t10, e10 = e10.useState()[0], (null !== aG ? aG.memoizedState : null) !== e10 && (aQ.flags |= 1024), t10;
  }
  function a7() {
    var e10 = 0 !== aZ;
    return aZ = 0, e10;
  }
  function ie(e10, t10, n10) {
    t10.updateQueue = e10.updateQueue, t10.flags &= -2053, e10.lanes &= ~n10;
  }
  function it(e10) {
    if (aK) {
      for (e10 = e10.memoizedState; null !== e10; ) {
        var t10 = e10.queue;
        null !== t10 && (t10.pending = null), e10 = e10.next;
      }
      aK = false;
    }
    aV = 0, aX = aG = aQ = null, aY = false, a0 = aZ = 0, a1 = null;
  }
  function ir() {
    var e10 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return null === aX ? aQ.memoizedState = aX = e10 : aX = aX.next = e10, aX;
  }
  function ia() {
    if (null === aG) {
      var e10 = aQ.alternate;
      e10 = null !== e10 ? e10.memoizedState : null;
    } else e10 = aG.next;
    var t10 = null === aX ? aQ.memoizedState : aX.next;
    if (null !== t10) aX = t10, aG = e10;
    else {
      if (null === e10) {
        if (null === aQ.alternate) throw Error(s(467));
        throw Error(s(310));
      }
      e10 = { memoizedState: (aG = e10).memoizedState, baseState: aG.baseState, baseQueue: aG.baseQueue, queue: aG.queue, next: null }, null === aX ? aQ.memoizedState = aX = e10 : aX = aX.next = e10;
    }
    return aX;
  }
  function ii() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function il(e10) {
    var t10 = a0;
    return a0 += 1, null === a1 && (a1 = []), e10 = ao(a1, e10, t10), t10 = aQ, null === (null === aX ? t10.memoizedState : aX.next) && (I.H = null === (t10 = t10.alternate) || null === t10.memoizedState ? lr : la), e10;
  }
  function io(e10) {
    if (null !== e10 && "object" == typeof e10) {
      if ("function" == typeof e10.then) return il(e10);
      if (e10.$$typeof === w) return rQ(e10);
    }
    throw Error(s(438, String(e10)));
  }
  function is(e10) {
    var t10 = null, n10 = aQ.updateQueue;
    if (null !== n10 && (t10 = n10.memoCache), null == t10) {
      var r10 = aQ.alternate;
      null !== r10 && null !== (r10 = r10.updateQueue) && null != (r10 = r10.memoCache) && (t10 = { data: r10.data.map(function(e11) {
        return e11.slice();
      }), index: 0 });
    }
    if (null == t10 && (t10 = { data: [], index: 0 }), null === n10 && (n10 = ii(), aQ.updateQueue = n10), n10.memoCache = t10, void 0 === (n10 = t10.data[t10.index])) for (n10 = t10.data[t10.index] = Array(e10), r10 = 0; r10 < e10; r10++) n10[r10] = N;
    return t10.index++, n10;
  }
  function iu(e10, t10) {
    return "function" == typeof t10 ? t10(e10) : t10;
  }
  function ic(e10) {
    return id(ia(), aG, e10);
  }
  function id(e10, t10, n10) {
    var r10 = e10.queue;
    if (null === r10) throw Error(s(311));
    r10.lastRenderedReducer = n10;
    var a10 = e10.baseQueue, i10 = r10.pending;
    if (null !== i10) {
      if (null !== a10) {
        var l10 = a10.next;
        a10.next = i10.next, i10.next = l10;
      }
      t10.baseQueue = a10 = i10, r10.pending = null;
    }
    if (i10 = e10.baseState, null === a10) e10.memoizedState = i10;
    else {
      t10 = a10.next;
      var o10 = l10 = null, u10 = null, c2 = t10, f2 = false;
      do {
        var d2 = -536870913 & c2.lane;
        if (d2 !== c2.lane ? (oF & d2) === d2 : (aV & d2) === d2) {
          var p2 = c2.revertLane;
          if (0 === p2) null !== u10 && (u10 = u10.next = { lane: 0, revertLane: 0, gesture: null, action: c2.action, hasEagerState: c2.hasEagerState, eagerState: c2.eagerState, next: null }), d2 === r4 && (f2 = true);
          else if ((aV & p2) === p2) {
            c2 = c2.next, p2 === r4 && (f2 = true);
            continue;
          } else d2 = { lane: 0, revertLane: c2.revertLane, gesture: null, action: c2.action, hasEagerState: c2.hasEagerState, eagerState: c2.eagerState, next: null }, null === u10 ? (o10 = u10 = d2, l10 = i10) : u10 = u10.next = d2, aQ.lanes |= p2, oV |= p2;
          d2 = c2.action, aJ && n10(i10, d2), i10 = c2.hasEagerState ? c2.eagerState : n10(i10, d2);
        } else p2 = { lane: d2, revertLane: c2.revertLane, gesture: c2.gesture, action: c2.action, hasEagerState: c2.hasEagerState, eagerState: c2.eagerState, next: null }, null === u10 ? (o10 = u10 = p2, l10 = i10) : u10 = u10.next = p2, aQ.lanes |= d2, oV |= d2;
        c2 = c2.next;
      } while (null !== c2 && c2 !== t10);
      if (null === u10 ? l10 = i10 : u10.next = o10, !nk(i10, e10.memoizedState) && (l_ = true, f2 && null !== (n10 = r8))) throw n10;
      e10.memoizedState = i10, e10.baseState = l10, e10.baseQueue = u10, r10.lastRenderedState = i10;
    }
    return null === a10 && (r10.lanes = 0), [e10.memoizedState, r10.dispatch];
  }
  function ip(e10) {
    var t10 = ia(), n10 = t10.queue;
    if (null === n10) throw Error(s(311));
    n10.lastRenderedReducer = e10;
    var r10 = n10.dispatch, a10 = n10.pending, i10 = t10.memoizedState;
    if (null !== a10) {
      n10.pending = null;
      var l10 = a10 = a10.next;
      do
        i10 = e10(i10, l10.action), l10 = l10.next;
      while (l10 !== a10);
      nk(i10, t10.memoizedState) || (l_ = true), t10.memoizedState = i10, null === t10.baseQueue && (t10.baseState = i10), n10.lastRenderedState = i10;
    }
    return [i10, r10];
  }
  function ih(e10, t10, n10) {
    var r10 = aQ, a10 = ia(), i10 = rx;
    if (i10) {
      if (void 0 === n10) throw Error(s(407));
      n10 = n10();
    } else n10 = t10();
    var l10 = !nk((aG || a10).memoizedState, n10);
    if (l10 && (a10.memoizedState = n10, l_ = true), a10 = a10.queue, i$(iv.bind(null, r10, a10, e10), [e10]), a10.getSnapshot !== t10 || l10 || null !== aX && 1 & aX.memoizedState.tag) {
      if (r10.flags |= 2048, iI(9, { destroy: void 0 }, ig.bind(null, r10, a10, n10, t10), null), null === oM) throw Error(s(349));
      i10 || 0 != (127 & aV) || im(r10, t10, n10);
    }
    return n10;
  }
  function im(e10, t10, n10) {
    e10.flags |= 16384, e10 = { getSnapshot: t10, value: n10 }, null === (t10 = aQ.updateQueue) ? (t10 = ii(), aQ.updateQueue = t10, t10.stores = [e10]) : null === (n10 = t10.stores) ? t10.stores = [e10] : n10.push(e10);
  }
  function ig(e10, t10, n10, r10) {
    t10.value = n10, t10.getSnapshot = r10, iy(t10) && ib(e10);
  }
  function iv(e10, t10, n10) {
    return n10(function() {
      iy(t10) && ib(e10);
    });
  }
  function iy(e10) {
    var t10 = e10.getSnapshot;
    e10 = e10.value;
    try {
      var n10 = t10();
      return !nk(e10, n10);
    } catch (e11) {
      return true;
    }
  }
  function ib(e10) {
    var t10 = n4(e10, 2);
    null !== t10 && sl(t10, e10, 2);
  }
  function i_(e10) {
    var t10 = ir();
    return "function" == typeof e10 && (e10 = e10()), t10.memoizedState = t10.baseState = e10, t10.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: iu, lastRenderedState: e10 }, t10;
  }
  function iS(e10, t10, n10, r10) {
    return e10.baseState = n10, id(e10, aG, "function" == typeof r10 ? r10 : iu);
  }
  function iw(e10, t10, n10, r10, a10) {
    if (i7(e10)) throw Error(s(485));
    if (null !== (e10 = t10.action)) {
      var i10 = { payload: a10, action: e10, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(e11) {
        i10.listeners.push(e11);
      } };
      null !== I.T ? n10(true) : i10.isTransition = false, r10(i10), null === (n10 = t10.pending) ? (i10.next = t10.pending = i10, iE(t10, i10)) : (i10.next = n10.next, t10.pending = n10.next = i10);
    }
  }
  function iE(e10, t10) {
    var n10 = t10.action, r10 = t10.payload, a10 = e10.state;
    if (t10.isTransition) {
      var i10 = I.T, l10 = {};
      I.T = l10;
      try {
        var o10 = n10(a10, r10), s10 = I.S;
        null !== s10 && s10(l10, o10), ik(e10, t10, o10);
      } catch (n11) {
        ix(e10, t10, n11);
      } finally {
        null !== i10 && null !== l10.types && (i10.types = l10.types), I.T = i10;
      }
    } else try {
      i10 = n10(a10, r10), ik(e10, t10, i10);
    } catch (n11) {
      ix(e10, t10, n11);
    }
  }
  function ik(e10, t10, n10) {
    null !== n10 && "object" == typeof n10 && "function" == typeof n10.then ? n10.then(function(n11) {
      iT(e10, t10, n11);
    }, function(n11) {
      return ix(e10, t10, n11);
    }) : iT(e10, t10, n10);
  }
  function iT(e10, t10, n10) {
    t10.status = "fulfilled", t10.value = n10, iP(t10), e10.state = n10, null !== (t10 = e10.pending) && ((n10 = t10.next) === t10 ? e10.pending = null : (n10 = n10.next, t10.next = n10, iE(e10, n10)));
  }
  function ix(e10, t10, n10) {
    var r10 = e10.pending;
    if (e10.pending = null, null !== r10) {
      r10 = r10.next;
      do
        t10.status = "rejected", t10.reason = n10, iP(t10), t10 = t10.next;
      while (t10 !== r10);
    }
    e10.action = null;
  }
  function iP(e10) {
    e10 = e10.listeners;
    for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
  }
  function iC(e10, t10) {
    return t10;
  }
  function iN(e10, t10) {
    if (rx) {
      var n10 = oM.formState;
      if (null !== n10) {
        e: {
          var r10 = aQ;
          if (rx) {
            if (rT) {
              t: {
                for (var a10 = rT, i10 = rC; 8 !== a10.nodeType; ) if (!i10 || null === (a10 = uO(a10.nextSibling))) {
                  a10 = null;
                  break t;
                }
                a10 = "F!" === (i10 = a10.data) || "F" === i10 ? a10 : null;
              }
              if (a10) {
                rT = uO(a10.nextSibling), r10 = "F!" === a10.data;
                break e;
              }
            }
            rR(r10);
          }
          r10 = false;
        }
        r10 && (t10 = n10[0]);
      }
    }
    return (n10 = ir()).memoizedState = n10.baseState = t10, r10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: iC, lastRenderedState: t10 }, n10.queue = r10, n10 = i6.bind(null, aQ, r10), r10.dispatch = n10, r10 = i_(false), i10 = i9.bind(null, aQ, false, r10.queue), r10 = ir(), a10 = { state: t10, dispatch: null, action: e10, pending: null }, r10.queue = a10, n10 = iw.bind(null, aQ, a10, i10, n10), a10.dispatch = n10, r10.memoizedState = e10, [t10, n10, false];
  }
  function iR(e10) {
    return iA(ia(), aG, e10);
  }
  function iA(e10, t10, n10) {
    if (t10 = id(e10, t10, iC)[0], e10 = ic(iu)[0], "object" == typeof t10 && null !== t10 && "function" == typeof t10.then) try {
      var r10 = il(t10);
    } catch (e11) {
      if (e11 === an) throw aa;
      throw e11;
    }
    else r10 = t10;
    var a10 = (t10 = ia()).queue, i10 = a10.dispatch;
    return n10 !== t10.memoizedState && (aQ.flags |= 2048, iI(9, { destroy: void 0 }, iO.bind(null, a10, n10), null)), [r10, i10, e10];
  }
  function iO(e10, t10) {
    e10.action = t10;
  }
  function iL(e10) {
    var t10 = ia(), n10 = aG;
    if (null !== n10) return iA(t10, n10, e10);
    ia(), t10 = t10.memoizedState;
    var r10 = (n10 = ia()).queue.dispatch;
    return n10.memoizedState = e10, [t10, r10, false];
  }
  function iI(e10, t10, n10, r10) {
    return e10 = { tag: e10, create: n10, deps: r10, inst: t10, next: null }, null === (t10 = aQ.updateQueue) && (t10 = ii(), aQ.updateQueue = t10), null === (n10 = t10.lastEffect) ? t10.lastEffect = e10.next = e10 : (r10 = n10.next, n10.next = e10, e10.next = r10, t10.lastEffect = e10), e10;
  }
  function iD() {
    return ia().memoizedState;
  }
  function iM(e10, t10, n10, r10) {
    var a10 = ir();
    aQ.flags |= e10, a10.memoizedState = iI(1 | t10, { destroy: void 0 }, n10, void 0 === r10 ? null : r10);
  }
  function iz(e10, t10, n10, r10) {
    var a10 = ia();
    r10 = void 0 === r10 ? null : r10;
    var i10 = a10.memoizedState.inst;
    null !== aG && null !== r10 && a4(r10, aG.memoizedState.deps) ? a10.memoizedState = iI(t10, i10, n10, r10) : (aQ.flags |= e10, a10.memoizedState = iI(1 | t10, i10, n10, r10));
  }
  function iF(e10, t10) {
    iM(8390656, 8, e10, t10);
  }
  function i$(e10, t10) {
    iz(2048, 8, e10, t10);
  }
  function ij(e10) {
    var t10 = ia().memoizedState, n10 = { ref: t10, nextImpl: e10 };
    aQ.flags |= 4;
    var r10 = aQ.updateQueue;
    if (null === r10) r10 = ii(), aQ.updateQueue = r10, r10.events = [n10];
    else {
      var a10 = r10.events;
      null === a10 ? r10.events = [n10] : a10.push(n10);
    }
    return function() {
      if (0 != (2 & oD)) throw Error(s(440));
      return t10.impl.apply(void 0, arguments);
    };
  }
  function iU(e10, t10) {
    return iz(4, 2, e10, t10);
  }
  function iB(e10, t10) {
    return iz(4, 4, e10, t10);
  }
  function iH(e10, t10) {
    if ("function" == typeof t10) {
      var n10 = t10(e10 = e10());
      return function() {
        "function" == typeof n10 ? n10() : t10(null);
      };
    }
    if (null != t10) return t10.current = e10 = e10(), function() {
      t10.current = null;
    };
  }
  function iW(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, iz(4, 4, iH.bind(null, t10, e10), n10);
  }
  function iq() {
  }
  function iV(e10, t10) {
    var n10 = ia();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    return null !== t10 && a4(t10, r10[1]) ? r10[0] : (n10.memoizedState = [e10, t10], e10);
  }
  function iQ(e10, t10) {
    var n10 = ia();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    return null !== t10 && a4(t10, r10[1]) ? r10[0] : (n10.memoizedState = [r10 = e10(), t10], r10);
  }
  function iG(e10, t10, n10) {
    return void 0 === n10 || 0 != (1073741824 & aV) && 0 == (261930 & oF) ? e10.memoizedState = t10 : (e10.memoizedState = n10, e10 = si(), aQ.lanes |= e10, oV |= e10, n10);
  }
  function iX(e10, t10, n10, r10) {
    return nk(n10, t10) ? n10 : null !== aO.current ? (nk(e10 = iG(e10, n10, r10), t10) || (l_ = true), e10) : 0 == (42 & aV) || 0 != (1073741824 & aV) && 0 == (261930 & oF) ? (l_ = true, e10.memoizedState = n10) : (e10 = si(), aQ.lanes |= e10, oV |= e10, t10);
  }
  function iK(e10, t10, n10, r10, a10) {
    var i10 = D.p;
    D.p = 0 !== i10 && 8 > i10 ? i10 : 8;
    var l10 = I.T, o10 = {};
    I.T = o10, i9(e10, false, t10, n10);
    try {
      var s10 = a10(), u10 = I.S;
      if (null !== u10 && u10(o10, s10), null !== s10 && "object" == typeof s10 && "function" == typeof s10.then) {
        var c2, f2, d2 = (c2 = [], f2 = { status: "pending", value: null, reason: null, then: function(e11) {
          c2.push(e11);
        } }, s10.then(function() {
          f2.status = "fulfilled", f2.value = r10;
          for (var e11 = 0; e11 < c2.length; e11++) (0, c2[e11])(r10);
        }, function(e11) {
          for (f2.status = "rejected", f2.reason = e11, e11 = 0; e11 < c2.length; e11++) (0, c2[e11])(void 0);
        }), f2);
        i5(e10, t10, d2, sa());
      } else i5(e10, t10, r10, sa());
    } catch (n11) {
      i5(e10, t10, { then: function() {
      }, status: "rejected", reason: n11 }, sa());
    } finally {
      D.p = i10, null !== l10 && null !== o10.types && (l10.types = o10.types), I.T = l10;
    }
  }
  function iY() {
  }
  function iJ(e10, t10, n10, r10) {
    if (5 !== e10.tag) throw Error(s(476));
    var a10 = iZ(e10).queue;
    iK(e10, a10, t10, M, null === n10 ? iY : function() {
      return i0(e10), n10(r10);
    });
  }
  function iZ(e10) {
    var t10 = e10.memoizedState;
    if (null !== t10) return t10;
    var n10 = {};
    return (t10 = { memoizedState: M, baseState: M, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: iu, lastRenderedState: M }, next: null }).next = { memoizedState: n10, baseState: n10, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: iu, lastRenderedState: n10 }, next: null }, e10.memoizedState = t10, null !== (e10 = e10.alternate) && (e10.memoizedState = t10), t10;
  }
  function i0(e10) {
    var t10 = iZ(e10);
    null === t10.next && (t10 = e10.alternate.memoizedState), i5(e10, t10.next.queue, {}, sa());
  }
  function i1() {
    return rQ(u7);
  }
  function i2() {
    return ia().memoizedState;
  }
  function i3() {
    return ia().memoizedState;
  }
  function i4(e10) {
    for (var t10 = e10.return; null !== t10; ) {
      switch (t10.tag) {
        case 24:
        case 3:
          var n10 = sa(), r10 = ak(t10, e10 = aE(n10), n10);
          null !== r10 && (sl(r10, t10, n10), aT(r10, t10, n10)), t10 = { cache: r0() }, e10.payload = t10;
          return;
      }
      t10 = t10.return;
    }
  }
  function i8(e10, t10, n10) {
    var r10 = sa();
    n10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null }, i7(e10) ? le(t10, n10) : null !== (n10 = n3(e10, t10, n10, r10)) && (sl(n10, e10, r10), lt(n10, t10, r10));
  }
  function i6(e10, t10, n10) {
    i5(e10, t10, n10, sa());
  }
  function i5(e10, t10, n10, r10) {
    var a10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null };
    if (i7(e10)) le(t10, a10);
    else {
      var i10 = e10.alternate;
      if (0 === e10.lanes && (null === i10 || 0 === i10.lanes) && null !== (i10 = t10.lastRenderedReducer)) try {
        var l10 = t10.lastRenderedState, o10 = i10(l10, n10);
        if (a10.hasEagerState = true, a10.eagerState = o10, nk(o10, l10)) return n2(e10, t10, a10, 0), null === oM && n1(), false;
      } catch (e11) {
      } finally {
      }
      if (null !== (n10 = n3(e10, t10, a10, r10))) return sl(n10, e10, r10), lt(n10, t10, r10), true;
    }
    return false;
  }
  function i9(e10, t10, n10, r10) {
    if (r10 = { lane: 2, revertLane: sY(), gesture: null, action: r10, hasEagerState: false, eagerState: null, next: null }, i7(e10)) {
      if (t10) throw Error(s(479));
    } else null !== (t10 = n3(e10, n10, r10, 2)) && sl(t10, e10, 2);
  }
  function i7(e10) {
    var t10 = e10.alternate;
    return e10 === aQ || null !== t10 && t10 === aQ;
  }
  function le(e10, t10) {
    aY = aK = true;
    var n10 = e10.pending;
    null === n10 ? t10.next = t10 : (t10.next = n10.next, n10.next = t10), e10.pending = t10;
  }
  function lt(e10, t10, n10) {
    if (0 != (4194048 & n10)) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, t10.lanes = n10 |= r10, eP(e10, n10);
    }
  }
  var ln = { readContext: rQ, use: io, useCallback: a3, useContext: a3, useEffect: a3, useImperativeHandle: a3, useLayoutEffect: a3, useInsertionEffect: a3, useMemo: a3, useReducer: a3, useRef: a3, useState: a3, useDebugValue: a3, useDeferredValue: a3, useTransition: a3, useSyncExternalStore: a3, useId: a3, useHostTransitionStatus: a3, useFormState: a3, useActionState: a3, useOptimistic: a3, useMemoCache: a3, useCacheRefresh: a3 };
  ln.useEffectEvent = a3;
  var lr = { readContext: rQ, use: io, useCallback: function(e10, t10) {
    return ir().memoizedState = [e10, void 0 === t10 ? null : t10], e10;
  }, useContext: rQ, useEffect: iF, useImperativeHandle: function(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, iM(4194308, 4, iH.bind(null, t10, e10), n10);
  }, useLayoutEffect: function(e10, t10) {
    return iM(4194308, 4, e10, t10);
  }, useInsertionEffect: function(e10, t10) {
    iM(4, 2, e10, t10);
  }, useMemo: function(e10, t10) {
    var n10 = ir();
    t10 = void 0 === t10 ? null : t10;
    var r10 = e10();
    return n10.memoizedState = [r10, t10], r10;
  }, useReducer: function(e10, t10, n10) {
    var r10 = ir();
    if (void 0 !== n10) var a10 = n10(t10);
    else a10 = t10;
    return r10.memoizedState = r10.baseState = a10, r10.queue = e10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e10, lastRenderedState: a10 }, e10 = e10.dispatch = i8.bind(null, aQ, e10), [r10.memoizedState, e10];
  }, useRef: function(e10) {
    return ir().memoizedState = { current: e10 };
  }, useState: function(e10) {
    var t10 = (e10 = i_(e10)).queue, n10 = i6.bind(null, aQ, t10);
    return t10.dispatch = n10, [e10.memoizedState, n10];
  }, useDebugValue: iq, useDeferredValue: function(e10, t10) {
    return iG(ir(), e10, t10);
  }, useTransition: function() {
    var e10 = i_(false);
    return e10 = iK.bind(null, aQ, e10.queue, true, false), ir().memoizedState = e10, [false, e10];
  }, useSyncExternalStore: function(e10, t10, n10) {
    var r10 = aQ, a10 = ir();
    if (rx) {
      if (void 0 === n10) throw Error(s(407));
      n10 = n10();
    } else {
      if (n10 = t10(), null === oM) throw Error(s(349));
      0 != (127 & oF) || im(r10, t10, n10);
    }
    a10.memoizedState = n10;
    var i10 = { value: n10, getSnapshot: t10 };
    return a10.queue = i10, iF(iv.bind(null, r10, i10, e10), [e10]), r10.flags |= 2048, iI(9, { destroy: void 0 }, ig.bind(null, r10, i10, n10, t10), null), n10;
  }, useId: function() {
    var e10 = ir(), t10 = oM.identifierPrefix;
    if (rx) {
      var n10 = ry, r10 = rv;
      t10 = "_" + t10 + "R_" + (n10 = (r10 & ~(1 << 32 - eh(r10) - 1)).toString(32) + n10), 0 < (n10 = aZ++) && (t10 += "H" + n10.toString(32)), t10 += "_";
    } else t10 = "_" + t10 + "r_" + (n10 = a2++).toString(32) + "_";
    return e10.memoizedState = t10;
  }, useHostTransitionStatus: i1, useFormState: iN, useActionState: iN, useOptimistic: function(e10) {
    var t10 = ir();
    t10.memoizedState = t10.baseState = e10;
    var n10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t10.queue = n10, t10 = i9.bind(null, aQ, true, n10), n10.dispatch = t10, [e10, t10];
  }, useMemoCache: is, useCacheRefresh: function() {
    return ir().memoizedState = i4.bind(null, aQ);
  }, useEffectEvent: function(e10) {
    var t10 = ir(), n10 = { impl: e10 };
    return t10.memoizedState = n10, function() {
      if (0 != (2 & oD)) throw Error(s(440));
      return n10.impl.apply(void 0, arguments);
    };
  } }, la = { readContext: rQ, use: io, useCallback: iV, useContext: rQ, useEffect: i$, useImperativeHandle: iW, useInsertionEffect: iU, useLayoutEffect: iB, useMemo: iQ, useReducer: ic, useRef: iD, useState: function() {
    return ic(iu);
  }, useDebugValue: iq, useDeferredValue: function(e10, t10) {
    return iX(ia(), aG.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = ic(iu)[0], t10 = ia().memoizedState;
    return ["boolean" == typeof e10 ? e10 : il(e10), t10];
  }, useSyncExternalStore: ih, useId: i2, useHostTransitionStatus: i1, useFormState: iR, useActionState: iR, useOptimistic: function(e10, t10) {
    return iS(ia(), aG, e10, t10);
  }, useMemoCache: is, useCacheRefresh: i3 };
  la.useEffectEvent = ij;
  var li = { readContext: rQ, use: io, useCallback: iV, useContext: rQ, useEffect: i$, useImperativeHandle: iW, useInsertionEffect: iU, useLayoutEffect: iB, useMemo: iQ, useReducer: ip, useRef: iD, useState: function() {
    return ip(iu);
  }, useDebugValue: iq, useDeferredValue: function(e10, t10) {
    var n10 = ia();
    return null === aG ? iG(n10, e10, t10) : iX(n10, aG.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = ip(iu)[0], t10 = ia().memoizedState;
    return ["boolean" == typeof e10 ? e10 : il(e10), t10];
  }, useSyncExternalStore: ih, useId: i2, useHostTransitionStatus: i1, useFormState: iL, useActionState: iL, useOptimistic: function(e10, t10) {
    var n10 = ia();
    return null !== aG ? iS(n10, aG, e10, t10) : (n10.baseState = e10, [e10, n10.queue.dispatch]);
  }, useMemoCache: is, useCacheRefresh: i3 };
  function ll(e10, t10, n10, r10) {
    n10 = null == (n10 = n10(r10, t10 = e10.memoizedState)) ? t10 : h({}, t10, n10), e10.memoizedState = n10, 0 === e10.lanes && (e10.updateQueue.baseState = n10);
  }
  li.useEffectEvent = ij;
  var lo = { enqueueSetState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sa(), a10 = aE(r10);
    a10.payload = t10, null != n10 && (a10.callback = n10), null !== (t10 = ak(e10, a10, r10)) && (sl(t10, e10, r10), aT(t10, e10, r10));
  }, enqueueReplaceState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sa(), a10 = aE(r10);
    a10.tag = 1, a10.payload = t10, null != n10 && (a10.callback = n10), null !== (t10 = ak(e10, a10, r10)) && (sl(t10, e10, r10), aT(t10, e10, r10));
  }, enqueueForceUpdate: function(e10, t10) {
    e10 = e10._reactInternals;
    var n10 = sa(), r10 = aE(n10);
    r10.tag = 2, null != t10 && (r10.callback = t10), null !== (t10 = ak(e10, r10, n10)) && (sl(t10, e10, n10), aT(t10, e10, n10));
  } };
  function ls(e10, t10, n10, r10, a10, i10, l10) {
    return "function" == typeof (e10 = e10.stateNode).shouldComponentUpdate ? e10.shouldComponentUpdate(r10, i10, l10) : !t10.prototype || !t10.prototype.isPureReactComponent || !nT(n10, r10) || !nT(a10, i10);
  }
  function lu(e10, t10, n10, r10) {
    e10 = t10.state, "function" == typeof t10.componentWillReceiveProps && t10.componentWillReceiveProps(n10, r10), "function" == typeof t10.UNSAFE_componentWillReceiveProps && t10.UNSAFE_componentWillReceiveProps(n10, r10), t10.state !== e10 && lo.enqueueReplaceState(t10, t10.state, null);
  }
  function lc(e10, t10) {
    var n10 = t10;
    if ("ref" in t10) for (var r10 in n10 = {}, t10) "ref" !== r10 && (n10[r10] = t10[r10]);
    if (e10 = e10.defaultProps) for (var a10 in n10 === t10 && (n10 = h({}, n10)), e10) void 0 === n10[a10] && (n10[a10] = e10[a10]);
    return n10;
  }
  function lf(e10) {
    nY(e10);
  }
  function ld(e10) {
    console.error(e10);
  }
  function lp(e10) {
    nY(e10);
  }
  function lh(e10, t10) {
    try {
      (0, e10.onUncaughtError)(t10.value, { componentStack: t10.stack });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function lm(e10, t10, n10) {
    try {
      (0, e10.onCaughtError)(n10.value, { componentStack: n10.stack, errorBoundary: 1 === t10.tag ? t10.stateNode : null });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function lg(e10, t10, n10) {
    return (n10 = aE(n10)).tag = 3, n10.payload = { element: null }, n10.callback = function() {
      lh(e10, t10);
    }, n10;
  }
  function lv(e10) {
    return (e10 = aE(e10)).tag = 3, e10;
  }
  function ly(e10, t10, n10, r10) {
    var a10 = n10.type.getDerivedStateFromError;
    if ("function" == typeof a10) {
      var i10 = r10.value;
      e10.payload = function() {
        return a10(i10);
      }, e10.callback = function() {
        lm(t10, n10, r10);
      };
    }
    var l10 = n10.stateNode;
    null !== l10 && "function" == typeof l10.componentDidCatch && (e10.callback = function() {
      lm(t10, n10, r10), "function" != typeof a10 && (null === o4 ? o4 = /* @__PURE__ */ new Set([this]) : o4.add(this));
      var e11 = r10.stack;
      this.componentDidCatch(r10.value, { componentStack: null !== e11 ? e11 : "" });
    });
  }
  var lb = Error(s(461)), l_ = false;
  function lS(e10, t10, n10, r10) {
    t10.child = null === e10 ? ab(t10, null, n10, r10) : ay(t10, e10.child, n10, r10);
  }
  function lw(e10, t10, n10, r10, a10) {
    n10 = n10.render;
    var i10 = t10.ref;
    if ("ref" in r10) {
      var l10 = {};
      for (var o10 in r10) "ref" !== o10 && (l10[o10] = r10[o10]);
    } else l10 = r10;
    return (rV(t10), r10 = a8(e10, t10, n10, l10, i10, a10), o10 = a7(), null === e10 || l_) ? (rx && o10 && rS(t10), t10.flags |= 1, lS(e10, t10, r10, a10), t10.child) : (ie(e10, t10, a10), lq(e10, t10, a10));
  }
  function lE(e10, t10, n10, r10, a10) {
    if (null === e10) {
      var i10 = n10.type;
      return "function" != typeof i10 || re(i10) || void 0 !== i10.defaultProps || null !== n10.compare ? ((e10 = rr(n10.type, null, r10, t10, t10.mode, a10)).ref = t10.ref, e10.return = t10, t10.child = e10) : (t10.tag = 15, t10.type = i10, lk(e10, t10, i10, r10, a10));
    }
    if (i10 = e10.child, !lV(e10, a10)) {
      var l10 = i10.memoizedProps;
      if ((n10 = null !== (n10 = n10.compare) ? n10 : nT)(l10, r10) && e10.ref === t10.ref) return lq(e10, t10, a10);
    }
    return t10.flags |= 1, (e10 = rt(i10, r10)).ref = t10.ref, e10.return = t10, t10.child = e10;
  }
  function lk(e10, t10, n10, r10, a10) {
    if (null !== e10) {
      var i10 = e10.memoizedProps;
      if (nT(i10, r10) && e10.ref === t10.ref) if (l_ = false, t10.pendingProps = r10 = i10, !lV(e10, a10)) return t10.lanes = e10.lanes, lq(e10, t10, a10);
      else 0 != (131072 & e10.flags) && (l_ = true);
    }
    return lA(e10, t10, n10, r10, a10);
  }
  function lT(e10, t10, n10, r10) {
    var a10 = r10.children, i10 = null !== e10 ? e10.memoizedState : null;
    if (null === e10 && null === t10.stateNode && (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), "hidden" === r10.mode) {
      if (0 != (128 & t10.flags)) {
        if (i10 = null !== i10 ? i10.baseLanes | n10 : n10, null !== e10) {
          for (r10 = t10.child = e10.child, a10 = 0; null !== r10; ) a10 = a10 | r10.lanes | r10.childLanes, r10 = r10.sibling;
          r10 = a10 & ~i10;
        } else r10 = 0, t10.child = null;
        return lP(e10, t10, i10, n10, r10);
      }
      if (0 == (536870912 & n10)) return r10 = t10.lanes = 536870912, lP(e10, t10, null !== i10 ? i10.baseLanes | n10 : n10, n10, r10);
      t10.memoizedState = { baseLanes: 0, cachePool: null }, null !== e10 && ae(t10, null !== i10 ? i10.cachePool : null), null !== i10 ? aI(t10, i10) : aD(), aU(t10);
    } else null !== i10 ? (ae(t10, i10.cachePool), aI(t10, i10), aB(), t10.memoizedState = null) : (null !== e10 && ae(t10, null), aD(), aB());
    return lS(e10, t10, a10, n10), t10.child;
  }
  function lx(e10, t10) {
    return null !== e10 && 22 === e10.tag || null !== t10.stateNode || (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t10.sibling;
  }
  function lP(e10, t10, n10, r10, a10) {
    var i10 = r7();
    return t10.memoizedState = { baseLanes: n10, cachePool: i10 = null === i10 ? null : { parent: rZ._currentValue, pool: i10 } }, null !== e10 && ae(t10, null), aD(), aU(t10), null !== e10 && rW(e10, t10, r10, true), t10.childLanes = a10, null;
  }
  function lC(e10, t10) {
    return (t10 = lj({ mode: t10.mode, children: t10.children }, e10.mode)).ref = e10.ref, e10.child = t10, t10.return = e10, t10;
  }
  function lN(e10, t10, n10) {
    return ay(t10, e10.child, null, n10), e10 = lC(t10, t10.pendingProps), e10.flags |= 2, aH(t10), t10.memoizedState = null, e10;
  }
  function lR(e10, t10) {
    var n10 = t10.ref;
    if (null === n10) null !== e10 && null !== e10.ref && (t10.flags |= 4194816);
    else {
      if ("function" != typeof n10 && "object" != typeof n10) throw Error(s(284));
      (null === e10 || e10.ref !== n10) && (t10.flags |= 4194816);
    }
  }
  function lA(e10, t10, n10, r10, a10) {
    return (rV(t10), n10 = a8(e10, t10, n10, r10, void 0, a10), r10 = a7(), null === e10 || l_) ? (rx && r10 && rS(t10), t10.flags |= 1, lS(e10, t10, n10, a10), t10.child) : (ie(e10, t10, a10), lq(e10, t10, a10));
  }
  function lO(e10, t10, n10, r10, a10, i10) {
    return (rV(t10), t10.updateQueue = null, n10 = a5(t10, r10, n10, a10), a6(e10), r10 = a7(), null === e10 || l_) ? (rx && r10 && rS(t10), t10.flags |= 1, lS(e10, t10, n10, i10), t10.child) : (ie(e10, t10, i10), lq(e10, t10, i10));
  }
  function lL(e10, t10, n10, r10, a10) {
    if (rV(t10), null === t10.stateNode) {
      var i10 = n5, l10 = n10.contextType;
      "object" == typeof l10 && null !== l10 && (i10 = rQ(l10)), t10.memoizedState = null !== (i10 = new n10(r10, i10)).state && void 0 !== i10.state ? i10.state : null, i10.updater = lo, t10.stateNode = i10, i10._reactInternals = t10, (i10 = t10.stateNode).props = r10, i10.state = t10.memoizedState, i10.refs = {}, aS(t10), l10 = n10.contextType, i10.context = "object" == typeof l10 && null !== l10 ? rQ(l10) : n5, i10.state = t10.memoizedState, "function" == typeof (l10 = n10.getDerivedStateFromProps) && (ll(t10, n10, l10, r10), i10.state = t10.memoizedState), "function" == typeof n10.getDerivedStateFromProps || "function" == typeof i10.getSnapshotBeforeUpdate || "function" != typeof i10.UNSAFE_componentWillMount && "function" != typeof i10.componentWillMount || (l10 = i10.state, "function" == typeof i10.componentWillMount && i10.componentWillMount(), "function" == typeof i10.UNSAFE_componentWillMount && i10.UNSAFE_componentWillMount(), l10 !== i10.state && lo.enqueueReplaceState(i10, i10.state, null), aN(t10, r10, i10, a10), aC(), i10.state = t10.memoizedState), "function" == typeof i10.componentDidMount && (t10.flags |= 4194308), r10 = true;
    } else if (null === e10) {
      i10 = t10.stateNode;
      var o10 = t10.memoizedProps, s10 = lc(n10, o10);
      i10.props = s10;
      var u10 = i10.context, c2 = n10.contextType;
      l10 = n5, "object" == typeof c2 && null !== c2 && (l10 = rQ(c2));
      var f2 = n10.getDerivedStateFromProps;
      c2 = "function" == typeof f2 || "function" == typeof i10.getSnapshotBeforeUpdate, o10 = t10.pendingProps !== o10, c2 || "function" != typeof i10.UNSAFE_componentWillReceiveProps && "function" != typeof i10.componentWillReceiveProps || (o10 || u10 !== l10) && lu(t10, i10, r10, l10), a_ = false;
      var d2 = t10.memoizedState;
      i10.state = d2, aN(t10, r10, i10, a10), aC(), u10 = t10.memoizedState, o10 || d2 !== u10 || a_ ? ("function" == typeof f2 && (ll(t10, n10, f2, r10), u10 = t10.memoizedState), (s10 = a_ || ls(t10, n10, s10, r10, d2, u10, l10)) ? (c2 || "function" != typeof i10.UNSAFE_componentWillMount && "function" != typeof i10.componentWillMount || ("function" == typeof i10.componentWillMount && i10.componentWillMount(), "function" == typeof i10.UNSAFE_componentWillMount && i10.UNSAFE_componentWillMount()), "function" == typeof i10.componentDidMount && (t10.flags |= 4194308)) : ("function" == typeof i10.componentDidMount && (t10.flags |= 4194308), t10.memoizedProps = r10, t10.memoizedState = u10), i10.props = r10, i10.state = u10, i10.context = l10, r10 = s10) : ("function" == typeof i10.componentDidMount && (t10.flags |= 4194308), r10 = false);
    } else {
      i10 = t10.stateNode, aw(e10, t10), c2 = lc(n10, l10 = t10.memoizedProps), i10.props = c2, f2 = t10.pendingProps, d2 = i10.context, u10 = n10.contextType, s10 = n5, "object" == typeof u10 && null !== u10 && (s10 = rQ(u10)), (u10 = "function" == typeof (o10 = n10.getDerivedStateFromProps) || "function" == typeof i10.getSnapshotBeforeUpdate) || "function" != typeof i10.UNSAFE_componentWillReceiveProps && "function" != typeof i10.componentWillReceiveProps || (l10 !== f2 || d2 !== s10) && lu(t10, i10, r10, s10), a_ = false, d2 = t10.memoizedState, i10.state = d2, aN(t10, r10, i10, a10), aC();
      var p2 = t10.memoizedState;
      l10 !== f2 || d2 !== p2 || a_ || null !== e10 && null !== e10.dependencies && rq(e10.dependencies) ? ("function" == typeof o10 && (ll(t10, n10, o10, r10), p2 = t10.memoizedState), (c2 = a_ || ls(t10, n10, c2, r10, d2, p2, s10) || null !== e10 && null !== e10.dependencies && rq(e10.dependencies)) ? (u10 || "function" != typeof i10.UNSAFE_componentWillUpdate && "function" != typeof i10.componentWillUpdate || ("function" == typeof i10.componentWillUpdate && i10.componentWillUpdate(r10, p2, s10), "function" == typeof i10.UNSAFE_componentWillUpdate && i10.UNSAFE_componentWillUpdate(r10, p2, s10)), "function" == typeof i10.componentDidUpdate && (t10.flags |= 4), "function" == typeof i10.getSnapshotBeforeUpdate && (t10.flags |= 1024)) : ("function" != typeof i10.componentDidUpdate || l10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof i10.getSnapshotBeforeUpdate || l10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), t10.memoizedProps = r10, t10.memoizedState = p2), i10.props = r10, i10.state = p2, i10.context = s10, r10 = c2) : ("function" != typeof i10.componentDidUpdate || l10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof i10.getSnapshotBeforeUpdate || l10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), r10 = false);
    }
    return i10 = r10, lR(e10, t10), r10 = 0 != (128 & t10.flags), i10 || r10 ? (i10 = t10.stateNode, n10 = r10 && "function" != typeof n10.getDerivedStateFromError ? null : i10.render(), t10.flags |= 1, null !== e10 && r10 ? (t10.child = ay(t10, e10.child, null, a10), t10.child = ay(t10, null, n10, a10)) : lS(e10, t10, n10, a10), t10.memoizedState = i10.state, e10 = t10.child) : e10 = lq(e10, t10, a10), e10;
  }
  function lI(e10, t10, n10, r10) {
    return rI(), t10.flags |= 256, lS(e10, t10, n10, r10), t10.child;
  }
  var lD = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function lM(e10) {
    return { baseLanes: e10, cachePool: at() };
  }
  function lz(e10, t10, n10) {
    return e10 = null !== e10 ? e10.childLanes & ~n10 : 0, t10 && (e10 |= oX), e10;
  }
  function lF(e10, t10, n10) {
    var r10, a10 = t10.pendingProps, i10 = false, l10 = 0 != (128 & t10.flags);
    if ((r10 = l10) || (r10 = (null === e10 || null !== e10.memoizedState) && 0 != (2 & aW.current)), r10 && (i10 = true, t10.flags &= -129), r10 = 0 != (32 & t10.flags), t10.flags &= -33, null === e10) {
      if (rx) {
        if (i10 ? a$(t10) : aB(), (e10 = rT) ? null !== (e10 = null !== (e10 = uN(e10, rC)) && "&" !== e10.data ? e10 : null) && (t10.memoizedState = { dehydrated: e10, treeContext: null !== rg ? { id: rv, overflow: ry } : null, retryLane: 536870912, hydrationErrors: null }, (n10 = rl(e10)).return = t10, t10.child = n10, rk = t10, rT = null) : e10 = null, null === e10) throw rR(t10);
        return uA(e10) ? t10.lanes = 32 : t10.lanes = 536870912, null;
      }
      var o10 = a10.children;
      return (a10 = a10.fallback, i10) ? (aB(), o10 = lj({ mode: "hidden", children: o10 }, i10 = t10.mode), a10 = ra(a10, i10, n10, null), o10.return = t10, a10.return = t10, o10.sibling = a10, t10.child = o10, (a10 = t10.child).memoizedState = lM(n10), a10.childLanes = lz(e10, r10, n10), t10.memoizedState = lD, lx(null, a10)) : (a$(t10), l$(t10, o10));
    }
    var u10 = e10.memoizedState;
    if (null !== u10 && null !== (o10 = u10.dehydrated)) {
      if (l10) 256 & t10.flags ? (a$(t10), t10.flags &= -257, t10 = lU(e10, t10, n10)) : null !== t10.memoizedState ? (aB(), t10.child = e10.child, t10.flags |= 128, t10 = null) : (aB(), o10 = a10.fallback, i10 = t10.mode, a10 = lj({ mode: "visible", children: a10.children }, i10), o10 = ra(o10, i10, n10, null), o10.flags |= 2, a10.return = t10, o10.return = t10, a10.sibling = o10, t10.child = a10, ay(t10, e10.child, null, n10), (a10 = t10.child).memoizedState = lM(n10), a10.childLanes = lz(e10, r10, n10), t10.memoizedState = lD, t10 = lx(null, a10));
      else if (a$(t10), uA(o10)) {
        if (r10 = o10.nextSibling && o10.nextSibling.dataset) var c2 = r10.dgst;
        r10 = c2, (a10 = Error(s(419))).stack = "", a10.digest = r10, rM({ value: a10, source: null, stack: null }), t10 = lU(e10, t10, n10);
      } else if (l_ || rW(e10, t10, n10, false), r10 = 0 != (n10 & e10.childLanes), l_ || r10) {
        if (null !== (r10 = oM) && 0 !== (a10 = eC(r10, n10)) && a10 !== u10.retryLane) throw u10.retryLane = a10, n4(e10, a10), sl(r10, e10, a10), lb;
        uR(o10) || sv(), t10 = lU(e10, t10, n10);
      } else uR(o10) ? (t10.flags |= 192, t10.child = e10.child, t10 = null) : (e10 = u10.treeContext, rT = uO(o10.nextSibling), rk = t10, rx = true, rP = null, rC = false, null !== e10 && rE(t10, e10), t10 = l$(t10, a10.children), t10.flags |= 4096);
      return t10;
    }
    return i10 ? (aB(), o10 = a10.fallback, i10 = t10.mode, c2 = (u10 = e10.child).sibling, (a10 = rt(u10, { mode: "hidden", children: a10.children })).subtreeFlags = 65011712 & u10.subtreeFlags, null !== c2 ? o10 = rt(c2, o10) : (o10 = ra(o10, i10, n10, null), o10.flags |= 2), o10.return = t10, a10.return = t10, a10.sibling = o10, t10.child = a10, lx(null, a10), a10 = t10.child, null === (o10 = e10.child.memoizedState) ? o10 = lM(n10) : (null !== (i10 = o10.cachePool) ? (u10 = rZ._currentValue, i10 = i10.parent !== u10 ? { parent: u10, pool: u10 } : i10) : i10 = at(), o10 = { baseLanes: o10.baseLanes | n10, cachePool: i10 }), a10.memoizedState = o10, a10.childLanes = lz(e10, r10, n10), t10.memoizedState = lD, lx(e10.child, a10)) : (a$(t10), e10 = (n10 = e10.child).sibling, (n10 = rt(n10, { mode: "visible", children: a10.children })).return = t10, n10.sibling = null, null !== e10 && (null === (r10 = t10.deletions) ? (t10.deletions = [e10], t10.flags |= 16) : r10.push(e10)), t10.child = n10, t10.memoizedState = null, n10);
  }
  function l$(e10, t10) {
    return (t10 = lj({ mode: "visible", children: t10 }, e10.mode)).return = e10, e10.child = t10;
  }
  function lj(e10, t10) {
    return (e10 = n7(22, e10, null, t10)).lanes = 0, e10;
  }
  function lU(e10, t10, n10) {
    return ay(t10, e10.child, null, n10), e10 = l$(t10, t10.pendingProps.children), e10.flags |= 2, t10.memoizedState = null, e10;
  }
  function lB(e10, t10, n10) {
    e10.lanes |= t10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= t10), rB(e10.return, t10, n10);
  }
  function lH(e10, t10, n10, r10, a10, i10) {
    var l10 = e10.memoizedState;
    null === l10 ? e10.memoizedState = { isBackwards: t10, rendering: null, renderingStartTime: 0, last: r10, tail: n10, tailMode: a10, treeForkCount: i10 } : (l10.isBackwards = t10, l10.rendering = null, l10.renderingStartTime = 0, l10.last = r10, l10.tail = n10, l10.tailMode = a10, l10.treeForkCount = i10);
  }
  function lW(e10, t10, n10) {
    var r10 = t10.pendingProps, a10 = r10.revealOrder, i10 = r10.tail;
    r10 = r10.children;
    var l10 = aW.current, o10 = 0 != (2 & l10);
    if (o10 ? (l10 = 1 & l10 | 2, t10.flags |= 128) : l10 &= 1, U(aW, l10), lS(e10, t10, r10, n10), r10 = rx ? rp : 0, !o10 && null !== e10 && 0 != (128 & e10.flags)) e: for (e10 = t10.child; null !== e10; ) {
      if (13 === e10.tag) null !== e10.memoizedState && lB(e10, n10, t10);
      else if (19 === e10.tag) lB(e10, n10, t10);
      else if (null !== e10.child) {
        e10.child.return = e10, e10 = e10.child;
        continue;
      }
      if (e10 === t10) break;
      for (; null === e10.sibling; ) {
        if (null === e10.return || e10.return === t10) break e;
        e10 = e10.return;
      }
      e10.sibling.return = e10.return, e10 = e10.sibling;
    }
    switch (a10) {
      case "forwards":
        for (n10 = t10.child, a10 = null; null !== n10; ) null !== (e10 = n10.alternate) && null === aq(e10) && (a10 = n10), n10 = n10.sibling;
        null === (n10 = a10) ? (a10 = t10.child, t10.child = null) : (a10 = n10.sibling, n10.sibling = null), lH(t10, false, a10, n10, i10, r10);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n10 = null, a10 = t10.child, t10.child = null; null !== a10; ) {
          if (null !== (e10 = a10.alternate) && null === aq(e10)) {
            t10.child = a10;
            break;
          }
          e10 = a10.sibling, a10.sibling = n10, n10 = a10, a10 = e10;
        }
        lH(t10, true, n10, null, i10, r10);
        break;
      case "together":
        lH(t10, false, null, null, void 0, r10);
        break;
      default:
        t10.memoizedState = null;
    }
    return t10.child;
  }
  function lq(e10, t10, n10) {
    if (null !== e10 && (t10.dependencies = e10.dependencies), oV |= t10.lanes, 0 == (n10 & t10.childLanes)) {
      if (null === e10) return null;
      else if (rW(e10, t10, n10, false), 0 == (n10 & t10.childLanes)) return null;
    }
    if (null !== e10 && t10.child !== e10.child) throw Error(s(153));
    if (null !== t10.child) {
      for (n10 = rt(e10 = t10.child, e10.pendingProps), t10.child = n10, n10.return = t10; null !== e10.sibling; ) e10 = e10.sibling, (n10 = n10.sibling = rt(e10, e10.pendingProps)).return = t10;
      n10.sibling = null;
    }
    return t10.child;
  }
  function lV(e10, t10) {
    return 0 != (e10.lanes & t10) || !!(null !== (e10 = e10.dependencies) && rq(e10));
  }
  function lQ(e10, t10, n10) {
    if (null !== e10) if (e10.memoizedProps !== t10.pendingProps) l_ = true;
    else {
      if (!lV(e10, n10) && 0 == (128 & t10.flags)) return l_ = false, (function(e11, t11, n11) {
        switch (t11.tag) {
          case 3:
            V(t11, t11.stateNode.containerInfo), rj(t11, rZ, e11.memoizedState.cache), rI();
            break;
          case 27:
          case 5:
            G(t11);
            break;
          case 4:
            V(t11, t11.stateNode.containerInfo);
            break;
          case 10:
            rj(t11, t11.type, t11.memoizedProps.value);
            break;
          case 31:
            if (null !== t11.memoizedState) return t11.flags |= 128, aj(t11), null;
            break;
          case 13:
            var r11 = t11.memoizedState;
            if (null !== r11) {
              if (null !== r11.dehydrated) return a$(t11), t11.flags |= 128, null;
              if (0 != (n11 & t11.child.childLanes)) return lF(e11, t11, n11);
              return a$(t11), null !== (e11 = lq(e11, t11, n11)) ? e11.sibling : null;
            }
            a$(t11);
            break;
          case 19:
            var a11 = 0 != (128 & e11.flags);
            if ((r11 = 0 != (n11 & t11.childLanes)) || (rW(e11, t11, n11, false), r11 = 0 != (n11 & t11.childLanes)), a11) {
              if (r11) return lW(e11, t11, n11);
              t11.flags |= 128;
            }
            if (null !== (a11 = t11.memoizedState) && (a11.rendering = null, a11.tail = null, a11.lastEffect = null), U(aW, aW.current), !r11) return null;
            break;
          case 22:
            return t11.lanes = 0, lT(e11, t11, n11, t11.pendingProps);
          case 24:
            rj(t11, rZ, e11.memoizedState.cache);
        }
        return lq(e11, t11, n11);
      })(e10, t10, n10);
      l_ = 0 != (131072 & e10.flags);
    }
    else l_ = false, rx && 0 != (1048576 & t10.flags) && r_(t10, rp, t10.index);
    switch (t10.lanes = 0, t10.tag) {
      case 16:
        e: {
          var r10 = t10.pendingProps;
          if (e10 = as(t10.elementType), t10.type = e10, "function" == typeof e10) re(e10) ? (r10 = lc(e10, r10), t10.tag = 1, t10 = lL(null, t10, e10, r10, n10)) : (t10.tag = 0, t10 = lA(null, t10, e10, r10, n10));
          else {
            if (null != e10) {
              var a10 = e10.$$typeof;
              if (a10 === E) {
                t10.tag = 11, t10 = lw(null, t10, e10, r10, n10);
                break e;
              }
              if (a10 === x) {
                t10.tag = 14, t10 = lE(null, t10, e10, r10, n10);
                break e;
              }
            }
            throw Error(s(306, t10 = (function e11(t11) {
              if (null == t11) return null;
              if ("function" == typeof t11) return t11.$$typeof === O ? null : t11.displayName || t11.name || null;
              if ("string" == typeof t11) return t11;
              switch (t11) {
                case y:
                  return "Fragment";
                case _:
                  return "Profiler";
                case b:
                  return "StrictMode";
                case k:
                  return "Suspense";
                case T:
                  return "SuspenseList";
                case C:
                  return "Activity";
              }
              if ("object" == typeof t11) switch (t11.$$typeof) {
                case v:
                  return "Portal";
                case w:
                  return t11.displayName || "Context";
                case S:
                  return (t11._context.displayName || "Context") + ".Consumer";
                case E:
                  var n11 = t11.render;
                  return (t11 = t11.displayName) || (t11 = "" !== (t11 = n11.displayName || n11.name || "") ? "ForwardRef(" + t11 + ")" : "ForwardRef"), t11;
                case x:
                  return null !== (n11 = t11.displayName || null) ? n11 : e11(t11.type) || "Memo";
                case P:
                  n11 = t11._payload, t11 = t11._init;
                  try {
                    return e11(t11(n11));
                  } catch (e12) {
                  }
              }
              return null;
            })(e10) || e10, ""));
          }
        }
        return t10;
      case 0:
        return lA(e10, t10, t10.type, t10.pendingProps, n10);
      case 1:
        return a10 = lc(r10 = t10.type, t10.pendingProps), lL(e10, t10, r10, a10, n10);
      case 3:
        e: {
          if (V(t10, t10.stateNode.containerInfo), null === e10) throw Error(s(387));
          r10 = t10.pendingProps;
          var i10 = t10.memoizedState;
          a10 = i10.element, aw(e10, t10), aN(t10, r10, null, n10);
          var l10 = t10.memoizedState;
          if (rj(t10, rZ, r10 = l10.cache), r10 !== i10.cache && rH(t10, [rZ], n10, true), aC(), r10 = l10.element, i10.isDehydrated) if (i10 = { element: r10, isDehydrated: false, cache: l10.cache }, t10.updateQueue.baseState = i10, t10.memoizedState = i10, 256 & t10.flags) {
            t10 = lI(e10, t10, r10, n10);
            break e;
          } else if (r10 !== a10) {
            rM(a10 = ru(Error(s(424)), t10)), t10 = lI(e10, t10, r10, n10);
            break e;
          } else for (rT = uO((e10 = 9 === (e10 = t10.stateNode.containerInfo).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10).firstChild), rk = t10, rx = true, rP = null, rC = true, n10 = ab(t10, null, r10, n10), t10.child = n10; n10; ) n10.flags = -3 & n10.flags | 4096, n10 = n10.sibling;
          else {
            if (rI(), r10 === a10) {
              t10 = lq(e10, t10, n10);
              break e;
            }
            lS(e10, t10, r10, n10);
          }
          t10 = t10.child;
        }
        return t10;
      case 26:
        return lR(e10, t10), null === e10 ? (n10 = uW(t10.type, null, t10.pendingProps, null)) ? t10.memoizedState = n10 : rx || (n10 = t10.type, e10 = t10.pendingProps, (r10 = um(W.current).createElement(n10))[eI] = t10, r10[eD] = e10, uf(r10, n10, e10), eQ(r10), t10.stateNode = r10) : t10.memoizedState = uW(t10.type, e10.memoizedProps, t10.pendingProps, e10.memoizedState), null;
      case 27:
        return G(t10), null === e10 && rx && (r10 = t10.stateNode = uM(t10.type, t10.pendingProps, W.current), rk = t10, rC = true, a10 = rT, uT(t10.type) ? (uL = a10, rT = uO(r10.firstChild)) : rT = a10), lS(e10, t10, t10.pendingProps.children, n10), lR(e10, t10), null === e10 && (t10.flags |= 4194304), t10.child;
      case 5:
        return null === e10 && rx && ((a10 = r10 = rT) && (null !== (r10 = (function(e11, t11, n11, r11) {
          for (; 1 === e11.nodeType; ) {
            if (e11.nodeName.toLowerCase() !== t11.toLowerCase()) {
              if (!r11 && ("INPUT" !== e11.nodeName || "hidden" !== e11.type)) break;
            } else if (r11) {
              if (!e11[eU]) switch (t11) {
                case "meta":
                  if (!e11.hasAttribute("itemprop")) break;
                  return e11;
                case "link":
                  if ("stylesheet" === (a11 = e11.getAttribute("rel")) && e11.hasAttribute("data-precedence") || a11 !== n11.rel || e11.getAttribute("href") !== (null == n11.href || "" === n11.href ? null : n11.href) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin) || e11.getAttribute("title") !== (null == n11.title ? null : n11.title)) break;
                  return e11;
                case "style":
                  if (e11.hasAttribute("data-precedence")) break;
                  return e11;
                case "script":
                  if (((a11 = e11.getAttribute("src")) !== (null == n11.src ? null : n11.src) || e11.getAttribute("type") !== (null == n11.type ? null : n11.type) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin)) && a11 && e11.hasAttribute("async") && !e11.hasAttribute("itemprop")) break;
                  return e11;
                default:
                  return e11;
              }
            } else {
              if ("input" !== t11 || "hidden" !== e11.type) return e11;
              var a11 = null == n11.name ? null : "" + n11.name;
              if ("hidden" === n11.type && e11.getAttribute("name") === a11) return e11;
            }
            if (null === (e11 = uO(e11.nextSibling))) break;
          }
          return null;
        })(r10, t10.type, t10.pendingProps, rC)) ? (t10.stateNode = r10, rk = t10, rT = uO(r10.firstChild), rC = false, a10 = true) : a10 = false), a10 || rR(t10)), G(t10), a10 = t10.type, i10 = t10.pendingProps, l10 = null !== e10 ? e10.memoizedProps : null, r10 = i10.children, uy(a10, i10) ? r10 = null : null !== l10 && uy(a10, l10) && (t10.flags |= 32), null !== t10.memoizedState && (u7._currentValue = a10 = a8(e10, t10, a9, null, null, n10)), lR(e10, t10), lS(e10, t10, r10, n10), t10.child;
      case 6:
        return null === e10 && rx && ((e10 = n10 = rT) && (null !== (n10 = (function(e11, t11, n11) {
          if ("" === t11) return null;
          for (; 3 !== e11.nodeType; ) if ((1 !== e11.nodeType || "INPUT" !== e11.nodeName || "hidden" !== e11.type) && !n11 || null === (e11 = uO(e11.nextSibling))) return null;
          return e11;
        })(n10, t10.pendingProps, rC)) ? (t10.stateNode = n10, rk = t10, rT = null, e10 = true) : e10 = false), e10 || rR(t10)), null;
      case 13:
        return lF(e10, t10, n10);
      case 4:
        return V(t10, t10.stateNode.containerInfo), r10 = t10.pendingProps, null === e10 ? t10.child = ay(t10, null, r10, n10) : lS(e10, t10, r10, n10), t10.child;
      case 11:
        return lw(e10, t10, t10.type, t10.pendingProps, n10);
      case 7:
        return lS(e10, t10, t10.pendingProps, n10), t10.child;
      case 8:
      case 12:
        return lS(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 10:
        return r10 = t10.pendingProps, rj(t10, t10.type, r10.value), lS(e10, t10, r10.children, n10), t10.child;
      case 9:
        return a10 = t10.type._context, r10 = t10.pendingProps.children, rV(t10), r10 = r10(a10 = rQ(a10)), t10.flags |= 1, lS(e10, t10, r10, n10), t10.child;
      case 14:
        return lE(e10, t10, t10.type, t10.pendingProps, n10);
      case 15:
        return lk(e10, t10, t10.type, t10.pendingProps, n10);
      case 19:
        return lW(e10, t10, n10);
      case 31:
        var o10 = e10, u10 = t10, c2 = n10, f2 = u10.pendingProps, d2 = 0 != (128 & u10.flags);
        if (u10.flags &= -129, null === o10) {
          if (rx) {
            if ("hidden" === f2.mode) return o10 = lC(u10, f2), u10.lanes = 536870912, lx(null, o10);
            if (aj(u10), (o10 = rT) ? null !== (o10 = null !== (o10 = uN(o10, rC)) && "&" === o10.data ? o10 : null) && (u10.memoizedState = { dehydrated: o10, treeContext: null !== rg ? { id: rv, overflow: ry } : null, retryLane: 536870912, hydrationErrors: null }, (c2 = rl(o10)).return = u10, u10.child = c2, rk = u10, rT = null) : o10 = null, null === o10) throw rR(u10);
            return u10.lanes = 536870912, null;
          }
          return lC(u10, f2);
        }
        var p2 = o10.memoizedState;
        if (null !== p2) {
          var h2 = p2.dehydrated;
          if (aj(u10), d2) if (256 & u10.flags) u10.flags &= -257, u10 = lN(o10, u10, c2);
          else if (null !== u10.memoizedState) u10.child = o10.child, u10.flags |= 128, u10 = null;
          else throw Error(s(558));
          else if (l_ || rW(o10, u10, c2, false), d2 = 0 != (c2 & o10.childLanes), l_ || d2) {
            if (null !== (f2 = oM) && 0 !== (h2 = eC(f2, c2)) && h2 !== p2.retryLane) throw p2.retryLane = h2, n4(o10, h2), sl(f2, o10, h2), lb;
            sv(), u10 = lN(o10, u10, c2);
          } else o10 = p2.treeContext, rT = uO(h2.nextSibling), rk = u10, rx = true, rP = null, rC = false, null !== o10 && rE(u10, o10), u10 = lC(u10, f2), u10.flags |= 4096;
          return u10;
        }
        return (o10 = rt(o10.child, { mode: f2.mode, children: f2.children })).ref = u10.ref, u10.child = o10, o10.return = u10, o10;
      case 22:
        return lT(e10, t10, n10, t10.pendingProps);
      case 24:
        return rV(t10), r10 = rQ(rZ), null === e10 ? (null === (a10 = r7()) && (a10 = oM, i10 = r0(), a10.pooledCache = i10, i10.refCount++, null !== i10 && (a10.pooledCacheLanes |= n10), a10 = i10), t10.memoizedState = { parent: r10, cache: a10 }, aS(t10), rj(t10, rZ, a10)) : (0 != (e10.lanes & n10) && (aw(e10, t10), aN(t10, null, null, n10), aC()), a10 = e10.memoizedState, i10 = t10.memoizedState, a10.parent !== r10 ? (a10 = { parent: r10, cache: r10 }, t10.memoizedState = a10, 0 === t10.lanes && (t10.memoizedState = t10.updateQueue.baseState = a10), rj(t10, rZ, r10)) : (rj(t10, rZ, r10 = i10.cache), r10 !== a10.cache && rH(t10, [rZ], n10, true))), lS(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 29:
        throw t10.pendingProps;
    }
    throw Error(s(156, t10.tag));
  }
  function lG(e10) {
    e10.flags |= 4;
  }
  function lX(e10, t10, n10, r10, a10) {
    if ((t10 = 0 != (32 & e10.mode)) && (t10 = false), t10) {
      if (e10.flags |= 16777216, (335544128 & a10) === a10) if (e10.stateNode.complete) e10.flags |= 8192;
      else if (sh()) e10.flags |= 8192;
      else throw au = ai, ar;
    } else e10.flags &= -16777217;
  }
  function lK(e10, t10) {
    if ("stylesheet" !== t10.type || 0 != (4 & t10.state.loading)) e10.flags &= -16777217;
    else if (e10.flags |= 16777216, !u3(t10)) if (sh()) e10.flags |= 8192;
    else throw au = ai, ar;
  }
  function lY(e10, t10) {
    null !== t10 && (e10.flags |= 4), 16384 & e10.flags && (t10 = 22 !== e10.tag ? eE() : 536870912, e10.lanes |= t10, oK |= t10);
  }
  function lJ(e10, t10) {
    if (!rx) switch (e10.tailMode) {
      case "hidden":
        t10 = e10.tail;
        for (var n10 = null; null !== t10; ) null !== t10.alternate && (n10 = t10), t10 = t10.sibling;
        null === n10 ? e10.tail = null : n10.sibling = null;
        break;
      case "collapsed":
        n10 = e10.tail;
        for (var r10 = null; null !== n10; ) null !== n10.alternate && (r10 = n10), n10 = n10.sibling;
        null === r10 ? t10 || null === e10.tail ? e10.tail = null : e10.tail.sibling = null : r10.sibling = null;
    }
  }
  function lZ(e10) {
    var t10 = null !== e10.alternate && e10.alternate.child === e10.child, n10 = 0, r10 = 0;
    if (t10) for (var a10 = e10.child; null !== a10; ) n10 |= a10.lanes | a10.childLanes, r10 |= 65011712 & a10.subtreeFlags, r10 |= 65011712 & a10.flags, a10.return = e10, a10 = a10.sibling;
    else for (a10 = e10.child; null !== a10; ) n10 |= a10.lanes | a10.childLanes, r10 |= a10.subtreeFlags, r10 |= a10.flags, a10.return = e10, a10 = a10.sibling;
    return e10.subtreeFlags |= r10, e10.childLanes = n10, t10;
  }
  function l0(e10, t10) {
    switch (rw(t10), t10.tag) {
      case 3:
        rU(rZ), Q();
        break;
      case 26:
      case 27:
      case 5:
        X(t10);
        break;
      case 4:
        Q();
        break;
      case 31:
        null !== t10.memoizedState && aH(t10);
        break;
      case 13:
        aH(t10);
        break;
      case 19:
        j(aW);
        break;
      case 10:
        rU(t10.type);
        break;
      case 22:
      case 23:
        aH(t10), aM(), null !== e10 && j(r9);
        break;
      case 24:
        rU(rZ);
    }
  }
  function l1(e10, t10) {
    try {
      var n10 = t10.updateQueue, r10 = null !== n10 ? n10.lastEffect : null;
      if (null !== r10) {
        var a10 = r10.next;
        n10 = a10;
        do {
          if ((n10.tag & e10) === e10) {
            r10 = void 0;
            var i10 = n10.create;
            n10.inst.destroy = r10 = i10();
          }
          n10 = n10.next;
        } while (n10 !== a10);
      }
    } catch (e11) {
      sO(t10, t10.return, e11);
    }
  }
  function l2(e10, t10, n10) {
    try {
      var r10 = t10.updateQueue, a10 = null !== r10 ? r10.lastEffect : null;
      if (null !== a10) {
        var i10 = a10.next;
        r10 = i10;
        do {
          if ((r10.tag & e10) === e10) {
            var l10 = r10.inst, o10 = l10.destroy;
            if (void 0 !== o10) {
              l10.destroy = void 0, a10 = t10;
              try {
                o10();
              } catch (e11) {
                sO(a10, n10, e11);
              }
            }
          }
          r10 = r10.next;
        } while (r10 !== i10);
      }
    } catch (e11) {
      sO(t10, t10.return, e11);
    }
  }
  function l3(e10) {
    var t10 = e10.updateQueue;
    if (null !== t10) {
      var n10 = e10.stateNode;
      try {
        aA(t10, n10);
      } catch (t11) {
        sO(e10, e10.return, t11);
      }
    }
  }
  function l4(e10, t10, n10) {
    n10.props = lc(e10.type, e10.memoizedProps), n10.state = e10.memoizedState;
    try {
      n10.componentWillUnmount();
    } catch (n11) {
      sO(e10, t10, n11);
    }
  }
  function l8(e10, t10) {
    try {
      var n10 = e10.ref;
      if (null !== n10) {
        switch (e10.tag) {
          case 26:
          case 27:
          case 5:
            var r10 = e10.stateNode;
            break;
          default:
            r10 = e10.stateNode;
        }
        "function" == typeof n10 ? e10.refCleanup = n10(r10) : n10.current = r10;
      }
    } catch (n11) {
      sO(e10, t10, n11);
    }
  }
  function l6(e10, t10) {
    var n10 = e10.ref, r10 = e10.refCleanup;
    if (null !== n10) if ("function" == typeof r10) try {
      r10();
    } catch (n11) {
      sO(e10, t10, n11);
    } finally {
      e10.refCleanup = null, null != (e10 = e10.alternate) && (e10.refCleanup = null);
    }
    else if ("function" == typeof n10) try {
      n10(null);
    } catch (n11) {
      sO(e10, t10, n11);
    }
    else n10.current = null;
  }
  function l5(e10) {
    var t10 = e10.type, n10 = e10.memoizedProps, r10 = e10.stateNode;
    try {
      switch (t10) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n10.autoFocus && r10.focus();
          break;
        case "img":
          n10.src ? r10.src = n10.src : n10.srcSet && (r10.srcset = n10.srcSet);
      }
    } catch (t11) {
      sO(e10, e10.return, t11);
    }
  }
  function l9(e10, t10, n10) {
    try {
      var r10 = e10.stateNode;
      (function(e11, t11, n11, r11) {
        switch (t11) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "input":
            var a10 = null, i10 = null, l10 = null, o10 = null, u10 = null, c2 = null, f2 = null;
            for (h2 in n11) {
              var d2 = n11[h2];
              if (n11.hasOwnProperty(h2) && null != d2) switch (h2) {
                case "checked":
                case "value":
                  break;
                case "defaultValue":
                  u10 = d2;
                default:
                  r11.hasOwnProperty(h2) || uu(e11, t11, h2, null, r11, d2);
              }
            }
            for (var p2 in r11) {
              var h2 = r11[p2];
              if (d2 = n11[p2], r11.hasOwnProperty(p2) && (null != h2 || null != d2)) switch (p2) {
                case "type":
                  i10 = h2;
                  break;
                case "name":
                  a10 = h2;
                  break;
                case "checked":
                  c2 = h2;
                  break;
                case "defaultChecked":
                  f2 = h2;
                  break;
                case "value":
                  l10 = h2;
                  break;
                case "defaultValue":
                  o10 = h2;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != h2) throw Error(s(137, t11));
                  break;
                default:
                  h2 !== d2 && uu(e11, t11, p2, h2, r11, d2);
              }
            }
            tt(e11, l10, o10, u10, c2, f2, i10, a10);
            return;
          case "select":
            for (i10 in h2 = l10 = o10 = p2 = null, n11) if (u10 = n11[i10], n11.hasOwnProperty(i10) && null != u10) switch (i10) {
              case "value":
                break;
              case "multiple":
                h2 = u10;
              default:
                r11.hasOwnProperty(i10) || uu(e11, t11, i10, null, r11, u10);
            }
            for (a10 in r11) if (i10 = r11[a10], u10 = n11[a10], r11.hasOwnProperty(a10) && (null != i10 || null != u10)) switch (a10) {
              case "value":
                p2 = i10;
                break;
              case "defaultValue":
                o10 = i10;
                break;
              case "multiple":
                l10 = i10;
              default:
                i10 !== u10 && uu(e11, t11, a10, i10, r11, u10);
            }
            t11 = o10, n11 = l10, r11 = h2, null != p2 ? ta(e11, !!n11, p2, false) : !!r11 != !!n11 && (null != t11 ? ta(e11, !!n11, t11, true) : ta(e11, !!n11, n11 ? [] : "", false));
            return;
          case "textarea":
            for (o10 in h2 = p2 = null, n11) if (a10 = n11[o10], n11.hasOwnProperty(o10) && null != a10 && !r11.hasOwnProperty(o10)) switch (o10) {
              case "value":
              case "children":
                break;
              default:
                uu(e11, t11, o10, null, r11, a10);
            }
            for (l10 in r11) if (a10 = r11[l10], i10 = n11[l10], r11.hasOwnProperty(l10) && (null != a10 || null != i10)) switch (l10) {
              case "value":
                p2 = a10;
                break;
              case "defaultValue":
                h2 = a10;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (null != a10) throw Error(s(91));
                break;
              default:
                a10 !== i10 && uu(e11, t11, l10, a10, r11, i10);
            }
            ti(e11, p2, h2);
            return;
          case "option":
            for (var m2 in n11) p2 = n11[m2], n11.hasOwnProperty(m2) && null != p2 && !r11.hasOwnProperty(m2) && ("selected" === m2 ? e11.selected = false : uu(e11, t11, m2, null, r11, p2));
            for (u10 in r11) p2 = r11[u10], h2 = n11[u10], r11.hasOwnProperty(u10) && p2 !== h2 && (null != p2 || null != h2) && ("selected" === u10 ? e11.selected = p2 && "function" != typeof p2 && "symbol" != typeof p2 : uu(e11, t11, u10, p2, r11, h2));
            return;
          case "img":
          case "link":
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
          case "menuitem":
            for (var g2 in n11) p2 = n11[g2], n11.hasOwnProperty(g2) && null != p2 && !r11.hasOwnProperty(g2) && uu(e11, t11, g2, null, r11, p2);
            for (c2 in r11) if (p2 = r11[c2], h2 = n11[c2], r11.hasOwnProperty(c2) && p2 !== h2 && (null != p2 || null != h2)) switch (c2) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != p2) throw Error(s(137, t11));
                break;
              default:
                uu(e11, t11, c2, p2, r11, h2);
            }
            return;
          default:
            if (tf(t11)) {
              for (var v2 in n11) p2 = n11[v2], n11.hasOwnProperty(v2) && void 0 !== p2 && !r11.hasOwnProperty(v2) && uc(e11, t11, v2, void 0, r11, p2);
              for (f2 in r11) p2 = r11[f2], h2 = n11[f2], r11.hasOwnProperty(f2) && p2 !== h2 && (void 0 !== p2 || void 0 !== h2) && uc(e11, t11, f2, p2, r11, h2);
              return;
            }
        }
        for (var y2 in n11) p2 = n11[y2], n11.hasOwnProperty(y2) && null != p2 && !r11.hasOwnProperty(y2) && uu(e11, t11, y2, null, r11, p2);
        for (d2 in r11) p2 = r11[d2], h2 = n11[d2], r11.hasOwnProperty(d2) && p2 !== h2 && (null != p2 || null != h2) && uu(e11, t11, d2, p2, r11, h2);
      })(r10, e10.type, n10, t10), r10[eD] = t10;
    } catch (t11) {
      sO(e10, e10.return, t11);
    }
  }
  function l7(e10) {
    return 5 === e10.tag || 3 === e10.tag || 26 === e10.tag || 27 === e10.tag && uT(e10.type) || 4 === e10.tag;
  }
  function oe(e10) {
    e: for (; ; ) {
      for (; null === e10.sibling; ) {
        if (null === e10.return || l7(e10.return)) return null;
        e10 = e10.return;
      }
      for (e10.sibling.return = e10.return, e10 = e10.sibling; 5 !== e10.tag && 6 !== e10.tag && 18 !== e10.tag; ) {
        if (27 === e10.tag && uT(e10.type) || 2 & e10.flags || null === e10.child || 4 === e10.tag) continue e;
        e10.child.return = e10, e10 = e10.child;
      }
      if (!(2 & e10.flags)) return e10.stateNode;
    }
  }
  function ot(e10, t10, n10) {
    var r10 = e10.tag;
    if (5 === r10 || 6 === r10) e10 = e10.stateNode, t10 ? n10.insertBefore(e10, t10) : n10.appendChild(e10);
    else if (4 !== r10 && (27 === r10 && uT(e10.type) && (n10 = e10.stateNode), null !== (e10 = e10.child))) for (ot(e10, t10, n10), e10 = e10.sibling; null !== e10; ) ot(e10, t10, n10), e10 = e10.sibling;
  }
  function on(e10) {
    var t10 = e10.stateNode, n10 = e10.memoizedProps;
    try {
      for (var r10 = e10.type, a10 = t10.attributes; a10.length; ) t10.removeAttributeNode(a10[0]);
      uf(t10, r10, n10), t10[eI] = e10, t10[eD] = n10;
    } catch (t11) {
      sO(e10, e10.return, t11);
    }
  }
  var or = false, oa = false, oi = false, ol = "function" == typeof WeakSet ? WeakSet : Set, oo = null;
  function os(e10, t10, n10) {
    var r10 = n10.flags;
    switch (n10.tag) {
      case 0:
      case 11:
      case 15:
        o_(e10, n10), 4 & r10 && l1(5, n10);
        break;
      case 1:
        if (o_(e10, n10), 4 & r10) if (e10 = n10.stateNode, null === t10) try {
          e10.componentDidMount();
        } catch (e11) {
          sO(n10, n10.return, e11);
        }
        else {
          var a10 = lc(n10.type, t10.memoizedProps);
          t10 = t10.memoizedState;
          try {
            e10.componentDidUpdate(a10, t10, e10.__reactInternalSnapshotBeforeUpdate);
          } catch (e11) {
            sO(n10, n10.return, e11);
          }
        }
        64 & r10 && l3(n10), 512 & r10 && l8(n10, n10.return);
        break;
      case 3:
        if (o_(e10, n10), 64 & r10 && null !== (e10 = n10.updateQueue)) {
          if (t10 = null, null !== n10.child) switch (n10.child.tag) {
            case 27:
            case 5:
            case 1:
              t10 = n10.child.stateNode;
          }
          try {
            aA(e10, t10);
          } catch (e11) {
            sO(n10, n10.return, e11);
          }
        }
        break;
      case 27:
        null === t10 && 4 & r10 && on(n10);
      case 26:
      case 5:
        o_(e10, n10), null === t10 && 4 & r10 && l5(n10), 512 & r10 && l8(n10, n10.return);
        break;
      case 12:
      default:
        o_(e10, n10);
        break;
      case 31:
        o_(e10, n10), 4 & r10 && op(e10, n10);
        break;
      case 13:
        o_(e10, n10), 4 & r10 && oh(e10, n10), 64 & r10 && null !== (e10 = n10.memoizedState) && null !== (e10 = e10.dehydrated) && (function(e11, t11) {
          var n11 = e11.ownerDocument;
          if ("$~" === e11.data) e11._reactRetry = t11;
          else if ("$?" !== e11.data || "loading" !== n11.readyState) t11();
          else {
            var r11 = function() {
              t11(), n11.removeEventListener("DOMContentLoaded", r11);
            };
            n11.addEventListener("DOMContentLoaded", r11), e11._reactRetry = r11;
          }
        })(e10, n10 = sM.bind(null, n10));
        break;
      case 22:
        if (!(r10 = null !== n10.memoizedState || or)) {
          t10 = null !== t10 && null !== t10.memoizedState || oa, a10 = or;
          var i10 = oa;
          or = r10, (oa = t10) && !i10 ? (function e11(t11, n11, r11) {
            for (r11 = r11 && 0 != (8772 & n11.subtreeFlags), n11 = n11.child; null !== n11; ) {
              var a11 = n11.alternate, i11 = t11, l10 = n11, o10 = l10.flags;
              switch (l10.tag) {
                case 0:
                case 11:
                case 15:
                  e11(i11, l10, r11), l1(4, l10);
                  break;
                case 1:
                  if (e11(i11, l10, r11), "function" == typeof (i11 = (a11 = l10).stateNode).componentDidMount) try {
                    i11.componentDidMount();
                  } catch (e12) {
                    sO(a11, a11.return, e12);
                  }
                  if (null !== (i11 = (a11 = l10).updateQueue)) {
                    var s10 = a11.stateNode;
                    try {
                      var u10 = i11.shared.hiddenCallbacks;
                      if (null !== u10) for (i11.shared.hiddenCallbacks = null, i11 = 0; i11 < u10.length; i11++) aR(u10[i11], s10);
                    } catch (e12) {
                      sO(a11, a11.return, e12);
                    }
                  }
                  r11 && 64 & o10 && l3(l10), l8(l10, l10.return);
                  break;
                case 27:
                  on(l10);
                case 26:
                case 5:
                  e11(i11, l10, r11), r11 && null === a11 && 4 & o10 && l5(l10), l8(l10, l10.return);
                  break;
                case 12:
                default:
                  e11(i11, l10, r11);
                  break;
                case 31:
                  e11(i11, l10, r11), r11 && 4 & o10 && op(i11, l10);
                  break;
                case 13:
                  e11(i11, l10, r11), r11 && 4 & o10 && oh(i11, l10);
                  break;
                case 22:
                  null === l10.memoizedState && e11(i11, l10, r11), l8(l10, l10.return);
                case 30:
              }
              n11 = n11.sibling;
            }
          })(e10, n10, 0 != (8772 & n10.subtreeFlags)) : o_(e10, n10), or = a10, oa = i10;
        }
      case 30:
    }
  }
  var ou = null, oc = false;
  function of(e10, t10, n10) {
    for (n10 = n10.child; null !== n10; ) od(e10, t10, n10), n10 = n10.sibling;
  }
  function od(e10, t10, n10) {
    if (ep && "function" == typeof ep.onCommitFiberUnmount) try {
      ep.onCommitFiberUnmount(ed, n10);
    } catch (e11) {
    }
    switch (n10.tag) {
      case 26:
        oa || l6(n10, t10), of(e10, t10, n10), n10.memoizedState ? n10.memoizedState.count-- : n10.stateNode && (n10 = n10.stateNode).parentNode.removeChild(n10);
        break;
      case 27:
        oa || l6(n10, t10);
        var r10 = ou, a10 = oc;
        uT(n10.type) && (ou = n10.stateNode, oc = false), of(e10, t10, n10), uz(n10.stateNode), ou = r10, oc = a10;
        break;
      case 5:
        oa || l6(n10, t10);
      case 6:
        if (r10 = ou, a10 = oc, ou = null, of(e10, t10, n10), ou = r10, oc = a10, null !== ou) if (oc) try {
          (9 === ou.nodeType ? ou.body : "HTML" === ou.nodeName ? ou.ownerDocument.body : ou).removeChild(n10.stateNode);
        } catch (e11) {
          sO(n10, t10, e11);
        }
        else try {
          ou.removeChild(n10.stateNode);
        } catch (e11) {
          sO(n10, t10, e11);
        }
        break;
      case 18:
        null !== ou && (oc ? (ux(9 === (e10 = ou).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10, n10.stateNode), cO(e10)) : ux(ou, n10.stateNode));
        break;
      case 4:
        r10 = ou, a10 = oc, ou = n10.stateNode.containerInfo, oc = true, of(e10, t10, n10), ou = r10, oc = a10;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        l2(2, n10, t10), oa || l2(4, n10, t10), of(e10, t10, n10);
        break;
      case 1:
        oa || (l6(n10, t10), "function" == typeof (r10 = n10.stateNode).componentWillUnmount && l4(n10, t10, r10)), of(e10, t10, n10);
        break;
      case 21:
      default:
        of(e10, t10, n10);
        break;
      case 22:
        oa = (r10 = oa) || null !== n10.memoizedState, of(e10, t10, n10), oa = r10;
    }
  }
  function op(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState)) {
      e10 = e10.dehydrated;
      try {
        cO(e10);
      } catch (e11) {
        sO(t10, t10.return, e11);
      }
    }
  }
  function oh(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState) && null !== (e10 = e10.dehydrated)) try {
      cO(e10);
    } catch (e11) {
      sO(t10, t10.return, e11);
    }
  }
  function om(e10, t10) {
    var n10 = (function(e11) {
      switch (e11.tag) {
        case 31:
        case 13:
        case 19:
          var t11 = e11.stateNode;
          return null === t11 && (t11 = e11.stateNode = new ol()), t11;
        case 22:
          return null === (t11 = (e11 = e11.stateNode)._retryCache) && (t11 = e11._retryCache = new ol()), t11;
        default:
          throw Error(s(435, e11.tag));
      }
    })(e10);
    t10.forEach(function(t11) {
      if (!n10.has(t11)) {
        n10.add(t11);
        var r10 = sz.bind(null, e10, t11);
        t11.then(r10, r10);
      }
    });
  }
  function og(e10, t10) {
    var n10 = t10.deletions;
    if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
      var a10 = n10[r10], i10 = e10, l10 = t10, o10 = l10;
      e: for (; null !== o10; ) {
        switch (o10.tag) {
          case 27:
            if (uT(o10.type)) {
              ou = o10.stateNode, oc = false;
              break e;
            }
            break;
          case 5:
            ou = o10.stateNode, oc = false;
            break e;
          case 3:
          case 4:
            ou = o10.stateNode.containerInfo, oc = true;
            break e;
        }
        o10 = o10.return;
      }
      if (null === ou) throw Error(s(160));
      od(i10, l10, a10), ou = null, oc = false, null !== (i10 = a10.alternate) && (i10.return = null), a10.return = null;
    }
    if (13886 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) oy(t10, e10), t10 = t10.sibling;
  }
  var ov = null;
  function oy(e10, t10) {
    var n10 = e10.alternate, r10 = e10.flags;
    switch (e10.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        og(t10, e10), ob(e10), 4 & r10 && (l2(3, e10, e10.return), l1(3, e10), l2(5, e10, e10.return));
        break;
      case 1:
        og(t10, e10), ob(e10), 512 & r10 && (oa || null === n10 || l6(n10, n10.return)), 64 & r10 && or && null !== (e10 = e10.updateQueue) && null !== (r10 = e10.callbacks) && (n10 = e10.shared.hiddenCallbacks, e10.shared.hiddenCallbacks = null === n10 ? r10 : n10.concat(r10));
        break;
      case 26:
        var a10 = ov;
        if (og(t10, e10), ob(e10), 512 & r10 && (oa || null === n10 || l6(n10, n10.return)), 4 & r10) {
          var i10 = null !== n10 ? n10.memoizedState : null;
          if (r10 = e10.memoizedState, null === n10) if (null === r10) if (null === e10.stateNode) {
            e: {
              r10 = e10.type, n10 = e10.memoizedProps, a10 = a10.ownerDocument || a10;
              t: switch (r10) {
                case "title":
                  (!(i10 = a10.getElementsByTagName("title")[0]) || i10[eU] || i10[eI] || "http://www.w3.org/2000/svg" === i10.namespaceURI || i10.hasAttribute("itemprop")) && (i10 = a10.createElement(r10), a10.head.insertBefore(i10, a10.querySelector("head > title"))), uf(i10, r10, n10), i10[eI] = e10, eQ(i10), r10 = i10;
                  break e;
                case "link":
                  var l10 = u1("link", "href", a10).get(r10 + (n10.href || ""));
                  if (l10) {
                    for (var o10 = 0; o10 < l10.length; o10++) if ((i10 = l10[o10]).getAttribute("href") === (null == n10.href || "" === n10.href ? null : n10.href) && i10.getAttribute("rel") === (null == n10.rel ? null : n10.rel) && i10.getAttribute("title") === (null == n10.title ? null : n10.title) && i10.getAttribute("crossorigin") === (null == n10.crossOrigin ? null : n10.crossOrigin)) {
                      l10.splice(o10, 1);
                      break t;
                    }
                  }
                  uf(i10 = a10.createElement(r10), r10, n10), a10.head.appendChild(i10);
                  break;
                case "meta":
                  if (l10 = u1("meta", "content", a10).get(r10 + (n10.content || ""))) {
                    for (o10 = 0; o10 < l10.length; o10++) if ((i10 = l10[o10]).getAttribute("content") === (null == n10.content ? null : "" + n10.content) && i10.getAttribute("name") === (null == n10.name ? null : n10.name) && i10.getAttribute("property") === (null == n10.property ? null : n10.property) && i10.getAttribute("http-equiv") === (null == n10.httpEquiv ? null : n10.httpEquiv) && i10.getAttribute("charset") === (null == n10.charSet ? null : n10.charSet)) {
                      l10.splice(o10, 1);
                      break t;
                    }
                  }
                  uf(i10 = a10.createElement(r10), r10, n10), a10.head.appendChild(i10);
                  break;
                default:
                  throw Error(s(468, r10));
              }
              i10[eI] = e10, eQ(i10), r10 = i10;
            }
            e10.stateNode = r10;
          } else u2(a10, e10.type, e10.stateNode);
          else e10.stateNode = uK(a10, r10, e10.memoizedProps);
          else i10 !== r10 ? (null === i10 ? null !== n10.stateNode && (n10 = n10.stateNode).parentNode.removeChild(n10) : i10.count--, null === r10 ? u2(a10, e10.type, e10.stateNode) : uK(a10, r10, e10.memoizedProps)) : null === r10 && null !== e10.stateNode && l9(e10, e10.memoizedProps, n10.memoizedProps);
        }
        break;
      case 27:
        og(t10, e10), ob(e10), 512 & r10 && (oa || null === n10 || l6(n10, n10.return)), null !== n10 && 4 & r10 && l9(e10, e10.memoizedProps, n10.memoizedProps);
        break;
      case 5:
        if (og(t10, e10), ob(e10), 512 & r10 && (oa || null === n10 || l6(n10, n10.return)), 32 & e10.flags) {
          a10 = e10.stateNode;
          try {
            to(a10, "");
          } catch (t11) {
            sO(e10, e10.return, t11);
          }
        }
        4 & r10 && null != e10.stateNode && (a10 = e10.memoizedProps, l9(e10, a10, null !== n10 ? n10.memoizedProps : a10)), 1024 & r10 && (oi = true);
        break;
      case 6:
        if (og(t10, e10), ob(e10), 4 & r10) {
          if (null === e10.stateNode) throw Error(s(162));
          r10 = e10.memoizedProps, n10 = e10.stateNode;
          try {
            n10.nodeValue = r10;
          } catch (t11) {
            sO(e10, e10.return, t11);
          }
        }
        break;
      case 3:
        if (u0 = null, a10 = ov, ov = uj(t10.containerInfo), og(t10, e10), ov = a10, ob(e10), 4 & r10 && null !== n10 && n10.memoizedState.isDehydrated) try {
          cO(t10.containerInfo);
        } catch (t11) {
          sO(e10, e10.return, t11);
        }
        oi && (oi = false, (function e11(t11) {
          if (1024 & t11.subtreeFlags) for (t11 = t11.child; null !== t11; ) {
            var n11 = t11;
            e11(n11), 5 === n11.tag && 1024 & n11.flags && n11.stateNode.reset(), t11 = t11.sibling;
          }
        })(e10));
        break;
      case 4:
        r10 = ov, ov = uj(e10.stateNode.containerInfo), og(t10, e10), ob(e10), ov = r10;
        break;
      case 12:
      default:
        og(t10, e10), ob(e10);
        break;
      case 31:
      case 19:
        og(t10, e10), ob(e10), 4 & r10 && null !== (r10 = e10.updateQueue) && (e10.updateQueue = null, om(e10, r10));
        break;
      case 13:
        og(t10, e10), ob(e10), 8192 & e10.child.flags && null !== e10.memoizedState != (null !== n10 && null !== n10.memoizedState) && (o0 = ei()), 4 & r10 && null !== (r10 = e10.updateQueue) && (e10.updateQueue = null, om(e10, r10));
        break;
      case 22:
        a10 = null !== e10.memoizedState;
        var u10 = null !== n10 && null !== n10.memoizedState, c2 = or, f2 = oa;
        if (or = c2 || a10, oa = f2 || u10, og(t10, e10), oa = f2, or = c2, ob(e10), 8192 & r10) e: for ((t10 = e10.stateNode)._visibility = a10 ? -2 & t10._visibility : 1 | t10._visibility, a10 && (null === n10 || u10 || or || oa || (function e11(t11) {
          for (t11 = t11.child; null !== t11; ) {
            var n11 = t11;
            switch (n11.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                l2(4, n11, n11.return), e11(n11);
                break;
              case 1:
                l6(n11, n11.return);
                var r11 = n11.stateNode;
                "function" == typeof r11.componentWillUnmount && l4(n11, n11.return, r11), e11(n11);
                break;
              case 27:
                uz(n11.stateNode);
              case 26:
              case 5:
                l6(n11, n11.return), e11(n11);
                break;
              case 22:
                null === n11.memoizedState && e11(n11);
                break;
              default:
                e11(n11);
            }
            t11 = t11.sibling;
          }
        })(e10)), n10 = null, t10 = e10; ; ) {
          if (5 === t10.tag || 26 === t10.tag) {
            if (null === n10) {
              u10 = n10 = t10;
              try {
                if (i10 = u10.stateNode, a10) l10 = i10.style, "function" == typeof l10.setProperty ? l10.setProperty("display", "none", "important") : l10.display = "none";
                else {
                  o10 = u10.stateNode;
                  var d2 = u10.memoizedProps.style, p2 = null != d2 && d2.hasOwnProperty("display") ? d2.display : null;
                  o10.style.display = null == p2 || "boolean" == typeof p2 ? "" : ("" + p2).trim();
                }
              } catch (e11) {
                sO(u10, u10.return, e11);
              }
            }
          } else if (6 === t10.tag) {
            if (null === n10) {
              u10 = t10;
              try {
                u10.stateNode.nodeValue = a10 ? "" : u10.memoizedProps;
              } catch (e11) {
                sO(u10, u10.return, e11);
              }
            }
          } else if (18 === t10.tag) {
            if (null === n10) {
              u10 = t10;
              try {
                var h2 = u10.stateNode;
                a10 ? uP(h2, true) : uP(u10.stateNode, false);
              } catch (e11) {
                sO(u10, u10.return, e11);
              }
            }
          } else if ((22 !== t10.tag && 23 !== t10.tag || null === t10.memoizedState || t10 === e10) && null !== t10.child) {
            t10.child.return = t10, t10 = t10.child;
            continue;
          }
          if (t10 === e10) break;
          for (; null === t10.sibling; ) {
            if (null === t10.return || t10.return === e10) break e;
            n10 === t10 && (n10 = null), t10 = t10.return;
          }
          n10 === t10 && (n10 = null), t10.sibling.return = t10.return, t10 = t10.sibling;
        }
        4 & r10 && null !== (r10 = e10.updateQueue) && null !== (n10 = r10.retryQueue) && (r10.retryQueue = null, om(e10, n10));
      case 30:
      case 21:
    }
  }
  function ob(e10) {
    var t10 = e10.flags;
    if (2 & t10) {
      try {
        for (var n10, r10 = e10.return; null !== r10; ) {
          if (l7(r10)) {
            n10 = r10;
            break;
          }
          r10 = r10.return;
        }
        if (null == n10) throw Error(s(160));
        switch (n10.tag) {
          case 27:
            var a10 = n10.stateNode, i10 = oe(e10);
            ot(e10, i10, a10);
            break;
          case 5:
            var l10 = n10.stateNode;
            32 & n10.flags && (to(l10, ""), n10.flags &= -33);
            var o10 = oe(e10);
            ot(e10, o10, l10);
            break;
          case 3:
          case 4:
            var u10 = n10.stateNode.containerInfo, c2 = oe(e10);
            !(function e11(t11, n11, r11) {
              var a11 = t11.tag;
              if (5 === a11 || 6 === a11) t11 = t11.stateNode, n11 ? (9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).insertBefore(t11, n11) : ((n11 = 9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).appendChild(t11), null != (r11 = r11._reactRootContainer) || null !== n11.onclick || (n11.onclick = tm));
              else if (4 !== a11 && (27 === a11 && uT(t11.type) && (r11 = t11.stateNode, n11 = null), null !== (t11 = t11.child))) for (e11(t11, n11, r11), t11 = t11.sibling; null !== t11; ) e11(t11, n11, r11), t11 = t11.sibling;
            })(e10, c2, u10);
            break;
          default:
            throw Error(s(161));
        }
      } catch (t11) {
        sO(e10, e10.return, t11);
      }
      e10.flags &= -3;
    }
    4096 & t10 && (e10.flags &= -4097);
  }
  function o_(e10, t10) {
    if (8772 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) os(e10, t10.alternate, t10), t10 = t10.sibling;
  }
  function oS(e10, t10) {
    var n10 = null;
    null !== e10 && null !== e10.memoizedState && null !== e10.memoizedState.cachePool && (n10 = e10.memoizedState.cachePool.pool), e10 = null, null !== t10.memoizedState && null !== t10.memoizedState.cachePool && (e10 = t10.memoizedState.cachePool.pool), e10 !== n10 && (null != e10 && e10.refCount++, null != n10 && r1(n10));
  }
  function ow(e10, t10) {
    e10 = null, null !== t10.alternate && (e10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== e10 && (t10.refCount++, null != e10 && r1(e10));
  }
  function oE(e10, t10, n10, r10) {
    if (10256 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) ok(e10, t10, n10, r10), t10 = t10.sibling;
  }
  function ok(e10, t10, n10, r10) {
    var a10 = t10.flags;
    switch (t10.tag) {
      case 0:
      case 11:
      case 15:
        oE(e10, t10, n10, r10), 2048 & a10 && l1(9, t10);
        break;
      case 1:
      case 31:
      case 13:
      default:
        oE(e10, t10, n10, r10);
        break;
      case 3:
        oE(e10, t10, n10, r10), 2048 & a10 && (e10 = null, null !== t10.alternate && (e10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== e10 && (t10.refCount++, null != e10 && r1(e10)));
        break;
      case 12:
        if (2048 & a10) {
          oE(e10, t10, n10, r10), e10 = t10.stateNode;
          try {
            var i10 = t10.memoizedProps, l10 = i10.id, o10 = i10.onPostCommit;
            "function" == typeof o10 && o10(l10, null === t10.alternate ? "mount" : "update", e10.passiveEffectDuration, -0);
          } catch (e11) {
            sO(t10, t10.return, e11);
          }
        } else oE(e10, t10, n10, r10);
        break;
      case 23:
        break;
      case 22:
        i10 = t10.stateNode, l10 = t10.alternate, null !== t10.memoizedState ? 2 & i10._visibility ? oE(e10, t10, n10, r10) : oT(e10, t10) : 2 & i10._visibility ? oE(e10, t10, n10, r10) : (i10._visibility |= 2, (function e11(t11, n11, r11, a11, i11) {
          for (i11 = i11 && 0 != (10256 & n11.subtreeFlags), n11 = n11.child; null !== n11; ) {
            var l11 = n11, o11 = l11.flags;
            switch (l11.tag) {
              case 0:
              case 11:
              case 15:
                e11(t11, l11, r11, a11, i11), l1(8, l11);
                break;
              case 23:
                break;
              case 22:
                var s10 = l11.stateNode;
                null !== l11.memoizedState ? 2 & s10._visibility ? e11(t11, l11, r11, a11, i11) : oT(t11, l11) : (s10._visibility |= 2, e11(t11, l11, r11, a11, i11)), i11 && 2048 & o11 && oS(l11.alternate, l11);
                break;
              case 24:
                e11(t11, l11, r11, a11, i11), i11 && 2048 & o11 && ow(l11.alternate, l11);
                break;
              default:
                e11(t11, l11, r11, a11, i11);
            }
            n11 = n11.sibling;
          }
        })(e10, t10, n10, r10, 0 != (10256 & t10.subtreeFlags))), 2048 & a10 && oS(l10, t10);
        break;
      case 24:
        oE(e10, t10, n10, r10), 2048 & a10 && ow(t10.alternate, t10);
    }
  }
  function oT(e10, t10) {
    if (10256 & t10.subtreeFlags) for (t10 = t10.child; null !== t10; ) {
      var n10 = t10, r10 = n10.flags;
      switch (n10.tag) {
        case 22:
          oT(e10, n10), 2048 & r10 && oS(n10.alternate, n10);
          break;
        case 24:
          oT(e10, n10), 2048 & r10 && ow(n10.alternate, n10);
          break;
        default:
          oT(e10, n10);
      }
      t10 = t10.sibling;
    }
  }
  var ox = 8192;
  function oP(e10, t10, n10) {
    if (e10.subtreeFlags & ox) for (e10 = e10.child; null !== e10; ) oC(e10, t10, n10), e10 = e10.sibling;
  }
  function oC(e10, t10, n10) {
    switch (e10.tag) {
      case 26:
        oP(e10, t10, n10), e10.flags & ox && null !== e10.memoizedState && (function(e11, t11, n11, r11) {
          if ("stylesheet" === n11.type && ("string" != typeof r11.media || false !== matchMedia(r11.media).matches) && 0 == (4 & n11.state.loading)) {
            if (null === n11.instance) {
              var a10 = uq(r11.href), i10 = t11.querySelector(uV(a10));
              if (i10) {
                null !== (t11 = i10._p) && "object" == typeof t11 && "function" == typeof t11.then && (e11.count++, e11 = u8.bind(e11), t11.then(e11, e11)), n11.state.loading |= 4, n11.instance = i10, eQ(i10);
                return;
              }
              i10 = t11.ownerDocument || t11, r11 = uQ(r11), (a10 = uF.get(a10)) && uJ(r11, a10), eQ(i10 = i10.createElement("link"));
              var l10 = i10;
              l10._p = new Promise(function(e12, t12) {
                l10.onload = e12, l10.onerror = t12;
              }), uf(i10, "link", r11), n11.instance = i10;
            }
            null === e11.stylesheets && (e11.stylesheets = /* @__PURE__ */ new Map()), e11.stylesheets.set(n11, t11), (t11 = n11.state.preload) && 0 == (3 & n11.state.loading) && (e11.count++, n11 = u8.bind(e11), t11.addEventListener("load", n11), t11.addEventListener("error", n11));
          }
        })(n10, ov, e10.memoizedState, e10.memoizedProps);
        break;
      case 5:
      default:
        oP(e10, t10, n10);
        break;
      case 3:
      case 4:
        var r10 = ov;
        ov = uj(e10.stateNode.containerInfo), oP(e10, t10, n10), ov = r10;
        break;
      case 22:
        null === e10.memoizedState && (null !== (r10 = e10.alternate) && null !== r10.memoizedState ? (r10 = ox, ox = 16777216, oP(e10, t10, n10), ox = r10) : oP(e10, t10, n10));
    }
  }
  function oN(e10) {
    var t10 = e10.alternate;
    if (null !== t10 && null !== (e10 = t10.child)) {
      t10.child = null;
      do
        t10 = e10.sibling, e10.sibling = null, e10 = t10;
      while (null !== e10);
    }
  }
  function oR(e10) {
    var t10 = e10.deletions;
    if (0 != (16 & e10.flags)) {
      if (null !== t10) for (var n10 = 0; n10 < t10.length; n10++) {
        var r10 = t10[n10];
        oo = r10, oO(r10, e10);
      }
      oN(e10);
    }
    if (10256 & e10.subtreeFlags) for (e10 = e10.child; null !== e10; ) oA(e10), e10 = e10.sibling;
  }
  function oA(e10) {
    switch (e10.tag) {
      case 0:
      case 11:
      case 15:
        oR(e10), 2048 & e10.flags && l2(9, e10, e10.return);
        break;
      case 3:
      case 12:
      default:
        oR(e10);
        break;
      case 22:
        var t10 = e10.stateNode;
        null !== e10.memoizedState && 2 & t10._visibility && (null === e10.return || 13 !== e10.return.tag) ? (t10._visibility &= -3, (function e11(t11) {
          var n10 = t11.deletions;
          if (0 != (16 & t11.flags)) {
            if (null !== n10) for (var r10 = 0; r10 < n10.length; r10++) {
              var a10 = n10[r10];
              oo = a10, oO(a10, t11);
            }
            oN(t11);
          }
          for (t11 = t11.child; null !== t11; ) {
            switch ((n10 = t11).tag) {
              case 0:
              case 11:
              case 15:
                l2(8, n10, n10.return), e11(n10);
                break;
              case 22:
                2 & (r10 = n10.stateNode)._visibility && (r10._visibility &= -3, e11(n10));
                break;
              default:
                e11(n10);
            }
            t11 = t11.sibling;
          }
        })(e10)) : oR(e10);
    }
  }
  function oO(e10, t10) {
    for (; null !== oo; ) {
      var n10 = oo;
      switch (n10.tag) {
        case 0:
        case 11:
        case 15:
          l2(8, n10, t10);
          break;
        case 23:
        case 22:
          if (null !== n10.memoizedState && null !== n10.memoizedState.cachePool) {
            var r10 = n10.memoizedState.cachePool.pool;
            null != r10 && r10.refCount++;
          }
          break;
        case 24:
          r1(n10.memoizedState.cache);
      }
      if (null !== (r10 = n10.child)) r10.return = n10, oo = r10;
      else for (n10 = e10; null !== oo; ) {
        var a10 = (r10 = oo).sibling, i10 = r10.return;
        if (!(function e11(t11) {
          var n11 = t11.alternate;
          null !== n11 && (t11.alternate = null, e11(n11)), t11.child = null, t11.deletions = null, t11.sibling = null, 5 === t11.tag && null !== (n11 = t11.stateNode) && eB(n11), t11.stateNode = null, t11.return = null, t11.dependencies = null, t11.memoizedProps = null, t11.memoizedState = null, t11.pendingProps = null, t11.stateNode = null, t11.updateQueue = null;
        })(r10), r10 === n10) {
          oo = null;
          break;
        }
        if (null !== a10) {
          a10.return = i10, oo = a10;
          break;
        }
        oo = i10;
      }
    }
  }
  var oL = { getCacheForType: function(e10) {
    var t10 = rQ(rZ), n10 = t10.data.get(e10);
    return void 0 === n10 && (n10 = e10(), t10.data.set(e10, n10)), n10;
  }, cacheSignal: function() {
    return rQ(rZ).controller.signal;
  } }, oI = "function" == typeof WeakMap ? WeakMap : Map, oD = 0, oM = null, oz = null, oF = 0, o$ = 0, oj = null, oU = false, oB = false, oH = false, oW = 0, oq = 0, oV = 0, oQ = 0, oG = 0, oX = 0, oK = 0, oY = null, oJ = null, oZ = false, o0 = 0, o1 = 0, o2 = 1 / 0, o3 = null, o4 = null, o8 = 0, o6 = null, o5 = null, o9 = 0, o7 = 0, se = null, st = null, sn = 0, sr = null;
  function sa() {
    return 0 != (2 & oD) && 0 !== oF ? oF & -oF : null !== I.T ? sY() : eA();
  }
  function si() {
    if (0 === oX) if (0 == (536870912 & oF) || rx) {
      var e10 = ey;
      0 == (3932160 & (ey <<= 1)) && (ey = 262144), oX = e10;
    } else oX = 536870912;
    return null !== (e10 = az.current) && (e10.flags |= 32), oX;
  }
  function sl(e10, t10, n10) {
    (e10 === oM && (2 === o$ || 9 === o$) || null !== e10.cancelPendingCommit) && (sd(e10, 0), su(e10, oF, oX, false)), eT(e10, n10), (0 == (2 & oD) || e10 !== oM) && (e10 === oM && (0 == (2 & oD) && (oQ |= n10), 4 === oq && su(e10, oF, oX, false)), sW(e10));
  }
  function so(e10, t10, n10) {
    if (0 != (6 & oD)) throw Error(s(327));
    for (var r10 = !n10 && 0 == (127 & t10) && 0 == (t10 & e10.expiredLanes) || ew(e10, t10), a10 = r10 ? (function(e11, t11) {
      var n11 = oD;
      oD |= 2;
      var r11 = sm(), a11 = sg();
      oM !== e11 || oF !== t11 ? (o3 = null, o2 = ei() + 500, sd(e11, t11)) : oB = ew(e11, t11);
      e: for (; ; ) try {
        if (0 !== o$ && null !== oz) {
          t11 = oz;
          var i11 = oj;
          t: switch (o$) {
            case 1:
              o$ = 0, oj = null, sS(e11, t11, i11, 1);
              break;
            case 2:
            case 9:
              if (al(i11)) {
                o$ = 0, oj = null, s_(t11);
                break;
              }
              t11 = function() {
                2 !== o$ && 9 !== o$ || oM !== e11 || (o$ = 7), sW(e11);
              }, i11.then(t11, t11);
              break e;
            case 3:
              o$ = 7;
              break e;
            case 4:
              o$ = 5;
              break e;
            case 7:
              al(i11) ? (o$ = 0, oj = null, s_(t11)) : (o$ = 0, oj = null, sS(e11, t11, i11, 7));
              break;
            case 5:
              var l11 = null;
              switch (oz.tag) {
                case 26:
                  l11 = oz.memoizedState;
                case 5:
                case 27:
                  var o11 = oz;
                  if (l11 ? u3(l11) : o11.stateNode.complete) {
                    o$ = 0, oj = null;
                    var u10 = o11.sibling;
                    if (null !== u10) oz = u10;
                    else {
                      var c2 = o11.return;
                      null !== c2 ? (oz = c2, sw(c2)) : oz = null;
                    }
                    break t;
                  }
              }
              o$ = 0, oj = null, sS(e11, t11, i11, 5);
              break;
            case 6:
              o$ = 0, oj = null, sS(e11, t11, i11, 6);
              break;
            case 8:
              sf(), oq = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        for (; null !== oz && !er(); ) sb(oz);
        break;
      } catch (t12) {
        sp(e11, t12);
      }
      return (r$ = rF = null, I.H = r11, I.A = a11, oD = n11, null !== oz) ? 0 : (oM = null, oF = 0, n1(), oq);
    })(e10, t10) : sy(e10, t10, true), i10 = r10; ; ) {
      if (0 === a10) oB && !r10 && su(e10, t10, 0, false);
      else {
        if (n10 = e10.current.alternate, i10 && !(function(e11) {
          for (var t11 = e11; ; ) {
            var n11 = t11.tag;
            if ((0 === n11 || 11 === n11 || 15 === n11) && 16384 & t11.flags && null !== (n11 = t11.updateQueue) && null !== (n11 = n11.stores)) for (var r11 = 0; r11 < n11.length; r11++) {
              var a11 = n11[r11], i11 = a11.getSnapshot;
              a11 = a11.value;
              try {
                if (!nk(i11(), a11)) return false;
              } catch (e12) {
                return false;
              }
            }
            if (n11 = t11.child, 16384 & t11.subtreeFlags && null !== n11) n11.return = t11, t11 = n11;
            else {
              if (t11 === e11) break;
              for (; null === t11.sibling; ) {
                if (null === t11.return || t11.return === e11) return true;
                t11 = t11.return;
              }
              t11.sibling.return = t11.return, t11 = t11.sibling;
            }
          }
          return true;
        })(n10)) {
          a10 = sy(e10, t10, false), i10 = false;
          continue;
        }
        if (2 === a10) {
          if (i10 = t10, e10.errorRecoveryDisabledLanes & i10) var l10 = 0;
          else l10 = 0 != (l10 = -536870913 & e10.pendingLanes) ? l10 : 536870912 & l10 ? 536870912 : 0;
          if (0 !== l10) {
            t10 = l10;
            e: {
              a10 = oY;
              var o10 = e10.current.memoizedState.isDehydrated;
              if (o10 && (sd(e10, l10).flags |= 256), 2 !== (l10 = sy(e10, l10, false))) {
                if (oH && !o10) {
                  e10.errorRecoveryDisabledLanes |= i10, oQ |= i10, a10 = 4;
                  break e;
                }
                i10 = oJ, oJ = a10, null !== i10 && (null === oJ ? oJ = i10 : oJ.push.apply(oJ, i10));
              }
              a10 = l10;
            }
            if (i10 = false, 2 !== a10) continue;
          }
        }
        if (1 === a10) {
          sd(e10, 0), su(e10, t10, 0, true);
          break;
        }
        e: {
          switch (r10 = e10, i10 = a10) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((4194048 & t10) !== t10) break;
            case 6:
              su(r10, t10, oX, !oU);
              break e;
            case 2:
              oJ = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((62914560 & t10) === t10 && 10 < (a10 = o0 + 300 - ei())) {
            if (su(r10, t10, oX, !oU), 0 !== eS(r10, 0, true)) break e;
            o9 = t10, r10.timeoutHandle = u_(ss.bind(null, r10, n10, oJ, o3, oZ, t10, oX, oQ, oK, oU, i10, "Throttled", -0, 0), a10);
            break e;
          }
          ss(r10, n10, oJ, o3, oZ, t10, oX, oQ, oK, oU, i10, null, -0, 0);
        }
      }
      break;
    }
    sW(e10);
  }
  function ss(e10, t10, n10, r10, a10, i10, l10, o10, s10, u10, c2, f2, d2, p2) {
    if (e10.timeoutHandle = -1, 8192 & (f2 = t10.subtreeFlags) || 16785408 == (16785408 & f2)) {
      oC(t10, i10, f2 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: tm });
      var h2, m2, g2 = (62914560 & i10) === i10 ? o0 - ei() : (4194048 & i10) === i10 ? o1 - ei() : 0;
      if (null !== (h2 = f2, m2 = g2, h2.stylesheets && 0 === h2.count && u5(h2, h2.stylesheets), g2 = 0 < h2.count || 0 < h2.imgCount ? function(e11) {
        var t11 = setTimeout(function() {
          if (h2.stylesheets && u5(h2, h2.stylesheets), h2.unsuspend) {
            var e12 = h2.unsuspend;
            h2.unsuspend = null, e12();
          }
        }, 6e4 + m2);
        0 < h2.imgBytes && 0 === u4 && (u4 = 62500 * (function() {
          if ("function" == typeof performance.getEntriesByType) {
            for (var e12 = 0, t12 = 0, n12 = performance.getEntriesByType("resource"), r11 = 0; r11 < n12.length; r11++) {
              var a11 = n12[r11], i11 = a11.transferSize, l11 = a11.initiatorType, o11 = a11.duration;
              if (i11 && o11 && ud(l11)) {
                for (l11 = 0, o11 = a11.responseEnd, r11 += 1; r11 < n12.length; r11++) {
                  var s11 = n12[r11], u11 = s11.startTime;
                  if (u11 > o11) break;
                  var c3 = s11.transferSize, f3 = s11.initiatorType;
                  c3 && ud(f3) && (l11 += c3 * ((s11 = s11.responseEnd) < o11 ? 1 : (o11 - u11) / (s11 - u11)));
                }
                if (--r11, t12 += 8 * (i11 + l11) / (a11.duration / 1e3), 10 < ++e12) break;
              }
            }
            if (0 < e12) return t12 / e12 / 1e6;
          }
          return navigator.connection && "number" == typeof (e12 = navigator.connection.downlink) ? e12 : 5;
        })());
        var n11 = setTimeout(function() {
          if (h2.waitingForImages = false, 0 === h2.count && (h2.stylesheets && u5(h2, h2.stylesheets), h2.unsuspend)) {
            var e12 = h2.unsuspend;
            h2.unsuspend = null, e12();
          }
        }, (h2.imgBytes > u4 ? 50 : 800) + m2);
        return h2.unsuspend = e11, function() {
          h2.unsuspend = null, clearTimeout(t11), clearTimeout(n11);
        };
      } : null)) {
        o9 = i10, e10.cancelPendingCommit = g2(sk.bind(null, e10, t10, i10, n10, r10, a10, l10, o10, s10, c2, f2, null, d2, p2)), su(e10, i10, l10, !u10);
        return;
      }
    }
    sk(e10, t10, i10, n10, r10, a10, l10, o10, s10);
  }
  function su(e10, t10, n10, r10) {
    t10 &= ~oG, t10 &= ~oQ, e10.suspendedLanes |= t10, e10.pingedLanes &= ~t10, r10 && (e10.warmLanes |= t10), r10 = e10.expirationTimes;
    for (var a10 = t10; 0 < a10; ) {
      var i10 = 31 - eh(a10), l10 = 1 << i10;
      r10[i10] = -1, a10 &= ~l10;
    }
    0 !== n10 && ex(e10, n10, t10);
  }
  function sc() {
    return 0 != (6 & oD) || (sq(0, false), false);
  }
  function sf() {
    if (null !== oz) {
      if (0 === o$) var e10 = oz.return;
      else e10 = oz, r$ = rF = null, it(e10), ad = null, ap = 0, e10 = oz;
      for (; null !== e10; ) l0(e10.alternate, e10), e10 = e10.return;
      oz = null;
    }
  }
  function sd(e10, t10) {
    var n10 = e10.timeoutHandle;
    -1 !== n10 && (e10.timeoutHandle = -1, uS(n10)), null !== (n10 = e10.cancelPendingCommit) && (e10.cancelPendingCommit = null, n10()), o9 = 0, sf(), oM = e10, oz = n10 = rt(e10.current, null), oF = t10, o$ = 0, oj = null, oU = false, oB = ew(e10, t10), oH = false, oK = oX = oG = oQ = oV = oq = 0, oJ = oY = null, oZ = false, 0 != (8 & t10) && (t10 |= 32 & t10);
    var r10 = e10.entangledLanes;
    if (0 !== r10) for (e10 = e10.entanglements, r10 &= t10; 0 < r10; ) {
      var a10 = 31 - eh(r10), i10 = 1 << a10;
      t10 |= e10[a10], r10 &= ~i10;
    }
    return oW = t10, n1(), n10;
  }
  function sp(e10, t10) {
    aQ = null, I.H = ln, t10 === an || t10 === aa ? (t10 = ac(), o$ = 3) : t10 === ar ? (t10 = ac(), o$ = 4) : o$ = t10 === lb ? 8 : null !== t10 && "object" == typeof t10 && "function" == typeof t10.then ? 6 : 1, oj = t10, null === oz && (oq = 1, lh(e10, ru(t10, e10.current)));
  }
  function sh() {
    var e10 = az.current;
    return null === e10 || ((4194048 & oF) === oF ? null === aF : ((62914560 & oF) === oF || 0 != (536870912 & oF)) && e10 === aF);
  }
  function sm() {
    var e10 = I.H;
    return I.H = ln, null === e10 ? ln : e10;
  }
  function sg() {
    var e10 = I.A;
    return I.A = oL, e10;
  }
  function sv() {
    oq = 4, oU || (4194048 & oF) !== oF && null !== az.current || (oB = true), 0 == (134217727 & oV) && 0 == (134217727 & oQ) || null === oM || su(oM, oF, oX, false);
  }
  function sy(e10, t10, n10) {
    var r10 = oD;
    oD |= 2;
    var a10 = sm(), i10 = sg();
    (oM !== e10 || oF !== t10) && (o3 = null, sd(e10, t10)), t10 = false;
    var l10 = oq;
    e: for (; ; ) try {
      if (0 !== o$ && null !== oz) {
        var o10 = oz, s10 = oj;
        switch (o$) {
          case 8:
            sf(), l10 = 6;
            break e;
          case 3:
          case 2:
          case 9:
          case 6:
            null === az.current && (t10 = true);
            var u10 = o$;
            if (o$ = 0, oj = null, sS(e10, o10, s10, u10), n10 && oB) {
              l10 = 0;
              break e;
            }
            break;
          default:
            u10 = o$, o$ = 0, oj = null, sS(e10, o10, s10, u10);
        }
      }
      (function() {
        for (; null !== oz; ) sb(oz);
      })(), l10 = oq;
      break;
    } catch (t11) {
      sp(e10, t11);
    }
    return t10 && e10.shellSuspendCounter++, r$ = rF = null, oD = r10, I.H = a10, I.A = i10, null === oz && (oM = null, oF = 0, n1()), l10;
  }
  function sb(e10) {
    var t10 = lQ(e10.alternate, e10, oW);
    e10.memoizedProps = e10.pendingProps, null === t10 ? sw(e10) : oz = t10;
  }
  function s_(e10) {
    var t10 = e10, n10 = t10.alternate;
    switch (t10.tag) {
      case 15:
      case 0:
        t10 = lO(n10, t10, t10.pendingProps, t10.type, void 0, oF);
        break;
      case 11:
        t10 = lO(n10, t10, t10.pendingProps, t10.type.render, t10.ref, oF);
        break;
      case 5:
        it(t10);
      default:
        l0(n10, t10), t10 = lQ(n10, t10 = oz = rn(t10, oW), oW);
    }
    e10.memoizedProps = e10.pendingProps, null === t10 ? sw(e10) : oz = t10;
  }
  function sS(e10, t10, n10, r10) {
    r$ = rF = null, it(t10), ad = null, ap = 0;
    var a10 = t10.return;
    try {
      if ((function(e11, t11, n11, r11, a11) {
        if (n11.flags |= 32768, null !== r11 && "object" == typeof r11 && "function" == typeof r11.then) {
          if (null !== (t11 = n11.alternate) && rW(t11, n11, a11, true), null !== (n11 = az.current)) {
            switch (n11.tag) {
              case 31:
              case 13:
                return null === aF ? sv() : null === n11.alternate && 0 === oq && (oq = 3), n11.flags &= -257, n11.flags |= 65536, n11.lanes = a11, r11 === ai ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? n11.updateQueue = /* @__PURE__ */ new Set([r11]) : t11.add(r11), sL(e11, r11, a11)), false;
              case 22:
                return n11.flags |= 65536, r11 === ai ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? (t11 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r11]) }, n11.updateQueue = t11) : null === (n11 = t11.retryQueue) ? t11.retryQueue = /* @__PURE__ */ new Set([r11]) : n11.add(r11), sL(e11, r11, a11)), false;
            }
            throw Error(s(435, n11.tag));
          }
          return sL(e11, r11, a11), sv(), false;
        }
        if (rx) return null !== (t11 = az.current) ? (0 == (65536 & t11.flags) && (t11.flags |= 256), t11.flags |= 65536, t11.lanes = a11, r11 !== rN && rM(ru(e11 = Error(s(422), { cause: r11 }), n11))) : (r11 !== rN && rM(ru(t11 = Error(s(423), { cause: r11 }), n11)), e11 = e11.current.alternate, e11.flags |= 65536, a11 &= -a11, e11.lanes |= a11, r11 = ru(r11, n11), a11 = lg(e11.stateNode, r11, a11), ax(e11, a11), 4 !== oq && (oq = 2)), false;
        var i10 = Error(s(520), { cause: r11 });
        if (i10 = ru(i10, n11), null === oY ? oY = [i10] : oY.push(i10), 4 !== oq && (oq = 2), null === t11) return true;
        r11 = ru(r11, n11), n11 = t11;
        do {
          switch (n11.tag) {
            case 3:
              return n11.flags |= 65536, e11 = a11 & -a11, n11.lanes |= e11, e11 = lg(n11.stateNode, r11, e11), ax(n11, e11), false;
            case 1:
              if (t11 = n11.type, i10 = n11.stateNode, 0 == (128 & n11.flags) && ("function" == typeof t11.getDerivedStateFromError || null !== i10 && "function" == typeof i10.componentDidCatch && (null === o4 || !o4.has(i10)))) return n11.flags |= 65536, a11 &= -a11, n11.lanes |= a11, ly(a11 = lv(a11), e11, n11, r11), ax(n11, a11), false;
          }
          n11 = n11.return;
        } while (null !== n11);
        return false;
      })(e10, a10, t10, n10, oF)) {
        oq = 1, lh(e10, ru(n10, e10.current)), oz = null;
        return;
      }
    } catch (t11) {
      if (null !== a10) throw oz = a10, t11;
      oq = 1, lh(e10, ru(n10, e10.current)), oz = null;
      return;
    }
    32768 & t10.flags ? (rx || 1 === r10 ? e10 = true : oB || 0 != (536870912 & oF) ? e10 = false : (oU = e10 = true, (2 === r10 || 9 === r10 || 3 === r10 || 6 === r10) && null !== (r10 = az.current) && 13 === r10.tag && (r10.flags |= 16384)), sE(t10, e10)) : sw(t10);
  }
  function sw(e10) {
    var t10 = e10;
    do {
      if (0 != (32768 & t10.flags)) return void sE(t10, oU);
      e10 = t10.return;
      var n10 = (function(e11, t11, n11) {
        var r10 = t11.pendingProps;
        switch (rw(t11), t11.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
          case 1:
            return lZ(t11), null;
          case 3:
            return n11 = t11.stateNode, r10 = null, null !== e11 && (r10 = e11.memoizedState.cache), t11.memoizedState.cache !== r10 && (t11.flags |= 2048), rU(rZ), Q(), n11.pendingContext && (n11.context = n11.pendingContext, n11.pendingContext = null), (null === e11 || null === e11.child) && (rL(t11) ? lG(t11) : null === e11 || e11.memoizedState.isDehydrated && 0 == (256 & t11.flags) || (t11.flags |= 1024, rD())), lZ(t11), null;
          case 26:
            var a10 = t11.type, i10 = t11.memoizedState;
            return null === e11 ? (lG(t11), null !== i10 ? (lZ(t11), lK(t11, i10)) : (lZ(t11), lX(t11, a10, null, r10, n11))) : i10 ? i10 !== e11.memoizedState ? (lG(t11), lZ(t11), lK(t11, i10)) : (lZ(t11), t11.flags &= -16777217) : ((e11 = e11.memoizedProps) !== r10 && lG(t11), lZ(t11), lX(t11, a10, e11, r10, n11)), null;
          case 27:
            if (X(t11), n11 = W.current, a10 = t11.type, null !== e11 && null != t11.stateNode) e11.memoizedProps !== r10 && lG(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode) throw Error(s(166));
                return lZ(t11), null;
              }
              e11 = B.current, rL(t11) ? rA(t11) : (t11.stateNode = e11 = uM(a10, r10, n11), lG(t11));
            }
            return lZ(t11), null;
          case 5:
            if (X(t11), a10 = t11.type, null !== e11 && null != t11.stateNode) e11.memoizedProps !== r10 && lG(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode) throw Error(s(166));
                return lZ(t11), null;
              }
              if (i10 = B.current, rL(t11)) rA(t11);
              else {
                var l10 = um(W.current);
                switch (i10) {
                  case 1:
                    i10 = l10.createElementNS("http://www.w3.org/2000/svg", a10);
                    break;
                  case 2:
                    i10 = l10.createElementNS("http://www.w3.org/1998/Math/MathML", a10);
                    break;
                  default:
                    switch (a10) {
                      case "svg":
                        i10 = l10.createElementNS("http://www.w3.org/2000/svg", a10);
                        break;
                      case "math":
                        i10 = l10.createElementNS("http://www.w3.org/1998/Math/MathML", a10);
                        break;
                      case "script":
                        (i10 = l10.createElement("div")).innerHTML = "<script><\/script>", i10 = i10.removeChild(i10.firstChild);
                        break;
                      case "select":
                        i10 = "string" == typeof r10.is ? l10.createElement("select", { is: r10.is }) : l10.createElement("select"), r10.multiple ? i10.multiple = true : r10.size && (i10.size = r10.size);
                        break;
                      default:
                        i10 = "string" == typeof r10.is ? l10.createElement(a10, { is: r10.is }) : l10.createElement(a10);
                    }
                }
                i10[eI] = t11, i10[eD] = r10;
                e: for (l10 = t11.child; null !== l10; ) {
                  if (5 === l10.tag || 6 === l10.tag) i10.appendChild(l10.stateNode);
                  else if (4 !== l10.tag && 27 !== l10.tag && null !== l10.child) {
                    l10.child.return = l10, l10 = l10.child;
                    continue;
                  }
                  if (l10 === t11) break;
                  for (; null === l10.sibling; ) {
                    if (null === l10.return || l10.return === t11) break e;
                    l10 = l10.return;
                  }
                  l10.sibling.return = l10.return, l10 = l10.sibling;
                }
                switch (t11.stateNode = i10, uf(i10, a10, r10), a10) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r10 = !!r10.autoFocus;
                    break;
                  case "img":
                    r10 = true;
                    break;
                  default:
                    r10 = false;
                }
                r10 && lG(t11);
              }
            }
            return lZ(t11), lX(t11, t11.type, null === e11 ? null : e11.memoizedProps, t11.pendingProps, n11), null;
          case 6:
            if (e11 && null != t11.stateNode) e11.memoizedProps !== r10 && lG(t11);
            else {
              if ("string" != typeof r10 && null === t11.stateNode) throw Error(s(166));
              if (e11 = W.current, rL(t11)) {
                if (e11 = t11.stateNode, n11 = t11.memoizedProps, r10 = null, null !== (a10 = rk)) switch (a10.tag) {
                  case 27:
                  case 5:
                    r10 = a10.memoizedProps;
                }
                e11[eI] = t11, (e11 = !!(e11.nodeValue === n11 || null !== r10 && true === r10.suppressHydrationWarning || us(e11.nodeValue, n11))) || rR(t11, true);
              } else (e11 = um(e11).createTextNode(r10))[eI] = t11, t11.stateNode = e11;
            }
            return lZ(t11), null;
          case 31:
            if (n11 = t11.memoizedState, null === e11 || null !== e11.memoizedState) {
              if (r10 = rL(t11), null !== n11) {
                if (null === e11) {
                  if (!r10) throw Error(s(318));
                  if (!(e11 = null !== (e11 = t11.memoizedState) ? e11.dehydrated : null)) throw Error(s(557));
                  e11[eI] = t11;
                } else rI(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                lZ(t11), e11 = false;
              } else n11 = rD(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = n11), e11 = true;
              if (!e11) {
                if (256 & t11.flags) return aH(t11), t11;
                return aH(t11), null;
              }
              if (0 != (128 & t11.flags)) throw Error(s(558));
            }
            return lZ(t11), null;
          case 13:
            if (r10 = t11.memoizedState, null === e11 || null !== e11.memoizedState && null !== e11.memoizedState.dehydrated) {
              if (a10 = rL(t11), null !== r10 && null !== r10.dehydrated) {
                if (null === e11) {
                  if (!a10) throw Error(s(318));
                  if (!(a10 = null !== (a10 = t11.memoizedState) ? a10.dehydrated : null)) throw Error(s(317));
                  a10[eI] = t11;
                } else rI(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                lZ(t11), a10 = false;
              } else a10 = rD(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = a10), a10 = true;
              if (!a10) {
                if (256 & t11.flags) return aH(t11), t11;
                return aH(t11), null;
              }
            }
            if (aH(t11), 0 != (128 & t11.flags)) return t11.lanes = n11, t11;
            return n11 = null !== r10, e11 = null !== e11 && null !== e11.memoizedState, n11 && (r10 = t11.child, a10 = null, null !== r10.alternate && null !== r10.alternate.memoizedState && null !== r10.alternate.memoizedState.cachePool && (a10 = r10.alternate.memoizedState.cachePool.pool), i10 = null, null !== r10.memoizedState && null !== r10.memoizedState.cachePool && (i10 = r10.memoizedState.cachePool.pool), i10 !== a10 && (r10.flags |= 2048)), n11 !== e11 && n11 && (t11.child.flags |= 8192), lY(t11, t11.updateQueue), lZ(t11), null;
          case 4:
            return Q(), null === e11 && s9(t11.stateNode.containerInfo), lZ(t11), null;
          case 10:
            return rU(t11.type), lZ(t11), null;
          case 19:
            if (j(aW), null === (r10 = t11.memoizedState)) return lZ(t11), null;
            if (a10 = 0 != (128 & t11.flags), null === (i10 = r10.rendering)) if (a10) lJ(r10, false);
            else {
              if (0 !== oq || null !== e11 && 0 != (128 & e11.flags)) for (e11 = t11.child; null !== e11; ) {
                if (null !== (i10 = aq(e11))) {
                  for (t11.flags |= 128, lJ(r10, false), t11.updateQueue = e11 = i10.updateQueue, lY(t11, e11), t11.subtreeFlags = 0, e11 = n11, n11 = t11.child; null !== n11; ) rn(n11, e11), n11 = n11.sibling;
                  return U(aW, 1 & aW.current | 2), rx && rb(t11, r10.treeForkCount), t11.child;
                }
                e11 = e11.sibling;
              }
              null !== r10.tail && ei() > o2 && (t11.flags |= 128, a10 = true, lJ(r10, false), t11.lanes = 4194304);
            }
            else {
              if (!a10) if (null !== (e11 = aq(i10))) {
                if (t11.flags |= 128, a10 = true, t11.updateQueue = e11 = e11.updateQueue, lY(t11, e11), lJ(r10, true), null === r10.tail && "hidden" === r10.tailMode && !i10.alternate && !rx) return lZ(t11), null;
              } else 2 * ei() - r10.renderingStartTime > o2 && 536870912 !== n11 && (t11.flags |= 128, a10 = true, lJ(r10, false), t11.lanes = 4194304);
              r10.isBackwards ? (i10.sibling = t11.child, t11.child = i10) : (null !== (e11 = r10.last) ? e11.sibling = i10 : t11.child = i10, r10.last = i10);
            }
            if (null !== r10.tail) return e11 = r10.tail, r10.rendering = e11, r10.tail = e11.sibling, r10.renderingStartTime = ei(), e11.sibling = null, n11 = aW.current, U(aW, a10 ? 1 & n11 | 2 : 1 & n11), rx && rb(t11, r10.treeForkCount), e11;
            return lZ(t11), null;
          case 22:
          case 23:
            return aH(t11), aM(), r10 = null !== t11.memoizedState, null !== e11 ? null !== e11.memoizedState !== r10 && (t11.flags |= 8192) : r10 && (t11.flags |= 8192), r10 ? 0 != (536870912 & n11) && 0 == (128 & t11.flags) && (lZ(t11), 6 & t11.subtreeFlags && (t11.flags |= 8192)) : lZ(t11), null !== (n11 = t11.updateQueue) && lY(t11, n11.retryQueue), n11 = null, null !== e11 && null !== e11.memoizedState && null !== e11.memoizedState.cachePool && (n11 = e11.memoizedState.cachePool.pool), r10 = null, null !== t11.memoizedState && null !== t11.memoizedState.cachePool && (r10 = t11.memoizedState.cachePool.pool), r10 !== n11 && (t11.flags |= 2048), null !== e11 && j(r9), null;
          case 24:
            return n11 = null, null !== e11 && (n11 = e11.memoizedState.cache), t11.memoizedState.cache !== n11 && (t11.flags |= 2048), rU(rZ), lZ(t11), null;
          case 25:
          case 30:
            return null;
        }
        throw Error(s(156, t11.tag));
      })(t10.alternate, t10, oW);
      if (null !== n10) {
        oz = n10;
        return;
      }
      if (null !== (t10 = t10.sibling)) {
        oz = t10;
        return;
      }
      oz = t10 = e10;
    } while (null !== t10);
    0 === oq && (oq = 5);
  }
  function sE(e10, t10) {
    do {
      var n10 = (function(e11, t11) {
        switch (rw(t11), t11.tag) {
          case 1:
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 3:
            return rU(rZ), Q(), 0 != (65536 & (e11 = t11.flags)) && 0 == (128 & e11) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 26:
          case 27:
          case 5:
            return X(t11), null;
          case 31:
            if (null !== t11.memoizedState) {
              if (aH(t11), null === t11.alternate) throw Error(s(340));
              rI();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 13:
            if (aH(t11), null !== (e11 = t11.memoizedState) && null !== e11.dehydrated) {
              if (null === t11.alternate) throw Error(s(340));
              rI();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 19:
            return j(aW), null;
          case 4:
            return Q(), null;
          case 10:
            return rU(t11.type), null;
          case 22:
          case 23:
            return aH(t11), aM(), null !== e11 && j(r9), 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 24:
            return rU(rZ), null;
          default:
            return null;
        }
      })(e10.alternate, e10);
      if (null !== n10) {
        n10.flags &= 32767, oz = n10;
        return;
      }
      if (null !== (n10 = e10.return) && (n10.flags |= 32768, n10.subtreeFlags = 0, n10.deletions = null), !t10 && null !== (e10 = e10.sibling)) {
        oz = e10;
        return;
      }
      oz = e10 = n10;
    } while (null !== e10);
    oq = 6, oz = null;
  }
  function sk(e10, t10, n10, r10, a10, i10, l10, o10, u10) {
    e10.cancelPendingCommit = null;
    do
      sN();
    while (0 !== o8);
    if (0 != (6 & oD)) throw Error(s(327));
    if (null !== t10) {
      if (t10 === e10.current) throw Error(s(177));
      if (!(function(e11, t11, n11, r11, a11, i11) {
        var l11 = e11.pendingLanes;
        e11.pendingLanes = n11, e11.suspendedLanes = 0, e11.pingedLanes = 0, e11.warmLanes = 0, e11.expiredLanes &= n11, e11.entangledLanes &= n11, e11.errorRecoveryDisabledLanes &= n11, e11.shellSuspendCounter = 0;
        var o11 = e11.entanglements, s10 = e11.expirationTimes, u11 = e11.hiddenUpdates;
        for (n11 = l11 & ~n11; 0 < n11; ) {
          var c2 = 31 - eh(n11), f2 = 1 << c2;
          o11[c2] = 0, s10[c2] = -1;
          var d2 = u11[c2];
          if (null !== d2) for (u11[c2] = null, c2 = 0; c2 < d2.length; c2++) {
            var p2 = d2[c2];
            null !== p2 && (p2.lane &= -536870913);
          }
          n11 &= ~f2;
        }
        0 !== r11 && ex(e11, r11, 0), 0 !== i11 && 0 === a11 && 0 !== e11.tag && (e11.suspendedLanes |= i11 & ~(l11 & ~t11));
      })(e10, n10, i10 = t10.lanes | t10.childLanes | n0, l10, o10, u10), e10 === oM && (oz = oM = null, oF = 0), o5 = t10, o6 = e10, o9 = n10, o7 = i10, se = a10, st = r10, 0 != (10256 & t10.subtreeFlags) || 0 != (10256 & t10.flags) ? (e10.callbackNode = null, e10.callbackPriority = 0, et(eu, function() {
        return sR(), null;
      })) : (e10.callbackNode = null, e10.callbackPriority = 0), r10 = 0 != (13878 & t10.flags), 0 != (13878 & t10.subtreeFlags) || r10) {
        r10 = I.T, I.T = null, a10 = D.p, D.p = 2, l10 = oD, oD |= 4;
        try {
          !(function(e11, t11) {
            if (e11 = e11.containerInfo, up = co, nN(e11 = nC(e11))) {
              if ("selectionStart" in e11) var n11 = { start: e11.selectionStart, end: e11.selectionEnd };
              else e: {
                var r11 = (n11 = (n11 = e11.ownerDocument) && n11.defaultView || window).getSelection && n11.getSelection();
                if (r11 && 0 !== r11.rangeCount) {
                  n11 = r11.anchorNode;
                  var a11, i11 = r11.anchorOffset, l11 = r11.focusNode;
                  r11 = r11.focusOffset;
                  try {
                    n11.nodeType, l11.nodeType;
                  } catch (e12) {
                    n11 = null;
                    break e;
                  }
                  var o11 = 0, u11 = -1, c2 = -1, f2 = 0, d2 = 0, p2 = e11, h2 = null;
                  t: for (; ; ) {
                    for (; p2 !== n11 || 0 !== i11 && 3 !== p2.nodeType || (u11 = o11 + i11), p2 !== l11 || 0 !== r11 && 3 !== p2.nodeType || (c2 = o11 + r11), 3 === p2.nodeType && (o11 += p2.nodeValue.length), null !== (a11 = p2.firstChild); ) h2 = p2, p2 = a11;
                    for (; ; ) {
                      if (p2 === e11) break t;
                      if (h2 === n11 && ++f2 === i11 && (u11 = o11), h2 === l11 && ++d2 === r11 && (c2 = o11), null !== (a11 = p2.nextSibling)) break;
                      h2 = (p2 = h2).parentNode;
                    }
                    p2 = a11;
                  }
                  n11 = -1 === u11 || -1 === c2 ? null : { start: u11, end: c2 };
                } else n11 = null;
              }
              n11 = n11 || { start: 0, end: 0 };
            } else n11 = null;
            for (uh = { focusedElem: e11, selectionRange: n11 }, co = false, oo = t11; null !== oo; ) if (e11 = (t11 = oo).child, 0 != (1028 & t11.subtreeFlags) && null !== e11) e11.return = t11, oo = e11;
            else for (; null !== oo; ) {
              switch (l11 = (t11 = oo).alternate, e11 = t11.flags, t11.tag) {
                case 0:
                  if (0 != (4 & e11) && null !== (e11 = null !== (e11 = t11.updateQueue) ? e11.events : null)) for (n11 = 0; n11 < e11.length; n11++) (i11 = e11[n11]).ref.impl = i11.nextImpl;
                  break;
                case 11:
                case 15:
                case 5:
                case 26:
                case 27:
                case 6:
                case 4:
                case 17:
                  break;
                case 1:
                  if (0 != (1024 & e11) && null !== l11) {
                    e11 = void 0, n11 = t11, i11 = l11.memoizedProps, l11 = l11.memoizedState, r11 = n11.stateNode;
                    try {
                      var m2 = lc(n11.type, i11);
                      e11 = r11.getSnapshotBeforeUpdate(m2, l11), r11.__reactInternalSnapshotBeforeUpdate = e11;
                    } catch (e12) {
                      sO(n11, n11.return, e12);
                    }
                  }
                  break;
                case 3:
                  if (0 != (1024 & e11)) {
                    if (9 === (n11 = (e11 = t11.stateNode.containerInfo).nodeType)) uC(e11);
                    else if (1 === n11) switch (e11.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        uC(e11);
                        break;
                      default:
                        e11.textContent = "";
                    }
                  }
                  break;
                default:
                  if (0 != (1024 & e11)) throw Error(s(163));
              }
              if (null !== (e11 = t11.sibling)) {
                e11.return = t11.return, oo = e11;
                break;
              }
              oo = t11.return;
            }
          })(e10, t10);
        } finally {
          oD = l10, D.p = a10, I.T = r10;
        }
      }
      o8 = 1, sT(), sx(), sP();
    }
  }
  function sT() {
    if (1 === o8) {
      o8 = 0;
      var e10 = o6, t10 = o5, n10 = 0 != (13878 & t10.flags);
      if (0 != (13878 & t10.subtreeFlags) || n10) {
        n10 = I.T, I.T = null;
        var r10 = D.p;
        D.p = 2;
        var a10 = oD;
        oD |= 4;
        try {
          oy(t10, e10);
          var i10 = uh, l10 = nC(e10.containerInfo), o10 = i10.focusedElem, s10 = i10.selectionRange;
          if (l10 !== o10 && o10 && o10.ownerDocument && (function e11(t11, n11) {
            return !!t11 && !!n11 && (t11 === n11 || (!t11 || 3 !== t11.nodeType) && (n11 && 3 === n11.nodeType ? e11(t11, n11.parentNode) : "contains" in t11 ? t11.contains(n11) : !!t11.compareDocumentPosition && !!(16 & t11.compareDocumentPosition(n11))));
          })(o10.ownerDocument.documentElement, o10)) {
            if (null !== s10 && nN(o10)) {
              var u10 = s10.start, c2 = s10.end;
              if (void 0 === c2 && (c2 = u10), "selectionStart" in o10) o10.selectionStart = u10, o10.selectionEnd = Math.min(c2, o10.value.length);
              else {
                var f2 = o10.ownerDocument || document, d2 = f2 && f2.defaultView || window;
                if (d2.getSelection) {
                  var p2 = d2.getSelection(), h2 = o10.textContent.length, m2 = Math.min(s10.start, h2), g2 = void 0 === s10.end ? m2 : Math.min(s10.end, h2);
                  !p2.extend && m2 > g2 && (l10 = g2, g2 = m2, m2 = l10);
                  var v2 = nP(o10, m2), y2 = nP(o10, g2);
                  if (v2 && y2 && (1 !== p2.rangeCount || p2.anchorNode !== v2.node || p2.anchorOffset !== v2.offset || p2.focusNode !== y2.node || p2.focusOffset !== y2.offset)) {
                    var b2 = f2.createRange();
                    b2.setStart(v2.node, v2.offset), p2.removeAllRanges(), m2 > g2 ? (p2.addRange(b2), p2.extend(y2.node, y2.offset)) : (b2.setEnd(y2.node, y2.offset), p2.addRange(b2));
                  }
                }
              }
            }
            for (f2 = [], p2 = o10; p2 = p2.parentNode; ) 1 === p2.nodeType && f2.push({ element: p2, left: p2.scrollLeft, top: p2.scrollTop });
            for ("function" == typeof o10.focus && o10.focus(), o10 = 0; o10 < f2.length; o10++) {
              var _2 = f2[o10];
              _2.element.scrollLeft = _2.left, _2.element.scrollTop = _2.top;
            }
          }
          co = !!up, uh = up = null;
        } finally {
          oD = a10, D.p = r10, I.T = n10;
        }
      }
      e10.current = t10, o8 = 2;
    }
  }
  function sx() {
    if (2 === o8) {
      o8 = 0;
      var e10 = o6, t10 = o5, n10 = 0 != (8772 & t10.flags);
      if (0 != (8772 & t10.subtreeFlags) || n10) {
        n10 = I.T, I.T = null;
        var r10 = D.p;
        D.p = 2;
        var a10 = oD;
        oD |= 4;
        try {
          os(e10, t10.alternate, t10);
        } finally {
          oD = a10, D.p = r10, I.T = n10;
        }
      }
      o8 = 3;
    }
  }
  function sP() {
    if (4 === o8 || 3 === o8) {
      o8 = 0, ea();
      var e10 = o6, t10 = o5, n10 = o9, r10 = st;
      0 != (10256 & t10.subtreeFlags) || 0 != (10256 & t10.flags) ? o8 = 5 : (o8 = 0, o5 = o6 = null, sC(e10, e10.pendingLanes));
      var a10 = e10.pendingLanes;
      if (0 === a10 && (o4 = null), eR(n10), t10 = t10.stateNode, ep && "function" == typeof ep.onCommitFiberRoot) try {
        ep.onCommitFiberRoot(ed, t10, void 0, 128 == (128 & t10.current.flags));
      } catch (e11) {
      }
      if (null !== r10) {
        t10 = I.T, a10 = D.p, D.p = 2, I.T = null;
        try {
          for (var i10 = e10.onRecoverableError, l10 = 0; l10 < r10.length; l10++) {
            var o10 = r10[l10];
            i10(o10.value, { componentStack: o10.stack });
          }
        } finally {
          I.T = t10, D.p = a10;
        }
      }
      0 != (3 & o9) && sN(), sW(e10), a10 = e10.pendingLanes, 0 != (261930 & n10) && 0 != (42 & a10) ? e10 === sr ? sn++ : (sn = 0, sr = e10) : sn = 0, sq(0, false);
    }
  }
  function sC(e10, t10) {
    0 == (e10.pooledCacheLanes &= t10) && null != (t10 = e10.pooledCache) && (e10.pooledCache = null, r1(t10));
  }
  function sN() {
    return sT(), sx(), sP(), sR();
  }
  function sR() {
    if (5 !== o8) return false;
    var e10 = o6, t10 = o7;
    o7 = 0;
    var n10 = eR(o9), r10 = I.T, a10 = D.p;
    try {
      D.p = 32 > n10 ? 32 : n10, I.T = null, n10 = se, se = null;
      var i10 = o6, l10 = o9;
      if (o8 = 0, o5 = o6 = null, o9 = 0, 0 != (6 & oD)) throw Error(s(331));
      var o10 = oD;
      if (oD |= 4, oA(i10.current), ok(i10, i10.current, l10, n10), oD = o10, sq(0, false), ep && "function" == typeof ep.onPostCommitFiberRoot) try {
        ep.onPostCommitFiberRoot(ed, i10);
      } catch (e11) {
      }
      return true;
    } finally {
      D.p = a10, I.T = r10, sC(e10, t10);
    }
  }
  function sA(e10, t10, n10) {
    t10 = ru(n10, t10), t10 = lg(e10.stateNode, t10, 2), null !== (e10 = ak(e10, t10, 2)) && (eT(e10, 2), sW(e10));
  }
  function sO(e10, t10, n10) {
    if (3 === e10.tag) sA(e10, e10, n10);
    else for (; null !== t10; ) {
      if (3 === t10.tag) {
        sA(t10, e10, n10);
        break;
      }
      if (1 === t10.tag) {
        var r10 = t10.stateNode;
        if ("function" == typeof t10.type.getDerivedStateFromError || "function" == typeof r10.componentDidCatch && (null === o4 || !o4.has(r10))) {
          e10 = ru(n10, e10), null !== (r10 = ak(t10, n10 = lv(2), 2)) && (ly(n10, r10, t10, e10), eT(r10, 2), sW(r10));
          break;
        }
      }
      t10 = t10.return;
    }
  }
  function sL(e10, t10, n10) {
    var r10 = e10.pingCache;
    if (null === r10) {
      r10 = e10.pingCache = new oI();
      var a10 = /* @__PURE__ */ new Set();
      r10.set(t10, a10);
    } else void 0 === (a10 = r10.get(t10)) && (a10 = /* @__PURE__ */ new Set(), r10.set(t10, a10));
    a10.has(n10) || (oH = true, a10.add(n10), e10 = sI.bind(null, e10, t10, n10), t10.then(e10, e10));
  }
  function sI(e10, t10, n10) {
    var r10 = e10.pingCache;
    null !== r10 && r10.delete(t10), e10.pingedLanes |= e10.suspendedLanes & n10, e10.warmLanes &= ~n10, oM === e10 && (oF & n10) === n10 && (4 === oq || 3 === oq && (62914560 & oF) === oF && 300 > ei() - o0 ? 0 == (2 & oD) && sd(e10, 0) : oG |= n10, oK === oF && (oK = 0)), sW(e10);
  }
  function sD(e10, t10) {
    0 === t10 && (t10 = eE()), null !== (e10 = n4(e10, t10)) && (eT(e10, t10), sW(e10));
  }
  function sM(e10) {
    var t10 = e10.memoizedState, n10 = 0;
    null !== t10 && (n10 = t10.retryLane), sD(e10, n10);
  }
  function sz(e10, t10) {
    var n10 = 0;
    switch (e10.tag) {
      case 31:
      case 13:
        var r10 = e10.stateNode, a10 = e10.memoizedState;
        null !== a10 && (n10 = a10.retryLane);
        break;
      case 19:
        r10 = e10.stateNode;
        break;
      case 22:
        r10 = e10.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    null !== r10 && r10.delete(t10), sD(e10, n10);
  }
  var sF = null, s$ = null, sj = false, sU = false, sB = false, sH = 0;
  function sW(e10) {
    e10 !== s$ && null === e10.next && (null === s$ ? sF = s$ = e10 : s$ = s$.next = e10), sU = true, sj || (sj = true, uE(function() {
      0 != (6 & oD) ? et(eo, sV) : sQ();
    }));
  }
  function sq(e10, t10) {
    if (!sB && sU) {
      sB = true;
      do
        for (var n10 = false, r10 = sF; null !== r10; ) {
          if (!t10) if (0 !== e10) {
            var a10 = r10.pendingLanes;
            if (0 === a10) var i10 = 0;
            else {
              var l10 = r10.suspendedLanes, o10 = r10.pingedLanes;
              i10 = 201326741 & (i10 = (1 << 31 - eh(42 | e10) + 1) - 1 & (a10 & ~(l10 & ~o10))) ? 201326741 & i10 | 1 : i10 ? 2 | i10 : 0;
            }
            0 !== i10 && (n10 = true, sK(r10, i10));
          } else i10 = oF, 0 == (3 & (i10 = eS(r10, r10 === oM ? i10 : 0, null !== r10.cancelPendingCommit || -1 !== r10.timeoutHandle))) || ew(r10, i10) || (n10 = true, sK(r10, i10));
          r10 = r10.next;
        }
      while (n10);
      sB = false;
    }
  }
  function sV() {
    sQ();
  }
  function sQ() {
    sU = sj = false;
    var e10, t10 = 0;
    0 === sH || ((e10 = window.event) && "popstate" === e10.type ? e10 === ub || (ub = e10, 0) : (ub = null, 1)) || (t10 = sH);
    for (var n10 = ei(), r10 = null, a10 = sF; null !== a10; ) {
      var i10 = a10.next, l10 = sG(a10, n10);
      0 === l10 ? (a10.next = null, null === r10 ? sF = i10 : r10.next = i10, null === i10 && (s$ = r10)) : (r10 = a10, (0 !== t10 || 0 != (3 & l10)) && (sU = true)), a10 = i10;
    }
    0 !== o8 && 5 !== o8 || sq(t10, false), 0 !== sH && (sH = 0);
  }
  function sG(e10, t10) {
    for (var n10 = e10.suspendedLanes, r10 = e10.pingedLanes, a10 = e10.expirationTimes, i10 = -62914561 & e10.pendingLanes; 0 < i10; ) {
      var l10 = 31 - eh(i10), o10 = 1 << l10, s10 = a10[l10];
      -1 === s10 ? (0 == (o10 & n10) || 0 != (o10 & r10)) && (a10[l10] = (function(e11, t11) {
        switch (e11) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return t11 + 250;
          case 16:
          case 32:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t11 + 5e3;
          default:
            return -1;
        }
      })(o10, t10)) : s10 <= t10 && (e10.expiredLanes |= o10), i10 &= ~o10;
    }
    if (t10 = oM, n10 = oF, n10 = eS(e10, e10 === t10 ? n10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle), r10 = e10.callbackNode, 0 === n10 || e10 === t10 && (2 === o$ || 9 === o$) || null !== e10.cancelPendingCommit) return null !== r10 && null !== r10 && en(r10), e10.callbackNode = null, e10.callbackPriority = 0;
    if (0 == (3 & n10) || ew(e10, n10)) {
      if ((t10 = n10 & -n10) === e10.callbackPriority) return t10;
      switch (null !== r10 && en(r10), eR(n10)) {
        case 2:
        case 8:
          n10 = es;
          break;
        case 32:
        default:
          n10 = eu;
          break;
        case 268435456:
          n10 = ef;
      }
      return n10 = et(n10, r10 = sX.bind(null, e10)), e10.callbackPriority = t10, e10.callbackNode = n10, t10;
    }
    return null !== r10 && null !== r10 && en(r10), e10.callbackPriority = 2, e10.callbackNode = null, 2;
  }
  function sX(e10, t10) {
    if (0 !== o8 && 5 !== o8) return e10.callbackNode = null, e10.callbackPriority = 0, null;
    var n10 = e10.callbackNode;
    if (sN() && e10.callbackNode !== n10) return null;
    var r10 = oF;
    return 0 === (r10 = eS(e10, e10 === oM ? r10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle)) ? null : (so(e10, r10, t10), sG(e10, ei()), null != e10.callbackNode && e10.callbackNode === n10 ? sX.bind(null, e10) : null);
  }
  function sK(e10, t10) {
    if (sN()) return null;
    so(e10, t10, true);
  }
  function sY() {
    if (0 === sH) {
      var e10 = r4;
      0 === e10 && (e10 = ev, 0 == (261888 & (ev <<= 1)) && (ev = 256)), sH = e10;
    }
    return sH;
  }
  function sJ(e10) {
    return null == e10 || "symbol" == typeof e10 || "boolean" == typeof e10 ? null : "function" == typeof e10 ? e10 : th("" + e10);
  }
  function sZ(e10, t10) {
    var n10 = t10.ownerDocument.createElement("input");
    return n10.name = t10.name, n10.value = t10.value, e10.id && n10.setAttribute("form", e10.id), t10.parentNode.insertBefore(n10, t10), e10 = new FormData(e10), n10.parentNode.removeChild(n10), e10;
  }
  for (var s0 = 0; s0 < nX.length; s0++) {
    var s1 = nX[s0];
    nK(s1.toLowerCase(), "on" + (s1[0].toUpperCase() + s1.slice(1)));
  }
  nK(nU, "onAnimationEnd"), nK(nB, "onAnimationIteration"), nK(nH, "onAnimationStart"), nK("dblclick", "onDoubleClick"), nK("focusin", "onFocus"), nK("focusout", "onBlur"), nK(nW, "onTransitionRun"), nK(nq, "onTransitionStart"), nK(nV, "onTransitionCancel"), nK(nQ, "onTransitionEnd"), eY("onMouseEnter", ["mouseout", "mouseover"]), eY("onMouseLeave", ["mouseout", "mouseover"]), eY("onPointerEnter", ["pointerout", "pointerover"]), eY("onPointerLeave", ["pointerout", "pointerover"]), eK("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), eK("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), eK("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), eK("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), eK("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), eK("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var s2 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), s3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(s2));
  function s4(e10, t10) {
    t10 = 0 != (4 & t10);
    for (var n10 = 0; n10 < e10.length; n10++) {
      var r10 = e10[n10], a10 = r10.event;
      r10 = r10.listeners;
      e: {
        var i10 = void 0;
        if (t10) for (var l10 = r10.length - 1; 0 <= l10; l10--) {
          var o10 = r10[l10], s10 = o10.instance, u10 = o10.currentTarget;
          if (o10 = o10.listener, s10 !== i10 && a10.isPropagationStopped()) break e;
          i10 = o10, a10.currentTarget = u10;
          try {
            i10(a10);
          } catch (e11) {
            nY(e11);
          }
          a10.currentTarget = null, i10 = s10;
        }
        else for (l10 = 0; l10 < r10.length; l10++) {
          if (s10 = (o10 = r10[l10]).instance, u10 = o10.currentTarget, o10 = o10.listener, s10 !== i10 && a10.isPropagationStopped()) break e;
          i10 = o10, a10.currentTarget = u10;
          try {
            i10(a10);
          } catch (e11) {
            nY(e11);
          }
          a10.currentTarget = null, i10 = s10;
        }
      }
    }
  }
  function s8(e10, t10) {
    var n10 = t10[ez];
    void 0 === n10 && (n10 = t10[ez] = /* @__PURE__ */ new Set());
    var r10 = e10 + "__bubble";
    n10.has(r10) || (s7(t10, e10, 2, false), n10.add(r10));
  }
  function s6(e10, t10, n10) {
    var r10 = 0;
    t10 && (r10 |= 4), s7(n10, e10, r10, t10);
  }
  var s5 = "_reactListening" + Math.random().toString(36).slice(2);
  function s9(e10) {
    if (!e10[s5]) {
      e10[s5] = true, eG.forEach(function(t11) {
        "selectionchange" !== t11 && (s3.has(t11) || s6(t11, false, e10), s6(t11, true, e10));
      });
      var t10 = 9 === e10.nodeType ? e10 : e10.ownerDocument;
      null === t10 || t10[s5] || (t10[s5] = true, s6("selectionchange", false, t10));
    }
  }
  function s7(e10, t10, n10, r10) {
    switch (ch(t10)) {
      case 2:
        var a10 = cs;
        break;
      case 8:
        a10 = cu;
        break;
      default:
        a10 = cc;
    }
    n10 = a10.bind(null, t10, n10, e10), a10 = void 0, tT && ("touchstart" === t10 || "touchmove" === t10 || "wheel" === t10) && (a10 = true), r10 ? void 0 !== a10 ? e10.addEventListener(t10, n10, { capture: true, passive: a10 }) : e10.addEventListener(t10, n10, true) : void 0 !== a10 ? e10.addEventListener(t10, n10, { passive: a10 }) : e10.addEventListener(t10, n10, false);
  }
  function ue(e10, t10, n10, r10, a10) {
    var i10 = r10;
    if (0 == (1 & t10) && 0 == (2 & t10) && null !== r10) e: for (; ; ) {
      if (null === r10) return;
      var l10 = r10.tag;
      if (3 === l10 || 4 === l10) {
        var o10 = r10.stateNode.containerInfo;
        if (o10 === a10) break;
        if (4 === l10) for (l10 = r10.return; null !== l10; ) {
          var s10 = l10.tag;
          if ((3 === s10 || 4 === s10) && l10.stateNode.containerInfo === a10) return;
          l10 = l10.return;
        }
        for (; null !== o10; ) {
          if (null === (l10 = eH(o10))) return;
          if (5 === (s10 = l10.tag) || 6 === s10 || 26 === s10 || 27 === s10) {
            r10 = i10 = l10;
            continue e;
          }
          o10 = o10.parentNode;
        }
      }
      r10 = r10.return;
    }
    tw(function() {
      var r11 = i10, a11 = tv(n10), l11 = [];
      e: {
        var o11 = nG.get(e10);
        if (void 0 !== o11) {
          var s11 = tU, u10 = e10;
          switch (e10) {
            case "keypress":
              if (0 === tA(n10)) break e;
            case "keydown":
            case "keyup":
              s11 = t2;
              break;
            case "focusin":
              u10 = "focus", s11 = tQ;
              break;
            case "focusout":
              u10 = "blur", s11 = tQ;
              break;
            case "beforeblur":
            case "afterblur":
              s11 = tQ;
              break;
            case "click":
              if (2 === n10.button) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              s11 = tq;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              s11 = tV;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              s11 = t4;
              break;
            case nU:
            case nB:
            case nH:
              s11 = tG;
              break;
            case nQ:
              s11 = t8;
              break;
            case "scroll":
            case "scrollend":
              s11 = tH;
              break;
            case "wheel":
              s11 = t6;
              break;
            case "copy":
            case "cut":
            case "paste":
              s11 = tX;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              s11 = t3;
              break;
            case "toggle":
            case "beforetoggle":
              s11 = t5;
          }
          var f2 = 0 != (4 & t10), d2 = !f2 && ("scroll" === e10 || "scrollend" === e10), p2 = f2 ? null !== o11 ? o11 + "Capture" : null : o11;
          f2 = [];
          for (var h2, m2 = r11; null !== m2; ) {
            var g2 = m2;
            if (h2 = g2.stateNode, 5 !== (g2 = g2.tag) && 26 !== g2 && 27 !== g2 || null === h2 || null === p2 || null != (g2 = tE(m2, p2)) && f2.push(ut(m2, g2, h2)), d2) break;
            m2 = m2.return;
          }
          0 < f2.length && (o11 = new s11(o11, u10, null, n10, a11), l11.push({ event: o11, listeners: f2 }));
        }
      }
      if (0 == (7 & t10)) {
        if ((o11 = "mouseover" === e10 || "pointerover" === e10, s11 = "mouseout" === e10 || "pointerout" === e10, !(o11 && n10 !== tg && (u10 = n10.relatedTarget || n10.fromElement) && (eH(u10) || u10[eM]))) && (s11 || o11) && (o11 = a11.window === a11 ? a11 : (o11 = a11.ownerDocument) ? o11.defaultView || o11.parentWindow : window, s11 ? (u10 = n10.relatedTarget || n10.toElement, s11 = r11, null !== (u10 = u10 ? eH(u10) : null) && (d2 = c(u10), f2 = u10.tag, u10 !== d2 || 5 !== f2 && 27 !== f2 && 6 !== f2) && (u10 = null)) : (s11 = null, u10 = r11), s11 !== u10)) {
          if (f2 = tq, g2 = "onMouseLeave", p2 = "onMouseEnter", m2 = "mouse", ("pointerout" === e10 || "pointerover" === e10) && (f2 = t3, g2 = "onPointerLeave", p2 = "onPointerEnter", m2 = "pointer"), d2 = null == s11 ? o11 : eq(s11), h2 = null == u10 ? o11 : eq(u10), (o11 = new f2(g2, m2 + "leave", s11, n10, a11)).target = d2, o11.relatedTarget = h2, g2 = null, eH(a11) === r11 && ((f2 = new f2(p2, m2 + "enter", u10, n10, a11)).target = h2, f2.relatedTarget = d2, g2 = f2), d2 = g2, s11 && u10) t: {
            for (f2 = ur, p2 = s11, m2 = u10, h2 = 0, g2 = p2; g2; g2 = f2(g2)) h2++;
            g2 = 0;
            for (var v2, y2 = m2; y2; y2 = f2(y2)) g2++;
            for (; 0 < h2 - g2; ) p2 = f2(p2), h2--;
            for (; 0 < g2 - h2; ) m2 = f2(m2), g2--;
            for (; h2--; ) {
              if (p2 === m2 || null !== m2 && p2 === m2.alternate) {
                f2 = p2;
                break t;
              }
              p2 = f2(p2), m2 = f2(m2);
            }
            f2 = null;
          }
          else f2 = null;
          null !== s11 && ua(l11, o11, s11, f2, false), null !== u10 && null !== d2 && ua(l11, d2, u10, f2, true);
        }
        e: {
          if ("select" === (s11 = (o11 = r11 ? eq(r11) : window).nodeName && o11.nodeName.toLowerCase()) || "input" === s11 && "file" === o11.type) var b2 = nh;
          else if (ns(o11)) if (nm) b2 = nE;
          else {
            b2 = nS;
            var _2 = n_;
          }
          else (s11 = o11.nodeName) && "input" === s11.toLowerCase() && ("checkbox" === o11.type || "radio" === o11.type) ? b2 = nw : r11 && tf(r11.elementType) && (b2 = nh);
          if (b2 && (b2 = b2(e10, r11))) {
            nu(l11, b2, n10, a11);
            break e;
          }
          _2 && _2(e10, o11, r11), "focusout" === e10 && r11 && "number" === o11.type && null != r11.memoizedProps.value && tr(o11, "number", o11.value);
        }
        switch (_2 = r11 ? eq(r11) : window, e10) {
          case "focusin":
            (ns(_2) || "true" === _2.contentEditable) && (nA = _2, nO = r11, nL = null);
            break;
          case "focusout":
            nL = nO = nA = null;
            break;
          case "mousedown":
            nI = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            nI = false, nD(l11, n10, a11);
            break;
          case "selectionchange":
            if (nR) break;
          case "keydown":
          case "keyup":
            nD(l11, n10, a11);
        }
        if (t7) t: {
          switch (e10) {
            case "compositionstart":
              var S2 = "onCompositionStart";
              break t;
            case "compositionend":
              S2 = "onCompositionEnd";
              break t;
            case "compositionupdate":
              S2 = "onCompositionUpdate";
              break t;
          }
          S2 = void 0;
        }
        else nl ? na(e10, n10) && (S2 = "onCompositionEnd") : "keydown" === e10 && 229 === n10.keyCode && (S2 = "onCompositionStart");
        S2 && (nn && "ko" !== n10.locale && (nl || "onCompositionStart" !== S2 ? "onCompositionEnd" === S2 && nl && (v2 = tR()) : (tC = "value" in (tP = a11) ? tP.value : tP.textContent, nl = true)), 0 < (_2 = un(r11, S2)).length && (S2 = new tK(S2, e10, null, n10, a11), l11.push({ event: S2, listeners: _2 }), v2 ? S2.data = v2 : null !== (v2 = ni(n10)) && (S2.data = v2))), (v2 = nt ? (function(e11, t11) {
          switch (e11) {
            case "compositionend":
              return ni(t11);
            case "keypress":
              if (32 !== t11.which) return null;
              return nr = true, " ";
            case "textInput":
              return " " === (e11 = t11.data) && nr ? null : e11;
            default:
              return null;
          }
        })(e10, n10) : (function(e11, t11) {
          if (nl) return "compositionend" === e11 || !t7 && na(e11, t11) ? (e11 = tR(), tN = tC = tP = null, nl = false, e11) : null;
          switch (e11) {
            case "paste":
            default:
              return null;
            case "keypress":
              if (!(t11.ctrlKey || t11.altKey || t11.metaKey) || t11.ctrlKey && t11.altKey) {
                if (t11.char && 1 < t11.char.length) return t11.char;
                if (t11.which) return String.fromCharCode(t11.which);
              }
              return null;
            case "compositionend":
              return nn && "ko" !== t11.locale ? null : t11.data;
          }
        })(e10, n10)) && 0 < (S2 = un(r11, "onBeforeInput")).length && (_2 = new tK("onBeforeInput", "beforeinput", null, n10, a11), l11.push({ event: _2, listeners: S2 }), _2.data = v2);
        var w2 = e10;
        if ("submit" === w2 && r11 && r11.stateNode === a11) {
          var E2 = sJ((a11[eD] || null).action), k2 = n10.submitter;
          k2 && null !== (w2 = (w2 = k2[eD] || null) ? sJ(w2.formAction) : k2.getAttribute("formAction")) && (E2 = w2, k2 = null);
          var T2 = new tU("action", "action", null, n10, a11);
          l11.push({ event: T2, listeners: [{ instance: null, listener: function() {
            if (n10.defaultPrevented) {
              if (0 !== sH) {
                var e11 = k2 ? sZ(a11, k2) : new FormData(a11);
                iJ(r11, { pending: true, data: e11, method: a11.method, action: E2 }, null, e11);
              }
            } else "function" == typeof E2 && (T2.preventDefault(), iJ(r11, { pending: true, data: e11 = k2 ? sZ(a11, k2) : new FormData(a11), method: a11.method, action: E2 }, E2, e11));
          }, currentTarget: a11 }] });
        }
      }
      s4(l11, t10);
    });
  }
  function ut(e10, t10, n10) {
    return { instance: e10, listener: t10, currentTarget: n10 };
  }
  function un(e10, t10) {
    for (var n10 = t10 + "Capture", r10 = []; null !== e10; ) {
      var a10 = e10, i10 = a10.stateNode;
      if (5 !== (a10 = a10.tag) && 26 !== a10 && 27 !== a10 || null === i10 || (null != (a10 = tE(e10, n10)) && r10.unshift(ut(e10, a10, i10)), null != (a10 = tE(e10, t10)) && r10.push(ut(e10, a10, i10))), 3 === e10.tag) return r10;
      e10 = e10.return;
    }
    return [];
  }
  function ur(e10) {
    if (null === e10) return null;
    do
      e10 = e10.return;
    while (e10 && 5 !== e10.tag && 27 !== e10.tag);
    return e10 || null;
  }
  function ua(e10, t10, n10, r10, a10) {
    for (var i10 = t10._reactName, l10 = []; null !== n10 && n10 !== r10; ) {
      var o10 = n10, s10 = o10.alternate, u10 = o10.stateNode;
      if (o10 = o10.tag, null !== s10 && s10 === r10) break;
      5 !== o10 && 26 !== o10 && 27 !== o10 || null === u10 || (s10 = u10, a10 ? null != (u10 = tE(n10, i10)) && l10.unshift(ut(n10, u10, s10)) : a10 || null != (u10 = tE(n10, i10)) && l10.push(ut(n10, u10, s10))), n10 = n10.return;
    }
    0 !== l10.length && e10.push({ event: t10, listeners: l10 });
  }
  var ui = /\r\n?/g, ul = /\u0000|\uFFFD/g;
  function uo(e10) {
    return ("string" == typeof e10 ? e10 : "" + e10).replace(ui, "\n").replace(ul, "");
  }
  function us(e10, t10) {
    return t10 = uo(t10), uo(e10) === t10;
  }
  function uu(e10, t10, n10, r10, a10, i10) {
    switch (n10) {
      case "children":
        "string" == typeof r10 ? "body" === t10 || "textarea" === t10 && "" === r10 || to(e10, r10) : ("number" == typeof r10 || "bigint" == typeof r10) && "body" !== t10 && to(e10, "" + r10);
        break;
      case "className":
        e2(e10, "class", r10);
        break;
      case "tabIndex":
        e2(e10, "tabindex", r10);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        e2(e10, n10, r10);
        break;
      case "style":
        tc(e10, r10, i10);
        break;
      case "data":
        if ("object" !== t10) {
          e2(e10, "data", r10);
          break;
        }
      case "src":
      case "href":
        if ("" === r10 && ("a" !== t10 || "href" !== n10) || null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = th("" + r10), e10.setAttribute(n10, r10);
        break;
      case "action":
      case "formAction":
        if ("function" == typeof r10) {
          e10.setAttribute(n10, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        }
        if ("function" == typeof i10 && ("formAction" === n10 ? ("input" !== t10 && uu(e10, t10, "name", a10.name, a10, null), uu(e10, t10, "formEncType", a10.formEncType, a10, null), uu(e10, t10, "formMethod", a10.formMethod, a10, null), uu(e10, t10, "formTarget", a10.formTarget, a10, null)) : (uu(e10, t10, "encType", a10.encType, a10, null), uu(e10, t10, "method", a10.method, a10, null), uu(e10, t10, "target", a10.target, a10, null))), null == r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = th("" + r10), e10.setAttribute(n10, r10);
        break;
      case "onClick":
        null != r10 && (e10.onclick = tm);
        break;
      case "onScroll":
        null != r10 && s8("scroll", e10);
        break;
      case "onScrollEnd":
        null != r10 && s8("scrollend", e10);
        break;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10)) throw Error(s(61));
          if (null != (n10 = r10.__html)) {
            if (null != a10.children) throw Error(s(60));
            e10.innerHTML = n10;
          }
        }
        break;
      case "multiple":
        e10.multiple = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "muted":
        e10.muted = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
      case "autoFocus":
      case "innerText":
      case "textContent":
        break;
      case "xlinkHref":
        if (null == r10 || "function" == typeof r10 || "boolean" == typeof r10 || "symbol" == typeof r10) {
          e10.removeAttribute("xlink:href");
          break;
        }
        n10 = th("" + r10), e10.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n10);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, "" + r10) : e10.removeAttribute(n10);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, "") : e10.removeAttribute(n10);
        break;
      case "capture":
      case "download":
        true === r10 ? e10.setAttribute(n10, "") : false !== r10 && null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 && !isNaN(r10) && 1 <= r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "rowSpan":
      case "start":
        null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || isNaN(r10) ? e10.removeAttribute(n10) : e10.setAttribute(n10, r10);
        break;
      case "popover":
        s8("beforetoggle", e10), s8("toggle", e10), e1(e10, "popover", r10);
        break;
      case "xlinkActuate":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:actuate", r10);
        break;
      case "xlinkArcrole":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:arcrole", r10);
        break;
      case "xlinkRole":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:role", r10);
        break;
      case "xlinkShow":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:show", r10);
        break;
      case "xlinkTitle":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:title", r10);
        break;
      case "xlinkType":
        e3(e10, "http://www.w3.org/1999/xlink", "xlink:type", r10);
        break;
      case "xmlBase":
        e3(e10, "http://www.w3.org/XML/1998/namespace", "xml:base", r10);
        break;
      case "xmlLang":
        e3(e10, "http://www.w3.org/XML/1998/namespace", "xml:lang", r10);
        break;
      case "xmlSpace":
        e3(e10, "http://www.w3.org/XML/1998/namespace", "xml:space", r10);
        break;
      case "is":
        e1(e10, "is", r10);
        break;
      default:
        2 < n10.length && ("o" === n10[0] || "O" === n10[0]) && ("n" === n10[1] || "N" === n10[1]) || e1(e10, n10 = td.get(n10) || n10, r10);
    }
  }
  function uc(e10, t10, n10, r10, a10, i10) {
    switch (n10) {
      case "style":
        tc(e10, r10, i10);
        break;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10)) throw Error(s(61));
          if (null != (n10 = r10.__html)) {
            if (null != a10.children) throw Error(s(60));
            e10.innerHTML = n10;
          }
        }
        break;
      case "children":
        "string" == typeof r10 ? to(e10, r10) : ("number" == typeof r10 || "bigint" == typeof r10) && to(e10, "" + r10);
        break;
      case "onScroll":
        null != r10 && s8("scroll", e10);
        break;
      case "onScrollEnd":
        null != r10 && s8("scrollend", e10);
        break;
      case "onClick":
        null != r10 && (e10.onclick = tm);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
      case "innerText":
      case "textContent":
        break;
      default:
        if (!eX.hasOwnProperty(n10)) e: {
          if ("o" === n10[0] && "n" === n10[1] && (a10 = n10.endsWith("Capture"), t10 = n10.slice(2, a10 ? n10.length - 7 : void 0), "function" == typeof (i10 = null != (i10 = e10[eD] || null) ? i10[n10] : null) && e10.removeEventListener(t10, i10, a10), "function" == typeof r10)) {
            "function" != typeof i10 && null !== i10 && (n10 in e10 ? e10[n10] = null : e10.hasAttribute(n10) && e10.removeAttribute(n10)), e10.addEventListener(t10, r10, a10);
            break e;
          }
          n10 in e10 ? e10[n10] = r10 : true === r10 ? e10.setAttribute(n10, "") : e1(e10, n10, r10);
        }
    }
  }
  function uf(e10, t10, n10) {
    switch (t10) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        s8("error", e10), s8("load", e10);
        var r10, a10 = false, i10 = false;
        for (r10 in n10) if (n10.hasOwnProperty(r10)) {
          var l10 = n10[r10];
          if (null != l10) switch (r10) {
            case "src":
              a10 = true;
              break;
            case "srcSet":
              i10 = true;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(s(137, t10));
            default:
              uu(e10, t10, r10, l10, n10, null);
          }
        }
        i10 && uu(e10, t10, "srcSet", n10.srcSet, n10, null), a10 && uu(e10, t10, "src", n10.src, n10, null);
        return;
      case "input":
        s8("invalid", e10);
        var o10 = r10 = l10 = i10 = null, u10 = null, c2 = null;
        for (a10 in n10) if (n10.hasOwnProperty(a10)) {
          var f2 = n10[a10];
          if (null != f2) switch (a10) {
            case "name":
              i10 = f2;
              break;
            case "type":
              l10 = f2;
              break;
            case "checked":
              u10 = f2;
              break;
            case "defaultChecked":
              c2 = f2;
              break;
            case "value":
              r10 = f2;
              break;
            case "defaultValue":
              o10 = f2;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (null != f2) throw Error(s(137, t10));
              break;
            default:
              uu(e10, t10, a10, f2, n10, null);
          }
        }
        tn(e10, r10, o10, u10, c2, l10, i10, false);
        return;
      case "select":
        for (i10 in s8("invalid", e10), a10 = l10 = r10 = null, n10) if (n10.hasOwnProperty(i10) && null != (o10 = n10[i10])) switch (i10) {
          case "value":
            r10 = o10;
            break;
          case "defaultValue":
            l10 = o10;
            break;
          case "multiple":
            a10 = o10;
          default:
            uu(e10, t10, i10, o10, n10, null);
        }
        t10 = r10, n10 = l10, e10.multiple = !!a10, null != t10 ? ta(e10, !!a10, t10, false) : null != n10 && ta(e10, !!a10, n10, true);
        return;
      case "textarea":
        for (l10 in s8("invalid", e10), r10 = i10 = a10 = null, n10) if (n10.hasOwnProperty(l10) && null != (o10 = n10[l10])) switch (l10) {
          case "value":
            a10 = o10;
            break;
          case "defaultValue":
            i10 = o10;
            break;
          case "children":
            r10 = o10;
            break;
          case "dangerouslySetInnerHTML":
            if (null != o10) throw Error(s(91));
            break;
          default:
            uu(e10, t10, l10, o10, n10, null);
        }
        tl(e10, a10, i10, r10);
        return;
      case "option":
        for (u10 in n10) n10.hasOwnProperty(u10) && null != (a10 = n10[u10]) && ("selected" === u10 ? e10.selected = a10 && "function" != typeof a10 && "symbol" != typeof a10 : uu(e10, t10, u10, a10, n10, null));
        return;
      case "dialog":
        s8("beforetoggle", e10), s8("toggle", e10), s8("cancel", e10), s8("close", e10);
        break;
      case "iframe":
      case "object":
        s8("load", e10);
        break;
      case "video":
      case "audio":
        for (a10 = 0; a10 < s2.length; a10++) s8(s2[a10], e10);
        break;
      case "image":
        s8("error", e10), s8("load", e10);
        break;
      case "details":
        s8("toggle", e10);
        break;
      case "embed":
      case "source":
      case "link":
        s8("error", e10), s8("load", e10);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (c2 in n10) if (n10.hasOwnProperty(c2) && null != (a10 = n10[c2])) switch (c2) {
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(s(137, t10));
          default:
            uu(e10, t10, c2, a10, n10, null);
        }
        return;
      default:
        if (tf(t10)) {
          for (f2 in n10) n10.hasOwnProperty(f2) && void 0 !== (a10 = n10[f2]) && uc(e10, t10, f2, a10, n10, void 0);
          return;
        }
    }
    for (o10 in n10) n10.hasOwnProperty(o10) && null != (a10 = n10[o10]) && uu(e10, t10, o10, a10, n10, null);
  }
  function ud(e10) {
    switch (e10) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return true;
      default:
        return false;
    }
  }
  var up = null, uh = null;
  function um(e10) {
    return 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  function ug(e10) {
    switch (e10) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function uv(e10, t10) {
    if (0 === e10) switch (t10) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
    return 1 === e10 && "foreignObject" === t10 ? 0 : e10;
  }
  function uy(e10, t10) {
    return "textarea" === e10 || "noscript" === e10 || "string" == typeof t10.children || "number" == typeof t10.children || "bigint" == typeof t10.children || "object" == typeof t10.dangerouslySetInnerHTML && null !== t10.dangerouslySetInnerHTML && null != t10.dangerouslySetInnerHTML.__html;
  }
  var ub = null, u_ = "function" == typeof setTimeout ? setTimeout : void 0, uS = "function" == typeof clearTimeout ? clearTimeout : void 0, uw = "function" == typeof Promise ? Promise : void 0, uE = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== uw ? function(e10) {
    return uw.resolve(null).then(e10).catch(uk);
  } : u_;
  function uk(e10) {
    setTimeout(function() {
      throw e10;
    });
  }
  function uT(e10) {
    return "head" === e10;
  }
  function ux(e10, t10) {
    var n10 = t10, r10 = 0;
    do {
      var a10 = n10.nextSibling;
      if (e10.removeChild(n10), a10 && 8 === a10.nodeType) if ("/$" === (n10 = a10.data) || "/&" === n10) {
        if (0 === r10) {
          e10.removeChild(a10), cO(t10);
          return;
        }
        r10--;
      } else if ("$" === n10 || "$?" === n10 || "$~" === n10 || "$!" === n10 || "&" === n10) r10++;
      else if ("html" === n10) uz(e10.ownerDocument.documentElement);
      else if ("head" === n10) {
        uz(n10 = e10.ownerDocument.head);
        for (var i10 = n10.firstChild; i10; ) {
          var l10 = i10.nextSibling, o10 = i10.nodeName;
          i10[eU] || "SCRIPT" === o10 || "STYLE" === o10 || "LINK" === o10 && "stylesheet" === i10.rel.toLowerCase() || n10.removeChild(i10), i10 = l10;
        }
      } else "body" === n10 && uz(e10.ownerDocument.body);
      n10 = a10;
    } while (n10);
    cO(t10);
  }
  function uP(e10, t10) {
    var n10 = e10;
    e10 = 0;
    do {
      var r10 = n10.nextSibling;
      if (1 === n10.nodeType ? t10 ? (n10._stashedDisplay = n10.style.display, n10.style.display = "none") : (n10.style.display = n10._stashedDisplay || "", "" === n10.getAttribute("style") && n10.removeAttribute("style")) : 3 === n10.nodeType && (t10 ? (n10._stashedText = n10.nodeValue, n10.nodeValue = "") : n10.nodeValue = n10._stashedText || ""), r10 && 8 === r10.nodeType) if ("/$" === (n10 = r10.data)) if (0 === e10) break;
      else e10--;
      else "$" !== n10 && "$?" !== n10 && "$~" !== n10 && "$!" !== n10 || e10++;
      n10 = r10;
    } while (n10);
  }
  function uC(e10) {
    var t10 = e10.firstChild;
    for (t10 && 10 === t10.nodeType && (t10 = t10.nextSibling); t10; ) {
      var n10 = t10;
      switch (t10 = t10.nextSibling, n10.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          uC(n10), eB(n10);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if ("stylesheet" === n10.rel.toLowerCase()) continue;
      }
      e10.removeChild(n10);
    }
  }
  function uN(e10, t10) {
    for (; 8 !== e10.nodeType; ) if ((1 !== e10.nodeType || "INPUT" !== e10.nodeName || "hidden" !== e10.type) && !t10 || null === (e10 = uO(e10.nextSibling))) return null;
    return e10;
  }
  function uR(e10) {
    return "$?" === e10.data || "$~" === e10.data;
  }
  function uA(e10) {
    return "$!" === e10.data || "$?" === e10.data && "loading" !== e10.ownerDocument.readyState;
  }
  function uO(e10) {
    for (; null != e10; e10 = e10.nextSibling) {
      var t10 = e10.nodeType;
      if (1 === t10 || 3 === t10) break;
      if (8 === t10) {
        if ("$" === (t10 = e10.data) || "$!" === t10 || "$?" === t10 || "$~" === t10 || "&" === t10 || "F!" === t10 || "F" === t10) break;
        if ("/$" === t10 || "/&" === t10) return null;
      }
    }
    return e10;
  }
  var uL = null;
  function uI(e10) {
    e10 = e10.nextSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("/$" === n10 || "/&" === n10) {
          if (0 === t10) return uO(e10.nextSibling);
          t10--;
        } else "$" !== n10 && "$!" !== n10 && "$?" !== n10 && "$~" !== n10 && "&" !== n10 || t10++;
      }
      e10 = e10.nextSibling;
    }
    return null;
  }
  function uD(e10) {
    e10 = e10.previousSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("$" === n10 || "$!" === n10 || "$?" === n10 || "$~" === n10 || "&" === n10) {
          if (0 === t10) return e10;
          t10--;
        } else "/$" !== n10 && "/&" !== n10 || t10++;
      }
      e10 = e10.previousSibling;
    }
    return null;
  }
  function uM(e10, t10, n10) {
    switch (t10 = um(n10), e10) {
      case "html":
        if (!(e10 = t10.documentElement)) throw Error(s(452));
        return e10;
      case "head":
        if (!(e10 = t10.head)) throw Error(s(453));
        return e10;
      case "body":
        if (!(e10 = t10.body)) throw Error(s(454));
        return e10;
      default:
        throw Error(s(451));
    }
  }
  function uz(e10) {
    for (var t10 = e10.attributes; t10.length; ) e10.removeAttributeNode(t10[0]);
    eB(e10);
  }
  var uF = /* @__PURE__ */ new Map(), u$ = /* @__PURE__ */ new Set();
  function uj(e10) {
    return "function" == typeof e10.getRootNode ? e10.getRootNode() : 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  var uU = D.d;
  D.d = { f: function() {
    var e10 = uU.f(), t10 = sc();
    return e10 || t10;
  }, r: function(e10) {
    var t10 = eW(e10);
    null !== t10 && 5 === t10.tag && "form" === t10.type ? i0(t10) : uU.r(e10);
  }, D: function(e10) {
    uU.D(e10), uH("dns-prefetch", e10, null);
  }, C: function(e10, t10) {
    uU.C(e10, t10), uH("preconnect", e10, t10);
  }, L: function(e10, t10, n10) {
    if (uU.L(e10, t10, n10), uB && e10 && t10) {
      var r10 = 'link[rel="preload"][as="' + te(t10) + '"]';
      "image" === t10 && n10 && n10.imageSrcSet ? (r10 += '[imagesrcset="' + te(n10.imageSrcSet) + '"]', "string" == typeof n10.imageSizes && (r10 += '[imagesizes="' + te(n10.imageSizes) + '"]')) : r10 += '[href="' + te(e10) + '"]';
      var a10 = r10;
      switch (t10) {
        case "style":
          a10 = uq(e10);
          break;
        case "script":
          a10 = uG(e10);
      }
      uF.has(a10) || (e10 = h({ rel: "preload", href: "image" === t10 && n10 && n10.imageSrcSet ? void 0 : e10, as: t10 }, n10), uF.set(a10, e10), null !== uB.querySelector(r10) || "style" === t10 && uB.querySelector(uV(a10)) || "script" === t10 && uB.querySelector(uX(a10)) || (uf(t10 = uB.createElement("link"), "link", e10), eQ(t10), uB.head.appendChild(t10)));
    }
  }, m: function(e10, t10) {
    if (uU.m(e10, t10), uB && e10) {
      var n10 = t10 && "string" == typeof t10.as ? t10.as : "script", r10 = 'link[rel="modulepreload"][as="' + te(n10) + '"][href="' + te(e10) + '"]', a10 = r10;
      switch (n10) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          a10 = uG(e10);
      }
      if (!uF.has(a10) && (e10 = h({ rel: "modulepreload", href: e10 }, t10), uF.set(a10, e10), null === uB.querySelector(r10))) {
        switch (n10) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (uB.querySelector(uX(a10))) return;
        }
        uf(n10 = uB.createElement("link"), "link", e10), eQ(n10), uB.head.appendChild(n10);
      }
    }
  }, X: function(e10, t10) {
    if (uU.X(e10, t10), uB && e10) {
      var n10 = eV(uB).hoistableScripts, r10 = uG(e10), a10 = n10.get(r10);
      a10 || ((a10 = uB.querySelector(uX(r10))) || (e10 = h({ src: e10, async: true }, t10), (t10 = uF.get(r10)) && uZ(e10, t10), eQ(a10 = uB.createElement("script")), uf(a10, "link", e10), uB.head.appendChild(a10)), a10 = { type: "script", instance: a10, count: 1, state: null }, n10.set(r10, a10));
    }
  }, S: function(e10, t10, n10) {
    if (uU.S(e10, t10, n10), uB && e10) {
      var r10 = eV(uB).hoistableStyles, a10 = uq(e10);
      t10 = t10 || "default";
      var i10 = r10.get(a10);
      if (!i10) {
        var l10 = { loading: 0, preload: null };
        if (i10 = uB.querySelector(uV(a10))) l10.loading = 5;
        else {
          e10 = h({ rel: "stylesheet", href: e10, "data-precedence": t10 }, n10), (n10 = uF.get(a10)) && uJ(e10, n10);
          var o10 = i10 = uB.createElement("link");
          eQ(o10), uf(o10, "link", e10), o10._p = new Promise(function(e11, t11) {
            o10.onload = e11, o10.onerror = t11;
          }), o10.addEventListener("load", function() {
            l10.loading |= 1;
          }), o10.addEventListener("error", function() {
            l10.loading |= 2;
          }), l10.loading |= 4, uY(i10, t10, uB);
        }
        i10 = { type: "stylesheet", instance: i10, count: 1, state: l10 }, r10.set(a10, i10);
      }
    }
  }, M: function(e10, t10) {
    if (uU.M(e10, t10), uB && e10) {
      var n10 = eV(uB).hoistableScripts, r10 = uG(e10), a10 = n10.get(r10);
      a10 || ((a10 = uB.querySelector(uX(r10))) || (e10 = h({ src: e10, async: true, type: "module" }, t10), (t10 = uF.get(r10)) && uZ(e10, t10), eQ(a10 = uB.createElement("script")), uf(a10, "link", e10), uB.head.appendChild(a10)), a10 = { type: "script", instance: a10, count: 1, state: null }, n10.set(r10, a10));
    }
  } };
  var uB = "u" < typeof document ? null : document;
  function uH(e10, t10, n10) {
    if (uB && "string" == typeof t10 && t10) {
      var r10 = te(t10);
      r10 = 'link[rel="' + e10 + '"][href="' + r10 + '"]', "string" == typeof n10 && (r10 += '[crossorigin="' + n10 + '"]'), u$.has(r10) || (u$.add(r10), e10 = { rel: e10, crossOrigin: n10, href: t10 }, null === uB.querySelector(r10) && (uf(t10 = uB.createElement("link"), "link", e10), eQ(t10), uB.head.appendChild(t10)));
    }
  }
  function uW(e10, t10, n10, r10) {
    var a10 = (a10 = W.current) ? uj(a10) : null;
    if (!a10) throw Error(s(446));
    switch (e10) {
      case "meta":
      case "title":
        return null;
      case "style":
        return "string" == typeof n10.precedence && "string" == typeof n10.href ? (t10 = uq(n10.href), (r10 = (n10 = eV(a10).hoistableStyles).get(t10)) || (r10 = { type: "style", instance: null, count: 0, state: null }, n10.set(t10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if ("stylesheet" === n10.rel && "string" == typeof n10.href && "string" == typeof n10.precedence) {
          e10 = uq(n10.href);
          var i10, l10, o10, u10, c2 = eV(a10).hoistableStyles, f2 = c2.get(e10);
          if (f2 || (a10 = a10.ownerDocument || a10, f2 = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, c2.set(e10, f2), (c2 = a10.querySelector(uV(e10))) && !c2._p && (f2.instance = c2, f2.state.loading = 5), uF.has(e10) || (n10 = { rel: "preload", as: "style", href: n10.href, crossOrigin: n10.crossOrigin, integrity: n10.integrity, media: n10.media, hrefLang: n10.hrefLang, referrerPolicy: n10.referrerPolicy }, uF.set(e10, n10), c2 || (i10 = a10, l10 = e10, o10 = n10, u10 = f2.state, i10.querySelector('link[rel="preload"][as="style"][' + l10 + "]") ? u10.loading = 1 : (u10.preload = l10 = i10.createElement("link"), l10.addEventListener("load", function() {
            return u10.loading |= 1;
          }), l10.addEventListener("error", function() {
            return u10.loading |= 2;
          }), uf(l10, "link", o10), eQ(l10), i10.head.appendChild(l10))))), t10 && null === r10) throw Error(s(528, ""));
          return f2;
        }
        if (t10 && null !== r10) throw Error(s(529, ""));
        return null;
      case "script":
        return t10 = n10.async, "string" == typeof (n10 = n10.src) && t10 && "function" != typeof t10 && "symbol" != typeof t10 ? (t10 = uG(n10), (r10 = (n10 = eV(a10).hoistableScripts).get(t10)) || (r10 = { type: "script", instance: null, count: 0, state: null }, n10.set(t10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e10));
    }
  }
  function uq(e10) {
    return 'href="' + te(e10) + '"';
  }
  function uV(e10) {
    return 'link[rel="stylesheet"][' + e10 + "]";
  }
  function uQ(e10) {
    return h({}, e10, { "data-precedence": e10.precedence, precedence: null });
  }
  function uG(e10) {
    return '[src="' + te(e10) + '"]';
  }
  function uX(e10) {
    return "script[async]" + e10;
  }
  function uK(e10, t10, n10) {
    if (t10.count++, null === t10.instance) switch (t10.type) {
      case "style":
        var r10 = e10.querySelector('style[data-href~="' + te(n10.href) + '"]');
        if (r10) return t10.instance = r10, eQ(r10), r10;
        var a10 = h({}, n10, { "data-href": n10.href, "data-precedence": n10.precedence, href: null, precedence: null });
        return eQ(r10 = (e10.ownerDocument || e10).createElement("style")), uf(r10, "style", a10), uY(r10, n10.precedence, e10), t10.instance = r10;
      case "stylesheet":
        a10 = uq(n10.href);
        var i10 = e10.querySelector(uV(a10));
        if (i10) return t10.state.loading |= 4, t10.instance = i10, eQ(i10), i10;
        r10 = uQ(n10), (a10 = uF.get(a10)) && uJ(r10, a10), eQ(i10 = (e10.ownerDocument || e10).createElement("link"));
        var l10 = i10;
        return l10._p = new Promise(function(e11, t11) {
          l10.onload = e11, l10.onerror = t11;
        }), uf(i10, "link", r10), t10.state.loading |= 4, uY(i10, n10.precedence, e10), t10.instance = i10;
      case "script":
        if (i10 = uG(n10.src), a10 = e10.querySelector(uX(i10))) return t10.instance = a10, eQ(a10), a10;
        return r10 = n10, (a10 = uF.get(i10)) && uZ(r10 = h({}, n10), a10), eQ(a10 = (e10 = e10.ownerDocument || e10).createElement("script")), uf(a10, "link", r10), e10.head.appendChild(a10), t10.instance = a10;
      case "void":
        return null;
      default:
        throw Error(s(443, t10.type));
    }
    return "stylesheet" === t10.type && 0 == (4 & t10.state.loading) && (r10 = t10.instance, t10.state.loading |= 4, uY(r10, n10.precedence, e10)), t10.instance;
  }
  function uY(e10, t10, n10) {
    for (var r10 = n10.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), a10 = r10.length ? r10[r10.length - 1] : null, i10 = a10, l10 = 0; l10 < r10.length; l10++) {
      var o10 = r10[l10];
      if (o10.dataset.precedence === t10) i10 = o10;
      else if (i10 !== a10) break;
    }
    i10 ? i10.parentNode.insertBefore(e10, i10.nextSibling) : (t10 = 9 === n10.nodeType ? n10.head : n10).insertBefore(e10, t10.firstChild);
  }
  function uJ(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.title && (e10.title = t10.title);
  }
  function uZ(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.integrity && (e10.integrity = t10.integrity);
  }
  var u0 = null;
  function u1(e10, t10, n10) {
    if (null === u0) {
      var r10 = /* @__PURE__ */ new Map(), a10 = u0 = /* @__PURE__ */ new Map();
      a10.set(n10, r10);
    } else (r10 = (a10 = u0).get(n10)) || (r10 = /* @__PURE__ */ new Map(), a10.set(n10, r10));
    if (r10.has(e10)) return r10;
    for (r10.set(e10, null), n10 = n10.getElementsByTagName(e10), a10 = 0; a10 < n10.length; a10++) {
      var i10 = n10[a10];
      if (!(i10[eU] || i10[eI] || "link" === e10 && "stylesheet" === i10.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== i10.namespaceURI) {
        var l10 = i10.getAttribute(t10) || "";
        l10 = e10 + l10;
        var o10 = r10.get(l10);
        o10 ? o10.push(i10) : r10.set(l10, [i10]);
      }
    }
    return r10;
  }
  function u2(e10, t10, n10) {
    (e10 = e10.ownerDocument || e10).head.insertBefore(n10, "title" === t10 ? e10.querySelector("head > title") : null);
  }
  function u3(e10) {
    return "stylesheet" !== e10.type || 0 != (3 & e10.state.loading);
  }
  var u4 = 0;
  function u8() {
    if (this.count--, 0 === this.count && (0 === this.imgCount || !this.waitingForImages)) {
      if (this.stylesheets) u5(this, this.stylesheets);
      else if (this.unsuspend) {
        var e10 = this.unsuspend;
        this.unsuspend = null, e10();
      }
    }
  }
  var u6 = null;
  function u5(e10, t10) {
    e10.stylesheets = null, null !== e10.unsuspend && (e10.count++, u6 = /* @__PURE__ */ new Map(), t10.forEach(u9, e10), u6 = null, u8.call(e10));
  }
  function u9(e10, t10) {
    if (!(4 & t10.state.loading)) {
      var n10 = u6.get(e10);
      if (n10) var r10 = n10.get(null);
      else {
        n10 = /* @__PURE__ */ new Map(), u6.set(e10, n10);
        for (var a10 = e10.querySelectorAll("link[data-precedence],style[data-precedence]"), i10 = 0; i10 < a10.length; i10++) {
          var l10 = a10[i10];
          ("LINK" === l10.nodeName || "not all" !== l10.getAttribute("media")) && (n10.set(l10.dataset.precedence, l10), r10 = l10);
        }
        r10 && n10.set(null, r10);
      }
      l10 = (a10 = t10.instance).getAttribute("data-precedence"), (i10 = n10.get(l10) || r10) === r10 && n10.set(null, a10), n10.set(l10, a10), this.count++, r10 = u8.bind(this), a10.addEventListener("load", r10), a10.addEventListener("error", r10), i10 ? i10.parentNode.insertBefore(a10, i10.nextSibling) : (e10 = 9 === e10.nodeType ? e10.head : e10).insertBefore(a10, e10.firstChild), t10.state.loading |= 4;
    }
  }
  var u7 = { $$typeof: w, Provider: null, Consumer: null, _currentValue: M, _currentValue2: M, _threadCount: 0 };
  function ce(e10, t10, n10, r10, a10, i10, l10, o10, s10) {
    this.tag = 1, this.containerInfo = e10, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ek(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ek(0), this.hiddenUpdates = ek(null), this.identifierPrefix = r10, this.onUncaughtError = a10, this.onCaughtError = i10, this.onRecoverableError = l10, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s10, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ct(e10, t10, n10, r10, a10, i10, l10, o10, s10, u10, c2, f2) {
    return e10 = new ce(e10, t10, n10, l10, s10, u10, c2, f2, o10), t10 = 1, true === i10 && (t10 |= 24), i10 = n7(3, null, null, t10), e10.current = i10, i10.stateNode = e10, t10 = r0(), t10.refCount++, e10.pooledCache = t10, t10.refCount++, i10.memoizedState = { element: r10, isDehydrated: n10, cache: t10 }, aS(i10), e10;
  }
  function cn(e10, t10, n10, r10, a10, i10) {
    a10 = a10 ? n5 : n5, null === r10.context ? r10.context = a10 : r10.pendingContext = a10, (r10 = aE(t10)).payload = { element: n10 }, null !== (i10 = void 0 === i10 ? null : i10) && (r10.callback = i10), null !== (n10 = ak(e10, r10, t10)) && (sl(n10, e10, t10), aT(n10, e10, t10));
  }
  function cr(e10, t10) {
    if (null !== (e10 = e10.memoizedState) && null !== e10.dehydrated) {
      var n10 = e10.retryLane;
      e10.retryLane = 0 !== n10 && n10 < t10 ? n10 : t10;
    }
  }
  function ca(e10, t10) {
    cr(e10, t10), (e10 = e10.alternate) && cr(e10, t10);
  }
  function ci(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = n4(e10, 67108864);
      null !== t10 && sl(t10, e10, 67108864), ca(e10, 67108864);
    }
  }
  function cl(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = sa(), n10 = n4(e10, t10 = eN(t10));
      null !== n10 && sl(n10, e10, t10), ca(e10, t10);
    }
  }
  var co = true;
  function cs(e10, t10, n10, r10) {
    var a10 = I.T;
    I.T = null;
    var i10 = D.p;
    try {
      D.p = 2, cc(e10, t10, n10, r10);
    } finally {
      D.p = i10, I.T = a10;
    }
  }
  function cu(e10, t10, n10, r10) {
    var a10 = I.T;
    I.T = null;
    var i10 = D.p;
    try {
      D.p = 8, cc(e10, t10, n10, r10);
    } finally {
      D.p = i10, I.T = a10;
    }
  }
  function cc(e10, t10, n10, r10) {
    if (co) {
      var a10 = cf(r10);
      if (null === a10) ue(e10, t10, r10, cd, n10), cE(e10, r10);
      else if ((function(e11, t11, n11, r11, a11) {
        switch (t11) {
          case "focusin":
            return cg = ck(cg, e11, t11, n11, r11, a11), true;
          case "dragenter":
            return cv = ck(cv, e11, t11, n11, r11, a11), true;
          case "mouseover":
            return cy = ck(cy, e11, t11, n11, r11, a11), true;
          case "pointerover":
            var i11 = a11.pointerId;
            return cb.set(i11, ck(cb.get(i11) || null, e11, t11, n11, r11, a11)), true;
          case "gotpointercapture":
            return i11 = a11.pointerId, c_.set(i11, ck(c_.get(i11) || null, e11, t11, n11, r11, a11)), true;
        }
        return false;
      })(a10, e10, t10, n10, r10)) r10.stopPropagation();
      else if (cE(e10, r10), 4 & t10 && -1 < cw.indexOf(e10)) {
        for (; null !== a10; ) {
          var i10 = eW(a10);
          if (null !== i10) switch (i10.tag) {
            case 3:
              if ((i10 = i10.stateNode).current.memoizedState.isDehydrated) {
                var l10 = e_(i10.pendingLanes);
                if (0 !== l10) {
                  var o10 = i10;
                  for (o10.pendingLanes |= 2, o10.entangledLanes |= 2; l10; ) {
                    var s10 = 1 << 31 - eh(l10);
                    o10.entanglements[1] |= s10, l10 &= ~s10;
                  }
                  sW(i10), 0 == (6 & oD) && (o2 = ei() + 500, sq(0, false));
                }
              }
              break;
            case 31:
            case 13:
              null !== (o10 = n4(i10, 2)) && sl(o10, i10, 2), sc(), ca(i10, 2);
          }
          if (null === (i10 = cf(r10)) && ue(e10, t10, r10, cd, n10), i10 === a10) break;
          a10 = i10;
        }
        null !== a10 && r10.stopPropagation();
      } else ue(e10, t10, r10, null, n10);
    }
  }
  function cf(e10) {
    return cp(e10 = tv(e10));
  }
  var cd = null;
  function cp(e10) {
    if (cd = null, null !== (e10 = eH(e10))) {
      var t10 = c(e10);
      if (null === t10) e10 = null;
      else {
        var n10 = t10.tag;
        if (13 === n10) {
          if (null !== (e10 = f(t10))) return e10;
          e10 = null;
        } else if (31 === n10) {
          if (null !== (e10 = d(t10))) return e10;
          e10 = null;
        } else if (3 === n10) {
          if (t10.stateNode.current.memoizedState.isDehydrated) return 3 === t10.tag ? t10.stateNode.containerInfo : null;
          e10 = null;
        } else t10 !== e10 && (e10 = null);
      }
    }
    return cd = e10, null;
  }
  function ch(e10) {
    switch (e10) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (el()) {
          case eo:
            return 2;
          case es:
            return 8;
          case eu:
          case ec:
            return 32;
          case ef:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var cm = false, cg = null, cv = null, cy = null, cb = /* @__PURE__ */ new Map(), c_ = /* @__PURE__ */ new Map(), cS = [], cw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function cE(e10, t10) {
    switch (e10) {
      case "focusin":
      case "focusout":
        cg = null;
        break;
      case "dragenter":
      case "dragleave":
        cv = null;
        break;
      case "mouseover":
      case "mouseout":
        cy = null;
        break;
      case "pointerover":
      case "pointerout":
        cb.delete(t10.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        c_.delete(t10.pointerId);
    }
  }
  function ck(e10, t10, n10, r10, a10, i10) {
    return null === e10 || e10.nativeEvent !== i10 ? (e10 = { blockedOn: t10, domEventName: n10, eventSystemFlags: r10, nativeEvent: i10, targetContainers: [a10] }, null !== t10 && null !== (t10 = eW(t10)) && ci(t10)) : (e10.eventSystemFlags |= r10, t10 = e10.targetContainers, null !== a10 && -1 === t10.indexOf(a10) && t10.push(a10)), e10;
  }
  function cT(e10) {
    var t10 = eH(e10.target);
    if (null !== t10) {
      var n10 = c(t10);
      if (null !== n10) {
        if (13 === (t10 = n10.tag)) {
          if (null !== (t10 = f(n10))) {
            e10.blockedOn = t10, eO(e10.priority, function() {
              cl(n10);
            });
            return;
          }
        } else if (31 === t10) {
          if (null !== (t10 = d(n10))) {
            e10.blockedOn = t10, eO(e10.priority, function() {
              cl(n10);
            });
            return;
          }
        } else if (3 === t10 && n10.stateNode.current.memoizedState.isDehydrated) {
          e10.blockedOn = 3 === n10.tag ? n10.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e10.blockedOn = null;
  }
  function cx(e10) {
    if (null !== e10.blockedOn) return false;
    for (var t10 = e10.targetContainers; 0 < t10.length; ) {
      var n10 = cf(e10.nativeEvent);
      if (null !== n10) return null !== (t10 = eW(n10)) && ci(t10), e10.blockedOn = n10, false;
      var r10 = new (n10 = e10.nativeEvent).constructor(n10.type, n10);
      tg = r10, n10.target.dispatchEvent(r10), tg = null, t10.shift();
    }
    return true;
  }
  function cP(e10, t10, n10) {
    cx(e10) && n10.delete(t10);
  }
  function cC() {
    cm = false, null !== cg && cx(cg) && (cg = null), null !== cv && cx(cv) && (cv = null), null !== cy && cx(cy) && (cy = null), cb.forEach(cP), c_.forEach(cP);
  }
  function cN(e10, t10) {
    e10.blockedOn === t10 && (e10.blockedOn = null, cm || (cm = true, i.unstable_scheduleCallback(i.unstable_NormalPriority, cC)));
  }
  var cR = null;
  function cA(e10) {
    cR !== e10 && (cR = e10, i.unstable_scheduleCallback(i.unstable_NormalPriority, function() {
      cR === e10 && (cR = null);
      for (var t10 = 0; t10 < e10.length; t10 += 3) {
        var n10 = e10[t10], r10 = e10[t10 + 1], a10 = e10[t10 + 2];
        if ("function" != typeof r10) if (null === cp(r10 || n10)) continue;
        else break;
        var i10 = eW(n10);
        null !== i10 && (e10.splice(t10, 3), t10 -= 3, iJ(i10, { pending: true, data: a10, method: n10.method, action: r10 }, r10, a10));
      }
    }));
  }
  function cO(e10) {
    function t10(t11) {
      return cN(t11, e10);
    }
    null !== cg && cN(cg, e10), null !== cv && cN(cv, e10), null !== cy && cN(cy, e10), cb.forEach(t10), c_.forEach(t10);
    for (var n10 = 0; n10 < cS.length; n10++) {
      var r10 = cS[n10];
      r10.blockedOn === e10 && (r10.blockedOn = null);
    }
    for (; 0 < cS.length && null === (n10 = cS[0]).blockedOn; ) cT(n10), null === n10.blockedOn && cS.shift();
    if (null != (n10 = (e10.ownerDocument || e10).$$reactFormReplay)) for (r10 = 0; r10 < n10.length; r10 += 3) {
      var a10 = n10[r10], i10 = n10[r10 + 1], l10 = a10[eD] || null;
      if ("function" == typeof i10) l10 || cA(n10);
      else if (l10) {
        var o10 = null;
        if (i10 && i10.hasAttribute("formAction")) {
          if (a10 = i10, l10 = i10[eD] || null) o10 = l10.formAction;
          else if (null !== cp(a10)) continue;
        } else o10 = l10.action;
        "function" == typeof o10 ? n10[r10 + 1] = o10 : (n10.splice(r10, 3), r10 -= 3), cA(n10);
      }
    }
  }
  function cL() {
    function e10(e11) {
      e11.canIntercept && "react-transition" === e11.info && e11.intercept({ handler: function() {
        return new Promise(function(e12) {
          return a10 = e12;
        });
      }, focusReset: "manual", scroll: "manual" });
    }
    function t10() {
      null !== a10 && (a10(), a10 = null), r10 || setTimeout(n10, 20);
    }
    function n10() {
      if (!r10 && !navigation.transition) {
        var e11 = navigation.currentEntry;
        e11 && null != e11.url && navigation.navigate(e11.url, { state: e11.getState(), info: "react-transition", history: "replace" });
      }
    }
    if ("object" == typeof navigation) {
      var r10 = false, a10 = null;
      return navigation.addEventListener("navigate", e10), navigation.addEventListener("navigatesuccess", t10), navigation.addEventListener("navigateerror", t10), setTimeout(n10, 100), function() {
        r10 = true, navigation.removeEventListener("navigate", e10), navigation.removeEventListener("navigatesuccess", t10), navigation.removeEventListener("navigateerror", t10), null !== a10 && (a10(), a10 = null);
      };
    }
  }
  function cI(e10) {
    this._internalRoot = e10;
  }
  function cD(e10) {
    this._internalRoot = e10;
  }
  cD.prototype.render = cI.prototype.render = function(e10) {
    var t10 = this._internalRoot;
    if (null === t10) throw Error(s(409));
    cn(t10.current, sa(), e10, t10, null, null);
  }, cD.prototype.unmount = cI.prototype.unmount = function() {
    var e10 = this._internalRoot;
    if (null !== e10) {
      this._internalRoot = null;
      var t10 = e10.containerInfo;
      cn(e10.current, 2, null, e10, null, null), sc(), t10[eM] = null;
    }
  }, cD.prototype.unstable_scheduleHydration = function(e10) {
    if (e10) {
      var t10 = eA();
      e10 = { blockedOn: null, target: e10, priority: t10 };
      for (var n10 = 0; n10 < cS.length && 0 !== t10 && t10 < cS[n10].priority; n10++) ;
      cS.splice(n10, 0, e10), 0 === n10 && cT(e10);
    }
  };
  var cM = l.version;
  if ("19.2.6" !== cM) throw Error(s(527, cM, "19.2.6"));
  if (D.findDOMNode = function(e10) {
    var t10 = e10._reactInternals;
    if (void 0 === t10) {
      if ("function" == typeof e10.render) throw Error(s(188));
      throw Error(s(268, e10 = Object.keys(e10).join(",")));
    }
    return null === (e10 = null !== (e10 = (function(e11) {
      var t11 = e11.alternate;
      if (!t11) {
        if (null === (t11 = c(e11))) throw Error(s(188));
        return t11 !== e11 ? null : e11;
      }
      for (var n10 = e11, r10 = t11; ; ) {
        var a10 = n10.return;
        if (null === a10) break;
        var i10 = a10.alternate;
        if (null === i10) {
          if (null !== (r10 = a10.return)) {
            n10 = r10;
            continue;
          }
          break;
        }
        if (a10.child === i10.child) {
          for (i10 = a10.child; i10; ) {
            if (i10 === n10) return p(a10), e11;
            if (i10 === r10) return p(a10), t11;
            i10 = i10.sibling;
          }
          throw Error(s(188));
        }
        if (n10.return !== r10.return) n10 = a10, r10 = i10;
        else {
          for (var l10 = false, o10 = a10.child; o10; ) {
            if (o10 === n10) {
              l10 = true, n10 = a10, r10 = i10;
              break;
            }
            if (o10 === r10) {
              l10 = true, r10 = a10, n10 = i10;
              break;
            }
            o10 = o10.sibling;
          }
          if (!l10) {
            for (o10 = i10.child; o10; ) {
              if (o10 === n10) {
                l10 = true, n10 = i10, r10 = a10;
                break;
              }
              if (o10 === r10) {
                l10 = true, r10 = i10, n10 = a10;
                break;
              }
              o10 = o10.sibling;
            }
            if (!l10) throw Error(s(189));
          }
        }
        if (n10.alternate !== r10) throw Error(s(190));
      }
      if (3 !== n10.tag) throw Error(s(188));
      return n10.stateNode.current === n10 ? e11 : t11;
    })(t10)) ? (function e11(t11) {
      var n10 = t11.tag;
      if (5 === n10 || 26 === n10 || 27 === n10 || 6 === n10) return t11;
      for (t11 = t11.child; null !== t11; ) {
        if (null !== (n10 = e11(t11))) return n10;
        t11 = t11.sibling;
      }
      return null;
    })(e10) : null) ? null : e10.stateNode;
  }, "u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var cz = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!cz.isDisabled && cz.supportsFiber) try {
      ed = cz.inject({ bundleType: 0, version: "19.2.6", rendererPackageName: "react-dom", currentDispatcherRef: I, reconcilerVersion: "19.2.6" }), ep = cz;
    } catch (e10) {
    }
  }
  n.createRoot = function(e10, t10) {
    if (!u(e10)) throw Error(s(299));
    var n10 = false, r10 = "", a10 = lf, i10 = ld, l10 = lp;
    return null != t10 && (true === t10.unstable_strictMode && (n10 = true), void 0 !== t10.identifierPrefix && (r10 = t10.identifierPrefix), void 0 !== t10.onUncaughtError && (a10 = t10.onUncaughtError), void 0 !== t10.onCaughtError && (i10 = t10.onCaughtError), void 0 !== t10.onRecoverableError && (l10 = t10.onRecoverableError)), t10 = ct(e10, 1, false, null, null, n10, r10, null, a10, i10, l10, cL), e10[eM] = t10.current, s9(e10), new cI(t10);
  }, n.hydrateRoot = function(e10, t10, n10) {
    if (!u(e10)) throw Error(s(299));
    var r10, a10 = false, i10 = "", l10 = lf, o10 = ld, c2 = lp, f2 = null;
    return null != n10 && (true === n10.unstable_strictMode && (a10 = true), void 0 !== n10.identifierPrefix && (i10 = n10.identifierPrefix), void 0 !== n10.onUncaughtError && (l10 = n10.onUncaughtError), void 0 !== n10.onCaughtError && (o10 = n10.onCaughtError), void 0 !== n10.onRecoverableError && (c2 = n10.onRecoverableError), void 0 !== n10.formState && (f2 = n10.formState)), (t10 = ct(e10, 1, true, t10, null != n10 ? n10 : null, a10, i10, f2, l10, o10, c2, cL)).context = (r10 = null, n5), n10 = t10.current, (i10 = aE(a10 = eN(a10 = sa()))).callback = null, ak(n10, i10, a10), n10 = a10, t10.current.lanes = n10, eT(t10, n10), sW(t10), e10[eM] = t10.current, s9(e10), new cD(t10);
  }, n.version = "19.2.6";
}, 681912, (e, t, n) => {
  "use strict";
  !(function e2() {
    if ("u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e2);
    } catch (e3) {
      console.error(e3);
    }
  })(), t.exports = e.r(857647);
}, 611829, (e, t, n) => {
  "use strict";
  function r(e2, t2) {
    var n2 = e2.length;
    for (e2.push(t2); 0 < n2; ) {
      var r2 = n2 - 1 >>> 1, a2 = e2[r2];
      if (0 < l(a2, t2)) e2[r2] = t2, e2[n2] = a2, n2 = r2;
      else break;
    }
  }
  function a(e2) {
    return 0 === e2.length ? null : e2[0];
  }
  function i(e2) {
    if (0 === e2.length) return null;
    var t2 = e2[0], n2 = e2.pop();
    if (n2 !== t2) {
      e2[0] = n2;
      for (var r2 = 0, a2 = e2.length, i2 = a2 >>> 1; r2 < i2; ) {
        var o2 = 2 * (r2 + 1) - 1, s2 = e2[o2], u2 = o2 + 1, c2 = e2[u2];
        if (0 > l(s2, n2)) u2 < a2 && 0 > l(c2, s2) ? (e2[r2] = c2, e2[u2] = n2, r2 = u2) : (e2[r2] = s2, e2[o2] = n2, r2 = o2);
        else if (u2 < a2 && 0 > l(c2, n2)) e2[r2] = c2, e2[u2] = n2, r2 = u2;
        else break;
      }
    }
    return t2;
  }
  function l(e2, t2) {
    var n2 = e2.sortIndex - t2.sortIndex;
    return 0 !== n2 ? n2 : e2.id - t2.id;
  }
  if (n.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now) {
    var o, s = performance;
    n.unstable_now = function() {
      return s.now();
    };
  } else {
    var u = Date, c = u.now();
    n.unstable_now = function() {
      return u.now() - c;
    };
  }
  var f = [], d = [], p = 1, h = null, m = 3, g = false, v = false, y = false, b = false, _ = "function" == typeof setTimeout ? setTimeout : null, S = "function" == typeof clearTimeout ? clearTimeout : null, w = "u" > typeof setImmediate ? setImmediate : null;
  function E(e2) {
    for (var t2 = a(d); null !== t2; ) {
      if (null === t2.callback) i(d);
      else if (t2.startTime <= e2) i(d), t2.sortIndex = t2.expirationTime, r(f, t2);
      else break;
      t2 = a(d);
    }
  }
  function k(e2) {
    if (y = false, E(e2), !v) if (null !== a(f)) v = true, T || (T = true, o());
    else {
      var t2 = a(d);
      null !== t2 && L(k, t2.startTime - e2);
    }
  }
  var T = false, x = -1, P = 5, C = -1;
  function N() {
    return !!b || !(n.unstable_now() - C < P);
  }
  function R() {
    if (b = false, T) {
      var e2 = n.unstable_now();
      C = e2;
      var t2 = true;
      try {
        e: {
          v = false, y && (y = false, S(x), x = -1), g = true;
          var r2 = m;
          try {
            t: {
              for (E(e2), h = a(f); null !== h && !(h.expirationTime > e2 && N()); ) {
                var l2 = h.callback;
                if ("function" == typeof l2) {
                  h.callback = null, m = h.priorityLevel;
                  var s2 = l2(h.expirationTime <= e2);
                  if (e2 = n.unstable_now(), "function" == typeof s2) {
                    h.callback = s2, E(e2), t2 = true;
                    break t;
                  }
                  h === a(f) && i(f), E(e2);
                } else i(f);
                h = a(f);
              }
              if (null !== h) t2 = true;
              else {
                var u2 = a(d);
                null !== u2 && L(k, u2.startTime - e2), t2 = false;
              }
            }
            break e;
          } finally {
            h = null, m = r2, g = false;
          }
        }
      } finally {
        t2 ? o() : T = false;
      }
    }
  }
  if ("function" == typeof w) o = function() {
    w(R);
  };
  else if ("u" > typeof MessageChannel) {
    var A = new MessageChannel(), O = A.port2;
    A.port1.onmessage = R, o = function() {
      O.postMessage(null);
    };
  } else o = function() {
    _(R, 0);
  };
  function L(e2, t2) {
    x = _(function() {
      e2(n.unstable_now());
    }, t2);
  }
  n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(e2) {
    e2.callback = null;
  }, n.unstable_forceFrameRate = function(e2) {
    0 > e2 || 125 < e2 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < e2 ? Math.floor(1e3 / e2) : 5;
  }, n.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, n.unstable_next = function(e2) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var t2 = 3;
        break;
      default:
        t2 = m;
    }
    var n2 = m;
    m = t2;
    try {
      return e2();
    } finally {
      m = n2;
    }
  }, n.unstable_requestPaint = function() {
    b = true;
  }, n.unstable_runWithPriority = function(e2, t2) {
    switch (e2) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e2 = 3;
    }
    var n2 = m;
    m = e2;
    try {
      return t2();
    } finally {
      m = n2;
    }
  }, n.unstable_scheduleCallback = function(e2, t2, i2) {
    var l2 = n.unstable_now();
    switch (i2 = "object" == typeof i2 && null !== i2 && "number" == typeof (i2 = i2.delay) && 0 < i2 ? l2 + i2 : l2, e2) {
      case 1:
        var s2 = -1;
        break;
      case 2:
        s2 = 250;
        break;
      case 5:
        s2 = 1073741823;
        break;
      case 4:
        s2 = 1e4;
        break;
      default:
        s2 = 5e3;
    }
    return s2 = i2 + s2, e2 = { id: p++, callback: t2, priorityLevel: e2, startTime: i2, expirationTime: s2, sortIndex: -1 }, i2 > l2 ? (e2.sortIndex = i2, r(d, e2), null === a(f) && e2 === a(d) && (y ? (S(x), x = -1) : y = true, L(k, i2 - l2))) : (e2.sortIndex = s2, r(f, e2), v || g || (v = true, T || (T = true, o()))), e2;
  }, n.unstable_shouldYield = N, n.unstable_wrapCallback = function(e2) {
    var t2 = m;
    return function() {
      var n2 = m;
      m = t2;
      try {
        return e2.apply(this, arguments);
      } finally {
        m = n2;
      }
    };
  };
}, 252659, (e, t, n) => {
  "use strict";
  t.exports = e.r(611829);
}, 499221, (e, t, n) => {
  let r = true;
  try {
    r = /(?:^|;\s)__vercel_toolbar=1(?:;|$)/.test(document.cookie);
  } catch (e2) {
    r = false;
  }
  if (r) {
    var a = document.createElement("script");
    a.src = "https://vercel.live/_next-live/feedback/feedback.js", a.setAttribute("data-explicit-opt-in", "true"), a.setAttribute("data-cookie-opt-in", "true"), a.setAttribute("data-deployment-id", globalThis.NEXT_DEPLOYMENT_ID), (document.head || document.documentElement).appendChild(a);
  }
}, 837672, (e, t, n) => {
  t.exports = [e.r(499221), e.f({ "private-next-instrumentation-client-user": { id: () => 847303, module: () => e.r(847303) } })("private-next-instrumentation-client-user")];
}, 847303, (e) => {
  "use strict";
  let t, n, r, a, i, l, o, s, u, c, f;
  var d = e.i(350461);
  e.i(159565);
  var p = e.i(688798), h = e.i(451048), m = e.i(275885), g = e.i(664660), v = e.i(182021), y = e.i(899619), b = e.i(399677), _ = e.i(410544), S = e.i(28979);
  let w = /* @__PURE__ */ new Set([]);
  function E(e10) {
    let t10 = "console", n10 = (0, S.X)(t10, e10);
    return (0, S.p)(t10, T), n10;
  }
  let k = /* @__PURE__ */ new Set();
  function T() {
    "console" in _.f && v.u.forEach(function(e10) {
      !k.has(e10) && e10 in _.f.console && (k.add(e10), (0, y.Q)(_.f.console, e10, function(t10) {
        return v.r[e10] = t10, function(...t11) {
          let n10 = t11[0], r10 = v.r[e10], a2 = w.size && "string" == typeof n10 && (0, b.$)(n10, w);
          a2 || (0, S.G)("console", { args: t11, level: e10 }), (!a2 || g.f && v.h.isEnabled()) && r10?.apply(_.f.console, t11);
        };
      }));
    });
  }
  let x = [];
  function P(e10, t10) {
    for (let n10 of t10) n10?.afterAllSetup && n10.afterAllSetup(e10);
  }
  function C(e10, t10, n10) {
    if (n10[t10.name]) {
      g.f && v.h.log(`Integration skipped because it was already installed: ${t10.name}`);
      return;
    }
    if (n10[t10.name] = t10, x.includes(t10.name) || "function" != typeof t10.setupOnce || (t10.setupOnce(), x.push(t10.name)), t10.setup && "function" == typeof t10.setup && t10.setup(e10), "function" == typeof t10.preprocessEvent) {
      let n11 = t10.preprocessEvent.bind(t10);
      e10.on("preprocessEvent", (t11, r10) => n11(t11, r10, e10));
    }
    if ("function" == typeof t10.processEvent) {
      let n11 = t10.processEvent.bind(t10), r10 = Object.assign((t11, r11) => n11(t11, r11, e10), { id: t10.name });
      e10.addEventProcessor(r10);
    }
    ["processSpan", "processSegmentSpan"].forEach((n11) => {
      let r10 = t10[n11];
      "function" == typeof r10 && e10.on(n11, (n12) => r10.call(t10, n12, e10));
    }), g.f && v.h.log(`Integration installed: ${t10.name}`);
  }
  var N = e.i(387395), R = e.i(131713);
  function A(e10) {
    return "stream" === e10.getOptions().traceLifecycle;
  }
  let O = "pageload", L = "navigation", I = "browser.unload_event", D = "browser.redirect", M = "browser.dom_content_loaded_event", z = "browser.load_event", F = "browser.connect", $ = "browser.tls_ssl", j = "browser.cache", U = "browser.dns", B = "browser.request", H = "browser.response", W = "http.client", q = "Pageload", V = "Navigation", Q = "Main UI thread blocked", G = "Largest contentful paint", X = "Layout shift", K = { [j]: "Cache lookup", [U]: "DNS lookup", [F]: "Connect", [$]: "TLS handshake", [D]: "Redirect", [B]: "Request", [H]: "Response", [I]: "Unload event", [M]: "DOMContentLoaded event", [z]: "Load event" };
  var Y = e.i(914046), J = e.i(581496), Z = e.i(847378), ee = e.i(384219);
  let et = _.f, en = 0, er = [];
  function ea(e10) {
    if (en > 0) return true;
    let t10 = e10 ? er.findIndex((t11) => {
      var n10, r10;
      return n10 = t11, r10 = e10, n10.msg === r10.msg && n10.url === r10.url && n10.line === r10.line && n10.column === r10.column;
    }) : -1;
    return -1 !== t10 && (er.splice(t10, 1), true);
  }
  function ei(e10, t10 = {}) {
    if ("function" != typeof e10) return e10;
    try {
      if (Object.prototype.hasOwnProperty.call(e10, "__sentry_wrapped__")) {
        let t11 = e10.__sentry_wrapped__;
        if ("function" == typeof t11) return t11;
        return e10;
      }
      if ((0, y.R)(e10)) return e10;
    } catch {
      return e10;
    }
    let n10 = function(...n11) {
      _.f._sentryWrappedDepth = (_.f._sentryWrappedDepth || 0) + 1;
      try {
        let r10 = n11.map((e11) => ei(e11, t10));
        return e10.apply(this, r10);
      } catch (e11) {
        throw en++, setTimeout(() => {
          en--;
        }), (0, h.h)((r10) => {
          r10.addEventProcessor((e12) => (t10.mechanism && ((0, N.T)(e12, void 0, void 0), (0, N.o)(e12, t10.mechanism)), e12.extra = { ...e12.extra, arguments: n11 }, e12)), (0, m.y)(e11);
        }), e11;
      } finally {
        _.f._sentryWrappedDepth = (_.f._sentryWrappedDepth || 0) - 1;
      }
    };
    try {
      for (let t11 in e10) Object.prototype.hasOwnProperty.call(e10, t11) && (n10[t11] = e10[t11]);
    } catch {
    }
    (0, y.u)(n10, e10), (0, y.O)(e10, "__sentry_wrapped__", n10);
    try {
      Object.getOwnPropertyDescriptor(n10, "name").configurable && Object.defineProperty(n10, "name", { get: () => e10.name });
    } catch {
    }
    return n10;
  }
  function el(e10) {
    let t10 = (0, ee.f)(), { referrer: n10 } = et.document || {}, { userAgent: r10 } = et.navigator || {};
    return { url: t10, headers: { ...n10 && { Referer: (0, J.H)(n10, e10) }, ...r10 && { "User-Agent": r10 } } };
  }
  class eo {
    constructor(e10) {
      this._maxSize = e10, this._cache = /* @__PURE__ */ new Map();
    }
    get size() {
      return this._cache.size;
    }
    get(e10) {
      let t10 = this._cache.get(e10);
      if (void 0 !== t10) return this._cache.delete(e10), this._cache.set(e10, t10), t10;
    }
    set(e10, t10) {
      if (this._cache.delete(e10), this._cache.size >= this._maxSize) {
        let e11 = this._cache.keys().next().value;
        this._cache.delete(e11);
      }
      this._cache.set(e10, t10);
    }
    remove(e10) {
      let t10 = this._cache.get(e10);
      return t10 && this._cache.delete(e10), t10;
    }
    clear() {
      this._cache.clear();
    }
    keys() {
      return Array.from(this._cache.keys());
    }
    values() {
      let e10 = [];
      return this._cache.forEach((t10) => e10.push(t10)), e10;
    }
  }
  var es = e.i(676082), eu = e.i(758893), ec = e.i(142946);
  let ef = /* @__PURE__ */ new WeakMap();
  function ed(e10 = (0, h.l)()) {
    return e10 && ef.get(e10);
  }
  function ep(e10, t10 = (0, h.l)()) {
    let n10 = ed(t10);
    if (!n10) return;
    let r10 = "string" == typeof e10 ? em(e10) : e10;
    if (r10) return (0, es.E)(ec.f ? "Route provider threw while resolving a route:" : "", () => n10.resolveRoute(r10) || void 0, () => void 0);
  }
  function eh(e10 = (0, h.l)()) {
    let t10 = ed(e10);
    return (0, es.E)(ec.f ? "Route provider threw while resolving a route:" : "", () => t10?.resolveCurrentRoute() || void 0, () => void 0);
  }
  function em(e10) {
    return e10 ? (0, eu.X)(e10, (0, ee.f)() || void 0) : void 0;
  }
  var eg = e.i(363254), ev = e.i(359546);
  function ey(e10) {
    v.h.log(`Ignoring span ${e10.op} - ${e10.description} because it matches \`ignoreSpans\`.`);
  }
  function eb(e10, t10) {
    if (!t10?.length) return false;
    for (let r10 of t10) {
      var n10;
      if ("string" == typeof (n10 = r10) || n10 instanceof RegExp) {
        if (e10.description && (0, b.w)(e10.description, r10)) return g.f && ey(e10), true;
        continue;
      }
      let t11 = !!r10.attributes && Object.keys(r10.attributes).length > 0;
      if (!r10.name && !r10.op && !t11) continue;
      let a2 = !r10.name || e10.description && (0, b.w)(e10.description, r10.name), i2 = !r10.op || e10.op && (0, b.w)(e10.op, r10.op), l2 = !r10.attributes || Object.entries(r10.attributes).every(([t12, n11]) => (function(e11, t13) {
        return "string" == typeof e11 && ("string" == typeof t13 || t13 instanceof RegExp) ? (0, b.w)(e11, t13) : Array.isArray(e11) && Array.isArray(t13) ? e11.length === t13.length && e11.every((e12, n12) => e12 === t13[n12]) : e11 === t13;
      })(e10.attributes?.[t12], n11));
      if (a2 && i2 && l2) return g.f && ey(e10), true;
    }
    return false;
  }
  var e_ = e.i(266361), eS = e.i(893859), ew = e.i(275287), eE = e.i(66437), ek = e.i(540735), eT = e.i(111053), ex = e.i(357082), eP = e.i(170887), eC = e.i(479838);
  function eN(e10, t10, n10) {
    var r10;
    let a2 = n10.getOptions(), i2 = n10.getDsn(), l2 = a2.tunnel, o2 = (0, ex.X)(a2._metadata), s2 = { sent_at: new Date((0, eC.D)()).toISOString(), ...!!(r10 = t10).trace_id && !!r10.public_key && { trace: t10 }, ...o2 && { sdk: o2 }, ...!!l2 && i2 && { dsn: (0, eT._)(i2) } };
    return (0, ex.H)(s2, [eR(e10, n10)]);
  }
  function eR(e10, t10) {
    let n10 = t10.getDataCollectionOptions().userInfo ? "auto" : "never";
    return [{ type: "span", item_count: e10.length, content_type: "application/vnd.sentry.items.span.v2+json" }, { version: 2, ingest_settings: (0, eP.f)() ? { infer_ip: n10, infer_user_agent: n10 } : void 0, items: e10 }];
  }
  var eA = e.i(574860);
  class eO {
    constructor(e10, t10) {
      this._traceBuckets = /* @__PURE__ */ new Map(), this._client = e10;
      let { maxSpanLimit: n10, flushInterval: r10, maxTraceWeightInBytes: a2 } = t10 ?? {};
      this._maxSpanLimit = n10 && n10 > 0 && n10 <= 1e3 ? n10 : 1e3, this._flushInterval = r10 && r10 > 0 ? r10 : 5e3, this._maxTraceWeight = a2 && a2 > 0 ? a2 : 5e6, this._client.on("flush", () => {
        this.drain();
      }), this._client.on("close", () => {
        this._traceBuckets.forEach((e11) => {
          clearTimeout(e11.timeout);
        }), this._traceBuckets.clear();
      });
    }
    add(e10) {
      let t10 = e10.trace_id, n10 = this._traceBuckets.get(t10);
      n10 || (n10 = { spans: /* @__PURE__ */ new Set(), size: 0, timeout: (0, eE.f)(setTimeout(() => {
        this.flush(t10);
      }, this._flushInterval)) }, this._traceBuckets.set(t10, n10)), n10.spans.add(e10), n10.size += (function(e11) {
        let t11;
        if (t11 = 156 + 2 * e11.name.length + (0, eA.Z)(e11.attributes), e11.links && e11.links.length > 0) {
          let n11 = e11.links[0], r10 = n11?.attributes;
          t11 += (100 + (r10 ? (0, eA.Z)(r10) : 0)) * e11.links.length;
        }
        return t11;
      })(e10), (n10.spans.size >= this._maxSpanLimit || n10.size >= this._maxTraceWeight) && this.flush(t10);
    }
    drain() {
      this._traceBuckets.size && (g.f && v.h.log(`Flushing span tree map with ${this._traceBuckets.size} traces`), this._traceBuckets.forEach((e10, t10) => {
        this.flush(t10);
      }));
    }
    flush(e10) {
      let t10 = this._traceBuckets.get(e10);
      if (!t10) return;
      if (!t10.spans.size) return void this._removeTrace(e10);
      let n10 = Array.from(t10.spans), r10 = n10[0]?._segmentSpan;
      if (!r10) {
        g.f && v.h.warn("No segment span reference found on span JSON, cannot compute DSC"), this._removeTrace(e10);
        return;
      }
      let a2 = (0, ek.O)(r10), i2 = n10.map((e11) => {
        let { _segmentSpan: t11, ...n11 } = e11;
        return n11;
      }), l2 = eN(i2, a2, this._client);
      g.f && v.h.log(`Sending span envelope for trace ${e10} with ${i2.length} spans`), this._client.sendEnvelope(l2).then(null, (e11) => {
        g.f && v.h.error("Error while sending streamed span envelope:", e11);
      }), this._removeTrace(e10);
    }
    _removeTrace(e10) {
      let t10 = this._traceBuckets.get(e10);
      t10 && clearTimeout(t10.timeout), this._traceBuckets.delete(e10);
    }
  }
  let eL = "SpanStreaming";
  var eI = e.i(414697), eD = e.i(931140), eM = e.i(63104), ez = e.i(157821);
  e.i(428659), e.i(386038);
  var eF = e.i(958927), e$ = e.i(254402), ej = e.i(76357), eU = e.i(333226);
  function eB(e10, t10, n10, r10 = (0, eS.j)()) {
    let a2 = r10 && (0, eS.e)(r10);
    a2 && (g.f && v.h.log(`[Measurement] Setting measurement on root span: ${e10} = ${t10} ${n10}`), a2.addEvent(e10, { [eM.x]: t10, [eM.B]: n10 }));
  }
  function eH(e10) {
    if (!e10 || 0 === e10.length) return;
    let t10 = {};
    return e10.forEach((e11) => {
      let n10 = e11.attributes || {}, r10 = n10[eM.B], a2 = n10[eM.x];
      "string" == typeof r10 && "number" == typeof a2 && (t10[e11.name] = { value: a2, unit: r10 });
    }), t10;
  }
  function eW() {
    return (0, eD.y)((0, eD.t)()).segmentSpanCaptureStrategy;
  }
  var eq = e.i(665720), eV = e.i(22511);
  class eQ {
    constructor(e10 = {}) {
      this._traceId = e10.traceId || (0, e$.u)(), this._spanId = e10.spanId || (0, e$.d)(), e10.startTimestamp ? this._startTime = e10.startTimestamp : (this._startTime = (0, Z.R)(), this._startPerformanceNow = (0, Z.y)()), this._links = e10.links, this._attributes = {}, this.setAttributes({ [eg.Bx]: "manual", [eg.PV]: e10.op, ...e10.attributes }), this._name = e10.name, e10.parentSpanId && (this._parentSpanId = e10.parentSpanId), "sampled" in e10 && (this._sampled = e10.sampled), this._events = [], this._isStandaloneSpan = e10.isStandalone;
    }
    addLink(e10) {
      return this._frozen || (this._links ? this._links.push(e10) : this._links = [e10]), this;
    }
    addLinks(e10) {
      return this._frozen || (this._links ? this._links.push(...e10) : this._links = e10), this;
    }
    recordException(e10, t10) {
    }
    spanContext() {
      let { _spanId: e10, _traceId: t10, _sampled: n10 } = this;
      return { spanId: e10, traceId: t10, traceFlags: n10 ? eS.n : eS.i };
    }
    setAttribute(e10, t10) {
      return this._frozen || (e10 !== eg.HW || void 0 === t10 || (0, eS.Z)(this) ? void 0 === t10 ? delete this._attributes[e10] : this._attributes[e10] = t10 : g.f && v.h.warn("[Tracing] Ignoring name source on a child span: this attribute is only valid on the root span.")), this;
    }
    setAttributes(e10) {
      return Object.keys(e10).forEach((t10) => this.setAttribute(t10, e10[t10])), this;
    }
    updateStartTime(e10) {
      this._frozen || (this._startTime = eG(this, e10), this._startPerformanceNow = void 0);
    }
    setStatus(e10) {
      return this._frozen || (this._status = e10), this;
    }
    updateName(e10) {
      return this._frozen || (this._name = e10, (0, eS.V)(this, "custom")), this;
    }
    end(e10) {
      this._endTime || (this._endTime = null == e10 ? this._getEndTimeFromDuration() : eG(this, e10), (function(e11) {
        if (!g.f) return;
        let { description: t10 = "< unknown name >", op: n10 = "< unknown op >" } = (0, eS.U)(e11), { spanId: r10 } = e11.spanContext(), a2 = (0, eS.e)(e11) === e11, i2 = `[Tracing] Finishing "${n10}" ${a2 ? "root " : ""}span "${t10}" with ID ${r10}`;
        v.h.log(i2);
      })(this), this._onSpanEnded(), this._frozen = (0, eV.I)(this));
    }
    getStaticSpanJSON() {
      return { data: this._attributes, description: this._name, op: this._attributes[eg.PV], parent_span_id: this._parentSpanId, span_id: this._spanId, start_timestamp: this._startTime, status: (0, eS.M)(this._status), timestamp: this._endTime, trace_id: this._traceId, origin: this._attributes[eg.Bx], profile_id: this._attributes[eg.Ai], exclusive_time: this._attributes[eg.Qo], measurements: eH(this._events), links: (0, eS.Q)(this._links) };
    }
    getSpanJSON() {
      return { name: this._name ?? "", span_id: this._spanId, trace_id: this._traceId, parent_span_id: this._parentSpanId, start_timestamp: this._startTime, end_timestamp: this._endTime, is_segment: (0, eS.Z)(this), status: (0, eS.X)(this._status), attributes: (0, eS.t)(this._attributes, this._status), links: (0, eS.D)(this._links) };
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    addEvent(e10, t10, n10) {
      if (this._frozen) return this;
      g.f && v.h.log("[Tracing] Adding an event to span:", e10);
      let r10 = eX(t10) ? t10 : n10 || void 0, a2 = eX(t10) ? {} : t10 || {}, i2 = { name: e10, time: eG(this, r10), attributes: a2 };
      return this._events.push(i2), this;
    }
    isStandaloneSpan() {
      return !!this._isStandaloneSpan;
    }
    _getEndTimeFromDuration() {
      let e10 = (0, Z.y)();
      return null == this._startPerformanceNow || null == e10 ? (0, Z.R)() : this._startTime + (e10 - this._startPerformanceNow) / 1e3;
    }
    _onSpanEnded() {
      let e10 = (0, h.l)();
      if (e10?.emit("spanEnd", this), this._isStandaloneSpan) return e10 ? this._sampled ? void (function(e11, t11) {
        let { beforeSendSpan: n11, traceLifecycle: r11 } = t11.getOptions();
        if ("static" === r11 && (0, eq.s)(n11)) {
          let r12 = (0, ew.$)(e11, t11, n11), a3 = (0, ek.O)(e11);
          t11.sendEnvelope(eN([r12], a3, t11));
          return;
        }
        let { _segmentSpan: a2, ...i2 } = (0, ew.E)(e11, t11), l2 = (0, ek.O)(a2);
        t11.sendEnvelope(eN([i2], l2, t11));
      })(this, e10) : void (g.f && v.h.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled.")) : void 0;
      e10?.emit("afterSpanEnd", this);
      let t10 = (0, eS.e)(this);
      if (t10 !== this) {
        let e11 = eW();
        if (e11) {
          let n11 = (0, eV.C)(this).scope || (0, h.d)();
          e11.onChildSpanEnded(this, t10, (e12) => this._convertSpanToTransaction(e12), n11);
        }
        return;
      }
      if (e10 && A(e10)) return void e10.emit("afterSegmentSpanEnd", this);
      let n10 = (0, eV.C)(this).scope || (0, h.d)(), r10 = eW();
      if (r10) r10.onSegmentSpanEnded((e11) => this._convertSpanToTransaction(e11), n10);
      else {
        let e11 = this._convertSpanToTransaction();
        e11 && n10.captureEvent(e11);
      }
    }
    _convertSpanToTransaction(e10 = {}) {
      if (!eK((0, eS.U)(this))) return;
      this._name || (g.f && v.h.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
      let { scope: t10, isolationScope: n10 } = (0, eV.C)(this), r10 = t10?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
      if (true !== this._sampled) return;
      e10.onSpanCaptured?.(this);
      let a2 = [], i2 = 0;
      for (let t11 of (0, eS.C)(this)) {
        var l2;
        if (t11 === this || (l2 = t11) instanceof eQ && l2.isStandaloneSpan() || e10.isSpanAlreadyCaptured?.(t11)) continue;
        let n11 = (0, eS.U)(t11);
        if (!eK(n11)) {
          !e10.onSpanCaptured && i2++;
          continue;
        }
        e10.onSpanCaptured?.(t11), a2.push(n11);
      }
      let o2 = t10?.getClient() || (0, h.l)();
      i2 && o2?.recordDroppedEvent("invalid", "span", i2), a2.length > 1e3 && o2?.recordDroppedEvent("buffer_overflow", "span", a2.length - 1e3);
      let s2 = this._attributes[eg.HW];
      delete this._attributes[eM.j];
      let u2 = false;
      a2.forEach((e11) => {
        delete e11.data[eM.j], e11.op?.startsWith("gen_ai.") && (u2 = true);
      });
      let c2 = { contexts: { trace: (0, eS.K)(this) }, spans: a2.length > 1e3 ? a2.sort((e11, t11) => e11.start_timestamp - t11.start_timestamp).slice(0, 1e3) : a2, start_timestamp: this._startTime, timestamp: this._endTime, transaction: this._name, type: "transaction", sdkProcessingMetadata: { capturedSpanScope: t10, capturedSpanIsolationScope: n10, dynamicSamplingContext: (0, ek.O)(this), hasGenAiSpans: u2 }, request: r10, ...s2 && { transaction_info: { source: s2 } } }, f2 = eH(this._events);
      return f2 && Object.keys(f2).length && (g.f && v.h.log("[Measurements] Adding measurements to transaction event", JSON.stringify(f2, void 0, 2)), c2.measurements = f2), c2;
    }
  }
  function eG(e10, t10) {
    return (0, eV.I)(e10) ? (0, eS.J)(t10) : (0, eS.k)(t10);
  }
  function eX(e10) {
    return e10 && "number" == typeof e10 || e10 instanceof Date || Array.isArray(e10);
  }
  function eK(e10) {
    return !!e10.start_timestamp && !!e10.timestamp && !!e10.span_id && !!e10.trace_id;
  }
  var eY = e.i(442044), eJ = e.i(73565);
  function eZ(e10) {
    let t10 = (function(e11) {
      let t11 = { isStandalone: e11.experimental?.standalone, ...e11 };
      if (e11.op && (t11.attributes = { [eg.PV]: e11.op, ...e11.attributes }), e11.startTime) {
        let n11 = { ...t11 };
        return n11.startTimestamp = (0, eS.k)(e11.startTime), delete n11.startTime, n11;
      }
      return t11;
    })(e10), { forceTransaction: n10, parentSpan: r10, scope: a2 } = e10;
    return (a2 ? (e11) => (0, h.h)(a2, e11) : void 0 !== r10 ? (e11) => e0(r10, e11) : (e11) => e11())(() => {
      var i2, l2;
      let o2, s2 = (0, h.d)(), u2 = (function(e11, t11) {
        if (t11) return t11;
        if (null === t11) return;
        let n11 = (0, eS.j)(e11);
        if (!n11) return;
        let r11 = (0, h.l)();
        return (r11 ? r11.getOptions() : {}).parentSpanIsAlwaysRootSpan ? (0, eS.e)(n11) : n11;
      })(a2 ?? s2, r10), c2 = (0, h.l)();
      return e10.onlyIfParent && !u2 ? (i2 = s2, l2 = c2, l2?.recordDroppedEvent("no_parent_span", "span"), o2 = new eU.f({ dropReason: "no_parent_span", traceId: i2.getPropagationContext().traceId }), (0, eV.q)(o2, i2, (0, h.V)()), o2) : (function({ parentSpan: e11, spanArguments: t11, forceTransaction: n11, scope: r11 }) {
        var a3, i3;
        let l3, o3, s3 = (0, h.V)(), u3 = { scope: r11, parentSpan: e11 };
        (0, h.l)()?.emit("prepareSpanScope", u3);
        let { scope: c3, parentSpan: f2 } = u3;
        if (!(0, ev.f)()) {
          let e12 = c3.getPropagationContext(), t12 = f2 ? f2.spanContext().traceId : e12.traceId, r12 = new eU.f({ traceId: t12 });
          return f2 && !n11 && (0, eS.P)(f2, r12), (0, eV.q)(r12, c3, s3), r12;
        }
        let d2 = (0, h.l)();
        if (a3 = d2, i3 = t11, l3 = a3?.getOptions().ignoreSpans, a3 && A(a3) && l3?.length && eb({ description: i3.name || "", op: i3.attributes?.[eg.PV] || i3.op, attributes: i3.attributes }, l3)) {
          e1(c3) || d2?.recordDroppedEvent("ignored", "span");
          let e12 = new eU.f({ dropReason: "ignored", traceId: f2?.spanContext().traceId ?? c3.getPropagationContext().traceId });
          return f2 && !n11 && (0, eS.P)(f2, e12), (0, eV.q)(e12, c3, s3), e12;
        }
        if (f2 && !n11) o3 = (function(e12, t12, n12, r12) {
          let { spanId: a4, traceId: i4 } = e12.spanContext(), l4 = e1(t12), o4 = !l4 && (0, eS.S)(e12), s4 = o4 ? new eQ({ ...n12, parentSpanId: a4, traceId: i4, sampled: o4 }) : new eU.f({ traceId: i4 });
          (0, eS.P)(e12, s4), (0, eV.q)(s4, t12, r12);
          let u4 = (0, h.l)();
          return u4 && ((0, eU.p)(s4) && ((0, eU.p)(e12) && e12.dropReason ? (s4.dropReason = e12.dropReason, u4.recordDroppedEvent(e12.dropReason, "span")) : l4 || (s4.dropReason = "sample_rate", u4.recordDroppedEvent("sample_rate", "span"))), u4.emit("spanStart", s4)), s4;
        })(f2, c3, t11, s3), (0, eS.P)(f2, o3);
        else if (f2) {
          let e12 = (0, ek.O)(f2), { traceId: n12, spanId: r12 } = f2.spanContext(), a4 = (0, eS.S)(f2);
          o3 = e3({ traceId: n12, parentSpanId: r12, ...t11 }, c3, s3, a4), (0, ek.m)(o3, e12);
        } else {
          let { traceId: e12, dsc: n12, parentSpanId: r12, sampled: a4, sampleRand: i4 } = c3.getPropagationContext();
          if (o3 = e3({ traceId: e12, parentSpanId: r12, ...t11 }, c3, s3, a4), n12) {
            let e13 = 0 === Object.keys(n12).length && void 0 !== i4 ? { sample_rand: i4.toString() } : n12;
            (0, ek.m)(o3, e13);
          }
        }
        return !(function(e12) {
          if (!g.f) return;
          let { description: t12 = "< unknown name >", op: n12 = "< unknown op >", parent_span_id: r12 } = (0, eS.U)(e12), { spanId: a4 } = e12.spanContext(), i4 = (0, eS.S)(e12), l4 = (0, eS.e)(e12), o4 = l4 === e12, s4 = `[Tracing] Starting ${i4 ? "sampled" : "unsampled"} ${o4 ? "root " : ""}span`, u4 = [`op: ${n12}`, `name: ${t12}`, `ID: ${a4}`];
          if (r12 && u4.push(`parent ID: ${r12}`), !o4) {
            let { op: e13, description: t13 } = (0, eS.U)(l4);
            u4.push(`root ID: ${l4.spanContext().spanId}`), e13 && u4.push(`root op: ${e13}`), t13 && u4.push(`root description: ${t13}`);
          }
          v.h.log(`${s4}
  ${u4.join("\n  ")}`);
        })(o3), o3;
      })({ parentSpan: u2, spanArguments: t10, forceTransaction: n10, scope: s2 });
    });
  }
  function e0(e10, t10) {
    let n10 = e2();
    return n10.withActiveSpan ? n10.withActiveSpan(e10, t10) : (0, h.h)((n11) => ((0, e_._)(n11, e10 || void 0), t10(n11)));
  }
  function e1(e10 = (0, h.d)()) {
    let t10 = e2();
    return t10.isTracingSuppressed ? t10.isTracingSuppressed(e10) : true === e10.getScopeData().sdkProcessingMetadata[eJ.f];
  }
  function e2() {
    let e10 = (0, eD.t)();
    return (0, eI.f)(e10);
  }
  function e3(e10, t10, n10, r10) {
    let a2 = (0, h.l)(), i2 = a2?.getOptions() || {}, { name: l2 = "" } = e10, o2 = { spanAttributes: { ...e10.attributes }, spanName: l2, parentSampled: r10 };
    a2?.emit("beforeSampling", o2, { decision: false });
    let s2 = o2.parentSampled ?? r10, u2 = o2.spanAttributes, c2 = t10.getPropagationContext(), f2 = e1(t10), [d2, p2, m2, y2] = f2 ? [false] : (function(e11, t11, n11) {
      if (!(0, ev.f)(e11)) return [false];
      let r11 = (function(e12, t12) {
        let { tracesSampler: n12, tracesSampleRate: r12 } = e12;
        if ("function" == typeof n12) {
          let e13 = (0, es.E)(g.f ? "The `tracesSampler` callback threw an error, falling back to the parent sampling decision or `tracesSampleRate`:" : "", () => [n12({ ...t12, inheritOrSampleWith: (e14) => "number" == typeof t12.parentSampleRate ? t12.parentSampleRate : "boolean" == typeof t12.parentSampled ? Number(t12.parentSampled) : e14 }), true], () => void 0);
          if (e13) return e13;
        }
        return void 0 !== t12.parentSampled ? [t12.parentSampled] : void 0 !== r12 ? [r12, true] : void 0;
      })(e11, t11);
      if (!r11) return [false, void 0, void 0, "callback_error"];
      let [a3, i3] = r11, l3 = (0, eF.f)(a3);
      if (void 0 === l3) return g.f && v.h.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(a3)} of type ${JSON.stringify(typeof a3)}.`), [false];
      if (!l3) return g.f && v.h.log(`[Tracing] Discarding transaction because ${"function" == typeof e11.tracesSampler ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [false, l3, i3];
      let o3 = n11 < l3;
      return !o3 && g.f && v.h.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(a3)})`), [o3, l3, i3];
    })(i2, { name: l2, parentSampled: s2, attributes: u2, normalizedRequest: n10.getScopeData().sdkProcessingMetadata.normalizedRequest, parentSampleRate: (0, eF.f)(c2.dsc?.sample_rate) }, c2.sampleRand), b2 = new eQ({ ...e10, attributes: { [eg.HW]: "custom", [eM.s]: void 0 !== p2 && m2 ? p2 : void 0, ...u2 }, sampled: d2 });
    if (!d2 && a2 && !f2) {
      g.f && v.h.log("[Tracing] Discarding root span because its trace was not chosen to be sampled.");
      let t11 = y2 || "sample_rate";
      A(a2) || e10.isStandalone || a2.recordDroppedEvent(t11, "transaction"), a2.recordDroppedEvent(t11, "span");
    }
    return (0, eV.q)(b2, t10, n10), a2 && a2.emit("spanStart", b2), b2;
  }
  function e4(e10) {
    return (0, eU.p)(e10) && "ignored" === e10.dropReason;
  }
  let e8 = /* @__PURE__ */ new WeakSet();
  function e6(e10 = (0, h.l)()) {
    !(!e10 || e8.has(e10)) && A(e10) && (e8.add(e10), e10.addIntegration(((e11 = {}) => {
      let t10 = e11.flushOnSegmentEnd ?? true;
      return { name: eL, setup(e12) {
        if (!A(e12)) {
          g.f && v.h.log(`[${eL}] \`traceLifecycle\` is "static", skipping setup.`);
          return;
        }
        let n10 = new eO(e12);
        e12.on("afterSpanEnd", (t11) => {
          (0, eS.S)(t11) && n10.add((0, ew.E)(t11, e12));
        }), e12.on("flushTraceSpans", (e13) => {
          n10.flush(e13);
        }), t10 && e12.on("afterSegmentSpanEnd", (e13) => {
          let t11 = e13.spanContext().traceId;
          (0, eE.f)(setTimeout(() => {
            n10.flush(t11);
          }, 500));
        });
      } };
    })()));
  }
  function e5(e10) {
    return e6(), eZ(e10);
  }
  let e9 = { idleTimeout: 1e3, finalTimeout: 3e4, childSpanTimeout: 15e3 }, e7 = null;
  function te(e10) {
    let t10 = "error";
    (0, S.X)(t10, e10), (0, S.p)(t10, tt);
  }
  function tt() {
    e7 = _.f.onerror, _.f.onerror = function(e10, t10, n10, r10, a2) {
      return (0, S.G)("error", { column: r10, error: a2, line: n10, msg: e10, url: t10 }), !!e7 && e7.apply(this, arguments);
    }, _.f.onerror.__SENTRY_INSTRUMENTED__ = true;
  }
  let tn = null;
  function tr(e10) {
    let t10 = "unhandledrejection";
    (0, S.X)(t10, e10), (0, S.p)(t10, ta);
  }
  function ta() {
    tn = _.f.onunhandledrejection, _.f.onunhandledrejection = function(e10) {
      return (0, S.G)("unhandledrejection", e10), !tn || tn.apply(this, arguments);
    }, _.f.onunhandledrejection.__SENTRY_INSTRUMENTED__ = true;
  }
  let ti = false;
  var tl = e.i(624598);
  let to = /Googlebot|Google-InspectionTool|Storebot-Google|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Facebot|facebookexternalhit|LinkedInBot|Twitterbot|Applebot/i;
  function ts() {
    let e10 = tl.f.navigator;
    return !!e10?.userAgent && to.test(e10.userAgent);
  }
  var tu = e.i(872336), tc = e.i(226029), tf = e.i(184165);
  function td(e10) {
    return "number" == typeof e10 && isFinite(e10);
  }
  function tp(e10, t10, n10, { ...r10 }) {
    let a2 = (0, eS.U)(e10).start_timestamp;
    return a2 && a2 > t10 && "function" == typeof e10.updateStartTime && e10.updateStartTime(t10), e0(e10, () => {
      let e11 = e5({ startTime: t10, ...r10 });
      return e11 && e11.end(n10), e11;
    });
  }
  function th() {
    return tl.f.addEventListener && tl.f.performance;
  }
  function tm(e10) {
    return e10 / 1e3;
  }
  function tg(e10) {
    try {
      return PerformanceObserver.supportedEntryTypes.includes(e10);
    } catch {
      return false;
    }
  }
  function tv(e10) {
    let t10 = {};
    if (void 0 != e10.nextHopProtocol) {
      let { name: n11, version: r10 } = (function(e11) {
        let t11 = "unknown", n12 = "unknown", r11 = "";
        for (let a2 of e11) {
          if ("/" === a2) {
            [t11, n12] = e11.split("/");
            break;
          }
          if (!isNaN(Number(a2))) {
            t11 = "h" === r11 ? "http" : r11, n12 = e11.split(r11)[1];
            break;
          }
          r11 += a2;
        }
        return r11 === e11 && (t11 = r11), { name: t11, version: n12 };
      })(e10.nextHopProtocol);
      t10[eg.Pt] = r10, t10[eg.xH] = n11;
    }
    if (void 0 === (0, tc.f)(e10.startTime)) return t10;
    let n10 = (t11) => t11 ? (0, tc.f)(t11, e10.startTime) : t11;
    return Object.fromEntries(Object.entries({ ...t10, [eg.fh]: n10(e10.redirectStart), [eg.Hd]: n10(e10.redirectEnd), [eg.PD]: n10(e10.workerStart), [eg.AS]: n10(e10.fetchStart), [eg.HQ]: n10(e10.domainLookupStart), [eg.t_]: n10(e10.domainLookupEnd), [eg.sW]: n10(e10.connectStart), [eg.MH]: n10(e10.secureConnectionStart), [eg.sp]: n10(e10.connectEnd), [eg.yC]: n10(e10.requestStart), [eg.LG]: n10(e10.responseStart), [eg.ut]: n10(e10.responseEnd), [eg.ME]: null != e10.responseStart ? tm(e10.responseStart) : void 0 }).filter(([, e11]) => null != e11));
  }
  let ty = 0;
  function tb(e10, t10) {
    return (0, tc.f)(t10, e10.startTime);
  }
  let t_ = { secureConnection: $, fetch: j, domainLookup: U, unloadEvent: I, redirect: D, connect: F, domContentLoadedEvent: M, loadEvent: z };
  function tS(e10, t10, n10, r10) {
    var a2;
    let i2 = t10["secureConnection" === (a2 = n10) ? "connectEnd" : "fetch" === a2 ? "domainLookupStart" : `${a2}End`], l2 = t10[`${n10}Start`];
    if (!l2 || !i2) return;
    let o2 = t_[n10], s2 = (0, J.H)(t10.name);
    tp(e10, tb(t10, l2), tb(t10, i2), { name: r10 ? K[o2] : s2, attributes: { [eg.PV]: o2, [eg.Bx]: "auto.ui.browser.metrics", [eg.pK]: s2, ..."redirect" === n10 && null != t10.redirectCount ? { "http.redirect_count": t10.redirectCount } : {} } });
  }
  let tw = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
  var tE = e.i(200928);
  let tk = [], tT = /* @__PURE__ */ new Map(), tx = "<unknown>", tP = /* @__PURE__ */ new Map(), tC = { click: "click", pointerdown: "click", pointerup: "click", mousedown: "click", mouseup: "click", touchstart: "click", touchend: "click", mouseover: "hover", mouseout: "hover", mouseenter: "hover", mouseleave: "hover", pointerover: "hover", pointerout: "hover", pointerenter: "hover", pointerleave: "hover", dragstart: "drag", dragend: "drag", drag: "drag", dragenter: "drag", dragleave: "drag", dragover: "drag", drop: "drag", keydown: "press", keyup: "press", keypress: "press", input: "press" }, tN = new eo(5), tR = new eo(5), tA = false;
  function tO(e10, t10) {
    return 5 >= Math.abs(e10 - t10);
  }
  function tL() {
    try {
      return PerformanceObserver.supportedEntryTypes.includes("soft-navigation") && "function" == typeof tl.f.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint;
    } catch {
      return false;
    }
  }
  function tI(e10) {
    return null != e10 && e10 > 0 && e10 <= 6e4;
  }
  function tD(e10, t10, n10) {
    tl.f.document && tl.f.addEventListener(e10, t10, n10);
  }
  function tM(e10, t10, n10) {
    tl.f.document && tl.f.removeEventListener(e10, t10, n10);
  }
  let tz = (e10 = true) => {
    let t10 = tl.f.performance?.getEntriesByType?.("navigation")[0];
    if (!e10 || t10 && t10.responseStart > 0 && t10.responseStart < performance.now()) return t10;
  }, tF = () => {
    let e10 = tz();
    return e10?.activationStart ?? 0;
  }, t$ = -1, tj = /* @__PURE__ */ new Set(), tU = (e10) => {
    if (tl.f.document?.visibilityState === "hidden" && t$ > -1) {
      if ("visibilitychange" === e10.type) for (let e11 of tj) e11();
      isFinite(t$) || (t$ = "visibilitychange" === e10.type ? e10.timeStamp : 0, tM("prerenderingchange", tU, true));
    }
  }, tB = {};
  function tH() {
    a = void 0, i = void 0, l = void 0, tB = {};
  }
  function tW(e10, t10 = 5) {
    if (!_.f.HTMLElement) return null;
    let n10 = e10;
    for (let e11 = 0; e11 < t10 && n10; e11++) {
      if (n10 instanceof HTMLElement) {
        if (n10.dataset.sentryComponent) return n10.dataset.sentryComponent;
        if (n10.dataset.sentryElement) return n10.dataset.sentryElement;
      }
      n10 = n10.parentNode;
    }
    return null;
  }
  function tq(e10) {
    let t10, n10, { name: r10, op: a2, origin: i2, metricName: l2, value: o2, attributes: s2, parentSpan: u2, startTime: c2, endTime: f2, standalone: d2, softNavigationId: p2, navigationType: m2 } = e10, g2 = u2 && (0, eS.e)(u2), v2 = g2 ? (0, eS.l)(g2).name : (0, h.d)().getScopeData().transactionName, y2 = { [eg.Bx]: i2, [eg.PV]: a2, [eg.Qo]: 0, [`browser.web_vital.${l2}.value`]: o2, [eg.jg]: v2, [eg.FX]: v2, [eg.xs]: tl.f.navigator?.userAgent, ...s2 };
    u2 && "pageload" === (0, eS.l)(u2).attributes[eg.PV] && (y2[eg.pG] = u2.spanContext().spanId), null != p2 && (y2[eg.sq] = p2), m2 && (y2[eg.aM] = m2), d2 && Object.assign(y2, (t10 = (0, h.l)()?.getIntegrationByName("Replay"), (n10 = t10?.getReplayId(true)) ? { [eg.PM]: n10, "sentry._internal.replay_is_buffering": "buffer" === t10.getRecordingMode() || void 0 } : {}));
    let b2 = e5({ name: r10, attributes: y2, startTime: c2, parentSpan: u2, experimental: d2 ? { standalone: true } : void 0 });
    b2 && b2.end(f2 ?? c2);
  }
  function tV(e10, t10) {
    let n10, r10 = false;
    function a2() {
      !r10 && n10 && t10(n10), r10 = true;
    }
    tD("visibilitychange", (e11) => {
      tl.f.document?.visibilityState === "hidden" && (() => {
        a2();
      })();
    }, { capture: true });
    let i2 = e10.on("beforeStartNavigationSpan", (e11, t11) => {
      t11?.isRedirect || (a2(), i2(), l2());
    }), l2 = e10.on("afterStartPageLoadSpan", (e11) => {
      n10 = e11, l2();
    });
  }
  let tQ = { click: "ui.interaction.click", hover: "ui.interaction.hover", drag: "ui.interaction.drag", press: "ui.interaction.press" }, tG = { click: "Click", hover: "Hover", drag: "Drag", press: "Key press" };
  function tX(e10, t10, n10) {
    let r10, a2;
    e10.on("afterStartPageLoadSpan", (e11) => {
      r10 = e11;
    }), e10.on("spanStart", (e11) => {
      let t11 = (0, eS.l)(e11).attributes;
      t11?.[eg.PV] === L && "back-forward-cache" === t11[eg.aM] && (a2 = e11);
    }), t10(({ metric: e11 }) => {
      let t11 = (function(e12) {
        if ("soft-navigation" !== e12.navigationType) return;
        let t12 = tR.get(e12.navigationId);
        return t12 || (null != e12.navigationInteractionId ? tN.get(e12.navigationInteractionId) : void 0);
      })(e11);
      "soft-navigation" === e11.navigationType ? t11 ? n10(e11, t11, e11.navigationId) : ec.f && v.h.log(`[SoftNav] Dropping ${e11.name} for uncorrelated soft navigation ${e11.navigationId}`) : "back-forward-cache" === e11.navigationType ? n10(e11, a2, void 0) : n10(e11, r10, void 0);
    });
  }
  function tK(e10, t10, n10, r10, a2, i2) {
    if (!tI(e10)) return;
    ec.f && v.h.log(`Sending LCP span (${e10})`);
    let l2 = i2 || 0, o2 = (0, tc.f)(l2) ?? tm(l2), s2 = t10 ? (0, tc.f)(t10.startTime, l2) ?? tm(t10.startTime) : o2 + tm(e10), u2 = t10 ? (0, tE.f)(t10.element) : void 0, c2 = t10?.element ? tW(t10.element) : null, f2 = (0, h.l)(), d2 = f2 && A(f2) ? c2 || G : u2 ?? G, p2 = {};
    u2 && (p2[eg.C4] = u2), c2 && (p2[eg.jP] = c2), t10?.id && (p2[eg.bF] = t10.id), t10?.url && (p2[eg.jr] = (0, J.H)(t10.url, f2)), t10?.loadTime != null && (p2[eg.NP] = t10.loadTime), t10?.renderTime != null && (p2[eg.AR] = t10.renderTime), t10?.size != null && (p2[eg.FP] = t10.size), tq({ name: d2, op: "ui.webvital.lcp", origin: "auto.ui.browser.lcp", metricName: "lcp", value: e10, attributes: p2, parentSpan: n10, startTime: o2, endTime: s2, softNavigationId: r10, navigationType: a2 });
  }
  function tY(e10, t10, n10, r10, a2, i2) {
    ec.f && v.h.log(`Sending CLS span (${e10})`);
    let l2 = t10?.startTime ?? i2 ?? 0, o2 = (0, tc.f)(l2) ?? (0, Z.R)(), s2 = t10?.sources[0]?.node, u2 = t10 ? (0, tE.f)(s2) : void 0, c2 = s2 ? tW(s2) : null, f2 = (0, h.l)(), d2 = f2 && A(f2) ? c2 || X : u2 ?? X, p2 = {};
    c2 && (p2[eg.jP] = c2), t10?.sources && t10.sources.forEach((e11, t11) => {
      p2[`browser.web_vital.cls.source.${t11 + 1}`] = (0, tE.f)(e11.node);
    }), tq({ name: d2, op: "ui.webvital.cls", origin: "auto.ui.browser.cls", metricName: "cls", value: e10, attributes: p2, parentSpan: n10, startTime: o2, softNavigationId: r10, navigationType: a2 });
  }
  function tJ(e10) {
    return null != e10.value && 60 >= tm(e10.value);
  }
  function tZ(e10) {
    return e10.entries.find((t10) => t10.duration === e10.value && tC[t10.name]);
  }
  function t0(e10, t10, n10 = false, r10, a2, i2) {
    var l2;
    ec.f && v.h.log(`Sending INP span (${e10})`);
    let o2 = (0, tc.f)(t10?.startTime ?? i2?.navigationStartTime ?? 0);
    if (!o2) return;
    let s2 = tm(e10), u2 = t10 && tC[t10.name], c2 = u2 || "click", f2 = t10 && (null != (l2 = t10.interactionId) ? tT.get(l2) : void 0), d2 = (0, eS.j)(), p2 = d2 ? (0, eS.e)(d2) : void 0, m2 = r10 || f2?.span || p2, g2 = f2?.elementName || (t10 ? (0, tE.f)(t10.target) : void 0), y2 = t10?.target ? tW(t10.target) : null, b2 = (0, h.l)(), _2 = !!b2 && A(b2), S2 = tG[c2], w2 = _2 ? y2 || S2 : g2 ?? "Interaction to next paint", E2 = { [eg.Qo]: t10?.duration ?? e10 };
    g2 && g2 !== tx && (E2[eg.MT] = g2), u2 && (E2[eg.EG] = u2), y2 && (E2[eg.jP] = y2), tq({ name: w2, op: tQ[c2], origin: "auto.ui.browser.inp", metricName: "inp", value: e10, attributes: E2, startTime: o2, endTime: o2 + s2, navigationType: i2?.navigationType, parentSpan: m2, standalone: n10, softNavigationId: a2 });
  }
  let t1 = "WebVitals", t2 = "sentry_previous_trace";
  function t3(e10) {
    return 1 === e10.traceFlags;
  }
  var t4 = e.i(353231);
  function t8(e10) {
    let t10 = "fetch", n10 = (0, S.X)(t10, e10);
    return (0, S.p)(t10, () => void ((!(0, eP.f)() || (0, t4.T)()) && (0, y.Q)(_.f, "fetch", function(e11) {
      return new Proxy(e11, { apply(e12, t11, n11) {
        let r10 = Error(), { method: a2, url: i2 } = (function(e13) {
          if (0 === e13.length) return { method: "GET", url: "" };
          if (2 === e13.length) {
            let [t13, n12] = e13;
            return { url: t5(t13), method: t6(n12, "method") ? String(n12.method).toUpperCase() : (0, Y.G)(t13) && t6(t13, "method") ? String(t13.method).toUpperCase() : "GET" };
          }
          let t12 = e13[0];
          return { url: t5(t12), method: t6(t12, "method") ? String(t12.method).toUpperCase() : "GET" };
        })(n11), l2 = { args: n11, fetchData: { method: a2, url: i2 }, startTimestamp: 1e3 * (0, Z.R)(), virtualError: r10, headers: (function(e13) {
          let [t12, n12] = e13;
          try {
            if ("object" == typeof n12 && null !== n12 && "headers" in n12 && n12.headers) return new Headers(n12.headers);
            if ((0, Y.G)(t12)) return new Headers(t12.headers);
          } catch {
          }
        })(n11) };
        return (0, S.G)("fetch", { ...l2 }), Reflect.apply(e12, _.f, n11).then(async (e13) => ((0, S.G)("fetch", { ...l2, endTimestamp: 1e3 * (0, Z.R)(), response: e13 }), e13), (e13) => {
          (0, S.G)("fetch", { ...l2, endTimestamp: 1e3 * (0, Z.R)(), error: e13 }), (0, Y.b)(e13) && void 0 === e13.stack && (e13.stack = r10.stack, (0, y.O)(e13, "framesToPop", 1));
          let t12 = (0, h.l)(), n12 = t12?.getOptions().enhanceFetchErrorMessages ?? "always";
          if (false !== n12 && (0, Y.b)(e13) && "TypeError" === e13.name && ("Failed to fetch" === e13.message || "Load failed" === e13.message || "NetworkError when attempting to fetch resource." === e13.message)) try {
            let t13 = new URL(l2.fetchData.url, _.f.location?.href).host;
            t13 && ("always" === n12 ? e13.message = `${e13.message} (${t13})` : (0, y.O)(e13, "__sentry_fetch_url_host__", t13));
          } catch {
          }
          throw e13;
        });
      } });
    }))), n10;
  }
  function t6(e10, t10) {
    return (0, Y.t)(e10) && !!e10[t10];
  }
  function t5(e10) {
    return "string" == typeof e10 ? e10 : e10 ? t6(e10, "url") ? e10.url : e10.toString ? e10.toString() : "" : "";
  }
  function t9(e10 = {}) {
    let t10 = e10.client || (0, h.l)();
    if (!(0, m.B)() || !t10) return {};
    let n10 = (0, eD.t)(), r10 = (0, eI.f)(n10);
    if (r10.getTraceData) return r10.getTraceData(e10);
    let a2 = e10.scope || (0, h.d)(), i2 = e10.span || (0, eS.j)(), l2 = (0, eU.p)(i2) && !(0, ev.f)(t10.getOptions());
    if (!i2 && (0, h.K)()) return {};
    let o2 = i2 && !l2 ? (0, eS.N)(i2) : (function(e11) {
      let { traceId: t11, sampled: n11, propagationSpanId: r11 } = e11.getPropagationContext();
      return (0, ej.J)(t11, r11, n11);
    })(a2), s2 = i2 ? (0, ek.O)(i2) : (0, ek.H)(t10, a2), u2 = (0, ez.N)(s2);
    if (!ej.v.test(o2)) return v.h.warn("Invalid sentry-trace data. Cannot generate trace data"), {};
    let c2 = { "sentry-trace": o2, baggage: u2 };
    return e10.propagateTraceparent && (c2.traceparent = i2 && !l2 ? (0, eS.o)(i2) : (function(e11) {
      let { traceId: t11, sampled: n11, propagationSpanId: r11 } = e11.getPropagationContext();
      return (0, ej.z)(t11, r11, n11);
    })(a2)), c2;
  }
  function t7(e10) {
    return "string" == typeof e10 && e10.split(",").some((e11) => e11.trim().startsWith(ez.p));
  }
  function ne(e10, t10, n10, r10, a2, i2) {
    let l2 = { [eg.pK]: (0, J.H)((0, eu.i)(e10), a2), type: "fetch", [eg.bH]: n10, [eg.Bx]: r10, [eg.PV]: W, [eg.G1]: i2 };
    return t10 && ((0, eu.x)(t10) || (l2[eg.pK] = (0, J.H)((0, eu.i)(t10.href), a2), l2[eg.sk] = t10.hostname, l2[eg.y1] = t10.port ? Number(t10.port) : void 0), l2[eg.KO] = (0, J.L)((0, eu.Z)(t10.search), a2), l2[eg.Ox] = (0, eu.I)(t10.hash)), l2;
  }
  let nt = /* @__PURE__ */ new WeakMap();
  function nn(e10, t10, n10 = false) {
    let r10 = e10.toLowerCase();
    for (let a2 of t10) if ((0, Y.Z)(a2)) {
      let e11 = a2.toLowerCase();
      if (n10 ? r10 === e11 : r10.includes(e11)) return true;
    } else if ((0, Y.C)(a2) && (function(e11) {
      let t11 = `${e11.flags.replace(/[gy]/g, "")}${e11.ignoreCase ? "" : "i"}`;
      if (t11 === e11.flags) return e11;
      let n11 = nt.get(e11);
      if (n11) return n11;
      let r11 = new RegExp(e11.source, t11);
      return nt.set(e11, r11), r11;
    })(a2).test(e10)) return true;
    return false;
  }
  var nr = e.i(372386), na = e.i(814193);
  function ni(e10) {
    try {
      return new URL(e10, et.location?.href).href;
    } catch {
      return;
    }
  }
  function nl(e10) {
    try {
      return new Headers(e10);
    } catch {
      return;
    }
  }
  let no = { traceFetch: true, traceXHR: true, enableHTTPTimings: true };
  function ns(e10, t10) {
    let n10 = (0, eS.l)(e10).attributes[eg.pK];
    if (!n10 || "string" != typeof n10) return;
    let r10 = () => void setTimeout(a2);
    if (A(t10)) {
      let t11 = e10.end.bind(e10);
      e10.end = (e11) => {
        let n11 = e11 ?? (0, Z.R)(), i2 = false, l2 = () => {
          i2 || (i2 = true, setTimeout(a2), t11(n11), clearTimeout(o2));
        };
        r10 = l2;
        let o2 = setTimeout(l2, 300);
      };
    }
    let a2 = (0, tf.c)("resource", ({ entries: t11 }) => {
      t11.forEach((t12) => {
        "resource" === t12.entryType && "initiatorType" in t12 && "string" == typeof t12.nextHopProtocol && ("fetch" === t12.initiatorType || "xmlhttprequest" === t12.initiatorType) && t12.name.endsWith(n10) && (e10.setAttributes(tv(t12)), r10());
      });
    });
  }
  let nu = { ...e9, instrumentNavigation: true, instrumentBfcacheRestore: true, instrumentPageLoad: true, markBackgroundSpan: true, enableLongTask: true, enableLongAnimationFrame: true, enableInp: true, ignoreResourceSpans: [], detectRedirects: true, linkPreviousTrace: "in-memory", consistentTraceSampling: false, enableReportPageLoaded: false, ...no };
  function nc(e10, t10, n10) {
    let r10 = t10.name === q;
    (0, h.d)().setTransactionName(r10 ? et.location?.pathname : t10.name);
    let a2 = (0, Z.D)(), i2 = { ...t10, startTime: t10.startTime ?? (a2 ? a2 / 1e3 : void 0) };
    e10.emit("startPageLoadSpan", i2, n10);
    let l2 = e10[nh];
    return l2 && e10.emit("afterStartPageLoadSpan", l2), l2;
  }
  function nf(e10, t10, n10) {
    let { url: r10, isRedirect: a2 } = n10 || {};
    e10.emit("beforeStartNavigationSpan", t10, { isRedirect: a2, url: r10 }), e10.emit("startNavigationSpan", t10, { isRedirect: a2, url: r10 });
    let i2 = (0, h.d)(), l2 = t10.name === V;
    return i2.setTransactionName(l2 ? r10 && (0, eu.X)(r10)?.pathname || et.location?.pathname : t10.name), r10 && !a2 && i2.setSDKProcessingMetadata({ normalizedRequest: { ...el(e10), url: (0, J.H)(r10, e10) } }), e10[nh];
  }
  function nd(e10) {
    let t10 = et.document, n10 = t10?.querySelector(`meta[name=${e10}]`);
    return n10?.getAttribute("content") || void 0;
  }
  function np(e10) {
    let t10 = et.performance?.getEntriesByType?.("navigation")[0], n10 = t10?.serverTiming?.find((t11) => t11.name === e10);
    return n10?.description;
  }
  let nh = "_sentry_idleSpan";
  function nm(e10) {
    try {
      return new URL(e10, tl.f.location.origin).toString();
    } catch {
      return e10;
    }
  }
  var ng = e.i(321231);
  let nv = _.f, ny = null, nb = /* @__PURE__ */ new Map(), n_ = /* @__PURE__ */ new Map(), nS = _.f;
  function nw(e10) {
    return e10.length > 1 && e10.endsWith("/") ? e10.slice(0, -1) : e10;
  }
  function nE(e10) {
    if (void 0 === e10) return 2;
    if (!e10.startsWith(":")) return 0;
    let t10 = e10.substring(1);
    return t10.endsWith("*?") ? 4 : t10.endsWith("*") ? 3 : 1;
  }
  function nk(e10, t10) {
    let n10 = e10.split("/").filter(Boolean), r10 = t10.split("/").filter(Boolean), a2 = Math.min(n10.length, r10.length) + 1;
    for (let e11 = 0; e11 < a2; e11++) {
      let t11 = nE(n10[e11]) - nE(r10[e11]);
      if (0 !== t11) return t11;
    }
    return 0;
  }
  function nT(e10) {
    if (nb.has(e10)) return nb.get(e10) ?? null;
    try {
      let t10 = new RegExp(e10);
      return nb.set(e10, t10), t10;
    } catch (t10) {
      return ng.f && v.h.warn("Could not compile regex", { regexString: e10, error: t10 }), null;
    }
  }
  function nx(e10, t10, n10) {
    e10.setAttributes({ [eg.eT]: t10, [eg.pK]: (0, J.H)(nm(n10)) });
  }
  let nP = "router-patch", nC = { current: void 0 }, nN = _.f, nR = _.f, nA = /* @__PURE__ */ new WeakSet();
  function nO(e10, t10, n10) {
    nA.has(t10) || (nA.add(t10), ["back", "forward", "push", "replace"].forEach((r10) => {
      t10?.[r10] && (t10[r10] = new Proxy(t10[r10], { apply(t11, a2, i2) {
        if ("router-patch" !== nP) return t11.apply(a2, i2);
        if ("back" === r10 || "forward" === r10) {
          var l2;
          return l2 = `router.${r10}`, clearTimeout(s), o = { navigationType: l2, startTime: (0, Z.R)() }, s = setTimeout(() => {
            o = void 0;
          }, 1e3), t11.apply(a2, i2);
        }
        let u2 = i2[0], c2 = d.default.env._sentryBasePath ?? nR._sentryBasePath, f2 = c2 && "string" == typeof u2 && u2.startsWith("/") && !u2.startsWith(c2) ? `${c2}${u2}` : u2, p2 = nw((function(e11) {
          try {
            return new URL(e11, "http://example.com/").pathname;
          } catch {
            return "/";
          }
        })(f2)), h2 = ep(p2, e10);
        return n10.current = nf(e10, { name: h2 ?? (A(e10) ? V : p2), attributes: { [eg.PV]: L, [eg.Bx]: "auto.navigation.nextjs.app_router_instrumentation", [eg.HW]: h2 ? "route" : "url", [eg.DP]: `router.${r10}`, [eg.Io]: h2 } }, { url: nm(f2) }), t11.apply(a2, i2);
      } }));
    }));
  }
  var nL = e.i(653541);
  function nI(e10, t10, n10 = [t10], r10 = "npm") {
    let a2 = (e10._metadata = e10._metadata || {}).sdk = e10._metadata.sdk || {};
    a2.name || (a2.name = `sentry.javascript.${t10}`, a2.packages = n10.map((e11) => ({ name: `${r10}:@sentry/${e11}`, version: nL.f })), a2.version = nL.f);
  }
  var nD = e.i(732275);
  let nM = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, /can't redefine non-configurable property "solana"/, /vv\(\)\.getRestrictions is not a function/, /Can't find variable: _AutofillCallbackHandler/, /Object Not Found Matching Id:\d+, MethodName:simulateEvent/, /Java exception was raised during method invocation$/, /Java object is gone$/];
  function nz(e10 = {}, t10 = {}) {
    return { allowUrls: [...e10.allowUrls || [], ...t10.allowUrls || []], denyUrls: [...e10.denyUrls || [], ...t10.denyUrls || []], ignoreErrors: [...e10.ignoreErrors || [], ...t10.ignoreErrors || [], ...e10.disableErrorDefaults ? [] : nM], ignoreTransactions: [...e10.ignoreTransactions || [], ...t10.ignoreTransactions || []] };
  }
  function nF(e10) {
    try {
      let t10 = [...e10.exception?.values ?? []].reverse().find((e11) => e11.mechanism?.parent_id === void 0 && e11.stacktrace?.frames?.length), n10 = t10?.stacktrace?.frames;
      return n10 ? (function(e11 = []) {
        for (let t11 = e11.length - 1; t11 >= 0; t11--) {
          let n11 = e11[t11];
          if (n11 && "<anonymous>" !== n11.filename && "[native code]" !== n11.filename) return n11.filename || null;
        }
        return null;
      })(n10) : null;
    } catch {
      return g.f && v.h.error(`Cannot extract url for event ${(0, N.N)(e10)}`), null;
    }
  }
  let n$ = /* @__PURE__ */ new WeakMap();
  var nj = e.i(460077);
  function nU(e10) {
    return "util" in _.f && "function" == typeof _.f.util.format ? _.f.util.format(...e10) : (0, b.c)(e10, " ");
  }
  var nB = e.i(25366);
  function nH(e10, t10) {
    let n10 = (0, nB.s)(e10), r10 = (0, nB.s)(t10);
    if (!n10 || !r10) return !n10 && !r10;
    if (r10.length !== n10.length) return false;
    for (let e11 = 0; e11 < r10.length; e11++) {
      let t11 = r10[e11], a2 = n10[e11];
      if (t11.filename !== a2.filename || t11.lineno !== a2.lineno || t11.colno !== a2.colno || t11.function !== a2.function) return false;
    }
    return true;
  }
  function nW(e10, t10) {
    let n10 = e10.fingerprint, r10 = t10.fingerprint;
    if (!n10 || !r10) return !n10 && !r10;
    try {
      return n10.join("") === r10.join("");
    } catch {
      return false;
    }
  }
  function nq(e10) {
    return e10.exception?.values?.[0];
  }
  var nV = e.i(878174), nQ = e.i(872028);
  function nG(e10, t10) {
    var n10, r10, a2, i2, l2;
    let o2, s2, u2 = t10 ?? (l2 = e10, nX().get(l2)) ?? [];
    if (0 === u2.length) return;
    let c2 = e10.getOptions(), f2 = (n10 = c2._metadata, r10 = c2.tunnel, a2 = e10.getDsn(), i2 = e10.getDataCollectionOptions().userInfo, o2 = {}, n10?.sdk && (o2.sdk = { name: n10.sdk.name, version: n10.sdk.version }), r10 && a2 && (o2.dsn = (0, eT._)(a2)), (0, ex.H)(o2, [(s2 = i2 ? "auto" : "never", [{ type: "log", item_count: u2.length, content_type: "application/vnd.sentry.items.log+json" }, { version: 2, ...(0, eP.f)() && { ingest_settings: { infer_ip: s2, infer_user_agent: s2 } }, items: u2 }])]));
    nX().set(e10, []), e10.emit("flushLogs"), e10.sendEnvelope(f2);
  }
  function nX() {
    return (0, eD.u)("clientToLogBufferMap", () => /* @__PURE__ */ new WeakMap());
  }
  function nK(e10, t10) {
    var n10, r10, a2, i2, l2;
    let o2, s2, u2 = t10 ?? (l2 = e10, nY().get(l2)) ?? [];
    if (0 === u2.length) return;
    let c2 = e10.getOptions(), f2 = (n10 = c2._metadata, r10 = c2.tunnel, a2 = e10.getDsn(), i2 = e10.getDataCollectionOptions().userInfo, o2 = {}, n10?.sdk && (o2.sdk = { name: n10.sdk.name, version: n10.sdk.version }), r10 && a2 && (o2.dsn = (0, eT._)(a2)), (0, ex.H)(o2, [(s2 = i2 ? "auto" : "never", [{ type: "trace_metric", item_count: u2.length, content_type: "application/vnd.sentry.items.trace-metric+json" }, { version: 2, ...(0, eP.f)() && { ingest_settings: { infer_ip: s2, infer_user_agent: s2 } }, items: u2 }])]));
    nY().set(e10, []), e10.emit("flushMetrics"), e10.sendEnvelope(f2);
  }
  function nY() {
    return (0, eD.u)("clientToMetricBufferMap", () => /* @__PURE__ */ new WeakMap());
  }
  e.i(272536);
  var nJ = e.i(817433), nZ = e.i(619556), n0 = e.i(980323);
  let n1 = /* @__PURE__ */ Symbol.for("SentryBufferFullError");
  function n2(e10 = 100) {
    let t10 = /* @__PURE__ */ new Set();
    return { get $() {
      return Array.from(t10);
    }, add: function(n10) {
      if (!(t10.size < e10)) return (0, n0.K)(n1);
      let r10 = n10();
      return t10.add(r10), r10.then(() => {
        t10.delete(r10);
      }, () => {
        t10.delete(r10);
      }), r10;
    }, drain: function(e11) {
      if (!t10.size) return (0, n0.Y)(true);
      let n10 = Promise.allSettled(Array.from(t10)).then(() => true);
      return e11 ? Promise.race([n10, new Promise((t11) => (0, eE.f)(setTimeout(() => t11(false), e11)))]) : n10;
    } };
  }
  var n3 = e.i(440616), n4 = e.i(871766), n8 = e.i(929203);
  let n6 = { request: true, response: true }, n5 = ["incomingRequest", "outgoingRequest", "incomingResponse", "outgoingResponse"], n9 = true, n7 = true, re = true, rt = true, rn = true, rr = true, ra = "Not capturing exception because it's already been captured.", ri = "Discarded session because of missing or non-string release", rl = /* @__PURE__ */ Symbol.for("SentryInternalError"), ro = /* @__PURE__ */ Symbol.for("SentryDoNotSendEventError"), rs = /* @__PURE__ */ Symbol.for("SentryClosedClient");
  function ru(e10) {
    return { message: e10, [rl]: true };
  }
  function rc(e10) {
    return { message: e10, [ro]: true };
  }
  function rf(e10) {
    return rc(`Discarding event because it's not included in the random sample (sampling rate = ${e10})`);
  }
  function rd(e10) {
    return (0, Y.t)(e10) && rl in e10;
  }
  function rp(e10) {
    return (0, Y.t)(e10) && ro in e10;
  }
  function rh(e10, t10, n10, r10, a2) {
    let i2, l2 = 0, o2 = false;
    e10.on(n10, () => {
      l2 = 0, clearTimeout(i2), o2 = false;
    }), e10.on(t10, (t11) => {
      if ((l2 += r10(t11)) >= 8e5) a2(e10);
      else if (!o2) {
        let t12 = e10.getOptions()._flushInterval ?? 5e3;
        t12 > 0 && (o2 = true, i2 = (0, eE.f)(setTimeout(() => {
          a2(e10);
        }, t12)));
      }
    }), e10.on("flush", () => {
      a2(e10);
    });
  }
  class rm {
    constructor(e10) {
      let t10;
      this._options = { attachStacktrace: true, ...e10, traceLifecycle: "static" === e10.traceLifecycle ? "static" : "stream" }, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], this._promiseBuffer = n2(e10.transportOptions?.bufferSize ?? 64), this._dataCollection = { userInfo: (t10 = e10.dataCollection ?? {}).userInfo ?? true, cookies: t10.cookies ?? true, httpHeaders: (function(e11) {
        return void 0 === e11 ? { ...n6 } : "boolean" == typeof e11 || "allow" in e11 || "deny" in e11 ? { request: e11, response: e11 } : { request: e11.request ?? n6.request, response: e11.response ?? n6.response };
      })(t10.httpHeaders), httpBodies: t10.httpBodies ?? n5, urlQueryParams: t10.urlQueryParams ?? true, graphQL: { document: t10.graphQL?.document ?? n9, variables: t10.graphQL?.variables ?? n7 }, genAI: { inputs: t10.genAI?.inputs ?? re, outputs: t10.genAI?.outputs ?? rt }, mcp: { inputs: t10.mcp?.inputs ?? rn, outputs: t10.mcp?.outputs ?? rr }, databaseQueryData: t10.databaseQueryData ?? true, queues: t10.queues ?? true, stackFrameVariables: t10.stackFrameVariables ?? true, frameContextLines: t10.frameContextLines ?? 5 }, this._unhandledSessionStatus = "crashed", this._attachStacktraceIsDefault = void 0 === e10.attachStacktrace, e10.dsn ? this._dsn = (0, eT.p)(e10.dsn) : g.f && v.h.warn("No DSN provided, client will not send events.");
      let { beforeSendSpan: n10, traceLifecycle: r10 } = this._options;
      if (g.f && n10 && (0, eq.s)(n10) !== ("static" === r10) && (0, v.D)(() => {
        console.warn(`Ignoring \`beforeSendSpan\`: ${"static" === r10 ? "wrap it with" : "remove"} \`Sentry.withStaticSpan\` to use it with \`traceLifecycle: "${r10}"\`.`);
      }), this._dsn) {
        var a2, i2, l2;
        let t11, n11, r11, o2 = (a2 = this._dsn, i2 = e10.tunnel, l2 = e10._metadata ? e10._metadata.sdk : void 0, i2 || `${t11 = a2.protocol ? `${a2.protocol}:` : "", n11 = a2.port ? `:${a2.port}` : "", `${t11}//${a2.host}${n11}${a2.path ? `/${a2.path}` : ""}/api/`}${a2.projectId}/envelope/?${r11 = { sentry_version: "7" }, a2.publicKey && (r11.sentry_key = a2.publicKey), l2 && (r11.sentry_client = `${l2.name}/${l2.version}`), new URLSearchParams(r11).toString()}`);
        this._transport = e10.transport({ tunnel: this._options.tunnel, recordDroppedEvent: this.recordDroppedEvent.bind(this), ...e10.transportOptions, url: o2 });
      }
      rh(this, "afterCaptureLog", "flushLogs", rb, nG), rh(this, "afterCaptureMetric", "flushMetrics", ry, nK);
    }
    captureException(e10, t10, n10) {
      let r10 = (0, N.c)();
      if ((0, N.n)(e10)) return g.f && v.h.log(ra), r10;
      let a2 = { event_id: r10, ...t10 };
      return this._process(() => this.eventFromException(e10, a2).then((e11) => this._captureEvent(e11, a2, n10)).then((e11) => e11), "error"), a2.event_id;
    }
    captureMessage(e10, t10, n10, r10) {
      let a2 = { event_id: (0, N.c)(), ...n10 }, i2 = (0, Y.S)(e10) ? e10 : String(e10), l2 = (0, Y.n)(e10), o2 = l2 ? this.eventFromMessage(i2, t10, a2).then((e11) => (e11.exception && this._attachStacktraceIsDefault && (e11.sdkProcessingMetadata = { ...e11.sdkProcessingMetadata, hasDefaultSyntheticStacktrace: true }), e11)) : this.eventFromException(e10, a2);
      return this._process(() => o2.then((e11) => this._captureEvent(e11, a2, r10)), l2 ? "unknown" : "error"), a2.event_id;
    }
    captureEvent(e10, t10, n10) {
      let r10 = (0, N.c)();
      if (t10?.originalException && (0, N.n)(t10.originalException)) return g.f && v.h.log(ra), r10;
      let a2 = { event_id: r10, ...t10 }, i2 = e10.sdkProcessingMetadata || {}, l2 = i2.capturedSpanScope, o2 = i2.capturedSpanIsolationScope, s2 = (0, ex.p)(e10.type);
      return this._process(() => this._captureEvent(e10, a2, l2 || n10, o2), s2), a2.event_id;
    }
    captureSession(e10) {
      this.sendSession(e10), (0, nJ.d)(e10, { init: false });
    }
    getDsn() {
      return this._dsn;
    }
    getOptions() {
      return this._options;
    }
    getDataCollectionOptions() {
      return this._dataCollection;
    }
    getSdkMetadata() {
      return this._options._metadata;
    }
    getTransport() {
      return this._transport;
    }
    async flush(e10) {
      let t10 = this._transport;
      if (this.emit("flush"), !t10) return true;
      let n10 = await this._isClientDoneProcessing(e10), r10 = await t10.flush(e10);
      return n10 && r10;
    }
    async close(e10) {
      Object.defineProperty(this, rs, { value: true });
      let t10 = await this.flush(e10);
      return this.getOptions().enabled = false, this.emit("close"), t10;
    }
    getEventProcessors() {
      return this._eventProcessors;
    }
    addEventProcessor(e10) {
      this._eventProcessors.push(e10);
    }
    init() {
      if (this._isEnabled() || this._options.integrations.some(({ name: e11 }) => e11.startsWith("Spotlight"))) {
        var e10;
        this._setupIntegrations(), "stream" === (e10 = this._options).traceLifecycle && (e10.beforeSendTransaction || e10.ignoreTransactions?.length) && (0, v.D)(() => {
          console.warn("[Sentry] `beforeSendTransaction` and `ignoreTransactions` are ignored with `traceLifecycle: 'stream'` (enabled by default). Use `beforeSendSpan` and `ignoreSpans` instead, or set `traceLifecycle: 'static'`.");
        });
      }
    }
    getIntegrationByName(e10) {
      return this._integrations[e10];
    }
    getIntegrationNames() {
      return Object.keys(this._integrations);
    }
    addIntegration(e10) {
      let t10 = this._integrations[e10.name];
      !t10 && e10.beforeSetup && e10.beforeSetup(this), C(this, e10, this._integrations), t10 || P(this, [e10]);
    }
    sendEvent(e10, t10 = {}) {
      var n10, r10, a2;
      let i2, l2, o2, s2;
      this.emit("beforeSendEvent", e10, t10);
      let u2 = (function(e11, t11) {
        if ("transaction" !== e11.type || !e11.spans?.length || !e11.sdkProcessingMetadata?.hasGenAiSpans || A(t11)) return;
        let n11 = [], r11 = [];
        for (let t12 of e11.spans) t12.op?.startsWith("gen_ai.") ? n11.push((0, nZ.f)(t12)) : r11.push(t12);
        if (0 !== n11.length) return e11.spans = r11, eR(n11, t11);
      })(e10, this), c2 = (n10 = this._dsn, r10 = this._options._metadata, a2 = this._options.tunnel, i2 = (0, ex.X)(r10), l2 = e10.type && "replay_event" !== e10.type ? e10.type : "event", !(function(e11, t11) {
        if (!t11) return;
        let n11 = e11.sdk || {};
        e11.sdk = { ...n11, name: n11.name || t11.name, version: n11.version || t11.version, integrations: [...e11.sdk?.integrations || [], ...t11.integrations || []], packages: [...e11.sdk?.packages || [], ...t11.packages || []], settings: e11.sdk?.settings || t11.settings ? { ...e11.sdk?.settings, ...t11.settings } : void 0 };
      })(e10, r10?.sdk), o2 = (0, ex.w)(e10, i2, a2, n10), delete e10.sdkProcessingMetadata, s2 = [{ type: l2 }, e10], (0, ex.H)(o2, [s2]));
      if (!(0, nD.e)(t10)) for (let e11 of t10.attachments || []) c2 = (0, ex.S)(c2, (0, ex.i)(e11));
      u2 && (c2 = (0, ex.S)(c2, u2)), this.sendEnvelope(c2).then((t11) => this.emit("afterSendEvent", e10, t11));
    }
    sendSession(e10) {
      var t10, n10, r10;
      let a2, i2, l2, { release: o2, environment: s2 = nQ.f } = this._options;
      if ("aggregates" in e10) {
        let t11 = e10.attrs || {};
        if (!t11.release && !o2) {
          g.f && v.h.warn(ri);
          return;
        }
        t11.release = t11.release || o2, t11.environment = t11.environment || s2, e10.attrs = t11;
      } else {
        if (!e10.release && !o2) {
          g.f && v.h.warn(ri);
          return;
        }
        e10.release = e10.release || o2, e10.environment = e10.environment || s2;
      }
      this.emit("beforeSendSession", e10);
      let u2 = (t10 = this._dsn, n10 = this._options._metadata, r10 = this._options.tunnel, a2 = (0, ex.X)(n10), i2 = { sent_at: new Date((0, eC.D)()).toISOString(), ...a2 && { sdk: a2 }, ...!!r10 && t10 && { dsn: (0, eT._)(t10) } }, l2 = "aggregates" in e10 ? [{ type: "sessions" }, e10] : [{ type: "session" }, e10.toJSON()], (0, ex.H)(i2, [l2]));
      this.sendEnvelope(u2);
    }
    recordDroppedEvent(e10, t10, n10 = 1) {
      if (this._options.sendClientReports) {
        let r10 = `${e10}:${t10}`;
        g.f && v.h.log(`Recording outcome: "${r10}"${n10 > 1 ? ` (${n10} times)` : ""}`), this._outcomes[r10] = (this._outcomes[r10] || 0) + n10;
      }
    }
    on(e10, t10) {
      let n10 = this._hooks[e10] = this._hooks[e10] || /* @__PURE__ */ new Set(), r10 = (...e11) => t10(...e11);
      return n10.add(r10), () => {
        n10.delete(r10);
      };
    }
    emit(e10, ...t10) {
      let n10 = this._hooks[e10];
      n10 && n10.forEach((e11) => e11(...t10));
    }
    async sendEnvelope(e10) {
      if (this.emit("beforeEnvelope", e10), this._isEnabled() && this._transport) try {
        let t10 = await this._transport.send(e10);
        return this.emit("afterEnvelope", e10), t10;
      } catch (e11) {
        return g.f && v.h.error("Error while sending envelope:", e11), {};
      }
      return g.f && v.h.error("Transport disabled"), {};
    }
    registerCleanup(e10) {
    }
    dispose() {
    }
    _setupIntegrations() {
      var e10;
      let t10, { integrations: n10 } = this._options;
      this._integrations = (e10 = this, t10 = {}, n10.forEach((t11) => {
        t11?.beforeSetup && t11.beforeSetup(e10);
      }), n10.forEach((n11) => {
        n11 && C(e10, n11, t10);
      }), t10), P(this, n10);
    }
    _updateSessionFromEvent(e10, t10) {
      let n10 = "fatal" === t10.level, r10 = false, a2 = t10.exception?.values;
      if (a2) {
        for (let e11 of (r10 = true, n10 = false, a2)) if (e11.mechanism?.handled === false) {
          n10 = true;
          break;
        }
      }
      let i2 = "ok" === e10.status;
      (i2 && 0 === e10.errors || i2 && n10) && ((0, nJ.d)(e10, { ...n10 && { status: this._unhandledSessionStatus }, errors: e10.errors || Number(r10 || n10) }), this.captureSession(e10));
    }
    async _isClientDoneProcessing(e10) {
      let t10 = 0;
      for (; !e10 || t10 < e10; ) {
        if (await new Promise((e11) => setTimeout(e11, 1)), !this._numProcessing) return true;
        t10++;
      }
      return false;
    }
    _isEnabled() {
      return false !== this.getOptions().enabled && void 0 !== this._transport;
    }
    _prepareEvent(e10, t10, n10, r10) {
      let a2 = this.getOptions(), i2 = this.getIntegrationNames();
      return !t10.integrations && i2.length && (t10.integrations = i2), this.emit("preprocessEvent", e10, t10), e10.type || r10.setLastEventId(e10.event_id || t10.event_id), (0, n8.H)(a2, e10, t10, n10, this, r10).then((e11) => (null === e11 || (this.emit("postprocessEvent", e11, t10), e11.contexts = { trace: { ...e11.contexts?.trace, ...(0, h.i)(n10) }, ...e11.contexts }, e11.sdkProcessingMetadata = { dynamicSamplingContext: (0, ek.H)(this, n10), ...e11.sdkProcessingMetadata }), e11));
    }
    _captureEvent(e10, t10 = {}, n10 = (0, h.d)(), r10 = (0, h.V)()) {
      return g.f && rg(e10) && v.h.log(`Captured error event \`${(0, nD.J)(e10)[0] || "<unknown>"}\``), this._processEvent(e10, t10, n10, r10).then((e11) => e11.event_id, (e11) => {
        g.f && (rp(e11) ? v.h.log(e11.message) : rd(e11) ? v.h.warn(e11.message) : v.h.warn(e11));
      });
    }
    _processEvent(e10, t10, n10, r10) {
      let a2 = this.getOptions(), { sampleRate: i2 } = a2, l2 = rv(e10), o2 = rg(e10), s2 = e10.type || "error", u2 = `before send for type \`${s2}\``, c2 = "before_send", f2 = 0, d2 = void 0 === i2 ? void 0 : (0, eF.f)(i2), p2 = o2 && "number" == typeof d2 && (0, eC.T)() > d2, h2 = (0, ex.p)(e10.type), m2 = 0, v2 = n10.getSession() || r10.getSession();
      return p2 && v2?.status !== "ok" ? (this.recordDroppedEvent("sample_rate", "error"), (0, n0.K)(rf(i2))) : this._prepareEvent(e10, t10, n10, r10).then((e11) => {
        if (null === e11) throw rc("An event processor returned `null`, will not send event.");
        return (m2 = e11.spans?.length || 0, (0, nD.e)(t10)) ? e11 : (function(e12, t11, n11, r11, a3) {
          let { beforeSend: i3, ignoreSpans: l3, beforeSendTransaction: o3 } = e12, s3 = (0, eq.s)(e12.beforeSendSpan) && e12.beforeSendSpan, u3 = t11;
          if (rg(u3) && i3) {
            let e13 = u3;
            return (0, es.E)(g.f ? "The `beforeSend` callback threw an error, dropping the event:" : "", () => i3(e13, n11), () => (r11("callback_error"), null));
          }
          if (rv(u3)) {
            if (s3 || l3) {
              let e13 = (function(e14) {
                let { trace_id: t12, parent_span_id: n12, span_id: r12, status: a4, origin: i4, data: l4, op: o4, links: s4 } = e14.contexts?.trace ?? {};
                return { data: l4 ?? {}, description: e14.transaction, op: o4, parent_span_id: n12, span_id: r12 ?? "", start_timestamp: e14.start_timestamp ?? 0, status: a4 ?? "ok", timestamp: e14.timestamp, trace_id: t12 ?? "", origin: i4, links: s4, profile_id: l4?.[eg.Ai], exclusive_time: l4?.[eg.Qo], measurements: e14.measurements, is_segment: true };
              })(u3);
              if (l3?.length && eb({ description: e13.description, op: e13.op, attributes: e13.data }, l3)) return r11("ignored"), null;
              if (s3) {
                let n12 = (0, eq.T)(e13, s3);
                u3 = (0, n4.f)(t11, { type: "transaction", timestamp: n12.timestamp, start_timestamp: n12.start_timestamp, transaction: n12.description, contexts: { trace: { trace_id: n12.trace_id, span_id: n12.span_id, parent_span_id: n12.parent_span_id, op: n12.op, status: n12.status, origin: n12.origin, links: n12.links, data: { ...n12.data, ...n12.profile_id && { [eg.Ai]: n12.profile_id }, ...n12.exclusive_time && { [eg.Qo]: n12.exclusive_time } } } }, measurements: n12.measurements });
              }
              if (u3.spans) {
                let e14 = [], t12 = u3.spans;
                for (let n12 of t12) {
                  if (l3?.length && eb({ description: n12.description, op: n12.op, attributes: n12.data }, l3)) {
                    !(function(e15, t13) {
                      let n13 = t13.parent_span_id, r12 = t13.span_id;
                      if (n13) for (let t14 of e15) t14.parent_span_id === r12 && (t14.parent_span_id = n13);
                    })(t12, n12);
                    continue;
                  }
                  s3 ? e14.push((0, eq.T)(n12, s3)) : e14.push(n12);
                }
                a3(t12.length - e14.length), u3.spans = e14;
              }
            }
            if (o3) return (0, es.E)(g.f ? "The `beforeSendTransaction` callback threw an error, dropping the event:" : "", () => o3(u3, n11), () => (r11("callback_error"), null));
          }
          return u3;
        })(a2, e11, t10, (e12) => {
          c2 = e12;
        }, (e12) => {
          f2 = e12;
        });
      }).then((n11) => {
        if (f2 && this.recordDroppedEvent("ignored", "span", f2), !(0, Y.d)(n11) || null === n11) {
          if (this.recordDroppedEvent(c2, h2), l2 && this.recordDroppedEvent(c2, "span", 1 + m2 - f2), null !== n11) throw ru(`${u2} must return \`null\` or a valid event.`);
          let e11 = "ignored" === c2 ? "Transaction matched `ignoreSpans`" : `${u2} ${"callback_error" === c2 ? "threw an error" : "returned `null`"}`;
          throw rc(`${e11}, will not send event.`);
        }
        if (o2 && v2 && this._updateSessionFromEvent(v2, n11), p2) throw this.recordDroppedEvent("sample_rate", "error"), rf(i2);
        if (l2) {
          let e11 = m2 - f2 - (n11.spans?.length || 0);
          e11 > 0 && this.recordDroppedEvent("before_send", "span", e11);
        }
        let r11 = n11.transaction_info;
        return l2 && r11 && n11.transaction !== e10.transaction && (n11.transaction_info = { ...r11, source: "custom" }), this.sendEvent(n11, t10), n11;
      }).then(null, (e11) => {
        if (rp(e11) || rd(e11)) throw e11;
        throw this.captureException(e11, { mechanism: { handled: false, type: "internal" }, data: { __sentry__: true }, originalException: e11 }), ru(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${e11}`);
      });
    }
    _process(e10, t10) {
      this._numProcessing++, this._promiseBuffer.add(e10).then((e11) => (this._numProcessing--, e11), (e11) => (this._numProcessing--, e11 === n1 && this.recordDroppedEvent("queue_overflow", t10), e11));
    }
    _clearOutcomes() {
      let e10 = this._outcomes;
      return this._outcomes = {}, Object.entries(e10).map(([e11, t10]) => {
        let [n10, r10] = e11.split(":");
        return { reason: n10, category: r10, quantity: t10 };
      });
    }
    _flushOutcomes() {
      var e10;
      let t10;
      g.f && v.h.log("Flushing outcomes...");
      let n10 = this._clearOutcomes();
      if (0 === n10.length) {
        g.f && v.h.log("No outcomes to send");
        return;
      }
      if (!this._dsn) {
        g.f && v.h.log("No dsn provided, will not send outcomes");
        return;
      }
      g.f && v.h.log("Sending outcomes:", n10);
      let r10 = (e10 = this._options.tunnel && (0, eT._)(this._dsn), t10 = [{ type: "client_report" }, { timestamp: (0, Z.i)(), discarded_events: n10 }], (0, ex.H)(e10 ? { dsn: e10 } : {}, [t10]));
      this.sendEnvelope(r10);
    }
  }
  function rg(e10) {
    return void 0 === e10.type;
  }
  function rv(e10) {
    return "transaction" === e10.type;
  }
  function ry(e10) {
    let t10 = 0;
    return e10.name && (t10 += 2 * e10.name.length), (t10 += 8) + r_(e10.attributes);
  }
  function rb(e10) {
    let t10 = 0;
    return e10.message && (t10 += 2 * e10.message.length), t10 + r_(e10.attributes);
  }
  function r_(e10) {
    if (!e10) return 0;
    let t10 = 0;
    return Object.values(e10).forEach((e11) => {
      Array.isArray(e11) ? t10 += e11.length * rS(e11[0]) : (0, Y.n)(e11) ? t10 += rS(e11) : t10 += 100;
    }), t10;
  }
  function rS(e10) {
    return "string" == typeof e10 ? 2 * e10.length : "number" == typeof e10 ? 8 : 4 * ("boolean" == typeof e10);
  }
  var rw = e.i(449079);
  function rE(e10) {
    "aggregates" in e10 ? e10.attrs?.ip_address === void 0 && (e10.attrs = { ...e10.attrs, ip_address: "{{auto}}" }) : void 0 === e10.ipAddress && (e10.ipAddress = "{{auto}}");
  }
  function rk(e10) {
    return (0, Y.b)(e10) && "__sentry_fetch_url_host__" in e10 && "string" == typeof e10.__sentry_fetch_url_host__ ? `${e10.message} (${e10.__sentry_fetch_url_host__})` : e10.message;
  }
  function rT(e10, t10) {
    var n10, r10;
    let a2, i2, l2 = rP(e10, t10), o2 = { type: (n10 = t10, !(a2 = n10?.name) && rN(n10) ? n10.message && Array.isArray(n10.message) && 2 == n10.message.length ? n10.message[0] : "WebAssembly.Exception" : a2), value: (r10 = t10, i2 = r10?.message, rN(r10) ? Array.isArray(r10.message) && 2 == r10.message.length ? r10.message[1] : "wasm exception" : i2 ? i2.error && "string" == typeof i2.error.message ? rk(i2.error) : rk(r10) : "No error message") };
    return l2.length && (o2.stacktrace = { frames: l2 }), void 0 === o2.type && "" === o2.value && (o2.value = "Unrecoverable error caught"), o2;
  }
  function rx(e10, t10) {
    return { exception: { values: [rT(e10, t10)] } };
  }
  function rP(e10, t10) {
    var n10, r10;
    let a2 = t10.stacktrace || t10.stack || "", i2 = (n10 = t10) && rC.test(n10.message) ? 1 : 0, l2 = "number" == typeof (r10 = t10).framesToPop ? r10.framesToPop : 0;
    try {
      return e10(a2, i2, l2);
    } catch {
    }
    return [];
  }
  let rC = /Minified React error #\d+;/i;
  function rN(e10) {
    return "u" > typeof WebAssembly && void 0 !== WebAssembly.Exception && e10 instanceof WebAssembly.Exception;
  }
  function rR(e10, t10, n10, r10, a2) {
    let i2;
    if ((0, Y.u)(t10) && t10.error) return rx(e10, t10.error);
    if ((0, Y.U)(t10) || (0, Y.a)(t10)) {
      if ("stack" in t10) {
        i2 = rx(e10, t10);
        let a3 = i2.exception?.values?.[0];
        if (r10 && n10 && a3 && !a3.stacktrace) {
          let t11 = rP(e10, n10);
          t11.length && (a3.stacktrace = { frames: t11 }, (0, N.o)(i2, { synthetic: true }));
        }
      } else {
        let a3 = t10.name || ((0, Y.U)(t10) ? "DOMError" : "DOMException"), l3 = t10.message ? `${a3}: ${t10.message}` : a3;
        i2 = rA(e10, l3, n10, r10), (0, N.T)(i2, l3);
      }
      return i2;
    }
    if ((0, Y.b)(t10)) return rx(e10, t10);
    if ((0, Y.d)(t10) || (0, Y.z)(t10)) return i2 = (function(e11, t11, n11, r11) {
      let a3 = (0, h.l)(), i3 = a3?.getOptions().normalizeDepth, l3 = Object.values(t11).find(Y.b), o2 = { __serialized__: (0, nV.B)(t11, i3) };
      if (l3) return { exception: { values: [rT(e11, l3)] }, extra: o2 };
      let s2 = { exception: { values: [{ type: (0, Y.z)(t11) ? t11.constructor.name : r11 ? "UnhandledRejection" : "Error", value: (function(e12, { isUnhandledRejection: t12 }) {
        let n12 = (0, y.v)(e12), r12 = t12 ? "promise rejection" : "exception";
        if ((0, Y.u)(e12)) return `Event \`ErrorEvent\` captured as ${r12} with message \`${e12.message}\``;
        if ((0, Y.z)(e12)) {
          let t13 = (function(e13) {
            try {
              let t14 = Object.getPrototypeOf(e13);
              return t14 ? t14.constructor.name : void 0;
            } catch {
            }
          })(e12);
          return `Event \`${t13}\` (type=${e12.type}) captured as ${r12}`;
        }
        return `Object captured as ${r12} with keys: ${n12}`;
      })(t11, { isUnhandledRejection: r11 }) }] }, extra: o2 };
      if (n11) {
        let t12 = rP(e11, n11);
        t12.length && (s2.exception.values[0].stacktrace = { frames: t12 });
      }
      return s2;
    })(e10, t10, n10, a2), (0, N.o)(i2, { synthetic: true }), i2;
    let l2 = String(t10);
    return i2 = rA(e10, l2, n10, r10), (0, N.T)(i2, l2, void 0), (0, N.o)(i2, { synthetic: true }), i2;
  }
  function rA(e10, t10, n10, r10) {
    let a2 = {};
    if (r10 && n10) {
      let r11 = rP(e10, n10);
      r11.length && (a2.exception = { values: [{ value: t10, stacktrace: { frames: r11 } }] }), (0, N.o)(a2, { synthetic: true });
    }
    if ((0, Y.S)(t10)) {
      let { __sentry_template_string__: e11, __sentry_template_values__: n11 } = t10;
      return a2.logentry = { message: e11, params: n11 }, a2;
    }
    return a2.message = t10, a2;
  }
  class rO extends rm {
    constructor(e10) {
      var t10;
      let n10 = (t10 = e10, { release: "string" == typeof __SENTRY_RELEASE__ ? __SENTRY_RELEASE__ : et.SENTRY_RELEASE?.id, sendClientReports: true, parentSpanIsAlwaysRootSpan: true, ...t10 });
      nI(n10, "browser", ["browser"], et.SENTRY_SDK_SOURCE || (0, rw.G)()), super(n10), n10.routeProvider && (function(e11, t11 = (0, h.l)()) {
        if (!t11) {
          ec.f && v.h.warn("Cannot set a route provider without a client.");
          return;
        }
        ec.f && ed(t11) && v.h.warn("A route provider is already registered for this client and will be replaced. Routes only the previous provider knows about will no longer resolve."), ef.set(t11, e11);
      })(n10.routeProvider, this), this._unhandledSessionStatus = "unhandled";
      let { userInfo: r10 } = this.getDataCollectionOptions();
      n10._metadata?.sdk && (n10._metadata.sdk.settings = { infer_ip: r10 ? "auto" : "never", ...n10._metadata.sdk.settings });
      let { sendClientReports: a2 } = this._options, i2 = () => {
        (0, Z.R)();
      }, l2 = [[et.document, "visibilitychange", () => {
        i2(), "hidden" === et.document.visibilityState && (a2 && this._flushOutcomes(), queueMicrotask(() => {
          this.flush();
        }));
      }], [et.document, "freeze", i2], [et.document, "resume", i2], [et, "pagehide", i2], [et, "pageshow", i2]];
      l2.forEach(([e11, t11, n11]) => e11?.addEventListener?.(t11, n11)), this.on("close", () => l2.forEach(([e11, t11, n11]) => e11?.removeEventListener?.(t11, n11))), r10 && this.on("beforeSendSession", rE);
    }
    eventFromException(e10, t10) {
      var n10, r10;
      let a2;
      return n10 = this._options.stackParser, r10 = this._options.attachStacktrace, a2 = rR(n10, e10, t10?.syntheticException || void 0, r10), (0, N.o)(a2), a2.level = "error", t10?.event_id && (a2.event_id = t10.event_id), (0, n0.Y)(a2);
    }
    eventFromMessage(e10, t10 = "info", n10) {
      return (function(e11, t11, n11 = "info", r10, a2) {
        let i2 = rA(e11, t11, r10?.syntheticException || void 0, a2);
        return i2.level = n11, r10?.event_id && (i2.event_id = r10.event_id), (0, n0.Y)(i2);
      })(this._options.stackParser, e10, t10, n10, this._options.attachStacktrace);
    }
    _prepareEvent(e10, t10, n10, r10) {
      return e10.platform = e10.platform || "javascript", super._prepareEvent(e10, t10, n10, r10);
    }
  }
  function rL(e10) {
    if (void 0 !== e10) return e10 >= 400 && e10 < 500 ? "warning" : e10 >= 500 ? "error" : void 0;
  }
  var rI = e.i(225472);
  let rD = "EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(",");
  function rM(e10) {
    return function(...t10) {
      let n10 = t10[0];
      return t10[0] = ei(n10, { mechanism: { handled: false, type: `auto.browser.browserapierrors.${(0, nB.n)(e10)}` } }), e10.apply(this, t10);
    };
  }
  function rz(e10) {
    return function(t10) {
      return e10.apply(this, [ei(t10, { mechanism: { data: { handler: (0, nB.n)(e10) }, handled: false, type: "auto.browser.browserapierrors.requestAnimationFrame" } })]);
    };
  }
  function rF(e10) {
    return function(...t10) {
      let n10 = this;
      return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach((e11) => {
        e11 in n10 && "function" == typeof n10[e11] && (0, y.Q)(n10, e11, function(t11) {
          let n11 = { mechanism: { data: { handler: (0, nB.n)(t11) }, handled: false, type: `auto.browser.browserapierrors.xhr.${e11}` } }, r10 = (0, y.R)(t11);
          return r10 && (n11.mechanism.data.handler = (0, nB.n)(r10)), ei(t11, n11);
        });
      }), e10.apply(this, t10);
    };
  }
  function r$() {
    try {
      let e10 = et.Intl;
      if (!e10) return;
      let t10 = e10.DateTimeFormat().resolvedOptions();
      return { locale: t10.locale, timezone: t10.timeZone, calendar: t10.calendar };
    } catch {
      return;
    }
  }
  function rj(e10) {
    tw && v.h.log(`Global Handler attached: ${e10}`);
  }
  function rU() {
    let e10 = (0, h.l)();
    return e10?.getOptions() || { stackParser: () => [], attachStacktrace: false };
  }
  var rB = e.i(684293), rB = rB;
  function rH(e10) {
    return Array.isArray(e10.errors);
  }
  function rW(e10, t10, n10) {
    e10.mechanism = { handled: true, type: "auto.core.linked_errors", ...rH(n10) && { is_exception_group: true }, ...e10.mechanism, exception_id: t10 };
  }
  function rq(e10, t10, n10, r10) {
    e10.mechanism = { handled: true, ...e10.mechanism, type: "chained", source: t10, exception_id: n10, parent_id: r10 };
  }
  function rV(e10, t10, n10, r10) {
    let a2 = { filename: e10, function: "<anonymous>" === t10 ? nB.z : t10, in_app: true };
    return void 0 !== n10 && (a2.lineno = n10), void 0 !== r10 && (a2.colno = r10), a2;
  }
  let rQ = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, rG = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, rX = /\((\S*)(?::(\d+))(?::(\d+))\)/, rK = /at (.+?) ?\(data:(.+?),/, rY = [30, (e10) => {
    let t10 = e10.match(rK);
    if (t10) return { filename: `<data:${t10[2]}>`, function: t10[1] };
    let n10 = rQ.exec(e10);
    if (n10) {
      let [, e11, t11, r11] = n10;
      return rV(e11, nB.z, +t11, +r11);
    }
    let r10 = rG.exec(e10);
    if (r10) {
      if (r10[2]?.indexOf("eval") === 0) {
        let e12 = rX.exec(r10[2]);
        e12 && (r10[2] = e12[1], r10[3] = e12[2], r10[4] = e12[3]);
      }
      let [e11, t11] = r2(r10[1] || nB.z, r10[2]);
      return rV(t11, e11, r10[3] ? +r10[3] : void 0, r10[4] ? +r10[4] : void 0);
    }
  }], rJ = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, rZ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, r0 = [50, (e10) => {
    let t10 = rJ.exec(e10);
    if (t10) {
      if (t10[3] && t10[3].indexOf(" > eval") > -1) {
        let e12 = rZ.exec(t10[3]);
        e12 && (t10[1] = t10[1] || "eval", t10[3] = e12[1], t10[4] = e12[2], t10[5] = "");
      }
      let e11 = t10[3], n10 = t10[1] || nB.z;
      return [n10, e11] = r2(n10, e11), rV(e11, n10, t10[4] ? +t10[4] : void 0, t10[5] ? +t10[5] : void 0);
    }
  }], r1 = (0, nB.O)(rY, r0), r2 = (e10, t10) => {
    let n10 = -1 !== e10.indexOf("safari-extension"), r10 = -1 !== e10.indexOf("safari-web-extension");
    return n10 || r10 ? [-1 !== e10.indexOf("@") ? e10.split("@")[0] : nB.z, n10 ? `safari-extension:${t10}` : `safari-web-extension:${t10}`] : [e10, t10];
  };
  var r3 = e.i(53052);
  function r4(e10, t10 = (0, r3.q)("fetch")) {
    let n10 = 0, r10 = 0;
    async function a2(a3) {
      let i2 = a3.body.length;
      n10 += i2, r10++;
      let l2 = { body: a3.body, method: "POST", referrerPolicy: "strict-origin", headers: e10.headers, keepalive: n10 <= 6e4 && r10 < 15, ...e10.fetchOptions };
      try {
        let n11 = await t10(e10.url, l2);
        return { statusCode: n11.status, headers: { "x-sentry-rate-limits": n11.headers.get("X-Sentry-Rate-Limits"), "retry-after": n11.headers.get("Retry-After") } };
      } catch (e11) {
        throw (0, r3.L)("fetch"), e11;
      } finally {
        n10 -= i2, r10--;
      }
    }
    return (function(e11, t11, n11 = n2(e11.bufferSize || 64)) {
      let r11 = {};
      function a3(t12, [n12, r12], i2) {
        let l2 = (0, ex.h)(i2);
        "transaction" === i2 && e11.recordDroppedEvent(t12, "span", (r12.spans?.length ?? 0) + 1), e11.recordDroppedEvent(t12, l2, "number" == typeof n12.item_count ? n12.item_count : 1);
      }
      return { send: function(e12) {
        let i2 = [];
        if ((0, ex.E)(e12, (e13, t12) => {
          (0, n3.D)(r11, (0, ex.h)(t12)) ? a3("ratelimit_backoff", e13, t12) : i2.push(e13);
        }), 0 === i2.length) return Promise.resolve({});
        let l2 = (0, ex.H)(e12[0], i2), o2 = (e13) => {
          if ((0, ex.Q)(l2, ["client_report"])) {
            g.f && v.h.warn(`Dropping client report. Will not send outcomes (reason: ${e13}).`);
            return;
          }
          (0, ex.E)(l2, (t12, n12) => {
            a3(e13, t12, n12);
          });
        };
        return n11.add(() => t11({ body: (0, ex.k)(l2) }).then((e13) => (413 === e13.statusCode ? (g.f && v.h.error("Sentry responded with status code 413. Envelope was discarded due to exceeding size limits."), o2("send_error")) : (g.f && void 0 !== e13.statusCode && (e13.statusCode < 200 || e13.statusCode >= 300) && v.h.warn(`Sentry responded with status code ${e13.statusCode} to sent event.`), r11 = (0, n3.Q)(r11, e13)), e13), (e13) => {
          throw o2("network_error"), g.f && v.h.error("Encountered error running transport request:", e13), e13;
        })).then((e13) => e13, (e13) => {
          if (e13 === n1) return g.f && v.h.error("Skipped sending event because buffer is full."), o2("queue_overflow"), Promise.resolve({});
          throw e13;
        });
      }, flush: (e12) => n11.drain(e12) };
    })(e10, a2, n2(e10.bufferSize || 40));
  }
  let r8 = /^HTML(\w*)Element$/;
  function r6(e10) {
    if ("u" > typeof window && e10 === window) return "[Window]";
    if ("u" > typeof document && e10 === document) return "[Document]";
    if ((function(e11) {
      if ("u" < typeof Element) return false;
      try {
        return e11 instanceof Element;
      } catch {
        return false;
      }
    })(e10)) {
      let t10, n10 = (t10 = Object.getPrototypeOf(e10), t10?.constructor ? t10.constructor.name : "null prototype");
      if (r8.test(n10)) return `[HTMLElement: ${(0, tE.f)(e10)}]`;
    }
  }
  function r5(e10) {
    let t10;
    return [/* @__PURE__ */ ((e11 = {}) => {
      let t11;
      return { name: "EventFilters", setup(n10) {
        t11 = nz(e11, n10.getOptions());
      }, processEvent: (n10, r10, a2) => (t11 || (t11 = nz(e11, a2.getOptions())), !(function(e12, t12) {
        if (e12.type) {
          if ("transaction" === e12.type && (function(e13, t13) {
            if (!t13?.length) return false;
            let n12 = e13.transaction;
            return !!n12 && (0, b.$)(n12, t13);
          })(e12, t12.ignoreTransactions)) return g.f && v.h.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0, N.N)(e12)}`), true;
        } else {
          var n11, r11, a3;
          if (n11 = e12, r11 = t12.ignoreErrors, r11?.length && (0, nD.J)(n11).some((e13) => (0, b.$)(e13, r11))) return g.f && v.h.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0, N.N)(e12)}`), true;
          if (a3 = e12, a3.exception?.values?.length && !a3.message && !a3.exception.values.some((e13) => e13.stacktrace || e13.type && "Error" !== e13.type || e13.value)) return g.f && v.h.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0, N.N)(e12)}`), true;
          if ((function(e13, t13) {
            if (!t13?.length) return false;
            let n12 = nF(e13);
            return !!n12 && (0, b.$)(n12, t13);
          })(e12, t12.denyUrls)) return g.f && v.h.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0, N.N)(e12)}.
Url: ${nF(e12)}`), true;
          if (!(function(e13, t13) {
            if (!t13?.length) return true;
            let n12 = nF(e13);
            return !n12 || (0, b.$)(n12, t13);
          })(e12, t12.allowUrls)) return g.f && v.h.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0, N.N)(e12)}.
Url: ${nF(e12)}`), true;
        }
        return false;
      })(n10, t11) ? n10 : null) };
    })(), { name: "FunctionToString", setupOnce() {
      let e11 = Function.prototype.toString, t11 = Function.prototype.call.bind(e11);
      try {
        Function.prototype.toString = function() {
          let e12, n10 = (0, y.R)(this);
          try {
            n$.has((0, h.l)()) && void 0 !== n10 && (e12 = n10);
          } catch {
          }
          return t11(e12 ?? this);
        };
      } catch {
      }
    }, setup(e11) {
      n$.set(e11, true);
    } }, { name: "ConversationId", setup(e11) {
      e11.on("spanStart", (e12) => {
        let t11 = (0, h.d)().getScopeData(), n10 = (0, h.V)().getScopeData(), r10 = t11.conversationId || n10.conversationId;
        if (r10) {
          let { op: t12, data: n11, description: a2 } = (0, eS.U)(e12);
          if (!t12?.startsWith("gen_ai.") && !n11["ai.operationId"] && !a2?.startsWith("ai.")) return;
          e12.setAttribute(eg.tk, r10);
        }
      });
    } }, ((e11 = {}) => {
      let t11 = { XMLHttpRequest: true, eventTarget: true, requestAnimationFrame: true, setInterval: true, setTimeout: true, unregisterOriginalCallbacks: false, ...e11 };
      return { name: "BrowserApiErrors", setupOnce() {
        t11.setTimeout && (0, y.Q)(et, "setTimeout", rM), t11.setInterval && (0, y.Q)(et, "setInterval", rM), t11.requestAnimationFrame && (0, y.Q)(et, "requestAnimationFrame", rz), t11.XMLHttpRequest && "XMLHttpRequest" in et && (0, y.Q)(XMLHttpRequest.prototype, "send", rF);
        let e12 = t11.eventTarget;
        e12 && (Array.isArray(e12) ? e12 : rD).forEach((e13) => {
          var n10, r10;
          let a2;
          return n10 = e13, r10 = t11, a2 = et[n10]?.prototype, void (a2?.hasOwnProperty?.("addEventListener") && ((0, y.Q)(a2, "addEventListener", function(e14) {
            return function(t12, a3, i2) {
              var l2, o2, s2, u2;
              try {
                l2 = a3, "function" == typeof l2.handleEvent && (a3.handleEvent = ei(a3.handleEvent, { mechanism: { data: { handler: (0, nB.n)(a3), target: n10 }, handled: false, type: "auto.browser.browserapierrors.handleEvent" } }));
              } catch {
              }
              return r10.unregisterOriginalCallbacks && (o2 = this, s2 = t12, u2 = a3, o2 && "object" == typeof o2 && "removeEventListener" in o2 && "function" == typeof o2.removeEventListener && o2.removeEventListener(s2, u2)), e14.apply(this, [t12, ei(a3, { mechanism: { data: { handler: (0, nB.n)(a3), target: n10 }, handled: false, type: "auto.browser.browserapierrors.addEventListener" } }), i2]);
            };
          }), (0, y.Q)(a2, "removeEventListener", function(e14) {
            return function(t12, n11, r11) {
              try {
                if (Object.prototype.hasOwnProperty.call(n11, "__sentry_wrapped__")) {
                  let a3 = n11.__sentry_wrapped__;
                  a3 && e14.call(this, t12, a3, r11);
                }
              } catch {
              }
              return e14.call(this, t12, n11, r11);
            };
          })));
        });
      } };
    })(), ((e11 = {}) => {
      let t11 = { dom: true, fetch: true, history: true, sentry: true, xhr: true, ...e11 };
      return { name: "Breadcrumbs", setup(e12) {
        var n10, r10, a2, i2, l2, o2;
        t11.dom && (0, rI.f)((n10 = e12, r10 = t11.dom, function(e13) {
          let t12, a3;
          if ((0, h.l)() !== n10) return;
          let i3 = "object" == typeof r10 ? r10.serializeAttribute : void 0, l3 = "object" == typeof r10 && "number" == typeof r10.maxStringLength ? r10.maxStringLength : void 0;
          l3 && l3 > 1024 && (tw && v.h.warn(`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${l3} was configured. Sentry will use 1024 instead.`), l3 = 1024), "string" == typeof i3 && (i3 = [i3]);
          try {
            var o3;
            let n11 = e13.event, r11 = (o3 = n11) && o3.target ? n11.target : n11;
            t12 = (0, tE.f)(r11, { keyAttrs: i3, maxStringLength: l3 }), a3 = tW(r11);
          } catch {
            t12 = "<unknown>";
          }
          if (0 === t12.length) return;
          let s2 = { category: `ui.${e13.name}`, message: t12 };
          a3 && (s2.data = { "ui.component_name": a3 }), (0, nj.f)(s2, { event: e13.event, name: e13.name, global: e13.global });
        })), t11.xhr && (0, nr.r)((a2 = e12, function(e13) {
          if ((0, h.l)() !== a2) return;
          let { startTimestamp: t12, endTimestamp: n11 } = e13, r11 = e13.xhr[nr.H];
          if (!t12 || !n11 || !r11) return;
          let { method: i3, url: l3, status_code: o3, body: s2 } = r11, u2 = { method: i3, url: (0, J.H)(l3), status_code: o3 }, c2 = { xhr: e13.xhr, input: s2, startTimestamp: t12, endTimestamp: n11 }, f2 = { category: "xhr", data: u2, type: "http", level: rL(o3) };
          a2.emit("beforeOutgoingRequestBreadcrumb", f2, c2), (0, nj.f)(f2, c2);
        })), t11.fetch && t8((i2 = e12, function(e13) {
          if ((0, h.l)() !== i2) return;
          let { startTimestamp: t12, endTimestamp: n11 } = e13;
          if (n11 && (!e13.fetchData.url.match(/sentry_key/) || "POST" !== e13.fetchData.method)) if (e13.error) {
            let r11 = { data: e13.error, input: e13.args, startTimestamp: t12, endTimestamp: n11 }, a3 = { category: "fetch", data: { ...e13.fetchData, url: (0, J.H)(e13.fetchData.url) }, level: "error", type: "http" };
            i2.emit("beforeOutgoingRequestBreadcrumb", a3, r11), (0, nj.f)(a3, r11);
          } else {
            let r11 = e13.response, a3 = { ...e13.fetchData, url: (0, J.H)(e13.fetchData.url), status_code: r11?.status }, l3 = { input: e13.args, response: r11, startTimestamp: t12, endTimestamp: n11 }, o3 = { category: "fetch", data: a3, type: "http", level: rL(a3.status_code) };
            i2.emit("beforeOutgoingRequestBreadcrumb", o3, l3), (0, nj.f)(o3, l3);
          }
        })), t11.history && (0, tu.f)((l2 = e12, function(e13) {
          if ((0, h.l)() !== l2) return;
          let t12 = e13.from, n11 = e13.to, r11 = (0, eu.h)(et.location.href), a3 = t12 ? (0, eu.h)(t12) : void 0, i3 = (0, eu.h)(n11);
          a3?.path || (a3 = r11), r11.protocol === i3.protocol && r11.host === i3.host && (n11 = i3.relative), r11.protocol === a3.protocol && r11.host === a3.host && (t12 = a3.relative), (0, nj.f)({ category: "navigation", data: { from: (0, J.H)(t12), to: (0, J.H)(n11) } });
        })), t11.sentry && e12.on("beforeSendEvent", (o2 = e12, function(e13) {
          (0, h.l)() === o2 && (0, nj.f)({ category: `sentry.${"transaction" === e13.type ? "transaction" : "event"}`, event_id: e13.event_id, level: e13.level, message: (0, N.N)(e13) }, { event: e13 });
        }));
      } };
    })(), ((e11 = {}) => {
      let t11 = new Set(e11.levels || v.u);
      return { name: "Console", setup(n10) {
        let r10 = E(({ args: e12, level: r11 }) => {
          (0, h.l)() === n10 && t11.has(r11) && (function(e13, t12) {
            let n11 = { category: "console", data: { arguments: t12, logger: "console" }, level: (0, R.f)(e13), message: nU(t12) };
            if ("assert" === e13) if (false !== t12[0]) return;
            else {
              let e14 = t12.slice(1);
              n11.message = e14.length > 0 ? `Assertion failed: ${nU(e14)}` : "Assertion failed", n11.data.arguments = e14;
            }
            (0, nj.f)(n11, { input: t12, level: e13 });
          })(r11, e12);
        });
        if (n10.registerCleanup(r10), e11.filter) {
          let t12 = (function(e12) {
            for (let t13 of e12) w.add(t13);
            return () => {
              for (let t13 of e12) w.delete(t13);
            };
          })(e11.filter);
          n10.registerCleanup(t12);
        }
      } };
    })(), ((e11 = {}) => {
      let t11 = { onerror: true, onunhandledrejection: true, ...e11 };
      return { name: "GlobalHandlers", setupOnce() {
        Error.stackTraceLimit = 50;
      }, setup(e12) {
        var n10, r10;
        t11.onerror && (n10 = e12, te((e13) => {
          var t12, r11, a2, i2;
          let l2, o2, s2, u2, c2, { stackParser: f2, attachStacktrace: d2 } = rU();
          if ((0, h.l)() !== n10 || ea(e13)) return;
          let { msg: p2, url: g2, line: v2, column: y2, error: b2 } = e13, _2 = (t12 = rR(f2, b2 || p2, void 0, d2, false), r11 = g2, a2 = v2, i2 = y2, 0 === (c2 = (u2 = (s2 = (o2 = (l2 = t12.exception = t12.exception || {}).values = l2.values || [])[0] = o2[0] || {}).stacktrace = s2.stacktrace || {}).frames = u2.frames || []).length && c2.push({ colno: i2, lineno: a2, filename: (function(e14) {
            if ((0, Y.Z)(e14) && 0 !== e14.length) return e14.startsWith("data:") ? `<${(0, eu.i)(e14, false)}>` : e14;
          })(r11) ?? (0, ee.f)(), function: nB.z, in_app: true }), t12);
          _2.level = "error", (0, m.f)(_2, { originalException: b2, mechanism: { handled: false, type: "auto.browser.global_handlers.onerror" } });
        }), rj("onerror")), t11.onunhandledrejection && (r10 = e12, tr((e13) => {
          var t12;
          let { stackParser: n11, attachStacktrace: a2 } = rU();
          if ((0, h.l)() !== r10 || ea()) return;
          let i2 = (function(e14) {
            if ((0, Y.n)(e14)) return e14;
            try {
              if ("reason" in e14) return e14.reason;
              if ("detail" in e14 && "reason" in e14.detail) return e14.detail.reason;
            } catch {
            }
            return e14;
          })(e13), l2 = (0, Y.n)(i2) ? (t12 = i2, { exception: { values: [{ type: "UnhandledRejection", value: `Non-Error promise rejection captured with value: ${String(t12)}` }] } }) : rR(n11, i2, void 0, a2, true);
          l2.level = "error", (0, m.f)(l2, { originalException: i2, mechanism: { handled: false, type: "auto.browser.global_handlers.onunhandledrejection" } });
        }), rj("onunhandledrejection"));
      } };
    })(), ((e11 = {}) => {
      let t11 = e11.limit || 5, n10 = e11.key || "cause";
      return { name: "LinkedErrors", preprocessEvent(e12, r10, a2) {
        !(function(e13, t12, n11, r11, a3, i2) {
          if (!a3.exception?.values || !i2 || !(0, Y.b)(i2.originalException)) return;
          let l2 = a3.exception.values.length > 0 ? a3.exception.values[a3.exception.values.length - 1] : void 0;
          l2 && (a3.exception.values = (function e14(t13, n12, r12, a4, i3, l3, o2, s2) {
            var u2;
            if (l3.length >= r12 + 1) return l3;
            let c2 = [...l3];
            if ((0, Y.b)(a4[i3])) {
              rW(o2, s2, a4);
              let l4 = t13(n12, a4[i3]), u3 = c2.length;
              rq(l4, i3, u3, s2), c2 = e14(t13, n12, r12, a4[i3], i3, [l4, ...c2], l4, u3);
            }
            return rH(a4) && a4.errors.forEach((l4, u3) => {
              if (c2.length < r12 + 1 && (0, Y.b)(l4)) {
                rW(o2, s2, a4);
                let f2 = t13(n12, l4), d2 = c2.length;
                rq(f2, `errors[${u3}]`, d2, s2), c2 = e14(t13, n12, r12, l4, i3, [f2, ...c2], f2, d2);
              }
            }), "error" in (u2 = a4) && "suppressed" in u2 && ["error", "suppressed"].forEach((l4) => {
              let u3 = a4[l4];
              if (c2.length < r12 + 1 && (0, Y.b)(u3)) {
                rW(o2, s2, a4);
                let f2 = t13(n12, u3), d2 = c2.length;
                rq(f2, l4, d2, s2), c2 = e14(t13, n12, r12, u3, i3, [f2, ...c2], f2, d2);
              }
            }), c2;
          })(e13, t12, r11, i2.originalException, n11, a3.exception.values, l2, 0));
        })(rT, a2.getOptions().stackParser, n10, t11, e12, r10);
      } };
    })(), { name: "Dedupe", processEvent(e11) {
      if (e11.type) return e11;
      try {
        var n10, r10, a2, i2, l2, o2;
        let s2, u2, c2, f2;
        if (n10 = e11, (r10 = t10) && (a2 = n10, i2 = r10, s2 = a2.message, u2 = i2.message, (s2 || u2) && (!s2 || u2) && (s2 || !u2) && s2 === u2 && nW(a2, i2) && nH(a2, i2) && 1 || (l2 = n10, c2 = nq(o2 = r10), f2 = nq(l2), c2 && f2 && c2.type === f2.type && c2.value === f2.value && nW(l2, o2) && nH(l2, o2)))) return g.f && v.h.warn("Event dropped due to being a duplicate of previously captured event."), null;
      } catch {
      }
      return t10 = e11;
    } }, { name: "HttpContext", preprocessEvent(e11, t11, n10) {
      if (!et.navigator && !et.location && !et.document) return;
      let { url: r10, headers: a2 } = el(n10), i2 = n10.getDataCollectionOptions().httpHeaders.request, l2 = Object.entries(e11.request?.headers ?? {}).filter(([e12]) => !(e12 in a2)), o2 = { ...(0, rB.y)(a2, i2), ...Object.fromEntries(l2) };
      e11.request = { url: (0, J.H)(r10, n10), ...e11.request, ...Object.keys(o2).length > 0 ? { headers: o2 } : { headers: void 0 } };
    }, processSpan(e11, t11) {
      if (!et.navigator && !et.location && !et.document) return;
      let n10 = el(t11), r10 = (0, rB.y)(n10.headers, t11.getDataCollectionOptions().httpHeaders.request), a2 = r10.Referer, { hostname: i2, protocol: l2 } = et.location || {};
      (0, ew.D)(e11, { [eg.xs]: r10["User-Agent"], [eg.M_]: "file:" === l2 || "localhost" === i2 || "127.0.0.1" === i2 || "[::1]" === i2 || !!i2?.endsWith(".localhost"), ...e11.is_segment && { [eg.pK]: e11.attributes?.[eg.PV] !== "http.client" ? (0, J.H)(n10.url) : void 0, [`${eg._o}.referer`]: a2 ? [a2] : void 0 } });
    } }, { name: "CultureContext", preprocessEvent(e11) {
      let t11 = r$();
      t11 && (e11.contexts = { ...e11.contexts, culture: { ...t11, ...e11.contexts?.culture } });
    }, processSegmentSpan(e11) {
      let t11 = r$();
      t11 && (0, ew.D)(e11, { [eg.tI]: t11.locale, [eg.S0]: t11.timezone, [eg.uJ]: t11.calendar });
    } }, ((e11 = {}) => {
      let t11 = e11.lifecycle ?? "page";
      return { name: "BrowserSession", setupOnce() {
        if (void 0 === et.document) {
          tw && v.h.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
          return;
        }
        (0, m.M)({ ignoreDuration: true });
        let e12 = false;
        ((e13) => {
          let t12 = tl.f.requestIdleCallback || tl.f.setTimeout;
          if (tl.f.document?.visibilityState === "hidden") e13();
          else {
            let n11 = false, r11 = () => {
              n11 || (e13(), n11 = true);
            };
            tD("visibilitychange", r11, { once: true, capture: true }), t12(() => {
              r11(), tM("visibilitychange", r11, { capture: true });
            });
          }
        })(() => {
          e12 || ((0, m.L)(), e12 = true);
        });
        let n10 = (0, h.V)(), r10 = n10.getUser();
        n10.addScopeListener((t12) => {
          let n11 = t12.getUser();
          (r10?.id !== n11?.id || r10?.ip_address !== n11?.ip_address) && (r10 = n11, e12 && (0, m.L)());
        }), "route" === t11 && (0, tu.f)(({ from: t12, to: n11 }) => {
          t12 !== n11 && ((0, m.M)({ ignoreDuration: true }), (0, m.L)(), e12 = true);
        });
      } };
    })()];
  }
  var r9 = e.i(191788);
  function r7(e10) {
    return (0, Y.d)(e10) && "nativeEvent" in e10 && "preventDefault" in e10 && "stopPropagation" in e10 ? "[SyntheticEvent]" : r6(e10);
  }
  function ae() {
    return et.document;
  }
  let at = _.f;
  function an(e10, t10) {
    let n10 = e10.querySelectorAll(`meta[name="${t10}"]`);
    return n10[n10.length - 1]?.getAttribute("content") || void 0;
  }
  function ar() {
    let e10 = ae(), t10 = e10 && an(e10, "sentry-trace");
    return e10 && t10 ? { sentryTrace: t10, baggage: an(e10, "baggage") } : void 0;
  }
  function aa() {
    let e10;
    return (d.default.env._sentryCacheComponents ?? at._sentryCacheComponents) === "true" && ae()?.readyState === "loading" && "u" > typeof MutationObserver && (e10 = et.performance?.getEntriesByType?.("navigation")[0], !e10?.serverTiming?.some((e11) => "sentry-trace" === e11.name));
  }
  function ai(e10, t10, n10) {
    let r10 = ae();
    if (!r10 || !aa()) return t10(), { giveUp: () => void 0 };
    let a2 = false, i2 = (e11) => {
      a2 || (a2 = true, clearTimeout(u2), s2.disconnect(), r10.removeEventListener("DOMContentLoaded", o2), e11());
    }, l2 = () => {
      let t11 = ar();
      return t11 && i2(() => e10(t11)), !!t11;
    }, o2 = () => {
      l2() || i2(t10);
    }, s2 = new MutationObserver(l2), u2 = void 0 === n10 ? void 0 : setTimeout(() => i2(t10), n10);
    return s2.observe(r10.documentElement, { childList: true, subtree: true }), r10.addEventListener("DOMContentLoaded", o2), { giveUp: () => i2(t10) };
  }
  function al(e10, t10) {
    let n10 = (0, ej.Z)(e10);
    if (n10?.traceId && n10.parentSpanId) return { context: { traceId: n10.traceId, spanId: n10.parentSpanId, traceFlags: +!!n10.parentSampled }, attributes: { [eg.aE]: t10 } };
  }
  function ao() {
    u?.giveUp();
  }
  function as(e10, t10, n10, r10) {
    let a2 = nc(e10, (function(e11, t11) {
      let n11 = ae(), r11 = n11 && an(n11, "sentry-cache-origin");
      if (!r11) return e11;
      let a3 = al(r11, "cache_origin"), i3 = a3?.context.traceFlags === 1, l3 = t11 ? "partially_static" : aa() ? void 0 : "static";
      return { ...e11, attributes: { ...e11.attributes, ...l3 && { "page.server_rendering.type": l3 } }, links: a3 && i3 ? [...e11.links ?? [], a3] : e11.links };
    })(t10, r10), r10), i2 = (0, h.d)(), { normalizedRequest: l2 } = i2.getScopeData().sdkProcessingMetadata;
    return l2 && i2.setSDKProcessingMetadata({ normalizedRequest: { ...l2, url: n10 } }), a2;
  }
  var au = e.i(203828);
  function ac(e10) {
    let t10 = et.__BUILD_MANIFEST?.sortedPages;
    if (t10) return t10.find((t11) => {
      let n10, r10, a2, i2 = (n10 = t11.split("/"), r10 = "", n10[n10.length - 1]?.match(/^\[\[\.\.\..+\]\]$/) && (n10.pop(), r10 = "(?:/(.+?))?"), a2 = n10.map((e11) => e11.replace(/^\[\.\.\..+\]$/, "(.+?)").replace(/^\[.*\]$/, "([^/]+?)")).join("/"), RegExp(`^${a2}${r10}(?:/)?$`));
      return e10.match(i2);
    });
  }
  let af = au.default.events ? au.default : au.default.default, ad = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
  function ap(...e10) {
    let t10 = "", n10 = false;
    for (let r10 = e10.length - 1; r10 >= -1 && !n10; r10--) {
      let a2 = r10 >= 0 ? e10[r10] : "/";
      a2 && (t10 = `${a2}/${t10}`, n10 = "/" === a2.charAt(0));
    }
    return t10 = (function(e11, t11) {
      let n11 = 0;
      for (let t12 = e11.length - 1; t12 >= 0; t12--) {
        let r10 = e11[t12];
        "." === r10 ? e11.splice(t12, 1) : ".." === r10 ? (e11.splice(t12, 1), n11++) : n11 && (e11.splice(t12, 1), n11--);
      }
      if (t11) for (; n11--; ) e11.unshift("..");
      return e11;
    })(t10.split("/").filter((e11) => !!e11), !n10).join("/"), (n10 ? "/" : "") + t10 || ".";
  }
  function ah(e10) {
    let t10 = 0;
    for (; t10 < e10.length && "" === e10[t10]; t10++) ;
    let n10 = e10.length - 1;
    for (; n10 >= 0 && "" === e10[n10]; n10--) ;
    return t10 > n10 ? [] : e10.slice(t10, n10 - t10 + 1);
  }
  let am = /\/_next\/static\/chunks\/(main-|main-app-|polyfills-|webpack-|framework-|framework\.)[0-9a-f]+\.js(:\d+)*$/;
  function ag(e10) {
    let t10, n10 = nw(e10.pathname);
    return ((e11) => {
      let t11 = (function() {
        if (!nv?._sentryRouteManifest || "string" != typeof nv._sentryRouteManifest) return null;
        let e12 = nv._sentryRouteManifest;
        if (ny && c === e12) return ny;
        nb.clear(), n_.clear();
        let t12 = { staticRoutes: [], dynamicRoutes: [] };
        try {
          if (t12 = JSON.parse(e12), !Array.isArray(t12.staticRoutes) || !Array.isArray(t12.dynamicRoutes)) return null;
          return ny = t12, c = e12, t12;
        } catch {
          return ng.f && v.h.warn("Could not extract route manifest"), null;
        }
      })();
      if (!t11) return;
      let n11 = e11.length > 1 && e11.endsWith("/") ? e11.slice(0, -1) : e11;
      if (n_.has(n11)) return n_.get(n11);
      let { staticRoutes: r10, dynamicRoutes: a2 } = t11;
      if (!Array.isArray(r10) || !Array.isArray(a2)) return;
      let i2 = (function(e12, t12, n12) {
        let r11 = [];
        if (t12.some((t13) => t13.path === e12)) return [e12];
        for (let t13 of n12) if (t13.regex) {
          let n13 = nT(t13.regex);
          n13?.test(e12) && r11.push(t13.path);
        }
        if (!e12.startsWith("/:")) {
          for (let t13 of n12) if (t13.hasOptionalPrefix && t13.regex) {
            let n13 = "/" === e12 ? "/SENTRY_OPTIONAL_PREFIX" : `/SENTRY_OPTIONAL_PREFIX${e12}`, a3 = nT(t13.regex);
            a3?.test(n13) && r11.push(t13.path);
          }
        }
        return r11;
      })(n11, r10, a2).sort(nk)[0];
      return n_.set(n11, i2), i2;
    })(n10) ?? ac((t10 = d.default.env._sentryBasePath ?? nS._sentryBasePath) && (n10 === t10 || n10.startsWith(`${t10}/`)) ? n10.slice(t10.length) || "/" : n10);
  }
  let av = _.f, ay = _.f;
  globalThis._sentryRouteManifest = '{"dynamicRoutes":[],"staticRoutes":[]}', globalThis._sentryNextJsVersion = "16.4.5";
  let ab = d.default.env.NEXT_PUBLIC_SENTRY_DSN, a_ = "production", aS = !!a_;
  !(function(e10) {
    let c2, p2, b2, S2, w2, E2, k2;
    !ng.f && e10.debug && (0, v.D)(() => {
      console.warn("[@sentry/nextjs] You have enabled `debug: true`, but Sentry debug logging was removed from your bundle (likely via `bundleSizeOptimizations.excludeDebugStatements: true` or `webpack.treeshake.removeDebugLogging: true`). Set that option to `false` to see Sentry debug output.");
    });
    let T2 = { environment: e10.environment || d.default.env.SENTRY_ENVIRONMENT || "production", defaultIntegrations: (b2 = r5(e10), ("u" < typeof __SENTRY_TRACING__ || __SENTRY_TRACING__) && b2.push((function(e11 = {}) {
      let c3 = ((e12 = {}) => {
        let o2, s2;
        "enableElementTiming" in e12 && (0, v.D)(() => {
          console.warn("[Sentry] `enableElementTiming` is deprecated and no longer has any effect. Use the standalone `elementTimingIntegration` instead.");
        });
        let u2 = et.document, { enableInp: c4, enableLongTask: f2, enableLongAnimationFrame: d2, webVitals: p4, beforeStartSpan: m3, idleTimeout: b3, finalTimeout: S3, childSpanTimeout: w3, markBackgroundSpan: E3, traceFetch: k3, traceXHR: T3, shouldCreateSpanForRequest: x3, enableHTTPTimings: P3, ignoreResourceSpans: C2, instrumentPageLoad: N2, instrumentNavigation: R2, instrumentBfcacheRestore: I2, detectRedirects: D2, linkPreviousTrace: M2, consistentTraceSampling: z2, enableReportPageLoaded: F2, onRequestSpanStart: $2, onRequestSpanEnd: j2 } = { ...nu, ...e12 }, U2 = ts();
        function G2(e13, t10, n10 = true, r10) {
          var a2, i2;
          let l2 = "pageload" === t10.op, o3 = t10.name, c5 = m3 ? m3(t10) : t10, f3 = (0, eu.X)(r10 || (0, ee.f)()), d3 = { [eg.eT]: f3?.pathname, ...f3 && !(0, eu.x)(f3) && { [eg.pK]: (0, J.H)(f3.href) }, ...c5.attributes };
          if (o3 !== c5.name && (d3[eg.HW] = "custom"), c5.attributes = d3, !n10) {
            let e14 = (0, Z.i)();
            e5({ ...c5, startTime: e14 }).end(e14);
            return;
          }
          let p5 = (function(e14, t11 = {}) {
            let n11, r11, a3 = (0, h.l)();
            e6(a3);
            let i3 = /* @__PURE__ */ new Map(), l3 = false, o4 = "externalFinish", s3 = !t11.disableAutoFinish, u3 = [], { idleTimeout: c6 = e9.idleTimeout, finalTimeout: f4 = e9.finalTimeout, childSpanTimeout: d4 = e9.childSpanTimeout, trimIdleSpanEndTimestamp: p6 = true } = t11, m4 = (0, h.d)();
            if (!a3 || !(0, ev.f)()) {
              let e15 = new eU.f({ traceId: m4.getPropagationContext().traceId });
              return (0, eV.q)(e15, m4, (0, h.V)()), e15;
            }
            let y2 = (0, eS.j)(), b4 = eZ(e14);
            function _3() {
              n11 && (clearTimeout(n11), n11 = void 0);
            }
            function S4() {
              r11 && (clearTimeout(r11), r11 = void 0);
            }
            function w4(e15) {
              _3(), n11 = setTimeout(() => {
                !l3 && 0 === i3.size && s3 && (o4 = "idleTimeout", b4.end(e15));
              }, c6);
            }
            function E4(e15) {
              S4(), r11 = setTimeout(() => {
                !l3 && s3 && (o4 = "heartbeatFailed", b4.end(e15));
              }, d4);
            }
            function k4(e15) {
              l3 = true, i3.clear(), u3.forEach((e16) => e16()), (0, e_._)(m4, y2);
              let t12 = (0, eS.U)(b4), { start_timestamp: n12 } = t12;
              if (!n12) return;
              t12.data[eg.QJ] || b4.setAttribute(eg.QJ, o4);
              let r12 = t12.status;
              r12 && "unknown" !== r12 || b4.setStatus({ code: eY.b }), v.h.log(`[Tracing] Idle span "${t12.op}" finished`);
              let a4 = (0, eS.C)(b4).filter((e16) => e16 !== b4), s4 = 0;
              a4.forEach((t13) => {
                t13.isRecording() && (t13.setStatus({ code: eY.r, message: "cancelled" }), t13.end(e15), g.f && v.h.log("[Tracing] Cancelling span since span ended early", JSON.stringify(t13, void 0, 2)));
                let { timestamp: n13 = 0, start_timestamp: r13 = 0 } = (0, eS.U)(t13), a5 = r13 <= e15, i4 = n13 - r13 <= (f4 + c6) / 1e3;
                if (g.f) {
                  let e16 = JSON.stringify(t13, void 0, 2);
                  a5 ? i4 || v.h.log("[Tracing] Discarding span since it finished after idle span final timeout", e16) : v.h.log("[Tracing] Discarding span since it happened after idle span was finished", e16);
                }
                (!i4 || !a5) && ((0, eS.W)(b4, t13), s4++);
              }), s4 > 0 && b4.setAttribute("sentry.idle_span_discarded_spans", s4);
            }
            return (0, e_._)((0, h.d)(), b4), g.f && v.h.log("[Tracing] Started span is an idle span"), b4.end = new Proxy(b4.end, { apply(e15, t12, n12) {
              if (a3.emit("beforeIdleSpanEnd", b4), (0, eU.p)(t12)) return;
              let [r12, ...i4] = n12, l4 = r12 || (0, Z.R)(), o5 = (0, eS.k)(l4), s4 = (0, eS.C)(b4).filter((e16) => e16 !== b4), u4 = (0, eS.U)(b4);
              if (!s4.length || !p6) return k4(o5), Reflect.apply(e15, t12, [o5, ...i4]);
              let c7 = a3.getOptions().ignoreSpans, d5 = s4?.reduce((e16, t13) => {
                let n13 = (0, eS.U)(t13);
                return !n13.timestamp || c7 && eb({ description: n13.description, op: n13.op, attributes: n13.data }, c7) ? e16 : e16 ? Math.max(e16, n13.timestamp) : n13.timestamp;
              }, void 0), h2 = u4.start_timestamp, m5 = Math.min(h2 ? h2 + f4 / 1e3 : 1 / 0, Math.max(h2 || -1 / 0, Math.min(o5, d5 || 1 / 0)));
              return k4(m5), Reflect.apply(e15, t12, [m5, ...i4]);
            } }), u3.push(a3.on("spanStart", (e15) => {
              var t12;
              !(l3 || e15 === b4 || (0, eS.l)(e15).end_timestamp || e15 instanceof eQ && e15.isStandaloneSpan()) && (0, eS.C)(b4).includes(e15) && (t12 = e15.spanContext().spanId, _3(), i3.set(t12, true), E4((0, Z.R)() + d4 / 1e3));
            })), u3.push(a3.on("spanEnd", (e15) => {
              if (!l3) {
                var t12;
                t12 = e15.spanContext().spanId, i3.has(t12) && i3.delete(t12), 0 === i3.size && (w4((0, Z.R)() + c6 / 1e3), S4());
              }
            })), u3.push(a3.on("idleSpanEnableAutoFinish", (e15) => {
              e15 === b4 && (s3 = true, w4(), i3.size && E4());
            })), t11.disableAutoFinish || w4(), setTimeout(() => {
              l3 || (b4.setStatus({ code: eY.r, message: "deadline_exceeded" }), o4 = "finalTimeout", b4.end());
            }, f4), b4;
          })(c5, { idleTimeout: b3, finalTimeout: S3, childSpanTimeout: w3, disableAutoFinish: l2, trimIdleSpanEndTimestamp: !F2 });
          function _2() {
            u2 && ["interactive", "complete"].includes(u2.readyState) && (e13.emit("idleSpanEnableAutoFinish", p5), u2.removeEventListener("readystatechange", _2));
          }
          l2 && F2 && (s2 = p5), a2 = e13, i2 = p5, (0, y.O)(a2, nh, i2), l2 && !F2 && u2 && (u2.addEventListener("readystatechange", _2), _2());
        }
        return { name: "BrowserTracing", setup(e13) {
          if (U2) {
            tw && v.h.log("[Tracing] Skipping browserTracingIntegration setup for bot user agent.");
            return;
          }
          function t10() {
            let e14 = (0, eS.j)(), t11 = e14 && (0, eS.e)(e14);
            if (t11) {
              let e15 = "internal_error";
              g.f && v.h.log(`[Tracing] Root span: ${e15} -> Global error occurred`), t11.setStatus({ code: eY.r, message: e15 });
            }
          }
          if (ti || (ti = true, te(t10), tr(t10)), d2 && _.f.PerformanceObserver && PerformanceObserver.supportedEntryTypes?.includes("long-animation-frame") ? new PerformanceObserver((e14) => {
            let t11 = (0, eS.j)();
            if (t11) for (let n11 of e14.getEntries()) {
              let e15 = (0, tc.f)(n11.startTime);
              if (!e15 || !n11.scripts[0]) continue;
              let { start_timestamp: r10, attributes: { [eg.PV]: a2 } } = (0, eS.l)(t11);
              if ("navigation" === a2 && r10 && e15 < r10) continue;
              let i2 = tm(n11.duration), l2 = { [eg.Bx]: "auto.ui.browser.metrics" }, { invoker: o3, invokerType: s3, sourceURL: u3, sourceFunctionName: c5, sourceCharPosition: f3 } = n11.scripts.reduce((e16, t12) => t12.duration > e16.duration ? t12 : e16);
              l2[eg.ZC] = o3, l2[eg.FO] = s3, u3 && (l2[eg.kL] = u3), c5 && (l2[eg.ZA] = c5), -1 !== f3 && (l2[eg.A6] = f3), tp(t11, e15, e15 + i2, { name: Q, op: "ui.long_animation_frame", attributes: l2 });
            }
          }).observe({ type: "long-animation-frame", buffered: true }) : f2 && (0, tf.c)("longtask", ({ entries: e14 }) => {
            let t11 = (0, eS.j)();
            if (!t11) return;
            let { attributes: n11, start_timestamp: r10 } = (0, eS.l)(t11);
            for (let a2 of e14) {
              let e15 = (0, tc.f)(a2.startTime);
              if (!e15) continue;
              let i2 = tm(a2.duration);
              "navigation" === n11[eg.PV] && r10 && e15 < r10 || tp(t11, e15, e15 + i2, { name: Q, op: "ui.long_task", attributes: { [eg.Bx]: "auto.ui.browser.metrics" } });
            }
          }), D2 && u2) {
            let e14 = () => {
              o2 = (0, Z.R)();
            };
            addEventListener("click", e14, { capture: true }), addEventListener("keydown", e14, { capture: true, passive: true });
          }
          function n10() {
            let t11 = e13[nh];
            t11 && !(0, eS.l)(t11).end_timestamp && (tw && v.h.log(`[Tracing] Finishing current active span with op: ${(0, eS.l)(t11).attributes[eg.PV]}`), t11.setAttribute(eg.QJ, "cancelled"), t11.end());
          }
          e13.on("beforeIdleSpanEnd", (t11) => {
            var n11, r10;
            if (e13[nh] !== t11) return;
            !(function(e14, t12) {
              let n12 = th();
              if (!n12?.getEntries) return;
              let { spanStreamingEnabled: r11, ignoreResourceSpans: a3 } = t12, i3 = n12.getEntries(), { attributes: l2, start_timestamp: o3 } = (0, eS.l)(e14);
              i3.slice(ty).forEach((t13) => {
                var n13, i4, s3, u3, c5, f3;
                let d3 = (0, tc.f)(t13.startTime);
                if (!d3) return;
                let p5 = tm(Math.max(0, t13.duration));
                if ("navigation" !== l2[eg.PV] || !o3 || !(d3 < o3)) switch (t13.entryType) {
                  case "navigation":
                    tS(n13 = e14, i4 = t13, "unloadEvent", s3 = r11), tS(n13, i4, "redirect", s3), tS(n13, i4, "domContentLoadedEvent", s3), tS(n13, i4, "loadEvent", s3), tS(n13, i4, "connect", s3), tS(n13, i4, "secureConnection", s3), tS(n13, i4, "fetch", s3), tS(n13, i4, "domainLookup", s3), (function(e15, t14, n14) {
                      let r12 = tb(t14, t14.requestStart), a4 = tb(t14, t14.responseEnd), i5 = tb(t14, t14.responseStart);
                      if (t14.responseEnd) {
                        let l3 = (0, J.H)(t14.name);
                        tp(e15, r12, a4, { name: n14 ? K[B] : l3, attributes: { [eg.PV]: B, [eg.Bx]: "auto.ui.browser.metrics", [eg.pK]: l3 } }), tp(e15, i5, a4, { name: n14 ? K[H] : l3, attributes: { [eg.PV]: H, [eg.Bx]: "auto.ui.browser.metrics", [eg.pK]: l3 } });
                      }
                    })(n13, i4, s3);
                    break;
                  case "paint":
                    u3 = e14, c5 = t13, tp(u3, f3 = d3, f3 + p5, { name: c5.name, attributes: { [eg.PV]: "browser.paint", [eg.Bx]: "auto.resource.browser.metrics", [eg.HZ]: c5.name } });
                    break;
                  case "resource":
                    !(function(e15, t14, n14, r12, a4, i5, l3) {
                      var o4, s4;
                      if ("xmlhttprequest" === t14.initiatorType || "fetch" === t14.initiatorType) return;
                      let u4 = t14.initiatorType ? `resource.${t14.initiatorType}` : "resource.other";
                      if (i5?.includes(u4)) return;
                      let c6 = { [eg.Bx]: "auto.resource.browser.metrics" }, f4 = (0, eu.h)(n14);
                      f4.protocol && (c6[eg.M1] = f4.protocol.split(":").pop());
                      let d4 = f4.host?.replace(/^.*@/, "");
                      d4 && (c6[eg.sk] = d4);
                      let p6 = d4?.replace(/:\d+$/, "");
                      p6 && (c6[eg.G1] = p6), c6[eg.GE] = n14.includes(tl.f.location.origin);
                      let h2 = (0, J.H)(n14);
                      c6[eg.pK] = h2, o4 = t14, s4 = c6, [["responseStatus", eg.SQ], ["transferSize", eg.Y5], ["encodedBodySize", eg.z3], ["decodedBodySize", eg.gH], ["renderBlockingStatus", eg.Dk], ["deliveryType", "http.response_delivery_type"]].forEach(([e16, t15]) => {
                        let n15 = o4[e16];
                        null != n15 && ("number" == typeof n15 && n15 < 2147483647 || "string" == typeof n15) && (s4[t15] = n15);
                      });
                      let m4 = { ...c6, ...tv(t14) };
                      tp(e15, r12, r12 + a4, { name: l3 ? p6 || "Resource" : h2.replace(tl.f.location.origin, ""), op: u4, attributes: m4 });
                    })(e14, t13, t13.name, d3, p5, a3, r11);
                }
              }), ty = Math.max(i3.length - 1, 0), (function(e15, t13) {
                let n13 = tl.f.navigator;
                if (!n13) return;
                let r12 = n13.connection;
                r12 && (r12.effectiveType && e15.setAttribute(t13 ? eg.Qd : eg.ge, r12.effectiveType), r12.type && e15.setAttribute(t13 ? eg.ry : eg.xz, r12.type), td(r12.rtt) && (t13 ? e15.setAttribute(eg._G, r12.rtt) : "pageload" === (0, eS.l)(e15).attributes[eg.PV] && eB("connection.rtt", r12.rtt, "millisecond"))), td(n13.deviceMemory) && (t13 ? e15.setAttribute(eg.w6, n13.deviceMemory) : e15.setAttribute(eg.E, `${n13.deviceMemory} GB`)), td(n13.hardwareConcurrency) && (t13 ? e15.setAttribute(eg.XW, n13.hardwareConcurrency) : e15.setAttribute(eg.ie, String(n13.hardwareConcurrency)));
              })(e14, r11);
            })(t11, { ignoreResourceSpans: C2, spanStreamingEnabled: A(e13) }), n11 = e13, r10 = void 0, (0, y.O)(n11, nh, r10);
            let a2 = (0, h.d)(), i2 = a2.getPropagationContext();
            a2.setPropagationContext({ ...i2, traceId: t11.spanContext().traceId, sampled: (0, eS.S)(t11), dsc: (0, ek.O)(t11) }), s2 === t11 && (s2 = void 0);
          }), e13.on("startNavigationSpan", (t11, r10) => {
            if ((0, h.l)() !== e13) return;
            if (r10?.isRedirect) {
              tw && v.h.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), G2(e13, { op: "navigation.redirect", ...t11 }, false, r10.url);
              return;
            }
            o2 = void 0, n10();
            let a2 = (0, h.d)();
            a2.setPropagationContext({ traceId: (0, e$.u)(), sampleRand: Math.random(), propagationSpanId: (0, ev.f)() ? void 0 : (0, e$.d)() }), a2.setSDKProcessingMetadata({ normalizedRequest: void 0 }), G2(e13, { op: L, ...t11, parentSpan: null }, true, r10?.url);
          }), e13.on("startPageLoadSpan", (t11, r10 = {}) => {
            if ((0, h.l)() !== e13) return;
            n10();
            let a2 = r10.sentryTrace || nd("sentry-trace") || np("sentry-trace"), i2 = r10.baggage || nd("baggage") || np("baggage"), l2 = (0, ej.C)(a2, i2), o3 = (0, h.d)();
            o3.setPropagationContext(l2), (0, ev.f)() || (o3.getPropagationContext().propagationSpanId = (0, e$.d)());
            let s3 = el(e13);
            o3.setSDKProcessingMetadata({ normalizedRequest: { ...s3, url: (0, J.H)(s3.url, e13) } }), G2(e13, { op: O, ...t11 });
          }), e13.on("endPageloadSpan", () => {
            F2 && s2 && (s2.setAttribute(eg.QJ, "reportPageLoaded"), s2.end());
          }), et.addEventListener?.("pagehide", () => {
            let t11 = e13[nh];
            t11 && !(0, eS.l)(t11).end_timestamp && (t11.setAttribute(eg.QJ, "documentHidden"), t11.end()), e13.flush();
          });
        }, afterAllSetup(e13) {
          if (U2) return;
          if (e6(e13), e13.addIntegration && !e13.getIntegrationByName?.(t1)) {
            let o3 = p4?.ignore ?? [];
            e13.addIntegration(((e14 = {}) => {
              let { ignore: o4 = [], softNavigations: s4 = true, bfcacheNavigations: u3 = true } = e14, c5 = new Set(o4);
              return { name: t1, setup(e15) {
                let o5 = A(e15), f3 = s4 && o5 && tL(), d3 = u3 && o5, p5 = f3 || d3;
                f3 && ((0, tf.R)(), (function(e16) {
                  if (tA || !tL()) return;
                  tA = true;
                  let a2 = (e17) => {
                    e17.isTrusted && (r = e17.timeStamp);
                  };
                  tl.f.addEventListener("click", a2, { capture: true, passive: true }), tl.f.addEventListener("keydown", a2, { capture: true, passive: true }), e16.on("spanStart", (e17) => {
                    if ((0, eS.l)(e17).attributes?.[eg.PV] !== "navigation") return;
                    t = void 0;
                    let a3 = r;
                    if (null != a3) {
                      if (n?.interactionTimestamp === a3) {
                        tN.set(n.interactionId, e17), n = void 0;
                        return;
                      }
                      t = { span: e17, interactionTimestamp: a3 };
                    }
                  });
                  let i2 = ({ entries: e17 }) => {
                    for (let a3 of e17) {
                      if (!(0, tf.p)(a3) || !a3.interactionId) continue;
                      let e18 = t;
                      if (e18 && tO(a3.startTime, e18.interactionTimestamp)) {
                        tN.set(a3.interactionId, e18.span), t = void 0;
                        continue;
                      }
                      !tN.get(a3.interactionId) && null != r && tO(a3.startTime, r) && (n = { interactionId: a3.interactionId, interactionTimestamp: r });
                    }
                  };
                  (0, tf.c)("event", i2), (0, tf.c)("first-input", i2), (0, tf.c)("soft-navigation", ({ entries: e17 }) => {
                    for (let t10 of e17) {
                      let e18 = tN.get(t10.interactionId);
                      if (!e18) {
                        ec.f && v.h.log(`[SoftNav] No navigation span found for soft navigation ${t10.navigationId}`, t10);
                        continue;
                      }
                      tR.set(t10.navigationId, e18), e18.setAttribute(eg.sq, t10.navigationId);
                    }
                  });
                })(e15)), d3 && (0, tf.V)();
                let h2 = !o5 && !c5.has("cls"), m4 = !o5 && !c5.has("lcp"), g2 = (function({ trackCls: e16, trackLcp: t10 }) {
                  if (th() && (0, Z.D)()) {
                    let n10 = t10 ? (0, tf.O)(({ metric: e17 }) => {
                      let t11 = e17.entries[e17.entries.length - 1];
                      t11 && tI(e17.value) && (tB.lcp = { value: e17.value, unit: "millisecond" }, a = t11);
                    }, true) : void 0, r10 = e16 ? (0, tf.u)(({ metric: e17 }) => {
                      let t11 = e17.entries[e17.entries.length - 1];
                      t11 && (tB.cls = { value: e17.value, unit: "" }, i = t11);
                    }, true) : void 0, o6 = (0, tf.$)(({ metric: e17 }) => {
                      l = e17.navigationType, e17.entries[e17.entries.length - 1] && (tB.ttfb = { value: e17.value, unit: "millisecond" });
                    }), s5 = (0, tf.q)(({ metric: e17 }) => {
                      l = e17.navigationType, tB.fcp = { value: e17.value, unit: "millisecond" };
                    }), u4 = (0, tf.c)("paint", ({ entries: e17 }) => {
                      let t11 = (() => {
                        if (tl.f.document && t$ < 0) {
                          let e18 = tF();
                          t$ = (tl.f.document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").filter((t12) => "hidden" === t12.name && t12.startTime > e18)[0]?.startTime) ?? (tl.f.document?.visibilityState !== "hidden" || tl.f.document?.prerendering ? 1 / 0 : 0), tD("visibilitychange", tU, true), tD("prerenderingchange", tU, true);
                        }
                        return { get firstHiddenTime() {
                          return t$;
                        }, onHidden(e18) {
                          tj.add(e18);
                        } };
                      })();
                      for (let n11 of e17) "first-paint" === n11.name && n11.startTime < t11.firstHiddenTime && (tB.fp = { value: n11.startTime, unit: "millisecond" });
                    });
                    return () => {
                      o6(), s5(), u4(), n10?.(), r10?.();
                    };
                  }
                  return () => void 0;
                })({ trackCls: h2, trackLcp: m4, client: e15 }), y2 = /* @__PURE__ */ new WeakSet();
                e15.on("afterStartPageLoadSpan", (e16) => {
                  y2.add(e16);
                }), e15.on("spanEnd", (e16) => {
                  y2.delete(e16) && (g2(), (function(e17, t10) {
                    let n10 = (0, Z.D)();
                    if (!th()?.getEntries || !n10) return tH();
                    let { spanStreamingEnabled: r10, recordClsOnPageloadSpan: o6, recordLcpOnPageloadSpan: s5 } = t10, u4 = tm(n10);
                    if ("pageload" === (0, eS.l)(e17).attributes[eg.PV]) {
                      let n11;
                      if ((function(e18) {
                        let t11 = tz(false);
                        if (!t11) return;
                        let { responseStart: n12, requestStart: r11 } = t11;
                        r11 <= n12 && (e18["ttfb.requestTime"] = { value: n12 - r11, unit: "millisecond" });
                      })(tB), (n11 = tB.fp) && (n11.value = Math.max(n11.value - tF(), 0)), r10) {
                        let t11 = (t12, n12, r11) => {
                          let a2 = r11 ?? `browser.web_vital.${t12}.value`;
                          e17.setAttribute(a2, n12), ec.f && v.h.log("Setting web vital attribute", { [a2]: n12 }, "on pageload span");
                        };
                        ["ttfb", "fp", "fcp"].forEach((e18) => {
                          tB[e18] && t11(e18, tB[e18].value);
                        }), tB["ttfb.requestTime"] && t11("ttfb.requestTime", tB["ttfb.requestTime"].value, eg.M6);
                      } else {
                        var c6, f4;
                        o6 || delete tB.cls, s5 || delete tB.lcp, Object.entries(tB).forEach(([t11, n12]) => {
                          eB(t11, n12.value, n12.unit, e17);
                        }), c6 = e17, f4 = t10, a && f4.recordLcpOnPageloadSpan && (a.element && c6.setAttribute(eg.pC, (0, tE.f)(a.element)), a.id && c6.setAttribute(eg.dW, a.id), a.url && c6.setAttribute(eg.Ny, (0, J.H)(a.url.trim()).slice(0, 200)), null != a.loadTime && c6.setAttribute(eg.tP, a.loadTime), null != a.renderTime && c6.setAttribute(eg.TJ, a.renderTime), c6.setAttribute(eg.U, a.size)), i?.sources && f4.recordClsOnPageloadSpan && i.sources.forEach((e18, t11) => c6.setAttribute(`cls.source.${t11 + 1}`, (0, tE.f)(e18.node)));
                      }
                      l && e17.setAttribute(eg.aM, l), e17.setAttribute(r10 ? eg.LE : eg.OV, u4), e17.setAttribute(r10 ? eg.qP : eg.bt, tF());
                    }
                    tH();
                  })(e16, { recordClsOnPageloadSpan: h2, recordLcpOnPageloadSpan: m4, spanStreamingEnabled: o5 }));
                }), o5 && (c5.has("lcp") || (function(e16, t10 = false) {
                  let n10, r10;
                  if (!tg("largest-contentful-paint")) return;
                  if (t10) return tX(e16, tf.O, (e17, t11, n11) => {
                    let r11 = e17.entries[e17.entries.length - 1];
                    tK(e17.value, r11, t11, n11, e17.navigationType, e17.navigationStartTime);
                  });
                  let a2 = 0, i2 = (0, tf.O)(({ metric: e17 }) => {
                    r10 = e17.navigationType;
                    let t11 = e17.entries[e17.entries.length - 1];
                    t11 && tI(e17.value) && (a2 = e17.value, n10 = t11);
                  }, true);
                  tV(e16, (e17) => {
                    tK(a2, n10, e17, void 0, r10), i2();
                  });
                })(e15, p5), c5.has("cls") || (function(e16, t10 = false) {
                  let n10, r10;
                  if (!tg("layout-shift")) return;
                  if (t10) return tX(e16, tf.u, (e17, t11, n11) => {
                    let r11 = e17.entries[e17.entries.length - 1];
                    tY(e17.value, r11, t11, n11, e17.navigationType, e17.navigationStartTime);
                  });
                  let a2 = 0, i2 = (0, tf.u)(({ metric: e17 }) => {
                    r10 = e17.navigationType;
                    let t11 = e17.entries[e17.entries.length - 1];
                    t11 && (a2 = e17.value, n10 = t11);
                  }, true);
                  tV(e16, (e17) => {
                    tY(a2, n10, e17, void 0, r10), i2();
                  });
                })(e15, p5)), c5.has("inp") || (function(e16, t10 = false) {
                  if (!th() || !(0, Z.D)()) return;
                  let n10 = !A(e16);
                  t10 ? tX(e16, tf.w, (e17, t11, r10) => {
                    tJ(e17) && t0(e17.value, tZ(e17), n10, t11, r10, e17);
                  }) : (0, tf.w)(({ metric: e17 }) => {
                    tJ(e17) && t0(e17.value, tZ(e17), n10, void 0, void 0, e17);
                  });
                })(e15, p5);
              }, afterAllSetup() {
                c5.has("inp") || (function() {
                  let e15 = Object.keys(tC);
                  function t10(e16) {
                    let t11 = e16.target;
                    if (!t11) return;
                    let n11 = (0, tE.f)(t11), r10 = Math.round(e16.timeStamp);
                    if (n11 && n11 !== tx && !tP.has(r10) && (tP.set(r10, n11), tP.size > 50)) {
                      let e17 = tP.keys().next().value;
                      void 0 !== e17 && tP.delete(e17);
                    }
                  }
                  (0, eP.f)() && e15.forEach((e16) => {
                    tl.f.addEventListener(e16, t10, { capture: true, passive: true });
                  });
                  let n10 = ({ entries: e16 }) => {
                    let t11 = (0, eS.j)(), n11 = t11 && (0, eS.e)(t11);
                    e16.forEach((e17) => {
                      if (!(0, tf.p)(e17)) return;
                      let t12 = e17.interactionId;
                      if (null == t12 || tT.has(t12)) return;
                      let r10 = e17.target ? (0, tE.f)(e17.target) : (function(e18) {
                        let t13 = Math.round(e18.startTime), n12 = tP.get(t13);
                        if (!n12) for (let e19 = -5; e19 <= 5; e19++) {
                          let r11 = tP.get(t13 + e19);
                          if (r11) {
                            n12 = r11;
                            break;
                          }
                        }
                        return n12 || tx;
                      })(e17);
                      if (tk.length > 10) {
                        let e18 = tk.shift();
                        tT.delete(e18);
                      }
                      tk.push(t12), tT.set(t12, { span: n11, elementName: r10 });
                    });
                  };
                  (0, tf.c)("event", n10), (0, tf.c)("first-input", n10);
                })();
              } };
            })({ ...p4, ignore: c4 || o3.includes("inp") ? o3 : [...o3, "inp"] }));
          }
          let s3 = (0, ee.f)();
          "off" !== M2 && (function(e14, { linkPreviousTrace: t10, consistentTraceSampling: n10 }) {
            let r10 = "session-storage" === t10, a2 = r10 ? (function() {
              try {
                let e15 = et.sessionStorage?.getItem(t2);
                return JSON.parse(e15);
              } catch {
                return;
              }
            })() : void 0;
            e14.on("spanStart", (e15) => {
              if ((0, eS.e)(e15) !== e15) return;
              let t11 = (0, h.d)().getPropagationContext();
              a2 = (function(e16, t12, n11) {
                let r11 = (0, eS.l)(t12), a3 = { spanContext: t12.spanContext(), startTimestamp: r11.start_timestamp, sampleRate: (function() {
                  try {
                    let e17 = Number(r11.attributes[eM.s] ?? n11.dsc?.sample_rate);
                    return Number.isNaN(e17) ? 0 : e17;
                  } catch {
                    return 0;
                  }
                })(), sampleRand: n11.sampleRand };
                if (!e16) return a3;
                let i3 = e16.spanContext;
                return i3.traceId === r11.trace_id ? e16 : (Date.now() / 1e3 - e16.startTimestamp <= 3600 && (tw && v.h.log(`Adding previous_trace \`${JSON.stringify(i3)}\` link to span \`${JSON.stringify({ op: r11.attributes[eg.PV], ...t12.spanContext() })}\``), t12.addLink({ context: i3, attributes: { [eg.aE]: "previous_trace" } }), t12.setAttribute("sentry.previous_trace", `${i3.traceId}-${i3.spanId}-${+!!t3(i3)}`)), a3);
              })(a2, e15, t11), r10 && (function(e16) {
                try {
                  et.sessionStorage.setItem(t2, JSON.stringify(e16));
                } catch (e17) {
                  tw && v.h.warn("Could not store previous trace in sessionStorage", e17);
                }
              })(a2);
            });
            let i2 = true;
            n10 && e14.on("beforeSampling", (e15) => {
              if (!a2) return;
              let t11 = (0, h.d)(), n11 = t11.getPropagationContext();
              if (i2 && n11.parentSpanId) {
                i2 = false;
                return;
              }
              t11.setPropagationContext({ ...n11, dsc: { ...n11.dsc, sample_rate: String(a2.sampleRate), sampled: String(t3(a2.spanContext)) }, sampleRand: a2.sampleRand }), e15.parentSampled = t3(a2.spanContext), e15.parentSampleRate = a2.sampleRate, e15.spanAttributes = { ...e15.spanAttributes, [eM.t]: a2.sampleRate };
            });
          })(e13, { linkPreviousTrace: M2, consistentTraceSampling: z2 }), et.location && (N2 && nc(e13, { name: A(e13) ? q : et.location.pathname, attributes: { [eg.HW]: "url", [eg.Bx]: "auto.pageload.browser" } }), R2 && (0, tu.f)(({ to: t10, from: n10 }) => {
            var r10, a2;
            let i2, l2;
            if (void 0 === n10 && void 0 !== s3 && -1 !== s3.indexOf(t10)) {
              s3 = void 0;
              return;
            }
            s3 = void 0;
            let u3 = (0, eu.X)(t10), c5 = e13[nh], f3 = c5 && D2 && (r10 = c5, a2 = o2, i2 = (0, eS.l)(r10), !((l2 = (0, Z.i)()) - i2.start_timestamp > 1.5) && (!a2 || !(l2 - a2 <= 1.5)));
            nf(e13, { name: A(e13) ? V : u3?.pathname || et.location.pathname, attributes: { [eg.HW]: "url", [eg.Bx]: "auto.navigation.browser" } }, { url: t10, isRedirect: f3 });
          }), I2 && et.addEventListener?.("pageshow", (t10) => {
            t10.persisted && (s3 = void 0, nf(e13, { name: A(e13) ? V : et.location?.pathname || "/", attributes: { [eg.HW]: "url", [eg.Bx]: "auto.navigation.browser.bfcache", [eg.aM]: "back-forward-cache" } }, { url: et.location?.href }));
          })), E3 && (et.document ? et.document.addEventListener("visibilitychange", () => {
            let e14 = (0, eS.j)();
            if (!e14) return;
            let t10 = (0, eS.e)(e14);
            if (et.document.hidden && t10) {
              let e15 = "cancelled", { attributes: { [eg.PV]: n10 }, status: r10 } = (0, eS.l)(t10);
              tw && v.h.log(`[Tracing] Transaction: ${e15} -> since tab moved to the background, op: ${n10}`), "ok" === r10 && t10.setStatus({ code: eY.r, message: e15 }), t10.setAttribute(eg.uY, "document.hidden"), t10.end();
            }
          }) : tw && v.h.warn("[Tracing] Could not set up background tab detection due to lack of global document")), (function(e14, t10) {
            let { traceFetch: n10, traceXHR: r10, shouldCreateSpanForRequest: a2, enableHTTPTimings: i2, tracePropagationTargets: l2, onRequestSpanStart: o3, onRequestSpanEnd: s4 } = { ...no, ...t10 }, u3 = "function" == typeof a2 ? a2 : (e15) => true, c5 = (e15) => (function(e16, t11) {
              let n11 = (0, ee.f)();
              if (n11) {
                let r11, a3;
                try {
                  r11 = new URL(e16, n11), a3 = new URL(n11).origin;
                } catch {
                  return false;
                }
                let i3 = r11.origin === a3;
                return t11 ? nn(r11.toString(), t11) || i3 && nn(r11.pathname, t11) : i3;
              }
              {
                let n12 = !!e16.match(/^\/(?!\/)/);
                return t11 ? nn(e16, t11) : n12;
              }
            })(e15, l2), f3 = {}, d3 = e14.getOptions().propagateTraceparent;
            n10 && t8((t11) => {
              let n11 = (function(e15, t12, n12, r11, a3) {
                if (!e15.fetchData) return;
                let { method: i3, url: l3 } = e15.fetchData, o4 = (0, ev.f)() && t12(l3);
                if (e15.endTimestamp) {
                  var s5, u4, c6;
                  let t13 = e15.fetchData.__span;
                  if (!t13) return;
                  let n13 = r11[t13];
                  n13 && (o4 && ((function(e16, t14) {
                    if (t14.response) {
                      (0, eY.x)(e16, t14.response.status);
                      let n14 = t14.response?.headers?.get("content-length");
                      if (n14) {
                        let t15 = parseInt(n14);
                        t15 > 0 && e16.setAttribute(eg.z3, t15);
                      }
                    } else t14.error && e16.setStatus({ code: eY.r, message: "internal_error" });
                    e16.end();
                  })(n13, e15), s5 = n13, u4 = e15, c6 = a3, c6?.onRequestSpanEnd?.(s5, { headers: u4.response?.headers, error: u4.error })), delete r11[t13]);
                  return;
                }
                let { spanOrigin: f4 = "auto.http.browser", propagateTraceparent: d4 = false, urlBase: p5 } = a3 ?? {}, m4 = (0, h.l)(), g2 = !!(0, eS.j)(), v2 = g2 || !!m4 && A(m4), y2 = o4 && v2 ? eZ((function(e16, t13, n13, r12, a4) {
                  let i4 = !!r12 && A(r12), l4 = (0, eu.j)(e16, a4);
                  if (e16.startsWith("data:")) {
                    let a5 = (0, eu.i)(e16);
                    return { name: i4 ? t13 : `${t13} ${a5}`, attributes: ne(e16, void 0, t13, n13, r12, l4) };
                  }
                  let o5 = (0, eu.X)(e16), s6 = o5 ? (0, eu.z)(o5) : e16;
                  return { name: i4 ? l4 ? `${t13} ${l4}` : t13 : `${t13} ${s6}`, attributes: ne(e16, o5, t13, n13, r12, l4) };
                })(l3, i3, f4, m4, p5)) : new eU.f(), b4 = e4(y2) && g2 ? void 0 : y2;
                if (o4 && !v2 && m4?.recordDroppedEvent("no_parent_span", "span"), e15.fetchData.__span = y2.spanContext().spanId, r11[y2.spanContext().spanId] = y2, n12(e15.fetchData.url)) {
                  let t13 = e15.args[0], n13 = { ...e15.args[1] || {} }, r12 = (function(e16, t14, n14, r13) {
                    var a4, i4;
                    let l4 = t9({ span: n14, propagateTraceparent: r13 }), o5 = l4["sentry-trace"], s6 = l4.baggage, u5 = l4.traceparent;
                    if (!o5) return;
                    let c7 = t14.headers || ((0, Y.G)(e16) ? e16.headers : void 0);
                    if (!c7) return { "sentry-trace": o5, ...s6 && { baggage: s6 }, ...u5 && { traceparent: u5 } };
                    if (a4 = c7, "u" > typeof Headers && (0, Y.v)(a4, Headers)) {
                      let e17 = new Headers(c7);
                      if (e17.get("sentry-trace") || e17.set("sentry-trace", o5), r13 && u5 && !e17.get("traceparent") && e17.set("traceparent", u5), s6) {
                        let t15 = e17.get("baggage");
                        t15 ? t7(t15) || e17.set("baggage", `${t15},${s6}`) : e17.set("baggage", s6);
                      }
                      return e17;
                    }
                    if (Array.isArray(i4 = c7) && i4.every((e17) => Array.isArray(e17) && 2 === e17.length && "string" == typeof e17[0])) {
                      let e17 = [...c7];
                      e17.find((e18) => "sentry-trace" === e18[0]) || e17.push(["sentry-trace", o5]), r13 && u5 && !e17.find((e18) => "traceparent" === e18[0]) && e17.push(["traceparent", u5]);
                      let t15 = c7.find((e18) => "baggage" === e18[0] && "string" == typeof e18[1] && t7(e18[1]));
                      return s6 && !t15 && e17.push(["baggage", s6]), e17;
                    }
                    {
                      let e17 = "sentry-trace" in c7 ? c7["sentry-trace"] : void 0, t15 = "traceparent" in c7 ? c7.traceparent : void 0, n15 = "baggage" in c7 ? c7.baggage : void 0, a5 = n15 ? Array.isArray(n15) ? [...n15] : [n15] : [], i5 = n15 && (Array.isArray(n15) ? n15.find((e18) => t7(e18)) : t7(n15));
                      s6 && !i5 && a5.push(s6);
                      let l5 = Object.assign({}, c7, { "sentry-trace": e17 ?? o5, ...a5.length > 0 && { baggage: a5.join(",") } });
                      return r13 && u5 && !t15 && (l5.traceparent = u5), l5;
                    }
                  })(t13, n13, (0, ev.f)() && v2 ? b4 : void 0, d4);
                  r12 && (e15.args[1] = n13, n13.headers = r12);
                }
                if (m4) {
                  let t13 = { input: e15.args, response: e15.response, startTimestamp: e15.startTimestamp, endTimestamp: e15.endTimestamp };
                  m4.emit("beforeOutgoingRequestSpan", y2, t13);
                }
                return y2;
              })(t11, u3, c5, f3, { propagateTraceparent: d3, onRequestSpanEnd: s4, urlBase: et.location?.href });
              if (n11) {
                let r11 = ni(t11.fetchData.url), a3 = r11 ? (0, eu.h)(r11).host?.replace(/^.*@/, "") : void 0, l3 = r11 ? (0, eu.i)(r11) : void 0;
                n11.setAttributes({ [eg.pK]: (0, J.H)(l3), [eg.sk]: a3 }), i2 && ns(n11, e14), o3?.(n11, { headers: t11.headers });
              }
            }), r10 && (0, nr.r)((t11) => {
              let n11 = (function(e15, t12, n12, r11, a3, i3) {
                let l3 = e15.xhr, o4 = l3?.[nr.H];
                if (!l3 || l3.__sentry_own_request__ || !o4) return;
                let { url: s5, method: u4 } = o4, c6 = (0, ev.f)() && t12(s5);
                if (e15.endTimestamp) {
                  let t13 = l3.__sentry_xhr_span_id__;
                  if (!t13) return;
                  let n13 = r11[t13];
                  n13 && (c6 && void 0 !== o4.status_code && ((0, eY.x)(n13, o4.status_code), n13.end(), i3?.(n13, { headers: nl((0, na.K)(l3)), error: e15.error })), delete r11[t13]);
                  return;
                }
                let f4 = ni(s5), d4 = f4 ? (0, eu.h)(f4) : (0, eu.h)(s5), p5 = f4 ? (0, eu.i)(f4) : void 0, m4 = (0, eu.i)((0, eu.B)(s5)), g2 = (0, h.l)(), v2 = !!(0, eS.j)(), y2 = v2 || !!g2 && A(g2), b4 = d4?.host?.replace(/^.*@/, ""), _2 = (0, eu.j)(f4 || s5), S4 = _2 ? `${u4} ${_2}` : u4, w4 = c6 && y2 ? e5({ name: g2 && A(g2) ? S4 : `${u4} ${m4}`, attributes: { type: "xhr", [eg.bH]: u4, [eg.pK]: (0, J.H)(p5), [eg.sk]: b4, [eg.G1]: _2, [eg.Bx]: "auto.http.browser", [eg.PV]: W, [eg.KO]: (0, J.L)((0, eu.Z)(d4?.search)), [eg.Ox]: (0, eu.I)(d4?.hash) } }) : new eU.f(), E4 = e4(w4) && v2 ? void 0 : w4;
                return c6 && !y2 && g2?.recordDroppedEvent("no_parent_span", "span"), l3.__sentry_xhr_span_id__ = w4.spanContext().spanId, r11[l3.__sentry_xhr_span_id__] = w4, n12(s5) && (function(e16, t13, n13) {
                  let { "sentry-trace": r12, baggage: a4, traceparent: i4 } = t9({ span: t13, propagateTraceparent: n13 });
                  r12 && (function(e17, t14, n14, r13) {
                    let a5 = e17.__sentry_xhr_v3__?.request_headers;
                    if (!a5?.["sentry-trace"] && e17.setRequestHeader) try {
                      if (e17.setRequestHeader("sentry-trace", t14), r13 && !a5?.traceparent && e17.setRequestHeader("traceparent", r13), n14) {
                        let t15 = a5?.baggage;
                        t15 && t15.split(",").some((e18) => e18.trim().startsWith("sentry-")) || e17.setRequestHeader("baggage", n14);
                      }
                    } catch {
                    }
                  })(e16, r12, a4, i4);
                })(l3, (0, ev.f)() && y2 ? E4 : void 0, a3), g2 && g2.emit("beforeOutgoingRequestSpan", w4, e15), w4;
              })(t11, u3, c5, f3, d3, s4);
              n11 && (i2 && ns(n11, e14), o3?.(n11, { headers: nl(t11.xhr.__sentry_xhr_v3__?.request_headers) }));
            });
          })(e13, { traceFetch: k3, traceXHR: T3, tracePropagationTargets: e13.getOptions().tracePropagationTargets, shouldCreateSpanForRequest: x3, enableHTTPTimings: P3, onRequestSpanStart: $2, onRequestSpanEnd: j2 });
        } };
      })({ ...e11, instrumentNavigation: false, instrumentPageLoad: false, onRequestSpanStart(...t10) {
        let [n10, { headers: r10 }] = t10;
        return r10?.get("next-router-prefetch") && n10?.setAttribute("http.request.prefetch", true), e11.onRequestSpanStart?.(...t10);
      } }), { instrumentPageLoad: p3 = true, instrumentNavigation: m2 = true } = e11;
      return { ...c3, afterAllSetup(e12) {
        !ts() && (m2 && (function(e13) {
          if (et.document.getElementById("__NEXT_DATA__")) "false" !== d.default.env._sentryHasPagesRouter && af.events.on("routeChangeStart", (t10) => {
            let n10, r10, a2 = (0, eu.B)(t10), i2 = ac(a2);
            i2 ? (n10 = i2, r10 = "route") : (n10 = a2, r10 = "url"), nf(e13, { name: "route" !== r10 && A(e13) ? V : n10, attributes: { [eg.PV]: L, [eg.Bx]: "auto.navigation.nextjs.pages_router_instrumentation", [eg.HW]: r10, ..."route" === r10 && { [eg.Io]: n10 } } }, { url: nm(t10) });
          });
          else {
            let t10, n10, r10;
            f = (t11, n11) => {
              let r11 = d.default.env._sentryBasePath ?? nR._sentryBasePath, a2 = r11 && t11.startsWith("/") && !t11.startsWith(r11) ? `${r11}${t11}` : t11, i2 = nw(new URL(a2, et.location.href).pathname), l2 = ep(a2, e13), o2 = l2 ?? (A(e13) ? V : i2);
              "router-patch" === nP && (nP = "transition-start-hook");
              let s2 = nC.current;
              s2 ? (s2.updateName(o2), s2.setAttributes({ [eg.DP]: `router.${n11}`, [eg.HW]: l2 ? "route" : "url", ...l2 && { [eg.Io]: l2 } }), nx(s2, i2, a2), nC.current = void 0) : nf(e13, { name: o2, attributes: { [eg.PV]: L, [eg.Bx]: "auto.navigation.nextjs.app_router_instrumentation", [eg.HW]: l2 ? "route" : "url", [eg.DP]: `router.${n11}`, [eg.Io]: l2 } }, { url: nm(a2) });
            }, et.addEventListener("popstate", () => {
              let t11, n11 = nw(et.location.pathname), r11 = eh(e13), a2 = r11 ?? (A(e13) ? V : n11), i2 = (clearTimeout(s), t11 = o, o = void 0, t11);
              !i2 && nC.current?.isRecording() ? (nC.current.updateName(a2), nC.current.setAttribute(eg.HW, r11 ? "route" : "url"), r11 && nC.current.setAttribute(eg.Io, r11), nx(nC.current, n11, et.location.href)) : nC.current = nf(e13, { name: a2, startTime: i2?.startTime, attributes: { [eg.Bx]: "auto.navigation.nextjs.app_router_instrumentation", [eg.HW]: r11 ? "route" : "url", [eg.DP]: i2?.navigationType ?? "browser.popstate", [eg.Io]: r11 } }, { url: et.location.href });
            }), t10 = false, n10 = 0, r10 = setInterval(() => {
              n10++;
              let a2 = nN?.next?.router;
              if (t10 || n10 > 500) clearInterval(r10);
              else if (a2) {
                clearInterval(r10), t10 = true, nO(e13, a2, nC);
                let n11 = nN.next;
                n11 && (nN.next = new Proxy(n11, { set: (t11, n12, r11) => ("router" === n12 && (0, Y.t)(r11) && nO(e13, r11, nC), t11[n12] = r11, true) }));
              }
            }, 20);
          }
        })(e12), p3 && e12.on("beforeStartNavigationSpan", ao), c3.afterAllSetup(e12), p3 && (function(e13) {
          if (et.document.getElementById("__NEXT_DATA__")) !(function(e14) {
            let { route: t10, params: n10, sentryTrace: r10, baggage: a2 } = (function() {
              let e15, t11 = et.document.getElementById("__NEXT_DATA__");
              if (t11?.innerHTML) try {
                e15 = JSON.parse(t11.innerHTML);
              } catch {
                ng.f && v.h.warn("Could not extract __NEXT_DATA__");
              }
              if (!e15) return {};
              let n11 = {}, { page: r11, query: a3, props: i3 } = e15;
              return n11.route = r11, n11.params = a3, i3?.pageProps && (n11.sentryTrace = i3.pageProps._sentryTraceData, n11.baggage = i3.pageProps._sentryBaggage), n11;
            })(), i2 = (0, ez.O)(a2), l2 = t10 || (A(e14) ? q : et.location.pathname);
            i2?.["sentry-transaction"] && "/_error" === l2 && (l2 = (l2 = i2["sentry-transaction"]).replace(/^(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS|TRACE|CONNECT)\s+/i, "")), nc(e14, { name: l2, attributes: { [eg.PV]: O, [eg.Bx]: "auto.pageload.nextjs.pages_router_instrumentation", [eg.HW]: t10 ? "route" : "url", [eg.Io]: t10, ...n10 && { ...n10 } } }, { sentryTrace: r10, baggage: a2 });
          })(e13);
          else {
            let t10, n10, r10, a2, i2;
            t10 = (0, J.H)(et.location.href, e13), n10 = nw(et.location.pathname), a2 = { name: (r10 = eh(e13)) ?? (A(e13) ? q : n10), attributes: { [eg.PV]: O, [eg.Bx]: "auto.pageload.nextjs.app_router_instrumentation", [eg.HW]: r10 ? "route" : "url", [eg.eT]: et.location.pathname, [eg.pK]: t10, [eg.Io]: r10 } }, (i2 = ar()) || !aa() ? as(e13, a2, t10, i2) : u = ai((n11) => {
              u = void 0, as(e13, a2, t10, n11);
            }, () => {
              u = void 0;
              let n11 = as(e13, a2, t10);
              n11 && ai((e14) => n11.isRecording() && (function(e15, { sentryTrace: t11 }) {
                let n12 = al(t11, "server_request");
                n12 && e15.addLink(n12);
              })(n11, e14), () => void 0);
            }, 1e4);
          }
        })(e12));
      } };
    })()), S2 = ay._sentryRewriteFramesAssetPrefixPath || "", w2 = d.default.env._sentryAssetPrefix || ay._sentryAssetPrefix, E2 = d.default.env._sentryBasePath || ay._sentryBasePath, k2 = "true" === d.default.env._experimentalThirdPartyOriginStackFrames || "true" === ay._experimentalThirdPartyOriginStackFrames, b2.push((({ assetPrefix: e11, basePath: t10, rewriteFramesAssetPrefixPath: n10, experimentalThirdPartyOriginStackFrames: r10 }) => ({ ...((e12 = {}) => {
      let t11 = e12.root, n11 = e12.prefix || "app:///", r11 = "window" in _.f && !!_.f.window, a2 = e12.iteratee || (function({ isBrowser: e13, root: t12, prefix: n12 }) {
        return (r12) => {
          if (!r12.filename) return r12;
          let a3 = /^[a-zA-Z]:\\/.test(r12.filename) || r12.filename.includes("\\") && !r12.filename.includes("/"), i2 = /^\//.test(r12.filename);
          if (e13) {
            if (t12) {
              let e14 = r12.filename;
              0 === e14.indexOf(t12) && (r12.filename = e14.replace(t12, n12));
            }
          } else if (a3 || i2) {
            let e14, i3, l2 = a3 ? r12.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : r12.filename, o2 = t12 ? (function(e15, t13) {
              e15 = ap(e15).slice(1), t13 = ap(t13).slice(1);
              let n13 = ah(e15.split("/")), r13 = ah(t13.split("/")), a4 = Math.min(n13.length, r13.length), i4 = a4;
              for (let e16 = 0; e16 < a4; e16++) if (n13[e16] !== r13[e16]) {
                i4 = e16;
                break;
              }
              let l3 = [];
              for (let e16 = i4; e16 < n13.length; e16++) l3.push("..");
              return (l3 = l3.concat(r13.slice(i4))).join("/");
            })(t12, l2) : (e14 = l2.length > 1024 ? `<truncated>${l2.slice(-1024)}` : l2, (i3 = ad.exec(e14)) ? i3.slice(1) : [])[2] || "";
            r12.filename = `${n12}${o2}`;
          }
          return r12;
        };
      })({ isBrowser: r11, root: t11, prefix: n11 });
      return { name: "RewriteFrames", processEvent(e13) {
        let t12 = e13;
        return e13.exception && Array.isArray(e13.exception.values) && (t12 = (function(e14) {
          try {
            return { ...e14, exception: { ...e14.exception, values: e14.exception.values.map((e15) => {
              var t13;
              return { ...e15, ...e15.stacktrace && { stacktrace: { ...t13 = e15.stacktrace, frames: t13?.frames?.map((e16) => a2(e16)) } } };
            }) } };
          } catch {
            return e14;
          }
        })(t12)), t12;
      } };
    })({ iteratee: (a2) => {
      if (r10) {
        let n11 = "u" > typeof window && window.location ? window.location.origin : "";
        if (a2.filename?.startsWith(n11) && !a2.filename.endsWith(".js")) return a2;
        if (e11) a2.filename?.startsWith(e11) && (a2.filename = a2.filename.replace(e11, "app://"));
        else if (t10) try {
          let { origin: e12 } = new URL(a2.filename);
          e12 === n11 && (a2.filename = a2.filename?.replace(e12, "app://").replace(t10, ""));
        } catch {
        }
      } else try {
        let { origin: e12 } = new URL(a2.filename);
        a2.filename = a2.filename?.replace(e12, "app://").replace(n10, "");
      } catch {
      }
      return r10 ? a2.filename?.includes("/_next") && (a2.filename = decodeURI(a2.filename)) : a2.filename?.startsWith("app:///_next") && (a2.filename = decodeURI(a2.filename)), a2.filename?.match(am) && (a2.in_app = false), a2;
    } }), name: "NextjsClientStackFrameNormalization" }))({ assetPrefix: w2, basePath: E2, rewriteFramesAssetPrefixPath: S2, experimentalThirdPartyOriginStackFrames: k2 })), b2), release: "cf41c2e75b9db0af886b1967942b8d966f20a03d", routeProvider: { resolveRoute: ag, resolveCurrentRoute: () => {
      let e11 = em((0, ee.f)());
      return e11 && ag(e11);
    } }, ...e10 };
    !(function(e11) {
      let t10 = d.default.env._sentryRewritesTunnelPath || av._sentryRewritesTunnelPath;
      if (t10 && e11.dsn) {
        let n10 = (0, eT.o)(e11.dsn);
        if (!n10) return;
        if ("handler" === (d.default.env._sentryTunnelRouteMode || av._sentryTunnelRouteMode)) {
          e11.tunnel = t10, ng.f && v.h.log(`Tunneling events to "${t10}"`);
          return;
        }
        let r10 = n10.host.match(/^o(\d+)\.ingest(?:\.([a-z]{2}))?\.sentry\.io$/);
        if (r10) {
          let a2 = r10[1], i2 = r10[2], l2 = `${t10}?o=${a2}&p=${n10.projectId}`;
          i2 && (l2 += `&r=${i2}`), e11.tunnel = l2, e11.transportOptions = { ...e11.transportOptions, fetchOptions: { credentials: "omit", ...e11.transportOptions?.fetchOptions } }, ng.f && v.h.log(`Tunneling events to "${l2}"`);
        } else ng.f && v.h.warn("Provided DSN is not a Sentry SaaS DSN. Will not tunnel events.");
      }
    })(T2), nI(T2, "nextjs", ["nextjs", "react"]), T2.ignoreSpans = [...T2.ignoreSpans || [], /^\/404$/];
    let x2 = (nI(c2 = { ...T2 }, "react"), (0, m.g)("react", { version: r9.version }), p2 = (function(e11 = {}) {
      var t10;
      let n10, r10, a2 = !e11.skipBrowserExtensionCheck && !!(function() {
        if (void 0 === et.window || et.nw) return false;
        let e12 = et.chrome || et.browser;
        if (!e12?.runtime?.id) return false;
        let t11 = (0, ee.f)();
        return !(et === et.top && /^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(t11));
      })() && (tw && (0, v.D)(() => {
        console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
      }), true), i2 = null == e11.defaultIntegrations ? r5() : e11.defaultIntegrations, l2 = (function(e12) {
        let t11, n11, r11 = e12.defaultIntegrations || [], a3 = e12.integrations;
        if (r11.forEach((e13) => {
          e13.isDefaultInstance = true;
        }), Array.isArray(a3)) t11 = [...r11, ...a3];
        else if ("function" == typeof a3) {
          let e13 = a3(r11);
          t11 = Array.isArray(e13) ? e13 : [e13];
        } else t11 = r11;
        return n11 = {}, t11.forEach((e13) => {
          let { name: t12 } = e13, r12 = n11[t12];
          r12 && !r12.isDefaultInstance && e13.isDefaultInstance || (n11[t12] = e13);
        }), Object.values(n11);
      })({ integrations: e11.integrations, defaultIntegrations: i2 }), o2 = { ...e11, ...(function(e12) {
        var t11;
        let n11, r11, { tunnel: a3, dsn: i3, transportOptions: l3 } = e12;
        if (!a3 || "string" == typeof a3) return { tunnel: a3, transportOptions: l3 };
        let o3 = true === a3 ? {} : a3, s2 = i3 && (0, eT.p)(i3), u2 = o3.path ?? (s2 && ((n11 = s2 ? (0, eT.p)(s2) : (0, h.l)()?.getDsn()) ? `/${(function(e13) {
          let t12 = 2166136261;
          for (let n12 = 0; n12 < e13.length; n12++) t12 ^= e13.charCodeAt(n12), t12 = Math.imul(t12, 16777619);
          return t12 >>> 0;
        })((0, eT._)(n11)).toString(36)}` : void 0));
        if (!u2) return { tunnel: void 0, transportOptions: l3 };
        let c3 = (t11 = o3.basePath, !(r11 = (t11?.startsWith("./") ? t11.slice(1) : t11 ?? "").replace(/\/$/, "")) || r11.startsWith("/") ? r11 : `/${r11}`), f2 = `${c3}${u2}${o3.trailingSlash ? "/" : ""}`;
        return tw && v.h.log(`Tunneling events to "${f2}"`), { tunnel: f2, transportOptions: { ...l3, headers: { "Content-Type": "application/x-sentry-envelope", ...l3?.headers } } };
      })(e11), enabled: !a2 && e11.enabled, stackParser: (0, nB.E)(e11.stackParser || r1), integrations: l2, transport: e11.transport || r4 };
      (0, nV.Q)(r6);
      return true === o2.debug && (g.f ? v.h.enable() : (0, v.D)(() => {
        console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
      })), (!(n10 = (0, h.l)()) || rs in n10 ? void 0 : n10) && (0, v.D)(() => {
        console.warn("[Sentry] `Sentry.init()` was called more than once. The new client replaces the active client, but the active client is not closed, so state from both can mix. Call `Sentry.init()` only once, or call `await Sentry.close()` before you call it again.");
      }), (0, h.d)().update(o2.initialScope), t10 = r10 = new rO(o2), (0, h.d)().setClient(t10), r10.init(), r10;
    })(c2), (0, nV.Q)(r7), p2), P2 = (e11, t10) => (function e12(t11, n10, r10 = 0) {
      if (!(0, Y.b)(t11)) return false;
      let a2 = t11.digest;
      return !!("string" == typeof a2 && n10(a2)) || r10 < 5 && "cause" in t11 && e12(t11.cause, n10, r10 + 1);
    })(t10?.originalException, (e12) => e12.startsWith("NEXT_REDIRECT;")) || e11.exception?.values?.[0]?.value === "NEXT_REDIRECT" ? null : e11;
    P2.id = "NextRedirectErrorFilter", x2?.addEventProcessor(P2);
    try {
      (0, h.J)().setTag("turbopack", true);
    } catch {
    }
  })({ dsn: ab || "https://824b9acd00f449f283554475ff8303bb@o698378.ingest.us.sentry.io/5776661", enabled: aS, sampleRate: 0.2, replaysSessionSampleRate: 0, replaysOnErrorSampleRate: 0.01, attachStacktrace: true, debug: false, environment: a_ || "development", ignoreErrors: [/SKIP_SENTRY/, /zaloJSV2/, /window\.webkit\.messageHandlers/, /Non-Error promise rejection captured with keys: currentTarget, isTrusted, target, type/], denyUrls: [/\/executors\/200\.js$/], integrations: aS ? [((e10 = {}) => {
    let t10 = e10.levels || v.u, n10 = e10.handled ?? true;
    return { name: "CaptureConsole", setup(e11) {
      "console" in _.f && E(({ args: r10, level: a2 }) => {
        var i2, l2, o2;
        let s2, u2, c2;
        (0, h.l)() === e11 && t10.includes(a2) && (i2 = r10, l2 = a2, o2 = n10, s2 = (0, R.f)(l2), u2 = Error(), c2 = { level: (0, R.f)(l2), extra: { arguments: i2 } }, (0, h.h)((e12) => {
          if (e12.addEventProcessor((e13) => (e13.logger = "console", (0, N.o)(e13, { handled: o2, type: "auto.core.capture_console" }), e13)), "assert" === l2) {
            if (!i2[0]) {
              let t12 = `Assertion failed: ${(0, b.c)(i2.slice(1), " ") || "console.assert"}`;
              e12.setExtra("arguments", i2.slice(1)), e12.captureMessage(t12, s2, { captureContext: c2, syntheticException: u2 });
            }
            return;
          }
          let t11 = i2.find((e13) => e13 instanceof Error);
          if (t11) return void (0, m.y)(t11, c2);
          let n11 = (0, b.c)(i2, " ");
          e12.captureMessage(n11, s2, { captureContext: c2, syntheticException: u2 });
        }));
      });
    } };
  })({ levels: ["error"] })] : [], beforeSend(e10, t10) {
    if (((e11) => {
      let t11 = e11.exception?.values?.[0];
      if (t11?.type !== "NS_ERROR_NOT_INITIALIZED") return false;
      let n11 = t11.stacktrace?.frames?.at(-1);
      return !!n11?.filename?.includes("/recaptcha/releases/");
    })(e10)) return null;
    if (e10.request) {
      let { query_string: t11 } = e10.request;
      e10.request = (0, p.redactSignedUrls)(e10.request), "string" == typeof t11 && (e10.request.query_string = (0, p.redactSignedUrlsInText)(`?${t11}`).slice(1));
    }
    e10.breadcrumbs && (e10.breadcrumbs = (0, p.redactSignedUrls)(e10.breadcrumbs)), e10.exception && (e10.exception = (0, p.redactSignedUrls)(e10.exception)), "string" == typeof e10.message && (e10.message = (0, p.redactSignedUrlsInText)(e10.message)), e10.extra && (e10.extra = (0, p.redactSignedUrls)(e10.extra));
    let n10 = e10.exception?.values?.[0]?.mechanism;
    return n10?.type === "auto.core.capture_console" && e10.message ? (e10.extra?.arguments ?? []).some((e11) => "string" == typeof e11 && e11.includes("@gamma-app/y-prosemirror")) || "string" == typeof e10.message && e10.message.includes("@gamma-app/y-prosemirror") ? e10 : null : e10;
  } });
  let aw = (e10) => (0, p.redactSignedUrlsInText)(e10) !== e10;
  aw(window.location.href) || aw(document.referrer) || e.A(952765).then(({ replayIntegration: e10 }) => {
    !(function(e11) {
      let t10 = (0, h.l)();
      if (!t10) {
        g.f && v.h.warn(`Cannot add integration "${e11.name}" because no SDK Client is available.`);
        return;
      }
      t10.addIntegration(e11);
    })(e10({ maskAllText: true, maskAllInputs: true, blockAllMedia: true, networkRequestHeaders: [], networkResponseHeaders: [] }));
  });
  let aE = document.cookie.includes("gamma_e2e_user=true");
  m.N({ isGammaE2E: aE }), e.s(["onRouterTransitionStart", 0, function(e10, t10) {
    f && f(e10, t10);
  }], 847303);
}]);
