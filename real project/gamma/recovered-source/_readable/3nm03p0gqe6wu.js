;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "14cc9ad5-833e-642b-caf7-b1909230d144");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 471954, (e) => {
  e.q("/_next/static/immutable/media/gamma-logomark.40ah3lhx2f0xc.png");
}, 96889, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, t.createContext)(null);
  e.s(["S", 0, i, "T", 0, ["createWithAI", "createGenerate", "legacyGuidedMode", "createPaste", "createImport", "createStudio", "promptEditor", "home", "remixPromptEditor", "createFromTemplate", "createImportPpt"], "w", 0, () => {
    let e2 = (0, t.useContext)(i);
    if (!e2) throw Error("useAiGeneratorNavigationContext must be used within an AiGeneratorNavigationContext provider (RouterNavigation or ComponentNavigation).");
    return e2;
  }, "o", 0, () => (0, t.useContext)(i)]);
}, 1989, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(957631);
  e.i(841711);
  var s = e.i(64730), a = e.i(995324), o = e.i(397068);
  e.s(["f", 0, ({ theme: e2 }) => {
    let n = (0, a.e)(), l = e2 || n, { isLoadingThemes: d } = (0, r.f)(), c = (0, o.N)(l), u = (0, s.f)(l), m = (0, o.u)(c, u);
    return (0, t.jsx)(i.f, { ...d ? {} : m, w: "100vw", h: "100%", position: "fixed", zIndex: -1, opacity: 1, "data-theme-picker-background": true, transitionProperty: "background-color, background-image", transitionDuration: "1s", inset: "0px" });
  }]);
}, 287029, (e) => {
  e.q("/_next/static/immutable/media/cat_butt.3rfbr85qipce9.png");
}, 624331, (e) => {
  e.q("/_next/static/immutable/media/clouds.1lrfda1u_aoo2.png");
}, 505807, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(358280), r = e.i(493735), s = e.i(973886), a = e.i(334437), o = e.i(711359);
  e.s(["f", 0, ({ cardCount: e2, maxCards: n, maxCardsForCurrentPlan: l, getUpgradeForCardCount: d, cardTerm: c, docFormat: u, generator: m, onShowMeClick: g, stacked: f, extraTrackingProps: p }) => {
    let h = (0, a.U)(), { upgrade: x, isOverMaxCards: b, showNeutralUpgradeCopy: S, onUpgradeClick: y } = (0, o.f)({ cardCount: e2, maxCards: n, maxCardsForCurrentPlan: l, getUpgradeForCardCount: d, generator: m, surface: "generatorCardLimitWarning", extraTrackingProps: p, docFormat: u, isOfferVisible: h?.seen ?? true }), v = !!x;
    return b ? (0, t.jsx)(s.v, { ...v ? { status: "neutral", title: ((e3, s2, a2) => {
      if (a2) return "slide" === s2 ? (0, t.jsx)(i.O, { id: "YT3vVe" }) : (0, t.jsx)(i.O, { id: "MoE8SQ" });
      let { product: o2, maxCards: n2 } = e3, l2 = r.H[o2]?.name;
      return l2 ? "slide" === s2 ? (0, t.jsx)(i.O, { id: "s5kAic", values: { productName: l2, maxCards: n2 } }) : (0, t.jsx)(i.O, { id: "8xlzxe", values: { productName: l2, maxCards: n2 } }) : "slide" === s2 ? (0, t.jsx)(i.O, { id: "UwZZdo", values: { maxCards: n2 } }) : (0, t.jsx)(i.O, { id: "QEtal3", values: { maxCards: n2 } });
    })(x, c, S), subtitle: "slide" === c ? (0, t.jsx)(i.O, { id: "aKNPiD", values: { maxCards: n } }) : (0, t.jsx)(i.O, { id: "8LH2kT", values: { maxCards: n } }) } : { status: "error", title: "slide" === c ? (0, t.jsx)(i.O, { id: "N2u6p8" }) : (0, t.jsx)(i.O, { id: "uOGK8p" }), subtitle: "slide" === c ? (0, t.jsx)(i.O, { id: "JOVGMf", values: { maxCards: n } }) : (0, t.jsx)(i.O, { id: "zxQTSi", values: { maxCards: n } }) }, actions: [...g ? [{ cta: (0, t.jsx)(i.O, { id: "1K069f" }), onClick: g }] : [], ...v ? [{ cta: (0, t.jsx)(i.O, { id: "kwkhPe" }), onClick: y }] : []], stacked: f }) : null;
  }]);
}, 467168, 341093, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(860686), r = e.i(96095), s = e.i(191788), a = e.i(820786);
  e.i(144786);
  var o = e.i(275316), n = e.i(418755);
  e.i(734710);
  var l = e.i(78387), d = e.i(468738), c = e.i(818104), u = e.i(957631), m = e.i(359227);
  e.i(615835);
  var g = e.i(25747), f = e.i(256266), p = e.i(802312), h = e.i(618867);
  e.s(["s", 0, 2, "c", 0, 4, "F", 0, 5, "w", 0, 4, "u", 0, 4, "Q", 0, 2], 341093);
  let x = ({ themes: e2, selectedThemeHistory: r2, themeId: s2, onThemeClick: a2, previewHeightEm: o2 = 8, variant: n2 = "ghost", compact: l2, columns: d2 }) => (0, t.jsx)(i.f, { templateColumns: { base: "repeat(2, 1fr)", md: `repeat(${d2 ?? 3}, 1fr)` }, gap: o2 / 2, children: r2.map((i2) => {
    let r3 = e2.find((e3) => e3.id === i2);
    return r3 ? (0, t.jsx)(c.f, { theme: r3, isChecked: s2 === i2, onThemeClicked: (e3) => a2(e3.id), variant: n2, disableEditing: true, previewHeightEm: o2, compact: l2 }, i2) : null;
  }) }), b = () => (0, t.jsx)(i.f, { templateColumns: { base: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 2, children: Array.from({ length: 6 }).map((e2, i2) => (0, t.jsx)(r.f, { height: "160px" }, i2)) });
  e.s(["f", 0, ({ themeId: e2, setThemeId: i2, previewHeightEm: r2, variant: c2 = "ghost", compact: S = false, columns: y, maxItems: v }) => {
    let C = (0, d.T)(), j = (0, n.t)(), k = (0, n.g)(h.K), { hasInitialized: I } = (0, o.Y)(), { isLoadingThemes: O } = (0, u.f)(), A = (0, n.g)(m.L), E = (0, n.g)(h.m), { localThemeHistory: w } = (0, a.e)(), [T, M] = (0, s.useState)(false), _ = (0, g.G)().currentWorkspace?.defaultThemeId;
    (0, s.useEffect)(() => {
      if (0 === A.length || O || !I || T) return;
      let t2 = (0, a.U)(A.map((e3) => e3.id), { currentThemeId: e2 || _, recentThemeIds: w.filter((e3) => A.some((t3) => t3.id === e3)).slice(0, 3), count: p.k });
      j((0, h.x)(t2)), e2 || i2(t2[0]), M(true);
    }, [_, j, i2, e2, A, O, I, T, w]);
    let D = (0, s.useCallback)((e3) => {
      i2(e3), C?.track(l.o.AI_DOC_CREATION_THEME_CLICKED, { themeId: e3 || "none", device: (0, f.R)(), generationType: k, source: "condensed-theme-picker" });
    }, [C, k, i2]);
    return O ? (0, t.jsx)(b, {}) : (0, t.jsx)(x, { variant: c2, themes: A, selectedThemeHistory: v ? E.slice(0, v) : E, themeId: e2 || "", onThemeClick: D, previewHeightEm: r2, compact: S, columns: y });
  }], 467168);
}, 149994, 973483, 491462, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(358280), r = e.i(191788), s = e.i(618867), a = e.i(398285), o = e.i(100623), n = e.i(690310), l = e.i(297391), d = e.i(736386), c = e.i(418755);
  e.i(734710);
  var u = e.i(78387), m = e.i(505807), g = e.i(973886), f = e.i(660632), p = e.i(233385), h = e.i(166179), x = e.i(583513), b = e.i(169039), S = e.i(844290);
  function y(e2) {
    let [t2] = (0, p.i)("imageProvider"), [i2] = (0, p.i)("cardContentType"), [s2] = (0, p.i)("imageModelAutoselect"), [a2] = (0, p.i)("styleReferenceImages"), [o2] = (0, p.i)("artStylePreset"), [n2] = (0, p.E)(), { product: c2 } = (0, d.l)(), u2 = (0, r.useMemo)(() => s2 ? (0, b.f)({ cardContentType: i2, imageProvider: t2, imageOptions: { artStylePreset: o2, styleReferenceImages: a2 } }) : n2 || (0, l.x)(), [s2, i2, t2, o2, a2, n2]), m2 = (0, r.useMemo)(() => (0, S.U)(t2) && (0, l.a)(u2, c2, e2) ? (0, l.o)(u2).cost : 0, [t2, u2, c2, e2]);
    return { resolvedModel: u2, imageProvider: t2, cardContentType: i2, modelCost: m2 };
  }
  e.s(["f", 0, y], 973483);
  let v = (0, r.memo)(({ surface: e2 } = {}) => {
    let { modelCost: i2, cardContentType: r2 } = y("remix" === e2 ? l.Z.REMIX : l.Z.GENERATOR), s2 = e2 ?? ("image" === r2 ? "studio" : "generator"), { creditWarning: a2 } = (0, n.f)({ modelCost: i2, surface: s2, source: { segmentEvent: "remix" === s2 ? u.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_REMIX : u.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "remix" === s2 ? "credits.remix" : "generatev2" } });
    return a2 ? (0, t.jsx)(g.v, { status: a2.status, title: a2.title, subtitle: a2.subtitle, ...(0, o._)(a2.cta), onDismiss: a2.onDismiss }) : null;
  });
  v.displayName = "NotEnoughCreditsUpsellWarning";
  let C = (0, r.memo)(() => {
    let e2 = (0, c.g)(s.s), { maxTokens: r2, canUpgrade: a2 } = (0, x.p)(), { openUpsellModal: o2 } = (0, d.l)(), n2 = x.N.toLocaleString();
    return !e2 || e2 < r2 ? null : e2 >= r2 && a2 ? (0, t.jsx)(g.v, { status: "warning", productBadgeLabel: "pro", onClick: () => o2({ segmentEvent: u.o.GAMMA_UPSELL_CALLOUT_AI_GENERATE_MORE_TOKENS, upsellLocation: "aiGenerateMoreTokens", targetFeature: "ai_tokens_pro" }), title: (0, t.jsx)(i.O, { id: "265FwR" }), subtitle: (0, t.jsx)(i.O, { id: "AqfXYW", values: { maxTokensFormatted: n2 } }), cta: (0, t.jsx)(i.O, { id: "kwkhPe" }) }) : (0, t.jsx)(g.v, { status: "warning", title: (0, t.jsx)(i.O, { id: "mWVxkj" }), subtitle: (0, t.jsx)(i.O, { id: "ZgV6db", values: { maxTokensFormatted: n2 } }) });
  });
  C.displayName = "MaxTokensUpsellWarning";
  let j = (0, r.memo)(({ maxSlides: e2, numSlides: r2 }) => !r2 || r2 < e2 ? null : (0, t.jsx)(g.v, { status: "warning", title: (0, t.jsx)(i.O, { id: "PbeHU2", values: { MAX_IMPORT_SLIDES: a.w } }) }));
  j.displayName = "MaxImportSlidesWarning";
  let k = (0, r.memo)(() => {
    let e2 = (0, c.g)(s.j), i2 = (0, c.g)(s.J), a2 = (0, c.g)(s.D), o2 = (0, c.g)((0, s.z)("aiSplitCardCount")), [n2] = (0, p.i)("editorMode"), l2 = "structured" === n2, { maxCards: d2, maxCardsForCurrentPlan: u2, getUpgradeForCardCount: g2 } = (0, h.v)({ generator: "legacyGenerators", isStructuredEditorMode: l2, aiSplitCardCount: o2 });
    (0, f.f)({ cardCount: e2, maxCards: d2, generator: "gen2" });
    let x2 = (0, r.useCallback)(() => {
      document.querySelector("[data-max-cards-divider]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, []);
    return (0, t.jsx)(m.f, { cardCount: e2, maxCards: d2, maxCardsForCurrentPlan: u2, getUpgradeForCardCount: g2, cardTerm: i2, docFormat: a2, generator: "gen2", onShowMeClick: l2 ? x2 : void 0, extraTrackingProps: { mode: n2, aiSplitCardCount: o2 ?? null } });
  });
  k.displayName = "CardCountUpsellWarning", e.s(["Z", 0, k, "l", 0, j, "b", 0, C, "k", 0, v], 149994);
  var I = e.i(613616), O = e.i(892194);
  let A = e.i(198311).f.create(I.f), E = (0, r.memo)(({ children: e2 }) => {
    let i2 = (0, O.W)("gray.700", "white"), r2 = (0, O.W)("white", "gray.700"), s2 = (0, O.W)("blackAlpha.200", "whiteAlpha.200");
    return (0, t.jsx)(A, { "data-testid": "sticky-bottom-bar", bg: r2, color: i2, py: 3, position: "fixed", zIndex: "10", initial: { opacity: 0, bottom: -10 }, animate: { opacity: 1, bottom: 0 }, exit: { opacity: 0, bottom: 0 }, borderTop: "1px solid", borderColor: s2, px: { base: 3, md: 4 }, direction: "column", align: "center", w: "100%", children: e2 });
  });
  E.displayName = "StickyBottomBar", e.s(["f", 0, E], 491462);
}, 722401, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788);
  let r = i.default.createContext({});
  e.s(["Q", 0, ({ children: e2 }) => {
    let s = i.default.useRef(void 0);
    return (0, t.jsx)(r.Provider, { value: { setEditorInstance: (e3) => {
      s.current = e3;
    }, getEditorInstance: () => s.current }, children: e2 });
  }, "l", 0, function() {
    return (0, i.useContext)(r);
  }]);
}, 233385, 498494, 662360, 483880, 88543, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(132182), i = e.i(191788), r = e.i(96889), s = e.i(722401);
  e.i(185340);
  var a = e.i(727961), o = e.i(75572), n = e.i(418755), l = e.i(305463), d = e.i(35585), c = e.i(84723), u = e.i(981721), m = e.i(755453), g = e.i(8518), f = e.i(154258), p = e.i(399685), h = e.i(676095), x = e.i(952660), b = e.i(936265), S = e.i(383865), y = e.i(520100), v = e.i(388773);
  e.i(601019);
  var C = e.i(539106), j = e.i(13948), k = e.i(241507), I = e.i(950094), O = e.i(639014), A = e.i(516813), E = e.i(53237), w = e.i(457370), T = e.i(391736);
  e.i(988162);
  var M = e.i(391303), _ = e.i(196444), D = e.i(357128), P = e.i(70146), R = e.i(596523);
  let N = /^(---|___|—-)/, G = m.Node.create({ name: "sectionBreak", group: "block", atom: true, selectable: true, draggable: true, parseHTML: () => [{ tag: "hr" }], renderHTML: ({ HTMLAttributes: e2 }) => ["hr", (0, m.mergeAttributes)(e2)], addInputRules() {
    return [(0, R.m)({ find: N, type: this.type })];
  } });
  e.s(["f", 0, G], 498494), e.i(734710);
  var L = e.i(430378), K = e.i(78387), F = e.i(613037), U = e.i(332600), W = e.i(353865), z = e.i(175863), q = e.i(615505);
  let V = new z.x({ props: { decorations: ({ doc: e2 }) => {
    let t2 = [], i2 = 1;
    return e2.descendants((e3, r2) => {
      "card" === e3.type.name && (t2.push(q.G.node(r2, r2 + e3.nodeSize, {}, { number: i2, isSectionCardPluginDecoration: true })), i2++);
    }), 0 == t2.length ? q.q.empty : q.q.create(e2, t2);
  } } });
  e.s(["A", 0, V, "l", 0, (e2) => {
    let t2 = e2.find((e3) => e3.spec.isSectionCardPluginDecoration);
    return t2 ? t2.spec : { number: 0, isSectionCardPluginDecoration: true };
  }], 662360);
  let H = /^(---|___|—-)$/, X = m.Node.create({ name: "card", content: "block+", selectable: true, draggable: true, isolating: true, parseHTML: () => [{ tag: "section" }], renderHTML: ({ HTMLAttributes: e2 }) => ["section", (0, m.mergeAttributes)(e2), 0], addProseMirrorPlugins: () => [V], addInputRules: () => [new m.InputRule({ find: H, handler: ({ state: e2, range: t2 }) => {
    let { tr: i2 } = e2;
    (0, F.S)({ tr: i2.deleteRange(t2.from, t2.to), dispatch: true }), L.f?.track(K.o.OUTLINE_CARD_ADDED, { source: "keyboard_shortcut" });
  } })], addKeyboardShortcuts() {
    return { Backspace: () => {
      let e2 = this.editor.commands.mergeCardsOnDelete(false);
      return e2 && L.f?.track(K.o.OUTLINE_CARD_MERGED, { source: "keyboard_shortcut" }), e2;
    }, Delete: () => {
      let e2 = this.editor.commands.mergeCardsOnDelete(true);
      return e2 && L.f?.track(K.o.OUTLINE_CARD_MERGED, { source: "keyboard_shortcut" }), e2;
    }, Tab: () => this.editor.commands.selectNextCard(true), "Shift-Tab": () => this.editor.commands.selectNextCard(false) };
  }, addCommands: () => ({ selectNextCard: (e2) => ({ state: t2, dispatch: i2, commands: r2 }) => {
    if (!i2) return true;
    let { selection: s2 } = t2, a2 = (0, m.findParentNode)(W.U)(s2);
    if (!a2 || !s2.empty) return false;
    let o2 = t2.doc.resolve(a2.pos), n2 = o2.index();
    if (e2) {
      if (n2 === o2.parent.childCount - 1) return false;
      r2.selectInsideNodeAtPos(a2.pos + a2.node.nodeSize);
    } else {
      if (0 === n2) return false;
      let e3 = o2.posAtIndex(n2 - 1);
      r2.selectInsideNodeAtPos(e3);
    }
    return true;
  }, mergeCardsOnDelete: (e2) => ({ tr: t2, state: i2, dispatch: r2 }) => {
    if (!r2) return true;
    let { selection: s2 } = i2, a2 = (0, m.findParentNode)(W.U)(s2);
    if (!a2 || !s2.empty) return false;
    try {
      if (!(0, U.V)(s2, e2)) return false;
      return e2 ? (0, U.R)(a2.pos, t2, i2) : (0, U.T)(a2.pos, t2);
    } catch (e3) {
      return console.debug("[CardCommands] mergeCardsOnDelete failed", e3), false;
    }
  }, mergeCardWithCardAbove: (e2) => ({ tr: t2, dispatch: i2 }) => !i2 || (0, U.T)(e2, t2) }) });
  e.s(["f", 0, X], 483880);
  let B = [m.Extension.create({ addCommands: () => ({ selectAllText: C.f }) }), v.Y, j.A, b.P, S.f, O.g, p.D, g.D, y.O, h.j, x.L.configure({ openOnClick: false }), E.S, A.f, w.f, D.o, k.f, v.F, v.I.configure({ color: "var(--chakra-colors-trueblue-200)", width: 3, class: "ProseMirror-dropcursor" }), _.J, P.f, M.f, T.q], Q = (e2) => [...B, e2?.hideSectionBreaks ? G.extend({ addInputRules: () => [] }) : G, f.Y.extend({ content: "block+" })], J = [...B, X, f.Y.extend({ content: "card+" })], Z = (e2, t2) => {
    let i2 = (0, m.getSchema)("freeform" === t2 ? Q({ hideSectionBreaks: false }) : J);
    return "structured" === t2 && (e2 = e2.split("<hr>").map((e3) => `<section>${e3}</section>`).join("\n")), (0, I.b)(e2, i2);
  };
  e.s(["W", 0, J, "G", 0, (e2, t2) => "freeform" == t2 ? e2.replaceAll("\n---\n", "") : e2, "E", 0, Q, "N", 0, Z], 88543);
  var $ = e.i(618867);
  let Y = { deck: "generationPreferredDeckStyle", document: "generationPreferredDocumentStyle", social: "generationPreferredSocialStyle" }, ee = (e2) => {
    let t2 = (0, n.Q)(), r2 = (0, n.t)(), [s2] = (0, a.XU)(), o2 = (0, i.useCallback)(async (e3) => {
      let i2 = (0, $.P)(t2.getState()), a2 = (0, $.F)(t2.getState());
      if (!i2 || !a2) return;
      let { format: o3, generationType: n2, ...l3 } = e3, d2 = { format: o3, generationType: n2, ...l3 }, c2 = (0, $.e)(t2.getState());
      d2.settings && (d2.settings = { ...c2, ...d2.settings });
      let u2 = (0, $.F)(t2.getState()), m2 = await s2({ variables: { docGenerateInputId: a2, input: d2 } }), g2 = m2.data?.updateDocGenerationDraftInput;
      g2 && g2.draftInput && u2 !== g2.draftInput.id && r2((0, $.d)(g2));
    }, [r2, t2, s2]), l2 = (0, c.C)(o2, e2?.debounce ?? 0);
    return (0, i.useCallback)((e3, t3 = true) => {
      Object.keys(e3).length > 0 && r2((0, $.$)(e3)), t3 && l2(e3);
    }, [l2, r2]);
  }, et = (e2, t2) => {
    if ("imageModel" === e2) throw Error("the imageModel generatorSetting must be loaded with useGeneratorAiImageModel");
    return ei(e2, t2);
  }, ei = (e2, t2) => {
    let r2 = ee(t2), s2 = (0, i.useCallback)((t3, i2 = true) => {
      r2({ settings: { [e2]: t3 } }, i2);
    }, [e2, r2]);
    return [(0, n.g)((0, $.z)(e2)), s2];
  };
  e.s(["G", 0, () => {
    let e2 = (0, n.Q)(), t2 = (0, n.t)(), [r2] = (0, a.XU)();
    return (0, i.useCallback)(async () => {
      let i2 = (0, $.v)(e2.getState()).id, s2 = await r2({ variables: { docGenerateInputId: i2, input: {} } }), a2 = s2.data?.updateDocGenerationDraftInput;
      a2 && a2.draftInput && i2 !== a2.draftInput.id && t2((0, $.d)(a2));
    }, [t2, e2, r2]);
  }, "E", 0, (e2) => {
    let [t2, r2] = ei("imageModel", e2), [s2, a2] = (0, o.M)();
    return [(0, o.o)(t2), (0, i.useCallback)((e3) => {
      r2(e3), a2(e3);
    }, [r2, a2])];
  }, "J", 0, () => {
    let e2 = ee(), s2 = (0, n.g)($.D), [a2, o2] = et("styleTemplate"), l2 = (0, n.Q)(), c2 = (0, i.useCallback)((i2, r2 = true) => {
      let s3 = (0, d.M)(l2.getState()), a3 = s3?.settings?.[Y[i2]] || t.f[i2];
      e2({ format: i2, settings: { styleTemplate: a3 } }, r2);
    }, [e2, l2]), { webpageOnly: u2, defaultFormat: m2 } = (0, r.w)(), g2 = (0, n.g)($.F);
    return (0, i.useEffect)(() => {
      u2 && "webpage" !== s2 && c2("webpage");
    }, [s2, u2, c2, a2, o2]), (0, i.useEffect)(() => {
      m2 && !g2 && c2(m2, false);
    }, [m2, g2]), { format: s2, styleTemplate: a2, setFormat: c2, setStyleTemplate: o2 };
  }, "$", 0, () => {
    let e2 = ee({ debounce: 500 }), t2 = (0, i.useCallback)((t3, i2 = true) => {
      e2({ prompt: t3 }, i2);
    }, [e2]);
    return [(0, n.g)($.k), t2];
  }, "i", 0, et, "u", 0, () => {
    let e2 = ee();
    return (0, i.useCallback)((t2) => {
      e2({ settings: t2 });
    }, [e2]);
  }, "p", 0, (e2) => {
    let t2 = ee(e2), { getEditorInstance: r2 } = (0, s.l)();
    return (0, i.useCallback)((e3, i2 = true, s2) => {
      let a2 = r2();
      if (a2 && !a2.isDestroyed) {
        let t3 = a2.editorId === u.f, i3 = Z((0, l.H)(e3), t3 ? "structured" : "freeform").content.toJSON(), r3 = a2.chain().setContent(i3, { emitUpdate: false });
        s2 && r3.focus(s2), r3.run();
      }
      t2({ content: e3 }, i2);
    }, [t2, r2]);
  }, "H", 0, ee, "M", 0, () => {
    let [e2, t2] = ei("themeId"), r2 = (0, n.g)($.m), s2 = (0, n.t)();
    return (0, i.useEffect)(() => {
      e2 && r2.length > 0 && !r2.includes(e2) && s2((0, $.x)([e2, ...r2]));
    }, [e2, r2, s2]), [e2, t2];
  }], 233385);
}, 583513, (e) => {
  "use strict";
  var t = e.i(180939);
  e.s(["N", 0, 1e5, "p", 0, () => {
    let e2 = (0, t.m)("ai_tokens_pro"), i = (0, t.m)("ai_tokens_plus");
    return { maxTokens: e2 || i ? 1e5 : 5e4, canUpgrade: !e2 };
  }]);
}, 687321, (e) => {
  "use strict";
  var t = e.i(842368);
  e.i(615835);
  var i = e.i(195305), r = e.i(929508), s = e.i(44850);
  e.s(["f", 0, { trackRequestSent(e2, a) {
    console.log("[AIStream] EVENT: ai.request.sent"), a.product = (0, t.v)((0, i.L)()), (0, r.T)(a);
    let o = performance.now();
    e2.dispatch((0, s.q)({ ...a, startTime: o }));
  }, trackStreamError(e2, t2) {
    e2.dispatch((0, s.s)({ endTime: performance.now(), interactionId: t2.interactionId }));
    let i2 = (0, s.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: a, ...o } = i2, { errorName: n, errorMessage: l, errorCode: d } = t2, c = { ...o, errorName: n, errorMessage: l, errorCode: d, outputMessage: "", latency: performance.now() - a };
    console.log("[AIStream] EVENT: ai.request.error"), (0, r.J)(c);
  }, trackStreamAbort(e2, t2) {
    let i2 = (0, s.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: a, ...o } = i2, n = { ...o, abortReason: t2.abortReason, timeToAbort: performance.now() - a };
    console.log("[AIStream] EVENT: ai.request.abort"), (0, r.C)(n);
  }, trackStreamStart(e2, t2) {
    e2.dispatch((0, s.O)(t2));
    let i2 = (0, s.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: a, ...o } = i2, n = { ...o, timeToStart: performance.now() - a };
    console.log("[AIStream] EVENT: ai.request.streamStart"), (0, r.t)(n);
  }, trackStreamResponse(e2, t2) {
    e2.dispatch((0, s.s)({ endTime: performance.now(), ...t2 }));
    let i2 = (0, s.M)(t2.interactionId)(e2.getState());
    if (!i2) return;
    let { startTime: a, ...o } = i2;
    console.log("[AIStream] EVENT: ai.request.response"), (0, r.P)(o);
  }, trackStreamComplete(e2, t2, i2) {
    let a = (0, s.M)(t2)(e2.getState());
    if (!a) return;
    let { startTime: o, ...n } = a, l = { ...n, timeToComplete: performance.now() - o, ...i2 };
    console.log("[AIStream] EVENT: ai.request.complete"), (0, r._)(l);
  } }]);
}, 881231, (e) => {
  "use strict";
  e.s(["f", () => H], 881231);
  var t = e.i(391398), i = e.i(613616), r = e.i(996651), s = e.i(843946), a = e.i(918228), o = e.i(156518), n = e.i(887527), l = e.i(963912), d = e.i(654656), c = e.i(550530), u = e.i(892194), m = e.i(707065), g = e.i(575084), f = e.i(541075), p = e.i(358280), h = e.i(408122), x = e.i(191788), b = e.i(227909), S = e.i(428683), y = e.i(555145), v = e.i(818315), C = e.i(641295), j = e.i(406112), k = e.i(524473), I = e.i(802312);
  e.i(144786);
  var O = e.i(849187), A = e.i(297391), E = e.i(639243), w = e.i(495693), T = e.i(161334), M = e.i(376210), _ = e.i(236336), D = e.i(444572), P = e.i(204708);
  e.i(832019);
  var R = e.i(736386), N = e.i(418755), G = e.i(35585), L = e.i(824109), K = e.i(643382);
  let F = ({ settings: e2, modelFilter: i2, imageArtStyleColumns: a2, context: o2, isDisabled: n2 }) => {
    let l2 = (0, x.useId)();
    return (0, t.jsxs)(d.f, { spacing: 4, align: "stretch", children: [(0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "hAcO3j" }) }), (0, t.jsx)(L.f, { preset: "custom", onPresetChange: e2.artStyle.onPresetChange, prompt: e2.artStyle.prompt, onArtStylePromptChange: e2.artStyle.onPromptChange, columns: a2, styleReferences: e2.artStyle.styleReferences, hidePresetSelector: true, isDisabled: n2 })] }), (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", id: l2, children: (0, t.jsx)(p.O, { id: "GVuOrw" }) }), (0, t.jsx)(K.f, { value: e2.model.value, setValue: e2.model.onChange, autoselect: e2.model.autoselect, hasStyleReferences: !!e2.artStyle.styleReferences?.entries.length, labelId: l2, modelFilter: i2, context: o2, isDisabled: n2 })] })] });
  };
  var U = e.i(463518);
  let W = ({ settings: e2, modelFilter: r2, isAiImages: s2, providerFilter: a2, selectedStyleKey: o2, setSelectedStyleKey: l2, availableStyleKeys: c2, setAvailableStyleKeys: u2, imageArtStyleColumns: m2, context: g2, isDisabled: f2 }) => {
    let b2 = o2 === T.f, [S2, y2] = (0, x.useState)("Suggested"), v2 = (0, O.S)("chargeGeneratorCredits"), { product: L2 } = (0, R.l)(), K2 = g2 !== A.Z.GENERATOR || v2, W2 = (0, N.g)(G.m), { result: q2 } = (0, E.E)({ workspaceId: W2 ?? void 0, styleReferenceKey: s2 && !b2 ? o2 : void 0 }), V2 = (0, x.useMemo)(() => {
      if (!q2) return;
      let t2 = e2.artStyle.styledImageModelOverride;
      return t2 ? q2.models.find((e3) => e3.id === t2) : q2.models.find((e3) => e3.id === q2.autoModelId);
    }, [q2, e2.artStyle.styledImageModelOverride]), X2 = V2?.creditsPerImage, B2 = K2 || null != V2 && (0, A.a)(V2.id, L2), Q2 = (0, C.f)({ base: 3, md: 4 }) ?? 4, J = null !== L2, Z = (0, x.useMemo)(() => (0, I.i)()[0], []), $ = (0, x.useMemo)(() => (0, M.U)(S2, { isPaid: J }), [S2, J]), Y = (0, x.useMemo)(() => (0, M.S)($, Q2, o2 ?? Z), [$, Q2, o2, Z]), { isOpen: ee, onOpen: et, onClose: ei } = (0, j.f)(), er = (0, x.useCallback)((t2) => {
      l2?.(t2), e2.artStyle.onStyledImageModelOverrideChange(void 0), t2 === T.f && e2.artStyle.onPresetChange("custom");
    }, [l2, e2.artStyle]), es = (0, x.useCallback)((t2) => {
      if (l2?.(t2), e2.artStyle.onStyledImageModelOverrideChange(void 0), "Suggested" !== S2) {
        let e3 = (0, M.u)(t2);
        e3 && y2(e3);
      }
    }, [l2, S2, e2.artStyle]);
    return (0, x.useEffect)(() => {
      if (s2 && !b2 && Y.length && !f2 && !o2) {
        let e3 = Z && M.r[Z] && $.includes(Z) ? Z : Y[0];
        l2?.(e3);
      }
    }, [s2, l2, b2, o2, Y, Z, $, f2]), (0, t.jsxs)(d.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "qA0pmh" }) }), (0, t.jsx)(U.k, { providerKey: e2.provider.value, provider: P.S[e2.provider.value] || P.S.aiGenerated, setProvider: e2.provider.onChange, providerFilter: a2, hasAccentImages: e2.hasAccentImages, isDisabled: f2, creditsPerImage: "aiGenerated" === e2.provider.value && !b2 && B2 ? X2 : void 0 }), s2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "xdTFGw" }) }), (0, t.jsx)(D.f, { activeTab: S2, onTabChange: y2, isDisabled: f2 }), (0, t.jsxs)(i.f, { gap: 2, overflowX: "auto", sx: { "&::-webkit-scrollbar": { display: "none" } }, children: [Y.map((e3) => {
      let i2 = M.r[e3], r3 = i2?.previewImages?.[0], s3 = !b2 && o2 === e3;
      return (0, t.jsx)(z, { imageUrl: r3, label: i2.name(), isSelected: s3, onClick: () => er(e3), isDisabled: f2 }, e3);
    }), (0, t.jsx)(z, { icon: k.ux, label: h.X._({ id: "E5JYrJ" }), isSelected: b2, onClick: () => er(T.f), isDisabled: f2 }, T.f), (0, t.jsx)(z, { imageUrl: "/images/view-more-styles.png", imageBg: "white", imageObjectFit: "contain", label: h.X._({ id: "mbtXQV" }), isSelected: false, onClick: et, isDisabled: f2 }, "view-more")] }), b2 ? (0, t.jsx)(F, { settings: e2, modelFilter: r2, imageArtStyleColumns: m2, context: g2, isDisabled: f2 }) : "aiGenerated" === e2.provider.value ? (0, t.jsxs)(d.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(n.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "GVuOrw" }) }), (0, t.jsx)(w.f, { workspaceId: W2 ?? void 0, styleReferenceKey: o2, selectedModelId: e2.artStyle.styledImageModelOverride, onSelectModel: e2.artStyle.onStyledImageModelOverrideChange, showCost: K2, isDisabled: f2 })] }) : null, (0, t.jsx)(_.f, { isOpen: ee, onClose: ei, selectedKey: o2, onSelect: es })] }) : (0, t.jsx)(H, { settings: e2, providerFilter: a2, modelFilter: r2, imageArtStyleColumns: m2, context: g2, hideProvider: true, isDisabled: f2 })] });
  }, z = ({ imageUrl: e2, icon: i2, label: r2, isSelected: s2, onClick: a2, imageBg: o2, imageObjectFit: l2, isDisabled: c2 }) => (0, t.jsxs)(d.f, { spacing: 0, cursor: c2 ? "not-allowed" : "pointer", onClick: c2 ? void 0 : a2, borderRadius: "lg", border: "1px solid", borderColor: s2 ? "blue.500" : "gray.200", bg: s2 ? "blue.50" : "white", p: 2, pb: r2 ? 1.5 : 2, transition: "all 0.15s", flex: "1 0 0", minW: "56px", opacity: c2 ? 0.6 : 1, _hover: c2 ? void 0 : { borderColor: s2 ? "blue.500" : "gray.400", shadow: "sm" }, children: [(0, t.jsx)(S.f, { w: "100%", position: "relative", sx: { aspectRatio: "1" }, borderRadius: "md", overflow: "hidden", bg: o2 ?? "gray.100", display: "flex", alignItems: "center", justifyContent: "center", children: e2 ? (0, t.jsx)(v.f, { src: e2, alt: r2 ?? "", position: "absolute", inset: 0, w: "100%", h: "100%", objectFit: l2 ?? "cover" }) : i2 ? (0, t.jsx)(f.f, { icon: i2, size: "lg", color: "var(--chakra-colors-gray-500)" }) : null }), r2 && (0, t.jsxs)(y.f, { spacing: 1.5, justify: "start", w: "100%", mt: 1.5, ps: 0.5, children: [s2 && (0, t.jsx)(b.f, { w: 2.5, h: "auto", color: "blue.600", flexShrink: 0 }), (0, t.jsx)(n.f, { fontSize: "xs", fontWeight: "medium", color: s2 ? "blue.600" : "gray.700", noOfLines: 1, textAlign: "start", children: r2 })] })] });
  var q = e.i(97317);
  let V = m.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`, H = ({ settings: e2, providerFilter: i2, modelFilter: a2, imageArtStyleColumns: o2, context: n2, hideProvider: l2 = false, deckStyledMode: c2, onMediaLibraryReferenceClick: u2, isDisabled: m2 }) => {
    let g2 = e2.provider.value, f2 = U.n[g2]?.isAiGenerated, h2 = P.S[g2] || P.S.aiGenerated, x2 = a2 ?? U.n[g2]?.modelPickerFilter;
    return c2 ? (0, t.jsx)(W, { settings: e2, modelFilter: x2, isAiImages: !!f2, providerFilter: i2, selectedStyleKey: c2.selectedStyleKey, setSelectedStyleKey: c2.onStyleKeyChange, availableStyleKeys: c2.availableStyleKeys, setAvailableStyleKeys: c2.onAvailableStyleKeysChange, imageArtStyleColumns: o2, context: n2, isDisabled: m2 }) : (0, t.jsxs)(d.f, { spacing: 4, align: "stretch", children: [!l2 && (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "qA0pmh" }) }), (0, t.jsx)(U.k, { providerKey: g2, provider: h2, setProvider: e2.provider.onChange, providerFilter: i2, hasAccentImages: e2.hasAccentImages, isDisabled: m2 })] }), e2.license && "web" === g2 && (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "6TSHCF" }) }), (0, t.jsx)(q.T, { value: e2.license.value, onChange: e2.license.onChange, isDisabled: m2 })] }), f2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(X, { settings: e2, modelFilter: x2, context: n2, isDisabled: m2 }), (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(p.O, { id: "hAcO3j" }) }), (0, t.jsx)(L.f, { preset: e2.artStyle.preset, onPresetChange: e2.artStyle.onPresetChange, prompt: e2.artStyle.prompt, onArtStylePromptChange: e2.artStyle.onPromptChange, columns: o2, styleReferences: e2.artStyle.styleReferences, onMediaLibraryReferenceClick: u2, isDisabled: m2 })] }), e2.keywords && (0, t.jsx)(B, { settings: { ...e2, keywords: e2.keywords }, isDisabled: m2 })] })] });
  }, X = ({ settings: e2, modelFilter: i2, context: a2, isDisabled: o2 }) => {
    let n2 = (0, x.useId)();
    return (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", id: n2, children: (0, t.jsx)(p.O, { id: "GVuOrw" }) }), (0, t.jsx)(K.f, { value: e2.model.value, setValue: e2.model.onChange, autoselect: e2.model.autoselect, hasStyleReferences: "custom" === e2.artStyle.preset && !!e2.artStyle.styleReferences?.entries.length, labelId: n2, modelFilter: i2, context: a2, isDisabled: o2 })] });
  }, B = ({ settings: e2, isDisabled: i2 }) => {
    let o2 = (0, u.W)("gray.600", "gray.400"), { value: d2, onChange: m2 } = e2.keywords, g2 = (e2.keywords.suggestions ?? []).filter((e3) => !d2.includes(e3)).slice(0, 4);
    return (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", mb: 0, children: (0, t.jsx)(p.O, { id: "3BIxra" }) }), (0, t.jsxs)(a.f, { direction: "column", gap: 1.5, children: [(0, t.jsx)(n.f, { fontSize: "sm", color: o2, children: (0, t.jsx)(p.O, { id: "U6_XPk" }) }), (0, t.jsx)(l.f, { onChange: (e3) => m2(e3.target.value), value: d2, placeholder: h.X._({ id: "LLAa_9" }), resize: "none", fontSize: "sm", rows: 1, isDisabled: i2 }), (0, t.jsx)(c.b, { mt: 1, children: g2.map((e3) => (0, t.jsx)(Q, { keyword: e3, onClick: () => {
      m2(d2 ? `${d2}, ${e3}` : e3);
    }, isDisabled: i2 }, e3)) })] })] });
  }, Q = (0, x.memo)(({ keyword: e2, onClick: r2, isDisabled: s2 }) => {
    let a2 = (0, u.W)("gray.600", "gray.500");
    return (0, t.jsx)(o.E, { cursor: s2 ? "not-allowed" : "pointer", colorScheme: "gray", boxShadow: "sm", borderRadius: 16, animation: `${V} .7s ease-in-out`, _hover: s2 ? void 0 : { color: "white", bg: a2 }, onClick: s2 ? void 0 : r2, opacity: s2 ? 0.6 : 1, children: (0, t.jsxs)(i.f, { align: "center", gap: 1, children: [(0, t.jsx)(f.f, { icon: g.XZ, size: "xs" }), e2] }) });
  });
  Q.displayName = "ExtraKeywordsTag";
}]);
