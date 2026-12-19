;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "fc3e2a30-4121-316f-750a-eab8747a2173");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 439048, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(116734), r = e.i(860686), a = e.i(857051), s = e.i(382167), o = e.i(918228), n = e.i(358280), l = e.i(203828), d = e.i(191788), c = e.i(865799), p = e.i(428683), x = e.i(969641), m = e.i(250203), f = e.i(613616), h = e.i(676828), g = e.i(818315), A = e.i(264333), b = e.i(892194), u = e.i(524473), j = e.i(575084), w = e.i(541075), v = e.i(41158), I = e.i(256266);
  let O = ({ children: e2, href: t2, onClick: r2, as: a2 = v.default, forceRow: s2 }) => t2 ? (0, i.jsx)(A.c, { as: p.f, role: "group", onClick: r2, h: "100%", children: (0, i.jsx)(A.X, { href: t2, as: a2, _focusVisible: { boxShadow: "none", outline: "0 none !important" }, _hover: { textDecoration: "none !important" }, children: e2 }) }) : (0, i.jsx)(p.f, { as: x.f, w: "100%", variant: "unstyled", display: "flex", alignItems: "stretch", justifyContent: "stretch", h: "100%", role: "group", onClick: r2, maxW: { base: "none", md: s2 ? "none" : "18em" }, tabIndex: 0, _focusVisible: { boxShadow: "none", outline: "0 none !important" }, children: e2 }), T = ({ badge: e2 }) => {
    let t2 = { fontSize: { base: "xxs", md: "xs" }, display: "inline-flex" };
    return "start-here" === e2 ? (0, i.jsxs)(c.f, { colorScheme: "blue", ...t2, w: "fit-content", children: [(0, i.jsx)(p.f, { me: 1, color: "yellow.500", children: (0, i.jsx)(w.f, { icon: j.A_ }) }), (0, i.jsx)(n.O, { id: "0yMlOx" })] }) : "new" === e2 ? (0, i.jsx)(c.f, { colorScheme: "green", ...t2, w: "fit-content", children: (0, i.jsx)(n.O, { id: "ktim26" }) }) : "recommended" === e2 ? (0, i.jsxs)(c.f, { colorScheme: "pink", ...t2, w: "fit-content", children: [(0, i.jsx)(p.f, { me: 1, children: (0, i.jsx)(w.f, { icon: j._b }) }), (0, i.jsx)(n.O, { id: "hXb7ZT" })] }) : (0, i.jsxs)(c.f, { colorScheme: "gray", ...t2, w: "fit-content", children: [(0, i.jsx)(p.f, { me: 1, children: (0, i.jsx)(w.f, { icon: u.FB }) }), (0, i.jsx)(n.O, { id: "L4VvTF" })] });
  }, y = ({ label: e2, description: t2, badge: r2, isBeta: a2, imageUrl: s2, href: l2, onClick: d2, as: x2, forceRow: A2, callout: u2 }) => {
    let j2 = (0, b.W)("gray.600", "white");
    return (0, i.jsx)(O, { href: l2, onClick: (e3) => {
      d2?.(e3);
    }, as: x2 || v.default, forceRow: A2, children: (0, i.jsxs)(m.f, { cursor: "pointer", direction: A2 ? "row" : { base: "row", md: "column" }, flex: "1", whiteSpace: "normal", textAlign: "start", gap: { base: 3, md: 4 }, borderRadius: "lg", border: "0 none", color: j2, p: { base: 4, md: 6 }, boxShadow: { base: "sm", md: "md" }, transitionDuration: "normal", transitionProperty: "common", _groupHover: (0, I.r)() ? {} : { boxShadow: "xl", transform: "scale(1.03)" }, position: "relative", _groupFocusWithin: { shadow: "outline" }, children: [(0, i.jsxs)(f.f, { flexShrink: 0, maxW: { base: "150px", md: A2 ? "150px" : "none" }, alignItems: "center", children: [s2 && (0, i.jsx)(g.f, { src: s2, w: "100%", objectFit: "cover", maxH: { base: "100px", md: A2 ? "100px" : "none" }, zIndex: 1 }), u2] }), (0, i.jsx)(o.f, { spacing: "1.5", maxW: "100%", minH: { base: "88px", md: "none" }, flex: "1.5", direction: { base: "row", md: "column" }, justifyContent: { base: "center", md: A2 ? "center" : "flex-start" }, children: (0, i.jsxs)(o.f, { justifyContent: "center", w: "100%", spacing: { base: 1, md: 2 }, children: [(0, i.jsx)(h.f, { size: { base: "sm", md: "md" }, children: e2 }), (0, i.jsx)(p.f, { fontSize: { base: "xs", sm: "sm", md: "sm" }, fontWeight: "500", lineHeight: "1.4", children: t2 }), r2 ? (0, i.jsx)(T, { badge: r2 }) : (0, i.jsx)(c.f, { visibility: "hidden", fontSize: { base: "xxs", md: "xs" }, children: "\xA0" }), a2 && (0, i.jsx)(c.f, { fontSize: { base: "xxs", md: "xs" }, colorScheme: "purple", w: "fit-content", children: (0, i.jsx)(n.O, { id: "YBt9YP" }) })] }) })] }) });
  };
  var S = e.i(834472);
  e.i(185340);
  var P = e.i(976154), W = e.i(727961);
  e.i(144786);
  var C = e.i(849187), R = e.i(275316), G = e.i(596128), z = e.i(584710), E = e.i(812529), H = e.i(736386);
  let _ = (0, d.memo)(function() {
    let { hasInitialized: e2 } = (0, R.Y)(), t2 = (0, C.S)("generatorCreditsLaunch"), { isProductLoading: r2, isSubscriptionLoading: a2 } = (0, H.l)(), s2 = !e2 || r2 || a2, { isVisible: o2, onDismiss: l2, onAction: d2 } = (0, E.f)({ guideKey: z.M.generator_credits_launch, location: z.j.main_ui_popup, isLoading: s2, isEligible: !s2 && t2 });
    return o2 ? (0, i.jsx)(p.f, { position: "fixed", bottom: 4, insetStart: 4, zIndex: "popover", maxW: "360px", children: (0, i.jsx)(G.f, { title: (0, i.jsx)(n.O, { id: "UZGubm" }), body: (0, i.jsx)(n.O, { id: "9dB-_l" }), ctaText: (0, i.jsx)(n.O, { id: "76gPWk" }), onAction: d2, onDismiss: l2 }) }) : null;
  });
  var k = e.i(175425), U = e.i(105725), B = e.i(608141), D = e.i(418755);
  e.i(734710);
  var F = e.i(78387), M = e.i(468738), V = e.i(484772);
  e.i(615835);
  var L = e.i(195305), N = e.i(188407), K = e.i(61763), Q = e.i(96889), X = e.i(987111), Y = e.i(887527), Z = e.i(566345), $ = e.i(103104);
  let q = ({ gamma5Access: e2 }) => {
    let t2 = (0, M.T)(), r2 = (0, b.W)("blackAlpha.800", "whiteAlpha.800");
    return (0, i.jsx)(Y.f, { textAlign: "center", color: r2, children: (0, i.jsx)(n.O, { id: "DXzEHX", values: { AGENT_PROPER_NOUN: $.Hq, GAMMA_5_PROPER_NOUN: $.xa }, components: { 0: (0, i.jsx)(s.f, { as: v.default, href: "in" === e2 ? "/" : `/?${Z.f}=true`, onClick: () => t2?.track(F.o.GAMMA5_CREATE_LINK_TRY, { gamma5Access: e2 }), textDecoration: "underline", fontWeight: "600" }) } }) });
  };
  e.i(832019);
  var J = e.i(25747);
  let ee = { src: e.i(300786).default, width: 1e3, height: 622, blurWidth: 0, blurHeight: 0 }, ei = { src: e.i(306392).default, width: 225, height: 140, blurWidth: 0, blurHeight: 0 }, et = { src: e.i(88511).default, width: 225, height: 140, blurWidth: 0, blurHeight: 0 }, er = { src: e.i(838398).default, width: 226, height: 140, blurWidth: 0, blurHeight: 0 };
  var ea = e.i(707065);
  let es = { src: e.i(670196).default, width: 433, height: 539, blurWidth: 6, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAYAAADaxo44AAAAqklEQVR42kVNPQuCQBh+37s8PU+865RKJMjOhHAKpKaW1oJ+RHN77f2BoLn/1RJtQUvQGAg5aD7b8w1Qg3IvdofJljh+DoislpHwvjlGxfxlhdm1ogLAElP0RwdHZw9XTz6Eh+smLIgX7x05/jJpbtDhcTMPKJOdrbLSVukbebD8G8DDgg4Wd0vnJar0VK3U54gURbShvdmTSHOpfk3bIiwgypzR7q6AMv0DVCEVp8imaxAAAAAASUVORK5CYII=" }, eo = { src: e.i(510932).default, width: 888, height: 726, blurWidth: 8, blurHeight: 7, blurDataURL: "data:image/webp;base64,UklGRloBAABXRUJQVlA4TE4BAAAvB4ABEM1VICICHghADgIAAIDftxp+WmBGIAMAAAAAAAAAAAAAAAAAAAAAAAAAgEAAABBAmGXTwy0AAIAHApDCAAAAcP7/fV3MBggAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMBgBI2axd7T0QgBQGAACA8/9qtX6w2QAAABsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICBlO6/fw8EBAcBAADg/K/BRGCIoCIw4QEEAoEaAAAABoDAAAACEAgAAIAEQEAQAABAAAgVShKKnAdzbOJXaHPfvD6LluH+kBB/stXl0UPs6BMQfDAbmbPAXE7iOnw+yDnj5foBkQqs3fo97vWZTAi6+Zlf5eMsL29kZf9oVFPV0zp88IIgyXc0sE9Y6ed6OU2Qksc+ZvrQjhcisCnl3VWFCmxsPfdzftiCpW6zUEdF14ZlvDRiNmo3" }, en = ea.q`
  from { opacity: 0; }
  to { opacity: 1; }
`, el = ea.q`
  from {
    transform: translateY(calc(100% + 80px));
  }
  to {
    transform: translateY(0);
  }
`, ed = { reachingHand: { imageSrc: es.src, imageWidth: { base: "120px", lg: "160px" }, containerProps: { top: { base: "-50px", lg: "-80px" }, right: { base: "10px", lg: "5px" } }, bubbleProps: { top: "-40px", right: "0", whiteSpace: "nowrap", fontSize: "sm" }, arrowSide: "bottom", arrowPositionProps: { bottom: "-8px", right: "15%", transform: "translateX(-50%)" } }, aviatorHat: { imageSrc: eo.src, imageWidth: { base: "70px", lg: "94px" }, containerProps: { top: { base: "-30px", lg: "-40px" }, right: "30px" }, bubbleProps: { bottom: { base: "40px", lg: "50px" }, left: { base: "46px", lg: "63px" }, width: "250px", whiteSpace: "normal", fontSize: "xs" }, arrowSide: "left", arrowPositionProps: { bottom: "-7px", left: "5px" } }, aviatorHatCompact: { imageSrc: eo.src, imageWidth: { base: "70px", lg: "94px" }, containerProps: { top: { base: "-30px", lg: "-40px" }, right: "30px" }, bubbleProps: { bottom: { base: "40px", lg: "50px" }, left: { base: "46px", lg: "63px" }, whiteSpace: "nowrap", fontSize: "xs" }, arrowSide: "left", arrowPositionProps: { bottom: "-7px", left: "5px" } } }, ec = ({ children: e2, variant: t2 }) => {
    let r2 = (0, b.W)("white", "elevation.3"), a2 = (0, b.W)("gray.800", "gray.100"), s2 = (0, b.W)("white", "var(--chakra-colors-elevation-3)"), { imageSrc: o2, imageWidth: n2, containerProps: l2, bubbleProps: d2, arrowSide: c2, arrowPositionProps: x2 } = ed[t2];
    return (0, i.jsxs)(p.f, { position: "absolute", zIndex: 0, pointerEvents: "none", ...l2, children: [(0, i.jsx)(p.f, { overflow: "hidden", paddingTop: "200px", marginTop: "-200px", children: (0, i.jsx)(p.f, { animation: `${el} 0.5s ease-out 0.75s both`, children: (0, i.jsx)(g.f, { src: o2, w: n2, h: "auto" }) }) }), (0, i.jsx)(p.f, { position: "absolute", bg: r2, borderRadius: "xl", px: { base: 3, md: 4 }, py: { base: 2, md: 2.5 }, boxShadow: "md", zIndex: -1, opacity: 0, animation: `${en} 0.2s ease-out 1.25s forwards`, ...d2, _before: { content: '""', position: "absolute", ...x2, ...((e3, i2) => {
      switch (e3) {
        case "bottom":
          return { borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: `8px solid ${i2}` };
        case "right":
          return { borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: `8px solid ${i2}` };
        case "left":
          return { borderLeft: `8px solid ${i2}`, borderRight: "8px solid transparent", borderTop: "8px solid transparent", borderBottom: "8px solid transparent" };
      }
    })(c2, s2) }, children: (0, i.jsx)(Y.f, { color: a2, children: e2 }) })] });
  };
  var ep = e.i(618867), ex = e.i(489762);
  let em = ["paste", "generate", "createFromTemplate", "import"], ef = Object.values(P.ee).filter((e2) => e2 !== P.ee.GenerateV3), eh = (0, d.memo)(() => {
    let e2 = (0, D.t)(), { goToScreen: c2, navEnabled: p2, isInModal: x2 } = (0, Q.w)(), m2 = (0, M.T)(), { query: h2 } = (0, l.useRouter)(), g2 = h2.channelId, A2 = (0, C.S)("gen3Entry"), b2 = (0, C.S)("gen3ByDefault"), u2 = (0, C.S)("gen3EscapeHatch"), j2 = (0, C.S)("gen3Mobile"), w2 = (0, I.r)(), v2 = (0, U.U)(), O2 = (0, B.f)(), T2 = (0, N.Z)({ base: false, md: true }), G2 = (0, L.x)(), Y2 = !x2 && (!w2 || j2), Z2 = "out" !== v2 && b2 && !u2, { data: ea2, loading: es2, fetchMore: eo2 } = (0, W.k3)({ variables: { workspaceId: G2, first: ex.g, generationTypes: Y2 ? void 0 : ef } }), { sessions: en2, loading: el2 } = (0, k.f)(), ed2 = ea2?.docGenerations.edges.length ?? 0, eh2 = ed2 > 0, eg = ea2?.docGenerations.edges[0]?.node.generationType, eA = es2 || el2, eb = !eA && eh2 && A2 && Y2 && !Z2 && "out" !== v2 && !O2.isActive, eu = (({ generationsCount: e3, generationsLoading: t2, lastGenerationType: r2 }) => {
      let { hasInitialized: a2 } = (0, R.Y)(), s2 = R.h.get("importUrl"), { user: o2, isUserLoading: l2 } = (0, J.G)(), { product: c3 } = (0, H.l)(), p3 = (0, L.x)(), x3 = "team" === c3 || "business" === c3, { data: m3, loading: h3 } = (0, W.ys)({ variables: { workspaceId: p3, first: 1, archived: false }, skip: !p3 || !x3, fetchPolicy: "cache-first" }), g3 = (m3?.files?.edges?.length ?? 0) > 0, A3 = (({ needsEditorOnboarding: e4, lastGenerationType: i2, lastGenerationTypeLoading: t3, userLoading: r3, featureFlagsInitialized: a3 }) => (0, d.useMemo)(() => (({ needsEditorOnboarding: e5, lastGenerationType: i3, lastGenerationTypeLoading: t4, userLoading: r4, featureFlagsInitialized: a4 }) => {
        if (t4 || r4 || !a4) ;
        else if (e5 && !i3) return { flow: "generate", badge: "recommended" };
        else if (i3 === P.ee.Generate) return { flow: "generate", badge: "last-used" };
        else if (i3 === P.ee.PasteText) return { flow: "paste", badge: "last-used" };
        else if (i3 === P.ee.ImportGoogleDoc || i3 === P.ee.ImportGoogleSlides || i3 === P.ee.UploadWordFile || i3 === P.ee.UploadPpt || i3 === P.ee.UploadPptV2 || i3 === P.ee.ImportWebpage || i3 === P.ee.ImportPdf) return { flow: "import", badge: "last-used" };
      })({ needsEditorOnboarding: e4, lastGenerationType: i2, lastGenerationTypeLoading: t3, userLoading: r3, featureFlagsInitialized: a3 }), [e4, i2, t3, r3, a3]))({ needsEditorOnboarding: o2?.settings?.needsEditorOnboarding, lastGenerationType: r2, lastGenerationTypeLoading: t2, userLoading: l2, featureFlagsInitialized: a2 }), b3 = (({ generationsCount: e4, generationsLoading: t3, userLoading: r3, isTeamOrBusiness: a3, hasWorkspaceTemplates: s3, templateLoading: o3 }) => {
        let l3 = t3 || r3 || o3, c4 = !l3 && !(0, I.r)(), { isVisible: p4, onAction: x4 } = (0, E.f)({ guideKey: z.M.create_page_remix_callout, location: z.j.main_ui_popup, isLoading: l3, isEligible: c4 && e4 >= 2 }), m4 = c4 && 0 === e4, f2 = m4 && a3 && s3;
        return (0, d.useEffect)(() => {
          f2 && x4();
        }, [f2, x4]), { paste: {}, generate: m4 && !f2 ? { callout: (0, i.jsx)(ec, { variant: "reachingHand", children: (0, i.jsx)(n.O, { id: "T45NEM" }) }) } : {}, import: {}, createFromTemplate: f2 ? { callout: (0, i.jsx)(ec, { variant: "aviatorHatCompact", children: (0, i.jsx)(n.O, { id: "PMh6-H" }) }) } : p4 ? { callout: (0, i.jsx)(ec, { variant: "aviatorHat", children: (0, i.jsx)(n.O, { id: "ERMeVL", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: $.H0 } }) }), onCalloutAction: x4 } : {} };
      })({ generationsCount: e3, generationsLoading: t2, userLoading: l2, isTeamOrBusiness: x3, hasWorkspaceTemplates: g3, templateLoading: h3 });
      return { paste: { label: (0, i.jsx)(n.O, { id: "Q4xH1Z" }), description: (0, i.jsx)(n.O, { id: "MxbdK6" }), imageUrl: er.src, badge: A3?.flow === "paste" ? A3.badge : void 0, screen: "createPaste", ...b3.paste }, generate: { label: (0, i.jsx)(n.O, { id: "ziAjHi" }), description: (0, i.jsx)(n.O, { id: "anOFr5" }), imageUrl: ei.src, badge: A3?.flow === "generate" ? A3.badge : void 0, screen: "createGenerate", ...b3.generate }, import: { label: s2 ? (0, i.jsx)(n.O, { id: "krF-YI" }) : (0, i.jsx)(n.O, { id: "2xoyqj" }), description: s2 ? (0, i.jsx)(n.O, { id: "fG2B2z" }) : (0, i.jsx)(n.O, { id: "5c5WYH" }), imageUrl: et.src, badge: A3?.flow === "import" ? A3.badge : void 0, screen: "createImport", ...b3.import }, createFromTemplate: { label: (0, i.jsx)(f.f, { flexWrap: "wrap", gap: 1, children: (0, i.jsx)(n.O, { id: "bjGeoV" }) }), description: (0, i.jsx)(n.O, { id: "S7cTEW" }), imageUrl: ee.src, screen: "createFromTemplate", badge: A3?.flow === "createFromTemplate" ? A3.badge : void 0, ...b3.createFromTemplate } };
    })({ generationsCount: ed2, generationsLoading: eA, lastGenerationType: eg });
    (0, V.I)(eA ? null : { route: V.i.Create, isAgentEntryShowing: false });
    let ej = (0, d.useMemo)(() => em.map((e3) => ({ ...eu[e3], key: e3 })), [eu]), ew = T2 && (null != eu.paste.callout || null != eu.createFromTemplate.callout);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(S.y, { children: [p2 && (0, i.jsx)(X.f, {}), (0, i.jsx)(K.f, { pb: 0, title: (0, i.jsx)(n.O, { id: "1zuBj5" }), subtitle: ew ? (0, i.jsx)(i.Fragment, { children: "\xA0" }) : (0, i.jsx)(n.O, { id: "h0sjMM" }), children: (0, i.jsx)(t.f, { maxW: "6xl", children: (0, i.jsx)(o.f, { spacing: { base: 3, md: 6 }, align: "center", children: (0, i.jsx)(r.f, { gap: { base: 3, md: 6 }, alignItems: "center", gridTemplateAreas: { base: '"generate" "paste" "createFromTemplate" "import"', md: '"generate paste createFromTemplate import"' }, gridTemplateColumns: { base: "1fr", md: "1fr 1fr 1fr 1fr" }, width: "100%", children: ej.map(({ key: t2, label: r2, description: o2, badge: n2, callout: l2, onCalloutAction: d2, colorScheme: p3, imageUrl: x3, screen: f2 }) => (0, i.jsx)(a.f, { area: t2, height: "100%", position: "relative", children: (0, i.jsx)(y, { callout: T2 ? l2 : void 0, as: s.f, label: r2, description: o2, badge: n2, colorScheme: p3, imageUrl: x3, onClick: (i2) => {
      d2?.(), m2?.track(F.o.AI_DOC_CREATION_GENERATION_TYPE_CLICKED, { generationType: "createFromTemplate" === t2 ? "workspaceTemplate" : t2, device: (0, I.R)() }), e2((0, ep.u)()), i2.preventDefault(), i2.stopPropagation(), c2(f2, { ref: "createWithAI", channelId: g2 });
    } }) }, t2)) }) }) }) }), eb && (0, i.jsx)(t.f, { maxW: "6xl", pt: { base: 6, md: 8 }, children: (0, i.jsx)(q, { gamma5Access: v2 }) }), !eA && (0, i.jsx)(t.f, { maxW: "2xl", pb: "10vw", mt: 16, children: (0, i.jsx)(ex.N, { data: ea2, designSessions: en2, fetchMore: eo2, loading: eA }) })] }), !x2 && (0, i.jsx)(_, {})] });
  });
  eh.displayName = "CreatePage", e.s(["f", 0, eh], 439048);
}, 61763, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(613616), a = e.i(676828), s = e.i(918228);
  e.s(["f", 0, ({ title: e2, subtitle: o, icon: n, iconBoxProps: l, children: d, pb: c = 6 }) => (0, i.jsxs)(s.f, { alignContent: "center", position: "relative", zIndex: "0", spacing: 0, pt: { base: "9", md: "5vh" }, pb: c, w: "100%", children: [(0, i.jsxs)(s.f, { spacing: { base: 2, md: 4 }, mb: { base: 5, md: 8 }, w: "100%", children: [null !== e2 && (0, i.jsxs)(a.f, { textAlign: "center", fontWeight: "600", w: "100%", size: { base: "xl", md: "2xl" }, px: 4, children: [n && (0, i.jsx)(t.f, { display: "inline", me: 2, ...l, children: n }), e2] }), o && (0, i.jsx)(a.f, { size: { base: "sm", md: "md" }, textAlign: "center", fontWeight: "500", px: 4, children: o })] }), (0, i.jsx)(r.f, { w: "100%", justifyContent: "center", children: d })] })]);
}, 987111, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(613616), a = e.i(676828), s = e.i(555145), o = e.i(524473), n = e.i(541075), l = e.i(358280), d = e.i(203828), c = e.i(159859), p = e.i(325059), x = e.i(820555), m = e.i(96889);
  e.s(["f", 0, ({ pageTitle: e2, pageIcon: f, rightItem: h, centerItem: g, onClick: A, isBackButtonLoading: b, navIconOverride: u, navLabelOverride: j, styleProps: w, onDarkBackground: v = false }) => {
    (0, c.R)("ref", "channelId");
    let I = (0, p.i)(), { query: O } = (0, d.useRouter)(), T = O.ref, { goToScreen: y, navEnabled: S, isInModal: P } = (0, m.w)(), W = m.T.includes(T), C = I ? o.t6 : o.eI;
    if ((0, x.Q)()) return null;
    let R = W || P, G = u || (R ? C : o.jK), z = j || (R ? (0, i.jsx)(l.O, { id: "iH8pgl" }) : (0, i.jsx)(l.O, { id: "i0qMbr" })), E = W ? T : P ? "createWithAI" : "home";
    return (0, i.jsxs)(s.f, { px: 4, pe: P ? 10 : void 0, position: "relative", zIndex: "10", width: "100%", spacing: 3, alignItems: "flex", ...w, children: [(0, i.jsx)(r.f, { flex: "1", children: S && (0, i.jsx)(t.f, { size: "sm", leftIcon: (0, i.jsx)(n.f, { icon: G, fixedWidth: true }), variant: v ? "outline" : "plain", color: v ? "white" : void 0, borderColor: v ? "white" : void 0, _hover: v ? { bg: "whiteAlpha.200" } : void 0, _active: v ? { bg: "whiteAlpha.300" } : void 0, isLoading: b, onClick: () => {
      A ? A() : y(E);
    }, children: z }) }), (0, i.jsx)(r.f, { flex: "3", align: "center", justify: "center", children: g || (0, i.jsxs)(s.f, { justifyContent: "center", w: "100%", children: [f, e2 && (0, i.jsx)(a.f, { size: { base: "sm", md: "md" }, children: e2 })] }) }), (0, i.jsx)(r.f, { flex: "1", justifyContent: "flex-end", alignItems: "center", children: h })] });
  }]);
}, 489762, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(349904), a = e.i(676828), s = e.i(96095), o = e.i(654656), n = e.i(524473), l = e.i(541075), d = e.i(358280), c = e.i(191788);
  e.i(185340);
  var p = e.i(976154), x = e.i(865799), m = e.i(428683), f = e.i(555145), h = e.i(818315), g = e.i(382167), A = e.i(864860), b = e.i(887527), u = e.i(203828), j = e.i(325059), w = e.i(601583), v = e.i(256266);
  let I = "trueblue", O = ({ session: e2 }) => {
    let r2 = (0, u.useRouter)(), a2 = (0, j.i)(), s2 = { whitespace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, o2 = e2.generatorSettings, p2 = o2?.prompt?.trim() || `${o2?.type ?? "Design"} design`, O2 = (0, w.$)(e2.updatedAt), T2 = `/design/${e2.id}`, y2 = (0, c.useCallback)(() => {
      r2.push(T2);
    }, [r2, T2]);
    return (0, i.jsx)(t.f, { as: g.f, href: T2, onClick: (e3) => {
      e3.preventDefault(), y2();
    }, bg: "white", borderRadius: "lg", display: "flex", border: "1px solid", boxShadow: "sm", borderColor: "white", variant: "plain", fontSize: "lg", py: 4, role: "group", minH: { base: 16, md: 20 }, _hover: (0, v.r)() ? {} : { color: `${I}.600`, textDecoration: "none", boxShadow: "md" }, children: (0, i.jsxs)(f.f, { spacing: "3", w: "100%", children: [e2.previewImageUrl && (0, i.jsx)(m.f, { flexShrink: 0, w: { base: "40px", md: "48px" }, h: { base: "40px", md: "48px" }, borderRadius: "md", overflow: "hidden", bg: "gray.100", children: (0, i.jsx)(h.f, { src: e2.previewImageUrl, alt: "", w: "100%", h: "100%", objectFit: "cover" }) }), (0, i.jsxs)(m.f, { overflow: "hidden", maxW: "100%", flex: 1, children: [(0, i.jsx)(b.f, { ...s2, textAlign: "start", fontSize: { base: "sm", md: "md" }, mb: [1, 1.5], children: p2 }), (0, i.jsxs)(b.f, { ...s2, textAlign: "start", maxW: "100%", fontWeight: "400", fontSize: { base: "xs", md: "sm" }, color: "gray.600", children: [(0, i.jsx)(x.f, { colorScheme: "purple", me: 1, children: (0, i.jsx)(d.O, { id: "Zg2XJo" }) }), " \xB7 ", O2] })] }), (0, i.jsx)(A.f, {}), (0, i.jsx)(m.f, { fontSize: { base: "sm", md: "md" }, color: "blackAlpha.400", _groupHover: { color: `${I}.500` }, children: (0, i.jsx)(l.f, { icon: a2 ? n.GZ : n.z1 }) })] }) });
  };
  var T = e.i(918228), y = e.i(892194), S = e.i(408122), P = e.i(507535), W = e.i(103104), C = e.i(576897), R = e.i(96889);
  let G = { [p.ee.Generate]: (0, i.jsx)(d.O, { id: "ziAjHi" }), [p.ee.GenerateV3]: (0, i.jsx)(d.O, { id: "AHZflp" }), [p.ee.Agent]: (0, i.jsx)(i.Fragment, { children: W.Hq }), [p.ee.PasteText]: (0, i.jsx)(d.O, { id: "yK5KbG" }), [p.ee.ImportGoogleDoc]: (0, i.jsx)(d.O, { id: "yYGwlq" }), [p.ee.ImportGoogleSlides]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [p.ee.ImportPdf]: (0, i.jsx)(d.O, { id: "-HOkuz" }), [p.ee.ImportWebpage]: (0, i.jsx)(d.O, { id: "6gz43w" }), [p.ee.UploadWordFile]: (0, i.jsx)(d.O, { id: "yYGwlq" }), [p.ee.UploadPpt]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [p.ee.UploadPptV2]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [p.ee.Api]: (0, i.jsx)(d.O, { id: "OZtEcz" }), [p.ee.FromTemplateApi]: (0, i.jsx)(d.O, { id: "OZtEcz" }), [p.ee.Remix]: (0, i.jsx)(d.O, { id: "Ppc4Yj" }), [p.ee.RemixTemplate]: (0, i.jsx)(d.O, { id: "xn-6nX" }), [p.ee.Studio]: (0, i.jsx)(d.O, { id: "qvQog4" }) }, z = ({ count: e2 }) => (0, i.jsx)(i.Fragment, { children: [...Array(e2)].map((e3, t2) => (0, i.jsx)(H, { children: (0, i.jsxs)(T.f, { spacing: 1, w: "100%", children: [(0, i.jsx)(s.f, { height: "1rem", borderRadius: "sm", w: "100%" }), (0, i.jsx)(m.f, { w: "12rem", children: (0, i.jsx)(s.f, { height: "0.875rem", borderRadius: "sm", w: "100%" }) })] }) }, t2)) }), E = ({ docGeneration: e2 }) => {
    let t2 = (0, u.useRouter)(), r2 = (0, j.i)(), { goToScreen: a2 } = (0, R.w)(), s2 = (0, y.W)("gray.600", "gray.400"), o2 = (0, y.W)("blackAlpha.400", "whiteAlpha.400"), f2 = { whitespace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, h2 = e2.draftInput?.prompt || e2.docGenerateInputs?.[0]?.prompt, g2 = e2.draftInput?.content || e2.docGenerateInputs?.[0]?.content || "", v2 = e2.generationType === p.ee.GenerateV3 && e2.gen3ChatTitle ? e2.gen3ChatTitle : (({ prompt: e3, content: i2, generationType: t3 }) => {
      let r3 = ((e4) => {
        for (let i3 of e4) {
          let e5 = i3.replace(/<[^>]*>/g, "");
          if (0 !== e5.trim().length && "---" !== e5.trim()) return e5.trim().replace(/^[#]{1,3}/, "");
        }
        return S.X._({ id: "wja8aL" });
      })(i2.split("\n"));
      return (t3 === p.ee.Generate || t3 === p.ee.Remix || t3 === p.ee.RemixTemplate || t3 === p.ee.FromTemplateApi) && e3 ? e3 : t3 === p.ee.UploadPptV2 && e3 ? e3 ?? "imported.pptx" : r3.slice(0, 100);
    })({ generationType: e2.generationType, prompt: h2, content: g2 }), I2 = (0, w.$)(e2.updatedTime), O2 = 0 === e2.docGenerateInputs.length, T2 = (0, C.U)(e2, { ref: "createWithAI" }), W2 = (0, c.useCallback)(() => {
      let { generationType: i2 } = e2;
      if (i2 === p.ee.GenerateV3) t2.push(`/generate-v3/${e2.id}`);
      else if (i2 === p.ee.Generate) a2("createGenerate", { generateId: e2.id, ref: "createWithAI" });
      else if (i2 === p.ee.Studio) a2("createStudio", { generateId: e2.id, ref: "createWithAI" });
      else if (i2 === p.ee.UploadPptV2) if (e2.draftInput) a2("createImportPpt", { generateId: e2.id, ref: "createWithAI" });
      else {
        let i3 = (0, P.default)(e2.docGenerateInputs), r3 = i3?.docId;
        if (!r3) throw Error(`No generated docId for PPT import docGeneration.id=${e2.id}`);
        t2.push(`/docs/${r3}`);
      }
      else i2 === p.ee.Remix || i2 === p.ee.RemixTemplate || i2 === p.ee.FromTemplateApi ? a2("remixPromptEditor", { generateId: e2.id, ref: "createWithAI" }) : a2("promptEditor", { generateId: e2.id, ref: "createWithAI" });
    }, [e2, a2, t2]);
    return (0, i.jsxs)(H, { href: T2, onClick: W2, children: [(0, i.jsxs)(m.f, { overflow: "hidden", maxW: "100%", children: [(0, i.jsx)(b.f, { ...f2, textAlign: "start", fontSize: { base: "sm", md: "md" }, mb: [1, 1.5], children: v2 }), (0, i.jsxs)(b.f, { ...f2, textAlign: "start", maxW: "100%", fontWeight: "400", fontSize: { base: "xs", md: "sm" }, color: s2, children: [G[e2.generationType], " \xB7 ", I2, O2 && (0, i.jsxs)(i.Fragment, { children: [" \xB7 ", (0, i.jsx)(x.f, { colorScheme: "teal", children: (0, i.jsx)(d.O, { id: "eneWvv" }) })] })] })] }), (0, i.jsx)(A.f, {}), (0, i.jsx)(m.f, { fontSize: { base: "sm", md: "md" }, color: o2, _groupHover: { color: "trueblue.500" }, children: (0, i.jsx)(l.f, { icon: r2 ? n.GZ : n.z1 }) })] });
  }, H = ({ children: e2, href: r2, onClick: a2, ...s2 }) => (0, i.jsx)(t.f, { as: g.f, href: r2 || void 0, onClick: (e3) => {
    e3.preventDefault(), a2?.();
  }, borderRadius: "lg", display: "flex", boxShadow: "sm", variant: "plain", fontSize: "lg", py: 4, spacing: "3", role: "group", minH: { base: 16, md: 20 }, ...s2, children: (0, i.jsx)(f.f, { spacing: "3", w: "100%", children: e2 }) }), _ = (0, c.memo)(({ data: e2, designSessions: x2 = [], fetchMore: m2, loading: f2 }) => {
    let { isInModal: h2 } = (0, R.w)(), [g2, A2] = (0, c.useState)(false), b2 = e2?.docGenerations.pageInfo, u2 = (0, c.useCallback)(() => {
      b2?.hasNextPage && b2?.endCursor && (A2(true), m2({ variables: { after: b2?.endCursor } }).finally(() => {
        A2(false);
      }));
    }, [m2, b2]), j2 = (0, c.useMemo)(() => [...(e2?.docGenerations?.edges.map((e3) => e3.node).filter((e3) => !h2 || e3.generationType !== p.ee.Remix && e3.generationType !== p.ee.RemixTemplate) || []).map((e3) => ({ type: "docGeneration", data: e3, updatedAt: new Date(e3.updatedTime).getTime() })), ...h2 ? [] : x2.map((e3) => ({ type: "designSession", data: e3, updatedAt: new Date(e3.updatedAt).getTime() }))].sort((e3, i2) => i2.updatedAt - e3.updatedAt), [e2?.docGenerations?.edges, x2, h2, h2]), w2 = j2.length > 0;
    return (0, i.jsxs)(o.f, { align: "stretch", spacing: [2, 3], children: [(0, i.jsx)(a.f, { size: "md", mb: [2, 3], textAlign: "center", children: f2 ? (0, i.jsx)(r.V, { children: (0, i.jsx)(s.f, { w: "50%", h: 6 }) }) : w2 ? (0, i.jsx)(d.O, { id: "yvKMb-" }) : (0, i.jsx)(i.Fragment, {}) }), (0, i.jsx)(o.f, { spacing: 3, align: "stretch", children: f2 ? (0, i.jsx)(z, { count: 5 }) : w2 ? j2.map((e3) => "docGeneration" === e3.type ? (0, i.jsx)(E, { docGeneration: e3.data }, e3.data.id) : (0, i.jsx)(O, { session: e3.data }, e3.data.id)) : (0, i.jsx)(i.Fragment, {}) }), g2 && (0, i.jsx)(z, { count: 5 }), b2?.hasNextPage && (0, i.jsx)(t.f, { leftIcon: (0, i.jsx)(l.f, { icon: n.$E }), variant: "plain", boxShadow: "none", onClick: () => u2(), isLoading: g2, children: (0, i.jsx)(d.O, { id: "yQ2kGp" }) })] });
  });
  _.displayName = "RecentPrompts", e.s(["g", 0, 5, "N", 0, _], 489762);
}]);
