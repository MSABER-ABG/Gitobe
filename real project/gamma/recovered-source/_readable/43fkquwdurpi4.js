;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "0b1c54ea-0974-4a7e-5da5-114bb4f07e2d");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 768169, (e) => {
  "use strict";
  e.i(388773).F, e.s([]);
}, 207487, (e, t, n) => {
  var r = e.r(262634), i = e.r(338402), o = e.r(640535);
  t.exports = function(e2, t2) {
    return o(i(e2), r(t2, 0, e2.length));
  };
}, 864618, (e, t, n) => {
  var r = e.r(262634), i = e.r(640535), o = e.r(636890);
  t.exports = function(e2, t2) {
    var n2 = o(e2);
    return i(n2, r(t2, 0, n2.length));
  };
}, 861967, (e, t, n) => {
  var r = e.r(207487), i = e.r(864618), o = e.r(448684), a = e.r(622986), l = e.r(372285);
  t.exports = function(e2, t2, n2) {
    return t2 = (n2 ? a(e2, t2, n2) : void 0 === t2) ? 1 : l(t2), (o(e2) ? r : i)(e2, t2);
  };
}, 968909, (e) => {
  "use strict";
  var t = e.i(524473), n = e.i(985960), r = e.i(242349);
  e.s(["G", 0, ({ url: e2, iconUrl: t2, connectorProvider: i }) => i ? t2 || (0, n.t)(i) : e2 ? (0, r.e)(e2) : t2, "X", 0, ({ url: e2, iconUrl: n2, connectorProvider: r2 }) => r2 ? t.fp : e2 ? t.U2 : n2 ? t.rq : t.fp]);
}, 70146, (e) => {
  "use strict";
  var t = e.i(357790), n = e.i(698380), r = e.i(297194), i = e.i(312965), o = e.i(391736), a = e.i(977581);
  let l = n.f.extend({ selectable: true, draggable: true, expandable: true, renderHTML({ node: e2 }) {
    let t2 = e2.attrs, { src: n2, tempUrl: o2, uploadStatus: a2 } = t2;
    return ["img", { src: a2 === r.f.Error ? "" : n2 || (o2?.startsWith("http") ? o2 : ""), alt: (0, i.l)(t2), meta: JSON.stringify(t2.meta), resize: JSON.stringify(t2.resize), ...t2.sourceId ? { "source-id": t2.sourceId } : {}, ...t2.upscale ? { upscale: t2.upscale } : {} }];
  }, parseHTML: () => [{ tag: "img[src]", getAttrs: (e2) => {
    let n2 = e2.getAttribute("src");
    return t.isGammaCDNUrl(n2) ? { src: n2 } : { tempUrl: n2 };
  } }], addAttributes: () => ({ id: /* @__PURE__ */ ((e2, t2 = "id") => ({ default: null, parseHTML: (n2) => {
    let r2 = n2.getAttribute(`data-${t2}`) ?? n2.getAttribute(t2);
    if (r2) return r2;
    let i2 = e2();
    return console.debug("[configureIdAttribute] generating id in parseHTML", i2), i2;
  } }))(o.v), src: {}, tempUrl: {}, uploadStatus: {}, meta: { ...(0, a.W)("meta") }, resize: { ...(0, a.W)("resize") }, sourceId: { default: null, parseHTML: (e2) => e2.getAttribute("source-id") || null, renderHTML: (e2) => e2.sourceId ? { "source-id": e2.sourceId } : {} }, upscale: { default: null, parseHTML: (e2) => e2.getAttribute("upscale") || null, renderHTML: (e2) => e2.upscale ? { upscale: e2.upscale } : {} } }) });
  e.s(["f", 0, l], 70146);
}, 423409, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), r = e.i(154374), i = e.i(297194), o = e.i(959022);
  e.i(817502);
  var a = e.i(59936), l = e.i(697240);
  e.s(["f", 0, (e2) => {
    let { node: s } = e2, { uploadStatus: u, sourceId: c } = s.attrs;
    return (0, t.jsx)(o.f, { children: (0, t.jsxs)(n.f, { "data-selection-ring": "inside", pos: "relative", overflow: "hidden", borderRadius: "md", w: "fit-content", css: { "--media-maxH": "8em" }, children: [u === i.f.Error ? (0, t.jsx)(l.a, { w: "12em", h: "6em" }) : (0, t.jsx)(a.f, { imageAttrs: s.attrs, "data-drag-handle": true }), u === i.f.Uploading && (0, t.jsx)(l.A, {}), u == i.f.Error && (0, t.jsx)(l.l, {}), c && (0, t.jsx)(r.n, { sourceId: c, pos: "absolute", top: "0.3em", insetEnd: "0.3em" })] }) });
  }]);
}, 619668, (e) => {
  "use strict";
  var t = e.i(871968);
  let n = { r: 235, g: 248, b: 255 }, r = { r: 255, g: 245, b: 255 }, i = { r: 107, g: 70, b: 193 }, o = { r: 43, g: 108, b: 176 }, a = { bg: (0, t.C)(n, r, 1), text: (0, t.C)(o, i, 1) };
  e.s(["F", 0, a, "s", 0, (e2, a2, l, s) => s ? { bg: "gray.50", text: "gray.600" } : { bg: (0, t.C)(n, r, e2 / Math.min(l, a2)), text: (0, t.C)(o, i, e2 / Math.min(l, a2)) }]);
}, 463518, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(969641), r = e.i(555145), i = e.i(818315), o = e.i(721455), a = e.i(148318), l = e.i(285042), s = e.i(704273), u = e.i(935020), c = e.i(887527), d = e.i(892194), f = e.i(500425), m = e.i(524473), h = e.i(575084), p = e.i(541075), g = e.i(358280), v = e.i(408122), b = e.i(191788), y = e.i(268236);
  e.i(144786);
  var w = e.i(275316), x = e.i(849187), E = e.i(204708);
  let C = { aiGenerated: { label: () => v.X._({ id: "O-LXs1" }), isAiGenerated: true, modelPickerFilter: (e2) => !e2.isVideoModel }, aiAnimation: { label: () => v.X._({ id: "BsbxjR" }), flag: "aiAnimations", isAiGenerated: true, modelPickerFilter: (e2) => !!e2.isVideoModel, badge: () => (0, t.jsx)(y.f, { badge: "beta" }) }, web: { label: () => v.X._({ id: "c8iFRc" }) }, auto: { label: () => v.X._({ id: "Dnn2XG" }), flag: "automatedImageProvider" }, pictographic: { label: () => v.X._({ id: "Xo8Ctl" }), flag: "aiImageProviderPictographic" }, pexels: { label: () => v.X._({ id: "Oi5M1y" }), flag: "aiImageProviderPexels" }, unsplash: { label: () => v.X._({ id: "Oi5M1y" }), flag: "aiImageProviderUnsplash" }, giphy: { label: () => v.X._({ id: "MK2yIS" }), flag: "aiImageProviderGiphy" }, none: { label: () => v.X._({ id: "svexkX" }) }, placeholder: { label: () => v.X._({ id: "UIgTRE" }) }, accentTheme: { label: (e2) => e2 ? v.X._({ id: "COXEr5" }) : v.X._({ id: "GeRTPY" }), isDisabled: (e2) => !e2 } }, S = (0, b.memo)(({ provider: e2, providerKey: v2, setProvider: b2, providerFilter: y2, hasAccentImages: S2, creditsPerImage: P, isDisabled: T, extraMenuItems: L, selectedLabel: I, selectedIcon: M }) => {
    let R = (0, x.S)("automatedImageProvider"), k = (0, d.W)("gray.200", "gray.700"), A = (0, d.W)("gray.500", "gray.400");
    return (0, t.jsxs)(o.k, { isLazy: true, matchWidth: true, children: [(0, t.jsx)(a.f, { as: n.f, variant: "plain", w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, t.jsx)(p.f, { icon: m.dH, size: "sm" }), isDisabled: T, leftIcon: M ? (0, t.jsx)(p.f, { icon: M, fixedWidth: true }) : e2.image ? (0, t.jsx)(i.f, { src: e2.image.src, w: "1.5em", h: "1.5em", objectFit: "contain" }) : e2.icon ? (0, t.jsx)(p.f, { icon: e2.icon, fixedWidth: true }) : void 0, boxShadow: "sm", size: "sm", children: (0, t.jsxs)(r.f, { spacing: 2, justify: "space-between", width: "100%", children: [(0, t.jsx)(c.f, { noOfLines: 1, as: "span", children: I ?? (null === e2 ? C.auto.label(S2) : C[v2]?.label(S2) || e2.label()) }), null != P && (0, t.jsxs)(r.f, { spacing: 1, children: [(0, t.jsx)(p.f, { icon: h.zz, size: "xs" }), (0, t.jsx)(c.f, { fontSize: "xs", children: (0, t.jsx)(g.O, { id: "dmarNt", values: { creditsPerImage: P } }) })] })] }) }), (0, t.jsx)(u.f, { children: (0, t.jsxs)(s.f, { maxH: "350px", overflowY: "auto", overflowX: "hidden", zIndex: "modalPopover", border: "1px solid", borderColor: k, children: [L, R && !y2 && (0, t.jsxs)(l.f, { onClick: () => b2("auto"), icon: (0, t.jsx)(p.f, { icon: f.GG, fixedWidth: true }), children: [C.auto.label(S2), (0, t.jsx)(c.f, { color: A, fontSize: "sm", children: (0, t.jsx)(g.O, { id: "bQcSlJ" }) })] }), Object.entries(E.S).map(([e3, { label: n2, icon: o2, description: a2, featureFlag: s2, image: u2 }]) => {
      if (y2 && !y2(e3)) return null;
      let { label: d2, flag: f2, badge: m2, isDisabled: h2 } = C[e3] || {};
      if (s2 && !w.h.get(s2) || f2 && !w.h.get(f2) || "pexels" === e3 && w.h.get("aiImageProviderPexels") && w.h.get("aiImageProviderUnsplash")) return null;
      let g2 = h2?.(S2);
      return (0, t.jsxs)(l.f, { onClick: () => b2(e3), icon: u2 ? (0, t.jsx)(i.f, { src: u2.src, w: "1.2em", h: "1.2em", objectFit: "contain" }) : o2 ? (0, t.jsx)(p.f, { icon: o2, fixedWidth: true }) : void 0, isDisabled: g2, opacity: g2 ? 0.5 : 1, children: [(0, t.jsxs)(r.f, { children: [(0, t.jsx)(c.f, { children: d2?.(S2) || n2(S2) }), m2 && m2()] }), a2 && (0, t.jsx)(c.f, { color: A, fontSize: "sm", children: a2() })] }, e3);
    })] }) })] });
  });
  S.displayName = "ImageProviderPicker", e.s(["k", 0, S, "n", 0, C]);
}, 711359, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(736386), r = e.i(214804);
  e.i(734710);
  var i = e.i(78387), o = e.i(468738), a = e.i(166179);
  e.s(["f", 0, ({ cardCount: e2, maxCards: l, maxCardsForCurrentPlan: s, getUpgradeForCardCount: u, generator: c, placement: d, surface: f, extraTrackingProps: m, trackShownOnSeen: h = false, isOfferVisible: p = true, docFormat: g }) => {
    let { openUpsellModal: v, product: b } = (0, n.l)(), y = (0, o.T)(), w = u(e2), x = !!w, E = !b, C = !!e2 && e2 > l, S = false !== (0, r.f)(p && C && w?.product === "plus", f), P = e2 > s && e2 <= l, T = { generator: c, generatorVersion: c, placement: d ?? null, currentProduct: b ?? "free", cardCount: e2, maxCardsForCurrentPlan: s, cardOverageCountForCurrentPlan: e2 - s, maxCards: l, capped: C, targetProduct: w?.product ?? null, targetFeature: w?.feature ?? null, ...m }, L = (0, t.useRef)(T);
    L.current = T;
    let I = (0, t.useRef)(false);
    (0, t.useEffect)(() => {
      C && x || (I.current = false);
    }, [C, x]), (0, t.useEffect)(() => {
      let e3 = L.current;
      C && x ? h || y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_SHOWN, e3) : C ? y?.track(i.o.AI_GENERATE_CARD_COUNT_MAX_CARDS_ERROR_SHOWN, e3) : P && y?.track(i.o.AI_GENERATE_CARD_COUNT_LENIENCY_APPLIED, e3);
    }, [C, x, P, y, h]);
    let M = (0, t.useCallback)(() => {
      v({ segmentEvent: i.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, targetFeature: E ? null : w?.feature ?? null, upsellLocation: "aiGenerateLonger", cardCount: S && e2 <= a.a ? void 0 : e2, docFormat: g, eventProperties: d ? { generator: c, placement: d } : { generator: c } });
    }, [v, E, w?.feature, c, d, e2, S, g]), R = (0, t.useCallback)(() => {
      y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_DISMISSED, L.current);
    }, [y]), k = (0, t.useCallback)(() => {
      C && x && !I.current && (I.current = true, y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_SHOWN, L.current));
    }, [y, x, C]);
    return { upgrade: w, isOverMaxCards: C, showNeutralUpgradeCopy: S, onUpgradeClick: M, onDismiss: R, trackShown: k };
  }]);
}, 660632, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var n = e.i(849187), r = e.i(736386), i = e.i(468738), o = e.i(78387), a = e.i(166179);
  e.s(["f", 0, ({ cardCount: e2, maxCards: l, generator: s }) => {
    let { product: u } = (0, r.l)(), c = (0, i.T)(), d = (0, t.useRef)(false), f = (0, a.j)((0, n.S)("freePlanCardLimit"));
    (0, t.useEffect)(() => {
      !c || u || e2 <= f || d.current || (d.current = true, c.track(o.o.AI_GENERATE_CARD_COUNT_FREE_LIMIT_EXCEEDED, { generator: s, generatorVersion: s, currentProduct: "free", cardCount: e2, maxCards: l, capped: e2 > l }));
    }, [c, e2, f, s, l, u]);
  }]);
}, 359321, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(185340);
  var n = e.i(727961), r = e.i(158046);
  e.i(615835);
  var i = e.i(25747);
  e.s(["f", 0, () => {
    let { currentWorkspace: e2 } = (0, i.G)(), { data: o, loading: a, error: l } = (0, n.MZ)({ variables: { workspaceId: null, archived: false }, fetchPolicy: "cache-first", nextFetchPolicy: "cache-only" }), { data: s, loading: u, error: c } = (0, n.MZ)({ variables: { workspaceId: e2?.id, archived: false }, skip: !e2, fetchPolicy: "cache-first", nextFetchPolicy: "cache-only" }), d = (0, t.useMemo)(() => o?.themes || [], [o?.themes]), f = (0, t.useMemo)(() => s?.themes || [], [s?.themes]), m = (0, t.useMemo)(() => [...d, ...f].sort(r.B), [d, f]);
    return { loaded: !!o && (!e2 || !!s) && !a && !u && !l && !c, globalThemes: d, workspaceThemes: f, allThemes: m, loading: a || u };
  }]);
}, 820786, (e) => {
  "use strict";
  var t = e.i(861967), n = e.i(191788);
  e.i(418755), e.i(957631), e.i(359227), e.i(25747);
  var r = e.i(792565), i = e.i(89699);
  let o = "recentlySelectedThemes";
  function a() {
    try {
      let e2 = i.m.getItem(o);
      if (!e2) return [];
      let t2 = JSON.parse(e2);
      return Array.isArray(t2) ? t2 : [];
    } catch {
      return [];
    }
  }
  e.s(["C", 0, function(e2) {
    let t2 = [e2, ...a().filter((t3) => t3 !== e2)].slice(0, 5);
    i.m.setItem(o, JSON.stringify(t2));
  }, "U", 0, (e2, n2) => {
    let r2 = new Set(e2), i2 = /* @__PURE__ */ new Set(), o2 = [], a2 = (e3) => {
      !(!e3 || i2.has(e3)) && r2.has(e3) && (i2.add(e3), o2.push(e3));
    };
    for (let e3 of (a2(n2.currentThemeId), a2(n2.workspaceDefaultThemeId), n2.recentThemeIds ?? [])) a2(e3);
    if (null != n2.count) {
      let r3 = e2.filter((e3) => !i2.has(e3)), a3 = (0, t.default)(r3, n2.count - o2.length);
      return o2.push(...a3), o2.slice(0, n2.count);
    }
    return o2;
  }, "S", 0, a, "e", 0, () => {
    let [e2, t2] = (0, r.j)(o, []), i2 = (0, n.useCallback)((n2) => {
      t2([n2, ...e2.filter((e3) => e3 != n2)].slice(0, 5));
    }, [e2, t2]);
    return { localThemeHistory: e2, addToLocalThemeHistory: i2 };
  }]);
}, 26272, 492391, (e) => {
  "use strict";
  var t, n = e.i(191788), r = e.i(91956), i = e.i(63120), o = e.i(457947), a = e.i(198311), l = e.i(287301), s = e.i(730943);
  function u(e2, t2) {
    let n2;
    return (...r2) => {
      window.clearTimeout(n2), n2 = window.setTimeout(() => e2(...r2), t2);
    };
  }
  let c = ["x", "y", "top", "bottom", "left", "right", "width", "height"];
  var d = e.i(382149), f = (0, n.createContext)(void 0), m = (0, n.createContext)(void 0);
  function h() {
    let e2 = (0, n.useContext)(f);
    if (!e2) throw Error("Sheet context error");
    return e2;
  }
  var p = "calc(100% - env(safe-area-inset-top) - 34px)", g = "u" < typeof window, v = { ease: "easeOut", duration: 0.2 }, b = { ease: "linear", duration: 0.01 }, y = 0.6, w = 1200, x = g ? n.useEffect : n.useLayoutEffect;
  function E(e2, t2) {
    return t2 ? e2.base : { ...e2.base, ...e2.decorative };
  }
  function C(e2) {
    return (t2) => {
      e2.forEach((e3) => {
        "function" == typeof e3 ? e3(t2) : e3 && (e3.current = t2);
      });
    };
  }
  function S(e2) {
    var t2;
    return "u" > typeof window && null != window.navigator && e2.test((null == (t2 = window.navigator.userAgentData) ? void 0 : t2.platform) || window.navigator.platform);
  }
  function P(e2) {
    let t2 = null;
    return () => (null == t2 && (t2 = e2()), t2);
  }
  var T = P(function() {
    return S(/^Mac/i);
  }), L = P(function() {
    return S(/^iPhone/i);
  }), I = P(function() {
    return S(/^iPad/i) || T() && navigator.maxTouchPoints > 1;
  }), M = P(function() {
    return L() || I();
  }), R = /* @__PURE__ */ new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
  function k(e2) {
    return e2 instanceof HTMLInputElement && !R.has(e2.type) || e2 instanceof HTMLTextAreaElement || e2 instanceof HTMLElement && e2.isContentEditable;
  }
  function A() {
    return "u" > typeof window && window.isSecureContext;
  }
  function j(e2, t2, n2) {
    return Math.min(Math.max(e2, t2), n2);
  }
  function _(e2) {
    let t2 = (0, n.useRef)(void 0);
    return x(() => {
      t2.current = e2;
    }), (0, n.useCallback)((...e3) => {
      let n2 = t2.current;
      return null == n2 ? void 0 : n2(...e3);
    }, []);
  }
  var H = 0, O = null;
  function z(e2 = {}) {
    let { containerRef: t2, isEnabled: r2 = true, debounceDelay: i2 = 100, visualViewportThreshold: o2 = 100 } = e2, [a2, l2] = (0, n.useState)({ isVisible: false, height: 0 }), s2 = (0, n.useRef)(null), u2 = (0, n.useRef)(null);
    return (0, n.useEffect)(() => {
      let e3 = window.visualViewport, n2 = A() && "virtualKeyboard" in navigator ? navigator.virtualKeyboard : null;
      function a3(e4) {
        let r3 = (null == t2 ? void 0 : t2.current) || document.documentElement;
        n2 ? r3.style.setProperty("--keyboard-inset-height", `env(keyboard-inset-height, ${e4}px)`) : r3.style.setProperty("--keyboard-inset-height", `${e4}px`);
      }
      function c2(e4) {
        l2((t3) => t3.isVisible === e4.isVisible && t3.height === e4.height ? t3 : e4);
      }
      function d2() {
        s2.current = null, a3(0), c2({ isVisible: false, height: 0 });
      }
      if (!r2) return void d2();
      function f2() {
        u2.current && clearTimeout(u2.current), u2.current = setTimeout(() => {
          let t3 = V() ?? s2.current;
          if (!(t3 && k(t3))) return void d2();
          if (s2.current = t3, null == n2 ? void 0 : n2.overlaysContent) {
            let e4 = n2.boundingRect.height;
            a3(e4), c2({ isVisible: true, height: e4 });
            return;
          }
          if (e3) {
            let t4 = window.innerHeight - e3.height;
            if (t4 > o2) {
              a3(t4), c2({ isVisible: true, height: t4 });
              return;
            }
          }
          d2();
        }, i2);
      }
      function m2(e4) {
        e4.target instanceof HTMLElement && k(e4.target) && (s2.current = e4.target, f2());
      }
      function h2() {
        requestAnimationFrame(() => {
          s2.current = V(), f2();
        });
      }
      return document.addEventListener("focusin", m2), document.addEventListener("focusout", h2), e3 && (e3.addEventListener("resize", f2), e3.addEventListener("scroll", f2)), n2 && (0 === H && (O = n2.overlaysContent, n2.overlaysContent = true), H++, n2.addEventListener("geometrychange", f2)), s2.current = V(), f2(), () => {
        document.removeEventListener("focusin", m2), document.removeEventListener("focusout", h2), e3 && (e3.removeEventListener("resize", f2), e3.removeEventListener("scroll", f2)), n2 && (n2.removeEventListener("geometrychange", f2), 0 === (H = Math.max(0, H - 1)) && (n2.overlaysContent = O ?? false, O = null)), u2.current && clearTimeout(u2.current), d2();
      };
    }, [i2, r2, o2]), { keyboardHeight: a2.height, isKeyboardOpen: a2.isVisible };
  }
  function V() {
    var e2;
    let t2 = document.activeElement;
    for (; t2 instanceof HTMLElement && (null == (e2 = t2.shadowRoot) ? void 0 : e2.activeElement); ) t2 = t2.shadowRoot.activeElement;
    return t2 && k(t2) ? t2 : null;
  }
  function N(e2, t2) {
    return parseInt(e2.getPropertyValue(t2).replace("px", "").trim(), 10) || 0;
  }
  function D(e2) {
    let t2 = document.querySelector(`#${e2}`);
    t2 && (document.querySelector("body").style.removeProperty("background-color"), t2.style.removeProperty("overflow"), t2.style.removeProperty("transition-timing-function"), t2.style.removeProperty("transition-property"), t2.style.removeProperty("transition-duration"), t2.style.removeProperty("transform-origin"), t2.style.removeProperty("transform"), t2.style.removeProperty("border-top-right-radius"), t2.style.removeProperty("border-top-left-radius"));
  }
  function Y(...e2) {
    return (...t2) => {
      for (let n2 of e2) "function" == typeof n2 && n2(...t2);
    };
  }
  var W = "u" > typeof document && window.visualViewport;
  function G(e2, t2) {
    if (!e2) return false;
    let n2 = window.getComputedStyle(e2), r2 = /(auto|scroll)/.test(n2.overflow + n2.overflowX + n2.overflowY);
    return r2 && t2 && (r2 = e2.scrollHeight !== e2.clientHeight || e2.scrollWidth !== e2.clientWidth), r2;
  }
  function $(e2, t2) {
    let n2 = e2;
    for (G(n2, t2) && (n2 = n2.parentElement); n2 && !G(n2, t2); ) n2 = n2.parentElement;
    return n2 || document.scrollingElement || document.documentElement;
  }
  var U = 0;
  function X(e2, t2, n2) {
    let r2 = e2.style[t2];
    return e2.style[t2] = n2, () => {
      e2.style[t2] = r2;
    };
  }
  function F(e2, t2, n2, r2) {
    return e2.addEventListener(t2, n2, r2), () => {
      e2.removeEventListener(t2, n2, r2);
    };
  }
  function B(e2) {
    let t2 = document.scrollingElement || document.documentElement;
    for (; e2 && e2 !== t2; ) {
      let t3 = $(e2);
      if (t3 !== document.documentElement && t3 !== document.body && t3 !== e2) {
        let n2 = t3.getBoundingClientRect().top, r2 = e2.getBoundingClientRect().top;
        e2.getBoundingClientRect().bottom > t3.getBoundingClientRect().bottom + 24 && (t3.scrollTop += r2 - n2);
      }
      e2 = t3.parentElement;
    }
  }
  function q(e2) {
    return e2 > 0 ? 1 : e2 < 0 ? -1 : 0;
  }
  function K(e2) {
    return e2.slice().sort((e3, t2) => e3.snapValueY - t2.snapValueY);
  }
  function J(e2, t2) {
    return e2.reduce((e3, n2) => Math.abs(n2.snapValueY - t2) < Math.abs(e3.snapValueY - t2) ? n2 : e3);
  }
  function Z(e2, t2) {
    let n2 = K(e2);
    for (let e3 = n2.length - 1; e3 >= 0; e3--) if (n2[e3].snapValueY < t2) return n2[e3];
    return null;
  }
  function Q(e2, t2) {
    let n2 = K(e2);
    for (let e3 = 0; e3 < n2.length; e3++) if (n2[e3].snapValueY > t2) return n2[e3];
    return null;
  }
  var ee = { base: { position: "fixed", top: 0, bottom: 0, left: 0, right: 0, overflow: "hidden", pointerEvents: "none" }, decorative: {} }, et = { base: { zIndex: 1, position: "fixed", top: 0, left: 0, width: "100%", height: "100%", touchAction: "none", userSelect: "none" }, decorative: { backgroundColor: "rgba(0, 0, 0, 0.2)", border: "none", WebkitTapHighlightColor: "transparent" } }, en = { base: { zIndex: 2, position: "absolute", left: 0, bottom: 0, width: "100%", pointerEvents: "auto", display: "flex", flexDirection: "column" }, decorative: { backgroundColor: "#fff", borderTopRightRadius: "8px", borderTopLeftRadius: "8px", boxShadow: "0px -2px 16px rgba(0, 0, 0, 0.3)" } }, er = { base: { width: "100%" }, decorative: {} }, ei = { base: { width: "100%", position: "relative" }, decorative: { height: "40px", display: "flex", alignItems: "center", justifyContent: "center" } }, eo = { base: { display: "flex" }, decorative: {} }, ea = { base: { display: "inline-block" }, decorative: { width: "18px", height: "4px", borderRadius: "99px", backgroundColor: "#ddd" } }, el = { base: { minHeight: "0px", position: "relative", flexGrow: 1, display: "flex", flexDirection: "column" }, decorative: {} }, es = { base: { height: "100%", overflowY: "auto", overscrollBehaviorY: "none" }, decorative: {} }, eu = (0, n.forwardRef)(({ avoidKeyboard: e2 = true, children: h2, className: p2 = "", detent: C2 = "default", disableDismiss: S2 = false, disableDrag: P2 = false, disableScrollLocking: T2 = false, dragCloseThreshold: L2 = y, dragVelocityThreshold: I2 = w, initialSnap: R2, isOpen: A2, modalEffectRootId: H2, modalEffectThreshold: O2, mountPoint: V2, prefersReducedMotion: G2 = false, snapPoints: et2, style: en2, tweenConfig: er2 = v, unstyled: ei2 = false, onOpenStart: eo2, onOpenEnd: ea2, onClose: el2, onCloseStart: es2, onCloseEnd: eu2, onSnap: ec2, onDrag: ed2, onDragStart: ef2, onDragEnd: em2, ...eh2 }, ep2) => {
    let [eg2, ev2] = (function({ debounce: e3, scroll: t2, polyfill: r2, offsetSize: i2 } = { debounce: 0, scroll: false, offsetSize: false }) {
      var o2, a2, l2;
      let s2 = r2 || ("u" < typeof window ? class {
      } : window.ResizeObserver);
      if (!s2) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
      let [d2, f2] = (0, n.useState)({ left: 0, top: 0, width: 0, height: 0, bottom: 0, right: 0, x: 0, y: 0 }), m2 = (0, n.useRef)({ element: null, scrollContainers: null, resizeObserver: null, lastBounds: d2, orientationHandler: null }), h3 = e3 ? "number" == typeof e3 ? e3 : e3.scroll : null, p3 = e3 ? "number" == typeof e3 ? e3 : e3.resize : null, g2 = (0, n.useRef)(false);
      (0, n.useEffect)(() => (g2.current = true, () => void (g2.current = false)));
      let [v2, b2, y2] = (0, n.useMemo)(() => {
        let e4 = () => {
          let e5, t3;
          if (!m2.current.element) return;
          let { left: n2, top: r3, width: o3, height: a3, bottom: l3, right: s3, x: u2, y: d3 } = m2.current.element.getBoundingClientRect(), h4 = { left: n2, top: r3, width: o3, height: a3, bottom: l3, right: s3, x: u2, y: d3 };
          m2.current.element instanceof HTMLElement && i2 && (h4.height = m2.current.element.offsetHeight, h4.width = m2.current.element.offsetWidth), Object.freeze(h4), g2.current && (e5 = m2.current.lastBounds, t3 = h4, !c.every((n3) => e5[n3] === t3[n3])) && f2(m2.current.lastBounds = h4);
        };
        return [e4, p3 ? u(e4, p3) : e4, h3 ? u(e4, h3) : e4];
      }, [f2, i2, h3, p3]);
      function w2() {
        m2.current.scrollContainers && (m2.current.scrollContainers.forEach((e4) => e4.removeEventListener("scroll", y2, true)), m2.current.scrollContainers = null), m2.current.resizeObserver && (m2.current.resizeObserver.disconnect(), m2.current.resizeObserver = null), m2.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", m2.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", m2.current.orientationHandler));
      }
      function x2() {
        m2.current.element && (m2.current.resizeObserver = new s2(y2), m2.current.resizeObserver.observe(m2.current.element), t2 && m2.current.scrollContainers && m2.current.scrollContainers.forEach((e4) => e4.addEventListener("scroll", y2, { capture: true, passive: true })), m2.current.orientationHandler = () => {
          y2();
        }, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", m2.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", m2.current.orientationHandler));
      }
      return o2 = y2, a2 = !!t2, (0, n.useEffect)(() => {
        if (a2) return window.addEventListener("scroll", o2, { capture: true, passive: true }), () => void window.removeEventListener("scroll", o2, true);
      }, [o2, a2]), l2 = b2, (0, n.useEffect)(() => (window.addEventListener("resize", l2), () => void window.removeEventListener("resize", l2)), [l2]), (0, n.useEffect)(() => {
        w2(), x2();
      }, [t2, y2, b2]), (0, n.useEffect)(() => w2, []), [(e4) => {
        e4 && e4 !== m2.current.element && (w2(), m2.current.element = e4, m2.current.scrollContainers = (function e5(t3) {
          let n2 = [];
          if (!t3 || t3 === document.body) return n2;
          let { overflow: r3, overflowX: i3, overflowY: o3 } = window.getComputedStyle(t3);
          return [r3, i3, o3].some((e6) => "auto" === e6 || "scroll" === e6) && n2.push(t3), [...n2, ...e5(t3.parentElement)];
        })(e4), x2());
      }, d2, v2];
    })(), eb2 = (0, n.useRef)(null), ey2 = Math.round(ev2.height), ew2 = (0, n.useRef)(0);
    ew2.current = ey2;
    let [ex, eE] = (0, n.useState)(R2), { windowHeight: eC } = (function() {
      let [e3, t2] = (0, n.useState)(() => ({ windowHeight: g ? 0 : window.innerHeight, windowWidth: g ? 0 : window.innerWidth }));
      return x(() => {
        function e4() {
          t2({ windowHeight: window.innerHeight, windowWidth: window.innerWidth });
        }
        return e4(), window.addEventListener("resize", e4), () => {
          window.removeEventListener("resize", e4);
        };
      }, []), e3;
    })(), eS = ey2 > 0 ? ey2 : eC, eP = (0, r.f)(eS), eT = (0, i.f)(eP, (e3) => Math.max(ey2 - e3, 0)), eL = (0, i.f)(eP, (e3) => j(1 - e3 / eS, 0, 1)), eI = (0, r.f)(0), eM = (0, o.f)(), eR = { type: "tween", ...G2 || eM ? b : er2 }, ek = (0, i.f)(eP, (e3) => e3 + 2 >= eS ? -1 : (null == en2 ? void 0 : en2.zIndex) ?? 9999), eA = (0, i.f)(eP, (e3) => e3 + 2 >= eS ? "hidden" : "visible"), ej = (0, n.useMemo)(() => et2 && ey2 > 0 ? (function({ snapPointsProp: e3, sheetHeight: t2 }) {
      if (0 !== e3[0] && (console.error(`First snap point should be 0 to ensure the sheet can be fully closed. Got: [${e3.join(", ")}]`), e3.unshift(0)), 1 !== e3[e3.length - 1] && (console.error(`Last snap point should be 1 to ensure the sheet can be fully opened. Got: [${e3.join(", ")}]`), e3.push(1)), t2 <= 0) return console.error(`Sheet height is ${t2}, cannot compute snap points. Make sure the sheet is mounted and has a valid height.`), [];
      let n2 = e3.map((e4) => e4 > 0 && e4 <= 1 ? Math.round(e4 * t2) : e4 < 0 ? t2 + e4 : e4);
      return console.assert((function(e4) {
        for (let t3 = 0; t3 < e4.length; t3++) if (e4[t3 + 1] < e4[t3]) return false;
        return true;
      })(n2), `Snap points need to be in ascending order got: [${e3.join(", ")}]`), n2.forEach((e4) => {
        (e4 < 0 || e4 > t2) && console.warn(`Snap point ${e4} is outside of the sheet height ${t2}. This can cause unexpected behavior. Consider adjusting your snap points.`);
      }), n2.includes(t2) || (console.warn("Snap points do not include the sheet height.Please include `1` as the last snap point or it will be included automatically.This is to ensure the sheet can be fully opened."), n2.push(t2)), n2.map((e4, n3) => ({ snapIndex: n3, snapValue: e4, snapValueY: t2 - e4 }));
    })({ sheetHeight: ey2, snapPointsProp: et2 }) : [], [ey2, null == et2 ? void 0 : et2.join("")]), e_ = _((e3) => {
      eE(e3), null == ec2 || ec2(e3);
    }), eH = _((e3) => et2 && ej ? e3 < 0 || e3 >= ej.length ? (console.warn(`Invalid snap index ${e3}. Snap points are: [${et2.join(", ")}] and their computed values are: [${ej.map((e4) => e4.snapValue).join(", ")}]`), null) : ej[e3] : null), eO = _(async (e3) => {
      if (!et2) return void console.warn("Snapping is not possible without `snapPoints` prop.");
      let t2 = eH(e3);
      null === t2 ? console.warn(`Invalid snap index ${e3}.`) : 0 === e3 ? el2() : await (0, l.G)(eP, t2.snapValueY, { ...eR, onComplete: () => e_(e3) });
    }), ez = (function({ isEnabled: e3, containerRef: t2, onWillOpenKeyboard: r2, onDidOpenKeyboard: i2 }) {
      let [o2, a2] = (0, n.useState)(null), l2 = z({ isEnabled: e3, containerRef: t2 }), s2 = _(async (e4) => {
        var n2;
        let i3 = e4.target;
        k(i3) && (null == (n2 = t2.current) ? void 0 : n2.contains(i3)) && (await (null == r2 ? void 0 : r2(e4)), a2(i3));
      }), u2 = _((e4) => {
        o2 === e4.target && a2(null);
      });
      return (0, n.useEffect)(() => {
        if (e3) return document.addEventListener("focusin", s2), document.addEventListener("focusout", u2), () => {
          document.removeEventListener("focusin", s2), document.removeEventListener("focusout", u2);
        };
      }, [e3]), (0, n.useEffect)(() => {
        let n2 = t2.current;
        e3 && o2 && n2 && l2.isKeyboardOpen && requestAnimationFrame(() => {
          null == i2 || i2(o2);
        });
      }, [e3, l2.isKeyboardOpen, o2]), l2;
    })({ isEnabled: A2 && e2, containerRef: eb2, onWillOpenKeyboard: async () => {
      let e3 = ej[ej.length - 1];
      e3 && e3.snapIndex !== ex && (await (0, l.G)(eP, e3.snapValueY, eR), e_(e3.snapIndex));
    }, onDidOpenKeyboard: (e3) => {
      let t2 = eb2.current;
      if (!t2) return;
      let n2 = e3.getBoundingClientRect(), r2 = t2.getBoundingClientRect(), i2 = t2.querySelector(".react-modal-sheet-content-scroller"), o2 = Math.max(n2.top - r2.top + i2.scrollTop - n2.height, 0);
      requestAnimationFrame(() => {
        i2.scrollTo({ top: o2, behavior: "smooth" });
      });
    } }).isKeyboardOpen || P2, eV = _(() => {
      var e3;
      let t2 = document.activeElement;
      t2 && k(t2) && (null == (e3 = eb2.current) ? void 0 : e3.contains(t2)) && t2.blur();
    }), eN = _((e3, t2) => {
      eV(), null == ef2 || ef2(e3, t2);
    }), eD = _((e3, t2) => {
      null == ed2 || ed2(e3, t2);
      let n2 = eP.get(), r2 = eP.getVelocity();
      r2 > 0 && eI.set(10), r2 < 0 && eI.set(-10), eP.set(Math.max(n2 + t2.delta.y, 0));
    }), eY = _((e3, t2) => {
      eV(), null == em2 || em2(e3, t2);
      let n2 = eP.get(), r2 = (function({ y: e4, info: t3, sheetHeight: n3, snapPoints: r3, dragVelocityThreshold: i3, dragCloseThreshold: o2 }) {
        let a2 = Math.max(2e3, i3), l2 = t3.offset.y, s2 = t3.delta.y, u2 = t3.velocity.y, c2 = j(e4 + 0.2 * u2, 0, n3), d2 = Math.abs(u2), f2 = (function({ offsetY: e5, velocityY: t4, deltaY: n4 }) {
          if (Math.abs(t4) > 50) return q(t4);
          let r4 = q(e5);
          return 0 !== r4 ? r4 : q(n4);
        })({ offsetY: l2, velocityY: u2, deltaY: s2 }), m2 = d2 > i3;
        if (0 === r3.length) return m2 ? { yTo: f2 < 0 ? 0 : n3, snapIndex: void 0 } : { yTo: c2 < 0 + (n3 - 0) * o2 ? 0 : n3, snapIndex: void 0 };
        let h3 = J(r3, e4);
        if (!m2 && 20 > Math.abs(l2) || !m2 && 24 > Math.abs(e4 - h3.snapValueY)) return { yTo: h3.snapValueY, snapIndex: h3.snapIndex };
        if (d2 > a2) {
          let e5 = f2 < 0 ? 0 : n3, t4 = J(r3, e5);
          return { yTo: e5, snapIndex: t4.snapIndex };
        }
        if (m2) {
          let t4 = f2 < 0 ? Z(r3, e4) : Q(r3, e4), i4 = J(r3, f2 < 0 ? 0 : n3), o3 = t4 ?? i4;
          return { yTo: o3.snapValueY, snapIndex: o3.snapIndex };
        }
        let p3 = K(r3)[0], g2 = K(r3)[r3.length - 1], v2 = Z(r3, e4) ?? p3, b2 = Q(r3, e4) ?? g2;
        if (v2.snapIndex === b2.snapIndex) return { yTo: v2.snapValueY, snapIndex: v2.snapIndex };
        let y2 = b2.snapValueY - v2.snapValueY, w2 = y2 > 0 ? (e4 - v2.snapValueY) / y2 : 0, x2 = h3;
        if (f2 > 0 ? x2 = w2 > 0.35 ? b2 : v2 : f2 < 0 && (x2 = w2 < 0.65 ? v2 : b2), d2 > 200) {
          let t4 = J(r3, c2);
          Math.abs(t4.snapValueY - e4) < Math.abs(x2.snapValueY - e4) && (x2 = t4);
        }
        return { yTo: x2.snapValueY, snapIndex: x2.snapIndex };
      })({ y: n2, info: t2, sheetHeight: ey2, dragCloseThreshold: L2, snapPoints: ej, dragVelocityThreshold: I2 }), i2 = r2.yTo;
      if (S2 && i2 + 1 >= ey2) {
        let e4 = ej.find((e5) => e5.snapValue > 0);
        e4 ? (i2 = e4.snapValueY, e_(e4.snapIndex)) : i2 = n2;
      } else void 0 !== r2.snapIndex && e_(r2.snapIndex);
      (0, l.G)(eP, i2, eR), i2 + 1 >= ey2 && !S2 && el2(), eI.set(0);
    });
    !(function({ y: e3, detent: t2, rootId: r2, sheetHeight: i2, snapPoints: o2, startThreshold: a2 }) {
      let l2 = (function() {
        let [e4] = (0, n.useState)(() => {
          let e5 = { top: 0, left: 0, right: 0, bottom: 0 };
          if (g) return e5;
          let t3 = document.querySelector(":root");
          if (!t3) return e5;
          t3.style.setProperty("--rms-sat", "env(safe-area-inset-top)"), t3.style.setProperty("--rms-sal", "env(safe-area-inset-left)"), t3.style.setProperty("--rms-sar", "env(safe-area-inset-right)"), t3.style.setProperty("--rms-sab", "env(safe-area-inset-bottom)");
          let n2 = getComputedStyle(t3), r3 = N(n2, "--rms-sat"), i3 = N(n2, "--rms-sal"), o3 = N(n2, "--rms-sar"), a3 = N(n2, "--rms-sab");
          return t3.style.removeProperty("--rms-sat"), t3.style.removeProperty("--rms-sal"), t3.style.removeProperty("--rms-sar"), t3.style.removeProperty("--rms-sab"), { top: r3, left: i3, right: o3, bottom: a3 };
        });
        return e4;
      })().top, s2 = r2;
      s2 && "full" === t2 && (console.warn('Using "full" detent with modal effect is not supported.'), s2 = void 0);
      let u2 = _((e4) => {
        if (!s2) return;
        let t3 = Math.max(0, 1 - e4 / i2), n2 = o2.length > 1 ? o2[o2.length - 2] : void 0;
        if (void 0 !== n2) {
          let r4 = n2.snapValueY;
          t3 = e4 <= r4 ? (r4 - e4) / r4 : 0;
        }
        if (void 0 !== a2) {
          let n3 = i2 - Math.min(Math.floor(a2 * i2), i2);
          t3 = e4 <= n3 ? (n3 - e4) / n3 : 0;
        }
        t3 = Math.max(0, Math.min(1, t3));
        let r3 = window.innerWidth;
        !(function(e5, t4) {
          let n3 = document.querySelector(`#${e5}`);
          if (!n3) return;
          let { scale: r4, translateY: i3, borderRadius: o3 } = t4;
          n3.style.transform = `scale(${r4}) translate3d(0, ${i3}px, 0)`, n3.style.borderTopRightRadius = `${o3}px`, n3.style.borderTopLeftRadius = `${o3}px`;
        })(s2, { scale: (0, d.f)(t3, [0, 1], [1, (r3 - 16) / r3]), translateY: (0, d.f)(t3, [0, 1], [0, 24 + l2]), borderRadius: (0, d.f)(t3, [0, 1], [0, 10]) });
      }), c2 = _(() => {
        s2 && e3.get() + 5 >= i2 && D(s2);
      });
      (0, n.useEffect)(() => {
        if (!s2) return;
        let t3 = e3.on("animationStart", () => {
          var e4;
          let t4;
          s2 && (e4 = s2, (t4 = document.querySelector(`#${e4}`)) && (document.querySelector("body").style.backgroundColor = "#000000", t4.style.overflow = "hidden", t4.style.transitionTimingFunction = "cubic-bezier(0.32, 0.72, 0, 1)", t4.style.transitionProperty = "transform, border-radius", t4.style.transitionDuration = "0.5s", t4.style.transformOrigin = "center top"));
        }), n2 = e3.on("change", (e4) => {
          u2(e4);
        }), r3 = e3.on("animationComplete", c2), i3 = e3.on("animationCancel", c2);
        return () => {
          s2 && D(s2), t3(), n2(), r3(), i3();
        };
      }, [s2]);
    })({ y: eP, detent: C2, sheetHeight: ey2, snapPoints: ej, rootId: H2, startThreshold: O2 }), (function(e3 = {}) {
      let { isDisabled: n2 } = e3;
      x(() => {
        if (!n2) {
          let e4, n3, r2, i2, o2, a2;
          return 1 == ++U && (t = M() ? (n3 = 0, r2 = window.pageXOffset, i2 = window.pageYOffset, o2 = Y(X(document.documentElement, "paddingRight", `${window.innerWidth - document.documentElement.clientWidth}px`), X(document.documentElement, "overflow", "hidden"), X(document.body, "marginTop", `-${i2}px`)), window.scrollTo(0, 0), a2 = Y(F(document, "touchstart", (t2) => {
            var r3;
            ((e4 = $(null == (r3 = t2.composedPath()) ? void 0 : r3[0], true)) !== document.documentElement || e4 !== document.body) && (n3 = t2.changedTouches[0].pageY);
          }, { passive: false, capture: true }), F(document, "touchmove", (t2) => {
            if (void 0 === e4) return;
            if (!e4 || e4 === document.documentElement || e4 === document.body) return void t2.preventDefault();
            let r3 = t2.changedTouches[0].pageY, i3 = e4.scrollTop, o3 = e4.scrollHeight - e4.clientHeight;
            0 !== o3 && ((i3 <= 0 && r3 > n3 || i3 >= o3 && r3 < n3) && t2.preventDefault(), n3 = r3);
          }, { passive: false, capture: true }), F(document, "touchend", (e5) => {
            var t2;
            let n4 = null == (t2 = e5.composedPath()) ? void 0 : t2[0];
            k(n4) && n4 !== document.activeElement && (e5.preventDefault(), n4.style.transform = "translateY(-2000px)", n4.focus(), requestAnimationFrame(() => {
              n4.style.transform = "";
            }));
          }, { passive: false, capture: true }), F(document, "focus", (e5) => {
            var t2;
            let n4 = null == (t2 = e5.composedPath()) ? void 0 : t2[0];
            k(n4) && (n4.style.transform = "translateY(-2000px)", requestAnimationFrame(() => {
              n4.style.transform = "", W && (W.height < window.innerHeight ? requestAnimationFrame(() => {
                B(n4);
              }) : W.addEventListener("resize", () => B(n4), { once: true }));
            }));
          }, true), F(window, "scroll", () => {
            window.scrollTo(0, 0);
          })), () => {
            o2(), a2(), window.scrollTo(r2, i2);
          }) : Y(X(document.documentElement, "paddingRight", `${window.innerWidth - document.documentElement.clientWidth}px`), X(document.documentElement, "overflow", "hidden"))), () => {
            0 == --U && (null == t || t());
          };
        }
      }, [n2]);
    })({ isDisabled: T2 || !A2 });
    let eW = (function({ isOpen: e3, onClosed: t2, onOpening: r2, onOpen: i2, onClosing: o2 }) {
      let [a2, l2] = (0, n.useState)(e3 ? "opening" : "closed"), s2 = _(() => null == t2 ? void 0 : t2()), u2 = _(() => null == r2 ? void 0 : r2()), c2 = _(() => null == i2 ? void 0 : i2()), d2 = _(() => null == o2 ? void 0 : o2());
      return (0, n.useEffect)(() => {
        e3 && "closed" === a2 ? l2("opening") : e3 || "open" !== a2 && "opening" !== a2 || l2("closing");
      }, [e3, a2]), (0, n.useEffect)(() => {
        (async function() {
          switch (a2) {
            case "closed":
              await (null == s2 ? void 0 : s2());
              break;
            case "opening":
              await (null == u2 ? void 0 : u2()), l2("open");
              break;
            case "open":
              await (null == c2 ? void 0 : c2());
              break;
            case "closing":
              await (null == d2 ? void 0 : d2()), l2("closed");
          }
        })().catch((e4) => {
          console.error("Internal sheet state error:", e4);
        });
      }, [a2]), a2;
    })({ isOpen: A2, onOpen: async () => {
      if (null == eo2 || eo2(), await (function(e4, t3 = 50, n2 = 20) {
        return new Promise((r2) => {
          let i2 = 0, o2 = setInterval(() => {
            let t4 = document.getElementsByClassName(e4)[0];
            i2++, (t4 || i2 >= n2) && (clearInterval(o2), r2(t4));
          }, t3);
        });
      })("react-modal-sheet-container"), void 0 !== R2 && R2 > 0) for (let e4 = 0; e4 < 12 && 0 === ew2.current; e4++) await new Promise((e5) => setTimeout(e5, 16));
      let e3 = void 0 !== R2 ? eH(R2) : null, t2 = (null == e3 ? void 0 : e3.snapValueY) ?? 0;
      await (0, l.G)(eP, t2, eR), void 0 !== R2 && e_(R2), null == ea2 || ea2();
    }, onClosing: async () => {
      null == es2 || es2(), await (0, l.G)(eP, eS, eR), null == eu2 || eu2();
    } }), eG = { height: ey2, currentSnap: ex, snapPoints: ej, snapTo: eO, y: eP, yInverted: eT, yProgress: eL };
    (0, n.useImperativeHandle)(ep2, () => eG);
    let e$ = n.default.createElement(f.Provider, { value: { currentSnap: ex, detent: C2, disableDrag: ez, dragProps: { drag: "y", dragElastic: 0, dragMomentum: false, dragPropagation: false, onDrag: eD, onDragStart: eN, onDragEnd: eY }, indicatorRotation: eI, avoidKeyboard: e2, prefersReducedMotion: G2, sheetBoundsRef: eg2, sheetRef: eb2, unstyled: ei2, yProgress: eL, y: eP } }, n.default.createElement(a.f.div, { ...eh2, ref: ep2, "data-sheet-state": eW, className: `react-modal-sheet-root ${p2}`, style: { ...E(ee, ei2), zIndex: ek, visibility: eA, ...en2 } }, n.default.createElement(m.Provider, { value: eG }, "closed" !== eW ? h2 : null)));
    return g ? e$ : (0, s.createPortal)(e$, V2 ?? document.body);
  });
  eu.displayName = "Sheet";
  var ec = (0, n.forwardRef)(({ style: e2, className: t2 = "", unstyled: r2, ...i2 }, o2) => {
    let l2 = h(), s2 = !!i2.onClick || !!i2.onTap, u2 = s2 ? a.f.button : a.f.div, c2 = r2 ?? l2.unstyled, d2 = { opacity: l2.yProgress, ...E(et, c2), ...e2, pointerEvents: s2 ? "auto" : "none" };
    return n.default.createElement(u2, { ...i2, ref: o2, className: `react-modal-sheet-backdrop ${t2}`, style: d2 });
  });
  ec.displayName = "SheetBackdrop";
  var ed = (0, n.forwardRef)(({ children: e2, style: t2, className: r2 = "", unstyled: i2, ...o2 }, l2) => {
    let s2 = h(), u2 = { ...E(en, i2 ?? s2.unstyled), ...t2, y: s2.y };
    return "default" === s2.detent && (u2.height = p), "full" === s2.detent && (u2.height = "100%", u2.maxHeight = "100%"), "content" === s2.detent && (u2.height = "auto", u2.maxHeight = p), n.default.createElement(a.f.div, { ...o2, ref: C([l2, s2.sheetRef, s2.sheetBoundsRef]), className: `react-modal-sheet-container ${r2}`, style: u2 }, e2);
  });
  ed.displayName = "SheetContainer";
  var ef = { bottom: 0, top: 0, left: 0, right: 0 };
  function em() {
    return { ref: (0, n.useRef)(null), onMeasure: (0, n.useCallback)(() => ef, []) };
  }
  var eh = (0, n.forwardRef)(({ disableScroll: e2, disableDrag: t2, children: r2, style: i2, className: o2 = "", scrollClassName: l2 = "", scrollStyle: s2, scrollRef: u2 = null, unstyled: c2, ...d2 }, f2) => {
    let m2 = h(), p2 = em(), g2 = (function(e3 = {}) {
      let { debounceDelay: t3 = 32, isEnabled: r3 = true } = e3, i3 = (0, n.useRef)(null), [o3, a2] = (0, n.useState)(null), [l3, s3] = (0, n.useState)(void 0), u3 = (0, n.useMemo)(() => (e4) => {
        a2(e4);
      }, []), c3 = _((e4) => {
        let t4, { scrollTop: n2, scrollHeight: r4, clientHeight: i4 } = e4;
        if (!(r4 > i4)) {
          l3 && s3(void 0);
          return;
        }
        let o4 = n2 <= 0, a3 = Math.ceil(r4) - Math.ceil(n2) === Math.ceil(i4);
        t4 = o4 ? "top" : a3 ? "bottom" : "middle", e4.style.touchAction = o4 ? "pan-down" : "", t4 !== l3 && s3(t4);
      }), d3 = _((e4) => {
        if (e4.currentTarget instanceof HTMLElement) {
          let n2 = e4.currentTarget;
          i3.current && clearTimeout(i3.current), 0 === t3 ? c3(n2) : i3.current = setTimeout(() => c3(n2), t3);
        }
      }), f3 = _((e4) => {
        if (e4.currentTarget instanceof HTMLElement) {
          let t4 = e4.currentTarget;
          requestAnimationFrame(() => {
            c3(t4);
          });
        }
      });
      return (0, n.useEffect)(() => {
        if (o3 && r3) return c3(o3), o3.addEventListener("scroll", d3), o3.addEventListener("touchstart", f3), () => {
          i3.current && clearTimeout(i3.current), o3.removeEventListener("scroll", d3), o3.removeEventListener("touchstart", f3);
        };
      }, [o3, r3]), { scrollRef: u3, scrollPosition: l3 };
    })({ isEnabled: "function" == typeof e2 || !e2 }), v2 = "function" == typeof e2 ? e2({ scrollPosition: g2.scrollPosition, currentSnap: m2.currentSnap }) : !!e2, b2 = !v2 && g2.scrollPosition && "top" !== g2.scrollPosition, y2 = ("function" == typeof t2 ? t2({ scrollPosition: g2.scrollPosition, currentSnap: m2.currentSnap }) : !!t2) || b2 || m2.disableDrag || m2.disableDrag ? void 0 : m2.dragProps, w2 = c2 ?? m2.unstyled, x2 = { ...E(el, w2), ...i2 }, S2 = E(es, w2);
    return m2.avoidKeyboard && (S2.paddingBottom = A() ? "env(keyboard-inset-height, var(--keyboard-inset-height, 0px))" : "var(--keyboard-inset-height, 0px)"), v2 && (S2.overflowY = "clip"), void 0 !== y2 && (S2.touchAction = "pan-down"), n.default.createElement(a.f.div, { ...d2, ref: C([f2, p2.ref]), className: `react-modal-sheet-content ${o2}`, style: x2, ...y2, dragConstraints: p2.ref, onMeasureDragConstraints: p2.onMeasure }, n.default.createElement(a.f.div, { ref: C([g2.scrollRef, u2]), style: { ...S2, ...s2 }, className: `react-modal-sheet-content-scroller ${l2}` }, r2));
  });
  function ep({ style: e2, className: t2 = "", unstyled: r2, ...o2 }) {
    let l2 = h(), s2 = (0, i.f)(l2.indicatorRotation, (e3) => `translateX(2px) rotate(${e3}deg)`), u2 = (0, i.f)(l2.indicatorRotation, (e3) => `translateX(-2px) rotate(${-1 * e3}deg)`), c2 = r2 ?? l2.unstyled, d2 = { ...E(eo, c2), ...e2 }, f2 = E(ea, c2);
    return n.default.createElement("div", { className: `react-modal-sheet-drag-indicator-container ${t2}`, style: d2, ...o2 }, n.default.createElement(a.f.span, { className: "react-modal-sheet-drag-indicator", style: { ...f2, transform: s2 } }), n.default.createElement(a.f.span, { className: "react-modal-sheet-drag-indicator", style: { ...f2, transform: u2 } }));
  }
  eh.displayName = "SheetContent";
  var eg = (0, n.forwardRef)(({ children: e2, style: t2, disableDrag: r2, unstyled: i2, className: o2 = "", ...l2 }, s2) => {
    let u2 = h(), c2 = em(), d2 = r2 || u2.disableDrag ? void 0 : u2.dragProps, f2 = i2 ?? u2.unstyled, m2 = { ...E(er, f2), ...t2 }, p2 = E(ei, f2);
    return n.default.createElement(a.f.div, { ...l2, ref: C([s2, c2.ref]), style: m2, className: `react-modal-sheet-header-container ${o2}`, ...d2, dragConstraints: c2.ref, onMeasureDragConstraints: c2.onMeasure }, e2 || n.default.createElement("div", { className: "react-modal-sheet-header", style: p2 }, n.default.createElement(ep, null)));
  });
  eg.displayName = "SheetHeader";
  var ev = Object.assign(eu, { Container: ed, Header: eg, DragIndicator: ep, Content: eh, Backdrop: ec, useContext: function() {
    let e2 = (0, n.useContext)(m);
    if (!e2) throw Error("Sheet context error");
    return e2;
  } });
  e.s(["j", 0, ev, "w", 0, z], 492391);
  var eb = e.i(84118), ey = e.i(71015);
  let ew = (e2) => {
    let t2, { isKeyboardOpen: r2, keyboardHeight: i2 } = z({ isEnabled: true, visualViewportThreshold: 100 }), { focusInChat: o2 } = (0, ey.W)(), a2 = e2 ?? o2, [l2, s2] = (0, n.useState)(0), [u2, c2] = (0, n.useState)(0), [d2, f2] = (0, n.useState)(false), m2 = (0, n.useRef)(0), h2 = (0, n.useRef)(0), p2 = window.isSecureContext && "u" > typeof navigator && "virtualKeyboard" in navigator, g2 = (0, eb.m)();
    t2 = null !== g2 ? g2 : p2 ? Math.max(0, i2) : l2, (0, n.useEffect)(() => {
      a2 ? f2(true) : (0 === t2 || r2) && f2(false);
    }, [a2, t2, r2]);
    let v2 = d2 && !a2, b2 = null !== g2;
    (0, n.useEffect)(() => {
      if (p2 || b2) return;
      let t3 = window.visualViewport;
      if (!t3) return;
      let n2 = () => {
        let n3 = Math.max(window.innerHeight, t3.height);
        void 0 !== e2 && c2(Math.max(0, window.innerHeight - t3.height));
        let i3 = void 0 !== e2 && h2.current !== window.innerWidth;
        if (!r2 && !v2 && true !== e2 || i3) {
          h2.current = window.innerWidth, m2.current = n3, s2(i3 && r2 ? Math.max(0, n3 - t3.height) : 0);
          return;
        }
        n3 > m2.current && (m2.current = n3);
        let o3 = Math.max(0, m2.current - t3.height), a3 = void 0 !== e2 && o3 <= 100 ? 0 : o3;
        s2((e3) => e3 === a3 ? e3 : a3);
      };
      return n2(), void 0 !== e2 && window.addEventListener("resize", n2), t3.addEventListener("resize", n2), t3.addEventListener("scroll", n2), () => {
        void 0 !== e2 && window.removeEventListener("resize", n2), t3.removeEventListener("resize", n2), t3.removeEventListener("scroll", n2);
      };
    }, [r2, v2, p2, b2, e2]);
    let y2 = a2 || d2 ? t2 : 0, w2 = void 0 === e2 || b2 || p2 ? y2 : Math.min(y2, u2);
    return { heightPx: y2, insetPx: w2 };
  };
  e.s(["L", 0, () => ew().insetPx, "P", 0, ew], 26272);
}, 154374, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), r = e.i(818315), i = e.i(892194), o = e.i(524473), a = e.i(541075);
  e.i(828525);
  var l = e.i(896620), s = e.i(191788), u = e.i(968909);
  e.i(185340);
  var c = e.i(976154), d = e.i(242349), f = e.i(495676);
  let m = (0, s.createContext)(null), h = { file: o.vB, connector: o.fp, unknown: o.Yy }, p = ({ label: e2, url: o2, glyph: s2, ...u2 }) => {
    let c2 = (0, i.W)("white", "gray.700"), f2 = (0, i.W)("gray.500", "gray.400"), m2 = (0, i.W)("gray.200", "whiteAlpha.300"), p2 = (0, i.W)("gray.300", "whiteAlpha.400"), g2 = o2 && /^https?:\/\//i.test(o2) && (0, d.f)(o2) ? o2 : void 0;
    return (0, t.jsx)(l.f, { label: e2, placement: "top", allowMobileTouch: true, children: (0, t.jsx)(n.f, { as: g2 ? "a" : "span", ...g2 ? { href: g2, target: "_blank", rel: "noreferrer" } : void 0, "aria-label": e2, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: g2 ? "pointer" : "default", bg: c2, color: f2, borderRadius: "full", borderWidth: "1px", borderColor: m2, boxShadow: "sm", w: "1.8em", h: "1.8em", fontSize: "0.9em", lineHeight: "1", _hover: g2 ? { borderColor: p2 } : void 0, transition: "border-color 0.15s", ...u2, children: "image" === s2.kind ? (0, t.jsx)(r.f, { src: s2.src, boxSize: "1em", borderRadius: "sm", fallback: (0, t.jsx)(a.f, { icon: s2.fallbackIcon }) }) : (0, t.jsx)(a.f, { icon: h[s2.kind] }) }) });
  }, g = ({ sourceId: e2, ...n2 }) => {
    let r2 = (0, f.t)("docGenerationSources"), { label: i2, url: a2, glyph: l2 } = (0, s.useMemo)(() => {
      let t2 = r2.find((t3) => t3.id === e2);
      if (!t2) return { label: "Source", glyph: { kind: "unknown" } };
      let n3 = t2.name || "Source";
      if (t2.type === c._I.Webpage && t2.url) {
        let e3 = (0, d.e)(t2.url);
        if (e3) return { label: n3, url: t2.url, glyph: { kind: "image", src: e3, fallbackIcon: o.U2 } };
      }
      return { label: n3, url: t2.url, glyph: { kind: "file" } };
    }, [r2, e2]);
    return (0, t.jsx)(p, { label: i2, url: a2, glyph: l2, ...n2 });
  };
  e.s(["n", 0, ({ sourceId: e2, ...n2 }) => {
    let r2 = (0, s.useContext)(m), i2 = (0, s.useMemo)(() => {
      if (!r2) return null;
      let t2 = r2[e2];
      if (!t2) return { label: "Source", glyph: { kind: "unknown" } };
      let n3 = (0, u.G)(t2) || t2.iconUrl, i3 = n3 ? { kind: "image", src: n3, fallbackIcon: t2.connectorProvider ? o.fp : o.U2 } : { kind: t2.connectorProvider ? "connector" : "file" };
      return { label: t2.name || "Source", url: t2.url, glyph: i3 };
    }, [r2, e2]);
    return i2 ? (0, t.jsx)(p, { label: i2.label, url: i2.url, glyph: i2.glyph, ...n2 }) : (0, t.jsx)(g, { sourceId: e2, ...n2 });
  }, "L", 0, m]);
}, 495676, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(385528);
  let r = (0, t.createContext)(null), i = () => {
    let e2 = (0, t.useContext)(r);
    if (!e2) throw Error("useGen3Agent must be used within Gen3AgentProvider");
    return e2;
  };
  function o(e2) {
    let n2 = i();
    return (0, t.useSyncExternalStore)(n2.store.subscribe, () => e2 ? n2.store.getState()[e2] : n2.store.getState(), () => e2 ? n2.store.getState()[e2] : n2.store.getState());
  }
  e.s(["V", 0, r, "f", 0, i, "t", 0, o, "C", 0, function() {
    let e2 = o("status"), t2 = o("messages");
    return "submitted" === e2 || "streaming" === e2 || (0, n.n)(t2) > 0;
  }]);
}, 241507, (e) => {
  "use strict";
  var t = e.i(755453), n = e.i(175863), r = e.i(423444), i = e.i(305463), o = e.i(572943), a = e.i(858895);
  let l = t.Extension.create({ name: "clipboardLight", addCommands: () => ({ insertMarkdownAt: (e2, t2) => ({ state: n2, tr: r2 }) => {
    try {
      let o2 = (0, i.o)(t2, n2.schema);
      return r2.replaceRange(e2.from, e2.to, o2), true;
    } catch (e3) {
      return console.warn("(caught) [Clipboard] insertMarkdownAt error", e3), false;
    }
  } }), addProseMirrorPlugins() {
    let e2 = this.editor;
    return [new n.x({ key: new n.p("clipboardLight"), props: { clipboardSerializer: { serializeFragment: (t2) => (0, a.Z)(t2, e2.schema) }, handlePaste: (t2, n2, o2) => (0, i.y)(e2, n2) || (0, r.K)(t2, n2, o2), transformPastedHTML: (e3) => (0, o.f)(e3) } })];
  } });
  e.s(["f", 0, l]);
}]);
