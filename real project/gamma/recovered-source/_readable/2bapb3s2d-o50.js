;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "56b5205a-61cb-9e2d-cfd5-8a45d3ce3a9f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 119763, (e) => {
  "use strict";
  let i = (0, e.i(275561).f)({ d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z", displayName: "ArrowBackIcon" });
  e.s(["f", 0, i]);
}, 460719, 945023, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), a = e.i(571838), r = e.i(541075);
  e.i(828525);
  var l = e.i(896620), s = e.i(516480), o = e.i(854097);
  e.i(615835);
  var n = e.i(25747);
  let d = (e2, { badgeWorkspace: i2 } = {}) => {
    let { user: t2 } = (0, n.G)();
    return t2 ? (0, o.p)(e2, t2, { badgeWorkspace: i2 }) : null;
  };
  e.s(["f", 0, d], 945023);
  let c = ({ file: e2 }) => {
    let o2 = d(e2), { secondaryColor: n2 } = (0, s.b)();
    return o2 ? (0, i.jsx)(l.f, { label: o2.tooltip ?? o2.label, placement: "top", children: (0, i.jsxs)(t.f, { color: n2, fontSize: "xs", flexShrink: 0, cursor: "help", zIndex: 1, children: [(0, i.jsx)(r.f, { icon: o2.icon, fixedWidth: true }), (0, i.jsx)(a.F, { children: o2.a11yLabel ?? o2.label })] }) }) : null;
  };
  c.displayName = "VisibilityBadge", e.s(["f", 0, c], 460719);
}, 199141, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(802312);
  e.i(185340);
  var a = e.i(976154), r = e.i(727961), l = e.i(195305), s = e.i(609589);
  e.s(["f", 0, () => {
    let e2 = (() => {
      let [e3] = (0, r.Y1)();
      return (0, i.useCallback)(async ({ prompt: i2, templateDocId: r2, isRemixingFromTemplate: s2, templateType: o2 }) => {
        let n2 = await e3({ variables: { input: { workspaceId: (0, l.x)(), generationType: s2 ? a.ee.RemixTemplate : a.ee.Remix, ...o2 && { templateType: o2 }, input: { prompt: i2, settings: { ...(0, t.v)() }, templateDocId: r2 } } } });
        return n2.data?.createDocGeneration;
      }, [e3]);
    })(), [o, n] = (0, i.useState)(false);
    return { remixThis: (0, i.useCallback)(async ({ templateDocId: i2, isRemixingFromTemplate: t2, templateType: a2, forceFlushPendingEdits: r2 = false }) => {
      if (o) return null;
      n(true);
      try {
        return r2 && await (0, s.W)(i2).catch(() => {
        }), await e2({ prompt: "", templateDocId: i2, isRemixingFromTemplate: t2, templateType: a2 }) ?? null;
      } finally {
        n(false);
      }
    }, [e2, o]), isLoading: o };
  }], 199141);
}, 532812, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(776204), a = e.i(620020), r = e.i(358280), l = e.i(203828), s = e.i(191788);
  e.i(185340);
  var o = e.i(976154), n = e.i(341849);
  e.i(144786);
  var d = e.i(849187), c = e.i(105725), p = e.i(50635), u = e.i(989568);
  e.i(484484);
  var f = e.i(994757), g = e.i(979928);
  e.i(624994);
  var x = e.i(655650), h = e.i(378481);
  e.i(615835);
  var m = e.i(25747);
  let b = { example_deck_clone_toast: o.Wg.DuplicateInspiration, import_google_doc: o.Wg.ImportGoogleDoc, import_google_slides: o.Wg.ImportGoogleSlides, import_docx: o.Wg.ImportDocx, import_pptx: o.Wg.ImportPptx, import_webpage: o.Wg.ImportWebpage, import_pdf: o.Wg.ImportPdf, blank: o.Wg.Blank, template_browser: o.Wg.DuplicateTemplate, get_started_modal: o.Wg.Blank, template_modal_griditem: o.Wg.DuplicateTemplate, template_dashboard_griditem: o.Wg.DuplicateTemplate, template_modal_preview: o.Wg.DuplicateTemplate, template_modal_preview_create_theme: o.Wg.DuplicateTemplate, "slash-new": o.Wg.SlashNew, editor_toolbar_doc_menu_duplicate: o.Wg.DuplicateDoc, html_toolbar_menu_duplicate: o.Wg.DuplicateFile, dashboard_docs_view_duplicate: o.Wg.DuplicateDoc, dashboard_files_view_duplicate: o.Wg.DuplicateFile, ai_generated: o.Wg.AiGenerated, ai_generated_advanced: o.Wg.AiGenerated, sites_add_page: o.Wg.SitesAddPage, sites_copy_to_site: o.Wg.SitesCopyToSite, sites_duplicate_page: o.Wg.SitesDuplicatePage, editor_y_doc_too_large_duplicate: o.Wg.DuplicateDoc, file_add_page: o.Wg.SitesAddPage, snapshots_drawer_duplicate: o.Wg.DuplicateDoc, workspace_template: o.Wg.DuplicateDoc, standard_template: o.Wg.DuplicateDoc };
  e.s(["a", 0, b, "s", 0, () => {
    let { user: e2, currentWorkspace: o2 } = (0, m.G)(), v = (0, d.S)("defaultCanvasCards"), w = (0, c.$)() || v, [j, { data: _, loading: k }] = (0, t.f)(p.f), { push: y, replace: C } = (0, l.useRouter)(), D = (0, a.f)();
    return [(0, s.useCallback)((t2) => {
      if (!e2 || !e2.id) throw console.error("[createFileAndNavigate] No user found"), Error("No user found");
      let a2 = e2.settings?.needsEditorOnboarding, l2 = t2.source, s2 = t2?.folderId, d2 = t2?.historyFn === "replace" ? C : y;
      if (!o2?.id) return void console.error("[createFileAndNavigate] No currentWorkspace found");
      let c2 = t2.docSettings || g.$.deck_default.docSettings(), p2 = t2.format || "deck", m2 = t2?.document || (a2 ? (0, f.c)(e2, { settings: { ...c2 }, format: p2 }) : (0, f.j)(e2, { settings: { ...c2 }, format: p2 }, { canvasCards: w })), v2 = (0, h.x)(m2);
      return console.debug("[createFileAndNavigate] Creating file", { page: m2, encodedDocument: v2 }), j({ variables: { input: { workspaceId: o2.id, title: t2?.title || "", source: b[t2.source], initialPage: { initialContent: { ydoc: v2, schemaVersion: x.f, editors: [e2.id] } }, ...s2 ? { folderId: s2 } : {}, ...t2.themeId ? { themeId: t2.themeId } : {}, ...void 0 !== t2.enablePublishing ? { enablePublishing: t2.enablePublishing } : {} } } }).then(async ({ data: e3 }) => {
        let i2 = e3?.createFile;
        if (!i2) throw Error("No file created");
        await t2.onCreated?.(i2);
        let r2 = i2.pages?.[0];
        if (!r2?.id) throw Error("No page created in file");
        (0, u.y)({ doc_id: r2.id, source: l2, folder: s2 ?? null, format: p2 }), console.debug("[createFileAndNavigate] File and page created. Navigating to Editor", i2.id, r2.id), d2(`/docs/${r2.id}${a2 ? `?${n.f}=true` : ""}`);
      }).catch((e3) => {
        console.error("[createFileAndNavigate]", e3), D({ title: (0, i.jsx)(r.O, { id: "0jT1fA" }), description: e3.message, position: "top", status: "error", isClosable: true, duration: null });
      });
    }, [j, o2?.id, w, y, C, D, e2]), { data: _, loading: k }];
  }]);
}, 341849, (e) => {
  "use strict";
  e.s(["f", 0, "tour"]);
}, 566345, (e) => {
  "use strict";
  e.s(["f", 0, "gamma5OptIn"]);
}, 596128, 175425, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(746706), a = e.i(428683), r = e.i(969641), l = e.i(613616), s = e.i(344233), o = e.i(818315), n = e.i(918228), d = e.i(887527), c = e.i(892194), p = e.i(408122);
  let u = e.i(198311).f.create(o.f), f = { bg: "orange.400", color: "white", _hover: { bg: "orange.500", _disabled: { opacity: 1, bg: "orange.200", color: "orange.50" } }, _active: { bg: "orange.600" }, _disabled: { opacity: 1, bg: "orange.200", color: "orange.50" } }, g = ({ ctaVariant: e2, isWarning: t2, onClick: a2, children: l2 }) => "link" === e2 ? (0, i.jsx)(r.f, { variant: "link", size: "sm", onClick: a2, alignSelf: "flex-start", minH: { base: 10, md: "auto" }, children: l2 }) : (0, i.jsx)(r.f, { variant: "solid", size: "sm", onClick: a2, alignSelf: "flex-start", ...t2 ? f : {}, children: l2 });
  e.s(["f", 0, ({ title: e2, body: r2, ctaText: o2, onAction: f2, ctaVariant: x2 = "button", onDismiss: h2, variant: m2 = "default", showPeepers: b = false, customImage: v, progress: w }) => {
    let j = "warning" === m2, _ = "button" === x2, k = (0, c.W)(j ? "yellow.100" : void 0, j ? "yellow.900" : void 0), y = (0, c.W)(j ? void 0 : "linear(to-b, #f1ecfe, #fbfaff)", j ? void 0 : "linear(to-b, #2d2545, #1e1a2e)"), C = (0, c.W)("blackAlpha.200", "whiteAlpha.200"), D = (0, c.W)("blackAlpha.400", "whiteAlpha.400"), I = (0, c.W)("blue.950", "blue.50"), S = (0, c.W)("gray.900", "gray.200"), W = (0, c.W)("gray.300", "whiteAlpha.200"), P = (e3) => {
      e3.stopPropagation(), f2();
    }, T = (0, i.jsx)(s.f, { "aria-label": p.X._({ id: "yz7wBu" }), icon: (0, i.jsx)(t.f, { boxSize: 2 }), size: "xs", variant: "ghost", colorScheme: "alpha", isRound: true, onClick: (e3) => {
      e3.stopPropagation(), h2();
    } }), { aboveCard: E, ...F } = v ?? { aboveCard: false };
    return (0, i.jsxs)(a.f, { position: "relative", children: [(v || b) && (0, i.jsx)(u, { src: "https://static.gamma.app/images/mr-peepers-681d3fc7.webp", animate: { top: ["0px", "-32px"] }, transition: { delay: 0.5, duration: 0.7, ease: "easeOut" }, alt: "Mr. Peepers", zIndex: E ? 3 : 1, w: 14, insetEnd: 3, position: "absolute", ...F }), (0, i.jsxs)(a.f, { onClick: _ ? P : void 0, cursor: _ ? "pointer" : void 0, bg: k, bgGradient: y, borderWidth: "1px", borderStyle: "solid", borderColor: C, borderRadius: "md", overflow: "hidden", p: 6, pt: e2 ? 6 : 9, position: "relative", zIndex: 2, transition: "border-color 0.2s, box-shadow 0.2s", _hover: _ ? { borderColor: D, boxShadow: "0px 16px 5px 0px rgba(0,0,0,0), 0px 10px 4px 0px rgba(0,0,0,0.01), 0px 6px 4px 0px rgba(0,0,0,0.05), 0px 3px 3px 0px rgba(0,0,0,0.09), 0px 1px 1px 0px rgba(0,0,0,0.1)" } : void 0, children: [!e2 && (0, i.jsx)(a.f, { position: "absolute", top: 2, insetEnd: 2, children: T }), (0, i.jsxs)(n.f, { spacing: 1.5, children: [e2 && (0, i.jsxs)(l.f, { gap: 1.5, align: "center", children: [(0, i.jsx)(d.f, { flex: 1, fontSize: "lg", fontWeight: 600, lineHeight: "25px", color: I, children: e2 }), T] }), (0, i.jsxs)(n.f, { spacing: 3, children: [(0, i.jsx)(d.f, { fontSize: "sm", fontWeight: 500, lineHeight: "21px", color: S, children: r2 }), null != w && (0, i.jsx)(a.f, { w: "full", h: 2, bg: W, borderRadius: "base", overflow: "hidden", children: (0, i.jsx)(a.f, { h: "full", w: `${100 * Math.min(Math.max(w, 0), 1)}%`, bg: j ? "orange.400" : "blue.400", borderRadius: "base" }) }), (0, i.jsx)(g, { ctaVariant: x2, isWarning: j, onClick: P, children: o2 })] })] })] })] });
  }], 596128);
  var x = e.i(191788);
  e.i(185340);
  var h = e.i(727961), m = e.i(195305);
  e.s(["f", 0, function() {
    let e2 = (0, m.x)(), { data: i2, loading: t2, error: a2, refetch: r2 } = (0, h.Ka)({ variables: { workspaceId: e2 }, skip: !e2, fetchPolicy: "cache-and-network" }), [l2] = (0, h.fA)();
    return { sessions: i2?.designSessions ?? [], loading: t2, error: a2 ?? null, refetch: r2, archiveSession: (0, x.useCallback)(async (e3) => {
      try {
        await l2({ variables: { id: e3 }, refetchQueries: ["GetUserSavedMedia", "GetWorkspaceSavedMedia", "GetWorkspaceMediaLibrary"], update: (i3) => {
          i3.modify({ fields: { designSessions: (i4 = [], { readField: t3 }) => i4.filter((i5) => t3("id", i5) !== e3) } });
        } });
      } catch (e4) {
        console.error("[useDesignSessions] Failed to archive session:", e4);
      }
    }, [l2]) };
  }], 175425);
}, 174868, 686193, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788), a = e.i(96889), r = e.i(775493), l = e.i(588183), s = e.i(751827);
  e.i(828525);
  var o = e.i(876533), n = e.i(596739);
  let d = ({ isOpen: e2, onClose: t2, templateFile: a2, showDuplicateTemplateButton: d2 = true, showClassicLabel: c2 = false, templateType: p = "workspace_template", brandId: u }) => (0, i.jsx)(o.f, { isDark: false, children: (0, i.jsxs)(r.n, { isOpen: e2, onClose: t2, size: "4xl", children: [(0, i.jsx)(s.f, {}), (0, i.jsx)(l.f, { overflow: "hidden", children: (0, i.jsx)(n.f, { templateFile: a2, showViewTemplateButton: "workspace_template" === p, showDuplicateTemplateButton: d2, showClassicLabel: c2, templateType: p, brandId: u }) })] }) });
  e.s(["f", 0, d], 686193);
  var c = e.i(389976);
  e.s(["f", 0, (e2) => {
    let [r2, l2] = (0, t.useState)(null), s2 = (0, a.o)()?.isInModal ?? false;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(c.k, { ...e2, onSelectTemplate: l2 }), r2 && (0, i.jsx)(d, { isOpen: true, onClose: () => l2(null), templateFile: { id: r2.fileId, title: r2.title, mainPageId: r2.docId }, showDuplicateTemplateButton: !s2, templateType: "standard_template" })] });
  }], 174868);
}, 596739, 626874, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(119763), a = e.i(29215), r = e.i(428683), l = e.i(969641), s = e.i(335799), o = e.i(402818), n = e.i(613616), d = e.i(676828), c = e.i(555145), p = e.i(344233), u = e.i(382167), f = e.i(704077), g = e.i(112010), x = e.i(75495), h = e.i(575329), m = e.i(524473), b = e.i(541075);
  e.i(828525);
  var v = e.i(896620), w = e.i(358280), j = e.i(408122), _ = e.i(203828), k = e.i(191788), y = e.i(864216), C = e.i(248385), D = e.i(147349);
  let I = ({ spinnerProps: e2 }) => (0, i.jsx)(n.f, { justifyContent: "center", alignItems: "center", w: "100%", h: "100%", position: "absolute", zIndex: 1e3, bg: "whiteAlpha.800", children: (0, i.jsx)(D.f, { ...e2 }) });
  e.s(["f", 0, I], 626874);
  var S = e.i(706225), W = e.i(96889), P = e.i(199141), T = e.i(727961), E = e.i(565651), F = e.i(19408), A = e.i(103104), O = e.i(180939), z = e.i(377364), N = e.i(542474), R = e.i(415348), $ = e.i(326155), G = e.i(300975), U = e.i(350040), L = e.i(576826), M = e.i(716597);
  e.i(615835);
  var H = e.i(25747), B = e.i(256266), X = e.i(576897);
  let K = { base: "calc(85vh - 130px)", md: "calc(85vh - 100px)" };
  e.s(["f", 0, ({ templateFile: e2, onBackClick: D2, showViewTemplateButton: Q = true, showDuplicateTemplateButton: V = true, useStartFromCopyCta: q = false, showClassicLabel: J = false, templateType: Z = "workspace_template", brandId: Y }) => {
    let { remixThis: ee, isLoading: ei } = (0, P.f)(), et = (0, S.f)(), ea = (0, _.useRouter)(), er = (0, W.o)(), el = (0, M.j)(), { currentWorkspace: es } = (0, H.G)(), eo = (0, O.u)(), { markTemplateAsUsed: en } = (0, $.f)(), { markTemplateAsUsed: ed } = (0, N.f)(), [ec, ep] = (0, k.useState)(false), [eu, ef] = (0, k.useState)(false), eg = "workspace_template" === Z, ex = false === eo, eh = (0, k.useCallback)(() => {
      ef(true);
    }, []), em = e2.id, eb = e2.mainPageId, ev = e2.rawTitle ?? e2.title, { data: ew, loading: ej, error: e_ } = (0, T.ZO)({ variables: { id: eb }, skip: !eb }), { data: ek, loading: ey, error: eC } = (0, T.$3)({ variables: { id: em } }), eD = ek?.file?.workspace?.id, eI = (0, k.useCallback)(() => {
      eg ? eD && eD === es?.id && en(em) : eb && ed(eb);
    }, [eg, en, ed, em, eb, eD, es?.id]), eS = (0, k.useCallback)(async () => {
      ep(true);
      try {
        await el({ fileId: em, fileTitle: ev, source: Z }), eI();
      } catch (e3) {
        console.error(e3);
      } finally {
        ep(false);
      }
    }, [el, eI, em, ev, Z]), eW = ew?.doc?.currentSnapshot?.content?.default, eP = et.enabled && eg && !!(eW && (0, L.q)(eW)), { convert: eT, converting: eE, canConvert: eF } = (0, F.U)(em, "template_preview_button"), eA = false === eF, eO = true !== eF, ez = !!eT && eg && !!(eW && !(0, L.q)(eW));
    (0, F.R)(em, "template_preview_button", ez);
    let eN = (0, k.useCallback)(async () => {
      if (!eb) return;
      if (eP) {
        eI(), await et.startFromTemplate({ fileId: em, name: ev ?? null, thumbnailUrl: ek?.file?.previewUrl ?? null, brandId: Y });
        return;
      }
      let e3 = await ee({ templateDocId: eb, isRemixingFromTemplate: true, templateType: Z });
      e3 && (eI(), er ? er.goToScreen("remixPromptEditor", { generateId: e3.id, ref: "createFromTemplate" }) : await ea.push(`/remix/${e3.id}`));
    }, [eb, ee, eI, er, ea, Z, et, eP, em, ev, ek?.file?.previewUrl, Y]), eR = (0, k.useMemo)(() => eb ? (0, X.E)({ docId: eb, docTitle: ev }) : "", [eb, ev]), e$ = (0, B.r)(), eG = ey || ej || ei || ec;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(h.f, { children: (0, i.jsxs)(c.f, { spacing: 2, w: "100%", children: [!!D2 && (0, i.jsx)(p.f, { isDisabled: eG, "aria-label": j.X._({ id: "CKyk7Q" }), icon: (0, i.jsx)(t.f, {}), variant: "plain", size: "sm", onClick: D2 }), (0, i.jsxs)(c.f, { spacing: 2, flex: 1, minW: 0, children: [(0, i.jsx)(d.f, { size: "md", noOfLines: 2, minW: 0, wordBreak: "break-word", children: ev }), J && (0, i.jsx)(C.t, { convertSurface: "template_preview_label", flexShrink: 0, convertFile: eg ? { id: em, title: ev, previewUrl: ek?.file?.previewUrl, isTemplate: true } : void 0 })] }), Q && eR && (0, i.jsx)(l.f, { as: u.f, variant: "plain", size: "sm", href: eR, isExternal: true, flexShrink: "0", alignSelf: "flex-start", rightIcon: (0, i.jsx)(a.f, {}), iconSpacing: { base: 0, sm: 2 }, "aria-label": j.X._({ id: "vExtaN" }), children: (0, i.jsx)(r.f, { as: "span", display: { base: "none", sm: "inline" }, children: (0, i.jsx)(w.O, { id: "vExtaN" }) }) })] }) }), (0, i.jsx)(g.f, { zIndex: "modal", top: 4 }), (0, i.jsx)(o.f, {}), (0, i.jsxs)(G.f, { forceHeight: "100%", children: [eG && (0, i.jsx)(I, {}), (0, i.jsx)(f.f, { minH: K, h: K, maxH: K, alignContent: "flex-start", position: "relative", overflowX: "hidden", p: 0, children: eC || e_ ? (0, i.jsx)(n.f, { align: "center", justify: "center", h: "100%", children: (0, i.jsx)(y.f, { title: (0, i.jsx)(w.O, { id: "AK4HwH" }), message: (0, i.jsx)(w.O, { id: "PZCqeW" }) }) }) : (0, i.jsx)(n.f, { flex: 1, css: { containerType: "inline-size", "--editor-width": "100cqw", "--editor-font-size": "0.5rem", contain: "paint" }, children: eW && (0, i.jsx)(U.f, { initialContent: eW, animationsEnabled: false, isInsideDrawer: true, theme: ek?.file?.theme }) }) })] }), (0, i.jsx)(o.f, {}), (0, i.jsxs)(x.f, { justifyContent: eg || e$ ? "flex-end" : "space-between", children: [!eg && !e$ && (0, i.jsx)(v.f, { label: j.X._({ id: "hdy0m6" }), isDisabled: !ex, placement: "top", shouldWrapChildren: true, children: (0, i.jsx)(l.f, { variant: "plain", onClick: eh, isDisabled: eG || !eb || ex, children: (0, i.jsx)(w.O, { id: "-0rAJS" }) }) }), (0, i.jsx)(s.f, { w: e$ ? "full" : void 0, children: q ? (0, i.jsx)(l.f, { variant: "solid", onClick: eS, isDisabled: eG, isLoading: ec, w: e$ ? "full" : void 0, children: (0, i.jsx)(w.O, { id: "fjEwG9" }) }) : (0, i.jsxs)(i.Fragment, { children: [V && !e$ && (0, i.jsx)(l.f, { variant: "outline", onClick: eS, isDisabled: eG, children: (0, i.jsx)(w.O, { id: "rFL-yb" }) }), ez && (0, i.jsx)(z.f, { fileId: em, labelFor: "template", source: "classicLabel", needsEdit: eA, triggerProps: { w: e$ ? "full" : void 0 }, children: (0, i.jsx)(v.f, { label: j.X._({ id: "GvtGjH", values: { GAMMA_PROPER_NOUN: A.Wk, GAMMA_5_PROPER_NOUN: A.xa } }), isDisabled: eA, children: (0, i.jsx)(E.x, { variant: "outline", onClick: eO ? void 0 : eT ?? void 0, isDisabled: eO || eG && !eE, isLoading: eE, w: e$ ? "full" : void 0 }) }) }), (0, i.jsx)(l.f, { variant: "solid", onClick: eN, isDisabled: eG || !eb, isLoading: ei, leftIcon: (0, i.jsx)(b.f, { icon: m.XZ }), w: e$ ? "full" : void 0, children: (0, i.jsx)(w.O, { id: "bjGeoV" }) })] }) })] }), eu && (0, i.jsx)(R.N, { isOpen: eu, onClose: () => ef(false), docPreview: { docId: eb ?? "", title: ev, previewUrl: ek?.file?.previewUrl ?? void 0, fileId: em } })] });
  }], 596739);
}, 834663, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(514791), a = e.i(428683), r = e.i(969641), l = e.i(613616), s = e.i(555145), o = e.i(918228), n = e.i(887527), d = e.i(408122), c = e.i(41158), p = e.i(203828), u = e.i(516480), f = e.i(460719), g = e.i(818185), x = e.i(248385), h = e.i(372966), m = e.i(48142), b = e.i(743241), v = e.i(256266);
  let w = 16 / 9, j = ({ title: e2 }) => (0, i.jsx)(n.f, { fontSize: "sm", noOfLines: 2, minW: 0, children: (0, i.jsx)(b.f, { text: e2 }) }), _ = ({ action: e2, isPrimary: t2 }) => {
    let { label: a2, onClick: l2, href: s2 } = e2, o2 = t2 ? "solid" : "plain", n2 = t2 ? { base: "sm", lg: "md" } : { base: "xs", lg: "sm" };
    return void 0 !== s2 ? (0, i.jsx)(r.f, { w: "fit-content", as: c.default, href: s2, variant: o2, size: n2, children: a2 }) : (0, i.jsx)(r.f, { w: "fit-content", onClick: l2, variant: o2, size: n2, children: a2 });
  };
  e.s(["f", 0, ({ template: e2, primaryAction: r2, secondaryActions: c2 = [], showActionsOnHover: k = false, showClassicLabel: y = false, renderMenu: C }) => {
    let D = e2.previewUrl, { borderColor: I } = (0, u.b)(), S = (0, v.r)(), W = r2 ? [r2, ...c2] : c2, P = k && !S && W.length > 0, T = (0, p.useRouter)(), E = e2.rawTitle ?? e2.title, F = E ? d.X._({ id: "QrrIKm", values: { templateTitle: E } }) : d.X._({ id: "xHeMqh" }), A = () => {
      if (!r2) return;
      let { onClick: e3, href: i2 } = r2;
      e3 ? e3() : void 0 !== i2 && T.push(i2);
    }, O = r2 ? { role: "button", tabIndex: 0, "aria-label": F, cursor: "pointer", _focus: { boxShadow: "outline" }, onClick: A, onKeyDown: (e3) => {
      e3.target === e3.currentTarget && ("Enter" === e3.key || " " === e3.key) && (e3.preventDefault(), A());
    } } : {};
    return (0, i.jsxs)(o.f, { spacing: 3, p: 2, m: -2, justify: "flex-start", position: "relative", role: "group", sx: { em: { bg: "var(--chakra-colors-trueblue-100)", fontStyle: "normal", borderRadius: "base", display: "inline-block", padding: "0px 2px", margin: "0px -2px" } }, children: [(0, i.jsxs)(a.f, { w: "100%", position: "relative", borderRadius: "md", sx: { "&:has([data-classic-label]:hover, [data-classic-label]:focus-visible) [data-template-actions]": { opacity: 0, visibility: "hidden" } }, children: [P && (0, i.jsx)(l.f, { "data-template-actions": "", h: "100%", w: "100%", bg: "blackAlpha.500", opacity: 0, position: "absolute", zIndex: 2, alignItems: "center", justifyContent: "center", paddingBottom: y ? 6 : void 0, pointerEvents: "none", _groupHover: { opacity: 1 }, _groupFocusWithin: { opacity: 1 }, transition: "opacity .2s ease", borderRadius: "md", children: (0, i.jsx)(o.f, { pointerEvents: "auto", spacing: { base: 1, lg: 2 }, alignItems: "center", children: W.map((e3, t2) => (0, i.jsx)(_, { action: e3, isPrimary: e3 === r2 }, t2)) }) }), (0, i.jsx)(t.f, { ratio: 16 / 9, overflow: "hidden", boxShadow: "sm", border: "1px solid", borderColor: I, _groupHover: { boxShadow: "md" }, borderRadius: "md", transition: "box-shadow .2s ease", ...O, children: (0, i.jsx)(g.$, { src: D || h.f.src, fallbackSrc: h.f.src, alt: E || d.X._({ id: "8k_nHg" }), tileAspectRatio: w, pagePeek: (0, m.T)(e2.cardDimensions) }) }), y && (0, i.jsx)(x.t, { "data-classic-label": "", position: "absolute", bottom: 2, insetEnd: 2, zIndex: 1, convertSurface: "workspace_template_card", convertFile: { ...e2, title: e2.rawTitle ?? e2.title, isTemplate: true } })] }), (0, i.jsxs)(o.f, { spacing: 0.5, children: [(0, i.jsxs)(s.f, { justifyContent: "space-between", alignItems: "flex-start", children: [(0, i.jsx)(j, { title: e2.title || "" }), (0, i.jsxs)(s.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(f.f, { file: e2 }), C?.()] })] }), e2?.text && (0, i.jsx)(n.f, { fontSize: "xs", noOfLines: 2, whiteSpace: "normal", wordBreak: "break-word", children: (0, i.jsx)(b.f, { text: e2.text }) })] })] });
  }]);
}, 716597, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), a = e.i(620020), r = e.i(358280), l = e.i(203828), s = e.i(191788);
  e.i(185340);
  var o = e.i(976154), n = e.i(727961), d = e.i(604486), c = e.i(341849), p = e.i(126406), u = e.i(103104);
  e.i(734710);
  var f = e.i(78387), g = e.i(468738), x = e.i(989568);
  e.i(615835);
  var h = e.i(25747);
  e.i(624994);
  var m = e.i(655650), b = e.i(378481);
  e.s(["j", 0, () => {
    let [e2] = (0, n.iM)(), { push: o2 } = (0, l.useRouter)(), c2 = (0, a.f)(), { user: m2, currentWorkspace: b2 } = (0, h.G)(), v = (0, g.T)();
    return (0, s.useCallback)(async ({ fileId: a2, fileTitle: l2, source: s2, onSuccess: n2, newWindow: g2, sourceWorkspaceId: h2, isViewer: w, contentType: j, folderId: _, navigateToCopy: k = true, targetWorkspaceId: y, targetWorkspaceName: C }) => {
      if (!a2) return Promise.reject(Error("Cannot duplicate without a fileId"));
      let D = c2({ id: `duplicate-file-toast-${a2}`, isClosable: false, position: "top", status: "loading", colorScheme: "gray", duration: null, title: (0, i.jsx)(r.O, { id: "OvEjsP" }) });
      if (!m2 || !b2?.id) return console.error(`[DuplicateFile.${s2}] Cannot duplicate without a user or workspace`, { user: m2 }), Promise.reject(Error("Cannot duplicate without a user or workspace"));
      let I = y ?? b2.id, S = I !== b2.id, W = S ? void 0 : _;
      return e2({ variables: { duplicateFileInput: { fileId: a2, workspaceId: I, ...W ? { folderId: W } : {} } }, update: (e3, i2) => {
        let t2 = i2.data?.duplicateFile;
        t2?.id && !S && (0, d.z)(e3, a2, t2.id);
      } }).then((e3) => {
        if (!e3?.data?.duplicateFile) throw Error("No data received");
        if (!e3?.data?.duplicateFile.mainPageId) throw Error("No main page id received for duplicated file");
        let d2 = e3.data.duplicateFile.id, u2 = e3.data.duplicateFile.mainPageId, m3 = null != h2 ? h2 !== I : void 0;
        v?.track(f.o.FILE_DUPLICATED, { file_id: a2, title: l2, source: s2, is_viewer: w, is_cross_workspace: m3, source_workspace_id: h2, target_workspace_id: I }), u2 && (0, x.y)({ doc_id: u2, source: s2, source_doc_id: a2 }), console.debug(`[DuplicateFile.${s2}] File duplicated. New file id (${d2}), main page (${u2}). Navigating to Editor`);
        let b3 = (0, p.Y)({ docId: u2, docTitle: e3.data.duplicateFile.title ?? l2, contentType: j });
        !k && y ? c2.update(D, { status: "success", title: C ? (0, i.jsx)(r.O, { id: "Aj3phw", values: { targetWorkspaceName: C } }) : (0, i.jsx)(r.O, { id: "m2ubCL" }), description: (0, i.jsx)(t.f, { variant: "link", size: "sm", as: "a", href: `/auth/workspace-redirect?${new URLSearchParams({ workspaceId: I, redirectTo: b3 }).toString()}`, onClick: () => c2.close(D), children: (0, i.jsx)(r.O, { id: "5zzsFa" }) }), duration: 8e3, isClosable: true }) : c2.update(D, { status: "success", description: (0, i.jsx)(r.O, { id: "zzDlyQ" }), duration: 5e3, isClosable: true }), k && (g2 ? window.open(b3, "_blank") : o2(b3)), n2 && d2 && u2 && n2(d2, u2);
      }).catch((e3) => {
        console.error(`[DuplicateFile.${s2}] Error duplicating file:`, e3.message), c2.update(D, { title: (0, i.jsx)(r.O, { id: "Js-nDM", values: { GAMMA_ARTIFACT_PROPER_NOUN: u.rS } }), description: e3.message, status: "error", duration: null, isClosable: true });
      });
    }, [b2?.id, m2, c2, e2, v, o2]);
  }, "S", 0, () => {
    let [e2] = (0, n.Ww)({ refetchQueries: ["GetDoc"] }), { push: t2 } = (0, l.useRouter)(), d2 = (0, a.f)(), { user: p2, currentWorkspace: u2 } = (0, h.G)(), v = (0, g.T)();
    return (0, s.useCallback)(async ({ pageId: a2, fileId: l2, initialContent: s2, source: n2, onSuccess: g2, newWindow: h2 }) => {
      let w = n2 ?? o.Wg.SitesDuplicatePage, j = p2?.settings?.needsEditorOnboarding;
      if (!a2) return Promise.reject(Error("Cannot duplicate without a pageId"));
      let _ = d2({ id: `duplicate-toast-${a2}`, isClosable: false, position: "top", status: "loading", colorScheme: "gray", duration: null, title: (0, i.jsx)(r.O, { id: "OvEjsP" }) });
      return p2 && u2?.id ? e2({ variables: { duplicatePageInput: { pageId: a2, fileId: l2, initialContent: s2 ? { ydoc: (0, b.x)(s2), schemaVersion: m.f, editors: [p2?.id] } : void 0 } } }).then((e3) => {
        if (!e3?.data?.duplicatePage) throw Error("No data received");
        v?.track(f.o.PAGE_DUPLICATED, { doc_id: a2, title: e3.data.duplicatePage.title, source: w });
        let l3 = e3.data.duplicatePage.id;
        (0, x.y)({ doc_id: l3, source: w, source_doc_id: a2 }), console.debug(`[Duplicate.${w}] Doc duplicated New doc id (${l3}). Navigating to Editor`), d2.update(_, { status: "success", description: (0, i.jsx)(r.O, { id: "zzDlyQ" }), duration: 5e3, isClosable: true });
        let s3 = j ? `/docs/${l3}?${c.f}=true` : `/docs/${l3}`;
        h2 ? window.open(s3, "_blank") : t2(s3), g2 && l3 && g2(l3);
      }).catch((e3) => {
        console.error(`[Duplicate.${w}] Error duplicating doc:`, e3.message), d2.update(_, { title: (0, i.jsx)(r.O, { id: "ADJtFi" }), description: e3.message, status: "error", duration: null, isClosable: true });
      }) : (console.error(`[Duplicate.${w}] Cannot duplicate without a user or workspace`, { user: p2 }), Promise.reject(Error("Cannot duplicate without a user or workspace")));
    }, [u2?.id, p2, d2, e2, v, t2]);
  }]);
}]);
