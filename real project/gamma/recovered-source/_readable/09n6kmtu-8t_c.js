;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "53aeed43-849d-ccc1-b8d5-a645b0342f21");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 805580, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(613616), n = e.i(147349);
  e.s(["f", 0, () => (0, i.jsx)(s.f, { className: "full-page-spinner", flex: "1", justifyContent: "center", alignItems: "center", children: (0, i.jsx)(n.f, {}) })]);
}, 124598, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(996651), t = e.i(843946), r = e.i(860686), l = e.i(857051), a = e.i(555145), o = e.i(963912), d = e.i(892194), c = e.i(654656), u = e.i(524473), x = e.i(575084), f = e.i(541075);
  e.i(828525);
  var h = e.i(896620), g = e.i(358280), j = e.i(408122), m = e.i(191788), p = e.i(7301), b = e.i(96889), v = e.i(421143), S = e.i(236850);
  e.i(185340);
  var y = e.i(976154), C = e.i(325059), k = e.i(418755), O = e.i(722401), _ = e.i(497331), w = e.i(802312), X = e.i(969641), W = e.i(335799), z = e.i(918228), I = e.i(887527), A = e.i(620020);
  e.i(144786);
  var T = e.i(275316), L = e.i(195305), R = e.i(853081), M = e.i(618867), N = e.i(844290), G = e.i(233385), E = e.i(931025), D = e.i(834472), P = e.i(507718), F = e.i(987111), B = e.i(726853), K = e.i(955857), Q = e.i(794229), U = e.i(402818), H = e.i(96095), V = e.i(315261), Z = e.i(409539), J = e.i(107948), q = e.i(297391), Y = e.i(583513), $ = e.i(849187), ee = e.i(607663), ei = e.i(180939), es = e.i(979928), en = e.i(349904), et = e.i(641099), er = e.i(268236), el = e.i(534904), ea = e.i(736386);
  e.i(734710);
  var eo = e.i(78387), ed = e.i(885685), ec = e.i(334784), eu = e.i(782457);
  (0, m.memo)(({ canUseStudioMode: e2 }) => {
    let [s2] = (0, G.i)("cardContentType"), n2 = (0, k.g)(M.J), t2 = eu.j.find((e3) => e3.value === s2) || eu.j[0];
    return (0, i.jsx)(ed.f, { label: "slide" === n2 ? (0, i.jsx)(g.O, { id: "r2Z848" }) : (0, i.jsx)(g.O, { id: "zl4csD" }), colorScheme: "blue", icon: x.j4, values: [t2.label()], testId: "card-content-type-settings-group", children: (0, i.jsx)(ex, { canUseStudioMode: e2 }) });
  }).displayName = "CardContentTypeSettingsGroup";
  let ex = (0, m.memo)(({ canUseStudioMode: e2 }) => {
    let [r2, l2] = (0, G.i)("cardContentType"), { openUpsellModal: o2 } = (0, ea.l)(), u2 = (0, d.W)("white", "elevation.2"), x2 = (0, d.W)("blue.50", "blue.900"), h2 = (0, d.W)("blue.50", "blue.900"), j2 = (0, d.W)("gray.200", "gray.700"), p2 = (0, d.W)("gray.600", "gray.400"), b2 = (0, eu.a)(), v2 = (0, k.g)(M.J), S2 = (0, m.useCallback)((i2) => {
      "image" !== i2 || e2 ? l2(i2) : o2({ segmentEvent: eo.o.GAMMA_PRO_UPSELL_CALLOUT_STUDIO_MODE, upsellLocation: "studioMode", targetFeature: ec.j });
    }, [l2, e2, o2]);
    return (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", children: "slide" === v2 ? (0, i.jsx)(g.O, { id: "r2Z848" }) : (0, i.jsx)(g.O, { id: "zl4csD" }) }), (0, i.jsx)(et.f, { role: "radiogroup", columns: { base: 1, sm: b2.length }, spacing: 4, mt: 1, "data-testid": "card-design-mode-settings", children: b2.map((n2) => {
      let t2 = r2 === n2.value;
      return (0, i.jsx)(s.f, { role: "radio", "aria-checked": t2, tabIndex: 0, onClick: () => S2(n2.value), onKeyDown: (e3) => {
        ("Enter" === e3.key || " " === e3.key) && S2(n2.value);
      }, cursor: "pointer", borderWidth: "1px", borderRadius: "md", p: 3, w: "100%", bg: t2 ? x2 : u2, borderColor: t2 ? "blue.600" : j2, boxShadow: t2 ? "outline" : "none", transition: "background-color 120ms ease, border-color 120ms ease", _hover: { bg: t2 ? x2 : h2, borderColor: t2 ? "blue.600" : "blue.400" }, children: (0, i.jsxs)(c.f, { align: "start", spacing: 2, children: [(0, i.jsx)(en.V, { backgroundImage: n2.image.src, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", w: "100%", h: "72px", borderRadius: "md", color: "white", children: (0, i.jsx)(f.f, { icon: n2.icon, size: "lg", style: { filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.55))" } }) }), (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(I.f, { fontWeight: "semibold", fontSize: "sm", children: n2.label() }), (0, i.jsx)(er.f, { badge: n2.badge, size: "xs" }), "image" === n2.value && !e2 && (0, i.jsx)(el.D, { product: "pro" })] }), (0, i.jsx)(I.f, { fontSize: "xs", color: p2, mt: -1, children: n2.description() })] }) }, n2.value);
    }) })] });
  });
  ex.displayName = "CardContentTypeSettings";
  var ef = e.i(499240), eh = e.i(205602), eg = e.i(551369);
  let ej = (0, m.memo)(() => {
    let { format: e2, styleTemplate: s2, setStyleTemplate: t2 } = (0, G.J)(), [r2, l2] = (0, G.i)("cardContentType"), a2 = (0, $.S)("aiStudioMode"), o2 = (0, ei.m)(ec.j), d2 = (0, ee.f)(eh.F), u2 = a2 && eu.m.includes(e2), f2 = eu.j.find((e3) => e3.value === r2) || eu.j[0];
    return (0, m.useEffect)(() => {
      ("webpage" === e2 || "document" === e2) && "responsive" !== r2 && l2("responsive");
    }, [e2, r2, l2]), (0, i.jsx)(ed.f, { label: (0, i.jsx)(g.O, { id: "kI1qVD" }), colorScheme: "blue", icon: x.cU, values: [(0, ef.N)(e2) && d2[e2].label(), s2 && es.$[s2]?.label(), u2 && f2.label()], testId: "format-settings-group", children: (0, i.jsxs)(c.f, { spacing: 2, align: "start", children: [(0, i.jsxs)(n.K, { children: [(0, i.jsx)(eh.D, { wrap: true }), s2 && (0, i.jsx)(eg.f, { docFormatType: e2, onSelectStyleTemplate: t2, selectedStyleTemplate: s2 })] }), u2 && (0, i.jsx)(ex, { canUseStudioMode: o2 })] }) });
  });
  ej.displayName = "FormatSettingsGroup";
  var em = e.i(970346), ep = e.i(136458), eb = e.i(689130), ev = e.i(156518), eS = e.i(550530);
  let ey = (0, m.memo)(({ tagsList: e2, onClick: s2 }) => (0, i.jsx)(eS.b, { pb: "2", align: "flex-start", w: "100%", children: e2.map((e3) => (0, i.jsx)(eS.Z, { children: (0, i.jsx)(ev.E, { cursor: "pointer", colorScheme: "purple", boxShadow: "sm", _hover: { color: "white", bg: "purple.600" }, onClick: () => {
    s2(e3.value);
  }, children: e3.label }) }, e3.label)) }));
  ey.displayName = "SettingsTags";
  var eC = e.i(544290);
  let ek = (0, m.memo)(({ onTextModeChange: e2 }) => {
    let [s2] = (0, G.i)("locale"), n2 = s2 ? (0, eb.B)(s2) : null, [t2] = (0, G.i)("textAmount"), [r2] = (0, G.i)("textMode"), l2 = (0, ee.f)(e_), a2 = l2.find((e3) => e3.key === r2)?.label();
    return (0, i.jsx)(ed.f, { label: (0, i.jsx)(g.O, { id: "OuNFIM" }), colorScheme: "blue", icon: x.nD, values: [a2, "preserve" !== r2 && (0, N.V)(t2).label(), "generate" === r2 && n2?.displayName], children: (0, i.jsxs)(c.f, { spacing: 4, alignItems: "stretch", children: [(0, i.jsx)(eO, { onTextModeChange: e2 }), "preserve" !== r2 && (0, i.jsx)(eC.f, { columns: 2 }), "generate" === r2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eX, {}), (0, i.jsx)(ez, {})] }), (0, i.jsx)(ew, {})] }) });
  });
  ek.displayName = "TextSettingsGroup";
  let eO = ({ onTextModeChange: e2 }) => {
    let [s2, r2] = (0, G.i)("textMode"), l2 = (0, ee.f)(e_);
    return (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "OuNFIM" }) }), (0, i.jsx)(W.f, { size: "sm", isAttached: true, width: "100%", children: l2.map((n2) => (0, i.jsx)(h.f, { placement: "top", label: n2.tip(), children: (0, i.jsx)(X.f, { variant: n2.key === s2 ? "plainSelected" : "plain", boxShadow: "none", leftIcon: (0, i.jsx)(f.f, { icon: n2.icon }), onClick: () => {
      e2?.(n2.key), r2(n2.key);
    }, width: "100%", children: n2.label() }) }, n2.label())) })] });
  }, e_ = () => [{ label: () => j.X._({ id: "ziAjHi" }), key: "generate", icon: x.XZ, tip: () => j.X._({ id: "8mt5hR" }) }, { label: () => j.X._({ id: "NIvI2q" }), key: "condense", icon: x.ZS, tip: () => j.X._({ id: "owZbal" }) }, { label: () => j.X._({ id: "c0sF7y" }), key: "preserve", icon: x.yG, tip: () => j.X._({ id: "_JkXZq" }) }], ew = () => {
    let [e2, s2] = (0, G.i)("locale"), [, r2] = (0, ep.z)(), l2 = (0, m.useCallback)((e3) => {
      s2(e3), r2(e3);
    }, [s2, r2]), a2 = (0, eb.B)(e2);
    return (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "f6Pzgf" }) }), (0, i.jsx)(ep.V, { locale: a2, setLocale: l2, buttonProps: { variant: "plain", size: "sm", width: "100%", textAlign: "start" } })] });
  }, eX = () => {
    let [e2, s2] = (0, G.i)("audience", { debounce: 500 }), r2 = (0, m.useMemo)(() => eW(), []);
    return (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "CfNFS9" }) }), (0, i.jsxs)(z.f, { spacing: 3, children: [(0, i.jsx)(o.f, { size: "sm", minH: 16, value: e2, onChange: (e3) => s2(e3.target.value), maxLength: w.o }), (0, i.jsx)(em.f, { in: "" === e2 || null === e2, children: (0, i.jsx)(ey, { tagsList: r2, onClick: (e3) => {
      s2(e3);
    } }) })] })] });
  }, eW = () => [{ label: j.X._({ id: "9N-p-g" }), value: j.X._({ id: "pCuan7" }) }, { label: j.X._({ id: "Y9OrUQ" }), value: j.X._({ id: "no1XFa" }) }, { label: j.X._({ id: "vINKFZ" }), value: j.X._({ id: "H13RWO" }) }, { label: j.X._({ id: "5AIqvu" }), value: j.X._({ id: "hqe36h" }) }, { label: j.X._({ id: "bNrMlq" }), value: j.X._({ id: "kImdWQ" }) }], ez = () => {
    let [e2, s2] = (0, G.i)("tone", { debounce: 500 }), r2 = (0, m.useMemo)(() => eI(), []);
    return (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(g.O, { id: "uAQyzk" }) }), (0, i.jsxs)(z.f, { spacing: "3", children: [(0, i.jsx)(o.f, { size: "sm", minH: 16, value: e2, onChange: (e3) => s2(e3.target.value), maxLength: w.o }), (0, i.jsx)(em.f, { in: "" === e2 || null === e2, children: (0, i.jsx)(ey, { tagsList: r2, onClick: (e3) => {
      s2(e3);
    } }) })] })] });
  }, eI = () => [{ label: j.X._({ id: "Oojfbh" }), value: j.X._({ id: "L7fEtA" }) }, { label: j.X._({ id: "hzExWo" }), value: j.X._({ id: "F64cR2" }) }, { label: j.X._({ id: "wanXT9" }), value: j.X._({ id: "Gop378" }) }, { label: j.X._({ id: "ChasOQ" }), value: j.X._({ id: "lVYl-I" }) }, { label: j.X._({ id: "wTl0UK" }), value: j.X._({ id: "sFGQvg" }) }, { label: j.X._({ id: "4Nl9R0" }), value: j.X._({ id: "cspP_G" }) }], eA = (0, m.memo)(({ isLoading: e2, onTextModeChange: n2, showThemePicker: t2 }) => {
    let r2 = (0, k.g)(M.o), l2 = (0, d.W)("white", "elevation.2");
    return (0, i.jsxs)(c.f, { flex: "1", overflow: "hidden auto", spacing: 3, align: "start", alignItems: "stretch", transition: "all 300ms ease", opacity: r2 ? 0.75 : 1, pointerEvents: r2 ? "none" : "inherit", cursor: r2 ? "not-allowed" : "default", children: [(0, i.jsxs)(s.f, { fontSize: "sm", children: [(0, i.jsx)(g.O, { id: "Tz0i8g" }), " ", (0, i.jsx)(V.f, { label: (0, i.jsx)(g.O, { id: "FDel_s" }) })] }), e2 ? (0, i.jsxs)(z.f, { children: [(0, i.jsx)(H.f, { height: 16 }), (0, i.jsx)(H.f, { height: 16 }), (0, i.jsx)(H.f, { height: 16 })] }) : (0, i.jsxs)(Q.f, { allowMultiple: true, defaultIndex: [0, 1], allowToggle: true, as: z.f, w: "100%", bg: l2, borderRadius: "lg", overflow: "hidden", spacing: 0, divider: (0, i.jsx)(U.f, {}), boxShadow: "sm", children: [(0, i.jsx)(ek, { onTextModeChange: n2 }), (0, i.jsx)(J.o, { showThemePicker: t2, context: q.Z.GENERATOR }), (0, i.jsx)(ej, {})] }), (0, i.jsx)(s.f, { display: { base: "none", lg: "block" }, children: (0, i.jsx)(eT, {}) })] });
  });
  eA.displayName = "AIGeneratorSettings";
  let eT = (0, m.memo)(() => {
    let e2 = (0, k.g)(M.s), { maxTokens: s2 } = (0, Y.p)();
    return (0, i.jsx)(Z.f, { charCount: e2, max: s2, shouldShow: true });
  });
  eT.displayName = "AIGeneratorCharacterCount";
  var eL = e.i(37425), eR = e.i(529511);
  let eM = (0, m.memo)(() => {
    let [e2, s2] = (0, G.$)(), n2 = (0, m.useCallback)((e3) => s2(e3.target.value), [s2]), t2 = (0, m.useRef)(null), r2 = (0, d.W)("white", "elevation.2");
    return (0, i.jsx)(p.f, { ref: t2, initialHeight: "20", value: e2 || "", onChange: n2, bg: r2, placeholder: j.X._({ id: "LLAa_9" }), maxLength: w.n });
  });
  eM.displayName = "PromptInput";
  let eN = (0, m.memo)(() => (0, i.jsx)(O.Q, { children: (0, i.jsx)(eG, {}) }));
  eN.displayName = "AIGeneratorPage";
  let eG = (0, m.memo)(() => {
    let [e2, O2] = (0, m.useState)("outline"), { themeSelectionMode: Q2, isInModal: U2 } = (0, b.w)(), H2 = (0, k.t)(), V2 = (0, k.g)(M.K) === y.ee.Generate, Z2 = (0, k.g)(M.k), J2 = (0, k.g)(M.r), q2 = (0, m.useCallback)((e3) => {
      H2((0, M.M)(e3.target.value));
    }, [H2]), Y2 = (0, d.W)("white", "elevation.2"), $2 = (0, d.W)("gray.50", "elevation.1"), ee2 = (0, C.i)() ? x.eI : x.t6, ei2 = (0, C.i)() ? u.t6 : u.eI, es2 = (0, k.g)(M.a), en2 = (0, k.g)(M.L);
    (0, m.useEffect)(() => () => {
      H2((0, M.f)());
    }, [H2]);
    let et2 = (0, m.useCallback)(() => {
      O2("outline");
    }, []), er2 = (0, m.useRef)(false), { isAddingBreaks: el2, canAddBreaks: ea2, canRemoveBreaks: eo2, removeSectionBreaks: ed2, addSectionBreaks: ec2, onChangeMode: eu2, attemptAutoSplitAbort: ex2 } = (() => {
      let [e3, n2] = (0, m.useState)(false), [t2, r2] = (0, G.i)("editorMode"), l2 = (0, G.p)(), a2 = (0, G.u)(), o2 = (0, k.g)(M.A), c2 = (0, k.g)(M.y), u2 = (0, A.f)(), h2 = (0, m.useRef)(null), g2 = (0, m.useRef)(true), p2 = (0, m.useRef)(null), b2 = (0, m.useRef)(false), v2 = (0, d.W)("green.100", "green.800"), S2 = (0, d.W)("trueblue.100", "trueblue.800"), y2 = (0, d.W)("blackAlpha.800", "whiteAlpha.800"), C2 = (0, k.g)(M.o);
      (0, m.useEffect)(() => {
        C2 && h2.current && (u2.close(h2.current), h2.current = null);
      }, [u2, C2]), (0, m.useEffect)(() => () => {
        g2.current = false, h2.current && (u2.close(h2.current), h2.current = null);
      }, []);
      let O3 = (0, m.useCallback)(() => {
        let e4 = (0, k.R)().getState(), n3 = (0, M.g)(e4), t3 = (0, M.z)("aiSplitCardCount")(e4);
        l2(n3.replace(/\n---\n/g, "\n\n").replace(/\n{3,}/g, "\n\n")), a2({ aiSplitCardCount: null });
        let r3 = j.X._({ id: "gSQOxD" }), o3 = j.X._({ id: "jpA4hO" }), d2 = j.X._({ id: "9uI_rE" }), c3 = j.X._({ id: "DPfwMq" }), h3 = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: v2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsx)(s.f, { color: "green.600", fontSize: "xl", children: (0, i.jsx)(f.f, { icon: x.BV }) }), (0, i.jsxs)(s.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: r3 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: y2, children: o3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { size: "md", variant: "solid", onClick: () => u2.close(h3), rightIcon: (0, i.jsx)(f.f, { icon: x.Le }), children: c3 }), (0, i.jsx)(X.f, { size: "md", colorScheme: "gray", variant: "ghost", onClick: () => {
          l2(n3), a2({ aiSplitCardCount: t3 }), u2.close(h3);
        }, children: d2 })] })] }), status: "success", duration: 5e3, position: "top", containerStyle: { maxW: "none" } });
      }, [l2, u2, v2, y2, a2]), _2 = (0, m.useCallback)(async (e4, o3 = false) => {
        n2(true), h2.current && (u2.close(h2.current), h2.current = null), r2("structured");
        let d2 = (0, k.R)().getState(), c3 = (0, M.h)(d2);
        o3 && (b2.current = false), p2.current = u2({ title: j.X._({ id: "P0CwEw" }), status: "loading", colorScheme: "gray", duration: 1e4, position: "top" });
        let m2 = T.h.get("splitSectionsModel"), S3 = await (0, R.Y)({ promptKey: "SplitSections", variables: { input: e4, model: m2 }, workspaceId: (0, L.x)(), interactionId: c3 });
        if (!S3) throw Error("Response is undefined");
        if (o3 && b2.current) return;
        if (p2.current && (u2.close(p2.current), p2.current = null), !g2.current) return void n2(false);
        l2(S3), a2({ aiSplitCardCount: (0, N.H)(S3) });
        let C3 = (0, M.J)((0, k.R)().getState()), O4 = "slide" === C3 ? j.X._({ id: "guVSmm" }) : j.X._({ id: "K_nLuk" }), _3 = "slide" === C3 ? j.X._({ id: "dMuJcr" }) : j.X._({ id: "OW1kUE" }), w3 = j.X._({ id: "9uI_rE" }), A2 = j.X._({ id: "DPfwMq" }), G2 = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: v2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsx)(s.f, { color: "green.600", fontSize: "xl", children: (0, i.jsx)(f.f, { icon: x.BV }) }), (0, i.jsxs)(s.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: O4 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: y2, children: _3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { size: "md", variant: "solid", onClick: () => u2.close(G2), rightIcon: (0, i.jsx)(f.f, { icon: x.Le }), children: A2 }), (0, i.jsx)(X.f, { size: "md", colorScheme: "gray", variant: "ghost", onClick: () => {
          l2(e4), a2({ aiSplitCardCount: null }), r2(t2), u2.close(G2);
        }, children: w3 })] })] }), status: "success", duration: 5e3, position: "top", containerStyle: { maxW: "none" } });
        n2(false);
      }, [t2, l2, r2, u2, v2, y2, a2]), w2 = (0, m.useCallback)(() => {
        let n3 = (0, k.R)().getState();
        h2.current && (u2.close(h2.current), h2.current = null);
        let t3 = (0, M.g)(n3);
        if (!((0, M.A)(n3) && !e3 && !t3.includes("---"))) return;
        let r3 = "slide" === (0, M.J)(n3) ? j.X._({ id: "0Hj0-J" }) : j.X._({ id: "Id1zOJ" }), l3 = j.X._({ id: "-JxrYy" }), a3 = j.X._({ id: "goXuxS" }), o3 = j.X._({ id: "6Uau97" });
        h2.current = u2({ render: () => (0, i.jsxs)(z.f, { p: 4, shadow: "lg", borderRadius: "lg", bg: S2, spacing: 4, direction: { base: "column", md: "row" }, children: [(0, i.jsxs)(s.f, { children: [(0, i.jsx)(I.f, { noOfLines: 1, fontWeight: "600", children: r3 }), (0, i.jsx)(I.f, { fontSize: "xs", noOfLines: 1, color: y2, children: l3 })] }), (0, i.jsxs)(W.f, { children: [(0, i.jsx)(X.f, { variant: "solid", size: "md", onClick: () => {
          _2(t3), u2.close(h2.current);
        }, children: a3 }), (0, i.jsx)(X.f, { variant: "plain", size: "md", onClick: () => {
          u2.close(h2.current);
        }, children: o3 })] })] }), status: "info", duration: 8e3, position: "top" });
      }, [_2, u2, e3, S2, y2]);
      return { addSectionBreaks: _2, isAddingBreaks: e3, canAddBreaks: o2, canRemoveBreaks: c2, removeSectionBreaks: O3, onChangeMode: w2, attemptAutoSplitAbort: (0, m.useCallback)(() => {
        b2.current = true, p2.current && (u2.close(p2.current), p2.current = null), n2(false);
      }, [u2]) };
    })(), ef2 = (0, k.Q)(), eh2 = (0, k.g)(M.B), eg2 = (0, m.useCallback)(() => {
      if (!er2.current) {
        let e3 = (0, M.g)(ef2.getState());
        e3.includes("---") || el2 || ec2(e3, true), er2.current = true;
      }
    }, [ec2, ef2, el2]), ej2 = (0, m.useCallback)((e3) => {
      "preserve" === e3 ? eg2() : ex2();
    }, [eg2, ex2]);
    (0, m.useEffect)(() => {
      eh2 && (eg2(), H2((0, M.Q)(false)));
    }, []);
    let em2 = "theme" === e2 ? void 0 : (0, i.jsx)(g.O, { id: "opD9db" });
    return (0, i.jsxs)(D.y, { children: [(0, i.jsx)(F.f, { isBackButtonLoading: U2 && (es2 || en2), onClick: "theme" === e2 ? et2 : void 0, navIconOverride: "theme" === e2 ? ei2 : void 0, navLabelOverride: "theme" === e2 ? (0, i.jsx)(g.O, { id: "iH8pgl" }) : void 0, styleProps: "theme" === e2 ? { position: "absolute" } : void 0, pageTitle: em2, rightItem: "outline" === e2 ? (0, i.jsx)(K.f, {}) : void 0 }), "outline" === e2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(r.f, { templateAreas: { base: `"overrideWarning" 
                   "settings" 
                   "editor"
                   "tips-instructions"`, md: `"overrideWarning overrideWarning"
                   "settings editor"
                   "tips-instructions editor"`, xl: `". overrideWarning ." 
                 "settings editor tips-instructions" 
                 "settings editor tips-instructions"` }, gridTemplateColumns: { base: "1fr", md: "2fr 3fr", xl: "3fr 6fr 3fr" }, gridTemplateRows: { base: "auto", md: "auto auto 1fr", xl: "auto" }, gap: 4, mx: "auto", alignItems: "flex-start", p: { base: 4, lg: 6 }, pt: { base: 4, lg: 4 }, maxW: "1800px", children: [(0, i.jsx)(l.f, { area: "overrideWarning", children: (0, i.jsx)(B.f, {}) }), (0, i.jsx)(l.f, { area: "settings", alignSelf: "start", children: (0, i.jsx)(eA, { isLoading: false, onTextModeChange: ej2, showThemePicker: "condensed" === Q2 }) }), (0, i.jsx)(l.f, { area: "editor", h: "100%", children: (0, i.jsx)(c.f, { spacing: 2, align: "stretch", minW: "0", h: "100%", children: (0, i.jsx)(P.f, { hideSectionBreaks: true, showTopbar: true, showAddBreaks: true, enableModes: true, containerProps: { minH: { base: "40vh", lg: "60vh" }, fontSize: "16px" }, showContentTip: true, isAddingBreaks: el2, canAddBreaks: ea2, canRemoveBreaks: eo2, removeSectionBreaks: ed2, addSectionBreaks: ec2, onChangeMode: eu2 }) }) }), (0, i.jsx)(l.f, { area: "tips-instructions", children: (0, i.jsxs)(c.f, { spacing: 3, align: "stretch", children: [V2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(n.K, { children: [(0, i.jsxs)(a.f, { as: t.f, fontSize: "sm", mb: "3", spacing: 1, children: [(0, i.jsx)(g.O, { id: "W9uQXX" }), (0, i.jsx)(h.f, { label: j.X._({ id: "7GWvy0" }), children: (0, i.jsx)(f.f, { size: "sm", icon: u.Yy }) })] }), (0, i.jsx)(o.f, { value: Z2, readOnly: true, bg: $2, opacity: 0.8, cursor: "default", resize: "none", minH: "80px", maxH: "150px", overflow: "auto", _hover: { bg: $2 }, _focus: { bg: $2, borderColor: "inherit", boxShadow: "none" } })] }), (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", mb: "3", children: (0, i.jsx)(g.O, { id: "G57-qO" }) }), (0, i.jsx)(p.f, { initialHeight: "20", value: J2, onChange: q2, bg: Y2, placeholder: j.X._({ id: "LLAa_9" }), maxLength: w.n })] })] }) : (0, i.jsxs)(n.K, { children: [(0, i.jsx)(t.f, { fontSize: "sm", mb: "3", children: (0, i.jsx)(g.O, { id: "G57-qO" }) }), (0, i.jsx)(eM, {})] }), (0, i.jsx)(E.x, {})] }) })] }), (0, i.jsx)(s.f, { height: "20vh" }), " ", (0, i.jsx)(_.C, { children: (0, i.jsx)(eR.f, { cta: "fullPage" === Q2 ? (0, i.jsx)(eL.f, { arrowIcon: ee2, onClick: () => O2("theme"), isBlocked: el2 }) : (0, i.jsx)(S.f, { children: (0, i.jsx)(g.O, { id: "ziAjHi" }) }) }) })] }) : "theme" === e2 ? (0, i.jsx)(v.f, {}) : null] });
  });
  eG.displayName = "AIGeneratorPageInner", e.s(["f", 0, eN], 124598);
}, 931025, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(555145), t = e.i(222625), r = e.i(918228), l = e.i(887527), a = e.i(892194), o = e.i(524473), d = e.i(575084), c = e.i(541075), u = e.i(358280), x = e.i(191788), f = e.i(607663), h = e.i(418755), g = e.i(233385), j = e.i(618867), m = e.i(720668);
  let p = (0, x.memo)(() => {
    let [e2] = (0, g.i)("editorMode"), n2 = (0, h.g)(j.J), r2 = (0, f.f)(() => (0, m.d)(n2), [n2]), l2 = r2.freeform.label(), a2 = r2.structured.label();
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(u.O, { id: "x4f8pZ" }) }), "freeform" === e2 ? (0, i.jsx)(b, { title: r2.freeform.label(), icon: r2.freeform.icon, children: "slide" === n2 ? (0, i.jsx)(u.O, { id: "hkkUNj", values: { freeformLabel: l2 } }) : (0, i.jsx)(u.O, { id: "cjss1J", values: { freeformLabel: l2 } }) }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(b, { title: r2.structured.label(), icon: r2.structured.icon, children: "slide" === n2 ? (0, i.jsx)(u.O, { id: "gXPTQE", values: { structuredLabel: a2 } }) : (0, i.jsx)(u.O, { id: "lxlbIb", values: { structuredLabel: a2 } }) }), (0, i.jsx)(b, { title: "slide" === n2 ? (0, i.jsx)(u.O, { id: "Yh4VAd" }) : (0, i.jsx)(u.O, { id: "rDFOd9" }), icon: o.il, children: "slide" === n2 ? (0, i.jsx)(u.O, { id: "bGbfc7", components: { 0: (0, i.jsx)(t.f, {}) } }) : (0, i.jsx)(u.O, { id: "pXLEo3", components: { 0: (0, i.jsx)(t.f, {}) } }) }), (0, i.jsx)(b, { title: (0, i.jsx)(u.O, { id: "1Nr9Bi" }), icon: d.A_, children: (0, i.jsx)(u.O, { id: "5cPTto", components: { 0: (0, i.jsx)(t.f, {}) } }) })] })] });
  });
  p.displayName = "AIGeneratorTips";
  let b = ({ icon: e2, title: t2, children: o2 }) => {
    let d2 = (0, a.W)("gray.600", "gray.400"), u2 = (0, a.W)("gray.700", "gray.300"), x2 = (0, a.W)("whiteAlpha.700", "whiteAlpha.100");
    return (0, i.jsx)(s.f, { p: 4, borderRadius: "md", bg: x2, children: (0, i.jsxs)(r.f, { color: d2, spacing: "1", children: [(0, i.jsxs)(n.f, { spacing: "1", fontSize: "sm", children: [null !== e2 && (0, i.jsx)(c.f, { icon: e2 }), (0, i.jsx)(l.f, { fontWeight: "600", color: u2, children: t2 })] }), (0, i.jsx)(l.f, { fontSize: "sm", children: o2 })] }) });
  };
  b.displayName = "AIGeneratorTip", e.s(["y", 0, b, "x", 0, p]);
}, 828511, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(613616), n = e.i(191788), t = e.i(805580), r = e.i(921679), l = e.i(203828), a = e.i(618867);
  e.i(185340);
  var o = e.i(727961), d = e.i(418755), c = e.i(96889);
  let u = (e2) => {
    let i2 = (0, r.default)(e2);
    return i2.settings.textMode || (i2.settings.preserveText ? i2.settings.textMode = "preserve" : i2.settings.textMode = "generate", delete i2.settings.preserveText), i2;
  }, x = (0, n.memo)(({ id: e2, children: r2 }) => {
    let { isLoading: x2 } = (({ id: e3 }) => {
      let i2 = (0, l.useRouter)(), s2 = (0, d.t)(), t2 = (0, d.Q)(), { goToScreen: r3 } = (0, c.w)(), [x3, f] = (0, n.useState)(true), [h] = (0, o.TI)({ variables: { id: e3 } });
      return (0, n.useEffect)(() => {
        i2 && t2 && h && h().then(({ data: e4 }) => {
          if (e4?.docGeneration) return e4.docGeneration;
          throw Error("Could not load docGeneration");
        }).then((e4) => {
          let i3;
          s2((0, a.d)({ ...i3 = e4, docGenerateInputs: i3.docGenerateInputs.map(u), draftInput: i3.draftInput ? u(i3.draftInput) : void 0, templateDocId: i3.templateDocId })), f(false);
        }).catch(() => {
          r3("createWithAI");
        });
      }, [s2, h, r3, i2, t2]), { isLoading: x3 };
    })({ id: e2 });
    return x2 ? (0, i.jsx)(s.f, { background: "gradient.sky", w: "100%", h: "100%", flex: 1, alignSelf: "center", children: (0, i.jsx)(t.f, {}) }) : (0, i.jsx)(i.Fragment, { children: r2 });
  });
  x.displayName = "LoadDocGenerationPage", e.s(["f", 0, x], 828511);
}, 726853, 955857, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(969641), t = e.i(970346), r = e.i(555145), l = e.i(918228), a = e.i(887527), o = e.i(892194), d = e.i(524473), c = e.i(541075), u = e.i(358280), x = e.i(191788), f = e.i(233385), h = e.i(618867), g = e.i(418755);
  let j = (0, x.memo)(() => {
    let e2 = (0, g.t)(), j2 = (0, g.Q)(), m2 = (0, g.g)(h.Z), p2 = (0, g.g)(h.v), b2 = (0, g.g)(h.o), v2 = (0, o.W)("white", "elevation.2"), S2 = (0, f.G)(), y2 = (0, x.useCallback)(() => {
      let i2 = (0, h.T)(j2.getState()).find((e3) => e3.isDraft);
      i2 && e2((0, h.R)({ num: i2.num }));
    }, [e2, j2]);
    return (0, i.jsx)(s.f, { children: m2 && (0, i.jsx)(t.f, { in: b2, children: (0, i.jsxs)(l.f, { direction: { base: "column", md: "row" }, alignItems: { base: "stretch", md: "center" }, spacing: 4, bg: v2, p: "4", borderRadius: "lg", boxShadow: "sm", children: [(0, i.jsxs)(r.f, { flex: "1", children: [(0, i.jsx)(c.f, { icon: d.a7 }), (0, i.jsxs)(l.f, { spacing: 0, children: [(0, i.jsx)(a.f, { fontWeight: "600", fontSize: "lg", children: (0, i.jsx)(u.O, { id: "YU_AK-", values: { 0: p2?.num } }) }), (0, i.jsx)(a.f, { children: (0, i.jsx)(u.O, { id: "eaQ-pN" }) })] })] }), (0, i.jsx)(n.f, { variant: "solid", onClick: S2, children: (0, i.jsx)(u.O, { id: "u52q7m" }) }), (0, i.jsx)(n.f, { onClick: y2, variant: "plain", children: (0, i.jsx)(u.O, { id: "dEgA5A" }) })] }) }) });
  });
  j.displayName = "OverrideDraftWarning", e.s(["f", 0, j], 726853);
  var m = e.i(335799), p = e.i(344233), b = e.i(721455), v = e.i(148318), S = e.i(826480), y = e.i(182895), C = e.i(704273), k = e.i(259658), O = e.i(935020);
  e.i(828525);
  var _ = e.i(896620), w = e.i(418588), X = e.i(949125), W = h, z = e.i(929508);
  let I = (0, x.memo)(({ selectContent: e2 = W.g }) => {
    let t2 = (0, g.Q)(), r2 = (0, g.t)(), l2 = (0, f.p)(), h2 = (0, g.g)(W.T, (e3, i2) => (0, X.default)(e3, i2)), { hideTooltips: j2, GammaTooltipHiderContext: I2 } = (0, w.r)(), A = (0, g.g)(W.Z), T = { size: "sm", variant: "ghost", colorScheme: "gray", color: (0, o.W)("gray.700", "gray.300") }, L = (0, o.W)("whiteAlpha.500", "whiteAlpha.200"), R = (0, x.useCallback)(() => {
      r2((0, W.I)()), l2(e2(t2.getState()), false), (0, z.W)({ changeType: "next" });
    }, [r2, e2, l2, t2]), M = (0, x.useCallback)(() => {
      r2((0, W.n)()), l2(e2(t2.getState()), false), (0, z.W)({ changeType: "prev" });
    }, [r2, e2, l2, t2]), N = (0, x.useCallback)((i2) => {
      r2((0, W.R)({ num: i2 })), l2(e2(t2.getState()), false), (0, z.W)({ changeType: "load", version: i2 });
    }, [r2, e2, l2, t2]);
    if (0 === h2.length) return null;
    let G = h2.findIndex((e3) => e3.isCurrent), E = h2[G], D = G < h2.length - 1;
    return A ? (0, i.jsxs)(m.f, { isAttached: true, bg: L, borderRadius: "md", children: [(0, i.jsx)(p.f, { display: { base: "none", md: "inline-flex" }, isDisabled: !(G > 0), "aria-label": "previous version", onClick: M, ...T, icon: (0, i.jsx)(c.f, { icon: d.GZ, fixedWidth: true }) }), (0, i.jsxs)(b.k, { closeOnSelect: true, children: [(0, i.jsx)(I2, { children: (0, i.jsx)(_.f, { label: `Version ${E.num} ${E.isDraft ? "(current draft)" : ""}`, closeOnClick: false, children: (0, i.jsx)(v.f, { colorScheme: "gray", minW: "10", size: "sm", as: n.f, variant: "ghost", onClick: () => {
      j2();
    }, children: E.num }) }) }), (0, i.jsx)(O.f, { children: (0, i.jsxs)(C.f, { maxW: "260px", children: [(0, i.jsx)(k.f, { title: "Version history", type: "radio", value: String(E.num), children: [...h2].reverse().map((e3, s2) => (0, i.jsx)(y.f, { value: String(e3.num), onClick: () => {
      N(e3.num), setTimeout(() => {
        j2();
      }, 0);
    }, children: (0, i.jsxs)(a.f, { children: ["Version ", e3.num, " ", e3.isDraft && "(current draft)"] }) }, s2)) }), (0, i.jsx)(S.f, {}), (0, i.jsx)(s.f, { py: 1, px: 2, children: (0, i.jsx)(a.f, { fontSize: "xs", children: (0, i.jsx)(u.O, { id: "gdzgeC" }) }) })] }) })] }), (0, i.jsx)(p.f, { display: { base: "none", md: "inline-flex" }, isDisabled: !D, onClick: R, "aria-label": "next version", ...T, icon: (0, i.jsx)(c.f, { icon: d.z1, fixedWidth: true }) })] }) : null;
  });
  I.displayName = "VersionSwitcher", e.s(["f", 0, I], 955857);
}]);
