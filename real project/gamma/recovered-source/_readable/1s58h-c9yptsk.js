;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a399b7b4-84ba-362d-0dc1-60e9fb44741f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 877763, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(981836), i = e.i(95201), n = e.i(73363), a = e.i(543971), o = e.i(66539);
  function s(e2, t2, r2 = {}) {
    let { stop: n2, getKey: a2 } = r2;
    return (function e3(r3, o2 = []) {
      if ((0, i.C)(r3) || Array.isArray(r3)) {
        let i2 = {};
        for (let [s2, l2] of Object.entries(r3)) {
          let u2 = a2?.(s2) ?? s2, c2 = [...o2, u2];
          if (n2?.(r3, c2)) return t2(r3, o2);
          i2[u2] = e3(l2, c2);
        }
        return i2;
      }
      return t2(r3, o2);
    })(e2);
  }
  var l = e.i(128805), u = e.i(172621);
  let c = ["colors", "borders", "borderWidths", "borderStyles", "fonts", "fontSizes", "fontWeights", "gradients", "letterSpacings", "lineHeights", "radii", "space", "shadows", "sizes", "zIndices", "transition", "blur", "breakpoints"];
  function d(e2, t2) {
    return (0, o.T)(String(e2).replace(/\./g, "-"), void 0, t2);
  }
  var f = e.i(991988), h = e.i(233924), p = e.i(568908), m = e.i(859621), g = e.i(400474), g = g, y = e.i(707065), _ = e.i(191788), w = e.i(892194);
  function b({ root: e2 = ":host, :root" }) {
    let r2 = [e2, "[data-theme]"].join(",");
    return (0, t.jsx)(y.B, { styles: (e3) => ({ [r2]: e3.__cssVars }) });
  }
  let [v, O] = (0, h.f)({ name: "StylesContext", errorMessage: "useStyles: `styles` is undefined. Seems you forgot to wrap the components in `<StylesProvider />` " });
  e.s(["l", 0, function() {
    let { colorMode: e2 } = (0, w.w)();
    return (0, t.jsx)(y.B, { styles: (t2) => {
      let r2 = (0, p.f)(t2, "styles.global"), i2 = (0, m.f)(r2, { theme: t2, colorMode: e2 });
      if (i2) return (0, f.f)(i2)(t2);
    } });
  }, "J", 0, function(e2) {
    let { cssVarsRoot: o2, theme: f2, children: h2 } = e2, p2 = (0, _.useMemo)(() => (function(e3) {
      let t2 = (function(e4) {
        let { __cssMap: t3, __cssVars: r2, __breakpoints: i2, ...n2 } = e4;
        return n2;
      })(e3), { cssMap: o3, cssVars: f3 } = (function(e4) {
        let t3 = (function(e5) {
          let t4 = (0, u.f)(e5, c), r3 = e5.semanticTokens, i2 = (e6) => l.f.includes(e6) || "default" === e6, n2 = {};
          return s(t4, (e6, t5) => {
            null != e6 && (n2[t5.join(".")] = { isSemantic: false, value: e6 });
          }), s(r3, (e6, t5) => {
            null != e6 && (n2[t5.join(".")] = { isSemantic: true, value: e6 });
          }, { stop: (e6) => Object.keys(e6).every(i2) }), n2;
        })(e4), r2 = e4.config?.cssVarPrefix, o4 = {}, f4 = {};
        for (let [e5, s2] of Object.entries(t3)) {
          let { isSemantic: u2, value: c2 } = s2, { variable: h3, reference: p3 } = d(e5, r2);
          if (!u2) {
            if (e5.startsWith("space")) {
              let [t4, ...r3] = e5.split("."), i2 = `${t4}.-${r3.join(".")}`, n2 = a.f.negate(c2), o5 = a.f.negate(p3);
              f4[i2] = { value: n2, var: h3, varRef: o5 };
            }
            o4[h3] = c2, f4[e5] = { value: c2, var: h3, varRef: p3 };
            continue;
          }
          let m2 = (0, i.C)(c2) ? c2 : { default: c2 };
          o4 = (0, n.mergeWith)(o4, Object.entries(m2).reduce((i2, [n2, a2]) => {
            if (!a2) return i2;
            let o5 = (function(e6, i3) {
              let n3 = [String(e6).split(".")[0], i3].join(".");
              if (!t3[n3]) return i3;
              let { reference: a3 } = d(n3, r2);
              return a3;
            })(e5, `${a2}`);
            return "default" === n2 ? i2[h3] = o5 : i2[l.$?.[n2] ?? n2] = { [h3]: o5 }, i2;
          }, {})), f4[e5] = { value: p3, var: h3, varRef: p3 };
        }
        return { cssVars: o4, cssMap: f4 };
      })(t2);
      return Object.assign(t2, { __cssVars: { "--chakra-ring-inset": "var(--chakra-empty,/*!*/ /*!*/)", "--chakra-ring-offset-width": "0px", "--chakra-ring-offset-color": "#fff", "--chakra-ring-color": "rgba(66, 153, 225, 0.6)", "--chakra-ring-offset-shadow": "0 0 #0000", "--chakra-ring-shadow": "0 0 #0000", "--chakra-space-x-reverse": "0", "--chakra-space-y-reverse": "0", ...f3 }, __cssMap: o3, __breakpoints: (0, r.I)(t2.breakpoints) }), t2;
    })(f2), [f2]);
    return (0, t.jsxs)(g.a, { theme: p2, children: [(0, t.jsx)(b, { root: o2 }), h2] });
  }, "s", 0, function(e2) {
    return (0, h.f)({ name: `${e2}StylesContext`, errorMessage: `useStyles: "styles" is undefined. Seems you forgot to wrap the components in "<${e2} />" ` });
  }], 877763);
}, 130970, (e, t, r) => {
  var i = Math.ceil, n = Math.max;
  t.exports = function(e2, t2, r2, a) {
    for (var o = -1, s = n(i((t2 - e2) / (r2 || 1)), 0), l = Array(s); s--; ) l[a ? s : ++o] = e2, e2 += r2;
    return l;
  };
}, 187380, (e, t, r) => {
  var i = e.r(130970), n = e.r(622986), a = e.r(35190);
  t.exports = function(e2) {
    return function(t2, r2, o) {
      return o && "number" != typeof o && n(t2, r2, o) && (r2 = o = void 0), t2 = a(t2), void 0 === r2 ? (r2 = t2, t2 = 0) : r2 = a(r2), o = void 0 === o ? t2 < r2 ? 1 : -1 : a(o), i(t2, r2, o, e2);
    };
  };
}, 521689, (e, t, r) => {
  t.exports = e.r(187380)();
}, 425167, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true });
  var i = { default: function() {
    return d;
  }, noSSR: function() {
    return c;
  } };
  for (var n in i) Object.defineProperty(r, n, { enumerable: true, get: i[n] });
  let a = e.r(731640), o = e.r(391398);
  e.r(191788);
  let s = a._(e.r(852414)), l = "u" < typeof window;
  function u(e2) {
    return { default: e2?.default || e2 };
  }
  function c(e2, t2) {
    if (delete t2.webpack, delete t2.modules, !l) return e2(t2);
    let r2 = t2.loading;
    return () => (0, o.jsx)(r2, { error: null, isLoading: true, pastDelay: false, timedOut: false });
  }
  function d(e2, t2) {
    let r2 = s.default, i2 = { loading: ({ error: e3, isLoading: t3, pastDelay: r3 }) => null };
    e2 instanceof Promise ? i2.loader = () => e2 : "function" == typeof e2 ? i2.loader = e2 : "object" == typeof e2 && (i2 = { ...i2, ...e2 });
    let n2 = (i2 = { ...i2, ...t2 }).loader;
    return (i2.loadableGenerated && (i2 = { ...i2, ...i2.loadableGenerated }, delete i2.loadableGenerated), "boolean" != typeof i2.ssr || i2.ssr) ? r2({ ...i2, loader: () => null != n2 ? n2().then(u) : Promise.resolve(u(() => null)) }) : (delete i2.webpack, delete i2.modules, c(r2, i2));
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", { value: true }), Object.assign(r.default, r), t.exports = r.default);
}, 693800, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "LoadableContext", { enumerable: true, get: function() {
    return i;
  } });
  let i = e.r(731640)._(e.r(191788)).default.createContext(null);
}, 852414, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), Object.defineProperty(r, "default", { enumerable: true, get: function() {
    return f;
  } });
  let i = e.r(731640)._(e.r(191788)), n = e.r(693800), a = [], o = [], s = false;
  function l(e2) {
    let t2 = e2(), r2 = { loading: true, loaded: null, error: null };
    return r2.promise = t2.then((e3) => (r2.loading = false, r2.loaded = e3, e3)).catch((e3) => {
      throw r2.loading = false, r2.error = e3, e3;
    }), r2;
  }
  class u {
    constructor(e2, t2) {
      this._loadFn = e2, this._opts = t2, this._callbacks = /* @__PURE__ */ new Set(), this._delay = null, this._timeout = null, this.retry();
    }
    promise() {
      return this._res.promise;
    }
    retry() {
      this._clearTimeouts(), this._res = this._loadFn(this._opts.loader), this._state = { pastDelay: false, timedOut: false };
      let { _res: e2, _opts: t2 } = this;
      e2.loading && ("number" == typeof t2.delay && (0 === t2.delay ? this._state.pastDelay = true : this._delay = setTimeout(() => {
        this._update({ pastDelay: true });
      }, t2.delay)), "number" == typeof t2.timeout && (this._timeout = setTimeout(() => {
        this._update({ timedOut: true });
      }, t2.timeout))), this._res.promise.then(() => {
        this._update({}), this._clearTimeouts();
      }).catch((e3) => {
        this._update({}), this._clearTimeouts();
      }), this._update({});
    }
    _update(e2) {
      this._state = { ...this._state, error: this._res.error, loaded: this._res.loaded, loading: this._res.loading, ...e2 }, this._callbacks.forEach((e3) => e3());
    }
    _clearTimeouts() {
      clearTimeout(this._delay), clearTimeout(this._timeout);
    }
    getCurrentValue() {
      return this._state;
    }
    subscribe(e2) {
      return this._callbacks.add(e2), () => {
        this._callbacks.delete(e2);
      };
    }
  }
  function c(t2) {
    return (function(t3, r2) {
      let l2 = Object.assign({ loader: null, loading: null, delay: 200, timeout: null, webpack: null, modules: null }, r2), c2 = null;
      function d2() {
        if (!c2) {
          let e2 = new u(t3, l2);
          c2 = { getCurrentValue: e2.getCurrentValue.bind(e2), subscribe: e2.subscribe.bind(e2), retry: e2.retry.bind(e2), promise: e2.promise.bind(e2) };
        }
        return c2.promise();
      }
      if ("u" < typeof window && a.push(d2), !s && "u" > typeof window) {
        let t4 = l2.webpack && "function" == typeof e.t.resolveWeak ? l2.webpack() : l2.modules;
        t4 && o.push((e2) => {
          for (let r3 of t4) if (e2.includes(r3)) return d2();
        });
      }
      function f2(e2, t4) {
        let r3;
        d2(), (r3 = i.default.useContext(n.LoadableContext)) && Array.isArray(l2.modules) && l2.modules.forEach((e3) => {
          r3(e3);
        });
        let a2 = i.default.useSyncExternalStore(c2.subscribe, c2.getCurrentValue, c2.getCurrentValue);
        return i.default.useImperativeHandle(t4, () => ({ retry: c2.retry }), []), i.default.useMemo(() => {
          var t5;
          return a2.loading || a2.error ? i.default.createElement(l2.loading, { isLoading: a2.loading, pastDelay: a2.pastDelay, timedOut: a2.timedOut, error: a2.error, retry: c2.retry }) : a2.loaded ? i.default.createElement((t5 = a2.loaded) && t5.default ? t5.default : t5, e2) : null;
        }, [e2, a2]);
      }
      return f2.preload = () => d2(), f2.displayName = "LoadableComponent", i.default.forwardRef(f2);
    })(l, t2);
  }
  function d(e2, t2) {
    let r2 = [];
    for (; e2.length; ) {
      let i2 = e2.pop();
      r2.push(i2(t2));
    }
    return Promise.all(r2).then(() => {
      if (e2.length) return d(e2, t2);
    });
  }
  c.preloadAll = () => new Promise((e2, t2) => {
    d(a).then(e2, t2);
  }), c.preloadReady = (e2 = []) => new Promise((t2) => {
    let r2 = () => (s = true, t2());
    d(o, e2).then(r2, r2);
  }), "u" > typeof window && (window.__NEXT_PRELOADREADY = c.preloadReady);
  let f = c;
}, 168489, (e, t, r) => {
  t.exports = e.r(425167);
}, 650292, (e) => {
  "use strict";
  var t = e.i(350461);
  function r() {
    return true;
  }
  let i = e.i(367792).S.GAMMA_PUPPETEER_SERVICE, n = i && r() && ("pptx" === window.format || "google_slides" === window.format), a = i && r() && "pdf" === window.format, o = i && r() && "screenshot" === window.format, s = i && r() && ("image" === window.format || "video" === window.format), l = (e2) => "planTransitions" === e2 || "renderTransitions" === e2, u = s && "video" === window.format && l(window.video?.mode), c = i && r() && "google_slides" === window.format, d = n || a || s;
  e.s(["g", 0, 150, "O", 0, () => i && r() ? window.exportFlags : void 0, "c", 0, () => i && r() ? window.exportQuality ?? "med" : void 0, "Z", 0, r, "r", 0, d, "E", 0, c, "m", 0, s, "o", 0, a, "G", 0, n, "K", 0, i, "L", 0, o, "J", 0, function() {
    return void 0 !== t.default && "1" === t.default.env.VERCEL;
  }, "F", 0, () => i && r() && "image" === window.format, "Q", 0, u, "f", 0, l]);
}, 160396, 606966, 211148, 903933, 311478, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(818315), i = e.i(358003), n = e.i(867289), a = e.i(607343), o = e.i(921109), s = e.i(877763), l = e.i(892194);
  let u = { theme: n.B, colorMode: "light", toggleColorMode: () => {
  }, setColorMode: () => {
  }, defaultOptions: { duration: 5e3, variant: "solid" }, forced: false };
  function c({ theme: e2 = u.theme, colorMode: r2 = u.colorMode, toggleColorMode: i2 = u.toggleColorMode, setColorMode: n2 = u.setColorMode, defaultOptions: d2 = u.defaultOptions, motionVariants: f2, toastSpacing: h2, component: p2, forced: m2 } = u) {
    let g2 = { colorMode: r2, setColorMode: n2, toggleColorMode: i2, forced: m2 };
    return { ToastContainer: () => (0, t.jsx)(s.J, { theme: e2, children: (0, t.jsx)(l.V.Provider, { value: g2, children: (0, t.jsx)(o.N, { defaultOptions: d2, motionVariants: f2, toastSpacing: h2, component: p2 }) }) }), toast: (0, a.f)(e2.direction, d2) };
  }
  e.s(["f", 0, c], 606966);
  var d = e.i(688798), f = e.i(357790), h = e.i(358280), p = e.i(407055), m = e.i(304521), g = e.i(367792);
  let y = (e2) => `https://image.mux.com/${e2}/thumbnail.webp?width=1920`;
  e.s(["I", 0, (e2) => `https://stream.mux.com/${e2}.m3u8`, "d", 0, y], 211148);
  var _ = e.i(168489), w = e.i(191788);
  let b = (0, _.default)(() => e.A(778532), { loadableGenerated: { modules: [627174] }, ssr: false }), v = (0, i.f)(b), O = { "--controls": "none" }, M = { "--media-accent-color": "var(--accent-color, var(--chakra-colors-blue-500))", "--seek-backward-button": "none", "--seek-forward-button": "none", "--pip-button": "none" }, E = (e2) => e2.stopPropagation(), j = (e2) => {
    let t2 = e2.currentTarget instanceof Element && e2.currentTarget.querySelector("mux-player");
    t2 && !t2.hasAttribute("hotkeys") && t2.setAttribute("hotkeys", "noarrowleft noarrowright");
  }, R = ({ playbackId: e2, poster: r2, showControls: n2 = false, ...a2 }) => {
    let o2, s2 = (o2 = (0, w.useRef)(null), (0, w.useCallback)((e3) => {
      o2.current && (o2.current.removeEventListener("mousedown", E), o2.current.removeEventListener("touchstart", E), o2.current.removeEventListener("focusin", j)), o2.current = e3, e3 && (e3.addEventListener("mousedown", E), e3.addEventListener("touchstart", E, { passive: true }), e3.addEventListener("focusin", j));
    }, [])), l2 = { video_id: e2 };
    return n2 ? (0, t.jsx)(i.f.div, { ref: s2, display: "contents", "data-video-controls": true, children: (0, t.jsx)(v, { playbackId: e2, poster: r2, metadata: l2, playsInline: true, style: M, ...a2 }) }) : (0, t.jsx)(v, { playbackId: e2, poster: r2, metadata: l2, autoPlay: "muted", muted: true, loop: true, playsInline: true, style: O, ...a2 });
  };
  e.s(["f", 0, R], 903933);
  let U = /* @__PURE__ */ new Map();
  async function P(e2, t2) {
    let r2 = `${t2}:${e2}`;
    if (U.has(r2)) return;
    let i2 = new Image();
    i2.crossOrigin = "anonymous", i2.src = e2;
    try {
      await i2.decode();
    } catch {
      return;
    }
    let [n2, a2, , o2, s2] = t2.split(":").map(Number), l2 = (e3, t3) => 0 === e3 ? t3 : e3 < 1 ? e3 * t3 : e3, u2 = (e3, t3) => 1 > Math.abs(e3) ? e3 * t3 : e3, c2 = Math.max(0, u2(o2, i2.naturalWidth)), d2 = Math.max(0, u2(s2, i2.naturalHeight)), f2 = Math.min(l2(n2, i2.naturalWidth), i2.naturalWidth - c2), h2 = Math.min(l2(a2, i2.naturalHeight), i2.naturalHeight - d2);
    if (!(f2 > 0 && h2 > 0)) throw Error("Invalid activity image crop");
    let p2 = new OffscreenCanvas(Math.max(1, Math.round(f2)), Math.max(1, Math.round(h2)));
    p2.getContext("2d").drawImage(i2, c2, d2, f2, h2, 0, 0, p2.width, p2.height), U.set(r2, URL.createObjectURL(await p2.convertToBlob()));
  }
  e.s(["y", 0, U, "o", 0, P], 311478);
  var T = e.i(650292);
  function A(e2, t2) {
    let r2 = window, i2 = `${t2}/resize/`;
    return r2?.gmlPreviewData?.strictImageResize === true && t2 && e2.startsWith(i2) ? `${t2}/resize-strict/${e2.slice(i2.length)}` : e2;
  }
  let { toast: I } = c(), x = (e2) => {
    if (!f.isGammaCDNUrl(e2)) return false;
    try {
      return new URL(e2).pathname.startsWith("/_app_static/icons/");
    } catch (e3) {
    }
    return false;
  }, S = { quality: 80, resizing_type: "fit" }, C = { width: 8192, height: 8192, resizing_type: "fit" }, L = { low: 1600, med: 2400, high: 3e3 }, W = { high: 95 }, G = (e2, t2) => void 0 === e2 ? t2 : void 0 === t2 ? e2 : Math.min(e2, t2), k = [".png", ".webp", ".avif", ".gif"], $ = (e2, t2) => {
    if (!/^https?:\/\//.test(e2)) return e2;
    if (g.S.IMAGE_WORKER_HOST && e2.startsWith(g.S.IMAGE_WORKER_HOST)) return A(e2, g.S.IMAGE_WORKER_HOST);
    try {
      let r3 = new URL(e2);
      if ((0, d.hasSignatureParam)(r3)) return e2;
      if (r3.hostname.endsWith(".invalid")) return U.get(`${t2.crop}:${e2}`) ?? e2;
    } catch {
      return e2;
    }
    if (!t2.width && !t2.height && !t2.crop && !t2.format) return e2;
    let { format: r2, ...i2 } = { ...S, ...t2 }, n2 = Object.entries(i2).map(([e3, t3]) => `${e3}:${t3}`).filter(Boolean).join("/"), a2 = `${g.S.IMAGE_WORKER_HOST}/resize/${n2}/${e2}`;
    return r2 && (a2 += `@${r2}`), A(a2, g.S.IMAGE_WORKER_HOST);
  }, N = (e2) => {
    if (!e2) return false;
    try {
      return new URL(e2).pathname.endsWith(".gif");
    } catch (e3) {
      return false;
    }
  }, H = /^\/[^/]+\/icon-libraries\/[^/]+\/[^/]+\/runtime\/icon\.webp$/, D = (e2) => {
    if (!e2 || !f.isGammaCDNUrl(e2)) return false;
    try {
      let t2 = new URL(e2);
      return H.test(t2.pathname);
    } catch (e3) {
      return false;
    }
  }, V = (e2) => {
    if (!e2) return false;
    try {
      return new URL(e2).pathname.endsWith(".mp4");
    } catch (e3) {
      return false;
    }
  }, B = "image.video-upload", F = (e2) => e2 === B, X = /^https:\/\/stream\.mux\.com\/([\w-]+)\.m3u8/, z = (e2) => {
    if (!e2) return null;
    let t2 = e2.match(X);
    return t2 ? t2[1] : null;
  }, K = ({ src: e2, source: t2 }) => F(t2) || null !== z(e2), q = (e2) => {
    if (!e2) return false;
    if (e2.startsWith("data:image/svg")) return true;
    try {
      return new URL(e2).pathname.endsWith(".svg");
    } catch (e3) {
      return false;
    }
  }, J = (e2, t2, r2) => {
    if (x(e2) || q(e2)) return e2;
    let i2 = { ...t2 };
    if (T.o || T.G) {
      let n3 = (0, T.c)();
      if (n3) {
        let a2 = L[n3], o2 = W[n3];
        i2 = { ...i2, width: G(t2.width, a2), height: G(t2.height, a2), ...void 0 !== o2 && { quality: o2 }, ...!((e3, t3) => {
          if ("boolean" == typeof t3?.has_transparency) return t3.has_transparency;
          try {
            let t4 = new URL(e3).pathname.toLowerCase();
            return k.some((e4) => t4.endsWith(e4));
          } catch {
            return false;
          }
        })(e2, r2) && { format: "jpg" } };
      }
    }
    if (!i2.width && !i2.height && !i2.format) return e2;
    if (!i2.blur) {
      if (r2?.frame_count && r2.frame_count > 1 || N(e2) || D(e2)) return e2;
      if (!i2.crop && f.isUnsplashUrl(e2)) {
        var n2 = i2;
        if (!n2.width) return e2;
        let t3 = new URL(e2);
        return n2.width && t3.searchParams.set("w", String(n2.width)), n2.quality && t3.searchParams.set("q", String(n2.quality)), "jpg" === n2.format ? t3.searchParams.set("fm", "jpg") : t3.searchParams.set("auto", "format"), t3.toString();
      }
    }
    return $(e2, i2);
  }, Y = async (e2) => {
    if ((0, T.J)()) return true;
    try {
      return await Z(e2), true;
    } catch (e3) {
      return false;
    }
  }, Z = (e2) => new Promise((t2, r2) => {
    if (e2) {
      if ((0, T.J)()) return void t2(null);
      let i2 = new Image();
      i2.src = e2, i2.crossOrigin = "anonymous", i2.onload = t2, i2.onerror = r2;
    } else t2(null);
  }), Q = async (e2) => new Promise((t2, r2) => {
    let i2 = URL.createObjectURL(e2), n2 = new Image();
    n2.src = i2, n2.onload = function() {
      URL.revokeObjectURL(n2.src), t2({ width: n2.width, height: n2.height });
    }, n2.onerror = function() {
      URL.revokeObjectURL(i2), r2(Error("BROWSER_CANNOT_DECODE"));
    };
  }), ee = async (e2) => {
    let r2;
    try {
      r2 = await Q(e2.data);
    } catch {
      return;
    }
    if (r2.width * r2.height > 5e7) throw I({ id: "image-too-big", title: (0, t.jsx)(h.O, { id: "Gb8wsU" }), description: (0, t.jsx)(h.O, { id: "KqYaLk", values: { MAX_IMAGE_UPLOAD_MEGAPIXELS: 50, MAX_IMAGE_UPLOAD_WIDTH: 8e3, MAX_IMAGE_UPLOAD_HEIGHT: 6250 } }), status: "error", duration: null, isClosable: true, position: "top" }), Error("IMAGE_TOO_BIG");
  }, et = ({ src: e2, showControls: n2, ...a2 }) => {
    if (!e2) return null;
    let o2 = z(e2);
    if (T.Q && !o2) {
      let { poster: r2, ...n3 } = a2;
      return (0, t.jsx)(i.f.video, { src: e2, muted: true, loop: true, playsInline: true, preload: "auto", ...n3 });
    }
    if (T.K) {
      if (a2.poster) return (0, t.jsx)(r.f, { src: a2.poster, ...a2 });
      let i2 = o2 ? y(o2) : J(e2, { format: "jpg" });
      return (0, t.jsx)(r.f, { src: i2, ...a2 });
    }
    return o2 ? (0, t.jsx)(R, { playbackId: o2, showControls: n2, ...a2 }) : n2 ? (0, t.jsx)(i.f.video, { src: e2, controls: true, playsInline: true, ...a2 }) : (0, t.jsx)(i.f.video, { src: e2, autoPlay: true, muted: true, loop: true, playsInline: true, ...a2 });
  };
  e.s(["Z", 0, C, "R", 0, ({ src: e2, source: i2, resizeParams: n2, ...a2 }) => {
    if (V(e2) || K({ src: e2, source: i2 })) return (0, t.jsx)(et, { src: e2, ...a2 });
    let o2 = "string" == typeof e2 && e2.startsWith("blob:"), s2 = e2 && n2 && !o2 ? J(e2, n2) : e2;
    return (0, t.jsx)(r.f, { src: s2, ...a2 });
  }, "e", 0, { width: 2e3, height: 2e3 }, "Y", 0, et, "Q", 0, { width: 500, height: 500, format: "jpg" }, "q", 0, { width: 500, height: 500 }, "k", 0, B, "l", 0, (...e2) => "/**/" + (0, p.default)(e2).filter((e3) => e3).map((e3) => `url("${e3}")`).join(", "), "t", 0, function({ blob: e2, filename: t2, ext: r2 }) {
    return new File([e2], `${t2}.${r2}`, { type: e2.type });
  }, "o", 0, function(e2, t2 = "image") {
    let [r2, i2] = e2.split(",");
    if (!r2 || !i2) return void console.warn("Invalid data URL format:", e2);
    let n2 = null, a2 = r2.match(/data:(.*?)(?:;|$)/);
    a2 && a2[1] && (n2 = a2[1]);
    let o2 = null;
    if (n2 && n2.startsWith("image/")) {
      let e3 = n2.match(/image\/(.*)/);
      "svg+xml" === (o2 = e3 && e3[1] ? e3[1] : "png") ? o2 = "svg" : "jpeg" === o2 && (o2 = "jpg");
    }
    if (!o2 || !n2) return void console.warn("Invalid MIME type or extension:", n2, o2);
    let s2 = r2.includes(";base64");
    try {
      if (s2) {
        let e3 = atob(i2), r3 = e3.length, a3 = new Uint8Array(r3);
        for (; r3--; ) a3[r3] = e3.charCodeAt(r3);
        return new File([a3], `${t2}.${o2}`, { type: n2 });
      }
      {
        let e3 = decodeURIComponent(i2), r3 = new Blob([e3], { type: n2 });
        return new File([r3], `${t2}.${o2}`, { type: n2 });
      }
    } catch (e3) {
      return console.warn("Error processing data URL:", e3), new File([new Blob([i2], { type: n2 })], `${t2}.${o2}`, { type: n2 });
    }
  }, "S", 0, Z, "u", 0, Q, "j", 0, $, "a", 0, z, "w", 0, (e2, t2) => "string" == typeof e2 && !q(e2) && !x(e2) && !N(e2) && !D(e2) && !(t2?.frame_count && t2.frame_count > 1), "H", 0, Y, "h", 0, N, "N", 0, function(e2) {
    return /heic|heif/i.test(e2);
  }, "O", 0, D, "r", 0, function(e2) {
    return /^image/i.test(e2);
  }, "P", 0, V, "X", 0, q, "J", 0, K, "f", 0, (e2) => {
    if (/^data:image/.test(e2)) return true;
    if (!/^https:\/\//.test(e2)) return false;
    try {
      new URL(e2);
    } catch {
      return false;
    }
    if ((0, T.J)()) return true;
    let t2 = document.createElement("div");
    return t2.style.backgroundImage = `url("${e2}")`, !!t2.style.backgroundImage;
  }, "T", 0, function(e2) {
    return /^video\//i.test(e2);
  }, "g", 0, F, "U", 0, (e2, t2) => {
    if (!t2) return e2;
    if (f.isPictographicUrl(e2)) try {
      let r2 = new URL(e2);
      if (r2.searchParams.delete("color"), (e2.includes("/lined/") || e2.includes("/inkmodern/")) && "object" == typeof t2) {
        let e3 = Object.values(t2).map((e4) => (0, m.default)(e4).toHexString().replace(/^#/, "")).join(",");
        r2.searchParams.set("color", e3);
      } else {
        let e3 = "object" == typeof t2 ? t2.bodyColor : t2;
        r2.searchParams.set("color", e3.replace(/^#/, ""));
      }
      return r2.toString();
    } catch (e3) {
      ;
    }
    return e2;
  }, "b", 0, J, "m", 0, function(e2) {
    let t2 = "image/svg+xml";
    return new File([new Blob(['<?xml version="1.0" standalone="no"?>\r\n', e2], { type: t2 })], "pasted.svg", { type: t2 });
  }, "x", 0, ee, "V", 0, (e2, t2) => !f.isGammaCDNUrl(e2) || q(e2) || t2?.mimeType === "image/svg+xml" || t2?.frame_count && t2.frame_count > 1 || N(e2) && !t2 || D(e2) ? e2 : $(e2, C)], 160396);
}, 242349, (e) => {
  "use strict";
  e.s(["e", 0, (e2) => {
    try {
      let { hostname: t } = new URL(e2);
      return t ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(t)}&sz=32` : void 0;
    } catch {
      return;
    }
  }, "U", 0, (e2) => {
    if (!e2) return "";
    try {
      return new URL(e2).hostname;
    } catch {
      return "";
    }
  }, "J", 0, (e2) => null != e2.match(/\.(jpeg|jpg|gif|png)$/), "f", 0, (e2) => {
    try {
      let { protocol: t } = new URL(e2);
      return "http:" === t || "https:" === t;
    } catch {
      return false;
    }
  }, "g", 0, (e2) => {
    try {
      new URL(e2);
    } catch {
      return false;
    }
    return true;
  }, "s", 0, (e2) => e2.toLowerCase().startsWith("http")]);
}, 357790, (e, t, r) => {
  "use strict";
  var i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2);
    var n2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!n2 || ("get" in n2 ? !t2.__esModule : n2.writable || n2.configurable)) && (n2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, i2, n2);
  } : function(e2, t2, r2, i2) {
    void 0 === i2 && (i2 = r2), e2[i2] = t2[r2];
  }), n = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || i(t2, e2, r2);
  };
  Object.defineProperty(r, "__esModule", { value: true }), n(e.r(163266), r), n(e.r(429302), r);
}, 163266, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.calculateResizeToFitViewport = r.CONTENT_WIDTH_PX = r.MAX_IMAGE_HEIGHT_VIEWPORT = r.BASE_FONT_SIZE = void 0;
  let i = e.r(85901);
  r.BASE_FONT_SIZE = 16, r.MAX_IMAGE_HEIGHT_VIEWPORT = 0.6, r.CONTENT_WIDTH_PX = i.CONTENT_WIDTH_EM * r.BASE_FONT_SIZE, r.calculateResizeToFitViewport = ({ width: e2, height: t2, viewportHeight: i2, currentResize: n }) => {
    if (!e2 || !t2 || (null == n ? void 0 : n.isAuto) === false) return null;
    let a = r.CONTENT_WIDTH_PX, o = i2 * r.MAX_IMAGE_HEIGHT_VIEWPORT;
    return t2 / e2 * a > o ? { width: Math.min(a, e2 / t2 * o), clipType: null, clipPath: null, clipAspectRatio: null, isAuto: true } : null;
  };
}, 429302, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.shouldUploadRemoteUrl = r.isPictographicIconUrl = r.isPictographicUrl = r.isGiphyUrl = r.isUnsplashUrl = r.isGammaCDNUrl = r.GAMMA_IMGPROXY_HOSTNAMES = r.GAMMA_CDN_HOSTNAMES = void 0, r.GAMMA_CDN_HOSTNAMES = ["https://cdn.gamma.app", "https://cdn-staging.gamma.app"], r.GAMMA_IMGPROXY_HOSTNAMES = ["https://imgproxy.gamma.app", "https://imgproxy.staging.gamma.app"];
  let i = ["https://media.giphy.com/", "https://media0.giphy.com/"];
  r.isGammaCDNUrl = (e2) => e2 && "string" == typeof e2 && r.GAMMA_CDN_HOSTNAMES.some((t2) => null == e2 ? void 0 : e2.startsWith(t2 + "/")), r.isUnsplashUrl = (e2) => e2 && "string" == typeof e2 && (null == e2 ? void 0 : e2.startsWith("https://images.unsplash.com/")), r.isGiphyUrl = (e2) => i.some((t2) => e2.startsWith(t2)), r.isPictographicUrl = (e2) => e2.startsWith("https://cdn.pictographic.io/") || e2.startsWith("https://api.pictographic.io/") || e2.startsWith("https://iconscdn.pictographic.ai"), r.isPictographicIconUrl = (e2) => e2.startsWith("https://icon.pictographic.io/") || e2.startsWith("https://iconscdn.pictographic.ai"), r.shouldUploadRemoteUrl = (e2) => e2.startsWith("http") && !(0, r.isGammaCDNUrl)(e2) && !(0, r.isUnsplashUrl)(e2) && !(0, r.isGiphyUrl)(e2) && !(0, r.isPictographicUrl)(e2) && !(0, r.isPictographicIconUrl)(e2);
}]);
