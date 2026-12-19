!(function() {
  "use strict";
  "function" != typeof [].at && Object.defineProperty(Array.prototype, "at", { value(t2) {
    var i2 = this.length, n2 = Math.trunc(t2) || 0;
    return 0 > n2 && (n2 += i2), 0 > n2 || n2 >= i2 ? void 0 : this[n2];
  }, writable: true, enumerable: false, configurable: true });
  var t = "undefined" != typeof window ? window : void 0, i = "undefined" != typeof globalThis ? globalThis : t;
  null != i && i.XMLHttpRequest && new i.XMLHttpRequest();
  var n = "undefined" != typeof globalThis ? globalThis : t;
  n && "undefined" == typeof self && (n.self = n), n && "undefined" == typeof File && (n.File = function() {
  });
  var e = null != t ? t : {};
  function a() {
    return a = Object.assign ? Object.assign.bind() : function(t2) {
      for (var i2 = 1; arguments.length > i2; i2++) {
        var n2 = arguments[i2];
        for (var e2 in n2) ({}).hasOwnProperty.call(n2, e2) && (t2[e2] = n2[e2]);
      }
      return t2;
    }, a.apply(null, arguments);
  }
  let r = class {
    constructor() {
      this.t = void 0, this.o = 0, this.i = [];
    }
    l(t2) {
      var i2;
      if (!t2.hadRecentInput) {
        var n2 = this.i[0], e2 = this.i.at(-1);
        this.o && n2 && e2 && 1e3 > t2.startTime - e2.startTime && 5e3 > t2.startTime - n2.startTime ? (this.o += t2.value, this.i.push(t2)) : (this.o = t2.value, this.i = [t2]), null == (i2 = this.t) || i2.call(this, t2);
      }
    }
  };
  var o = () => {
    var t2 = performance.getEntriesByType("navigation")[0];
    if (t2 && t2.responseStart > 0 && t2.responseStart < performance.now()) return t2;
  }, v = (t2) => {
    if ("loading" === document.readyState) return "loading";
    var i2 = o();
    if (i2) {
      if (i2.domInteractive > t2) return "loading";
      if (0 === i2.domContentLoadedEventStart || i2.domContentLoadedEventStart > t2) return "dom-interactive";
      if (0 === i2.domComplete || i2.domComplete > t2) return "dom-content-loaded";
    }
    return "complete";
  }, s = (t2) => {
    var i2 = t2.nodeName;
    return 1 === t2.nodeType ? i2.toLowerCase() : i2.toUpperCase().replace(/^#/, "");
  }, l = (t2) => {
    var i2 = "";
    try {
      for (; 9 !== (null == (n2 = t2) ? void 0 : n2.nodeType); ) {
        var n2, e2, a2 = t2, r2 = a2.id ? "#" + a2.id : [s(a2), ...Array.from(null !== (e2 = a2.classList) && void 0 !== e2 ? e2 : []).sort()].join(".");
        if (i2.length + r2.length > 99) return i2 || r2;
        if (i2 = i2 ? r2 + ">" + i2 : r2, a2.id) break;
        t2 = a2.parentNode;
      }
    } catch (t3) {
    }
    return i2;
  }, f = /* @__PURE__ */ new WeakMap();
  function u(t2, i2) {
    var n2 = f.get(i2);
    return n2 || (n2 = /* @__PURE__ */ new WeakMap(), f.set(i2, n2)), n2.get(t2) || n2.set(t2, new i2()), n2.get(t2);
  }
  var d = -1, c = () => d, h = (t2) => {
    addEventListener("pageshow", ((i2) => {
      i2.persisted && (d = i2.timeStamp, t2(i2));
    }), true);
  }, g = (t2, i2, n2, e2) => {
    var a2, r2;
    return (o2) => {
      i2.value >= 0 && (o2 || e2) && ((r2 = i2.value - (null != a2 ? a2 : 0)) || void 0 === a2) && (a2 = i2.value, i2.delta = r2, i2.rating = ((t3, i3) => t3 > i3[1] ? "poor" : t3 > i3[0] ? "needs-improvement" : "good")(i2.value, n2), t2(i2));
    };
  }, m = (t2) => {
    requestAnimationFrame((() => requestAnimationFrame((() => t2()))));
  }, p = () => {
    var t2, i2;
    return null !== (t2 = null == (i2 = o()) ? void 0 : i2.activationStart) && void 0 !== t2 ? t2 : 0;
  }, b = -1, y = /* @__PURE__ */ new Set(), T = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0, M = (t2) => {
    if ("hidden" === document.visibilityState) {
      if ("visibilitychange" === t2.type) for (var i2 of y) i2();
      isFinite(b) || (b = "visibilitychange" === t2.type ? t2.timeStamp : 0, removeEventListener("prerenderingchange", M, true));
    }
  }, w = function(t2) {
    if (void 0 === t2 && (t2 = false), t2 && (b = 1 / 0), 0 > b) {
      var i2, n2 = p(), e2 = document.prerendering || null == (i2 = globalThis.performance.getEntriesByType("visibility-state").find(((t3) => "hidden" === t3.name && t3.startTime >= n2))) ? void 0 : i2.startTime;
      b = null != e2 ? e2 : T(), addEventListener("visibilitychange", M, true), addEventListener("prerenderingchange", M, true), h((() => {
        setTimeout((() => {
          b = T();
        }));
      }));
    }
    return { get firstHiddenTime() {
      return b;
    }, onHidden(t3) {
      y.add(t3);
    } };
  }, L = function(t2, i2, n2, e2, a2, r2, v2) {
    void 0 === i2 && (i2 = -1), void 0 === e2 && (e2 = 0);
    var s2 = o(), l2 = (null == s2 ? void 0 : s2.navigationId) || 0, f2 = "navigate";
    return n2 ? f2 = n2 : 0 > c() ? s2 && (document.prerendering || p() > 0 ? f2 = "prerender" : document.wasDiscarded ? f2 = "restore" : s2.type && (f2 = s2.type.replace(/_/g, "-"))) : f2 = "back-forward-cache", { name: t2, value: i2, rating: "good", delta: 0, entries: [], id: "v6-" + Date.now() + "-" + (Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: f2, navigationId: e2 || l2, navigationInteractionId: a2, navigationURL: r2 || (null == s2 ? void 0 : s2.name), navigationStartTime: v2 || 0 };
  }, k = function(t2, i2, n2) {
    void 0 === n2 && (n2 = {});
    try {
      var e2 = t2.filter(((t3) => PerformanceObserver.supportedEntryTypes.includes(t3)));
      if (e2.length > 0) {
        var r2 = new PerformanceObserver(((t3) => {
          queueMicrotask((() => {
            var n3 = t3.getEntries();
            e2.length > 1 && n3.sort(((t4, i3) => t4.startTime + t4.duration - (i3.startTime + i3.duration))), i2(n3);
          }));
        }));
        for (var o2 of e2) r2.observe(a({ type: o2, buffered: true }, n2));
        return r2;
      }
    } catch (t3) {
    }
  }, P = (t2) => {
    var i2, n2;
    return (null == (i2 = globalThis.PerformanceObserver) || null == (i2 = i2.supportedEntryTypes) ? void 0 : i2.includes("soft-navigation")) && "function" == typeof (null == (n2 = globalThis.PerformanceSoftNavigation) || null == (n2 = n2.prototype) ? void 0 : n2.getLargestInteractionContentfulPaint) && t2 && t2.reportSoftNavs;
  }, E = (t2, i2) => {
    if (t2.set(i2.navigationId, i2), t2.size > 2) {
      var n2 = t2.keys().next().value;
      void 0 !== n2 && t2.delete(n2);
    }
  }, S = (t2) => {
    var i2 = false;
    return () => {
      i2 || (t2(), i2 = true);
    };
  };
  class C {
    constructor() {
      this.u = void 0;
    }
  }
  var F, D = (t2) => {
    document.prerendering ? addEventListener("prerenderingchange", t2, true) : t2();
  }, I = [1800, 3e3], O = function(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = P(i2);
    D((() => {
      var e2, a2 = u(i2, C), r2 = w(), o2 = L("FCP"), v2 = k(["paint"], ((t3) => {
        for (var i3 of t3) "first-contentful-paint" === i3.name && (v2.disconnect(), r2.firstHiddenTime > i3.startTime && (o2.value = Math.max(i3.startTime - p(), 0), o2.entries.push(i3), o2.navigationId = i3.navigationId || o2.navigationId, e2(true)));
      }));
      v2 && (e2 = g(t2, o2, I, i2.reportAllChanges), h(((n3) => {
        o2 = L("FCP", -1, "back-forward-cache", o2.navigationId, o2.navigationInteractionId, o2.navigationURL, c()), e2 = g(t2, o2, I, i2.reportAllChanges), m((() => {
          o2.value = performance.now() - n3.timeStamp, e2(true);
        }));
      }))), n2 && k(["soft-navigation"], ((n3) => {
        n3.forEach(((n4) => {
          a2.u && n4.navigationId && E(a2.u, n4);
          var r3 = Math.max((n4.presentationTime || n4.paintTime || 0) - n4.startTime, 0);
          o2 = L("FCP", r3, "soft-navigation", n4.navigationId, n4.interactionId, n4.name, n4.startTime), (e2 = g(t2, o2, I, i2.reportAllChanges))(true);
        }));
      }), i2);
    }));
  }, j = [0.1, 0.25], A = (t2) => t2.find(((t3) => {
    var i2;
    return 1 === (null == (i2 = t3.node) ? void 0 : i2.nodeType);
  })) || t2[0], q = 0, B = 1 / 0, W = 0, N = (t2) => {
    for (var i2 of t2) i2.interactionId && (B = Math.min(B, i2.interactionId), W = Math.max(W, i2.interactionId), q = W ? (W - B) / 7 + 1 : 0);
  }, H = () => {
    var t2;
    return F ? q : null !== (t2 = performance.interactionCount) && void 0 !== t2 ? t2 : 0;
  };
  let R = class {
    constructor() {
      this.h = 0, this.v = [], this.p = /* @__PURE__ */ new Map(), this.m = void 0, this.M = void 0;
    }
    T() {
      return H() - this.h;
    }
    D() {
      this.h = H(), this.v.length = 0, this.p.clear();
    }
    S(t2) {
      var i2 = this.T(), n2 = Math.min(this.v.length - 1, Math.floor(i2 / 50));
      return !i2 || -1 !== n2 || "soft-navigation" !== t2 && "back-forward-cache" !== t2 ? this.v[n2] : { k: 8, id: -1, entries: [] };
    }
    l(t2) {
      var i2;
      if (null != (i2 = this.m) && i2.call(this, t2), t2.interactionId) {
        var n2 = this.v.at(-1), e2 = this.p.get(t2.interactionId);
        if (e2 || 10 > this.v.length || t2.duration > n2.k) {
          var a2;
          if (e2 ? t2.duration > e2.k ? (e2.entries = [t2], e2.k = t2.duration) : t2.duration === e2.k && t2.startTime === e2.entries[0].startTime && e2.entries.push(t2) : (this.p.set((e2 = { id: t2.interactionId, entries: [t2], k: t2.duration }).id, e2), this.v.push(e2)), this.v.sort(((t3, i3) => i3.k - t3.k)), this.v.length > 10) {
            var r2 = this.v.splice(10);
            for (var o2 of r2) this.p.delete(o2.id);
          }
          null == (a2 = this.M) || a2.call(this, e2);
        }
      }
    }
  };
  var U = (t2) => {
    var i2 = "requestIdleCallback" in globalThis ? 1e3 : 0, n2 = globalThis.requestIdleCallback || setTimeout, e2 = globalThis.cancelIdleCallback || clearTimeout;
    if ("hidden" === document.visibilityState) t2();
    else {
      var a2 = S(t2), r2 = -1, o2 = () => {
        e2(r2), a2();
      };
      addEventListener("visibilitychange", o2, { once: true, capture: true }), r2 = n2((() => {
        removeEventListener("visibilitychange", o2, { capture: true }), a2();
      }), { timeout: i2 });
    }
  }, _ = [200, 500];
  let x = class {
    constructor() {
      this.m = void 0, this.u = void 0;
    }
    l(t2) {
      var i2;
      null == (i2 = this.m) || i2.call(this, t2);
    }
  };
  var $ = [2500, 4e3], V = 50, z = [];
  k(["resource"], ((t2) => {
    for (var i2 of t2) z.push(i2), z.length > V && z.shift();
  }));
  var G = -1, J = () => G, K = (t2) => {
    addEventListener("pageshow", ((i2) => {
      i2.persisted && (G = i2.timeStamp, t2(i2));
    }), true);
  }, Q = (t2, i2, n2, e2) => {
    var a2, r2;
    return (o2) => {
      i2.value >= 0 && (o2 || e2) && ((r2 = i2.value - (null != a2 ? a2 : 0)) || void 0 === a2) && (a2 = i2.value, i2.delta = r2, i2.rating = ((t3, i3) => t3 > i3[1] ? "poor" : t3 > i3[0] ? "needs-improvement" : "good")(i2.value, n2), t2(i2));
    };
  }, X = (t2) => {
    requestAnimationFrame((() => requestAnimationFrame((() => t2()))));
  }, Y = () => {
    var t2 = performance.getEntriesByType("navigation")[0];
    if (t2 && t2.responseStart > 0 && t2.responseStart < performance.now()) return t2;
  }, Z = () => {
    var t2, i2;
    return null !== (t2 = null == (i2 = Y()) ? void 0 : i2.activationStart) && void 0 !== t2 ? t2 : 0;
  }, tt = -1, it = /* @__PURE__ */ new Set(), nt = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0, et = (t2) => {
    if ("hidden" === document.visibilityState) {
      if ("visibilitychange" === t2.type) for (var i2 of it) i2();
      isFinite(tt) || (tt = "visibilitychange" === t2.type ? t2.timeStamp : 0, removeEventListener("prerenderingchange", et, true));
    }
  }, at = function(t2) {
    if (void 0 === t2 && (t2 = false), t2 && (tt = 1 / 0), 0 > tt) {
      var i2, n2 = Z(), e2 = document.prerendering || null == (i2 = globalThis.performance.getEntriesByType("visibility-state").find(((t3) => "hidden" === t3.name && t3.startTime >= n2))) ? void 0 : i2.startTime;
      tt = null != e2 ? e2 : nt(), addEventListener("visibilitychange", et, true), addEventListener("prerenderingchange", et, true), K((() => {
        setTimeout((() => {
          tt = nt();
        }));
      }));
    }
    return { get firstHiddenTime() {
      return tt;
    }, onHidden(t3) {
      it.add(t3);
    } };
  }, rt = function(t2, i2, n2, e2, a2, r2, o2) {
    void 0 === i2 && (i2 = -1), void 0 === e2 && (e2 = 0);
    var v2 = Y(), s2 = (null == v2 ? void 0 : v2.navigationId) || 0, l2 = "navigate";
    return n2 ? l2 = n2 : 0 > J() ? v2 && (document.prerendering || Z() > 0 ? l2 = "prerender" : document.wasDiscarded ? l2 = "restore" : v2.type && (l2 = v2.type.replace(/_/g, "-"))) : l2 = "back-forward-cache", { name: t2, value: i2, rating: "good", delta: 0, entries: [], id: "v6-" + Date.now() + "-" + (Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: l2, navigationId: e2 || s2, navigationInteractionId: a2, navigationURL: r2 || (null == v2 ? void 0 : v2.name), navigationStartTime: o2 || 0 };
  }, ot = /* @__PURE__ */ new WeakMap();
  function vt(t2, i2) {
    var n2 = ot.get(i2);
    return n2 || (n2 = /* @__PURE__ */ new WeakMap(), ot.set(i2, n2)), n2.get(t2) || n2.set(t2, new i2()), n2.get(t2);
  }
  class st {
    constructor() {
      this.t = void 0, this.i = 0, this.o = [];
    }
    h(t2) {
      var i2;
      if (!t2.hadRecentInput) {
        var n2 = this.o[0], e2 = this.o.at(-1);
        this.i && n2 && e2 && 1e3 > t2.startTime - e2.startTime && 5e3 > t2.startTime - n2.startTime ? (this.i += t2.value, this.o.push(t2)) : (this.i = t2.value, this.o = [t2]), null == (i2 = this.t) || i2.call(this, t2);
      }
    }
  }
  var lt = function(t2, i2, n2) {
    void 0 === n2 && (n2 = {});
    try {
      var e2 = t2.filter(((t3) => PerformanceObserver.supportedEntryTypes.includes(t3)));
      if (e2.length > 0) {
        var r2 = new PerformanceObserver(((t3) => {
          queueMicrotask((() => {
            var n3 = t3.getEntries();
            e2.length > 1 && n3.sort(((t4, i3) => t4.startTime + t4.duration - (i3.startTime + i3.duration))), i2(n3);
          }));
        }));
        for (var o2 of e2) r2.observe(a({ type: o2, buffered: true }, n2));
        return r2;
      }
    } catch (t3) {
    }
  }, ft = (t2) => {
    var i2, n2;
    return (null == (i2 = globalThis.PerformanceObserver) || null == (i2 = i2.supportedEntryTypes) ? void 0 : i2.includes("soft-navigation")) && "function" == typeof (null == (n2 = globalThis.PerformanceSoftNavigation) || null == (n2 = n2.prototype) ? void 0 : n2.getLargestInteractionContentfulPaint) && t2 && t2.reportSoftNavs;
  }, ut = (t2, i2) => {
    if (t2.set(i2.navigationId, i2), t2.size > 2) {
      var n2 = t2.keys().next().value;
      void 0 !== n2 && t2.delete(n2);
    }
  }, dt = (t2) => {
    var i2 = false;
    return () => {
      i2 || (t2(), i2 = true);
    };
  };
  class ct {
    constructor() {
      this.l = void 0;
    }
  }
  var ht, gt = (t2) => {
    document.prerendering ? addEventListener("prerenderingchange", t2, true) : t2();
  }, mt = [1800, 3e3], pt = function(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = ft(i2);
    gt((() => {
      var e2, a2 = vt(i2, ct), r2 = at(), o2 = rt("FCP"), v2 = lt(["paint"], ((t3) => {
        for (var i3 of t3) "first-contentful-paint" === i3.name && (v2.disconnect(), r2.firstHiddenTime > i3.startTime && (o2.value = Math.max(i3.startTime - Z(), 0), o2.entries.push(i3), o2.navigationId = i3.navigationId || o2.navigationId, e2(true)));
      }));
      v2 && (e2 = Q(t2, o2, mt, i2.reportAllChanges), K(((n3) => {
        o2 = rt("FCP", -1, "back-forward-cache", o2.navigationId, o2.navigationInteractionId, o2.navigationURL, J()), e2 = Q(t2, o2, mt, i2.reportAllChanges), X((() => {
          o2.value = performance.now() - n3.timeStamp, e2(true);
        }));
      }))), n2 && lt(["soft-navigation"], ((n3) => {
        n3.forEach(((n4) => {
          a2.l && n4.navigationId && ut(a2.l, n4);
          var r3 = Math.max((n4.presentationTime || n4.paintTime || 0) - n4.startTime, 0);
          o2 = rt("FCP", r3, "soft-navigation", n4.navigationId, n4.interactionId, n4.name, n4.startTime), (e2 = Q(t2, o2, mt, i2.reportAllChanges))(true);
        }));
      }), i2);
    }));
  }, bt = [0.1, 0.25], yt = 0, Tt = 1 / 0, Mt = 0, wt = (t2) => {
    for (var i2 of t2) i2.interactionId && (Tt = Math.min(Tt, i2.interactionId), Mt = Math.max(Mt, i2.interactionId), yt = Mt ? (Mt - Tt) / 7 + 1 : 0);
  }, Lt = () => {
    var t2;
    return ht ? yt : null !== (t2 = performance.interactionCount) && void 0 !== t2 ? t2 : 0;
  };
  class kt {
    constructor() {
      this.u = 0, this.v = [], this.m = /* @__PURE__ */ new Map(), this.p = void 0, this.T = void 0;
    }
    _() {
      return Lt() - this.u;
    }
    M() {
      this.u = Lt(), this.v.length = 0, this.m.clear();
    }
    L(t2) {
      var i2 = this._(), n2 = Math.min(this.v.length - 1, Math.floor(i2 / 50));
      return !i2 || -1 !== n2 || "soft-navigation" !== t2 && "back-forward-cache" !== t2 ? this.v[n2] : { P: 8, id: -1, entries: [] };
    }
    h(t2) {
      var i2;
      if (null != (i2 = this.p) && i2.call(this, t2), t2.interactionId) {
        var n2 = this.v.at(-1), e2 = this.m.get(t2.interactionId);
        if (e2 || 10 > this.v.length || t2.duration > n2.P) {
          var a2;
          if (e2 ? t2.duration > e2.P ? (e2.entries = [t2], e2.P = t2.duration) : t2.duration === e2.P && t2.startTime === e2.entries[0].startTime && e2.entries.push(t2) : (this.m.set((e2 = { id: t2.interactionId, entries: [t2], P: t2.duration }).id, e2), this.v.push(e2)), this.v.sort(((t3, i3) => i3.P - t3.P)), this.v.length > 10) {
            var r2 = this.v.splice(10);
            for (var o2 of r2) this.m.delete(o2.id);
          }
          null == (a2 = this.T) || a2.call(this, e2);
        }
      }
    }
  }
  var Pt = (t2) => {
    var i2 = "requestIdleCallback" in globalThis ? 1e3 : 0, n2 = globalThis.requestIdleCallback || setTimeout, e2 = globalThis.cancelIdleCallback || clearTimeout;
    if ("hidden" === document.visibilityState) t2();
    else {
      var a2 = dt(t2), r2 = -1, o2 = () => {
        e2(r2), a2();
      };
      addEventListener("visibilitychange", o2, { once: true, capture: true }), r2 = n2((() => {
        removeEventListener("visibilitychange", o2, { capture: true }), a2();
      }), { timeout: i2 });
    }
  }, Et = [200, 500];
  class St {
    constructor() {
      this.p = void 0, this.l = void 0;
    }
    h(t2) {
      var i2;
      null == (i2 = this.p) || i2.call(this, t2);
    }
  }
  var Ct = [2500, 4e3], Ft = { onLCP(t2, i2) {
    void 0 === i2 && (i2 = {}), null != (i2 = Object.assign({}, i2)).resourceBufferSize && (V = i2.resourceBufferSize);
    var n2 = u(i2, x), e2 = /* @__PURE__ */ new WeakMap();
    P(i2) && (n2.u = /* @__PURE__ */ new Map()), n2.m = (t3) => {
      var n3 = t3.element;
      if (n3) {
        var a2, r2 = null !== (a2 = null == i2.generateTarget ? void 0 : i2.generateTarget(n3)) && void 0 !== a2 ? a2 : l(n3);
        e2.set(t3, r2);
      } else t3.id && e2.set(t3, "#" + t3.id);
    }, (function(t3, i3) {
      void 0 === i3 && (i3 = {});
      var n3 = false, e3 = P(i3);
      D((() => {
        var a2, r2 = w(), o2 = L("LCP"), v2 = u(i3, x), s2 = (e4, v3, s3, l3, f3) => {
          o2 = L("LCP", -1, e4, v3, s3, l3, f3), a2 = g(t3, o2, $, i3.reportAllChanges), n3 = false, "soft-navigation" === e4 && (r2 = w(true));
        }, l2 = (t4) => {
          v2.u && t4.navigationId && E(v2.u, t4), n3 || a2(true), s2("soft-navigation", t4.navigationId, t4.interactionId, t4.name, t4.startTime);
          var i4 = null == t4.getLargestInteractionContentfulPaint ? void 0 : t4.getLargestInteractionContentfulPaint();
          i4 && f2([i4]);
        }, f2 = (t4) => {
          for (var n4 of (i3.reportAllChanges || e3 || (t4 = t4.slice(-1)), t4)) if (n4) if ("soft-navigation" !== n4.entryType) {
            var s3 = 0, f3 = [], u2 = n4.startTime;
            if ("largest-contentful-paint" === n4.entryType) s3 = Math.max(n4.startTime - p(), 0), v2.l(n4), f3 = [n4];
            else if ("interaction-contentful-paint" === n4.entryType) {
              var d3, c2 = n4;
              if (!o2.navigationId) continue;
              if ("interactionId" in c2 && c2.interactionId != o2.navigationInteractionId) continue;
              u2 = (null == (d3 = c2.largestContentfulPaint) ? void 0 : d3.renderTime) || 0, s3 = Math.max(u2 - n4.startTime, 0), c2.largestContentfulPaint && (v2.l(c2.largestContentfulPaint), f3 = [c2.largestContentfulPaint]);
            }
            r2.firstHiddenTime > u2 && (o2.value = s3, o2.entries = f3, a2());
          } else l2(n4);
        }, d2 = ["largest-contentful-paint"];
        e3 && d2.push("interaction-contentful-paint", "soft-navigation");
        var b2 = k(d2, f2);
        if (b2) {
          a2 = g(t3, o2, $, i3.reportAllChanges);
          var y2 = ["keydown", "click", "visibilitychange"], T2 = (t4) => {
            if (t4.isTrusted && !n3) {
              var i4 = o2.id;
              U((() => {
                if (!n3) {
                  if (!e3) for (var t5 of (b2.disconnect(), y2)) removeEventListener(t5, T2, { capture: true });
                  i4 === o2.id && (n3 = true, a2(true));
                }
              }));
            }
          };
          for (var M2 of y2) addEventListener(M2, T2, { capture: true });
          h(((e4) => {
            s2("back-forward-cache", o2.navigationId, o2.navigationInteractionId, o2.navigationURL, c()), a2 = g(t3, o2, $, i3.reportAllChanges), m((() => {
              o2.value = performance.now() - e4.timeStamp, n3 = true, a2(true);
            }));
          }));
        }
      }));
    })(((i3) => {
      t2(((t3) => {
        var i4 = { timeToFirstByte: 0, resourceLoadDelay: 0, resourceLoadDuration: 0, elementRenderDelay: t3.value };
        if (t3.entries.length) {
          var r2, v2, s2, l2, f2, u2, d2 = t3.entries.at(-1), c2 = d2.url && (z.findLast(((t4) => t4.name === d2.url)) || performance.getEntriesByType("resource").findLast(((t4) => t4.name === d2.url)));
          i4.target = e2.get(d2), i4.lcpEntry = d2, d2.url && (i4.url = d2.url), c2 && (i4.lcpResourceEntry = c2);
          var h2 = 0, g2 = 0;
          if ("soft-navigation" !== t3.navigationType ? (h2 = null !== (r2 = null == (v2 = u2 = o()) ? void 0 : v2.activationStart) && void 0 !== r2 ? r2 : 0, g2 = null !== (s2 = null == (l2 = u2) ? void 0 : l2.responseStart) && void 0 !== s2 ? s2 : 0) : (h2 = t3.navigationStartTime || 0, u2 = null == (f2 = n2.u) ? void 0 : f2.get(t3.navigationId)), u2) {
            var m2 = Math.max(0, g2 - h2), p2 = Math.max(m2, c2 ? (c2.requestStart || c2.startTime) - h2 : 0), b2 = Math.min(t3.value, Math.max(p2, c2 ? c2.responseEnd - h2 : 0));
            i4 = a({}, i4, { timeToFirstByte: m2, resourceLoadDelay: p2 - m2, resourceLoadDuration: b2 - p2, elementRenderDelay: t3.value - b2, navigationEntry: u2 });
          }
        }
        return Object.assign(t3, { attribution: i4 });
      })(i3));
    }), i2);
  }, onCLS(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = u(i2 = Object.assign({}, i2), r), e2 = /* @__PURE__ */ new WeakMap();
    n2.t = (t3) => {
      var n3;
      if (null != t3 && null != (n3 = t3.sources) && n3.length) {
        var a2 = A(t3.sources), r2 = null == a2 ? void 0 : a2.node;
        if (r2) {
          var o2, v2 = null !== (o2 = null == i2.generateTarget ? void 0 : i2.generateTarget(r2)) && void 0 !== o2 ? o2 : l(r2);
          e2.set(a2, v2);
        }
      }
    }, (function(t3, i3) {
      void 0 === i3 && (i3 = {});
      var n3 = w();
      O(S((() => {
        var e3, a2 = L("CLS", 0), o2 = u(i3, r), v2 = (n4, r2, v3, s3, l3) => {
          a2 = L("CLS", 0, n4, r2, v3, s3, l3), o2.o = 0, e3 = g(t3, a2, j, i3.reportAllChanges);
        }, s2 = function(t4) {
          void 0 === t4 && (t4 = false), o2.o > a2.value && (a2.value = o2.o, a2.entries = o2.i), e3(t4);
        }, l2 = (t4) => {
          s2(true), v2("soft-navigation", t4.navigationId, t4.interactionId, t4.name, t4.startTime);
        }, f2 = (t4) => {
          for (var i4 of t4) "soft-navigation" !== i4.entryType ? o2.l(i4) : l2(i4);
          s2();
        }, d2 = ["layout-shift"];
        P(i3) && d2.push("soft-navigation");
        var p2 = k(d2, f2);
        p2 && (e3 = g(t3, a2, j, i3.reportAllChanges), n3.onHidden((() => {
          f2(p2.takeRecords()), e3(true);
        })), h((() => {
          v2("back-forward-cache", a2.navigationId, a2.navigationInteractionId, a2.navigationURL, c()), m(e3);
        })), setTimeout(e3));
      })));
    })(((i3) => {
      t2(((t3) => {
        var i4 = {};
        if (t3.entries.length) {
          var n3, a2 = t3.entries.reduce(((t4, i5) => t4.value > i5.value ? t4 : i5));
          if (null != a2 && null != (n3 = a2.sources) && n3.length) {
            var r2 = A(a2.sources);
            r2 && (i4 = { largestShiftTarget: e2.get(r2), largestShiftTime: a2.startTime, largestShiftValue: a2.value, largestShiftSource: r2, largestShiftEntry: a2, loadState: v(a2.startTime) });
          }
        }
        return Object.assign(t3, { attribution: i4 });
      })(i3));
    }), i2);
  }, onFCP(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = u(i2 = Object.assign({}, i2), C);
    P(i2) && (n2.u = /* @__PURE__ */ new Map()), O(((i3) => {
      t2(((t3) => {
        var i4 = { timeToFirstByte: 0, firstByteToFCP: t3.value, loadState: v(c()) };
        if ("soft-navigation" !== t3.navigationType) {
          if (t3.entries.length) {
            var e2 = o(), a2 = t3.entries.at(-1);
            if (e2) {
              var r2 = Math.max(0, e2.responseStart - (e2.activationStart || 0));
              i4 = { timeToFirstByte: r2, firstByteToFCP: t3.value - r2, loadState: v(t3.entries[0].startTime), navigationEntry: e2, fcpEntry: a2 };
            }
          }
        } else {
          var s2, l2 = null == (s2 = n2.u) ? void 0 : s2.get(t3.navigationId);
          l2 && (i4 = { timeToFirstByte: 0, firstByteToFCP: t3.value, loadState: "complete", navigationEntry: l2 });
        }
        return Object.assign(t3, { attribution: i4 });
      })(i3));
    }), i2);
  }, onINP(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = u(i2 = Object.assign({}, i2), R), e2 = [], r2 = [], o2 = 0, s2 = /* @__PURE__ */ new WeakMap(), f2 = /* @__PURE__ */ new WeakMap(), d2 = false, m2 = () => {
      d2 || (U(p2), d2 = true);
    }, p2 = () => {
      var t3 = new Set(n2.v.map(((t4) => s2.get(t4.entries[0])))), i3 = r2.length - 10;
      r2 = r2.filter(((n3, e3) => e3 >= i3 || t3.has(n3)));
      var a2 = /* @__PURE__ */ new Set();
      for (var v2 of r2) {
        var l2 = b2(v2.startTime, v2.processingEnd);
        for (var f3 of l2) a2.add(f3);
      }
      e2 = e2.filter(((t4) => t4.startTime > o2 || a2.has(t4))), d2 = false;
    };
    n2.m = (t3) => {
      var n3, e3 = t3.startTime + t3.duration;
      o2 = Math.max(o2, t3.processingEnd);
      for (var a2 = r2.length - 1; a2 >= 0; a2--) {
        var v2 = r2[a2];
        if (8 >= Math.abs(e3 - v2.renderTime)) {
          (n3 = v2).startTime = Math.min(t3.startTime, n3.startTime), n3.processingStart = Math.min(t3.processingStart, n3.processingStart), n3.processingEnd = Math.max(t3.processingEnd, n3.processingEnd), i2.includeProcessedEventEntries && n3.entries.push(t3);
          break;
        }
      }
      n3 || r2.push(n3 = { startTime: t3.startTime, processingStart: t3.processingStart, processingEnd: t3.processingEnd, renderTime: e3, entries: i2.includeProcessedEventEntries ? [t3] : [] }), t3.interactionId && s2.set(t3, n3), m2();
    }, n2.M = (t3) => {
      if (!f2.get(t3)) {
        var n3, e3 = null == (n3 = t3.entries.find(((t4) => t4.target))) ? void 0 : n3.target;
        if (e3) {
          var a2, r3 = null !== (a2 = null == i2.generateTarget ? void 0 : i2.generateTarget(e3)) && void 0 !== a2 ? a2 : l(e3);
          f2.set(t3, r3);
        } else {
          var o3, v2 = null == (o3 = t3.entries.find(((t4) => t4.targetSelector))) ? void 0 : o3.targetSelector;
          v2 && f2.set(t3, v2);
        }
      }
    };
    var b2 = (t3, i3) => {
      var n3 = [];
      for (var a2 of e2) if (a2.startTime + a2.duration >= t3) {
        if (a2.startTime > i3) break;
        n3.push(a2);
      }
      return n3;
    };
    k(["long-animation-frame"], ((t3) => {
      e2 = e2.concat(t3), m2();
    }), i2), (function(t3, i3) {
      if (void 0 === i3 && (i3 = {}), globalThis.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype) {
        var n3 = w();
        D((() => {
          var e3;
          "interactionCount" in performance || F || (F = k(["event"], N, { durationThreshold: 0 }));
          var r3, o3 = L("INP"), v2 = u(i3, R), s3 = (n4, e4, a2, s4, l3) => {
            v2.D(), o3 = L("INP", -1, n4, e4, a2, s4, l3), r3 = g(t3, o3, _, i3.reportAllChanges);
          }, l2 = () => {
            var t4 = v2.S(o3.navigationType);
            t4 && t4.k !== o3.value && (o3.value = t4.k, o3.entries = t4.entries, r3());
          }, f3 = (t4) => {
            l2(), r3(true), s3("soft-navigation", t4.navigationId, t4.interactionId, t4.name, t4.startTime);
          }, d3 = function(t4, i4) {
            void 0 === i4 && (i4 = false), U((() => {
              for (var n4 of t4) "soft-navigation" !== n4.entryType ? v2.l(n4) : f3(n4);
              l2(), i4 && r3(true);
            }));
          }, m3 = ["event", "first-input"];
          P(i3) && m3.push("soft-navigation");
          var p3 = k(m3, d3, a({}, i3, { durationThreshold: null !== (e3 = i3.durationThreshold) && void 0 !== e3 ? e3 : 40 }));
          r3 = g(t3, o3, _, i3.reportAllChanges), p3 && (n3.onHidden((() => {
            d3(p3.takeRecords(), true);
          })), h((() => {
            s3("back-forward-cache", o3.navigationId, o3.navigationInteractionId, o3.navigationURL, c());
          })));
        }));
      }
    })(((i3) => {
      t2(((t3) => {
        if (0 === t3.entries.length) {
          var i4 = { processedEventEntries: [], longAnimationFrameEntries: [], inputDelay: 0, processingDuration: 0, presentationDelay: t3.value, loadState: v(t3.navigationStartTime || 0) };
          return Object.assign(t3, { attribution: i4 });
        }
        var e3 = t3.entries[0], a2 = s2.get(e3), r3 = Math.max(a2.processingStart, e3.startTime), o3 = Math.max(e3.startTime + e3.duration, r3), l2 = Math.min(a2.processingEnd, o3), u2 = a2.entries.sort(((t4, i5) => t4.processingStart - i5.processingStart)), d3 = b2(e3.startTime, l2), c2 = n2.p.get(e3.interactionId), h2 = { interactionTarget: f2.get(c2), interactionType: e3.name.startsWith("key") ? "keyboard" : "pointer", interactionTime: e3.startTime, nextPaintTime: o3, processedEventEntries: u2, longAnimationFrameEntries: d3, inputDelay: r3 - e3.startTime, processingDuration: l2 - r3, presentationDelay: o3 - l2, loadState: v(e3.startTime), longestScript: void 0, totalScriptDuration: void 0, totalStyleAndLayoutDuration: void 0, totalPaintDuration: void 0, totalUnattributedDuration: void 0 };
        return ((t4, i5) => {
          var n3 = t4.interactionTime, e4 = t4.nextPaintTime;
          if (null != (i5 = t4.longAnimationFrameEntries) && i5.length && n3 && e4) {
            var a3, r4, o4 = t4.inputDelay, v2 = t4.processingDuration, s3 = 0, l3 = 0, f3 = 0, u3 = 0;
            for (var d4 of t4.longAnimationFrameEntries) for (var c3 of (l3 = l3 + d4.startTime + d4.duration - d4.styleAndLayoutStart, d4.scripts)) {
              var h3 = c3.startTime + c3.duration;
              if (h3 >= n3) {
                var g2 = h3 - Math.max(n3, c3.startTime), m3 = c3.duration ? g2 / c3.duration * c3.forcedStyleAndLayoutDuration : 0;
                s3 += g2 - m3, l3 += m3, g2 > u3 && (r4 = n3 + o4 > c3.startTime ? "input-delay" : n3 + o4 + v2 > c3.startTime ? "processing-duration" : "presentation-delay", a3 = c3, u3 = g2);
              }
            }
            var p3 = t4.longAnimationFrameEntries.at(-1), b3 = p3 ? p3.startTime + p3.duration : 0;
            b3 >= n3 + o4 + v2 && (f3 = e4 - b3), a3 && r4 && (t4.longestScript = { entry: a3, subpart: r4, intersectingDuration: u3 }), t4.totalScriptDuration = s3, t4.totalStyleAndLayoutDuration = l3, t4.totalPaintDuration = f3, t4.totalUnattributedDuration = e4 - n3 - s3 - l3 - f3;
          }
        })(h2), Object.assign(t3, { attribution: h2 });
      })(i3));
    }), i2);
  }, withoutAttribution: { onLCP(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = false, e2 = ft(i2);
    gt((() => {
      var a2, r2 = at(), o2 = rt("LCP"), v2 = vt(i2, St), s2 = (e3, v3, s3, l3, f3) => {
        o2 = rt("LCP", -1, e3, v3, s3, l3, f3), a2 = Q(t2, o2, Ct, i2.reportAllChanges), n2 = false, "soft-navigation" === e3 && (r2 = at(true));
      }, l2 = (t3) => {
        v2.l && t3.navigationId && ut(v2.l, t3), n2 || a2(true), s2("soft-navigation", t3.navigationId, t3.interactionId, t3.name, t3.startTime);
        var i3 = null == t3.getLargestInteractionContentfulPaint ? void 0 : t3.getLargestInteractionContentfulPaint();
        i3 && f2([i3]);
      }, f2 = (t3) => {
        for (var n3 of (i2.reportAllChanges || e2 || (t3 = t3.slice(-1)), t3)) if (n3) if ("soft-navigation" !== n3.entryType) {
          var s3 = 0, f3 = [], u3 = n3.startTime;
          if ("largest-contentful-paint" === n3.entryType) s3 = Math.max(n3.startTime - Z(), 0), v2.h(n3), f3 = [n3];
          else if ("interaction-contentful-paint" === n3.entryType) {
            var d3, c3 = n3;
            if (!o2.navigationId) continue;
            if ("interactionId" in c3 && c3.interactionId != o2.navigationInteractionId) continue;
            u3 = (null == (d3 = c3.largestContentfulPaint) ? void 0 : d3.renderTime) || 0, s3 = Math.max(u3 - n3.startTime, 0), c3.largestContentfulPaint && (v2.h(c3.largestContentfulPaint), f3 = [c3.largestContentfulPaint]);
          }
          r2.firstHiddenTime > u3 && (o2.value = s3, o2.entries = f3, a2());
        } else l2(n3);
      }, u2 = ["largest-contentful-paint"];
      e2 && u2.push("interaction-contentful-paint", "soft-navigation");
      var d2 = lt(u2, f2);
      if (d2) {
        a2 = Q(t2, o2, Ct, i2.reportAllChanges);
        var c2 = ["keydown", "click", "visibilitychange"], h2 = (t3) => {
          if (t3.isTrusted && !n2) {
            var i3 = o2.id;
            Pt((() => {
              if (!n2) {
                if (!e2) for (var t4 of (d2.disconnect(), c2)) removeEventListener(t4, h2, { capture: true });
                i3 === o2.id && (n2 = true, a2(true));
              }
            }));
          }
        };
        for (var g2 of c2) addEventListener(g2, h2, { capture: true });
        K(((e3) => {
          s2("back-forward-cache", o2.navigationId, o2.navigationInteractionId, o2.navigationURL, J()), a2 = Q(t2, o2, Ct, i2.reportAllChanges), X((() => {
            o2.value = performance.now() - e3.timeStamp, n2 = true, a2(true);
          }));
        }));
      }
    }));
  }, onCLS(t2, i2) {
    void 0 === i2 && (i2 = {});
    var n2 = at();
    pt(dt((() => {
      var e2, a2 = rt("CLS", 0), r2 = vt(i2, st), o2 = (n3, o3, v3, s3, l3) => {
        a2 = rt("CLS", 0, n3, o3, v3, s3, l3), r2.i = 0, e2 = Q(t2, a2, bt, i2.reportAllChanges);
      }, v2 = function(t3) {
        void 0 === t3 && (t3 = false), r2.i > a2.value && (a2.value = r2.i, a2.entries = r2.o), e2(t3);
      }, s2 = (t3) => {
        v2(true), o2("soft-navigation", t3.navigationId, t3.interactionId, t3.name, t3.startTime);
      }, l2 = (t3) => {
        for (var i3 of t3) "soft-navigation" !== i3.entryType ? r2.h(i3) : s2(i3);
        v2();
      }, f2 = ["layout-shift"];
      ft(i2) && f2.push("soft-navigation");
      var u2 = lt(f2, l2);
      u2 && (e2 = Q(t2, a2, bt, i2.reportAllChanges), n2.onHidden((() => {
        l2(u2.takeRecords()), e2(true);
      })), K((() => {
        o2("back-forward-cache", a2.navigationId, a2.navigationInteractionId, a2.navigationURL, J()), X(e2);
      })), setTimeout(e2));
    })));
  }, onFCP: pt, onINP(t2, i2) {
    if (void 0 === i2 && (i2 = {}), globalThis.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype) {
      var n2 = at();
      gt((() => {
        var e2;
        "interactionCount" in performance || ht || (ht = lt(["event"], wt, { durationThreshold: 0 }));
        var r2, o2 = rt("INP"), v2 = vt(i2, kt), s2 = (n3, e3, a2, s3, l3) => {
          v2.M(), o2 = rt("INP", -1, n3, e3, a2, s3, l3), r2 = Q(t2, o2, Et, i2.reportAllChanges);
        }, l2 = () => {
          var t3 = v2.L(o2.navigationType);
          t3 && t3.P !== o2.value && (o2.value = t3.P, o2.entries = t3.entries, r2());
        }, f2 = (t3) => {
          l2(), r2(true), s2("soft-navigation", t3.navigationId, t3.interactionId, t3.name, t3.startTime);
        }, u2 = function(t3, i3) {
          void 0 === i3 && (i3 = false), Pt((() => {
            for (var n3 of t3) "soft-navigation" !== n3.entryType ? v2.h(n3) : f2(n3);
            l2(), i3 && r2(true);
          }));
        }, d2 = ["event", "first-input"];
        ft(i2) && d2.push("soft-navigation");
        var c2 = lt(d2, u2, a({}, i2, { durationThreshold: null !== (e2 = i2.durationThreshold) && void 0 !== e2 ? e2 : 40 }));
        r2 = Q(t2, o2, Et, i2.reportAllChanges), c2 && (n2.onHidden((() => {
          u2(c2.takeRecords(), true);
        })), K((() => {
          s2("back-forward-cache", o2.navigationId, o2.navigationInteractionId, o2.navigationURL, J());
        })));
      }));
    }
  } } };
  e.__PosthogExtensions__ = e.__PosthogExtensions__ || {}, e.__PosthogExtensions__.postHogWebVitalsCallbacksByFlavor = e.__PosthogExtensions__.postHogWebVitalsCallbacksByFlavor || {}, e.__PosthogExtensions__.postHogWebVitalsCallbacksByFlavor["web-vitals-with-attribution"] = Ft, e.__PosthogExtensions__.postHogWebVitalsCallbacks = Ft, e.postHogWebVitalsCallbacks = Ft;
})();
