;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f334b247-efca-722f-9cae-7faffb39957c");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 457252, (e) => {
  "use strict";
  var t = e.i(391398), s = e.i(66657), r = e.i(233924), i = e.i(470645), n = e.i(191788), o = e.i(427001);
  let a = (e2) => (0, t.jsx)(o.f, { viewBox: "0 0 24 24", ...e2, children: (0, t.jsx)("path", { fill: "currentColor", d: "M21,5H3C2.621,5,2.275,5.214,2.105,5.553C1.937,5.892,1.973,6.297,2.2,6.6l9,12 c0.188,0.252,0.485,0.4,0.8,0.4s0.611-0.148,0.8-0.4l9-12c0.228-0.303,0.264-0.708,0.095-1.047C21.725,5.214,21.379,5,21,5z" }) }), l = (e2) => (0, t.jsx)(o.f, { viewBox: "0 0 24 24", ...e2, children: (0, t.jsx)("path", { fill: "currentColor", d: "M12.8,5.4c-0.377-0.504-1.223-0.504-1.6,0l-9,12c-0.228,0.303-0.264,0.708-0.095,1.047 C2.275,18.786,2.621,19,3,19h18c0.379,0,0.725-0.214,0.895-0.553c0.169-0.339,0.133-0.744-0.095-1.047L12.8,5.4z" }) });
  var d = e.i(650097), c = e.i(778268), h = e.i(216912), u = e.i(358003), p = e.i(244180);
  let [g, f] = (0, r.f)({ name: "NumberInputStylesContext", errorMessage: `useNumberInputStyles returned is 'undefined'. Seems you forgot to wrap the components in "<NumberInput />" ` }), [m, y] = (0, r.f)({ name: "NumberInputContext", errorMessage: "useNumberInputContext: `context` is undefined. Seems you forgot to wrap number-input's components within <NumberInput />" }), b = (0, h.f)(function(e2, r2) {
    let o2 = (0, p.T)("NumberInput", e2), a2 = (0, s.f)(e2), l2 = (0, c.I)(a2), { htmlProps: h2, ...f2 } = (0, d.f)(l2), y2 = (0, n.useMemo)(() => f2, [f2]);
    return (0, t.jsx)(m, { value: y2, children: (0, t.jsx)(g, { value: o2, children: (0, t.jsx)(u.f.div, { ...h2, ref: r2, className: (0, i.f)("chakra-numberinput", e2.className), __css: { position: "relative", zIndex: 0, ...o2.root } }) }) });
  });
  b.displayName = "NumberInput";
  let S = (0, h.f)(function(e2, s2) {
    let r2 = f();
    return (0, t.jsx)(u.f.div, { "aria-hidden": true, ref: s2, ...e2, __css: { display: "flex", flexDirection: "column", position: "absolute", top: "0", insetEnd: "0px", margin: "1px", height: "calc(100% - 2px)", zIndex: 1, ...r2.stepperGroup } });
  });
  S.displayName = "NumberInputStepper";
  let w = (0, h.f)(function(e2, s2) {
    let { getInputProps: r2 } = y(), n2 = r2(e2, s2), o2 = f();
    return (0, t.jsx)(u.f.input, { ...n2, className: (0, i.f)("chakra-numberinput__field", e2.className), __css: { width: "100%", ...o2.field } });
  });
  w.displayName = "NumberInputField";
  let v = (0, u.f)("div", { baseStyle: { display: "flex", justifyContent: "center", alignItems: "center", flex: 1, transitionProperty: "common", transitionDuration: "normal", userSelect: "none", cursor: "pointer", lineHeight: "normal" } }), A = (0, h.f)(function(e2, s2) {
    let r2 = f(), { getDecrementButtonProps: i2 } = y(), n2 = i2(e2, s2);
    return (0, t.jsx)(v, { ...n2, __css: r2.stepper, children: e2.children ?? (0, t.jsx)(a, {}) });
  });
  A.displayName = "NumberDecrementStepper";
  let I = (0, h.f)(function(e2, s2) {
    let { getIncrementButtonProps: r2 } = y(), i2 = r2(e2, s2), n2 = f();
    return (0, t.jsx)(v, { ...i2, __css: n2.stepper, children: e2.children ?? (0, t.jsx)(l, {}) });
  });
  I.displayName = "NumberIncrementStepper", e.s(["I", 0, A, "Z", 0, I, "a", 0, b, "M", 0, w, "k", 0, S], 457252);
}, 69612, (e, t, s) => {
  var r = e.r(650119), i = e.r(679617), n = e.r(734403), o = e.r(648346), a = e.r(963115), l = e.r(33483);
  t.exports = function(e2, t2, s2, d) {
    var c = -1, h = i, u = true, p = e2.length, g = [], f = t2.length;
    if (!p) return g;
    s2 && (t2 = o(t2, a(s2))), d ? (h = n, u = false) : t2.length >= 200 && (h = l, u = false, t2 = new r(t2));
    e: for (; ++c < p; ) {
      var m = e2[c], y = null == s2 ? m : s2(m);
      if (m = d || 0 !== m ? m : 0, u && y == y) {
        for (var b = f; b--; ) if (t2[b] === y) continue e;
        g.push(m);
      } else h(t2, y, d) || g.push(m);
    }
    return g;
  };
}, 754149, (e, t, s) => {
  var r = e.r(69612), i = e.r(623428), n = e.r(163098);
  t.exports = i(function(e2, t2) {
    return n(e2) ? r(e2, t2) : [];
  });
}, 813521, (e, t, s) => {
  "use strict";
  Object.defineProperty(s, "__esModule", { value: true }), Object.defineProperty(s, "ImageConfigContext", { enumerable: true, get: function() {
    return n;
  } });
  let r = e.r(731640)._(e.r(191788)), i = e.r(215125), n = r.default.createContext(i.imageConfigDefault);
}, 215125, (e, t, s) => {
  "use strict";
  Object.defineProperty(s, "__esModule", { value: true });
  var r = { VALID_LOADERS: function() {
    return n;
  }, imageConfigDefault: function() {
    return d;
  }, prepareImageConfig: function() {
    return l;
  } };
  for (var i in r) Object.defineProperty(s, i, { enumerable: true, get: r[i] });
  let n = ["default", "imgix", "cloudinary", "akamai", "custom"], o = {}, a = /* @__PURE__ */ new WeakMap();
  function l(e2, t2) {
    let s2 = e2 ?? o, r2 = t2 ?? o, i2 = a.get(s2);
    if (i2) {
      let e3 = i2.get(r2);
      if (e3) return e3;
    }
    let n2 = e2 || t2 || d, l2 = [...n2.deviceSizes].sort((e3, t3) => e3 - t3), c = [...n2.imageSizes], h = { deviceSizes: l2, imageSizes: c, allSizes: [...l2, ...c].sort((e3, t3) => e3 - t3), qualities: void 0 === n2.qualities ? void 0 : [...n2.qualities].sort((e3, t3) => e3 - t3), path: n2.path, loader: n2.loader, dangerouslyAllowSVG: n2.dangerouslyAllowSVG, unoptimized: n2.unoptimized, domains: n2.domains, remotePatterns: n2.remotePatterns, localPatterns: "u" < typeof window && void 0 !== t2 ? t2.localPatterns : n2.localPatterns, output: n2.output };
    return i2 || (i2 = /* @__PURE__ */ new WeakMap(), a.set(s2, i2)), i2.set(r2, h), h;
  }
  let d = { deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], imageSizes: [32, 48, 64, 96, 128, 256, 384], path: "/_next/image", loader: "default", loaderFile: "", domains: [], disableStaticImages: false, minimumCacheTTL: 14400, formats: ["image/webp"], maximumDiskCacheSize: void 0, maximumRedirects: 3, maximumResponseBody: 5e7, dangerouslyAllowLocalIP: false, dangerouslyAllowSVG: false, contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;", contentDispositionType: "attachment", localPatterns: void 0, remotePatterns: [], qualities: [75], unoptimized: false, customCacheHandler: false };
}, 864216, 82899, (e) => {
  "use strict";
  var t = e.i(391398), s = e.i(676828), r = e.i(818315), i = e.i(918228), n = e.i(887527), o = e.i(408122);
  let a = { src: e.i(462007).default, width: 540, height: 449, blurWidth: 8, blurHeight: 7, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAHCAYAAAA1WQxeAAAA8klEQVR42gHnABj/AEVwUAhEcVMQfHp2hU5hUnFIXU51gXuBsjV0dF4rc3prABh1m7MVdaHFVGZ57G5zcvp/gn/7XW17/A10rvkFd7b8AAN4vf8Oc7P/WnGG/7KyrP/Ft67/l56X/yh9q/8FeLf/AAR5vf8qfb7/jaK9/6GqnP+6sqP/4NvG/4ist/88foH/ACd+rf9QgsD/maq5/3uifP+wvqL/39nE/8jIuf94iGP/AG2PhP9jgsD/mpi5/9O6rP/Z1L//2tbC/9TSwv6dopX7AF+Kn/hRd6rrc4Oe2ri1o8WstZuunKuRlY2ghnx4knhkEQGKEStuoPgAAAAASUVORK5CYII=" };
  e.s(["f", 0, a], 82899), e.s(["f", 0, ({ title: e2, message: l, children: d, stackProps: c }) => (0, t.jsxs)(i.f, { spacing: 4, alignItems: "center", textAlign: "center", ...c, children: [(0, t.jsx)(r.f, { src: a.src, w: { base: 40, sm: 60 }, alt: o.X._({ id: "bHdr_A" }) }), (0, t.jsx)(s.f, { size: "lg", css: { textWrap: "balance" }, children: e2 }), l && (0, t.jsx)(n.f, { css: { textWrap: "balance" }, children: l }), d] })], 864216);
}, 850785, 182989, 742389, (e) => {
  "use strict";
  var t = e.i(162979), s = e.i(625945), r = e.i(7990), i = e.i(476696), n = e.i(1388), o = e.i(211753), a = e.i(831860), l = e.i(154359);
  class d extends a.S {
    constructor(e2) {
      super(), this.doc = e2, this.clientID = e2.clientID, this.states = /* @__PURE__ */ new Map(), this.meta = /* @__PURE__ */ new Map(), this._checkInterval = setInterval(() => {
        let e3 = n.f();
        null !== this.getLocalState() && 15e3 <= e3 - this.meta.get(this.clientID).lastUpdated && this.setLocalState(this.getLocalState());
        let t2 = [];
        this.meta.forEach((s2, r2) => {
          r2 !== this.clientID && 3e4 <= e3 - s2.lastUpdated && this.states.has(r2) && t2.push(r2);
        }), t2.length > 0 && c(this, t2, "timeout");
      }, o.w(3e3)), e2.on("destroy", () => {
        this.destroy();
      }), this.setLocalState({});
    }
    destroy() {
      this.emit("destroy", [this]), this.setLocalState(null), super.destroy(), clearInterval(this._checkInterval);
    }
    getLocalState() {
      return this.states.get(this.clientID) || null;
    }
    setLocalState(e2) {
      let t2 = this.clientID, s2 = this.meta.get(t2), r2 = void 0 === s2 ? 0 : s2.clock + 1, i2 = this.states.get(t2);
      null === e2 ? this.states.delete(t2) : this.states.set(t2, e2), this.meta.set(t2, { clock: r2, lastUpdated: n.f() });
      let o2 = [], a2 = [], d2 = [], c2 = [];
      null === e2 ? c2.push(t2) : null == i2 ? null != e2 && o2.push(t2) : (a2.push(t2), l.g(i2, e2) || d2.push(t2)), (o2.length > 0 || d2.length > 0 || c2.length > 0) && this.emit("change", [{ added: o2, updated: d2, removed: c2 }, "local"]), this.emit("update", [{ added: o2, updated: a2, removed: c2 }, "local"]);
    }
    setLocalStateField(e2, t2) {
      let s2 = this.getLocalState();
      null !== s2 && this.setLocalState({ ...s2, [e2]: t2 });
    }
    getStates() {
      return this.states;
    }
  }
  let c = (e2, t2, s2) => {
    let r2 = [];
    for (let s3 = 0; s3 < t2.length; s3++) {
      let i2 = t2[s3];
      if (e2.states.has(i2)) {
        if (e2.states.delete(i2), i2 === e2.clientID) {
          let t3 = e2.meta.get(i2);
          e2.meta.set(i2, { clock: t3.clock + 1, lastUpdated: n.f() });
        }
        r2.push(i2);
      }
    }
    r2.length > 0 && (e2.emit("change", [{ added: [], updated: [], removed: r2 }, s2]), e2.emit("update", [{ added: [], updated: [], removed: r2 }, s2]));
  }, h = (e2, t2, s2) => {
    let r2 = i.i(t2), o2 = n.f(), a2 = [], d2 = [], c2 = [], h2 = [], u2 = i.W(r2);
    for (let t3 = 0; t3 < u2; t3++) {
      let t4 = i.W(r2), s3 = i.W(r2), n2 = JSON.parse(i.V(r2)), u3 = e2.meta.get(t4), p2 = e2.states.get(t4), g2 = void 0 === u3 ? 0 : u3.clock;
      (g2 < s3 || g2 === s3 && null === n2 && e2.states.has(t4)) && (null === n2 ? t4 === e2.clientID && null != e2.getLocalState() ? s3++ : e2.states.delete(t4) : e2.states.set(t4, n2), e2.meta.set(t4, { clock: s3, lastUpdated: o2 }), void 0 === u3 && null !== n2 ? a2.push(t4) : void 0 !== u3 && null === n2 ? h2.push(t4) : null !== n2 && (l.g(n2, p2) || c2.push(t4), d2.push(t4)));
    }
    (a2.length > 0 || c2.length > 0 || h2.length > 0) && e2.emit("change", [{ added: a2, updated: c2, removed: h2 }, s2]), (a2.length > 0 || d2.length > 0 || h2.length > 0) && e2.emit("update", [{ added: a2, updated: d2, removed: h2 }, s2]);
  };
  e.s(["P", 0, d, "J", 0, h, "$", 0, (e2, t2, s2 = e2.states) => {
    let i2 = t2.length, n2 = r.F();
    r.Z(n2, i2);
    for (let o2 = 0; o2 < i2; o2++) {
      let i3 = t2[o2], a2 = s2.get(i3) || null, l2 = e2.meta.get(i3).clock;
      r.Z(n2, i3), r.Z(n2, l2), r.T(n2, JSON.stringify(a2));
    }
    return r.m(n2);
  }], 182989);
  var u = e.i(802818), p = e.i(526128);
  let g = "gammaEditorFrameHello", f = "gammaEditorFrameConnect", m = "editorFrameParent";
  e.s(["W", 0, g, "$", 0, "editorFrameChild", "X", 0, f, "u", 0, m, "p", 0, ["User", "I18n", "Credits", "Monetization"], "Y", 0, 1], 742389);
  class y {
    port = null;
    ydoc = new u.Doc();
    awareness = new d(this.ydoc);
    init = null;
    listeners = /* @__PURE__ */ new Set();
    gqlId = 0;
    gqlResend = /* @__PURE__ */ new Map();
    fetchId = 0;
    fetches = /* @__PURE__ */ new Map();
    gqlObservers = /* @__PURE__ */ new Map();
    ready;
    initialized = false;
    editorListening = false;
    constructor() {
      this.ready = new Promise((e2) => {
        let t2 = (t3) => {
          if (t3.source !== window.parent || !(0, p._)(t3.origin, (0, p.h)()) || t3.data?.type !== f || !t3.ports[0]) return;
          let s2 = null !== this.port;
          this.port?.close(), this.port = t3.ports[0], this.port.onmessage = (t4) => this.handle(t4.data, e2), s2 && (this.send({ type: "yupdate", update: u.encodeStateAsUpdate(this.ydoc) }), this.gqlResend.forEach((e3) => e3()), this.initialized && this.send({ type: "ready" }), this.editorListening && this.send({ type: "editorReady" }));
        };
        window.addEventListener("message", t2), window.parent.postMessage({ type: g, version: 1 }, (0, p.h)() ?? "*");
      }), setInterval(() => this.reportBlockedRequests(), 2e3), this.ydoc.on("update", (e2, t2) => {
        t2 !== m && this.send({ type: "yupdate", update: e2 });
      });
    }
    reportedBlocked = 0;
    reportBlockedRequests() {
      let e2 = window.__editorFrameBlockedRequests ?? [];
      for (; this.reportedBlocked < e2.length; this.reportedBlocked++) this.send({ type: "netBlocked", url: e2[this.reportedBlocked] });
    }
    markReady() {
      this.initialized = true, this.send({ type: "ready" });
    }
    setEditorListening(e2) {
      this.editorListening = e2, e2 && this.send({ type: "editorReady" });
    }
    send(e2) {
      this.port?.postMessage(e2);
    }
    on(e2) {
      return this.listeners.add(e2), () => {
        this.listeners.delete(e2);
      };
    }
    handle(e2, t2) {
      switch (e2.type) {
        case "init":
          this.init = e2.init, u.applyUpdate(this.ydoc, e2.init.ydocState, m), e2.init.awareness && h(this.awareness, e2.init.awareness, m), t2(e2.init), this.reportBlockedRequests();
          break;
        case "yupdate":
          u.applyUpdate(this.ydoc, e2.update, m);
          break;
        case "awareness":
          h(this.awareness, e2.update, m);
          break;
        case "gql:next":
          this.gqlObservers.get(e2.id)?.next(e2.result);
          break;
        case "gql:error":
          this.gqlObservers.get(e2.id)?.error(Error(e2.error)), this.gqlObservers.delete(e2.id), this.gqlResend.delete(e2.id);
          break;
        case "aiFetch:head": {
          let t3 = this.fetches.get(e2.id);
          if (!t3) break;
          let s2 = new ReadableStream({ start: (e3) => {
            t3.controller = e3;
          }, cancel: () => {
            this.fetches.delete(e2.id), this.send({ type: "aiFetch:cancel", id: e2.id });
          } });
          t3.resolve(new Response(s2, { status: e2.status, headers: e2.headers }));
          break;
        }
        case "aiFetch:chunk":
          this.fetches.get(e2.id)?.controller?.enqueue(e2.chunk);
          break;
        case "aiFetch:end":
          this.fetches.get(e2.id)?.controller?.close(), this.fetches.delete(e2.id);
          break;
        case "aiFetch:error": {
          let t3 = this.fetches.get(e2.id);
          this.fetches.delete(e2.id), t3?.controller ? t3.controller.error(Error(e2.error)) : t3?.reject(TypeError(e2.error));
          break;
        }
        case "gql:rejected":
          this.gqlObservers.get(e2.id)?.error(Error(`[editorFrame] parent refused ${e2.operationName}: ${e2.reason}`)), this.gqlObservers.delete(e2.id), this.gqlResend.delete(e2.id);
          break;
        case "gql:complete":
          this.gqlObservers.get(e2.id)?.complete(), this.gqlObservers.delete(e2.id), this.gqlResend.delete(e2.id);
      }
      this.listeners.forEach((t3) => t3(e2));
    }
    relayFetch(e2, t2) {
      let s2 = ++this.fetchId, r2 = [...new Headers(t2?.headers).entries()], i2 = "string" == typeof t2?.body ? t2.body : null;
      return new Promise((n2, o2) => {
        this.fetches.set(s2, { resolve: n2, reject: o2 });
        let a2 = () => this.send({ type: "aiFetch", id: s2, url: new URL(e2, window.location.href).href, method: t2?.method ?? "GET", headers: r2, body: i2 });
        this.port ? a2() : this.ready.then(a2), t2?.signal?.addEventListener("abort", () => {
          let e3 = this.fetches.get(s2);
          this.fetches.delete(s2), this.send({ type: "aiFetch:cancel", id: s2 }), e3?.controller?.error(new DOMException("Aborted", "AbortError")), e3?.reject(new DOMException("Aborted", "AbortError"));
        });
      });
    }
    createApolloLink() {
      return new t.f((e2) => new s.f((t2) => {
        let s2 = ++this.gqlId;
        this.gqlObservers.set(s2, { next: (e3) => t2.next(e3), error: (e3) => t2.error(e3), complete: () => t2.complete() });
        let r2 = () => this.send({ type: "gql", id: s2, operationName: e2.operationName, variables: e2.variables ?? {} });
        return this.gqlResend.set(s2, r2), this.port ? r2() : this.ready.then(r2), () => {
          this.gqlResend.delete(s2), this.gqlObservers.delete(s2) && this.send({ type: "gql:unsubscribe", id: s2 });
        };
      }));
    }
    createProviderStandIn(e2) {
      let t2 = () => {
      };
      return { document: this.ydoc, awareness: this.awareness, configuration: { name: e2, parameters: {} }, status: "connected", isSynced: true, isAuthenticated: true, on: t2, off: t2, connect: t2, disconnect: t2, destroy: t2, forceSync: t2, sendStateless: t2, subscribeToBroadcastChannel: t2 };
    }
  }
  let b = null;
  e.s(["f", 0, () => (b || (b = new y()), b)], 850785);
}, 724376, (e) => {
  "use strict";
  var t = e.i(584710), s = e.i(418755), r = e.i(89699), i = e.i(729032);
  function n(e2, t2) {
    try {
      r.m.setItem(e2, JSON.stringify(t2));
    } catch (e3) {
      console.error("[guideStore] Error writing localStorage item", e3);
    }
  }
  e.s(["i", 0, function() {
    n(t.t, {}), (0, s.R)().dispatch(i.D.clearHistoryAction());
  }, "r", 0, function(e2, t2, r2) {
    (0, s.R)().dispatch(i.D.registerGuideAction({ location: e2, key: t2, registration: r2 }));
  }, "s", 0, function(e2) {
    n(t.I, e2), (0, s.R)().dispatch(i.D.setForcedGuideKeyAction({ key: e2 }));
  }, "d", 0, function(e2, t2) {
    (0, s.R)().dispatch(i.D.unregisterGuideAction({ location: e2, key: t2 }));
  }, "m", 0, function(e2, r2) {
    let o = (0, s.R)(), a = (0, i.a)(o.getState()), l = { ...a, [e2]: { ...a[e2], ...r2 } };
    n(t.t, l), o.dispatch(i.D.updateHistoryAction({ key: e2, patch: r2 }));
  }]);
}, 214804, (e) => {
  "use strict";
  var t = e.i(275316), s = e.i(849187), r = e.i(731378), i = e.i(418755), n = e.i(25747), o = e.i(820555), a = e.i(45652), l = e.i(736386);
  e.s(["f", 0, (e2, d) => {
    let c = (0, a.Q)(), { userStatus: h, currentWorkspace: u } = (0, n.G)(), { product: p, isProductLoading: g, isSubscriptionLoading: f } = (0, l.l)(), m = (0, t.Z)(u?.id), y = (0, i.g)(r.V), b = (({ isShowingOffer: e3, isMounted: t2, userStatus: s2, isPlanReady: r2, isFreeWorkspace: i2, isDocWorkspaceSet: n2, hasFlagsForWorkspace: a2 }) => e3 ? t2 ? (0, o.Q)() ? "ineligible" : "loading" === s2 ? "loading" : "loggedIn" !== s2 || r2 && !i2 || n2 && !a2 ? "ineligible" : r2 && a2 ? "eligible" : "loading" : "loading" : "ineligible")({ isShowingOffer: e2, isMounted: c, userStatus: h, isPlanReady: !!u?.id && !g && !f, isFreeWorkspace: null === p, isDocWorkspaceSet: y, hasFlagsForWorkspace: m }), S = (0, s.G)("eligible" === b ? "plusSlideLimitPaintedDoor" : void 0, { surface: d });
    return "ineligible" !== b && ("loading" === b || void 0 === S ? "pending" : S);
  }]);
}, 54120, 396662, 422855, 1605, 712968, 588848, (e) => {
  "use strict";
  var t = e.i(979021), s = e.i(476116), r = e.i(754149), i = e.i(275316), n = e.i(418755);
  let o = Math.floor, a = Math.abs, l = Math.round, d = Math.log10;
  e.s(["h", 0, a, "V", 0, (e2) => Math.pow(10, e2), "w", 0, o, "M", 0, (e2) => 0 !== e2 ? e2 < 0 : 1 / e2 < 0, "F", 0, d, "y", 0, (e2, t2) => e2 > t2 ? e2 : t2, "t", 0, (e2, t2) => e2 < t2 ? e2 : t2, "H", 0, l], 396662);
  let c = (e2) => new Promise(e2);
  Promise.all.bind(Promise);
  let h = (e2) => Error(e2);
  e.s(["f", 0, h], 422855);
  let u = (e2) => c((t2, s2) => {
    e2.onerror = (e3) => s2(Error(e3.target.error)), e2.onsuccess = (e3) => t2(e3.target.result);
  }), p = (e2) => u(indexedDB.deleteDatabase(e2)), g = (e2, t2, s2 = "readwrite") => {
    let r2 = e2.transaction(t2, s2);
    return t2.map((e3) => b(r2, e3));
  }, f = (e2, t2) => u(e2.count(t2)), m = (e2, t2) => u(e2.delete(t2)), y = (e2, t2) => u(e2.add(t2)), b = (e2, t2) => e2.objectStore(t2), S = () => /* @__PURE__ */ new Map(), w = () => /* @__PURE__ */ new Set(), v = Array.from, A = Array.isArray;
  e.s(["f", 0, v, "o", 0, A, "I", 0, (e2, t2) => {
    let s2 = Array(e2);
    for (let r2 = 0; r2 < e2; r2++) s2[r2] = t2(r2, s2);
    return s2;
  }], 1605);
  class I {
    constructor() {
      this._observers = S();
    }
    on(e2, t2) {
      var s2;
      let r2;
      (s2 = this._observers, void 0 === (r2 = s2.get(e2)) && s2.set(e2, r2 = w()), r2).add(t2);
    }
    once(e2, t2) {
      let s2 = (...r2) => {
        this.off(e2, s2), t2(...r2);
      };
      this.on(e2, s2);
    }
    off(e2, t2) {
      let s2 = this._observers.get(e2);
      void 0 !== s2 && (s2.delete(t2), 0 === s2.size && this._observers.delete(e2));
    }
    emit(e2, t2) {
      return v((this._observers.get(e2) || S()).values()).forEach((e3) => e3(...t2));
    }
    destroy() {
      this._observers = S();
    }
  }
  e.s(["f", 0, I], 712968);
  var x = e.i(802818);
  let _ = "custom", R = "updates", D = (e2, t2 = () => {
  }) => {
    let s2, r2, [i2] = g(e2.db, [R]);
    return (s2 = e2._dbref, r2 = IDBKeyRange.lowerBound(s2, false), u(i2.getAll(r2, void 0))).then((s3) => {
      t2(i2), x.transact(e2.doc, () => {
        s3.forEach((t3) => x.applyUpdate(e2.doc, t3));
      }, e2, false);
    }).then(() => ((e3, t3 = null) => {
      let s3;
      return s3 = null, ((e4, t4, s4, r3 = "next") => {
        let i3, n2;
        return i3 = e4.openKeyCursor(t4, r3), n2 = (e5) => s4(e5.key), c((e5, t5) => {
          i3.onerror = t5, i3.onsuccess = async (t6) => {
            let s5 = t6.target.result;
            if (null === s5 || await n2(s5) === false) return e5();
            s5.continue();
          };
        });
      })(e3, t3, (e4) => (s3 = e4, false), "prev").then(() => s3);
    })(i2).then((t3) => {
      e2._dbref = t3 + 1;
    })).then(() => f(i2).then((t3) => {
      e2._dbsize = t3;
    })).then(() => i2);
  };
  class q extends I {
    constructor(e2, t2) {
      let s2;
      super(), this.doc = t2, this.name = e2, this._dbref = 0, this._dbsize = 0, this._destroyed = false, this.db = null, this.synced = false, this._db = (s2 = (e3) => [["updates", { autoIncrement: true }], ["custom"]].forEach((t3) => e3.createObjectStore.apply(e3, t3)), c((t3, r2) => {
        let i2 = indexedDB.open(e2);
        i2.onupgradeneeded = (e3) => s2(e3.target.result), i2.onerror = (e3) => r2(h(e3.target.error)), i2.onsuccess = (e3) => {
          let s3 = e3.target.result;
          s3.onversionchange = () => {
            s3.close();
          }, t3(s3);
        };
      })), this.whenSynced = this._db.then((e3) => (this.db = e3, D(this, (e4) => y(e4, x.encodeStateAsUpdate(t2))).then(() => (this._destroyed || (this.emit("synced", [this]), this.synced = true), this)))), this._storeTimeout = 1e3, this._storeTimeoutId = null, this._storeUpdate = (e3, t3) => {
        if (this.db && t3 !== this) {
          let [t4] = g(this.db, [R]);
          y(t4, e3), ++this._dbsize >= 500 && (null !== this._storeTimeoutId && clearTimeout(this._storeTimeoutId), this._storeTimeoutId = setTimeout(() => {
            ((e4, t5 = true) => D(e4).then((s3) => {
              (t5 || e4._dbsize >= 500) && y(s3, x.encodeStateAsUpdate(e4.doc)).then(() => {
                let t6;
                return m(s3, (t6 = e4._dbref, IDBKeyRange.upperBound(t6, true)));
              }).then(() => f(s3).then((t6) => {
                e4._dbsize = t6;
              }));
            }))(this, false), this._storeTimeoutId = null;
          }, this._storeTimeout));
        }
      }, t2.on("update", this._storeUpdate), this.destroy = this.destroy.bind(this), t2.on("destroy", this.destroy);
    }
    destroy() {
      return this._storeTimeoutId && clearTimeout(this._storeTimeoutId), this.doc.off("update", this._storeUpdate), this.doc.off("destroy", this.destroy), this._destroyed = true, this._db.then((e2) => {
        e2.close();
      });
    }
    clearData() {
      return this.destroy().then(() => {
        p(this.name);
      });
    }
    get(e2) {
      return this._db.then((t2) => {
        let [s2] = g(t2, [_], "readonly");
        return u(s2.get(e2));
      });
    }
    set(e2, t2) {
      return this._db.then((s2) => {
        let [r2] = g(s2, [_]);
        return u(r2.put(t2, e2));
      });
    }
    del(e2) {
      return this._db.then((t2) => {
        let [s2] = g(t2, [_]);
        return m(s2, e2);
      });
    }
  }
  var k = e.i(551880), E = e.i(367792), P = e.i(402801);
  let C = () => !E.S.IS_OPAQUE_ORIGIN && "indexedDB" in window && "localStorage" in window && P.f;
  e.s(["J", 0, C, "j", 0, () => !("u" < typeof navigator) && "serviceWorker" in navigator && C()], 588848);
  var N = e.i(233134), O = e.i(420564);
  let j = C();
  class T {
    store = (0, n.R)();
    async enable() {
    }
    async disable() {
    }
    get enabled() {
      return j && ((0, O.s)(this.store.getState()) || i.h.get("offlineEditing"));
    }
    hasCachedCopy(e2) {
      return this.enabled && !!(0, O.q)(this.store.getState())[e2];
    }
    async loadYDoc(e2, t2) {
      return this.enabled ? !!(0, O.q)(this.store.getState())[e2] && (this.setup(e2, t2), true) : (console.warn("Cannot setupForDocLoad when it is not enabled"), false);
    }
    async syncYDoc(e2, t2) {
      this.enabled ? (await this.setup(e2, t2), this.store.dispatch((0, O.y)({ docId: e2, lastSynced: (/* @__PURE__ */ new Date()).toISOString() }))) : console.warn("Cannot setup IndexedDB for doc as it is not enabled");
    }
    setup(e2, s2) {
      return new Promise((r2) => {
        let i2 = new q(e2, s2), n2 = (0, t.default)(() => {
          let e3 = s2.getMap("SCHEMA_VERSION").get("REQUIRED_VERSION");
          i2.set("lastUpdated", (/* @__PURE__ */ new Date()).toISOString()), i2.set("schemaVersion", e3 || "");
        }, 1e3);
        s2.on("update", n2), s2.on("destroy", () => {
          n2.cancel(), r2();
        }), i2.on("synced", () => {
          r2();
        });
      });
    }
    async gc() {
      let e2 = Date.now(), t2 = Object.values(this.syncedYDocs).filter((t3) => !!t3.lastSynced && e2 - new Date(t3.lastSynced).getTime() > N.$).map((e3) => e3.docId), s2 = (0, k.qd)(this.store.getState());
      s2 ? this.removeDocs((0, r.default)(t2, s2)) : this.removeDocs(t2);
    }
    async removeDocs(e2) {
      if (0 === e2.length) return;
      this.store.dispatch((0, O.Y)({ docIds: e2 }));
      let t2 = e2.map((e3) => p(e3));
      await Promise.all(t2);
    }
    async debug() {
      return { syncedYdocs: this.syncedYDocs };
    }
    get syncedYDocs() {
      return (0, O.q)(this.store.getState());
    }
  }
  let M = (0, s.default)(() => new T());
  e.s(["f", 0, M], 54120);
}, 964369, (e) => {
  "use strict";
  let t = (e2) => {
    let t2 = [], s2 = 0, r2 = 0;
    for (let i2 = 0; i2 < e2.length; i2++) {
      let n2 = e2[i2];
      "(" === n2 || "[" === n2 ? s2++ : ")" === n2 || "]" === n2 ? s2-- : "," === n2 && 0 === s2 && (t2.push(e2.slice(r2, i2).trim()), r2 = i2 + 1);
    }
    return t2.push(e2.slice(r2).trim()), t2.filter(Boolean);
  }, s = /::[a-zA-Z-]+(\([^)]*\))?|:(before|after|first-line|first-letter)(?![\w-])/g, r = (e2, r2) => {
    let i2 = r2 ? t(e2).map((e3) => e3.includes("&") ? e3.replaceAll("&", `:is(${r2})`) : `:is(${r2}) ${e3}`).join(", ") : e2;
    return t(i2.replace(s, "")).map((e3) => e3.trim()).filter((e3) => e3 && !e3.endsWith(":") && !e3.endsWith(">")).join(", ");
  }, i = (e2, t2, s2, n2, o2, a2 = null) => {
    for (let l of Array.from(e2)) if (l instanceof CSSStyleRule) {
      let e3 = r(l.selectorText, a2);
      l.style.length > 0 && o2.push({ source: t2, scope: s2, condition: n2, rule: l, matchSelector: e3 });
      let d = l.cssRules;
      d?.length && i(d, t2, s2, n2, o2, e3 || a2);
    } else if (l instanceof CSSGroupingRule) {
      let e3 = null;
      if (l instanceof CSSMediaRule) {
        if (!window.matchMedia(l.conditionText).matches) continue;
        e3 = `@media ${l.conditionText}`;
      } else if (l instanceof CSSSupportsRule) {
        if (!CSS.supports(l.conditionText)) continue;
        e3 = `@supports ${l.conditionText}`;
      } else l instanceof CSSConditionRule && (e3 = `@container ${l.conditionText}`);
      let r2 = n2 && e3 ? `${n2} and ${e3}` : e3 ?? n2;
      i(l.cssRules, t2, s2, r2, o2, a2);
    }
  }, n = () => {
    let e2 = [], t2 = /* @__PURE__ */ new Set();
    return document.querySelectorAll("style[data-custom-css-source]").forEach((s2) => {
      let { customCssSource: r2, customCssScope: n2 } = s2.dataset;
      if (!s2.sheet) return;
      let o2 = `${r2}|${n2}`;
      if (!t2.has(o2)) {
        t2.add(o2);
        try {
          i(s2.sheet.cssRules, r2 ?? "?", n2, null, e2);
        } catch {
        }
      }
    }), e2;
  }, o = (e2, t2) => {
    if (!t2.matchSelector) return false;
    try {
      if (t2.scope && !e2.closest(t2.scope)) return false;
      return e2.matches(t2.matchSelector);
    } catch {
      return false;
    }
  }, a = (e2) => ({ source: e2.source, scope: e2.scope, condition: e2.condition, selector: e2.rule.selectorText, declarations: ((e3) => {
    let t2 = [];
    for (let s2 = 0; s2 < e3.length; s2++) {
      let r2 = e3.item(s2), i2 = e3.getPropertyPriority(r2);
      t2.push(`${r2}: ${e3.getPropertyValue(r2)}${i2 ? ` !${i2}` : ""};`);
    }
    return t2;
  })(e2.rule.style) });
  e.s(["x", 0, n, "S", 0, (e2, t2) => t2.filter((t3) => o(e2, t3)).map(a), "y", 0, (e2, t2 = n(), s2 = /* @__PURE__ */ new Set()) => {
    if (!t2.length) return [];
    let r2 = /* @__PURE__ */ new Set(), i2 = [], l = (e3) => {
      for (let s3 of t2) {
        if (!o(e3, s3)) continue;
        let t3 = `${s3.source}|${s3.scope}|${s3.rule.selectorText}`;
        r2.has(t3) || (r2.add(t3), i2.push(a(s3)));
      }
    };
    return l(e2), e2.querySelectorAll("*").forEach((t3) => {
      ((e3, t4, s3) => {
        if (!t4.contains(e3)) return false;
        for (let r3 of s3) if (r3 !== t4 && r3.contains(e3)) return false;
        return true;
      })(t3, e2, s2) && l(t3);
    }), i2;
  }, "z", 0, t]);
}, 655650, (e) => {
  "use strict";
  let t = "production" !== e.i(367792).S.APPLICATION_ENVIRONMENT ? new URLSearchParams(window.location.search).get("SCHEMA_VERSION") : null, s = t ? Number(t) : null;
  e.s(["f", 0, s || 198]);
}]);
