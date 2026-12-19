;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "47ff218d-732b-0b63-0e39-c2fbe473c3c4");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 922529, 1763, 681089, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(29215), s = e.i(40317), r = e.i(404529), n = e.i(428683), o = e.i(969641), a = e.i(335799), l = e.i(970346), d = e.i(116734), c = e.i(613616), x = e.i(555145), f = e.i(382167), m = e.i(864860), g = e.i(147349), p = e.i(918228), j = e.i(865786), u = e.i(878726), h = e.i(260241), b = e.i(480801), y = e.i(595995), O = e.i(887527), v = e.i(641295), S = e.i(406112), C = e.i(620020), E = e.i(524473), I = e.i(575084), _ = e.i(541075);
  e.i(828525);
  var M = e.i(896620), R = e.i(315261), A = e.i(182535), w = e.i(358280), k = e.i(408122), T = e.i(958678), P = e.i(203828), L = e.i(191788), G = e.i(84978), N = e.i(409539), z = e.i(834472), W = e.i(836864), F = e.i(88543), D = e.i(287239), U = e.i(96889), X = e.i(987111), K = e.i(726853), H = e.i(955857), B = e.i(149994), J = e.i(189885), V = e.i(444827), Z = e.i(491462), $ = e.i(722401), Q = e.i(745725), Y = e.i(802312), q = e.i(583891), ee = e.i(123529), ei = e.i(820786), et = e.i(185718), es = e.i(922716), er = e.i(339507), en = e.i(687321), eo = e.i(909189), ea = e.i(341010);
  e.i(185340);
  var el = e.i(976154), ed = e.i(727961), ec = e.i(482239);
  e.i(144786);
  var ex = e.i(275316), ef = e.i(82050), em = e.i(794251), eg = e.i(429693), ep = e.i(75572), ej = e.i(418755), eu = e.i(989568), eh = e.i(349324), eb = e.i(549158);
  e.i(624994);
  var ey = e.i(655650);
  e.i(615835);
  var eO = e.i(195305), ev = e.i(256266), eS = e.i(618867), eC = e.i(844290), eE = e.i(233385), eI = e.i(166179), e_ = e.i(449166), eM = e.i(583513), eR = e.i(973886), eA = e.i(973483), ew = e.i(690310), ek = e.i(103104), eT = e.i(297391), eP = e.i(493735), eL = e.i(736386), eG = e.i(214804);
  e.i(734710);
  var eN = e.i(78387);
  let ez = ({ isPlusOffer: e10, cardTerm: t2, upgradeForCardCountProductName: s2, cardUpgradeMaxCardsLocaleStr: r2 }) => false !== (0, eG.f)(e10, "remixCardLimitWarning") ? "slide" === t2 ? (0, i.jsx)(w.O, { id: "YT3vVe" }) : (0, i.jsx)(w.O, { id: "MoE8SQ" }) : "slide" === t2 ? (0, i.jsx)(w.O, { id: "WfK674", values: { upgradeForCardCountProductName: s2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ek.H0, cardUpgradeMaxCardsLocaleStr: r2 } }) : (0, i.jsx)(w.O, { id: "VSNKlU", values: { upgradeForCardCountProductName: s2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ek.H0, cardUpgradeMaxCardsLocaleStr: r2 } }), eW = { Gamma: "Gamma", Template: "Template", StandardTemplate: "StandardTemplate" };
  var eF = e.i(853081), eD = e.i(164149), eU = e.i(61143), eX = e.i(400722), eK = e.i(849187), eH = e.i(105725), eB = e.i(816350), eJ = e.i(842368), eV = e.i(484772), eZ = e.i(468738), e$ = e.i(305463);
  let eQ = (e10, i10, t2, s2) => {
    if (!e10) return null;
    let r2 = i10?.body ?? "", n2 = i10?.tags?.locked ?? false;
    return r2 || n2 ? { id: e10, index: t2, title: s2(), instructionHtml: r2, isLocked: n2 } : null;
  }, eY = (e10) => {
    let i10 = e10?.content?.[0];
    if (!i10) return { templateInstructionsHtml: "", cardEntries: [] };
    let t2 = i10.attrs?.templateInstructions?.body ?? "", s2 = [], r2 = 0;
    return i10.content?.forEach((e11) => {
      if ("card" !== e11.type) return;
      r2 += 1;
      let i11 = eQ(e11.attrs?.id, e11.attrs?.templateInstructions, r2, () => (0, A.getCardTitle)(e11) ?? "");
      i11 && s2.push(i11);
    }), { templateInstructionsHtml: t2, cardEntries: s2 };
  }, eq = ({ templateInstructionsHtml: e10, cardEntries: i10 }) => [e10 ? (0, e$.a)(e10).trim() : "", ((e11) => {
    if (0 === e11.length) return "";
    let i11 = e11.map(({ index: e12, title: i12, instructionHtml: t2, isLocked: s2 }) => {
      let r2 = [i12 ? `Card ${e12} (${i12}):` : `Card ${e12}:`];
      if (s2 && r2.push("- Locked: do not edit this card"), t2) {
        let e13 = (0, e$.a)(t2).trim();
        e13 && r2.push(e13);
      }
      return r2.join("\n");
    });
    return `Card-by-card instructions:

${i11.join("\n\n")}`;
  })(i10)].filter((e11) => e11.length > 0).join("\n\n");
  e.s(["b", 0, (e10) => {
    let i10 = e10.firstChild;
    if (!i10) return [];
    let t2 = [], s2 = 0;
    return i10.forEach((e11) => {
      if ("card" !== e11.type.name) return;
      s2 += 1;
      let i11 = eQ(e11.attrs?.id, e11.attrs?.templateInstructions, s2, () => (0, A.getCardTitle)(e11.toJSON()) ?? "");
      i11 && t2.push(i11);
    }), t2;
  }, "F", 0, eY, "V", 0, eq], 1763), e.i(841711);
  var e0 = e.i(64730), e1 = e.i(300975), e5 = e.i(350040), e8 = e.i(576826), e3 = e.i(372764), e4 = e.i(397068), e2 = e.i(25747), e6 = e.i(370379), e7 = e.i(402818), e9 = e.i(775493), ie = e.i(704077), ii = e.i(112010), it = e.i(588183), is = e.i(75495), ir = e.i(575329), io = e.i(751827), ia = e.i(654656);
  let il = ({ slide: e10, section: i10 }) => "slide" === (0, ej.g)(eS.J) ? e10 : i10, id = [{ label: (0, i.jsx)(w.O, { id: "UvNhTW" }), description: (0, i.jsx)(w.O, { id: "8M-_6d" }), examples: [(0, i.jsx)(w.O, { id: "MkoQrU" })], icon: E.AS }, { label: (0, i.jsx)(w.O, { id: "Jm4EsR" }), description: (0, i.jsx)(w.O, { id: "xKgEKR" }), examples: [(0, i.jsx)(w.O, { id: "jiuXd3" }), (0, i.jsx)(w.O, { id: "wPrtEA" })], icon: E.m1 }, { label: (0, i.jsx)(w.O, { id: "mcMaFw" }), description: (0, i.jsx)(w.O, { id: "kH6lrS" }), examples: [(0, i.jsx)(w.O, { id: "W29Jyp" }), (0, i.jsx)(w.O, { id: "Bov5U5" })], icon: E.Zh }, { label: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "eEJj2c" }), section: (0, i.jsx)(w.O, { id: "vNCeiX" }) }), description: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "NuCyiD" }), section: (0, i.jsx)(w.O, { id: "0q5yKy" }) }), examples: [(0, i.jsx)(w.O, { id: "gINFl-" }), (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "1wW_tE" }), section: (0, i.jsx)(w.O, { id: "AxgPh4" }) }, "referencing-cards-example-2"), (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "4RVZYA" }), section: (0, i.jsx)(w.O, { id: "0rKqRl" }) }, "referencing-cards-example-3")], icon: E.uS }, { label: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "XiXiIT" }), section: (0, i.jsx)(w.O, { id: "Vk78Wt" }) }), description: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "TMb3Pg" }), section: (0, i.jsx)(w.O, { id: "hb8bkq" }) }), examples: [(0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "4ermAn" }), section: (0, i.jsx)(w.O, { id: "LxEfpc" }) }, "adding-cards-example-1")], icon: E.jW }, { label: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "ej27HU" }), section: (0, i.jsx)(w.O, { id: "mALwKa" }) }), description: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "HTpfef" }), section: (0, i.jsx)(w.O, { id: "bDH_ms" }) }), examples: [(0, i.jsx)(w.O, { id: "dR_p9B" })], icon: E.Zl }, { label: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "z_nQV9" }), section: (0, i.jsx)(w.O, { id: "JOEJRu" }) }), description: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "3VE_gF" }), section: (0, i.jsx)(w.O, { id: "sthrji" }) }), examples: [(0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "CK1jM7" }), section: (0, i.jsx)(w.O, { id: "mdZdU0" }) }, "locking-cards-example-1")], icon: E.yG }, { label: (0, i.jsx)(w.O, { id: "dy_qGd" }), description: (0, i.jsx)(w.O, { id: "fnu0Ba" }), examples: [(0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(w.O, { id: "2qtY3v" }), (0, i.jsx)(() => (0, i.jsx)(c.f, { h: "12", w: "16", alignItems: "center", justifyContent: "center", bg: "gray.200", borderRadius: "md", children: (0, i.jsx)(_.f, { icon: E.t$, color: "gray.800" }) }), {})] })], icon: E.t$ }, { label: (0, i.jsx)(w.O, { id: "UXl8he" }), description: (0, i.jsx)(w.O, { id: "FIPEks" }), examples: [(0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "QVayrd" }), section: (0, i.jsx)(w.O, { id: "VsxYq1" }) }, "populating-from-data-example-1")], icon: E.l$ }, { label: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "UBbrXs" }), section: (0, i.jsx)(w.O, { id: "7lPBWJ" }) }), description: (0, i.jsx)(il, { slide: (0, i.jsx)(w.O, { id: "UFkHac" }), section: (0, i.jsx)(w.O, { id: "DSxdM0" }) }), examples: [(0, i.jsx)(w.O, { id: "jW0oE4" })], icon: E.w8 }], ic = ({ isOpen: e10, onClose: t2 }) => (0, i.jsxs)(e9.n, { isOpen: e10, onClose: t2, size: "3xl", scrollBehavior: "inside", children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ir.f, { children: (0, i.jsx)(w.O, { id: "J4CBMN" }) }), (0, i.jsx)(ii.f, {}), (0, i.jsx)(ie.f, { children: (0, i.jsxs)(ia.f, { spacing: 6, align: "stretch", children: [(0, i.jsx)(O.f, { children: (0, i.jsx)(w.O, { id: "Z5Duwo" }) }), id.map((e11, t3) => (0, i.jsxs)(n.f, { children: [(0, i.jsxs)(x.f, { spacing: 3, align: "stretch", children: [(0, i.jsxs)(x.f, { flex: 1, alignItems: "flex-start", pt: 1, children: [(0, i.jsx)(n.f, { color: "blue.500", fontSize: "lg", children: (0, i.jsx)(_.f, { icon: e11.icon }) }), (0, i.jsxs)(ia.f, { align: "flex-start", spacing: 1, children: [(0, i.jsx)(O.f, { fontWeight: "600", color: "gray.800", children: e11.label }), (0, i.jsx)(O.f, { fontSize: "sm", color: "gray.600", children: e11.description })] })] }), (0, i.jsx)(ia.f, { flex: 1.5, spacing: 3, children: e11.examples.map((e12, t4) => (0, i.jsx)(e6.f, { display: "block", whiteSpace: "pre-wrap", fontSize: "sm", color: "gray.700", w: "full", bg: "gray.50", p: "4", borderRadius: "md", border: "1px solid", borderColor: "gray.200", children: (0, i.jsx)(ia.f, { spacing: 3, align: "stretch", children: "string" == typeof e12 ? (0, i.jsx)("p", { children: e12 }) : e12 }) }, t4)) })] }), t3 < id.length - 1 && (0, i.jsx)(e7.f, { mt: 6 })] }, t3))] }) }), (0, i.jsx)(is.f, { children: (0, i.jsx)(o.f, { onClick: t2, variant: "solid", children: (0, i.jsx)(w.O, { id: "DJ_dxQ" }) }) })] })] });
  var ix = e.i(796106);
  let im = ({ getPromptInputEditorInstance: e10, onPromptGenerated: t2 }) => {
    let s2 = (0, C.f)(), r2 = (0, eZ.T)(), n2 = (0, L.useCallback)((i10) => {
      let s3 = (0, D.N)(i10), n3 = e10(), o2 = n3 ? (0, D.V)(n3.state.doc, "freeform").trim() : "";
      t2(o2 ? `${o2}

${s3}` : s3), r2?.track(eN.o.REMIX_IMPORT_COMPLETED, { source: i10.source, filename: i10.filename, hasExistingPrompt: o2.length > 0 });
    }, [r2, e10, t2]), a2 = (0, L.useCallback)(() => {
      s2({ position: "top", status: "error", title: k.X._({ id: "SlfejT" }), description: k.X._({ id: "lIW942" }), duration: 5e3, isClosable: true }), r2?.track(eN.o.REMIX_IMPORT_FAILED);
    }, [r2, s2]), { initiateDocUpload: l2, hiddenInputElement: d2, isUploading: c2 } = (0, ix.f)({ onUploadComplete: n2, onUploadFailed: a2 });
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(o.f, { size: "sm", leftIcon: (0, i.jsx)(_.f, { icon: E.$Q, fixedWidth: true }), onClick: () => {
      r2?.track(eN.o.REMIX_IMPORT_BUTTON_CLICKED), l2();
    }, isLoading: c2, children: (0, i.jsx)(w.O, { id: "-ednqa" }) }), d2] });
  };
  var ig = e.i(8518), ip = e.i(154258), ij = e.i(388773);
  ij.I, e.i(768169);
  var iu = e.i(399685), ih = e.i(676095), ib = e.i(952660), iy = e.i(936265), iO = e.i(383865), iv = e.i(520100), iS = e.i(70146), iC = e.i(498494), iE = e.i(13948), iI = e.i(241507), i_ = e.i(639014), iM = e.i(516813), iR = e.i(53237), iA = e.i(457370), iw = e.i(391736);
  e.i(988162);
  var ik = e.i(391303), iT = e.i(4877), iP = e.i(196444), iL = e.i(357128);
  let iG = ik.f.extend({ addProseMirrorPlugins() {
    return [(0, iT.W)(this.editor)];
  } }), iN = [ij.Y, iE.A, iy.P, iO.f, i_.g, iu.D, ig.D, iv.O, ih.j, ib.L.configure({ openOnClick: false }), iR.S, iM.f, iA.f, iL.o, iI.f, ij.F, ij.I.configure({ color: "var(--chakra-colors-trueblue-200)", width: 3, class: "ProseMirror-dropcursor" }), iP.J, iS.f, iG, iw.q, iC.f, ip.Y.extend({ content: "block+" })];
  var iz = e.i(96095), iW = e.i(156518), iF = e.i(892194), iD = e.i(550530), iU = e.i(707065);
  let iX = iU.q`
  from { opacity: 0; }
  to { opacity: 1; }
`, iK = ["120px", "160px", "140px"], iH = (0, L.memo)(({ suggestions: e10, isLoadingSuggestions: t2, sourceDocContent: s2, sourceDocMetadata: r2, sourceDocType: n2 = eW.Gamma, onPromptGenerated: o2, userLocale: a2, templateInstructions: l2 }) => {
    let [d2, c2] = (0, L.useState)(null), x2 = (0, L.useCallback)(async (e11, i10) => {
      if (null === d2) {
        (0, eV.l)({ route: eV.i.Remix }), c2(i10);
        try {
          let i11 = await (0, eF.Y)({ promptKey: "GenerateRemixPrompt", variables: { sourceDocType: n2, sourceDocContent: s2, sourceDocMetadata: r2, promptSummary: e11, userLocale: a2, templateInstructions: l2 } });
          o2(i11);
        } finally {
          c2(null);
        }
      }
    }, [d2, o2, s2, r2, n2, a2, l2]);
    return t2 ? (0, i.jsx)(iD.b, { spacing: 2, children: iK.map((e11, t3) => (0, i.jsx)(iD.Z, { children: (0, i.jsx)(iz.f, { height: "24px", width: e11, borderRadius: 16 }) }, t3)) }) : 0 === e10.length ? null : (0, i.jsx)(iD.b, { spacing: 2, children: e10.map((e11, t3) => (0, i.jsx)(iD.Z, { children: (0, i.jsx)(iB, { suggestion: e11, isLoading: d2 === t3, isDisabled: null !== d2 && d2 !== t3, onClick: () => x2(e11, t3) }) }, t3)) });
  });
  iH.displayName = "RemixPromptSuggestions";
  let iB = (0, L.memo)(({ suggestion: e10, isLoading: t2, isDisabled: s2, onClick: r2 }) => {
    let n2 = (0, iF.W)("gray.600", "gray.500");
    return (0, i.jsx)(iW.E, { cursor: s2 ? "not-allowed" : "pointer", colorScheme: "gray", boxShadow: "sm", borderRadius: 16, animation: `${iX} .7s ease-in-out`, opacity: s2 ? 0.5 : t2 ? 0.7 : 1, _hover: s2 ? void 0 : { color: "white", bg: n2 }, onClick: s2 ? void 0 : r2, children: (0, i.jsxs)(c.f, { align: "center", gap: 1, children: [(0, i.jsx)(_.f, { icon: I.XZ, size: "xs", spin: t2 }), e10] }) });
  });
  iB.displayName = "SuggestionPill";
  var iJ = e.i(794229), iV = e.i(408500), iZ = e.i(75151), i$ = e.i(713225), iQ = e.i(18296), iY = e.i(463518), iq = e.i(557680), i0 = e.i(639243), i1 = e.i(24419), i5 = e.i(161334), i8 = e.i(97317), i3 = e.i(881231), i4 = e.i(376210), i2 = e.i(204708), i6 = e.i(68779), i7 = e.i(35585);
  let i9 = (0, L.memo)(({ templateStyleReferenceKey: e10 }) => {
    let { settings: t2, modelFilter: o2 } = (0, iq.f)(), [a2] = (0, eE.i)("imageProvider"), [l2] = (0, eE.i)("imageLicense"), [d2] = (0, eE.i)("imageModelAutoselect"), [c2] = (0, eE.E)(), f2 = (0, eK.S)("deckStyledImages"), { product: g2 } = (0, eL.l)(), [p2, j2] = (0, eE.i)("suggestedStyleReferenceKeys"), u2 = (0, ej.g)(i7.m), h2 = f2 && !!e10, b2 = t2.artStyle.styleReferenceKey, y2 = b2 === i5.f, { result: v2 } = (0, i0.E)({ workspaceId: u2 ?? void 0, styleReferenceKey: h2 && !y2 ? b2 : void 0 }), S2 = (0, L.useMemo)(() => {
      if (!v2) return;
      let e11 = t2.artStyle.styledImageModelOverride;
      return e11 ? v2.models.find((i10) => i10.id === e11) : v2.models.find((e12) => e12.id === v2.autoModelId);
    }, [v2, t2.artStyle.styledImageModelOverride]), C2 = S2?.creditsPerImage, E2 = (0, L.useMemo)(() => {
      if (p2?.length) return p2;
      let i10 = i4.l.slice(0, 4);
      return e10 && !i10.includes(e10) ? [e10, ...i10.slice(0, 3)] : i10;
    }, [p2, e10]), M2 = iY.n[a2]?.isAiGenerated, R2 = i2.S[a2] || i6.f, A2 = iY.n[a2]?.label() || R2?.label(), T2 = "web" === a2, P2 = (0, L.useCallback)((e11) => {
      t2.artStyle.onPresetChange("custom"), t2.artStyle.styleReferences?.addStyleReferenceUrls(e11);
    }, [t2.artStyle]), { onOpen: G2, mediaLibraryPicker: N2 } = (0, i1.f)({ onApply: P2, showFileTypeFilter: true, maxSelectionCount: t2.artStyle.styleReferences?.remainingSlots }), z2 = (0, L.useMemo)(() => c2 ? (0, eT.o)(c2) : null, [c2]), W2 = (0, L.useMemo)(() => M2 && (!h2 || y2) ? d2 ? k.X._({ id: "R9Khdg" }) : z2?.label() ?? null : null, [M2, h2, y2, d2, z2]), F2 = (0, L.useMemo)(() => [A2, W2, T2 && (0, i8.U)(l2)].filter(Boolean).join(" \xB7 "), [A2, W2, T2, l2]), D2 = (0, L.useMemo)(() => M2 ? h2 && !y2 ? S2 && (0, eT.a)(S2.id, g2, eT.Z.REMIX) ? C2 ?? null : null : c2 && (0, eT.a)(c2, g2, eT.Z.REMIX) ? z2?.cost ?? null : null : null, [M2, h2, y2, S2, C2, c2, z2, g2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(iJ.f, { allowMultiple: true, allowToggle: true, bg: "white", borderRadius: "lg", boxShadow: "sm", overflow: "hidden", children: (0, i.jsx)(i$.f, { border: "none", children: ({ isExpanded: e11 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(iV.f, { py: 4, px: 4, _hover: { bg: "blue.50" }, _focus: { boxShadow: "none", outline: "none" }, "data-testid": "remix-visuals-settings-group", children: (0, i.jsxs)(x.f, { width: "100%", spacing: "3", children: [(0, i.jsx)(n.f, { display: "inline", fontSize: "sm", color: "blue.300", children: (0, i.jsx)(_.f, { icon: I.t$, fixedWidth: true }) }), (0, i.jsx)(O.f, { fontWeight: "700", children: (0, i.jsx)(w.O, { id: "1dt6zm" }) }), (0, i.jsx)(m.f, {}), !e11 && (0, i.jsxs)(x.f, { spacing: 1, color: "gray.500", children: [(0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "500", noOfLines: 1, children: F2 }), null != D2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "500", children: "\xB7" }), (0, i.jsx)(_.f, { icon: I.zz, size: "xs" }), (0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "500", children: (0, i.jsx)(w.O, { id: "FE4itr", values: { creditCost: D2 } }) })] })] }), (0, i.jsx)(iZ.f, {})] }) }), (0, i.jsxs)(iQ.f, { px: 6, pt: 3, pb: 6, children: [(0, i.jsx)(s.f, { variant: "subtle", colorScheme: "gray", mb: 4, borderRadius: "md", py: 2, fontSize: "xs", children: (0, i.jsx)(r.f, { children: (0, i.jsx)(w.O, { id: "VEjCo1" }) }) }), (0, i.jsx)(i3.f, { settings: t2, modelFilter: o2, context: eT.Z.REMIX, onMediaLibraryReferenceClick: G2, deckStyledMode: h2 ? { selectedStyleKey: t2.artStyle.styleReferenceKey, onStyleKeyChange: t2.artStyle.onStyleReferenceKeyChange, availableStyleKeys: E2, onAvailableStyleKeysChange: j2 } : void 0 })] })] }) }) }), N2] });
  });
  i9.displayName = "RemixVisualsSection";
  var te = e.i(903314), ti = e.i(700704), tt = e.i(865799), ts = e.i(531087), tr = e.i(531469), tn = e.i(427183), to = e.i(551880);
  let ta = { brand: { index: ti.f.text, title: ti.f.textEmphasis, body: "gray.900", badgeBg: ti.f.bgEmphasis, badgeFg: ti.f.textEmphasis }, neutral: { index: "gray.600", title: "gray.900", body: "gray.700", badgeBg: "gray.100", badgeFg: "gray.700" } }, tl = (0, L.createContext)("brand"), td = ({ entry: e10, onClick: t2 }) => {
    let s2 = ta[(0, L.useContext)(tl)], r2 = (0, ej.g)(to.CM), { index: o2, title: a2, instructionHtml: l2, isLocked: d2 } = e10, c2 = (0, L.useMemo)(() => (0, tr.f)(l2), [l2]), f2 = t2 ? { as: "button", type: "button", onClick: t2, cursor: "pointer", transitionProperty: "background", transitionDuration: "normal", _hover: { bg: "white" }, "aria-label": "slide" === r2 ? k.X._({ id: "bxLeWk", values: { index: o2 } }) : k.X._({ id: "-w_TiM", values: { index: o2 } }) } : {};
    return (0, i.jsxs)(x.f, { ...f2, spacing: 3, align: "start", width: "100%", px: 3, py: 3, textAlign: "start", children: [(0, i.jsx)(O.f, { fontSize: "xs", pt: "0.5", children: o2 }), (0, i.jsxs)(p.f, { flex: 1, minW: 0, spacing: 1.5, children: [(0, i.jsxs)(x.f, { spacing: 2, align: "center", minW: 0, children: [(0, i.jsx)(n.f, { flex: 1, minW: 0, fontSize: "sm", fontWeight: "medium", color: s2.title, isTruncated: true, children: a2 || (0, i.jsx)(w.O, { id: "wja8aL" }) }), d2 && (0, i.jsx)(M.f, { placement: "top", label: (0, i.jsx)(ts.K, {}), children: (0, i.jsxs)(tt.f, { flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 1.5, bg: s2.badgeBg, color: s2.badgeFg, textTransform: "none", children: [(0, i.jsx)(_.f, { icon: I.yG }), (0, i.jsx)(w.O, { id: "K7HoKp" })] }) })] }), c2 && (0, i.jsx)(n.f, { fontSize: "sm", lineHeight: "tall", color: s2.body, sx: (0, tn.A)("sm"), dangerouslySetInnerHTML: { __html: c2 } })] })] });
  }, tc = ({ isEditable: e10 }) => {
    let t2 = (0, ej.g)(to.CM);
    return (0, i.jsx)(ia.f, { spacing: 3, px: 4, py: 6, align: "center", justify: "center", textAlign: "center", children: e10 ? (0, i.jsxs)(p.f, { spacing: 1, maxW: "280px", px: "3", children: [(0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "semibold", children: (0, i.jsx)(w.O, { id: "jZwjHe" }) }), (0, i.jsx)(O.f, { fontSize: "xs", children: "slide" === t2 ? (0, i.jsx)(w.O, { id: "85Sop-" }) : (0, i.jsx)(w.O, { id: "RkAIpv" }) })] }) : (0, i.jsx)(O.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(ts.A, {}) }) });
  };
  e.s(["o", 0, tl, "L", 0, ({ count: e10, children: t2, variant: s2 = "subtle", colorScheme: r2 = "brand", isEditable: o2 = true }) => {
    let a2 = e10 > 0, d2 = (0, ej.g)(to.CM), { isOpen: c2, onToggle: f2 } = (0, S.f)({ defaultIsOpen: a2 }), m2 = "outline" === s2;
    return (0, i.jsx)(tl.Provider, { value: r2, children: (0, i.jsxs)(p.f, { spacing: 0, bg: "whiteAlpha.400", transitionProperty: "background", transitionDuration: "normal", border: m2 ? "1px solid" : void 0, borderColor: m2 ? ti.f.border : void 0, color: ti.f.text, borderRadius: "md", overflow: "hidden", children: [(0, i.jsxs)(x.f, { as: "button", type: "button", onClick: f2, spacing: 2, align: "center", width: "100%", px: 3, py: 3, cursor: "pointer", textAlign: "start", transitionProperty: "background", transitionDuration: "normal", _hover: { bg: "white" }, "aria-expanded": c2, "aria-label": c2 ? "slide" === d2 ? k.X._({ id: "BYiX3c" }) : k.X._({ id: "SLcjdk" }) : "slide" === d2 ? k.X._({ id: "tWTTUy" }) : k.X._({ id: "nxey1o" }), children: [(0, i.jsx)(n.f, { fontSize: "xs", transition: "transform 0.2s", transform: c2 ? "rotate(0deg)" : "rotate(-90deg)", children: (0, i.jsx)(_.f, { icon: E.dH }) }), (0, i.jsx)(n.f, { fontSize: "sm", lineHeight: 1, children: (0, i.jsx)(_.f, { icon: E.yJ, fixedWidth: true }) }), (0, i.jsx)(O.f, { flex: 1, fontSize: "sm", fontWeight: "medium", textTransform: "none", children: "slide" === d2 ? (0, i.jsx)(w.O, { id: "mNo5Qa" }) : (0, i.jsx)(w.O, { id: "TORSRp" }) }), !c2 && a2 && (0, i.jsx)(tt.f, { flexShrink: 0, bg: ti.f.bgEmphasis, color: ti.f.textEmphasis, borderRadius: "full", px: 1.5, py: 0, sx: { fontVariantNumeric: "tabular-nums" }, children: e10 })] }), (0, i.jsx)(l.f, { in: c2, animateOpacity: true, children: (0, i.jsx)(p.f, { spacing: 0, borderTopWidth: "1px", borderColor: ti.f.bg, divider: (0, i.jsx)(n.f, { borderTopWidth: "1px", borderColor: ti.f.bg }), children: a2 ? t2 : (0, i.jsx)(tc, { isEditable: o2 }) }) })] }) });
  }, "W", 0, td], 681089);
  let tx = ({ children: e10 }) => (0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "semibold", color: "gray.700", children: e10 }), tf = () => (0, i.jsx)(c.f, { align: "center", justify: "center", p: 4, bg: "gray.50", borderRadius: "md", borderColor: "gray.300", color: "gray.500", fontSize: "sm", children: (0, i.jsx)(w.O, { id: "JYroQ1" }) }), tm = ({ instructionsHtml: e10, cardLevelInstructions: t2, templateDocId: s2 }) => {
    let { isOpen: r2, onOpen: a2, onClose: l2 } = (0, S.f)(), d2 = (0, ej.g)(eS.J), c2 = (0, L.useMemo)(() => (0, tr.f)(e10), [e10]), m2 = (0, L.useMemo)(() => c2.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(), [c2]), g2 = t2.length;
    return m2 || g2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(x.f, { spacing: 3, bg: ti.f.bg, borderBottom: "1px solid", borderColor: ti.f.border, px: 5, py: 3, align: "center", children: [(0, i.jsxs)(p.f, { spacing: 0, flex: 1, minW: 0, children: [(0, i.jsx)(O.f, { fontSize: "xs", fontWeight: "medium", color: ti.f.text, textTransform: "none", children: (0, i.jsx)(w.O, { id: "DL2G0-" }) }), (0, i.jsx)(O.f, { fontSize: "sm", color: "gray.900", noOfLines: 1, children: m2 || ("slide" === d2 ? k.X._({ id: "1elZwD", values: { cardInstructionCount: g2 } }) : k.X._({ id: "tAqYXY", values: { cardInstructionCount: g2 } })) })] }), (0, i.jsx)(o.f, { size: "sm", variant: "plain", onClick: a2, "aria-label": k.X._({ id: "mnlL6T" }), flexShrink: 0, children: (0, i.jsx)(w.O, { id: "jpctdh" }) })] }), (0, i.jsxs)(e9.n, { isOpen: r2, onClose: l2, size: "xl", scrollBehavior: "inside", children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ir.f, { children: (0, i.jsxs)(p.f, { spacing: 0.5, children: [(0, i.jsx)(w.O, { id: "DL2G0-" }), (0, i.jsxs)(O.f, { fontSize: "sm", color: "gray.700", fontWeight: "medium", children: [(0, i.jsx)(w.O, { id: "QajNQd" }), " ", s2 && (0, i.jsxs)(f.f, { href: `/docs/${s2}`, isExternal: true, textDecoration: "underline", color: "initial", children: [(0, i.jsx)(w.O, { id: "1hQU7E" }), " ", (0, i.jsx)(_.f, { icon: E._m, size: "xs" })] })] })] }) }), (0, i.jsx)(ii.f, {}), (0, i.jsx)(e7.f, {}), (0, i.jsx)(ie.f, { pb: 6, pt: "6", children: (0, i.jsxs)(p.f, { spacing: 6, children: [(0, i.jsxs)(p.f, { spacing: 2, children: [(0, i.jsx)(tx, { children: (0, i.jsx)(w.O, { id: "WzsFcY" }) }), c2 ? (0, i.jsx)(n.f, { bg: "gray.50", borderRadius: "md", p: 4, fontSize: "sm", color: "gray.900", sx: (0, tn.A)("md"), dangerouslySetInnerHTML: { __html: c2 } }) : (0, i.jsx)(tf, {})] }), (0, i.jsxs)(p.f, { spacing: 2, children: [(0, i.jsx)(tx, { children: "slide" === d2 ? (0, i.jsx)(w.O, { id: "mNo5Qa" }) : (0, i.jsx)(w.O, { id: "TORSRp" }) }), g2 > 0 ? (0, i.jsx)(tl.Provider, { value: "neutral", children: (0, i.jsx)(p.f, { spacing: 0, bg: "gray.50", borderRadius: "md", overflow: "hidden", divider: (0, i.jsx)(te.f, { borderColor: "gray.200" }), children: t2.map((e11) => (0, i.jsx)(td, { entry: e11 }, e11.id)) }) }) : (0, i.jsx)(tf, {})] })] }) })] })] })] }) : null;
  }, tg = ({ templateDocId: e10 }) => (0, i.jsx)(c.f, { position: "absolute", bottom: 4, insetStart: 0, insetEnd: 0, zIndex: 1, justify: "center", pointerEvents: "none", children: (0, i.jsxs)(x.f, { as: f.f, href: `/docs/${e10}`, isExternal: true, "aria-label": k.X._({ id: "5-ESLL" }), spacing: 2, bg: ti.f.bg, border: "1px solid", borderColor: ti.f.border, color: ti.f.text, rounded: "md", px: 3, py: 2, align: "center", boxShadow: "sm", pointerEvents: "auto", _hover: { bg: ti.f.bgEmphasis, textDecoration: "none" }, children: [(0, i.jsx)(_.f, { icon: E.XZ, fixedWidth: true }), (0, i.jsx)(O.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(w.O, { id: "gHKGjE" }) })] }) }), tp = "64px", tj = () => {
    let e10 = (0, ej.g)(eS.l), eG2 = (0, ej.g)(eS.w), eQ2 = (0, ej.g)(eS.J), { data: e62, loading: e72, error: e92 } = (0, ed.ZO)({ variables: { id: e10 ?? "" }, fetchPolicy: "network-only" }), { data: ie2, loading: ii2, error: it2 } = (0, ed.BA)({ variables: { id: e10 ?? "" } }), is2 = (0, v.f)({ base: true, lg: false }), ir2 = (0, ev.r)(), io2 = ii2 || e72 || void 0 === e62;
    (0, eV.I)({ route: eV.i.Remix });
    let ia2 = (0, A.getNumCardsFromJSONContent)(e62?.doc?.currentSnapshot?.content?.default), { isOpen: il2, onClose: id2, onOpen: ix2 } = (0, S.f)(), [ig2, ip2] = (0, L.useState)(0), { file: ij2, page: iu2 } = ie2?.currentPage ?? {}, ih2 = e62?.doc?.currentSnapshot?.content?.default?.attrs?.background, ib2 = ij2?.theme, iy2 = ib2 ? (0, e4.N)(ib2, ih2) : void 0, iO2 = !!ib2 && (0, e0.f)(ib2), iv2 = iy2 ? (0, e4.u)(iy2, iO2) : {}, iS2 = (0, ej.g)(eS.k), iC2 = (0, eB.d)(), iE2 = (0, L.useMemo)(() => (0, eU.e)(iS2), [iS2]), { maxTokens: iI2 } = (0, eM.p)(), i_2 = (0, L.useRef)(false), iM2 = (0, eE.H)({ debounce: 500 }), iR2 = (0, L.useCallback)(({ editor: e11, transaction: i10 }) => {
      i_2.current && i10.docChanged && iM2({ prompt: (0, D.V)(e11.state.doc, "freeform") });
    }, [iM2]), { setEditorInstance: iA2, getEditorInstance: iw2 } = (0, $.l)(), ik2 = (0, ej.Q)(), iT2 = (0, L.useCallback)(({ editor: e11 }) => {
      iA2(e11);
      let i10 = (0, eS.k)(ik2.getState()), t2 = (0, e$.H)(i10), s2 = (0, F.N)(t2, "freeform").content.toJSON();
      e11.commands.setContent(s2, { emitUpdate: false }), i_2.current = true;
    }, [iA2, ik2]), iP2 = ij2?.isTemplate || false, iL2 = iP2 ? eW.Template : eG2 === el.dl.StandardTemplate ? eW.StandardTemplate : eW.Gamma, iG2 = (0, eK.S)("templateAPI"), iz2 = (0, eK.S)("remixImportFile"), iW2 = (0, eK.S)("remixPromptSuggestions"), iF2 = (0, eK.S)("templateInstructions"), iD2 = (0, eK.S)("remixTemplatesShowImagePanel"), iU2 = (0, L.useMemo)(() => iG2 && iP2, [iG2, iP2]), [iX2, iK2] = (0, L.useState)(), iB2 = e62?.doc?.currentSnapshot?.content?.default, iJ2 = (0, L.useMemo)(() => eY(iB2), [iB2]), { templateInstructionsHtml: iV2, cardEntries: iZ2 } = iJ2, i$2 = (0, L.useMemo)(() => eq(iJ2), [iJ2]), iQ2 = (0, L.useMemo)(() => eq({ templateInstructionsHtml: iV2, cardEntries: [] }), [iV2]), iY2 = (0, L.useCallback)(({ editor: e11 }) => {
      iK2(e11);
    }, []), iq2 = (0, L.useMemo)(() => {
      if (!iX2) return "";
      let { doc: e11 } = iX2.state;
      return (0, eD.Y)(iX2, e11, { disableBookmarks: true });
    }, [iX2]), i02 = (0, L.useMemo)(() => (0, eU.e)(iq2), [iq2]), i12 = (0, L.useMemo)(() => (0, eU.e)([iV2, ...iZ2.map((e11) => e11.instructionHtml)].filter(Boolean).join(" ")), [iV2, iZ2]), i52 = iV2.length > 0 || iZ2.length > 0, i82 = (0, L.useMemo)(() => !!iB2 && (0, e8.q)(iB2), [iB2]), i32 = (0, L.useMemo)(() => {
      if (!iX2) return;
      let e11 = (0, e3._)(iX2);
      return e11.aiOptions?.imageOptions?.styleReferenceKey;
    }, [iX2]), i42 = (0, L.useMemo)(() => {
      if (!iX2) return { format: "deck" };
      let e11 = (0, e3._)(iX2);
      return { format: (0, e3.J)(e11) };
    }, [iX2]), { suggestions: i22, isLoadingSuggestions: i62 } = (({ sourceDocContent: e11, sourceDocMetadata: i10, sourceDocType: t2 = eW.Gamma, userLocale: s2, templateInstructions: r2 }) => {
      let [n2, o2] = (0, L.useState)([]), [a2, l2] = (0, L.useState)(true), [d2, c2] = (0, L.useState)(null);
      return (0, L.useEffect)(() => {
        if (!e11) return void l2(false);
        let n3 = new AbortController();
        return (async () => {
          l2(true);
          try {
            let a3 = await (0, eF.Y)({ promptKey: "GenerateRemixPromptSuggestions", variables: { sourceDocType: t2, sourceDocContent: e11, sourceDocMetadata: i10, userLocale: s2, templateInstructions: r2 }, opts: { abortController: n3 } });
            if (n3.signal.aborted) return;
            let l3 = a3.split("\n").map((e12) => e12.trim()).filter(Boolean);
            o2(l3);
          } catch (e12) {
            if (n3.signal.aborted) return;
            c2(e12 instanceof Error ? e12 : Error(String(e12)));
          } finally {
            n3.signal.aborted || l2(false);
          }
        })(), () => {
          n3.abort();
        };
      }, [e11, i10, t2, s2, r2]), { suggestions: n2, isLoadingSuggestions: a2, error: d2 };
    })({ sourceDocContent: iq2, sourceDocMetadata: i42, sourceDocType: iL2, userLocale: iC2, templateInstructions: iQ2 || void 0 }), i72 = (0, L.useCallback)((e11) => {
      let i10 = iw2();
      if (!i10) return void console.error("Editor instance not available");
      let t2 = (0, e$.H)(e11), s2 = (0, F.N)(t2, "freeform").content.toJSON();
      i10.commands.setContent(s2, { emitUpdate: true }), iM2({ prompt: (0, D.V)(i10.state.doc, "freeform") });
    }, [iw2, iM2]), te2 = iE2 + i02 + i12, { onGenerateSuccess: ti2, goToScreen: tt2, isInModal: ts2 } = (0, U.w)(), tr2 = (0, eZ.T)(), tn2 = (0, eH.U)(), { query: to2 } = (0, P.useRouter)(), { user: ta2, currentWorkspace: tl2 } = (0, e2.G)(), td2 = (0, eJ.v)(tl2), tc2 = (0, eJ.M)(td2), { isGenerating: tx2, generate: tf2 } = (({ onSuccess: e11, options: i10 }) => {
      let { isInModal: t2 } = (0, U.w)(), s2 = (0, ej.g)(ef.o), r2 = (0, ej.g)(eh.Q), n2 = (0, eE.H)(), o2 = (0, ej.Q)(), a2 = (0, ej.g)(eS.L), l2 = (0, ec.f)(ed.ia), [d2] = (0, ed.ZE)(), [c2] = (0, ed.Zm)(), { addToLocalThemeHistory: x2 } = (0, ei.e)(), { setPageMetadataWithAIAndRedirect: f2 } = (0, e_.f)(), { push: m2 } = (0, P.useRouter)(), [g2] = (0, ep.M)(), p2 = (0, eg.v)(), { maxCards: j2 } = (0, eI.v)({ generator: "legacyGenerators" });
      return { generate: (0, L.useCallback)(async ({ content: a3, sourceTheme: u2, format: h2, cardDimensions: b2, templateDocId: y2, templateDocNumCards: O2, promptTokenCount: v2, templateContentTokenCount: S2, templateDocIsWorkspaceTemplate: C2 }) => {
        let E2 = o2.getState(), I2 = (0, eS.F)(E2);
        if (!I2) throw Error("Cannot generate with no docGenerateInputId");
        let _2 = (0, eS.k)(E2), M2 = (0, eS.E)(o2.dispatch);
        try {
          let R2, A2, w2, k2, T2 = "GenerateDeckFromRemix", P2 = ex.h.get("generateDeckFromRemixModel");
          await n2({ settings: { remixModel: P2 } });
          let { imageStyle: L2, ...G2 } = (0, ee.f)(E2), N2 = (0, ep.J)({ savedModel: G2.imageModel, checkModelAvailable: p2, preferredAiImageModel: g2 });
          G2.artStylePreset ? (R2 = G2.artStylePreset, A2 = G2.artStylePrompt ?? em.k[R2].prompt) : (R2 = "custom", A2 = L2);
          let z2 = u2?.id, W2 = (0, eb.l)(z2);
          z2 && !W2 && x2(z2);
          let F2 = W2 ? u2 : (await l2({ id: z2 })).data.theme, D2 = F2 ? (0, eo.t)(F2) : void 0, U2 = ex.h.get("deckStyledImages"), X2 = G2.imageProvider ?? "aiGenerated", K2 = (0, q.f)({ ...G2, imageProvider: X2, imageModel: N2, artStylePreset: R2, artStylePrompt: A2, styleReferenceKey: U2 ? G2.styleReferenceKey : void 0, theme: F2, cardContentType: void 0, generationType: "remix" }), H2 = { sourceDocHtml: a3, model: P2, format: h2, prompt: _2, imageOptions: K2.serverImageOptions, imageProvider: X2, cardDimensions: b2, theme: D2, blockFlags: (0, eC.N)(), maxCards: j2 }, B2 = { docFormatKey: h2, imageOptions: { ...K2.transformImageOptions, modelAutoselect: G2.imageModelAutoselect }, theme: F2, preserveLayouts: false, cardDimensions: b2, promptKey: T2 };
          if (t2 && s2?.id) {
            let e12 = await c2({ variables: { docGenerateInputId: I2, fileId: s2.id, options: { templateDocId: y2, imageOptions: B2.imageOptions, schemaVersion: ey.f }, path: `/untitled-${(0, Q.t)(5)}` } });
            w2 = e12.data?.generatePageFromRemix;
          } else {
            let e12 = await d2({ variables: { docGenerateInputId: I2, options: { templateDocId: y2, imageOptions: B2.imageOptions, schemaVersion: ey.f } } });
            w2 = e12.data?.generateDocFromRemix;
          }
          let J2 = w2?.docGenerateInput.id;
          if (!J2) throw Error("No docGenerateInput.id to use as interactionId");
          if (!w2) throw Error("Could not create doc");
          (0, Y.e)({ artStylePreset: K2.artStylePreset, artStylePrompt: K2.artStylePrompt, styleReferenceKey: K2.styleReferenceKey, imageProvider: G2.imageProvider, imageModelAutoselect: G2.imageModelAutoselect, imageModel: K2.imageModel });
          let { sourceDocHtml: V2, prompt: Z2, ...$2 } = H2, ei2 = (0, eS.P)(E2);
          en.f.trackRequestSent(o2, { interface: "wizard", streaming: true, interactionId: J2, inputContent: a3, inputMessage: _2, inputData: { options: { ...B2, theme: z2, imageModelAutoselect: G2.imageModelAutoselect }, generationType: "remix", promptKey: T2, iconProvider: ex.h.get("aiIconProvider"), promptTokenCount: v2, templateContentTokenCount: S2, templateDocId: y2, ...$2 }, docId: w2.id, docGenerationId: ei2, docGenerateInputId: J2 });
          let ed2 = (0, eO.M)(), ec2 = et.f.start(J2, "generate-remix", { docId: w2.id, workspaceId: ed2.id, input: { numCards: O2, format: h2, imageProvider: X2, imageOptions: B2.imageOptions, cardDimensions: b2, model: P2, templateDocId: y2, templateDocIsWorkspaceTemplate: C2 } }), { stream: ef2, cancel: eg2 } = (0, er.O)({ promptKey: T2, interactionId: J2, variables: { ...H2, docId: y2, model: P2 }, workspaceId: ed2.id }, { streamId: w2.id, streamResumingEnabled: true, traceparent: ec2.traceparent, retries: 3 });
          try {
            k2 = await (0, es.S)({ stream: ef2, onCancel: eg2, interactionId: J2, traceparent: ec2.traceparent, options: B2, bufferCards: 1, store: o2, docId: w2.id }).promise;
          } catch (e12) {
            throw ec2.error(e12), e12;
          } finally {
            M2();
          }
          if ((0, eu.y)({ doc_id: w2.id, source: el.Wg.AiGenerated, extra: "v2" }), r2) await f2({ docId: w2.id, workspaceId: ed2.id, generateVars: { topic: _2 || "", input: a3 }, firstCards: k2.cards });
          else {
            let e12 = !!i10?.mobileDocGenerated, t3 = (0, ev.r)() && !e12;
            m2(`/docs/${w2.id}?source=${ea.$}${t3 ? "&isFirstMobileDocGeneration=true" : ""}`);
          }
          e11?.();
        } finally {
          M2();
        }
      }, [x2, p2, s2, d2, c2, l2, t2, j2, e11, i10?.mobileDocGenerated, g2, m2, f2, r2, o2, n2]), isGenerating: a2 };
    })({ onSuccess: ti2, options: { mobileDocGenerated: !!ta2?.settings?.mobileDocGenerated } }), tj2 = (0, C.f)(), tu = iF2 && iP2 && !i52 && !ir2 && ij2?.workspace?.id === tl2?.id, th = (0, L.useCallback)(async () => {
      if (!iX2) throw Error("Can't generate, missing editor instance");
      if (!e10) throw Error("Can't generate, missing template doc id");
      let i10 = (0, e3._)(iX2), t2 = (0, e3.J)(i10), { cardDimensions: s2 } = i10.settings;
      i82 && tr2?.track(eN.o.REMIX_CANVAS_TEMPLATE_GENERATE, { templateDocId: e10, sourceDocType: iL2, isWorkspaceTemplate: iP2 ?? false, gamma5Access: tn2, ref: "string" == typeof to2.ref ? to2.ref : void 0, referrer: document.referrer || void 0, isInModal: ts2, numCards: ia2, combinedTokenCount: te2, maxTokens: iI2 });
      try {
        await tf2({ cardDimensions: s2, content: iq2, sourceTheme: ib2 ?? void 0, format: t2, templateDocId: e10, templateDocNumCards: ia2, promptTokenCount: iE2, templateContentTokenCount: i02, templateDocIsWorkspaceTemplate: iP2 ?? false });
      } catch (e11) {
        console.error("Error generating doc", e11), tj2({ title: k.X._({ id: "lVr0qD" }), description: k.X._({ id: "P-gnB7" }), status: "error", duration: 5e3, isClosable: true });
      }
    }, [tr2, te2, tn2, i82, ts2, iP2, tf2, iI2, ia2, to2.ref, iL2, iE2, i02, iq2, e10, iX2, ib2, tj2]), { generateButtonIsDisabled: tb, generateButtonTooltipLabel: ty, onGenerateClick: tO, tooManyCardsWarning: tv, tooManyTokensWarning: tS } = (({ onGenerationAllowed: e11, promptTokenCount: t2, templateContentTokenCount: s2, templateInstructionsTokenCount: r2 = 0, hasTemplateInstructions: n2 = false, ignoreTokenLimit: o2 = false, templateNumCards: a2 }) => {
      let l2 = (0, ej.g)(eS.J), d2 = (0, ej.g)(eS.D), { maxTokens: c2, canUpgrade: x2 } = (0, eM.p)(), { openUpsellModal: f2 } = (0, eL.l)(), { modelCost: m2 } = (0, eA.f)(eT.Z.REMIX), { creditWarning: g2 } = (0, ew.f)({ modelCost: m2, surface: "remix", source: { segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_REMIX, upsellLocation: "credits.remix" } }), p2 = eM.N.toLocaleString(), j2 = !o2 && t2 + s2 + r2 > c2, u2 = j2 ? x2 ? (0, i.jsx)(eR.v, { status: "warning", productBadgeLabel: "pro", onClick: () => f2({ segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_MORE_TOKENS, upsellLocation: "aiGenerateMoreTokens", targetFeature: "ai_tokens_pro" }), title: (0, i.jsx)(w.O, { id: "265FwR" }), subtitle: (0, i.jsx)(w.O, { id: "votvFX", values: { maxTokensProLocaleStr: p2 } }), cta: (0, i.jsx)(w.O, { id: "kwkhPe" }) }) : (0, i.jsx)(eR.v, { status: "warning", title: (0, i.jsx)(w.O, { id: "mWVxkj" }), subtitle: (0, i.jsx)(w.O, { id: "HOFvKG", values: { maxTokens: c2 } }) }) : void 0, { maxCards: h2, getUpgradeForCardCount: b2, maxCardsForMaxPlan: y2 } = (0, eI.v)({ generator: "legacyGenerators" }), O2 = b2(a2), v2 = a2 > h2, S2 = !!O2, C2 = O2 ? eP.H[O2.product].name : "", E2 = y2.toLocaleString(), I2 = O2 ? O2.maxCards.toLocaleString() : E2, _2 = v2 ? S2 ? (0, i.jsx)(eR.v, { status: "warning", onClick: () => f2({ segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, upsellLocation: "aiGenerateLonger", targetFeature: O2?.feature ?? null, cardCount: a2, docFormat: d2 }), title: "slide" === l2 ? (0, i.jsx)(w.O, { id: "EvHCh7", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS, maxCards: h2 } }) : (0, i.jsx)(w.O, { id: "-zQ6rR", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS, maxCards: h2 } }), subtitle: (0, i.jsx)(ez, { isPlusOffer: O2?.product === "plus", cardTerm: l2, upgradeForCardCountProductName: C2, cardUpgradeMaxCardsLocaleStr: I2 }), cta: (0, i.jsx)(w.O, { id: "kwkhPe" }) }) : (0, i.jsx)(eR.v, { status: "warning", title: (0, i.jsx)(w.O, { id: "tzn539", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS } }), subtitle: "slide" === l2 ? (0, i.jsx)(w.O, { id: "Awk6xc", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS, maxCardsAllPlansLocaleStr: E2 } }) : (0, i.jsx)(w.O, { id: "J8LZ6y", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS, maxCardsAllPlansLocaleStr: E2 } }) }) : void 0, M2 = j2 && x2 || v2 && S2, R2 = j2 && !x2, A2 = 0 === t2 && !M2, k2 = g2?.isBlocking && !g2.cta.onClick ? g2.cta.tooltip : R2 ? n2 ? (0, i.jsx)(w.O, { id: "1DgvNI", values: { maxTokens: c2 } }) : (0, i.jsx)(w.O, { id: "qfAWtv", values: { maxTokens: c2 } }) : A2 ? (0, i.jsx)(w.O, { id: "X6HHWP" }) : void 0;
      return { generateButtonIsDisabled: R2 || A2, generateButtonTooltipLabel: k2, onGenerateClick: (0, L.useCallback)(() => {
        if (g2?.isBlocking) return void g2.cta.onClick?.();
        if (j2) {
          x2 && f2({ segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_MORE_TOKENS, upsellLocation: "aiGenerateMoreTokens", targetFeature: "ai_tokens_pro" });
          return;
        }
        return v2 && S2 ? void f2({ segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_LONGER, upsellLocation: "aiGenerateLonger", targetFeature: O2?.feature ?? null, cardCount: a2, docFormat: d2 }) : e11();
      }, [S2, x2, g2, v2, j2, e11, f2, O2?.feature, a2, d2]), tooManyTokensWarning: u2, tooManyCardsWarning: _2 };
    })({ templateNumCards: ia2, promptTokenCount: iE2, templateContentTokenCount: i02, templateInstructionsTokenCount: i12, hasTemplateInstructions: i52, ignoreTokenLimit: i82, onGenerationAllowed: th }), tC = (0, ej.g)(eS.o), tE = (0, ej.t)();
    if ((0, L.useEffect)(() => () => {
      tE((0, eS.X)());
    }, [tE]), e92 || it2) return (0, i.jsx)(G.f, {});
    let tI = (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { mb: 4 * !!tC, children: (0, i.jsx)(K.f, {}) }), (0, i.jsxs)(p.f, { spacing: 3, paddingBottom: 32, children: [(0, i.jsxs)(x.f, { alignItems: "center", justifyContent: "space-between", minH: "8", children: [(0, i.jsxs)(c.f, { gap: "0.5rem", children: [(0, i.jsx)(O.f, { textStyle: "lg", fontWeight: "semibold", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", children: (0, i.jsx)(w.O, { id: "nm4Dg7" }) }), (0, i.jsx)(R.f, { label: (0, i.jsx)(w.O, { id: "eNnCiI", values: { GAMMA_ARTIFACT_PROPER_NOUN: ek.rS } }) })] }), (0, i.jsxs)(a.f, { children: [iz2 && (0, i.jsx)(im, { getPromptInputEditorInstance: iw2, onPromptGenerated: i72 }), (!ir2 || !iz2) && (0, i.jsx)(o.f, { size: "sm", leftIcon: (0, i.jsx)(_.f, { icon: E.mz, fixedWidth: true }), onClick: ix2, children: (0, i.jsx)(w.O, { id: "ap4NEd" }) })] })] }), (0, i.jsxs)(c.f, { flex: "1", w: "100%", bg: "white", borderRadius: "lg", boxShadow: "sm", direction: "column", overflow: "hidden", opacity: tC ? 0.75 : 1, pointerEvents: tC ? "none" : "inherit", cursor: tC ? "not-allowed" : void 0, children: [(0, i.jsx)(tm, { instructionsHtml: iV2, cardLevelInstructions: iZ2, templateDocId: e10 }), (0, i.jsx)(W.f, { onUpdate: iR2, onCreate: iT2, hideSectionBreaks: false, editorPadding: 6, containerProps: { minH: "40vh", fontSize: "16px", w: "100%" }, placeholder: iP2 ? (0, i.jsx)(w.O, { id: "9Gkejj" }) : (0, i.jsx)(w.O, { id: "JRR-cA" }), extensions: iN }), iW2 && iq2 && (0, i.jsx)(l.f, { in: !iS2.trim(), animateOpacity: true, children: (0, i.jsx)(n.f, { px: 6, pb: 4, children: (0, i.jsx)(iH, { suggestions: i22, isLoadingSuggestions: i62, sourceDocContent: iq2, sourceDocMetadata: i42, sourceDocType: iL2, onPromptGenerated: i72, userLocale: iC2, templateInstructions: i$2 || void 0 }) }) }), (0, i.jsxs)(x.f, { fontSize: "sm", px: 4, py: 3, alignItems: "center", color: "gray.500", children: [(0, i.jsx)(m.f, { flex: "1" }), (0, i.jsx)(c.f, { flex: "2", justifyContent: "center", children: (0, i.jsx)(V.f, {}) }), (0, i.jsx)(c.f, { flex: "1", justifyContent: "flex-end", children: !i82 && (0, i.jsx)(N.f, { charCount: te2, max: iI2, tooltipLabelExceeds: i52 ? (0, i.jsx)(w.O, { id: "Qh9QDW" }) : (0, i.jsx)(w.O, { id: "wCYEsT" }), tooltipLabelDoesntExceed: i52 ? (0, i.jsx)(w.O, { id: "U70HF4" }) : (0, i.jsx)(w.O, { id: "_Zq1G6" }), shouldShow: true, bg: "white", borderColor: "white", fontFamily: "mono" }) })] })] }), iD2 && (0, i.jsx)(i9, { templateStyleReferenceKey: i32 }), !ir2 && (0, i.jsx)(c.f, { justifyContent: "center", children: (0, i.jsx)(O.f, { fontSize: "sm", color: "gray.600", textAlign: "center", children: (0, i.jsx)(w.O, { id: "UOW4l_", components: { 0: (0, i.jsx)(_.f, { icon: E.t$ }) } }) }) }), iU2 && (0, i.jsx)(s.f, { children: (0, i.jsx)(r.f, { children: (0, i.jsx)(O.f, { children: (0, i.jsx)(w.O, { id: "ie9gVs", components: { 0: (0, i.jsx)(o.f, { as: "a", size: "sm", display: "inline", href: "https://developers.gamma.app/", variant: "link", fontWeight: "bold", rightIcon: (0, i.jsx)(t.f, {}), iconSpacing: 1, whiteSpace: "break-spaces", target: "_blank" }) } }) }) }) })] })] }), t_ = (0, i.jsxs)(p.f, { spacing: 3, children: [(0, i.jsxs)(x.f, { alignItems: "center", justifyContent: "space-between", spacing: 4, minH: "8", children: [(0, i.jsx)(O.f, { textStyle: "lg", fontWeight: "semibold", noOfLines: 1, children: iu2?.title }), !ir2 && ij2?.workspace?.id === tl2?.id && (0, i.jsx)(o.f, { size: "sm", as: f.f, href: `/docs/${e10}`, isExternal: true, variant: "link", rightIcon: (0, i.jsx)(_.f, { icon: E._m, size: "sm" }), children: iP2 ? (0, i.jsx)(w.O, { id: "jnz_ol" }) : (0, i.jsx)(w.O, { id: "Ik60OC" }) })] }), (0, i.jsxs)(n.f, { position: "relative", overflow: "hidden", rounded: "lg", border: "1px solid", borderColor: "blackAlpha.50", boxShadow: "sm", children: [(0, i.jsx)(e1.f, { forceHeight: "calc(100vh - 208px)", children: (0, i.jsx)(c.f, { flex: 1, overflowY: "scroll", css: { containerType: "inline-size", "--editor-width": "100cqw", "--editor-font-size": "0.5rem", contain: "paint" }, ...iv2, rounded: "lg", children: io2 ? null : (0, i.jsx)(e5.f, { initialContent: e62?.doc?.currentSnapshot?.content?.default, animationsEnabled: false, isInsideDrawer: true, theme: ib2, onCreate: iY2 }) }) }), tu && e10 && (0, i.jsx)(tg, { templateDocId: e10 })] })] }), tM = void 0 === iX2;
    return (0, i.jsxs)(z.y, { children: [ie2 && (iP2 ? (0, i.jsx)(T.default, { children: (0, i.jsxs)("title", { children: [k.X._({ id: "bjGeoV" }), " | Gamma"] }) }) : (0, i.jsx)(T.default, { children: (0, i.jsxs)("title", { children: [k.X._({ id: "MaviMZ" }), " | Gamma"] }) })), tM && (0, i.jsx)(n.f, { position: "fixed", top: 0, insetStart: 0, insetEnd: 0, bottom: 0, zIndex: "overlay", bgSize: "cover", bgPosition: "center center", bg: "gradient.sky", display: "flex", alignItems: "center", justifyContent: "center", children: (0, i.jsx)(g.f, {}) }), (0, i.jsxs)(n.f, { opacity: +!tM, pointerEvents: tM ? "none" : "auto", overflowY: "scroll", height: `calc(var(--100vh) - ${tp})`, width: "100%", children: [(0, i.jsx)(X.f, { pageTitle: (0, i.jsx)(x.f, { children: iP2 ? (0, i.jsx)(w.O, { id: "bjGeoV" }) : (0, i.jsx)(w.O, { id: "MaviMZ" }) }), navIconOverride: E.eI, navLabelOverride: (0, i.jsx)(i.Fragment, { children: (0, i.jsx)(w.O, { id: "0IGu7Q" }) }), onClick: ts2 ? () => tt2("createFromTemplate") : void 0, rightItem: (0, i.jsx)(H.f, { selectContent: eS.k }) }), (0, i.jsx)(d.f, { maxW: "8xl", p: { base: 4, md: 6 }, children: is2 ? (0, i.jsx)(p.f, { flex: 1, minH: `calc(var(--100vh) - ${tp})`, spacing: 4, children: (0, i.jsxs)(y.i, { index: ig2, onChange: ip2, variant: "soft-rounded", children: [(0, i.jsxs)(u.f, { justifyContent: "center", children: [(0, i.jsx)(j.f, { children: (0, i.jsx)(w.O, { id: "QjW9JY" }) }), (0, i.jsx)(j.f, { children: iP2 ? (0, i.jsx)(w.O, { id: "Tydevu" }) : (0, i.jsx)(w.O, { id: "HqpMeX" }) })] }), (0, i.jsxs)(b.f, { children: [(0, i.jsx)(h.f, { p: 0, pt: 4, children: tI }), (0, i.jsx)(h.f, { p: 0, pt: 4, children: t_ })] })] }) }) : (0, i.jsxs)(x.f, { flex: 1, spacing: 0, alignItems: "flex-start", gap: 6, children: [(0, i.jsx)(n.f, { flex: "1", children: tI }), (0, i.jsx)(n.f, { position: "sticky", top: 0, alignSelf: "flex-start", flex: "1", children: t_ })] }) })] }), tx2 && (0, i.jsx)(n.f, { position: "fixed", top: 0, insetStart: 0, insetEnd: 0, bottom: 0, zIndex: 10, bg: "blackAlpha.300", pointerEvents: "none" }), (0, i.jsxs)(Z.f, { children: [tx2 && (0, i.jsx)(J.f, {}), (0, i.jsx)(n.f, { position: "absolute", bottom: "100%", insetStart: 0, insetEnd: 0, px: { base: 3, md: 4 }, pb: 2, display: "flex", justifyContent: "center", children: (0, i.jsxs)(p.f, { w: "2xl", maxW: "100%", spacing: 2, children: [(0, i.jsx)(B.k, { surface: "remix" }), tv, tS] }) }), (0, i.jsxs)(p.f, { w: "100%", direction: { base: "column-reverse", md: "row" }, spacing: { base: 2, md: 4 }, alignItems: "center", opacity: +!tM, pointerEvents: tM ? "none" : "auto", children: [(0, i.jsx)(c.f, { flex: "1", children: (0, i.jsx)(eX.f, { modalId: "ai-credits-modal-generate-v2", variant: "ghost", justify: "flex-end", segmentEvent: eN.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_REMIX, upsellLocation: "credits.remix", alignSelf: "center", showForPaidPlans: tc2 }) }), (0, i.jsx)(p.f, { w: "2xl", maxW: "100%", overflow: "hidden", spacing: 3, children: (0, i.jsxs)(x.f, { spacing: { base: 2, md: 3 }, opacity: tC ? 0.75 : 1, pointerEvents: tC ? "none" : "inherit", cursor: tC ? "not-allowed" : "default", children: [(0, i.jsx)(M.f, { label: "slide" === eQ2 ? (0, i.jsx)(w.O, { id: "PJ1U2Z" }) : (0, i.jsx)(w.O, { id: "vD1ora" }), placement: "top", children: (0, i.jsx)(p.f, { spacing: { base: 0.5, sm: 2 }, flex: "1", justifyContent: "center", alignItems: "center", direction: { base: "column-reverse", sm: "row" }, children: (0, i.jsx)(O.f, { cursor: "help", fontSize: "lg", fontWeight: 600, css: { textWrap: "nowrap" }, textAlign: "center", children: "slide" === eQ2 ? (0, i.jsx)(w.O, { id: "LIVnxE", values: { numCards: ia2 } }) : (0, i.jsx)(w.O, { id: "toZRv-", values: { numCards: ia2 } }) }) }) }), (0, i.jsx)(M.f, { label: ty, isDisabled: !tb && !ty, children: (0, i.jsx)(c.f, { flex: "1", alignItems: "stretch", flexDirection: "column", children: (0, i.jsx)(o.f, { isDisabled: tb, isLoading: tx2, loadingText: (0, i.jsx)(w.O, { id: "B1MVWs" }), leftIcon: (0, i.jsx)(_.f, { icon: I.zz }), variant: "solid", size: { base: "md", lg: "lg" }, onClick: tO, children: (0, i.jsx)(w.O, { id: "_9dEiP" }) }) }) })] }) }), (0, i.jsx)(c.f, { flex: "1", display: { base: "none", md: "flex" } })] })] }), (0, i.jsx)(ic, { onClose: id2, isOpen: il2 })] });
  };
  e.s(["f", 0, () => (0, i.jsx)($.Q, { children: (0, i.jsx)(tj, {}) })], 922529);
}]);
