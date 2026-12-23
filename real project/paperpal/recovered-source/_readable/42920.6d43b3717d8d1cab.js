"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[42920], { 8648: (e, t, i) => {
  i.d(t, { n: () => u });
  var l = i(80263), n = i(40744), r = i(53239), o = i(16669), a = i(50692), s = i(85753), d = i(77651), c = i(84392);
  let u = (e2) => {
    let { iconUrl: t2, imageUrl: i2, title: a2, description: u2, onClose: S, showCloseIcon: w = true, iconAltText: C, imageAltText: I, sectionName: j, elementName: T, intent: A, isGIF: v = false, buttonText: b, buttonProps: R, onButtonClick: y } = e2, { trackCommonEvent: O } = (0, n._)();
    return (0, r.useEffect)(() => {
      O({ type: "view-to-track-paperpal", elementName: T, sectionName: j });
    }, [O, j, T, A]), (0, l.jsxs)(p, { children: [(0, l.jsx)(m, { isGIF: v, children: (0, l.jsx)(h, { src: i2, alt: null != I ? I : "Info Card Image" }) }), w && S && (0, l.jsx)(g, { variant: "link", onClick: S, "data-test-id": "close-info-card", ariaLabel: "close-icon", css: { color: o.w4.colors.gray11 }, children: (0, l.jsx)(d.I, { name: "faClose", variant: "solid", height: 16, width: 12 }) }), (0, l.jsxs)(x, { children: [(0, l.jsxs)(f, { children: [t2 && (0, l.jsx)(E, { src: t2, alt: null != C ? C : "Info Card Icon" }), (0, l.jsx)(c.H3, { css: { fontSize: "15px" }, children: a2 })] }), (0, l.jsx)(c.P, { css: { fontSize: "14px" }, children: u2 })] }), b && (0, l.jsx)(s.$, { ...R, onClick: y, children: b })] });
  }, p = (0, o.I4)("div", { position: "fixed", bottom: "20px", left: "20px", width: "100%", maxWidth: "256px", zIndex: 1001, border: "1px solid ".concat(o.w4.colors.gray6), borderRadius: (0, a.D)(12), boxShadow: "0px 3.03511px 9.10534px -4.55267px rgba(46, 85, 158, 0.25)", backgroundColor: "white" }), m = (0, o.I4)("div", { display: "flex", backgroundImage: "linear-gradient(180deg, #EEF4FF 0%, #94B4E9 100%)", width: "100%", borderTopLeftRadius: (0, a.D)(12), borderTopRightRadius: (0, a.D)(12), overflow: "hidden", variants: { isGIF: { true: { padding: "30px 14px 0" } } } }), h = (0, o.I4)("img", { width: "100%", height: "auto", objectFit: "cover" }), x = (0, o.I4)("div", { padding: "16px 12px", width: "100%" }), f = (0, o.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(8), marginBottom: "9px" }), E = (0, o.I4)("img", { width: "25px", height: "25px" }), g = (0, o.I4)(s.$, { position: "absolute", top: "8px", right: "8px" });
}, 42920: (e, t, i) => {
  i.r(t), i.d(t, { EditorInfoCardAndModal: () => ef });
  var l = i(80263), n = i(51850), r = i(94999), o = i(86040), a = i(9909), s = i(77651), d = i(8648), c = i(16669), u = i(85753), p = i(647), m = i(81215), h = i.n(m), x = i(48883), f = i(53239), E = i(11445), g = i(78773), S = i(68579), w = i(40744), C = i(89301), I = i(52523);
  let j = E.z.string();
  var T = i(78370);
  let A = (e2, t2) => {
    let { webApiClient: i2 } = (0, T.p)(), l2 = (function(e3) {
      let t3 = (0, g.useQueryClient)();
      return { upload: async (i3) => {
        let l3 = new FormData(), n3 = "/api/v1/tiptap/import";
        i3.autoHealthCheck && (n3 += "?autoHealthCheck=".concat(i3.autoHealthCheck)), "string" != typeof i3.file && l3.append("file", i3.file), i3.documentId && l3.append("documentId", i3.documentId);
        let r3 = await e3.post(n3, l3).then(j.parse);
        return i3.autoHealthCheck && t3.invalidateQueries(["capabilities"]), r3;
      } };
    })(i2), { mutateAsync: n2 } = (0, g.useMutation)({ mutationFn: l2.upload, retry: false }), { navigateTo: r2 } = (0, S.G)(), [o2, a2] = (0, f.useState)(I.BS.IDLE), [s2, d2] = (0, f.useState)(""), { trackCommonEvent: c2 } = (0, w._)(), u2 = (0, g.useQueryClient)(), p2 = (0, f.useCallback)((i3, l3, n3, r3, o3) => {
      let a3 = { Success: l3, message: i3, userId: "logged in" === e2.name ? e2.user.ssoUserId : 0, feature: t2, fileName: null != n3 ? n3 : "", fileType: null != r3 ? r3 : "", fileSizeInBytes: null != o3 ? o3 : 0 };
      c2(l3 ? { type: "file-upload", ...a3 } : { type: "file-upload-failed", ...a3 });
    }, [e2, c2, t2]);
    return { upload: (0, f.useCallback)(async (e3, t3, i3) => {
      if (o2 !== I.BS.LOADING) {
        s2 && d2(""), a2(I.BS.LOADING);
        try {
          let l3 = await n2({ file: e3, documentId: t3, autoHealthCheck: i3 });
          a2(I.BS.SUCCESS), p2("File uploaded successfully", true, null == e3 ? void 0 : e3.name, null == e3 ? void 0 : e3.type, null == e3 ? void 0 : e3.size), t3 ? u2.invalidateQueries({ queryKey: ["drafts"] }) : r2("/drafts/".concat(l3));
        } catch (i4) {
          a2(I.BS.ERROR);
          let t4 = (0, C.F)(i4);
          d2(t4.errorReason || I.uU), p2(t4.errorReason, false, null == e3 ? void 0 : e3.name, null == e3 ? void 0 : e3.type, null == e3 ? void 0 : e3.size), console.error("TipTap Error: Error occurred while uploading file", JSON.stringify(i4));
          return;
        }
      }
    }, [o2, s2, p2, n2, r2, u2]), uploadState: o2, setUploadState: a2, errorReason: s2 };
  };
  var v = i(60522), b = i(32946), R = i(20417), y = i(26723), O = i(66381), k = i(72619), _ = i(8126), P = i(94956), U = i(23965), L = i(38506), N = i(84392), M = i(11757), F = i(50692), G = i(8043), D = i(31974), B = i(13037), Y = i(78407);
  let z = (e2) => {
    let { t: t2 } = (0, R.B)("edit-core"), [i2, l2] = (0, f.useState)(null), [n2, r2] = (0, f.useState)(void 0), { showToast: o2 } = (0, Y._)(), a2 = () => {
      if (n2 || i2) {
        let e3 = document.getElementById("keep-writing-file-upload");
        e3 && (e3.value = ""), l2(null), r2(void 0);
      }
    };
    return { file: i2, resetFileUpload: a2, fileSizeValidation: n2, handleFileChange: (i3) => {
      if (a2(), i3) {
        if (B._8.includes(i3.type)) {
          if (i3.size > 26214400) {
            r2({ errorCode: "FILE_SIZE", errorReason: "File size shouldn't exceed 25 MB." });
            let i4 = window.innerWidth <= 300, l3 = { position: "fixed", ...e2 ? { bottom: "20px", left: "50%", transform: "translateX(-50%)" } : { left: "auto", top: i4 ? "70%" : "90%", right: i4 ? 20 : 100, bottom: "auto" } };
            o2({ color: "danger", title: t2("file_size_error", "File size shouldn't exceed 25 MB."), style: l3 });
            return;
          }
          l2(i3);
          return;
        }
        if (!B._8.includes(i3.type)) {
          r2({ errorCode: "FILE_SIZE", errorReason: "File type not supported." }), o2({ color: "danger", title: "File type not supported." });
          return;
        }
      }
    } };
  };
  var H = i(92267), W = i(25943), Q = i(52344), V = i(92019), K = i(95642), J = i(7604), Z = i(30846), $ = i(35405), X = i(72090), q = i(10676), ee = i(23935), et = i(42875), ei = i(60078), el = i(36495), en = i(87173), er = i(10500), eo = i(77205), ea = i(76700), es = i(26613), ed = i(63864);
  let ec = (e2) => {
    let { setCustomInstruction: t2, selectedOption: i2, textAreaKey: n2, placeholder: r2, customInstruction: o2, handlePromptSubmit: a2, statWithPromptTooltip: d2 } = e2, [c2, u2] = (0, f.useState)(true), { files: p2, fileCitationInfo: m2 } = (0, L.v)(), h2 = (0, ea.QM)(), { isMobileWeb: x2 } = (0, er.m)(), { productName: E2, isExtension: g2 } = (0, eo.Gz)(), S2 = (0, eo.R3)(), w2 = (0, f.useMemo)(() => Object.values(p2).length, [p2]), C2 = (0, f.useMemo)(() => {
      let e3 = [B.ki.Enum.DRAFT_LITERATURE_REVIEW, B.ki.Enum.EXTRACT_KEY_TAKEAWAYS, B.ki.Enum.DRAFT_OUTLINE], t3 = [B.ki.Enum.WRITE_PARAGRAPH, B.ki.Enum.WRITE_IDEA, B.ki.Enum.THESIS_STATEMENT], i3 = new Set(w2 ? e3 : t3);
      return h2.filter((e4) => i3.has(e4.type));
    }, [w2]), I2 = (0, f.useCallback)((e3) => {
      a2(e3, m2);
    }, [m2, a2]);
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(es.jJ, { setCustomInstruction: t2, placeholderValue: r2, customInstruction: o2, setContextType: () => {
    }, onSubmit: I2, customUploadTooltip: d2, isLoading: false, isPromptModal: true, isFileAtttached: w2 > 0, setShowPreDefindedPrompts: u2, isMobileWeb: x2, productName: E2, isExtension: g2, domainConfig: S2 }, "".concat(i2, "-").concat(n2)), c2 && (0, l.jsx)(en.CI, { children: C2.map((e3) => e3.showInMenu && (0, l.jsxs)(en.oE, { onClick: () => {
      t2(e3.prompt);
    }, "data-test-id": "keep-writing-menu-item-".concat(e3.type), trackingProperties: { CTALabel: e3.label }, color: "secondary", size: "small", children: [(0, l.jsx)(ed.HM, { children: (0, l.jsx)(s.I, { name: "penLine", variant: "light", height: 12, width: 12 }) }), (0, l.jsx)(ed.u6, { children: e3.label })] }, e3.type)) })] });
  }, eu = ["application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/pdf", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], ep = (e2) => {
    let { configuration: t2 } = e2;
    return (0, l.jsx)(G.a, { config: t2, type: "template", children: (0, l.jsx)(em, { ...e2 }) });
  }, em = (e2) => {
    var t2, i2;
    let { onClose: n2, documentId: r2, sessionId: o2, baseUrl: a2, intent: d2, subjectAreas: u2, configuration: p2, onOutlineCreated: m2 } = e2, [h2, E2] = (0, f.useState)(1), [g2, w2] = (0, f.useState)(null), [C2, I2] = (0, f.useState)(""), [j2, T2] = (0, f.useState)((function(e10) {
      return "Explore" === e10 ? ei.cY.LANGUAGE : "Help me Write" === e10 ? ei.cY.OUTLINE : ei.cY.PROMPT;
    })(d2)), [B2, Y2] = (0, f.useState)(null), [er2, eo2] = (0, f.useState)(false), [ea2, es2] = (0, f.useState)(0), { customInstruction: ed2, setCustomInstruction: ep2 } = (0, D.L)(o2, a2), { file: em2, resetFileUpload: eh2 } = z(true), { authState: ex2 } = (0, x.Z)(), ef2 = (0, el.M)(), eE2 = (0, H.g2)(), eg = (0, f.useRef)(false), [eS, ew] = (0, f.useState)(false), { file: eC, resetFileUpload: eI, handleFileChange: ej, fileSizeValidation: eT } = (0, b.l)({ fileSize: 10, supportedFileType: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"] }), { upload: eA, uploadState: ev, setUploadState: eb, errorReason: eR } = A(ex2, "UPLOAD-FROM-INTENT-POPUP"), { t: ey } = (0, R.B)(), eO = (0, ei.u0)(), ek = (0, ei.MX)(), { file: e_, fileRef: eP, resetFileUpload: eU, handleFileChange: eL, fileSizeValidation: eN } = (0, b.l)({ supportedFileType: eu }), eM = em2 ? (0, _.N)(em2.name, 20) : void 0, { streamingProps: { resultHistory: eF, validationError: eG, isLoading: eD, isStreaming: eB }, onGenerate: eY, handleReplace: ez } = (0, G.$)(), eH = Array.isArray(u2) ? u2.join(", ") : u2 || "", eW = (0, J.mN)({ defaultValues: { subjectArea: eH || "" } }), { register: eQ, formState: { errors: eV }, handleSubmit: eK, watch: eJ } = eW, { documentCitationStyle: eZ } = (0, v.B)(r2), { editor: e$ } = (0, Z.R1)(), [eX, eq] = (0, f.useState)(false), e0 = (0, f.useMemo)(() => ev === y.B.SUCCESS, [ev]), e1 = (0, f.useMemo)(() => (ev === y.B.LOADING || e0 && !eX) && !eS, [eX, eS, e0, ev]), { progress: e22, setProgress: e4, setTimeRemaining: e5, timeRemaining: e6, hasStartedProgressRef: e3, cleanupProgressTimers: e7 } = (0, et.p)(e1), e9 = (0, f.useCallback)(() => {
      eI(), ep2(""), eb(y.B.IDLE), es2((e10) => e10 + 1), eq(false), ew(false), e4(0), e5(120), e7(), e3.current = false;
    }, [eI, ep2, eb, e4, e5, e7, e3]), { updateRoute: e8, query: te } = (0, S.G)(), tt = (0, f.useMemo)(() => ed2.trim().split(/\s+/).filter(Boolean).length, [ed2]), ti = tt < 2 || tt > 500;
    (0, f.useEffect)(() => {
      j2 === ei.cY.LANGUAGE && eC && eA(eC, r2);
    }, [eC, r2, j2]);
    let tl = (0, f.useCallback)(() => {
      e9(), n2();
    }, [e9, n2]);
    (0, f.useEffect)(() => {
      (ev !== y.B.IDLE || eT) && (ep2(""), es2((e10) => e10 + 1));
    }, [ep2, ev, eT]);
    let tn = (0, f.useCallback)((e10) => {
      I2(e10), window.dispatchEvent(new CustomEvent(H.fH.ARTICLE_TYPE_SELECTED, { detail: e10 }));
    }, []), tr = eJ("subjectArea"), to = !C2.trim() || !tr.trim() || !!g2;
    (0, f.useEffect)(() => {
      let e10 = RegExp("[\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}]", "u");
      tr.split(",").map((e11) => e11.trim()).filter(Boolean).reduce((t3, i3) => e10.test(i3) ? t3 + i3.split(/[/、，,\s]+/).filter(Boolean).length : t3 + i3.split(/\s+/).filter(Boolean).length, 0) > 5 ? w2("Maximum ".concat(5, " words allowed.")) : w2(null);
    }, [tr]);
    let ta = (0, f.useCallback)((e10) => {
      T2(e10), eI(), eh2(), ep2(""), es2((e11) => e11 + 1);
    }, [eI, eh2, ep2]), ts = (0, f.useCallback)(async (e10, t3) => {
      let i3 = { prompt: ed2 || e10 };
      if (j2 === ei.cY.LANGUAGE) {
        document.dispatchEvent(new CustomEvent($.a.LANGUAGE_PROMPT_SUBMITTED, { detail: i3 })), n2();
        return;
      }
      if (ti && !e10) Y2(ey("prompt_invalid_error", "Please ensure your text is between 1-500 words"));
      else if (i3.prompt.trim()) {
        if (j2 === ei.cY.RESEARCH_QUESTION) {
          await e8(void 0, { ...te, ...{ tab: "research", generate: i3.prompt } }), n2();
          return;
        }
        let { tab: e11, ...l2 } = te;
        await e8(void 0, l2, true), n2(), setTimeout(async () => {
          await e8("write", void 0, true), t3 && (i3.fileCitationInfo = t3), window.dispatchEvent(new CustomEvent(W.N.PROMPT_SUBMITTED, { detail: i3 }));
        }, 100);
      }
    }, [ed2, j2, ti, n2, e8, em2, te]), td = async () => {
      eK(async (e10) => {
        let t3 = "outlineCreated-".concat(r2), i3 = Date.now() + 6048e5;
        localStorage.setItem(t3, JSON.stringify({ value: true, expiry: i3 })), p2.setFeatureTipSeen("research-and-cite", true), eY({ feature: O.O5.OUTLINES, inputParams: { file: e_, sessionId: p2.sessionId, articleType: C2, subjectArea: e10.subjectArea, description: e10.describeResearchArticle }, title: C2 });
      })();
    };
    return (0, f.useEffect)(() => {
      eX || !e$ || e$.isEmpty || eq(true);
    }, [e$, eX, e9]), (0, f.useEffect)(() => {
      let e10 = null == eF ? void 0 : eF[C2];
      if (!e10 || 0 === e10.results.length) return;
      let t3 = e10.results[e10.index];
      if (!(null == t3 ? void 0 : t3.response)) return;
      let i3 = t3.response;
      eg.current || eB || !(i3.length > 0) || (ez(O.O5.OUTLINES, { ...t3, response: i3 }), n2(), e8(void 0, { ...te, tab: ef2 ? "write" : "research", documentId: r2 }, true), null == m2 || m2(), eg.current = true);
    }, [eF, C2, eB, ez, n2, e8, te, r2, m2, ef2]), (0, f.useEffect)(() => {
      if (ev === y.B.SUCCESS && !eX) {
        let e10 = setTimeout(() => {
          ew(true);
        }, 12e4);
        return () => clearTimeout(e10);
      }
    }, [ev, eX]), (0, l.jsx)(en.hJ, { children: (0, l.jsxs)(en.Bs, { "data-test-id": "Explore" === d2 ? "explore-modal" : "help-me-writing-modal", children: [(0, l.jsxs)(en.Y9, { children: [(0, l.jsxs)(en.hE, { children: ["\u270D\uFE0F", " ", "Explore" === d2 ? "Explore our top features in seconds!" : ey("kick_start_your_writing", "Kick-Start Your Writing")] }), (0, l.jsx)(P.w, { style: { cursor: "pointer" }, width: 14, height: 14, color: "#5D6A81", onClick: async () => {
      n2(), "Help me Write" === d2 && ("outline" === j2 ? await e8("Outlines") : await e8("write"));
    }, "data-test-id": "Explore" === d2 ? "explore-modal-close-button" : "help-me-writing-modal-close-button" })] }), (0, l.jsx)(U.h, { height: 20 }), (0, l.jsxs)(en.zE, { children: ["Explore" === d2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(en.m_, { onClick: () => ta(ei.cY.LANGUAGE), selected: j2 === ei.cY.LANGUAGE, "data-test-id": "explore-menu-language-prompt", children: "Check Language" }), !ef2 && (0, l.jsx)(en.m_, { onClick: () => ta(ei.cY.RESEARCH_QUESTION), selected: j2 === ei.cY.RESEARCH_QUESTION, "data-test-id": "explore-menu-ask-research-question", children: "Ask a Research Question" })] }), "Help me Write" === d2 ? (() => {
      let e10 = (0, l.jsx)(en.m_, { onClick: () => ta(ei.cY.PROMPT), selected: j2 === ei.cY.PROMPT, "data-test-id": "help-me-writing-menu-start-with-prompt", children: ey("start_with_prompt", "Start with Prompt") }), t3 = (0, l.jsx)(en.m_, { onClick: () => T2(ei.cY.OUTLINE), selected: j2 === ei.cY.OUTLINE, "data-test-id": "help-me-writing-menu-start-with-outline", children: ey("create_an_outline", "Create an outline") });
      return (0, l.jsxs)(l.Fragment, { children: [t3, e10] });
    })() : (0, l.jsx)(en.m_, { onClick: () => ta(ei.cY.PROMPT), selected: j2 === ei.cY.PROMPT, "data-test-id": "Explore" === d2 ? "explore-menu-write-with-ai" : "help-me-writing-menu-start-with-prompt", children: "Explore" === d2 ? "Write with AI" : ey("start_with_prompt", "Start with Prompt") })] }), (0, l.jsx)(U.h, { height: 20 }), j2 === ei.cY.PROMPT ? (0, l.jsx)(L.o, { maxFiles: 3, feature: O.A9.enum.WRITE, maxTotalFileSize: 78643200, maxFileSize: 26214400, children: (0, l.jsx)(ec, { setCustomInstruction: ep2, selectedOption: j2, placeholder: eO[j2], customInstruction: ed2, handlePromptSubmit: ts, statWithPromptTooltip: ei.Sg, textAreaKey: ea2 }) }) : (j2 === ei.cY.LANGUAGE || j2 === ei.cY.RESEARCH_QUESTION) && (0, l.jsxs)(en.hz, { children: [(0, l.jsx)(W.a, { placeholderValue: eO[j2], customInstruction: ed2, setCustomInstruction: ep2, onSubmit: ts, handleFileChange: j2 === ei.cY.LANGUAGE ? ej : void 0, customUploadTooltip: j2 === ei.cY.LANGUAGE ? ei.Zk : ei.Sg, isLoading: false, isPromptModal: true, file: j2 === ei.cY.LANGUAGE ? eC : em2, resetFileUpload: j2 === ei.cY.LANGUAGE ? eI : eh2, allowDocxUploadOnly: j2 === ei.cY.LANGUAGE, error: B2, setError: Y2 }, "".concat(j2, "-").concat(ea2)), (0, l.jsx)(U.h, { height: 17 }), j2 === ei.cY.LANGUAGE && tt >= 200 ? (0, l.jsxs)(en.oW, { children: [(0, l.jsx)(en.Tu, { children: (0, l.jsx)(s.I, { name: "warning", variant: "solid", height: 20, width: 20 }) }), (0, l.jsx)(en.SY, { children: `You've pasted over 200 words. To avoid formatting issues, we recommend using "Upload". You can still go ahead and check for language suggestions.` })] }) : (0, l.jsxs)(N.P, { css: { fontSize: "14px" }, children: [(0, l.jsxs)("b", { children: [ey("tip", "Tip"), "-"] }), " ", ek[j2]] })] }), "outline" === j2 && (0, l.jsxs)(l.Fragment, { children: [1 === h2 && (0, l.jsxs)(en.Sw, { children: [(0, l.jsx)(en.He, {}), (0, l.jsx)(H.gp, { fileteredArticleType: eE2, showOther: er2, setShowOther: eo2, handleClick: tn, isPromptModal: true, selectedArticleType: C2 }), (0, l.jsxs)("div", { children: [(0, l.jsx)(Q.H, { register: eQ, errors: eV, name: "subjectArea", isPromptModal: true }), g2 && (0, l.jsx)(N.P, { css: { color: c.w4.colors.red11, fontSize: "12px" }, children: g2 })] }), !ef2 && (0, l.jsx)("div", { children: (0, l.jsx)(V._, { configuration: p2, isPromptModal: true, defaultCitationStyle: (null == eZ ? void 0 : eZ.name) || "APA 7th edition" }) }), (0, l.jsx)(en.c1, { onClick: () => E2(2), disabled: to, children: ey("continue", "Continue") })] }), 2 === h2 && (0, l.jsxs)(en.Sw, { children: [(0, l.jsx)(en.He, {}), (0, l.jsx)(K.F, { form: eW, file: e_, articleType: C2, name: "describeResearchArticle", fileRef: eP, fileObj: eM, handleFileChange: eL, resetFileUpload: eU, onSubmit: td, fileSizeValidation: eN, isLoading: eD || eB, validationError: eG, isPromptModal: true, handleBackButtonClick: () => E2(1), disableBackButton: eD || eB })] })] }), (ev !== y.B.IDLE || eT) && (0, l.jsxs)(M.lG, { css: { width: 500, borderRadius: (0, F.D)(10) }, open: true, closeOnEscape: ev !== y.B.LOADING, setOpen: () => e9(), children: [e1 && (0, l.jsx)(q.T, { progress: e22, timeRemaining: e6 }), (ev === y.B.ERROR || eT || eS) && (0, l.jsx)(X.x, { onTryAgain: e9, setUploadState: eb, onReset: e9, errorReason: null != (i2 = null != (t2 = null == eT ? void 0 : eT.errorReason) ? t2 : eR) ? i2 : k.uU, isTimedOut: eS }), e0 && eX && (0, l.jsx)(ee.C, { onReset: tl })] })] }) });
  }, eh = h()(() => i.e(73053).then(i.bind(i, 73053)).then((e2) => e2.OutlineVideoModal), { loadableGenerated: { webpack: () => [73053] } }), ex = h()(() => i.e(47948).then(i.bind(i, 47948)).then((e2) => e2.EditorLanguageFixModal), { loadableGenerated: { webpack: () => [47948] } }), ef = (e2) => {
    let { apiClient: t2, documentId: i2, sessionId: c2, isMobileWeb: u2, setIsDocUploaded: m2, isBannerTriggered: h2, documentController: g2, showOutlinesChecklist: S2, setshowOutlinesChecklist: w2 } = e2, [C2, I2] = (0, f.useState)(false), [j2, T2] = (0, f.useState)(false), [A2, v2] = (0, f.useState)(false);
    (0, $.f)(i2);
    let b2 = (0, el.M)(), { authState: R2 } = (0, x.Z)(), { data: y2 } = (0, n.b)(i2), { getUserFlags: O2, updateUserFlags: k2 } = (0, r.Us)(), _2 = (0, o.g)({ key: "paperpal-feed-gen-feature-tip-seen", schema: E.z.record(E.z.string(), E.z.boolean()) }), P2 = (0, f.useMemo)(() => "logged in" === R2.name ? R2.user.intent : void 0, [R2]), U2 = "logged in" === R2.name ? R2.user.subjectAreas : [], L2 = (0, f.useMemo)(() => {
      var e3, t3, i3;
      let l2 = null == (i3 = null == (t3 = O2.data) || null == (e3 = t3.find((e4) => e4.feature === r.a3.RESEARCH_DOCUMENT_UPLOADED)) ? void 0 : e3.status) || i3;
      return "Research & Cite" === P2 && (null == y2 ? void 0 : y2.documentTag) === "UPLOAD_DOCUMENT" && !l2;
    }, [P2, null == y2 ? void 0 : y2.documentTag, O2.data]), N2 = (0, f.useCallback)(() => {
      k2(a.t.RESEARCH_DOCUMENT_UPLOADED);
    }, [k2]), M2 = { documentController: g2, sessionId: null != c2 ? c2 : "", documentId: null != i2 ? i2 : "", api: t2.gen, baseUrl: "https://edit-api.paperpal.com", setFeatureTipSeen: (e3, t3) => {
      var i3;
      if ("ready" !== _2.name) return;
      let l2 = null != (i3 = _2.value) ? i3 : {};
      l2[e3] = t3, _2.store(l2);
    }, featureTipSeen: (e3) => {
      var t3;
      if ("ready" !== _2.name) return false;
      let i3 = null == (t3 = _2.value) ? void 0 : t3[e3];
      return null != i3 ? i3 : "language" === e3;
    }, upgradeToPrimeState: {} };
    return (0, f.useEffect)(() => {
      !h2 && m2 && (null == y2 ? void 0 : y2.documentTag) === "UPLOAD_DOCUMENT" && m2(true);
    }, [null == y2 ? void 0 : y2.documentTag, m2, h2]), (0, f.useEffect)(() => {
      let e3 = "outlineCreated-".concat(i2), t3 = localStorage.getItem(e3);
      if (t3) {
        let i3 = JSON.parse(t3);
        i3.expiry && Date.now() > i3.expiry ? (localStorage.removeItem(e3), w2(false)) : w2(true === i3.value);
      } else w2(false);
    }, [i2]), (0, f.useEffect)(() => {
      let e3 = () => {
        I2(true);
      };
      return window.document.addEventListener($.a.OPEN_ONBOARDING_PROMPT_MODAL, e3), () => {
        window.document.removeEventListener($.a.OPEN_ONBOARDING_PROMPT_MODAL, e3);
      };
    }, []), (0, l.jsxs)(l.Fragment, { children: [C2 && i2 && c2 && (0, l.jsx)(p.i, { documentId: i2, documentController: g2, apiClient: t2.gen, appType: "web", modalType: u2 ? "mobileScreenOverlay" : "fullScreenOverlay", children: (0, l.jsx)(ep, { onClose: () => {
      I2(false);
    }, documentId: i2, sessionId: c2, baseUrl: "https://edit-api.paperpal.com", configuration: M2, subjectAreas: U2, intent: P2, onOutlineCreated: () => {
      w2(true), v2(true);
    } }) }), j2 && (0, l.jsx)(eh, { isOpen: j2, onClose: () => {
      T2(false), v2(false);
    } }), !b2 && S2 && !A2 && !j2 && (0, l.jsx)(eE, { size: "medium", color: "royalBlue", leftIcon: (0, l.jsx)(s.I, { name: "CirclePlay", variant: "solid", height: 16, width: 16 }), onClick: () => {
      T2(true);
    }, children: "Watch Video" }), L2 && (0, l.jsx)(d.n, { ...ei.YT, onClose: N2, isGIF: true, intent: P2 }), !b2 && A2 && !j2 && (0, l.jsx)(d.n, { ...ei.NC, onClose: () => {
      v2(false);
    }, intent: P2, onButtonClick: () => {
      T2(true);
    } }), (0, l.jsx)(ex, {})] });
  }, eE = (0, c.I4)(u.$, { position: "fixed", bottom: "60px", left: "20px", borderRadius: "100px", padding: "6px 8px", color: c.w4.colors.blue12, border: "0.5px solid ".concat(c.w4.colors.blue12), zIndex: 1e3, "&:hover": { backgroundColor: c.w4.colors.white }, backgroundColor: c.w4.colors.white });
} }]);
