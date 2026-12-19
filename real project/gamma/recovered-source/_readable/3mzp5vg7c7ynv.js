;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a7fa3c65-c94b-7510-a31b-9a2f80ea538d");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 931025, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(555145), r = e.i(222625), a = e.i(918228), n = e.i(887527), l = e.i(892194), o = e.i(524473), d = e.i(575084), c = e.i(541075), x = e.i(358280), f = e.i(191788), p = e.i(607663), h = e.i(418755), g = e.i(233385), m = e.i(618867), u = e.i(720668);
  let j = (0, f.memo)(() => {
    let [e2] = (0, g.i)("editorMode"), s2 = (0, h.g)(m.J), a2 = (0, p.f)(() => (0, u.d)(s2), [s2]), n2 = a2.freeform.label(), l2 = a2.structured.label();
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(t.f, { fontSize: "sm", children: (0, i.jsx)(x.O, { id: "x4f8pZ" }) }), "freeform" === e2 ? (0, i.jsx)(b, { title: a2.freeform.label(), icon: a2.freeform.icon, children: "slide" === s2 ? (0, i.jsx)(x.O, { id: "hkkUNj", values: { freeformLabel: n2 } }) : (0, i.jsx)(x.O, { id: "cjss1J", values: { freeformLabel: n2 } }) }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(b, { title: a2.structured.label(), icon: a2.structured.icon, children: "slide" === s2 ? (0, i.jsx)(x.O, { id: "gXPTQE", values: { structuredLabel: l2 } }) : (0, i.jsx)(x.O, { id: "lxlbIb", values: { structuredLabel: l2 } }) }), (0, i.jsx)(b, { title: "slide" === s2 ? (0, i.jsx)(x.O, { id: "Yh4VAd" }) : (0, i.jsx)(x.O, { id: "rDFOd9" }), icon: o.il, children: "slide" === s2 ? (0, i.jsx)(x.O, { id: "bGbfc7", components: { 0: (0, i.jsx)(r.f, {}) } }) : (0, i.jsx)(x.O, { id: "pXLEo3", components: { 0: (0, i.jsx)(r.f, {}) } }) }), (0, i.jsx)(b, { title: (0, i.jsx)(x.O, { id: "1Nr9Bi" }), icon: d.A_, children: (0, i.jsx)(x.O, { id: "5cPTto", components: { 0: (0, i.jsx)(r.f, {}) } }) })] })] });
  });
  j.displayName = "AIGeneratorTips";
  let b = ({ icon: e2, title: r2, children: o2 }) => {
    let d2 = (0, l.W)("gray.600", "gray.400"), x2 = (0, l.W)("gray.700", "gray.300"), f2 = (0, l.W)("whiteAlpha.700", "whiteAlpha.100");
    return (0, i.jsx)(t.f, { p: 4, borderRadius: "md", bg: f2, children: (0, i.jsxs)(a.f, { color: d2, spacing: "1", children: [(0, i.jsxs)(s.f, { spacing: "1", fontSize: "sm", children: [null !== e2 && (0, i.jsx)(c.f, { icon: e2 }), (0, i.jsx)(n.f, { fontWeight: "600", color: x2, children: r2 })] }), (0, i.jsx)(n.f, { fontSize: "sm", children: o2 })] }) });
  };
  b.displayName = "AIGeneratorTip", e.s(["y", 0, b, "x", 0, j]);
}, 368799, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(29215), s = e.i(428683), r = e.i(969641), a = e.i(116734), n = e.i(641099), l = e.i(96095), o = e.i(918228), d = e.i(892194), c = e.i(541075), x = e.i(358280), f = e.i(41158), p = e.i(191788), h = e.i(395067), g = e.i(706225), m = e.i(834472), u = e.i(61763), j = e.i(96889), b = e.i(987111), A = e.i(722401), v = e.i(199141);
  e.i(185340);
  var w = e.i(976154), y = e.i(727961), O = e.i(788416), S = e.i(500190), I = e.i(976403), C = e.i(389976), P = e.i(174868), k = e.i(912986), T = e.i(326155), W = e.i(469767), E = e.i(834663), _ = e.i(723546), D = e.i(256266);
  e.s(["f", 0, ({ initialSource: e2, onSourceChange: R } = {}) => {
    let G = (0, O.f)(), { remixThis: z } = (0, v.f)(), L = (0, g.f)(), [M] = (0, y.YI)(), { goToScreen: F, isInModal: U } = (0, j.w)(), { markTemplateAsUsed: H } = (0, T.f)(), B = (0, d.W)("white", "elevation.2"), V = { columns: I.q }, { isInitialLoading: N, isEmpty: X } = (0, k.f)({ archived: false }), Q = (0, p.useMemo)(() => [{ key: "workspace", label: (0, i.jsx)(x.O, { id: "rK-c0Q" }), icon: (0, i.jsx)(c.f, { icon: I.H, fixedWidth: true }) }, { key: "gamma", label: (0, i.jsx)(x.O, { id: "iTylMl" }), icon: (0, i.jsx)(c.f, { icon: I.w, fixedWidth: true }) }], []), K = (0, p.useCallback)((e3) => "#workspace-templates" === e3 ? Q[0] : "#gamma-templates" === e3 ? Q[1] : null, [Q]), [Y, q] = (0, p.useState)(null), J = (0, p.useCallback)((e3) => {
      if (q(e3), !e3) return;
      let i2 = "gamma" === e3.key ? "gamma" : "workspace";
      R?.(i2), U || (0, S.K)({ hash: `#${i2}-templates`, emitChange: false });
    }, [U, R]), Z = X ? Q[1] : Q[0], $ = (0, p.useRef)(false);
    (0, p.useEffect)(() => {
      N || $.current || ($.current = true, J((U ? Q.find((i2) => i2.key === e2) : K(window.location.hash)) ?? Z));
    }, [N, Z, K, J, U, e2, Q]);
    let ee = (0, p.useRef)(false), ei = (0, p.useCallback)(async (e3) => {
      if (!e3.mainPageId) return;
      if (L.enabled) {
        if (ee.current) return;
        ee.current = true;
        try {
          let { data: i3 } = await M({ variables: { id: e3.mainPageId } });
          if (i3?.doc?.canvasCards) {
            await L.startFromTemplate({ fileId: e3.id, name: e3.rawTitle ?? e3.title ?? null, thumbnailUrl: e3.previewUrl ?? null }), H(e3.id);
            return;
          }
        } finally {
          ee.current = false;
        }
      }
      let i2 = await z({ templateDocId: e3.mainPageId, isRemixingFromTemplate: true, templateType: w.dl.WorkspaceTemplate });
      i2 && (H(e3.id), F("remixPromptEditor", { generateId: i2.id, ref: "createFromTemplate" }));
    }, [L, M, z, H, F]), et = Y?.key ?? (X ? "gamma" : "workspace");
    return (0, i.jsx)(A.Q, { children: (0, i.jsxs)(m.y, { children: [(0, i.jsx)(b.f, { rightItem: (0, D.r)() ? void 0 : (0, i.jsx)(r.f, { as: f.default, href: "/#templates", target: "_blank", variant: "plain", rightIcon: (0, i.jsx)(t.f, {}), size: "sm", children: (0, i.jsx)(x.O, { id: "mrenWs" }) }) }), (0, i.jsx)(u.f, { title: (0, i.jsx)(x.O, { id: "hQDrYd" }), children: (0, i.jsx)(a.f, { maxW: "6xl", position: "relative", children: N ? (0, i.jsx)(s.f, { minH: I.J, children: (0, i.jsxs)(n.f, { columns: V?.columns ?? C.M, gap: { base: 3, md: 4, lg: 6 }, children: [(0, i.jsx)(l.f, { width: "100%", height: 36, borderRadius: "md" }), (0, i.jsx)(l.f, { width: "100%", height: 36, borderRadius: "md" }), (0, i.jsx)(l.f, { width: "100%", height: 36, borderRadius: "md" })] }) }) : (0, i.jsxs)(o.f, { spacing: 6, children: [Y && (0, i.jsx)(s.f, { display: "flex", justifyContent: "center", children: (0, i.jsx)(h.f, { selectedOption: Y, setSelectedOption: J, options: Q, dropdownButtonLeftIcon: Y.icon }) }), "gamma" === et ? (0, i.jsx)(P.f, { gridProps: V, source: "create_from_template" }) : (0, i.jsx)(_.f, { isArchived: false, showFooter: true, renderCard: (e3) => (0, i.jsx)(E.f, { template: e3, showClassicLabel: G && !e3.canvasCards, primaryAction: { label: (0, i.jsx)(x.O, { id: "QNtP5M" }), onClick: () => ei(e3) } }), gridProps: V, renderEmptyState: () => (0, i.jsx)(s.f, { bg: B, py: 12, px: 20, borderRadius: "md", children: (0, i.jsx)(W.f, { size: "md" }) }) })] }) }) })] }) });
  }]);
}, 760036, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(969641), r = e.i(116734), a = e.i(676828), n = e.i(382167), l = e.i(918228), o = e.i(887527), d = e.i(892194), c = e.i(654656), x = e.i(620020), f = e.i(575084), p = e.i(541075), h = e.i(358280), g = e.i(408122), m = e.i(191788), u = e.i(324886);
  e.i(185340);
  var j = e.i(976154), b = e.i(727961), A = e.i(400722), v = e.i(23917), w = e.i(389928);
  e.i(144786);
  var y = e.i(849187), O = e.i(507917), S = e.i(418755);
  e.i(734710);
  var I = e.i(78387), C = e.i(468738), P = e.i(484772), k = e.i(979928), T = e.i(195305), W = e.i(203828), E = e.i(233385), _ = e.i(51355), D = e.i(618867), R = e.i(287239), G = e.i(489762), z = e.i(762368), L = e.i(367792), M = e.i(834472), F = e.i(61763), U = e.i(96889), H = e.i(987111);
  let B = ({ children: e2, isLoading: t2 }) => {
    let { isInModal: s2 } = (0, U.w)();
    return (0, i.jsx)(z.u, { clientId: L.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID, children: (0, i.jsxs)(M.y, { children: [(0, i.jsx)(H.f, { isBackButtonLoading: s2 && t2 }), (0, i.jsx)(F.f, { title: (0, i.jsx)(h.O, { id: "eumYBf" }), subtitle: (0, i.jsx)(h.O, { id: "7aFH7x" }), icon: (0, i.jsx)(p.f, { icon: f.$Q }), iconBoxProps: { color: "purple.300" }, children: (0, i.jsx)(r.f, { maxW: "4xl", display: "flex", flexDirection: "column", alignItems: "center", children: e2 }) })] }) });
  };
  var V = e.i(555145), N = e.i(344233), X = e.i(864860), Q = e.i(524473);
  e.i(828525);
  var K = e.i(896620);
  let Y = ({ importedFile: e2, handleDelete: s2 }) => {
    let r2 = (0, d.W)("white", "elevation.2");
    return (0, i.jsx)(c.f, { spacing: 4, align: "stretch", w: "100%", children: (0, i.jsxs)(V.f, { justifyContent: "center", bg: r2, py: 3, px: 4, spacing: 4, borderRadius: "md", shadow: "sm", children: [(0, i.jsx)(t.f, { color: "green.500", fontSize: "lg", children: (0, i.jsx)(p.f, { icon: f.JT }) }), (0, i.jsx)(o.f, { noOfLines: 1, children: e2?.filename }), (0, i.jsx)(X.f, {}), (0, i.jsx)(K.f, { placement: "top", label: (0, i.jsx)(h.O, { id: "cILfnJ" }), children: (0, i.jsx)(N.f, { onClick: s2, variant: "ghost", colorScheme: "red", "aria-label": g.X._({ id: "cILfnJ" }), icon: (0, i.jsx)(p.f, { icon: Q.ff }) }) })] }) });
  };
  var q = e.i(500425), J = e.i(103104), Z = e.i(205602);
  let $ = (0, m.memo)(({ value: e2, onSelect: s2 }) => {
    let { isInModal: r2 } = (0, U.w)();
    return (0, i.jsxs)(l.f, { direction: "row", mb: 4, w: "100%", justifyContent: "center", children: [(0, i.jsx)(t.f, { flex: "1", children: (0, i.jsx)(Z.a, { label: (0, i.jsx)(h.O, { id: "hEgO4f" }), icon: q.zz, selectedIcon: f.zz, onClick: () => {
      s2("text");
    }, isSelected: "text" === e2, description: (0, i.jsx)(h.O, { id: "9GItSL", components: { 0: (0, i.jsx)("strong", {}) } }) }) }), !r2 && (0, i.jsx)(t.f, { flex: "1", children: (0, i.jsx)(Z.a, { label: (0, i.jsx)(h.O, { id: "Mm48EF" }), icon: q.GG, selectedIcon: f.GH, onClick: () => {
      s2("vision");
    }, description: (0, i.jsx)(h.O, { id: "gg5eh7", values: { GAMMA_PROPER_NOUN: J.Wk }, components: { 0: (0, i.jsx)("strong", {}) } }), isSelected: "vision" === e2, badge: "Beta" }) })] });
  });
  $.displayName = "PptImportTypeSelector";
  let ee = { GoogleDocs: j.ee.ImportGoogleDoc, GoogleSlides: j.ee.ImportGoogleSlides, PptxUpload: j.ee.UploadPpt, DocxUpload: j.ee.UploadWordFile, WebpageUrl: j.ee.ImportWebpage, PdfUpload: j.ee.ImportPdf }, ei = [j.ee.ImportPdf, j.ee.ImportWebpage, j.ee.ImportGoogleDoc, j.ee.ImportGoogleSlides, j.ee.UploadPpt, j.ee.UploadPptV2, j.ee.UploadWordFile], et = (0, m.memo)(() => {
    let e2 = (0, S.t)(), z2 = (0, C.T)(), L2 = (0, x.f)();
    (0, P.I)({ route: P.i.Import });
    let M2 = (0, d.W)("blackAlpha.800", "whiteAlpha.800"), F2 = (0, d.W)("blackAlpha.700", "whiteAlpha.700"), [H2, V2] = (0, m.useState)(false), { guessSettings: N2, isLoading: X2 } = (0, _.B)({ ref: "createImport" }), { goToScreen: Q2, isInModal: K2 } = (0, U.w)(), q2 = (0, T.x)(), { data: J2, loading: et2, fetchMore: es } = (0, b.k3)({ variables: { workspaceId: q2, first: G.g, generationTypes: ei } }), er = (0, y.S)("pptImportV2"), [ea, en] = (0, m.useState)("freeform"), el = (0, S.g)(D.t), eo = el?.source === "PptxUpload" || el?.source === "GoogleSlides", { format: ed, styleTemplate: ec } = (0, E.J)(), [ex, ef] = (0, m.useState)("text"), ep = (0, u.f)("import-go-prompt-editor"), eh = (0, m.useCallback)((i2) => {
      let { source: t2, src: s2 } = i2;
      e2((0, D.p)(i2)), "GoogleSlides" === t2 || "PptxUpload" === t2 ? en("structured") : en("freeform"), s2 && z2?.track(I.o.DOC_IMPORTED, { source: t2, src: s2, with_ai: true, latency: i2.latency });
    }, [e2, z2]), eg = (0, w.S)(void 0, "pptImportV2", I.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_PPT_IMPORT_V2), { continueToPptImport: em, isLoading: eu } = (() => {
      let e3 = (() => {
        let [e4] = (0, b.Y1)();
        return (0, m.useCallback)(async ({ settings: i3 }) => {
          let t3 = await e4({ variables: { input: { workspaceId: (0, T.x)(), generationType: j.ee.UploadPptV2, input: { prompt: i3.filename, format: j.AT.Deck, settings: i3 } } } });
          if (t3.errors) throw Error("Got the following graphql errors:\n\n" + t3.errors.map((e5) => e5.message).join("\n\n"));
          return t3.data?.createDocGeneration;
        }, [e4]);
      })(), { push: i2 } = (0, W.useRouter)(), [t2, s2] = (0, m.useState)(false), [r2, a2] = (0, m.useState)(null);
      return { continueToPptImport: (0, m.useCallback)(async (t3) => {
        if (s2(true), !t3.filename || !t3.fileUrl || !t3.slideHtml) throw Error("Unable to continue, no fileUrl from ImportedFile");
        let r3 = { htmlUrl: t3.htmlUrl, filename: t3.filename, fileUrl: t3.fileUrl, numSlides: t3.slideHtml.length };
        try {
          let t4 = await e3({ settings: r3 });
          if (!t4) throw Error("Unable to create doc generation");
          i2(`/create/import-ppt/${t4.id}`);
        } catch (e4) {
          a2(e4.message), s2(false);
        }
      }, [e3, i2]), isLoading: t2, error: r2 };
    })(), ej = X2 || H2 || eu, eb = (0, m.useCallback)(async () => {
      if (!el) return;
      V2(true);
      let e3 = ee[el.source];
      if (eo) {
        if ("text" === ex) {
          try {
            if (!el.slideHtml) throw Error("No slideHtml returned from getPptHtml");
            let i3 = (0, R.N)(el), { cardDimensions: t3, defaultContentWidth: s3 } = k.$.deck_traditional.docSettings();
            ep.current.start({ input: { generationType: e3, format: ed, contentLength: i3.length, filename: el.filename || "", webpageUrl: void 0 } }), await N2(e3, { format: ed, content: i3, settings: { textMode: "generate", editorMode: "structured", styleTemplate: "deck_traditional", cardDimensions: t3, cardWidth: s3 } }, ep.current);
          } catch (e4) {
            console.error(`[caught] getPptHtml error: ${e4}`), L2({ status: "error", title: g.X._({ id: "SlfejT" }), description: g.X._({ id: "lIW942" }), duration: 5e3, isClosable: true });
          } finally {
            V2(false);
          }
          return;
        }
        if (!eg()) return;
        eo && er && "vision" === ex && await em(el);
        return;
      }
      let i2 = (0, R.N)(el), t2 = "GoogleDocs" === el.source || "DocxUpload" === el.source || "PdfUpload" === el.source || "WebpageUrl" === el.source, s2 = { format: ed, content: i2 || "", settings: { textMode: t2 && "document" !== ed ? "condense" : t2 || "document" !== ed ? er && eo && "text" === ex ? "generate" : "preserve" : "generate", editorMode: ea, styleTemplate: ec } };
      ep.current.start({ input: { generationType: e3, format: ed, contentLength: i2.length, filename: el.filename || "", webpageUrl: el.src } }), await N2(e3, s2, ep.current);
    }, [ep, el, eo, ed, ec, er, ex, ea, N2, eg, L2, em]), eA = (0, m.useCallback)(() => {
      e2((0, D.p)(void 0));
    }, [e2]);
    return (0, i.jsxs)(B, { isLoading: K2 && ej, children: [!el && (0, i.jsxs)(l.f, { direction: "column", spacing: { base: 6, md: 8 }, align: "center", w: "100%", children: [(0, i.jsx)(O.f, { onImportComplete: eh }), (0, i.jsx)(t.f, { w: "100%", children: (0, i.jsx)(o.f, { textAlign: "center", color: M2, children: (0, i.jsx)(h.O, { id: "HmmZUO", components: { 0: (0, i.jsx)(n.f, { textDecoration: "underline", fontWeight: "600", href: "/create/paste?ref=import", onClick: (e3) => {
      e3.preventDefault(), Q2("createPaste", { ref: "createImport" });
    } }) } }) }) })] }), el && (0, i.jsxs)(c.f, { spacing: { base: 8, md: 10 }, maxW: "100%", w: "700px", alignSelf: "center", children: [(0, i.jsx)(Y, { importedFile: el, handleDelete: eA }), (0, i.jsxs)(c.f, { spacing: 4, w: "100%", children: [!eo && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(c.f, { spacing: 4, w: "100%", py: 2, children: [(0, i.jsx)(a.f, { textAlign: "center", fontWeight: "500", color: F2, px: 4, size: { base: "sm", md: "md" }, children: (0, i.jsx)(h.O, { id: "SjATqV" }) }), (0, i.jsx)(Z.D, {})] }), (0, i.jsx)(t.f, { width: "100%", children: (0, i.jsx)(s.f, { size: "lg", variant: "solid", rightIcon: (0, i.jsx)(p.f, { icon: f.t6 }), onClick: eb, isLoading: ej, loadingText: g.X._({ id: "qgUvjm" }), w: "100%", children: (0, i.jsx)(h.O, { id: "xGVfLh" }) }) })] }), eo && (0, i.jsxs)(i.Fragment, { children: [er && (0, i.jsxs)(c.f, { spacing: 4, w: "100%", py: 2, children: [(0, i.jsx)(a.f, { size: { base: "sm", md: "md" }, textAlign: "center", fontWeight: "500", color: F2, px: 4, children: (0, i.jsx)(h.O, { id: "ETAPks" }) }), (0, i.jsx)($, { value: ex, onSelect: ef })] }), "text" === ex && (0, i.jsxs)(c.f, { spacing: 4, w: "100%", py: 2, children: [(0, i.jsx)(a.f, { textAlign: "center", fontWeight: "500", color: F2, px: 4, size: { base: "sm", md: "md" }, children: (0, i.jsx)(h.O, { id: "SjATqV" }) }), (0, i.jsx)(Z.D, {})] }), (0, i.jsxs)(c.f, { spacing: 2, width: "100%", children: [(0, i.jsxs)(s.f, { size: "lg", variant: "solid", rightIcon: (0, i.jsx)(p.f, { icon: f.t6 }), onClick: eb, isLoading: ej, loadingText: g.X._({ id: "qgUvjm" }), w: "100%", children: [(0, i.jsx)(h.O, { id: "xGVfLh" }), "vision" === ex && (0, i.jsx)(v.i, { type: "pptImportV2" })] }), "vision" === ex && (0, i.jsx)(A.f, { modalId: "ai-credits-modal-generate-v2", variant: "ghost", justify: "flex-end", segmentEvent: I.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_V2, upsellLocation: "credits.generatev2", alignSelf: "center" })] })] })] })] }), (0, i.jsx)(r.f, { maxW: "2xl", pb: "10vw", mt: 16, children: (0, i.jsx)(G.N, { data: J2, fetchMore: es, loading: et2 }) })] });
  });
  et.displayName = "CreateImportPage", e.s(["f", 0, et], 760036);
}, 439048, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(116734), s = e.i(860686), r = e.i(857051), a = e.i(382167), n = e.i(918228), l = e.i(358280), o = e.i(203828), d = e.i(191788), c = e.i(865799), x = e.i(428683), f = e.i(969641), p = e.i(250203), h = e.i(613616), g = e.i(676828), m = e.i(818315), u = e.i(264333), j = e.i(892194), b = e.i(524473), A = e.i(575084), v = e.i(541075), w = e.i(41158), y = e.i(256266);
  let O = ({ children: e2, href: t2, onClick: s2, as: r2 = w.default, forceRow: a2 }) => t2 ? (0, i.jsx)(u.c, { as: x.f, role: "group", onClick: s2, h: "100%", children: (0, i.jsx)(u.X, { href: t2, as: r2, _focusVisible: { boxShadow: "none", outline: "0 none !important" }, _hover: { textDecoration: "none !important" }, children: e2 }) }) : (0, i.jsx)(x.f, { as: f.f, w: "100%", variant: "unstyled", display: "flex", alignItems: "stretch", justifyContent: "stretch", h: "100%", role: "group", onClick: s2, maxW: { base: "none", md: a2 ? "none" : "18em" }, tabIndex: 0, _focusVisible: { boxShadow: "none", outline: "0 none !important" }, children: e2 }), S = ({ badge: e2 }) => {
    let t2 = { fontSize: { base: "xxs", md: "xs" }, display: "inline-flex" };
    return "start-here" === e2 ? (0, i.jsxs)(c.f, { colorScheme: "blue", ...t2, w: "fit-content", children: [(0, i.jsx)(x.f, { me: 1, color: "yellow.500", children: (0, i.jsx)(v.f, { icon: A.A_ }) }), (0, i.jsx)(l.O, { id: "0yMlOx" })] }) : "new" === e2 ? (0, i.jsx)(c.f, { colorScheme: "green", ...t2, w: "fit-content", children: (0, i.jsx)(l.O, { id: "ktim26" }) }) : "recommended" === e2 ? (0, i.jsxs)(c.f, { colorScheme: "pink", ...t2, w: "fit-content", children: [(0, i.jsx)(x.f, { me: 1, children: (0, i.jsx)(v.f, { icon: A._b }) }), (0, i.jsx)(l.O, { id: "hXb7ZT" })] }) : (0, i.jsxs)(c.f, { colorScheme: "gray", ...t2, w: "fit-content", children: [(0, i.jsx)(x.f, { me: 1, children: (0, i.jsx)(v.f, { icon: b.FB }) }), (0, i.jsx)(l.O, { id: "L4VvTF" })] });
  }, I = ({ label: e2, description: t2, badge: s2, isBeta: r2, imageUrl: a2, href: o2, onClick: d2, as: f2, forceRow: u2, callout: b2 }) => {
    let A2 = (0, j.W)("gray.600", "white");
    return (0, i.jsx)(O, { href: o2, onClick: (e3) => {
      d2?.(e3);
    }, as: f2 || w.default, forceRow: u2, children: (0, i.jsxs)(p.f, { cursor: "pointer", direction: u2 ? "row" : { base: "row", md: "column" }, flex: "1", whiteSpace: "normal", textAlign: "start", gap: { base: 3, md: 4 }, borderRadius: "lg", border: "0 none", color: A2, p: { base: 4, md: 6 }, boxShadow: { base: "sm", md: "md" }, transitionDuration: "normal", transitionProperty: "common", _groupHover: (0, y.r)() ? {} : { boxShadow: "xl", transform: "scale(1.03)" }, position: "relative", _groupFocusWithin: { shadow: "outline" }, children: [(0, i.jsxs)(h.f, { flexShrink: 0, maxW: { base: "150px", md: u2 ? "150px" : "none" }, alignItems: "center", children: [a2 && (0, i.jsx)(m.f, { src: a2, w: "100%", objectFit: "cover", maxH: { base: "100px", md: u2 ? "100px" : "none" }, zIndex: 1 }), b2] }), (0, i.jsx)(n.f, { spacing: "1.5", maxW: "100%", minH: { base: "88px", md: "none" }, flex: "1.5", direction: { base: "row", md: "column" }, justifyContent: { base: "center", md: u2 ? "center" : "flex-start" }, children: (0, i.jsxs)(n.f, { justifyContent: "center", w: "100%", spacing: { base: 1, md: 2 }, children: [(0, i.jsx)(g.f, { size: { base: "sm", md: "md" }, children: e2 }), (0, i.jsx)(x.f, { fontSize: { base: "xs", sm: "sm", md: "sm" }, fontWeight: "500", lineHeight: "1.4", children: t2 }), s2 ? (0, i.jsx)(S, { badge: s2 }) : (0, i.jsx)(c.f, { visibility: "hidden", fontSize: { base: "xxs", md: "xs" }, children: "\xA0" }), r2 && (0, i.jsx)(c.f, { fontSize: { base: "xxs", md: "xs" }, colorScheme: "purple", w: "fit-content", children: (0, i.jsx)(l.O, { id: "YBt9YP" }) })] }) })] }) });
  };
  var C = e.i(834472);
  e.i(185340);
  var P = e.i(976154), k = e.i(727961);
  e.i(144786);
  var T = e.i(849187), W = e.i(275316), E = e.i(596128), _ = e.i(584710), D = e.i(812529), R = e.i(736386);
  let G = (0, d.memo)(function() {
    let { hasInitialized: e2 } = (0, W.Y)(), t2 = (0, T.S)("generatorCreditsLaunch"), { isProductLoading: s2, isSubscriptionLoading: r2 } = (0, R.l)(), a2 = !e2 || s2 || r2, { isVisible: n2, onDismiss: o2, onAction: d2 } = (0, D.f)({ guideKey: _.M.generator_credits_launch, location: _.j.main_ui_popup, isLoading: a2, isEligible: !a2 && t2 });
    return n2 ? (0, i.jsx)(x.f, { position: "fixed", bottom: 4, insetStart: 4, zIndex: "popover", maxW: "360px", children: (0, i.jsx)(E.f, { title: (0, i.jsx)(l.O, { id: "UZGubm" }), body: (0, i.jsx)(l.O, { id: "9dB-_l" }), ctaText: (0, i.jsx)(l.O, { id: "76gPWk" }), onAction: d2, onDismiss: o2 }) }) : null;
  });
  var z = e.i(175425), L = e.i(105725), M = e.i(608141), F = e.i(418755);
  e.i(734710);
  var U = e.i(78387), H = e.i(468738), B = e.i(484772);
  e.i(615835);
  var V = e.i(195305), N = e.i(188407), X = e.i(61763), Q = e.i(96889), K = e.i(987111), Y = e.i(887527), q = e.i(566345), J = e.i(103104);
  let Z = ({ gamma5Access: e2 }) => {
    let t2 = (0, H.T)(), s2 = (0, j.W)("blackAlpha.800", "whiteAlpha.800");
    return (0, i.jsx)(Y.f, { textAlign: "center", color: s2, children: (0, i.jsx)(l.O, { id: "DXzEHX", values: { AGENT_PROPER_NOUN: J.Hq, GAMMA_5_PROPER_NOUN: J.xa }, components: { 0: (0, i.jsx)(a.f, { as: w.default, href: "in" === e2 ? "/" : `/?${q.f}=true`, onClick: () => t2?.track(U.o.GAMMA5_CREATE_LINK_TRY, { gamma5Access: e2 }), textDecoration: "underline", fontWeight: "600" }) } }) });
  };
  e.i(832019);
  var $ = e.i(25747);
  let ee = { src: e.i(300786).default, width: 1e3, height: 622, blurWidth: 0, blurHeight: 0 }, ei = { src: e.i(306392).default, width: 225, height: 140, blurWidth: 0, blurHeight: 0 }, et = { src: e.i(88511).default, width: 225, height: 140, blurWidth: 0, blurHeight: 0 }, es = { src: e.i(838398).default, width: 226, height: 140, blurWidth: 0, blurHeight: 0 };
  var er = e.i(707065);
  let ea = { src: e.i(670196).default, width: 433, height: 539, blurWidth: 6, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAYAAADaxo44AAAAqklEQVR42kVNPQuCQBh+37s8PU+865RKJMjOhHAKpKaW1oJ+RHN77f2BoLn/1RJtQUvQGAg5aD7b8w1Qg3IvdofJljh+DoislpHwvjlGxfxlhdm1ogLAElP0RwdHZw9XTz6Eh+smLIgX7x05/jJpbtDhcTMPKJOdrbLSVukbebD8G8DDgg4Wd0vnJar0VK3U54gURbShvdmTSHOpfk3bIiwgypzR7q6AMv0DVCEVp8imaxAAAAAASUVORK5CYII=" }, en = { src: e.i(510932).default, width: 888, height: 726, blurWidth: 8, blurHeight: 7, blurDataURL: "data:image/webp;base64,UklGRloBAABXRUJQVlA4TE4BAAAvB4ABEM1VICICHghADgIAAIDftxp+WmBGIAMAAAAAAAAAAAAAAAAAAAAAAAAAgEAAABBAmGXTwy0AAIAHApDCAAAAcP7/fV3MBggAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMBgBI2axd7T0QgBQGAACA8/9qtX6w2QAAABsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICBlO6/fw8EBAcBAADg/K/BRGCIoCIw4QEEAoEaAAAABoDAAAACEAgAAIAEQEAQAABAAAgVShKKnAdzbOJXaHPfvD6LluH+kBB/stXl0UPs6BMQfDAbmbPAXE7iOnw+yDnj5foBkQqs3fo97vWZTAi6+Zlf5eMsL29kZf9oVFPV0zp88IIgyXc0sE9Y6ed6OU2Qksc+ZvrQjhcisCnl3VWFCmxsPfdzftiCpW6zUEdF14ZlvDRiNmo3" }, el = er.q`
  from { opacity: 0; }
  to { opacity: 1; }
`, eo = er.q`
  from {
    transform: translateY(calc(100% + 80px));
  }
  to {
    transform: translateY(0);
  }
`, ed = { reachingHand: { imageSrc: ea.src, imageWidth: { base: "120px", lg: "160px" }, containerProps: { top: { base: "-50px", lg: "-80px" }, right: { base: "10px", lg: "5px" } }, bubbleProps: { top: "-40px", right: "0", whiteSpace: "nowrap", fontSize: "sm" }, arrowSide: "bottom", arrowPositionProps: { bottom: "-8px", right: "15%", transform: "translateX(-50%)" } }, aviatorHat: { imageSrc: en.src, imageWidth: { base: "70px", lg: "94px" }, containerProps: { top: { base: "-30px", lg: "-40px" }, right: "30px" }, bubbleProps: { bottom: { base: "40px", lg: "50px" }, left: { base: "46px", lg: "63px" }, width: "250px", whiteSpace: "normal", fontSize: "xs" }, arrowSide: "left", arrowPositionProps: { bottom: "-7px", left: "5px" } }, aviatorHatCompact: { imageSrc: en.src, imageWidth: { base: "70px", lg: "94px" }, containerProps: { top: { base: "-30px", lg: "-40px" }, right: "30px" }, bubbleProps: { bottom: { base: "40px", lg: "50px" }, left: { base: "46px", lg: "63px" }, whiteSpace: "nowrap", fontSize: "xs" }, arrowSide: "left", arrowPositionProps: { bottom: "-7px", left: "5px" } } }, ec = ({ children: e2, variant: t2 }) => {
    let s2 = (0, j.W)("white", "elevation.3"), r2 = (0, j.W)("gray.800", "gray.100"), a2 = (0, j.W)("white", "var(--chakra-colors-elevation-3)"), { imageSrc: n2, imageWidth: l2, containerProps: o2, bubbleProps: d2, arrowSide: c2, arrowPositionProps: f2 } = ed[t2];
    return (0, i.jsxs)(x.f, { position: "absolute", zIndex: 0, pointerEvents: "none", ...o2, children: [(0, i.jsx)(x.f, { overflow: "hidden", paddingTop: "200px", marginTop: "-200px", children: (0, i.jsx)(x.f, { animation: `${eo} 0.5s ease-out 0.75s both`, children: (0, i.jsx)(m.f, { src: n2, w: l2, h: "auto" }) }) }), (0, i.jsx)(x.f, { position: "absolute", bg: s2, borderRadius: "xl", px: { base: 3, md: 4 }, py: { base: 2, md: 2.5 }, boxShadow: "md", zIndex: -1, opacity: 0, animation: `${el} 0.2s ease-out 1.25s forwards`, ...d2, _before: { content: '""', position: "absolute", ...f2, ...((e3, i2) => {
      switch (e3) {
        case "bottom":
          return { borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: `8px solid ${i2}` };
        case "right":
          return { borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: `8px solid ${i2}` };
        case "left":
          return { borderLeft: `8px solid ${i2}`, borderRight: "8px solid transparent", borderTop: "8px solid transparent", borderBottom: "8px solid transparent" };
      }
    })(c2, a2) }, children: (0, i.jsx)(Y.f, { color: r2, children: e2 }) })] });
  };
  var ex = e.i(618867), ef = e.i(489762);
  let ep = ["paste", "generate", "createFromTemplate", "import"], eh = Object.values(P.ee).filter((e2) => e2 !== P.ee.GenerateV3), eg = (0, d.memo)(() => {
    let e2 = (0, F.t)(), { goToScreen: c2, navEnabled: x2, isInModal: f2 } = (0, Q.w)(), p2 = (0, H.T)(), { query: g2 } = (0, o.useRouter)(), m2 = g2.channelId, u2 = (0, T.S)("gen3Entry"), j2 = (0, T.S)("gen3ByDefault"), b2 = (0, T.S)("gen3EscapeHatch"), A2 = (0, T.S)("gen3Mobile"), v2 = (0, y.r)(), w2 = (0, L.U)(), O2 = (0, M.f)(), S2 = (0, N.Z)({ base: false, md: true }), E2 = (0, V.x)(), Y2 = !f2 && (!v2 || A2), q2 = "out" !== w2 && j2 && !b2, { data: er2, loading: ea2, fetchMore: en2 } = (0, k.k3)({ variables: { workspaceId: E2, first: ef.g, generationTypes: Y2 ? void 0 : eh } }), { sessions: el2, loading: eo2 } = (0, z.f)(), ed2 = er2?.docGenerations.edges.length ?? 0, eg2 = ed2 > 0, em = er2?.docGenerations.edges[0]?.node.generationType, eu = ea2 || eo2, ej = !eu && eg2 && u2 && Y2 && !q2 && "out" !== w2 && !O2.isActive, eb = (({ generationsCount: e3, generationsLoading: t2, lastGenerationType: s2 }) => {
      let { hasInitialized: r2 } = (0, W.Y)(), a2 = W.h.get("importUrl"), { user: n2, isUserLoading: o2 } = (0, $.G)(), { product: c3 } = (0, R.l)(), x3 = (0, V.x)(), f3 = "team" === c3 || "business" === c3, { data: p3, loading: g3 } = (0, k.ys)({ variables: { workspaceId: x3, first: 1, archived: false }, skip: !x3 || !f3, fetchPolicy: "cache-first" }), m3 = (p3?.files?.edges?.length ?? 0) > 0, u3 = (({ needsEditorOnboarding: e4, lastGenerationType: i2, lastGenerationTypeLoading: t3, userLoading: s3, featureFlagsInitialized: r3 }) => (0, d.useMemo)(() => (({ needsEditorOnboarding: e5, lastGenerationType: i3, lastGenerationTypeLoading: t4, userLoading: s4, featureFlagsInitialized: r4 }) => {
        if (t4 || s4 || !r4) ;
        else if (e5 && !i3) return { flow: "generate", badge: "recommended" };
        else if (i3 === P.ee.Generate) return { flow: "generate", badge: "last-used" };
        else if (i3 === P.ee.PasteText) return { flow: "paste", badge: "last-used" };
        else if (i3 === P.ee.ImportGoogleDoc || i3 === P.ee.ImportGoogleSlides || i3 === P.ee.UploadWordFile || i3 === P.ee.UploadPpt || i3 === P.ee.UploadPptV2 || i3 === P.ee.ImportWebpage || i3 === P.ee.ImportPdf) return { flow: "import", badge: "last-used" };
      })({ needsEditorOnboarding: e4, lastGenerationType: i2, lastGenerationTypeLoading: t3, userLoading: s3, featureFlagsInitialized: r3 }), [e4, i2, t3, s3, r3]))({ needsEditorOnboarding: n2?.settings?.needsEditorOnboarding, lastGenerationType: s2, lastGenerationTypeLoading: t2, userLoading: o2, featureFlagsInitialized: r2 }), j3 = (({ generationsCount: e4, generationsLoading: t3, userLoading: s3, isTeamOrBusiness: r3, hasWorkspaceTemplates: a3, templateLoading: n3 }) => {
        let o3 = t3 || s3 || n3, c4 = !o3 && !(0, y.r)(), { isVisible: x4, onAction: f4 } = (0, D.f)({ guideKey: _.M.create_page_remix_callout, location: _.j.main_ui_popup, isLoading: o3, isEligible: c4 && e4 >= 2 }), p4 = c4 && 0 === e4, h2 = p4 && r3 && a3;
        return (0, d.useEffect)(() => {
          h2 && f4();
        }, [h2, f4]), { paste: {}, generate: p4 && !h2 ? { callout: (0, i.jsx)(ec, { variant: "reachingHand", children: (0, i.jsx)(l.O, { id: "T45NEM" }) }) } : {}, import: {}, createFromTemplate: h2 ? { callout: (0, i.jsx)(ec, { variant: "aviatorHatCompact", children: (0, i.jsx)(l.O, { id: "PMh6-H" }) }) } : x4 ? { callout: (0, i.jsx)(ec, { variant: "aviatorHat", children: (0, i.jsx)(l.O, { id: "ERMeVL", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: J.H0 } }) }), onCalloutAction: f4 } : {} };
      })({ generationsCount: e3, generationsLoading: t2, userLoading: o2, isTeamOrBusiness: f3, hasWorkspaceTemplates: m3, templateLoading: g3 });
      return { paste: { label: (0, i.jsx)(l.O, { id: "Q4xH1Z" }), description: (0, i.jsx)(l.O, { id: "MxbdK6" }), imageUrl: es.src, badge: u3?.flow === "paste" ? u3.badge : void 0, screen: "createPaste", ...j3.paste }, generate: { label: (0, i.jsx)(l.O, { id: "ziAjHi" }), description: (0, i.jsx)(l.O, { id: "anOFr5" }), imageUrl: ei.src, badge: u3?.flow === "generate" ? u3.badge : void 0, screen: "createGenerate", ...j3.generate }, import: { label: a2 ? (0, i.jsx)(l.O, { id: "krF-YI" }) : (0, i.jsx)(l.O, { id: "2xoyqj" }), description: a2 ? (0, i.jsx)(l.O, { id: "fG2B2z" }) : (0, i.jsx)(l.O, { id: "5c5WYH" }), imageUrl: et.src, badge: u3?.flow === "import" ? u3.badge : void 0, screen: "createImport", ...j3.import }, createFromTemplate: { label: (0, i.jsx)(h.f, { flexWrap: "wrap", gap: 1, children: (0, i.jsx)(l.O, { id: "bjGeoV" }) }), description: (0, i.jsx)(l.O, { id: "S7cTEW" }), imageUrl: ee.src, screen: "createFromTemplate", badge: u3?.flow === "createFromTemplate" ? u3.badge : void 0, ...j3.createFromTemplate } };
    })({ generationsCount: ed2, generationsLoading: eu, lastGenerationType: em });
    (0, B.I)(eu ? null : { route: B.i.Create, isAgentEntryShowing: false });
    let eA = (0, d.useMemo)(() => ep.map((e3) => ({ ...eb[e3], key: e3 })), [eb]), ev = S2 && (null != eb.paste.callout || null != eb.createFromTemplate.callout);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(C.y, { children: [x2 && (0, i.jsx)(K.f, {}), (0, i.jsx)(X.f, { pb: 0, title: (0, i.jsx)(l.O, { id: "1zuBj5" }), subtitle: ev ? (0, i.jsx)(i.Fragment, { children: "\xA0" }) : (0, i.jsx)(l.O, { id: "h0sjMM" }), children: (0, i.jsx)(t.f, { maxW: "6xl", children: (0, i.jsx)(n.f, { spacing: { base: 3, md: 6 }, align: "center", children: (0, i.jsx)(s.f, { gap: { base: 3, md: 6 }, alignItems: "center", gridTemplateAreas: { base: '"generate" "paste" "createFromTemplate" "import"', md: '"generate paste createFromTemplate import"' }, gridTemplateColumns: { base: "1fr", md: "1fr 1fr 1fr 1fr" }, width: "100%", children: eA.map(({ key: t2, label: s2, description: n2, badge: l2, callout: o2, onCalloutAction: d2, colorScheme: x3, imageUrl: f3, screen: h2 }) => (0, i.jsx)(r.f, { area: t2, height: "100%", position: "relative", children: (0, i.jsx)(I, { callout: S2 ? o2 : void 0, as: a.f, label: s2, description: n2, badge: l2, colorScheme: x3, imageUrl: f3, onClick: (i2) => {
      d2?.(), p2?.track(U.o.AI_DOC_CREATION_GENERATION_TYPE_CLICKED, { generationType: "createFromTemplate" === t2 ? "workspaceTemplate" : t2, device: (0, y.R)() }), e2((0, ex.u)()), i2.preventDefault(), i2.stopPropagation(), c2(h2, { ref: "createWithAI", channelId: m2 });
    } }) }, t2)) }) }) }) }), ej && (0, i.jsx)(t.f, { maxW: "6xl", pt: { base: 6, md: 8 }, children: (0, i.jsx)(Z, { gamma5Access: w2 }) }), !eu && (0, i.jsx)(t.f, { maxW: "2xl", pb: "10vw", mt: 16, children: (0, i.jsx)(ef.N, { data: er2, designSessions: el2, fetchMore: en2, loading: eu }) })] }), !f2 && (0, i.jsx)(G, {})] });
  });
  eg.displayName = "CreatePage", e.s(["f", 0, eg], 439048);
}, 477588, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(969641), r = e.i(349904), a = e.i(860686), n = e.i(857051), l = e.i(676828), o = e.i(382167), d = e.i(887527), c = e.i(892194), x = e.i(654656), f = e.i(524473), p = e.i(541075);
  e.i(828525);
  var h = e.i(896620), g = e.i(358280), m = e.i(408122), u = e.i(203828), j = e.i(191788), b = e.i(834472), A = e.i(722401), v = e.i(136458);
  e.i(185340);
  var w = e.i(976154), y = e.i(166270), O = e.i(277404);
  e.i(144786);
  var S = e.i(849187), I = e.i(325059), C = e.i(418755);
  e.i(615835);
  var P = e.i(25747), k = e.i(507718), T = e.i(233385), W = e.i(51355), E = e.i(618867), _ = e.i(844290), D = e.i(551369), R = e.i(205602), G = e.i(61763), z = e.i(96889), L = e.i(346037), M = e.i(931025);
  let F = (0, j.memo)(() => {
    let e2 = (0, C.g)(E.J), s2 = (0, c.W)("gray.600", "gray.400"), r2 = (0, c.W)("white", "elevation.2"), a2 = (0, c.W)("gray.200", "gray.700"), n2 = (0, c.W)("gray.400", "gray.500"), l2 = (0, i.jsx)(g.O, { id: "WRqpdB" }), o2 = (0, i.jsx)(g.O, { id: "CQqaDT" }), p2 = (0, i.jsx)(g.O, { id: "BFXmWv" });
    return (0, i.jsx)(M.y, { title: "slide" === e2 ? (0, i.jsx)(g.O, { id: "9xxEFz" }) : (0, i.jsx)(g.O, { id: "DV876y" }), icon: f.Vc, children: (0, i.jsxs)(x.f, { alignItems: "flex-start", spacing: 3, children: [(0, i.jsx)(d.f, { color: s2, children: "slide" === e2 ? (0, i.jsx)(g.O, { id: "zlizcn", components: { 0: (0, i.jsx)(t.f, { as: "span", fontWeight: "bold", mx: "1" }) } }) : (0, i.jsx)(g.O, { id: "IE8PNF", components: { 0: (0, i.jsx)(t.f, { as: "span", fontWeight: "bold", mx: "1" }) } }) }), (0, i.jsx)(d.f, { color: s2, children: (0, i.jsx)(g.O, { id: "frYjym" }) }), (0, i.jsxs)(t.f, { bg: r2, p: 3, borderRadius: "md", borderWidth: "1px", borderColor: a2, w: "100%", fontSize: "xs", color: s2, children: [(0, i.jsx)(d.f, { fontWeight: "medium", mb: 1, children: (0, i.jsx)(g.O, { id: "tbbSnu" }) }), (0, i.jsxs)(L.S, { styleType: "disc", ps: 5, mb: 2, children: [(0, i.jsx)(L.I, { children: l2 }), (0, i.jsx)(L.I, { children: o2 }), (0, i.jsx)(L.I, { children: p2 })] }), (0, i.jsx)(d.f, { color: n2, fontWeight: "bold", children: "---" }), (0, i.jsx)(d.f, { fontWeight: "medium", mt: 2, mb: 1, children: (0, i.jsx)(g.O, { id: "Dqr964" }) }), (0, i.jsxs)(L.S, { styleType: "disc", ps: 5, mb: 2, children: [(0, i.jsx)(L.I, { children: l2 }), (0, i.jsx)(L.I, { children: o2 }), (0, i.jsx)(L.I, { children: p2 })] }), (0, i.jsx)(d.f, { color: n2, fontWeight: "bold", children: "---" }), (0, i.jsx)(d.f, { fontWeight: "medium", mt: 2, mb: 1, children: (0, i.jsx)(g.O, { id: "4V7Mjx" }) }), (0, i.jsxs)(L.S, { styleType: "disc", ps: 5, children: [(0, i.jsx)(L.I, { children: l2 }), (0, i.jsx)(L.I, { children: "..." })] })] })] }) });
  });
  F.displayName = "SectionDividerTip";
  var U = e.i(189225), H = e.i(613616), B = e.i(292750);
  let V = (0, j.memo)(({ value: e2, icon: s2, title: r2, description: a2, isSelected: n2, onClick: l2 }) => {
    let o2 = (0, c.W)("gray.200", "gray.700"), f2 = (0, c.W)("white", "elevation.2"), h2 = (0, c.W)("gray.300", "gray.600"), g2 = (0, c.W)("gray.50", "elevation.3"), m2 = (0, c.W)("gray.400", "gray.500"), u2 = (0, c.W)("gray.800", "gray.100"), j2 = (0, c.W)("gray.600", "gray.400"), b2 = (0, c.W)("trueblue.50", "trueblue.900"), A2 = (0, c.W)("trueblue.500", "trueblue.400"), v2 = (0, c.W)("trueblue.600", "trueblue.300");
    return (0, i.jsx)(t.f, { p: { base: 2.5, sm: 3 }, borderWidth: "1px", borderRadius: "lg", cursor: "pointer", onClick: l2, borderColor: n2 ? A2 : o2, bg: n2 ? b2 : f2, transition: "all 0.2s", _hover: { borderColor: n2 ? A2 : h2, bg: n2 ? b2 : g2 }, children: (0, i.jsx)(B.f, { value: e2, pointerEvents: "none", children: (0, i.jsxs)(H.f, { align: "center", gap: { base: 2, sm: 3 }, children: [(0, i.jsx)(t.f, { color: n2 ? v2 : m2, flexShrink: 0, w: { base: 4, sm: 5 }, display: "flex", alignItems: "center", justifyContent: "center", children: (0, i.jsx)(p.f, { icon: s2, fixedWidth: true }) }), (0, i.jsxs)(x.f, { align: "start", spacing: 0.5, flex: 1, children: [(0, i.jsx)(d.f, { fontWeight: "medium", color: u2, lineHeight: "short", fontSize: { base: "xs", sm: "sm" }, children: r2 }), (0, i.jsx)(d.f, { fontSize: { base: "2xs", sm: "xs" }, color: j2, lineHeight: "short", display: { base: "none", sm: "block" }, children: a2 })] })] }) }) });
  });
  V.displayName = "TextModeRadioButton";
  let N = (0, j.memo)(({ textMode: e2, onTextModeChange: t2 }) => (0, i.jsx)(U.x, { onChange: (e3) => t2(e3), value: e2 || "", w: "100%", children: (0, i.jsxs)(x.f, { spacing: { base: 1.5, sm: 2 }, align: "stretch", children: [(0, i.jsx)(V, { value: "generate", icon: f.JK, title: (0, i.jsx)(g.O, { id: "4B9QIY" }), description: (0, i.jsx)(g.O, { id: "AYV6LC" }), isSelected: "generate" === e2, onClick: () => t2("generate") }), (0, i.jsx)(V, { value: "condense", icon: f.rq, title: (0, i.jsx)(g.O, { id: "XWlhPt" }), description: (0, i.jsx)(g.O, { id: "_SXv2t" }), isSelected: "condense" === e2, onClick: () => t2("condense") }), (0, i.jsx)(V, { value: "preserve", icon: f.yG, title: (0, i.jsx)(g.O, { id: "p9MF67" }), description: (0, i.jsx)(g.O, { id: "R3L5wN" }), isSelected: "preserve" === e2, onClick: () => t2("preserve") })] }) }));
  N.displayName = "TextModeSelector";
  var X = e.i(987111);
  let Q = (0, j.memo)(() => {
    let { guessSettings: e2, isLoading: L2 } = (0, W.B)({ ref: "createPaste" }), M2 = (0, C.g)(E.g), { format: U2, setFormat: H2 } = (0, T.J)(), { styleTemplate: B2, setStyleTemplate: V2 } = (0, T.J)(), [Q2, K] = (0, j.useState)(null), [Y, q] = (0, j.useState)(false), [J] = (0, v.z)(), Z = (0, C.t)(), $ = (0, S.S)("designAnything"), ee = (0, u.useRouter)(), ei = (0, j.useRef)(false), et = (0, j.useRef)(true), { user: es } = (0, P.G)();
    (0, j.useEffect)(() => {
      es && et.current && (et.current = false, es?.settings?.generationPreferredFormat && H2(es.settings.generationPreferredFormat));
    }, [es, H2]), (0, j.useEffect)(() => {
      !ee.isReady || ei.current || (ei.current = true, $ && "graphics" === ee.query.format && (q(true), ee.replace("/create/paste", void 0, { shallow: true })));
    }, [ee.isReady, ee.query.format, ee, $]), (0, j.useEffect)(() => {
      Z((0, O.Y)());
    }, [Z]);
    let { goToScreen: er, isInModal: ea } = (0, z.w)(), en = (0, j.useCallback)(async () => {
      let i2 = (0, _.Y)(M2), t2 = (0, _.H)(M2) - 1;
      Q2 ? ("preserve" === Q2 && Z((0, E.Q)(true)), await e2(w.ee.PasteText, { format: U2, content: M2, settings: { locale: J.key, textMode: Q2, editorMode: t2 > 0 && i2 > 5 || "preserve" === Q2 ? "structured" : "freeform", styleTemplate: B2 } })) : console.warn("Attempted to navigate without selecting a text processing option.");
    }, [M2, B2, e2, U2, Q2, J.key, Z]), el = (0, I.i)() ? f.eI : f.t6, eo = (0, c.W)("blackAlpha.700", "whiteAlpha.700"), ed = (0, c.W)("blackAlpha.800", "whiteAlpha.800"), ec = { fontWeight: "500", color: eo, size: { base: "sm", md: "md" }, px: { base: 2, sm: 4 }, my: 1, w: "100%", textAlign: "center" };
    return (0, i.jsx)(A.Q, { children: (0, i.jsxs)(b.y, { children: [(0, i.jsx)(X.f, { isBackButtonLoading: ea && L2 }), (0, i.jsx)(G.f, { title: (0, i.jsx)(g.O, { id: "Q4xH1Z" }), icon: (0, i.jsx)(p.f, { icon: f.Qr }), iconBoxProps: { color: "blue.300" }, children: (0, i.jsxs)(a.f, { templateColumns: { base: "1fr", xl: "1fr 2.5fr 1fr" }, templateRows: "auto 1fr", templateAreas: { base: `
                "format"
                "content-and-ctas"
              `, xl: `
                ". format ."
                ". content-and-ctas tips"
              ` }, gap: 4, px: { base: 4, sm: 4 }, w: "100%", maxW: "90rem", mx: "auto", children: [(0, i.jsx)(n.f, { area: "format", children: (0, i.jsxs)(x.f, { spacing: { base: 2, sm: 5 }, children: [(0, i.jsx)(l.f, { ...ec, children: (0, i.jsx)(g.O, { id: "6h4zVU" }) }), (0, i.jsxs)(x.f, { spacing: 0, alignItems: { base: "stretch", md: "center" }, w: { base: "100%", md: "auto" }, children: [(0, i.jsx)(r.V, { children: (0, i.jsx)(R.D, { showGraphicsFormat: $ && !ea, isGraphicsSelected: Y, onSelectGraphicsFormat: q }) }), B2 && !Y && (0, i.jsx)(t.f, { w: "100%", children: (0, i.jsx)(D.f, { docFormatType: U2, onSelectStyleTemplate: V2, selectedStyleTemplate: B2 }) })] }), !Y && (0, i.jsx)(l.f, { ...ec, children: (0, i.jsx)(g.O, { id: "FFcD8-" }) })] }) }), Y ? (0, i.jsx)(n.f, { area: "content-and-ctas", children: (0, i.jsx)(y.C, { entryPoint: "paste" }) }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { area: "content-and-ctas", children: (0, i.jsxs)(x.f, { spacing: { base: 2, sm: 5 }, align: "stretch", children: [(0, i.jsx)(k.f, { containerProps: { minH: { base: "300px", sm: "350px", md: "400px" }, maxH: { base: "50vh", sm: "55vh", md: "60vh" }, overflow: "auto", fontSize: { base: "14px", sm: "16px" }, w: "100%" }, hideFooter: true }), (0, i.jsx)(l.f, { ...ec, children: (0, i.jsx)(g.O, { id: "hvwlrC" }) }), (0, i.jsx)(N, { textMode: Q2, onTextModeChange: K }), (0, i.jsx)(h.f, { label: M2 ? Q2 ? "" : (0, i.jsx)(g.O, { id: "59szYn" }) : (0, i.jsx)(g.O, { id: "9IxKHJ" }), isDisabled: !!M2 && !!Q2, placement: "top", children: (0, i.jsx)(s.f, { size: { base: "md", sm: "lg" }, width: "100%", onClick: en, variant: "solid", rightIcon: (0, i.jsx)(p.f, { icon: el }), isLoading: L2, isDisabled: !M2 || !Q2, loadingText: m.X._({ id: "qgUvjm" }), children: (0, i.jsx)(g.O, { id: "eMrl1e" }) }) }), (0, i.jsx)(d.f, { textAlign: "center", color: ed, fontSize: { base: "sm", sm: "md" }, children: (0, i.jsx)(g.O, { id: "LVQnRo", components: { 0: (0, i.jsx)(o.f, { onClick: (e3) => {
      e3.preventDefault(), er("createImport", { ref: "createPaste" });
    }, textDecoration: "underline", fontWeight: "600" }) } }) })] }) }), (0, i.jsx)(n.f, { area: "tips", display: { base: "none", xl: "block" }, children: (0, i.jsx)(F, {}) })] })] }) })] }) });
  });
  Q.displayName = "CreatePastePage", e.s(["f", 0, Q], 477588);
}, 61763, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(613616), r = e.i(676828), a = e.i(918228);
  e.s(["f", 0, ({ title: e2, subtitle: n, icon: l, iconBoxProps: o, children: d, pb: c = 6 }) => (0, i.jsxs)(a.f, { alignContent: "center", position: "relative", zIndex: "0", spacing: 0, pt: { base: "9", md: "5vh" }, pb: c, w: "100%", children: [(0, i.jsxs)(a.f, { spacing: { base: 2, md: 4 }, mb: { base: 5, md: 8 }, w: "100%", children: [null !== e2 && (0, i.jsxs)(r.f, { textAlign: "center", fontWeight: "600", w: "100%", size: { base: "xl", md: "2xl" }, px: 4, children: [l && (0, i.jsx)(t.f, { display: "inline", me: 2, ...o, children: l }), e2] }), n && (0, i.jsx)(r.f, { size: { base: "sm", md: "md" }, textAlign: "center", fontWeight: "500", px: 4, children: n })] }), (0, i.jsx)(s.f, { w: "100%", justifyContent: "center", children: d })] })]);
}, 986210, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788), s = e.i(124598), r = e.i(854187), a = e.i(760036), n = e.i(439048), l = e.i(477588), o = e.i(828511), d = e.i(922529), c = e.i(816791), x = e.i(123728), f = e.i(368799), p = e.i(96889);
  e.s(["f", 0, ({ onGenerateSuccess: e2, webpageOnly: h = true, defaultFormat: g }) => {
    let [m, u] = (0, t.useState)("createWithAI"), [j, b] = (0, t.useState)(void 0), [A, v] = (0, t.useState)(void 0), w = (0, t.useMemo)(() => ({ goToScreen: (e3, i2) => {
      b(i2?.generateId), u(e3);
    }, navEnabled: "createWithAI" !== m && "home" !== m, webpageOnly: h, isInModal: true, themeSelectionMode: "none", onGenerateSuccess: e2, defaultFormat: g }), [m, e2, h, g]), y = (0, t.useMemo)(() => {
      switch (m) {
        case "createWithAI":
        case "home":
          return (0, i.jsx)(n.f, {});
        case "createImport":
          return (0, i.jsx)(a.f, {});
        case "createImportPpt":
          return j ? (0, i.jsx)(x.f, { id: j, children: (0, i.jsx)(c.f, {}) }) : (0, i.jsx)(c.f, {});
        case "createPaste":
          return (0, i.jsx)(l.f, {});
        case "promptEditor":
          return (0, i.jsx)(o.f, { id: j, children: (0, i.jsx)(s.f, {}) });
        case "createStudio":
        case "createGenerate":
          return j ? (0, i.jsx)(o.f, { id: j, children: (0, i.jsx)(r.f, { autosetLocale: false }) }) : (0, i.jsx)(r.f, { autosetLocale: true });
        case "remixPromptEditor":
          return j ? (0, i.jsx)(o.f, { id: j, children: (0, i.jsx)(d.f, {}) }) : (0, i.jsx)(d.f, {});
        case "createFromTemplate":
          return (0, i.jsx)(f.f, { initialSource: A, onSourceChange: v });
        default:
          throw Error("invalid page");
      }
    }, [j, m, A]);
    return (0, i.jsx)(p.S.Provider, { value: w, children: (0, i.jsx)(t.Fragment, { children: y }, m) });
  }]);
}, 489762, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), s = e.i(349904), r = e.i(676828), a = e.i(96095), n = e.i(654656), l = e.i(524473), o = e.i(541075), d = e.i(358280), c = e.i(191788);
  e.i(185340);
  var x = e.i(976154), f = e.i(865799), p = e.i(428683), h = e.i(555145), g = e.i(818315), m = e.i(382167), u = e.i(864860), j = e.i(887527), b = e.i(203828), A = e.i(325059), v = e.i(601583), w = e.i(256266);
  let y = "trueblue", O = ({ session: e2 }) => {
    let s2 = (0, b.useRouter)(), r2 = (0, A.i)(), a2 = { whitespace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, n2 = e2.generatorSettings, x2 = n2?.prompt?.trim() || `${n2?.type ?? "Design"} design`, O2 = (0, v.$)(e2.updatedAt), S2 = `/design/${e2.id}`, I2 = (0, c.useCallback)(() => {
      s2.push(S2);
    }, [s2, S2]);
    return (0, i.jsx)(t.f, { as: m.f, href: S2, onClick: (e3) => {
      e3.preventDefault(), I2();
    }, bg: "white", borderRadius: "lg", display: "flex", border: "1px solid", boxShadow: "sm", borderColor: "white", variant: "plain", fontSize: "lg", py: 4, role: "group", minH: { base: 16, md: 20 }, _hover: (0, w.r)() ? {} : { color: `${y}.600`, textDecoration: "none", boxShadow: "md" }, children: (0, i.jsxs)(h.f, { spacing: "3", w: "100%", children: [e2.previewImageUrl && (0, i.jsx)(p.f, { flexShrink: 0, w: { base: "40px", md: "48px" }, h: { base: "40px", md: "48px" }, borderRadius: "md", overflow: "hidden", bg: "gray.100", children: (0, i.jsx)(g.f, { src: e2.previewImageUrl, alt: "", w: "100%", h: "100%", objectFit: "cover" }) }), (0, i.jsxs)(p.f, { overflow: "hidden", maxW: "100%", flex: 1, children: [(0, i.jsx)(j.f, { ...a2, textAlign: "start", fontSize: { base: "sm", md: "md" }, mb: [1, 1.5], children: x2 }), (0, i.jsxs)(j.f, { ...a2, textAlign: "start", maxW: "100%", fontWeight: "400", fontSize: { base: "xs", md: "sm" }, color: "gray.600", children: [(0, i.jsx)(f.f, { colorScheme: "purple", me: 1, children: (0, i.jsx)(d.O, { id: "Zg2XJo" }) }), " \xB7 ", O2] })] }), (0, i.jsx)(u.f, {}), (0, i.jsx)(p.f, { fontSize: { base: "sm", md: "md" }, color: "blackAlpha.400", _groupHover: { color: `${y}.500` }, children: (0, i.jsx)(o.f, { icon: r2 ? l.GZ : l.z1 }) })] }) });
  };
  var S = e.i(918228), I = e.i(892194), C = e.i(408122), P = e.i(507535), k = e.i(103104), T = e.i(576897), W = e.i(96889);
  let E = { [x.ee.Generate]: (0, i.jsx)(d.O, { id: "ziAjHi" }), [x.ee.GenerateV3]: (0, i.jsx)(d.O, { id: "AHZflp" }), [x.ee.Agent]: (0, i.jsx)(i.Fragment, { children: k.Hq }), [x.ee.PasteText]: (0, i.jsx)(d.O, { id: "yK5KbG" }), [x.ee.ImportGoogleDoc]: (0, i.jsx)(d.O, { id: "yYGwlq" }), [x.ee.ImportGoogleSlides]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [x.ee.ImportPdf]: (0, i.jsx)(d.O, { id: "-HOkuz" }), [x.ee.ImportWebpage]: (0, i.jsx)(d.O, { id: "6gz43w" }), [x.ee.UploadWordFile]: (0, i.jsx)(d.O, { id: "yYGwlq" }), [x.ee.UploadPpt]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [x.ee.UploadPptV2]: (0, i.jsx)(d.O, { id: "z-pP4d" }), [x.ee.Api]: (0, i.jsx)(d.O, { id: "OZtEcz" }), [x.ee.FromTemplateApi]: (0, i.jsx)(d.O, { id: "OZtEcz" }), [x.ee.Remix]: (0, i.jsx)(d.O, { id: "Ppc4Yj" }), [x.ee.RemixTemplate]: (0, i.jsx)(d.O, { id: "xn-6nX" }), [x.ee.Studio]: (0, i.jsx)(d.O, { id: "qvQog4" }) }, _ = ({ count: e2 }) => (0, i.jsx)(i.Fragment, { children: [...Array(e2)].map((e3, t2) => (0, i.jsx)(R, { children: (0, i.jsxs)(S.f, { spacing: 1, w: "100%", children: [(0, i.jsx)(a.f, { height: "1rem", borderRadius: "sm", w: "100%" }), (0, i.jsx)(p.f, { w: "12rem", children: (0, i.jsx)(a.f, { height: "0.875rem", borderRadius: "sm", w: "100%" }) })] }) }, t2)) }), D = ({ docGeneration: e2 }) => {
    let t2 = (0, b.useRouter)(), s2 = (0, A.i)(), { goToScreen: r2 } = (0, W.w)(), a2 = (0, I.W)("gray.600", "gray.400"), n2 = (0, I.W)("blackAlpha.400", "whiteAlpha.400"), h2 = { whitespace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, g2 = e2.draftInput?.prompt || e2.docGenerateInputs?.[0]?.prompt, m2 = e2.draftInput?.content || e2.docGenerateInputs?.[0]?.content || "", w2 = e2.generationType === x.ee.GenerateV3 && e2.gen3ChatTitle ? e2.gen3ChatTitle : (({ prompt: e3, content: i2, generationType: t3 }) => {
      let s3 = ((e4) => {
        for (let i3 of e4) {
          let e5 = i3.replace(/<[^>]*>/g, "");
          if (0 !== e5.trim().length && "---" !== e5.trim()) return e5.trim().replace(/^[#]{1,3}/, "");
        }
        return C.X._({ id: "wja8aL" });
      })(i2.split("\n"));
      return (t3 === x.ee.Generate || t3 === x.ee.Remix || t3 === x.ee.RemixTemplate || t3 === x.ee.FromTemplateApi) && e3 ? e3 : t3 === x.ee.UploadPptV2 && e3 ? e3 ?? "imported.pptx" : s3.slice(0, 100);
    })({ generationType: e2.generationType, prompt: g2, content: m2 }), y2 = (0, v.$)(e2.updatedTime), O2 = 0 === e2.docGenerateInputs.length, S2 = (0, T.U)(e2, { ref: "createWithAI" }), k2 = (0, c.useCallback)(() => {
      let { generationType: i2 } = e2;
      if (i2 === x.ee.GenerateV3) t2.push(`/generate-v3/${e2.id}`);
      else if (i2 === x.ee.Generate) r2("createGenerate", { generateId: e2.id, ref: "createWithAI" });
      else if (i2 === x.ee.Studio) r2("createStudio", { generateId: e2.id, ref: "createWithAI" });
      else if (i2 === x.ee.UploadPptV2) if (e2.draftInput) r2("createImportPpt", { generateId: e2.id, ref: "createWithAI" });
      else {
        let i3 = (0, P.default)(e2.docGenerateInputs), s3 = i3?.docId;
        if (!s3) throw Error(`No generated docId for PPT import docGeneration.id=${e2.id}`);
        t2.push(`/docs/${s3}`);
      }
      else i2 === x.ee.Remix || i2 === x.ee.RemixTemplate || i2 === x.ee.FromTemplateApi ? r2("remixPromptEditor", { generateId: e2.id, ref: "createWithAI" }) : r2("promptEditor", { generateId: e2.id, ref: "createWithAI" });
    }, [e2, r2, t2]);
    return (0, i.jsxs)(R, { href: S2, onClick: k2, children: [(0, i.jsxs)(p.f, { overflow: "hidden", maxW: "100%", children: [(0, i.jsx)(j.f, { ...h2, textAlign: "start", fontSize: { base: "sm", md: "md" }, mb: [1, 1.5], children: w2 }), (0, i.jsxs)(j.f, { ...h2, textAlign: "start", maxW: "100%", fontWeight: "400", fontSize: { base: "xs", md: "sm" }, color: a2, children: [E[e2.generationType], " \xB7 ", y2, O2 && (0, i.jsxs)(i.Fragment, { children: [" \xB7 ", (0, i.jsx)(f.f, { colorScheme: "teal", children: (0, i.jsx)(d.O, { id: "eneWvv" }) })] })] })] }), (0, i.jsx)(u.f, {}), (0, i.jsx)(p.f, { fontSize: { base: "sm", md: "md" }, color: n2, _groupHover: { color: "trueblue.500" }, children: (0, i.jsx)(o.f, { icon: s2 ? l.GZ : l.z1 }) })] });
  }, R = ({ children: e2, href: s2, onClick: r2, ...a2 }) => (0, i.jsx)(t.f, { as: m.f, href: s2 || void 0, onClick: (e3) => {
    e3.preventDefault(), r2?.();
  }, borderRadius: "lg", display: "flex", boxShadow: "sm", variant: "plain", fontSize: "lg", py: 4, spacing: "3", role: "group", minH: { base: 16, md: 20 }, ...a2, children: (0, i.jsx)(h.f, { spacing: "3", w: "100%", children: e2 }) }), G = (0, c.memo)(({ data: e2, designSessions: f2 = [], fetchMore: p2, loading: h2 }) => {
    let { isInModal: g2 } = (0, W.w)(), [m2, u2] = (0, c.useState)(false), j2 = e2?.docGenerations.pageInfo, b2 = (0, c.useCallback)(() => {
      j2?.hasNextPage && j2?.endCursor && (u2(true), p2({ variables: { after: j2?.endCursor } }).finally(() => {
        u2(false);
      }));
    }, [p2, j2]), A2 = (0, c.useMemo)(() => [...(e2?.docGenerations?.edges.map((e3) => e3.node).filter((e3) => !g2 || e3.generationType !== x.ee.Remix && e3.generationType !== x.ee.RemixTemplate) || []).map((e3) => ({ type: "docGeneration", data: e3, updatedAt: new Date(e3.updatedTime).getTime() })), ...g2 ? [] : f2.map((e3) => ({ type: "designSession", data: e3, updatedAt: new Date(e3.updatedAt).getTime() }))].sort((e3, i2) => i2.updatedAt - e3.updatedAt), [e2?.docGenerations?.edges, f2, g2, g2]), v2 = A2.length > 0;
    return (0, i.jsxs)(n.f, { align: "stretch", spacing: [2, 3], children: [(0, i.jsx)(r.f, { size: "md", mb: [2, 3], textAlign: "center", children: h2 ? (0, i.jsx)(s.V, { children: (0, i.jsx)(a.f, { w: "50%", h: 6 }) }) : v2 ? (0, i.jsx)(d.O, { id: "yvKMb-" }) : (0, i.jsx)(i.Fragment, {}) }), (0, i.jsx)(n.f, { spacing: 3, align: "stretch", children: h2 ? (0, i.jsx)(_, { count: 5 }) : v2 ? A2.map((e3) => "docGeneration" === e3.type ? (0, i.jsx)(D, { docGeneration: e3.data }, e3.data.id) : (0, i.jsx)(O, { session: e3.data }, e3.data.id)) : (0, i.jsx)(i.Fragment, {}) }), m2 && (0, i.jsx)(_, { count: 5 }), j2?.hasNextPage && (0, i.jsx)(t.f, { leftIcon: (0, i.jsx)(o.f, { icon: l.$E }), variant: "plain", boxShadow: "none", onClick: () => b2(), isLoading: m2, children: (0, i.jsx)(d.O, { id: "yQ2kGp" }) })] });
  });
  G.displayName = "RecentPrompts", e.s(["g", 0, 5, "N", 0, G], 489762);
}, 400956, 954981, 119321, 493333, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(555145), s = e.i(216912), r = e.i(244180);
  let a = (0, s.f)(({ isSelected: e2, children: s2, ...a2 }, n2) => {
    let { tab: l2 } = (0, r.T)("Tabs", { variant: "soft-rounded", size: "sm" });
    return (0, i.jsx)(t.f, { ref: n2, __css: l2, spacing: 2, "aria-selected": e2, ...a2, children: s2 });
  });
  e.s(["f", 0, a], 400956);
  var n = e.i(82050), l = e.i(418755);
  e.s(["f", 0, (e2) => {
    let { id: i2, publishedTime: t2, updatedTime: s2, currentSnapshotId: r2, publishedSnapshotId: a2 } = e2, o2 = (0, l.g)((0, n._)(i2));
    return (!t2 || o2 && o2 > t2 || a2 !== r2 || s2.getTime() - t2.getTime() > 10) && !e2.offline;
  }], 954981);
  var o = e.i(826480), d = e.i(285042), c = e.i(704273), x = e.i(406112), f = e.i(620020), p = e.i(524473), h = e.i(541075);
  e.i(828525);
  var g = e.i(896620), m = e.i(358280), u = e.i(408122), j = e.i(191788);
  e.i(185340);
  var b = e.i(727961), A = e.i(969641), v = e.i(335799), w = e.i(775493), y = e.i(704077), O = e.i(112010), S = e.i(588183), I = e.i(75495), C = e.i(575329), P = e.i(751827), k = e.i(918228), T = e.i(887527);
  let W = ({ isOpen: e2, onClose: t2, page: s2, onDelete: r2, isDeleting: a2 }) => {
    let n2 = s2.title;
    return (0, i.jsxs)(w.n, { onClose: t2, isOpen: e2, children: [(0, i.jsx)(P.f, {}), (0, i.jsxs)(S.f, { children: [(0, i.jsx)(C.f, { children: (0, i.jsx)(m.O, { id: "u85NBF" }) }), (0, i.jsx)(O.f, { isDisabled: a2 }), (0, i.jsx)(y.f, { children: (0, i.jsxs)(k.f, { spacing: 4, children: [(0, i.jsx)(T.f, { children: (0, i.jsx)(m.O, { id: "WIPSAL", values: { pageTitle: n2 } }) }), (0, i.jsx)(T.f, { color: "red.500", children: (0, i.jsx)(m.O, { id: "2xOCJW" }) })] }) }), (0, i.jsx)(I.f, { children: (0, i.jsxs)(v.f, { children: [(0, i.jsx)(A.f, { variant: "ghost", onClick: t2, isDisabled: a2, children: (0, i.jsx)(m.O, { id: "dEgA5A" }) }), (0, i.jsx)(A.f, { variant: "hazardous", onClick: r2, isLoading: a2, children: (0, i.jsx)(m.O, { id: "0Lbaux" }) })] }) })] })] });
  };
  var E = e.i(115237), _ = e.i(103104);
  e.i(615835);
  var D = e.i(994633);
  e.s(["f", 0, ({ page: e2, file: t2, ...s2 }) => {
    let [r2] = (0, b.LV)(), [a2, { loading: n2 }] = (0, b.S9)({ refetchQueries: ["GetCurrentPage"] }), l2 = (0, D.d)(), A2 = l2.can("manage", t2), v2 = l2.can("delete", t2), w2 = (0, E.R)({ canDelete: v2, canManage: A2, workspace: t2.workspace }), y2 = (0, f.f)(), [O2, S2] = (0, j.useState)(false), { isOpen: I2, onOpen: C2, onClose: P2 } = (0, x.f)(), k2 = e2.title, T2 = e2.id, R = (0, j.useCallback)(async () => {
      if (!O2) {
        S2(true);
        try {
          await r2({ variables: { id: T2 } }), y2({ title: u.X._({ id: "RQP8NI", values: { pageTitle: k2 } }), status: "success", duration: 3e3, position: "top", isClosable: true });
        } catch {
          y2({ title: u.X._({ id: "9paMQo" }), status: "error", duration: 3e3, position: "top", isClosable: true });
        } finally {
          S2(false);
        }
      }
    }, [O2, T2, k2, y2, r2]), G = (0, j.useCallback)(async () => {
      try {
        await a2({ variables: { id: T2 } }), y2({ title: (0, i.jsx)(m.O, { id: "sOg7tZ", values: { GAMMA_ARTIFACT_PROPER_NOUN: _.rS } }), position: "top", status: "success", duration: 3e3 });
      } catch {
        y2({ title: (0, i.jsx)(m.O, { id: "SlfejT" }), description: (0, i.jsx)(m.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true });
      }
      P2();
    }, [T2, a2, y2, P2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(c.f, { maxW: "sm", ...s2, children: [(0, i.jsx)(d.f, { icon: (0, i.jsx)(h.f, { icon: p.Xe, fixedWidth: true }), onClick: R, isDisabled: O2, children: (0, i.jsx)(m.O, { id: "5JOLV9" }) }), w2 === E.s.ORG_MANAGED && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(o.f, {}), (0, i.jsx)(g.f, { label: (0, i.jsx)(m.O, { id: "d0Z6nc" }), children: (0, i.jsx)(d.f, { isDisabled: true, icon: (0, i.jsx)(h.f, { icon: p.LT, fixedWidth: true }), children: (0, i.jsx)(m.O, { id: "0Lbaux" }) }) })] }), !w2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(o.f, {}), (0, i.jsx)(d.f, { color: "red.500", icon: (0, i.jsx)(h.f, { icon: p.LT, fixedWidth: true }), onClick: C2, children: (0, i.jsx)(m.O, { id: "0Lbaux" }) })] })] }), (0, i.jsx)(W, { isOpen: I2, onClose: P2, page: e2, onDelete: G, isDeleting: n2 })] });
  }], 119321), e.s(["f", 0, ({ isOpen: e2, onClose: t2, page: s2, onDelete: r2, isDeleting: a2 }) => {
    if (!s2) return null;
    let n2 = s2.title;
    return (0, i.jsxs)(w.n, { isOpen: e2, onClose: t2, trapFocus: true, size: "xl", isCentered: true, closeOnOverlayClick: false, children: [(0, i.jsx)(P.f, {}), (0, i.jsxs)(S.f, { children: [(0, i.jsx)(C.f, { children: (0, i.jsx)(k.f, { spacing: 0, children: (0, i.jsx)(T.f, { children: (0, i.jsx)(m.O, { id: "-kyA6u", values: { pageTitle: n2 } }) }) }) }), (0, i.jsx)(y.f, { children: (0, i.jsx)(T.f, { children: (0, i.jsx)(m.O, { id: "BQGDsP", values: { pageTitle: n2 } }) }) }), (0, i.jsx)(I.f, { children: (0, i.jsxs)(v.f, { children: [(0, i.jsx)(A.f, { isDisabled: a2, variant: "ghost", colorScheme: "gray", onClick: t2, children: (0, i.jsx)(m.O, { id: "dEgA5A" }) }), (0, i.jsx)(A.f, { variant: "hazardous", isLoading: a2, onClick: r2, loadingText: u.X._({ id: "36NvyL" }), children: (0, i.jsx)(m.O, { id: "x7Zhz5" }) })] }) })] })] });
  }], 493333);
}, 704522, (e) => {
  "use strict";
  var i = e.i(203828), t = e.i(191788), s = e.i(979928), r = e.i(716597), a = e.i(576897), n = e.i(48142);
  e.i(185340);
  var l = e.i(727961), o = e.i(976154), d = e.i(532812), c = e.i(989568);
  e.i(484484);
  var x = e.i(994757);
  e.i(624994);
  var f = e.i(655650), p = e.i(378481);
  e.i(615835);
  var h = e.i(25747);
  e.s(["f", 0, () => {
    let e2 = (() => {
      let [e3] = (0, l.zc)(), { user: i2 } = (0, h.G)();
      return (0, t.useCallback)(async ({ title: t2, path: s2, documentAttributes: r2, file: a2, source: l2, titleEdited: h2, canvasCards: g2 = false }) => {
        let m2 = g2 ? (0, x.B)(r2) : (0, x.p)(r2), u = (0, p.x)(m2);
        if (!a2) throw Error("Tried to create a page without file");
        let j = (0, n.b)({ path: s2, pages: a2.pages }), { data: b } = await e3({ variables: { fileId: a2.id, title: t2, titleEdited: h2, path: j, source: l2 && d.a[l2] || o.Wg.SitesAddPage, initialContent: { ydoc: u, schemaVersion: f.f, editors: [i2?.id] } } });
        if (!b) throw Error("Mutation didnt return data");
        let { createPage: { id: A } } = b;
        return (0, c.y)({ doc_id: A, source: l2 || o.Wg.SitesAddPage, channel: null }), { docId: A };
      }, [e3, i2?.id]);
    })(), g = (0, r.S)(), { push: m } = (0, i.useRouter)();
    return (0, t.useCallback)(async ({ title: i2, titleEdited: t2, path: r2, file: l2, isSite: o2 = false, sourceDocId: d2, format: c2, docSettings: x2, canvasCards: f2 = false }) => {
      let p2;
      if (!l2) return;
      if (d2) await g({ pageId: d2, fileId: l2.id, onSuccess: (e3) => {
        p2 = e3;
      } });
      else {
        let a2 = o2 ? s.$.webpage_fluid.docSettings() : s.$.deck_default.docSettings(), d3 = { settings: { ...x2 || a2 }, format: c2 || (o2 ? "webpage" : "deck") }, h3 = r2 || (0, n.b)({ path: "/untitled", pages: l2.pages }), { docId: g2 } = await e2({ title: i2, titleEdited: t2, path: h3, file: l2, source: "file_add_page", documentAttributes: d3, canvasCards: f2 });
        p2 = g2;
      }
      if (!p2) return;
      let h2 = (0, a.K)({ docId: p2 });
      await m(h2, void 0, { shallow: true }).catch((e3) => {
        console.error("[useAddPageToFileAndNavigate] navigate failed", e3);
      });
    }, [e2, g, m]);
  }], 704522);
}, 640512, 605476, 528811, (e) => {
  "use strict";
  var i = e.i(391398);
  e.i(828525);
  var t = e.i(876533), s = e.i(387451), r = e.i(285256), a = e.i(37026), n = e.i(96953), l = e.i(499240), o = e.i(986210), d = e.i(418755), c = e.i(551880);
  e.s(["f", 0, ({ isOpen: e2, onClose: x2 }) => {
    let f2 = (0, d.g)(c.KT);
    return (0, i.jsx)(t.f, { isDark: false, children: (0, i.jsxs)(a.S, { isOpen: e2, placement: "bottom", onClose: x2, isFullHeight: true, children: [(0, i.jsx)(r.f, {}), (0, i.jsxs)(a.s, { h: "calc(var(--100vh) - 24px)", p: 0, children: [(0, i.jsx)(n.f, { zIndex: "sticky" }), (0, i.jsx)(s.f, { p: 0, children: (0, i.jsx)(o.f, { onGenerateSuccess: x2, webpageOnly: false, defaultFormat: f2 ? (0, l.w)(f2) : void 0 }) })] })] }) });
  }], 640512), e.i(723844);
  var x = e.i(294608), f = e.i(227350);
  e.i(709366);
  var p = e.i(403642), h = e.i(408122);
  e.s(["f", 0, (e2, i2) => {
    let t2 = e2.title || h.X._({ id: "wja8aL" }), s2 = (0, p.f)((0, x.f)((0, f.f)({ fileId: e2.id, pageId: i2 })), t2);
    return h.X._({ id: "Xy9u80", values: { fileLink: s2 } });
  }], 605476);
  var g = e.i(40317), m = e.i(918228), u = e.i(887527), j = e.i(892194), b = e.i(524473), A = e.i(541075), v = e.i(358280);
  e.s(["f", 0, () => {
    let e2 = (0, j.W)(void 0, "elevation.4");
    return (0, i.jsx)(g.f, { colorScheme: "gray", bgColor: e2, py: 4, children: (0, i.jsxs)(m.f, { textAlign: "center", w: "100%", justifyContent: "center", children: [(0, i.jsx)(A.f, { icon: b.rq, size: "lg" }), (0, i.jsx)(u.f, { fontSize: "sm", children: (0, i.jsx)(v.O, { id: "0JkyS7" }) })] }) });
  }], 528811);
}, 691755, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), s = e.i(358003), r = e.i(970346), a = e.i(555145), n = e.i(918228), l = e.i(524473), o = e.i(541075);
  e.i(828525);
  var d = e.i(78608), c = e.i(358280), x = e.i(757081), f = e.i(191788);
  e.i(185340);
  var p = e.i(727961), h = e.i(82050), g = e.i(418755), m = e.i(179261), u = e.i(218945), j = e.i(244180), b = e.i(810460), A = e.i(393347), v = e.i(344233), w = e.i(721455), y = e.i(148318), O = e.i(935020), S = e.i(408122), I = e.i(41158), C = e.i(248640), P = e.i(902362), k = e.i(400956), T = e.i(516188), W = e.i(954981), E = e.i(379575), _ = e.i(753801), D = e.i(576897), R = e.i(119321), G = e.i(613616), z = e.i(826480), L = e.i(285042), M = e.i(704273), F = e.i(147349), U = e.i(887527), H = e.i(809701), B = e.i(847092), V = e.i(406112), N = e.i(620020), X = e.i(38725), Q = e.i(717993), K = e.i(493333), Y = e.i(704522), q = e.i(203828), J = e.i(202593), Z = e.i(48142), $ = e.i(989568), ee = e.i(854097), ei = e.i(48474), et = e.i(692594), es = e.i(84760), er = e.i(349324), ea = e.i(969641);
  let en = ({ unarchivePage: e2 }) => {
    let [t2, s2] = (0, f.useState)(false);
    return (0, i.jsx)(ea.f, { onClick: () => {
      t2 || (s2(true), e2().finally(() => {
        s2(false);
      }));
    }, isDisabled: t2, size: "sm", children: t2 ? (0, i.jsx)(F.f, { size: "xs" }) : (0, i.jsx)(c.O, { id: "9uI_rE" }) });
  }, el = ({ onRenamePageClick: e2, page: t2, hasSiteEnabled: s2, file: r2, ...n2 }) => {
    let d2 = (0, Y.f)(), x2 = (() => {
      let [e3] = (0, p.JB)(), { push: i2 } = (0, q.useRouter)();
      return (0, f.useCallback)(async ({ file: t3, pageId: s3, currentPageId: r3 }) => {
        if (await e3({ variables: { id: s3 } }), s3 === r3) {
          let e4 = t3.pages.filter((e5) => !e5.archived), r4 = e4.findIndex((e5) => e5.id === s3);
          if (-1 === r4) throw Error(`Page=${s3} to delete not found`);
          let a2 = r4 > 0 ? e4[r4 - 1]?.id : e4[r4 + 1]?.id;
          if (a2) {
            let e5 = (0, D.K)({ docId: a2 });
            await i2(e5, void 0, { shallow: true });
          }
        }
      }, [e3, i2]);
    })(), [m2] = (0, p.LV)(), [u2] = (0, p.ly)(), j2 = (0, g.t)(), b2 = (0, g.g)(h.I), A2 = !(0, g.g)(h.u), [v2, w2] = (0, f.useState)(false), y2 = (0, N.f)(), O2 = r2.pages.length + (r2.archivedPages?.length || 0) >= X.MAX_PAGES_PER_FILE, I2 = (0, f.useMemo)(() => {
      if (r2 && t2) return (0, D.E)({ docTitle: t2.title, docId: t2.id, token: r2.accessLinks?.[0]?.token, absolute: true });
    }, [r2, t2]), { onCopy: C2 } = (0, B.f)(I2 ?? ""), P2 = (0, ee.I)(r2), k2 = (0, f.useCallback)(() => {
      if (!r2 || !I2) return;
      let e3 = "page-menu-link-copied-toast";
      C2(), y2.isActive(e3) || y2((0, ei.f)(e3)), (0, $.W)({ fileId: r2.id, source: "pageMenu" });
    }, [r2, C2, I2, y2]), T2 = (0, f.useCallback)(() => {
      r2 && t2 && u2({ variables: { fileId: r2.id, pageId: t2.id } });
    }, [r2, t2, u2]), W2 = (0, f.useCallback)(() => {
      r2 && d2({ file: r2, title: t2.title, path: (0, Z.b)({ path: t2.path || "", pages: r2.pages }), sourceDocId: t2.id });
    }, [d2, r2, t2]), { isOpen: E2, onOpen: _2, onClose: R2 } = (0, V.f)({ id: "delete-page-modal" }), G2 = (0, f.useCallback)(async () => {
      if (!r2 || v2) return;
      let e3 = { duration: 5e3, position: "top", isClosable: true };
      w2(true), await x2({ file: r2, pageId: t2.id, currentPageId: b2?.id });
      let s3 = t2.title, n3 = t2.id, l2 = y2({ title: (0, i.jsxs)(a.f, { children: [(0, i.jsx)(c.O, { id: "93Lf5Z", values: { pageTitle: s3 } }), (0, i.jsx)(en, { unarchivePage: () => m2({ variables: { id: n3 } }).then(() => {
        y2.close(l2);
      }, () => {
        y2.isActive(l2) ? y2.update(l2, { status: "error", title: S.X._({ id: "vW-T-d" }), ...e3 }) : y2({ status: "error", title: S.X._({ id: "vW-T-d" }), ...e3 });
      }) })] }), ...e3 });
      w2(false), R2();
    }, [r2, v2, x2, t2.id, t2.title, b2?.id, y2, m2, R2]);
    return (0, i.jsxs)(M.f, { maxW: "sm", ...n2, children: [(0, i.jsx)(L.f, { icon: (0, i.jsx)(o.f, { icon: l.rp, fixedWidth: true }), onClick: () => {
      r2 && t2 && j2((0, J.W)({ file: r2, pageId: t2.id, panel: "settings", subPanel: "page", source: "docMenuPageSettings" }));
    }, children: s2 ? (0, i.jsx)(c.O, { id: "TUsG77" }) : (0, i.jsx)(c.O, { id: "0IfYlP" }) }), (0, i.jsx)(L.f, { icon: (0, i.jsx)(o.f, { icon: l.Vq, fixedWidth: true }), onClick: e2, children: (0, i.jsx)(c.O, { id: "dHgkT1" }) }), s2 && (0, i.jsx)(eo, { page: t2 }), (0, i.jsx)(z.f, {}), r2?.mainPageId !== t2.id && (0, i.jsx)(L.f, { icon: (0, i.jsx)(o.f, { icon: l.jK, fixedWidth: true }), onClick: T2, children: s2 ? (0, i.jsx)(c.O, { id: "cXoopc" }) : (0, i.jsx)(c.O, { id: "ADueCE" }) }), (0, i.jsx)(H.f, { label: (0, i.jsx)(c.O, { id: "puetAf", values: { MAX_PAGES_PER_FILE: X.MAX_PAGES_PER_FILE } }), isDisabled: !O2, placement: "right", children: (0, i.jsx)(L.f, { icon: (0, i.jsx)(o.f, { icon: l.vf, fixedWidth: true }), onClick: W2, isDisabled: O2, children: (0, i.jsx)(U.f, { children: (0, i.jsx)(c.O, { id: "OjVdwX" }) }) }) }), (0, i.jsx)(L.f, { icon: (0, i.jsx)(Q.f, { isLocked: !P2 }), onClick: k2, isDisabled: !I2, children: (0, i.jsx)(c.O, { id: "RGCCrg" }) }), (0, i.jsx)(z.f, {}), (0, i.jsx)(H.f, { label: (0, i.jsx)(c.O, { id: "kY9Ysy" }), isDisabled: !A2, placement: "right", children: (0, i.jsxs)(L.f, { isDisabled: A2, color: "red.500", icon: (0, i.jsx)(o.f, { icon: l.Bf, fixedWidth: true }), onClick: _2, children: [(0, i.jsx)(c.O, { id: "oSJ3hP" }), (0, i.jsx)(K.f, { isOpen: E2, onClose: R2, page: t2, onDelete: G2, isDeleting: v2 })] }) })] });
  }, eo = ({ page: e2 }) => {
    let t2 = (0, g.g)(er.Q), { publishDoc: s2, isPublishing: r2 } = (0, es.f)({ doc: e2, site: t2, path: e2.path }), [a2, { loading: n2 }] = (0, p.np)(), d2 = (0, et.j)(), x2 = (0, N.f)();
    return d2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(z.f, {}), (0, i.jsx)(L.f, { isDisabled: e2.offline || r2, icon: (0, i.jsx)(o.f, { icon: l.Iw, fixedWidth: true }), onClick: s2, children: (0, i.jsxs)(G.f, { direction: "row", w: "100%", justify: "space-between", align: "center", children: [(0, i.jsx)(c.O, { id: "jNnwuI" }), r2 && (0, i.jsx)(F.f, { size: "xs" })] }) }), (0, i.jsxs)(L.f, { icon: (0, i.jsx)(o.f, { icon: e2.offline ? l.vB : l.hw, fixedWidth: true }), onClick: () => {
      a2({ variables: { id: e2.id, offline: !e2.offline } }).then(() => {
        e2.offline ? x2({ title: (0, i.jsx)(c.O, { id: "BePqlL" }), description: (0, i.jsx)(c.O, { id: "JVmuoz" }), status: "success", isClosable: true }) : x2({ title: (0, i.jsx)(c.O, { id: "w6wiSt" }), description: (0, i.jsx)(c.O, { id: "hsuccU" }), status: "info", isClosable: true });
      }, () => {
        x2({ title: (0, i.jsx)(c.O, { id: "9nDA0c" }), status: "error" });
      });
    }, children: [e2.offline ? (0, i.jsx)(c.O, { id: "i_zQgj" }) : (0, i.jsx)(c.O, { id: "ySCSAn" }), n2 && (0, i.jsx)(F.f, { size: "xs" })] })] }) : null;
  }, ed = ({ onRenamePageClick: e2, page: s2, hasSiteEnabled: r2, file: a2, ...n2 }) => {
    let d2 = s2.archived;
    return (0, i.jsx)(w.k, { children: ({ isOpen: c2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(y.f, { "data-id": "sidebar-item-menu-button", ms: 3, as: v.f, variant: "ghost", size: "xs", "aria-label": d2 ? S.X._({ id: "gFjFNO" }) : S.X._({ id: "gAmP0l" }), icon: (0, i.jsx)(t.f, { transitionProperty: "common", transitionDuration: "normal", _groupHover: { opacity: 1 }, _hover: { opacity: 1 }, _active: { opacity: 1 }, opacity: +!!c2, children: (0, i.jsx)(o.f, { icon: l.vm, fixedWidth: true }) }), ...n2 }), (0, i.jsx)(O.f, { children: d2 ? (0, i.jsx)(R.f, { "data-id": "sidebar-item-menu-list", page: s2, file: a2 }) : (0, i.jsx)(el, { "data-id": "sidebar-item-menu-list", onRenamePageClick: e2, page: s2, hasSiteEnabled: r2, file: a2 }) })] }) });
  }, ec = ({ page: e2, isMainPage: s2, isSelected: r2, hasSiteEnabled: a2, canEdit: n2, editorCtx: d2, file: c2, onSelect: x2, ref: p2 }) => {
    let h2 = e2?.id, g2 = e2.archived, m2 = (0, D.K)({ docId: h2 }), u2 = (0, f.useRef)(null), [j2, b2] = (0, f.useState)(false), A2 = (0, W.f)(e2), v2 = (0, T.f)({ editorCtx: d2, page: e2 }), [w2] = (0, E.f)(v2), y2 = (0, f.useCallback)((i2) => {
      b2(false), w2(e2, i2);
    }, [e2, w2]);
    (0, f.useEffect)(() => {
      if (!r2 || !u2?.current) return;
      let { inView: e3 } = (0, _.t)(u2.current) || {};
      e3 || u2.current.scrollIntoView();
    }, [r2]);
    let O2 = r2 || g2 ? {} : { as: I.default, href: m2, shallow: true };
    return (0, i.jsx)(t.f, { ...O2, draggable: false, onClick: (e3) => {
      if (e3.target instanceof Element) {
        if (e3.target.closest('[data-id="sidebar-item-menu-button"]')) return void e3.preventDefault();
        if (e3.target.closest('[data-id="sidebar-item-menu-list"]')) {
          e3.preventDefault(), e3.stopPropagation();
          return;
        }
        !x2 || r2 || g2 || x2();
      }
    }, children: (0, i.jsxs)(k.f, { ref: (e3) => {
      u2.current = e3, p2 && (p2.current = e3);
    }, isSelected: !g2 && r2, alignItems: a2 && !g2 ? "start" : "center", role: "group", cursor: g2 ? "default" : void 0, _hover: g2 ? { bg: "transparent" } : void 0, children: [(0, i.jsx)(t.f, { children: g2 ? (0, i.jsx)(o.f, { icon: l.vB, fixedWidth: true }) : (0, i.jsx)(P.f, { isMainPage: s2, isLoading: false, isSelected: r2 }) }), g2 ? (0, i.jsx)(t.f, { flexGrow: 2, maxW: "75%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "sm", children: e2.title }) : (0, i.jsx)(C.f, { pageTitle: e2.title, isDirty: A2, flexGrow: 2, maxW: "75%", path: a2 ? e2.path : void 0, isEditing: j2, setIsEditing: n2 ? b2 : void 0, onEditSubmit: n2 ? y2 : void 0, isSelected: !!r2 }), n2 && (0, i.jsx)(ed, { hasSiteEnabled: a2, page: e2, file: c2, onRenamePageClick: () => {
      b2(true);
    }, alignSelf: "center" })] }) });
  }, ex = ({ onDragStart: e2, onDragEnd: t2, disableDrag: s2 = false, ...r2 }) => {
    let { page: a2 } = r2, n2 = (0, A.f)(), l2 = (0, f.useRef)(false), o2 = (e3) => {
      s2 || (l2.current = false, n2.start(e3));
    };
    return (0, i.jsxs)(b.f.Item, { as: "div", value: a2.id, drag: !s2 && "y", dragListener: false, dragControls: n2, onDragStart: () => {
      l2.current = true, e2(a2.id);
    }, onDragEnd: () => {
      t2(), setTimeout(() => {
        l2.current = false;
      }, 0);
    }, onPointerDown: (e3) => {
      "touch" === e3.pointerType || e3.target.closest("input, button") || o2(e3);
    }, onClickCapture: (e3) => {
      l2.current && (l2.current = false, e3.preventDefault(), e3.stopPropagation());
    }, transition: { type: "tween", duration: 0.15, ease: "easeOut" }, dragTransition: { bounceStiffness: 2e3, bounceDamping: 1e4 }, style: { position: "relative", cursor: s2 ? void 0 : "grab", userSelect: "none" }, "data-type": "dnd-wrapper", children: [!s2 && (0, i.jsx)(ef, { onPointerDown: (e3) => {
      "touch" === e3.pointerType && o2(e3);
    } }), (0, i.jsx)(ec, { ...r2 })] });
  }, ef = ({ onPointerDown: e2 }) => {
    let { tab: { color: s2 } } = (0, j.T)("Tabs", { variant: "soft-rounded" });
    return (0, i.jsx)(t.f, { alignSelf: "stretch", alignItems: "flex-start", onClick: (e3) => e3.preventDefault(), onPointerDown: e2, cursor: "grab", position: "absolute", width: 4, top: 0, bottom: 0, ps: 1, pt: 1, color: s2, insetStart: 0, fontSize: "0.8em", transitionProperty: "opacity", transitionDuration: "normal", opacity: 0, _hover: { opacity: 1 }, sx: { touchAction: "none", "@media (hover: none)": { opacity: 0.7 }, "[data-type=dnd-wrapper]:hover &:not(:hover)": { opacity: 0.7 } }, children: (0, i.jsx)(t.f, { as: o.f, icon: l.SR, transform: "translate(3px, calc(50% - 1px))" }) });
  }, ep = (0, s.f)((0, f.forwardRef)(function(e2, t2) {
    return (0, i.jsx)(x.f.Group, { as: "div", ref: t2, ...e2 });
  }));
  e.s(["f", 0, ({ file: e2, currentPageId: s2, canEdit: x2, hasSiteEnabled: j2, editorCtx: b2, onSelect: A2, isGenerating: v2 }) => {
    let w2 = (0, g.g)(h.D), [y2, O2] = (0, f.useState)(false), S2 = (0, u.C)(), [I2, { loading: C2 }] = (0, p.dd)(), P2 = e2.pages, { online: k2, offline: T2 } = (0, m.N)(e2), W2 = k2.find((i2) => i2.id === e2.mainPageId), E2 = (0, f.useMemo)(() => k2.filter((i2) => i2.id !== e2.mainPageId), [k2, e2.mainPageId]), [_2, D2] = (0, f.useState)(null), R2 = (0, f.useRef)(null), [G2, z2] = (0, f.useState)(null), L2 = (0, f.useMemo)(() => {
      let e3 = E2.find((e4) => e4.id === G2);
      if (!_2 || !e3) return E2;
      let i2 = E2.filter((i3) => i3.id !== e3.id), t2 = _2.slice(0, _2.indexOf(e3.id)), s3 = i2.findLastIndex((e4) => t2.includes(e4.id));
      return i2.splice(s3 + 1, 0, e3), i2;
    }, [_2, G2, E2]), M2 = (0, f.useCallback)((i2, t2, s3) => {
      let r2, a2;
      if (!x2) return;
      if (new Set(P2.map((e3) => e3.pageOrder)).size !== P2.length) {
        let r3 = P2.filter((e3) => e3.id !== i2).map((e3) => e3.id), a3 = r3.findIndex((e3) => e3 === t2);
        return r3.splice(a3 + +("after" === s3), 0, i2), I2({ variables: { fileId: e2.id, pages: r3, bounds: {} }, optimisticResponse: { reorderPages: { id: e2.id, __typename: "File", pages: [...r3, ...w2.map((e3) => e3.id)].map((e3, i3) => ({ id: e3, pageOrder: i3, __typename: "Page" })) } } });
      }
      let n2 = {}, l2 = P2.findIndex((e3) => e3.id === t2);
      return ("before" === s3 && (l2 -= 1), l2 >= P2.length) ? void console.error("Invalid anchor", l2) : (l2 >= 0 && (a2 = P2.at(l2), n2.after = a2?.id), l2 < P2.length - 1 && (r2 = P2.at(l2 + 1), n2.before = r2?.id), n2.after || n2.before) ? r2?.id !== i2 && a2?.id !== i2 ? I2({ variables: { fileId: e2.id, pages: [i2], bounds: n2 }, optimisticResponse: { reorderPages: { id: e2.id, __typename: "File", pages: [...P2, ...w2].map((e3) => ({ id: e3.id, pageOrder: e3.id === i2 ? a2 ? a2.pageOrder + 1e-7 : r2 ? r2.pageOrder - 1e-7 : 0 : e3.pageOrder, __typename: "Page" })) } } }) : void 0 : void console.error("Cannot compute bounds");
    }, [P2, w2, e2.id, x2, I2]), F2 = (0, f.useCallback)((e3) => {
      R2.current = e3, z2(e3);
    }, []), U2 = (0, f.useCallback)(() => {
      let e3 = R2.current;
      R2.current = null;
      let i2 = _2 ? L2.map((e4) => e4.id) : null, t2 = i2?.indexOf(e3 ?? "") ?? -1, s3 = null !== i2 && i2.some((e4, i3) => e4 !== E2[i3]?.id);
      if (!e3 || !i2 || t2 < 0 || !s3) {
        D2(null), z2(null);
        return;
      }
      let r2 = t2 > 0 ? i2[t2 - 1] : W2?.id, a2 = r2 ? M2(e3, r2, "after") : M2(e3, i2[t2 + 1], "before");
      if (!a2) {
        D2(null), z2(null);
        return;
      }
      a2.finally(() => {
        D2(null), z2(null);
      });
    }, [_2, L2, W2, E2, M2]), H2 = C2 || !!v2;
    return (0, i.jsxs)(t.f, { position: "relative", children: [v2 && (0, i.jsx)(t.f, { position: "absolute", inset: 0, zIndex: 1, cursor: "not-allowed" }), (0, i.jsxs)(n.f, { spacing: 2, w: "100%", children: [x2 ? (0, i.jsxs)(n.f, { spacing: 1, children: [W2 && (0, i.jsx)(ec, { page: W2, isMainPage: true, isSelected: W2.id === s2, hasSiteEnabled: j2, canEdit: x2, editorCtx: b2, file: e2 }), (0, i.jsx)(ep, { axis: "y", values: L2.map((e3) => e3.id), onReorder: D2, display: "flex", flexDirection: "column", gap: 1, children: L2.map((t2) => (0, i.jsx)(ex, { page: t2, isMainPage: false, isSelected: t2.id === s2, hasSiteEnabled: j2, canEdit: x2, editorCtx: b2, file: e2, disableDrag: H2, onDragStart: F2, onDragEnd: U2 }, t2.id)) })] }) : (0, i.jsx)(n.f, { spacing: 1, children: k2.map((t2) => (0, i.jsx)(ec, { page: t2, isMainPage: t2.id === e2.mainPageId, isSelected: t2.id === s2, hasSiteEnabled: j2, canEdit: x2, editorCtx: b2, file: e2, onSelect: A2 }, t2.id)) }), T2.length > 0 && x2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(d.f, { textAlign: "start", children: (0, i.jsx)(c.O, { id: "1DdXjE" }) }), (0, i.jsx)(n.f, { spacing: 1, children: T2.map((t2) => (0, i.jsx)(ec, { page: t2, isMainPage: t2.id === e2.mainPageId, isSelected: t2.id === s2, hasSiteEnabled: j2, canEdit: x2, editorCtx: b2, file: e2, onSelect: A2 }, t2.id)) })] }), w2.length > 0 && x2 && (0, i.jsxs)(n.f, { spacing: 1, mt: 3, children: [(0, i.jsxs)(a.f, { cursor: "pointer", onClick: () => O2((e3) => !e3), _hover: { bg: "blackAlpha.50" }, borderRadius: "md", py: 1, pe: 4, userSelect: "none", children: [(0, i.jsx)(d.f, { textAlign: "start", flex: 1, children: (0, i.jsx)(c.O, { id: "TdfEV7" }) }), (0, i.jsx)(t.f, { display: "flex", justifyContent: "center", flexShrink: 0, transitionProperty: "transform", transitionDuration: "normal", transform: y2 ? "rotate(0deg)" : "rotate(-90deg)", color: S2 ? "gray.400" : "gray.500", children: (0, i.jsx)(o.f, { icon: l.dH, fixedWidth: true, size: "xs" }) })] }), (0, i.jsx)(r.f, { in: y2, animateOpacity: true, children: (0, i.jsx)(n.f, { spacing: 1, children: w2.map((t2) => (0, i.jsx)(ec, { page: t2, isMainPage: false, isSelected: false, hasSiteEnabled: j2, canEdit: x2, editorCtx: b2, file: e2, onSelect: A2 }, t2.id)) }) })] })] })] });
  }], 691755);
}, 721886, 908369, (e) => {
  "use strict";
  var i = e.i(391398);
  e.i(828525);
  var t = e.i(876533), s = e.i(478795), r = e.i(82050), a = e.i(440721), n = e.i(418755), l = e.i(218945), o = e.i(865799), d = e.i(24790), c = e.i(555145), x = e.i(344233), f = e.i(721455), p = e.i(148318), h = e.i(932786), g = e.i(285042), m = e.i(704273), u = e.i(935020), j = e.i(864860), b = e.i(918228), A = e.i(887527), v = e.i(620020), w = e.i(524473), y = e.i(575084), O = e.i(541075), S = e.i(896620), I = e.i(78608), C = e.i(38725), P = e.i(358280), k = e.i(408122), T = e.i(191788), W = e.i(594387), E = e.i(195697), _ = e.i(44850), D = e.i(704522), R = e.i(749e3), G = e.i(47735), z = e.i(179261), L = e.i(81882), M = e.i(372764), F = e.i(551880);
  e.i(910287);
  var U = e.i(88279), H = e.i(640512), B = e.i(605476), V = e.i(528811), N = e.i(691755);
  let X = ({ file: e2, isSite: t2, isOpen: s2, onClose: r2, onOpen: a2, isGenerating: l2, currentDocId: d2 }) => {
    let I2 = (0, v.f)(), _2 = (0, n.g)(F.Fk), R2 = (0, n.g)(F.VA), G2 = (0, D.f)(), [z2, U2] = (0, T.useState)(false), V2 = e2.pages.length + (e2.archivedPages?.length || 0) >= C.MAX_PAGES_PER_FILE, N2 = (0, W.L)(), { onOpenHostAgent: X2 } = (0, L.x)(), Q2 = !!(N2 && X2), K2 = Q2 || !R2, Y2 = (0, T.useCallback)(() => {
      if (N2 && X2) {
        if (!d2) return;
        let i2 = (0, B.f)(e2, d2);
        X2(), requestAnimationFrame(() => requestAnimationFrame(() => N2.prefillComposer(i2, (0, E.f)(i2))));
        return;
      }
      a2();
    }, [N2, d2, e2, a2, X2]), q = (0, T.useCallback)(() => {
      U2(true), G2({ path: "/untitled", title: k.X._({ id: "kveQAJ" }), titleEdited: false, file: e2, isSite: t2, format: _2.format || void 0, docSettings: (0, M.A)(_2), canvasCards: Q2 || R2 }).catch((e3) => {
        console.error("[AddPageMenu] add page failed", e3), I2({ title: k.X._({ id: "4O1sSt" }), position: "top", status: "error", isClosable: true });
      }).finally(() => {
        U2(false);
      });
    }, [G2, _2, e2, Q2, R2, t2, I2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(f.k, { children: [(0, i.jsx)(S.f, { label: l2 ? (0, i.jsx)(P.O, { id: "mDy5O0" }) : V2 ? (0, i.jsx)(P.O, { id: "Z7m-mG", values: { MAX_PAGES_PER_FILE: C.MAX_PAGES_PER_FILE } }) : (0, i.jsx)(P.O, { id: "yLRlZm" }), children: (0, i.jsx)(p.f, { as: x.f, isRound: true, size: "xs", isLoading: z2, isDisabled: V2 || l2, onFocus: (e3) => e3.preventDefault(), "data-testid": "add-page", icon: (0, i.jsx)(O.f, { icon: w.$E }) }) }), (0, i.jsx)(u.f, { children: (0, i.jsx)(m.f, { maxW: 80, zIndex: "tooltip", children: (0, i.jsxs)(h.f, { title: k.X._({ id: "yLRlZm" }), children: [(0, i.jsx)(g.f, { icon: (0, i.jsx)(O.f, { icon: w.$E, fixedWidth: true }), onClick: q, children: (0, i.jsxs)(b.f, { spacing: 0, children: [(0, i.jsx)(A.f, { children: (0, i.jsx)(P.O, { id: "SSZKB9" }) }), (0, i.jsx)(A.f, { fontSize: "xs", color: "gray.500", children: (0, i.jsx)(P.O, { id: "S65lUr" }) })] }) }), K2 && (0, i.jsx)(g.f, { icon: (0, i.jsx)(O.f, { icon: y.zz, fixedWidth: true }), onClick: Y2, children: (0, i.jsxs)(c.f, { align: "flex-start", children: [(0, i.jsxs)(b.f, { spacing: 0, children: [(0, i.jsx)(A.f, { children: (0, i.jsx)(P.O, { id: "OppH33" }) }), (0, i.jsx)(A.f, { fontSize: "xs", color: "gray.500", children: (0, i.jsx)(P.O, { id: "P_o-t-" }) })] }), (0, i.jsx)(j.f, {}), (0, i.jsx)(o.f, { h: "fit-content", colorScheme: "blue", ms: 2, children: (0, i.jsx)(P.O, { id: "jsQZMk" }) })] }) })] }) }) })] }), !Q2 && (0, i.jsx)(H.f, { isOpen: s2, onClose: r2 })] });
  }, Q = ({ onClose: e2, file: t2, currentPageId: s2 }) => {
    let a2 = (0, n.g)(r.K), l2 = (0, R.f)("edit", t2), o2 = (0, U.U)(), x2 = (0, n.g)((0, _.Z)(o2?.docId)), { online: f2 } = (0, z.N)(t2), p2 = f2.length > 0, { isOpen: h2, onClose: g2, onOpen: m2 } = (0, G.f)({ id: "add-page-ai-modal" });
    return t2 ? (0, i.jsxs)(b.f, { spacing: 2, w: "100%", children: [(0, i.jsxs)(c.f, { children: [(0, i.jsx)(I.f, { textAlign: "start", flex: 1, children: (0, i.jsx)(P.O, { id: "wRR604" }) }), l2 && (0, i.jsx)(X, { isOpen: h2, onOpen: m2, onClose: g2, isSite: a2, file: t2, isGenerating: x2, currentDocId: o2?.docId }), (0, i.jsx)(S.f, { label: (0, i.jsx)(P.O, { id: "PJfMyC" }), children: (0, i.jsx)(d.f, { onClick: e2 }) })] }), !p2 && (0, i.jsx)(V.f, {}), (0, i.jsx)(N.f, { file: t2, currentPageId: s2, canEdit: l2, hasSiteEnabled: a2, editorCtx: o2, isGenerating: x2 })] }) : null;
  }, K = ({ onPanelClose: e2, file: t2, currentPageId: s2 }) => (0, i.jsx)(Q, { onClose: e2, file: t2, currentPageId: s2 }), Y = ({ closePanel: e2 }) => {
    let o2 = (0, l.C)(), d2 = (0, n.g)(r.o), c2 = (0, s.n)(d2), x2 = (0, n.g)(r.I);
    return (0, i.jsx)(t.f, { isDark: o2, children: (0, i.jsx)(a.f, { bg: o2 ? "elevation.3" : "white", borderRight: "1px solid", borderColor: o2 ? "gray.800" : "gray.200", "data-panelid": "pages-panel", overflowX: "hidden", px: 4, pt: 4, children: c2 && (0, i.jsx)(K, { onPanelClose: e2, file: d2, currentPageId: x2?.id }) }) });
  };
  Y.panelPosition = "left", Y.panelName = "pages", e.s(["f", 0, Y], 721886), e.s(["f", 0, ({ canEditFile: e2, hasMultiplePages: i2, isTemplate: t2, isPresentMode: s2 }) => (e2 || i2) && !t2 && !s2], 908369);
}, 38725, (e, i, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), t.MAX_PAGES_PER_FILE = void 0, t.MAX_PAGES_PER_FILE = 250;
}]);
