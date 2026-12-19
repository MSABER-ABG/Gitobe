;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "26362958-600d-c2a9-a57e-f0e2c31588c3");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 560226, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(616726), a = e.i(358003);
  let i = (e2) => (0, t.jsx)(a.f.circle, { cx: 50, cy: 50, r: 42, fill: "transparent", ...e2 });
  i.displayName = "Circle";
  var o = e.i(813746);
  let l = (e2) => {
    let { size: r2, isIndeterminate: i2, ...l2 } = e2;
    return (0, t.jsx)(a.f.svg, { viewBox: "0 0 100 100", __css: { width: r2, height: r2, animation: i2 ? `${o.S} 2s linear infinite` : void 0 }, ...l2 });
  };
  l.displayName = "Shape";
  let n = (0, e.i(216912).f)((e2, n2) => {
    let { size: d = "48px", max: s = 100, min: c = 0, valueText: g, getValueText: p, value: m, capIsRound: u, children: h, thickness: b = "10px", color: f = "#0078d4", trackColor: v = "#edebe9", isIndeterminate: y, ...k } = e2, w = (0, o.Q)({ min: c, max: s, value: m, valueText: g, getValueText: p, isIndeterminate: y }), x = y ? void 0 : (w.percent ?? 0) * 2.64, _ = null == x ? void 0 : `${x} ${264 - x}`, A = y ? { css: { animation: `${o.q} 1.5s linear infinite` } } : { strokeDashoffset: 66, strokeDasharray: _, transitionProperty: "stroke-dasharray, stroke", transitionDuration: "0.6s", transitionTimingFunction: "ease" }, S = (0, r.h)({ display: "inline-block", position: "relative", verticalAlign: "middle", fontSize: d });
    return (0, t.jsxs)(a.f.div, { ref: n2, className: "chakra-progress", ...w.bind, ...k, __css: S, children: [(0, t.jsxs)(l, { size: d, isIndeterminate: y, children: [(0, t.jsx)(i, { stroke: v, strokeWidth: b, className: "chakra-progress__track" }), (0, t.jsx)(i, { stroke: f, strokeWidth: b, className: "chakra-progress__indicator", strokeLinecap: u ? "round" : void 0, opacity: 0 !== w.value || y ? void 0 : 0, ...A })] }), h] });
  });
  n.displayName = "CircularProgress", e.s(["f", 0, n], 560226);
}, 207487, (e, t, r) => {
  var a = e.r(262634), i = e.r(338402), o = e.r(640535);
  t.exports = function(e2, t2) {
    return o(i(e2), a(t2, 0, e2.length));
  };
}, 864618, (e, t, r) => {
  var a = e.r(262634), i = e.r(640535), o = e.r(636890);
  t.exports = function(e2, t2) {
    var r2 = o(e2);
    return i(r2, a(t2, 0, r2.length));
  };
}, 861967, (e, t, r) => {
  var a = e.r(207487), i = e.r(864618), o = e.r(448684), l = e.r(622986), n = e.r(372285);
  t.exports = function(e2, t2, r2) {
    return t2 = (r2 ? l(e2, t2, r2) : void 0 === t2) ? 1 : n(t2), (o(e2) ? a : i)(e2, t2);
  };
}, 843835, (e) => {
  "use strict";
  let t = { src: e.i(471954).default, width: 256, height: 256, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+AAAAAAACAAcGFANGQzALv79JHpixDgcMEgAAAAAAAAAAABACIiE8B4yLaRjT56tEsPyzVmTFMxMvP04TVWUZBh0hAEMGfoGfItj81E2O7JY+YKVUHYCYeBvE25oc4fpGCnl+AFMGhYm9Lcr/nDxgpV0tkLp1Eu35qRfq/qwZ5/9VB4OHAGAGhIm7KdD/k0Fdpa1fUbetIabGvlB4zeBLrf9tCIGHAGcGfIHLKdH823Nt7KdlO6aoYj+n54hX7OxVn/x1Fml/AB4CISF4CIeLxiHG5+ddl/31jGP+4Hdl54c7TYogCxcgAAAAAAAGAAYGPARDQ6oaqL+4WGK+QyQeQgYDAwYAAAAA7IdnkcEhtF4AAAAASUVORK5CYII=" };
  e.s(["f", 0, t]);
}, 968909, (e) => {
  "use strict";
  var t = e.i(524473), r = e.i(985960), a = e.i(242349);
  e.s(["G", 0, ({ url: e2, iconUrl: t2, connectorProvider: i }) => i ? t2 || (0, r.t)(i) : e2 ? (0, a.e)(e2) : t2, "X", 0, ({ url: e2, iconUrl: r2, connectorProvider: a2 }) => a2 ? t.fp : e2 ? t.U2 : r2 ? t.rq : t.fp]);
}, 70146, (e) => {
  "use strict";
  var t = e.i(357790), r = e.i(698380), a = e.i(297194), i = e.i(312965), o = e.i(391736), l = e.i(977581);
  let n = r.f.extend({ selectable: true, draggable: true, expandable: true, renderHTML({ node: e2 }) {
    let t2 = e2.attrs, { src: r2, tempUrl: o2, uploadStatus: l2 } = t2;
    return ["img", { src: l2 === a.f.Error ? "" : r2 || (o2?.startsWith("http") ? o2 : ""), alt: (0, i.l)(t2), meta: JSON.stringify(t2.meta), resize: JSON.stringify(t2.resize), ...t2.sourceId ? { "source-id": t2.sourceId } : {}, ...t2.upscale ? { upscale: t2.upscale } : {} }];
  }, parseHTML: () => [{ tag: "img[src]", getAttrs: (e2) => {
    let r2 = e2.getAttribute("src");
    return t.isGammaCDNUrl(r2) ? { src: r2 } : { tempUrl: r2 };
  } }], addAttributes: () => ({ id: /* @__PURE__ */ ((e2, t2 = "id") => ({ default: null, parseHTML: (r2) => {
    let a2 = r2.getAttribute(`data-${t2}`) ?? r2.getAttribute(t2);
    if (a2) return a2;
    let i2 = e2();
    return console.debug("[configureIdAttribute] generating id in parseHTML", i2), i2;
  } }))(o.v), src: {}, tempUrl: {}, uploadStatus: {}, meta: { ...(0, l.W)("meta") }, resize: { ...(0, l.W)("resize") }, sourceId: { default: null, parseHTML: (e2) => e2.getAttribute("source-id") || null, renderHTML: (e2) => e2.sourceId ? { "source-id": e2.sourceId } : {} }, upscale: { default: null, parseHTML: (e2) => e2.getAttribute("upscale") || null, renderHTML: (e2) => e2.upscale ? { upscale: e2.upscale } : {} } }) });
  e.s(["f", 0, n], 70146);
}, 423409, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), a = e.i(154374), i = e.i(297194), o = e.i(959022);
  e.i(817502);
  var l = e.i(59936), n = e.i(697240);
  e.s(["f", 0, (e2) => {
    let { node: d } = e2, { uploadStatus: s, sourceId: c } = d.attrs;
    return (0, t.jsx)(o.f, { children: (0, t.jsxs)(r.f, { "data-selection-ring": "inside", pos: "relative", overflow: "hidden", borderRadius: "md", w: "fit-content", css: { "--media-maxH": "8em" }, children: [s === i.f.Error ? (0, t.jsx)(n.a, { w: "12em", h: "6em" }) : (0, t.jsx)(l.f, { imageAttrs: d.attrs, "data-drag-handle": true }), s === i.f.Uploading && (0, t.jsx)(n.A, {}), s == i.f.Error && (0, t.jsx)(n.l, {}), c && (0, t.jsx)(a.n, { sourceId: c, pos: "absolute", top: "0.3em", insetEnd: "0.3em" })] }) });
  }]);
}, 619668, (e) => {
  "use strict";
  var t = e.i(871968);
  let r = { r: 235, g: 248, b: 255 }, a = { r: 255, g: 245, b: 255 }, i = { r: 107, g: 70, b: 193 }, o = { r: 43, g: 108, b: 176 }, l = { bg: (0, t.C)(r, a, 1), text: (0, t.C)(o, i, 1) };
  e.s(["F", 0, l, "s", 0, (e2, l2, n, d) => d ? { bg: "gray.50", text: "gray.600" } : { bg: (0, t.C)(r, a, e2 / Math.min(n, l2)), text: (0, t.C)(o, i, e2 / Math.min(n, l2)) }]);
}, 463518, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(969641), a = e.i(555145), i = e.i(818315), o = e.i(721455), l = e.i(148318), n = e.i(285042), d = e.i(704273), s = e.i(935020), c = e.i(887527), g = e.i(892194), p = e.i(500425), m = e.i(524473), u = e.i(575084), h = e.i(541075), b = e.i(358280), f = e.i(408122), v = e.i(191788), y = e.i(268236);
  e.i(144786);
  var k = e.i(275316), w = e.i(849187), x = e.i(204708);
  let _ = { aiGenerated: { label: () => f.X._({ id: "O-LXs1" }), isAiGenerated: true, modelPickerFilter: (e2) => !e2.isVideoModel }, aiAnimation: { label: () => f.X._({ id: "BsbxjR" }), flag: "aiAnimations", isAiGenerated: true, modelPickerFilter: (e2) => !!e2.isVideoModel, badge: () => (0, t.jsx)(y.f, { badge: "beta" }) }, web: { label: () => f.X._({ id: "c8iFRc" }) }, auto: { label: () => f.X._({ id: "Dnn2XG" }), flag: "automatedImageProvider" }, pictographic: { label: () => f.X._({ id: "Xo8Ctl" }), flag: "aiImageProviderPictographic" }, pexels: { label: () => f.X._({ id: "Oi5M1y" }), flag: "aiImageProviderPexels" }, unsplash: { label: () => f.X._({ id: "Oi5M1y" }), flag: "aiImageProviderUnsplash" }, giphy: { label: () => f.X._({ id: "MK2yIS" }), flag: "aiImageProviderGiphy" }, none: { label: () => f.X._({ id: "svexkX" }) }, placeholder: { label: () => f.X._({ id: "UIgTRE" }) }, accentTheme: { label: (e2) => e2 ? f.X._({ id: "COXEr5" }) : f.X._({ id: "GeRTPY" }), isDisabled: (e2) => !e2 } }, A = (0, v.memo)(({ provider: e2, providerKey: f2, setProvider: v2, providerFilter: y2, hasAccentImages: A2, creditsPerImage: S, isDisabled: C, extraMenuItems: I, selectedLabel: E, selectedIcon: L }) => {
    let j = (0, w.S)("automatedImageProvider"), T = (0, g.W)("gray.200", "gray.700"), P = (0, g.W)("gray.500", "gray.400");
    return (0, t.jsxs)(o.k, { isLazy: true, matchWidth: true, children: [(0, t.jsx)(l.f, { as: r.f, variant: "plain", w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, t.jsx)(h.f, { icon: m.dH, size: "sm" }), isDisabled: C, leftIcon: L ? (0, t.jsx)(h.f, { icon: L, fixedWidth: true }) : e2.image ? (0, t.jsx)(i.f, { src: e2.image.src, w: "1.5em", h: "1.5em", objectFit: "contain" }) : e2.icon ? (0, t.jsx)(h.f, { icon: e2.icon, fixedWidth: true }) : void 0, boxShadow: "sm", size: "sm", children: (0, t.jsxs)(a.f, { spacing: 2, justify: "space-between", width: "100%", children: [(0, t.jsx)(c.f, { noOfLines: 1, as: "span", children: E ?? (null === e2 ? _.auto.label(A2) : _[f2]?.label(A2) || e2.label()) }), null != S && (0, t.jsxs)(a.f, { spacing: 1, children: [(0, t.jsx)(h.f, { icon: u.zz, size: "xs" }), (0, t.jsx)(c.f, { fontSize: "xs", children: (0, t.jsx)(b.O, { id: "dmarNt", values: { creditsPerImage: S } }) })] })] }) }), (0, t.jsx)(s.f, { children: (0, t.jsxs)(d.f, { maxH: "350px", overflowY: "auto", overflowX: "hidden", zIndex: "modalPopover", border: "1px solid", borderColor: T, children: [I, j && !y2 && (0, t.jsxs)(n.f, { onClick: () => v2("auto"), icon: (0, t.jsx)(h.f, { icon: p.GG, fixedWidth: true }), children: [_.auto.label(A2), (0, t.jsx)(c.f, { color: P, fontSize: "sm", children: (0, t.jsx)(b.O, { id: "bQcSlJ" }) })] }), Object.entries(x.S).map(([e3, { label: r2, icon: o2, description: l2, featureFlag: d2, image: s2 }]) => {
      if (y2 && !y2(e3)) return null;
      let { label: g2, flag: p2, badge: m2, isDisabled: u2 } = _[e3] || {};
      if (d2 && !k.h.get(d2) || p2 && !k.h.get(p2) || "pexels" === e3 && k.h.get("aiImageProviderPexels") && k.h.get("aiImageProviderUnsplash")) return null;
      let b2 = u2?.(A2);
      return (0, t.jsxs)(n.f, { onClick: () => v2(e3), icon: s2 ? (0, t.jsx)(i.f, { src: s2.src, w: "1.2em", h: "1.2em", objectFit: "contain" }) : o2 ? (0, t.jsx)(h.f, { icon: o2, fixedWidth: true }) : void 0, isDisabled: b2, opacity: b2 ? 0.5 : 1, children: [(0, t.jsxs)(a.f, { children: [(0, t.jsx)(c.f, { children: g2?.(A2) || r2(A2) }), m2 && m2()] }), l2 && (0, t.jsx)(c.f, { color: P, fontSize: "sm", children: l2() })] }, e3);
    })] }) })] });
  });
  A.displayName = "ImageProviderPicker", e.s(["k", 0, A, "n", 0, _]);
}, 711359, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(736386), a = e.i(214804);
  e.i(734710);
  var i = e.i(78387), o = e.i(468738), l = e.i(166179);
  e.s(["f", 0, ({ cardCount: e2, maxCards: n, maxCardsForCurrentPlan: d, getUpgradeForCardCount: s, generator: c, placement: g, surface: p, extraTrackingProps: m, trackShownOnSeen: u = false, isOfferVisible: h = true, docFormat: b }) => {
    let { openUpsellModal: f, product: v } = (0, r.l)(), y = (0, o.T)(), k = s(e2), w = !!k, x = !v, _ = !!e2 && e2 > n, A = false !== (0, a.f)(h && _ && k?.product === "plus", p), S = e2 > d && e2 <= n, C = { generator: c, generatorVersion: c, placement: g ?? null, currentProduct: v ?? "free", cardCount: e2, maxCardsForCurrentPlan: d, cardOverageCountForCurrentPlan: e2 - d, maxCards: n, capped: _, targetProduct: k?.product ?? null, targetFeature: k?.feature ?? null, ...m }, I = (0, t.useRef)(C);
    I.current = C;
    let E = (0, t.useRef)(false);
    (0, t.useEffect)(() => {
      _ && w || (E.current = false);
    }, [_, w]), (0, t.useEffect)(() => {
      let e3 = I.current;
      _ && w ? u || y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_SHOWN, e3) : _ ? y?.track(i.o.AI_GENERATE_CARD_COUNT_MAX_CARDS_ERROR_SHOWN, e3) : S && y?.track(i.o.AI_GENERATE_CARD_COUNT_LENIENCY_APPLIED, e3);
    }, [_, w, S, y, u]);
    let L = (0, t.useCallback)(() => {
      f({ segmentEvent: i.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, targetFeature: x ? null : k?.feature ?? null, upsellLocation: "aiGenerateLonger", cardCount: A && e2 <= l.a ? void 0 : e2, docFormat: b, eventProperties: g ? { generator: c, placement: g } : { generator: c } });
    }, [f, x, k?.feature, c, g, e2, A, b]), j = (0, t.useCallback)(() => {
      y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_DISMISSED, I.current);
    }, [y]), T = (0, t.useCallback)(() => {
      _ && w && !E.current && (E.current = true, y?.track(i.o.AI_GENERATE_CARD_COUNT_UPSELL_SHOWN, I.current));
    }, [y, w, _]);
    return { upgrade: k, isOverMaxCards: _, showNeutralUpgradeCopy: A, onUpgradeClick: L, onDismiss: j, trackShown: T };
  }]);
}, 660632, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var r = e.i(849187), a = e.i(736386), i = e.i(468738), o = e.i(78387), l = e.i(166179);
  e.s(["f", 0, ({ cardCount: e2, maxCards: n, generator: d }) => {
    let { product: s } = (0, a.l)(), c = (0, i.T)(), g = (0, t.useRef)(false), p = (0, l.j)((0, r.S)("freePlanCardLimit"));
    (0, t.useEffect)(() => {
      !c || s || e2 <= p || g.current || (g.current = true, c.track(o.o.AI_GENERATE_CARD_COUNT_FREE_LIMIT_EXCEEDED, { generator: d, generatorVersion: d, currentProduct: "free", cardCount: e2, maxCards: n, capped: e2 > n }));
    }, [c, e2, p, d, n, s]);
  }]);
}, 359321, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(185340);
  var r = e.i(727961), a = e.i(158046);
  e.i(615835);
  var i = e.i(25747);
  e.s(["f", 0, () => {
    let { currentWorkspace: e2 } = (0, i.G)(), { data: o, loading: l, error: n } = (0, r.MZ)({ variables: { workspaceId: null, archived: false }, fetchPolicy: "cache-first", nextFetchPolicy: "cache-only" }), { data: d, loading: s, error: c } = (0, r.MZ)({ variables: { workspaceId: e2?.id, archived: false }, skip: !e2, fetchPolicy: "cache-first", nextFetchPolicy: "cache-only" }), g = (0, t.useMemo)(() => o?.themes || [], [o?.themes]), p = (0, t.useMemo)(() => d?.themes || [], [d?.themes]), m = (0, t.useMemo)(() => [...g, ...p].sort(a.B), [g, p]);
    return { loaded: !!o && (!e2 || !!d) && !l && !s && !n && !c, globalThemes: g, workspaceThemes: p, allThemes: m, loading: l || s };
  }]);
}, 820786, (e) => {
  "use strict";
  var t = e.i(861967), r = e.i(191788);
  e.i(418755), e.i(957631), e.i(359227), e.i(25747);
  var a = e.i(792565), i = e.i(89699);
  let o = "recentlySelectedThemes";
  function l() {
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
    let t2 = [e2, ...l().filter((t3) => t3 !== e2)].slice(0, 5);
    i.m.setItem(o, JSON.stringify(t2));
  }, "U", 0, (e2, r2) => {
    let a2 = new Set(e2), i2 = /* @__PURE__ */ new Set(), o2 = [], l2 = (e3) => {
      !(!e3 || i2.has(e3)) && a2.has(e3) && (i2.add(e3), o2.push(e3));
    };
    for (let e3 of (l2(r2.currentThemeId), l2(r2.workspaceDefaultThemeId), r2.recentThemeIds ?? [])) l2(e3);
    if (null != r2.count) {
      let a3 = e2.filter((e3) => !i2.has(e3)), l3 = (0, t.default)(a3, r2.count - o2.length);
      return o2.push(...l3), o2.slice(0, r2.count);
    }
    return o2;
  }, "S", 0, l, "e", 0, () => {
    let [e2, t2] = (0, a.j)(o, []), i2 = (0, r.useCallback)((r2) => {
      t2([r2, ...e2.filter((e3) => e3 != r2)].slice(0, 5));
    }, [e2, t2]);
    return { localThemeHistory: e2, addToLocalThemeHistory: i2 };
  }]);
}, 154374, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), a = e.i(818315), i = e.i(892194), o = e.i(524473), l = e.i(541075);
  e.i(828525);
  var n = e.i(896620), d = e.i(191788), s = e.i(968909);
  e.i(185340);
  var c = e.i(976154), g = e.i(242349), p = e.i(495676);
  let m = (0, d.createContext)(null), u = { file: o.vB, connector: o.fp, unknown: o.Yy }, h = ({ label: e2, url: o2, glyph: d2, ...s2 }) => {
    let c2 = (0, i.W)("white", "gray.700"), p2 = (0, i.W)("gray.500", "gray.400"), m2 = (0, i.W)("gray.200", "whiteAlpha.300"), h2 = (0, i.W)("gray.300", "whiteAlpha.400"), b2 = o2 && /^https?:\/\//i.test(o2) && (0, g.f)(o2) ? o2 : void 0;
    return (0, t.jsx)(n.f, { label: e2, placement: "top", allowMobileTouch: true, children: (0, t.jsx)(r.f, { as: b2 ? "a" : "span", ...b2 ? { href: b2, target: "_blank", rel: "noreferrer" } : void 0, "aria-label": e2, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: b2 ? "pointer" : "default", bg: c2, color: p2, borderRadius: "full", borderWidth: "1px", borderColor: m2, boxShadow: "sm", w: "1.8em", h: "1.8em", fontSize: "0.9em", lineHeight: "1", _hover: b2 ? { borderColor: h2 } : void 0, transition: "border-color 0.15s", ...s2, children: "image" === d2.kind ? (0, t.jsx)(a.f, { src: d2.src, boxSize: "1em", borderRadius: "sm", fallback: (0, t.jsx)(l.f, { icon: d2.fallbackIcon }) }) : (0, t.jsx)(l.f, { icon: u[d2.kind] }) }) });
  }, b = ({ sourceId: e2, ...r2 }) => {
    let a2 = (0, p.t)("docGenerationSources"), { label: i2, url: l2, glyph: n2 } = (0, d.useMemo)(() => {
      let t2 = a2.find((t3) => t3.id === e2);
      if (!t2) return { label: "Source", glyph: { kind: "unknown" } };
      let r3 = t2.name || "Source";
      if (t2.type === c._I.Webpage && t2.url) {
        let e3 = (0, g.e)(t2.url);
        if (e3) return { label: r3, url: t2.url, glyph: { kind: "image", src: e3, fallbackIcon: o.U2 } };
      }
      return { label: r3, url: t2.url, glyph: { kind: "file" } };
    }, [a2, e2]);
    return (0, t.jsx)(h, { label: i2, url: l2, glyph: n2, ...r2 });
  };
  e.s(["n", 0, ({ sourceId: e2, ...r2 }) => {
    let a2 = (0, d.useContext)(m), i2 = (0, d.useMemo)(() => {
      if (!a2) return null;
      let t2 = a2[e2];
      if (!t2) return { label: "Source", glyph: { kind: "unknown" } };
      let r3 = (0, s.G)(t2) || t2.iconUrl, i3 = r3 ? { kind: "image", src: r3, fallbackIcon: t2.connectorProvider ? o.fp : o.U2 } : { kind: t2.connectorProvider ? "connector" : "file" };
      return { label: t2.name || "Source", url: t2.url, glyph: i3 };
    }, [a2, e2]);
    return i2 ? (0, t.jsx)(h, { label: i2.label, url: i2.url, glyph: i2.glyph, ...r2 }) : (0, t.jsx)(b, { sourceId: e2, ...r2 });
  }, "L", 0, m]);
}, 495676, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(385528);
  let a = (0, t.createContext)(null), i = () => {
    let e2 = (0, t.useContext)(a);
    if (!e2) throw Error("useGen3Agent must be used within Gen3AgentProvider");
    return e2;
  };
  function o(e2) {
    let r2 = i();
    return (0, t.useSyncExternalStore)(r2.store.subscribe, () => e2 ? r2.store.getState()[e2] : r2.store.getState(), () => e2 ? r2.store.getState()[e2] : r2.store.getState());
  }
  e.s(["V", 0, a, "f", 0, i, "t", 0, o, "C", 0, function() {
    let e2 = o("status"), t2 = o("messages");
    return "submitted" === e2 || "streaming" === e2 || (0, r.n)(t2) > 0;
  }]);
}, 282279, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), a = e.i(613616), i = e.i(131254), o = e.i(191788), l = e.i(325059), n = e.i(418755), d = e.i(546257), s = e.i(218945), c = e.i(781376), g = e.i(853361);
  let p = (e2) => {
    if (!e2) return;
    let t2 = { base: c.y + 99, sm: c.y + 175, md: c.y + 300, lg: c.y + 450 };
    return e2 <= t2.base ? "base" : e2 <= t2.sm ? "sm" : e2 <= t2.md ? "md" : e2 <= t2.lg ? "lg" : "xl";
  };
  e.s(["X", 0, ({ setWidth: e2, width: p2, minWidth: m = c.y, position: u, panelPosition: h, onClose: b, panelRef: f, initialWidth: v, isDragging: y, setIsDragging: k }) => {
    let w = (0, l.i)(), x = (0, o.useMemo)(() => (0, d.f)(), []) > 0 && u === (w ? "left" : "right"), { onResize: _ } = (({ position: e3 }) => {
      let t2 = (0, n.t)();
      return { onResize: (0, o.useCallback)((r2) => {
        t2((0, g.u)({ position: e3, width: r2 }));
      }, [t2, e3]) };
    })({ position: h }), A = (0, s.C)(), S = A ? "whiteAlpha.200" : "blackAlpha.200", [C, I] = (0, o.useState)(p2), [E, L] = (0, o.useState)(null), j = (0, o.useMemo)(() => (0, i.default)((e3) => {
      let t2;
      if ("left" === u) {
        let r3 = E - C;
        t2 = e3.clientX - r3;
      } else t2 = -((e3.clientX - E) * 1) + C;
      let r2 = Math.min(Math.max(t2, m), c.$);
      t2 <= c.N ? (f.current.style.transitionProperty = "width", f.current.style.transitionDuration = "var(--chakra-transition-duration-normal)", r2 = 0) : r2 > m && (f.current.style.transitionProperty = "", f.current.style.transitionDuration = ""), _(r2), f.current.style.width = `${r2}px`;
    }, 30), [m, _, f, u, E, C]), T = (0, o.useCallback)(() => {
      k(false), L(null);
      let t2 = f.current.style.width;
      "0px" === t2 ? (b(), e2(v)) : e2(parseInt(t2.replace("px", ""), 10)), f.current.style.transitionProperty = "", f.current.style.transitionDuration = "", window.removeEventListener("mousemove", j), window.removeEventListener("mouseup", T);
    }, [j, v, b, f, k, e2]), P = (0, o.useCallback)((e3) => {
      e3.preventDefault(), k(true), L(e3.clientX), I(p2);
    }, [k, p2]);
    (0, o.useEffect)(() => (E && (window.addEventListener("mousemove", j), window.addEventListener("mouseup", T)), () => {
      window.removeEventListener("mousemove", j), window.removeEventListener("mouseup", T);
    }), [j, T, E]);
    let M = x ? { position: "relative" } : { ["left" === u ? "right" : "left"]: -4, position: "absolute" };
    return (0, t.jsx)(a.f, { h: "100%", flexShrink: 0, bg: x ? A ? "elevation.5" : "gray.200" : y ? S : "transparent", w: x ? 2 : 4, justifyContent: "center", alignItems: "center", cursor: "col-resize", _hover: { bg: x ? A ? "elevation.6" : "gray.400" : S }, transitionProperty: "common", transitionDuration: "normal", role: "group", onMouseDown: P, display: ["none", "none", "none", "flex"], ...M, children: !x && (0, t.jsx)(r.f, { bg: "white", borderRadius: "full", w: 1, h: 10, opacity: y ? 1 : ".5", transitionProperty: "common", transitionDuration: "normal", _groupHover: { opacity: 1 } }) });
  }, "G", 0, p, "I", 0, (e2) => p((0, n.g)((0, g.X)(e2)))]);
}, 161092, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(860686), a = e.i(96095), i = e.i(892194);
  e.s(["f", 0, ({ size: e2 }) => {
    let o = (0, i.W)("gray.100", "gray.700"), l = (0, i.W)("gray.300", "gray.600");
    return (0, t.jsx)(r.f, { gap: 4, flex: 1, templateColumns: { base: "repeat(2, minmax(0, 1fr))" }, children: Array(e2).fill(true).map((e3, r2) => (0, t.jsx)(a.f, { h: "9em", borderRadius: "base", startColor: o, endColor: l }, r2)) });
  }]);
}, 698719, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(156518), a = e.i(892194), i = e.i(358280), o = e.i(191788);
  let l = { dark: { label: (0, t.jsx)(i.O, { id: "-b0Wxk" }) }, light: { label: (0, t.jsx)(i.O, { id: "kAFlqg" }) }, professional: { label: (0, t.jsx)(i.O, { id: "wk3x7P" }) }, colorful: { label: (0, t.jsx)(i.O, { id: "iqiUCj" }) } }, n = (0, o.memo)(({ filterKey: e2, isActive: i2, onClick: o2 }) => {
    let n2 = (0, a.W)("gray.200", "elevation.5"), d = (0, a.W)("gray.700", "gray.200"), s = (0, a.W)("gray.300", "elevation.6"), c = (0, a.W)("blue.200", "blue.300"), { label: g } = l[e2];
    return (0, t.jsx)(r.E, { size: "md", letterSpacing: "normal", cursor: "pointer", onClick: o2, _hover: { bg: i2 ? c : s }, colorScheme: i2 ? "blue" : void 0, color: i2 ? void 0 : d, bg: i2 ? void 0 : n2, children: g });
  });
  n.displayName = "ThemeFilterTag", e.s(["R", 0, l, "Z", 0, n]);
}, 177408, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(82050), a = e.i(418755);
  e.i(195305);
  var i = e.i(25747);
  e.s(["f", 0, () => {
    let { currentWorkspace: e2 } = (0, i.G)(), o = e2?.id, l = (0, a.g)(r.o), n = l?.sourceTheme;
    return { crossWorkspaceSourceTheme: (0, t.useMemo)(() => n?.id && n.workspaceId && n.workspaceId !== o ? n : null, [n, o]) };
  }]);
}, 299312, (e) => {
  "use strict";
  var t = e.i(892194);
  e.s(["f", 0, () => {
    let e2 = (0, t.W)("blue.950", "gray.300"), r = (0, t.W)("blue.100", "elevation.5");
    return { toggleButtonColor: e2, selectedButtonBg: r, selectedButtonHoverBg: (0, t.W)("blue.100", "elevation.5"), unselectedButtonHoverBg: (0, t.W)("blue.50", "elevation.4") };
  }]);
}, 52714, (e) => {
  "use strict";
  let t, r, a;
  var i = e.i(191788), o = e.i(367792);
  e.i(144786);
  var l = e.i(731378), n = e.i(418755);
  e.A(513918).then((e2) => {
    t = e2.applyDevTools, r = e2.removeDevTools, a = e2.appendNewHistoryEntry;
  }), e.s(["f", 0, (e2) => {
    let d = (0, n.g)(l.v);
    (0, i.useEffect)(() => {
      let i2;
      if (e2) {
        if (d) {
          console.debug("[Prosemirror DevTools] Activating prosemirror-dev-tools");
          try {
            "function" == typeof t && t(e2.view);
          } catch (e3) {
          }
          i2 = e2.dispatchTransaction.bind(e2), e2.dispatchTransaction = (t2) => {
            let r2 = e2.state;
            i2?.(t2);
            try {
              "function" == typeof a && a([t2], e2.state, r2);
            } catch (e3) {
            }
          };
        } else try {
          "function" == typeof r && r();
        } catch (e3) {
        }
        return o.S.DEBUG_ENABLED && (window.openPMDT = () => {
          "function" == typeof t && t(e2.view);
        }), () => {
          i2 && (e2.dispatchTransaction = i2), "function" == typeof r && r(), delete window.openPMDT;
        };
      }
    }, [e2, d]);
  }]);
}, 583170, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(991988), a = e.i(707065), i = e.i(191788), o = e.i(283591), l = e.i(85547), n = e.i(685290), d = e.i(136484);
  let s = { fontSize: "var(--chakra-fontSizes-sm) !important", fontFamily: "var(--chakra-fonts-body), sans-serif !important", fontWeight: "500 !important", lineHeight: "1.5 !important", textTransform: "none", letterSpacing: "normal !important", textAlign: "start !important", margin: "0 !important", color: "var(--chakra-colors-gray-800) !important", background: "none !important", blockquote: { borderLeftWidth: "0px !important", borderLeftStyle: "solid !important", borderLeftColor: "transparent !important", padding: "0 !important", color: "var(--chakra-colors-gray-800) !important", fontStyle: "normal !important" }, border: "0 none !important", padding: "0 !important", content: '""' }, c = { ...s, color: "var(--chakra-colors-blue-500) !important", "&:hover": { textDecoration: "underline" }, cursor: "pointer" }, g = { "p,h1,h2,h3,h4,h5,h6, .title, .section-title": { ...s, margin: 0 }, a: c, "ul, ol": { marginLeft: "1.2em", marginTop: "0.25em", marginBottom: "0.25em", color: "inherit" }, "li > ul, li > ol": { marginTop: 0, marginBottom: 0 }, blockquote: { borderLeft: "3px solid var(--chakra-colors-gray-200)", paddingLeft: "0.5em" }, color: "var(--chakra-colors-gray-800) !important", wordBreak: "break-word", lineHeight: "1.5 !important", letterSpacing: "normal !important", ".mention": { bgColor: "trueblue.50", whiteSpace: "break-spaces" }, ".block-codeBlock": { pre: { color: "var(--chakra-colors-gray-800)", background: "var(--chakra-colors-gray-100)", borderRadius: "md", code: { padding: ".75em 1em" } } }, code: { backgroundColor: "var(--chakra-colors-gray-100)", color: "var(--chakra-colors-gray-800)" } }, p = { fontFamily: "var(--chakra-fonts-body) !important", fontWeight: "500", "@media screen and (max-width: 30rem)": { ".controls-wrapper": {} }, "@media screen and (min-width: 30rem)": { ".controls-wrapper": { paddingInlineStart: "var(--comment-padding)" }, ".controls-wrapper__gridLayout, .controls-wrapper__gallery": { paddingInlineStart: "calc(-1 * var(--grid-padding) + var(--comment-padding))" } }, ".comments-list": { ".comments-sign-up": { a: { ...s, ...c, fontSize: "xs", color: "gray.500", fontWeight: "bold", "&:hover": { color: "gray.500", textDecoration: "underline" } } }, ".comment": { ".reactions-row ul": { marginInlineStart: "auto" }, ".comment-date": { fontSize: "var(--chakra-fontSizes-xs) !important", color: "var(--chakra-colors-gray-500) !important" }, ...g }, ".block-image": { "&.is-focused": { "img, .image, .placeholder": { boxShadow: "var(--chakra-shadows-outline)" } } }, ".block-target-html": { "p,h1,h2,h3,h4,h5,h6,blockquote,ol,ul,li, .title, .section-title": { ...s, "::after": s }, a: { ...c }, li: { margin: "0 !important", padding: "0 !important", listStyle: "none !important", p: { margin: 0 } }, img: { maxWidth: "200px", maxHeight: "80px" } } }, ".comment-editor .ProseMirror": { ...g, [`
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 2),
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 3),
      @media only screen and (max-device-width: 640px) and (-webkit-min-device-pixel-ratio: 4)
    `]: { fontSize: "16px  !important" }, padding: "12px", borderRadius: "5px", "&.focus-visible": { boxShadow: "0 0 0 2px rgb(49, 130, 206)" }, "a.image-link": { pointerEvents: "none" } } };
  var m = e.i(650292), u = e.i(912960), h = e.i(51913), b = e.i(154759), f = e.i(878410);
  let v = { ".slash-menu-prompt": { containerType: "inline-size" }, ".slash-menu-placeholder-long": { display: "inline" }, ".slash-menu-placeholder-short": { display: "none" }, ".slash-menu-button-text": { display: "inline" }, "@container (max-width: 450px)": { ".slash-menu-prompt .slash-menu-button-text": { display: "none" }, ".slash-menu-prompt .slash-menu-placeholder-long": { display: "none" }, ".slash-menu-prompt .slash-menu-placeholder-short": { display: "inline" } } };
  var y = e.i(755161);
  let k = "0 0 0 0 rgba(0, 0, 0, 0.0)", w = a.q`
  0% {
    box-shadow: ${k};
  }
  7%,
  60% {
    box-shadow: var(--link-box-shadow);
  }
  100% {
    box-shadow: ${k};
  }
`, x = a.q`
  0% 
  100% {
    box-shadow: ${k};
  }
`;
  var _ = e.i(408122), A = e.i(10736);
  let S = { ".block-math_display": { fontSize: "1.125em" }, 'div[data-node-type="math_display"]': { fontSize: "1em", "&.ProseMirror-selectednode": { fontSize: "1rem", lineHeight: "1.5" }, ".katex": { whiteSpace: "normal" } }, ".block-math_display + span:has(> .ProseMirror-gapcursor), span:has(> .ProseMirror-gapcursor):has(+ .block-math_display)": { fontSize: "1rem", lineHeight: "1.5" }, [`.${A.$} & span[data-node-type="math_inline"] .math-render`]: { paddingInlineEnd: "0.15em" }, 'span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { marginY: "-0.25em" } }, 'div[data-node-type="math_display"], span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { boxShadow: "outline", borderRadius: "var(--box-border-radius)", backgroundColor: "gray.50", padding: ".25em", marginX: "3px", ".math-src": { color: "gray.600" } } } };
  var C = e.i(337130);
  e.i(828525);
  var I = e.i(180962);
  e.i(871968);
  var E = e.i(393642), L = e.i(810983), j = e.i(122488);
  let T = a.q`
  0% {
    align-items: flex-start;
    grid-template-rows: 0.2fr;
    overflow: hidden;
  }
  99% {
    align-items: flex-start;
    overflow: hidden;
  }
  100% {
    align-items: initial;
    grid-template-rows: 1fr;
    overflow: visible;
  }
`, P = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", animation: `${T} ${l.A}ms ease-out forwards`, "& > .gml-card-rail-anchor > .gml-card": { minHeight: 0, width: "100%", maxWidth: "none", marginInline: 0 } }, M = { ".gml-card .gml-card__body .block:not([data-fill-image], [data-background-image])": { my: 0, mt: "var(--block-gap, var(--block-margin))" }, ".gml-card .gml-card__body :is(.gml-spacer[data-painted-space] + .block, .gml-spacer[data-painted-space] + :has(> .ProseMirror-gapcursor) + .block):not([data-fill-image], [data-background-image])": { mt: 0 }, '.gml-card :is(.gml-card__body, [data-node-view-content-inner="card"], .gml-grid-cell__content, .gml-blockquote) > .first-block.block': { mt: 0 }, ".gml-card .gml-callout__body > .first-block.block": { mt: "var(--callout-first-child-margin)" } }, R = { ".ProseMirror :is(span, div):has(> .block-reflow-gap)": { display: "block", width: "100%", alignSelf: "stretch", justifySelf: "stretch", flex: "0 0 auto" }, ".ProseMirror :is(span, div):has(> [data-block-reflow-after-space]) + :is(.gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-label-group, .gml-blockquote, .gml-callout, .gml-divider-wrapper, .gml-html-block, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-grid, .gml-table, .block)": { mt: 0 } };
  var D = e.i(830075), G = e.i(584990), W = e.i(645315);
  let z = (0, i.memo)(() => {
    let e2 = (0, d.h)(), i2 = (0, o.N)();
    return (0, t.jsx)(a.B, { styles: (t2) => {
      let a2 = { [`.${l.P}`]: (({ isMobileDevice: e3, isDark: t3 }) => ({ height: "100%", outlineWidth: "0px", lineHeight: (0, f.y)("var(--line-height-body)"), letterSpacing: "var(--letter-spacing-body)", counterReset: "footnote", "--gml-role-letter-spacing": "var(--letter-spacing-body)", ".block-card.is-focused &": { ".is-empty": { "[data-placeholder]:not(.gml-paragraph):not(.gml-bullet):not(.themed-heading)": { _after: b.h }, ".themed-heading[data-placeholder]": { _after: b.g }, ".gml-paragraph[data-placeholder]": { _before: b.h }, ".gml-bullet[data-placeholder]": { _before: b.Z } } }, "--block-margin": (0, f.V)((0, h.l)(e3)), "--heading-block-margin": (0, h._)(e3).default.mt, "--title-block-margin": (0, h._)(e3).default.mt, "--list-item-margin": (0, f.V)(h.i), "--callout-block-margin": (0, h.K)(e3).compact.my, "--callout-first-child-margin": (0, h._)(e3).compact.mt, "--code-font-size": h.u, "@media (min-width: 30em)": { "--code-font-size": h.t }, "@media print": { "--code-font-size": h.t }, "--grid-border": "1px", "--grid-padding": "1.22em", ".block-card": { "&.expandable-node": { "&-selected .expandable-selected": { animation: `${w} 3000ms ease-in-out forwards` }, "&-reset .expandable-selected": { animation: `${x}` } } }, ".block": { my: "var(--block-margin)", fontFamily: "var(--body-font)", fontWeight: "var(--body-font-weight)", color: "var(--body-color)" }, ".gml-table__cell.selectedCell": { position: "relative", _after: { zIndex: 2, position: "absolute", content: '""', insetInlineStart: 0, insetInlineEnd: 0, top: 0, bottom: 0, backgroundColor: "deepocean.100", pointerEvents: "none", opacity: 0.4 } }, ".gml-box": { ".gml-box__flow > :where(.first-block)": { mt: "0rem" }, ".gml-box__flow > :where(.last-block)": { mb: "0rem" }, ".gml-box__flow > .first-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mt: 0 }, ".gml-box__flow > .last-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mb: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .first-block.block-image": { mt: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .last-block.block-image": { mb: 0 }, ".themed-heading": { width: "100%" }, ".block, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-divider-wrapper, .gml-paragraph:not(.gml-eyebrow):not(.gml-caption), .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote, .gml-divider": { color: "inherit", fontFamily: "inherit" } }, "&.is-nested": { display: "grid", animation: `${T} ${l.A}ms ease-out forwards` }, '[data-node-view-content-inner="cardLayoutItem"], [data-node-view-content-inner="card"]': { "> .first-block": { mt: "0em" }, "> .last-block": { mb: "0em" } }, "a.link": { color: "var(--text-color, var(--link-color))", cursor: "pointer", fontWeight: "bold", textDecoration: "underline", '&[href=""]': { textDecorationStyle: "dashed" }, "&:hover": { color: "var(--text-color, var(--link-color-hover))" }, "&:active": { color: "var(--text-color, var(--link-color-hover))" } }, ".block-toggle": { "&.expandable-node": { "&-selected .toggle": { animation: `${w} 3000ms ease-in-out forwards` }, "&-reset .toggle": { animation: `${x}` } }, '[data-open="false"]': { '[data-node-view-content-inner="toggle"]': { "> :not(:first-child)": { display: "none" } } } }, ...L.M.default, ...j.f.default, ".gml-bullet-wrapper.first-block:where(:not(.gml-card *)), .gml-numbered-wrapper.first-block:where(:not(.gml-card *)), .gml-todo-wrapper.first-block:where(:not(.gml-card *))": { marginTop: (0, f.V)(h.z) }, ...S, ".block-embed, .block-video": { "&.expandable-node": { "&-selected": { ".embed-preview, .embed-viewer, .video-player": { animation: `${w} 3000ms ease-in-out forwards` } }, "&-reset": { ".embed-preview, .embed-viewer, .video-player": { animation: `${x}` } } } }, ".block-image": { "&.expandable-node": { "&-selected": { "[data-selection-ring]": { animation: `${w} 3000ms ease-in-out forwards` } }, "&-reset ": { "[data-selection-ring]": { animation: `${x}` } } } }, "[data-fill-image], [data-background-image]": { margin: 0, "[data-image-node-element]": { borderRadius: 0 } }, ".block-contributors": { ".contributors-list": { fontSize: "1.25em", fontWeight: "bold" } }, ".mention": { bgColor: "var(--accent-color-background-muted)", color: "var(--body-color)" }, ".block-gallery": { "&.gallery-layout-flex": { ".add-image": { mb: "calc(0.75 * var(--grid-padding))" } }, mx: "calc(-1 * var(--grid-padding))", my: "calc(-0.25 * var(--grid-padding))", ".gallery": { px: "var(--grid-padding)", py: "calc(0.75 * var(--grid-padding))", border: "1px solid", borderColor: "transparent", borderRadius: "var(--box-border-radius)", [`&.${u.n}`]: { border: "1px dashed var(--chakra-colors-trueblue-300) !important", backgroundColor: "var(--chakra-colors-trueblue-50) !important", ".gallery-placeholder": { pointerEvents: "none" } } }, "&.is-focused, &.is-empty": { ".gallery": { backgroundColor: `${t3 ? C.f.DARK_BG : C.f.LIGHT_BG}` } }, [`&.is-focused, &:hover, &[${y.S}]`]: { ".add-image": { opacity: 1 } }, "&.expandable-node": { "&-selected .gallery": { animation: `${w} 3000ms ease-in-out forwards` }, "&-reset .gallery": { animation: `${x}` } } }, ...v, ...{ ".block-smartLayout": { '[data-node-view-content-outer="smartLayout"]': { display: "contents" }, '[data-node-view-content-inner="smartLayout"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="padded"]': { outlineOffset: "0.25em", ".add-button": { m: "-0.25em" } }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": b.h } }, [`&.is-focused, &:hover, &[${y.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" }, ".add-button": { opacity: 1 } } } }, ".node-smartLayoutCell": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '> .is-comment-highlighted [data-content-reference]:not([data-node-view-content-inner="smartLayoutCell"] *)': { boxShadow: `inset 0 0 0 9999px ${(0, E.f)(I.K.colors.yellow[200], 0.25)}` }, "--heading-placeholder": (0, b.l)(_.X._({ id: "HX5SVx" })), '[data-node-view-content-inner="smartLayoutCell"] > .first-block': { mt: [0, 0] }, '[data-node-view-content-inner="smartLayoutCell"] > .last-block': { mb: [0, 0] }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, h.K)(e3).tight } }, ".smart-layout-cell-not-emphasized  > [data-content-reference], .smart-layout-cell-not-emphasized [data-smart-layout-emphasis]": { opacity: 0.5 } }, ...{ ".block-grid": { mx: "calc(-1 * var(--grid-padding))", '[data-node-view-content-outer="grid"]': { display: "contents" }, '[data-node-view-content-inner="grid"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="extra-padded"]': { outlineOffset: "0em" }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": b.h } }, [`&.is-focused, &:hover, &[${y.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" } } }, ".grid-nested-full-bleed": { height: "100%" }, ".grid-nested": { marginInline: "calc(var(--grid-padding) / 2)" }, ".grid-item-vertical": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-horizontal": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-cell-style-none, .grid-item-full-bleed": { paddingX: "var(--grid-padding)" } }, ".node-gridItem": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '[data-node-view-content-inner="gridItem"]': { height: "100%" }, [`&.is-focused, &:hover, &[${y.S}]`]: { ".cell-edge-control": { opacity: 1 } }, "--heading-placeholder": (0, b.l)(_.X._({ id: "HX5SVx" })), ".subgrid-parent > [data-node-view-content]": { height: "100%", ".block-grid": { height: "100%" }, '> [data-node-view-content-inner="gridItem"]': { height: "100%", "> .first-block": { mt: [0, 0] }, "> .last-block": { mb: [0, 0] } } }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, h.K)(e3).tight } }, ".grid-item-not-emphasized  > [data-content-reference], .grid-item-not-emphasized [data-grid-emphasis]": { opacity: 0.5 }, "[data-spacer-cell]": { minHeight: "1.5em", "[data-placeholder]::after": { display: "none" } } }, ".block-gridLayout": { mx: "calc(-1 * var(--grid-padding))", ".layout-content": { display: "contents", "> div": { display: "contents" } }, ".grid-cell": { position: "relative", height: "100%", paddingX: "var(--grid-padding)", display: "flex", flexDirection: "column", outlineWidth: "1px", outlineStyle: "none", outlineColor: "var(--grid-outline-color)", ".block-gallery": { my: "0" } }, [`&.is-focused, &:hover, &[${y.S}]`]: { ".is-editable": { ".grid-cell": { outlineStyle: "solid" } }, ".add-column": { opacity: 1 } } }, ".node-cardLayoutItem, .node-cardAccentLayoutItem": { position: "relative", display: "flex", flexDirection: "column", justifyContent: "stretch", minWidth: 0, minHeight: 0, "> [data-node-view-wrapper]": { position: "relative", height: "100%", width: "100%" } }, ".node-cardNotes": { display: "none" }, ".block-table": { table: { '[data-node-view-content-inner="table"]': { display: "contents", '[data-node-view-content-inner="tableRow"]': { display: "contents" }, td: { verticalAlign: "top", ".block-heading [data-placeholder]::before, .gml-heading-wrapper [data-placeholder]::before": { display: "none" } } } }, td: { minWidth: "3em", paddingX: "1em", position: m.o ? "static" : "relative", ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-blockquote, .gml-callout": { maxWidth: e3 ? "75vw" : void 0 }, ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-paragraph, .gml-heading, .gml-title, .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote": { color: "var(--table-cell-text-color, var(--body-color))" }, "&:not(:first-of-type)": { borderInlineStart: "1px solid transparent" } }, ".selectedCell:after": { zIndex: 2, position: "absolute", content: '""', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: "trueblue.100", pointerEvents: "none", opacity: 0.4 }, "&.is-focused, &:hover": { '.themed-table[data-table-style="striped"], .themed-table[data-table-style="bordered"], .themed-table[data-table-style="vertical"]': { "td:not(:first-of-type)": { borderInlineStart: "1px solid var(--grid-outline-color)" } }, '.themed-table[data-table-style="horizontal"], .themed-table[data-table-style="outer"], .themed-table[data-table-style="none"]': { "td:not(:first-of-type)": { borderInlineStart: "1px dashed var(--grid-outline-color)" } } } }, ".footnote-label": { textDecoration: "underline", textDecorationColor: "var(--link-color)", _hover: { bgColor: "var(--accent-color-background-muted)", color: "gray.700", borderRadius: "sm" } }, ".footnote": { color: "var(--link-color)", _hover: { _after: { bgColor: "var(--accent-color-background-muted)", color: "gray.700" } } }, ".node-emoji": { color: "initial" }, ".node-gridLayout": { ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).compact } }, ".node-gridLayout :is(.block-paragraph, .gml-paragraph-wrapper)": { ...(0, h.K)(e3).compact }, ".gml-grid-cell:where(:not(.gml-card *))": { ".gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".gml-paragraph-wrapper": { ...(0, h.K)(e3).tight }, ".gml-grid-cell__content": { "> .first-block": { mt: 0 }, "> .last-block": { mb: 0 } } }, ".block-table td": { ".block, .block-paragraph, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { ...(0, h.K)(e3).tight, "&.first-block": { mt: (0, h.K)(e3).tight.my } }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight } }, ".gml-box .block-table td > .first-block": { mt: "0rem" }, ".gml-box .block-table td > .last-block": { mb: "0rem" }, '[data-node-view-content-inner="card"]:not(:has(> .node-cardAccentLayoutItem)) [data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-heading, &.block-title, &.gml-heading-wrapper, &.gml-title-wrapper": { "&:not(:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper, + .node-gridLayout))": { mb: (0, h._)(e3).relaxed.mb } } }, '[data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-paragraph, &.gml-paragraph-wrapper": { ...(0, h.K)(e3).compact, "+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper": { mt: (0, h._)(e3).compact.mt } } }, ".block-heading:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .block-heading:has(h1, h2, h3, h4)": { mt: (0, h._)(e3).superTight.mt }, ".gml-heading-wrapper:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .gml-heading-wrapper:has(h1, h2, h3, h4)": { mt: (0, h._)(e3).superTight.mt }, ".block-heading:has(+ .block-heading):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-heading-wrapper:has(+ .gml-heading-wrapper):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-label-group:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-label-group + :is(.block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper):where(:not(.gml-card *))": { mt: (0, h._)(e3).superTight.mt } }))({ isMobileDevice: e2, isDark: i2 }), ".gml-card .gml-card__body": { counterReset: "footnote" }, ".gml-card[data-overflow-mode='fluid-present']": { height: "auto" }, ".gml-card[data-seamless]": { paddingLeft: "var(--doc-padding-left, 0px)", paddingRight: "var(--doc-padding-right, 0px)" }, ...M, ...R, [`.${l.N}.is-nested`]: P, [`body:not([style*='cursor']) .${l.N}[${W.o}]`]: { cursor: "default", ".gml-card__canvas": { cursor: "auto" } }, [`.${D.J}`]: p, [`.${G.l}`]: p, [`.${n.Q}`]: n.L };
      return (0, r.f)(a2)(t2);
    } });
  });
  z.displayName = "GlobalCardStyles", e.s(["f", 0, z], 583170);
}, 241507, (e) => {
  "use strict";
  var t = e.i(755453), r = e.i(175863), a = e.i(423444), i = e.i(305463), o = e.i(572943), l = e.i(858895);
  let n = t.Extension.create({ name: "clipboardLight", addCommands: () => ({ insertMarkdownAt: (e2, t2) => ({ state: r2, tr: a2 }) => {
    try {
      let o2 = (0, i.o)(t2, r2.schema);
      return a2.replaceRange(e2.from, e2.to, o2), true;
    } catch (e3) {
      return console.warn("(caught) [Clipboard] insertMarkdownAt error", e3), false;
    }
  } }), addProseMirrorPlugins() {
    let e2 = this.editor;
    return [new r.x({ key: new r.p("clipboardLight"), props: { clipboardSerializer: { serializeFragment: (t2) => (0, l.Z)(t2, e2.schema) }, handlePaste: (t2, r2, o2) => (0, i.y)(e2, r2) || (0, a.K)(t2, r2, o2), transformPastedHTML: (e3) => (0, o.f)(e3) } })];
  } });
  e.s(["f", 0, n]);
}, 624994, (e) => {
  "use strict";
  e.i(755453), e.i(529232), e.i(655650), e.s([]);
}]);
