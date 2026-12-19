;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "72cc57f3-31ac-eb7d-8da3-1d4dac530ce5");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 143831, 307534, 57652, 942762, 170957, 102011, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(865799), n = e.i(428683), r = e.i(613616), t = e.i(555145), l = e.i(918228), a = e.i(887527), o = e.i(707065), d = e.i(358280), c = e.i(191788), x = e.i(493735), u = e.i(110872), f = e.i(326244);
  let m = "#8a3ce6", p = "#ed69da", h = o.q`
  from { background-position: 0% 0; }
  to { background-position: -200% 0; }
`, g = ({ discountPercent: e2 }) => (0, i.jsx)(d.O, { id: "t_forp", values: { discountPercent: e2 } }), j = ({ discountPercent: e2 }) => (0, i.jsx)(n.f, { as: "span", px: 3, py: 1, borderRadius: "full", color: "white", fontSize: "xs", fontWeight: "medium", whiteSpace: "nowrap", bg: `linear-gradient(110deg, ${m}, ${p}, ${m}, ${p}, ${m})`, bgSize: "200% 100%", animation: `${h} 5s linear infinite`, sx: { "@media (prefers-reduced-motion: reduce)": { animation: "none" } }, children: (0, i.jsx)(g, { discountPercent: e2 }) });
  e.s(["f", 0, ({ selectedBillingCycleKey: e2, setSelectedBillingCycleKey: o2, compact: p2 = false, formattedMaxAnnualDiscountPercentage: h2, showSale: b2 = false, showSaleToLoggedOut: v2 = false }) => {
    let y2 = (0, x.S)(), S2 = (0, f.f)({ includeLoggedOut: v2 }), w2 = b2 ? S2 : null, { containerRef: P2, measureRef: C2, pillFits: z2 } = ((e3) => {
      let i2 = (0, c.useRef)(null), s2 = (0, c.useRef)(null), [n2, r2] = (0, c.useState)(true);
      return (0, c.useLayoutEffect)(() => {
        let e4 = i2.current, n3 = s2.current;
        if (!e4 || !n3) return;
        let t2 = () => r2(n3.scrollWidth + 32 <= e4.clientWidth);
        if (t2(), "u" < typeof ResizeObserver) return;
        let l2 = new ResizeObserver(t2);
        return l2.observe(e4), l2.observe(n3), () => l2.disconnect();
      }, [e3]), { containerRef: i2, measureRef: s2, pillFits: n2 };
    })(w2 ? `sale-${w2.discountPercent}` : h2), O2 = [{ value: "monthly", label: y2.monthly.name }, { value: "yearly", label: y2.yearly.name }];
    if (!w2 && !h2) return (0, i.jsx)(u.f, { options: O2, value: e2, onChange: o2, compact: p2 });
    let I2 = [O2[0], { value: "yearly", label: (0, i.jsxs)(t.f, { as: "span", spacing: 2, children: [(0, i.jsx)(n.f, { as: "span", children: y2.yearly.name }), w2 ? (0, i.jsx)(j, { discountPercent: w2.discountPercent }) : (0, i.jsx)(s.f, { colorScheme: "green", textTransform: "none", children: (0, i.jsx)(d.O, { id: "IyVutp", values: { formattedMaxAnnualDiscountPercentage: h2 } }) })] }) }];
    return (0, i.jsxs)(r.f, { ref: P2, pos: "relative", w: "full", direction: "column", align: "center", children: [(0, i.jsx)(n.f, { ref: C2, "aria-hidden": true, pos: "absolute", top: 0, insetStart: 0, w: "max-content", visibility: "hidden", pointerEvents: "none", children: (0, i.jsx)(u.f, { options: I2, value: e2, onChange: () => {
    }, compact: p2 }) }), z2 ? (0, i.jsx)(u.f, { options: I2, value: e2, onChange: o2, compact: p2 }) : (0, i.jsxs)(l.f, { spacing: 2, alignItems: "center", children: [(0, i.jsx)(a.f, { fontSize: "sm", fontWeight: "semibold", textAlign: "center", children: w2 ? (0, i.jsx)(a.f, { as: "span", color: m, children: (0, i.jsx)(g, { discountPercent: w2.discountPercent }) }) : (0, i.jsx)(d.O, { id: "1ZzIN2", values: { formattedMaxAnnualDiscountPercentage: h2 }, components: { 0: (0, i.jsx)(a.f, { as: "span", color: "green.500" }) } }) }), (0, i.jsx)(u.f, { options: O2, value: e2, onChange: o2, compact: p2 })] })] });
  }], 143831);
  var b = e.i(818315), v = e.i(382167), y = e.i(654656), S = e.i(575084), w = e.i(541075), P = e.i(971681), C = e.i(103104);
  e.s(["f", 0, ({ flags: e2 }) => {
    let { creditsCopyVariant: s2 } = e2;
    return (0, i.jsxs)(l.f, { spacing: "4", px: 6, pt: 4, pb: 12, children: ["deemphasized" !== s2 && (0, i.jsx)(a.f, { fontSize: "xs", color: "blue.800", textAlign: "center", children: (0, i.jsxs)("em", { children: ["*", " ", (0, i.jsx)(d.O, { id: "NsjHuN", values: { AGENT_PROPER_NOUN: C.Hq } })] }) }), (0, i.jsxs)(y.f, { spacing: 3, w: "full", color: "gray.600", children: [(0, i.jsx)(v.f, { href: P.D.UPGRADE_TO_PAID, isExternal: true, color: "blue.600", fontSize: "sm", fontWeight: "semibold", children: (0, i.jsxs)(t.f, { as: "span", spacing: 2, children: [(0, i.jsx)(a.f, { as: "span", children: (0, i.jsx)(d.O, { id: "gYm9yu" }) }), (0, i.jsx)(w.f, { icon: S.MR, size: "xs" })] }) }), (0, i.jsxs)(l.f, { direction: { base: "column", md: "row" }, spacing: 3, align: "center", fontSize: "xs", children: [(0, i.jsxs)(t.f, { spacing: 2, children: [(0, i.jsx)(b.f, { src: "https://static.gamma.app/images/aicpa-official-logo-574819c0.png", alt: "", boxSize: 4 }), (0, i.jsx)(a.f, { children: (0, i.jsx)(d.O, { id: "qUM2SK", components: { 0: (0, i.jsx)(a.f, { as: "span", fontWeight: "semibold" }) } }) })] }), (0, i.jsx)(a.f, { as: "span", display: { base: "none", md: "block" }, "aria-hidden": true, children: "\xB7" }), (0, i.jsx)(v.f, { href: "https://trust.gamma.app", isExternal: true, color: "blue.600", fontWeight: "semibold", children: (0, i.jsxs)(t.f, { as: "span", spacing: 1, children: [(0, i.jsx)(a.f, { as: "span", children: (0, i.jsx)(d.O, { id: "yd-DUw" }) }), (0, i.jsx)(w.f, { icon: S.MR, size: "xs" })] }) }), (0, i.jsx)(a.f, { as: "span", display: { base: "none", md: "block" }, "aria-hidden": true, children: "\xB7" }), (0, i.jsx)(a.f, { children: (0, i.jsx)(d.O, { id: "VjrRun" }) })] })] })] });
  }], 307534);
  var z = e.i(996651), O = e.i(843946), I = e.i(969641), k = e.i(402818), T = e.i(860686), R = e.i(857051), A = e.i(676828), D = e.i(346037), W = e.i(457252), H = e.i(96095), $ = e.i(641295), B = e.i(524473);
  e.i(828525);
  var E = e.i(896620), F = e.i(315261), M = e.i(408122), _ = e.i(98908), L = e.i(41158);
  let K = (0, e.i(476116).default)((e2) => {
    let [i2, s2, n2, r2, t2] = e2.icon, l2 = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i2} ${s2}">
      <path d="${t2}" />
    </svg>
  `.trim()).replace(/'/g, "%27").replace(/"/g, "%22");
    return `data:image/svg+xml,${l2}`;
  });
  e.i(185340);
  var N = e.i(976154), U = e.i(849187), Y = e.i(607663), q = e.i(936150), G = e.i(99243);
  e.i(832019);
  var J = e.i(736386), V = e.i(266221), X = e.i(842368);
  e.i(615835);
  var Z = e.i(25747);
  e.i(188970);
  var Q = e.i(869557), ee = e.i(379457);
  e.i(905506);
  var ei = e.i(45652), es = e.i(571371), en = e.i(25869);
  let er = (e2) => `product_details_${e2}`, et = ({ feature: e2, type: r2 }) => {
    let t2 = (0, ei.Q)(), l2 = !e2.isBeta && !e2.infoTip;
    return (0, i.jsxs)(D.I, { display: "flex", alignItems: "baseline", gap: 2, fontWeight: "medium", fontSize: "xs", color: "feature" === r2 ? "blue.800" : "gray.900", children: ["feature" === r2 ? (0, i.jsx)(n.f, { bg: "gradient.brand.bg", as: "span", display: "inline-block", sx: { width: "1em", height: "1em", maskImage: `url(${K(S.zz)})`, maskSize: "contain", maskRepeat: "no-repeat" }, flexShrink: 0 }) : "comingSoon" === r2 ? (0, i.jsx)(n.f, { color: "gray.500", children: (0, i.jsx)(w.f, { icon: B.FB }) }) : (0, i.jsx)(n.f, { color: "green.500", children: (0, i.jsx)(w.f, { icon: S.Le }) }), (0, i.jsxs)(n.f, { display: "inline", children: ["feature" === r2 ? (0, i.jsx)(a.f, { fontWeight: "semibold", as: "span", ...!l2 && { me: 1 }, children: e2.label }) : (0, i.jsx)(a.f, { as: "span", ...!l2 && { me: 1 }, children: e2.label }), t2 && e2.infoTip && (0, i.jsx)(F.f, { lineHeight: "1", label: e2.infoTip }), e2.isBeta && (0, i.jsx)(s.f, { colorScheme: "teal", size: "xxs", py: "0", mt: "-2px", children: (0, i.jsx)(d.O, { id: "YBt9YP" }) })] })] });
  }, el = () => (0, i.jsx)(H.f, { height: "42px", width: "100%" }), ea = ({ productKey: e2, planCreditsJson: s2 }) => {
    let n2 = s2[e2].enabled ? M.X.number(s2[e2].monthlyCredits, { notation: "compact" }) : void 0;
    return n2 ? (0, i.jsx)(d.O, { id: "0Smf9A", values: { creditsAmount: n2 } }) : null;
  }, eo = ({ displayAsTwoLines: e2 }) => (0, i.jsxs)(y.f, { gap: 2, alignItems: "flex-start", children: [(0, i.jsx)(n.f, { minH: "12", children: (0, i.jsxs)(l.f, { align: e2 ? "flex-start" : "center", direction: e2 ? "column" : "row", children: [(0, i.jsx)(H.f, { height: "2.8rem", width: "4.5em" }), (0, i.jsx)(H.f, { height: "16px", width: "5em" })] }) }), (0, i.jsx)(H.f, { height: "18px", width: "10em" })] }), ed = (0, c.memo)(({ isFree: e2, selectedBillingCycleKey: s2, productPrice: r2, displayAsTwoLines: t2 }) => {
    let l2 = (0, c.useMemo)(() => r2?.frequencyUnit === "year" ? (0, X.Y)(r2) : null, [r2]), o2 = l2?.price, x2 = l2?.discountedPrice;
    return (0, i.jsx)(a.f, { textAlign: t2 ? "left" : void 0, color: "gray.600", fontSize: "xs", children: e2 ? (0, i.jsx)(i.Fragment, { children: "\xA0" }) : "monthly" === s2 ? (0, i.jsx)(d.O, { id: "aIkeAd" }) : x2 ? (0, i.jsx)(d.O, { id: "tQyfde", values: { price: o2, discountedPrice: x2 }, components: { 0: (0, i.jsx)(n.f, { as: "span", textDecoration: "line-through", me: 1, color: "gray.400" }) } }) : (0, i.jsx)(d.O, { id: "_PHvx9", values: { price: o2 } }) });
  });
  ed.displayName = "BillingCycleDescription";
  let ec = ({ productPrice: e2, isPerSeat: s2 }) => {
    if (e2?.frequencyUnit !== "year") return null;
    let { price: r2, discountedPrice: t2 } = (0, X.Y)(e2);
    if (!r2) return null;
    let l2 = t2 ? (0, i.jsx)(n.f, { as: "span", textDecoration: "line-through", me: 1, color: "gray.400", children: r2 }) : null, o2 = t2 ?? r2;
    return (0, i.jsx)(a.f, { children: s2 ? (0, i.jsx)(d.O, { id: "S-2Pgc", values: { originalPrice: l2, annualPrice: o2 } }) : (0, i.jsx)(d.O, { id: "r-M92D", values: { originalPrice: l2, annualPrice: o2 } }) });
  }, ex = () => (0, i.jsxs)(y.f, { gap: 2, alignItems: "flex-start", children: [(0, i.jsx)(n.f, { minH: { base: void 0, md: "12" }, display: "flex", alignItems: "flex-end", children: (0, i.jsx)(a.f, { fontSize: { base: "1.6rem", md: "2.2rem" }, fontFamily: "heading", fontWeight: "semibold", lineHeight: "1", letterSpacing: "-0.02em", color: "blue.950", children: (0, i.jsx)(d.O, { id: "t2MTpW" }) }) }), (0, i.jsx)(a.f, { color: "gray.600", fontSize: "xs", children: (0, i.jsx)(d.O, { id: "V6hopB" }) })] }), eu = (0, c.memo)(({ isFree: e2, productPrices: s2, selectedBillingCycleKey: r2, freeCurrency: t2, isPerSeat: o2 }) => {
    let { isUserLoading: c2 } = (0, Z.G)(), x2 = (0, en.$)(r2, s2), u2 = s2?.[x2], f2 = e2 ? t2 : u2?.currency, { price: m2, discountedPrice: p2 } = (0, X.d)(u2), h2 = 100 > (0, X.c)(f2) || (0, X.w)(f2) || (0, X.P)(f2) || !e2 && !!p2, g2 = f2 && !/\p{L}/u.test((0, q.f)(0, { currency: f2 })) ? f2.toUpperCase() : null, j2 = "@container (min-width: 19rem)", b2 = h2 && !e2, v2 = Math.max(1, (p2 ?? m2 ?? "").length / 13), S2 = (0, ei.Q)(), w2 = e2 ? !t2 : !u2;
    if (!S2 || c2 || w2) return (0, i.jsx)(eo, { displayAsTwoLines: h2 });
    let P2 = (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(a.f, { fontSize: { base: "2rem", md: "2.8rem" }, fontFamily: "heading", fontWeight: "semibold", lineHeight: "1", color: "blue.950", children: (0, q.f)(0, { currency: f2 }) }), (0, i.jsx)(a.f, { fontSize: "xs", color: "gray.600", lineHeight: h2 ? 1 : void 0, pb: h2 ? "1" : void 0, children: "\xA0" })] });
    return (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(y.f, { gap: 2, alignItems: "flex-start", children: [(0, i.jsxs)(n.f, { minH: { base: void 0, md: "12" }, children: [(0, i.jsx)(l.f, { align: h2 ? "flex-start" : "center", direction: h2 ? "column" : "row", ...b2 && { spacing: 0, gap: 2, sx: { [j2]: { flexDirection: "row", alignItems: "center" } } }, children: e2 ? P2 : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(a.f, { fontSize: h2 ? "1.75rem" : { base: "2rem", md: "2.8rem" }, sx: h2 ? { "@supports (font-size: 1cqi)": { fontSize: `clamp(1.5rem, ${(16 / v2).toFixed(2)}cqi, 2.8rem)`, ...b2 && { [j2]: { fontSize: `min(2.8rem, calc((100cqi - 5.25rem) / ${(6.2 * v2).toFixed(2)}))` } } } } : void 0, whiteSpace: "nowrap", fontFamily: "heading", fontWeight: "semibold", lineHeight: "1", color: "blue.950", children: (0, i.jsx)(ef, { productPrice: u2 }) }), (0, i.jsxs)(y.f, { spacing: 0, alignItems: "flex-start", fontSize: "xs", color: "gray.600", lineHeight: "1.3", children: [(0, i.jsx)(a.f, { children: o2 ? (0, i.jsx)(d.O, { id: "oRwjgs" }) : g2 ? (0, i.jsx)(d.O, { id: "4v9bBI", values: { currencyCode: g2 } }) : (0, i.jsx)(d.O, { id: "h7rOuY" }) }), !b2 && (0, i.jsx)(ec, { productPrice: u2, isPerSeat: o2 })] })] }) }), b2 && (0, i.jsx)(n.f, { fontSize: "xs", color: "gray.600", lineHeight: "1.3", pt: 1, children: (0, i.jsx)(ec, { productPrice: u2, isPerSeat: o2 }) })] }), e2 && (0, i.jsx)(ed, { isFree: e2, selectedBillingCycleKey: x2, productPrice: u2, displayAsTwoLines: h2 })] }) });
  });
  eu.displayName = "PricePreview";
  let ef = (0, c.memo)(({ productPrice: e2 }) => {
    let { discountedPrice: s2, price: n2 } = (0, X.d)(e2) || {};
    return s2 ? (0, i.jsxs)(l.f, { direction: "row", alignItems: "center", flexWrap: "wrap", rowGap: 0, children: [(0, i.jsx)(a.f, { color: "gray.400", fontSize: "0.72em", textDecoration: "line-through", children: n2 }), (0, i.jsx)(a.f, { children: s2 })] }) : (0, i.jsx)(i.Fragment, { children: n2 });
  });
  ef.displayName = "PricePerSeatPerMonth";
  let em = ({ value: e2, setValue: s2, min: n2, max: t2, isDisabled: o2, disabledLabel: x2 }) => {
    let u2 = (0, U.S)("businessProductCheckout"), [f2, m2] = (0, c.useState)(String(e2)), [p2, h2] = (0, c.useState)(false);
    (0, c.useEffect)(() => {
      m2(String(e2));
    }, [e2]);
    let g2 = parseInt(f2) || 0, j2 = g2 < n2 || g2 > t2;
    return (0, c.useEffect)(() => {
      if (!j2) return void h2(false);
      let e3 = setTimeout(() => {
        h2(true);
      }, 500);
      return () => clearTimeout(e3);
    }, [j2]), (0, i.jsx)(i.Fragment, { children: (0, i.jsx)(E.f, { label: x2 ?? M.X._({ id: "7yiE59" }), isDisabled: !o2, children: (0, i.jsx)(z.K, { children: (0, i.jsxs)(l.f, { spacing: 3, direction: "row", justifyContent: "space-between", alignItems: "center", children: [u2 && (0, i.jsx)(O.f, { fontSize: "xs", fontWeight: "semibold", color: "gray.500", mb: 0, me: 0, whiteSpace: "nowrap", children: (0, i.jsx)(d.O, { id: "X4GZzB" }) }), (0, i.jsxs)(W.a, { w: 24, value: f2, onChange: (e3) => {
      m2(e3.replace(/\./g, ""));
    }, min: n2, max: t2, precision: 0, isInvalid: p2, isDisabled: o2, children: [(0, i.jsx)(W.M, { step: 1, onBlur: () => {
      let e3 = parseInt(f2) || n2;
      s2(Math.max(n2, Math.min(t2, e3)));
    }, ...p2 && { borderColor: "red.500 !important", boxShadow: "0 0 0 1px red.500 !important", _focusVisible: { boxShadow: "0 0 0 1px red.500 !important" } } }), (0, i.jsxs)(W.k, { children: [(0, i.jsx)(W.Z, {}), (0, i.jsx)(W.I, {})] })] }), (0, i.jsx)(r.f, { flex: 1, children: p2 && (0, i.jsx)(a.f, { fontSize: "xxs", color: "red.500", flex: 1, lineHeight: "1.2", children: (0, i.jsx)(d.O, { id: "hpY7Ja", values: { min: n2, max: t2 } }) }) })] }) }) }) });
  }, ep = ({ productKey: e2, productPrices: n2, numSeats: r2, setNumSeats: t2, minSeats: a2, maxSeats: o2, isDisabled: c2, disabledLabel: x2, px: u2 = 4 }) => {
    let f2 = (0, U.S)("businessProductCheckout");
    return (0, i.jsx)(l.f, { spacing: 1, px: u2, py: 3, borderY: "1px solid", borderColor: "blue.200", justifyContent: "center", alignItems: "flex-start", w: "100%", minH: "66px", children: "business" !== e2 || f2 ? (0, i.jsxs)(i.Fragment, { children: [n2 ? (0, i.jsx)(em, { value: r2, setValue: t2, min: a2, max: o2, isDisabled: c2, disabledLabel: x2 }) : null, !n2 && (0, i.jsx)(el, {})] }) : (0, i.jsx)(s.f, { size: "sm", bg: "ultramarine.700", color: "white", textTransform: "unset", children: (0, i.jsx)(d.O, { id: "yvS0k1" }) }) });
  }, eh = ({ children: e2, showBorders: s2 = true, px: r2 = 4 }) => (0, i.jsxs)(T.f, { px: r2, py: 3, borderY: "1px solid", borderTopColor: s2 ? "blue.200" : "transparent", borderBottomColor: "blue.200", w: "100%", minH: "66px", children: [(0, i.jsx)(R.f, { area: "1 / 1", visibility: "hidden", "aria-hidden": "true", children: (0, i.jsx)(n.f, { h: 10 }) }), e2 ? (0, i.jsx)(R.f, { area: "1 / 1", display: "flex", alignItems: "center", minW: 0, children: e2 }) : null] }), eg = ({ flag: e2, isDisabled: i2, ssrMounted: s2, featureFlags: n2 }) => s2 ? !i2 && (void 0 === e2 || n2[e2]) : void 0 === e2 && void 0 === i2, ej = ({ children: e2 }) => (0, i.jsx)(n.f, { display: { base: "contents", md: "grid" }, gridTemplateRows: "subgrid", gridTemplateColumns: "subgrid", gridRow: "span 5", gridColumn: "span 2", children: e2 });
  e.s(["f", 0, ({ plans: e2, title: r2, tagline: t2, selectedPlan: o2, onSelectPlan: f2, productPricesByProduct: m2, isUpgrade: p2 = true, currentProduct: h2, currentFrequency: g2, upgradeDisabled: j2, onClick: b2, isPublic: v2, selectedBillingCycleKey: S2, numSeats: w2, setNumSeats: P2, minSeats: C2, maxSeats: z2, isSeatCountDisabled: O2, isHighlighted: T2, highlightedProduct: R2, showBadge: W2 = true, unifiedLayout: H2, planCreditsJson: $2, plusSlideLimitPaintedDoor: B2, freeCurrency: F2, isButtonLoading: _2, hasScheduledDowngrade: K2, isScheduledDowngradeTarget: q2 = false, banner: ee2, footnote: el2 }) => {
    let eo2 = (0, c.useRef)(null), { user: ed2, isUserLoading: ec2 } = (0, Z.G)(), ef2 = (0, U.R)(), em2 = (0, ei.Q)(), ej2 = o2 && e2.includes(o2) ? o2 : e2[0];
    if (!ej2) throw Error("ProductDetails requires at least one plan");
    let eb2 = e2.length > 1, ev2 = m2?.[ej2], ey2 = "free" === ej2, eS2 = h2 === ej2, ew2 = !v2 && (!b2 || ey2 && !eS2), { name: eP2, canSelectNumSeats: eC, shouldLinkToContactSales: ez } = x.H[ej2], eO = eC && C2 > z2, eI = (0, en.$)(S2, ev2), ek = g2 === N.nJ.Month && "monthly" === eI || g2 === N.nJ.Year && "yearly" === eI, eT = eS2 && ek, eR = (0, U.S)("businessProductCheckout"), eA = (0, Q.f)(), eD = (0, X.v)(eA), { openCancelDowngradeModal: eW } = (0, J.l)(), { isSalesAssisted: eH } = (0, V.U)(), e$ = (0, en.o)({ subscriptionProductKey: eD, newProductKey: ej2, isCurrentPlanSalesLed: eH }), eB = (0, en.k)({ subscriptionProductKey: eD, newProductKey: ej2, isCurrentPlanSalesLed: eH }), eE = (0, U.S)("creditsCopyVariant"), eF = (0, U.S)("ai-credits"), eM = (0, U.S)("auditLogs"), e_ = eT && !!K2, eL = (0, Y.f)(() => {
      let e3 = { planCreditsJson: $2, creditsCopyVariant: eE, aiCredits: eF, auditLogs: eM, plusSlideLimitPaintedDoor: B2 }, i2 = (0, x.I)(ej2, e3, H2);
      if (!eb2) return i2;
      if (!H2) throw Error("ProductDetails requires a unifiedLayout for multi-plan slots");
      if ("plus" !== ej2 && "pro" !== ej2 && "ultra" !== ej2) throw Error(`Plan-switcher feature lists do not support ${ej2}`);
      let s2 = (0, x.W)(H2, ej2, e3);
      return { ...i2, ...s2 };
    }, [eb2, ej2, $2, B2, eE, eF, eM, H2]), { description: eK, highlights: eN, includesHeading: eU, includes: eY, comingSoonHeading: eq, comingSoon: eG } = eL, eJ = W2 ? eL.badge : void 0, eV = r2 ?? eP2, eX = T2 ?? (!!R2 && e2.includes(R2)), eZ = T2 ?? R2 === ej2;
    return (0, i.jsxs)(n.f, { ref: eo2, id: er(ej2), scrollSnapAlign: "center", w: "auto", position: "relative", className: "product-details", display: "grid", gridTemplateRows: "subgrid", gridRow: "span 5", rowGap: 0, minW: 0, gridTemplateColumns: "minmax(0, 1fr)", bg: "white", borderRadius: "lg", borderTopRadius: ee2 ? 0 : "lg", ...eX ? { borderColor: "blue.500", borderWidth: "2px", borderStyle: "solid", boxShadow: "lg" } : { borderColor: "gray.200", borderWidth: "1px", borderStyle: "solid", boxShadow: "sm" }, children: [ee2 && (0, i.jsx)(n.f, { position: "absolute", bottom: "100%", insetStart: eX ? "-2px" : "-1px", insetEnd: eX ? "-2px" : "-1px", children: ee2 }), (0, i.jsxs)(y.f, { alignItems: "flex-start", spacing: 1, pt: 5, px: 5, children: [eJ ? (0, i.jsx)(y.f, { alignItems: "flex-end", flex: 1, w: "100%", children: eJ }) : (0, i.jsx)(s.f, { variant: "solid", textTransform: "none", visibility: "hidden", children: "\xA0blah" }), (0, i.jsx)(A.f, { size: "xl", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flexShrink: 0, children: eV })] }), (0, i.jsx)(n.f, { px: 5, pt: 2, children: (0, i.jsx)(a.f, { fontSize: "xs", color: "gray.600", lineHeight: "1.3", children: t2 ?? eK }) }), (0, i.jsx)(n.f, { px: 5, pt: { base: 2, md: 4 }, pb: 5, sx: { containerType: "inline-size" }, children: eL.showCustomPrice ? (0, i.jsx)(ex, {}) : (0, i.jsx)(eu, { productPrices: ev2, isFree: ey2, selectedBillingCycleKey: S2, freeCurrency: F2, isPerSeat: "team" === ej2 || "business" === ej2 || w2 > 1 || C2 > 1 }) }), eb2 ? (0, i.jsx)(eh, { px: 5, children: (0, i.jsx)(u.f, { value: ej2, onChange: (e3) => f2?.(e3), compact: true, variant: "flat", isFullWidth: true, options: e2.map((e3) => ({ value: e3, label: x.H[e3].name, subLabel: (0, i.jsx)(ea, { productKey: e3, planCreditsJson: $2 }) })) }) }) : eO ? (0, i.jsx)(ep, { px: 5, productKey: ej2, productPrices: ev2, numSeats: C2, minSeats: C2, maxSeats: C2, setNumSeats: P2, isDisabled: true, disabledLabel: M.X._({ id: "zeJ4Iw" }) }) : eC ? (0, i.jsx)(ep, { px: 5, productKey: ej2, productPrices: ev2, numSeats: w2, minSeats: C2, maxSeats: z2, setNumSeats: P2, isDisabled: O2 }) : H2 || "enterprise" === ej2 ? (0, i.jsx)(eh, { showBorders: "enterprise" === ej2, px: 5, children: "enterprise" === ej2 && (0, i.jsx)(a.f, { fontSize: "xs", color: "gray.600", children: (0, i.jsx)(d.O, { id: "nlXA4E" }) }) }) : (0, i.jsx)(k.f, { borderColor: eX ? "blue.100" : "gray.100", my: 1 }), (0, i.jsxs)(l.f, { p: 5, spacing: 4, flex: 1, children: [ew2 ? (0, i.jsx)(i.Fragment, {}) : q2 ? (0, i.jsx)(I.f, { variant: "plain", size: "md", isDisabled: true, visibility: ew2 ? "hidden" : "visible", children: (0, i.jsx)(d.O, { id: "ThaNT2" }) }) : e_ ? (0, i.jsx)(es.h, { size: "md", onClick: () => eW({ source: "upsell_re_enable" }), visibility: ew2 ? "hidden" : "visible", isDisabled: j2, children: (0, i.jsx)(d.O, { id: "KzYilP" }) }) : ("enterprise" === ej2 || eO || !eR && ez) && !eT ? (0, i.jsx)(I.f, { variant: eZ ? "special" : "outline", size: "md", as: "a", href: (0, G.j)(G.f.UPSELL_MODAL_BUSINESS), target: "_blank", visibility: ew2 ? "hidden" : "visible", children: (0, i.jsx)(d.O, { id: "DFFB2t" }) }) : v2 ? (0, i.jsx)(I.f, { variant: eZ ? "special" : "outline", size: "md", as: L.default, href: ed2 && !ec2 ? `/settings?get-gamma-pro=true&product=${ej2}` : "/signup", onClick: () => b2?.(ej2), children: ey2 ? (0, i.jsx)(d.O, { id: "XO628f" }) : (0, i.jsx)(d.O, { id: "ZDIydz" }) }) : eT ? (0, i.jsx)(I.f, { as: n.f, variant: "plain", size: "md", isDisabled: true, visibility: ew2 ? "hidden" : "visible", children: (0, i.jsx)(d.O, { id: "wSfp0e" }) }) : (0, i.jsx)(E.f, { label: eB, isDisabled: !eB, children: (0, i.jsx)(I.f, { variant: eZ ? "special" : "outline", size: "md", onClick: () => b2?.(ej2), visibility: ew2 ? "hidden" : "visible", isLoading: _2, isDisabled: j2 || eT || !e$, children: eS2 ? "monthly" === eI ? (0, i.jsx)(d.O, { id: "rdZlzY" }) : (0, i.jsx)(d.O, { id: "aOX6Nj" }) : p2 ? (0, i.jsx)(d.O, { id: "pDhZ5t", values: { name: eP2 } }) : (0, i.jsx)(d.O, { id: "EfSWQK", values: { name: eP2 } }) }) }), em2 && "deemphasized" !== eE && (0, i.jsx)(D.S, { spacing: 1, minH: { base: void 0, md: "43px" }, children: eN.filter(({ flag: e3, isDisabled: i2 }) => eg({ flag: e3, isDisabled: i2, ssrMounted: em2, featureFlags: ef2 })).map((e3, s2) => (0, i.jsx)(et, { feature: e3, type: "feature" }, s2)) }), (0, i.jsxs)(l.f, { spacing: 1, children: [(0, i.jsx)(a.f, { fontSize: "xs", fontWeight: "semibold", color: "gray.600", children: eU }), (0, i.jsx)(D.S, { spacing: 1, children: eY?.filter(({ flag: e3, isDisabled: i2 }) => eg({ flag: e3, isDisabled: i2, ssrMounted: em2, featureFlags: ef2 })).map((e3, s2) => (0, i.jsx)(et, { feature: e3, type: "include" }, s2)) }), eG && eG.length > 0 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(a.f, { fontSize: "xs", fontWeight: "semibold", color: "gray.500", mt: 1, children: eq }), (0, i.jsx)(D.S, { spacing: 1, mb: 1, children: eG.map((e3, s2) => (0, i.jsx)(et, { feature: e3, type: "comingSoon" }, s2)) })] }), el2] })] })] });
  }, "U", 0, ({ children: e2, productKeyToScrollTo: s2, wrapCards: n2 = false, pairCardsOnWrap: r2 = false, fillRow: t2 = false, topBannerSpace: l2 }) => {
    let a2 = (0, c.useRef)(null), o2 = (0, $.f)({ base: true, sm: false });
    (0, c.useEffect)(() => {
      if (!a2.current || !o2 || !s2) return;
      let e3 = a2.current, i2 = document.getElementById(er(s2));
      i2 && (0, ee.g)({ container: e3, child: i2, behavior: "auto", block: "nearest", inline: "center" });
    }, [o2, s2]);
    let d2 = c.Children.count(e2);
    return (0, i.jsx)(T.f, { ref: a2, gridAutoFlow: { base: "column", sm: "row", md: n2 ? "row" : "column" }, gridTemplateRows: "repeat(5, auto)", gridAutoColumns: { base: "80vw", md: "minmax(0, 20rem)" }, gridTemplateColumns: { base: "none", sm: "repeat(2, minmax(0, 1fr))", md: n2 ? "repeat(auto-fit, minmax(245px, 20rem))" : `repeat(${d2}, minmax(0, ${t2 ? "24.5rem" : "20rem"}))` }, columnGap: { base: 2, lg: t2 ? 5 : 4 }, rowGap: { base: 2, lg: 4 }, justifyContent: { base: "flex-start", sm: "center" }, zIndex: 1, maxW: t2 ? { base: "100%", md: "76rem" } : { base: "100%", md: "90vw", "2xl": "80vw" }, overflow: { base: "auto", sm: "visible" }, scrollSnapType: { base: "x mandatory", sm: "none" }, position: "relative", px: { base: "10vw", sm: 4, md: "unset" }, pb: { base: 8, md: "unset" }, pt: l2, w: "100%", children: r2 ? (0, _.default)(c.Children.toArray(e2), 2).map((e3, s3) => (0, i.jsx)(ej, { children: e3 }, s3)) : e2 });
  }], 57652);
  var eb = e.i(335799);
  let ev = { boxShadow: "none", borderBottom: "0 none", border: "0 none", _hover: { bg: "white" }, px: { base: 6, lg: 12 }, borderRadius: "lg !important", borderBottomRadius: "none !important", bg: "whiteAlpha.500", color: "blackAlpha.600", _active: { bg: "white", color: "blue.950" }, _focusWithin: { shadow: "outline" } };
  e.s(["f", 0, ({ targetAudience: e2, setTargetAudience: s2 }) => (0, i.jsx)(r.f, { pos: "relative", justifyContent: "center", alignItems: "center", children: (0, i.jsxs)(eb.f, { variant: "plain", borderRadius: "none", size: { base: "md", md: "lg" }, gap: 0, children: [(0, i.jsx)(I.f, { onClick: () => s2("individual"), isActive: "individual" === e2, ...ev, children: (0, x.r)().individual.name }), (0, i.jsx)(I.f, { onClick: () => s2("group"), isActive: "group" === e2, ...ev, children: (0, x.r)().group.name })] }) })], 942762);
  var ey = e.i(792565), eS = e.i(907839);
  let ew = () => {
    let [e2, i2, s2] = (0, ey.j)(eS.f.purchaseIntent, void 0);
    return { purchaseIntent: e2, setPurchaseIntent: i2, clearPurchaseIntent: s2 };
  };
  e.s(["f", 0, ew], 170957);
  var eP = e.i(905377);
  e.s(["f", 0, ({ workspaceSubscriptionProductKey: e2, workspaceSubscriptionFrequency: i2, currentWorkspaceMinRequiredSeats: s2, currentSubscriptionSeats: n2, targetProduct: r2, targetFeature: t2, defaultSelectedIndividualPlan: l2 }) => {
    let { purchaseIntent: a2 } = ew(), o2 = (0, U.S)("billingCycleMonthly"), [d2, u2] = (0, c.useState)(a2?.frequency ?? void 0), f2 = r2 ?? a2?.product, m2 = (0, en.K)(f2), p2 = (0, en.K)(null === e2 && t2 ? (0, X.A)(t2) : null), h2 = m2 ?? p2, [g2, j2] = (0, c.useState)(h2 ? x.H[h2].targetAudience : void 0), [b2, v2] = (0, c.useState)(void 0), [y2, S2] = (0, c.useState)({ free: void 0, pro: void 0, plus: void 0, ultra: void 0, team: a2?.numSeats, business: a2?.numSeats, enterprise: void 0 }), w2 = (0, c.useMemo)(() => g2 || (null === e2 ? "individual" : x.H[e2].targetAudience), [g2, e2]), P2 = (0, c.useCallback)((e3) => {
      j2(e3);
    }, []), C2 = (0, c.useMemo)(() => d2 || (i2 === N.nJ.Month ? "monthly" : i2 === N.nJ.Year ? "yearly" : o2 ? "monthly" : "yearly"), [d2, i2, o2]), z2 = (0, c.useCallback)((e3) => {
      u2(e3);
    }, []), O2 = (0, c.useMemo)(() => {
      let e3;
      return e3 = {}, x.$.forEach((i3) => {
        let r3 = Math.max(y2[i3] ?? 1, s2 ?? 1, n2 ?? 1, (0, eP.n)(i3));
        e3[i3] = r3;
      }), e3;
    }, [y2, s2, n2]), I2 = (0, c.useCallback)((e3, i3) => {
      S2((s3) => ({ ...s3, [e3]: i3 }));
    }, []);
    return { intendedProduct: f2, targetAudience: w2, setTargetAudience: P2, selectedBillingCycleKey: C2, setSelectedBillingCycleKey: z2, numSeatsForProduct: O2, setNumSeatsForProduct: I2, selectedIndividualPlan: b2 ?? l2, setSelectedIndividualPlan: (0, c.useCallback)((e3) => {
      v2(e3);
    }, []), resetPricingTable: (0, c.useCallback)(() => {
      u2(void 0), v2(void 0), S2({ free: void 0, pro: void 0, plus: void 0, ultra: void 0, team: void 0, business: void 0, enterprise: void 0 }), j2(void 0);
    }, []) };
  }], 102011);
}]);
