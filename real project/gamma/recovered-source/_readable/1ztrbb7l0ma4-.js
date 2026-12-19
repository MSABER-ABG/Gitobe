;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "c6aaf0f0-d939-789d-32d8-4787f95b69ba");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 805580, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(613616), t = e.i(147349);
  e.s(["f", 0, () => (0, i.jsx)(n.f, { className: "full-page-spinner", flex: "1", justifyContent: "center", alignItems: "center", children: (0, i.jsx)(t.f, {}) })]);
}, 124598, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(428683), t = e.i(996651), s = e.i(843946), l = e.i(860686), r = e.i(857051), a = e.i(555145), o = e.i(963912), d = e.i(892194), c = e.i(654656), u = e.i(524473), x = e.i(575084), f = e.i(541075);
  e.i(828525);
  var h = e.i(896620), g = e.i(358280), j = e.i(408122), m = e.i(191788), p = e.i(7301), b = e.i(96889), v = e.i(421143), S = e.i(236850);
  e.i(185340);
  var C = e.i(976154), k = e.i(325059), y = e.i(418755), _ = e.i(722401), w = e.i(497331), O = e.i(802312), X = e.i(969641), W = e.i(335799), z = e.i(918228), I = e.i(887527), T = e.i(620020);
  e.i(144786);
  var A = e.i(275316), R = e.i(195305), L = e.i(853081), M = e.i(618867), N = e.i(844290), G = e.i(233385), D = e.i(931025), E = e.i(834472), P = e.i(507718), K = e.i(987111), B = e.i(726853), F = e.i(955857), Q = e.i(794229), H = e.i(402818), U = e.i(96095), V = e.i(315261), Z = e.i(409539), q = e.i(107948), J = e.i(297391), Y = e.i(583513), $ = e.i(849187), ee = e.i(607663), ei = e.i(180939), en = e.i(979928), et = e.i(349904), es = e.i(641099), el = e.i(268236), er = e.i(534904), ea = e.i(736386);
  e.i(734710);
  var eo = e.i(78387), ed = e.i(885685), ec = e.i(334784), eu = e.i(782457);
  (0, m.memo)(({ canUseStudioMode: e2 }) => {
    let [n2] = (0, G.i)("cardContentType"), t2 = (0, y.g)(M.J), s2 = eu.j.find((e3) => e3.value === n2) || eu.j[0];
    return (0, i.jsx)(ed.f, { label: "slide" === t2 ? (0, i.jsx)(g.O, { id: "r2Z848" }) : (0, i.jsx)(g.O, { id: "zl4csD" }), colorScheme: "blue", icon: x.j4, values: [s2.label()], testId: "card-content-type-settings-group", children: (0, i.jsx)(ex, { canUseStudioMode: e2 }) });
  }).displayName = "CardContentTypeSettingsGroup";
  let ex = (0, m.memo)(({ canUseStudioMode: e2 }) => {
    let [l2, r2] = (0, G.i)("cardContentType"), { openUpsellModal: o2 } = (0, ea.l)(), u2 = (0, d.W)("white", "elevation.2"), x2 = (0, d.W)("blue.50", "blue.900"), h2 = (0, d.W)("blue.50", "blue.900"), j2 = (0, d.W)("gray.200", "gray.700"), p2 = (0, d.W)("gray.600", "gray.400"), b2 = (0, eu.a)(), v2 = (0, y.g)(M.J), S2 = (0, m.useCallback)((i2) => {
      "image" !== i2 || e2 ? r2(i2) : o2({ segmentEvent: eo.o.GAMMA_PRO_UPSELL_CALLOUT_STUDIO_MODE, upsellLocation: "studioMode", targetFeature: ec.j });
    }, [r2, e2, o2]);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: "slide" === v2 ? (0, i.jsx)(g.O, { id: "r2Z848" }) : (0, i.jsx)(g.O, { id: "zl4csD" }) }), (0, i.jsx)(es.f, { role: "radiogroup", columns: { base: 1, sm: b2.length }, spacing: 4, mt: 1, "data-testid": "card-design-mode-settings", children: b2.map((t2) => {
      let s2 = l2 === t2.value;
      return (0, i.jsx)(n.f, { role: "radio", "aria-checked": s2, tabIndex: 0, onClick: () => S2(t2.value), onKeyDown: (e3) => {
        ("Enter" === e3.key || " " === e3.key) && S2(t2.value);
      }, cursor: "pointer", borderWidth: "1px", borderRadius: "md", p: 3, w: "100%", bg: s2 ? x2 : u2, borderColor: s2 ? "blue.600" : j2, boxShadow: s2 ? "outline" : "none", transition: "background-color 120ms ease, border-color 120ms ease", _hover: { bg: s2 ? x2 : h2, borderColor: s2 ? "blue.600" : "blue.400" }, children: (0, i.jsxs)(c.f, { align: "start", spacing: 2, children: [(0, i.jsx)(et.V, { backgroundImage: t2.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", w: "100%", h: "72px", borderRadius: "md", color: "white", children: (0, i.jsx)(f.f, { icon: t2.icon, size: "lg", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(I.f, { fontWeight: "semibold", fontSize: "sm", children: t2.label() }), (0, i.jsx)(el.f, { badge: t2.badge, size: "xs" }), "image" === t2.value && !e2 && (0, i.jsx)(er.D, { product: "pro" })] }), (0, i.jsx)(I.f, { fontSize: "xs", color: p2, mt: -1, children: t2.description() })] }) }, t2.value);
    }) })] });
  });
  ex.displayName = "CardContentTypeSettings";
  var ef = e.i(499240), eh = e.i(205602), eg = e.i(551369);
  let ej = (0, m.memo)(() => {
    let { format: e2, styleTemplate: n2, setStyleTemplate: s2 } = (0, G.J)(), [l2, r2] = (0, G.i)("cardContentType"), a2 = (0, $.S)("aiStudioMode"), o2 = (0, ei.m)(ec.j), d2 = (0, ee.f)(eh.F), u2 = a2 && eu.m.includes(e2), f2 = eu.j.find((e3) => e3.value === l2) || eu.j[0];
    return (0, m.useEffect)(() => {
      ("webpage" === e2 || "document" === e2) && "responsive" !== l2 && r2("responsive");
    }, [e2, l2, r2]), (0, i.jsx)(ed.f, { label: (0, i.jsx)(g.O, { id: "kI1qVD" }), colorScheme: "blue", icon: x.cU, values: [(0, ef.N)(e2) && d2[e2].label(), n2 && en.$[n2]?.label(), u2 && f2.label()], testId: "format-settings-group", children: (0, i.jsxs)(c.f, { spacing: 2, align: "start", children: [(0, i.jsxs)(t.K, { children: [(0, i.jsx)(eh.D, { wrap: true }), n2 && (0, i.jsx)(eg.f, { docFormatType: e2, onSelectStyleTemplate: s2, selectedStyleTemplate: n2 })] }), u2 && (0, i.jsx)(ex, { canUseStudioMode: o2 })] }) });
  });
  ej.displayName = "FormatSettingsGroup";
  var em = e.i(970346), ep = e.i(136458), eb = e.i(689130), ev = e.i(156518), eS = e.i(550530);
  let eC = (0, m.memo)(({ tagsList: e2, onClick: n2 }) => (0, i.jsx)(eS.b, { pb: "2", align: "flex-start", w: "100%", children: e2.map((e3) => (0, i.jsx)(eS.Z, { children: (0, i.jsx)(ev.E, { cursor: "pointer", colorScheme: "purple", boxShadow: "sm", _hover: { color: "white", bg: "purple.600" }, onClick: () => {
    n2(e3.value);
  }, children: e3.label }) }, e3.label)) }));
  eC.displayName = "SettingsTags";
  var ek = e.i(544290);
  let ey = (0, m.memo)(({ onTextModeChange: e2 }) => {
    let [n2] = (0, G.i)("locale"), t2 = n2 ? (0, eb.B)(n2) : null, [s2] = (0, G.i)("textAmount"), [l2] = (0, G.i)("textMode"), r2 = (0, ee.f)(ew), a2 = r2.find((e3) => e3.key === l2)?.label();
    return (0, i.jsx)(ed.f, { label: (0, i.jsx)(g.O, { id: "OuNFIM" }), colorScheme: "blue", icon: x.nD, values: [a2, "preserve" !== l2 && (0, N.V)(s2).label(), "generate" === l2 && t2?.displayName], children: (0, i.jsxs)(c.f, { spacing: 4, alignItems: "stretch", children: [(0, i.jsx)(e_, { onTextModeChange: e2 }), "preserve" !== l2 && (0, i.jsx)(ek.f, { columns: 2 }), "generate" === l2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eX, {}), (0, i.jsx)(ez, {})] }), (0, i.jsx)(eO, {})] }) });
  });
  ey.displayName = "TextSettingsGroup";
  let e_ = ({ onTextModeChange: e2 }) => {
    let [n2, l2] = (0, G.i)("textMode"), r2 = (0, ee.f)(ew);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "OuNFIM" }) }), (0, i.jsx)(W.f, { size: "sm", isAttached: true, width: "100%", children: r2.map((t2) => (0, i.jsx)(h.f, { placement: "top", label: t2.tip(), children: (0, i.jsx)(X.f, { variant: t2.key === n2 ? "plainSelected" : "plain", boxShadow: "none", leftIcon: (0, i.jsx)(f.f, { icon: t2.icon }), onClick: () => {
      e2?.(t2.key), l2(t2.key);
    }, width: "100%", children: t2.label() }) }, t2.label())) })] });
  }, ew = () => [{ label: () => j.X._({ id: "ziAjHi" }), key: "generate", icon: x.XZ, tip: () => j.X._({ id: "8mt5hR" }) }, { label: () => j.X._({ id: "NIvI2q" }), key: "condense", icon: x.ZS, tip: () => j.X._({ id: "owZbal" }) }, { label: () => j.X._({ id: "c0sF7y" }), key: "preserve", icon: x.yG, tip: () => j.X._({ id: "_JkXZq" }) }], eO = () => {
    let [e2, n2] = (0, G.i)("locale"), [, l2] = (0, ep.z)(), r2 = (0, m.useCallback)((e3) => {
      n2(e3), l2(e3);
    }, [n2, l2]), a2 = (0, eb.B)(e2);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "f6Pzgf" }) }), (0, i.jsx)(ep.V, { locale: a2, setLocale: r2, buttonProps: { variant: "plain", size: "sm", width: "100%", textAlign: "start" } })] });
  }, eX = () => {
    let [e2, n2] = (0, G.i)("audience", { debounce: 500 }), l2 = (0, m.useMemo)(() => eW(), []);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "CfNFS9" }) }), (0, i.jsxs)(z.f, { spacing: 3, children: [(0, i.jsx)(o.f, { size: "sm", minH: 16, value: e2, onChange: (e3) => n2(e3.target.value), maxLength: O.o }), (0, i.jsx)(em.f, { in: "" === e2 || null === e2, children: (0, i.jsx)(eC, { tagsList: l2, onClick: (e3) => {
      n2(e3);
    } }) })] })] });
  }, eW = () => [{ label: j.X._({ id: "9N-p-g" }), value: j.X._({ id: "pCuan7" }) }, { label: j.X._({ id: "Y9OrUQ" }), value: j.X._({ id: "no1XFa" }) }, { label: j.X._({ id: "vINKFZ" }), value: j.X._({ id: "H13RWO" }) }, { label: j.X._({ id: "5AIqvu" }), value: j.X._({ id: "hqe36h" }) }, { label: j.X._({ id: "bNrMlq" }), value: j.X._({ id: "kImdWQ" }) }], ez = () => {
    let [e2, n2] = (0, G.i)("tone", { debounce: 500 }), l2 = (0, m.useMemo)(() => eI(), []);
    return (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "uAQyzk" }) }), (0, i.jsxs)(z.f, { spacing: "3", children: [(0, i.jsx)(o.f, { size: "sm", minH: 16, value: e2, onChange: (e3) => n2(e3.target.value), maxLength: O.o }), (0, i.jsx)(em.f, { in: "" === e2 || null === e2, children: (0, i.jsx)(eC, { tagsList: l2, onClick: (e3) => {
      n2(e3);
    } }) })] })] });
  }, eI = () => [{ label: j.X._({ id: "Oojfbh" }), value: j.X._({ id: "L7fEtA" }) }, { label: j.X._({ id: "hzExWo" }), value: j.X._({ id: "F64cR2" }) }, { label: j.X._({ id: "wanXT9" }), value: j.X._({ id: "Gop378" }) }, { label: j.X._({ id: "ChasOQ" }), value: j.X._({ id: "lVYl-I" }) }, { label: j.X._({ id: "wTl0UK" }), value: j.X._({ id: "sFGQvg" }) }, { label: j.X._({ id: "4Nl9R0" }), value: j.X._({ id: "cspP_G" }) }], eT = (0, m.memo)(({ isLoading: e2, onTextModeChange: t2, showThemePicker: s2 }) => {
    let l2 = (0, y.g)(M.o), r2 = (0, d.W)("white", "elevation.2");
    return (0, i.jsxs)(c.f, { flex: "1", overflow: "hidden auto", spacing: 3, align: "start", alignItems: "stretch", transition: "all 300ms ease", opacity: l2 ? 0.75 : 1, pointerEvents: l2 ? "none" : "inherit", cursor: l2 ? "not-allowed" : "default", children: [(0, i.jsxs)(n.f, { fontSize: "sm", children: [(0, i.jsx)(g.O, { id: "Tz0i8g" }), " ", (0, i.jsx)(V.f, { label: (0, i.jsx)(g.O, { id: "FDel_s" }) })] }), e2 ? (0, i.jsxs)(z.f, { children: [(0, i.jsx)(U.f, { height: 16 }), (0, i.jsx)(U.f, { height: 16 }), (0, i.jsx)(U.f, { height: 16 })] }) : (0, i.jsxs)(Q.f, { allowMultiple: true, defaultIndex: [0, 1], allowToggle: true, as: z.f, w: "100%", bg: r2, borderRadius: "lg", overflow: "hidden", spacing: 0, divider: (0, i.jsx)(H.f, {}), boxShadow: "sm", children: [(0, i.jsx)(ey, { onTextModeChange: t2 }), (0, i.jsx)(q.o, { showThemePicker: s2, context: J.Z.GENERATOR }), (0, i.jsx)(ej, {})] }), (0, i.jsx)(n.f, { display: { base: "none", lg: "block" }, children: (0, i.jsx)(eA, {}) })] });
  });
  eT.displayName = "AIGeneratorSettings";
  let eA = (0, m.memo)(() => {
    let e2 = (0, y.g)(M.s), { maxTokens: n2 } = (0, Y.p)();
    return (0, i.jsx)(Z.f, { charCount: e2, max: n2, shouldShow: true });
  });
  eA.displayName = "AIGeneratorCharacterCount";
  var eR = e.i(37425), eL = e.i(529511);
  let eM = (0, m.memo)(() => {
    let [e2, n2] = (0, G.$)(), t2 = (0, m.useCallback)((e3) => n2(e3.target.value), [n2]), s2 = (0, m.useRef)(null), l2 = (0, d.W)("white", "elevation.2");
    return (0, i.jsx)(p.f, { ref: s2, initialHeight: "20", value: e2 || "", onChange: t2, bg: l2, placeholder: j.X._({ id: "LLAa_9" }), maxLength: O.n });
  });
  eM.displayName = "PromptInput";
  let eN = (0, m.memo)(() => (0, i.jsx)(_.Q, { children: (0, i.jsx)(eG, {}) }));
  eN.displayName = "AIGeneratorPage";
  let eG = (0, m.memo)(() => {
    let [e2, _2] = (0, m.useState)("outline"), { themeSelectionMode: Q2, isInModal: H2 } = (0, b.w)(), U2 = (0, y.t)(), V2 = (0, y.g)(M.K) === C.ee.Generate, Z2 = (0, y.g)(M.k), q2 = (0, y.g)(M.r), J2 = (0, m.useCallback)((e3) => {
      U2((0, M.M)(e3.target.value));
    }, [U2]), Y2 = (0, d.W)("white", "elevation.2"), $2 = (0, d.W)("gray.50", "elevation.1"), ee2 = (0, k.i)() ? x.eI : x.t6, ei2 = (0, k.i)() ? u.t6 : u.eI, en2 = (0, y.g)(M.a), et2 = (0, y.g)(M.L);
    (0, m.useEffect)(() => () => {
      U2((0, M.f)());
    }, [U2]);
    let es2 = (0, m.useCallback)(() => {
      _2("outline");
    }, []), el2 = (0, m.useRef)(false), { isAddingBreaks: er2, canAddBreaks: ea2, canRemoveBreaks: eo2, removeSectionBreaks: ed2, addSectionBreaks: ec2, onChangeMode: eu2, attemptAutoSplitAbort: ex2 } = (() => {
      let [e3, t2] = (0, m.useState)(false), [s2, l2] = (0, G.i)("editorMode"), r2 = (0, G.p)(), a2 = (0, G.u)(), o2 = (0, y.g)(M.A), c2 = (0, y.g)(M.y), u2 = (0, T.f)(), h2 = (0, m.useRef)(null), g2 = (0, m.useRef)(true), p2 = (0, m.useRef)(null), b2 = (0, m.useRef)(false), v2 = (0, d.W)("green.100", "green.800"), S2 = (0, d.W)("trueblue.100", "trueblue.800"), C2 = (0, d.W)("blackAlpha.800", "whiteAlpha.800"), k2 = (0, y.g)(M.o);
      (0, m.useEffect)(() => {
        k2 && h2.current && (u2.close(h2.current), h2.current = null);
      }, [u2, k2]), (0, m.useEffect)(() => () => {
        g2.current = false, h2.current && (u2.close(h2.current), h2.current = null);
      }, []);
      let _3 = (0, m.useCallback)(() => {
        let e4 = (0, y.R)().getState(), t3 = (0, M.g)(e4), s3 = (0, M.z)("aiSplitCardCount")(e4);
        r2(t3.replace(/\n---\n/g, "\n\n").replace(/\n{3,}/g, "\n\n")), a2({ aiSplitCardCount: null });
        let l3 = j.X._({ id: "gSQOxD" }), o3 = j.X._({ id: "jpA4hO" }), d2 = j.X._({ id: "9uI_rE" }), c3 = j.X._({ id: "DPfwMq" }), h3 = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: v2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsx)(n.f, { color: "green.600", fontSize: "xl", children: (0, i.jsx)(f.f, { icon: x.BV }) }), (0, i.jsxs)(n.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: l3 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: C2, children: o3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { size: "md", variant: "solid", onClick: () => u2.close(h3), rightIcon: (0, i.jsx)(f.f, { icon: x.Le }), children: c3 }), (0, i.jsx)(X.f, { size: "md", colorScheme: "gray", variant: "ghost", onClick: () => {
          r2(t3), a2({ aiSplitCardCount: s3 }), u2.close(h3);
        }, children: d2 })] })] }), status: "success", duration: 5e3, position: "top", containerStyle: { maxW: "none" } });
      }, [r2, u2, v2, C2, a2]), w2 = (0, m.useCallback)(async (e4, o3 = false) => {
        t2(true), h2.current && (u2.close(h2.current), h2.current = null), l2("structured");
        let d2 = (0, y.R)().getState(), c3 = (0, M.h)(d2);
        o3 && (b2.current = false), p2.current = u2({ title: j.X._({ id: "P0CwEw" }), status: "loading", colorScheme: "gray", duration: 1e4, position: "top" });
        let m2 = A.h.get("splitSectionsModel"), S3 = await (0, L.Y)({ promptKey: "SplitSections", variables: { input: e4, model: m2 }, workspaceId: (0, R.x)(), interactionId: c3 });
        if (!S3) throw Error("Response is undefined");
        if (o3 && b2.current) return;
        if (p2.current && (u2.close(p2.current), p2.current = null), !g2.current) return void t2(false);
        r2(S3), a2({ aiSplitCardCount: (0, N.H)(S3) });
        let k3 = (0, M.J)((0, y.R)().getState()), _4 = "slide" === k3 ? j.X._({ id: "guVSmm" }) : j.X._({ id: "K_nLuk" }), w3 = "slide" === k3 ? j.X._({ id: "dMuJcr" }) : j.X._({ id: "OW1kUE" }), O3 = j.X._({ id: "9uI_rE" }), T2 = j.X._({ id: "DPfwMq" }), G2 = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: v2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsx)(n.f, { color: "green.600", fontSize: "xl", children: (0, i.jsx)(f.f, { icon: x.BV }) }), (0, i.jsxs)(n.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: _4 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: C2, children: w3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { size: "md", variant: "solid", onClick: () => u2.close(G2), rightIcon: (0, i.jsx)(f.f, { icon: x.Le }), children: T2 }), (0, i.jsx)(X.f, { size: "md", colorScheme: "gray", variant: "ghost", onClick: () => {
          r2(e4), a2({ aiSplitCardCount: null }), l2(s2), u2.close(G2);
        }, children: O3 })] })] }), status: "success", duration: 5e3, position: "top", containerStyle: { maxW: "none" } });
        t2(false);
      }, [s2, r2, l2, u2, v2, C2, a2]), O2 = (0, m.useCallback)(() => {
        let t3 = (0, y.R)().getState();
        h2.current && (u2.close(h2.current), h2.current = null);
        let s3 = (0, M.g)(t3);
        if (!((0, M.A)(t3) && !e3 && !s3.includes("---"))) return;
        let l3 = "slide" === (0, M.J)(t3) ? j.X._({ id: "0Hj0-J" }) : j.X._({ id: "Id1zOJ" }), r3 = j.X._({ id: "-JxrYy" }), a3 = j.X._({ id: "goXuxS" }), o3 = j.X._({ id: "6Uau97" });
        h2.current = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: S2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: l3 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: C2, children: r3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { variant: "solid", size: "md", onClick: () => {
          w2(s3), u2.close(h2.current);
        }, children: a3 }), (0, i.jsx)(X.f, { variant: "plain", size: "md", onClick: () => {
          u2.close(h2.current);
        }, children: o3 })] })] }), status: "info", duration: 8e3, position: "top" });
      }, [w2, u2, e3, S2, C2]);
      return { addSectionBreaks: w2, isAddingBreaks: e3, canAddBreaks: o2, canRemoveBreaks: c2, removeSectionBreaks: _3, onChangeMode: O2, attemptAutoSplitAbort: (0, m.useCallback)(() => {
        b2.current = true, p2.current && (u2.close(p2.current), p2.current = null), t2(false);
      }, [u2]) };
    })(), ef2 = (0, y.Q)(), eh2 = (0, y.g)(M.B), eg2 = (0, m.useCallback)(() => {
      if (!el2.current) {
        let e3 = (0, M.g)(ef2.getState());
        e3.includes("---") || er2 || ec2(e3, true), el2.current = true;
      }
    }, [ec2, ef2, er2]), ej2 = (0, m.useCallback)((e3) => {
      "preserve" === e3 ? eg2() : ex2();
    }, [eg2, ex2]);
    (0, m.useEffect)(() => {
      eh2 && (eg2(), U2((0, M.Q)(false)));
    }, []);
    let em2 = "theme" === e2 ? void 0 : (0, i.jsx)(g.O, { id: "opD9db" });
    return (0, i.jsxs)(E.y, { children: [(0, i.jsx)(K.f, { isBackButtonLoading: H2 && (en2 || et2), onClick: "theme" === e2 ? es2 : void 0, navIconOverride: "theme" === e2 ? ei2 : void 0, navLabelOverride: "theme" === e2 ? (0, i.jsx)(g.O, { id: "iH8pgl" }) : void 0, styleProps: "theme" === e2 ? { position: "absolute" } : void 0, pageTitle: em2, rightItem: "outline" === e2 ? (0, i.jsx)(F.f, {}) : void 0 }), "outline" === e2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(l.f, { templateAreas: { base: `"overrideWarning" 
                   "settings" 
                   "editor"
                   "tips-instructions"`, md: `"overrideWarning overrideWarning"
                   "settings editor"
                   "tips-instructions editor"`, xl: `". overrideWarning ." 
                 "settings editor tips-instructions" 
                 "settings editor tips-instructions"` }, gridTemplateColumns: { base: "1fr", md: "2fr 3fr", xl: "3fr 6fr 3fr" }, gridTemplateRows: { base: "auto", md: "auto auto 1fr", xl: "auto" }, gap: 4, mx: "auto", alignItems: "flex-start", p: { base: 4, lg: 6 }, pt: { base: 4, lg: 4 }, maxW: "1800px", children: [(0, i.jsx)(r.f, { area: "overrideWarning", children: (0, i.jsx)(B.f, {}) }), (0, i.jsx)(r.f, { area: "settings", alignSelf: "start", children: (0, i.jsx)(eT, { isLoading: false, onTextModeChange: ej2, showThemePicker: "condensed" === Q2 }) }), (0, i.jsx)(r.f, { area: "editor", h: "100%", children: (0, i.jsx)(c.f, { spacing: 2, align: "stretch", minW: "0", h: "100%", children: (0, i.jsx)(P.f, { hideSectionBreaks: true, showTopbar: true, showAddBreaks: true, enableModes: true, containerProps: { minH: { base: "40vh", lg: "60vh" }, fontSize: "16px" }, showContentTip: true, isAddingBreaks: er2, canAddBreaks: ea2, canRemoveBreaks: eo2, removeSectionBreaks: ed2, addSectionBreaks: ec2, onChangeMode: eu2 }) }) }), (0, i.jsx)(r.f, { area: "tips-instructions", children: (0, i.jsxs)(c.f, { spacing: 3, align: "stretch", children: [V2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(t.K, { children: [(0, i.jsxs)(a.f, { as: s.f, fontSize: "sm", mb: "3", spacing: 1, children: [(0, i.jsx)(g.O, { id: "W9uQXX" }), (0, i.jsx)(h.f, { label: j.X._({ id: "7GWvy0" }), children: (0, i.jsx)(f.f, { size: "sm", icon: u.Yy }) })] }), (0, i.jsx)(o.f, { value: Z2, readOnly: true, bg: $2, opacity: 0.8, cursor: "default", resize: "none", minH: "80px", maxH: "150px", overflow: "auto", _hover: { bg: $2 }, _focus: { bg: $2, borderColor: "inherit", boxShadow: "none" } })] }), (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", mb: "3", children: (0, i.jsx)(g.O, { id: "G57-qO" }) }), (0, i.jsx)(p.f, { initialHeight: "20", value: q2, onChange: J2, bg: Y2, placeholder: j.X._({ id: "LLAa_9" }), maxLength: O.n })] })] }) : (0, i.jsxs)(t.K, { children: [(0, i.jsx)(s.f, { fontSize: "sm", mb: "3", children: (0, i.jsx)(g.O, { id: "G57-qO" }) }), (0, i.jsx)(eM, {})] }), (0, i.jsx)(D.x, {})] }) })] }), (0, i.jsx)(n.f, { height: "20vh" }), " ", (0, i.jsx)(w.C, { children: (0, i.jsx)(eL.f, { cta: "fullPage" === Q2 ? (0, i.jsx)(eR.f, { arrowIcon: ee2, onClick: () => _2("theme"), isBlocked: er2 }) : (0, i.jsx)(S.f, { children: (0, i.jsx)(g.O, { id: "ziAjHi" }) }) }) })] }) : "theme" === e2 ? (0, i.jsx)(v.f, {}) : null] });
  });
  eG.displayName = "AIGeneratorPageInner", e.s(["f", 0, eN], 124598);
}, 828511, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(613616), t = e.i(191788), s = e.i(805580), l = e.i(921679), r = e.i(203828), a = e.i(618867);
  e.i(185340);
  var o = e.i(727961), d = e.i(418755), c = e.i(96889);
  let u = (e2) => {
    let i2 = (0, l.default)(e2);
    return i2.settings.textMode || (i2.settings.preserveText ? i2.settings.textMode = "preserve" : i2.settings.textMode = "generate", delete i2.settings.preserveText), i2;
  }, x = (0, t.memo)(({ id: e2, children: l2 }) => {
    let { isLoading: x2 } = (({ id: e3 }) => {
      let i2 = (0, r.useRouter)(), n2 = (0, d.t)(), s2 = (0, d.Q)(), { goToScreen: l3 } = (0, c.w)(), [x3, f] = (0, t.useState)(true), [h] = (0, o.TI)({ variables: { id: e3 } });
      return (0, t.useEffect)(() => {
        i2 && s2 && h && h().then(({ data: e4 }) => {
          if (e4?.docGeneration) return e4.docGeneration;
          throw Error("Could not load docGeneration");
        }).then((e4) => {
          let i3;
          n2((0, a.d)({ ...i3 = e4, docGenerateInputs: i3.docGenerateInputs.map(u), draftInput: i3.draftInput ? u(i3.draftInput) : void 0, templateDocId: i3.templateDocId })), f(false);
        }).catch(() => {
          l3("createWithAI");
        });
      }, [n2, h, l3, i2, s2]), { isLoading: x3 };
    })({ id: e2 });
    return x2 ? (0, i.jsx)(n.f, { background: "gradient.sky", w: "100%", h: "100%", flex: 1, alignSelf: "center", children: (0, i.jsx)(s.f, {}) }) : (0, i.jsx)(i.Fragment, { children: l2 });
  });
  x.displayName = "LoadDocGenerationPage", e.s(["f", 0, x], 828511);
}, 726853, 955857, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(428683), t = e.i(969641), s = e.i(970346), l = e.i(555145), r = e.i(918228), a = e.i(887527), o = e.i(892194), d = e.i(524473), c = e.i(541075), u = e.i(358280), x = e.i(191788), f = e.i(233385), h = e.i(618867), g = e.i(418755);
  let j = (0, x.memo)(() => {
    let e2 = (0, g.t)(), j2 = (0, g.Q)(), m2 = (0, g.g)(h.Z), p2 = (0, g.g)(h.v), b2 = (0, g.g)(h.o), v2 = (0, o.W)("white", "elevation.2"), S2 = (0, f.G)(), C2 = (0, x.useCallback)(() => {
      let i2 = (0, h.T)(j2.getState()).find((e3) => e3.isDraft);
      i2 && e2((0, h.R)({ num: i2.num }));
    }, [e2, j2]);
    return (0, i.jsx)(n.f, { children: m2 && (0, i.jsx)(s.f, { in: b2, children: (0, i.jsxs)(r.f, { direction: { base: "column", md: "row" }, alignItems: { base: "stretch", md: "center" }, spacing: 4, bg: v2, p: "4", borderRadius: "lg", boxShadow: "sm", children: [(0, i.jsxs)(l.f, { flex: "1", children: [(0, i.jsx)(c.f, { icon: d.a7 }), (0, i.jsxs)(r.f, { spacing: 0, children: [(0, i.jsx)(a.f, { fontWeight: "600", fontSize: "lg", children: (0, i.jsx)(u.O, { id: "YU_AK-", values: { 0: p2?.num } }) }), (0, i.jsx)(a.f, { children: (0, i.jsx)(u.O, { id: "eaQ-pN" }) })] })] }), (0, i.jsx)(t.f, { variant: "solid", onClick: S2, children: (0, i.jsx)(u.O, { id: "u52q7m" }) }), (0, i.jsx)(t.f, { onClick: C2, variant: "plain", children: (0, i.jsx)(u.O, { id: "dEgA5A" }) })] }) }) });
  });
  j.displayName = "OverrideDraftWarning", e.s(["f", 0, j], 726853);
  var m = e.i(335799), p = e.i(344233), b = e.i(721455), v = e.i(148318), S = e.i(826480), C = e.i(182895), k = e.i(704273), y = e.i(259658), _ = e.i(935020);
  e.i(828525);
  var w = e.i(896620), O = e.i(418588), X = e.i(949125), W = h, z = e.i(929508);
  let I = (0, x.memo)(({ selectContent: e2 = W.g }) => {
    let s2 = (0, g.Q)(), l2 = (0, g.t)(), r2 = (0, f.p)(), h2 = (0, g.g)(W.T, (e3, i2) => (0, X.default)(e3, i2)), { hideTooltips: j2, GammaTooltipHiderContext: I2 } = (0, O.r)(), T = (0, g.g)(W.Z), A = { size: "sm", variant: "ghost", colorScheme: "gray", color: (0, o.W)("gray.700", "gray.300") }, R = (0, o.W)("whiteAlpha.500", "whiteAlpha.200"), L = (0, x.useCallback)(() => {
      l2((0, W.I)()), r2(e2(s2.getState()), false), (0, z.W)({ changeType: "next" });
    }, [l2, e2, r2, s2]), M = (0, x.useCallback)(() => {
      l2((0, W.n)()), r2(e2(s2.getState()), false), (0, z.W)({ changeType: "prev" });
    }, [l2, e2, r2, s2]), N = (0, x.useCallback)((i2) => {
      l2((0, W.R)({ num: i2 })), r2(e2(s2.getState()), false), (0, z.W)({ changeType: "load", version: i2 });
    }, [l2, e2, r2, s2]);
    if (0 === h2.length) return null;
    let G = h2.findIndex((e3) => e3.isCurrent), D = h2[G], E = G < h2.length - 1;
    return T ? (0, i.jsxs)(m.f, { isAttached: true, bg: R, borderRadius: "md", children: [(0, i.jsx)(p.f, { display: { base: "none", md: "inline-flex" }, isDisabled: !(G > 0), "aria-label": "previous version", onClick: M, ...A, icon: (0, i.jsx)(c.f, { icon: d.GZ, fixedWidth: true }) }), (0, i.jsxs)(b.k, { closeOnSelect: true, children: [(0, i.jsx)(I2, { children: (0, i.jsx)(w.f, { label: `Version ${D.num} ${D.isDraft ? "(current draft)" : ""}`, closeOnClick: false, children: (0, i.jsx)(v.f, { colorScheme: "gray", minW: "10", size: "sm", as: t.f, variant: "ghost", onClick: () => {
      j2();
    }, children: D.num }) }) }), (0, i.jsx)(_.f, { children: (0, i.jsxs)(k.f, { maxW: "260px", children: [(0, i.jsx)(y.f, { title: "Version history", type: "radio", value: String(D.num), children: [...h2].reverse().map((e3, n2) => (0, i.jsx)(C.f, { value: String(e3.num), onClick: () => {
      N(e3.num), setTimeout(() => {
        j2();
      }, 0);
    }, children: (0, i.jsxs)(a.f, { children: ["Version ", e3.num, " ", e3.isDraft && "(current draft)"] }) }, n2)) }), (0, i.jsx)(S.f, {}), (0, i.jsx)(n.f, { py: 1, px: 2, children: (0, i.jsx)(a.f, { fontSize: "xs", children: (0, i.jsx)(u.O, { id: "gdzgeC" }) }) })] }) })] }), (0, i.jsx)(p.f, { display: { base: "none", md: "inline-flex" }, isDisabled: !E, onClick: L, "aria-label": "next version", ...A, icon: (0, i.jsx)(c.f, { icon: d.z1, fixedWidth: true }) })] }) : null;
  });
  I.displayName = "VersionSwitcher", e.s(["f", 0, I], 955857);
}]);
