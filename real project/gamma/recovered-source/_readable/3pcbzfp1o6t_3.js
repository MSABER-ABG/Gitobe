;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "82ee825d-8495-1e74-4abc-bb9a2271f8e9");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 740396, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(794229), r = e.i(408500), l = e.i(75151), t = e.i(713225), n = e.i(18296), a = e.i(40317), o = e.i(404529), d = e.i(531768), c = e.i(428683), h = e.i(402818), x = e.i(555145), f = e.i(676828), j = e.i(918228), u = e.i(865786), g = e.i(878726), p = e.i(260241), m = e.i(480801), b = e.i(595995), y = e.i(887527), v = e.i(892194), C = e.i(500425), S = e.i(541075);
  e.i(828525);
  var k = e.i(896620), w = e.i(358280), O = e.i(408122), A = e.i(203828), _ = e.i(191788), T = e.i(856901), W = e.i(103104), R = e.i(418755), I = e.i(904109), z = e.i(295651);
  e.i(615835);
  var X = e.i(25747);
  e.i(188970);
  var E = e.i(869557), F = e.i(188407), K = e.i(765142), N = e.i(465262), L = e.i(3424), B = e.i(15086), G = e.i(895547), M = e.i(456470), P = e.i(603701), D = e.i(551047), U = e.i(426039);
  let H = { colors: B.f, fonts: U.f, logo: D.f, design: M.f, charts: L.f, images: K.f, css: G.f, advanced: N.f, json: P.f }, V = [{ id: "colors", testId: "colors", label: () => O.X._({ id: "1HfW_F" }), icon: C.mw }, { id: "fonts", testId: "fonts", label: () => O.X._({ id: "I0oBSl" }), icon: C.Qu }, { id: "logo", testId: "logo", label: () => O.X._({ id: "iG7KNr" }), icon: C.Fd, description: () => O.X._({ id: "26a9ca" }) }, { id: "design", testId: "design", label: () => O.X._({ id: "f8fH8W" }), description: () => O.X._({ id: "7FMNYC" }), icon: C.$D }, { id: "images", testId: "images", label: () => O.X._({ id: "an5hVd" }), icon: C.aO }, { id: "charts", testId: "charts", label: () => O.X._({ id: "A4tHrb" }), description: () => O.X._({ id: "ntHMdR" }), icon: C.UP }, { id: "css", testId: "css", label: () => O.X._({ id: "9-vGLh" }), description: () => O.X._({ id: "t0P_oy" }), icon: C.dL, requiresCanvasThemeControls: true }, { id: "advanced", testId: "advanced", label: () => O.X._({ id: "sxkWRg" }), description: () => `Advanced settings that currently only ${W.Wk} employees can see.`, icon: C.Vo, isForGammaOnly: true }, { id: "json", testId: "json", label: () => O.X._({ id: "B2Zb_F" }), description: () => O.X._({ id: "TLKHYJ" }), icon: C.Zh, isForGammaOnly: true }], Q = ["fonts", "colors", "logo", "design", "images", "charts", "css", "advanced", "json"];
  e.s(["z", 0, H, "a", 0, ({ initialTab: e2, readOnly: C2, useAccordionLayout: O2, defaultCollapsed: W2 }) => {
    let { isGammaOrgUser: K2, currentWorkspace: N2 } = (0, X.G)(), [L2, B2] = (0, _.useState)(0), G2 = (0, R.g)(z.Gk), M2 = (0, v.W)("gray.600", "gray.400"), P2 = (0, v.W)("white", "gray.800"), D2 = (0, v.W)("gray.800", "whiteAlpha.900"), U2 = (0, v.W)("inherit", "whiteAlpha.300"), J = (0, R.g)((e3) => (0, z.DH)(e3, N2?.id)), Z = (0, E.f)(G2?.workspaceId ?? void 0), Y = Z?.name, q = (0, A.useRouter)(), $ = q?.query?.editOriginal === "true", ee = (0, F.Z)({ base: true, lg: false, default: false }), ei = (0, I.f)(), es = (0, _.useMemo)(() => {
      let e3 = V.filter((e4) => (!e4.isForGammaOnly || !!K2) && (!e4.requiresCanvasThemeControls || ei));
      return O2 && e3.sort((e4, i2) => Q.indexOf(e4.id) - Q.indexOf(i2.id)), e3;
    }, [K2, O2, ei]), er = (0, _.useRef)(false);
    (0, _.useEffect)(() => {
      if (e2 && !er.current) {
        let i2 = es.findIndex((i3) => i3.id === e2);
        i2 >= 0 && (B2(i2), er.current = true);
      }
    }, [e2, es]);
    let el = (0, _.useCallback)((e3) => {
      B2(e3);
    }, []), et = H[es[L2].id], en = (0, _.useRef)(null), ea = (0, _.useRef)([]), eo = (0, _.useCallback)((e3) => {
      let i2 = e3.currentTarget;
      requestAnimationFrame(() => {
        i2.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }, []);
    if ((0, _.useEffect)(() => {
      if (!C2) return;
      let e3 = ea.current.filter(Boolean), i2 = (e4) => {
        e4.stopPropagation(), e4.preventDefault();
      }, s2 = ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "focus", "focusin"];
      return e3.forEach((e4) => s2.forEach((s3) => e4.addEventListener(s3, i2, true))), () => {
        e3.forEach((e4) => s2.forEach((s3) => e4.removeEventListener(s3, i2, true)));
      };
    }, [C2]), O2) {
      let a2 = e2 ? es.findIndex((i2) => i2.id === e2) : 0;
      return (0, i.jsx)(c.f, { w: "100%", bg: P2, color: D2, ref: en, children: (0, i.jsx)(s.f, { defaultIndex: W2 ? [] : [a2 >= 0 ? a2 : 0], allowToggle: true, reduceMotion: true, children: es.map((e3, s2) => {
        let a3 = H[e3.id];
        return (0, i.jsxs)(t.f, { "data-testid": `theme-config-section-${e3.testId}`, borderColor: U2, children: [(0, i.jsxs)(r.f, { py: 3, px: 4, onClick: eo, position: "sticky", top: 0, zIndex: 1, bg: P2, _expanded: { boxShadow: "sm" }, children: [(0, i.jsxs)(x.f, { spacing: "2.5", fontSize: "sm", flex: "1", children: [(0, i.jsx)(c.f, { color: "blue.400", children: (0, i.jsx)(S.f, { icon: e3.icon, fixedWidth: true }) }), (0, i.jsx)(y.f, { fontWeight: "semibold", children: e3.label() }), e3.isForGammaOnly && (0, i.jsx)(k.f, { label: "Employee only", placement: "top", children: (0, i.jsx)(c.f, { boxSize: "4", color: "yellow.600", children: (0, i.jsx)(T.f, {}) }) })] }), (0, i.jsx)(l.f, {})] }), (0, i.jsx)(n.f, { px: 4, pb: 5, opacity: C2 ? 0.6 : void 0, cursor: C2 ? "default" : void 0, ref: (e4) => {
          ea.current[s2] = e4;
        }, children: (0, i.jsxs)(j.f, { spacing: "4", children: [e3.description && (0, i.jsx)(y.f, { fontSize: "sm", color: M2, children: e3.description() }), (0, i.jsx)(a3, {})] }) })] }, e3.id);
      }) }) });
    }
    return (0, i.jsxs)(b.i, { display: "flex", alignItems: "flex-start", flexDirection: ee ? "column" : "row", variant: "soft-rounded", defaultIndex: 0, w: "100%", flex: "1", isLazy: true, index: L2, onChange: el, children: [(0, i.jsx)(g.f, { display: "flex", flexDirection: ee ? "row" : "column", overflowX: "auto", position: "sticky", top: "0", p: "2", bg: "white", color: "gray.800", zIndex: "1", minW: ee ? "100%" : "190px", alignItems: ee ? "flex-start" : "stretch", gap: ee ? void 0 : "1", w: ee ? "100%" : void 0, children: es.map((e3, s2) => (0, i.jsx)(u.f, { "data-testid": `theme-config-tab-${e3.testId}`, justifyContent: "flex-start", whiteSpace: ee ? "nowrap" : void 0, outline: e3.isForGammaOnly ? "1px dashed var(--chakra-colors-yellow-500)" : void 0, children: (0, i.jsxs)(x.f, { spacing: "2.5", fontSize: "sm", children: [(0, i.jsx)(c.f, { color: "blue.400", children: (0, i.jsx)(S.f, { icon: e3.icon, fixedWidth: true }) }), (0, i.jsx)(y.f, { textAlign: "start", noOfLines: { base: void 0, md: 1 }, whiteSpace: "no-wrap", children: e3.label() }), e3.isForGammaOnly && (0, i.jsx)(k.f, { label: "Employee only", placement: "top", children: (0, i.jsx)(c.f, { boxSize: "4", color: "yellow.600", children: (0, i.jsx)(T.f, {}) }) })] }) }, s2)) }), (0, i.jsx)(h.f, { orientation: ee ? "horizontal" : "vertical" }), (0, i.jsx)(m.f, { flex: 1, minH: 0, h: "100%", children: es.map((e3, s2) => (0, i.jsxs)(p.f, { bg: "white", color: "gray.800", p: { base: 3, md: 5 }, pb: { base: 5, md: 12 }, overflowY: "auto", h: "100%", maxH: "100%", as: j.f, w: "100%", spacing: { base: "4", md: "6" }, children: [(0, i.jsxs)(j.f, { spacing: "2", children: [(0, i.jsx)(f.f, { size: "md", children: e3.label() }), e3.description && (0, i.jsx)(y.f, { fontSize: "sm", color: M2, children: e3.description() })] }), (0, i.jsx)(c.f, { "data-testid": "theme-settings-content", ...C2 && { opacity: 0.8, sx: { "& *": { pointerEvents: "none !important" }, '& [role="tablist"], & [role="tablist"] *': { pointerEvents: "auto !important" }, "& .chakra-accordion__button, & .chakra-accordion__button *": { pointerEvents: "auto !important", cursor: "pointer" }, "& span[tabindex]": { pointerEvents: "auto !important", cursor: "default" }, '& [data-testid="theme-add-item-button"]': { display: "none !important" }, userSelect: "text", cursor: "default" } }, children: (0, i.jsx)(et, {}) })] }, s2)) }), J && $ && K2 && !C2 && (0, i.jsx)(c.f, { position: "absolute", bottom: 0, insetStart: 0, zIndex: "11", w: "100%", children: (0, i.jsxs)(a.f, { mt: 6, status: "warning", borderRadius: "none", children: [(0, i.jsx)(d.f, {}), (0, i.jsx)(o.f, { children: (0, i.jsx)(w.O, { id: "8bytp_", values: { themeWorkspaceName: Y }, components: { 0: (0, i.jsx)("strong", {}) } }) })] }) })] });
  }, "q", 0, V]);
}, 765142, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(996651), l = e.i(865786), t = e.i(878726), n = e.i(260241), a = e.i(480801), o = e.i(595995), d = e.i(892194), c = e.i(358280), h = e.i(191788), x = e.i(418755), f = e.i(40317), j = e.i(531768), u = e.i(969641), g = e.i(335799), p = e.i(918228), m = e.i(949125), b = e.i(745725);
  e.i(261991);
  var y = e.i(383540), v = e.i(727055), C = e.i(288058), S = e.i(297194), k = e.i(455684), w = e.i(51913), O = e.i(338538), A = e.i(120604), _ = e.i(555145), T = e.i(344233), W = e.i(818315), R = e.i(641099), I = e.i(887527), z = e.i(613616), X = e.i(620020), E = e.i(654656), F = e.i(500425), K = e.i(524473), N = e.i(541075);
  e.i(828525);
  var L = e.i(896620), B = e.i(408122);
  e.i(767365);
  var G = e.i(554712), M = e.i(82050), P = e.i(305524);
  e.i(988162);
  var D = e.i(71259);
  e.i(615835);
  var U = e.i(25747), H = e.i(160396), V = e.i(283591);
  let Q = ({ uploadedImages: e2, setUploadedImages: r2, setIsLoading: l2, onAddImage: t2 }) => {
    let n2 = (0, x.g)(M.n), { currentWorkspace: a2 } = (0, U.G)(), { orgId: o2, templateId: f2 } = (0, V.F)(n2 || a2?.id, "themeBackground"), j2 = (0, X.f)(), [g2, m2] = (0, h.useState)(0), [y2, v2] = (0, h.useState)(false), C2 = (0, d.W)("gray.100", "whiteAlpha.100"), k2 = (0, d.W)("gray.500", "gray.400"), w2 = (0, d.W)("white", "elevation.2"), O2 = (0, h.useCallback)(({ file: e3, tempUrl: i2 }) => {
      l2(true);
      let s2 = i2;
      e3.type && (0, H.N)(e3.type) && (s2 = `HEIC_tempId_${(0, b.t)()}`), r2((i3) => [...i3, { tempUrl: s2, name: e3.name, src: null, showPlaceholder: true, uploadStatus: S.f.Uploading }]);
    }, [l2, r2]), A2 = (0, h.useCallback)((e3) => {
      r2((i2) => i2.map((i3) => i3.name === e3.name ? { ...i3, tempUrl: null, ...(0, D.B)({ result: e3, isError: false }) } : i3)), m2((e4) => e4 + 1);
    }, [r2]);
    (0, h.useEffect)(() => {
      l2(!e2.every((e3) => "optimized" === e3.uploadResultStep));
    }, [l2, e2]);
    let Q2 = (0, h.useCallback)(() => {
      j2({ title: "Error uploading images, please try again", status: "error", duration: 3e3, isClosable: true }), m2((e3) => e3 + 1);
    }, [j2]), J2 = (0, h.useMemo)(() => {
      if (!o2) throw Error("Tried uploading an image with no orgId");
      return P.UppyUploader.createUppyInstance(o2, { onUploadStart: O2, onUploadComplete: A2, onUploadFailed: Q2 }, "themeBackground", 50, "image", f2);
    }, [g2, o2, O2, A2, Q2, f2]), Z2 = (0, i.jsxs)(s.f, { pos: "relative", borderRadius: "lg", bg: C2, overflow: "hidden", sx: { ".uppy-Root, .uppy-DragDrop-container": { width: "100%", height: "100%" } }, children: [o2 && (0, i.jsx)(s.f, { pos: "absolute", inset: 0, opacity: 0, children: (0, i.jsx)(G.f, { width: "100%", height: "100%", uppy: J2 }) }), (0, i.jsxs)(E.f, { spacing: 3, py: 10, px: 4, color: k2, children: [(0, i.jsx)(N.f, { icon: F.aO, size: "2x" }), (0, i.jsxs)(_.f, { spacing: 2, children: [(0, i.jsx)(u.f, { size: "sm", borderRadius: "full", bg: w2, shadow: "sm", pointerEvents: "none", leftIcon: (0, i.jsx)(N.f, { icon: K.Iw }), children: (0, i.jsx)(c.O, { id: "6MxxvO" }) }), t2 && (0, i.jsx)(u.f, { size: "sm", borderRadius: "full", bg: w2, shadow: "sm", pos: "relative", zIndex: 1, onClick: t2, "data-testid": "theme-add-item-button", leftIcon: (0, i.jsx)(N.f, { icon: K.$E }), children: (0, i.jsx)(c.O, { id: "P5MuiB" }) })] }), (0, i.jsx)(I.f, { fontSize: "sm", textAlign: "center", children: (0, i.jsx)(c.O, { id: "gro_YB" }) })] })] });
    return e2.length > 0 ? (0, i.jsxs)(E.f, { align: "flex-start", spacing: 4, onDragEnter: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), v2(true);
    }, children: [y2 && (0, i.jsx)(() => (0, i.jsxs)(s.f, { pos: "relative", w: "100%", h: "100%", children: [(0, i.jsx)(z.f, { pos: "absolute", inset: 0, justify: "center", align: "center", zIndex: 1, pointerEvents: "none", mt: -14, color: "gray.600", children: (0, i.jsx)(N.f, { icon: F.AS, size: "3x" }) }), o2 && (0, i.jsx)(G.f, { width: "100%", note: B.X._({ id: "7TtsoC" }), uppy: J2, locale: { strings: { browse: B.X._({ id: "wZ9s-A" }) } } })] }), {}), (0, i.jsx)(R.f, { gap: 2, columns: { base: 2, "2xl": 3 }, children: e2.map((e3) => {
      let { src: s2, meta: l3, name: t3, tempUrl: n3 } = e3 || {}, a3 = s2 ? (0, H.b)(s2, { width: 500 }) : void 0;
      return (0, i.jsxs)(p.f, { spacing: 1, position: "relative", role: "group", children: [(0, i.jsx)(W.f, { src: a3 || n3 || "", alt: "", ignoreFallback: true, borderRadius: "md" }), (0, i.jsx)(L.f, { label: (0, i.jsx)(c.O, { id: "ZTnXof" }), placement: "top", children: (0, i.jsx)(T.f, { "aria-label": B.X._({ id: "Rz0Yis" }), icon: (0, i.jsx)(N.f, { icon: K.LT }), onClick: () => {
        r2((i2) => i2.filter((i3) => i3.name !== e3.name));
      }, isRound: true, position: "absolute", top: 1, right: 1, size: "sm", color: "red.600", opacity: 0, _hover: { color: "red.600" }, _groupHover: { opacity: 1 } }) }), l3 && l3.width && l3.height && (0, i.jsxs)(I.f, { fontSize: "xs", children: [l3.width, "\xD7", l3.height, "px"] }), t3 && (0, i.jsx)(I.f, { fontSize: "xs", lineHeight: 4, children: t3 })] }, e3.tempUrl);
    }) })] }) : Z2;
  };
  var J = e.i(165833);
  e.i(841711);
  var Z = e.i(64730);
  let Y = (e2) => e2.backgroundType === O.v.IMAGE, q = { ...w.N, accentId: void 0 }, $ = ({ theme: e2, accentImages: s2, updateAccentImages: r2 }) => {
    let l2 = (0, d.W)("white", "elevation.2"), t2 = (0, d.W)("gray.300", "gray.600"), [n2, a2] = (0, h.useState)(false), [o2, x2] = (0, h.useState)(null), [w2, _2] = (0, h.useState)(null), T2 = o2 && !!o2.accentId, W2 = (0, h.useCallback)(() => {
      _2(q), x2(q);
    }, []), R2 = (0, h.useCallback)(() => {
      x2(null), _2(null);
    }, []), I2 = (0, h.useCallback)((e3) => {
      let i2 = e3 || o2;
      if (!i2) return;
      let l3 = { ...i2, source: A.f, originalSource: i2.source, accentId: (0, b.t)() }, t3 = s2 || [];
      if (T2) {
        let e4 = t3.findIndex((e5) => e5.accentId === o2.accentId);
        if (-1 === e4) return void console.warn("[AccentImagePicker] Could not find accent image to edit");
        r2({ accentBackgrounds: [...t3.slice(0, e4), l3, ...t3.slice(e4 + 1)] });
      } else r2({ accentBackgrounds: [...t3, l3] });
      R2();
    }, [s2, o2, T2, R2, r2]), z2 = (0, h.useCallback)((e3) => {
      r2({ accentBackgrounds: (s2 || []).filter((i2) => i2.accentId !== e3.accentId) });
    }, [s2, r2]), X2 = (0, h.useCallback)((e3) => {
      _2({ ...e3, source: e3.originalSource }), x2({ ...e3, source: e3.originalSource });
    }, []), E2 = (0, h.useCallback)((e3) => {
      e3.source === C.f.key || e3.source === v.f.key ? I2(e3) : (e3.source === y.r.key && (e3.image?.uploadStatus === S.f.Uploading ? a2(true) : e3.image?.uploadStatus === S.f.Done && e3.image?.uploadResultStep === "optimized" ? a2(false) : e3.image?.uploadStatus === S.f.Error && a2(false)), x2(e3));
    }, [I2]), F2 = (0, h.useMemo)(() => !(0, m.default)(o2, w2), [o2, w2]), K2 = (0, Z.f)(e2), [N2, L2] = (0, h.useState)([]), [B2, G2] = (0, h.useState)(false), M2 = (0, h.useCallback)(() => {
      L2([]), G2(false);
    }, []), P2 = (0, h.useCallback)(() => {
      r2({ accentBackgrounds: [...N2.map((e3) => ({ type: O.v.IMAGE, source: A.f, originalSource: "image.custom", image: e3, accentId: (0, b.t)() })), ...s2 || []] }), M2();
    }, [N2, s2, r2, M2]);
    return o2 ? (0, i.jsxs)(p.f, { children: [(0, i.jsx)(k.f, { setBackground: E2, background: o2, isValidSource: Y, defaultMessage: (0, i.jsxs)(f.f, { children: [(0, i.jsx)(j.f, {}), (0, i.jsx)(c.O, { id: "pSl5cl" })] }), isDark: K2 }), (0, i.jsxs)(g.f, { pt: 6, display: "flex", children: [(0, i.jsx)(u.f, { variant: "ghost", onClick: R2, children: (0, i.jsx)(c.O, { id: "dEgA5A" }) }), (0, i.jsx)(u.f, { variant: "solid", onClick: () => I2(), isLoading: n2, isDisabled: !F2, flex: 1, children: T2 ? (0, i.jsx)(c.O, { id: "tfDRzk" }) : (0, i.jsx)(c.O, { id: "B6vyEa" }) })] })] }) : (0, i.jsxs)(p.f, { spacing: 6, children: [(0, i.jsxs)(p.f, { spacing: 3, children: [(0, i.jsx)(Q, { uploadedImages: N2, setUploadedImages: L2, setIsLoading: G2, onAddImage: W2 }), s2 && 0 != s2.length && (0, i.jsx)(J.f, { accentImages: s2, isDark: K2, handleDelete: z2, handleItemClick: X2, editType: "themeBackground" })] }), N2.length > 0 && (0, i.jsxs)(g.f, { display: "flex", w: "100%", bottom: 0, left: 0, bg: l2, py: 3, px: 6, borderTop: "1px", borderColor: t2, children: [(0, i.jsx)(u.f, { variant: "ghost", onClick: M2, children: (0, i.jsx)(c.O, { id: "dEgA5A" }) }), (0, i.jsx)(u.f, { variant: "solid", onClick: P2, isLoading: B2, flex: 1, children: (0, i.jsx)(c.O, { id: "elVIdl", values: { 0: N2.length } }) })] })] });
  };
  var ee = e.i(295651), ei = e.i(865799), es = e.i(376210), er = e.i(966964), el = e.i(349904), et = e.i(819197), en = e.i(579650), ea = e.i(843946), eo = e.i(676828), ed = e.i(865639), ec = e.i(7301), eh = e.i(103104), ex = e.i(146626), ef = e.i(383700), ej = e.i(236336), eu = e.i(110872);
  let eg = async (e2) => {
    try {
      let s2 = new window.Image();
      s2.crossOrigin = "anonymous", await new Promise((i3, r3) => {
        s2.onload = () => i3(), s2.onerror = () => r3(Error("image load failed")), s2.src = e2;
      });
      let r2 = document.createElement("canvas");
      r2.width = 64, r2.height = 64;
      let l2 = r2.getContext("2d");
      if (!l2) return false;
      l2.drawImage(s2, 0, 0, 64, 64);
      let { data: t2 } = l2.getImageData(0, 0, 64, 64);
      var i2 = t2;
      for (let e3 = 0; e3 < 64; e3 += 4) for (let s3 = 0; s3 < 64; s3 += 4) {
        let r3 = i2[(64 * e3 + s3) * 4 + 3];
        if (void 0 !== r3 && r3 < 250) return true;
      }
      return false;
    } catch {
      return false;
    }
  }, ep = (0, h.memo)(({ draft: e2, isNew: l2, onSave: t2, onCancel: n2 }) => {
    let [a2, o2] = (0, h.useState)(e2.name ?? (l2 ? "" : e2.id)), [f2, j2] = (0, h.useState)(e2.promptGuidance ?? ""), [m2, b2] = (0, h.useState)(e2.subjects ?? ""), [y2, v2] = (0, h.useState)(e2.styleReferenceKey ? "gamma" : "custom"), [C2, S2] = (0, h.useState)(e2.styleReferenceKey), [k2, w2] = (0, h.useState)(false), [O2, A2] = (0, h.useState)(false), T2 = (0, h.useRef)(null), R2 = (0, h.useRef)(void 0), [z2, X2] = (0, h.useState)(e2.background ?? "opaque"), E2 = (0, h.useRef)(void 0 !== e2.background), [F2, G2] = (0, h.useState)({ references: e2.references ?? [], srcByName: /* @__PURE__ */ new Map() }), P2 = F2.references, [D2, Q2] = (0, h.useState)(null), J2 = (0, h.useRef)(null), Z2 = (0, h.useRef)(/* @__PURE__ */ new Set()), Y2 = (0, x.g)(M.n), { currentWorkspace: q2 } = (0, U.G)(), { orgId: $2, templateId: ee2 } = (0, V.F)(Y2 || q2?.id, "themeBackground"), ei2 = (0, h.useCallback)((e3) => {
      !e3.src || Z2.current.has(e3.name) || (Q2(null), G2((i2) => {
        var s2;
        let r2, l3;
        return s2 = { name: e3.name, src: e3.src }, r2 = i2.srcByName.get(s2.name), l3 = new Map(i2.srcByName).set(s2.name, s2.src), void 0 !== r2 ? { references: i2.references.map((e4) => e4 === r2 ? s2.src : e4), srcByName: l3 } : { references: [...i2.references, s2.src].slice(0, er.c), srcByName: l3 };
      }), eg(e3.src).then((e4) => {
        (({ backgroundTouched: e5, detectedAlpha: i2 }) => i2 && !e5)({ backgroundTouched: E2.current, detectedAlpha: e4 }) && X2("transparent");
      }));
    }, []), ep2 = (0, h.useCallback)((e3) => {
      G2((i2) => ((e4, i3) => {
        let s2 = new Map(e4.srcByName);
        for (let [e5, r2] of s2) r2 === i3 && s2.delete(e5);
        return { references: e4.references.filter((e5) => e5 !== i3), srcByName: s2 };
      })(i2, e3));
    }, []), em2 = (0, h.useCallback)(() => {
      J2.current && (Z2.current.add(J2.current), J2.current = null), Q2(null);
    }, []), eb2 = (0, h.useCallback)((e3) => {
      E2.current = true, X2(e3 ? "transparent" : "opaque");
    }, []), ey2 = "gamma" === y2, ev2 = C2 ? es.r[C2] : void 0, eC2 = (0, h.useCallback)((e3) => {
      S2(e3 ?? void 0);
      let i2 = e3 ? es.r[e3]?.name() : void 0;
      i2 && (({ currentName: e4, lastAutoFilledName: i3 }) => !e4.trim() || void 0 !== i3 && e4 === i3)({ currentName: a2, lastAutoFilledName: R2.current }) && (o2(i2), R2.current = i2);
    }, [a2]), eS2 = !a2.trim(), ek2 = !ey2 && !f2.trim(), ew2 = ey2 && !C2, eO2 = !eS2 && !ek2 && !ew2, eA2 = (0, h.useCallback)(() => {
      if (!eO2) {
        A2(true), eS2 && T2.current?.focus();
        return;
      }
      t2({ ...e2, name: a2.trim(), promptGuidance: ey2 ? "" : f2.trim(), subjects: m2.trim() || void 0, styleReferenceKey: ey2 ? C2 : void 0, background: ey2 ? e2.background : z2, references: P2 });
    }, [z2, eO2, e2, ey2, eS2, a2, t2, f2, P2, C2, m2]), e_2 = (0, d.W)("gray.300", "gray.600"), eT = (0, d.W)("gray.500", "gray.400"), eW = (0, d.W)("gray.500", "gray.400"), eR = (0, d.W)("gray.200", "whiteAlpha.300"), eI = P2.length < er.c, ez = (0, i.jsxs)(r.K, { children: [(0, i.jsxs)(ea.f, { display: "flex", alignItems: "center", gap: 1, children: [(0, i.jsx)(c.O, { id: "jq0EYz" }), (0, i.jsx)(s.f, { as: "span", color: eW, fontWeight: "normal", children: (0, i.jsx)(c.O, { id: "NzluOx" }) })] }), (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "_HiL2H" }) }), (0, i.jsx)(ec.f, { initialHeight: "4em", value: m2, onChange: (e3) => b2(e3.target.value) })] });
    return (0, i.jsxs)(p.f, { spacing: 4, children: [(0, i.jsxs)(p.f, { spacing: 1, align: "flex-start", children: [(0, i.jsx)(u.f, { variant: "link", size: "sm", leftIcon: (0, i.jsx)(N.f, { icon: K.eI }), onClick: n2, "data-testid": "image-style-editor-back", children: (0, i.jsx)(c.O, { id: "c0MJA_" }) }), (0, i.jsx)(eo.f, { size: "sm", children: l2 ? (0, i.jsx)(c.O, { id: "uxmUgy" }) : e2.name || e2.id })] }), (0, i.jsxs)(r.K, { isRequired: true, isInvalid: O2 && eS2, children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "6YtxFj" }) }), (0, i.jsx)(ed.f, { ref: T2, value: a2, onChange: (e3) => o2(e3.target.value) }), (0, i.jsx)(en.f, { children: (0, i.jsx)(c.O, { id: "UGwjc0" }) })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "YXrlL6" }) }), (0, i.jsx)(eu.f, { options: [{ value: "gamma", label: (0, i.jsx)(c.O, { id: "bjenWZ", values: { GAMMA_PROPER_NOUN: eh.Wk } }) }, { value: "custom", label: (0, i.jsx)(c.O, { id: "8Tg_JR" }) }], value: y2, onChange: v2, variant: "flat", isFullWidth: true })] }), ey2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.K, { isRequired: true, isInvalid: O2 && ew2, children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "bjenWZ", values: { GAMMA_PROPER_NOUN: eh.Wk } }) }), (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "xnOCGn" }) }), ev2 ? (0, i.jsxs)(_.f, { spacing: 3, children: [ev2.previewImages?.[0] && (0, i.jsx)(W.f, { src: ev2.previewImages[0], alt: ev2.name(), boxSize: "72px", objectFit: "cover", borderRadius: "md", borderWidth: "1px", borderStyle: "solid", borderColor: eR, flexShrink: 0 }), (0, i.jsx)(p.f, { spacing: 0, flex: 1, minW: 0, children: (0, i.jsx)(I.f, { fontWeight: "600", noOfLines: 1, children: ev2.name() }) }), (0, i.jsx)(u.f, { size: "sm", onClick: () => w2(true), "data-testid": "image-style-change-preset", children: (0, i.jsx)(c.O, { id: "o-XJ9D" }) })] }) : (0, i.jsx)(u.f, { onClick: () => w2(true), "data-testid": "image-style-choose-preset", children: (0, i.jsx)(c.O, { id: "EXySMo" }) }), (0, i.jsx)(en.f, { children: (0, i.jsx)(c.O, { id: "EXySMo" }) })] }), ev2 && (ev2.previewImages?.length ?? 0) > 1 && (0, i.jsxs)(r.K, { children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "IT_41_" }) }), (0, i.jsx)(_.f, { spacing: 2, flexWrap: "wrap", children: ev2.previewImages?.slice(0, er.c).map((e3) => (0, i.jsx)(W.f, { src: e3, alt: ev2.name(), boxSize: "72px", objectFit: "cover", borderRadius: "md", borderWidth: "1px", borderStyle: "solid", borderColor: eR }, e3)) })] }), ez, (0, i.jsx)(ej.f, { isOpen: k2, onClose: () => w2(false), selectedKey: C2 ?? null, onSelect: eC2 })] }), !ey2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.K, { isRequired: true, isInvalid: O2 && ek2, children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "sBNWTk" }) }), (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "8sUQCB" }) }), (0, i.jsx)(ec.f, { initialHeight: "7em", value: f2, onChange: (e3) => j2(e3.target.value) }), (0, i.jsx)(en.f, { children: (0, i.jsx)(c.O, { id: "gJSFzr" }) })] }), ez, (0, i.jsxs)(r.K, { children: [(0, i.jsxs)(ea.f, { display: "flex", alignItems: "center", gap: 1, children: [(0, i.jsx)(c.O, { id: "lGIsYh" }), (0, i.jsx)(s.f, { as: "span", color: eW, fontWeight: "normal", children: (0, i.jsx)(c.O, { id: "NzluOx" }) })] }), (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "FxepRh", values: { MAX_IMAGE_STYLE_REFERENCES: er.c } }) }), (0, i.jsxs)(_.f, { spacing: 2, flexWrap: "wrap", children: [P2.map((e3) => (0, i.jsx)(ef.f, { src: (0, H.b)(e3, { width: 200 }), alt: B.X._({ id: "8ZMqa9" }), onRemove: () => ep2(e3), skipEntryAnimation: true }, e3)), D2 && (0, i.jsx)(ef.f, { src: D2, alt: B.X._({ id: "8Z8XOD" }), onRemove: em2, isLoading: true }), $2 && eI && (0, i.jsx)(L.f, { label: (0, i.jsx)(c.O, { id: "XhZzZ0" }), placement: "top", children: (0, i.jsxs)(s.f, { position: "relative", boxSize: "72px", flexShrink: 0, borderWidth: "1px", borderStyle: "dashed", borderColor: e_2, borderRadius: "md", overflow: "hidden", "data-testid": "image-style-add-reference", children: [(0, i.jsx)(el.V, { boxSize: "100%", color: eT, children: (0, i.jsx)(N.f, { icon: K.$E }) }), (0, i.jsx)(s.f, { position: "absolute", inset: 0, opacity: 0, sx: { ".uppy-Root, .uppy-DragDrop-container": { width: "100%", height: "100%" } }, children: (0, i.jsx)(ex.UploadBox, { orgId: $2, templateId: ee2, uploadType: "image", editType: "themeBackground", onUploadStart: ({ file: e3, tempUrl: i2 }) => {
      J2.current = e3.name ?? null, e3.name && Z2.current.delete(e3.name), Q2(i2);
    }, onUploadSuccess: ei2, onUploadFailed: () => {
      J2.current = null, Q2(null);
    }, customHeight: "72px" }) })] }) })] })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(et.f, { isChecked: "transparent" === z2, onChange: (e3) => eb2(e3.target.checked), "data-testid": "image-style-transparent-background", children: (0, i.jsx)(c.O, { id: "W-8nTY" }) }), (0, i.jsx)(r.v, { children: (0, i.jsx)(c.O, { id: "y_0Fkr" }) })] })] }), (0, i.jsxs)(g.f, { display: "flex", children: [(0, i.jsx)(u.f, { variant: "ghost", onClick: n2, children: (0, i.jsx)(c.O, { id: "dEgA5A" }) }), (0, i.jsx)(u.f, { variant: "solid", onClick: eA2, flex: 1, children: l2 ? (0, i.jsx)(c.O, { id: "Sau2Pk" }) : (0, i.jsx)(c.O, { id: "tfDRzk" }) })] })] });
  });
  ep.displayName = "ImageStyleEditor";
  var em = e.i(963912), eb = e.i(358003);
  let ey = { src: e.i(683332).default, width: 400, height: 400, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+ANV1AP/uhQL/95YN//SQA//siAD/24IF/8N5Fv+sbiX/AO+EAP/8tTP//uao//3LSv/5qhX/55EY/+mMBf/UghH/APmXBP/8ykT//vTJ//vdhf/zukn/3Zw1//aeC//wkQf/AOiYG//moiv/98xi//fMZ//1v1b/2p47//OvJ//ThBz/AMqbRf+tbyn/3J5D/+28V//iozr/woAo/8d7HP+2ahv/AKd7Nv95Rxz/w4lI//bXhv/mrz//rHYw/45oLP+qgz7/AIqMUf91e0v/v6Ff/+fAcv/DpkP/folK/2t3P/9vh1r/ANfMjP/MuHP/xqFX/7OOSv+bfDn/k30//5B3P/9zdlD/1h6n7uAyYv4AAAAASUVORK5CYII=" }, ev = { src: e.i(113123).default, width: 400, height: 400, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA8UlEQVR42jWPz0vCcByG919G9y4Dw4KSCIKRVJQ0yUAKVtkpygKxLhY79QP5bquDECSR2aYespk69z0+bgMPn8vnfXh5H0X23pDdVyY/dUaejXQFsuOQ/KNT4jB0ruhWd/l9ryFrecInA9m8nwEOE/OQoLTKv3mG37hFlLcZmgdJkxJ6Fu1ylr+HIv1rHdeusKGp3JxqjFwLJYgA63KTj9I6DX2FT/OcCz3NUT7DOAakJxgYaaraHAupeVJbS5zkVFrHy0gvBjo2g7scoqCytpehaGTZ31nEqhQSOyVeGkRqw69n+t91/NYLveYjflskFlOqm9CHDz13UAAAAABJRU5ErkJggg==" }, eC = { src: e.i(941537).default, width: 400, height: 400, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABDElEQVR42g3DzSuDcQDA8d/NATUbLmoOJGpZGnuWvRg9z0EtYjXZaVpqRZuLqM3LxTY8rMhSW+Ow2nYSSmZjs2dFjZWDv+fL4SOUtIZ8pTF32cCdemPm9AWnWsV+XGY6/oQIFtsEC23W8i0CJyUCsTSruQ982SbL1++I5OsvyfIP8ftPDi/yxA5U9h6+iD5+s3vXQpTqGsVqjUKtSSZ3SzpxxE2lQfa5TqaiIdTEPqnzJIkzlVh4g6jfy1Y4QiQUYnN7BzFpt+FUZBa8PvyKm3W3hOxZwirPY1tcQbjGDTjM/XgcwyiSCcVqZsQ5i9EiMSi5EHaTgamxHiz/Jkb1DBl19A300qXX0dHdyR+x2JKGINncPAAAAABJRU5ErkJggg==" }, eS = (0, h.memo)(() => {
    let e2 = (0, x.t)(), s2 = (0, x.g)(ee.Gk), l2 = (0, d.W)("gray.500", "gray.400"), [t2, n2] = (0, h.useState)(s2?.config.stylePrompt ?? ""), a2 = (0, h.useRef)(null), o2 = (0, h.useRef)(t2), f2 = (0, h.useRef)(t2);
    (0, h.useEffect)(() => {
      let e3 = s2?.config.stylePrompt ?? "";
      e3 !== o2.current && (n2(e3), o2.current = e3);
    }, [s2?.config.stylePrompt]);
    let j2 = (0, h.useCallback)((i2) => {
      let s3 = i2.target.value;
      n2(s3), f2.current = s3, a2.current && clearTimeout(a2.current), a2.current = setTimeout(() => {
        o2.current = s3, e2((0, ee.wd)({ stylePrompt: s3 }));
      }, 300);
    }, [e2]), u2 = (0, h.useCallback)(() => {
      a2.current && (clearTimeout(a2.current), a2.current = null, o2.current = f2.current, e2((0, ee.wd)({ stylePrompt: f2.current })));
    }, [e2]);
    return (0, h.useEffect)(() => () => u2(), [u2]), (0, i.jsxs)(p.f, { children: [(0, i.jsxs)(r.K, { children: [(0, i.jsx)(ea.f, { children: (0, i.jsx)(c.O, { id: "Jvf2ff" }) }), (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "nM7mjF" }) }), (0, i.jsx)(em.f, { value: t2, onChange: j2 })] }), (0, i.jsxs)(p.f, { children: [(0, i.jsx)(I.f, { children: (0, i.jsx)(c.O, { id: "voRH7M" }) }), (0, i.jsx)(_.f, { alignItems: "flex-start", spacing: 4, children: ek.map((e3, s3) => (0, i.jsxs)(p.f, { flex: "1", children: [(0, i.jsx)(W.f, { src: e3.url, borderRadius: "md" }), (0, i.jsxs)(I.f, { fontSize: "xs", fontFamily: "monospace", children: [(0, i.jsxs)(eb.f.span, { color: l2, children: [e3.prompt(), ","] }), " ", (0, i.jsx)(eb.f.span, { fontWeight: "600", children: e3.stylePrompt() })] })] }, s3)) })] })] });
  });
  eS.displayName = "StylePromptSettings";
  let ek = [{ url: eC.src, prompt: () => B.X._({ id: "0dIaoJ" }), stylePrompt: () => B.X._({ id: "A6PocU" }) }, { url: ev.src, prompt: () => B.X._({ id: "0dIaoJ" }), stylePrompt: () => B.X._({ id: "dannsm" }) }, { url: ey.src, prompt: () => B.X._({ id: "0dIaoJ" }), stylePrompt: () => B.X._({ id: "E72rOz" }) }], ew = { id: "", promptGuidance: "", references: [] }, eO = (0, h.memo)(() => {
    let e2 = (0, x.t)(), s2 = (0, x.g)(ee.Gk), r2 = (0, d.W)("gray.600", "gray.300"), [l2, t2] = (0, h.useState)(null), n2 = s2?.config.imagery?.styles, a2 = (0, h.useMemo)(() => n2 ?? [], [n2]), o2 = s2 ? (0, er.P)(s2)?.id : void 0, f2 = (0, h.useCallback)((i2) => {
      if (i2.id) e2((0, ee.uE)({ style: i2 }));
      else {
        let s3 = (0, er.z)(i2.name ?? "", a2.map((e3) => e3.id));
        e2((0, ee.h7)({ style: { ...i2, id: s3 } }));
      }
      t2(null);
    }, [a2, e2]);
    if (!s2) throw Error("Theme is undefined");
    return l2 ? (0, i.jsx)(ep, { draft: l2, isNew: !l2.id, onSave: f2, onCancel: () => t2(null) }) : 0 === a2.length ? (0, i.jsxs)(p.f, { spacing: 6, children: [(0, i.jsx)(eS, {}), (0, i.jsxs)(p.f, { spacing: 2, align: "flex-start", children: [(0, i.jsx)(I.f, { fontWeight: "600", children: (0, i.jsx)(c.O, { id: "c0MJA_" }) }), (0, i.jsx)(I.f, { fontSize: "sm", color: r2, children: (0, i.jsx)(c.O, { id: "b3aZQx" }) }), (0, i.jsx)(u.f, { leftIcon: (0, i.jsx)(N.f, { icon: K.$E }), onClick: () => t2(ew), "data-testid": "theme-add-image-style-button", children: (0, i.jsx)(c.O, { id: "uaEh__" }) })] })] }) : (0, i.jsxs)(p.f, { spacing: 3, children: [(0, i.jsx)(I.f, { fontSize: "sm", color: r2, children: (0, i.jsx)(c.O, { id: "-xssGJ" }) }), a2.map((s3) => (0, i.jsx)(eA, { style: s3, isDefault: s3.id === o2, onEdit: () => t2(s3), onMakeDefault: () => e2((0, ee.Vo)({ defaultStyleId: s3.id })), onRemove: () => e2((0, ee.jO)({ id: s3.id })) }, s3.id)), (0, i.jsx)(u.f, { leftIcon: (0, i.jsx)(N.f, { icon: K.$E }), alignSelf: "flex-start", onClick: () => t2(ew), "data-testid": "theme-add-image-style-button", children: (0, i.jsx)(c.O, { id: "uaEh__" }) })] });
  });
  eO.displayName = "ImageStylesSettings";
  let eA = (0, h.memo)(({ style: e2, isDefault: s2, onEdit: r2, onMakeDefault: l2, onRemove: t2 }) => {
    let n2 = (0, d.W)("gray.300", "gray.600"), a2 = (0, d.W)("gray.600", "gray.400"), o2 = (0, d.W)("gray.200", "whiteAlpha.300"), h2 = e2.styleReferenceKey ? es.r[e2.styleReferenceKey] : void 0;
    return (0, i.jsxs)(p.f, { spacing: 2, p: 3, borderWidth: "1px", borderColor: n2, borderRadius: "md", "data-testid": "theme-image-style-row", children: [(0, i.jsxs)(_.f, { spacing: 2, align: "flex-start", children: [(0, i.jsxs)(p.f, { spacing: 1, flex: 1, minW: 0, children: [(0, i.jsxs)(_.f, { spacing: 2, children: [(0, i.jsx)(I.f, { fontWeight: "600", noOfLines: 1, children: e2.name || e2.id }), s2 && (0, i.jsx)(ei.f, { variant: "subtle", colorScheme: "green", children: (0, i.jsx)(c.O, { id: "ovBPCi" }) })] }), !e2.styleReferenceKey && !!e2.promptGuidance && (0, i.jsx)(I.f, { fontSize: "sm", color: a2, noOfLines: 2, children: e2.promptGuidance })] }), (0, i.jsxs)(_.f, { spacing: 0, children: [!s2 && (0, i.jsx)(L.f, { label: (0, i.jsx)(c.O, { id: "LcyTY9" }), placement: "top", children: (0, i.jsx)(T.f, { "aria-label": B.X._({ id: "27h5ka" }), icon: (0, i.jsx)(N.f, { icon: K._b }), size: "sm", variant: "ghost", onClick: l2 }) }), (0, i.jsx)(L.f, { label: (0, i.jsx)(c.O, { id: "5N9J9l" }), placement: "top", children: (0, i.jsx)(T.f, { "aria-label": B.X._({ id: "N8O8o1" }), icon: (0, i.jsx)(N.f, { icon: K.cm }), size: "sm", variant: "ghost", onClick: r2 }) }), (0, i.jsx)(L.f, { label: (0, i.jsx)(c.O, { id: "J1wWf2" }), placement: "top", children: (0, i.jsx)(T.f, { "aria-label": B.X._({ id: "x1pKfG" }), icon: (0, i.jsx)(N.f, { icon: K.LT }), size: "sm", variant: "ghost", color: "red.600", onClick: t2 }) })] })] }), h2?.previewImages?.length ? (0, i.jsx)(_.f, { spacing: 1, children: h2.previewImages.slice(0, 4).map((e3) => (0, i.jsx)(W.f, { src: e3, alt: h2.name(), ignoreFallback: true, boxSize: 10, objectFit: "cover", borderRadius: "sm", borderWidth: "1px", borderStyle: "solid", borderColor: o2 }, e3)) }) : !e2.styleReferenceKey && e2.references && e2.references.length > 0 && (0, i.jsx)(_.f, { spacing: 1, children: e2.references.map((e3) => (0, i.jsx)(W.f, { src: (0, H.b)(e3, { width: 120 }), alt: "", ignoreFallback: true, boxSize: 10, objectFit: "cover", borderRadius: "sm" }, e3)) })] });
  });
  eA.displayName = "ImageStyleRow";
  let e_ = (0, h.memo)(() => {
    let e2 = (0, x.t)(), h2 = (0, x.g)(ee.Gk), f2 = (0, d.W)("gray.800", "whiteAlpha.900");
    if (!h2) throw Error("Theme is undefined");
    return (0, i.jsx)(s.f, { color: f2, children: (0, i.jsxs)(o.i, { variant: "soft-rounded", isFitted: true, size: "sm", children: [(0, i.jsxs)(t.f, { children: [(0, i.jsx)(l.f, { children: (0, i.jsx)(c.O, { id: "O-LXs1" }) }), (0, i.jsx)(l.f, { children: (0, i.jsx)(c.O, { id: "COXEr5" }) })] }), (0, i.jsxs)(a.f, { children: [(0, i.jsx)(n.f, { px: "0", children: (0, i.jsx)(eO, {}) }), (0, i.jsxs)(n.f, { px: "0", children: [(0, i.jsx)(r.K, { children: (0, i.jsx)(r.v, { mb: "4", children: (0, i.jsx)(c.O, { id: "zQY_u_" }) }) }), (0, i.jsx)($, { accentImages: h2.config.accentBackgrounds, updateAccentImages: ({ accentBackgrounds: i2 }) => e2((0, ee.V6)({ accentBackgrounds: i2 })), theme: h2 })] })] })] }) });
  });
  e_.displayName = "AccentImagesSettings", e.s(["f", 0, e_], 765142);
}, 465262, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(402818), r = e.i(996651), l = e.i(843946), t = e.i(676828), n = e.i(865639), a = e.i(457252), o = e.i(918228), d = e.i(887527), c = e.i(963912), h = e.i(892194), x = e.i(191788);
  e.i(144786);
  var f = e.i(849187), j = e.i(418755), u = e.i(295651), g = e.i(677409);
  let p = (0, x.memo)(() => {
    let e2 = (0, j.t)(), x2 = (0, j.g)(u.Gk), p2 = (0, f.S)("gammaStandardThemeAdmin"), m = (0, h.W)("gray.600", "gray.400");
    if (!x2) throw Error("Theme is undefined");
    return (0, i.jsx)(o.f, { spacing: g.f, children: p2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, {}), (0, i.jsxs)(o.f, { spacing: "2", children: [(0, i.jsx)(t.f, { size: "sm", children: "Standard theme metadata" }), (0, i.jsx)(d.f, { fontSize: "sm", color: m, children: "This metadata applies to standard themes only." })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: "ID" }), (0, i.jsx)(n.f, { defaultValue: x2.id, readOnly: true })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: "Color keywords" }), (0, i.jsx)(c.f, { defaultValue: x2.config.keywords?.color?.join(", "), onChange: (i2) => {
      e2((0, u.Yy)({ colorKeywords: i2.target.value.split(",").map((e3) => e3.trim()).filter(Boolean) }));
    } }), (0, i.jsx)(r.v, { children: "Should be separated with commas" })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: "Tone keywords" }), (0, i.jsx)(c.f, { defaultValue: x2.config.keywords?.tone?.join(", "), onChange: (i2) => {
      e2((0, u.VM)({ toneKeywords: i2.target.value.split(",").map((e3) => e3.trim()).filter(Boolean) }));
    } }), (0, i.jsx)(r.v, { children: "Should be separated with commas" })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: "Priority" }), (0, i.jsx)(a.a, { defaultValue: x2.priority, onChange: (i2, s2) => {
      e2((0, u.sy)({ priority: Number.isNaN(s2) ? void 0 : s2 }));
    }, children: (0, i.jsx)(a.M, {}) }), (0, i.jsx)(r.v, { children: "Higher priority themes show up first in the themes list" })] })] }) });
  });
  p.displayName = "AdvancedConfig", e.s(["f", 0, p]);
}, 742967, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(969641), r = e.i(996651), l = e.i(843946), t = e.i(555145), n = e.i(344233), a = e.i(865639), o = e.i(918228), d = e.i(524473), c = e.i(541075);
  e.i(828525);
  var h = e.i(896620);
  e.i(158417);
  var x = e.i(796345), f = e.i(436657), j = e.i(456899), u = e.i(358280), g = e.i(408122), p = e.i(418755), m = e.i(686240), b = e.i(295651);
  e.i(841711);
  var y = e.i(448906);
  let v = { type: "solid", color: "#FF0000" }, C = { type: "linear-gradient", angle: 45, stops: [{ color: "#FF0000", position: 0 }, { color: "#0000FF", position: 100 }] }, S = (e2) => Array.isArray(e2.gradients) ? e2.gradients : [], k = (e2, i2, s2) => {
    let r2 = /* @__PURE__ */ new Set([...e2.colors.map((e3) => e3?.key), ...S(e2).map((e3) => e3?.key)]), l2 = s2 + 1;
    for (; r2.has(`${i2}-${l2}`); ) l2++;
    return `${i2}-${l2}`;
  }, w = ({ entry: e2, canDelete: s2, onChange: r2, onDelete: l2, theme: t2 }) => {
    let n2;
    return (0, i.jsx)(A, { name: e2.name, paletteKey: e2.key, canDelete: s2, onChangeName: (i2) => r2({ ...e2, name: i2 }), onChangeKey: (i2) => r2({ ...e2, key: i2 }), onDelete: l2, children: (0, i.jsx)(m.Q, { theme: t2, color: "solid" === (n2 = (0, x.f)(e2)).type ? n2 : { type: "solid", color: (0, y.f)(n2) }, updateColor: (i2) => {
      i2 && r2({ ...e2, color: i2 });
    }, palette: "none" }) });
  }, O = ({ entry: e2, gradient: s2, onChange: r2, onDelete: l2, theme: t2 }) => (0, i.jsx)(A, { name: e2.name, paletteKey: e2.key, canDelete: true, onChangeName: (i2) => r2({ ...e2, name: i2 }), onChangeKey: (i2) => r2({ ...e2, key: i2 }), onDelete: l2, children: (0, i.jsx)(m.N, { theme: t2, color: s2, updateColor: (i2) => r2({ ...e2, gradient: i2 }), palette: "none" }) }), A = ({ name: e2, paletteKey: s2, canDelete: r2, children: l2, onChangeName: x2, onChangeKey: f2, onDelete: p2 }) => (0, i.jsxs)(t.f, { spacing: 2, align: "start", children: [(0, i.jsxs)(o.f, { spacing: 2, flex: 1, children: [(0, i.jsx)(a.f, { "aria-label": g.X._({ id: "g9Q3Gr" }), value: e2, onChange: (e3) => x2(e3.target.value), size: "sm" }), (0, i.jsx)(a.f, { "aria-label": g.X._({ id: "mYl3Mx" }), value: s2, onChange: (e3) => f2(e3.target.value), isInvalid: !(0, j.f)(s2), size: "sm" }), l2] }), r2 && (0, i.jsx)(h.f, { label: (0, i.jsx)(u.O, { id: "cnGeoo" }), placement: "top", children: (0, i.jsx)(n.f, { "aria-label": g.X._({ id: "cnGeoo" }), icon: (0, i.jsx)(c.f, { icon: d.LT }), onClick: p2, variant: "ghost", colorScheme: "red", size: "sm" }) })] });
  e.s(["b", 0, ({ theme: e2, palette: t2 }) => {
    let n2 = (0, p.t)(), a2 = (e3) => {
      n2((0, b.xX)({ palette: e3 }));
    }, h2 = S(t2);
    return (0, i.jsxs)(o.f, { spacing: 4, children: [(0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: (0, i.jsx)(u.O, { id: "5hdhEX" }) }), (0, i.jsxs)(o.f, { spacing: 2, children: [t2.colors.map((s2, r2) => null == s2 || "object" != typeof s2 || Array.isArray(s2) ? null : (0, i.jsx)(w, { entry: s2, canDelete: t2.colors.length > 1, theme: e2, onChange: (e3) => {
      let i2 = [...t2.colors];
      i2[r2] = e3, a2({ ...t2, colors: i2 });
    }, onDelete: () => {
      let e3 = t2.colors.filter((e4, i2) => i2 !== r2);
      a2({ ...t2, colors: e3 });
    } }, r2)), (0, i.jsx)(s.f, { onClick: () => {
      let e3, i2 = t2.colors.length + 1;
      a2({ ...t2, colors: [...t2.colors, { key: (e3 = t2.colors.length, k(t2, "color", e3)), name: g.X._({ id: "CLVXy5", values: { number: i2 } }), color: v }] });
    }, variant: "plain", size: "sm", leftIcon: (0, i.jsx)(c.f, { icon: d.$E }), children: (0, i.jsx)(u.O, { id: "Fz6khn" }) })] })] }), (0, i.jsxs)(r.K, { children: [(0, i.jsx)(l.f, { children: (0, i.jsx)(u.O, { id: "YI4znr" }) }), (0, i.jsx)(r.v, { children: (0, i.jsx)(u.O, { id: "VETFSd" }) }), (0, i.jsxs)(o.f, { spacing: 2, children: [h2.map((s2, r2) => {
      let l2 = (0, f.f)(s2);
      return l2 ? (0, i.jsx)(O, { entry: s2, gradient: l2, theme: e2, onChange: (e3) => {
        let i2 = [...h2];
        i2[r2] = e3, a2({ ...t2, gradients: i2 });
      }, onDelete: () => {
        let e3 = h2.filter((e4, i2) => i2 !== r2);
        a2({ ...t2, gradients: e3 });
      } }, r2) : null;
    }), (0, i.jsx)(s.f, { onClick: () => {
      let e3 = h2.length + 1;
      a2({ ...t2, gradients: [...h2, { key: k(t2, "gradient", h2.length), name: g.X._({ id: "WffdZB", values: { number: e3 } }), gradient: C }] });
    }, variant: "plain", size: "sm", leftIcon: (0, i.jsx)(c.f, { icon: d.$E }), children: (0, i.jsx)(u.O, { id: "0BWhah" }) })] })] })] });
  }, "w", 0, k]);
}, 3424, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), l = e.i(335799), t = e.i(996651), n = e.i(843946), a = e.i(555145), o = e.i(957714), d = e.i(641099), c = e.i(918228), h = e.i(654656);
  e.i(828525);
  var x = e.i(315261), f = e.i(358280), j = e.i(408122), u = e.i(191788), g = e.i(157965), p = e.i(588319), m = e.i(418755), b = e.i(777876), y = e.i(686240), v = e.i(662072), C = e.i(135602), S = e.i(825165);
  e.i(477893);
  var k = e.i(249920), w = e.i(295651);
  e.i(841711);
  var O = e.i(744814), A = e.i(448906), _ = e.i(677409);
  let T = [{ id: "none", name: () => j.X._({ id: "EdQY6l" }) }, { id: "dashed", name: () => j.X._({ id: "NsYAid" }) }, { id: "solid", name: () => j.X._({ id: "5bi1la" }) }], W = [{ id: "", name: () => j.X._({ id: "EdQY6l" }) }, { id: "shadow", name: () => j.X._({ id: "0lx0_X" }) }, { id: "hardShadow", name: () => j.X._({ id: "S8eBcP" }) }, { id: "extruded", name: () => j.X._({ id: "s7ndfi" }) }, { id: "beveled", name: () => j.X._({ id: "2KH3F1" }) }, { id: "glow", name: () => j.X._({ id: "zkQNdT" }) }, { id: "sketch", name: () => j.X._({ id: "NjtJ0y" }) }, { id: "felt", name: () => j.X._({ id: "Id8RTs" }) }, { id: "brushed", name: () => j.X._({ id: "ArSkBY" }) }, { id: "marble", name: () => j.X._({ id: "HcmVVF" }) }, { id: "wood", name: () => j.X._({ id: "RMWjF1" }) }, { id: "moss", name: () => j.X._({ id: "oXmsEz" }) }, { id: "leather", name: () => j.X._({ id: "0dER6g" }) }], R = [{ id: "sm", label: "S", tooltip: () => j.X._({ id: "4Revpc" }) }, { id: "md", label: "M", tooltip: () => j.X._({ id: "agPptk" }) }, { id: "lg", label: "L", tooltip: () => j.X._({ id: "k7rCa_" }) }, { id: "xl", label: "XL", tooltip: () => j.X._({ id: "2LYO1h" }) }, { id: "2xl", label: "2XL", tooltip: () => j.X._({ id: "A1hhCs" }) }], I = [{ id: "body", name: () => j.X._({ id: "bGQplw" }) }, { id: "heading", name: () => j.X._({ id: "zgPjoD" }) }], z = ({ onClick: e2 }) => (0, i.jsx)(r.f, { variant: "link", size: "xs", ms: 2, fontWeight: "normal", onClick: e2, onMouseDown: (e3) => e3.preventDefault(), children: (0, i.jsx)(f.O, { id: "OfhWJH" }) }), X = "custom", E = [0, 1, 2, 3, 4], F = (0, u.memo)(() => {
    let e2 = (0, m.t)(), s2 = (0, m.g)(w.Gk);
    if (!s2) throw Error("Theme is undefined");
    let r2 = (0, k.f)(s2), a2 = s2.config.charts ?? {}, d2 = a2.roundness ?? r2.roundness, h2 = a2.font ?? "body", u2 = a2.gridlineStyle ?? "dashed", g2 = a2.borderStyle ?? "none", p2 = a2.textSize ?? S.J, O2 = a2.colorScheme ?? "default", A2 = s2.config.customCss, E2 = (0, C.u)(A2);
    return (0, i.jsxs)(c.f, { spacing: _.f, children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "qdbe70" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "t5ddcJ" }) }), null != a2.backgroundColor && (0, i.jsx)(z, { onClick: () => e2((0, w.RS)({ charts: { backgroundColor: void 0 } })) })] }), (0, i.jsx)(y.Q, { theme: s2, color: a2.backgroundColor, defaultColor: a2.backgroundColor, updateColor: (i2) => {
      e2((0, w.RS)({ charts: { backgroundColor: i2 } }));
    }, palette: "accent" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "NTr6j_" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "pjotGk" }) }), null != a2.colorScheme && (0, i.jsx)(z, { onClick: () => e2((0, w.RS)({ charts: { colorScheme: void 0 } })) })] }), (0, i.jsx)(K, { selectedScheme: O2, onSelect: (i2) => {
      e2((0, w.RS)({ charts: { colorScheme: "default" === i2 ? void 0 : i2 } }));
    } })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "ZcFF0C" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "a6aOvz" }) }), null != a2.roundness && (0, i.jsx)(z, { onClick: () => e2((0, w.RS)({ charts: { roundness: void 0 } })) })] }), (0, i.jsx)(l.f, { p: 0.5, children: Object.entries(v.r).map(([s3, r3]) => (0, i.jsx)(b.x, { label: "sm" === s3 ? () => j.X._({ id: "MnUrtL" }) : r3.name, type: "radius", isSelected: s3 === d2, sx: "sm" === s3 ? { borderRadius: "0" } : r3.previewSx, onClick: () => {
      e2((0, w.RS)({ charts: { roundness: s3 } }));
    } }, s3)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "R65zRF" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "a0Slci" }) })] }), (0, i.jsx)(l.f, { p: 0.5, isAttached: true, children: T.map((s3) => (0, i.jsx)(b.P, { tooltip: s3.name, label: s3.name(), isSelected: s3.id === u2, onClick: () => {
      e2((0, w.RS)({ charts: { gridlineStyle: s3.id } }));
    } }, s3.id)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "dKs9T0" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "dOKLkD" }) }), null != a2.gridlineColor && (0, i.jsx)(z, { onClick: () => e2((0, w.RS)({ charts: { gridlineColor: void 0 } })) })] }), (0, i.jsx)(y.Q, { theme: s2, color: a2.gridlineColor, defaultColor: a2.gridlineColor, updateColor: (i2) => {
      e2((0, w.RS)({ charts: { gridlineColor: i2 } }));
    }, palette: "accent" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "UwwL5w" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "v88rWp" }) })] }), (0, i.jsx)(l.f, { p: 0.5, isAttached: true, children: T.map((s3) => (0, i.jsx)(b.P, { tooltip: s3.name, label: s3.name(), isSelected: s3.id === g2, onClick: () => {
      e2((0, w.RS)({ charts: { borderStyle: s3.id } }));
    } }, s3.id)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "awKkB_" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "EENf8k" }) })] }), (0, i.jsxs)(o.f, { value: E2 ? X : a2.effect ?? "", onChange: (i2) => {
      if (i2.target.value === X) return;
      E2 && A2 && e2((0, w.qZ)({ customCss: (0, C.k)(A2) || void 0 }));
      let s3 = "" === i2.target.value ? void 0 : i2.target.value;
      e2((0, w.RS)({ charts: { effect: s3 } }));
    }, children: [E2 && (0, i.jsx)("option", { value: X, children: j.X._({ id: "8Tg_JR" }) }), W.map((e3) => (0, i.jsx)("option", { value: e3.id, children: e3.name() }, e3.id))] })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "7r6sCa" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "Thrd0i" }) })] }), (0, i.jsx)(l.f, { p: 0.5, isAttached: true, children: R.map((s3) => (0, i.jsx)(b.P, { tooltip: s3.tooltip, label: s3.label, isSelected: s3.id === p2, onClick: () => {
      e2((0, w.RS)({ charts: { textSize: s3.id } }));
    } }, s3.id)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "VuVl0K" }), (0, i.jsx)(x.f, { ms: 1.5, label: (0, i.jsx)(f.O, { id: "HqXad4" }) })] }), (0, i.jsx)(l.f, { p: 0.5, isAttached: true, children: I.map((s3) => (0, i.jsx)(b.P, { tooltip: s3.name, label: s3.name(), isSelected: s3.id === h2, onClick: () => {
      e2((0, w.RS)({ charts: { font: s3.id } }));
    } }, s3.id)) })] })] });
  });
  F.displayName = "ChartsSettings";
  let K = ({ selectedScheme: e2, onSelect: r2 }) => {
    let l2 = (0, m.g)(w.Gk), t2 = l2 ? (0, O.f)(l2) : [], n2 = t2[0] ? (0, A.f)(t2[0]) : "#000000", { schemaOptions: o2 } = (0, p.f)({ accentColor: n2, steps: 5 }), c2 = j.X._({ id: "ovBPCi" }), x2 = (0, u.useMemo)(() => {
      let e3 = (0, g.r)(o2, c2), i2 = (0, g.q)(e3, n2).filter(([e4]) => !["alternating", "spin", "complement", "complement2"].includes(e4)), s2 = /* @__PURE__ */ new Set(), r3 = [];
      for (let [e4, l3] of i2) {
        let i3 = E.map((e5) => l3.scale.get(e5) ?? "black").join(",");
        s2.has(i3) || (s2.add(i3), r3.push([e4, l3]));
      }
      return r3;
    }, [o2, c2, n2]), f2 = "monochrome" === e2 ? "default" : e2;
    return (0, i.jsx)(d.f, { columns: 2, spacing: 2, children: x2.map(([e3, { label: l3, scale: t3 }]) => (0, i.jsx)(s.f, { as: "button", p: 2, borderRadius: "md", borderWidth: "2px", borderColor: e3 === f2 ? "blue.500" : "gray.200", bg: e3 === f2 ? "blue.50" : "transparent", cursor: "pointer", title: l3(), onClick: () => r2(e3), children: (0, i.jsx)(h.f, { spacing: 2, align: "stretch", children: (0, i.jsx)(a.f, { spacing: 0, borderRadius: "sm", overflow: "hidden", height: 4, children: E.map((e4) => (0, i.jsx)(s.f, { bg: t3.get(e4) ?? "black", width: "100%", height: "100%" }, e4)) }) }) }, e3)) });
  };
  e.s(["f", 0, F]);
}, 15086, 697748, 708826, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(40317), r = e.i(531768), l = e.i(819197), t = e.i(996651), n = e.i(843946), a = e.i(676828), o = e.i(555145), d = e.i(918228), c = e.i(887527);
  e.i(828525);
  var h = e.i(315261);
  e.i(158417);
  var x = e.i(565720), f = e.i(358280), j = e.i(191788), u = e.i(103104), g = e.i(297194), p = e.i(418755), m = e.i(686240), b = e.i(904109), y = e.i(572383), v = e.i(295651), C = e.i(841711), S = e.i(744814), k = e.i(309002), w = e.i(899990), O = e.i(996206), A = e.i(448906), _ = e.i(997533), T = e.i(268813), W = e.i(64730), R = e.i(528069), I = e.i(158046), z = e.i(455684), X = e.i(338538), E = e.i(742967), F = e.i(677409), K = e.i(428683), N = e.i(654656), L = e.i(524473), B = e.i(541075), G = e.i(896620), M = e.i(304521);
  e.i(871968);
  var P = e.i(747820);
  let D = ({ label: e2, textColor: s2, cardColorSolid: r2, adjustmentRatio: l2, aaThreshold: t2, aaaThreshold: n2, shouldAdjustReadability: a2, isButtonBackground: d2 }) => {
    let { tileBg: h2, tileText: x2, contrastRatio: u2, passesAA: g2, passesAAA: p2 } = (0, j.useMemo)(() => {
      let e3 = a2 ? (0, R.f)(s2, r2, l2) : s2, i2 = (0, A.f)(e3);
      if (d2) {
        let e4 = (0, P.f)(i2) ? "#FFFFFF" : "#000000", s3 = M.default.readability(e4, i2);
        return { tileBg: i2, tileText: e4, contrastRatio: s3, passesAA: s3 >= t2, passesAAA: s3 >= n2 };
      }
      let o2 = M.default.readability(i2, r2);
      return { tileBg: r2, tileText: i2, contrastRatio: o2, passesAA: o2 >= t2, passesAAA: o2 >= n2 };
    }, [s2, r2, l2, t2, n2, a2, d2]), m2 = u2.toFixed(2), b2 = (0, i.jsxs)(N.f, { spacing: 1, align: "start", fontSize: "xs", maxW: "220px", children: [(0, i.jsx)(c.f, { fontWeight: "semibold", fontSize: "sm", children: e2 }), (0, i.jsx)(c.f, { children: (0, i.jsx)(f.O, { id: "lzUb3r", values: { fullRatio: m2 }, components: { 0: (0, i.jsx)(c.f, { as: "span", fontWeight: "semibold", color: g2 ? "green.200" : "red.200" }) } }) }), (0, i.jsx)(N.f, { spacing: 0.5, align: "start", children: [{ level: "AA", threshold: t2, passes: g2 }, { level: "AAA", threshold: n2, passes: p2 }].map(({ level: e3, threshold: s3, passes: r3 }) => (0, i.jsxs)(o.f, { spacing: 1.5, align: "start", children: [(0, i.jsx)(K.f, { color: r3 ? "green.300" : "red.300", mt: "1px", children: (0, i.jsx)(B.f, { icon: r3 ? L.Ld : L.gP }) }), (0, i.jsxs)(c.f, { children: [r3 ? (0, i.jsx)(f.O, { id: "BRwTwT" }) : (0, i.jsx)(f.O, { id: "_6xp5O" }), " ", e3, " ", (0, i.jsx)(f.O, { id: "74HQxY", values: { threshold: s3 } })] })] }, e3)) })] });
    return (0, i.jsx)(G.f, { placement: "top", shouldWrapChildren: true, label: b2, children: (0, i.jsxs)(o.f, { spacing: "1", flexShrink: 0, cursor: "default", children: [(0, i.jsx)(K.f, { h: "5", w: "5", bg: h2, color: x2, borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "11px", lineHeight: "1", border: "1px solid", borderColor: "blackAlpha.200", flexShrink: 0, children: "Aa" }), (0, i.jsx)(K.f, { color: g2 ? "green.500" : "red.500", fontSize: "xs", lineHeight: "1", children: (0, i.jsx)(B.f, { icon: p2 ? L.m$ : g2 ? L.Ld : L.gP, fixedWidth: true }) })] }) });
  }, U = (e2) => {
    let i2 = e2.toUpperCase();
    return 9 === i2.length && i2.startsWith("#") ? i2.slice(0, 7) : i2;
  }, H = ({ originalColor: e2, adjustedColor: s2 }) => {
    let r2 = (0, i.jsxs)(N.f, { spacing: 2, align: "start", fontSize: "xs", maxW: "220px", children: [(0, i.jsxs)(o.f, { spacing: 4, children: [(0, i.jsxs)(N.f, { spacing: 0.5, align: "start", children: [(0, i.jsx)(c.f, { fontWeight: "semibold", color: "gray.300", children: (0, i.jsx)(f.O, { id: "HxF6Fk" }) }), (0, i.jsxs)(o.f, { spacing: 1.5, children: [(0, i.jsx)(V, { color: e2 }), (0, i.jsx)(c.f, { fontFamily: "monospace", children: U(e2) })] })] }), (0, i.jsxs)(N.f, { spacing: 0.5, align: "start", children: [(0, i.jsx)(c.f, { fontWeight: "semibold", color: "gray.300", children: (0, i.jsx)(f.O, { id: "3ijl13" }) }), (0, i.jsxs)(o.f, { spacing: 1.5, children: [(0, i.jsx)(V, { color: s2 }), (0, i.jsx)(c.f, { fontFamily: "monospace", children: U(s2) })] })] })] }), (0, i.jsx)(c.f, { color: "gray.300", lineHeight: "short", children: (0, i.jsx)(f.O, { id: "NQS1EV" }) })] });
    return (0, i.jsx)(G.f, { placement: "top", shouldWrapChildren: true, label: r2, children: (0, i.jsx)(c.f, { as: "span", color: "purple.600", cursor: "help", fontSize: "sm", children: (0, i.jsx)(B.f, { icon: L.ig }) }) });
  }, V = ({ color: e2 }) => (0, i.jsx)(K.f, { h: "5", w: "5", bg: e2, borderRadius: "sm", border: "1px solid", borderColor: "blackAlpha.200", flexShrink: 0 });
  e.s(["C", 0, H, "u", 0, D], 697748);
  let Q = () => {
    let e2 = (0, p.g)(v.Gk), s2 = (0, p.t)();
    if (!e2) throw Error("Theme is undefined");
    let r2 = (0, k.f)(e2);
    return (0, i.jsx)(m.Q, { dataTestId: "custom-theme-body-color-picker", theme: e2, color: r2 || void 0, defaultColor: r2, updateColor: (e3) => {
      s2((0, v.wU)({ color: e3 }));
    }, palette: "accent", alwaysShowReset: true });
  }, J = () => {
    let e2 = (0, p.g)(v.Gk), s2 = (0, p.t)();
    if (!e2) throw Error("Theme is undefined");
    let r2 = (0, _.f)(e2), l2 = { type: "solid", color: (0, W.f)(e2) ? C.h : C.t };
    return (0, i.jsx)(m.i, { dataTestId: "custom-theme-heading-color-picker", theme: e2, color: r2 || void 0, defaultColor: l2, updateColor: (e3) => {
      s2((0, v.bl)({ color: e3 }));
    }, palette: "accent", alwaysShowReset: true });
  }, Z = (e2, i2) => {
    let s2 = e2.config.roleStyles?.[i2];
    return "string" == typeof s2?.color ? { type: "solid", color: s2.color } : s2?.color;
  }, Y = (e2, i2) => {
    let s2 = { type: "solid", color: (0, A.f)((0, S.f)(e2)[0]) };
    return "eyebrow" === i2 || "label" === i2 ? s2 : "subheading" === i2 || "display" === i2 ? { type: "solid", color: (0, A.f)((0, _.f)(e2)) } : (0, k.f)(e2) ?? s2;
  }, q = (e2, i2) => Z(e2, i2) ?? Y(e2, i2), $ = ({ roleKey: e2 }) => {
    let s2 = (0, p.g)(v.Gk), r2 = (0, p.t)();
    if (!s2) throw Error("Theme is undefined");
    let l2 = Z(s2, e2), t2 = Y(s2, e2);
    return (0, i.jsx)(m.Q, { dataTestId: `custom-theme-${e2}-color-picker`, theme: s2, color: l2, defaultColor: t2, updateColor: (i2) => {
      r2((0, v.Zi)({ role: e2, style: { color: i2 } }));
    }, palette: "accent", alwaysShowReset: true });
  };
  e.s(["q", 0, Q, "N", 0, J, "x", 0, $, "z", 0, q], 708826);
  let ee = C.z, ei = C.B, es = y.A, er = C.z, el = (0, j.memo)(({ section: e2 } = {}) => {
    let y2 = (0, p.t)(), C2 = (0, p.g)(v.Gk), K2 = "builder" === (0, p.g)(v.O_), N2 = (0, b.f)(), L2 = (0, j.useCallback)((e3) => {
      e3?.type === X.v.IMAGE && e3.image?.uploadStatus === g.f.Uploading ? y2((0, v.mw)({ background: e3 })) : e3?.type === X.v.IMAGE && e3.image?.uploadStatus === g.f.Error ? y2((0, v.gU)()) : y2((0, v.fY)({ background: e3 }));
    }, [y2]), B2 = { size: "sm" };
    if (!C2) throw Error("Theme is undefined");
    let [G2, ...M2] = (0, S.f)(C2), P2 = (0, O.f)(C2), U2 = (0, I.x)(C2), V2 = (0, W.f)(C2), Z2 = (0, A.f)(P2), Y2 = (0, _.f)(C2), el2 = (0, k.f)(C2), et = (0, T.f)(C2), en = (0, w.f)(C2), ea = !C2.config?.disableReadabilityAdjustment, eo = q(C2, "subheading"), ed = q(C2, "eyebrow"), ec = q(C2, "caption"), eh = q(C2, "label"), ex = (0, j.useMemo)(() => {
      let e3 = (e4, i2) => ({ originalSolid: (0, A.f)(e4), adjustedSolid: (0, A.f)((0, R.f)(e4, Z2, i2)) });
      return { heading: e3(Y2, es), subheading: e3(eo, es), body: e3(el2, ee), eyebrow: e3(ed, ee), caption: e3(ec, ee), label: e3(eh, ee), link: e3(et, es), button: e3(en, es) };
    }, [Z2, Y2, eo, el2, ed, ec, eh, et, en]), ef = (e3) => ea && e3.originalSolid !== e3.adjustedSolid;
    return (0, i.jsxs)(d.f, { spacing: F.f, children: [(!e2 || "palette" === e2) && (0, i.jsxs)(d.f, { spacing: "3", children: [!e2 && (0, i.jsxs)(a.f, { ...B2, children: [(0, i.jsx)(f.O, { id: "DNUgpN" }), " ", (0, i.jsx)(h.f, { label: (0, i.jsx)(f.O, { id: "-GFtYe" }) })] }), C2.config.canvasPalette && (0, x.f)(C2.config) ? (0, i.jsx)(E.b, { theme: C2, palette: C2.config.canvasPalette }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "Udsgl4" }), " ", (0, i.jsx)(h.f, { label: (0, i.jsx)(f.O, { id: "08bJ1u" }) })] }), (0, i.jsx)(m.O, { dataTestId: "custom-theme-primary-color-picker", theme: C2, color: G2, updateColor: (e3) => {
      K2 ? y2((0, v.F7)({ color: e3 })) : y2((0, v.sE)({ color: e3 }));
    }, palette: "none" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(f.O, { id: "k7VWXk" }), " ", (0, i.jsx)(h.f, { label: (0, i.jsx)(f.O, { id: "fa1Umx" }) })] }), (0, i.jsx)(m.u, { theme: C2, colors: M2, updateColors: (e3) => {
      y2((0, v.at)({ colors: e3 }));
    }, minColors: 0, maxColors: 8, palette: "none" })] })] })] }), (!e2 || "text" === e2) && (0, i.jsxs)(d.f, { spacing: "3", children: [!e2 && (0, i.jsx)(a.f, { ...B2, children: (0, i.jsx)(f.O, { id: "xeiujy" }) }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "v9mrgh" }), " ", ef(ex.heading) && (0, i.jsx)(H, { originalColor: ex.heading.originalSolid, adjustedColor: ex.heading.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "v9mrgh" }), textColor: Y2, cardColorSolid: Z2, adjustmentRatio: es, aaThreshold: es, aaaThreshold: er, shouldAdjustReadability: ea })] }), (0, i.jsx)(J, {})] }), N2 && (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "AWJv20" }), " ", ef(ex.subheading) && (0, i.jsx)(H, { originalColor: ex.subheading.originalSolid, adjustedColor: ex.subheading.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "AWJv20" }), textColor: eo, cardColorSolid: Z2, adjustmentRatio: es, aaThreshold: es, aaaThreshold: er, shouldAdjustReadability: ea })] }), (0, i.jsx)($, { roleKey: "subheading" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "jx8uni" }), " ", ef(ex.body) && (0, i.jsx)(H, { originalColor: ex.body.originalSolid, adjustedColor: ex.body.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "jx8uni" }), textColor: el2, cardColorSolid: Z2, adjustmentRatio: ee, aaThreshold: ee, aaaThreshold: ei, shouldAdjustReadability: ea })] }), (0, i.jsx)(Q, {})] }), N2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "kWetyh" }), " ", ef(ex.eyebrow) && (0, i.jsx)(H, { originalColor: ex.eyebrow.originalSolid, adjustedColor: ex.eyebrow.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "kWetyh" }), textColor: ed, cardColorSolid: Z2, adjustmentRatio: ee, aaThreshold: ee, aaaThreshold: ei, shouldAdjustReadability: ea })] }), (0, i.jsx)($, { roleKey: "eyebrow" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "9C2qBZ" }), " ", ef(ex.caption) && (0, i.jsx)(H, { originalColor: ex.caption.originalSolid, adjustedColor: ex.caption.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "9C2qBZ" }), textColor: ec, cardColorSolid: Z2, adjustmentRatio: ee, aaThreshold: ee, aaaThreshold: ei, shouldAdjustReadability: ea })] }), (0, i.jsx)($, { roleKey: "caption" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "B3uB2i" }), " ", ef(ex.label) && (0, i.jsx)(H, { originalColor: ex.label.originalSolid, adjustedColor: ex.label.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "B3uB2i" }), textColor: eh, cardColorSolid: Z2, adjustmentRatio: ee, aaThreshold: ee, aaaThreshold: ei, shouldAdjustReadability: ea })] }), (0, i.jsx)($, { roleKey: "label" })] })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 2, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "QfrKvi" }), " ", ef(ex.link) && (0, i.jsx)(H, { originalColor: ex.link.originalSolid, adjustedColor: ex.link.adjustedSolid })] }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "QfrKvi" }), textColor: et, cardColorSolid: Z2, adjustmentRatio: es, aaThreshold: es, aaaThreshold: er, shouldAdjustReadability: ea })] }), (0, i.jsx)(m.Q, { theme: C2, color: C2.config.linkColor, defaultColor: et, updateColor: (e3) => {
      y2((0, v.BO)({ color: e3 }));
    }, palette: "accent", alwaysShowReset: true })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(o.f, { justify: "space-between", align: "center", mb: 1, children: [(0, i.jsxs)(n.f, { mb: 0, children: [(0, i.jsx)(f.O, { id: "Ptp9MF" }), " ", ef(ex.button) && (0, i.jsx)(H, { originalColor: ex.button.originalSolid, adjustedColor: ex.button.adjustedSolid })] }), (0, i.jsxs)(o.f, { spacing: 3, children: [(0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "tULNBl" }), textColor: en, cardColorSolid: Z2, adjustmentRatio: es, aaThreshold: es, aaaThreshold: er, shouldAdjustReadability: ea, isButtonBackground: true }), (0, i.jsx)(D, { label: (0, i.jsx)(f.O, { id: "e-qM7q" }), textColor: en, cardColorSolid: Z2, adjustmentRatio: es, aaThreshold: es, aaaThreshold: er, shouldAdjustReadability: ea })] })] }), (0, i.jsx)(m.i, { theme: C2, color: C2.config.buttonColor, defaultColor: en, updateColor: (e3) => {
      y2((0, v.bB)({ color: e3 }));
    }, palette: "accent", alwaysShowReset: true })] })] }), (!e2 || "accessibility" === e2) && (0, i.jsxs)(d.f, { spacing: "3", children: [!e2 && (0, i.jsx)(a.f, { ...B2, children: (0, i.jsx)(f.O, { id: "AnNF5e" }) }), (0, i.jsx)(t.K, { children: (0, i.jsx)(s.f, { colorScheme: "purple", children: (0, i.jsx)(l.f, { isChecked: !C2.config?.disableReadabilityAdjustment, onChange: () => y2((0, v.kw)()), children: (0, i.jsxs)(c.f, { fontSize: "sm", children: [(0, i.jsx)(f.O, { id: "KmUJ3J" }), " ", (0, i.jsx)(h.f, { label: (0, i.jsx)(f.O, { id: "J9NJr0", values: { GAMMA_PROPER_NOUN: u.Wk } }) })] }) }) }) })] }), (!e2 || "background" === e2) && (0, i.jsxs)(d.f, { spacing: "3", children: [!e2 && (0, i.jsx)(a.f, { ...B2, children: (0, i.jsx)(f.O, { id: "GtJbUa" }) }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(f.O, { id: "MLZyiY" }) }), (0, i.jsx)(m.O, { dataTestId: "custom-theme-card-color-picker", theme: C2, color: P2, updateColor: (e3) => {
      y2((0, v.YC)({ color: e3 }));
    }, palette: "accent" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(f.O, { id: "8rfGAV" }) }), (0, i.jsx)(z.f, { setBackground: L2, background: U2, defaultMessage: (0, i.jsxs)(s.f, { fontSize: "xs", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(c.f, { children: (0, i.jsx)(f.O, { id: "j-PsQe" }) })] }), isDark: V2, contextualTheme: C2 })] })] })] });
  });
  el.displayName = "CustomColorSettings", e.s(["f", 0, el], 15086);
}, 895547, 273236, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(918228), r = e.i(408122), l = e.i(191788), t = e.i(560787);
  let n = ({ value: e2, onChange: s2, label: l2, helperText: n2, height: a2 = "300px" }) => (0, i.jsx)(t.f, { label: l2 ?? r.X._({ id: "9-vGLh" }), helperText: n2 ?? r.X._({ id: "mTb949" }), initialValue: e2, updateValue: s2, language: "css", height: a2 });
  e.s(["f", 0, n], 273236);
  var a = e.i(418755), o = e.i(295651), d = e.i(677409);
  let c = (0, l.memo)(() => {
    let e2 = (0, a.t)(), l2 = (0, a.g)(o.Gk);
    if (!l2) throw Error("Theme is undefined");
    return (0, i.jsx)(s.f, { spacing: d.f, children: (0, i.jsx)(n, { value: l2.config?.customCss ?? "", onChange: (i2) => e2((0, o.qZ)({ customCss: i2 })), label: r.X._({ id: "JbCkA2" }), helperText: r.X._({ id: "Hu60zp" }), height: "480px" }) });
  });
  c.displayName = "CustomCssSettings", e.s(["f", 0, c], 895547);
}, 456470, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(969641), r = e.i(335799), l = e.i(613616), t = e.i(996651), n = e.i(843946), a = e.i(555145), o = e.i(918228), d = e.i(865786), c = e.i(878726), h = e.i(260241), x = e.i(480801), f = e.i(595995), j = e.i(892194), u = e.i(550530), g = e.i(575084), p = e.i(541075);
  e.i(828525);
  var m = e.i(315261);
  e.i(158417);
  var b = e.i(786459), y = e.i(358280), v = e.i(408122), C = e.i(191788), S = e.i(418755), k = e.i(368741), w = e.i(580139), O = e.i(777876), A = e.i(686240), _ = e.i(662072), T = e.i(904109), W = e.i(956638);
  e.i(477893);
  var R = e.i(249920), I = e.i(295651);
  e.i(841711);
  var z = e.i(899990), X = e.i(268813), E = e.i(551880), F = e.i(737712);
  let K = () => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk);
    if (!s2) throw Error("Theme is undefined");
    let r2 = (0, R.f)(s2), l2 = "hard" === r2.cardShadow;
    if (!("none" !== r2.cardBorder || l2)) return null;
    let a2 = (0, F.f)(s2), { config: o2 } = s2;
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: l2 ? (0, i.jsx)(y.O, { id: "CbziDl" }) : (0, i.jsx)(y.O, { id: "o_S4BG" }) }), (0, i.jsx)(A.Q, { theme: s2, color: o2.cardBorderColor, defaultColor: a2, updateColor: (i2) => {
      e2((0, I.N8)({ color: i2 }));
    }, palette: "accent" })] });
  };
  var N = e.i(7820), L = e.i(996206);
  let B = { header: "below", footer: "above" }, G = ({ region: e2 }) => {
    let s2 = (0, S.t)(), r2 = (0, S.g)(I.Gk);
    if (!r2) throw Error("Theme is undefined");
    let l2 = r2.config.cardMargins?.[e2], a2 = l2?.divider ?? "none";
    return (0, i.jsxs)(o.f, { spacing: 3, children: [(0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: "header" === e2 ? (0, i.jsx)(y.O, { id: "2HBWGY" }) : (0, i.jsx)(y.O, { id: "ztmuPO" }) }), (0, i.jsx)(A.i, { theme: r2, color: l2?.fill, defaultColor: (0, L.f)(r2), updateColor: (i2) => {
      s2((0, I.zR)({ region: e2, fill: i2 }));
    }, palette: "theme" })] }), (0, i.jsxs)(t.K, { display: "flex", alignItems: "center", justifyContent: "space-between", children: [(0, i.jsx)(n.f, { mb: 0, children: "header" === e2 ? (0, i.jsx)(y.O, { id: "Az0IAS" }) : (0, i.jsx)(y.O, { id: "XAHmUc" }) }), (0, i.jsx)(N.f, { isChecked: "none" !== a2, onChange: (i2) => {
      s2((0, I.KQ)({ region: e2, divider: i2.target.checked ? B[e2] : "none" }));
    } })] })] });
  };
  G.displayName = "CardMarginRegionFormControl";
  var M = e.i(819197), P = e.i(957714);
  let D = [{ value: "number", label: () => v.X._({ id: "WvwJBN" }) }, { value: "numberOfTotal", label: () => v.X._({ id: "hPBHf6" }) }], U = () => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk);
    if (!s2) throw Error("Theme is undefined");
    let r2 = s2.config.cardMargins?.pageNumberFormat ?? "number", l2 = s2.config.cardMargins?.pageNumberPadded ?? false;
    return (0, i.jsxs)(o.f, { spacing: 3, children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "PQXGPL" }), (0, i.jsx)(m.f, { ms: 1.5, label: (0, i.jsx)(y.O, { id: "gelT2I" }) })] }), (0, i.jsx)(P.f, { size: "sm", value: r2, onChange: (i2) => {
      e2((0, I.Vp)({ pageNumberFormat: i2.target.value }));
    }, children: D.map((e3) => (0, i.jsx)("option", { value: e3.value, children: e3.label() }, e3.value)) })] }), (0, i.jsx)(t.K, { children: (0, i.jsx)(M.f, { isChecked: l2, onChange: (i2) => {
      e2((0, I.YX)({ pageNumberPadded: i2.target.checked }));
    }, children: (0, i.jsx)(y.O, { id: "E0zuFz" }) }) })] });
  };
  U.displayName = "CardPageNumberFormatFormControl";
  var H = e.i(677409), V = e.i(53158), Q = e.i(292750), J = e.i(189225), Z = e.i(887527), Y = e.i(654656), q = e.i(448906), $ = e.i(720044), ee = e.i(416584);
  let ei = () => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk), r2 = (0, j.W)("gray.600", "gray.400");
    if (!s2) throw Error("Theme is undefined");
    let l2 = (0, ee.f)(s2), d2 = (0, R.f)(s2);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "QMdgje" }) }), (0, i.jsxs)(Y.f, { spacing: 2, align: "start", children: [";", (0, i.jsx)(J.x, { children: (0, i.jsx)(o.f, { children: Object.entries(_.v).map(([r3, l3]) => {
      let t2 = (0, $.f)(s2, r3);
      return (0, i.jsx)(Q.f, { isChecked: r3 === d2.shapeColorScheme, onChange: () => {
        e2((0, I.of)({ shapeColorScheme: r3 }));
      }, children: (0, i.jsxs)(a.f, { children: ["custom" !== r3 && (0, i.jsx)(V.f, { size: "5", bg: (0, q.f)(t2) }), (0, i.jsx)(Z.f, { fontSize: "sm", children: l3.name() })] }) }, r3);
    }) }) }), "custom" === d2.shapeColorScheme && (0, i.jsxs)(o.f, { w: "100%", children: [(0, i.jsx)(Z.f, { fontSize: "sm", color: r2, children: (0, i.jsx)(y.O, { id: "U-j5it" }) }), (0, i.jsx)(A.u, { theme: s2, colors: l2, updateColors: (i2) => {
      e2((0, I.x3)({ colors: i2 }));
    }, minColors: 1, maxColors: 10, solidOnly: true, palette: "accent" })] })] })] });
  }, es = (0, C.memo)(() => {
    let e2 = [{ label: () => v.X._({ id: "Wn7BNn" }), Component: (0, i.jsx)(el, {}) }, { label: () => v.X._({ id: "Uw3jqG" }), Component: (0, i.jsx)(et, {}) }, { label: () => v.X._({ id: "0ZDH3e" }), Component: (0, i.jsx)(ed, {}) }];
    return (0, i.jsxs)(f.i, { variant: "soft-rounded", isFitted: true, size: "sm", children: [(0, i.jsx)(c.f, { children: e2.map((e3, s2) => (0, i.jsx)(d.f, { "data-testid": `theme-config-tab-${s2}`, children: e3.label() }, s2)) }), (0, i.jsx)(x.f, { children: e2.map((e3, s2) => (0, i.jsx)(h.f, { px: "0", "data-testid": `theme-config-tab-panel-${s2}`, children: (0, i.jsx)(o.f, { spacing: 4, children: e3.Component }) }, s2)) })] });
  });
  es.displayName = "DesignSettings";
  let er = ({ roundness: e2 }) => {
    let s2 = (0, S.t)(), l2 = (0, T.f)();
    return (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "aBxw8F" }), (0, i.jsx)(m.f, { ms: 1.5, label: l2 ? (0, i.jsx)(y.O, { id: "s5pZjr" }) : (0, i.jsx)(y.O, { id: "-i_GOL" }) })] }), (0, i.jsx)(r.f, { p: 0.5, children: Object.entries(_.r).map(([r2, l3]) => (0, i.jsx)(O.x, { label: l3.name, type: "radius", isSelected: r2 === e2, sx: l3.previewSx, onClick: () => {
      s2((0, I.NV)({ roundness: r2 }));
    } }, r2)) })] });
  }, el = (0, C.memo)(() => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk), d2 = (0, j.W)("white", "elevation.2"), c2 = (0, j.W)("gray.200", "gray.600"), h2 = (0, j.W)("gray.500", "gray.400"), x2 = (0, T.f)(), f2 = (0, S.g)(E.VA);
    if (!s2) throw Error("Theme is undefined");
    let u2 = (0, R.f)(s2);
    return (0, i.jsxs)(o.f, { spacing: H.f, children: [!x2 && (0, i.jsx)(er, { roundness: u2.roundness }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "0lx0_X" }), (0, i.jsx)(m.f, { ms: 1.5, label: (0, i.jsx)(y.O, { id: "mcz-CL" }) })] }), (0, i.jsx)(r.f, { p: 0.5, children: Object.entries(_.W).map(([s3, r2]) => r2.deprecated && s3 !== u2.cardShadow ? null : (0, i.jsx)(O.x, { label: r2.name, type: "shadow", isSelected: s3 === u2.cardShadow || !u2.cardShadow && "default" === s3, sx: r2.previewSx, onClick: () => {
      e2((0, I.RR)({ cardShadow: s3 }));
    } }, s3)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "dCIGNG" }) }), (0, i.jsx)(r.f, { p: 0.5, isAttached: true, children: Object.entries(_.L).map(([s3, r2]) => (0, i.jsx)(O.P, { tooltip: r2.name, isSelected: s3 === u2.cardBorder, label: r2.icon, onClick: () => {
      e2((0, I.LO)({ cardBorder: s3 }));
    } }, s3)) })] }), (0, i.jsx)(K, {}), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "fdjq4c" }), (0, i.jsx)(m.f, { ms: 1.5, label: (0, i.jsx)(y.O, { id: "NLC_5s" }) })] }), (0, i.jsx)(w.f, { cardPadding: (0, b.f)(u2.cardPadding) ? u2.cardPadding : void 0, setCardPadding: (i2) => {
      e2((0, I.yi)({ cardPadding: i2 }));
    } })] }), x2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "GgLVpZ" }), (0, i.jsx)(m.f, { ms: 1.5, label: (0, i.jsx)(y.O, { id: "lfhoud" }) })] }), (0, i.jsx)(k.f, { cardFrame: u2.cardFrame, setCardFrame: (i2) => {
      e2((0, I.hP)({ cardFrame: i2 }));
    } })] }), (0, i.jsx)(G, { region: "header" }), (0, i.jsx)(G, { region: "footer" }), (0, i.jsx)(U, {})] }), (!f2 || "default" !== u2.cardTransparency) && (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "OXOTHU" }) }), (0, i.jsx)(r.f, { p: 0.5, children: Object.entries(_.A).map(([s3, r2]) => (0, i.jsx)(O.R, { label: r2.name, type: "card", isSelected: s3 === u2.cardTransparency, sx: r2.previewSx, onClick: () => {
      e2((0, I.G_)({ cardTransparency: s3 }));
    } }, s3)) })] }), !f2 && (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "ae2ouI" }) }), (0, i.jsx)(r.f, { p: 0.5, flexWrap: "wrap", isAttached: true, gap: 2, children: Object.entries(W.T).map(([s3, r2]) => (0, i.jsx)(O.R, { label: r2.name, type: "layout-cut", isSelected: s3 === u2.accentCut, onClick: () => {
      e2((0, I.tx)({ accentCut: s3 }));
    }, children: (0, i.jsxs)(a.f, { h: "100%", w: "100%", spacing: "0", bg: d2, children: [(0, i.jsx)(l.f, { flex: "2", h: "100%" }), (0, i.jsx)(l.f, { flex: "1", h: "100%", bg: c2, color: h2, alignItems: "center", justifyContent: "end", sx: r2.maskStyles.right, p: 2, children: (0, i.jsx)(p.f, { icon: g.t$ }) })] }) }, s3)) })] })] });
  });
  el.displayName = "CardsTab";
  let et = (0, C.memo)(() => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk), l2 = (0, j.W)("gray.200", "gray.600"), a2 = (0, j.W)("gray.50", "elevation.1"), d2 = (0, T.f)();
    if (!s2) throw Error("Theme is undefined");
    let c2 = (0, R.f)(s2);
    return (0, i.jsxs)(o.f, { spacing: H.f, children: [d2 && (0, i.jsx)(er, { roundness: c2.roundness }), (0, i.jsx)(ei, {}), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "xQJpEa" }) }), (0, i.jsx)(r.f, { p: 0.5, isAttached: true, children: Object.entries(_.e).map(([s3, r2]) => (0, i.jsx)(O.P, { tooltip: r2.name, isSelected: s3 === c2.shapeFill, label: r2.icon, onClick: () => {
      e2((0, I.l0)({ shapeFill: s3 })), "none" === s3 && "none" === c2.shapeBorder && e2((0, I.Rs)({ shapeBorder: "md" }));
    } }, s3)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: "Block border" }), (0, i.jsx)(r.f, { isAttached: true, children: Object.entries(_.L).map(([s3, r2]) => (0, i.jsx)(O.P, { tooltip: r2.name, isSelected: s3 === c2.shapeBorder, label: r2.icon, onClick: () => {
      e2((0, I.Rs)({ shapeBorder: s3 }));
    } }, s3)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: "Block shadow" }), (0, i.jsx)(r.f, { as: u.b, children: Object.entries(_.U).map(([s3, r2]) => r2.deprecated && s3 !== c2.shapeShadow ? null : (0, i.jsx)(O.x, { type: "block-shadow", label: r2.name, isSelected: s3 === c2.shapeShadow, sx: { border: "1px solid", borderColor: l2, backgroundColor: a2, ...r2.previewSx }, onClick: () => {
      e2((0, I.we)({ shapeShadow: s3 }));
    } }, s3)) })] }), d2 && (0, i.jsx)(eo, {})] });
  });
  et.displayName = "BlocksTab";
  let en = [{ id: "sm", label: "S", tooltip: () => v.X._({ id: "RGjFMI" }) }, { id: "md", label: "M", tooltip: () => v.X._({ id: "xfqlmg" }) }, { id: "lg", label: "L", tooltip: () => v.X._({ id: "JwqAmu" }) }], ea = ({ onClick: e2 }) => (0, i.jsx)(s.f, { variant: "link", size: "xs", ms: 2, fontWeight: "normal", onClick: e2, onMouseDown: (e3) => e3.preventDefault(), children: (0, i.jsx)(y.O, { id: "OfhWJH" }) }), eo = (0, C.memo)(() => {
    let e2 = (0, S.t)(), s2 = (0, S.g)(I.Gk);
    if (!s2) throw Error("Theme is undefined");
    let { dividerColor: l2, dividerThickness: a2 } = s2.config;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "wgDCmv" }), (0, i.jsx)(m.f, { ms: 1.5, label: (0, i.jsx)(y.O, { id: "Sp6_nk" }) }), null != l2 && (0, i.jsx)(ea, { onClick: () => e2((0, I.FU)({ color: void 0 })) })] }), (0, i.jsx)(A.Q, { theme: s2, color: l2, defaultColor: l2, updateColor: (i2) => {
      e2((0, I.FU)({ color: i2 }));
    }, palette: "accent" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: (0, i.jsx)(y.O, { id: "ppyflE" }) }), (0, i.jsx)(r.f, { p: 0.5, isAttached: true, children: en.map((s3) => (0, i.jsx)(O.P, { tooltip: s3.tooltip, label: s3.label, isSelected: s3.id === (a2 ?? "sm"), onClick: () => {
      e2((0, I.U1)({ thickness: s3.id }));
    } }, s3.id)) })] })] });
  });
  eo.displayName = "DividerSettingsSection";
  let ed = (0, C.memo)(() => {
    let e2 = (0, S.g)(I.Gk), s2 = (0, S.t)();
    if (!e2) throw Error("Theme is undefined");
    let l2 = (0, R.f)(e2), { config: a2 } = e2, d2 = (0, X.f)(e2), c2 = (0, z.f)(e2);
    return (0, i.jsxs)(o.f, { spacing: H.f, children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "Ptp9MF" }), " ", (0, i.jsx)(m.f, { label: (0, i.jsx)(y.O, { id: "W3CvLD" }) })] }), (0, i.jsx)(A.i, { theme: e2, color: a2.buttonColor, defaultColor: c2, updateColor: (e3) => {
      s2((0, I.bB)({ color: e3 }));
    }, palette: "accent" })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(n.f, { children: "Button shape" }), (0, i.jsx)(r.f, { as: u.b, children: Object.entries(_.i).map(([e3, r2]) => (0, i.jsx)(O.R, { type: "button", label: r2.name, isSelected: e3 === l2.buttonRoundness, sx: r2.previewSx, onClick: () => {
      s2((0, I.J_)({ roundness: e3 }));
    } }, e3)) })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(y.O, { id: "QfrKvi" }), " ", (0, i.jsx)(m.f, { label: (0, i.jsx)(y.O, { id: "W3CvLD" }) })] }), (0, i.jsx)(A.Q, { theme: e2, color: a2.linkColor, defaultColor: d2, updateColor: (e3) => {
      s2((0, I.BO)({ color: e3 }));
    }, palette: "accent" })] })] });
  });
  ed.displayName = "ButtonsLinksTab", e.s(["f", 0, es], 456470);
}, 603701, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), l = e.i(996651), t = e.i(579650), n = e.i(555145), a = e.i(918228), o = e.i(620020), d = e.i(358280), c = e.i(191788), h = e.i(27268), x = e.i(418755), f = e.i(295651), j = e.i(143972), u = e.i(677409);
  let g = (0, c.memo)(() => {
    let g2 = (0, x.t)(), p = (0, x.g)(f.Gk), m = (0, o.f)(), [b, y] = (0, c.useState)(""), [v, C] = (0, c.useState)(null), [S, k] = (0, c.useState)(false), w = (0, c.useRef)(false), [O, A] = (0, c.useState)();
    (0, c.useEffect)(() => {
      e.A(72009).then((e2) => {
        A(e2.json());
      });
    }, []), (0, c.useEffect)(() => {
      if (p) {
        if (w.current) {
          w.current = false;
          return;
        }
        y((0, j.a)(p)), k(false), C(null);
      }
    }, [p]);
    let _ = (0, c.useCallback)((e2) => {
      y(e2), k(true), C(null);
    }, []), T = (0, c.useCallback)(() => {
      try {
        let e2 = (0, j.Z)(b);
        w.current = true, g2((0, f.Tu)({ theme: e2, preserveId: true })), k(false), C(null), m({ title: "Theme updated", description: "The theme has been updated from JSON", status: "success", duration: 3e3 });
      } catch (e2) {
        C(e2 instanceof Error ? e2.message : "Invalid JSON");
      }
    }, [b, g2, m]), W = (0, c.useCallback)(() => {
      p && (y((0, j.a)(p)), k(false), C(null));
    }, [p]), R = (0, c.useCallback)(async () => {
      try {
        await navigator.clipboard.writeText(b), m({ title: "Copied to clipboard", status: "success", duration: 2e3 });
      } catch {
        m({ title: "Failed to copy", status: "error", duration: 2e3 });
      }
    }, [b, m]);
    return p ? (0, i.jsxs)(a.f, { spacing: u.f, children: [(0, i.jsxs)(l.K, { isInvalid: !!v, children: [v && (0, i.jsx)(t.f, { mb: 2, children: v }), (0, i.jsx)(s.f, { border: "1px solid", borderColor: v ? "red.300" : "gray.200", borderRadius: "md", overflow: "hidden", children: (0, i.jsx)(c.Suspense, { fallback: (0, i.jsx)(s.f, { h: "400px" }), children: (0, i.jsx)(h.f, { value: b, height: "400px", extensions: O ? [O] : [], onChange: _ }) }) })] }), (0, i.jsxs)(n.f, { spacing: 3, children: [(0, i.jsx)(r.f, { colorScheme: "blue", onClick: T, isDisabled: !S || !!v, children: (0, i.jsx)(d.O, { id: "PWh9Ii" }) }), (0, i.jsx)(r.f, { variant: "outline", onClick: W, isDisabled: !S, children: (0, i.jsx)(d.O, { id: "OfhWJH" }) }), (0, i.jsx)(r.f, { variant: "ghost", onClick: R, children: (0, i.jsx)(d.O, { id: "kjMqSj" }) })] })] }) : null;
  });
  g.displayName = "JsonSettings", e.s(["f", 0, g]);
}, 551047, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), l = e.i(613616), t = e.i(996651), n = e.i(843946), a = e.i(676828), o = e.i(918228), d = e.i(887527), c = e.i(892194), h = e.i(524473), x = e.i(541075);
  e.i(828525);
  var f = e.i(315261), j = e.i(358280), u = e.i(191788), g = e.i(299166), p = e.i(103104), m = e.i(736386);
  e.i(61477);
  var b = e.i(180939), y = e.i(364351), v = e.i(418755);
  e.i(734710);
  var C = e.i(78387), S = e.i(504205), k = e.i(295651);
  e.i(841711);
  var w = e.i(64730), O = e.i(71259);
  let A = (0, u.memo)(({ lightBg: e2 = "white", darkBg: r2 = "var(--chakra-colors-gray-950)", lightIconColor: t2 = "var(--chakra-colors-gray-950)", darkIconColor: n2 = "white" }) => (0, i.jsxs)(l.f, { children: [(0, i.jsx)(s.f, { py: 1.5, px: 3, bg: e2, boxShadow: "sm", borderRadius: "1px", color: t2, height: 8, children: (0, i.jsx)(g.f, {}) }), (0, i.jsx)(s.f, { py: 1.5, px: 3, bg: r2, boxShadow: "sm", borderRadius: "1px", color: n2, height: 8, children: (0, i.jsx)(g.f, {}) })] }));
  A.displayName = "LogoContrastPreview";
  let _ = (0, u.memo)(() => (0, i.jsxs)(o.f, { py: 1.5, children: [(0, i.jsx)(A, {}), (0, i.jsx)(d.f, { children: (0, i.jsx)(j.O, { id: "Kke8sx" }) })] }));
  _.displayName = "InvertedLogoInfoTipInner";
  let T = (0, u.memo)(({ isDark: e2 }) => (0, i.jsxs)(i.Fragment, { children: [e2 ? (0, i.jsx)(j.O, { id: "pBHx39" }) : (0, i.jsx)(j.O, { id: "EEI6wJ" }), (0, i.jsx)(s.f, { as: "span", color: "green.500", children: (0, i.jsx)(x.f, { icon: h.Ld }) })] }));
  T.displayName = "BackgroundLabel";
  let W = (0, u.memo)(({ isDark: e2 }) => {
    let { openUpsellModal: s2 } = (0, m.l)(), t2 = (0, c.W)("gray.50", "elevation.1"), n2 = (0, c.W)("gray.700", "gray.300"), h2 = (0, u.useCallback)(() => {
      s2({ segmentEvent: C.o.GAMMA_PRO_UPSELL_LIGHT_DARK_LOGOS, upsellLocation: "themeSettingsLogo", targetFeature: "light_dark_logos" });
    }, [s2]);
    return (0, i.jsx)(l.f, { direction: "column", justifyContent: "center", maxW: "300px", minH: "250px", borderRadius: "md", onClick: h2, bg: t2, p: 4, position: "relative", _before: (0, y.f)(), cursor: "pointer", children: (0, i.jsxs)(o.f, { textAlign: "center", spacing: 3, alignItems: "center", children: [(0, i.jsx)(A, { darkBg: "var(--chakra-colors-gray-700)" }), (0, i.jsx)(a.f, { size: "md", children: (0, i.jsx)(j.O, { id: "bbzXX9" }) }), (0, i.jsx)(d.f, { fontSize: "sm", color: n2, children: e2 ? (0, i.jsx)(j.O, { id: "q47ZQb" }) : (0, i.jsx)(j.O, { id: "MGVnK6" }) }), (0, i.jsx)(r.f, { onClick: h2, alignSelf: "center", variant: "solid", children: (0, i.jsx)(j.O, { id: "cKQRnY", values: { PRO_PROPER_NOUN: p.l } }) })] }) });
  });
  W.displayName = "LogoUpsell";
  let R = (0, u.memo)(() => {
    let e2 = (0, v.t)(), a2 = (0, v.g)(k.Gk), d2 = (0, v.g)(k.gl), c2 = (0, v.g)(k.iL), u2 = (0, v.g)(k.wn), g2 = (0, v.g)(k.O4), p2 = (0, v.g)(k.aG), m2 = (0, v.g)(k.y9), y2 = (0, b.m)("light_dark_logos"), C2 = !!(m2 && g2), A2 = !!a2 && (0, w.f)(a2), R2 = C2 ? A2 ? u2 : p2 : d2, I = C2 ? A2 ? g2 : m2 : c2, z = A2 ? p2 : u2, X = A2 ? m2 : g2, E = !y2 && !z;
    return (0, i.jsxs)(o.f, { children: [(0, i.jsxs)(l.f, { gap: 2, flexWrap: "wrap", alignItems: "stretch", children: [(0, i.jsxs)(t.K, { flex: 1, minW: "180px", children: [(0, i.jsx)(n.f, { display: "flex", alignItems: "center", gap: 1, children: C2 ? (0, i.jsx)(T, { isDark: A2 }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(j.O, { id: "8f-DKW" }), d2 && (0, i.jsx)(s.f, { as: "span", color: "green.500", children: (0, i.jsx)(x.f, { icon: h.Ld }) })] }) }), (0, i.jsx)(S.f, { value: R2, logoImageName: I?.name, showDarkBackground: A2, onLogoUploadStart: () => {
      e2((0, k.X9)({}));
    }, updateValue: (i2) => {
      i2 ? e2((0, k.P8)({ logoImage: (0, O.B)({ result: i2, isError: false }) })) : e2((0, k.vV)({ variant: C2 ? A2 ? "dark" : "light" : void 0 }));
    }, onLogoUploadFail: () => {
      e2((0, k.oG)({}));
    } })] }), c2 && (0, i.jsxs)(t.K, { flex: 1, minW: "180px", children: [(0, i.jsx)(n.f, { display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", children: z ? (0, i.jsx)(T, { isDark: !A2 }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(j.O, { id: "VVloiL" }), (0, i.jsx)(s.f, { as: "span", color: "gray.500", children: (0, i.jsx)(j.O, { id: "NzluOx" }) }), (0, i.jsx)(f.f, { label: (0, i.jsx)(_, {}), position: "relative", zIndex: 2 })] }) }), E ? (0, i.jsx)(W, { isDark: A2 }) : (0, i.jsx)(S.f, { value: z, logoImageName: X?.name, showDarkBackground: !A2, onLogoUploadStart: () => {
      e2((0, k.X9)({ isInvertedLogo: true }));
    }, updateValue: (i2) => {
      i2 ? e2((0, k.P8)({ logoImage: (0, O.B)({ result: i2, isError: false }), isInvertedLogo: true, isDarkTheme: A2 })) : e2((0, k.vV)({ variant: A2 ? "light" : "dark" }));
    }, onLogoUploadFail: () => {
      e2((0, k.oG)({ isInvertedLogo: true }));
    } })] })] }), C2 && (0, i.jsx)(r.f, { onClick: () => {
      e2((0, k.mI)({ isDarkTheme: A2 }));
    }, size: "sm", leftIcon: (0, i.jsx)(x.f, { icon: h.WK }), children: (0, i.jsx)(j.O, { id: "DKEROO" }) })] });
  });
  R.displayName = "LogoSettings", e.s(["f", 0, R]);
}, 426039, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(794229), r = e.i(408500), l = e.i(75151), t = e.i(713225), n = e.i(18296), a = e.i(40317), o = e.i(428683), d = e.i(335799), c = e.i(402818), h = e.i(613616), x = e.i(996651), f = e.i(843946), j = e.i(676828), u = e.i(555145), g = e.i(344233), p = e.i(965837), m = e.i(774314), b = e.i(457252), y = e.i(812405), v = e.i(918228), C = e.i(887527), S = e.i(892194), k = e.i(654656), w = e.i(524473), O = e.i(541075);
  e.i(828525);
  var A = e.i(896620), _ = e.i(315261);
  e.i(158417);
  var T = e.i(121555), W = e.i(429623), W = W, R = e.i(702538), I = e.i(141501), z = e.i(654597), X = e.i(358280), E = e.i(408122), F = e.i(413829), K = e.i(191788), N = e.i(479433), L = e.i(418755), B = e.i(791908), G = e.i(918298), M = e.i(777876), P = e.i(662072), D = e.i(283591), U = e.i(904109), H = e.i(295651), V = e.i(489340);
  let Q = (e2) => Math.round(1e3 * e2) / 10;
  e.i(905506);
  var J = e.i(84723), Z = e.i(576897), Y = e.i(677409), q = e.i(708826);
  let $ = (0, K.memo)(({ group: e2 } = {}) => {
    let s2 = (0, L.t)(), r2 = (0, L.g)(H.Gk), l2 = (0, U.f)(), t2 = (0, S.W)("gray.500", "gray.400"), { workspaceFonts: n2, globalFonts: d2, fontsMap: h2, defaultFonts: g2, fontsLoading: p2 } = (0, D.l)({ fetchAllGoogleFonts: true }), m2 = (0, K.useMemo)(() => {
      let e3 = n2.reduce((e4, i2) => (e4[i2.id] = i2, e4), {});
      return { ...h2, ...e3 };
    }, [h2, n2]), b2 = { globalFonts: d2, workspaceFonts: n2, defaultFonts: g2 };
    if (!r2) throw Error("Theme is undefined");
    let y2 = (0, K.useCallback)((e3) => {
      let i2 = m2[e3], l3 = (0, V.o)(i2), t3 = (0, N.Z)(l3, r2.headingFontWeight || P.B.heading) || P.B.heading;
      s2((0, H.WA)({ font: e3, weight: t3, fontsMap: m2 }));
    }, [s2, m2, r2.headingFontWeight]), w2 = (0, K.useCallback)((e3) => {
      let i2 = m2[e3], l3 = (0, V.o)(i2), t3 = (0, N.Z)(l3, r2.bodyFontWeight || P.B.body) || P.B.body;
      s2((0, H.Ub)({ font: e3, weight: t3, fontsMap: m2 }));
    }, [s2, m2, r2.bodyFontWeight]), O2 = (0, K.useCallback)((e3) => s2((0, H.g0)({ weight: e3 })), [s2]), A2 = (0, K.useCallback)((e3) => s2((0, H.rb)({ weight: e3 })), [s2]), T2 = (0, K.useCallback)(() => {
      let e3 = (0, Z.W)();
      window.open(e3, "_blank");
    }, []), W2 = m2[r2.headingFont || P.w.headingFont] || m2[P.w.headingFont], R2 = m2[r2.bodyFont || P.w.bodyFont] || m2[P.w.bodyFont], I2 = r2.headingFontWeight || P.B.heading, z2 = r2.bodyFontWeight || P.B.body, E2 = { size: "sm" };
    return p2 && 0 === d2.length ? (0, i.jsx)(v.f, { spacing: Y.f, children: (0, i.jsx)(C.f, { children: (0, i.jsx)(X.O, { id: "5lJmFK" }) }) }) : (0, i.jsxs)(v.f, { spacing: Y.f, children: [(!e2 || "heading" === e2) && (0, i.jsxs)(x.K, { children: [(0, i.jsxs)(v.f, { spacing: 2, align: "stretch", children: [!e2 && (0, i.jsx)(j.f, { ...E2, children: (0, i.jsx)(X.O, { id: "JItc8A" }) }), (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", mb: 2, children: (0, i.jsx)(X.O, { id: "1CalO6" }) })] }), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [(0, i.jsx)(B.l, { fonts: b2, value: r2.headingFont, updateValue: y2, onFontUploadClick: T2, weight: "bold", defaultFont: P.w.headingFont, "data-testid": "custom-theme-heading-font-picker", my: 0 }), (0, i.jsx)(G.f, { font: W2, value: I2, defaultWeight: 700, updateValue: O2, my: 0 }), (!l2 || !!e2) && (0, i.jsx)(q.N, {}), l2 && (0, i.jsx)(eb, { roles: ec }), (0, i.jsx)(es, { children: (0, i.jsx)(el, { variant: "heading" }) })] })] }), l2 && (!e2 || "display" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(x.K, { children: [(0, i.jsxs)(v.f, { spacing: 2, align: "stretch", children: [!e2 && (0, i.jsx)(j.f, { ...E2, children: (0, i.jsx)(X.O, { id: "Xm_s-u" }) }), (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", mb: 2, children: (0, i.jsx)(X.O, { id: "1CalO6" }) })] }), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [(0, i.jsx)(ev, { roleKey: "display", fonts: b2, combinedFontsMap: m2, hideLabel: true, hideTransformControls: true, hideColorControls: !e2, hideLeadingTrackingControls: true }), (0, i.jsx)(eb, { roles: ed }), (0, i.jsx)(es, { children: (0, i.jsx)(v.f, { py: 2, spacing: 4, children: (0, i.jsx)(ey, { roleKey: "display" }) }) })] })] })] }), l2 && (!e2 || "heading" === e2 || !e2 || "subheading" === e2) && (0, i.jsx)(i.Fragment, { children: (!e2 || "subheading" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(x.K, { children: [(0, i.jsxs)(v.f, { spacing: 2, align: "stretch", children: [!e2 && (0, i.jsx)(j.f, { ...E2, children: (0, i.jsx)(X.O, { id: "r05Ezz" }) }), (0, i.jsx)(C.f, { fontSize: "sm", color: t2, children: (0, i.jsx)(X.O, { id: "IzOuic" }) }), (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", mb: 2, children: (0, i.jsx)(X.O, { id: "1CalO6" }) })] }), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [(0, i.jsx)(ev, { roleKey: "subheading", fonts: b2, combinedFontsMap: m2, hideLabel: true, hideTransformControls: true, hideColorControls: !e2, hideLeadingTrackingControls: true }), (0, i.jsx)(eb, { roles: eo }), (0, i.jsx)(es, { children: (0, i.jsxs)(v.f, { py: 2, spacing: 4, children: [(0, i.jsx)(ey, { roleKey: "subheading" }), (0, i.jsx)(ea, { roleKey: "subheading" })] }) })] })] })] }) }), (!e2 || "body" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(x.K, { children: [(0, i.jsxs)(v.f, { spacing: 2, align: "stretch", children: [!e2 && (0, i.jsx)(j.f, { ...E2, children: (0, i.jsx)(X.O, { id: "bGQplw" }) }), (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", mb: 2, children: (0, i.jsx)(X.O, { id: "1CalO6" }) })] }), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [(0, i.jsx)(B.l, { fonts: b2, value: r2.bodyFont, updateValue: w2, onFontUploadClick: T2, weight: "normal", defaultFont: P.w.bodyFont, "data-testid": "custom-theme-body-font-picker", my: 0 }), (0, i.jsx)(G.f, { font: R2, value: z2, defaultWeight: 400, updateValue: A2, my: 0 }), (!l2 || !!e2) && (0, i.jsx)(q.q, {}), l2 && (0, i.jsx)(eb, { roles: eh }), (0, i.jsx)(es, { children: (0, i.jsx)(el, { variant: "body" }) })] })] })] }), l2 && (!e2 || "eyebrow" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [!!e2 && (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", children: (0, i.jsx)(X.O, { id: "1CalO6" }) }), (0, i.jsx)(ev, { roleKey: "eyebrow", fonts: b2, combinedFontsMap: m2, hideLabel: !!e2, hideTransformControls: true, hideColorControls: !e2, hideLeadingTrackingControls: true }), (0, i.jsx)(en, { sizeRole: "eyebrow" }), (0, i.jsx)(es, { children: (0, i.jsxs)(v.f, { py: 2, spacing: 4, children: [(0, i.jsx)(ey, { roleKey: "eyebrow" }), (0, i.jsx)(ea, { roleKey: "eyebrow" })] }) })] })] }), l2 && (!e2 || "caption" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [!!e2 && (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", children: (0, i.jsx)(X.O, { id: "1CalO6" }) }), (0, i.jsx)(ev, { roleKey: "caption", fonts: b2, combinedFontsMap: m2, hideLabel: !!e2, hideTransformControls: true, hideColorControls: !e2, hideLeadingTrackingControls: true }), (0, i.jsx)(en, { sizeRole: "caption" }), (0, i.jsx)(es, { children: (0, i.jsxs)(v.f, { py: 2, spacing: 4, children: [(0, i.jsx)(ey, { roleKey: "caption" }), (0, i.jsx)(ea, { roleKey: "caption" })] }) })] })] }), l2 && (!e2 || "label" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [!!e2 && (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", children: (0, i.jsx)(X.O, { id: "1CalO6" }) }), (0, i.jsx)(ev, { roleKey: "label", fonts: b2, combinedFontsMap: m2, hideLabel: !!e2, hideColorControls: !e2, hideTransformControls: true, hideLeadingTrackingControls: true }), (0, i.jsx)(o.f, { pt: 4, children: (0, i.jsx)(es, { children: (0, i.jsxs)(v.f, { py: 2, spacing: 4, children: [(0, i.jsx)(ey, { roleKey: "label" }), (0, i.jsx)(ea, { roleKey: "label" })] }) }) })] })] }), l2 && (!e2 || "spacing" === e2) && (0, i.jsxs)(i.Fragment, { children: [!e2 && (0, i.jsx)(c.f, {}), (0, i.jsxs)(x.K, { children: [(0, i.jsx)(f.f, { children: (0, i.jsxs)(u.f, { spacing: 1.5, children: [(0, i.jsx)(C.f, { children: (0, i.jsx)(X.O, { id: "OPI8uJ" }) }), (0, i.jsx)(_.f, { label: (0, i.jsx)(X.O, { id: "O9cgIR" }) })] }) }), (0, i.jsx)(ep, {})] }), "number" == typeof r2.config.blockSpacing && (0, i.jsxs)(x.K, { children: [(0, i.jsx)(f.f, { children: (0, i.jsxs)(u.f, { spacing: 1.5, children: [(0, i.jsx)(C.f, { children: (0, i.jsx)(X.O, { id: "klzUEQ" }) }), (0, i.jsx)(_.f, { label: (0, i.jsx)(X.O, { id: "n43V0k" }) })] }) }), (0, i.jsx)(em, {})] })] }), (!e2 || "heading" === e2 || "body" === e2) && (0, i.jsx)(a.f, { colorScheme: "gray", children: (0, i.jsx)(C.f, { fontSize: "sm", children: (0, i.jsx)(X.O, { id: "gXllrZ" }) }) })] });
  });
  $.displayName = "TypographySettings";
  let ee = [{ name: () => E.X._({ id: "EdQY6l" }), icon: w.Qu, key: "none" }, { name: () => E.X._({ id: "fVR7qN" }), icon: w.IF, key: "uppercase" }], ei = ({ transform: e2, italic: s2 = false, onTransformChange: r2, onItalicChange: l2, showItalic: t2 = false }) => (0, i.jsxs)(d.f, { isAttached: true, children: [ee.map((s3) => (0, i.jsx)(A.f, { label: s3.name(), children: (0, i.jsx)(g.f, { "aria-label": s3.name(), icon: (0, i.jsx)(O.f, { icon: s3.icon, fixedWidth: true }), variant: e2 === s3.key ? "plainSelected" : "plain", boxShadow: "none", onClick: () => r2(s3.key) }) }, s3.key)), t2 && (0, i.jsx)(A.f, { label: E.X._({ id: "pzutoc" }), children: (0, i.jsx)(g.f, { "aria-label": E.X._({ id: "pzutoc" }), icon: (0, i.jsx)(O.f, { icon: w.AX, fixedWidth: true }), variant: s2 ? "plainSelected" : "plain", boxShadow: "none", onClick: () => l2?.(!s2) }) })] }), es = ({ children: e2 }) => {
    let a2 = (0, S.W)("gray.50", "elevation.1");
    return (0, i.jsx)(s.f, { allowMultiple: true, mt: 0, children: (0, i.jsxs)(t.f, { border: "none", bg: a2, borderRadius: "md", children: [(0, i.jsxs)(r.f, { fontWeight: "500", ps: 3, borderRadius: "md", fontSize: "sm", children: [(0, i.jsx)(o.f, { as: "span", flex: "1", textAlign: "start", children: (0, i.jsx)(X.O, { id: "sxkWRg" }) }), (0, i.jsx)(l.f, {})] }), (0, i.jsx)(n.f, { px: 4, pb: 2, children: e2 })] }) });
  }, er = ({ label: e2, infoTip: s2, icon: r2, max: l2, step: t2, value: n2, placeholder: a2, suffix: d2, size: c2, onChange: x2 }) => {
    let j2 = (0, S.W)("gray.600", "gray.400"), u2 = (0, S.W)("white", "elevation.2"), [g2, v2] = (0, K.useState)(null);
    return (0, i.jsxs)(o.f, { children: [(0, i.jsxs)(h.f, { align: "center", justify: "space-between", children: [(0, i.jsxs)(f.f, { mb: 0, fontSize: "sm" === c2 ? "xs" : void 0, children: [e2, s2] }), (0, i.jsxs)(p.H, { size: "sm", w: "110px", children: [(0, i.jsx)(m.K, { pointerEvents: "none", color: j2, children: (0, i.jsx)(O.f, { icon: r2 }) }), (0, i.jsx)(b.a, { size: "sm", min: 0, max: l2, step: t2, value: g2 ?? n2 ?? "", onChange: (e3, i2) => {
      v2(e3), "" === e3 || isNaN(i2) ? x2(void 0) : x2((0, F.default)(i2, 0, l2));
    }, children: (0, i.jsx)(b.M, { onBlur: () => v2(null), bg: u2, borderRadius: "md", ps: "var(--input-height)", pe: d2 ? void 0 : "var(--input-padding)", placeholder: a2.toString(), textAlign: "end" }) }), d2 && (0, i.jsx)(m.w, { pointerEvents: "none", color: j2, children: d2 })] })] }), (0, i.jsxs)(y.k, { mt: 2, min: 0, max: l2, step: t2, value: n2 ?? a2, onChange: (e3) => {
      v2(null), x2((0, F.default)(e3, 0, l2));
    }, focusThumbOnChange: false, children: [(0, i.jsx)(y.p, { children: (0, i.jsx)(y.y, {}) }), (0, i.jsx)(y.n, {})] })] });
  }, el = ({ variant: e2, roleKey: s2 }) => {
    let r2 = (0, L.g)(H.Gk), l2 = (0, L.t)(), t2 = (0, U.f)();
    if (!r2) throw Error("Theme is undefined");
    let { letterSpacingHeading: n2, letterSpacingBody: a2, lineHeightHeading: d2, lineHeightBody: c2, fontSize: h2, headingFontSize: x2, headingTransform: j2 = "none" } = r2.config, u2 = r2.config.roleStyles?.subheading, g2 = u2?.transform ?? j2 ?? "none", p2 = u2?.italic ?? false, m2 = "heading" === e2 ? n2 : a2, b2 = "heading" === e2 ? d2 : c2, y2 = "heading" === e2 ? R.f : T.f, C2 = "heading" === e2 ? x2 : h2, S2 = (0, K.useCallback)((i2) => {
      "heading" === e2 ? l2((0, H.C6)({ letterSpacing: i2 })) : l2((0, H.VN)({ letterSpacing: i2 }));
    }, [l2, e2]), O2 = (0, K.useCallback)((i2) => {
      "heading" === e2 ? l2((0, H.lv)({ lineHeight: i2 })) : l2((0, H.Cl)({ lineHeight: i2 }));
    }, [l2, e2]), A2 = (0, K.useCallback)((i2) => {
      "heading" === e2 ? l2((0, H.sC)({ fontSize: i2 })) : l2((0, H.f5)({ fontSize: i2 }));
    }, [l2, e2]), W2 = (0, K.useCallback)((e3) => {
      l2((0, H.fH)({ transform: e3 }));
    }, [l2]);
    return (0, i.jsxs)(v.f, { py: 2, minH: "100px", spacing: 4, children: [(0, i.jsxs)(k.f, { spacing: 4, align: "stretch", children: [(0, i.jsx)(er, { label: (0, i.jsx)(X.O, { id: "Wqh8xb" }), infoTip: (0, i.jsx)(_.f, { label: "heading" === e2 ? (0, i.jsx)(X.O, { id: "AUvA2c" }) : (0, i.jsx)(X.O, { id: "d4Sact" }), ms: 1.5 }), icon: w._X, max: 2, step: 0.05, value: b2, placeholder: y2, onChange: O2 }), (0, i.jsx)(er, { label: (0, i.jsx)(X.O, { id: "vhRvfF" }), infoTip: (0, i.jsx)(_.f, { label: (0, i.jsx)(X.O, { id: "O2MtSz" }), ms: 1.5 }), icon: w.ZP, max: 10, step: 1, value: void 0 === m2 ? void 0 : Q(m2), placeholder: 0, suffix: "%", onChange: (e3) => S2(void 0 === e3 ? void 0 : e3 / 100) })] }), "body" !== e2 && (0, i.jsxs)(o.f, { children: [(0, i.jsx)(f.f, { children: (0, i.jsx)(X.O, { id: "ZHQLOv" }) }), "subheading" === s2 ? (0, i.jsx)(ei, { transform: g2, italic: p2, showItalic: true, onTransformChange: (e3) => l2((0, H.Zi)({ role: "subheading", style: { transform: e3 } })), onItalicChange: (e3) => l2((0, H.Zi)({ role: "subheading", style: { italic: e3 } })) }) : (0, i.jsx)(ei, { transform: j2, onTransformChange: W2 })] }), !t2 && (0, i.jsx)(eC, { value: C2, setValue: A2 })] });
  }, et = { subheading: "none", eyebrow: "uppercase", caption: "none", label: "uppercase" }, en = ({ sizeRole: e2 }) => {
    let s2 = (0, S.W)("gray.50", "gray.700");
    return (0, i.jsxs)(o.f, { pb: "2", pt: "4", children: [(0, i.jsx)(C.f, { mb: "3", fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", children: (0, i.jsx)(X.O, { id: "EXwTIM" }) }), (0, i.jsx)(o.f, { bg: s2, borderRadius: "lg", p: 3, children: (0, i.jsxs)(k.f, { spacing: 1, align: "start", children: [(0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "medium", children: (0, i.jsx)(X.O, { id: "iYLQHZ" }) }), (0, i.jsx)(eg, { role: e2 })] }) })] });
  }, ea = ({ roleKey: e2 }) => {
    let s2 = (0, L.g)(H.Gk), r2 = (0, L.t)();
    if (!s2) throw Error("Theme is undefined");
    let l2 = s2.config.roleStyles?.[e2], t2 = "subheading" === e2 ? s2.config.headingTransform ?? "none" : et[e2], n2 = l2?.transform ?? t2, a2 = l2?.italic ?? false;
    return (0, i.jsxs)(o.f, { children: [(0, i.jsx)(f.f, { fontSize: "sm", children: (0, i.jsx)(X.O, { id: "ZHQLOv" }) }), (0, i.jsx)(ei, { transform: n2, italic: a2, showItalic: true, onTransformChange: (i2) => r2((0, H.Zi)({ role: e2, style: { transform: i2 } })), onItalicChange: (i2) => r2((0, H.Zi)({ role: e2, style: { italic: i2 } })) })] });
  }, eo = ["heading-3", "heading-4"], ed = ["display-md", "display-lg", "display-xl"], ec = ["heading-1", "heading-2"], eh = ["body-lg", "body-normal", "body-sm"], ex = { "display-xl": () => E.X._({ id: "vlxvTk" }), "display-lg": () => E.X._({ id: "Hbeb5n" }), "display-md": () => E.X._({ id: "JgyScM" }), "heading-1": () => E.X._({ id: "lXKZGw" }), "heading-2": () => E.X._({ id: "El7NbA" }), "heading-3": () => E.X._({ id: "SFN6dN" }), "heading-4": () => E.X._({ id: "nJeKmw" }), subheading: () => E.X._({ id: "r05Ezz" }), "body-lg": () => E.X._({ id: "QFtEU_" }), "body-normal": () => E.X._({ id: "bGQplw" }), "body-sm": () => E.X._({ id: "1Ebsri" }), caption: () => E.X._({ id: "3Z1aAQ" }), eyebrow: () => E.X._({ id: "9K4ob0" }) }, ef = { "display-md": () => E.X._({ id: "4Revpc" }), "display-lg": () => E.X._({ id: "agPptk" }), "display-xl": () => E.X._({ id: "k7rCa_" }), "heading-1": () => E.X._({ id: "jTnsem" }), "heading-2": () => E.X._({ id: "Vk0-bV" }), "heading-3": () => E.X._({ id: "logA4r" }), "heading-4": () => E.X._({ id: "0MIolO" }), subheading: () => E.X._({ id: "Cj2Gtd" }), "body-sm": () => E.X._({ id: "4Revpc" }), "body-normal": () => E.X._({ id: "agPptk" }), "body-lg": () => E.X._({ id: "k7rCa_" }), caption: () => E.X._({ id: "Cj2Gtd" }), eyebrow: () => E.X._({ id: "Cj2Gtd" }) }, ej = (e2) => {
    let i2 = (0, L.g)(H.Gk), s2 = (0, L.t)(), r2 = i2?.config.typeScale?.[e2], [l2, t2] = (0, K.useState)(r2?.toString() ?? ""), [n2, a2] = (0, K.useState)(false);
    if ((0, K.useEffect)(() => {
      n2 || t2(r2?.toString() ?? "");
    }, [r2, n2]), !i2) throw Error("Theme is undefined");
    let o2 = (i3) => {
      s2((0, H.zP)({ role: e2, pt: i3 }));
    };
    return { draftValue: l2, isPinned: null != r2, onBlur: () => {
      if (a2(false), "" === l2) return void o2(void 0);
      let e3 = Number(l2);
      if (Number.isNaN(e3)) return void t2(r2?.toString() ?? "");
      let i3 = (0, F.default)(e3, 4, 400);
      t2(i3.toString()), o2(i3);
    }, onChange: (e3, i3) => {
      t2(e3), "" === e3 || isNaN(i3) ? o2(void 0) : i3 >= 4 && i3 <= 400 && o2(i3);
    }, onFocus: () => a2(true), resolvedValue: (0, z.f)(i2)[e2], setRolePt: o2 };
  }, eu = ({ role: e2 }) => {
    let s2 = (0, S.W)("white", "elevation.2"), { draftValue: r2, isPinned: l2, onBlur: t2, onChange: n2, onFocus: a2, resolvedValue: o2, setRolePt: d2 } = ej(e2);
    return (0, i.jsxs)(u.f, { spacing: 1, children: [l2 && (0, i.jsx)(A.f, { label: (0, i.jsx)(X.O, { id: "L-rMC9" }), placement: "top", children: (0, i.jsx)(g.f, { "aria-label": E.X._({ id: "L-rMC9" }), variant: "ghost", size: "xs", colorScheme: "red", icon: (0, i.jsx)(O.f, { icon: w.ir }), onClick: () => d2(void 0) }) }), (0, i.jsxs)(p.H, { size: "sm", w: "84px", children: [(0, i.jsx)(b.a, { size: "sm", w: "full", min: 4, max: 400, step: 1, value: r2, onChange: n2, onFocus: a2, onBlur: t2, children: (0, i.jsx)(b.M, { bg: s2, textAlign: "end", pe: "1.75rem", placeholder: `${Math.round(o2)}` }) }), (0, i.jsx)(m.w, { pointerEvents: "none", color: "gray.400", fontSize: "sm", children: "pt" })] })] });
  }, eg = ({ role: e2 }) => {
    let s2 = (0, S.W)("white", "elevation.2"), r2 = (0, S.W)("gray.200", "gray.600"), l2 = (0, S.W)("gray.300", "gray.500"), t2 = (0, S.W)("gray.600", "gray.400"), { draftValue: n2, isPinned: a2, onBlur: o2, onChange: d2, onFocus: c2, resolvedValue: h2 } = ej(e2);
    return (0, i.jsxs)(u.f, { borderWidth: "1px", borderRadius: "md", borderColor: a2 ? "blue.300" : r2, bg: s2, py: 2, px: 3, spacing: 1, w: "full", align: "center", cursor: "text", _hover: { borderColor: a2 ? "blue.400" : l2 }, transition: "border-color 0.2s", children: [(0, i.jsx)(C.f, { fontSize: "xl", color: "gray.400", lineHeight: "1", userSelect: "none", flexShrink: 0, children: "T" }), (0, i.jsx)(b.a, { size: "sm", min: 4, max: 400, step: 1, value: n2, onChange: d2, onFocus: c2, onBlur: o2, flex: 1, minW: 0, children: (0, i.jsx)(b.M, { "data-testid": `type-scale-${e2}`, bg: "transparent", border: "none", p: 0, h: "auto", placeholder: `${Math.round(h2)}`, fontSize: "sm", _placeholder: { color: t2 }, _focus: { boxShadow: "none" }, textAlign: "end", onKeyDown: (e3) => {
      "Enter" === e3.key && e3.currentTarget.blur();
    } }) }), (0, i.jsx)(C.f, { fontSize: "xs", color: "gray.400", flexShrink: 0, children: "pt" })] });
  }, ep = () => {
    let e2 = (0, L.g)(H.Gk), s2 = (0, L.t)();
    if (!e2) throw Error("Theme is undefined");
    let r2 = "number" == typeof e2.config.blockSpacing ? "custom" : e2.config.density ?? "md", l2 = [{ id: "sm", label: () => E.X._({ id: "9S4Fiy" }) }, { id: "md", label: () => E.X._({ id: "Be4wob" }) }, { id: "lg", label: () => E.X._({ id: "En_bpx" }) }, { id: "custom", label: () => E.X._({ id: "8Tg_JR" }) }];
    return (0, i.jsx)(d.f, { p: 0.5, isAttached: true, w: "full", children: l2.map(({ id: l3, label: t2 }) => (0, i.jsx)(M.P, { label: t2(), isCompact: true, isSelected: l3 === r2, onClick: () => {
      if ("custom" === l3) {
        s2((0, H.tk)({ density: void 0 })), s2((0, H.bt)({ pt: Math.round((0, I.f)(e2)) }));
        return;
      }
      s2((0, H.tk)({ density: "md" === l3 ? void 0 : l3 })), s2((0, H.bt)({ pt: void 0 }));
    } }, l3)) });
  }, em = () => {
    let e2 = (0, L.g)(H.Gk), s2 = (0, L.t)(), r2 = (0, S.W)("white", "elevation.2"), l2 = (0, S.W)("gray.300", "gray.600"), [t2, n2] = (0, K.useState)(false);
    if (!e2) throw Error("Theme is undefined");
    let a2 = Math.round((0, I.f)(e2)), o2 = (0, W.n)(e2), d2 = e2.config.blockSpacing, c2 = "number" == typeof d2, h2 = (0, F.default)(c2 ? d2 : a2, 0, 40), x2 = (e3) => {
      s2((0, H.bt)({ pt: e3 }));
    };
    return (0, i.jsxs)(u.f, { spacing: 3, align: "center", children: [(0, i.jsxs)(y.k, { "aria-label": E.X._({ id: "TMT03B" }), flex: "1", min: 0, max: 40, step: 1, value: h2, colorScheme: "blue", onChange: (e3) => x2(e3), onMouseEnter: () => n2(true), onMouseLeave: () => n2(false), focusThumbOnChange: false, children: [(0, i.jsx)(y._, { value: (0, F.default)(Math.round(o2), 0, 40), h: "12px", w: "2px", bg: l2, transform: "translateY(-6px)" }), (0, i.jsx)(y.p, { children: (0, i.jsx)(y.y, {}) }), (0, i.jsx)(A.f, { isOpen: t2, label: c2 ? `${h2}pt` : E.X._({ id: "E-fzF2", values: { resolvedRounded: a2 } }), placement: "top", children: (0, i.jsx)(y.n, {}) })] }), (0, i.jsx)(A.f, { label: (0, i.jsx)(X.O, { id: "L-rMC9" }), placement: "top", children: (0, i.jsx)(g.f, { "aria-label": E.X._({ id: "L-rMC9" }), variant: "ghost", size: "xs", colorScheme: "red", icon: (0, i.jsx)(O.f, { icon: w.ir }), onClick: () => x2(void 0), visibility: c2 ? "visible" : "hidden", tabIndex: c2 ? void 0 : -1, "aria-hidden": !c2 }) }), (0, i.jsxs)(p.H, { size: "sm", w: "84px", flexShrink: 0, children: [(0, i.jsx)(b.a, { size: "sm", w: "full", min: 0, max: 40, step: 1, value: c2 ? d2 : "", onChange: (e3, i2) => {
      "" === e3 || isNaN(i2) ? x2(void 0) : x2((0, F.default)(i2, 0, 40));
    }, children: (0, i.jsx)(b.M, { bg: r2, textAlign: "end", pe: "1.75rem", placeholder: `${a2}` }) }), (0, i.jsx)(m.w, { pointerEvents: "none", color: "gray.400", fontSize: "sm", children: "pt" })] })] });
  }, eb = ({ roles: e2, groups: s2, hideHeader: r2 = false }) => {
    let l2 = (0, S.W)("gray.50", "gray.700");
    return (0, i.jsxs)(o.f, { pb: "2", pt: "4", children: [!r2 && (0, i.jsx)(C.f, { mb: "3", fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", children: (0, i.jsx)(X.O, { id: "nVzbQn" }) }), (0, i.jsx)(k.f, { spacing: 3, align: "stretch", children: (s2 ?? (e2 ? [{ roles: e2 }] : [])).map((e3, s3) => (0, i.jsxs)(o.f, { bg: l2, borderRadius: "lg", p: 3, children: [e3.label && (0, i.jsx)(C.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: e3.label() }), (0, i.jsx)(u.f, { spacing: 2, children: e3.roles.map((e4) => (0, i.jsxs)(k.f, { spacing: 1, flex: 1, minW: 0, align: "start", children: [(0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "medium", children: ef[e4]() }), (0, i.jsx)(eg, { role: e4 })] }, e4)) })] }, s3)) })] });
  }, ey = ({ roleKey: e2 }) => {
    let s2 = (0, L.g)(H.Gk), r2 = (0, L.t)();
    if (!s2) throw Error("Theme is undefined");
    let l2 = s2.config.roleStyles?.[e2], t2 = "subheading" === e2 || "display" === e2, n2 = t2 ? s2.config.lineHeightHeading ?? R.f : s2.config.lineHeightBody ?? T.f, a2 = t2 ? s2.config.letterSpacingHeading ?? 0 : "eyebrow" === e2 ? 0.06 : s2.config.letterSpacingBody ?? 0, o2 = (i2) => r2((0, H.Zi)({ role: e2, style: i2 }));
    return (0, i.jsxs)(k.f, { spacing: 4, align: "stretch", children: [(0, i.jsx)(er, { label: (0, i.jsx)(X.O, { id: "Wqh8xb" }), icon: w._X, max: 2, step: 0.05, value: l2?.lineHeight, placeholder: n2, size: "sm", onChange: (e3) => o2({ lineHeight: e3 }) }), (0, i.jsx)(er, { label: (0, i.jsx)(X.O, { id: "vhRvfF" }), icon: w.ZP, max: 10, step: 1, value: l2?.letterSpacing === void 0 ? void 0 : Q(l2.letterSpacing), placeholder: Q(a2), suffix: "%", size: "sm", onChange: (e3) => o2({ letterSpacing: void 0 === e3 ? void 0 : e3 / 100 }) })] });
  }, ev = ({ roleKey: e2, sizeRole: s2, fonts: r2, combinedFontsMap: l2, hideLabel: t2 = false, hideTransformControls: n2 = false, hideColorControls: a2 = false, hideLeadingTrackingControls: d2 = false }) => {
    let c2 = (0, L.g)(H.Gk), h2 = (0, L.t)();
    if (!c2) throw Error("Theme is undefined");
    let x2 = "subheading" === e2 || "display" === e2, j2 = x2 ? c2.headingFont || P.w.headingFont : c2.bodyFont || P.w.bodyFont, g2 = l2[j2]?.name ?? j2, p2 = x2 ? E.X._({ id: "9A-a3Z" }) : E.X._({ id: "sKx-5S" }), m2 = x2 ? c2.headingFontWeight || P.B.heading : c2.bodyFontWeight || P.B.body, b2 = c2.config.roleStyles?.[e2], y2 = b2?.transform ?? ("subheading" === e2 || "display" === e2 ? c2.config.headingTransform ?? "none" : et[e2]), v2 = b2?.italic ?? false, C2 = l2[b2?.font || j2] || l2[j2], S2 = b2?.fontWeight ?? m2;
    return (0, i.jsxs)(o.f, { children: [(s2 || !t2) && (0, i.jsxs)(u.f, { justify: "space-between", mb: "2", minH: "2rem", children: [!t2 && (0, i.jsx)(f.f, { fontSize: "md", m: 0, children: "label" === e2 ? E.X._({ id: "87a_t_" }) : "display" === e2 ? E.X._({ id: "Xm_s-u" }) : ex[e2]() }), s2 && (0, i.jsx)(eu, { role: s2 })] }), (0, i.jsxs)(k.f, { spacing: 2, align: "stretch", children: [(0, i.jsx)(B.l, { fonts: r2, value: b2?.font, updateValue: (i2) => {
      let s3 = l2[i2], r3 = (0, V.o)(s3), t3 = (0, N.Z)(r3, S2) || m2;
      h2((0, H._A)({ role: e2, font: i2, weight: t3, fontsMap: l2 }));
    }, onFontUploadClick: () => window.open((0, Z.W)(), "_blank"), weight: x2 ? "bold" : "normal", defaultFont: g2, defaultFontLabel: p2, my: 0 }), (0, i.jsx)(G.f, { font: C2, value: b2?.fontWeight, defaultWeight: m2, defaultWeightLabel: p2, updateValue: (i2) => h2((0, H.Zi)({ role: e2, style: { fontWeight: i2 } })), my: 0 }), (!a2 || !n2) && (0, i.jsxs)(u.f, { spacing: 2, children: [!a2 && (0, i.jsx)(q.x, { roleKey: e2 }), !n2 && (0, i.jsx)(ei, { transform: y2, italic: v2, showItalic: true, onTransformChange: (i2) => h2((0, H.Zi)({ role: e2, style: { transform: i2 } })), onItalicChange: (i2) => h2((0, H.Zi)({ role: e2, style: { italic: i2 } })) })] }), !d2 && (0, i.jsx)(ey, { roleKey: e2 })] })] });
  }, eC = ({ value: e2, setValue: s2 }) => {
    let [r2, l2] = (0, K.useState)(false), [t2, n2] = (0, K.useState)(e2 || 1), a2 = (0, J.C)(s2, 300), d2 = (0, S.W)("gray.300", "gray.600");
    return (0, i.jsxs)(o.f, { pb: "2", children: [(0, i.jsxs)(f.f, { mb: "3", children: [(0, i.jsx)(X.O, { id: "jIL7bk" }), " ", (0, i.jsx)(_.f, { label: (0, i.jsx)(X.O, { id: "_qH3CQ" }) })] }), (0, i.jsxs)(y.k, { defaultValue: e2, min: 0.75, max: 1.25, step: 0.05, colorScheme: "trueblue", onChange: (e3) => {
      n2(e3), a2(e3);
    }, onMouseEnter: () => l2(true), onMouseLeave: () => l2(false), children: [(0, i.jsx)(y.p, { children: (0, i.jsx)(y.y, {}) }), (0, i.jsx)(y._, { value: 1, h: "20px", w: "2px", bg: d2, transform: "translateY(-50%) translateX(-50%)" }), (0, i.jsx)(A.f, { placement: "top", isOpen: r2, label: `${t2.toFixed(2)}x`, shortcut: 1 === t2 ? E.X._({ id: "ovBPCi" }) : void 0, children: (0, i.jsx)(y.n, {}) })] })] });
  };
  e.s(["f", 0, $], 426039);
}, 677409, (e) => {
  "use strict";
  e.s(["f", 0, 8]);
}, 150813, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(620020), r = e.i(358280), l = e.i(191788);
  e.i(185340);
  var t = e.i(727961), n = e.i(418755);
  e.i(734710);
  var a = e.i(78387), o = e.i(468738), d = e.i(295651), c = e.i(294988), h = e.i(687777);
  e.i(615835);
  var x = e.i(25747), f = e.i(733502);
  e.s(["f", 0, ({ onComplete: e2, flow: j, editOriginal: u = false }) => {
    let [g, { loading: p }] = (0, t.L0)(), [m, { loading: b }] = (0, t.nl)(), { currentWorkspace: y, isGammaOrgUser: v } = (0, x.G)(), C = (0, o.T)(), S = (0, s.f)(), k = (0, l.useCallback)((s2) => {
      let { id: l2, ...a2 } = s2, o2 = s2.name, x2 = (0, d.Nl)((0, n.R)().getState());
      return g({ variables: { input: a2 }, update: (e3, { data: i2 }) => {
        i2?.createTheme && e3.writeQuery({ query: t.RM, variables: { workspaceId: y.id, archived: false }, data: { themes: [i2.createTheme] } });
      }, optimisticResponse: { createTheme: (0, h.f)({ ...s2, archived: false, createdTime: (/* @__PURE__ */ new Date()).toISOString(), updatedTime: (/* @__PURE__ */ new Date()).toISOString() }) } }).then(({ data: s3 }) => {
        if (s3?.createTheme) {
          let i2 = !!x2?.workspaceId && x2.workspaceId !== y?.id;
          if (x2) {
            let e3 = x2.workspaceId ? "custom" : "standard";
            (0, c.k)(C, { theme_id: s3.createTheme.id, type: "duplicate", flow: j, source: x2.source, source_theme_id: x2.themeId, source_workspace_id: x2.workspaceId, source_theme_type: e3, is_cross_workspace: i2 }), (0, c.m)(C, { theme_id: s3.createTheme.id, source: x2.source, source_theme_id: x2.themeId, source_workspace_id: x2.workspaceId, source_theme_type: e3, is_cross_workspace: i2 });
          } else (0, c.k)(C, { theme_id: s3.createTheme.id, type: "new", flow: j });
          e2?.(s3.createTheme);
        }
        return S({ position: "top", title: (0, i.jsx)(r.O, { id: "FSJOuR", values: { themeName: o2 } }), status: "success", duration: 5e3, isClosable: true }), f.f.emit("closeThemeConfiguration", {}), s3?.createTheme;
      }).catch((e3) => {
        "invalid_font_data" === e3.graphQLErrors?.[0]?.extensions?.code ? S({ position: "top", title: (0, i.jsx)(r.O, { id: "eGYLPy" }), status: "error", duration: 5e3, isClosable: true }) : S({ position: "top", title: (0, i.jsx)(r.O, { id: "y47vGS" }), status: "error", duration: 5e3, isClosable: true });
      });
    }, [g, y, S, C, j, e2]), w = (0, l.useCallback)((s2) => {
      let l2 = u && v;
      m({ variables: { input: s2 }, update: (e3, { data: i2 }) => {
        i2?.updateTheme && e3.writeQuery({ query: t.RM, variables: { workspaceId: l2 ? void 0 : y.id, archived: false }, data: { themes: [i2.updateTheme] } });
      }, optimisticResponse: { updateTheme: (0, h.f)({ ...s2, archived: false, createdTime: (/* @__PURE__ */ new Date()).toISOString(), updatedTime: (/* @__PURE__ */ new Date()).toISOString() }) } }).then(({ data: s3 }) => {
        s3?.updateTheme && (C?.track(a.o.THEME_UPDATED, { theme_id: s3?.updateTheme?.id, flow: j }), e2?.(s3.updateTheme)), S({ position: "top", title: (0, i.jsx)(r.O, { id: "iZRx4V" }), status: "success", duration: 5e3, isClosable: true }), f.f.emit("closeThemeConfiguration", {});
      }).catch((e3) => {
        "invalid_font_data" === e3.graphQLErrors?.[0]?.extensions?.code ? S({ position: "top", title: (0, i.jsx)(r.O, { id: "eGYLPy" }), status: "error", duration: 5e3, isClosable: true }) : S({ position: "top", title: (0, i.jsx)(r.O, { id: "y47vGS" }), status: "error", duration: 5e3, isClosable: true });
      });
    }, [m, y, S, C, j, e2, u, v]), O = (0, l.useCallback)(() => {
      let e3 = (0, d.lu)(y?.id)((0, n.R)().getState());
      if (e3?.id === "new") k(e3);
      else {
        let { workspaceId: i2, ...s2 } = e3;
        w(s2);
      }
    }, [k, w, y?.id]);
    return { createTheme: k, persistTheme: O, isThemeSaving: p || b };
  }]);
}, 368741, 580139, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(969641), r = e.i(335799), l = e.i(887527), t = e.i(809701), n = e.i(892194), a = e.i(408122);
  let o = [{ value: "none", label: () => a.X._({ id: "EdQY6l" }) }, { value: "inset", label: () => a.X._({ id: "IMcoE-" }) }], d = ({ cardFrame: e2, setCardFrame: a2 }) => {
    let d2 = e2 ?? "none", c2 = (0, n.W)("gray.50", "elevation.1"), h2 = (0, n.W)("gray.600", "gray.400");
    return (0, i.jsx)(r.f, { p: 0.5, isAttached: true, children: o.map((e3) => {
      let r2 = d2 === e3.value;
      return (0, i.jsx)(t.f, { label: e3.label(), placement: "top", children: (0, i.jsx)(s.f, { h: "auto", p: "3", variant: "ghost", bg: r2 ? "blue.50" : c2, textAlign: "left", onClick: () => a2(e3.value), children: (0, i.jsx)(l.f, { maxW: "100%", noOfLines: 1, color: r2 ? "blue.600" : h2, children: e3.label() }) }) }, e3.value);
    }) });
  };
  d.displayName = "CardFramePicker", e.s(["f", 0, d], 368741);
  let c = [{ value: "sm", label: () => a.X._({ id: "4Revpc" }), buttonLabel: () => a.X._({ id: "ZQA8ce" }) }, { value: "md", label: () => a.X._({ id: "agPptk" }), buttonLabel: () => a.X._({ id: "Tmu3kA" }) }, { value: "lg", label: () => a.X._({ id: "k7rCa_" }), buttonLabel: () => a.X._({ id: "SMwD6s" }) }], h = ({ cardPadding: e2, setCardPadding: a2 }) => {
    let o2 = e2 ?? "lg", d2 = (0, n.W)("gray.50", "elevation.1"), h2 = (0, n.W)("gray.600", "gray.400");
    return (0, i.jsx)(r.f, { p: 0.5, isAttached: true, children: c.map((e3) => {
      let r2 = o2 === e3.value;
      return (0, i.jsx)(t.f, { label: e3.label(), placement: "top", children: (0, i.jsx)(s.f, { h: "auto", p: "3", variant: "ghost", bg: r2 ? "blue.50" : d2, textAlign: "left", minW: "14", onClick: () => a2(e3.value), children: (0, i.jsx)(l.f, { maxW: "100%", noOfLines: 1, color: r2 ? "blue.600" : h2, children: e3.buttonLabel() }) }) }, e3.value);
    }) });
  };
  h.displayName = "CardPaddingPicker", e.s(["f", 0, h], 580139);
}, 504205, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(344233), l = e.i(818315), t = e.i(887527), n = e.i(892194), a = e.i(654656), o = e.i(524473), d = e.i(541075);
  e.i(828525);
  var c = e.i(896620), h = e.i(358280), x = e.i(408122), f = e.i(191788), j = e.i(82050);
  e.i(261991);
  var u = e.i(146626), g = e.i(297194), p = e.i(418755), m = e.i(283591), b = e.i(697240);
  e.i(615835);
  var y = e.i(25747), v = e.i(261442), C = e.i(160396);
  let S = "250px", k = ({ imgSrc: e2, fileName: r2, showBackground: a2, isDark: o2, cardHeight: d2 = S }) => {
    let c2 = (0, n.W)("gray.300", "gray.600"), h2 = (0, n.W)("gray.50", "elevation.1"), x2 = (0, n.W)("gray.700", "gray.600"), f2 = (0, n.W)("white", "elevation.2");
    return (0, i.jsxs)(s.f, { border: "1px solid", borderColor: c2, borderRadius: "md", overflow: "hidden", height: d2, display: "flex", flexDirection: "column", children: [(0, i.jsx)(s.f, { background: a2 ? o2 ? x2 : h2 : "transparent", p: 1, flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minH: "0", children: (0, i.jsx)(s.f, { aspectRatio: "1 / 1", width: "100%", height: "100%", maxWidth: "100%", maxHeight: "100%", margin: "auto", children: (0, i.jsx)(l.f, { src: e2, w: "100%", h: "100%", margin: "auto", alt: r2 || "", objectFit: "contain", onMouseDown: v.E }) }) }), r2 && (0, i.jsx)(s.f, { p: 2, bg: f2, flexShrink: 0, children: (0, i.jsx)(t.f, { fontSize: "xs", noOfLines: 1, title: r2, children: r2 }) })] });
  };
  e.s(["f", 0, ({ value: e2, logoImageName: l2, updateValue: t2, onLogoUploadStart: n2, onLogoUploadFail: v2, showDarkBackground: w = false, maxWidth: O = "300px" }) => {
    let [A, _] = (0, f.useState)(null), [T, W] = (0, f.useState)(null), R = "placeholder" == T, I = (0, p.g)(j.n), { currentWorkspace: z } = (0, y.G)(), X = (0, m.V)(I || z?.id);
    return X ? e2 || T ? (0, i.jsx)(a.f, { align: "flex-start", spacing: 4, maxW: O, children: (0, i.jsxs)(s.f, { position: "relative", w: "100%", role: "group", children: [R ? (0, i.jsx)(b.a, { height: S, colorMode: "light" }) : (0, i.jsx)(k, { imgSrc: e2 || T || void 0, fileName: l2, showBackground: !R, isDark: w, cardHeight: S }), A === g.f.Uploading && (0, i.jsx)(b.A, {}), A === g.f.Error && (0, i.jsx)(b.l, {}), A !== g.f.Uploading && (0, i.jsx)(c.f, { label: (0, i.jsx)(h.O, { id: "5ywtDz" }), placement: "top", children: (0, i.jsx)(r.f, { opacity: 0, _groupHover: { opacity: 1 }, color: "red.600", size: "sm", icon: (0, i.jsx)(d.f, { icon: o.LT }), "aria-label": x.X._({ id: "5ywtDz" }), onClick: () => {
      t2(null), _(null);
    }, position: "absolute", top: 2, insetEnd: 2 }) })] }) }) : (0, i.jsx)(s.f, { maxW: O, children: (0, i.jsx)(u.UploadBox, { orgId: X, uploadType: "image", editType: "icon", dropHereText: x.X._({ id: "cmRkd1", values: { 0: "%{browse}" } }), customHeight: S, customFontSize: "sm", onUploadStart: ({ file: e3, tempUrl: i2 }) => {
      _(g.f.Uploading), n2 && n2(), e3.type && (0, C.N)(e3.type) ? W("placeholder") : W(i2);
    }, onUploadSuccess: (e3) => {
      _(g.f.Done), t2(e3), W(null);
    }, onUploadFailed: (e3) => {
      _(g.f.Error), v2 && v2();
    } }) }) : null;
  }]);
}, 777876, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), l = e.i(613616), t = e.i(555145), n = e.i(918228), a = e.i(887527), o = e.i(809701), d = e.i(892194), c = e.i(500425), h = e.i(541075);
  e.i(828525);
  var x = e.i(896620), f = e.i(358280);
  e.s(["x", 0, ({ label: e2, isSelected: t2 = false, type: n2 = "radius", onClick: a2 = () => {
  }, sx: o2 = {} }) => {
    let f2 = (0, d.W)("gray.200", "gray.700"), j = (0, d.W)("gray.200", "gray.600"), u = (0, d.W)("white", "elevation.2"), g = (0, d.W)("gray.50", "elevation.1"), p = (0, d.W)("gray.400", "gray.500");
    return (0, i.jsx)(x.f, { label: e2 ? e2() : "", placement: "top", children: (0, i.jsxs)(r.f, { p: "0", variant: "ghost", bg: t2 ? "trueblue.100" : f2, border: "2px solid", borderColor: t2 ? "trueblue.400" : j, w: "12", h: "12", alignItems: "flex-start", overflow: "hidden", textAlign: "left", onClick: a2, position: "relative", children: ["radius" === n2 && (0, i.jsx)(s.f, { zIndex: "10", bg: u, h: "16", w: "16", position: "absolute", top: "3", right: "3", sx: o2 }), "shadow" === n2 && (0, i.jsx)(s.f, { zIndex: "10", bg: u, h: "16", w: "16", position: "absolute", bottom: "3", left: "3", borderRadius: "sm", sx: o2 }), "block-shadow" === n2 && (0, i.jsx)(s.f, { w: "100%", h: "100%", bg: u, children: (0, i.jsx)(s.f, { zIndex: "10", bg: g, h: "16", w: "16", position: "absolute", bottom: "3", left: "3", borderRadius: "sm", sx: o2 }) }), "card" === n2 && (0, i.jsxs)(l.f, { color: p, alignItems: "center", h: "100%", w: "100%", justifyContent: "center", position: "relative", children: [(0, i.jsx)(h.f, { icon: c.t$ }), (0, i.jsx)(s.f, { position: "absolute", bg: u, zIndex: "10", top: "0", left: "0", bottom: "0", right: "0", sx: o2 })] })] }) });
  }, "R", 0, ({ label: e2, isSelected: a2 = false, type: o2 = "card", onClick: j = () => {
  }, sx: u = {}, children: g }) => {
    let p = (0, d.W)("gray.200", "gray.700"), m = (0, d.W)("gray.200", "gray.600"), b = (0, d.W)("white", "elevation.2"), y = (0, d.W)("gray.600", "gray.400");
    return (0, i.jsx)(x.f, { label: e2 ? e2() : "", placement: "top", children: (0, i.jsx)(r.f, { h: "auto", p: 0, variant: "ghost", onClick: j, children: (0, i.jsxs)(l.f, { h: "14", minH: "14", minW: "88px", position: "relative", overflow: "hidden", alignItems: "center", justifyContent: "center", borderRadius: "md", bg: a2 ? "trueblue.200" : p, border: "2px solid", borderColor: a2 ? "trueblue.400" : m, transitionProperty: "background-color, border-color", transitionDuration: "normal", _hover: { bg: a2 ? void 0 : "trueblue.100", borderColor: a2 ? void 0 : "trueblue.300" }, children: ["layout" === o2 && (0, i.jsx)(n.f, { bg: b, h: "100%", w: "100%", p: "2", children: (0, i.jsx)(t.f, { h: "100%", w: "100%", borderRadius: "md", alignItems: "stretch", spacing: "1", filter: "grayscale(1)", children: [void 0, void 0, void 0].map((e3, s2) => (0, i.jsx)(l.f, { flex: "1", sx: u }, s2)) }) }), "card" === o2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { zIndex: "0", position: "relative", fontSize: "2xl", color: a2 ? "trueblue.600" : y, children: (0, i.jsx)(h.f, { icon: c.t$ }) }), (0, i.jsx)(s.f, { zIndex: "10", bg: b, position: "absolute", left: "-4", borderRadius: "md", bottom: "-4", h: "14", w: "100%", sx: u })] }), "button" === o2 && (0, i.jsx)(r.f, { sx: u, p: 4, size: "sm", variant: "plain", pointerEvents: "none", boxShadow: "none", border: "none", maxW: "100%", transform: "scale(0.8)", children: (0, i.jsx)(f.O, { id: "hxBFty" }) }), g] }) }) });
  }, "P", 0, ({ label: e2, tooltip: s2, isSelected: l2, isCompact: t2, onClick: n2 }) => {
    let c2 = (0, d.W)("gray.50", "elevation.1"), h2 = (0, d.W)("gray.600", "gray.400");
    return (0, i.jsx)(o.f, { label: s2 ? s2() : "", placement: "top", children: (0, i.jsx)(r.f, { h: "auto", p: t2 ? 2 : 3, variant: "ghost", bg: l2 ? "trueblue.50" : c2, textAlign: "left", minW: t2 ? 0 : "14", flex: t2 ? 1 : void 0, onClick: n2, children: e2 && (0, i.jsx)(a.f, { maxW: "100%", noOfLines: 1, fontSize: t2 ? "xs" : void 0, color: l2 ? "trueblue.600" : h2, children: e2 }) }) });
  }]);
}, 143972, (e) => {
  "use strict";
  let i = ["createdBy", "createdTime", "updatedTime", "previewUrl", "docCount", "workspaceId"], s = (e2) => {
    let s2 = { ...e2 };
    for (let e3 of i) delete s2[e3];
    return JSON.parse(JSON.stringify(s2));
  };
  e.s(["Z", 0, (e2) => {
    let i2 = JSON.parse(e2);
    if (!i2 || "object" != typeof i2 || Array.isArray(i2)) throw Error("Theme must be a JSON object");
    if (!i2.config || "object" != typeof i2.config || Array.isArray(i2.config)) throw Error("Theme must have a config object");
    if (!i2.name || "string" != typeof i2.name) throw Error("Theme must have a name");
    return i2;
  }, "a", 0, (e2) => JSON.stringify(s(e2), null, 2), "E", 0, s]);
}, 455684, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(191788), r = e.i(878917), l = e.i(102344), t = e.i(501201);
  let n = (e2) => (0, t.x)(e2) && (0, t.e)(e2);
  e.s(["f", 0, ({ setBackground: e2, background: t2, defaultMessage: a, isDark: o, isValidSource: d, contextualTheme: c }) => {
    let [h, x] = (0, s.useState)("default"), f = r.N[h], j = (0, s.useCallback)((e3) => d ? d(e3) && n(e3) : n(e3), [d]), u = (0, s.useCallback)((i2) => {
      e2({ ...t2, ...i2 });
    }, [t2, e2]);
    return (0, i.jsx)(l.f, { isDark: o, isValidSource: j, defaultMessage: a, currentBackground: t2, currentSource: f, updateCurrentBackground: u, setCurrentSourceKey: x, currentSourceKey: h, editType: "themeBackground", contextualTheme: c });
  }]);
}, 528069, (e) => {
  "use strict";
  var i = e.i(429623);
  e.s(["f", () => i.Y]);
}]);
