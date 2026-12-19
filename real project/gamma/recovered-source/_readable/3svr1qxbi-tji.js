;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "68d91ee2-379f-f289-4b5f-570ff657862e");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 512257, 804398, 180313, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), s = e.i(613616), r = e.i(996651), l = e.i(555145), n = e.i(721455), o = e.i(148318), a = e.i(182895), d = e.i(704273), c = e.i(259658), h = e.i(935020), u = e.i(887527), f = e.i(524473), p = e.i(541075), x = e.i(191788);
  let g = ["1:1", "16:9", "4:3", "3:4", "4:5", "9:16"], m = { "1:1": f.xl, "16:9": f.SC, "4:3": f.SC, "4:5": f.DV, "3:4": f.DV, "9:16": f.DV }, b = (0, x.memo)(({ value: e2, onChange: x2, isDisabled: b2, usePortal: j2 }) => {
    let y2 = (0, i.jsx)(d.f, { maxH: "290px", overflowY: "auto", overflowX: "hidden", minW: "0", zIndex: j2 ? "popover" : void 0, children: (0, i.jsx)(c.f, { value: e2, type: "radio", onChange: (e3) => {
      x2(Array.isArray(e3) ? e3[0] : e3);
    }, children: g.map((e3) => (0, i.jsx)(a.f, { value: e3, children: (0, i.jsxs)(l.f, { spacing: 2, children: [(0, i.jsx)(s.f, { width: "24px", height: "24px", align: "center", justify: "center", children: (0, i.jsx)(p.f, { icon: m[e3], fixedWidth: true }) }), (0, i.jsx)(u.f, { as: "span", children: e3 })] }) }, e3)) }) });
    return (0, i.jsx)(r.K, { children: (0, i.jsxs)(n.k, { isLazy: true, children: [(0, i.jsx)(o.f, { as: t.f, variant: "plain", isDisabled: b2, w: "100%", textAlign: "start", justifyContent: "space-between", rightIcon: (0, i.jsx)(p.f, { icon: f.dH }), boxShadow: "none", size: "sm", fontWeight: "normal", children: (0, i.jsxs)(l.f, { spacing: 2, children: [(0, i.jsx)(s.f, { width: "24px", height: "24px", align: "center", justify: "center", children: (0, i.jsx)(p.f, { icon: m[e2], fixedWidth: true }) }), (0, i.jsx)(u.f, { as: "span", flex: 1, children: e2 })] }) }), j2 ? (0, i.jsx)(h.f, { children: y2 }) : y2] }) });
  });
  b.displayName = "DesignAspectRatioSelect", e.s(["Z", 0, g, "k", 0, m, "g", 0, b], 512257);
  var j = e.i(428683), y = e.i(860686), v = e.i(891494), w = e.i(882255), _ = e.i(408122), A = e.i(418755), k = e.i(957631), C = e.i(359227);
  e.i(188970);
  var S = e.i(869557);
  function I() {
    let { isLoadingThemes: e2 } = (0, k.f)(), i2 = (0, A.g)(C.X), t2 = (0, A.g)(C.L), s2 = (0, S.f)(), r2 = (0, x.useMemo)(() => s2?.defaultThemeId ? t2.find((e3) => e3.id === s2.defaultThemeId) ?? null : null, [t2, s2?.defaultThemeId]);
    return { isLoadingThemes: e2, displayedThemes: (0, x.useMemo)(() => r2 ? i2.filter((e3) => e3.id !== r2.id) : i2, [i2, r2]), allThemes: t2, workspaceDefaultTheme: r2 };
  }
  e.s(["f", 0, I], 804398);
  var O = e.i(161092), E = e.i(818104), F = e.i(701782), R = e.i(731890);
  e.s(["f", 0, function({ selectedThemeId: e2, onSelect: t2 }) {
    let { isLoadingThemes: s2, displayedThemes: r2, workspaceDefaultTheme: l2 } = I(), n2 = (0, x.useMemo)(() => ({ ...R.f, id: "__none__", name: _.X._({ id: "6M3Z8r" }) }), []);
    return (0, i.jsx)(h.f, { children: (0, i.jsx)(w.f, { maxW: { base: "100%", md: "480px" }, h: "560px", display: "flex", flexDirection: "column", overflow: "hidden", bg: "white", border: "1px solid", borderColor: "gray.200", borderRadius: "xl", boxShadow: "xl", zIndex: "popover", _focus: { outline: "none" }, children: (0, i.jsxs)(v.f, { p: 0, display: "flex", flexDirection: "column", overflow: "hidden", children: [(0, i.jsx)(j.f, { px: 4, pt: 3, flexShrink: 0, children: (0, i.jsx)(F.f, { showCreateButtons: false, stackProps: { spacing: 2 } }) }), (0, i.jsx)(j.f, { flex: 1, overflowY: "auto", px: 2, pb: 4, children: s2 ? (0, i.jsx)(O.f, { size: 4 }) : (0, i.jsxs)(y.f, { gap: 1, my: 2, templateColumns: "repeat(2, minmax(0, 1fr))", children: [(0, i.jsx)(E.f, { theme: n2, isChecked: null === e2, onThemeClicked: () => t2(null), variant: "ghost", disableEditing: true }), l2 && (0, i.jsx)(E.f, { theme: l2, isChecked: e2 === l2.id, onThemeClicked: () => t2(l2), variant: "ghost", disableEditing: true }), r2.map((s3) => (0, i.jsx)(E.f, { theme: s3, isChecked: e2 === s3.id, onThemeClicked: () => t2(s3), variant: "ghost", disableEditing: true }, s3.id))] }) })] }) }) });
  }], 180313);
}, 717436, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865799), s = e.i(428683), r = e.i(969641), l = e.i(613616), n = e.i(555145), o = e.i(721455), a = e.i(148318), d = e.i(285042), c = e.i(704273), h = e.i(935020), u = e.i(887527), f = e.i(654656), p = e.i(500425), x = e.i(524473), g = e.i(575084), m = e.i(541075);
  e.i(828525);
  var b = e.i(896620), j = e.i(358280), y = e.i(408122), v = e.i(191788), w = e.i(572293), _ = e.i(399298), A = e.i(534904), k = e.i(736386), C = e.i(180939);
  e.i(734710);
  var S = e.i(78387);
  let I = { low: { bg: "gray.50", border: "gray.300", text: "gray.700" }, medium: { bg: "blue.50", border: "blue.300", text: "gray.700" } }, O = "ai_premium_models", E = ({ tiers: e2, selected: r2, onSelect: o2, canUsePremium: a2 }) => (0, i.jsx)(h.f, { children: (0, i.jsx)(c.f, { w: "380px", p: 2, zIndex: "popover", children: (0, i.jsx)(f.f, { spacing: 1, align: "stretch", children: e2.map((e3) => {
    let c2 = e3.id === r2, h2 = I[e3.id], f2 = "medium" === e3.id && !a2;
    return (0, i.jsx)(d.f, { p: 4, borderRadius: "lg", border: "1px solid", borderColor: c2 ? h2.border : "transparent", bg: c2 ? h2.bg : "transparent", _hover: { bg: c2 ? h2.bg : "gray.50" }, _focus: { bg: c2 ? h2.bg : "gray.50" }, onClick: () => o2(e3.id), children: (0, i.jsxs)(s.f, { w: "100%", children: [(0, i.jsxs)(l.f, { justify: "space-between", align: "center", mb: 1, children: [(0, i.jsxs)(n.f, { spacing: 2, children: [(0, i.jsx)(u.f, { fontWeight: "semibold", fontSize: "sm", color: h2.text, children: e3.name }), f2 && (0, i.jsx)(A.L, { canUseFeature: a2, productFeature: O, lightGradient: true })] }), (0, i.jsxs)(n.f, { spacing: 1, children: [(0, i.jsx)(u.f, { fontSize: "xs", color: "gray.600", fontWeight: "medium", children: e3.costs.generate }), (0, i.jsx)(m.f, { icon: g.zz, size: "xs", color: "var(--chakra-colors-gray-500)" })] })] }), (0, i.jsx)(u.f, { fontSize: "xs", color: "gray.500", mb: 3, whiteSpace: "normal", children: e3.description }), (0, i.jsxs)(s.f, { mb: 3, children: [(0, i.jsx)(u.f, { fontSize: "xs", color: "gray.400", fontWeight: "semibold", mb: 1.5, children: (0, i.jsx)(j.O, { id: "d3IqDh" }) }), (0, i.jsx)(w.f, { numSegments: 4, numFilledSegments: e3.detail, startColor: "blue.300", endColor: "blue.600" })] }), (0, i.jsx)(l.f, { gap: 1.5, flexWrap: "wrap", children: e3.models.map((e4) => (0, i.jsx)(t.f, { variant: "subtle", colorScheme: "gray", fontSize: "2xs", fontWeight: "normal", borderRadius: "full", px: 2, py: 0.5, children: e4 }, e4)) })] }) }, e3.id);
  }) }) }) }), F = (e2) => {
    let i2 = (0, C.m)(O), { openUpsellModal: t2 } = (0, k.l)(), s2 = (0, v.useCallback)((s3) => {
      "medium" !== s3 || i2 ? e2(s3) : t2({ segmentEvent: S.o.GAMMA_UPSELL_DESIGN_ANYTHING_PREMIUM_QUALITY, eventProperties: { qualityTier: s3 }, upsellLocation: "designAnythingPremiumQuality", targetFeature: O });
    }, [i2, e2, t2]);
    return { canUsePremium: i2, handleSelect: s2 };
  };
  e.s(["o", 0, ({ tiers: e2, value: t2, onChange: s2, isDisabled: l2 }) => {
    let d2 = (0, _.A)(t2, e2), c2 = d2.costs.generate, { canUsePremium: h2, handleSelect: f2 } = F(s2);
    return (0, i.jsxs)(o.k, { children: [(0, i.jsx)(a.f, { as: r.f, size: "sm", rightIcon: (0, i.jsx)(m.f, { icon: x.dH, fontSize: "12px" }), w: "100%", textAlign: "start", justifyContent: "space-between", fontWeight: "normal", isDisabled: l2, variant: "plain", boxShadow: "none", children: (0, i.jsxs)(n.f, { spacing: 2, w: "100%", children: [(0, i.jsx)(u.f, { as: "span", noOfLines: 1, children: d2.name }), (0, i.jsxs)(n.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(m.f, { icon: g.zz, size: "xs" }), (0, i.jsx)(u.f, { fontSize: "xs", color: "gray.500", whiteSpace: "nowrap", children: (0, i.jsx)(j.O, { id: "nVhmdU", values: { generateCost: c2 } }) })] })] }) }), (0, i.jsx)(E, { tiers: e2, selected: t2, onSelect: f2, canUsePremium: h2 })] });
  }, "P", 0, ({ tiers: e2, value: t2, onChange: s2, isDisabled: l2 }) => {
    let n2 = (0, _.A)(t2, e2), { canUsePremium: d2, handleSelect: c2 } = F(s2);
    return (0, i.jsxs)(o.k, { children: [(0, i.jsx)(b.f, { label: y.X._({ id: "d3IqDh" }), children: (0, i.jsx)(a.f, { as: r.f, size: "md", variant: "ghost", color: "blue.600", borderRadius: "md", _hover: { bg: "gray.50" }, _active: { bg: "gray.200" }, isDisabled: l2, leftIcon: (0, i.jsx)(m.f, { icon: p.zz }), rightIcon: (0, i.jsx)(m.f, { icon: x.dH, fontSize: "8px" }), px: 3, children: n2.name }) }), (0, i.jsx)(E, { tiers: e2, selected: t2, onSelect: c2, canUsePremium: d2 })] });
  }, "F", 0, E, "i", 0, F]);
}, 274130, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(335799), s = e.i(344233), r = e.i(524473), l = e.i(541075);
  e.i(828525);
  var n = e.i(896620), o = e.i(358280), a = e.i(408122), d = e.i(191788);
  let c = { bg: "red.200" }, h = { bg: "green.200" }, u = (0, d.forwardRef)(({ rating: e2, setRating: d2, size: u2 = "sm" }, f) => (0, i.jsxs)(t.f, { size: u2, ref: f, spacing: 0, children: [(0, i.jsx)(n.f, { label: (0, i.jsx)(o.O, { id: "HGT1BZ" }), placement: "bottom", children: (0, i.jsx)(s.f, { "aria-label": a.X._({ id: "HGT1BZ" }), variant: "ghost", icon: (0, i.jsx)(l.f, { icon: r.Rp }), color: "poor" === e2 ? "red.600" : "gray.500", bg: "poor" === e2 ? "red.100" : void 0, _hover: "poor" === e2 ? c : void 0, onClick: (e3) => {
    e3.stopPropagation(), d2("poor");
  } }) }), (0, i.jsx)(n.f, { label: (0, i.jsx)(o.O, { id: "Vl4FLs" }), placement: "bottom", children: (0, i.jsx)(s.f, { "aria-label": a.X._({ id: "Vl4FLs" }), variant: "ghost", icon: (0, i.jsx)(l.f, { icon: r.OG }), color: "good" === e2 ? "green.600" : "gray.500", bg: "good" === e2 ? "green.100" : void 0, _hover: "good" === e2 ? h : void 0, onClick: (e3) => {
    e3.stopPropagation(), d2("good");
  } }) })] }));
  u.displayName = "DesignRatingButtons", e.s(["f", 0, u]);
}, 850385, (e) => {
  "use strict";
  let i = ["1:1", "3:4", "4:3", "4:5", "9:16", "16:9"], t = { "1:1": 1, "3:4": 0.75, "4:3": 4 / 3, "4:5": 0.8, "9:16": 9 / 16, "16:9": 16 / 9 };
  e.s(["V", 0, [{ value: "1:1", label: "1:1", iconWidth: 12, iconHeight: 12 }, { value: "4:3", label: "4:3", iconWidth: 13, iconHeight: 10 }, { value: "16:9", label: "16:9", iconWidth: 14, iconHeight: 8 }, { value: "4:5", label: "4:5", iconWidth: 10, iconHeight: 12 }, { value: "3:4", label: "3:4", iconWidth: 10, iconHeight: 13 }, { value: "9:16", label: "9:16", iconWidth: 8, iconHeight: 14 }], "L", 0, function(e2) {
    let [i2, t2] = e2.split(":").map(Number);
    if (!i2 || !t2) return { width: 1024, height: 1024 };
    let s = i2 / t2;
    return s >= 1 ? { width: 1024, height: Math.round(1024 / s) } : { width: Math.round(1024 * s), height: 1024 };
  }, "i", 0, function(e2, i2) {
    if (!e2.width || !e2.height) return 1;
    let s = e2.width / e2.height, r = t[i2], l = Math.max(s, r);
    return 0 === l ? 1 : 1 - Math.min(s, r) / l;
  }, "Z", 0, function(e2) {
    let s = e2.width / e2.height;
    return i.reduce((e3, i2) => Math.abs(s - t[i2]) < Math.abs(s - t[e3]) ? i2 : e3, i[0]);
  }, "E", 0, function(e2) {
    return t[e2];
  }]);
}, 95459, 271571, 651925, 455385, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(970346), r = e.i(555145), l = e.i(721455), n = e.i(148318), o = e.i(285042), a = e.i(704273), d = e.i(918228), c = e.i(892194), h = e.i(524473), u = e.i(575084), f = e.i(541075), p = e.i(358280), x = e.i(408122), g = e.i(191788), m = e.i(94096), b = e.i(162690), j = e.i(851847), y = e.i(7301), v = e.i(15732), w = e.i(986456);
  function _(e2) {
    if (!e2) return [];
    let i2 = [];
    for (let t2 of Array.from(e2)) if ("file" === t2.kind && t2.type.startsWith("image/")) {
      let e3 = t2.getAsFile();
      e3 && i2.push(e3);
    }
    return i2;
  }
  e.s(["f", 0, _], 271571);
  var A = e.i(486470);
  e.s(["f", 0, ({ placeholder: e2, inputRef: k2, value: C2, onChange: S2, onUploadClick: I2, onMediaLibraryClick: O2, isAtReferenceCap: E2, uploadedFiles: F2, uploadFiles: R2, removeFile: T2, isDisabled: z2, textFontSize: U2, textFontWeight: L2, inputPadding: D2, initialHeight: W2, boxShadow: P2, hideUploadButton: M2 }) => {
    let N = (0, c.W)("gray.200", "gray.700"), X = (0, c.W)("trueblue.500", "trueblue.300"), H = (0, c.W)("white", "elevation.1"), V = (0, c.W)("rgba(255, 255, 255, 0.8)", "rgba(0, 0, 0, 0.8)"), G = x.X._({ id: "iEO7nX" }), { ...K } = (0, A.f)({ uploadFiles: R2, acceptedMimeTypes: w.c }), Y = (0, g.useCallback)((e3) => {
      "Enter" !== e3.key || e3.shiftKey || (e3.preventDefault(), e3.currentTarget.form?.requestSubmit());
    }, []), Z = (0, g.useCallback)((e3) => {
      let i2 = _(e3.clipboardData?.items);
      0 !== i2.length && (e3.preventDefault(), M2 || R2(i2));
    }, [R2, M2]);
    return (0, i.jsx)(d.f, { ...M2 ? {} : K, spacing: 1, position: "relative", borderRadius: "lg", border: "1px solid", borderColor: N, boxShadow: P2, transitionDuration: "normal", transitionProperty: "border-color, box-shadow", "data-drop-text": G, sx: { "&:focus-within": { borderColor: X, boxShadow: `0 0 0 1px ${X}` }, "&.is-dragging-over": { "&::before": { content: "attr(data-drop-text)", position: "absolute", inset: 0, bg: V, backdropFilter: "blur(8px)", borderRadius: "lg", pointerEvents: "none", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "md", fontWeight: "semibold", color: "trueblue.600" } } }, bg: H, children: (0, i.jsxs)(t.f, { borderRadius: "md", border: "none", p: D2 ?? 3, position: "relative", children: [(0, i.jsx)(y.f, { ref: k2, placeholder: e2 || x.X._({ id: "2K0aD0" }), value: C2, onChange: (e3) => S2(e3.target.value), onKeyDown: Y, onPaste: Z, initialHeight: W2 ?? "60px", resizeOnMount: false, fontSize: U2 ?? "sm", fontWeight: L2, m: 0, p: 0, maxHeight: "12rem", overflowY: "auto", borderRadius: "none", border: "none", sx: { "&:focus": { border: "none", outline: "none", boxShadow: "none" }, "&:disabled, &:disabled:hover": { bg: "transparent" } }, bg: H, _hover: { bg: "transparent" }, _focus: { bg: "transparent" }, maxLength: w.l, isDisabled: z2 }), C2.length >= w.l * w.v && (0, i.jsx)(t.f, { textAlign: "end", mt: 1, children: (0, i.jsx)(b.f, { length: C2.length, maxLength: w.l }) }), (0, i.jsx)(s.f, { in: F2.length > 0, animateOpacity: true, children: (0, i.jsx)(v.S, { uploadedFiles: F2, removeFile: T2, my: 2, boxSize: "4rem" }) }), !M2 && (0, i.jsx)(r.f, { mt: 2, zIndex: 1, children: O2 ? (0, i.jsxs)(l.k, { placement: "bottom-start", children: [(0, i.jsx)(n.f, { as: m.f, isDisabled: z2, rightIcon: (0, i.jsx)(f.f, { icon: h.dH, size: "xs" }) }), (0, i.jsxs)(a.f, { minW: "240px", children: [(0, i.jsx)(o.f, { icon: (0, i.jsx)(f.f, { icon: h.Iw }), onClick: I2, isDisabled: E2, _disabled: j.f, children: (0, i.jsx)(p.O, { id: "ISKWIA" }) }), (0, i.jsx)(o.f, { icon: (0, i.jsx)(f.f, { icon: u.aO }), onClick: O2, isDisabled: E2, _disabled: j.f, children: (0, i.jsx)(p.O, { id: "MWMDvi" }) })] })] }) : (0, i.jsx)(m.f, { onClick: I2, isDisabled: z2 }) })] }) });
  }], 95459);
  var k = e.i(227909), C = e.i(613616), S = e.i(818315), I = e.i(382167), O = e.i(887527), E = e.i(654656), F = e.i(406112), R = e.i(376210), T = e.i(236336);
  let z = (0, g.memo)(function({ label: e2, imageUrl: s2, icon: l2, isSelected: n2, isDisabled: o2, onClick: a2, compact: d2 }) {
    return (0, i.jsxs)(E.f, { spacing: 0, cursor: o2 ? "default" : "pointer", onClick: o2 ? void 0 : a2, borderRadius: "lg", border: "1px solid", borderColor: n2 ? "blue.500" : "gray.200", bg: n2 ? "blue.50" : "white", p: d2 ? 1.5 : 2, pb: d2 ? 1 : 1.5, transition: "all 0.15s", opacity: o2 ? 0.6 : 1, flex: "1 0 0", minW: d2 ? "56px" : "64px", maxW: d2 ? "80px" : void 0, _hover: o2 ? void 0 : { borderColor: n2 ? "blue.500" : "gray.400", shadow: "sm" }, children: [(0, i.jsx)(t.f, { w: "100%", flex: 1, sx: { aspectRatio: "1" }, borderRadius: "lg", overflow: "hidden", bg: "gray.100", display: "flex", alignItems: "center", justifyContent: "center", children: s2 ? (0, i.jsx)(S.f, { src: s2, alt: e2, w: "100%", h: "100%", objectFit: "cover" }) : l2 ? (0, i.jsx)(f.f, { icon: l2, size: d2 ? "lg" : "xl", color: "var(--chakra-colors-gray-400)" }) : null }), (0, i.jsxs)(r.f, { spacing: 1, justify: "start", w: "100%", mt: d2 ? 1 : 1.5, ps: 0.5, children: [n2 && (0, i.jsx)(k.f, { w: 2.5, h: "auto", color: "blue.600", flexShrink: 0 }), (0, i.jsx)(O.f, { fontSize: d2 ? "2xs" : "xs", fontWeight: n2 ? "semibold" : "medium", color: n2 ? "blue.600" : "gray.700", noOfLines: 1, textAlign: "start", children: e2 })] })] });
  });
  e.s(["f", 0, function({ selectedStyleKey: e2, onStyleKeyChange: s2, isDisabled: l2, compact: n2 }) {
    let { isOpen: o2, onOpen: a2, onClose: d2 } = (0, F.f)(), c2 = n2 ? 4 : 5, [u2, f2] = (0, g.useState)(() => (function(e3, i2) {
      let t2 = [], s3 = /* @__PURE__ */ new Set(), r2 = (e4) => {
        let i3 = R.r[e4];
        !s3.has(e4) && i3 && "Abstract" !== i3.categoryLabel && (s3.add(e4), t2.push(e4));
      };
      for (let s4 of (i2 && r2(i2), R.l)) {
        if (t2.length >= e3) break;
        r2(s4);
      }
      return t2;
    })(c2, e2));
    (0, g.useEffect)(() => {
      e2 && !u2.includes(e2) && f2((i2) => i2.includes(e2) ? i2 : [e2, ...i2.slice(0, c2 - 1)]);
    }, [e2, u2, c2]);
    let m2 = (0, g.useCallback)((e3) => {
      s2(e3), e3 && f2((i2) => i2.includes(e3) ? i2 : [e3, ...i2.slice(0, c2 - 1)]);
    }, [s2, c2]);
    return (0, i.jsxs)(t.f, { children: [(0, i.jsxs)(r.f, { justify: "space-between", mb: 1, children: [(0, i.jsx)(O.f, { fontSize: n2 ? "xs" : "sm", fontWeight: n2 ? "normal" : "semibold", color: n2 ? "gray.500" : void 0, children: (0, i.jsx)(p.O, { id: "X2yiuT" }) }), (0, i.jsx)(I.f, { fontSize: n2 ? "xs" : "sm", color: "blue.500", fontWeight: n2 ? "normal" : "semibold", onClick: a2, cursor: "pointer", children: (0, i.jsx)(p.O, { id: "V1fa9u" }) })] }), (0, i.jsxs)(C.f, { gap: 2, overflowX: "auto", sx: { "&::-webkit-scrollbar": { display: "none" } }, children: [(0, i.jsx)(z, { label: x.X._({ id: "Y24KNO" }), isSelected: null === e2, isDisabled: l2, onClick: () => s2(null), icon: h._j, compact: n2 }), u2.map((t2) => {
      let r2 = R.r[t2];
      if (!r2) return null;
      let o3 = (r2.previewImages || r2.urls || [])[0], a3 = "function" == typeof r2.name ? r2.name() : r2.name;
      return (0, i.jsx)(z, { label: a3, imageUrl: o3, isSelected: e2 === t2, isDisabled: l2, onClick: () => s2(t2), compact: n2 }, t2);
    })] }), (0, i.jsx)(T.f, { isOpen: o2, onClose: d2, selectedKey: e2, onSelect: m2, excludeCategories: ["Abstract"] })] });
  }], 651925), e.i(841711);
  var U = e.i(744814), L = e.i(996206), D = e.i(448906), W = e.i(55158), P = e.i(64730);
  e.i(619444);
  var M = e.i(691149);
  e.s(["f", 0, function({ theme: e2, size: s2 = 24 }) {
    let r2 = (0, D.f)((0, L.f)(e2)), l2 = (0, W.f)(e2), n2 = (0, U.f)(e2), o2 = (0, P.f)(e2), a2 = "linear-gradient" === l2.type ? (0, M.f)(l2) : l2.color, d2 = n2.slice(1, 3).map(D.f), c2 = e2.config.roundness || "md";
    return (0, i.jsxs)(t.f, { w: `${s2}px`, h: `${s2}px`, borderRadius: { sm: "2px", md: "3px", lg: "5px", xl: "6px" }[c2], overflow: "hidden", position: "relative", boxShadow: o2 ? "inset 0 0 0 1px rgba(255,255,255,0.1)" : "0 1px 2px rgba(0,0,0,0.08)", border: "1px solid", borderColor: o2 ? "whiteAlpha.100" : "blackAlpha.100", flexShrink: 0, children: [(0, i.jsx)(t.f, { w: "100%", h: "55%", bg: r2 }), (0, i.jsxs)(C.f, { h: "45%", w: "100%", children: [(0, i.jsx)(t.f, { flex: 3, background: a2 }), d2.length > 0 ? d2.map((e3, s3) => (0, i.jsx)(t.f, { flex: 2, bg: e3 }, s3)) : (0, i.jsx)(t.f, { flex: 1, bg: o2 ? "whiteAlpha.200" : "blackAlpha.100" })] })] });
  }], 455385);
}, 82082, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(986456), s = e.i(24419);
  e.s(["f", 0, ({ existingCount: e2, onAddUrls: r }) => {
    let l = Math.max(t.B - e2, 0), n = (0, i.useCallback)((e3) => r(e3.slice(0, l)), [r, l]), { onOpen: o, mediaLibraryPicker: a } = (0, s.f)({ onApply: n, showFileTypeFilter: true, maxSelectionCount: l });
    return { onMediaLibraryClick: o, isAtReferenceCap: 0 === l, mediaLibraryPicker: a };
  }]);
}, 374649, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(974994), s = e.i(399298);
  let r = async () => {
    let e2 = `${(0, t.i)()}/ai/design/config/tiers`, i2 = await fetch(e2, { credentials: "include" });
    if (!i2.ok) throw Error(`Failed to fetch tier configs: ${i2.status}`);
    return i2.json();
  }, l = null, n = false, o = null, a = () => n ? Promise.resolve() : o || (o = r().then((e2) => {
    l = (0, s.Q)(e2);
  }).catch(() => {
  }).finally(() => {
    n = true, o = null;
  }));
  e.s(["l", 0, () => {
    let [e2, t2] = (0, i.useState)(() => l ?? (0, s.M)());
    return (0, i.useEffect)(() => {
      if (n) {
        l && t2(l);
        return;
      }
      a().then(() => {
        l && t2(l);
      });
    }, []), e2;
  }, "g", 0, () => {
    let [e2, t2] = (0, i.useState)(n);
    return (0, i.useEffect)(() => {
      n ? t2(true) : a().then(() => t2(true));
    }, []), e2;
  }]);
}, 701880, 635204, 123681, (e) => {
  "use strict";
  var i = e.i(620020), t = e.i(745725), s = e.i(191788), r = e.i(408122), l = e.i(986456);
  function n(e2, i2, t2, s2 = "canvas") {
    let o2 = Math.max(0, i2), a2 = e2.filter((e3) => (0, l.E)(e3.type)), d2 = e2.length - a2.length, c2 = a2.slice(0, o2), h = a2.length - c2.length;
    return d2 > 0 && t2({ title: r.X._({ id: "b7yPI4" }), description: r.X._({ id: "ybM4eN" }), status: "warning", position: "top", duration: 4e3, isClosable: true }), h > 0 && t2({ title: r.X._({ id: "4Z7WLN" }), description: (function(e3) {
      switch (e3) {
        case "canvas":
          return r.X._({ id: "CpDXdY", values: { MAX_UPLOAD_FILES: l.y } });
        case "styleReference":
          return r.X._({ id: "2ytDm5", values: { MAX_STYLE_REFERENCES: l.B } });
      }
    })(s2), status: "warning", position: "top", duration: 4e3, isClosable: true }), c2;
  }
  e.s(["f", 0, n], 635204);
  var o = e.i(367792), a = e.i(508792), d = e.i(160396);
  function c(e2) {
    let { file: i2, workspaceId: t2, sessionId: s2, maxSize: r2 = 2560, onComplete: n2, onError: c2 } = e2, h = (0, d.N)(i2.type) ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII=" : URL.createObjectURL(i2), u = (0, a.f)().maxNumberOfFiles(1).allowedFileTypes([...l.c]).orgId(t2).templateId(o.S.TRANSLOADIT_DESIGN_IMAGE_TEMPLATE_ID).transloaditFields({ sessionId: s2, maxSize: r2 }).onError(() => {
      URL.revokeObjectURL(h), c2();
    }).onTransloaditComplete((e3) => {
      URL.revokeObjectURL(h);
      let i3 = e3.results.optimized?.[0] || e3.results.filter_skip_optimize?.[0], t3 = e3.results[":original"]?.[0];
      if (!i3) {
        console.error("[design-upload] No processed result. Keys:", Object.keys(e3.results)), c2();
        return;
      }
      n2({ url: i3.ssl_url || i3.url, originalUrl: t3?.ssl_url || t3?.url || "", width: i3.meta.width, height: i3.meta.height, mime: i3.mime, hasTransparency: i3.meta.has_transparency ?? false });
    }).build();
    try {
      u.addFile({ name: i2.name, type: i2.type, data: i2 }), u.upload();
    } catch {
      URL.revokeObjectURL(h), c2();
    }
    return { blobUrl: h };
  }
  e.s(["f", 0, c], 123681), e.s(["f", 0, function({ workspaceId: e2, sessionId: r2, context: l2, maxCount: o2, existingCount: a2, onUploadComplete: d2 }) {
    let h = (0, i.f)(), [u, f] = (0, s.useState)([]), p = (0, s.useCallback)((i2) => {
      if (e2) for (let s2 of n(i2, o2 - (a2 + u.length), h, l2)) {
        let i3 = (0, t.t)(), { blobUrl: l3 } = c({ file: s2, workspaceId: e2, sessionId: r2, onComplete: (e3) => {
          f((e4) => e4.filter((e5) => e5.id !== i3)), d2(e3.url);
        }, onError: () => {
          f((e3) => e3.filter((e4) => e4.id !== i3));
        } });
        f((e3) => [...e3, { id: i3, src: l3, name: s2.name, mimeType: s2.type, isUploading: true }]);
      }
    }, [e2, r2, l2, o2, a2, u.length, h, d2]), x = (0, s.useCallback)((e3) => {
      f((i2) => {
        let t2 = i2.find((i3) => i3.id === e3);
        return t2?.src && URL.revokeObjectURL(t2.src), i2.filter((i3) => i3.id !== e3);
      });
    }, []), g = (0, s.useCallback)(() => {
      f((e3) => (e3.forEach((e4) => {
        e4.src && URL.revokeObjectURL(e4.src);
      }), []));
    }, []), m = u.length > 0;
    return { inFlight: u, uploadFiles: p, removeInFlightUpload: x, clearInFlightUploads: g, isUploading: m };
  }], 701880);
}, 304059, (e) => {
  "use strict";
  let i = { sessionId: null, qualityTier: e.i(399298).z, messages: [], status: "ready", error: void 0, images: [], selectedImageIds: [], imagesInChatTurn: [], undoStack: [], generatorSettings: { type: "infographic", layoutKey: "flow", aspectRatio: "16:9", themeId: null, prompt: "", enhancePrompt: true, styleReferenceUrls: [] }, isFullscreenOpen: false, selectionLimitHit: false };
  e.s(["f", 0, i]);
}, 28710, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(358280);
  let s = [{ key: "wrong-style", label: (0, i.jsx)(t.O, { id: "2xztz0" }) }, { key: "low-quality", label: (0, i.jsx)(t.O, { id: "VMS7SZ" }) }, { key: "wrong-content", label: (0, i.jsx)(t.O, { id: "VzpE2z" }) }, { key: "bad-layout", label: (0, i.jsx)(t.O, { id: "-hVtZd" }) }, { key: "text-issues", label: (0, i.jsx)(t.O, { id: "Lc9abY" }) }], r = { infographic: [{ key: "missing-labels", label: (0, i.jsx)(t.O, { id: "gxrDNP" }) }, { key: "wrong-flow", label: (0, i.jsx)(t.O, { id: "wxTrHC" }) }] }, l = { infographic: { funnel: [{ key: "wrong-stage-order", label: (0, i.jsx)(t.O, { id: "YGdbRO" }) }] } };
  e.s(["f", 0, function(e2, i2) {
    return [...e2 && i2 ? l[e2]?.[i2] ?? [] : [], ...e2 ? r[e2] ?? [] : [], ...s];
  }]);
}, 701782, (e) => {
  "use strict";
  var i = e.i(391398);
  let t = (0, e.i(275561).f)({ d: "M23.414,20.591l-4.645-4.645a10.256,10.256,0,1,0-2.828,2.829l4.645,4.644a2.025,2.025,0,0,0,2.828,0A2,2,0,0,0,23.414,20.591ZM10.25,3.005A7.25,7.25,0,1,1,3,10.255,7.258,7.258,0,0,1,10.25,3.005Z", displayName: "Search2Icon" });
  var s = e.i(428683), r = e.i(969641), l = e.i(335799), n = e.i(24790), o = e.i(970346), a = e.i(613616), d = e.i(676828), c = e.i(344233), h = e.i(865639), u = e.i(864860), f = e.i(918228), p = e.i(550530), x = e.i(524473), g = e.i(541075);
  e.i(828525);
  var m = e.i(896620), b = e.i(358280), j = e.i(408122), y = e.i(191788), v = e.i(856901);
  e.i(144786);
  var w = e.i(849187), _ = e.i(82050), A = e.i(325059), k = e.i(241908), C = e.i(282279), S = e.i(853361), I = e.i(418755), O = e.i(283591), E = e.i(549158), F = e.i(80192), R = e.i(698719), T = e.i(359227);
  e.i(615835);
  var z = e.i(25747);
  e.i(905506);
  var U = e.i(84723), L = e.i(267158), D = e.i(177408), W = e.i(299312);
  let P = (0, y.memo)(({ title: e2, description: P2, closePanel: M, stackProps: N, currentTheme: X, showCreateButtons: H = true, usePanelHeading: V = false, defaultActiveView: G = "standard" }) => {
    let K = (0, A.i)(), Y = (0, I.t)(), Z = (0, I.g)(T.S), B = (0, I.g)(T.B), q = (0, y.useRef)(null), { currentWorkspace: $ } = (0, z.G)(), [Q, J] = (0, y.useState)(""), ee = (0, I.g)(T.x), ei = (0, y.useRef)("custom" !== G), { crossWorkspaceSourceTheme: et } = (0, D.f)(), es = (0, E.z)(), er = ee || !!et || (0, E.l)(X?.id), { toggleButtonColor: el, selectedButtonBg: en, selectedButtonHoverBg: eo, unselectedButtonHoverBg: ea } = (0, W.f)(), ed = (0, I.g)((0, S.X)("right")), ec = (0, C.G)(ed), eh = (0, y.useCallback)(() => {
      Y((0, T.n)({ activeView: "search" })), setTimeout(() => {
        q.current?.focus();
      }, 200);
    }, [Y]), eu = (0, y.useCallback)((e3) => {
      Y((0, T.P)({ searchQuery: e3 }));
    }, [Y]), ef = (0, U.C)(eu, 500), ep = (0, y.useCallback)((e3) => {
      J(e3), ef(e3);
    }, [ef]), ex = (0, y.useCallback)((e3) => {
      let i2 = [...B];
      B.includes(e3) ? i2 = i2.filter((i3) => i3 !== e3) : i2.push(e3), Y((0, T.F)({ filterKeywords: i2 }));
    }, [B, Y]);
    (0, L.f)(() => {
      if ("search" === Z) return;
      let e3 = (0, E.l)(X?.id) || et && et.id === X?.id || X && X.workspaceId === $?.id, i2 = !ei.current && ee;
      i2 && (ei.current = true), e3 || i2 ? Y((0, T.n)({ activeView: "custom" })) : Y((0, T.n)({ activeView: "standard" }));
    }, [Y, X, Z, $, et, G, ee], [X, et, ee]);
    let eg = (0, y.useCallback)(() => {
      (0, F.Z)();
    }, []);
    (0, y.useEffect)(() => () => {
      Y((0, T.O)());
    }, [Y]);
    let em = (0, O.j)(), eb = (0, w.S)("themeImportAi"), ej = (0, I.g)(_.o), ey = em || es && !!ej, ev = { base: "column", sm: "column", md: "row", lg: "row" };
    return (0, i.jsxs)(f.f, { spacing: 4, ...N, children: [(0, i.jsxs)(f.f, { spacing: 4, children: [(e2 || P2 || M || H) && (0, i.jsxs)(f.f, { spacing: 4, children: [(0, i.jsxs)(f.f, { direction: ec ? ev[ec] : ev.sm, width: "100%", paddingInlineEnd: M ? 8 : void 0, children: [e2 && (V ? (0, i.jsx)(k.f, { children: e2 }) : (0, i.jsx)(d.f, { size: "md", children: e2 })), (0, i.jsx)(u.f, {}), (0, i.jsxs)(a.f, { gap: 2, children: [$ && H && (0, i.jsx)(m.f, { label: ey ? (0, i.jsx)(b.O, { id: "LPcaN9" }) : (0, i.jsx)(b.O, { id: "--LceA" }), placement: "top", children: (0, i.jsx)(r.f, { size: "sm", variant: "plain", shadow: "none", leftIcon: (0, i.jsx)(g.f, { icon: x.$E }), onClick: ey ? eg : void 0, isDisabled: !ey, "data-testid": "new-theme-button", children: (0, i.jsx)(b.O, { id: "FiwgR9" }) }) }), eb && H && (0, i.jsx)(m.f, { label: ey ? (0, i.jsx)(b.O, { id: "OPW4Wb" }) : (0, i.jsx)(b.O, { id: "--LceA" }), placement: "top", children: (0, i.jsx)(r.f, { size: "sm", boxShadow: "none", variant: "plain", leftIcon: (0, i.jsx)(g.f, { icon: x.$Q }), onClick: ey ? F.E : void 0, isDisabled: !ey, children: (0, i.jsx)(b.O, { id: "l3s5ri" }) }) })] }), M && (0, i.jsx)(n.f, { position: "absolute", top: 2, right: K ? void 0 : 2, left: K ? 2 : void 0, onClick: M })] }), P2 ? (0, i.jsx)(s.f, { children: P2 }) : (0, i.jsx)(i.Fragment, {})] }), er && (0, i.jsxs)(l.f, { variant: "ghost", size: "sm", borderRadius: "full", w: "100%", children: [(0, i.jsx)(r.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(g.f, { icon: x.$D, fixedWidth: true }), "data-theme-picker-active-view-button": "custom", variant: "ghost", bg: "custom" === Z ? en : void 0, color: el, _hover: { bg: "custom" === Z ? eo : ea }, onClick: () => {
      ei.current = true, Y((0, T.n)({ activeView: "custom" }));
    }, children: (0, i.jsx)(b.O, { id: "8Tg_JR" }) }), (0, i.jsx)(r.f, { borderRadius: "md", w: "50%", leftIcon: (0, i.jsx)(s.f, { w: 3.5, children: (0, i.jsx)(v.f, {}) }), "data-theme-picker-active-view-button": "standard", variant: "ghost", bg: "standard" === Z ? en : void 0, color: el, _hover: { bg: "standard" === Z ? eo : ea }, onClick: () => {
      ei.current = true, Y((0, T.n)({ activeView: "standard" }));
    }, children: (0, i.jsx)(b.O, { id: "TJBHlP" }) }), (0, i.jsx)(c.f, { icon: (0, i.jsx)(t, {}), isRound: true, "data-theme-picker-active-view-button": "search", "aria-label": j.X._({ id: "A1taO8" }), variant: "ghost", bg: "search" === Z ? en : void 0, color: el, _hover: { bg: "search" === Z ? eo : ea }, onClick: eh })] })] }), (0, i.jsx)(o.f, { in: "standard" === Z, children: (0, i.jsxs)(f.f, { direction: "row", children: [(0, i.jsx)(p.b, { children: Object.keys(R.R).map((e3) => (0, i.jsx)(R.Z, { filterKey: e3, isActive: B.includes(e3), onClick: () => ex(e3) }, e3)) }), !er && (0, i.jsx)(c.f, { icon: (0, i.jsx)(t, {}), borderRadius: "md", variant: "ghost", size: "xs", "data-theme-picker-active-view-button": "search", "aria-label": j.X._({ id: "A1taO8" }), bg: "search" === Z ? en : void 0, color: el, _hover: { bgColor: "search" === Z ? eo : ea }, onClick: eh })] }) }), (0, i.jsx)(o.f, { in: "search" === Z, children: (0, i.jsxs)(f.f, { direction: "row", children: [!er && (0, i.jsx)(c.f, { variant: "ghost", icon: (0, i.jsx)(g.f, { icon: x.GZ, fixedWidth: true }), onClick: () => Y((0, T.n)({ activeView: "standard" })), "aria-label": j.X._({ id: "iH8pgl" }) }), (0, i.jsx)(h.f, { ref: q, w: "100%", mb: 1, placeholder: j.X._({ id: "L0fOnm" }), value: Q, onChange: (e3) => {
      ep(e3.target.value);
    } })] }) })] });
  });
  P.displayName = "ThemePickerHeader", e.s(["f", 0, P], 701782);
}, 508792, (e) => {
  "use strict";
  e.i(438078);
  var i = e.i(677457), t = e.i(143542), s = e.i(921679), r = e.i(708378), l = e.i(367792), n = e.i(258518);
  l.S.TRANSLOADIT_AUTH_KEY, l.S.TRANSLOADIT_IMAGE_TEMPLATE_ID;
  let o = { autoProceed: true, restrictions: { allowedFileTypes: [], maxNumberOfFiles: 1 } }, a = "Upload failed";
  class d {
    uppy;
    _orgId = null;
    _templateId = null;
    _fields = {};
    _allowedFileTypes = [];
    _maxNumberOfFiles = 1;
    _maxFileSize = null;
    _onFilesAdded = [];
    _onFileAdded = [];
    _onUploadProgress = [];
    _onUploadSuccess = [];
    _onRestrictionFailed = [];
    _onError = [];
    _onTransloaditResult = [];
    _onTransloaditComplete = [];
    _onUploadError = [];
    orgId(e2) {
      return this._orgId = e2, this;
    }
    templateId(e2) {
      return this._templateId = e2, this;
    }
    allowedFileTypes(e2) {
      return this._allowedFileTypes = e2, this;
    }
    maxFileSize(e2) {
      return this._maxFileSize = e2, this;
    }
    maxNumberOfFiles(e2) {
      return this._maxNumberOfFiles = e2, this;
    }
    transloaditFields(e2) {
      return this._fields = e2, this;
    }
    onFilesAdded(e2) {
      return this._onFilesAdded.push(e2), this;
    }
    onFileAdded(e2) {
      return this._onFileAdded.push(e2), this;
    }
    onRestrictionFailed(e2) {
      return this._onRestrictionFailed.push(e2), this;
    }
    onUploadProgress(e2) {
      return this._onUploadProgress.push(e2), this;
    }
    onUploadSuccess(e2) {
      return this._onUploadSuccess.push(e2), this;
    }
    onError(e2) {
      return this._onError.push(e2), this;
    }
    onUploadError(e2) {
      return this._onUploadError.push(e2), this;
    }
    onTransloaditResult(e2) {
      return this._onTransloaditResult.push(e2), this;
    }
    onTransloaditComplete(e2) {
      return this._onTransloaditComplete.push(e2), this;
    }
    build() {
      let e2 = { restrictions: {} };
      this._maxNumberOfFiles && (e2.restrictions.maxNumberOfFiles = this._maxNumberOfFiles), null != this._maxFileSize && (e2.restrictions.maxFileSize = this._maxFileSize), this._allowedFileTypes && (e2.restrictions.allowedFileTypes = this._allowedFileTypes);
      let l2 = (0, r.default)((0, s.default)(o), e2);
      if (this.uppy = new i.f(l2), !this._templateId) throw Error("Template ID is required");
      if (!this._orgId) throw Error("Org ID is required");
      return this.uppy.addPreProcessor(async (e3) => {
        if (0 === e3.length || await (0, n.f)(this._templateId).then(() => true, () => false)) return;
        let i2 = Error(a);
        for (let t2 of e3) {
          let e4 = this.uppy.getFile(t2);
          e4 && (this.uppy.setFileState(t2, { error: i2.message }), this.uppy.emit("preprocess-complete", e4));
        }
        this._onError.forEach((e4) => e4(i2));
      }), this.uppy.use(t.U, { assemblyOptions: async () => {
        let { signature: e3, expires: i2, authKey: t2 } = await (0, n.f)(this._templateId);
        return { params: { auth: { key: t2, expires: i2 }, template_id: this._templateId }, signature: e3, fields: { orgId: this._orgId, ...this._fields } };
      }, waitForEncoding: true }), this.uppy.on("file-added", (...e3) => {
        this._onFileAdded.forEach((i2) => i2(...e3));
      }), this.uppy.on("files-added", (...e3) => {
        this._onFilesAdded.forEach((i2) => i2(...e3));
      }), this.uppy.on("restriction-failed", (...e3) => {
        this._onRestrictionFailed.forEach((i3) => i3(...e3));
        let i2 = e3[0];
        i2 && this.uppy.removeFile(i2.id);
      }), this.uppy.on("upload-progress", (...e3) => {
        this._onUploadProgress.forEach((i2) => i2(...e3));
      }), this.uppy.on("upload-error", (...e3) => {
        this._onUploadError.forEach((i2) => i2(...e3));
      }), this.uppy.on("error", (e3) => {
        this._onError.forEach((i2) => i2(e3)), this.uppy.cancelAll();
      }), this.uppy.on("complete", () => {
        this.uppy.getFiles().some((e3) => e3.error === a) && this.uppy.cancelAll();
      }), this.uppy.on("upload-success", (...e3) => {
        this._onUploadSuccess.forEach((i2) => i2(...e3));
      }), this.uppy.on("transloadit:result", (...e3) => {
        this._onTransloaditResult.forEach((i2) => i2(...e3));
      }), this.uppy.on("transloadit:complete", (...e3) => {
        this._onTransloaditComplete.forEach((i2) => i2(...e3)), this.uppy.cancelAll();
      }), this.uppy;
    }
  }
  e.s(["f", 0, () => new d()]);
}]);
