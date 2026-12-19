;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ce80f3b3-9fce-f51b-5152-bc0598bb3302");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 194744, (t) => {
  "use strict";
  var e = t.i(191788), r = t.i(836241);
  t.s(["f", 0, function(t2, i) {
    let n = (0, r.f)(t2);
    (0, e.useEffect)(() => {
      if (null == i) return;
      let t3 = null;
      return t3 = window.setTimeout(() => {
        n();
      }, i), () => {
        t3 && window.clearTimeout(t3);
      };
    }, [i, n]);
  }]);
}, 404529, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(616726), i = t.i(470645), n = t.i(396717), o = t.i(216912), f = t.i(358003);
  let s = (0, o.f)(function(t2, o2) {
    let { status: s2 } = (0, n.c)(), a = (0, n.f)(), u = (0, r.h)({ display: "inline", ...a.description });
    return (0, e.jsx)(f.f.div, { ref: o2, "data-status": s2, ...t2, className: (0, i.f)("chakra-alert__desc", t2.className), __css: u });
  });
  s.displayName = "AlertDescription", t.s(["f", 0, s]);
}, 531768, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(470645), i = t.i(396717), n = t.i(358003);
  function o(t2) {
    let { status: o2 } = (0, i.c)(), f = (0, i.K)(o2), s = (0, i.f)(), a = "loading" === o2 ? s.spinner : s.icon;
    return (0, e.jsx)(n.f.span, { display: "inherit", "data-status": o2, ...t2, className: (0, r.f)("chakra-alert__icon", t2.className), __css: a, children: t2.children || (0, e.jsx)(f, { h: "100%", w: "100%" }) });
  }
  o.displayName = "AlertIcon", t.s(["f", 0, o]);
}, 131669, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(470645), i = t.i(396717), n = t.i(216912), o = t.i(358003);
  let f = (0, n.f)(function(t2, n2) {
    let f2 = (0, i.f)(), { status: s } = (0, i.c)();
    return (0, e.jsx)(o.f.div, { ref: n2, "data-status": s, ...t2, className: (0, r.f)("chakra-alert__title", t2.className), __css: f2.title });
  });
  f.displayName = "AlertTitle", t.s(["f", 0, f]);
}, 40317, 396717, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(66657), i = t.i(616726), n = t.i(470645), o = t.i(233924), f = t.i(427001);
  function s(t2) {
    return (0, e.jsx)(f.f, { viewBox: "0 0 24 24", ...t2, children: (0, e.jsx)("path", { fill: "currentColor", d: "M11.983,0a12.206,12.206,0,0,0-8.51,3.653A11.8,11.8,0,0,0,0,12.207,11.779,11.779,0,0,0,11.8,24h.214A12.111,12.111,0,0,0,24,11.791h0A11.766,11.766,0,0,0,11.983,0ZM10.5,16.542a1.476,1.476,0,0,1,1.449-1.53h.027a1.527,1.527,0,0,1,1.523,1.47,1.475,1.475,0,0,1-1.449,1.53h-.027A1.529,1.529,0,0,1,10.5,16.542ZM11,12.5v-6a1,1,0,0,1,2,0v6a1,1,0,1,1-2,0Z" }) });
  }
  var a = t.i(147349);
  let [u, l] = (0, o.f)({ name: "AlertContext", hookName: "useAlertContext", providerName: "<Alert />" }), [h, c] = (0, o.f)({ name: "AlertStylesContext", hookName: "useAlertStyles", providerName: "<Alert />" }), p = { info: { icon: function(t2) {
    return (0, e.jsx)(f.f, { viewBox: "0 0 24 24", ...t2, children: (0, e.jsx)("path", { fill: "currentColor", d: "M12,0A12,12,0,1,0,24,12,12.013,12.013,0,0,0,12,0Zm.25,5a1.5,1.5,0,1,1-1.5,1.5A1.5,1.5,0,0,1,12.25,5ZM14.5,18.5h-4a1,1,0,0,1,0-2h.75a.25.25,0,0,0,.25-.25v-4.5a.25.25,0,0,0-.25-.25H10.5a1,1,0,0,1,0-2h1a2,2,0,0,1,2,2v4.75a.25.25,0,0,0,.25.25h.75a1,1,0,1,1,0,2Z" }) });
  }, colorScheme: "blue" }, warning: { icon: s, colorScheme: "orange" }, success: { icon: function(t2) {
    return (0, e.jsx)(f.f, { viewBox: "0 0 24 24", ...t2, children: (0, e.jsx)("path", { fill: "currentColor", d: "M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z" }) });
  }, colorScheme: "green" }, error: { icon: s, colorScheme: "red" }, loading: { icon: a.f, colorScheme: "blue" } };
  function d(t2) {
    return p[t2].colorScheme;
  }
  t.s(["Z", 0, u, "A", 0, h, "L", 0, d, "K", 0, function(t2) {
    return p[t2].icon;
  }, "c", 0, l, "f", 0, c], 396717);
  var g = t.i(244180), y = t.i(216912), m = t.i(358003);
  let v = (0, y.f)(function(t2, o2) {
    let { status: f2 = "info", addRole: s2 = true, ...a2 } = (0, r.f)(t2), l2 = t2.colorScheme ?? d(f2), c2 = (0, g.T)("Alert", { ...t2, colorScheme: l2 }), p2 = (0, i.h)({ width: "100%", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", ...c2.container });
    return (0, e.jsx)(u, { value: { status: f2 }, children: (0, e.jsx)(h, { value: c2, children: (0, e.jsx)(m.f.div, { "data-status": f2, role: s2 ? "alert" : void 0, ref: o2, ...a2, className: (0, n.f)("chakra-alert", t2.className), __css: p2 }) }) });
  });
  v.displayName = "Alert", t.s(["f", 0, v], 40317);
}, 607343, (t) => {
  "use strict";
  var e = t.i(859621), r = t.i(961138), i = t.i(305342), n = t.i(870357);
  t.s(["f", 0, function(t2, o) {
    let f = (e2) => ({ ...o, ...e2, position: (0, i.f)(e2?.position ?? o?.position, t2) }), s = (t3) => {
      let e2 = f(t3), i2 = (0, r.f)(e2);
      return n.f.notify(i2, e2);
    };
    return s.update = (t3, e2) => {
      n.f.update(t3, f(e2));
    }, s.promise = (t3, r2) => {
      let i2 = s({ ...r2.loading, status: "loading", duration: null });
      t3.then((t4) => s.update(i2, { status: "success", duration: 5e3, ...(0, e.f)(r2.success, t4) })).catch((t4) => s.update(i2, { status: "error", duration: 5e3, ...(0, e.f)(r2.error, t4) }));
    }, s.closeAll = n.f.closeAll, s.close = n.f.close, s.isActive = n.f.isActive, s;
  }]);
}, 128112, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(441224), i = t.i(194744), n = t.i(859621), o = t.i(986398), f = t.i(198311), s = t.i(191788), a = t.i(571011), u = t.i(358003);
  let l = { initial: (t2) => {
    let { position: e2 } = t2, r2 = ["top", "bottom"].includes(e2) ? "y" : "x", i2 = ["top-right", "bottom-right"].includes(e2) ? 1 : -1;
    return "bottom" === e2 && (i2 = 1), { opacity: 0, [r2]: 24 * i2 };
  }, animate: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }, exit: { opacity: 0, scale: 0.85, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } } }, h = (0, s.memo)((t2) => {
    let { id: h2, message: c, onCloseComplete: p, onRequestRemove: d, requestClose: g = false, position: y = "bottom", duration: m = 5e3, containerStyle: v, motionVariants: b = l, toastSpacing: w = "0.5rem" } = t2, [A, x] = (0, s.useState)(m), E = (0, o.L)();
    (0, r.f)(() => {
      E || p?.();
    }, [E]), (0, r.f)(() => {
      x(m);
    }, [m]);
    let B = () => {
      E && d();
    };
    (0, s.useEffect)(() => {
      E && g && d();
    }, [E, g, d]), (0, i.f)(B, A);
    let S = (0, s.useMemo)(() => ({ pointerEvents: "auto", maxWidth: 560, minWidth: 300, margin: w, ...v }), [v, w]), C = (0, s.useMemo)(() => (0, a.o)(y), [y]);
    return (0, e.jsx)(f.f.div, { layout: true, className: "chakra-toast", variants: b, initial: "initial", animate: "animate", exit: "exit", onHoverStart: () => x(null), onHoverEnd: () => x(m), custom: { position: y }, style: C, children: (0, e.jsx)(u.f.div, { role: "status", "aria-atomic": "true", className: "chakra-toast__inner", __css: S, children: (0, n.f)(c, { id: h2, onClose: B }) }) });
  });
  h.displayName = "ToastComponent", t.s(["f", 0, h]);
}, 961138, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(40317), i = t.i(531768), n = t.i(131669), o = t.i(404529), f = t.i(24790), s = t.i(358003);
  let a = (t2) => {
    let { status: a2, variant: u = "solid", id: l, title: h, isClosable: c, onClose: p, description: d, colorScheme: g, icon: y } = t2, m = l ? { root: `toast-${l}`, title: `toast-${l}-title`, description: `toast-${l}-description` } : void 0;
    return (0, e.jsxs)(r.f, { addRole: false, status: a2, variant: u, id: m?.root, alignItems: "start", borderRadius: "md", boxShadow: "lg", paddingEnd: 8, textAlign: "start", width: "auto", colorScheme: g, children: [(0, e.jsx)(i.f, { children: y }), (0, e.jsxs)(s.f.div, { flex: "1", maxWidth: "100%", children: [h && (0, e.jsx)(n.f, { id: m?.title, children: h }), d && (0, e.jsx)(o.f, { id: m?.description, display: "block", children: d })] }), c && (0, e.jsx)(f.f, { size: "sm", onClick: p, position: "absolute", insetEnd: 1, top: 1 })] });
  };
  t.s(["f", 0, function(t2 = {}) {
    let { render: r2, toastComponent: i2 = a } = t2;
    return (n2) => "function" == typeof r2 ? r2({ ...n2, ...t2 }) : (0, e.jsx)(i2, { ...n2, ...t2 });
  }]);
}, 305342, (t) => {
  "use strict";
  t.s(["f", 0, function(t2, e) {
    let r = t2 ?? "bottom";
    return { "top-start": { ltr: "top-left", rtl: "top-right" }, "top-end": { ltr: "top-right", rtl: "top-left" }, "bottom-start": { ltr: "bottom-left", rtl: "bottom-right" }, "bottom-end": { ltr: "bottom-right", rtl: "bottom-left" } }[r]?.[e] ?? r;
  }]);
}, 921109, (t) => {
  "use strict";
  var e = t.i(391398), r = t.i(233924), i = t.i(498817), n = t.i(191788), o = t.i(128112), f = t.i(870357), s = t.i(571011), a = t.i(935020);
  let [u, l] = (0, r.f)({ name: "ToastOptionsContext", strict: false });
  t.s(["$", 0, u, "N", 0, (t2) => {
    let r2 = (0, n.useSyncExternalStore)(f.f.subscribe, f.f.getState, f.f.getState), { motionVariants: u2, component: l2 = o.f, portalProps: h, animatePresenceProps: c } = t2, p = Object.keys(r2).map((t3) => {
      let n2 = r2[t3];
      return (0, e.jsx)("div", { role: "region", "aria-live": "polite", "aria-label": `Notifications-${t3}`, id: `chakra-toast-manager-${t3}`, style: (0, s.l)(t3), children: (0, e.jsx)(i.f, { ...c, initial: false, children: n2.map((t4) => (0, e.jsx)(l2, { motionVariants: u2, ...t4 }, t4.id)) }) }, t3);
    });
    return (0, e.jsx)(a.f, { ...h, children: p });
  }, "b", 0, l]);
}, 870357, (t) => {
  "use strict";
  let e, r, i;
  var n, o = t.i(961138), f = t.i(571011);
  let s = (e = n = { top: [], "top-left": [], "top-right": [], "bottom-left": [], bottom: [], "bottom-right": [] }, r = /* @__PURE__ */ new Set(), i = (t2) => {
    e = t2(e), r.forEach((t3) => t3());
  }, { getState: () => e, subscribe: (t2) => (r.add(t2), () => {
    i(() => n), r.delete(t2);
  }), removeToast: (t2, e2) => {
    i((r2) => ({ ...r2, [e2]: r2[e2].filter((e3) => e3.id != t2) }));
  }, notify: (t2, e2) => {
    let r2 = (function(t3, e3 = {}) {
      a += 1;
      let r3 = e3.id ?? a, i2 = e3.position ?? "bottom";
      return { id: r3, message: t3, position: i2, duration: e3.duration, onCloseComplete: e3.onCloseComplete, onRequestRemove: () => s.removeToast(String(r3), i2), status: e3.status, requestClose: false, containerStyle: e3.containerStyle };
    })(t2, e2), { position: n2, id: o2 } = r2;
    return i((t3) => {
      let e3 = n2.includes("top") ? [r2, ...t3[n2] ?? []] : [...t3[n2] ?? [], r2];
      return { ...t3, [n2]: e3 };
    }), o2;
  }, update: (t2, e2) => {
    t2 && i((r2) => {
      let i2 = { ...r2 }, { position: n2, index: s2 } = (0, f.$)(i2, t2);
      return n2 && -1 !== s2 && (i2[n2][s2] = { ...i2[n2][s2], ...e2, message: (0, o.f)(e2) }), i2;
    });
  }, closeAll: ({ positions: t2 } = {}) => {
    i((e2) => (t2 ?? ["bottom", "bottom-right", "bottom-left", "top", "top-left", "top-right"]).reduce((t3, r2) => (t3[r2] = e2[r2].map((t4) => ({ ...t4, requestClose: true })), t3), { ...e2 }));
  }, close: (t2) => {
    i((e2) => {
      let r2 = (0, f.H)(e2, t2);
      return r2 ? { ...e2, [r2]: e2[r2].map((e3) => e3.id == t2 ? { ...e3, requestClose: true } : e3) } : e2;
    });
  }, isActive: (t2) => !!(0, f.$)(s.getState(), t2).position }), a = 0;
  t.s(["f", 0, s]);
}, 571011, (t) => {
  "use strict";
  let e = (t2, e2) => t2.find((t3) => t3.id === e2);
  function r(t2, r2) {
    for (let [i, n] of Object.entries(t2)) if (e(n, r2)) return i;
  }
  t.s(["$", 0, function(t2, e2) {
    let i = r(t2, e2), n = i ? t2[i].findIndex((t3) => t3.id === e2) : -1;
    return { position: i, index: n };
  }, "l", 0, function(t2) {
    let e2 = "top" === t2 || "bottom" === t2, r2 = t2.includes("top") ? "env(safe-area-inset-top, 0px)" : void 0, i = t2.includes("bottom") ? "env(safe-area-inset-bottom, 0px)" : void 0;
    return { position: "fixed", zIndex: "var(--toast-z-index, 5500)", pointerEvents: "none", display: "flex", flexDirection: "column", margin: e2 ? "0 auto" : void 0, top: r2, bottom: i, right: t2.includes("left") ? void 0 : "env(safe-area-inset-right, 0px)", left: t2.includes("right") ? void 0 : "env(safe-area-inset-left, 0px)" };
  }, "H", 0, r, "o", 0, function(t2) {
    let e2 = t2.includes("right"), r2 = t2.includes("left"), i = "center";
    return e2 && (i = "flex-end"), r2 && (i = "flex-start"), { display: "flex", flexDirection: "column", alignItems: i };
  }]);
}, 620020, (t) => {
  "use strict";
  var e = t.i(191788), r = t.i(607343), i = t.i(921109), n = t.i(530521);
  t.s(["f", 0, function(t2) {
    let { theme: o } = (0, n.l)(), f = (0, i.b)();
    return (0, e.useMemo)(() => (0, r.f)(o.direction, { ...f, ...t2 }), [t2, o.direction, f]);
  }]);
}, 157888, (t, e, r) => {
  function i(t2, e2, r2, i2) {
    var n2 = null == i2 || "number" == typeof i2 || "boolean" == typeof i2 ? i2 : r2(i2), o2 = e2.get(n2);
    return void 0 === o2 && (o2 = t2.call(this, i2), e2.set(n2, o2)), o2;
  }
  function n(t2, e2, r2) {
    var i2 = Array.prototype.slice.call(arguments, 3), n2 = r2(i2), o2 = e2.get(n2);
    return void 0 === o2 && (o2 = t2.apply(this, i2), e2.set(n2, o2)), o2;
  }
  function o() {
    return JSON.stringify(arguments);
  }
  function f() {
    this.cache = /* @__PURE__ */ Object.create(null);
  }
  f.prototype.has = function(t2) {
    return t2 in this.cache;
  }, f.prototype.get = function(t2) {
    return this.cache[t2];
  }, f.prototype.set = function(t2, e2) {
    this.cache[t2] = e2;
  };
  var s = { create: function() {
    return new f();
  } };
  e.exports = function(t2, e2) {
    var r2 = e2 && e2.cache ? e2.cache : s, f2 = e2 && e2.serializer ? e2.serializer : o;
    return (e2 && e2.strategy ? e2.strategy : function(t3, e3) {
      var r3, o2, f3 = 1 === t3.length ? i : n;
      return r3 = e3.cache.create(), o2 = e3.serializer, f3.bind(this, t3, r3, o2);
    })(t2, { cache: r2, serializer: f2 });
  }, e.exports.strategies = { variadic: function(t2, e2) {
    var r2, i2;
    return r2 = e2.cache.create(), i2 = e2.serializer, n.bind(this, t2, r2, i2);
  }, monadic: function(t2, e2) {
    var r2, n2;
    return r2 = e2.cache.create(), n2 = e2.serializer, i.bind(this, t2, r2, n2);
  } };
}, 221168, (t, e, r) => {
  var i = { 872: function(t2, e2) {
    "use strict";
    e2.byteLength = function(t3) {
      var e3 = a(t3), r3 = e3[0], i3 = e3[1];
      return (r3 + i3) * 3 / 4 - i3;
    }, e2.toByteArray = function(t3) {
      var e3, r3, o3 = a(t3), f2 = o3[0], s2 = o3[1], u = new n2((f2 + s2) * 3 / 4 - s2), l = 0, h = s2 > 0 ? f2 - 4 : f2;
      for (r3 = 0; r3 < h; r3 += 4) e3 = i2[t3.charCodeAt(r3)] << 18 | i2[t3.charCodeAt(r3 + 1)] << 12 | i2[t3.charCodeAt(r3 + 2)] << 6 | i2[t3.charCodeAt(r3 + 3)], u[l++] = e3 >> 16 & 255, u[l++] = e3 >> 8 & 255, u[l++] = 255 & e3;
      return 2 === s2 && (e3 = i2[t3.charCodeAt(r3)] << 2 | i2[t3.charCodeAt(r3 + 1)] >> 4, u[l++] = 255 & e3), 1 === s2 && (e3 = i2[t3.charCodeAt(r3)] << 10 | i2[t3.charCodeAt(r3 + 1)] << 4 | i2[t3.charCodeAt(r3 + 2)] >> 2, u[l++] = e3 >> 8 & 255, u[l++] = 255 & e3), u;
    }, e2.fromByteArray = function(t3) {
      for (var e3, i3 = t3.length, n3 = i3 % 3, o3 = [], f2 = 0, s2 = i3 - n3; f2 < s2; f2 += 16383) o3.push((function(t4, e4, i4) {
        for (var n4, o4 = [], f3 = e4; f3 < i4; f3 += 3) n4 = (t4[f3] << 16 & 16711680) + (t4[f3 + 1] << 8 & 65280) + (255 & t4[f3 + 2]), o4.push(r2[n4 >> 18 & 63] + r2[n4 >> 12 & 63] + r2[n4 >> 6 & 63] + r2[63 & n4]);
        return o4.join("");
      })(t3, f2, f2 + 16383 > s2 ? s2 : f2 + 16383));
      return 1 === n3 ? o3.push(r2[(e3 = t3[i3 - 1]) >> 2] + r2[e3 << 4 & 63] + "==") : 2 === n3 && o3.push(r2[(e3 = (t3[i3 - 2] << 8) + t3[i3 - 1]) >> 10] + r2[e3 >> 4 & 63] + r2[e3 << 2 & 63] + "="), o3.join("");
    };
    for (var r2 = [], i2 = [], n2 = "u" > typeof Uint8Array ? Uint8Array : Array, o2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", f = 0, s = o2.length; f < s; ++f) r2[f] = o2[f], i2[o2.charCodeAt(f)] = f;
    function a(t3) {
      var e3 = t3.length;
      if (e3 % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
      var r3 = t3.indexOf("=");
      -1 === r3 && (r3 = e3);
      var i3 = r3 === e3 ? 0 : 4 - r3 % 4;
      return [r3, i3];
    }
    i2[45] = 62, i2[95] = 63;
  }, 230: function(t2, e2, r2) {
    "use strict";
    var i2 = r2(872), n2 = r2(321), o2 = "function" == typeof Symbol && "function" == typeof Symbol.for ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
    function f(t3) {
      if (t3 > 2147483647) throw RangeError('The value "' + t3 + '" is invalid for option "size"');
      var e3 = new Uint8Array(t3);
      return Object.setPrototypeOf(e3, s.prototype), e3;
    }
    function s(t3, e3, r3) {
      if ("number" == typeof t3) {
        if ("string" == typeof e3) throw TypeError('The "string" argument must be of type string. Received type number');
        return l(t3);
      }
      return a(t3, e3, r3);
    }
    function a(t3, e3, r3) {
      if ("string" == typeof t3) {
        var i3 = t3, n3 = e3;
        if (("string" != typeof n3 || "" === n3) && (n3 = "utf8"), !s.isEncoding(n3)) throw TypeError("Unknown encoding: " + n3);
        var o3 = 0 | p(i3, n3), a2 = f(o3), u2 = a2.write(i3, n3);
        return u2 !== o3 && (a2 = a2.slice(0, u2)), a2;
      }
      if (ArrayBuffer.isView(t3)) return h(t3);
      if (null == t3) throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof t3);
      if (O(t3, ArrayBuffer) || t3 && O(t3.buffer, ArrayBuffer) || "u" > typeof SharedArrayBuffer && (O(t3, SharedArrayBuffer) || t3 && O(t3.buffer, SharedArrayBuffer))) return (function(t4, e4, r4) {
        var i4;
        if (e4 < 0 || t4.byteLength < e4) throw RangeError('"offset" is outside of buffer bounds');
        if (t4.byteLength < e4 + (r4 || 0)) throw RangeError('"length" is outside of buffer bounds');
        return Object.setPrototypeOf(i4 = void 0 === e4 && void 0 === r4 ? new Uint8Array(t4) : void 0 === r4 ? new Uint8Array(t4, e4) : new Uint8Array(t4, e4, r4), s.prototype), i4;
      })(t3, e3, r3);
      if ("number" == typeof t3) throw TypeError('The "value" argument must not be of type number. Received type number');
      var l2 = t3.valueOf && t3.valueOf();
      if (null != l2 && l2 !== t3) return s.from(l2, e3, r3);
      var d2 = (function(t4) {
        if (s.isBuffer(t4)) {
          var e4 = 0 | c(t4.length), r4 = f(e4);
          return 0 === r4.length || t4.copy(r4, 0, 0, e4), r4;
        }
        return void 0 !== t4.length ? "number" != typeof t4.length || (function(t5) {
          return t5 != t5;
        })(t4.length) ? f(0) : h(t4) : "Buffer" === t4.type && Array.isArray(t4.data) ? h(t4.data) : void 0;
      })(t3);
      if (d2) return d2;
      if ("u" > typeof Symbol && null != Symbol.toPrimitive && "function" == typeof t3[Symbol.toPrimitive]) return s.from(t3[Symbol.toPrimitive]("string"), e3, r3);
      throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof t3);
    }
    function u(t3) {
      if ("number" != typeof t3) throw TypeError('"size" argument must be of type number');
      if (t3 < 0) throw RangeError('The value "' + t3 + '" is invalid for option "size"');
    }
    function l(t3) {
      return u(t3), f(t3 < 0 ? 0 : 0 | c(t3));
    }
    function h(t3) {
      for (var e3 = t3.length < 0 ? 0 : 0 | c(t3.length), r3 = f(e3), i3 = 0; i3 < e3; i3 += 1) r3[i3] = 255 & t3[i3];
      return r3;
    }
    e2.Buffer = s, e2.SlowBuffer = function(t3) {
      return +t3 != t3 && (t3 = 0), s.alloc(+t3);
    }, e2.INSPECT_MAX_BYTES = 50, e2.kMaxLength = 2147483647, s.TYPED_ARRAY_SUPPORT = (function() {
      try {
        var t3 = new Uint8Array(1), e3 = { foo: function() {
          return 42;
        } };
        return Object.setPrototypeOf(e3, Uint8Array.prototype), Object.setPrototypeOf(t3, e3), 42 === t3.foo();
      } catch (t4) {
        return false;
      }
    })(), !s.TYPED_ARRAY_SUPPORT && "u" > typeof console && "function" == typeof console.error && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.defineProperty(s.prototype, "parent", { enumerable: true, get: function() {
      if (s.isBuffer(this)) return this.buffer;
    } }), Object.defineProperty(s.prototype, "offset", { enumerable: true, get: function() {
      if (s.isBuffer(this)) return this.byteOffset;
    } }), s.poolSize = 8192, s.from = function(t3, e3, r3) {
      return a(t3, e3, r3);
    }, Object.setPrototypeOf(s.prototype, Uint8Array.prototype), Object.setPrototypeOf(s, Uint8Array), s.alloc = function(t3, e3, r3) {
      return (u(t3), t3 <= 0) ? f(t3) : void 0 !== e3 ? "string" == typeof r3 ? f(t3).fill(e3, r3) : f(t3).fill(e3) : f(t3);
    }, s.allocUnsafe = function(t3) {
      return l(t3);
    }, s.allocUnsafeSlow = function(t3) {
      return l(t3);
    };
    function c(t3) {
      if (t3 >= 2147483647) throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");
      return 0 | t3;
    }
    function p(t3, e3) {
      if (s.isBuffer(t3)) return t3.length;
      if (ArrayBuffer.isView(t3) || O(t3, ArrayBuffer)) return t3.byteLength;
      if ("string" != typeof t3) throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof t3);
      var r3 = t3.length, i3 = arguments.length > 2 && true === arguments[2];
      if (!i3 && 0 === r3) return 0;
      for (var n3 = false; ; ) switch (e3) {
        case "ascii":
        case "latin1":
        case "binary":
          return r3;
        case "utf8":
        case "utf-8":
          return S(t3).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return 2 * r3;
        case "hex":
          return r3 >>> 1;
        case "base64":
          return T(t3).length;
        default:
          if (n3) return i3 ? -1 : S(t3).length;
          e3 = ("" + e3).toLowerCase(), n3 = true;
      }
    }
    function d(t3, e3, r3) {
      var n3, o3, f2, s2 = false;
      if ((void 0 === e3 || e3 < 0) && (e3 = 0), e3 > this.length || ((void 0 === r3 || r3 > this.length) && (r3 = this.length), r3 <= 0 || (r3 >>>= 0) <= (e3 >>>= 0))) return "";
      for (t3 || (t3 = "utf8"); ; ) switch (t3) {
        case "hex":
          return (function(t4, e4, r4) {
            var i3 = t4.length;
            (!e4 || e4 < 0) && (e4 = 0), (!r4 || r4 < 0 || r4 > i3) && (r4 = i3);
            for (var n4 = "", o4 = e4; o4 < r4; ++o4) n4 += j[t4[o4]];
            return n4;
          })(this, e3, r3);
        case "utf8":
        case "utf-8":
          return v(this, e3, r3);
        case "ascii":
          return (function(t4, e4, r4) {
            var i3 = "";
            r4 = Math.min(t4.length, r4);
            for (var n4 = e4; n4 < r4; ++n4) i3 += String.fromCharCode(127 & t4[n4]);
            return i3;
          })(this, e3, r3);
        case "latin1":
        case "binary":
          return (function(t4, e4, r4) {
            var i3 = "";
            r4 = Math.min(t4.length, r4);
            for (var n4 = e4; n4 < r4; ++n4) i3 += String.fromCharCode(t4[n4]);
            return i3;
          })(this, e3, r3);
        case "base64":
          return n3 = this, o3 = e3, f2 = r3, 0 === o3 && f2 === n3.length ? i2.fromByteArray(n3) : i2.fromByteArray(n3.slice(o3, f2));
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return (function(t4, e4, r4) {
            for (var i3 = t4.slice(e4, r4), n4 = "", o4 = 0; o4 < i3.length; o4 += 2) n4 += String.fromCharCode(i3[o4] + 256 * i3[o4 + 1]);
            return n4;
          })(this, e3, r3);
        default:
          if (s2) throw TypeError("Unknown encoding: " + t3);
          t3 = (t3 + "").toLowerCase(), s2 = true;
      }
    }
    function g(t3, e3, r3) {
      var i3 = t3[e3];
      t3[e3] = t3[r3], t3[r3] = i3;
    }
    function y(t3, e3, r3, i3, n3) {
      var o3;
      if (0 === t3.length) return -1;
      if ("string" == typeof r3 ? (i3 = r3, r3 = 0) : r3 > 2147483647 ? r3 = 2147483647 : r3 < -2147483648 && (r3 = -2147483648), (o3 = r3 *= 1) != o3 && (r3 = n3 ? 0 : t3.length - 1), r3 < 0 && (r3 = t3.length + r3), r3 >= t3.length) if (n3) return -1;
      else r3 = t3.length - 1;
      else if (r3 < 0) if (!n3) return -1;
      else r3 = 0;
      if ("string" == typeof e3 && (e3 = s.from(e3, i3)), s.isBuffer(e3)) return 0 === e3.length ? -1 : m(t3, e3, r3, i3, n3);
      if ("number" == typeof e3) {
        if (e3 &= 255, "function" == typeof Uint8Array.prototype.indexOf) if (n3) return Uint8Array.prototype.indexOf.call(t3, e3, r3);
        else return Uint8Array.prototype.lastIndexOf.call(t3, e3, r3);
        return m(t3, [e3], r3, i3, n3);
      }
      throw TypeError("val must be string, number or Buffer");
    }
    function m(t3, e3, r3, i3, n3) {
      var o3, f2 = 1, s2 = t3.length, a2 = e3.length;
      if (void 0 !== i3 && ("ucs2" === (i3 = String(i3).toLowerCase()) || "ucs-2" === i3 || "utf16le" === i3 || "utf-16le" === i3)) {
        if (t3.length < 2 || e3.length < 2) return -1;
        f2 = 2, s2 /= 2, a2 /= 2, r3 /= 2;
      }
      function u2(t4, e4) {
        return 1 === f2 ? t4[e4] : t4.readUInt16BE(e4 * f2);
      }
      if (n3) {
        var l2 = -1;
        for (o3 = r3; o3 < s2; o3++) if (u2(t3, o3) === u2(e3, -1 === l2 ? 0 : o3 - l2)) {
          if (-1 === l2 && (l2 = o3), o3 - l2 + 1 === a2) return l2 * f2;
        } else -1 !== l2 && (o3 -= o3 - l2), l2 = -1;
      } else for (r3 + a2 > s2 && (r3 = s2 - a2), o3 = r3; o3 >= 0; o3--) {
        for (var h2 = true, c2 = 0; c2 < a2; c2++) if (u2(t3, o3 + c2) !== u2(e3, c2)) {
          h2 = false;
          break;
        }
        if (h2) return o3;
      }
      return -1;
    }
    s.isBuffer = function(t3) {
      return null != t3 && true === t3._isBuffer && t3 !== s.prototype;
    }, s.compare = function(t3, e3) {
      if (O(t3, Uint8Array) && (t3 = s.from(t3, t3.offset, t3.byteLength)), O(e3, Uint8Array) && (e3 = s.from(e3, e3.offset, e3.byteLength)), !s.isBuffer(t3) || !s.isBuffer(e3)) throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
      if (t3 === e3) return 0;
      for (var r3 = t3.length, i3 = e3.length, n3 = 0, o3 = Math.min(r3, i3); n3 < o3; ++n3) if (t3[n3] !== e3[n3]) {
        r3 = t3[n3], i3 = e3[n3];
        break;
      }
      return r3 < i3 ? -1 : +(i3 < r3);
    }, s.isEncoding = function(t3) {
      switch (String(t3).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    }, s.concat = function(t3, e3) {
      if (!Array.isArray(t3)) throw TypeError('"list" argument must be an Array of Buffers');
      if (0 === t3.length) return s.alloc(0);
      if (void 0 === e3) for (r3 = 0, e3 = 0; r3 < t3.length; ++r3) e3 += t3[r3].length;
      var r3, i3 = s.allocUnsafe(e3), n3 = 0;
      for (r3 = 0; r3 < t3.length; ++r3) {
        var o3 = t3[r3];
        if (O(o3, Uint8Array) && (o3 = s.from(o3)), !s.isBuffer(o3)) throw TypeError('"list" argument must be an Array of Buffers');
        o3.copy(i3, n3), n3 += o3.length;
      }
      return i3;
    }, s.byteLength = p, s.prototype._isBuffer = true, s.prototype.swap16 = function() {
      var t3 = this.length;
      if (t3 % 2 != 0) throw RangeError("Buffer size must be a multiple of 16-bits");
      for (var e3 = 0; e3 < t3; e3 += 2) g(this, e3, e3 + 1);
      return this;
    }, s.prototype.swap32 = function() {
      var t3 = this.length;
      if (t3 % 4 != 0) throw RangeError("Buffer size must be a multiple of 32-bits");
      for (var e3 = 0; e3 < t3; e3 += 4) g(this, e3, e3 + 3), g(this, e3 + 1, e3 + 2);
      return this;
    }, s.prototype.swap64 = function() {
      var t3 = this.length;
      if (t3 % 8 != 0) throw RangeError("Buffer size must be a multiple of 64-bits");
      for (var e3 = 0; e3 < t3; e3 += 8) g(this, e3, e3 + 7), g(this, e3 + 1, e3 + 6), g(this, e3 + 2, e3 + 5), g(this, e3 + 3, e3 + 4);
      return this;
    }, s.prototype.toString = function() {
      var t3 = this.length;
      return 0 === t3 ? "" : 0 == arguments.length ? v(this, 0, t3) : d.apply(this, arguments);
    }, s.prototype.toLocaleString = s.prototype.toString, s.prototype.equals = function(t3) {
      if (!s.isBuffer(t3)) throw TypeError("Argument must be a Buffer");
      return this === t3 || 0 === s.compare(this, t3);
    }, s.prototype.inspect = function() {
      var t3 = "", r3 = e2.INSPECT_MAX_BYTES;
      return t3 = this.toString("hex", 0, r3).replace(/(.{2})/g, "$1 ").trim(), this.length > r3 && (t3 += " ... "), "<Buffer " + t3 + ">";
    }, o2 && (s.prototype[o2] = s.prototype.inspect), s.prototype.compare = function(t3, e3, r3, i3, n3) {
      if (O(t3, Uint8Array) && (t3 = s.from(t3, t3.offset, t3.byteLength)), !s.isBuffer(t3)) throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof t3);
      if (void 0 === e3 && (e3 = 0), void 0 === r3 && (r3 = t3 ? t3.length : 0), void 0 === i3 && (i3 = 0), void 0 === n3 && (n3 = this.length), e3 < 0 || r3 > t3.length || i3 < 0 || n3 > this.length) throw RangeError("out of range index");
      if (i3 >= n3 && e3 >= r3) return 0;
      if (i3 >= n3) return -1;
      if (e3 >= r3) return 1;
      if (e3 >>>= 0, r3 >>>= 0, i3 >>>= 0, n3 >>>= 0, this === t3) return 0;
      for (var o3 = n3 - i3, f2 = r3 - e3, a2 = Math.min(o3, f2), u2 = this.slice(i3, n3), l2 = t3.slice(e3, r3), h2 = 0; h2 < a2; ++h2) if (u2[h2] !== l2[h2]) {
        o3 = u2[h2], f2 = l2[h2];
        break;
      }
      return o3 < f2 ? -1 : +(f2 < o3);
    }, s.prototype.includes = function(t3, e3, r3) {
      return -1 !== this.indexOf(t3, e3, r3);
    }, s.prototype.indexOf = function(t3, e3, r3) {
      return y(this, t3, e3, r3, true);
    }, s.prototype.lastIndexOf = function(t3, e3, r3) {
      return y(this, t3, e3, r3, false);
    };
    function v(t3, e3, r3) {
      r3 = Math.min(t3.length, r3);
      for (var i3 = [], n3 = e3; n3 < r3; ) {
        var o3, f2, s2, a2, u2 = t3[n3], l2 = null, h2 = u2 > 239 ? 4 : u2 > 223 ? 3 : u2 > 191 ? 2 : 1;
        if (n3 + h2 <= r3) switch (h2) {
          case 1:
            u2 < 128 && (l2 = u2);
            break;
          case 2:
            (192 & (o3 = t3[n3 + 1])) == 128 && (a2 = (31 & u2) << 6 | 63 & o3) > 127 && (l2 = a2);
            break;
          case 3:
            o3 = t3[n3 + 1], f2 = t3[n3 + 2], (192 & o3) == 128 && (192 & f2) == 128 && (a2 = (15 & u2) << 12 | (63 & o3) << 6 | 63 & f2) > 2047 && (a2 < 55296 || a2 > 57343) && (l2 = a2);
            break;
          case 4:
            o3 = t3[n3 + 1], f2 = t3[n3 + 2], s2 = t3[n3 + 3], (192 & o3) == 128 && (192 & f2) == 128 && (192 & s2) == 128 && (a2 = (15 & u2) << 18 | (63 & o3) << 12 | (63 & f2) << 6 | 63 & s2) > 65535 && a2 < 1114112 && (l2 = a2);
        }
        null === l2 ? (l2 = 65533, h2 = 1) : l2 > 65535 && (l2 -= 65536, i3.push(l2 >>> 10 & 1023 | 55296), l2 = 56320 | 1023 & l2), i3.push(l2), n3 += h2;
      }
      var c2 = i3, p2 = c2.length;
      if (p2 <= 4096) return String.fromCharCode.apply(String, c2);
      for (var d2 = "", g2 = 0; g2 < p2; ) d2 += String.fromCharCode.apply(String, c2.slice(g2, g2 += 4096));
      return d2;
    }
    function b(t3, e3, r3) {
      if (t3 % 1 != 0 || t3 < 0) throw RangeError("offset is not uint");
      if (t3 + e3 > r3) throw RangeError("Trying to access beyond buffer length");
    }
    function w(t3, e3, r3, i3, n3, o3) {
      if (!s.isBuffer(t3)) throw TypeError('"buffer" argument must be a Buffer instance');
      if (e3 > n3 || e3 < o3) throw RangeError('"value" argument is out of bounds');
      if (r3 + i3 > t3.length) throw RangeError("Index out of range");
    }
    function A(t3, e3, r3, i3, n3, o3) {
      if (r3 + i3 > t3.length || r3 < 0) throw RangeError("Index out of range");
    }
    function x(t3, e3, r3, i3, o3) {
      return e3 *= 1, r3 >>>= 0, o3 || A(t3, e3, r3, 4, 34028234663852886e22, -34028234663852886e22), n2.write(t3, e3, r3, i3, 23, 4), r3 + 4;
    }
    function E(t3, e3, r3, i3, o3) {
      return e3 *= 1, r3 >>>= 0, o3 || A(t3, e3, r3, 8, 17976931348623157e292, -17976931348623157e292), n2.write(t3, e3, r3, i3, 52, 8), r3 + 8;
    }
    s.prototype.write = function(t3, e3, r3, i3) {
      if (void 0 === e3) i3 = "utf8", r3 = this.length, e3 = 0;
      else if (void 0 === r3 && "string" == typeof e3) i3 = e3, r3 = this.length, e3 = 0;
      else if (isFinite(e3)) e3 >>>= 0, isFinite(r3) ? (r3 >>>= 0, void 0 === i3 && (i3 = "utf8")) : (i3 = r3, r3 = void 0);
      else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
      var n3, o3, f2, s2, a2, u2, l2, h2, c2 = this.length - e3;
      if ((void 0 === r3 || r3 > c2) && (r3 = c2), t3.length > 0 && (r3 < 0 || e3 < 0) || e3 > this.length) throw RangeError("Attempt to write outside buffer bounds");
      i3 || (i3 = "utf8");
      for (var p2 = false; ; ) switch (i3) {
        case "hex":
          return (function(t4, e4, r4, i4) {
            r4 = Number(r4) || 0;
            var n4 = t4.length - r4;
            i4 ? (i4 = Number(i4)) > n4 && (i4 = n4) : i4 = n4;
            var o4 = e4.length;
            i4 > o4 / 2 && (i4 = o4 / 2);
            for (var f3 = 0; f3 < i4; ++f3) {
              var s3, a3 = parseInt(e4.substr(2 * f3, 2), 16);
              if ((s3 = a3) != s3) break;
              t4[r4 + f3] = a3;
            }
            return f3;
          })(this, t3, e3, r3);
        case "utf8":
        case "utf-8":
          return n3 = e3, o3 = r3, U(S(t3, this.length - n3), this, n3, o3);
        case "ascii":
          return f2 = e3, s2 = r3, U(C(t3), this, f2, s2);
        case "latin1":
        case "binary":
          return (function(t4, e4, r4, i4) {
            return U(C(e4), t4, r4, i4);
          })(this, t3, e3, r3);
        case "base64":
          return a2 = e3, u2 = r3, U(T(t3), this, a2, u2);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return l2 = e3, h2 = r3, U((function(t4, e4) {
            for (var r4, i4, n4 = [], o4 = 0; o4 < t4.length && !((e4 -= 2) < 0); ++o4) i4 = (r4 = t4.charCodeAt(o4)) >> 8, n4.push(r4 % 256), n4.push(i4);
            return n4;
          })(t3, this.length - l2), this, l2, h2);
        default:
          if (p2) throw TypeError("Unknown encoding: " + i3);
          i3 = ("" + i3).toLowerCase(), p2 = true;
      }
    }, s.prototype.toJSON = function() {
      return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
    }, s.prototype.slice = function(t3, e3) {
      var r3 = this.length;
      t3 = ~~t3, e3 = void 0 === e3 ? r3 : ~~e3, t3 < 0 ? (t3 += r3) < 0 && (t3 = 0) : t3 > r3 && (t3 = r3), e3 < 0 ? (e3 += r3) < 0 && (e3 = 0) : e3 > r3 && (e3 = r3), e3 < t3 && (e3 = t3);
      var i3 = this.subarray(t3, e3);
      return Object.setPrototypeOf(i3, s.prototype), i3;
    }, s.prototype.readUIntLE = function(t3, e3, r3) {
      t3 >>>= 0, e3 >>>= 0, r3 || b(t3, e3, this.length);
      for (var i3 = this[t3], n3 = 1, o3 = 0; ++o3 < e3 && (n3 *= 256); ) i3 += this[t3 + o3] * n3;
      return i3;
    }, s.prototype.readUIntBE = function(t3, e3, r3) {
      t3 >>>= 0, e3 >>>= 0, r3 || b(t3, e3, this.length);
      for (var i3 = this[t3 + --e3], n3 = 1; e3 > 0 && (n3 *= 256); ) i3 += this[t3 + --e3] * n3;
      return i3;
    }, s.prototype.readUInt8 = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 1, this.length), this[t3];
    }, s.prototype.readUInt16LE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 2, this.length), this[t3] | this[t3 + 1] << 8;
    }, s.prototype.readUInt16BE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 2, this.length), this[t3] << 8 | this[t3 + 1];
    }, s.prototype.readUInt32LE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), (this[t3] | this[t3 + 1] << 8 | this[t3 + 2] << 16) + 16777216 * this[t3 + 3];
    }, s.prototype.readUInt32BE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), 16777216 * this[t3] + (this[t3 + 1] << 16 | this[t3 + 2] << 8 | this[t3 + 3]);
    }, s.prototype.readIntLE = function(t3, e3, r3) {
      t3 >>>= 0, e3 >>>= 0, r3 || b(t3, e3, this.length);
      for (var i3 = this[t3], n3 = 1, o3 = 0; ++o3 < e3 && (n3 *= 256); ) i3 += this[t3 + o3] * n3;
      return i3 >= (n3 *= 128) && (i3 -= Math.pow(2, 8 * e3)), i3;
    }, s.prototype.readIntBE = function(t3, e3, r3) {
      t3 >>>= 0, e3 >>>= 0, r3 || b(t3, e3, this.length);
      for (var i3 = e3, n3 = 1, o3 = this[t3 + --i3]; i3 > 0 && (n3 *= 256); ) o3 += this[t3 + --i3] * n3;
      return o3 >= (n3 *= 128) && (o3 -= Math.pow(2, 8 * e3)), o3;
    }, s.prototype.readInt8 = function(t3, e3) {
      return (t3 >>>= 0, e3 || b(t3, 1, this.length), 128 & this[t3]) ? -((255 - this[t3] + 1) * 1) : this[t3];
    }, s.prototype.readInt16LE = function(t3, e3) {
      t3 >>>= 0, e3 || b(t3, 2, this.length);
      var r3 = this[t3] | this[t3 + 1] << 8;
      return 32768 & r3 ? 4294901760 | r3 : r3;
    }, s.prototype.readInt16BE = function(t3, e3) {
      t3 >>>= 0, e3 || b(t3, 2, this.length);
      var r3 = this[t3 + 1] | this[t3] << 8;
      return 32768 & r3 ? 4294901760 | r3 : r3;
    }, s.prototype.readInt32LE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), this[t3] | this[t3 + 1] << 8 | this[t3 + 2] << 16 | this[t3 + 3] << 24;
    }, s.prototype.readInt32BE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), this[t3] << 24 | this[t3 + 1] << 16 | this[t3 + 2] << 8 | this[t3 + 3];
    }, s.prototype.readFloatLE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), n2.read(this, t3, true, 23, 4);
    }, s.prototype.readFloatBE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 4, this.length), n2.read(this, t3, false, 23, 4);
    }, s.prototype.readDoubleLE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 8, this.length), n2.read(this, t3, true, 52, 8);
    }, s.prototype.readDoubleBE = function(t3, e3) {
      return t3 >>>= 0, e3 || b(t3, 8, this.length), n2.read(this, t3, false, 52, 8);
    }, s.prototype.writeUIntLE = function(t3, e3, r3, i3) {
      if (t3 *= 1, e3 >>>= 0, r3 >>>= 0, !i3) {
        var n3 = Math.pow(2, 8 * r3) - 1;
        w(this, t3, e3, r3, n3, 0);
      }
      var o3 = 1, f2 = 0;
      for (this[e3] = 255 & t3; ++f2 < r3 && (o3 *= 256); ) this[e3 + f2] = t3 / o3 & 255;
      return e3 + r3;
    }, s.prototype.writeUIntBE = function(t3, e3, r3, i3) {
      if (t3 *= 1, e3 >>>= 0, r3 >>>= 0, !i3) {
        var n3 = Math.pow(2, 8 * r3) - 1;
        w(this, t3, e3, r3, n3, 0);
      }
      var o3 = r3 - 1, f2 = 1;
      for (this[e3 + o3] = 255 & t3; --o3 >= 0 && (f2 *= 256); ) this[e3 + o3] = t3 / f2 & 255;
      return e3 + r3;
    }, s.prototype.writeUInt8 = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 1, 255, 0), this[e3] = 255 & t3, e3 + 1;
    }, s.prototype.writeUInt16LE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 2, 65535, 0), this[e3] = 255 & t3, this[e3 + 1] = t3 >>> 8, e3 + 2;
    }, s.prototype.writeUInt16BE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 2, 65535, 0), this[e3] = t3 >>> 8, this[e3 + 1] = 255 & t3, e3 + 2;
    }, s.prototype.writeUInt32LE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 4, 4294967295, 0), this[e3 + 3] = t3 >>> 24, this[e3 + 2] = t3 >>> 16, this[e3 + 1] = t3 >>> 8, this[e3] = 255 & t3, e3 + 4;
    }, s.prototype.writeUInt32BE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 4, 4294967295, 0), this[e3] = t3 >>> 24, this[e3 + 1] = t3 >>> 16, this[e3 + 2] = t3 >>> 8, this[e3 + 3] = 255 & t3, e3 + 4;
    }, s.prototype.writeIntLE = function(t3, e3, r3, i3) {
      if (t3 *= 1, e3 >>>= 0, !i3) {
        var n3 = Math.pow(2, 8 * r3 - 1);
        w(this, t3, e3, r3, n3 - 1, -n3);
      }
      var o3 = 0, f2 = 1, s2 = 0;
      for (this[e3] = 255 & t3; ++o3 < r3 && (f2 *= 256); ) t3 < 0 && 0 === s2 && 0 !== this[e3 + o3 - 1] && (s2 = 1), this[e3 + o3] = (t3 / f2 | 0) - s2 & 255;
      return e3 + r3;
    }, s.prototype.writeIntBE = function(t3, e3, r3, i3) {
      if (t3 *= 1, e3 >>>= 0, !i3) {
        var n3 = Math.pow(2, 8 * r3 - 1);
        w(this, t3, e3, r3, n3 - 1, -n3);
      }
      var o3 = r3 - 1, f2 = 1, s2 = 0;
      for (this[e3 + o3] = 255 & t3; --o3 >= 0 && (f2 *= 256); ) t3 < 0 && 0 === s2 && 0 !== this[e3 + o3 + 1] && (s2 = 1), this[e3 + o3] = (t3 / f2 | 0) - s2 & 255;
      return e3 + r3;
    }, s.prototype.writeInt8 = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 1, 127, -128), t3 < 0 && (t3 = 255 + t3 + 1), this[e3] = 255 & t3, e3 + 1;
    }, s.prototype.writeInt16LE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 2, 32767, -32768), this[e3] = 255 & t3, this[e3 + 1] = t3 >>> 8, e3 + 2;
    }, s.prototype.writeInt16BE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 2, 32767, -32768), this[e3] = t3 >>> 8, this[e3 + 1] = 255 & t3, e3 + 2;
    }, s.prototype.writeInt32LE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 4, 2147483647, -2147483648), this[e3] = 255 & t3, this[e3 + 1] = t3 >>> 8, this[e3 + 2] = t3 >>> 16, this[e3 + 3] = t3 >>> 24, e3 + 4;
    }, s.prototype.writeInt32BE = function(t3, e3, r3) {
      return t3 *= 1, e3 >>>= 0, r3 || w(this, t3, e3, 4, 2147483647, -2147483648), t3 < 0 && (t3 = 4294967295 + t3 + 1), this[e3] = t3 >>> 24, this[e3 + 1] = t3 >>> 16, this[e3 + 2] = t3 >>> 8, this[e3 + 3] = 255 & t3, e3 + 4;
    }, s.prototype.writeFloatLE = function(t3, e3, r3) {
      return x(this, t3, e3, true, r3);
    }, s.prototype.writeFloatBE = function(t3, e3, r3) {
      return x(this, t3, e3, false, r3);
    }, s.prototype.writeDoubleLE = function(t3, e3, r3) {
      return E(this, t3, e3, true, r3);
    }, s.prototype.writeDoubleBE = function(t3, e3, r3) {
      return E(this, t3, e3, false, r3);
    }, s.prototype.copy = function(t3, e3, r3, i3) {
      if (!s.isBuffer(t3)) throw TypeError("argument should be a Buffer");
      if (r3 || (r3 = 0), i3 || 0 === i3 || (i3 = this.length), e3 >= t3.length && (e3 = t3.length), e3 || (e3 = 0), i3 > 0 && i3 < r3 && (i3 = r3), i3 === r3 || 0 === t3.length || 0 === this.length) return 0;
      if (e3 < 0) throw RangeError("targetStart out of bounds");
      if (r3 < 0 || r3 >= this.length) throw RangeError("Index out of range");
      if (i3 < 0) throw RangeError("sourceEnd out of bounds");
      i3 > this.length && (i3 = this.length), t3.length - e3 < i3 - r3 && (i3 = t3.length - e3 + r3);
      var n3 = i3 - r3;
      if (this === t3 && "function" == typeof Uint8Array.prototype.copyWithin) this.copyWithin(e3, r3, i3);
      else if (this === t3 && r3 < e3 && e3 < i3) for (var o3 = n3 - 1; o3 >= 0; --o3) t3[o3 + e3] = this[o3 + r3];
      else Uint8Array.prototype.set.call(t3, this.subarray(r3, i3), e3);
      return n3;
    }, s.prototype.fill = function(t3, e3, r3, i3) {
      if ("string" == typeof t3) {
        if ("string" == typeof e3 ? (i3 = e3, e3 = 0, r3 = this.length) : "string" == typeof r3 && (i3 = r3, r3 = this.length), void 0 !== i3 && "string" != typeof i3) throw TypeError("encoding must be a string");
        if ("string" == typeof i3 && !s.isEncoding(i3)) throw TypeError("Unknown encoding: " + i3);
        if (1 === t3.length) {
          var n3, o3 = t3.charCodeAt(0);
          ("utf8" === i3 && o3 < 128 || "latin1" === i3) && (t3 = o3);
        }
      } else "number" == typeof t3 ? t3 &= 255 : "boolean" == typeof t3 && (t3 = Number(t3));
      if (e3 < 0 || this.length < e3 || this.length < r3) throw RangeError("Out of range index");
      if (r3 <= e3) return this;
      if (e3 >>>= 0, r3 = void 0 === r3 ? this.length : r3 >>> 0, t3 || (t3 = 0), "number" == typeof t3) for (n3 = e3; n3 < r3; ++n3) this[n3] = t3;
      else {
        var f2 = s.isBuffer(t3) ? t3 : s.from(t3, i3), a2 = f2.length;
        if (0 === a2) throw TypeError('The value "' + t3 + '" is invalid for argument "value"');
        for (n3 = 0; n3 < r3 - e3; ++n3) this[n3 + e3] = f2[n3 % a2];
      }
      return this;
    };
    var B = /[^+/0-9A-Za-z-_]/g;
    function S(t3, e3) {
      e3 = e3 || 1 / 0;
      for (var r3, i3 = t3.length, n3 = null, o3 = [], f2 = 0; f2 < i3; ++f2) {
        if ((r3 = t3.charCodeAt(f2)) > 55295 && r3 < 57344) {
          if (!n3) {
            if (r3 > 56319 || f2 + 1 === i3) {
              (e3 -= 3) > -1 && o3.push(239, 191, 189);
              continue;
            }
            n3 = r3;
            continue;
          }
          if (r3 < 56320) {
            (e3 -= 3) > -1 && o3.push(239, 191, 189), n3 = r3;
            continue;
          }
          r3 = (n3 - 55296 << 10 | r3 - 56320) + 65536;
        } else n3 && (e3 -= 3) > -1 && o3.push(239, 191, 189);
        if (n3 = null, r3 < 128) {
          if ((e3 -= 1) < 0) break;
          o3.push(r3);
        } else if (r3 < 2048) {
          if ((e3 -= 2) < 0) break;
          o3.push(r3 >> 6 | 192, 63 & r3 | 128);
        } else if (r3 < 65536) {
          if ((e3 -= 3) < 0) break;
          o3.push(r3 >> 12 | 224, r3 >> 6 & 63 | 128, 63 & r3 | 128);
        } else if (r3 < 1114112) {
          if ((e3 -= 4) < 0) break;
          o3.push(r3 >> 18 | 240, r3 >> 12 & 63 | 128, r3 >> 6 & 63 | 128, 63 & r3 | 128);
        } else throw Error("Invalid code point");
      }
      return o3;
    }
    function C(t3) {
      for (var e3 = [], r3 = 0; r3 < t3.length; ++r3) e3.push(255 & t3.charCodeAt(r3));
      return e3;
    }
    function T(t3) {
      return i2.toByteArray((function(t4) {
        if ((t4 = (t4 = t4.split("=")[0]).trim().replace(B, "")).length < 2) return "";
        for (; t4.length % 4 != 0; ) t4 += "=";
        return t4;
      })(t3));
    }
    function U(t3, e3, r3, i3) {
      for (var n3 = 0; n3 < i3 && !(n3 + r3 >= e3.length) && !(n3 >= t3.length); ++n3) e3[n3 + r3] = t3[n3];
      return n3;
    }
    function O(t3, e3) {
      return t3 instanceof e3 || null != t3 && null != t3.constructor && null != t3.constructor.name && t3.constructor.name === e3.name;
    }
    var j = (function() {
      for (var t3 = "0123456789abcdef", e3 = Array(256), r3 = 0; r3 < 16; ++r3) for (var i3 = 16 * r3, n3 = 0; n3 < 16; ++n3) e3[i3 + n3] = t3[r3] + t3[n3];
      return e3;
    })();
  }, 321: function(t2, e2) {
    e2.read = function(t3, e3, r2, i2, n2) {
      var o2, f, s = 8 * n2 - i2 - 1, a = (1 << s) - 1, u = a >> 1, l = -7, h = r2 ? n2 - 1 : 0, c = r2 ? -1 : 1, p = t3[e3 + h];
      for (h += c, o2 = p & (1 << -l) - 1, p >>= -l, l += s; l > 0; o2 = 256 * o2 + t3[e3 + h], h += c, l -= 8) ;
      for (f = o2 & (1 << -l) - 1, o2 >>= -l, l += i2; l > 0; f = 256 * f + t3[e3 + h], h += c, l -= 8) ;
      if (0 === o2) o2 = 1 - u;
      else {
        if (o2 === a) return f ? 0 / 0 : (p ? -1 : 1) * Infinity;
        f += Math.pow(2, i2), o2 -= u;
      }
      return (p ? -1 : 1) * f * Math.pow(2, o2 - i2);
    }, e2.write = function(t3, e3, r2, i2, n2, o2) {
      var f, s, a, u = 8 * o2 - n2 - 1, l = (1 << u) - 1, h = l >> 1, c = 5960464477539062e-23 * (23 === n2), p = i2 ? 0 : o2 - 1, d = i2 ? 1 : -1, g = +(e3 < 0 || 0 === e3 && 1 / e3 < 0);
      for (isNaN(e3 = Math.abs(e3)) || 1 / 0 === e3 ? (s = +!!isNaN(e3), f = l) : (f = Math.floor(Math.log(e3) / Math.LN2), e3 * (a = Math.pow(2, -f)) < 1 && (f--, a *= 2), f + h >= 1 ? e3 += c / a : e3 += c * Math.pow(2, 1 - h), e3 * a >= 2 && (f++, a /= 2), f + h >= l ? (s = 0, f = l) : f + h >= 1 ? (s = (e3 * a - 1) * Math.pow(2, n2), f += h) : (s = e3 * Math.pow(2, h - 1) * Math.pow(2, n2), f = 0)); n2 >= 8; t3[r2 + p] = 255 & s, p += d, s /= 256, n2 -= 8) ;
      for (f = f << n2 | s, u += n2; u > 0; t3[r2 + p] = 255 & f, p += d, f /= 256, u -= 8) ;
      t3[r2 + p - d] |= 128 * g;
    };
  } }, n = {};
  function o(t2) {
    var e2 = n[t2];
    if (void 0 !== e2) return e2.exports;
    var r2 = n[t2] = { exports: {} }, f = true;
    try {
      i[t2](r2, r2.exports, o), f = false;
    } finally {
      f && delete n[t2];
    }
    return r2.exports;
  }
  o.ab = "/ROOT/node_modules/next/dist/compiled/buffer/", e.exports = o(230);
}, 256266, 820555, (t) => {
  "use strict";
  var e = t.i(157888), r = t.i(783204);
  let i = "GammaMobile/";
  t.s(["t", 0, i, "o", 0, "1.0.8", "Q", 0, () => !("u" < typeof navigator) && navigator.userAgent.includes(i), "E", 0, (t2) => {
    let e2 = (() => {
      if ("u" < typeof navigator) return null;
      let t3 = navigator.userAgent.match(/GammaMobile\/(\d+(?:\.\d+)*)/);
      return t3?.[1] ?? null;
    })();
    return null !== e2 && ((t3, e3) => {
      let r2 = t3.split(".").map(Number), i2 = e3.split(".").map(Number), n2 = Math.max(r2.length, i2.length);
      for (let t4 = 0; t4 < n2; t4++) {
        let e4 = (r2[t4] ?? 0) - (i2[t4] ?? 0);
        if (0 !== e4) return e4;
      }
      return 0;
    })(e2, t2) >= 0;
  }], 820555);
  let n = RegExp("(WebView|(iPhone|iPod|iPad)(?!.*Safari)|Android.*(wv)|Linux; U; Android)", "ig"), o = (t2) => {
    let e2 = /* @__PURE__ */ new Map();
    return () => {
      let r2 = f.getUA();
      return e2.has(r2) || e2.set(r2, t2()), e2.get(r2);
    };
  }, f = new r.default(), s = o(() => !!f.getBrowser().name?.startsWith("Chrome")), a = o(() => !!f.getBrowser().name?.startsWith("Chrome Headless")), u = () => "WebKit" === f.getEngine().name;
  o(() => u() && !c());
  let l = o(() => "Edge" === f.getBrowser().name), h = o(() => "Opera Mobi" === f.getBrowser().name && "Android" === f.getOS().name), c = o(() => "mobile" === f.getDevice().type || h()), p = o(() => !("u" < typeof navigator) && !c() && navigator.userAgent.includes("Mac") && "ontouchend" in document), d = o(() => ["mobile", "tablet"].includes(f.getDevice().type || "") || h() || p()), g = o(() => ["tablet"].includes(f.getDevice().type || "") || p()), y = () => !("u" < typeof navigator) && (["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || p()), m = o(() => null == f.getDevice().type && !y()), v = (0, e.default)(() => ["fullscreen", "standalone", "minimal-ui"].some((t2) => window.matchMedia("(display-mode: " + t2 + ")").matches)), b = o(() => a() || (() => {
    if ("u" > typeof navigator) return navigator.userAgent.startsWith("gamma/");
  })()), w = f.getOS().name?.includes("Windows");
  t.s(["a", 0, f, "R", 0, () => c() ? "mobile" : d() ? "tablet" : "desktop", "S", 0, () => {
    if (!d()) return null;
    let t2 = f.getOS().name;
    return "Android" === t2 ? "android" : "iOS" === t2 || p() ? "ios" : null;
  }, "N", 0, () => {
    if ("u" > typeof navigator) return "function" == typeof navigator.brave?.isBrave;
  }, "o", 0, s, "b", 0, m, "L", 0, l, "r", 0, c, "B", 0, d, "_", 0, b, "G", 0, u, "O", 0, v, "x", 0, g, "C", 0, () => {
    var t2;
    return !("u" < typeof navigator) && !(t2 = navigator.userAgent).includes(i) && !!t2.match(n);
  }, "t", 0, w, "D", 0, y], 256266);
}]);
