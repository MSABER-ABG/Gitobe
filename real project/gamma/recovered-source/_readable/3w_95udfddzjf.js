;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9c307440-30a6-1fd5-bfc9-447eb100dd42");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 633219, (e, i, t) => {
  var s = e.r(165621), n = e.r(517217);
  i.exports = function(e2, i2) {
    return s(e2, i2, function(i3, t2) {
      return n(e2, t2);
    });
  };
}, 165621, (e, i, t) => {
  var s = e.r(928267), n = e.r(527460), r = e.r(478969);
  i.exports = function(e2, i2, t2) {
    for (var a = -1, l = i2.length, o = {}; ++a < l; ) {
      var c = i2[a], d = s(e2, c);
      t2(d, c) && n(o, r(c, e2), d);
    }
    return o;
  };
}, 648043, (e, i, t) => {
  var s = e.r(951660), n = e.r(199491), r = e.r(535886);
  i.exports = function(e2) {
    return r(n(e2, void 0, s), e2 + "");
  };
}, 408040, (e, i, t) => {
  var s = e.r(633219);
  i.exports = e.r(648043)(function(e2, i2) {
    return null == e2 ? {} : s(e2, i2);
  });
}, 885743, (e) => {
  "use strict";
  var i = e.i(852439);
  e.s(["f", () => i.a]);
}, 208969, (e) => {
  "use strict";
  var i = e.i(139286);
  e.s(["f", () => i.U]);
}, 955501, (e) => {
  "use strict";
  e.s(["R", 0, (e2) => e2.store.ui.cta, "E", 0, (e2) => e2.store.ui.form]);
}, 522003, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(358280);
  let s = [{ key: "content_quality", category: "content", label: (0, i.jsx)(t.O, { id: "geq9gH" }) }, { key: "missing_content", category: "content", label: (0, i.jsx)(t.O, { id: "n4zPFX" }) }, { key: "wrong_language", category: "content", label: (0, i.jsx)(t.O, { id: "R2Ly6h" }) }, { key: "amount_of_text", category: "content", label: (0, i.jsx)(t.O, { id: "pi-Tez" }) }, { key: "inaccurate_content", category: "content", label: (0, i.jsx)(t.O, { id: "Qk-SyG" }) }, { key: "image_quality", category: "image", label: (0, i.jsx)(t.O, { id: "ESjmDR" }) }, { key: "number_of_images", category: "image", label: (0, i.jsx)(t.O, { id: "x6yr_9" }) }, { key: "layouts_and_templates", category: "layout", label: (0, i.jsx)(t.O, { id: "5yz5Kl" }) }, { key: "theme_styling", category: "layout", label: (0, i.jsx)(t.O, { id: "nTZNkL" }) }], n = { key: "other", category: "other", label: (0, i.jsx)(t.O, { id: "_IX_7x" }) }, r = [{ key: "missing_content", category: "content", label: (0, i.jsx)(t.O, { id: "n4zPFX" }) }, { key: "inaccurate_content", category: "content", label: (0, i.jsx)(t.O, { id: "04mUQ2" }) }, { key: "missing_images", category: "image", label: (0, i.jsx)(t.O, { id: "CLDdsj" }) }, { key: "image_quality", category: "image", label: (0, i.jsx)(t.O, { id: "ESjmDR" }) }, { key: "wrong-layout", category: "layout", label: (0, i.jsx)(t.O, { id: "x2M7iY" }) }, { key: "colors-fonts", category: "layout", label: (0, i.jsx)(t.O, { id: "nTZNkL" }) }, { key: "animations", category: "animations", label: (0, i.jsx)(t.O, { id: "HgWdP3" }) }, { key: "import_speed", category: "performance", label: (0, i.jsx)(t.O, { id: "YJPN3F" }) }, { key: "too-similar", category: "layout", label: (0, i.jsx)(t.O, { id: "R5upbf" }) }];
  e.s(["b", 0, s, "n", 0, r, "I", 0, n]);
}, 835971, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(746706), s = e.i(428683), n = e.i(969641), r = e.i(676828), a = e.i(555145), l = e.i(344233), o = e.i(864860), c = e.i(918228), d = e.i(887527), f = e.i(892194), u = e.i(541075), m = e.i(358280), p = e.i(408122), x = e.i(744720);
  e.s(["f", 0, ({ stepIndex: e2, totalSteps: h, onNext: g, onPrev: j, onDismiss: b, header: v, children: y, video: w }) => {
    let k = e2 >= h - 1, _ = (0, f.W)("gray.500", "gray.400"), O = (0, x.f)({ direction: "backward" }), S = (0, x.f)({ direction: "forward" });
    return (0, i.jsxs)(s.f, { p: 4, position: "relative", children: [(0, i.jsx)(l.f, { size: "xs", variant: "ghost", "aria-label": p.X._({ id: "1QfxQT" }), icon: (0, i.jsx)(t.f, { boxSize: 2 }), onClick: b, position: "absolute", top: 2, insetEnd: 2 }), (0, i.jsxs)(c.f, { spacing: 2, children: [(0, i.jsx)(d.f, { fontSize: "sm", color: _, children: (0, i.jsxs)("bdi", { children: [e2 + 1, " / ", h] }) }), w && (0, i.jsx)(s.f, { borderRadius: "lg", overflow: "hidden", w: "260px", h: "120px", children: (0, i.jsxs)("video", { autoPlay: true, loop: true, muted: true, playsInline: true, style: { width: "100%", height: "100%", objectFit: "cover" }, children: [(0, i.jsx)("source", { src: w.webm, type: "video/webm" }), (0, i.jsx)("source", { src: w.mp4, type: "video/mp4" })] }) }), (0, i.jsx)(r.f, { size: "md", fontWeight: "bold", children: v }), y, (0, i.jsxs)(a.f, { justify: "space-between", spacing: 2, children: [e2 > 0 && (0, i.jsx)(l.f, { size: "sm", variant: "plain", "aria-label": p.X._({ id: "iH8pgl" }), icon: (0, i.jsx)(u.f, { icon: O }), onClick: j }), (0, i.jsx)(o.f, {}), !k && (0, i.jsx)(l.f, { size: "sm", variant: "solid", "aria-label": p.X._({ id: "hXzOVo" }), icon: (0, i.jsx)(u.f, { icon: S }), onClick: g }), k && (0, i.jsx)(n.f, { size: "sm", variant: "solid", onClick: g, children: (0, i.jsx)(m.O, { id: "FPsvA8" }) })] })] })] });
  }]);
}, 916171, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(306841), n = e.i(470020), r = e.i(882255), a = e.i(935020);
  e.i(828525);
  var l = e.i(876533), o = e.i(113335), c = e.i(191788), d = e.i(530824), f = e.i(823995), u = e.i(434057);
  e.s(["f", 0, ({ steps: e2, isDark: m, onComplete: p, onDismiss: x, placement: h }) => {
    let [g, j] = (0, c.useState)(0), b = (0, f.f)(m), v = e2[g], { rectAttrs: y } = (0, d.f)({ selector: v?.selector, extraSelectors: v?.spotlightSelectors }), w = (0, c.useCallback)(() => {
      g >= e2.length - 1 ? p() : j((e3) => e3 + 1);
    }, [g, e2.length, p]), k = (0, c.useCallback)(() => {
      j((e3) => Math.max(0, e3 - 1));
    }, []);
    if (!v || !y) return null;
    let _ = v.component, O = { stepIndex: g, totalSteps: e2.length, onNext: w, onPrev: k, onDismiss: x };
    return (0, i.jsxs)(l.f, { isDark: m, children: [(0, i.jsx)(a.f, { children: (0, i.jsxs)(s.f, { strategy: "fixed", isOpen: !!y, closeOnBlur: false, placement: v.placement ?? h ?? "end-start", isLazy: true, lazyBehavior: "unmount", gutter: 8, modifiers: [{ name: "detectOverflow", phase: "beforeWrite", requiresIfExists: ["offset"], enabled: true, fn: ({ state: e3 }) => {
      let i2 = (0, o.f)(e3, { boundary: "clippingParents" });
      return (i2.top > 0 || i2.bottom > 0 || i2.left > 0 || i2.right > 0) && (e3.placement = e3.placement.includes("start") ? e3.placement.replace("start", "end") : e3.placement.replace("end", "start")), e3;
    } }], children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(t.f, { position: "absolute", pointerEvents: "none", top: `${y.top}px`, left: `${y.left}px`, width: `${y.width}px`, height: `${y.height}px` }) }), (0, i.jsx)(a.f, { children: (0, i.jsx)(r.f, { w: "309px", ...b, children: (0, i.jsx)(_, { ...O }) }) })] }) }), !v.hideHighlight && (0, i.jsx)(u.f, { selector: v.selector, rectAttrs: y, onClickTargetElement: w })] });
  }]);
}, 530824, 823995, 434057, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(84723);
  let s = (e2) => e2.width > 0 && e2.height > 0 && e2.top >= 0 && e2.left >= 0 && e2.bottom <= window.innerHeight && e2.right <= window.innerWidth, n = (e2) => ({ top: e2.top, bottom: e2.bottom, left: e2.left, right: e2.right, width: e2.width, height: e2.height });
  e.s(["f", 0, ({ selector: e2, extraSelectors: r2 }) => {
    let [a2, l2] = (0, i.useState)(null), o2 = e2 ? document.querySelector(e2) : null, c2 = r2?.join(", "), d = (0, i.useCallback)(() => {
      e2 && o2 ? (o2.scrollIntoView({ behavior: "auto", block: "center" }), l2(((e3, i2) => {
        if (0 === i2.length) return e3;
        let t2 = [e3, ...i2], s2 = Math.max(Math.min(...t2.map((e4) => e4.left)) - 2, 6), n2 = Math.max(Math.min(...t2.map((e4) => e4.top)) - 2, 6), r3 = Math.min(Math.max(...t2.map((e4) => e4.right)) + 2, window.innerWidth - 6), a3 = Math.min(Math.max(...t2.map((e4) => e4.bottom)) + 2, window.innerHeight - 6);
        return { left: s2, top: n2, right: r3, bottom: a3, width: r3 - s2, height: a3 - n2 };
      })(n(o2.getBoundingClientRect()), c2 ? Array.from(document.querySelectorAll(c2)).filter((e3) => e3 !== o2).map((e3) => n(e3.getBoundingClientRect())).filter(s) : []))) : l2(null);
    }, [e2, o2, c2]), f = (0, t.m)(d, 500);
    return (0, i.useEffect)(() => (d(), window.addEventListener("resize", f), window.addEventListener("scroll", f), () => {
      window.removeEventListener("resize", f), window.removeEventListener("scroll", f);
    }), [f, d]), { rectAttrs: a2 };
  }], 530824), e.s(["f", 0, (e2) => ({ backgroundColor: e2 ? "elevation.3" : "white", borderColor: e2 ? "gray.600" : "gray.200", color: e2 ? "white" : "gray.700" })], 823995);
  var r = e.i(391398), a = e.i(428683), l = e.i(935020), o = e.i(707065), c = e.i(546257);
  e.s(["f", 0, ({ selector: e2, onClickTargetElement: t2, rectAttrs: s2, lockScroll: n2 = false }) => {
    let d = (0, i.useCallback)((i2) => {
      let t3 = e2 && document.querySelector(e2);
      t3 && t3?.parentElement && (i2 ? t3.parentElement.style.opacity = "1" : t3.parentElement.style.opacity = "unset");
    }, [e2]);
    (0, i.useEffect)(() => {
      let i2 = () => {
        t2?.(), d(false);
      }, s3 = e2 && document.querySelector(e2);
      return s3 && s3.addEventListener("mousedown", i2), () => {
        s3 && s3.removeEventListener("mousedown", i2);
      };
    }, [d, t2, e2]), (0, i.useEffect)(() => (d(true), () => {
      d(false);
    }), [d]);
    let f = (0, i.useMemo)(() => (0, c.f)(), []);
    return (0, r.jsxs)(l.f, { children: [n2 && (0, r.jsx)(o.B, { styles: { ".doc-root": { overflowY: "hidden !important", paddingInlineEnd: `${f}px !important` } } }), (0, r.jsxs)("svg", { className: "overlay-svg", width: "100%", height: "100%", preserveAspectRatio: "none", children: [(0, r.jsxs)("defs", { children: [s2 && (0, r.jsxs)("mask", { id: "mask", children: [(0, r.jsx)("rect", { width: "100%", height: "100%", fill: "white", rx: 3, ry: 3 }), (0, r.jsx)("rect", { x: s2.left, y: s2.top, width: s2.width, height: s2.height, fill: "black", rx: 3, ry: 3 })] }), (0, r.jsxs)("linearGradient", { id: "gradient", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [(0, r.jsx)("stop", { offset: "0%", stopColor: "#f79533" }), (0, r.jsx)("stop", { offset: "20%", stopColor: "#f37055" }), (0, r.jsx)("stop", { offset: "40%", stopColor: "#ef4e7b" }), (0, r.jsx)("stop", { offset: "60%", stopColor: "#a166ab" }), (0, r.jsx)("stop", { offset: "80%", stopColor: "#5073b8" }), (0, r.jsx)("stop", { offset: "100%", stopColor: "#1098ad" }), (0, r.jsx)("animateTransform", { attributeName: "gradientTransform", type: "rotate", from: "0", to: "1000", dur: "3s", repeatCount: "indefinite" })] })] }), (0, r.jsx)("rect", { width: "100%", height: "100%", fill: "black", opacity: "0.5", mask: "url(#mask)", id: "mask-overlay" }), s2 && (0, r.jsx)("rect", { x: s2.left - 4, y: s2.top - 4, width: s2.width + 8, height: s2.height + 8, rx: 3, ry: 3, fill: "none", stroke: "url(#gradient)", strokeWidth: "3" })] }), (0, r.jsx)(a.f, { className: "overlay-clickable", children: s2 && (0, r.jsx)(a.f, { className: "cutout-area", position: "absolute", top: s2.top, left: s2.left, width: `${s2.width}px`, height: `${s2.height}px`, borderRadius: 3 }) })] });
  }], 434057);
}, 958964, (e) => {
  "use strict";
  var i = e.i(158417);
  let t = /* @__PURE__ */ new Set(), s = false;
  function n(e2) {
    let i2 = e2.data;
    if (i2 && "object" == typeof i2) for (let s2 of t) s2.frame.contentWindow === e2.source && s2.matches(i2) && s2.finish(i2);
  }
  function r(e2, i2) {
    e2.contentWindow?.postMessage(i2, "*");
  }
  function a(e2, i2, l2, { timeoutMs: o2, resend: c2 }) {
    return s || (window.addEventListener("message", n), s = true), new Promise((s2) => {
      let n2, a2 = { frame: e2, matches: l2, finish: (e3) => {
        t.delete(a2), clearInterval(n2), clearTimeout(d2), s2(e3);
      } };
      t.add(a2);
      let d2 = setTimeout(() => a2.finish(null), o2);
      r(e2, i2), c2 && (n2 = setInterval(() => {
        e2.isConnected ? r(e2, i2) : a2.finish(null);
      }, 250));
    });
  }
  let l = 1;
  async function o(e2, t2) {
    let s2 = await a(e2, { type: i.PB }, (e3) => e3.type === i.PB, { timeoutMs: t2, resend: true });
    return s2 ? { settle: Number(s2.settle) || 0, declared: true === s2.declared, loops: true === s2.loops, frameLoop: true === s2.frameLoop, loading: true === s2.loading, t: Number(s2.t) || 0 } : null;
  }
  async function c(e2, t2, s2) {
    let n2 = l++;
    return null !== await a(e2, { type: i.pM, cmd: "seek", t: t2, id: n2 }, (e3) => e3.type === i.Uf && e3.id === n2, { timeoutMs: s2, resend: true });
  }
  function d(e2, t2) {
    r(e2, { type: i.pM, cmd: "play", t: t2 });
  }
  async function f(e2, i2) {
    await o(e2, i2) && d(e2);
  }
  async function u(e2, t2) {
    let s2 = Date.now() + t2;
    if (!await o(e2, t2)) return null;
    let n2 = l++, r2 = await a(e2, { type: i._q, id: n2 }, (e3) => e3.type === i.QN && e3.id === n2, { timeoutMs: Math.max(0, s2 - Date.now()), resend: false }), c2 = r2?.dataUrl;
    return "string" == typeof c2 && c2.startsWith(m) ? c2 : null;
  }
  let m = "data:image/png;base64,";
  e.s(["Z", 0, function(e2) {
    r(e2, { type: i.pM, cmd: "pause" });
  }, "g", 0, d, "T", 0, f, "a", 0, o, "p", 0, u, "h", 0, c]);
}, 161949, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(189280), s = e.i(811818), n = e.i(113959), r = e.i(98926), a = e.i(632854), l = e.i(628775), o = e.i(250026), c = e.i(97046), d = e.i(524669), f = e.i(369547);
  function u(e10) {
    false !== globalThis.__DEV__ && (0, o.f)(e10, "canonizeResults", "useFragment");
    var i2 = (0, r.f)(e10.client), n2 = i2.cache, c2 = e10.from, u2 = (0, t.z)(e10, ["from"]), p2 = s.useMemo(function() {
      return "string" == typeof c2 ? c2 : null === c2 ? null : n2.identify(c2);
    }, [n2, c2]), x2 = (0, l.f)(function() {
      return (0, t.u)((0, t.u)({}, u2), { from: p2 });
    }, [u2, p2]), h2 = s.useMemo(function() {
      var e11 = x2.fragment, s2 = x2.fragmentName, n3 = x2.from, r2 = x2.optimistic, a2 = void 0 === r2 || r2;
      if (null === n3) return { result: m({ result: {}, complete: false }) };
      var l2 = i2.cache, o2 = (0, f.K)("canonizeResults", function() {
        return l2.diff((0, t.u)((0, t.u)({}, x2), { returnPartialData: true, id: n3, query: l2.getFragmentDoc(e11, s2), optimistic: a2 }));
      });
      return { result: m((0, t.u)((0, t.u)({}, o2), { result: i2.queryManager.maskFragment({ fragment: e11, fragmentName: s2, data: o2.result }) })) };
    }, [i2, x2]), g2 = s.useCallback(function() {
      return h2.result;
    }, [h2]);
    return (0, a.f)(s.useCallback(function(e11) {
      var t2 = 0, s2 = (0, f.K)("canonizeResults", function() {
        return null === x2.from ? null : i2.watchFragment(x2).subscribe({ next: function(i3) {
          (0, d.U)(i3, h2.result) || (h2.result = i3, clearTimeout(t2), t2 = setTimeout(e11));
        } });
      });
      return function() {
        null == s2 || s2.unsubscribe(), clearTimeout(t2);
      };
    }, [i2, x2, h2]), g2, g2);
  }
  function m(e10) {
    var i2 = { data: e10.result, complete: !!e10.complete };
    return e10.missing && (i2.missing = (0, n.S)(e10.missing.map(function(e11) {
      return e11.missing;
    }))), i2;
  }
  var p = e.i(613616);
  e.i(828525);
  var x = e.i(876533), h = e.i(209971), g = e.i(191788), j = e.i(727961), b = e.i(606004), v = e.i(736386), y = e.i(465836), w = e.i(283591), k = e.i(595756), _ = e.i(408122);
  let O = (0, g.createContext)(() => {
  }), S = ({ children: e10, subtitle: t2, setMobileSharePanelState: s2, backButton: n2 = true, onBack: r2 }) => {
    let a2 = (0, g.useContext)(O);
    return (0, i.jsx)(h.U, { title: e10, subtitle: t2, onClose: a2, closeLabel: _.X._({ id: "0sT3bd" }), onBack: n2 ? r2 ?? (() => s2("main")) : void 0, backLabel: _.X._({ id: "fyVt-F" }) });
  };
  var C = e.i(743373), M = e.i(428683), L = e.i(969641), A = e.i(555145), I = e.i(918228), T = e.i(887527), P = e.i(358280);
  e.i(185340);
  var E = e.i(103104), F = e.i(921220), R = e.i(718899);
  let N = ({ contentType: e10, request: t2, currentPermission: s2, isDisabled: n2 }) => {
    let { options: r2, descriptions: a2, disabledOptions: l2, permission: o2, setPermission: c2, approve: d2, deny: f2, isApproving: u2, isDenying: m2, isBusy: p2, requestedLevel: x2 } = (0, F.h)(t2, s2, n2, e10);
    return (0, i.jsxs)(I.f, { spacing: 3, "data-testid": `access-request-${t2.user.email}`, children: [(0, i.jsxs)(A.f, { spacing: 3, align: "center", children: [(0, i.jsx)(C.E, { name: t2.user.displayName, src: t2.user.profileImageUrl, size: "sm" }), (0, i.jsxs)(I.f, { spacing: 0, flex: 1, minW: 0, children: [(0, i.jsx)(T.f, { fontSize: "sm", fontWeight: "600", noOfLines: 1, children: t2.user.displayName }), t2.user.email && (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, children: t2.user.email }), (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, children: _.X._({ id: "OrfDgb", values: { requestedLevel: x2 } }) })] }), (0, i.jsx)(R.y, { isDisabled: p2, options: r2, disabledOptions: l2, descriptions: a2, selected: o2, onClick: (e11) => c2(e11) })] }), (0, i.jsxs)(A.f, { spacing: 2, children: [(0, i.jsx)(L.f, { flex: 1, size: "sm", variant: "ghost", isDisabled: p2, isLoading: m2, onClick: f2, "data-testid": "deny-access-request", children: (0, i.jsx)(P.O, { id: "cFCKYZ" }) }), (0, i.jsx)(L.f, { flex: 1, size: "sm", variant: "solid", isDisabled: p2, isLoading: u2, onClick: d2, "data-testid": "approve-access-request", children: (0, i.jsx)(P.O, { id: "Z7ZXbT" }) })] })] });
  }, z = ({ file: e10, setMobileSharePanelState: t2 }) => {
    let { pendingRequests: s2, hasMore: n2, isLoadingMore: r2, loadMore: a2 } = (0, F.F)(e10.id), { isInOfflineMode: l2 } = (0, b.f)(), o2 = new Map(e10.collaborators.map((e11) => [e11.user.id, e11.permission]));
    return (0, i.jsxs)(p.f, { direction: "column", minH: 0, w: "100%", "data-testid": "mobile-access-requests-screen", children: [(0, i.jsx)(S, { setMobileSharePanelState: t2, children: (0, i.jsx)(P.O, { id: "ekMaJX" }) }), (0, i.jsx)(M.f, { px: 5, pt: 2, pb: 6, overflowY: "auto", flex: 1, minH: 0, children: 0 === s2.length ? (0, i.jsx)(T.f, { fontSize: "sm", color: "gray.500", textAlign: "center", children: (0, i.jsx)(P.O, { id: "oRpknY", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) }) : (0, i.jsxs)(I.f, { spacing: 5, children: [s2.map((t3) => (0, i.jsx)(N, { contentType: e10.contentType, request: t3, currentPermission: o2.get(t3.user.id), isDisabled: l2 }, t3.id)), n2 && (0, i.jsx)(L.f, { size: "sm", variant: "ghost", alignSelf: "center", isLoading: r2, isDisabled: l2, onClick: a2, "data-testid": "load-more-access-requests", children: (0, i.jsx)(P.O, { id: "pPO7HZ" }) })] }) })] });
  };
  var X = e.i(661e3), G = e.i(762368), W = e.i(367792);
  e.i(144786);
  var D = e.i(849187);
  e.i(734710);
  var U = e.i(78387), H = e.i(592190), V = e.i(820555), q = e.i(210406), B = e.i(716004), K = e.i(725178), $ = e.i(50219), J = e.i(341277), Z = e.i(852888), Q = e.i(406112), Y = e.i(524473), ee = e.i(976154), ei = e.i(25869), et = e.i(576897), es = e.i(35418);
  let en = ({ doc: e10, exportMode: t2, cardRangesInput: s2 }) => {
    let { isOpen: n2, onOpen: r2, onClose: a2 } = (0, Q.f)({ id: "linkedin-post-modal" }), { data: l2 } = (0, j.i2)(), o2 = l2?.userIntegrations?.integrations;
    (0, g.useEffect)(() => new BroadcastChannel("social_post").addEventListener("message", (e11) => {
      "true" === e11.data.success && "linkedin" === e11.data.platform && r2();
    }), [r2]);
    let c2 = (0, g.useCallback)(() => o2?.includes(ee.FY.Linkedin) ? r2() : (0, ei.Z)({ url: (0, et.O)({ additionalScopes: et.G }), title: _.X._({ id: "Abf1Uw" }), w: 800, h: 600 }), [o2, r2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(K.f, { onClick: c2, formatLabel: "LinkedIn", icon: J.f.linkedin.icon, rightIcon: Y.MU, accentColor: J.f.linkedin.accentColor, customLabel: _.X._({ id: "x7i6H-" }), exportInProgress: false }), n2 && (0, i.jsx)(es.U, { isSocialPostModalOpen: n2, onSocialPostModalClose: a2, socialPlatform: "linkedin", cardRangesInput: "all" === t2 ? "" : s2, doc: e10 })] });
  };
  var er = e.i(770194), ea = e.i(882167);
  let el = ({ doc: e10, fileWorkspace: t2, editor: s2, setMobileSharePanelState: n2 }) => {
    let r2 = (0, D.S)("googleSlidesExport"), a2 = (0, V.Q)(), l2 = (0, ea.f)(s2), [o2, c2] = (0, q.S)(), { product: d2, openUpsellModal: f2 } = (0, v.l)();
    return (0, i.jsx)(G.u, { clientId: W.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID, children: (0, i.jsxs)(p.f, { direction: "column", minH: 0, children: [(0, i.jsx)(S, { setMobileSharePanelState: n2, children: (0, i.jsx)(P.O, { id: "GS-Mus" }) }), (0, i.jsxs)(I.f, { alignItems: "center", overflowY: "auto", flex: 1, minH: 0, px: 5, pt: 2, pb: 6, children: [l2 && (0, i.jsx)($.f, { variant: "allCards" }), (0, i.jsxs)(I.f, { direction: "column", spacing: 6, width: "100%", children: [(0, i.jsx)(eo, { format: "pdf", label: "PDF", icon: J.f.pdf.icon, accentColor: J.f.pdf.accentColor, doc: e10, fileWorkspace: t2, editor: s2, cardRanges: void 0 }), (0, i.jsxs)(I.f, { spacing: 2, children: [(0, i.jsx)(eo, { format: "pptx", label: "PowerPoint", icon: J.f.pptx.icon, accentColor: J.f.pptx.accentColor, doc: e10, fileWorkspace: t2, editor: s2, cardRanges: void 0, pptxNativeCharts: o2, isDisabled: l2 }), (0, i.jsx)(q.u, { checked: o2, onChange: c2 })] }), r2 && !a2 && (0, i.jsx)(eo, { format: "google_slides", label: "Google Slides", icon: J.f.google_slides.icon, accentColor: J.f.google_slides.accentColor, doc: e10, fileWorkspace: t2, editor: s2, cardRanges: void 0, customLabel: _.X._({ id: "wj3Fyq" }), customInProgressMessage: _.X._({ id: "9ZkGtt" }), badge: void 0, isDisabled: l2 }), (0, i.jsx)(eo, { format: "image", label: "PNG", icon: J.f.png.icon, accentColor: J.f.png.accentColor, doc: e10, fileWorkspace: t2, editor: s2, cardRanges: void 0, customLabel: _.X._({ id: "wAyz08" }), customInProgressMessage: _.X._({ id: "RSRVl9" }) }), !a2 && (0, i.jsx)(en, { exportMode: "all", cardRangesInput: "", doc: e10 })] }), !d2 && (0, i.jsx)(L.f, { width: "fit-content", mt: 6, fontSize: "sm", variant: "ghost", display: "flex", leftIcon: (0, i.jsx)(X.f, { w: 4 }), onClick: () => f2({ segmentEvent: U.o.GAMMA_PRO_UPSELL_SHARE_SETTINGS_REMOVE_WATERMARK, upsellLocation: "shareSettingsRemoveWatermark", targetFeature: "hide_gamma_badge" }), children: (0, i.jsx)(P.O, { id: "vo61Ld", values: { GAMMA_PROPER_NOUN: E.Wk } }) })] })] }) });
  }, eo = ({ format: e10, doc: t2, fileWorkspace: s2, editor: n2, icon: r2, accentColor: a2, label: l2, badge: o2, customLabel: c2, customInProgressMessage: d2, cardRanges: f2, pptxNativeCharts: u2, isDisabled: m2, debuggingForceInProgress: p2 = false }) => {
    let x2 = (0, D.S)("googleSlidesExport"), { isEligibleForBadgeUpsell: h2, isUpsellOpen: j2, onUpsellClose: b2, handleExportAttempt: v2 } = (0, Z.f)({ format: e10, fileWorkspace: s2 }), { interceptFileExport: y2 } = (0, er.f)({ doc: t2, source: "share_panel", editor: n2, cardRanges: f2 }), { handleExport: w2, exportInProgress: k2 } = (0, H.z)({ doc: t2, source: "share_panel", editor: n2, format: e10, formatLabel: l2, cardRanges: f2, pptxNativeCharts: u2, ...x2 ? { interceptFileExport: y2 } : {} }), _2 = (0, g.useCallback)(() => {
      w2(), v2();
    }, [w2, v2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(K.f, { onClick: _2, icon: r2, formatLabel: l2, accentColor: a2, exportInProgress: k2 || p2, exportInProgressNote: "", badge: o2, customLabel: c2, customInProgressMessage: d2, isDisabled: m2 }), h2 && (0, i.jsx)(B.f, { isOpen: j2, onClose: b2, formatLabel: l2 })] });
  };
  var ec = e.i(40317), ed = e.i(531768), ef = e.i(53158), eu = e.i(402818), em = e.i(344233), ep = e.i(864860), ex = e.i(847092), eh = e.i(892194), eg = e.i(620020), ej = e.i(541075), eb = e.i(78608), ev = e.i(325059), ey = e.i(555940), ew = e.i(989568), ek = e.i(933278), e_ = e.i(673707), eO = e.i(884467), eS = e.i(854097), eC = e.i(380408), eM = e.i(326384);
  e.i(615835);
  var eL = e.i(25747), eA = e.i(498682);
  let eI = async (e10, { nativeShareLinkAvailable: i2, copyLink: t2 }) => {
    let s2 = { ...e10, title: e10.title ?? void 0 };
    if ("function" != typeof navigator.share) return void (i2 ? (0, eA.M)({ type: "share_link", ...s2 }) : t2());
    try {
      await navigator.share(s2);
    } catch (e11) {
      if (e11 instanceof DOMException && "AbortError" === e11.name) return;
      throw e11;
    }
  };
  var eT = e.i(180939), eP = e.i(994633);
  let eE = (e10) => {
    let i2 = (0, eT.E)(e10), t2 = (0, eP.X)(), s2 = false === i2 && !t2, n2 = s2 && (0, eS.J)(e10);
    return { isWorkspaceSharingDisabledForUser: s2, hasPreexistingWorkspaceAccess: n2 };
  }, eF = { [ee.LF.View]: eM.r.PASSWORD_VIEW, [ee.LF.Comment]: eM.r.PASSWORD_COMMENT, [ee.LF.Edit]: eM.r.PASSWORD_EDIT }, eR = ({ icon: e10, text: t2, ariaLabel: s2, onClick: n2 }) => {
    let r2 = (0, w.N)();
    return (0, i.jsxs)(I.f, { direction: "column", alignItems: "center", spacing: 2, onClick: n2, w: 24, overflow: "hidden", whiteSpace: "nowrap", children: [(0, i.jsx)(em.f, { colorScheme: "gray", borderRadius: "full", "aria-label": s2, textAlign: "center", variant: "plain", size: "lg", children: (0, i.jsx)(ej.f, { icon: e10 }) }), (0, i.jsx)(T.f, { fontSize: "sm", color: r2 ? "white" : "blue.950", fontWeight: "semibold", align: "center", textOverflow: "ellipsis", maxW: "100%", overflow: "hidden", whiteSpace: "normal", noOfLines: 2, children: t2 })] });
  }, eN = ({ icon: e10, onClick: t2, text: s2, rightText: n2, subtitle: r2, isDisabled: a2 = false }) => {
    let l2 = (0, ev.i)();
    return (0, i.jsx)(p.f, { as: L.f, disabled: a2, onClick: a2 ? void 0 : t2, width: "100%", variant: "unstyled", fontWeight: "", opacity: a2 ? 0.5 : 1, cursor: a2 ? "default" : "pointer", h: "fit-content", children: (0, i.jsxs)(A.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsx)(ef.f, { color: "gray.700", textAlign: "center", bg: "gray.200", size: 10, opacity: a2 ? 0.5 : 1, children: (0, i.jsx)(ej.f, { icon: e10 }) }), (0, i.jsxs)(I.f, { spacing: 0, w: "100%", minW: 0, children: [(0, i.jsxs)(A.f, { w: "100%", minW: 0, children: [(0, i.jsx)(T.f, { noOfLines: 1, minW: 0, textAlign: "start", children: s2 }), (0, i.jsx)(ep.f, {}), (0, i.jsxs)(A.f, { spacing: 3, flexShrink: 0, children: [(0, i.jsx)(T.f, { children: n2 }), !a2 && (0, i.jsx)(ej.f, { icon: l2 ? Y.i4 : Y.Vl })] })] }), r2 && (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", fontWeight: "normal", whiteSpace: "pre-wrap", textAlign: "start", maxW: "100%", children: r2 })] })] }) });
  }, ez = ({ doc: e10, file: t2, setMobileSharePanelState: s2 }) => {
    let n2 = (0, g.useRef)(false), { user: r2 } = (0, eL.G)(), a2 = (0, eg.f)(), { canOpenSharePanel: l2, canManageFile: o2 } = (0, y.f)(t2), c2 = (0, ek.T)(t2), { pendingRequests: d2, hasMore: f2 } = (0, F.F)(t2.id, { skip: !o2 }), u2 = (0, eM.z)(t2, r2), m2 = u2 ? (0, eM.W)()[u2] : null;
    t2.workspace?.id || n2.current || (console.error("[MobileSharePanel] Doc unexpectedly doesnt have a workspaceId", { docId: e10.id, organization: t2.workspace }), n2.current = true);
    let x2 = (0, eS.l)(t2), h2 = (0, g.useMemo)(() => (0, et.E)({ docTitle: e10?.title, docId: e10?.id, token: x2?.token, absolute: true }), [e10, x2?.token]), { onCopy: j2 } = (0, ex.f)(h2), v2 = (0, eS.I)(t2), w2 = "link-copied-toast", k2 = (0, g.useCallback)(() => {
      j2(), a2.isActive(w2) || a2({ id: w2, title: (0, i.jsx)(P.O, { id: "pQjjYo" }), description: v2 ? void 0 : (0, i.jsx)(P.O, { id: "PvXzsX" }), status: "success", duration: 5e3, position: "top" }), (0, ew._)({ docId: e10.id, source: "sharePanel", type: "tokenUrl" });
    }, [e10.id, v2, j2, a2]), O2 = (0, ey.V)(), C2 = (0, g.useCallback)(async () => {
      let i2 = { title: e10.title, text: "Shared via Gamma", url: h2 };
      await eI(i2, { nativeShareLinkAvailable: O2, copyLink: k2 });
    }, [e10.title, O2, k2, h2]), { isPreexisting: N2, isAccessLinkDisabledByWorkspace: z2, isAccessLinkHidden: X2 } = (0, eC.f)(t2), { isInOfflineMode: G2 } = (0, b.f)(), W2 = (0, eO.U)(t2).effective ?? R._.NoAccess, { isWorkspaceSharingDisabledForUser: D2, hasPreexistingWorkspaceAccess: U2 } = eE(t2), H2 = t2.workspace?.name, V2 = x2?.permission ? x2?.permission : R._.NoAccess, q2 = t2.contentType !== ee.xF.Html, B2 = (0, eh.W)("gray.600", "gray.400"), K2 = ((e11, t3) => {
      if (e11) return (0, eM.W)()[e11].title();
      switch (t3) {
        case ee.LF.Edit:
          return (0, i.jsx)(P.O, { id: "kYl3GL" });
        case ee.LF.Comment:
          return (0, i.jsx)(P.O, { id: "VkEk0E" });
        case ee.LF.View:
          return (0, i.jsx)(P.O, { id: "4yEe3w" });
        default:
          return (0, i.jsx)(P.O, { id: "PvXzsX" });
      }
    })((0, eS.R)(t2) ? eF[V2] : void 0, V2);
    return null === m2 ? (console.error("[SharePanel] Unknown VisibilityValue for doc", e10), null) : (0, i.jsxs)(p.f, { w: "100%", direction: "column", minH: 0, children: [(0, i.jsx)(S, { setMobileSharePanelState: s2, backButton: false, children: (0, i.jsx)(P.O, { id: "Z8lGw6" }) }), (0, i.jsxs)(I.f, { overflowY: "auto", spacing: 5, px: 5, pt: 2, pb: l2 ? 5 : 6, flex: 1, minH: 0, children: [(o2 || q2) && (0, i.jsxs)(A.f, { spacing: 2, justify: "center", alignItems: "start", children: [o2 && (0, i.jsx)(eR, { onClick: () => s2("invite"), text: (0, i.jsx)(P.O, { id: "wEi1R1" }), ariaLabel: _.X._({ id: "MFKlMB" }), icon: Y.b }), q2 && (0, i.jsx)(eR, { onClick: () => s2("export"), text: (0, i.jsx)(P.O, { id: "WwCRK2" }), ariaLabel: _.X._({ id: "GS-Mus" }), icon: Y.P2 })] }), l2 && (0, i.jsxs)(I.f, { spacing: 4, w: "100%", children: [(0, i.jsx)(eb.f, { children: (0, i.jsx)(P.O, { id: "xXYV-r" }) }), N2 && o2 && (0, i.jsx)(M.f, { children: (0, i.jsxs)(ec.f, { status: "warning", borderRadius: "md", children: [(0, i.jsx)(ed.f, { w: "1.1em", h: "1.1em" }), (0, i.jsx)(T.f, { fontSize: "xs", children: (0, i.jsx)(P.O, { id: "AbHwyG", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: E.H0 } }) })] }) }), !X2 && (0, i.jsx)(eN, { icon: Y.dl, onClick: () => s2("manage-access"), rightText: R.b[V2].title(), text: (0, i.jsx)(P.O, { id: "qZu20V" }), subtitle: z2 ? (0, i.jsx)(P.O, { id: "UeF2qe" }) : void 0, isDisabled: !o2 || z2 }), (0, i.jsx)(eN, { icon: Y.a, onClick: () => s2("workspace-access"), rightText: R.b[W2].title(), text: (0, i.jsx)(P.O, { id: "gxHjEr" }), subtitle: D2 ? (0, i.jsx)(P.O, { id: "xQ4akB" }) : W2 !== R._.NoAccess ? H2 ? (0, i.jsx)(P.O, { id: "U1Ggla", values: { workspaceName: H2 } }) : (0, i.jsx)(P.O, { id: "X_l25Q" }) : void 0, isDisabled: !o2 || G2 || D2 && !U2 }), o2 ? d2.length > 0 && (0, i.jsx)(eN, { icon: Y.cF, onClick: () => s2("access-requests"), rightText: (0, F.J)({ count: d2.length, hasMore: f2 }), text: (0, i.jsx)(P.O, { id: "ekMaJX" }) }) : (0, i.jsx)(e_.s, { file: t2, currentPermission: c2, source: "sharePanel", fullWidth: true }), (0, i.jsx)(eN, { icon: Y._, onClick: () => s2("members"), text: o2 ? (0, i.jsx)(P.O, { id: "hB02vO" }) : (0, i.jsx)(P.O, { id: "PuK7a-" }) })] })] }), l2 && (0, i.jsxs)(I.f, { spacing: 3, pb: 6, flexShrink: 0, children: [(0, i.jsx)(eu.f, {}), (0, i.jsx)(T.f, { fontSize: "xs", color: B2, textAlign: "center", px: 5, children: K2 }), (0, i.jsxs)(A.f, { spacing: 2, px: 5, children: [(0, i.jsx)(L.f, { variant: "plain", size: "lg", onClick: k2, children: (0, i.jsx)(P.O, { id: "f5AkVM" }) }), (0, i.jsx)(L.f, { variant: "solid", size: "lg", flex: 1, leftIcon: (0, i.jsx)(ej.f, { icon: Y.Iw }), onClick: C2, children: (0, i.jsx)(P.O, { id: "HAJHel" }) })] })] })] });
  }, eX = ({ onRemoveAccess: e10, onBack: t2, subject: s2 = "user" }) => {
    let n2 = (0, eh.W)("gray.900", "gray.50"), r2 = (0, eh.W)("gray.600", "gray.200");
    return (0, i.jsxs)(I.f, { minH: 0, spacing: 0, children: [(0, i.jsx)(S, { setMobileSharePanelState: () => {
    }, onBack: t2, children: "group" === s2 ? (0, i.jsx)(P.O, { id: "iVGMl8" }) : (0, i.jsx)(P.O, { id: "3zSBeh" }) }), (0, i.jsxs)(I.f, { px: 5, pt: 2, pb: 4, spacing: 2, children: [(0, i.jsx)(T.f, { color: n2, fontSize: "md", fontWeight: "semibold", children: "group" === s2 ? (0, i.jsx)(P.O, { id: "dKjuMa" }) : (0, i.jsx)(P.O, { id: "QhdP_l" }) }), (0, i.jsx)(T.f, { color: r2, fontSize: "sm", children: "group" === s2 ? (0, i.jsx)(P.O, { id: "sBTW-m" }) : (0, i.jsx)(P.O, { id: "Hl3Hbm" }) })] }), (0, i.jsx)(M.f, { px: 5, pb: 6, children: (0, i.jsx)(L.f, { w: "100%", variant: "hazardous", onClick: e10, size: "lg", children: (0, i.jsx)(P.O, { id: "t_YqKh" }) }) })] });
  }, eG = ({ file: e10, inheritedPermission: t2, setMobileSharePanelState: s2, confirmCallback: n2, closeCallback: r2, onRemoveAccess: a2, initialAccessType: l2, passwordDialog: o2 = "hidden", passwordSubtitle: c2, showRemoveAccess: d2 = false, removeSubject: f2 = "user", headerTitle: u2, headerSubtitle: m2, warningMessage: x2, accessOptions: h2 }) => {
    let j2 = (0, eS.N)(e10?.contentType, t2), b2 = h2.map((e11) => {
      let i2 = j2.find((i3) => i3.permission === e11.accessType)?.reason;
      return i2 ? { ...e11, disabled: true, errorText: i2 } : e11;
    }), v2 = (0, eS.a)(e10?.contentType), [y2, w2] = (0, g.useState)(l2), k2 = (0, ev.i)(), _2 = b2.find((e11) => e11.accessType === y2)?.disabled, O2 = e10?.accessLinks?.[0], C2 = O2?.type === "password", [E2, F2] = (0, g.useState)(false);
    return E2 && a2 ? (0, i.jsx)(eX, { onRemoveAccess: a2, subject: f2, onBack: () => {
      F2(false);
    } }) : (0, i.jsxs)(p.f, { direction: "column", minH: 0, children: [(0, i.jsx)(S, { setMobileSharePanelState: s2, onBack: r2, subtitle: m2, children: u2 ?? (0, i.jsx)(P.O, { id: "zk0Twx" }) }), (0, i.jsxs)(I.f, { overflowY: "auto", py: 5, px: 5, spacing: 6, flex: 1, minH: 0, children: [x2 && (0, i.jsx)(M.f, { children: x2 }), (0, i.jsxs)(I.f, { spacing: 6, mx: 1, children: [b2.map((e11) => {
      let { disabled: t3, showLockIcon: s3, accessType: n3, errorText: r3 } = e11;
      return (0, i.jsxs)(A.f, { onClick: () => t3 ? null : w2(n3), children: [(0, i.jsx)(M.f, { w: 4, transform: "translate(-.25rem)", children: t3 && s3 ? (0, i.jsx)(ej.f, { icon: Y.yG, color: "var(--chakra-colors-gray-400)" }) : n3 === y2 ? (0, i.jsx)(ej.f, { icon: Y.Ld }) : "" }), (0, i.jsxs)(I.f, { w: "100%", spacing: 0, children: [(0, i.jsx)(T.f, { color: t3 ? "gray.400" : "", fontWeight: "semibold", children: v2[n3].title() }), (0, i.jsx)(T.f, { fontSize: "sm", color: t3 ? "gray.400" : "gray.500", fontWeight: "medium", children: v2[n3].description() }), r3 && (0, i.jsx)(T.f, { color: "red.500", fontSize: "sm", mb: -2, children: r3 })] })] }, n3);
    }), (0, i.jsx)(eu.f, {}), d2 && (0, i.jsxs)(A.f, { justifyContent: "space-between", alignItems: "center", onClick: () => F2(true), color: "red.500", w: "100%", children: [(0, i.jsx)(M.f, { w: 4, transform: "translate(-.25rem)", children: (0, i.jsx)(ej.f, { icon: Y.LT, size: "xs" }) }), (0, i.jsx)(T.f, { fontWeight: "semibold", children: "group" === f2 ? (0, i.jsx)(P.O, { id: "iVGMl8" }) : (0, i.jsx)(P.O, { id: "3zSBeh" }) }), (0, i.jsx)(ep.f, {})] }), ("visible" === o2 || "disabled" === o2) && (0, i.jsxs)(A.f, { justifyContent: "space-between", alignItems: "center", opacity: "disabled" === o2 ? 0.6 : 1, onClick: () => {
      "visible" === o2 && s2("password");
    }, children: [(0, i.jsx)(M.f, { w: 4, transform: "translate(-.25rem)", children: (0, i.jsx)(ej.f, { icon: Y.yG }) }), (0, i.jsxs)(I.f, { spacing: 0, children: [(0, i.jsx)(T.f, { fontSize: "md", fontWeight: "semibold", children: (0, i.jsx)(P.O, { id: "8ZsakT" }) }), (0, i.jsx)(T.f, { fontSize: "sm", color: "gray.500", children: c2 || (C2 ? (0, i.jsx)(P.O, { id: "GZ6qi2" }) : (0, i.jsx)(P.O, { id: "H6KqVd" })) })] }), (0, i.jsx)(ep.f, {}), "disabled" !== o2 && (0, i.jsx)(ej.f, { icon: k2 ? Y.i4 : Y.Vl })] })] })] }), (0, i.jsx)(M.f, { px: 5, pb: 6, flexShrink: 0, children: (0, i.jsx)(L.f, { w: "100%", variant: "solid", onClick: () => _2 ? null : n2(y2), isDisabled: _2, size: "lg", fontWeight: "semibold", children: (0, i.jsx)(P.O, { id: "7VpPHA" }) }) })] });
  };
  var eW = e.i(880407);
  let eD = ({ file: e10, setMobileSharePanelState: t2 }) => {
    let s2 = (0, eS.l)(e10), n2 = s2?.permission || R._.NoAccess, { isPreexisting: r2, isAccessLinkDisabledByWorkspace: a2 } = (0, eC.f)(e10), l2 = (0, eg.f)(), [o2] = (0, j.Vv)(), c2 = (0, eS.R)(e10), d2 = e10?.site?.enabled && !c2, f2 = n2 === R._.NoAccess && !c2, u2 = e10?.searchEngineIndexingEnabled && !c2, m2 = a2 || f2 || u2, p2 = !!e10?.searchEngineIndexingEnabled, x2 = eW.I[n2] ?? 0, h2 = (0, g.useMemo)(() => {
      let e11 = [{ accessType: ee.LF.Edit }, { accessType: ee.LF.Comment }, { accessType: ee.LF.View }, { accessType: R._.NoAccess }];
      return a2 ? e11.map((e12) => ({ ...e12, disabled: true, showLockIcon: true })) : r2 ? e11.map((e12) => {
        if ((eW.I[e12.accessType] ?? 0) > x2) return { ...e12, disabled: true, showLockIcon: true };
        if (e12.accessType === R._.NoAccess) {
          if (c2) return { ...e12, disabled: true, errorText: _.X._({ id: "oW3s50" }) };
          if (p2) return { ...e12, disabled: true, errorText: _.X._({ id: "mSnAmX" }) };
        }
        return e12;
      }) : e11.map((e12) => e12.accessType !== R._.NoAccess ? e12 : c2 ? { ...e12, disabled: true, errorText: _.X._({ id: "oW3s50" }) } : p2 ? { ...e12, disabled: true, errorText: _.X._({ id: "mSnAmX" }) } : e12);
    }, [a2, r2, x2, c2, p2]), b2 = r2 || a2 ? (0, i.jsxs)(ec.f, { status: "warning", borderRadius: "md", children: [(0, i.jsx)(ed.f, { w: "1.1em", h: "1.1em" }), (0, i.jsx)(T.f, { fontSize: "xs", children: (0, i.jsx)(P.O, { id: "EaeTcO", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) })] }) : void 0;
    return (0, i.jsx)(eG, { file: e10, setMobileSharePanelState: t2, confirmCallback: (i2) => {
      let s3, n3;
      s3 = i2 === R._.NoAccess ? null : i2, o2({ variables: { id: e10.id, access: s3 } }).then((n3 = i2 === R._.NoAccess ? "removed" : "updated", () => {
        l2({ title: "updated" === n3 ? _.X._({ id: "Xpw8aE" }) : _.X._({ id: "jwO7L7" }), status: "success", duration: 5e3, isClosable: true, position: "top" });
      })), t2("main");
    }, closeCallback: () => t2("main"), initialAccessType: n2, accessOptions: h2, passwordDialog: d2 ? "hidden" : m2 ? "disabled" : "visible", passwordSubtitle: f2 || a2 ? (0, i.jsx)(P.O, { id: "5JvE0U" }) : u2 ? (0, i.jsx)(P.O, { id: "SOoeuQ" }) : void 0, warningMessage: b2 });
  };
  var eU = e.i(505319), eH = e.i(179261), eV = e.i(264714), eq = e.i(654656);
  let eB = ({ children: e10, showDivider: t2 = true, isDark: s2 = false, ...n2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eq.f, { spacing: 1, align: "stretch", py: 4, ...n2, children: e10 }), t2 && (0, i.jsx)(eu.f, { borderColor: s2 ? "gray.600" : "gray.200" })] });
  var eK = e.i(188407), e$ = e.i(490091), eJ = e.i(482239), eZ = e.i(468738), eQ = e.i(781332), eY = e.i(698282), e0 = e.i(402429), e1 = e.i(453216), e5 = e.i(732231), e8 = e.i(932069), e2 = e.i(168578), e3 = e.i(335799), e6 = e.i(965837), e4 = e.i(774314), e9 = e.i(147349), e7 = e.i(550530), ie = e.i(892939), ii = e.i(179712), it = e.i(778396), is = e.i(156518), ir = e.i(896620);
  let ia = ({ selectedCollaborator: e10, handleRemoveClick: t2 }) => {
    let s2 = e10 && (0, e$.validate)(e10?.email || "");
    return (0, i.jsxs)(is.E, { size: "lg", minW: 110, "data-testid": `searchbartag-collaborator-${e10.email}`, ...s2 ? {} : { colorScheme: "red" }, children: ["id" in e10 ? (0, i.jsx)(ir.f, { label: e10.email, "aria-label": e10.email, children: (0, i.jsxs)(A.f, { children: [(0, i.jsx)(C.E, { size: "2xs", m: 0, name: e10.displayName, src: e10.profileImageUrl }), (0, i.jsx)(T.f, { textTransform: "capitalize", wordBreak: "break-word", noOfLines: 1, lineHeight: "1.5", children: e10.displayName })] }) }) : (0, i.jsx)(ir.f, { label: s2 ? e10.email : (0, i.jsx)(P.O, { id: "XILg0L" }), "aria-label": e10.email, children: (0, i.jsxs)(A.f, { flex: 1, children: [(0, i.jsx)(ef.f, { size: 6, children: (0, i.jsx)(ej.f, { icon: s2 ? Y.m_ : Y._I }) }), (0, i.jsx)(T.f, { wordBreak: "break-all", display: "block", height: "100%", width: "100%", noOfLines: 1, lineHeight: "1.5", children: e10.email })] }) }), (0, i.jsx)(is.G, { onClick: t2 })] });
  }, il = ({ autoCompleteFilter: e10, autoCompleteInputOnChange: t2, autoCompleteInputOnKeyDown: s2, autoCompleteInputOnPaste: n2, autoCompleteOnSelectOption: r2, autoCompleteOnTagRemoved: a2, autocompleteRef: l2, inputRef: o2, inputValue: c2, isProcessingBatch: d2, searchUsers: f2, searchGroups: u2, selectedGroups: m2, onGroupRemoved: x2, offerGroups: h2, selectedItems: g2, shouldDisableInput: j2, showCreatable: b2, creatableIsBlockedGuest: v2, workspaceName: y2 }) => {
    let w2 = (0, eh.W)("light", "dark"), k2 = (0, eh.W)("trueblue.50", "whiteAlpha.100"), O2 = (0, eh.W)("trueblue.100", "whiteAlpha.200"), S2 = (0, eh.W)("gray.600", "gray.400"), L2 = f2.filter((e11) => !e11.workspaceGuest), I2 = f2.filter((e11) => e11.workspaceGuest), E2 = ({ id: e11, email: t3, displayName: s3, profileImageUrl: n3, workspaceGuest: r3 }) => (0, i.jsx)(ie.J, { fixed: true, "data-testid": `autocomplete-item-user-${e11}`, value: { email: t3, type: "collaborator" }, getValue: (e12) => e12.email, align: "center", _focus: { bg: k2 }, children: (0, i.jsxs)(A.f, { minW: 0, children: [(0, i.jsx)(C.E, { size: "sm", name: s3, src: n3 }), (0, i.jsxs)(M.f, { minW: 0, children: [(0, i.jsxs)(A.f, { spacing: 2, children: [(0, i.jsx)(T.f, { textTransform: "capitalize", noOfLines: 1, wordBreak: "break-all", children: s3 }), r3 && (0, i.jsx)(ii.f, {})] }), (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, wordBreak: "break-all", children: t3?.toLowerCase() })] })] }) }, e11);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(e3.f, { w: "100%", mb: 2, alignItems: "flex-start", "data-testid": "sharepanel-search-bar", children: (0, i.jsx)(M.f, { flex: 1, children: (0, i.jsxs)(e6.H, { w: "100%", justifyContent: "center", zIndex: 2, children: [(0, i.jsx)(p.f, { display: d2 ? "flex" : "none", position: "absolute", h: "100%", w: "100%", alignItems: "center", justifyContent: "center", zIndex: "overlay", opacity: 0.4, children: (0, i.jsx)(e9.f, {}) }), (0, i.jsxs)(ie.E, { ref: l2, values: g2, maxSelections: 100, maxSuggestions: 20, creatable: true, multiple: true, freeSolo: true, suggestWhenEmpty: false, openOnFocus: true, filter: e10, onSelectOption: r2, onTagRemoved: a2, children: [(0, i.jsxs)(e4.K, { pointerEvents: "none", color: (0, eh.W)("gray.300", "gray.600"), h: "100%", flexDirection: "column", children: [(0, i.jsx)(p.f, { flex: 1 }), (0, i.jsx)(p.f, { h: 10, py: 4, alignItems: "center", children: (0, i.jsx)(e2.f, { w: 10 }) })] }), (0, i.jsx)(ie.F, { ref: o2, "data-testid": "autocomplete-collaborators-input", cursor: j2 ? "not-allowed" : void 0, disabled: j2, w: "100%", paddingInlineStart: 5, wrapStyles: { px: 2 }, fontSize: "md", placeholder: h2 ? _.X._({ id: "0VQsQU" }) : _.X._({ id: "P8H57Z" }), transition: "width 1s ease-in-out", value: c2, onKeyDown: s2, onPaste: n2, onChange: t2 }), (0, i.jsx)(ie.V, { w: "100%", mt: 0, display: c2.length > 0 ? "flex" : "none", "data-theme": w2, children: L2.map(E2).concat(u2.map((e11) => (0, i.jsx)(ie.J, { fixed: true, "data-testid": `autocomplete-item-group-${e11.id}`, value: { groupId: e11.id, type: "group" }, getValue: (e12) => `group:${e12.groupId}`, label: e11.name, align: "center", _focus: { bg: k2 }, children: (0, i.jsx)(eY.f, { group: e11, truncate: true }) }, `group:${e11.id}`))).concat(I2.map(E2)).concat((0, i.jsx)(ie.J, { value: { email: c2, type: "collaborator" }, getValue: () => "creatable", align: "center", display: b2 ? "flex" : "none", disabled: v2, "data-testid": "autocomplete-item-creatable", _focus: { bg: k2 }, children: (0, i.jsxs)(A.f, { minW: 0, children: [(0, i.jsx)(ef.f, { bg: O2, size: 8, children: (0, i.jsx)(ej.f, { icon: Y.m_ }) }), (0, i.jsxs)(M.f, { minW: 0, children: [(0, i.jsx)(T.f, { size: "md", noOfLines: 1, wordBreak: "break-all", children: c2 }), v2 && (0, i.jsx)(T.f, { fontSize: "xs", color: S2, whiteSpace: "normal", "data-testid": "guest-invites-restricted-message", children: (0, i.jsx)(P.O, { id: "MoTO5c", values: { workspaceName: y2 } }) })] })] }) }, "creatable")) })] })] }) }) }), g2.length + m2.length > 0 && (0, i.jsxs)(e7.b, { spacing: 2, children: [m2.map((e11) => (0, i.jsx)(e7.Z, { children: (0, i.jsx)(it.X, { selectedGroup: e11, handleRemoveClick: () => x2(e11.id) }) }, e11.id)), g2.map((e11, t3) => (0, i.jsx)(e7.Z, { children: (0, i.jsx)(ia, { idx: t3, selectedCollaborator: e11, handleRemoveClick: () => {
      l2.current?.removeItem(e11.email);
    } }) }, "id" in e11 ? e11.id : e11.email))] })] });
  }, io = (e10, i2, t2) => {
    if (!(t2 = t2.trim())) return e10;
    let s2 = [...e10], n2 = e10.findIndex((e11) => "email" in e11 && (0, e0.z)(e11.email, t2)), r2 = i2.find((e11) => (0, e0.z)(e11.email, t2));
    return -1 !== n2 && s2.splice(n2, 1), [...s2, r2 || { email: t2 }];
  }, ic = ({ doc: e10, file: t2, isDisabled: s2, focusOnMount: n2 = false }) => {
    let r2 = (0, eg.f)(), [a2, l2] = (0, g.useState)([]), [o2, c2] = (0, g.useState)([]), d2 = (0, eL.G)().user, { addCollaborators: f2, loading: u2 } = (0, eH.b)(), { addGroups: m2, loading: p2 } = (0, eH.c)(), x2 = u2 || p2, h2 = (0, D.S)("groups"), b2 = (0, eT.m)("groups", t2?.workspace), v2 = h2 && b2 && !!t2, y2 = t2?.collaborators || [], w2 = t2?.workspace?.id || "", [k2, O2] = (0, g.useState)(ee.LF.Edit), [S2, C2] = (0, g.useState)(false), M2 = (0, g.useRef)(void 0), F2 = (0, g.useRef)(null);
    (0, g.useEffect)(() => {
      n2 && F2.current?.focus({ preventScroll: true });
    }, [n2]);
    let [N2, z2] = (0, g.useState)(""), [X2, G2] = (0, g.useState)([]), [W2, H2] = (0, g.useState)(new e1.f()), V2 = a2.filter((e11) => "email" in e11), q2 = (0, eZ.T)(), B2 = y2.map((e11) => e11.user), K2 = (0, eP.r)("invite_guests_to_workspace", t2), $2 = (0, g.useMemo)(() => (0, e0.J)(t2?.invitations ?? []), [t2?.invitations]), J2 = (0, g.useCallback)((e11) => !!t2 && !K2 && !("__typename" in e11 && "User" === e11.__typename) && (0, e0.p)(e11.email ?? "", $2), [t2, K2, $2]), Z2 = (0, eJ.f)(j.G1), Q2 = N2.trim(), { data: Y2, loading: ei2 } = (0, j.nS)({ variables: { query: Q2, workspaceId: w2 }, skip: !Q2 }), et2 = (0, g.useMemo)(() => [...t2 ? (0, eO.$)(t2).map((e11) => e11.groupId) : [], ...o2.map((e11) => e11.id)], [t2, o2]), { groups: es2, previousGroups: en2, loading: er2 } = (0, eY.i)({ query: Q2, workspaceId: w2, excludedGroupIds: et2, skip: !v2 || !w2 || !Q2 }), ea2 = ei2 || er2 ? en2 : es2;
    (0, g.useEffect)(() => {
      ei2 || er2 || !Y2 || G2(Y2.search.filter(Boolean));
    }, [Y2, ei2, er2]);
    let el2 = (0, g.useMemo)(() => Q2 ? X2.filter((e11) => "User" === e11.__typename && e11.id !== d2.id && !V2.concat(B2).find((i2) => (0, e0.z)(i2.email, e11.email))) : [], [X2, B2, Q2, V2, d2.id]), eo2 = !!N2 && !el2.find((e11) => (0, e0.z)(e11.email, N2)), ec2 = eo2 && J2({ email: N2 }), ed2 = y2.filter((e11) => e11.permission === ee.LF.Manage && !e11.guest).length, ef2 = k2 === ee.LF.Manage && 0 === ed2 && V2.length > 0 && !V2.some((e11) => "__typename" in e11 && "User" === e11.__typename && !e11.workspaceGuest), eu2 = a2.length + o2.length > 0, em2 = o2.length > 0 || V2.some((e11) => "__typename" in e11 && "User" === e11.__typename || (0, e$.validate)(e11.email ?? "")), ep2 = e10?.id || "", ex2 = (0, g.useCallback)(async (e11) => {
      C2(true), l2((i3) => e11.reduce((e12, i4) => io(e12, el2, i4), i3));
      let i2 = (await Promise.all(e11.map(async (e12) => {
        let i3 = await Z2({ workspaceId: w2, query: e12 });
        return i3.data?.search.find((i4) => "User" === i4.__typename && (0, e0.z)(i4.email, e12));
      }))).filter(Boolean);
      l2((t3) => e11.reduce((e12, t4) => io(e12, i2, t4), t3).filter((e12) => !J2(e12))), (0, e0.g)({ emails: e11, resolvedUsers: i2, isBlockedGuest: J2, toast: r2 }), C2(false);
    }, [el2, Z2, w2, l2, J2, r2]), eh2 = (0, g.useCallback)(async () => {
      if (!t2) return;
      let { validCollaborators: e11, blockedCollaborators: i2 } = io(V2, el2, N2).reduce((e12, i3) => ((0, e$.validate)(i3.email || "") && (J2(i3) ? e12.blockedCollaborators.push(i3) : e12.validCollaborators.push(i3)), e12), { validCollaborators: [], blockedCollaborators: [] });
      if (i2.length > 0 && r2({ title: _.X._({ id: "GX-G4b" }), status: "error", duration: 5e3, isClosable: true, position: "top" }), 0 !== e11.length) return f2(t2, e11.map((e12) => "id" in e12 ? { id: e12.id, permission: k2, displayName: e12.displayName, email: e12.email, profileImageUrl: e12.profileImageUrl } : { email: e12.email, permission: k2 })).then(() => {
        var i3, t3;
        let s3;
        r2({ title: _.X._({ id: "Ka86rB", values: { 0: e11.length } }), description: (i3 = k2, t3 = e11, s3 = (0, e5.K)(t3.map((e12) => "displayName" in e12 ? e12.displayName : e12.email), 3), i3 === ee.LF.Manage ? _.X._({ id: "4bKxWq", values: { 0: t3.length, userNames: s3, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) : i3 === ee.LF.Edit ? _.X._({ id: "3rbi6Y", values: { 0: t3.length, userNames: s3, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) : i3 === ee.LF.Comment ? _.X._({ id: "uGWY40", values: { 0: t3.length, userNames: s3, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) : i3 === ee.LF.View ? _.X._({ id: "p5IG6F", values: { 0: t3.length, userNames: s3, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) : _.X._({ id: "Ai1TAT", values: { 0: t3.length, userNames: s3, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } })), status: "success", duration: 5e3, isClosable: true, position: "top" }), q2?.track(U.o.DOC_COLLABORATOR_INVITED, { doc_id: ep2, source: "mobile-share-panel", number_of_invites_sent: e11.length, permissions: k2 });
      }, (e12) => {
        r2({ title: (0, e0.R)(e12) ? _.X._({ id: "GX-G4b" }) : _.X._({ id: "H_zIHM" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
      });
    }, [ep2, f2, t2, N2, k2, el2, V2, J2, r2, q2]), ej2 = (0, g.useCallback)(async () => {
      if (!t2 || 0 === o2.length) return;
      let e11 = (0, e5.K)(o2.map((e12) => e12.name), 3), i2 = R.b[k2].title();
      return m2(t2, o2.map((e12) => e12.id), k2).then(() => {
        r2({ title: _.X._({ id: "0jpn-c", values: { 0: o2.length } }), description: _.X._({ id: "qZDaRv", values: { 0: o2.length, groupNames: e11, level: i2, GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }), status: "success", duration: 5e3, isClosable: true, position: "top" });
      }, (e12) => {
        r2({ title: _.X._({ id: "f5HK-R", values: { 0: o2.length } }), description: e12 instanceof Error ? e12.message : void 0, status: "error", duration: 5e3, isClosable: true, position: "top" });
      });
    }, [t2, o2, k2, m2, r2]), eb2 = (0, g.useCallback)(async () => Promise.all([eh2(), ej2()]).then(() => {
      l2([]), c2([]), z2(""), M2.current?.resetItems(true), W2.resolve(), H2(new e1.f());
    }).catch((e11) => {
      console.warn(e11);
    }), [eh2, ej2, W2, l2]), ev2 = !em2 || ef2;
    return (0, i.jsxs)(I.f, { spacing: 2, children: [d2 && (0, i.jsx)(il, { autoCompleteFilter: (e11, i2) => !V2.find((e12) => (0, e0.z)(e12.email, i2)), autoCompleteInputOnChange: ({ target: e11 }) => {
      let { value: i2 } = e11;
      z2(i2), i2 || G2([]);
    }, autoCompleteInputOnKeyDown: ({ key: e11 }) => {
      if ("Backspace" === e11 && 0 === N2.length && o2.length > 0) return void c2((e12) => e12.slice(0, -1));
      if ("Backspace" === e11 && 0 === N2.length && a2.length > 0) {
        let e12 = a2.slice(-1).pop();
        e12 && M2.current?.removeItem("email" in e12 ? e12.email : e12.id);
      }
    }, autoCompleteInputOnPaste: (e11) => {
      e11.preventDefault(), e11.stopPropagation();
      let i2 = e11.clipboardData.getData("Text");
      ex2((0, e8.f)(i2)), z2(""), G2([]);
    }, autoCompleteOnSelectOption: ({ item: e11 }) => {
      if (e11.originalValue) {
        if ("group" === e11.originalValue.type) {
          let { groupId: i2 } = e11.originalValue, t3 = ea2.find(({ id: e12 }) => e12 === i2);
          t3 && c2((e12) => [...e12, t3]), z2("");
          return;
        }
        if ("collaborator" === e11.originalValue.type) {
          let { email: i2 } = e11.originalValue;
          if (J2(el2.find((e12) => (0, e0.z)(e12.email, i2)) ?? { email: i2 })) return;
          l2((e12) => io(e12, el2, i2));
        }
        z2("");
      }
    }, autoCompleteOnTagRemoved: (e11) => {
      l2((i2) => [...i2].filter((i3) => "email" in i3 ? !(0, e0.z)(i3.email, e11) : !("id" in i3) || i3.id !== e11));
    }, autocompleteRef: M2, inputRef: F2, inputValue: N2, isProcessingBatch: S2, searchUsers: el2, searchGroups: ea2, selectedGroups: o2, onGroupRemoved: (e11) => c2((i2) => i2.filter(({ id: i3 }) => i3 !== e11)), offerGroups: v2, showCreatable: eo2, selectedItems: a2, shouldDisableInput: s2 || x2, creatableIsBlockedGuest: ec2, workspaceName: t2.workspace?.name ?? "" }), eu2 && (0, i.jsxs)(A.f, { justify: "space-between", children: [(0, i.jsx)(eQ.f, { file: t2, isDisabled: x2, options: [ee.LF.Manage, ee.LF.Edit, ee.LF.Comment, ee.LF.View], variant: "ghost", menuListProps: { maxW: "calc(100vw - var(--chakra-space-10))" }, selected: k2, onClick: (e11) => O2(e11) }), (0, i.jsx)(L.f, { variant: "solid", onClick: eb2, isDisabled: ev2, isLoading: x2, "data-testid": "add-selected-items", children: (0, i.jsx)(P.O, { id: "izG_Ek" }) })] }), ef2 && (0, i.jsx)(T.f, { color: "red.500", fontSize: "sm", children: (0, i.jsx)(P.O, { id: "LHMpn_" }) })] });
  };
  var id = e.i(106591), iu = e.i(611637), im = e.i(252100);
  let ip = (e10) => {
    switch (e10.kind) {
      case "collaborator":
        return e10.collaborator.user.displayName;
      case "folderOnly":
        return e10.user?.displayName;
      case "invitation":
        return e10.invitation.email;
    }
  }, ix = ({ isDisabled: e10, onClick: t2, children: s2 }) => (0, i.jsx)(M.f, { as: "button", textAlign: "start", "aria-disabled": e10 || void 0, cursor: e10 ? "default" : "pointer", onClick: e10 ? void 0 : t2, children: s2 }), ih = ({ label: e10 }) => {
    let t2 = (0, ev.i)();
    return (0, i.jsxs)(A.f, { spacing: 3, children: [(0, i.jsx)(T.f, { children: e10 }), (0, i.jsx)(em.f, { minW: "auto", icon: (0, i.jsx)(ej.f, { icon: t2 ? Y.i4 : Y.Vl }), variant: "unstyled", "aria-label": "change user's permission" })] });
  }, ig = ({ file: e10, setMobileSharePanelState: t2, canManage: s2, doc: n2, focusAddPeopleOnMount: r2 = false, onListShownChange: a2 }) => {
    let l2 = (0, eg.f)(), o2 = (0, eh.W)("gray.600", "gray.400"), { user: c2 } = (0, eL.G)(), { addCollaborators: d2, removeCollaborators: f2 } = (0, eH.b)(), [u2, m2] = (0, g.useState)(false), x2 = () => {
      m2(false), a2?.(true);
    }, [h2, j2] = (0, g.useState)(null), [v2, y2] = (0, g.useState)(null), w2 = (0, D.S)("groups") ? (0, eO.$)(e10) : [], { setGroupPermissions: k2, removeGroup: O2, loading: L2 } = (0, eH.c)(), F2 = e10.collaborators ?? [], N2 = e10.invitations ?? [], z2 = (0, eO.I)(e10, { viewerId: c2?.id ?? null }), X2 = F2.filter((e11) => e11.permission === ee.LF.Manage).length + N2.filter((e11) => e11.permission === ee.LF.Manage).length, G2 = F2.filter((e11) => e11.permission === ee.LF.Manage && !e11.guest).length, W2 = (0, eO.U)(e10).effective === ee.LF.Manage, U2 = (e11, i2) => (0, eO.k)({ permission: e11, guest: i2, managerCount: X2, workspaceManagerCount: G2, workspaceHasFullAccess: W2 }), H2 = null === h2 ? null : "invitation" === h2.kind ? h2.invitation.permission : h2.effectivePermission, V2 = h2?.kind === "invitation" ? null : h2?.folderGrant ?? null, q2 = h2?.kind === "collaborator" ? h2.collaborator.permission : h2?.kind === "invitation" ? h2.invitation.permission : null, B2 = null !== h2 && ("collaborator" === h2.kind && !!h2.collaborator.guest || "invitation" === h2.kind), K2 = q2 ? U2(q2, B2) : null, $2 = null !== K2, J2 = new Map(V2 && h2 ? (0, eW.M)(V2.permission, V2.folder?.name ?? null, ip(h2) ?? _.X._({ id: "N1MXku" })).map((e11) => [e11.permission, e11.reason]) : []), Z2 = e10?.workspace?.id || "", { isInOfflineMode: Q2 } = (0, b.f)(), ei2 = s2 && !Q2, et2 = _.X._({ id: "2JK0kO", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }), es2 = (e11) => () => {
      l2({ title: "updated" === e11 ? _.X._({ id: "Xpw8aE" }) : _.X._({ id: "jwO7L7" }), status: "success", duration: 5e3, isClosable: true, position: "top" });
    }, en2 = (e11) => {
      l2({ title: (0, eU.B)(), description: (0, eU.$)(e11), status: "error", duration: 5e3, isClosable: true, position: "top" });
    }, er2 = h2?.kind === "collaborator" ? h2.collaborator.user.profileImageUrl ?? void 0 : h2?.kind === "folderOnly" ? h2.user?.profileImageUrl ?? void 0 : void 0, ea2 = h2 ? ip(h2) : "", el2 = (0, eK.Z)(["xs", "sm"]), eo2 = z2.filter((e11) => (0, eO.J)(e11) === c2?.id), ec2 = z2.filter((e11) => (0, eO.J)(e11) !== c2?.id), ed2 = (e11) => e11.group?.name ?? _.X._({ id: "AwyeUn" }), eu2 = (e11) => l2({ title: _.X._({ id: "EZfG6t" }), description: e11 instanceof Error ? e11.message : void 0, status: "error", duration: 5e3, isClosable: true, position: "top" }), em2 = null;
    if (v2) {
      let s3 = ed2(v2), n3 = v2.folderGrant, r3 = new Map(n3 ? (0, eW.M)(n3.permission, n3.folder?.name ?? null, s3).map((e11) => [e11.permission, e11.reason]) : []), l3 = () => {
        y2(null), a2?.(true);
      };
      em2 = (0, i.jsx)(eG, { file: e10, setMobileSharePanelState: t2, confirmCallback: (i2) => {
        l3(), L2 || i2 === R._.NoAccess || i2 === v2.effectivePermission || k2(e10, [v2.groupId], i2).then(es2("updated"), eu2);
      }, closeCallback: l3, onRemoveAccess: () => {
        l3(), O2(e10, v2.groupId).then(es2("removed"), eu2);
      }, initialAccessType: v2.effectivePermission, showRemoveAccess: !n3, removeSubject: "group", accessOptions: [ee.LF.Manage, ee.LF.Edit, ee.LF.Comment, ee.LF.View].map((e11) => {
        let i2 = r3.get(e11);
        return i2 ? { accessType: e11, disabled: true, showLockIcon: true, errorText: i2 } : { accessType: e11 };
      }), headerTitle: (0, i.jsxs)(A.f, { justifyContent: "center", spacing: 2, children: [(0, i.jsx)(iu.f, { icon: eV.X }), (0, i.jsx)(T.f, { noOfLines: 1, children: s3 })] }), headerSubtitle: (0, i.jsx)(P.O, { id: "zk0Twx" }) });
    }
    if (!em2 && u2 && h2 && H2) {
      let s3 = (e11) => {
        let i2 = J2.get(e11);
        return i2 ? { disabled: true, showLockIcon: true, errorText: i2 } : { disabled: $2 };
      };
      em2 = (0, i.jsx)(eG, { file: e10, inheritedPermission: V2?.permission, setMobileSharePanelState: t2, confirmCallback: (i2) => {
        ((i3, t3) => {
          if ("invitation" === i3.kind) return d2(e10, [{ email: i3.invitation.email, permission: t3 }]).then(es2("updated"), en2);
          if (i3.folderGrant && t3 === i3.folderGrant.permission) {
            "collaborator" === i3.kind && f2(e10, [{ userId: i3.collaborator.user.id }]).then(es2("updated"), en2);
            return;
          }
          let s4 = "collaborator" === i3.kind ? i3.collaborator.user : i3.user;
          d2(e10, [{ id: "collaborator" === i3.kind ? i3.collaborator.user.id : i3.subjectId, permission: t3, displayName: s4?.displayName, email: s4?.email, profileImageUrl: s4?.profileImageUrl }]).then(es2("updated"), en2);
        })(h2, i2), x2();
      }, closeCallback: x2, onRemoveAccess: () => {
        "collaborator" === h2.kind ? f2(e10, [{ userId: h2.collaborator.user.id }]).then(es2("removed"), en2) : "invitation" === h2.kind && f2(e10, [{ email: h2.invitation.email }]).then(es2("removed"), en2), x2();
      }, initialAccessType: H2, showRemoveAccess: !$2 && "folderOnly" !== h2.kind && !V2, accessOptions: [{ accessType: ee.LF.Manage, disabled: $2 || B2 && 0 === G2, errorText: K2 ? (0, eU.R)(K2) : B2 && 0 === G2 ? _.X._({ id: "LHMpn_" }) : void 0 }, { accessType: ee.LF.Edit, ...s3(ee.LF.Edit) }, { accessType: ee.LF.Comment, ...s3(ee.LF.Comment) }, { accessType: ee.LF.View, ...s3(ee.LF.View) }], headerTitle: (0, i.jsxs)(A.f, { justifyContent: "center", spacing: 2, children: [(0, i.jsx)(C.E, { src: er2, size: el2 }), (0, i.jsx)(T.f, { noOfLines: 1, children: ea2 })] }), headerSubtitle: (0, i.jsx)(P.O, { id: "zk0Twx" }) });
    }
    let ep2 = (t3) => {
      let n3 = (0, eO.J)(t3), r3 = null !== n3 && n3 === c2?.id, l3 = s2 ? void 0 : et2, o3 = () => {
        j2(t3), m2(true), a2?.(false);
      };
      if ("invitation" === t3.kind) {
        let e11 = t3.invitation, s3 = !ei2;
        return (0, i.jsx)(ix, { isDisabled: s3, onClick: o3, children: (0, i.jsx)(id.f, { singleLineSubtitle: true, testId: e11.email, title: e11.email, subtitle: _.X._({ id: "MActeE" }), img: (0, i.jsx)(ef.f, { bg: "blue.50", size: 8, children: (0, i.jsx)(ej.f, { icon: Y.m_, size: "sm" }) }), isDisabled: s3, tooltipText: l3, disabledText: R.b[e11.permission].title(), permissionsControl: (0, i.jsx)(ih, { label: R.b[e11.permission].title() }) }) }, e11.email);
      }
      let d3 = R.b[t3.effectivePermission].title();
      if ("folderOnly" === t3.kind) {
        let e11 = t3.user, s3 = !ei2;
        return (0, i.jsx)(ix, { isDisabled: s3, onClick: o3, children: (0, i.jsx)(id.f, { singleLineSubtitle: true, testId: e11?.email ?? t3.subjectId, title: `${e11?.displayName ?? _.X._({ id: "OvoEq7" })} ${r3 ? _.X._({ id: "dDUgzP" }) : ""}`, img: (0, i.jsx)(C.E, { name: e11?.displayName, src: e11?.profileImageUrl, size: "sm" }), subtitle: e11?.email, isDisabled: s3, tooltipText: l3, disabledText: d3, permissionsControl: (0, i.jsx)(ih, { label: d3 }) }) }, t3.subjectId);
      }
      let f3 = t3.collaborator, u3 = f3.user, p2 = U2(f3.permission, !!f3.guest), x3 = !ei2 || !!p2;
      return (0, i.jsx)(ix, { isDisabled: x3, onClick: o3, children: (0, i.jsx)(id.f, { singleLineSubtitle: true, testId: u3.email, title: `${u3.displayName} ${r3 ? _.X._({ id: "dDUgzP" }) : ""}`, img: (0, i.jsx)(C.E, { name: u3.displayName, src: u3.profileImageUrl, size: "sm" }), subtitle: u3.email, isDisabled: x3, tooltipText: l3 ?? (p2 ? (0, eU.R)(p2) : void 0), disabledText: d3, workspaceGuestInvite: !x3 && f3.guest ? (0, i.jsx)(im.f, { name: u3.displayName, workspaceName: e10.workspace?.name, workspaceId: Z2, email: f3.user.email }) : void 0, permissionsControl: (0, i.jsx)(ih, { label: d3 }) }) }, u3.id);
    }, ex2 = (0, i.jsx)(ic, { doc: n2, file: e10, isDisabled: !ei2, focusOnMount: r2 });
    return (0, i.jsxs)(i.Fragment, { children: [em2, (0, i.jsxs)(p.f, { direction: "column", minH: 0, minW: 0, display: em2 ? "none" : "flex", children: [!em2 && (0, i.jsx)(S, { setMobileSharePanelState: t2, children: (0, i.jsx)(P.O, { id: "wlQNTg" }) }), (0, i.jsxs)(I.f, { spacing: 3, px: 5, pt: 2, flexShrink: 0, children: [ex2, !s2 && (0, i.jsx)(T.f, { fontSize: "xs", color: o2, "data-testid": "members-full-access-required", children: et2 }), (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", children: (0, i.jsx)(P.O, { id: "t9qtWL" }) })] }), (0, i.jsx)(M.f, { px: 5, pt: 3, pb: 4, overflowY: "auto", flex: 1, minH: 0, children: (0, i.jsxs)(eB, { showDivider: false, isDark: false, children: [w2.length > 0 && eo2.map((e11) => ep2(e11)), w2.map((e11) => {
      let t3 = !ei2, n3 = R.b[e11.effectivePermission].title();
      return (0, i.jsx)(ix, { isDisabled: t3, onClick: () => {
        y2(e11), a2?.(false);
      }, children: (0, i.jsx)(id.f, { singleLineSubtitle: true, testId: `group-${e11.groupId}`, title: ed2(e11), subtitle: e11.group ? _.X._({ id: "pkIIls", values: { 0: e11.group.memberCount ?? 0 } }) : _.X._({ id: "L8fEEm" }), img: (0, i.jsx)(iu.f, { icon: eV.X }), isDisabled: t3, tooltipText: s2 ? void 0 : et2, disabledText: n3, permissionsControl: (0, i.jsx)(ih, { label: n3 }) }) }, e11.groupId);
    }), (w2.length > 0 ? ec2 : z2).map((e11) => ep2(e11))] }) })] })] });
  };
  var ij = e.i(970346), ib = e.i(996651), iv = e.i(579650), iy = e.i(865639), iw = e.i(96095), ik = e.i(7820);
  e.i(989619);
  var i_ = e.i(534904);
  e.i(832019);
  let iO = ({ passwordState: e10, accessLinkEnabled: t2, canSetPassword: s2, isDark: n2, isMobile: r2 = false, onToggleUpsell: a2 }) => {
    let { hasPassword: l2, passwordValue: o2, setPasswordValue: c2, storedPassword: d2, isSettingPassword: f2, setIsSettingPassword: u2, errorMessage: m2, clearError: p2, savePassword: x2, removePassword: h2, isGettingPassword: j2, isSavingPassword: b2 } = e10, v2 = l2 || f2, y2 = (0, g.useCallback)((e11) => {
      if (t2 || !e11) {
        if (!s2) return void a2();
        u2(e11), !e11 && l2 && h2();
      }
    }, [t2, s2, l2, a2, h2, u2]);
    return (0, i.jsxs)(I.f, { w: "100%", children: [(0, i.jsxs)(A.f, { mt: 4, mb: 2 * !!r2, children: [(0, i.jsxs)(A.f, { children: [(0, i.jsx)(T.f, { children: (0, i.jsx)(P.O, { id: "F5g7OG" }) }), !s2 && (0, i.jsx)(i_.D, { product: "pro" })] }), (0, i.jsx)(ep.f, {}), (0, i.jsx)(ir.f, { label: t2 ? "" : (0, i.jsx)(P.O, { id: "5JvE0U" }), isDisabled: t2, placement: "top", shouldWrapChildren: true, children: (0, i.jsx)(ik.f, { isChecked: l2 || f2, disabled: !t2 && !l2, onChange: (e11) => y2(e11.target.checked) }) })] }), (0, i.jsx)(ij.f, { in: v2, children: (0, i.jsxs)(ib.K, { isInvalid: !!m2, children: [(0, i.jsx)(A.f, { children: j2 ? (0, i.jsx)(iw.f, { height: "40px", width: "50%", borderRadius: "md" }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(iy.f, { id: "password", type: "text", value: o2, onChange: (e11) => c2(e11.currentTarget.value), onKeyUp: (e11) => {
      "Enter" === e11.key && x2(), m2 && o2.length >= 4 && o2.length <= 64 && p2();
    }, width: r2 ? "100%" : "50%", placeholder: _.X._({ id: "f7sXvi" }), bg: n2 ? void 0 : "white" }), (0, i.jsx)(L.f, { isDisabled: o2 === d2, variant: "plain", onClick: x2, isLoading: b2, children: (0, i.jsx)(P.O, { id: "tfDRzk" }) })] }) }), (0, i.jsx)(ij.f, { in: "" !== m2, children: (0, i.jsx)(iv.f, { children: m2 }) })] }) })] });
  }, iS = ({ onClose: e10, onOpen: t2, accessLinkEnabled: s2, doc: n2, file: r2, isDark: a2, segmentEvent: l2, isMobile: o2 = false, upsellLocation: c2 }) => {
    let { openUpsellModal: d2 } = (0, v.l)(), f2 = (0, eT.m)("password_protected_docs", r2?.workspace), u2 = (0, eH.f)({ file: r2, pageId: n2.id }), m2 = (0, g.useCallback)(() => {
      d2({ onOpenCallback: e10, onCloseCallback: t2, segmentEvent: l2, upsellLocation: c2, targetFeature: "password_protected_docs" });
    }, [d2, e10, t2, l2, c2]);
    return (0, i.jsx)(iO, { passwordState: u2, accessLinkEnabled: s2, canSetPassword: f2, isDark: a2, isMobile: o2, onToggleUpsell: m2 });
  }, iC = ({ doc: e10, file: t2, setMobileSharePanelState: s2 }) => {
    let n2 = (0, w.N)(), r2 = (0, eS.l)(t2), a2 = (r2?.permission ? r2?.permission : R._.NoAccess) === R._.NoAccess;
    return (0, i.jsxs)(p.f, { direction: "column", minH: 0, children: [(0, i.jsx)(S, { setMobileSharePanelState: s2, children: (0, i.jsx)(P.O, { id: "8ZsakT" }) }), (0, i.jsxs)(M.f, { px: 5, pt: 2, pb: 6, overflowY: "auto", flex: 1, minH: 0, children: [(0, i.jsx)(iS, { segmentEvent: U.o.GAMMA_PRO_UPSELL_SHARE_SETTINGS_SET_PASSWORD, doc: e10, file: t2, isDark: n2, isMobile: true, accessLinkEnabled: !a2, upsellLocation: "shareSettingsSetPassword" }), (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", my: 3, children: (0, i.jsx)(P.O, { id: "mpXIQf", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) }), (0, i.jsx)(T.f, { fontSize: "xs", color: "gray.500", children: (0, i.jsx)(P.O, { id: "jMXOQQ" }) })] })] });
  };
  var iM = e.i(607663), iL = e.i(317495);
  let iA = ({ file: e10, setMobileSharePanelState: t2 }) => {
    let s2 = (0, eg.f)(), { user: n2 } = (0, eL.G)(), [r2, { loading: a2 }] = (0, j.Cm)(), [l2, o2] = (0, g.useState)(null), c2 = (0, eO.U)(e10), { hasPreexistingWorkspaceAccess: d2 } = eE(e10), f2 = e10.workspaceAccess || R._.NoAccess, u2 = c2.effective ?? R._.NoAccess, m2 = (e10.collaborators ?? []).filter((e11) => e11.permission === ee.LF.Manage && !e11.guest).length, p2 = (0, eO.I)(e10, { viewerId: n2?.id ?? null }).some((e11) => (0, eO.J)(e11) === n2?.id && "invitation" !== e11.kind && e11.effectivePermission === ee.LF.Manage), x2 = (0, iM.f)(() => [...d2 ? (0, eW.g)(f2) : [], ...c2.folderGrant ? (0, eW.O)(c2.folderGrant.permission, c2.folderGrant.folder?.name ?? null) : [], ...c2.effective === ee.LF.Manage && 0 === m2 ? (0, eW.Z)(ee.LF.Manage, _.X._({ id: "jqUB09" })) : []], [d2, f2, c2.folderGrant, c2.effective, m2]), h2 = [ee.LF.Manage, ee.LF.Edit, ee.LF.Comment, ee.LF.View, R._.NoAccess].map((e11) => {
      let i2 = x2.find((i3) => i3.permission === e11);
      return i2 ? { accessType: e11, disabled: true, showLockIcon: i2.showLockIcon, errorText: i2.reason } : { accessType: e11 };
    }), b2 = (i2) => {
      let n3 = null !== i2 && c2.folderGrant?.permission === i2 ? null : i2;
      r2({ variables: { id: e10.id, access: n3 } }).then(() => s2({ title: null === i2 ? _.X._({ id: "jwO7L7" }) : _.X._({ id: "Xpw8aE" }), status: "success", duration: 5e3, isClosable: true, position: "top" }), () => s2({ title: _.X._({ id: "AHpMEl" }), status: "error", duration: 5e3, isClosable: true, position: "top" })), t2("main");
    };
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eG, { file: e10, setMobileSharePanelState: t2, confirmCallback: (e11) => {
      let i2 = e11 === R._.NoAccess ? null : e11;
      c2.effective !== ee.LF.Manage || i2 === ee.LF.Manage || c2.folderGrant?.permission === ee.LF.Manage || p2 ? b2(i2) : o2({ access: i2 });
    }, closeCallback: () => t2("main"), initialAccessType: u2, accessOptions: h2, inheritedPermission: c2.folderGrant?.permission, headerTitle: (0, i.jsx)(P.O, { id: "gxHjEr" }), warningMessage: d2 ? (0, i.jsxs)(ec.f, { status: "warning", borderRadius: "md", children: [(0, i.jsx)(ed.f, { w: "1.1em", h: "1.1em" }), (0, i.jsx)(T.f, { fontSize: "xs", children: (0, i.jsx)(P.O, { id: "_qjBkw", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) })] }) : void 0 }), (0, i.jsx)(iL.f, { isOpen: null !== l2, onClose: () => o2(null), isLoading: a2, onConfirm: () => {
      o2(null), l2 && b2(l2.access);
    }, confirmTestId: "confirm-self-demotion", children: (0, i.jsx)(P.O, { id: "KcnhL-", values: { GAMMA_ARTIFACT_PROPER_NOUN: E.rS } }) })] });
  };
  e.s(["f", 0, ({ isSharePanelOpen: e10, closeIfReady: t2, screenRequest: s2, doc: n2, file: a2, editor: l2 }) => {
    var o2;
    let { data: d2 } = (o2 = { fragment: j.IJ, fragmentName: "FileSharingFields", from: { __typename: "File", id: a2?.id ?? "" } }, (0, c.f)("useFragment", u, (0, r.f)(o2.client))(o2)), f2 = (0, g.useMemo)(() => {
      if (!a2) return a2;
      let e11 = Object.fromEntries(Object.entries(d2 ?? {}).filter(([, e12]) => void 0 !== e12));
      return { ...a2, ...e11 };
    }, [a2, d2]), [m2, _2] = (0, g.useState)("main"), [S2, C2] = (0, g.useState)(true), M2 = (0, g.useRef)(null), L2 = (0, w.N)(), A2 = (0, k.f)(), { canView: I2, canOpenSharePanel: T2, canManageFile: P2 } = (0, y.f)(f2), { isUpsellModalOpen: E2 } = (0, v.l)(), { isInOfflineMode: F2 } = (0, b.f)(), { isWorkspaceSharingDisabledForUser: R2, hasPreexistingWorkspaceAccess: N2 } = eE(f2), X2 = (0, g.useCallback)(() => {
      t2(), _2("main"), C2(true);
    }, [t2, _2]);
    if ((0, g.useEffect)(() => {
      s2 && (_2(s2.screen), C2(true));
    }, [s2]), !n2 || !f2 || !I2) return (0, i.jsx)(i.Fragment, {});
    let G2 = { main: I2, export: I2, members: T2, invite: P2, "manage-access": P2, "workspace-access": P2 && !F2 && !(R2 && !N2), password: P2, "access-requests": P2 }[m2] ? m2 : "main";
    return (0, i.jsx)(x.f, { isDark: L2, children: (0, i.jsx)(h.J, { isOpen: e10, onClose: X2, topMargin: 3, fitContent: true, fullHeight: ("members" === G2 || "invite" === G2) && S2, drawerProps: { initialFocusRef: M2, blockScrollOnMount: !E2 }, children: (0, i.jsx)(O.Provider, { value: X2, children: (0, i.jsxs)(p.f, { ref: M2, tabIndex: -1, outline: "none", direction: "column", minH: 0, pb: `${A2}px`, children: ["main" === G2 && (0, i.jsx)(ez, { doc: n2, file: f2, setMobileSharePanelState: (e11) => _2(e11) }), "export" === G2 && (0, i.jsx)(el, { doc: n2, fileWorkspace: f2.workspace, editor: l2, setMobileSharePanelState: (e11) => _2(e11) }), "manage-access" === G2 && (0, i.jsx)(eD, { doc: n2, file: f2, setMobileSharePanelState: (e11) => _2(e11) }), "workspace-access" === G2 && (0, i.jsx)(iA, { file: f2, setMobileSharePanelState: _2 }), ("members" === G2 || "invite" === G2) && (0, i.jsx)(ig, { doc: n2, file: f2, focusAddPeopleOnMount: "invite" === G2, setMobileSharePanelState: (e11) => _2(e11), canManage: P2, onListShownChange: C2 }, G2), "access-requests" === G2 && (0, i.jsx)(z, { file: f2, setMobileSharePanelState: (e11) => _2(e11) }), "password" === G2 && (0, i.jsx)(iC, { doc: n2, file: f2, setMobileSharePanelState: (e11) => _2(e11), closeSharePanel: X2 })] }) }) }) });
  }], 161949);
}, 918298, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(29215), s = e.i(969641), n = e.i(382167), r = e.i(721455), a = e.i(148318), l = e.i(182895), o = e.i(704273), c = e.i(259658), d = e.i(887527), f = e.i(892194), u = e.i(524473), m = e.i(541075), p = e.i(358280), x = e.i(191788), h = e.i(395733), g = e.i(576897), j = e.i(487926), b = e.i(489340);
  e.s(["f", 0, ({ font: e2, value: v, defaultWeight: y, defaultWeightLabel: w, updateValue: k, ..._ }) => {
    let O = (0, f.W)("gray.200", "gray.600"), S = (0, f.W)("gray.700", "gray.300"), C = (0, f.W)("gray.400", "gray.500"), M = (0, x.useCallback)((e3) => {
      let i2 = Number(e3);
      Number.isNaN(i2) || k(i2);
    }, [k]), L = v?.toString() || "", A = (0, h.f)()[y], I = w ? (0, i.jsxs)(i.Fragment, { children: [A, " (", w, ")"] }) : A, { weightOptions: T, isDeletedFontWeight: P } = (0, x.useMemo)(() => {
      let i2 = (0, b.o)(e2), t2 = void 0 !== v && !i2.includes(v);
      return t2 && v ? { isDeletedFontWeight: t2, weightOptions: [...i2, v].sort((e3, i3) => e3 - i3) } : { isDeletedFontWeight: t2, weightOptions: i2 };
    }, [e2, v]), E = e2 && e2?.workspaceId !== null, F = E && e2.fontFiles?.length === 0, R = P && E, N = (0, g.W)();
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.k, { matchWidth: true, isLazy: true, strategy: "fixed", children: [(0, i.jsx)(a.f, { size: "lg", as: s.f, borderRadius: "md", rightIcon: (0, i.jsx)(m.f, { icon: u.dH, transform: "shrink-6" }), variant: "toolbar", px: 4, h: 10, w: "100%", border: "1px solid", borderColor: O, isDisabled: T.length <= 1, ..._, children: P ? (0, i.jsx)(j.f, { label: F ? (0, i.jsx)(p.O, { id: "EqUVJs" }) : (0, h.f)()[L] ?? A, labelColor: v ? S : C }) : (0, i.jsx)(d.f, { textAlign: "start", color: v ? S : C, fontWeight: 400, children: (0, h.f)()[L] ?? I }) }), (0, i.jsx)(o.f, { maxH: "320px", overflow: "auto", zIndex: "dropdown", children: (0, i.jsx)(c.f, { type: "radio", value: L, onChange: M, children: T.map((e3) => P && v === e3 ? (0, i.jsx)(l.f, { value: e3.toString(), disabled: true, children: (0, i.jsx)(j.f, { label: (0, h.f)()[e3] ?? A, description: R ? (0, i.jsx)(p.O, { id: "KFmni-" }) : (0, i.jsx)(p.O, { id: "mGTUJj" }) }) }, e3) : (0, i.jsx)(l.f, { value: e3.toString(), children: (0, i.jsx)(d.f, { fontSize: "lg", children: (0, h.f)()[e3] ?? A }) }, e3)) }) })] }), R && (0, i.jsx)(d.f, { fontSize: "xs", mt: 1.5, children: (0, i.jsxs)(n.f, { href: N, textDecoration: "underline", isExternal: true, children: [(0, i.jsx)(p.O, { id: "RUO69p" }), (0, i.jsx)(t.f, { ms: 1 })] }) })] });
  }]);
}, 79657, (e) => {
  "use strict";
  e.i(158417);
  var i = e.i(72611), t = e.i(654597), s = e.i(755453), n = e.i(551880), r = e.i(419020), a = e.i(772054);
  e.i(75524);
  var l = e.i(353865), o = e.i(576826);
  let c = () => new Promise((e2) => requestAnimationFrame(() => e2())), d = (e2) => {
    let i2 = () => "function" == typeof e2.decode ? e2.decode().catch(() => void 0) : Promise.resolve();
    return e2.complete ? i2() : new Promise((t2) => {
      let s2 = () => {
        e2.removeEventListener("load", s2), e2.removeEventListener("error", s2), i2().then(t2);
      };
      e2.addEventListener("load", s2), e2.addEventListener("error", s2);
    });
  };
  async function f({ root: e2 = document, timeoutMs: i2 = 15e3 } = {}) {
    await c();
    let t2 = Array.from(e2.querySelectorAll("[data-card-id] .gml-card__canvas img[src]")), s2 = Promise.all([document.fonts?.ready?.then(() => void 0) ?? Promise.resolve(), ...t2.map(d)]).then(() => void 0);
    await new Promise((e3) => {
      let t3 = setTimeout(e3, i2);
      s2.then(() => {
        clearTimeout(t3), e3();
      });
    }), await c();
  }
  async function u({ editor: e2, store: c2 }) {
    if (!(0, o.T)(e2.state.doc)) return;
    let d2 = c2.getState(), m = (0, n.xR)(d2);
    if (!m?.scaleContentToFit || !m.cardDimensions) return;
    let p = (0, i.f)(m) ?? (0, a.j)((0, n.Uf)(d2));
    if (!p) return;
    let x = (0, n.UK)(d2), h = (0, r.Q)({ minFontPt: m.minFontPt, bodyNormalPt: x ? (0, t.f)(x)["body-normal"] : 0 }), g = e2.view.dom;
    await f({ root: g }), e2.isDestroyed || (0, s.findChildrenInRange)(e2.state.doc, { from: 0, to: e2.state.doc.content.size }, l.U).forEach(({ node: i2, pos: t2 }) => {
      let s2 = g.querySelector(`[data-card-id="${i2.attrs.id}"] .gml-card__canvas`);
      s2 instanceof HTMLElement && (0, r.U)({ editor: e2, pos: t2, canvasEl: s2, canvasHeightPx: p.heightPx, floor: h });
    });
  }
  e.s(["f", 0, u]);
}, 814055, (e, i, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), t.collectContentFontIds = t.collectThemeFontIds = void 0, t.collectThemeFontIds = (e2) => {
    var i2, t2;
    let s2 = /* @__PURE__ */ new Set();
    for (let t3 of (e2.headingFont && s2.add(e2.headingFont), e2.bodyFont && s2.add(e2.bodyFont), Object.values(null != (i2 = e2.contentFontIds) ? i2 : {}))) if (Array.isArray(t3)) for (let e3 of t3) e3 && "string" == typeof e3 && s2.add(e3);
    let n2 = null == (t2 = e2.config) ? void 0 : t2.roleStyles;
    if (n2) for (let e3 of Object.values(n2)) (null == e3 ? void 0 : e3.font) && s2.add(e3.font);
    return [...s2].sort();
  };
  let s = (e2, i2) => {
    if ("string" != typeof e2) return;
    let t2 = e2.trim();
    t2 && i2.add(t2);
  }, n = (e2, i2) => {
    if (!e2 || "object" != typeof e2) return;
    let { attrs: t2, marks: r, content: a } = e2;
    if (t2 && "object" == typeof t2 && s(t2.fontId, i2), Array.isArray(r)) for (let e3 of r) {
      if (!e3 || "object" != typeof e3) continue;
      let { type: t3, attrs: n2 } = e3;
      "textStyle" === t3 && n2 && "object" == typeof n2 && s(n2.fontId, i2);
    }
    if (Array.isArray(a)) for (let e3 of a) n(e3, i2);
  };
  t.collectContentFontIds = (e2) => {
    let i2 = /* @__PURE__ */ new Set();
    return n(e2, i2), [...i2].sort();
  };
}]);
