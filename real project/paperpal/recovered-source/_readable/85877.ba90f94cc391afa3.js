"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[85877], { 633: (e, t, n) => {
  n.d(t, { x: () => d });
  var r = n(78773), l = n(68579), a = n(40744), s = n(89301), u = n(53239), i = n(52523), o = n(57376), c = n(78370);
  let d = (e2, t2) => {
    let { webApiClient: n2 } = (0, c.p)(), d2 = (0, o.a)(n2), { mutateAsync: p } = (0, r.useMutation)({ mutationFn: d2.importWithFileId, retry: false }), { navigateTo: m } = (0, l.G)(), [f, h] = (0, u.useState)(i.BS.IDLE), [g, x] = (0, u.useState)(""), { trackCommonEvent: v } = (0, a._)(), T = (0, r.useQueryClient)(), S = (0, u.useCallback)((n3, r2, l2, a2, s2) => {
      let u2 = { Success: r2, message: n3, userId: "logged in" === e2.name ? e2.user.ssoUserId : 0, feature: t2, fileName: null != l2 ? l2 : "", fileType: null != a2 ? a2 : "", fileSizeInBytes: null != s2 ? s2 : 0 };
      v(r2 ? { type: "file-upload", ...u2 } : { type: "file-upload-failed", ...u2 });
    }, [e2, v, t2]);
    return { importWithFileId: (0, u.useCallback)(async (e3, t3, n3, r2, l2, a2, u2, o2, c2, d3, v2) => {
      if (f !== i.BS.LOADING) {
        g && x(""), h(i.BS.LOADING);
        try {
          let s2 = await p({ fileId: e3, documentId: t3, autoHealthCheck: n3, s3Key: v2, ...d3 && { source: d3 } });
          if (null == r2 || r2(), h(i.BS.SUCCESS), S("File imported successfully", true, l2, a2, u2), t3) T.invalidateQueries({ queryKey: ["drafts"] });
          else {
            let e4 = new URLSearchParams();
            o2 && e4.set("openFeatureDrawer", "true"), c2 && e4.set("tab", c2);
            let t4 = e4.toString();
            m("/drafts/".concat(s2).concat(t4 ? "?".concat(t4) : ""));
          }
        } catch (t4) {
          null == r2 || r2(), h(i.BS.ERROR);
          let e4 = (0, s.F)(t4);
          x(e4.errorReason || i.uU), S(e4.errorReason, false, l2, a2, u2), console.error("TipTap Error: Error occurred while importing file", JSON.stringify(t4));
          return;
        }
      }
    }, [f, g, S, p, m, T]), uploadState: f, setUploadState: h, errorReason: g };
  };
}, 52943: (e, t, n) => {
  n.d(t, { y: () => a });
  var r = n(38506), l = n(53239);
  let a = () => {
    var e2;
    let { files: t2, removeAllFiles: n2, areFilesProcessing: a2, fileCitationInfo: s, restrictionErrorMessage: u, resetErrors: i } = (0, r.v)(), o = (0, l.useMemo)(() => {
      let e3 = Object.values(t2);
      return e3.length > 0 ? e3[0] : null;
    }, [t2]), c = (0, l.useMemo)(() => {
      if (u) return u;
    }, [u]), d = (0, l.useCallback)(() => {
      n2(), i();
    }, [n2, i]), p = (0, l.useMemo)(() => !!o && a2, [a2, o]), m = (0, l.useMemo)(() => !!o && !!o.meta.citationInfo && !o.meta.processing && !a2, [a2, o]);
    return { file: o, resetFileUpload: d, fileSizeValidation: c, isUploading: p, isUploadComplete: m, hasError: !!u, areFilesProcessing: a2, fileCitationInfo: s, fileName: null == o ? void 0 : o.name, fileSize: null != (e2 = null == o ? void 0 : o.size) ? e2 : void 0, fileType: null == o ? void 0 : o.type };
  };
}, 62943: (e, t, n) => {
  n.d(t, { y: () => a });
  var r = n(53239), l = n(97718);
  function a(e2, t2, n2, a2, s) {
    let u = (0, r.useRef)(null), i = (0, r.useRef)(null), o = (0, r.useRef)(false), c = (0, r.useRef)(null), d = (0, r.useRef)(s);
    return (0, r.useEffect)(() => {
      d.current = s;
    }, [s]), (0, r.useEffect)(() => {
      if (!a2 || !i.current) return;
      let e3 = new DataTransfer();
      e3.items.add(a2), i.current.files = e3.files, i.current.dispatchEvent(new Event("change", { bubbles: true })), d.current();
    }, [a2]), (0, r.useEffect)(() => {
      if (t2.current) {
        if (a2) {
          t2.current = false, o.current = true;
          return;
        }
        let e3 = setTimeout(() => {
          u.current && (u.current.click(), o.current = true), t2.current = false;
        }, 0);
        return () => clearTimeout(e3);
      }
    }, [t2, a2]), (0, r.useEffect)(() => {
      let e3 = i.current;
      if (!e3) return;
      let t3 = () => {
        o.current = false, c.current && (clearTimeout(c.current), c.current = null);
      }, r2 = () => {
        o.current && (n2(false), o.current = false, window.dispatchEvent(new CustomEvent(l.X8)));
      };
      return e3.addEventListener("change", t3), e3.addEventListener("cancel", r2), () => {
        e3.removeEventListener("change", t3), e3.removeEventListener("cancel", r2);
      };
    }, [n2]), (0, r.useEffect)(() => {
      e2 && (o.current = false, c.current && (clearTimeout(c.current), c.current = null));
    }, [e2]), { fileButtonRef: u, fileInputRef: i, filePickerOpenedRef: o };
  }
}, 85877: (e, t, n) => {
  n.r(t), n.d(t, { UploadDocumentToEditorV2: () => H, UploadDocumentToEditorWithProvider: () => W });
  var r = n(80263), l = n(73231), a = n(74356), s = n(633), u = n(19710), i = n(52523), o = n(75653), c = n(20417), d = n(10500), p = n(68579), m = n(40744), f = n(99828), h = n(66381), g = n(44003), x = n(72619), v = n(58973), T = n(77651), S = n(38506), y = n(98956), I = n(11757), E = n(50692), _ = n(16669), b = n(13234), D = n(70664), R = n(83931), N = n.n(R), w = n(9995), O = n(48883), j = n(53239), k = n(96610), C = n(30846), A = n(23170), P = n(35405), U = n(97718), L = n(72090), M = n(10676), B = n(15647), F = n(23935), G = n(42875), z = n(62943), q = n(52943);
  let H = (e2) => {
    let { documentId: t2, shouldShowUploadButton: n2 = true, isFromDashboard: a2 = false, isDisabled: s2 = false, isFromPlagiarismPage: u2 = false, defaultTab: i2, insertSampleText: o2 } = e2, [p2, m2] = (0, j.useState)(false), f2 = (0, j.useRef)(false), g2 = (0, j.useRef)(false), x2 = (0, j.useRef)({}), y2 = (0, j.useRef)(false), I2 = (0, j.useRef)(void 0), E2 = (0, j.useRef)(false), _2 = (0, w.useRouter)(), { consumePendingImportFile: b2 } = (0, B.A)(), { t: D2 } = (0, c.B)(), { authState: R2 } = (0, O.Z)(), { isMobileWeb: C2 } = (0, d.m)(), [A2, L2] = (0, j.useState)(null), [M2, F2] = (0, j.useState)(null), [G2, z2] = (0, j.useState)(void 0), [q2, H2] = (0, j.useState)(false), X2 = (0, j.useMemo)(() => "logged in" === R2.name ? R2.user.intent : "Skip", [R2]), Q2 = (0, k.cn)(a2 ? "relative rounded-[8px] bg-gray-1 py-3 px-[10px] text-gray-11 text-[16px] md:text-[15px] lg:text-[16px] border border-gray-8 hover:bg-gray-1 focus:bg-gray-1 active:bg-gray-1 w-full flex items-center justify-center gap-2" : u2 ? "hidden" : (0, k.cn)("relative max-w-full z-10 rounded-md p-[10px] text-xs flex items-center font-sans text-blue-12 border-0 bg-gray-2 leading-4 cursor-pointer font-medium", "hover:bg-gray-200 focus:bg-gray-200 active:bg-gray-200", C2 ? "left-[10px] top-[0px]" : "left-0 top-[0px]"));
    return (0, j.useEffect)(() => {
      let e3 = () => {
        m2(false), f2.current = false, g2.current = false, x2.current = {}, y2.current = false, I2.current = void 0, L2(null), F2(null), z2(void 0), H2(false);
      };
      return window.addEventListener(U.X8, e3), () => {
        window.removeEventListener(U.X8, e3);
      };
    }, []), (0, j.useEffect)(() => {
      let e3 = (e4) => {
        var t3, n3, r2;
        let l2 = (null == e4 ? void 0 : e4.detail) || {};
        g2.current = null != (t3 = l2.autoHealthCheck) && t3, x2.current = null != (n3 = l2.checksToRun) ? n3 : {}, y2.current = null != (r2 = l2.openFeatureDrawer) && r2, I2.current = l2.tab, f2.current = true, H2(false), m2(true), l2.file && L2(l2.file), l2.feature && F2(l2.feature), l2.source && z2(l2.source);
      };
      return window.document.addEventListener(P.a.UPLOAD_DOCUMENT_TO_EDITOR, e3), () => {
        window.document.removeEventListener(P.a.UPLOAD_DOCUMENT_TO_EDITOR, e3);
      };
    }, []), (0, j.useEffect)(() => {
      if (E2.current || _2.query.action !== P.a.UPLOAD_DOCUMENT_TO_EDITOR) return;
      E2.current = true, H2(true);
      let e3 = b2();
      e3 ? L2(e3) : (f2.current = true, L2(null)), m2(true);
      let { action: t3, ...n3 } = _2.query;
      _2.replace({ pathname: _2.pathname, query: n3 }, void 0, { shallow: true });
    }, [_2, b2]), (0, r.jsx)("div", { className: n2 ? "paperpal-editor-content" : "hidden", children: (0, r.jsxs)("div", { className: "flex items-center md:gap-1 gap-4 md:mt-1 mt-2 justify-start md:mx-12 md:px-12", children: [(0, r.jsx)("button", { id: "qa-upload-document-trigger", "data-test-id": "qa-upload-document-trigger", "aria-hidden": "true", tabIndex: -1, onClick: () => m2((e3) => !e3), className: "absolute w-px h-px p-0 -m-px overflow-hidden [clip:rect(0,0,0,0)] whitespace-nowrap border-0 pointer-events-none" }), p2 ? (0, r.jsx)(S.o, { ...U.rh, feature: h.A9.Enum.TIP_TAP_IMPORT, children: (0, r.jsx)(W, { shouldShowUploadButton: n2, isDisabled: s2, documentId: t2, setShowToggle: m2, triggerClickRef: f2, uploadButtonClassName: Q2, autoHealthCheckRef: g2, checksToRunRef: x2, openFeatureDrawerRef: y2, tabRef: I2, pendingFile: A2, onPendingFileConsumed: () => L2(null), pendingFeature: M2, uploadSource: G2, suppressSuccessDialog: q2, isOnboardingImport: q2 }) }) : (0, r.jsx)("div", { className: "twp", children: n2 && (0, r.jsx)(v.h, { css: { maxWidth: 470 }, tipInfo: (0, r.jsxs)("div", { className: "twp flex flex-col gap-2.5 px-3 py-1.5", children: [(0, r.jsxs)("div", { className: "flex gap-2.5 text-sm flex-wrap", children: [(0, r.jsx)("span", { children: D2("upload_document_tooltip_description", U.LA) }), (0, r.jsx)("span", { children: D2("upload_document_tooltip", U.TC) })] }), (0, r.jsxs)("div", { className: "border-t border-gray-1 pt-1 text-sm flex gap-2.5", children: [(0, r.jsx)("span", { className: "mt-0.5", children: (0, r.jsx)(T.I, { name: "shieldCheck", variant: "regular" }) }), (0, r.jsxs)("span", { children: [D2("upload_document_tooltip_security_text", U.GH), " ", (0, r.jsx)("a", { className: "text-gray-1 underline", href: D2("upload_document_tooltip_link_url", U.U5), target: "_blank", rel: "noopener noreferrer", children: D2("upload_document_tooltip_link", U.lj) })] })] })] }), supportMobileTap: !C2, children: (0, r.jsxs)(K, { className: Q2, disabled: s2, onClick: (e3) => {
      e3.stopPropagation(), i2 && (I2.current = i2), f2.current = true, L2(null), H2(false), m2(true);
    }, id: U.uR, "data-test-id": U.uR, "aria-label": U.uR, trackingProperties: { CTALabel: D2("upload_document", "Import Document"), intent: X2 }, children: [(0, r.jsx)(N(), { src: "https://cdn.paperpal.com/assets/images/header/word-icon.webp", alt: "Upload Document", width: 16, height: 16 }), (0, r.jsx)("span", { className: "font-sans font-medium", children: D2("upload_document", "Import Document") })] }) }) }), n2 && (0, r.jsx)(l.$n, { id: "sample-text", "data-tour": "sample-text", onClick: o2, tooltip: D2("insert_sample_text", "Insert sample text"), className: "!h-auto min-w-auto text-xs border-0 !bg-gray-2 hover:!bg-gray-200 !text-blue-12 !min-h-[36px] hidden font-sans md:block m-0", children: D2("sample_text", "Sample Text") })] }) });
  }, W = (e2) => {
    var t2;
    let { shouldShowUploadButton: n2, isDisabled: l2, documentId: a2, setShowToggle: S2, triggerClickRef: _2, uploadButtonClassName: R2, autoHealthCheckRef: w2, checksToRunRef: k2, openFeatureDrawerRef: P2, tabRef: B2, pendingFile: H2, onPendingFileConsumed: W2, pendingFeature: X2, uploadSource: Z, suppressSuccessDialog: J = false, isOnboardingImport: V = false } = e2, { authState: $ } = (0, O.Z)(), { isMobileWeb: Y } = (0, d.m)(), { navigateTo: ee } = (0, p.G)(), { trackCommonEvent: et } = (0, m._)(), { file: en, resetFileUpload: er, fileSizeValidation: el, isUploading: ea, isUploadComplete: es, hasError: eu, areFilesProcessing: ei, fileCitationInfo: eo, fileName: ec, fileSize: ed, fileType: ep } = (0, q.y)(), { importWithFileId: em, uploadState: ef, errorReason: eh, setUploadState: eg } = (0, s.x)($, X2 || h.A9.Enum.TIP_TAP_IMPORT), { mutateAsync: ex } = (0, u.I)(), { setIsDocUploaded: ev } = (0, b.X)(), { t: eT } = (0, c.B)(), { editor: eS } = (0, C.R1)(), [ey, eI] = (0, j.useState)(false), { startPerformanceTracking: eE, endPerformanceTracking: e_ } = (0, f.L)(), eb = (0, j.useCallback)(() => {
      e_({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }), e_({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME });
    }, [e_]), eD = (0, j.useMemo)(() => "logged in" === $.name ? $.user.intent : "Skip", [$]), eR = (0, j.useRef)(ei);
    (0, j.useEffect)(() => {
      if (!(eR.current && !ei) || !eo || 0 === eo.length) {
        eR.current = ei;
        return;
      }
      let e3 = eo[0], t3 = null == e3 ? void 0 : e3.s3FileId;
      if (t3) {
        let e4 = Object.fromEntries(Object.entries(k2.current).filter((e5) => {
          let [, t4] = e5;
          return true === t4;
        })), n3 = Object.keys(e4).length > 0;
        w2.current && n3 ? (eg(i.BS.LOADING), ex({ fileId: t3, source: o.iA.enum.CONSOLIDATED_CHECKS_DASHBOARD, checksToRun: e4, detectReferences: true }).then((e5) => {
          er(), eg(i.BS.SUCCESS);
          let t4 = B2.current ? "?tab=".concat(B2.current) : "";
          ee("/drafts/".concat(e5.documentId).concat(t4));
        }).catch((e5) => {
          var t4, n4, r2, l3;
          eg(i.BS.ERROR), console.error("trigger-checks error:", e5), et({ type: "file-upload-failed", message: "trigger-checks failed: ".concat(null != (t4 = null == e5 ? void 0 : e5.message) ? t4 : String(e5)), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (n4 = null == en ? void 0 : en.name) ? n4 : "", fileType: null != (r2 = null == en ? void 0 : en.type) ? r2 : "", fileSizeInBytes: null != (l3 = null == en ? void 0 : en.size) ? l3 : 0, userId: "logged in" === $.name ? $.user.ssoUserId : 0 });
        })) : em(t3, a2, w2.current, er, ec, ep, ed, P2.current, B2.current, Z);
      }
      eR.current = ei;
    }, [ei, eo, a2]);
    let { fileButtonRef: eN, filePickerOpenedRef: ew, fileInputRef: eO } = (0, z.y)(en, _2, S2, H2, W2), { isEditorEmpty: ej } = (0, A.y)(eS), ek = (0, j.useMemo)(() => eu || void 0 !== el || ef === i.BS.ERROR || ey, [eu, el, ef, ey]), eC = !!en && !ek || ef === i.BS.LOADING || ef === i.BS.SUCCESS && ej, eA = (0, j.useMemo)(() => ef === i.BS.SUCCESS && !ej, [ef, ej]), { progress: eP, setProgress: eU, setTimeRemaining: eL, timeRemaining: eM, hasStartedProgressRef: eB, cleanupProgressTimers: eF } = (0, G.p)(eC, eA), eG = (0, j.useCallback)(() => {
      er(), eg(i.BS.IDLE), eI(false), eU(0), eL(120), eB.current = false, eF(), eb();
    }, [eF, eb, eB, er, eg, eU, eL]), ez = (0, j.useCallback)(() => {
      eG(), ew.current = false, window.dispatchEvent(new CustomEvent(U.X8));
    }, [ew, eG]), eq = (0, j.useCallback)(() => {
      eG(), setTimeout(() => {
        eN.current && (eN.current.click(), ew.current = true);
      }, 100);
    }, [eN, ew, eG]);
    (0, j.useEffect)(() => {
      en && ea && eE({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME });
    }, [en, ea]), (0, j.useEffect)(() => {
      ef === i.BS.LOADING && eE({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME });
    }, [ef]), (0, j.useEffect)(() => {
      if (el && en) {
        var e3, t3, n3, r2;
        et({ type: "file-upload-failed", message: "File Details \u2192 Name: ".concat((null == en ? void 0 : en.name) || "unknown", ", Type: ").concat((null == en ? void 0 : en.type) || "unknown", ", Size: ").concat(((null != (e3 = null == en ? void 0 : en.size) ? e3 : 0) / 1048576).toFixed(2), " MB"), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (t3 = null == en ? void 0 : en.name) ? t3 : "", fileType: null != (n3 = null == en ? void 0 : en.type) ? n3 : "", fileSizeInBytes: null != (r2 = null == en ? void 0 : en.size) ? r2 : 0, userId: "logged in" === $.name ? $.user.ssoUserId : 0 });
      }
    }, [en, el, et, $]), (0, j.useEffect)(() => {
      es && (ev(true), e_({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }));
    }, [es]), (0, j.useEffect)(() => {
      eC && (0, D.Ny)(a2);
    }, [eC]), (0, j.useEffect)(() => {
      eA && ((0, D.jt)(a2), e_({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME }));
    }, [eA]);
    let eH = (0, j.useRef)(false);
    (0, j.useEffect)(() => {
      J && eA && !eH.current && (eH.current = true, ez());
    }, [J, eA, ez]);
    let eW = (0, j.useRef)(false);
    (0, j.useEffect)(() => {
      var e3;
      V && !eW.current && (eA || ek) && (eW.current = true, et({ type: "view-to-track-paperpal", elementName: eA ? "document-onboarding-import-success" : "document-onboarding-import-failed", sectionName: "Document onboarding screen" }, eA ? void 0 : { data: null != (e3 = null != el ? el : eh) ? e3 : "unknown" }));
    }, [V, eA, ek, el, eh, et]), (0, j.useEffect)(() => {
      ek && ((0, D.Ip)(), e_({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }));
    }, [ek]), (0, j.useEffect)(() => {
      if (ef === i.BS.ERROR && eh) {
        var e3, t3, n3;
        et({ type: "file-upload-failed", message: "Import to editor failed: ".concat(eh), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (e3 = null == en ? void 0 : en.name) ? e3 : "", fileType: null != (t3 = null == en ? void 0 : en.type) ? t3 : "", fileSizeInBytes: null != (n3 = null == en ? void 0 : en.size) ? n3 : 0, userId: "logged in" === $.name ? $.user.ssoUserId : 0 });
      }
    }, [en, $, eh, ef]), (0, j.useEffect)(() => {
      if (ef === i.BS.SUCCESS && ej) {
        let e3 = setTimeout(() => {
          var e4, t3, n3, r2;
          eI(true), e_({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME }), et({ type: "file-upload-failed", message: "File failed to render within the expected time. File details: Name: ".concat((null == en ? void 0 : en.name) || "unknown", ", Type: ").concat((null == en ? void 0 : en.type) || "unknown", ", Size: ").concat(((null != (e4 = null == en ? void 0 : en.size) ? e4 : 0) / 1048576).toFixed(2), " MB"), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (t3 = null == en ? void 0 : en.name) ? t3 : "", fileType: null != (n3 = null == en ? void 0 : en.type) ? n3 : "", fileSizeInBytes: null != (r2 = null == en ? void 0 : en.size) ? r2 : 0, userId: "logged in" === $.name ? $.user.ssoUserId : 0 }), console.error("File failed to render within the expected time.");
        }, 12e4);
        return () => clearTimeout(e3);
      }
    }, [ef, ej, $, null == en ? void 0 : en.name, null == en ? void 0 : en.size, null == en ? void 0 : en.type]);
    let eX = (0, j.useMemo)(() => eC || ek || eA && !J, [eC, ek, eA, J]);
    return (0, r.jsxs)("div", { className: "twp", children: [n2 && (0, r.jsx)(v.h, { css: { maxWidth: 470 }, tipInfo: (0, r.jsxs)("div", { className: "twp flex flex-col gap-2.5 px-3 py-1.5 ", children: [(0, r.jsxs)("div", { className: "flex gap-2.5 text-sm flex-wrap", children: [(0, r.jsx)("span", { children: eT("upload_document_tooltip_description", U.LA) }), (0, r.jsx)("span", { children: eT("upload_document_tooltip", U.TC) })] }), (0, r.jsxs)("div", { className: " border-t border-gray-1 pt-1 text-sm flex gap-2.5", children: [(0, r.jsx)("span", { className: "mt-0.5", children: (0, r.jsx)(T.I, { name: "shieldCheck", variant: "regular" }) }), (0, r.jsxs)("span", { children: [eT("upload_document_tooltip_security_text", U.GH), " ", (0, r.jsx)("a", { className: "text-gray-1 underline", href: eT("upload_document_tooltip_link_url", U.U5), target: "_blank", rel: "noopener noreferrer", children: eT("upload_document_tooltip_link", U.lj) })] })] })] }), supportMobileTap: !Y, children: (0, r.jsxs)(K, { className: R2, disabled: l2, onClick: (e3) => {
      e3.stopPropagation();
    }, id: "Upload Document", "data-test-id": "Upload Document", "data-testid": "Upload Document", "aria-label": "Upload Document", trackingProperties: { CTALabel: eT("upload_document", "Import Document"), intent: eD }, children: [(0, r.jsx)(N(), { src: "https://cdn.paperpal.com/assets/images/header/word-icon.webp", alt: "Upload Document", width: 16, height: 16 }), (0, r.jsx)("span", { className: "font-sans font-medium", children: eT("upload_document", "Import Document") }), (0, r.jsx)(Q, { children: (0, r.jsx)(y.E, { accept: U.WP, ref: eN, inputRef: eO, multiple: false }) })] }) }), eX && (0, r.jsxs)(I.lG, { css: { width: 500, borderRadius: (0, E.D)(10) }, open: true, closeOnEscape: !eC, setOpen: () => {
      eC || ez();
    }, children: [eC && !ey && (0, r.jsx)(M.T, { progress: eP, timeRemaining: eM }), ek && (0, r.jsx)(L.x, { onTryAgain: eq, setUploadState: eg, onReset: ez, errorReason: null != (t2 = null != el ? el : eh) ? t2 : x.uU, isTimedOut: ey }), eA && !J && (0, r.jsx)(F.C, { onReset: ez })] })] });
  }, X = (0, _.I4)("div", { position: "relative", display: "inline-flex", alignItems: "center", gap: (0, E.D)(4), transition: "all 0.2s ease", cursor: "pointer", variants: { disabled: { true: { opacity: 0.5, cursor: "not-allowed" } } } }), K = (0, a.j)(X), Q = (0, _.I4)("div", { width: "100%", height: "100%", position: "absolute", left: 0, top: 0, div: { width: "100%", height: "100%" }, button: { width: "100%", height: "100%", background: "transparent", border: "none", padding: 0, opacity: 0, cursor: "pointer" } });
} }]);
