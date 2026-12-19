;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8fabf33d-1e92-b405-aafa-193ef7e8e72b");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 455079, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(969641), l = e.i(555145), r = e.i(887527), a = e.i(406112), t = e.i(541075);
  e.i(828525);
  var o = e.i(896620), d = e.i(408122), c = e.i(191788);
  e.i(185340);
  var x = e.i(976154), f = e.i(727961), j = e.i(25869), h = e.i(576897), u = e.i(35418);
  let p = ({ label: e2, ariaLabel: l2, icon: r2, iconColor: a2, isLoading: o2, isDisabled: d2, handler: c2 }) => (0, i.jsx)(n.f, { variant: "plain", size: "md", "aria-label": l2, onClick: c2, leftIcon: (0, i.jsx)(s.f, { color: a2, children: (0, i.jsx)(t.f, { icon: r2 }) }), boxShadow: "none", isLoading: o2, isDisabled: o2 || d2, _hover: { boxShadow: "md", borderColor: a2 }, children: e2 }), m = () => new BroadcastChannel("social_post");
  e.s(["p", 0, ({ doc: e2, exportMode: n2, cardRangesInput: t2, disabledMessage: g }) => {
    let { isOpen: O, onOpen: b, onClose: C } = (0, a.f)({ id: "linkedin-post-modal" }), { data: S, loading: v } = (0, f.i2)(), y = S?.userIntegrations?.integrations;
    (0, c.useEffect)(() => m().addEventListener("message", (e3) => {
      "true" === e3.data.success && "linkedin" === e3.data.platform && b();
    }), [b]);
    let E = !!g;
    return (0, i.jsxs)(l.f, { children: [(0, i.jsx)(o.f, { label: g || "", isDisabled: !E, placement: "top", children: (0, i.jsx)(s.f, { children: (0, i.jsx)(p, { label: (0, i.jsx)(r.f, { children: u.L.linkedin.label }), isLoading: v, ariaLabel: u.L.linkedin.cta(), icon: u.L.linkedin.icon, iconColor: E ? "gray.400" : u.L.linkedin.iconColor, isDisabled: E, handler: () => {
      y?.includes(x.FY.Linkedin) ? b() : (0, j.Z)({ url: (0, h.O)({ additionalScopes: h.G }), title: d.X._({ id: "Abf1Uw" }), w: 800, h: 600 });
    } }) }) }), O && (0, i.jsx)(u.U, { isSocialPostModalOpen: O, onSocialPostModalClose: C, socialPlatform: "linkedin", cardRangesInput: "all" === n2 ? "" : t2, doc: e2 })] });
  }, "L", 0, m]);
}, 35418, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(969641), l = e.i(358003), r = e.i(555145), a = e.i(775493), t = e.i(704077), o = e.i(112010), d = e.i(588183), c = e.i(75495), x = e.i(575329), f = e.i(751827), j = e.i(918228), h = e.i(887527), u = e.i(963912), p = e.i(277395), m = e.i(541075);
  e.i(828525);
  var g = e.i(876533), O = e.i(358280), b = e.i(408122), C = e.i(191788), S = e.i(162690), v = e.i(418755), y = e.i(592190), E = e.i(283591), w = e.i(551880);
  let k = { linkedin: { label: "LinkedIn", cta: () => b.X._({ id: "Ck0vYl" }), exportFormat: "pdf", localizedCTA: (0, i.jsx)(O.O, { id: "Ck0vYl" }), inProgressLabel: (0, i.jsx)(O.O, { id: "iPHeYN" }), icon: p.B, iconColor: "linkedin.700", maxLength: 3e3, thingsToNote: (0, i.jsx)(O.O, { id: "N_TitX" }) } }, _ = ({ socialPlatform: e2, doc: s2, message: l2, cardRangesInput: r2, modalClose: a2 }) => {
    let { handleExport: t2, exportInProgress: o2 } = (0, y.z)({ doc: s2, source: "share_panel", format: k[e2].exportFormat, formatLabel: k[e2].label, cardRanges: r2, socialPlatform: e2, socialPost: true, shareMessage: l2 });
    return (0, i.jsxs)(n.f, { w: "100%", variant: "solid", onClick: () => {
      t2(), setTimeout(() => {
        a2();
      }, 2e3);
    }, isDisabled: o2, children: [o2 && k[e2].inProgressLabel, !o2 && k[e2].localizedCTA] });
  };
  e.s(["L", 0, k, "U", 0, ({ socialPlatform: e2, isSocialPostModalOpen: p2, onSocialPostModalClose: y2, cardRangesInput: I, doc: A }) => {
    let [N, L] = (0, C.useState)(""), P = (0, E.N)(), R = (0, v.g)(w.CM), U = (0, C.useCallback)((i2) => {
      L(i2.target.value.substring(0, k[e2].maxLength));
    }, [e2]), T = A.title;
    return (0, i.jsx)(g.f, { isDark: P, children: (0, i.jsxs)(a.n, { isOpen: p2, onClose: y2, trapFocus: true, returnFocusOnClose: false, size: "xl", children: [(0, i.jsx)(f.f, {}), (0, i.jsxs)(d.f, { children: [(0, i.jsxs)(x.f, { children: [(0, i.jsx)(s.f, { display: "inline-block", me: "2.5", color: k[e2].iconColor, children: (0, i.jsx)(m.f, { icon: k[e2].icon, size: "lg" }) }), " ", k[e2].localizedCTA] }), (0, i.jsx)(o.f, {}), (0, i.jsx)(t.f, { children: (0, i.jsxs)(j.f, { spacing: 2, width: "100%", children: [(0, i.jsxs)(r.f, { alignItems: "center", justifyContent: "space-between", children: [(0, i.jsxs)(h.f, { flex: "1", noOfLines: 1, children: [(0, i.jsx)(O.O, { id: "sNsWEI", values: { docTitle: T } }), I && (0, i.jsxs)(l.f.span, { color: "gray.600", children: [" ", "slide" === R ? (0, i.jsx)(O.O, { id: "NeV1r4", values: { cardRangesInput: I } }) : (0, i.jsx)(O.O, { id: "N1G87L", values: { cardRangesInput: I } })] })] }), (0, i.jsx)(S.f, { length: N.length || 0, maxLength: k[e2].maxLength })] }), (0, i.jsx)(u.f, { height: "10em", placeholder: b.X._({ id: "p4W7fL" }), value: N, onChange: U }), k[e2].thingsToNote && (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: k[e2].thingsToNote })] }) }), (0, i.jsx)(c.f, { pb: "5", children: (0, i.jsx)(n.f, { w: "100%", variant: "solid", children: (0, i.jsx)(_, { doc: A, socialPlatform: e2, message: N, cardRangesInput: I, modalClose: y2 }) }) })] })] }) });
  }]);
}, 625126, 460108, 726261, (e) => {
  "use strict";
  e.s(["f", 0, "ph-no-capture"], 625126);
  var i, s = e.i(391398);
  let n = (0, e.i(275561).f)({ displayName: "WarningTwoIcon", d: "M23.119,20,13.772,2.15h0a2,2,0,0,0-3.543,0L.881,20a2,2,0,0,0,1.772,2.928H21.347A2,2,0,0,0,23.119,20ZM11,8.423a1,1,0,0,1,2,0v6a1,1,0,1,1-2,0Zm1.05,11.51h-.028a1.528,1.528,0,0,1-1.522-1.47,1.476,1.476,0,0,1,1.448-1.53h.028A1.527,1.527,0,0,1,13.5,18.4,1.475,1.475,0,0,1,12.05,19.933Z" });
  var l = e.i(40317), r = e.i(743373), a = e.i(428683), t = e.i(969641), o = e.i(335799), d = e.i(819197), c = e.i(402818), x = e.i(613616), f = e.i(555145), j = e.i(382167), h = e.i(346037), u = e.i(775493), p = e.i(704077), m = e.i(112010), g = e.i(588183), O = e.i(75495), b = e.i(575329), C = e.i(751827), S = e.i(918228), v = e.i(887527), y = e.i(620020), E = e.i(358280), w = e.i(408122), k = e.i(191788), _ = e.i(367792);
  e.i(185340);
  var I = e.i(976154), A = e.i(727961), N = e.i(103104), L = e.i(267617), P = e.i(839395), R = ((i = R || {}).SOLE_ADMIN = "sole_admin", i.BILLING_ADMIN = "billing_admin", i.ORG_MANAGED = "org_managed", i);
  let U = () => (0, s.jsxs)(f.f, { px: 2, py: 2, border: "2px solid var(--chakra-colors-red-500)", borderRadius: "md", children: [(0, s.jsx)(n, { w: 4, h: 4, color: "red.500" }), (0, s.jsx)(v.f, { fontSize: "sm", color: "red.500", children: (0, s.jsx)(E.O, { id: "Ofm9ns" }) })] }), T = ({ user: e2, workspace: i2, canDeleteAccount: a2, blockingReasons: t2, userRole: o2, onChatWithUs: d2 }) => {
    let f2 = e2 || i2?.memberCount && i2.memberCount <= 1;
    return (0, s.jsxs)(l.f, { status: f2 ? "error" : "warning", display: "flex", flexDirection: "column", alignItems: "normal", mt: 2, children: [(0, s.jsxs)(x.f, { pb: 3, flexDirection: ["column", "column", "row", "row"], align: "flex-start", gap: 2, children: [(0, s.jsxs)(x.f, { flex: 1, children: [(0, s.jsx)(r.E, { src: e2?.profileImageUrl, size: "sm", name: e2?.displayName || i2?.name }), (0, s.jsxs)(S.f, { spacing: 0, ms: 2, flex: "1", children: [(0, s.jsx)(v.f, { fontSize: "sm", flex: "1", wordBreak: "break-word", children: e2?.displayName || i2?.name }), e2 && (0, s.jsx)(v.f, { fontSize: "xs", color: "gray.600", flex: "1", wordBreak: "break-word", children: e2.email }), i2 && (0, s.jsx)(v.f, { fontSize: "xs", color: "gray.600", children: (0, s.jsx)(E.O, { id: "LaQ44M", values: { 0: i2.memberCount || 0 } }) })] })] }), (0, s.jsx)(x.f, { flexShrink: 1, children: (e2 || i2 && i2?.memberCount === 1) && (0, s.jsx)(U, {}) })] }), (0, s.jsx)(c.f, { borderColor: "blackAlpha.200" }), a2 && (0, s.jsxs)(v.f, { pt: 2, fontSize: "sm", color: f2 ? "red.500" : "yellow.700", children: [e2 && (0, s.jsxs)(s.Fragment, { children: ["\u26A0\uFE0F", " ", (0, s.jsx)(E.O, { id: "j95nHI", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: N.H0 } })] }), i2?.memberCount && (i2.memberCount > 1 ? (0, s.jsxs)(s.Fragment, { children: ["\u26A0\uFE0F ", (0, s.jsx)(E.O, { id: "QnF_9z" })] }) : (0, s.jsxs)(s.Fragment, { children: ["\u26A0\uFE0F", " ", (0, s.jsx)(E.O, { id: "PU-L-E", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: N.H0 } })] }))] }), !a2 && (0, s.jsx)(h.S, { spacing: 1, pt: 2, color: f2 ? "red.500" : "yellow.700", children: t2?.map((e3) => (0, s.jsxs)(h.I, { fontSize: "sm", children: [(0, s.jsx)(h.N, { as: n, color: "yellow.600" }), "sole_admin" === e3 && (0, s.jsx)(E.O, { id: "eFx5qm" }), "billing_admin" === e3 && (0, s.jsx)(E.O, { id: "neHE-o", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: N.yW }, components: { 0: (0, s.jsx)(j.f, { as: "button", color: "blue.500", textDecoration: "underline", onClick: d2 }), 1: (0, s.jsx)(j.f, { href: `mailto:${N.yW}`, color: "blue.500", textDecoration: "underline" }) } }), "org_managed" === e3 && ("admin" === o2 ? (0, s.jsx)(E.O, { id: "l7DA9l", values: { GAMMA_SUPPORT_EMAIL_ADDRESS: N.yW }, components: { 0: (0, s.jsx)(j.f, { as: "button", color: "blue.500", textDecoration: "underline", onClick: d2 }), 1: (0, s.jsx)(j.f, { href: `mailto:${N.yW}`, color: "blue.500", textDecoration: "underline" }) } }) : (0, s.jsx)(E.O, { id: "80BzaH" }))] }, e3)) })] });
  };
  e.s(["f", 0, ({ isOpen: e2, onClose: i2, user: n2 }) => {
    let [l2, r2] = (0, k.useState)(false), [c2, x2] = (0, k.useState)(false), { data: j2 } = (0, A.UU)(), h2 = (0, y.f)(), [R2] = (0, A.oa)(), U2 = (0, L.q)(), z2 = j2?.user?.workspaceMemberships?.filter((e3) => false === e3.disabled) || [], D2 = z2.map((e3) => e3.workspace), M2 = [], W2 = [];
    for (let e3 of z2) {
      let i3 = e3.workspace;
      if (!i3) continue;
      let s2 = i3.memberCount && i3.memberCount > 1, l3 = [];
      "admin" === e3.role && 1 === i3.adminCount && s2 && l3.push("sole_admin"), i3.billingAdminUserId === n2.id && s2 && l3.push("billing_admin"), l3.length > 0 && M2.push({ workspace: i3, reasons: l3, userRole: e3.role }), i3.gammaDataProcessingRole === I.VE.Processor && W2.push({ workspace: i3, reasons: ["org_managed"], userRole: e3.role });
    }
    let F2 = M2.length > 0, G2 = W2.length > 0, K2 = !F2 && !G2, X2 = (0, k.useCallback)(() => {
      x2(true), (0, P.F)(), R2().then(({ data: e3 }) => {
        e3 && (window.location.href = `${_.S.API_HOST}/logout?redirectTo=/user-deleted`);
      }).catch(() => {
        x2(false), h2({ title: "Delete account failed. Try again or reach out to Gamma support.", status: "error", duration: 3e3, position: "top", isClosable: true });
      });
    }, [h2, R2]);
    return (0, s.jsxs)(u.n, { isOpen: e2, onClose: i2, size: "lg", closeOnOverlayClick: false, children: [(0, s.jsx)(C.f, {}), (0, s.jsxs)(g.f, { p: 2, children: [(0, s.jsx)(b.f, { children: (0, s.jsx)(E.O, { id: "pj33Dr", values: { GAMMA_PROPER_NOUN: N.Wk } }) }), (0, s.jsx)(m.f, {}), (0, s.jsxs)(p.f, { children: [K2 && (0, s.jsxs)(S.f, { spacing: 3, children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "gICMDu" }) }), (0, s.jsxs)(a.f, { children: [(0, s.jsx)(v.f, { colorScheme: "gray", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "sG4820" }) }), (0, s.jsx)(T, { user: n2, canDeleteAccount: K2 })] }), D2 && D2.length > 0 && (0, s.jsxs)(a.f, { children: [(0, s.jsx)(v.f, { colorScheme: "gray", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "dFEw4P" }) }), D2?.map((e3) => (0, s.jsx)(T, { workspace: e3, canDeleteAccount: K2 }, e3?.id))] }), (0, s.jsxs)(a.f, { children: [(0, s.jsx)(v.f, { colorScheme: "gray", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "R3XcoA" }) }), (0, s.jsxs)(f.f, { bg: "gray.50", mt: 2, p: 3, ps: 2, spacing: 2, borderRadius: "sm", children: [(0, s.jsx)(d.f, { size: "lg", spacing: "1rem", p: 3, defaultChecked: l2, onChange: (e3) => r2(e3.target.checked) }), (0, s.jsx)(v.f, { fontSize: "sm", children: (0, s.jsx)(E.O, { id: "4YT8Pd" }) })] })] })] }), !K2 && (0, s.jsx)(S.f, { children: (0, s.jsxs)(a.f, { children: [F2 && (0, s.jsx)(v.f, { colorScheme: "gray", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "nhUDfL" }) }), (F2 ? M2 : W2).map((e3) => (0, s.jsx)(T, { workspace: e3.workspace, canDeleteAccount: false, blockingReasons: e3.reasons, userRole: e3.userRole, onChatWithUs: U2 }, e3.workspace.id))] }) })] }), K2 && (0, s.jsx)(O.f, { children: (0, s.jsxs)(o.f, { children: [(0, s.jsx)(t.f, { variant: "ghost", colorScheme: "gray", onClick: i2, children: (0, s.jsx)(E.O, { id: "dEgA5A" }) }), (0, s.jsx)(t.f, { isDisabled: !l2, variant: "hazardous", onClick: X2, isLoading: c2, loadingText: w.X._({ id: "O71YIC" }), children: (0, s.jsx)(E.O, { id: "dfBVKc" }) })] }) })] })] });
  }], 460108);
  var z = e.i(344233), D = e.i(524473), M = e.i(541075), W = e.i(949125), F = e.i(917285), G = e.i(816350), K = e.i(47735);
  e.i(615835);
  var X = e.i(25747), B = e.i(242349);
  let H = ({ isOpen: e2, onClose: i2, onConfirm: n2, onDiscard: l2, isConfirmDisabled: r2, originalLocaleConfirmStrings: a2 }) => (0, s.jsxs)(u.n, { isOpen: e2, onClose: i2, size: "xl", children: [(0, s.jsx)(C.f, {}), (0, s.jsxs)(g.f, { children: [(0, s.jsx)(b.f, { children: (0, s.jsxs)(S.f, { spacing: 0, children: [(0, s.jsx)(E.O, { id: "sCTlv5" }), a2?.title ? (0, s.jsxs)(v.f, { children: ["(", a2?.title, ")"] }) : null] }) }), (0, s.jsx)(m.f, {}), (0, s.jsx)(p.f, { children: (0, s.jsxs)(S.f, { spacing: 0, children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "EVJO23" }) }), a2?.body ? (0, s.jsxs)(v.f, { children: ["(", a2?.body, ")"] }) : (0, s.jsx)(s.Fragment, {})] }) }), (0, s.jsx)(O.f, { children: (0, s.jsxs)(o.f, { flexWrap: "wrap", gap: "3", justifyContent: "flex-end", spacing: "0", children: [(0, s.jsx)(t.f, { variant: "ghost", onClick: l2, ...a2?.secondaryCTA ? { height: "fit-content", py: 4 } : {}, children: (0, s.jsxs)(S.f, { spacing: 0, children: [(0, s.jsx)(E.O, { id: "3EbjfR" }), a2?.secondaryCTA ? (0, s.jsxs)(v.f, { children: ["(", a2?.secondaryCTA, ")"] }) : null] }) }), (0, s.jsx)(t.f, { variant: "solid", onClick: n2, isDisabled: r2, ...a2?.primaryCTA ? { height: "fit-content", py: 4 } : {}, children: (0, s.jsxs)(S.f, { spacing: 0, children: [(0, s.jsx)(E.O, { id: "y3aU20" }), a2?.primaryCTA ? (0, s.jsxs)(v.f, { children: ["(", a2?.primaryCTA, ")"] }) : null] }) })] }) })] })] }), V = { route: "sign-in", profileImageUrl: "", firstName: "", lastName: "", authentication: { providers: [I.zP.Password], email: "" }, emails: { onboardingEmails: true, announcementEmails: true }, localeKey: void 0, allowTraining: void 0 };
  var Q = e.i(996651), Z = e.i(579650), q = e.i(843946), J = e.i(676828), Y = e.i(818315), $ = e.i(865639), ee = e.i(721455), ei = e.i(148318), es = e.i(826480), en = e.i(285042), el = e.i(704273), er = e.i(96095), ea = e.i(864860), et = e.i(7820), eo = e.i(654656), ed = e.i(892194), ec = e.i(277395);
  e.i(828525);
  var ex = e.i(896620), ef = e.i(315261), ej = e.i(395067), eh = e.i(330739), eu = e.i(130833), ep = e.i(200456), em = e.i(25869);
  e.i(61477);
  var eg = e.i(332729);
  e.i(734710);
  var eO = e.i(78387), eb = e.i(468738), eC = e.i(455079), eS = e.i(576897), ev = e.i(53158), ey = e.i(970346), eE = e.i(147349), ew = e.i(575084);
  e.i(261991);
  var ek = e.i(305524), e_ = e.i(464610), eI = e.i(160396);
  let eA = { cropped: null, original: null }, eN = ({ orgId: e2, firstName: i2, lastName: n2, profileImageUrl: l2, setStore: t2, uploadStatus: o2, setUploadStatus: c2 }) => {
    let [x2, j2] = (0, k.useState)(l2);
    (0, k.useEffect)(() => {
      j2(l2);
    }, [l2]);
    let [h2, u2] = (0, k.useState)(eA), [p2, m2] = (0, k.useState)("original");
    (0, k.useEffect)(() => {
      "error" === o2 && j2(l2);
    }, [o2, l2]);
    let g2 = h2.cropped && "cropped" === p2 ? h2.cropped : h2.original && "original" === p2 ? h2.original : x2, O2 = (0, k.useMemo)(() => ek.UppyUploader.createUppyInstance(e2, { onUploadStart: (e3) => {
      O2.getFile(e3.file.id) && (u2(eA), c2("uploading"), m2("original"), (0, eI.N)(e3.file.type || "") || j2(e3.tempUrl));
    }, onOriginalFileUpload: (e3) => {
      j2(e3.src), t2((i3) => ({ ...i3, profileImageUrl: e3.src })), u2((i3) => ({ ...i3, original: e3.src || null }));
    }, onUploadComplete: (e3) => {
      let i3 = e3.src;
      j2((e4) => e4 || i3), t2((e4) => ({ ...e4, profileImageUrl: i3 })), u2(() => ({ original: e3.src || null, cropped: e3.croppedFace || null })), c2("idle"), O2.cancelAll();
    }, onUploadFailed: () => {
      c2("error"), O2.cancelAll();
    } }, "profile"), [e2, t2, c2]), { onClick: b2, inputElement: C2 } = (0, e_.f)({ uppy: O2 }), y2 = (0, k.useCallback)(() => {
      j2(null), u2(eA), t2((e3) => ({ ...e3, profileImageUrl: null }));
    }, [t2]), w2 = (0, k.useCallback)((e3) => {
      let i3 = e3.target.checked;
      m2(i3 ? "cropped" : "original");
      let s2 = i3 ? h2.cropped : h2.original;
      j2(s2 || null), t2((e4) => ({ ...e4, profileImageUrl: s2 || null }));
    }, [h2.cropped, h2.original, t2]);
    return (0, s.jsxs)(S.f, { spacing: 3, alignItems: "center", children: [C2, (0, s.jsxs)(a.f, { w: 0, h: 0, children: [(0, s.jsx)(Y.f, { src: h2.original || void 0 }), (0, s.jsx)(Y.f, { src: h2.cropped || void 0 })] }), (0, s.jsx)(a.f, { position: "relative", children: (0, s.jsxs)(ee.k, { placement: "bottom-start", offset: [100, 0], children: [(0, s.jsx)(ex.f, { label: (0, s.jsx)(E.O, { id: "etzA4s" }), openDelay: 750, placement: "top", children: (0, s.jsx)(ei.f, { position: "relative", disabled: "uploading" === o2, userSelect: "none", cursor: "pointer", role: "group", _hover: { opacity: 0.9 }, children: (0, s.jsxs)(r.E, { src: g2 || void 0, name: `${i2} ${n2}`, size: { base: "xl", md: "2xl" }, _groupHover: { shadow: "lg" }, ignoreFallback: true, children: ["uploading" === o2 && (0, s.jsx)(ev.f, { position: "absolute", size: "full", justifyContent: "center", alignItems: "center", bg: "gray.300", opacity: 0.5, children: (0, s.jsx)(eE.f, { size: "xl", thickness: "2px" }) }), (0, s.jsx)(ev.f, { position: "absolute", bottom: 0, insetEnd: 0, borderRadius: "full", color: "gray.800", textAlign: "center", bg: "gray.200", size: 9, _groupHover: { shadow: "lg", transform: "scale(1.02)" }, children: (0, s.jsx)(M.f, { icon: x2 ? D.dm : D.Vq, width: 16, height: 16, size: "xs" }) })] }) }) }), (0, s.jsxs)(el.f, { fontSize: "sm", children: [(0, s.jsx)(en.f, { onClick: () => {
      "uploading" !== o2 && b2();
    }, children: (0, s.jsxs)(f.f, { children: [(0, s.jsx)(M.f, { icon: ew.Iw }), (0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "wPTug2" }) })] }) }), x2 && (0, s.jsx)(es.f, {}), x2 && (0, s.jsx)(en.f, { onClick: y2, children: (0, s.jsxs)(f.f, { color: "var(--chakra-colors-red-500)", children: [(0, s.jsx)(M.f, { icon: D.ff, color: "var(--chakra-colors-red-500)" }), (0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "k8od7T" }) })] }) })] })] }) }), (0, s.jsx)(ey.f, { in: !!x2 && !!h2.cropped && x2 !== l2 && "idle" === o2, animateOpacity: true, children: (0, s.jsx)(d.f, { size: "sm", fontSize: "12px", color: "gray.500", isChecked: "cropped" === p2, onChange: w2, mb: 3, children: (0, s.jsx)(E.O, { id: "-J8_VC" }) }) }), (0, s.jsx)(Z.f, { children: "error" === o2 && (0, s.jsx)(E.O, { id: "CCcfKO" }) })] });
  }, eL = ({ isOpen: e2, onClose: i2, onConfirm: n2 }) => (0, s.jsxs)(u.n, { isOpen: e2, onClose: i2, isCentered: true, children: [(0, s.jsx)(C.f, {}), (0, s.jsxs)(g.f, { children: [(0, s.jsx)(b.f, { children: (0, s.jsx)(E.O, { id: "1FFoxQ" }) }), (0, s.jsx)(m.f, {}), (0, s.jsx)(p.f, { children: (0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "RLdvpT", values: { GAMMA_PROPER_NOUN: N.Wk }, components: { 0: (0, s.jsx)("strong", {}) } }) }) }), (0, s.jsxs)(O.f, { children: [(0, s.jsx)(t.f, { variant: "plain", me: 3, onClick: i2, children: (0, s.jsx)(E.O, { id: "1cHrEd" }) }), (0, s.jsx)(t.f, { variant: "hazardous", onClick: n2, children: (0, s.jsx)(E.O, { id: "M5446u" }) })] })] })] }), eP = ({ orgId: e2, store: i2, setStore: n2, onClose: l2, tabIndex: r2, setTabIndex: a2, setRoute: o2, onAccountDeleteModalOpen: d2, isDirty: f2, onResetStore: j2, isSaving: h2, hasSentAddPasswordEmail: u2, initialTabKey: m2, onInitialTabApplied: g2, profileImageUploadStatus: b2, setProfileImageUploadStatus: C2 }) => {
    let y2 = (0, k.useMemo)(() => (i2.firstName ?? "").trim().length < 1 && (i2.lastName ?? "").trim().length < 1, [i2]), _2 = y2 || "uploading" === b2, I2 = (0, eg.f)(), A2 = (0, k.useMemo)(() => {
      let l3 = [{ key: "basic-info", label: (0, s.jsx)(E.O, { id: "o-K7xz" }), icon: D.R6, content: (0, s.jsx)(eR, { orgId: e2, store: i2, setStore: n2, hasErrorWithNames: y2, profileImageUploadStatus: b2, setProfileImageUploadStatus: C2 }) }, { key: "email-notifications", label: (0, s.jsx)(E.O, { id: "aW3TOw" }), description: (0, s.jsx)(E.O, { id: "2ZAirE" }), icon: D.m_, content: (0, s.jsx)(eT, { store: i2, setStore: n2 }) }, { key: "sign-in-security", label: (0, s.jsx)(E.O, { id: "T0jvBg" }), icon: D.yG, content: (0, s.jsx)(eU, { store: i2, setRoute: o2, onAccountDeleteModalOpen: d2, hasSentAddPasswordEmail: u2 }) }];
      return "hidden" !== I2 && l3.push({ key: "privacy", label: (0, s.jsx)(E.O, { id: "4GGzDT" }), icon: D.Sy, content: (0, s.jsx)(ez, { store: i2, setStore: n2, visibility: I2 }) }), l3.push({ key: "achievements", label: (0, s.jsx)(E.O, { id: "sW1JHB" }), description: (0, s.jsx)(E.O, { id: "GVWl0Z", values: { GAMMA_PROPER_NOUN: N.Wk, LINKEDIN_PROPER_NOUN: N.z9 } }), icon: D.Ss, content: (0, s.jsx)(eF, { store: i2 }) }), l3;
    }, [e2, i2, n2, y2, b2, C2, o2, d2, u2, I2]), L2 = (0, k.useMemo)(() => A2.map((e3) => ({ key: e3.key, label: e3.label, icon: (0, s.jsx)(M.f, { icon: e3.icon, fixedWidth: true }) })), [A2]), P2 = (0, k.useMemo)(() => {
      let e3 = r2 < A2.length ? r2 : 0, i3 = A2[e3];
      return { key: i3.key, label: i3.label, icon: (0, s.jsx)(M.f, { icon: i3.icon, fixedWidth: true }) };
    }, [r2, A2]);
    (0, k.useEffect)(() => {
      r2 >= A2.length && a2(0);
    }, [A2.length, r2, a2]), (0, k.useEffect)(() => {
      if (m2) {
        let e3 = A2.findIndex((e4) => e4.key === m2);
        -1 !== e3 && (a2(e3), g2?.());
      }
    }, [m2, A2, a2, g2]);
    let R2 = (0, k.useCallback)((e3) => {
      a2(A2.findIndex((i3) => i3.key === e3.key));
    }, [a2, A2]);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(p.f, { p: "6", children: (0, s.jsxs)(S.f, { spacing: "6", children: [(0, s.jsx)(ej.f, { options: L2, selectedOption: P2, setSelectedOption: R2, dropdownButtonLeftIcon: P2.icon, dropdownMenuTitle: w.X._({ id: "T3FM0r" }), size: "md" }), (0, s.jsxs)(S.f, { spacing: "4", children: [A2[r2].description && (0, s.jsx)(v.f, { children: A2[r2].description }), A2[r2].content] })] }) }), (0, s.jsx)(c.f, {}), (0, s.jsx)(O.f, { children: (0, s.jsxs)(x.f, { flexWrap: "wrap", justifyContent: "flex-end", gap: 2, children: [f2 && (0, s.jsx)(t.f, { variant: "ghost", colorScheme: "gray", onClick: j2, children: (0, s.jsx)(E.O, { id: "dEgA5A" }) }), (0, s.jsx)(t.f, { variant: "solid", isDisabled: _2, onClick: l2, isLoading: h2, children: f2 ? (0, s.jsx)(E.O, { id: "y3aU20" }) : (0, s.jsx)(E.O, { id: "DPfwMq" }) })] }) })] });
  }, eR = ({ orgId: e2, store: i2, setStore: n2, hasErrorWithNames: l2, profileImageUploadStatus: r2, setProfileImageUploadStatus: a2 }) => {
    let t2 = i2.authentication.email, o2 = i2.profileImageUrl, d2 = (0, G.d)();
    return (0, eu.f)(i2.localeKey || d2), (0, s.jsxs)(S.f, { spacing: 4, direction: { base: "column", md: "row" }, children: [(0, s.jsxs)(S.f, { flex: "1.5", alignItems: "center", spacing: "3", children: [(0, s.jsx)(eN, { orgId: e2, firstName: i2.firstName, lastName: i2.lastName, profileImageUrl: o2, setStore: n2, uploadStatus: r2, setUploadStatus: a2 }), (0, s.jsxs)(S.f, { w: "100%", alignItems: "center", spacing: "1", children: [(0, s.jsxs)(v.f, { fontWeight: "bold", textAlign: "center", fontSize: "xl", wordBreak: "break-word", maxW: "100%", children: [i2.firstName, " ", i2.lastName] }), (0, s.jsx)(v.f, { color: "gray.500", wordBreak: "break-word", maxW: "100%", children: t2 })] })] }), (0, s.jsxs)(S.f, { flex: "2", spacing: "4", minW: "0", children: [(0, s.jsxs)(Q.K, { isInvalid: l2, children: [(0, s.jsx)(q.f, { children: (0, s.jsx)(E.O, { id: "V1EGGU" }) }), (0, s.jsx)($.f, { w: "100%", value: i2.firstName, onChange: (e3) => n2((i3) => ({ ...i3, firstName: e3.target.value.slice(0, 60) })) })] }), (0, s.jsxs)(Q.K, { isInvalid: l2, children: [(0, s.jsx)(q.f, { children: (0, s.jsx)(E.O, { id: "1ZaQUH" }) }), (0, s.jsx)($.f, { w: "100%", value: i2.lastName, onChange: (e3) => n2((i3) => ({ ...i3, lastName: e3.target.value.slice(0, 60) })) }), (0, s.jsx)(Z.f, { children: (0, s.jsx)(E.O, { id: "yQeiGC" }) })] }), (0, s.jsxs)(Q.K, { children: [(0, s.jsx)(q.f, { children: (0, s.jsxs)(S.f, { direction: "row", alignItems: "center", gap: 2, children: [(0, s.jsx)(M.f, { icon: D.U2 }), (0, s.jsx)(E.O, { id: "vXIe7J" })] }) }), (0, s.jsx)(eh.f, { selectedLocale: ep.f[d2], onLocaleSelect: (e3) => {
      n2((i3) => ({ ...i3, localeKey: e3 }));
    } })] })] })] });
  }, eU = ({ store: e2, setRoute: i2, onAccountDeleteModalOpen: n2, hasSentAddPasswordEmail: l2 }) => {
    let [r2, o2] = (0, k.useState)(false), [d2] = (0, A.Gz)(), x2 = (0, y.f)(), j2 = (0, eb.T)(), h2 = (0, k.useCallback)(() => {
      o2(false);
    }, []), u2 = (0, k.useCallback)(async () => {
      try {
        let e3 = await d2();
        e3.data?.signOutOfAllDevices?.success && ((0, P.F)(), j2?.track(eO.o.USER_SIGNOUT_ALL_DEVICES, { success: true }), window.location.href = `${_.S.API_HOST}/logout`);
      } catch {
        j2?.track(eO.o.USER_SIGNOUT_ALL_DEVICES, { success: false }), x2({ title: (0, s.jsx)(E.O, { id: "SlfejT" }), description: (0, s.jsx)(E.O, { id: "GZmirP" }), status: "error", duration: 5e3, isClosable: true });
      } finally {
        o2(false);
      }
    }, [d2, x2, j2]), p2 = e2.authentication.providers.includes(I.zP.Password), m2 = e2.authentication.providers.includes(I.zP.Sso), g2 = e2.authentication.email, O2 = [{ provider: I.zP.Google, icon: (0, s.jsx)(Y.f, { src: "https://static.gamma.app/icons/v0/google_logo-ed9087d7.svg" }), label: (0, s.jsx)(s.Fragment, { children: g2 }) }, { provider: I.zP.Apple, icon: (0, s.jsx)(M.f, { icon: ec.j, fixedWidth: true }), label: (0, s.jsx)(E.O, { id: "QsDjlD" }) }].filter((i3) => e2.authentication.providers.includes(i3.provider)), b2 = (0, k.useCallback)((e3) => {
      i2(e3);
    }, [i2]);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(S.f, { spacing: "6", divider: (0, s.jsx)(c.f, {}), children: [(0, s.jsxs)(S.f, { spacing: "4", children: [(0, s.jsxs)(J.f, { as: "h4", size: "sm", children: [(0, s.jsx)(M.f, { icon: D.Sa }), " ", (0, s.jsx)(E.O, { id: "P8fBlG" })] }), m2 ? (0, s.jsx)(a.f, { children: (0, s.jsx)(f.f, { p: "5", border: "2px solid", borderColor: "gray.100", borderRadius: "md", spacing: "3", boxShadow: "sm", children: (0, s.jsx)(v.f, { fontWeight: "medium", children: (0, s.jsx)(E.O, { id: "vnS6Rf" }) }) }) }) : (0, s.jsxs)(s.Fragment, { children: [O2.length > 0 && (0, s.jsxs)(a.f, { children: [(0, s.jsxs)(f.f, { justifyContent: "space-between", alignItems: "flex-start", children: [(0, s.jsx)(E.O, { id: "sdDSDG" }), !p2 && (0, s.jsx)(ex.f, { placement: "top", label: w.X._({ id: "dqLfRI", values: { displayEmail: g2 } }), children: (0, s.jsx)(t.f, { variant: "link", onClick: () => b2("add-password"), isDisabled: l2, children: (0, s.jsx)(E.O, { id: "5_Zg7X" }) }) })] }), (0, s.jsx)(f.f, { spacing: "3", children: O2.map((e3) => (0, s.jsxs)(f.f, { p: "5", border: "2px solid", borderColor: "gray.100", borderRadius: "md", spacing: "3", boxShadow: "sm", children: [e3.icon, (0, s.jsx)(v.f, { children: e3.label })] }, e3.provider)) })] }), p2 && (0, s.jsxs)(S.f, { spacing: "4", children: [(0, s.jsxs)(Q.K, { children: [(0, s.jsx)(f.f, { justifyContent: "space-between", children: (0, s.jsx)(q.f, { children: (0, s.jsx)(E.O, { id: "O3oNi5" }) }) }), (0, s.jsx)($.f, { value: e2.authentication.email, pointerEvents: "none", readOnly: true })] }), (0, s.jsxs)(Q.K, { children: [(0, s.jsxs)(f.f, { justifyContent: "space-between", mb: 2, children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "8ZsakT" }) }), (0, s.jsx)(t.f, { variant: "link", onClick: () => b2("update-password"), children: (0, s.jsx)(E.O, { id: "Q3MPWA" }) })] }), (0, s.jsx)($.f, { value: "password", type: "password", pointerEvents: "none", readOnly: true })] })] })] })] }), (0, s.jsxs)(S.f, { spacing: "4", children: [(0, s.jsxs)(J.f, { as: "h4", size: "sm", children: [(0, s.jsx)(M.f, { icon: D.Lm }), " ", (0, s.jsx)(E.O, { id: "qwhpzz" })] }), (0, s.jsx)(t.f, { variant: "plain", width: "fit-content", size: "md", leftIcon: (0, s.jsx)(M.f, { icon: D.fk, fixedWidth: true }), onClick: () => o2(true), children: (0, s.jsx)(E.O, { id: "eFB9sk" }) })] }), (0, s.jsxs)(S.f, { spacing: "4", children: [(0, s.jsxs)(J.f, { as: "h4", size: "sm", children: [(0, s.jsx)(M.f, { icon: D.yR, fixedWidth: true }), " ", (0, s.jsx)(E.O, { id: "Zz6Cxn" })] }), (0, s.jsx)(t.f, { variant: "hazardous", width: "fit-content", leftIcon: (0, s.jsx)(M.f, { icon: D.ff, fixedWidth: true }), onClick: n2, children: (0, s.jsx)(E.O, { id: "ktknoE" }) })] })] }), (0, s.jsx)(eL, { isOpen: r2, onClose: h2, onConfirm: u2 })] });
  }, eT = ({ store: e2, setStore: i2 }) => {
    let n2 = (0, ed.W)("gray.100", "elevation.3");
    return (0, s.jsxs)(S.f, { p: "4", bg: n2, borderRadius: "md", children: [(0, s.jsxs)(f.f, { w: "100%", justifyContent: "space-between", children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "aQpE_g" }) }), (0, s.jsx)(et.f, { size: "md", isChecked: e2.emails.onboardingEmails, onChange: (e3) => i2((i3) => ({ ...i3, emails: { ...i3.emails, onboardingEmails: e3.target.checked } })) })] }), (0, s.jsxs)(f.f, { w: "100%", justifyContent: "space-between", children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "ThnnAz" }) }), (0, s.jsx)(et.f, { size: "md", isChecked: e2.emails.announcementEmails, onChange: (e3) => i2((i3) => ({ ...i3, emails: { ...i3.emails, announcementEmails: e3.target.checked } })) })] })] });
  }, ez = ({ store: e2, setStore: i2, visibility: n2 }) => {
    let l2 = (0, ed.W)("gray.100", "elevation.3"), r2 = "opt-out-not-allowed" === n2, a2 = (0, s.jsx)(E.O, { id: "dWUbQf" });
    return (0, s.jsxs)(eo.f, { gap: 4, alignItems: "flex-start", children: [(0, s.jsx)(S.f, { w: "100%", children: (0, s.jsx)(J.f, { as: "h4", size: "sm", children: (0, s.jsx)(E.O, { id: "4GGzDT" }) }) }), (0, s.jsxs)(f.f, { w: "100%", justifyContent: "space-between", alignItems: "flex-start", p: "4", bg: l2, borderRadius: "md", children: [(0, s.jsxs)(S.f, { spacing: "1", children: [(0, s.jsxs)(v.f, { children: [(0, s.jsx)(E.O, { id: "1ox5UJ" }), " ", (0, s.jsx)(ef.f, { label: (0, s.jsx)(E.O, { id: "iSehup" }) })] }), r2 && (0, s.jsx)(v.f, { fontSize: "xs", color: "gray.600", children: a2 })] }), (0, s.jsx)(ex.f, { placement: "top", label: a2, isDisabled: !r2, shouldWrapChildren: true, children: (0, s.jsx)(et.f, { id: "allow-training", size: "md", isChecked: !r2 && e2.allowTraining, isDisabled: r2, onChange: (e3) => i2((i3) => ({ ...i3, allowTraining: e3.target.checked })) }) })] })] });
  }, eD = [I.eA.AiCreator, I.eA.AiStoryteller, I.eA.AiTrailblazer, I.eA.AiMaven], eM = eD.length, eW = (e2) => {
    switch (e2) {
      case I.eA.AiCreator:
        return w.X._({ id: "MWHvub" });
      case I.eA.AiStoryteller:
        return w.X._({ id: "7a7IqU" });
      case I.eA.AiTrailblazer:
        return w.X._({ id: "OD4lwd" });
      case I.eA.AiMaven:
        return w.X._({ id: "xZlctA" });
    }
  }, eF = ({ store: e2 }) => {
    let { data: i2, loading: n2, refetch: l2 } = (0, A.k)(), { data: o2, loading: d2 } = (0, A.i2)(), c2 = o2?.userIntegrations?.integrations, [j2, { loading: h2 }] = (0, A.wl)(), [u2, { loading: p2 }] = (0, A.q2)(), m2 = (0, y.f)(), g2 = (0, eb.T)(), O2 = (0, ed.W)("gray.100", "gray.700"), b2 = (0, ed.W)("gray.200", "gray.600"), C2 = (0, ed.W)("purple.500", "purple.300"), S2 = i2?.userSkillLevel?.tier ?? null, _2 = i2?.userSkillLevel?.level ?? null, L2 = i2?.userSkillLevel?.lastPublishedAt ?? null, P2 = null != S2 && null != _2, R2 = null != L2, U2 = S2 ? eW(S2) : null, T2 = null != _2 && _2 < eM ? eD[_2] : null, z2 = T2 ? eW(T2) : null, W2 = (0, k.useCallback)(async () => {
      try {
        let { data: e3 } = await j2(), i3 = e3?.publishLinkedInSkill;
        g2?.track(eO.o.LINKEDIN_SKILL_PUBLISH_SUCCEEDED, { tier: i3?.tier }), m2({ title: w.X._({ id: "0KVJR8" }), status: "success", duration: 5e3 }), l2();
      } catch (s2) {
        let e3 = s2?.graphQLErrors?.[0], i3 = e3?.extensions?.code;
        if ("NEEDS_RECONNECT" === i3) return void (0, em.Z)({ url: (0, eS.O)({ additionalScopes: eS.G }), title: w.X._({ id: "Abf1Uw" }), w: 800, h: 600 });
        g2?.track(eO.o.LINKEDIN_SKILL_PUBLISH_FAILED, { code: i3, reason: e3?.extensions?.reason }), m2({ title: "NOT_ELIGIBLE" === i3 ? w.X._({ id: "QtSF5K", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: N.H0 } }) : w.X._({ id: "YbjLU8" }), status: "error", duration: 5e3 });
      }
    }, [j2, m2, g2, l2]), F2 = (0, k.useCallback)(async () => {
      g2?.track(eO.o.LINKEDIN_SKILL_DISCONNECT_CLICKED);
      try {
        await u2(), g2?.track(eO.o.LINKEDIN_SKILL_DISCONNECT_SUCCEEDED), m2({ title: w.X._({ id: "_MHb2B" }), status: "success", duration: 5e3 }), l2();
      } catch {
        m2({ title: w.X._({ id: "4TIyPI" }), status: "error", duration: 5e3 });
      }
    }, [u2, m2, g2, l2]);
    (0, k.useEffect)(() => {
      let e3 = (0, eC.L)(), i3 = (e4) => {
        "true" === e4.data.success && "linkedin" === e4.data.platform && W2();
      };
      return e3.addEventListener("message", i3), () => {
        e3.removeEventListener("message", i3);
      };
    }, [W2]);
    let G2 = (0, k.useCallback)(() => {
      g2?.track(eO.o.LINKEDIN_SKILL_PUBLISH_CLICKED), c2?.includes(I.FY.Linkedin) ? W2() : (0, em.Z)({ url: (0, eS.O)({ additionalScopes: eS.G }), title: w.X._({ id: "Abf1Uw" }), w: 800, h: 600 });
    }, [c2, W2, g2]), K2 = d2 || h2 || p2, X2 = R2 ? (0, s.jsxs)(ee.k, { children: [(0, s.jsx)(ei.f, { as: t.f, variant: "outline", rightIcon: (0, s.jsx)(M.f, { icon: D.dH }), isLoading: K2, children: (0, s.jsx)(E.O, { id: "wckWOP" }) }), (0, s.jsxs)(el.f, { children: [(0, s.jsx)(en.f, { icon: (0, s.jsx)(M.f, { icon: D.m1 }), onClick: G2, children: (0, s.jsx)(E.O, { id: "lb_UU4" }) }), (0, s.jsx)(es.f, {}), (0, s.jsx)(en.f, { icon: (0, s.jsx)(M.f, { icon: D.fk }), onClick: F2, color: "red.500", children: (0, s.jsx)(E.O, { id: "OplwNp", values: { LINKEDIN_PROPER_NOUN: N.z9 } }) })] })] }) : (0, s.jsx)(ex.f, { placement: "top", label: w.X._({ id: "Qa0rBr", values: { LINKEDIN_PROPER_NOUN: N.z9 } }), isDisabled: P2, shouldWrapChildren: true, children: (0, s.jsx)(t.f, { variant: "solid", onClick: P2 ? G2 : void 0, isLoading: K2, isDisabled: !P2, leftIcon: (0, s.jsx)(M.f, { icon: ec.B }), children: (0, s.jsx)(E.O, { id: "T3kB4R", values: { LINKEDIN_PROPER_NOUN: N.z9 } }) }) });
    if (n2) return (0, s.jsxs)(eo.f, { spacing: 4, align: "stretch", children: [(0, s.jsx)(er.f, { h: "100px", borderRadius: "xl" }), (0, s.jsx)(er.f, { h: "24px" })] });
    let B2 = eW(eD[0]);
    return (0, s.jsxs)(eo.f, { spacing: 6, align: "stretch", children: [(0, s.jsx)(a.f, { bg: O2, borderRadius: "xl", p: 6, children: (0, s.jsxs)(f.f, { spacing: 4, children: [(0, s.jsx)(r.E, { size: "md", name: `${e2.firstName} ${e2.lastName}`, src: e2.profileImageUrl || void 0 }), P2 ? (0, s.jsxs)(eo.f, { align: "start", spacing: 0, flex: 1, minW: 0, children: [(0, s.jsxs)(v.f, { fontWeight: "bold", fontSize: "lg", children: [U2, " \xB7 ", N.Wk] }), (0, s.jsxs)(f.f, { spacing: 1, children: [(0, s.jsx)(v.f, { color: "gray.500", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "tcKcwL", values: { level: _2, TOTAL_TIERS: eM } }) }), R2 && (0, s.jsxs)(f.f, { spacing: 1, children: [(0, s.jsx)(v.f, { color: "gray.500", fontSize: "sm", children: "\xB7" }), (0, s.jsx)(M.f, { icon: D.BV, color: "var(--chakra-colors-green-500)", fontSize: "12px" }), (0, s.jsx)(v.f, { color: "green.500", fontSize: "sm", fontWeight: "medium", children: (0, s.jsx)(E.O, { id: "K8yCzs", values: { LINKEDIN_PROPER_NOUN: N.z9 } }) })] })] })] }) : (0, s.jsx)(v.f, { color: "gray.500", fontSize: "sm", children: (0, s.jsx)(E.O, { id: "OEzV42", values: { GAMMA_PROPER_NOUN: N.Wk } }) }), (0, s.jsx)(ea.f, {}), X2] }) }), (0, s.jsxs)(eo.f, { spacing: 2, align: "stretch", children: [(0, s.jsxs)(x.f, { justify: "space-between", children: [P2 ? (0, s.jsx)(v.f, { fontWeight: "medium", fontSize: "sm", children: U2 }) : (0, s.jsx)(a.f, {}), (0, s.jsx)(v.f, { color: "gray.500", fontSize: "sm", children: P2 && z2 ? (0, s.jsx)(E.O, { id: "tdKzVU", values: { nextTierName: z2 } }) : P2 ? null : (0, s.jsx)(E.O, { id: "V9iLJV", values: { firstTierName: B2 } }) })] }), (0, s.jsx)(f.f, { spacing: 2, children: Array.from({ length: eM }, (e3, i3) => (0, s.jsx)(a.f, { h: "6px", flex: 1, bg: i3 < (_2 ?? 0) ? C2 : b2, borderRadius: "full" }, i3)) })] })] });
  };
  var eG = e.i(210738), eK = e.i(957481), eX = e.i(297017), eB = D;
  let eH = ({ icon: e2 = eB.JT, iconColor: i2 = "green.500", iconProps: n2, title: l2, description: r2, children: t2 }) => {
    let o2 = (0, ed.W)(i2, i2);
    return (0, s.jsxs)(S.f, { alignItems: "center", p: "6", bg: "gray.100", spacing: "4", minH: "180px", justifyContent: "center", children: [(0, s.jsxs)(S.f, { alignItems: "center", textAlign: "center", spacing: "2", children: [(0, s.jsx)(a.f, { p: 2, children: (0, s.jsx)(M.f, { icon: e2, ...n2, size: "2x", style: { color: o2 } }) }), (0, s.jsx)(J.f, { as: "h3", size: "md", fontWeight: "700", fontFamily: "body", children: l2 }), r2 && (0, s.jsx)(v.f, { children: r2 })] }), t2] });
  }, eV = ({ store: e2, setRoute: i2, onEmailSent: n2 }) => {
    let [l2, r2] = (0, k.useState)(false), [a2, o2] = (0, k.useState)(false), d2 = (0, G.d)(), [c2] = (0, A.b8)(), x2 = (0, eb.T)(), f2 = (0, y.f)(), j2 = e2?.authentication?.email, h2 = () => {
      i2(null);
    }, u2 = async () => {
      o2(true);
      let e3 = false;
      try {
        let i3 = await (0, F.j)(I.Ef.AddPassword), s2 = await c2({ variables: { input: { email: j2, token: i3, scenario: I.ky.AddPassword, settings: { locale: d2 } } } }), { emailSent: l3 } = s2.data?.sendCode || {};
        if (!l3) throw Error("Failed to send email");
        r2(true), n2?.(), e3 = true;
      } catch (i3) {
        let e4 = (0, eK.P)(i3);
        if (e4?.[0] === eG.SSOErrorCode.SSO_REQUIRED) {
          let { title: e5 } = eX.f[eG.SSOErrorCode.SSO_REQUIRED];
          f2({ id: "sso-required-error", title: e5, description: (0, s.jsx)(E.O, { id: "1OOqQK" }), status: "error", position: "top", duration: 5e3, isClosable: true });
          return;
        }
      } finally {
        o2(false);
        let i3 = !!j2 && j2.toLowerCase().includes("@gmail.com");
        x2?.track(eO.o.USER_PASSWORD_ADD, { success: e3, isGmail: i3 });
      }
    };
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(p.f, { p: "6", children: (0, s.jsxs)(S.f, { spacing: "6", minH: "300px", children: [!l2 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "UvBNsM", values: { email: j2 }, components: { 0: (0, s.jsx)("strong", {}) } }) }), (0, s.jsx)(t.f, { w: "100%", leftIcon: (0, s.jsx)(M.f, { icon: D.m_, fixedWidth: true }), onClick: u2, isLoading: a2, isDisabled: l2, children: (0, s.jsx)(E.O, { id: "wlmEWp" }) })] }), l2 && (0, s.jsx)(eH, { icon: D.eB, iconColor: "#3182CE", title: (0, s.jsx)(E.O, { id: "CSCmIt" }), description: (0, s.jsx)(E.O, { id: "Qon8E4", values: { email: j2 }, components: { 0: (0, s.jsx)("strong", {}) } }) })] }) }), (0, s.jsxs)(O.f, { children: [!l2 && (0, s.jsx)(t.f, { variant: "plain", onClick: h2, isDisabled: a2, children: (0, s.jsx)(E.O, { id: "dEgA5A" }) }), l2 && (0, s.jsx)(t.f, { variant: "solid", onClick: h2, children: (0, s.jsx)(E.O, { id: "DPfwMq" }) })] })] });
  };
  e.i(723728);
  var eQ = e.i(239789), eZ = e.i(757477);
  let eq = ({ setRoute: e2 }) => {
    let i2 = (0, y.f)(), [n2, l2] = (0, k.useState)(""), [r2, a2] = (0, k.useState)(""), [d2, c2] = (0, k.useState)(""), [x2, f2] = (0, k.useState)(false), [j2, h2] = (0, k.useState)(false), [u2, m2] = (0, k.useState)(false), g2 = (0, eb.T)(), [b2] = (0, A.yM)(), C2 = !r2 || !d2 || !n2 || x2 || u2, _2 = async () => {
      f2(true);
      let e3 = false;
      try {
        let l3 = await b2({ variables: { input: { currentPassword: n2, newPassword: r2 } } });
        if (!l3.data?.changePassword?.success) return void i2({ title: (0, s.jsx)(E.O, { id: "WOLn0C" }), description: (0, s.jsx)(E.O, { id: "2TG1lq" }), status: "error", position: "top", isClosable: true });
        h2(true), i2({ title: (0, s.jsx)(E.O, { id: "DA2pbs" }), status: "success", position: "top" }), e3 = true;
      } catch (l3) {
        let e4 = (0, eK.P)(l3), n3 = e4?.[0];
        if (n3 && n3 in eX.f) {
          let { title: e5, description: s2 } = eX.f[n3];
          i2({ title: e5, description: s2, status: "error", position: "top", isClosable: true });
        } else i2({ title: (0, s.jsx)(E.O, { id: "WOLn0C" }), description: (0, s.jsx)(E.O, { id: "XLO6fp" }), status: "error", position: "top", isClosable: true });
      } finally {
        f2(false), g2?.track(eO.o.USER_PASSWORD_UPDATE, { success: e3 });
      }
    }, I2 = () => {
      e2(null);
    };
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(p.f, { p: "6", children: (0, s.jsxs)(S.f, { spacing: "4", children: [!j2 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(v.f, { children: (0, s.jsx)(E.O, { id: "NSicHD" }) }), (0, s.jsx)(eQ.t, { label: (0, s.jsx)(E.O, { id: "Pn2B7_" }), placeholder: w.X._({ id: "fR9laE" }), onChange: (e3) => l2(e3.target.value), showHelp: false }), (0, s.jsx)(eZ.f, { password: r2, setPassword: a2, retypedPassword: d2, setRetypedPassword: c2, onValidationChange: m2 })] }), j2 && (0, s.jsx)(eH, { title: (0, s.jsx)(E.O, { id: "fSy6T1" }), description: (0, s.jsx)(E.O, { id: "rzqEOW" }) })] }) }), (0, s.jsxs)(O.f, { children: [!j2 && (0, s.jsxs)(o.f, { children: [(0, s.jsx)(t.f, { variant: "plain", onClick: I2, isDisabled: x2, children: (0, s.jsx)(E.O, { id: "dEgA5A" }) }), (0, s.jsx)(t.f, { variant: "solid", onClick: _2, isDisabled: C2, isLoading: x2, children: (0, s.jsx)(E.O, { id: "Q3MPWA" }) })] }), j2 && (0, s.jsx)(t.f, { variant: "solid", onClick: I2, children: (0, s.jsx)(E.O, { id: "DPfwMq" }) })] })] });
  }, eJ = { "update-password": (0, s.jsx)(E.O, { id: "vEdQb2" }), "add-password": (0, s.jsx)(E.O, { id: "f_dPsx" }), "change-email": (0, s.jsx)(E.O, { id: "Xl7vxL" }) };
  async function eY(e2, i2, s2, n2, l2, r2) {
    if (!s2.current || !l2 || !r2) return false;
    let a2 = s2.current, t2 = {};
    i2.firstName !== a2.firstName && (t2.firstName = i2.firstName), i2.lastName !== a2.lastName && (t2.lastName = i2.lastName), i2.profileImageUrl !== a2.profileImageUrl && (!i2.profileImageUrl || (0, B.f)(i2.profileImageUrl)) && (t2.profileImageUrl = i2.profileImageUrl || ""), i2.allowTraining !== a2.allowTraining && (t2.trainingOptOut = !i2.allowTraining);
    let o2 = {}, d2 = a2.emails, c2 = i2.emails;
    c2.announcementEmails !== d2.announcementEmails && (o2.unsubscribeAnnouncementEmails = !c2.announcementEmails), c2.onboardingEmails !== d2.onboardingEmails && (o2.unsubscribeOnboardingEmails = !c2.onboardingEmails), i2.localeKey !== a2.localeKey && (o2.locale = i2.localeKey);
    try {
      Object.keys(t2).length > 0 && await n2({ variables: { input: { id: e2, ...t2 } } });
      let i3 = Object.keys(o2).length > 0;
      i3 && await l2({ set: o2 }), i3 || await r2();
    } catch {
      return false;
    }
    return true;
  }
  e.s(["f", 0, ({ orgId: e2, isOpen: i2, onClose: n2, onAccountDeleteModalOpen: l2, initialTabKey: r2 }) => {
    let [a2] = (0, A.U1)(), { data: t2 } = (0, A.UU)(), o2 = t2?.user, [d2, x2] = (0, k.useState)(false), { refetch: f2, setSettings: j2 } = (0, X.G)(), [h2, p2] = (0, k.useState)(0), [O2, S2] = (0, k.useState)(null), [v2, _2] = (0, k.useState)(false), N2 = (0, k.useCallback)(() => _2(true), []), L2 = (0, G.d)(), P2 = (0, k.useMemo)(() => L2, []), [R2, U2] = (0, k.useState)(P2), [T2, B2] = (0, k.useState)(false), [Q2, Z2] = (0, k.useState)("idle"), q2 = "uploading" === Q2, J2 = (0, y.f)(), Y2 = (0, k.useRef)(null), [$2, ee2] = (0, k.useState)(V);
    (0, k.useEffect)(() => {
      if (i2 && o2) {
        let e3, i3 = { ...(e3 = o2.authProviders?.length ? o2.authProviders.map((e4) => e4.authProvider) : [I.zP.Password], { ...V, profileImageUrl: o2.profileImageUrl || "", firstName: o2.firstName ?? "", lastName: o2.lastName ?? "", authentication: { providers: e3, email: o2.email ?? "" }, emails: { onboardingEmails: !o2.settings?.unsubscribeOnboardingEmails, announcementEmails: !o2.settings?.unsubscribeAnnouncementEmails }, allowTraining: !o2.trainingOptOutTime }), localeKey: R2 };
        Y2.current = structuredClone(i3), ee2(i3), x2(false);
      }
    }, [i2, o2, R2]);
    let [ei2, es2] = (0, k.useState)(false);
    (0, k.useEffect)(() => {
      es2(!(0, W.default)(Y2.current, $2));
    }, [$2]);
    let { isOpen: en2, onOpen: el2, onClose: er2 } = (0, K.f)({ id: "account-settings-unsaved-changes" }), ea2 = async () => {
      ei2 || q2 ? el2() : n2();
    }, et2 = async () => {
      if (!o2?.id || q2) return;
      if (!ei2) return void n2();
      B2(true);
      let e3 = await eY(o2?.id ?? "", $2, Y2, a2, j2, f2);
      B2(false), n2(), e3 ? J2({ title: (0, s.jsx)(E.O, { id: "wAvGr-" }), position: "top", status: "success", isClosable: true, duration: 3e3 }) : J2({ title: (0, s.jsx)(E.O, { id: "ttXyaw" }), position: "top", status: "error", isClosable: true, duration: 3e3 });
    }, [eo2] = (0, k.useState)({ title: w.X._({ id: "sCTlv5" }), body: w.X._({ id: "EVJO23" }), primaryCTA: w.X._({ id: "y3aU20" }), secondaryCTA: w.X._({ id: "3EbjfR" }) });
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(F.$, {}), (0, s.jsxs)(u.n, { trapFocus: false, isOpen: true, size: "5xl", onClose: ea2, children: [(0, s.jsx)(C.f, {}), (0, s.jsxs)(g.f, { children: [(0, s.jsxs)(b.f, { children: [null !== O2 && (0, s.jsx)(z.f, { "aria-label": "Back", size: "sm", variant: "ghost", icon: (0, s.jsx)(M.f, { icon: D.GZ }), onClick: () => {
      S2(null);
    }, me: 2 }), O2 && eJ[O2] || (0, s.jsx)(E.O, { id: "T3FM0r" })] }), (0, s.jsx)(c.f, {}), (0, s.jsx)(m.f, {}), null === O2 && (0, s.jsx)(eP, { orgId: e2, store: $2, setStore: ee2, onClose: et2, tabIndex: h2, setTabIndex: p2, setRoute: S2, onAccountDeleteModalOpen: () => {
      l2(), n2();
    }, isDirty: ei2, onResetStore: () => {
      Y2.current && ee2(structuredClone(Y2.current));
    }, isSaving: T2, hasSentAddPasswordEmail: d2, initialTabKey: v2 ? null : r2, onInitialTabApplied: N2, profileImageUploadStatus: Q2, setProfileImageUploadStatus: Z2 }), "add-password" === O2 && (0, s.jsx)(eV, { store: $2, setRoute: S2, onEmailSent: () => x2(true) }), "update-password" === O2 && (0, s.jsx)(eq, { setRoute: S2 })] })] }), (0, s.jsx)(H, { isOpen: en2, onClose: er2, onConfirm: et2, isConfirmDisabled: q2, onDiscard: () => {
      er2(), n2();
    }, originalLocaleConfirmStrings: R2 !== P2 ? eo2 : null })] });
  }], 726261);
}, 757477, 239789, 723728, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(918228), n = e.i(887527), l = e.i(263765), r = e.i(358280), a = e.i(408122), t = e.i(191788), o = e.i(996651), d = e.i(579650), c = e.i(843946), x = e.i(344233), f = e.i(865639), j = e.i(965837), h = e.i(774314), u = e.i(406112), p = e.i(897325), m = e.i(575084), g = e.i(541075);
  let O = (e2) => ({ [l.PasswordValidationError.TOO_SHORT]: a.X._({ id: "cUUVem" }), [l.PasswordValidationError.NO_UPPERCASE]: a.X._({ id: "-6oZdK" }), [l.PasswordValidationError.NO_LOWERCASE]: a.X._({ id: "Cjay54" }), [l.PasswordValidationError.NO_NUMBER]: a.X._({ id: "XcEl4D" }), [l.PasswordValidationError.NO_SYMBOL]: a.X._({ id: "EodnCE" }), [l.PasswordValidationError.TOO_LONG]: a.X._({ id: "aiMGfn" }), [l.PasswordValidationError.LEADING_OR_TRAILING_WHITESPACE]: a.X._({ id: "31I-KR" }) })[e2], b = (0, t.forwardRef)((e2, s2) => {
    let { isOpen: n2, onToggle: l2 } = (0, u.f)(), O2 = (0, t.useRef)(null), b2 = (0, t.useId)(), C = (0, p._)(O2, s2), S = !!e2?.error;
    return (0, i.jsxs)(o.K, { isInvalid: S, children: [(0, i.jsx)(c.f, { htmlFor: b2, fontSize: { base: "sm", md: "md" }, mb: 1, children: e2.label || (0, i.jsx)(r.O, { id: "8ZsakT" }) }), (0, i.jsxs)(j.H, { children: [(0, i.jsx)(f.f, { id: b2, ref: C, name: "password", type: n2 ? "text" : "password", autoComplete: "current-password", required: true, ...e2 }), (0, i.jsx)(h.w, { children: (0, i.jsx)(x.f, { variant: "ghost", "aria-label": n2 ? a.X._({ id: "KJAyEq" }) : a.X._({ id: "B-wtoH" }), size: "sm", icon: n2 ? (0, i.jsx)(g.f, { icon: m.uu }) : (0, i.jsx)(g.f, { icon: m.E2 }), onClick: () => {
      l2(), O2.current && O2.current.focus({ preventScroll: true });
    }, tabIndex: 0 }) })] }), e2.showHelp && (0, i.jsx)(o.v, { children: (0, i.jsx)(r.O, { id: "v6cuzy" }) }), e2.error && (0, i.jsx)(d.f, { children: e2.error })] });
  });
  b.displayName = "PasswordField", e.s(["t", 0, b, "o", 0, O], 239789), e.s([], 723728), e.s(["f", 0, ({ password: e2, setPassword: o2, retypedPassword: d2, setRetypedPassword: c2, onValidationChange: x2 }) => {
    let f2 = e2.length > 0 ? (0, l.validatePassword)(e2) : [], j2 = f2.map((e3) => O(e3)), h2 = e2 !== d2, u2 = (0 !== f2.length || h2) && e2.length > 0;
    return (0, t.useEffect)(() => {
      x2?.(u2);
    }, [u2, x2]), (0, i.jsxs)(s.f, { spacing: 4, children: [(0, i.jsx)(b, { label: (0, i.jsx)(r.O, { id: "_nT6AE" }), placeholder: a.X._({ id: "0StR7t" }), value: e2, onChange: (e3) => o2(e3.target.value), showHelp: false }), (0, i.jsx)(b, { label: (0, i.jsx)(r.O, { id: "u968bF" }), placeholder: a.X._({ id: "hyMBbi" }), value: d2, onChange: (e3) => c2(e3.target.value), showHelp: true }), (0, i.jsxs)(s.f, { spacing: 1, mt: 1, children: [h2 && (0, i.jsx)(n.f, { color: "red.500", fontSize: "sm", children: (0, i.jsx)(r.O, { id: "iHXlwG" }) }), j2.map((e3, s2) => (0, i.jsx)(n.f, { color: "red.500", fontSize: "sm", children: e3 }, s2))] })] });
  }], 757477);
}]);
