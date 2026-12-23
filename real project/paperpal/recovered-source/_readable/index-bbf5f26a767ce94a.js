(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[8329, 8858, 10397, 10457, 14349, 30419, 70995, 85552, 93332], { 633: (e, t, n) => {
  "use strict";
  n.d(t, { x: () => u });
  var r = n(78773), a = n(68579), i = n(40744), o = n(89301), l = n(53239), s = n(52523), c = n(57376), d = n(78370);
  let u = (e2, t2) => {
    let { webApiClient: n2 } = (0, d.p)(), u2 = (0, c.a)(n2), { mutateAsync: p } = (0, r.useMutation)({ mutationFn: u2.importWithFileId, retry: false }), { navigateTo: h } = (0, a.G)(), [m, g] = (0, l.useState)(s.BS.IDLE), [x, f] = (0, l.useState)(""), { trackCommonEvent: b } = (0, i._)(), v = (0, r.useQueryClient)(), w = (0, l.useCallback)((n3, r2, a2, i2, o2) => {
      let l2 = { Success: r2, message: n3, userId: "logged in" === e2.name ? e2.user.ssoUserId : 0, feature: t2, fileName: null != a2 ? a2 : "", fileType: null != i2 ? i2 : "", fileSizeInBytes: null != o2 ? o2 : 0 };
      b(r2 ? { type: "file-upload", ...l2 } : { type: "file-upload-failed", ...l2 });
    }, [e2, b, t2]);
    return { importWithFileId: (0, l.useCallback)(async (e3, t3, n3, r2, a2, i2, l2, c2, d2, u3, b2) => {
      if (m !== s.BS.LOADING) {
        x && f(""), g(s.BS.LOADING);
        try {
          let o2 = await p({ fileId: e3, documentId: t3, autoHealthCheck: n3, s3Key: b2, ...u3 && { source: u3 } });
          if (null == r2 || r2(), g(s.BS.SUCCESS), w("File imported successfully", true, a2, i2, l2), t3) v.invalidateQueries({ queryKey: ["drafts"] });
          else {
            let e4 = new URLSearchParams();
            c2 && e4.set("openFeatureDrawer", "true"), d2 && e4.set("tab", d2);
            let t4 = e4.toString();
            h("/drafts/".concat(o2).concat(t4 ? "?".concat(t4) : ""));
          }
        } catch (t4) {
          null == r2 || r2(), g(s.BS.ERROR);
          let e4 = (0, o.F)(t4);
          f(e4.errorReason || s.uU), w(e4.errorReason, false, a2, i2, l2), console.error("TipTap Error: Error occurred while importing file", JSON.stringify(t4));
          return;
        }
      }
    }, [m, x, w, p, h, v]), uploadState: m, setUploadState: g, errorReason: x };
  };
}, 1182: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => p });
  var r = n(78773), a = n(89301), i = n(11445), o = n(78370);
  let l = i.z.object({ content: i.z.any().optional(), success: i.z.boolean().optional(), message: i.z.string().optional() }), s = (e2, t2, n2, i2) => {
    let { webApiClient: s2, publicWebApiClient: c2 } = (0, o.p)(), d2 = t2 ? c2 : s2, u2 = (0, r.useMutation)({ mutationFn: async (t3) => {
      let { uploadId: n3, documentId: r2, s3Key: a2, requestId: o2 } = t3;
      if (!e2) throw Error("Editor instance not available");
      let s3 = { fileId: n3, ...r2 && { documentId: r2 }, ...o2 && { requestId: o2 }, s3FileKey: a2, ...i2 && { feature: i2 } };
      try {
        let e3 = await d2.post("/api/v1/import-to-editor", s3);
        if (!e3 || "object" != typeof e3) return { success: true };
        return l.parse(e3);
      } catch (e3) {
        throw console.error("AI Detection error: Error importing content to editor:", JSON.stringify(e3)), e3;
      }
    }, onSuccess: async (t3) => {
      if ((null == t3 ? void 0 : t3.content) && e2) {
        let n3 = (function(e3, t4) {
          let n4 = new Set(Object.keys(t4.nodes)), r2 = new Set(Object.keys(t4.marks));
          function a2(e4) {
            if ("text" === e4.type) return e4.text || "";
            let t5 = e4.content;
            if (!t5 || 0 === t5.length) return "";
            let n5 = "";
            for (let e5 = 0; e5 < t5.length; e5++) n5 += a2(t5[e5]);
            return n5;
          }
          function i3(e4) {
            return { type: "paragraph", content: e4 ? [{ type: "text", text: e4 }] : [] };
          }
          let o2 = Array.isArray(e3) ? { type: "doc", content: e3 } : e3;
          try {
            return (function e4(t5) {
              let o3, l2, s3 = t5.marks, c3 = t5.content;
              if (s3 && s3.length) {
                let e5 = false;
                for (let t6 = 0; t6 < s3.length; t6++) if (!r2.has(s3[t6].type)) {
                  e5 = true;
                  break;
                }
                if (e5) {
                  let e6 = s3.filter((e7) => r2.has(e7.type));
                  o3 = e6.length > 0 ? e6 : void 0;
                } else o3 = s3;
              }
              if (c3 && c3.length) {
                l2 = [];
                for (let t6 = 0; t6 < c3.length; t6++) {
                  let r3 = c3[t6];
                  if (n4.has(r3.type)) {
                    l2.push(e4(r3));
                    continue;
                  }
                  let o4 = a2(r3);
                  o4 && (console.warn('AI Detection warn: [sanitize] Converting unknown node "'.concat(r3.type, '" to paragraph')), l2.push(i3(o4)));
                }
              }
              let d3 = {};
              for (let e5 in t5) "marks" !== e5 && "content" !== e5 && (d3[e5] = t5[e5]);
              return o3 && o3.length > 0 && (d3.marks = o3), void 0 !== l2 && (d3.content = l2), d3;
            })(o2);
          } catch (e4) {
            console.error("AI Detection error: [sanitize] Failed to sanitize content, falling back:", JSON.stringify(e4));
            try {
              let e5 = a2(o2);
              return { type: "doc", content: e5 ? [i3(e5)] : [] };
            } catch (e5) {
              return { type: "doc", content: [] };
            }
          }
        })(t3.content, e2.schema);
        e2.commands.setContent(n3);
      }
    }, onSettled: () => {
      null == n2 || n2();
    } });
    return { importContent: u2.mutate, isImporting: u2.isLoading, importingError: u2.isError ? (0, a.F)(u2.error).errorReason : null, importingErrorCode: u2.isError ? (0, a.F)(u2.error).errorCode : null, isImportingError: u2.isError, isSuccess: u2.isSuccess, data: u2.data, resetImport: u2.reset };
  };
  var c = n(38506), d = n(53239);
  let u = { areFilesProcessing: false, isImporting: false, importingError: null, isImportingError: false, currentFileName: null };
  function p(e2) {
    var t2;
    let { editor: n2, documentId: r2, isPublic: a2 = false, feature: i2, enabled: o2 = true, requestId: l2 } = e2, { removeAllFiles: p2, areFilesProcessing: h, fileCitationInfo: m, files: g } = (0, c.v)(), x = (0, d.useRef)(void 0), f = (0, d.useRef)(h), { importContent: b, isImporting: v, importingError: w, isImportingError: y, importingErrorCode: k, resetImport: j } = s(n2, a2, (0, d.useCallback)(() => {
      p2();
    }, [p2]), i2);
    return ((0, d.useEffect)(() => {
      o2 || (x.current = void 0, j());
    }, [o2, j]), (0, d.useEffect)(() => {
      if (!o2) return;
      let e3 = f.current && !h;
      if (f.current = h, !e3 || !(null == m ? void 0 : m.length)) return;
      let { s3FileId: t3, s3Key: n3 } = m[0];
      t3 && (x.current = t3, b({ uploadId: t3, documentId: r2 || void 0, s3Key: n3, requestId: l2 }));
    }, [h, m, r2, o2, l2]), o2) ? { areFilesProcessing: h, isImporting: v, importingError: w, isImportingError: y, currentFileName: (null == (t2 = Object.values(null != g ? g : {})[0]) ? void 0 : t2.name) || null, uploadId: x.current, importingErrorCode: k } : u;
  }
}, 2570: (e, t, n) => {
  "use strict";
  n.d(t, { R: () => i });
  var r = n(55151), a = n(18818);
  let i = (e2) => {
    let { file: t2, maxFileSize: n2, maxTotalFileSize: i2, maxFiles: o = 1, allowedFileTypes: l } = e2;
    return (null == l ? void 0 : l.length) && !l.some((e3) => e3.startsWith(".") ? t2.name.toLowerCase().endsWith(e3) : t2.type === e3) ? "File type not supported. Try uploading a ".concat((0, a.f)(l), " file.") : n2 && t2.size > n2 ? (0, r.v)(Error("File is too large"), o, i2, n2, l) : null;
  };
}, 2650: (e, t, n) => {
  "use strict";
  n.d(t, { CF: () => r, H4: () => l, It: () => a, JH: () => d, Kp: () => u, Pi: () => x, Vo: () => p, W4: () => s, a3: () => b, fm: () => h, kC: () => m, lW: () => o, nA: () => c, r: () => v, sH: () => i, ti: () => f });
  let r = 18e4, a = 6e4, i = 500, o = 3e4, l = 32e3, s = Math.floor(11534336e-1), c = 5e4, d = 4e3, u = 1e3, p = 0.02, h = 4e3;
  function m() {
    let e2 = new Uint8Array(0);
    return (t2) => {
      if (e2.length !== t2.fftSize && (e2 = new Uint8Array(t2.fftSize)), !e2.length) return 0;
      t2.getByteTimeDomainData(e2);
      let n2 = 0;
      for (let t3 = 0; t3 < e2.length; t3 += 1) {
        var r2;
        let a2 = ((null != (r2 = e2[t3]) ? r2 : 128) - 128) / 128;
        n2 += a2 * a2;
      }
      return Math.sqrt(n2 / e2.length);
    };
  }
  let g = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4;codecs=mp4a.40.2", "audio/mp4"];
  function x(e2) {
    let t2 = null != e2 ? e2 : "undefined" != typeof MediaRecorder ? MediaRecorder.isTypeSupported.bind(MediaRecorder) : void 0;
    if (!t2) return null;
    for (let e3 of g) try {
      if (t2(e3)) return e3;
    } catch (e4) {
    }
    return null;
  }
  function f(e2) {
    var t2, n2;
    switch (null != (n2 = null == (t2 = e2.split(";")[0]) ? void 0 : t2.trim().toLowerCase()) ? n2 : "") {
      case "audio/webm":
        return "webm";
      case "audio/ogg":
        return "ogg";
      case "audio/mp4":
        return "mp4";
      case "audio/x-m4a":
      case "audio/m4a":
        return "m4a";
      case "audio/mpeg":
        return "mp3";
      case "audio/wav":
      case "audio/x-wav":
      case "audio/wave":
        return "wav";
      case "audio/flac":
      case "audio/x-flac":
        return "flac";
      default:
        return null;
    }
  }
  function b(e2) {
    let t2 = Math.max(0, Math.floor(e2 / 1e3)), n2 = Math.floor(t2 / 60);
    return "".concat(n2, ":").concat(String(t2 % 60).padStart(2, "0"));
  }
  function v() {
    var e2;
    return "undefined" != typeof navigator && "undefined" != typeof MediaRecorder && "function" == typeof (null == (e2 = navigator.mediaDevices) ? void 0 : e2.getUserMedia);
  }
}, 2915: (e, t, n) => {
  "use strict";
  n.d(t, { Ol: () => g, fO: () => f, pp: () => P });
  var r = n(80263), a = n(20417), i = n(77651), o = n(16669), l = n(72171), s = n(65e3), c = n(90425), d = n(53239), u = n(75385), p = n(57402), h = n(31030), m = n(78895);
  let g = ["Ask me anything...", "Ask about your document.", "Rewrite. Expand. Formalize.", "Search the web for sources.", "Cite from your library.", "Attach a paper to discuss."], x = ["From blank page to polished draft. Let's get you there faster.", "Ask, read, draft, refine, cite. All in one conversation.", "Every great paper starts with a single question. Ask away.", "Tell me what you're working on, and I'll help make it stronger.", "Let's turn your ideas into research-ready writing.", "Stuck, curious, or just polishing? I'm here for all of it.", "Ready when you are...let's move your research forward.", "What are we working on today?", "Share your draft, your notes, or just your thoughts. I'll help you shape it.", "Research question or rough draft, I'm ready to help either way.", "Drop your ideas. I'll help shape them.", "Let's move your writing forward."];
  var f = (function(e2) {
    return e2.WEB_SEARCH = "Search the web", e2.UPLOAD_ASK = "Upload and Ask", e2.TALK_TO_LIBRARY = "Talk to Library", e2;
  })({});
  let b = [{ id: "find-references", label: "Search for recent papers", icon: "telescope", variant: "duotone", actionType: "Search the web", option: { prompt: "".concat(h.mm, " [your topic, question, or claim]."), highlight: [{ token: "[your topic, question, or claim]", whenEmpty: "ask" }] } }, { id: "academic-tone", label: "Improve academic tone", icon: "graduationCap", variant: "regular", option: { prompt: "Polish my text to make it sound academically appropriate. Improve the tone, register, and vocabulary that matches professional academic writing.\n[type or paste your text here]", highlight: [{ token: "[type or paste your text here]", whenEmpty: "omit" }] } }, { id: "polish-text", label: "Paraphrase text", icon: "arrowRepeat", variant: "duotone", option: { prompt: "".concat(h.HD, "\n[type or paste your text here]"), highlight: [{ token: "[type or paste your text here]", whenEmpty: "omit" }] }, usesSelection: true }, { id: "find-missing-citations", label: "Find missing citations", icon: "quoteRight", variant: "duotone", actionType: "Search the web", documentAction: true, emptyDocumentTitle: "This prompt requires your document", option: { prompt: h.nY } }, { id: "check-plagiarism", label: "Check for plagiarism", icon: "fileMagnifyingGlass", variant: "regular", attachmentAction: true, emptyDocumentTitle: "This prompt requires an attached file", emptyDocumentBody: "Attach a DOCX or PDF file to check it for plagiarism.", editorPrompt: "Check my document for plagiarism and text similarity against published sources.", option: { prompt: "Check the attached document for plagiarism and text similarity against published sources." } }, { id: "supervisor-feedback", label: "Get supervisor feedback", icon: "userTie", variant: "regular", documentAction: true, emptyDocumentTitle: "This prompt requires your document", option: { prompt: h.qZ } }], v = { token: "[type or paste your topic here]", whenEmpty: "ask" }, w = [{ id: "search-recent-papers", label: "Search for recent papers", icon: "telescope", variant: "duotone", actionType: "Search the web", option: { prompt: "Find recent, relevant research papers on my topic, preferably from the last 5 to 10 years. Prioritize credible peer-reviewed studies, summarize key findings, and highlight emerging trends and research gaps.\nresearch topic: ".concat(v.token), highlight: [v] } }, { id: "find-seminal-papers", label: "Find seminal and foundational papers", icon: "bookOpen", variant: "regular", actionType: "Search the web", option: { prompt: "Identify landmark and foundational papers that shaped my research topic. Explain their original contributions, scientific significance, and influence on subsequent research. Include seminal studies regardless of publication year.\nresearch topic: ".concat(v.token), highlight: [v] } }, { id: "find-quality-citations", label: "Find high-quality and relevant citations", icon: "quoteRight", variant: "duotone", actionType: "Search the web", option: { prompt: "Find the strongest scholarly references for the given text/topic. Prioritize relevance, methodological rigor, and strength of evidence. Explain why each source is valuable and highlight limitations, if available.\n[type/paste your text here OR select text on the document]", highlight: [{ token: "[type/paste your text here OR select text on the document]", whenEmpty: "ask" }] }, usesSelection: true }, { id: "reference-backed-answers", label: "Get reference-backed answers to questions", icon: "lightbulb", variant: "regular", actionType: "Search the web", option: { prompt: "Answer my research question using credible academic literature. Synthesize relevant findings, explain underlying mechanisms where applicable, address conflicting evidence and uncertainties, and support key statements with relevant references.\n[type or paste your research question here]", highlight: [{ token: "[type or paste your research question here]", whenEmpty: "ask" }] } }, { id: "cross-check-citations", label: "Cross-check claims and citations in my paper", icon: "fileCircleCheck", variant: "regular", actionType: "Search the web", documentAction: true, emptyDocumentTitle: "This prompt requires your document", option: { prompt: h.ek } }, { id: "draft-literature-review", label: "Draft a literature review", icon: "fileMagnifyingGlass", variant: "regular", actionType: "Search the web", option: { prompt: "Help me develop a structured, balanced, well-referenced literature review on the given topic. Synthesize foundational and recent research, organize findings thematically, critically compare studies, identify potential research gaps that should be looked into, and maintain a coherent academic narrative.\n[type or paste your topic for literature review here]", highlight: [{ token: "[type or paste your topic for literature review here]", whenEmpty: "ask" }] } }], y = [{ id: "peer-review", label: "Get a peer review", icon: "ballotCheck", variant: "regular", autoSend: true, option: { prompt: "Review the open document and provide a journal-style peer review assuming a reputable journal in its field.\nStructure your response as a real review report:\n- Recommendation \u2014 accept, minor revision, major revision, or reject, with one sentence of reasoning\n- Summary \u2014 the study in your own words, so I can check whether my paper communicates what I intended\n- Major issues \u2014 numbered, each tied to a specific section, covering novelty, methods, validity of the conclusions, and whether the results genuinely support the claims\n- Minor issues \u2014 numbered, covering clarity, figures, tables, and referencing\n- Questions to prepare for \u2014 what a reviewer or examiner would press me on\nJudge the work on its merits and do not soften the recommendation to be kind. Refer to specific sections rather than speaking in generalities, and whenever you raise a problem, say what would resolve it." } }, { id: "draft-abstract", label: "Draft an abstract", icon: "fileLines", variant: "regular", autoSend: true, option: { prompt: "Write a journal-ready abstract for the open document.\nRequirements:\n- 200\u2013250 words, one paragraph, no citations\n- Follow the logic of the paper: context and problem, aim, methods, key results with the actual numbers from my document, and what those results mean\n- Use only findings, figures, and claims that appear in my document. Invent nothing\n- End with 4\u20136 keywords chosen to help indexing, avoiding words already in the title\nAfter the abstract, list anything essential that my document is missing for the abstract to be complete \u2014 for example an unstated sample size, a missing effect size, or an unclear aim." } }, { id: "find-missing-citations", label: "Find missing citations", icon: "quoteRight", variant: "duotone", actionType: "Search the web", autoSend: true, option: { prompt: h.nY } }, { id: "verify-research-gap", label: "Verify research gap", icon: "telescope", variant: "duotone", autoSend: true, option: { prompt: "From my current open document, identify the research gap it addresses, and assess how convincingly it establishes that gap.\nCover four things:\n1. The gap as my document states or implies it \u2014 quote the passage where it is set up\n2. Whether it is a genuine gap. Search recent literature to check whether this has already been addressed, and cite what you find\n3. How convincingly the gap is argued \u2014 is it stated explicitly, positioned against specific prior work, and connected to my research questions?\n4. How to state it more sharply \u2014 give me a suggested rewrite of the key sentences\nBe honest if the gap is weak, vague, or already filled. I would rather know now than at review. Cite only real sources you can verify, and never invent a reference." } }, { id: "supervisor-feedback", label: "Get supervisor feedback", icon: "userTie", variant: "regular", autoSend: true, option: { prompt: h.qZ } }], k = { duration: 0.25, ease: "easeInOut" }, j = { type: "spring", stiffness: 400, damping: 22 }, C = "cubic-bezier(0.4, 0, 0.2, 1)", I = { rest: { boxShadow: "0 0 0 0 rgba(0, 84, 241, 0)" }, hover: { boxShadow: "0 4px 10px -5px rgba(0, 84, 241, 0.5)" } }, S = { rest: { scale: 1, rotate: 0 }, hover: { scale: 1.12, rotate: -4 }, tap: { scale: 0.94 } }, D = { rest: { x: 0 }, hover: { x: 2 } }, T = { rest: { x: 0, opacity: 0.6 }, hover: { x: 4, opacity: 1 } }, _ = (0, c.P)(p.$);
  function A(e2) {
    var t2;
    let { item: n2, isSelected: a2, isHidden: l2 = false, onSelect: s2, onPreviewPrompt: d2 } = e2;
    return (0, r.jsxs)(_, { "data-test-id": (0, m.e)("empty-state-action", n2.id), "data-selected": a2, type: "button", tabIndex: l2 ? -1 : 0, "aria-hidden": l2, trackingProperties: { sectionName: "AI chat empty state", CTALabel: n2.label, intent: n2.id }, initial: "rest", animate: "rest", whileHover: "hover", whileFocus: "hover", whileTap: "tap", variants: I, transition: { boxShadow: { duration: 0.2 } }, className: "".concat("flex items-center gap-3 [@container(max-width:380px)]:gap-2 w-full min-h-16 [@container(max-width:380px)]:min-h-[52px] border border-solid rounded-xl px-3 [@container(max-width:380px)]:px-2.5 py-2 [@container(max-width:380px)]:py-1.5 cursor-pointer transition-colors text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-8", " ").concat(a2 ? "bg-blue-2 border-blue-7" : "bg-white border-gray-5 hover:bg-gray-1 hover:border-gray-6"), onClick: () => s2(n2), onMouseEnter: () => null == d2 ? void 0 : d2(n2.option.prompt), onMouseLeave: () => null == d2 ? void 0 : d2(null), onFocus: () => null == d2 ? void 0 : d2(n2.option.prompt), onBlur: () => null == d2 ? void 0 : d2(null), children: [(0, r.jsx)(c.P.div, { variants: S, transition: j, className: "shrink-0 w-12 h-12 [@container(max-width:380px)]:w-9 [@container(max-width:380px)]:h-9 rounded-[10px] [@container(max-width:380px)]:rounded-lg bg-blue-3 flex items-center justify-center [@container(max-width:380px)]:[&_svg]:w-[18px] [@container(max-width:380px)]:[&_svg]:h-[18px]", children: (0, r.jsx)(i.I, { name: n2.icon, variant: null != (t2 = n2.variant) ? t2 : "regular", width: 24, height: 24, color: "".concat(o.w4.colors.blue9) }) }), (0, r.jsx)(c.P.span, { variants: D, transition: j, className: "flex-1 text-sm [@container(max-width:380px)]:text-[13px] font-semibold text-gray-12", children: n2.label }), (0, r.jsx)(c.P.span, { variants: T, transition: j, className: "flex shrink-0", children: (0, r.jsx)(i.I, { name: "ChevronRight", variant: "regular", width: 12, color: "#0054F1" }) })] });
  }
  function E() {
    return (0, r.jsx)("div", { className: "flex flex-col", "aria-busy": "true", "data-test-id": (0, m.e)("empty-state-importing"), children: y.map((e2) => (0, r.jsx)("div", { className: "pb-2 [@container(max-width:380px)]:pb-1.5", children: (0, r.jsxs)("div", { className: "flex items-center gap-3 [@container(max-width:380px)]:gap-2 w-full min-h-16 [@container(max-width:380px)]:min-h-[52px] border border-solid border-gray-5 rounded-xl px-3 [@container(max-width:380px)]:px-2.5 py-2 [@container(max-width:380px)]:py-1.5 bg-white animate-pulse", children: [(0, r.jsx)("div", { className: "shrink-0 w-12 h-12 [@container(max-width:380px)]:w-9 [@container(max-width:380px)]:h-9 rounded-[10px] [@container(max-width:380px)]:rounded-lg bg-blue-3" }), (0, r.jsx)("div", { className: "flex-1 h-3 rounded bg-gray-4" })] }) }, e2.id)) });
  }
  function P(e2) {
    var t2;
    let { onFillInput: n2, onSendPrompt: o2, onQuickAction: p2, onOpenModeChipsBar: h2, onPreviewPrompt: g2, onDocumentAction: f2, onAttachmentAction: v2, userName: j2 = "", variant: I2 = "default", hideActionItems: S2 = false } = e2, { t: D2 } = (0, a.B)(), [T2, _2] = (0, d.useState)(null), [P2, R] = (0, d.useState)(true), [N] = (0, d.useState)(() => x[Math.floor(Math.random() * x.length)]), M = "importing-document" === I2, L = "default" === I2 ? b : "research-cite" === I2 ? w : y, F = null !== (null != (t2 = L.find((e3) => e3.id === T2)) ? t2 : null) && !P2, z = L.length - 1, O = (e3) => {
      if (e3.actionType && (null == p2 || p2(e3.actionType)), e3.documentAction && f2) {
        null == g2 || g2(null), f2({ prompt: e3.option.prompt, label: e3.label, emptyDocumentTitle: e3.emptyDocumentTitle }), _2(e3.id), R(false);
        return;
      }
      if (e3.attachmentAction && v2) {
        null == g2 || g2(null), v2({ prompt: e3.option.prompt, label: e3.label, emptyDocumentTitle: e3.emptyDocumentTitle, emptyDocumentBody: e3.emptyDocumentBody, editorPrompt: e3.editorPrompt }), _2(e3.id), R(false);
        return;
      }
      if (e3.autoSend && o2) {
        null == g2 || g2(null), o2(e3.option.prompt, { sourceOfRequest: "preset", quickActionOption: e3.label }), _2(e3.id), R(false);
        return;
      }
      if (e3.isOpenModeChipsBar) null == h2 || h2();
      else if ("Upload and Ask" !== e3.actionType) {
        var t3, r2;
        let { prompt: a2, highlight: i2 } = e3.option, o3 = !!(e3.usesSelection && (null == (r2 = u.Lo.getState().documentContext) || null == (t3 = r2.selectedText) ? void 0 : t3.trim()));
        n2(o3 && i2 ? (0, l.Lm)(a2, i2) : a2, { highlight: o3 ? void 0 : i2, trackingMetadata: { sourceOfRequest: "preset", quickActionOption: e3.label }, actOnSelection: !!e3.usesSelection }), null == g2 || g2(null);
      }
      _2(e3.id), R(false);
    };
    return (0, r.jsx)(c.P.div, { className: "flex flex-1 flex-col overflow-y-auto min-h-0 [container-type:inline-size] px-4 pt-4 pb-4", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: k, children: (0, r.jsxs)("div", { className: "flex flex-col mt-auto", children: [(0, r.jsx)("h2", { className: "text-[32px] [@container(max-width:380px)]:text-2xl font-semibold leading-none mb-1 [@container(max-width:380px)]:mb-0.5", children: (0, r.jsx)("span", { style: { background: "linear-gradient(90deg, #0054F1, #8E1CFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", color: "transparent" }, children: D2("greeting_msg", { userName: j2, defaultValue: "Hi ".concat(j2) }) }) }), (0, r.jsx)("p", { className: "flex items-center gap-2 text-sm [@container(max-width:380px)]:text-xs text-gray-12 mb-6 [@container(max-width:380px)]:mb-3", children: M ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(s.y, { size: 14 }), D2("ai_chat_empty_state_importing", "Bringing your document in\u2026 your options are on the way.")] }) : N }), S2 ? null : M ? (0, r.jsx)(E, {}) : (0, r.jsxs)("div", { className: "flex flex-col", children: [L.map((e3) => {
      let t3 = F && e3.id !== T2;
      return (0, r.jsx)("div", { className: "grid", style: { gridTemplateRows: t3 ? "0fr" : "1fr", transition: "grid-template-rows ".concat(300, "ms ").concat(C) }, children: (0, r.jsx)("div", { className: "overflow-hidden", children: (0, r.jsx)("div", { className: "pb-2 [@container(max-width:380px)]:pb-1.5", style: { opacity: +!t3, transition: "opacity ".concat(300, "ms ").concat(C) }, children: (0, r.jsx)(A, { item: e3, isSelected: e3.id === T2, isHidden: t3, onSelect: O, onPreviewPrompt: g2 }) }) }) }, e3.id);
    }), (0, r.jsx)("div", { className: "grid", style: { gridTemplateRows: F ? "1fr" : "0fr", transition: "grid-template-rows ".concat(300, "ms ").concat(C) }, children: (0, r.jsx)("div", { className: "overflow-hidden", children: (0, r.jsx)("div", { className: "flex justify-center pt-0.5", style: { opacity: +!!F, transition: "opacity ".concat(300, "ms ").concat(C) }, children: (0, r.jsxs)(c.P.button, { type: "button", "data-test-id": (0, m.e)("empty-state-toggle"), whileTap: { scale: 0.95 }, tabIndex: F ? 0 : -1, className: "group inline-flex items-center gap-1.5 h-7 pl-3 pr-2.5 text-xs font-semibold text-blue-11 bg-blue-2 rounded-full border-0 appearance-none cursor-pointer outline-none transition-colors hover:bg-blue-3 focus-visible:ring-2 focus-visible:ring-blue-8 focus-visible:ring-offset-1", onClick: () => R(true), children: [(0, r.jsx)("span", { className: "leading-none", children: "Show ".concat(z, " more") }), (0, r.jsx)("span", { className: "flex", children: (0, r.jsx)(i.I, { name: "chevronDown", variant: "regular", width: 12, color: "#0054F1" }) })] }) }) }) })] })] }) });
  }
}, 4354: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { default: () => sZ });
  var r = n(80263), a = n(5796), i = n(10500), o = n(40744), l = n(26204), s = n(30936), c = n(17065), d = n(23965), u = n(8329), p = n(73168), h = n.n(p), m = n(48883), g = n(53239), x = n(12524), f = n(46087), b = n(14156), v = n(78773), w = n(79211), y = n(11445), k = n(78370);
  let j = y.z.object({ uploadSuccessful: y.z.boolean(), message: y.z.string() }), C = () => {
    let { publicWebApiClient: e10 } = (0, k.p)(), t10 = (0, w.e)(), n10 = async (t11) => {
      let n11 = await e10.post("/api/aws/s3-upload", { feature: t11.feature, tiptapJson: t11.tiptapJson });
      return j.parse(n11);
    };
    return (0, v.useMutation)({ mutationFn: n10, onError: (e11, n11) => {
      t10.pushError(e11 instanceof Error ? e11 : Error("Save TipTap JSON failed"), { type: "Generic Error Screen", context: { errorName: "Save TipTap JSON error", feature: n11.feature } });
    } });
  };
  var I = n(66381), S = n(107), D = n(45469), T = n(80649), _ = n(78407), A = n(9995);
  let E = { ask: "agents", write: "write", rewrite: "Paraphrase", paraphrase: "Paraphrase", trim: "Trim", "improve fluency": "Improve Fluency", "make academic": "Make Academic", grammar: "language", "ai-chat": "agents", improve_fluency: "Improve Fluency", make_academic: "Make Academic", agents: "agents" }, P = (e10) => null == e10 ? void 0 : e10.trim().toLowerCase(), R = { write: I.vI.KEEP_WRITING_SCRATCH.toLowerCase(), search: "agents" }, N = (e10) => {
    let t10 = (0, b.C)(), n10 = C(), { showToast: r10 } = (0, _._)(), { push: a10 } = (0, A.useRouter)(), { isMobileWeb: o10 } = (0, i.m)(), l10 = (0, g.useCallback)((e11) => {
      if (e11 instanceof T.j$ && (0, S.KY)(e11.json)) {
        var t11, n11;
        r10({ color: "danger", title: (null == (n11 = e11.json) || null == (t11 = n11.errorDetails) ? void 0 : t11.errorMessage) || "Something went wrong. Please try again." });
      } else r10({ color: "danger", title: "Something went wrong. Please try again." });
    }, []);
    return { handleSubmit: (0, g.useCallback)((r11, i10) => {
      var s2;
      let { text: c2, flowMode: d2, editorContent: u2, tabSource: p2 } = r11, h2 = null != (s2 = E[P((null == i10 ? void 0 : i10.feature_key) || (null == i10 ? void 0 : i10.title) || d2) || "write"]) ? s2 : "write", m2 = o10 && R[h2] || h2, g2 = () => {
        let t11 = encodeURIComponent("/documents/new?tab=".concat(m2, "&source=").concat(D.a.PPC).concat(o10 ? "&openFeatureDrawer=true" : "", "&visitorId=").concat(e10).concat(p2 ? "&tabSource=".concat(encodeURIComponent(p2)) : "")), n11 = "".concat("https://edit.paperpal.com", "/login?redirectTo=").concat(t11, "&referral=").concat(encodeURIComponent(window.location.href));
        a10("".concat("https://sso.editage.com", "/signup?ungated=true&continue=").concat(encodeURIComponent(n11)));
      };
      u2 ? n10.mutate({ feature: "language" === h2 ? "suggestions" : h2, tiptapJson: u2 }, { onSuccess: g2, onError: l10 }) : t10.mutate({ feature: (0, b.L)(m2, p2), value: c2 }, { onSuccess: g2, onError: l10 });
    }, [t10, n10, a10, l10, o10, e10]), isLoading: n10.isLoading || t10.isLoading };
  };
  var M = n(1182), L = n(70620), F = n(22102), z = n(13037), O = n(57413), W = n(1495), B = n(23400), U = n(38506), H = n(76700), q = n(16669), G = n(84392), V = n(97729), K = n(30846), Y = n(96949), J = n(85753), X = n(75751), $ = n(50692), Q = n(59447);
  let Z = (e10) => {
    let { title: t10, titleMarkColor: n10, titleAlign: a10, textColor: i10, description: o10, subTextTop: l10, leftSection: s2, isTitleH2: c2, isPlatformInLeftSection: u2, statisticsDirection: p2 } = e10;
    return (0, r.jsxs)(eb, { children: [l10 && u2 && (0, r.jsx)(et, { subTextTop: l10 }), t10 && (0, r.jsx)(el, { as: c2 ? "h2" : "h1", css: { mark: { color: n10, backgroundColor: "transparent" }, textAlign: null != a10 ? a10 : void 0, color: "light" === i10 ? "white" : void 0 }, dangerouslySetInnerHTML: (0, B.Y)(t10) }), (null == s2 ? void 0 : s2.subHeading) && (0, r.jsx)(en, { as: c2 ? "h3" : "h2", css: { color: "light" === i10 ? "white" : q.w4.colors.gray12 }, dangerouslySetInnerHTML: (0, B.Y)(s2.subHeading) }), (0, r.jsxs)(ec, { children: [o10 && (0, r.jsx)(es, { css: { color: "light" === i10 ? "white" : q.w4.colors.gray12 }, dangerouslySetInnerHTML: (0, B.Y)(o10) }), (null == s2 ? void 0 : s2.button) && (0, r.jsxs)(ed, { children: [(0, r.jsx)(J.$, { ...s2.button, children: (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(s2.button.text) }) }), s2.buttonSubText && (0, r.jsx)(eu, { dangerouslySetInnerHTML: (0, B.Y)(s2.buttonSubText) })] }), (null == s2 ? void 0 : s2.infoText) && (0, r.jsx)(ep, { css: { color: "light" === i10 ? "white" : q.w4.colors.blue12 }, dangerouslySetInnerHTML: (0, B.Y)(s2.infoText) }), (null == s2 ? void 0 : s2.statistics) && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(d.h, { height: 44 }), (0, r.jsx)(ee, { statisticsDirection: p2, statistics: s2.statistics })] })] })] });
  }, ee = (e10) => {
    let { statistics: t10, statisticsDirection: n10 } = e10;
    return (0, r.jsx)(eo, { direction: "row", spacing: 0, statisticsDirection: n10, children: null == t10 ? void 0 : t10.map((e11, t11) => (0, r.jsxs)(ei, { children: [e11.value && (0, r.jsx)(er, { dangerouslySetInnerHTML: (0, B.Y)(e11.value) }), e11.unit && (0, r.jsx)(ea, { dangerouslySetInnerHTML: (0, B.Y)(e11.unit) })] }, t11)) });
  }, et = (e10) => {
    let { subTextTop: t10 } = e10;
    return (0, r.jsx)(eh, { children: t10.map((e11, t11) => {
      var n10;
      return (0, r.jsx)(eg, { children: (0, r.jsxs)(em, { children: [(null == e11 ? void 0 : e11.leftImage) && (0, r.jsx)(ex, { children: (0, r.jsx)("img", { src: e11.leftImage, alt: e11.leftImageAlt || "icon" }) }), (null == e11 ? void 0 : e11.content) && (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(e11.content) }), (null == e11 || null == (n10 = e11.rightImage) ? void 0 : n10.length) ? (0, r.jsx)(ef, { children: e11.rightImage.map((e12) => e12.href ? (0, r.jsx)("a", { href: e12.href, target: "_blank", rel: "noopener noreferrer", children: (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }) }, e12.id) : (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }, e12.id)) }) : null] }) }, t11);
    }) });
  }, en = (0, q.I4)("div", { fontWeight: "500", fontSize: "16px", marginTop: "18px", marginBottom: "0px", textAlign: "center", "@lg": { textAlign: "left" } }), er = (0, q.I4)("span", { fontSize: "24px", lineHeight: "32px", fontWeight: "500" }), ea = (0, q.I4)("span", { fontSize: "13px", fontWeight: "500", color: q.w4.colors.gray11 }), ei = (0, q.I4)(X.TW, { textAlign: "left", borderLeft: "1px solid ".concat(q.w4.colors.gray6), paddingLeft: "10px", gap: (0, $.D)(10), "&:first-child": { borderLeft: "none", paddingLeft: "0px" }, "@sm": { textAlign: "center", flexDirection: "column", borderLeft: "none" } }), eo = (0, q.I4)(Q.B, { justifyContent: "center", "@lg": { justifyContent: "space-between" }, variants: { statisticsDirection: { row: { flexDirection: "row" }, column: { gap: "20px !important", ["& ".concat(ei)]: { flexDirection: "column", borderLeft: "none", paddingLeft: "0px" }, ["& ".concat(er)]: { textAlign: "center" }, ["& ".concat(ea)]: { textAlign: "center" }, "@sm": { gap: "6px !important" }, "@lg": { ["& ".concat(er)]: { textAlign: "left" }, ["& ".concat(ea)]: { textAlign: "left" } } } } } }), el = (0, q.I4)(G.H2, { fontSize: "38px", lineHeight: "42px", textAlign: "center", fontFamily: q.w4.fonts.sansSerif, "@lg": { textAlign: "left" }, "@sm": { fontSize: "24px", lineHeight: "34px" } }), es = (0, q.I4)("div", { fontSize: "16px", lineHeight: "24px", textAlign: "center", marginBottom: "0px", marginTop: "18px", "@lg": { textAlign: "left" } }), ec = (0, q.I4)("div", { width: "100%", "@sm": { margin: "0 auto" }, "@md": { margin: "0 auto" } }), ed = (0, q.I4)("div", { display: "flex", marginTop: "24px", alignItems: "center", gap: (0, $.D)(20), "@sm": { flexDirection: "column", alignItems: "center", gap: "12px" }, "@md": { justifyContent: "center" } }), eu = (0, q.I4)("div", { fontSize: "14px", lineHeight: "20px" }), ep = (0, q.I4)("div", { fontSize: "16px", lineHeight: "24px", marginTop: "20px", textAlign: "center", "@lg": { textAlign: "left" } }), eh = (0, q.I4)("div", { display: "flex", gap: "6px", marginBottom: "16px", flexDirection: "column", alignItems: "center", "@lg": { flexDirection: "row" }, "@sm": { display: "none" } }), em = (0, q.I4)("div", { display: "flex", alignItems: "center", fontSize: "14px", fontWeight: 500 }), eg = (0, q.I4)("div", { display: "flex", alignItems: "center" }), ex = (0, q.I4)("div", { marginRight: "6px", maxHeight: "34px" }), ef = (0, q.I4)("div", { marginLeft: "2px", "& img": { maxWidth: "24px", marginLeft: "3px" } }), eb = (0, q.I4)("div", { display: "flex", flexDirection: "column", flex: 1 });
  var ev = n(54099), ew = n(57376), ey = n(42375), ek = n(80666), ej = n(2570), eC = n(77651);
  let eI = (e10) => e10.tabSource ? "".concat(e10.key, "-").concat(e10.tabSource) : e10.key, eS = (e10, t10) => {
    var n10, r10;
    return null != (r10 = null == (n10 = e10.find((e11) => eI(e11) === t10)) ? void 0 : n10.key) ? r10 : t10;
  }, eD = (e10, t10, n10) => {
    let r10 = e10.find((e11) => eI(e11) === t10);
    return (null == r10 ? void 0 : r10.key) === "ai-chat" && "research" === r10.tabSource ? I.A9.Enum.AI_CHAT_RESEARCH : n10;
  }, eT = (e10) => {
    let { flowMode: t10, activeTabId: n10 = t10, showPaywallNudge: r10, featureButton: a10, isFeatureButtonLoading: i10, isUploading: o10, isLoading: l10 } = e10, s2 = (0, g.useMemo)(() => a10.find((e11) => eI(e11) === n10), [a10, n10]), c2 = (0, g.useMemo)(() => {
      let e11 = "plagiarism" === t10;
      return { isFullWidth: e11 || r10, isFullWidthWithImportButton: r10, stickToLeft: "ask" === t10 || "rewrite" === t10 || e11 };
    }, [t10, r10]);
    return { currentFeature: s2, shouldShowPaywall: r10, isFeatureLoading: i10 || o10 || l10, loadingText: (null == s2 ? void 0 : s2.loadingText) || "Loading...", wrapperConfig: c2 };
  };
  var e_ = n(94326);
  let eA = ["doc", "docx", "pdf"], eE = { SIZE: "Your document is larger than 25MB. Please upload a smaller file.", TYPE: "Paperpal can scan documents in .doc, .docx or .pdf file formats." }, eP = (e10) => {
    let { isPrime: t10, isMobileView: n10 } = e10, [r10, a10] = (0, g.useState)(""), [i10, l10] = (0, g.useState)(), [s2, c2] = (0, g.useState)(), d2 = (0, g.useRef)(null), { trackCommonEvent: u2 } = (0, o._)(), p2 = (0, g.useCallback)((e11) => {
      let a11 = new URLSearchParams(window.location.search), i11 = r10.toLowerCase().endsWith(".docx");
      !n10 && (i11 && t10 || !i11) && a11.set("tab", "plagiarism-check"), a11.set("requestId", e11.requestId), a11.set("isFreeReport", String(e11.isFreeReport)), a11.set("healthCheckIntent", "plagiarism");
      let o10 = a11.toString(), l11 = "/drafts/".concat(e11.documentId).concat(o10 ? "?".concat(o10) : "");
      window.location.href = l11;
    }, [r10, t10, n10]), { mutateAsync: h2, reset: m2, isLoading: x2 } = (0, e_.b)({ onSuccessCallback: p2, documentId: void 0, source: e_.x.DASHBOARD }), f2 = (0, g.useCallback)((e11) => {
      let { msg: t11, success: n11, fileName: r11, fileType: a11, fileSize: i11 } = e11;
      u2({ type: n11 ? "file-upload" : "file-upload-failed", Success: n11, message: t11, feature: "PLAGIARISM-CHECK", fileName: null != r11 ? r11 : "", fileType: null != a11 ? a11 : "", fileSizeInBytes: null != i11 ? i11 : 0 });
    }, [u2]), b2 = (0, g.useCallback)((e11) => {
      var t11, n11;
      let r11 = null == (n11 = e11.split(".")) || null == (t11 = n11.pop()) ? void 0 : t11.toLowerCase();
      return !r11 || eA.includes(r11);
    }, []), v2 = (0, g.useCallback)((e11) => {
      let t11 = e11.size / 1048576, n11 = b2(e11.name);
      return t11 > 25 ? { isValid: false, error: eE.SIZE } : n11 ? { isValid: true, error: null } : { isValid: false, error: eE.TYPE };
    }, [b2]), w2 = (0, g.useCallback)(async (e11) => {
      l10(void 0), c2(void 0);
      let t11 = v2(e11);
      if (!t11.isValid) {
        m2(), l10(t11.error), c2(void 0), f2({ msg: t11.error, success: false, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
        return;
      }
      a10(e11.name);
      try {
        await h2(e11), f2({ msg: "File uploaded successfully", success: true, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
      } catch (t12) {
        if (t12 instanceof T.j$ && (0, S.KY)(t12.json)) {
          var n11, r11, i11;
          let a11 = null == (n11 = t12.json) ? void 0 : n11.errorCode, o10 = null == (i11 = t12.json) || null == (r11 = i11.errorDetails) ? void 0 : r11.errorMessage;
          l10(o10), c2(a11), f2({ msg: o10, success: false, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
        }
      }
    }, [v2, m2, f2, h2]), y2 = (0, g.useCallback)(() => {
      var e11;
      l10(void 0), c2(void 0), m2(), null == (e11 = d2.current) || e11.click();
    }, [m2]), k2 = (0, g.useCallback)(() => {
      l10(void 0), c2(void 0);
    }, []);
    return { fileName: r10, customError: i10, isFreePlagiarismQuotaExceeded: s2 === S.T8.enum.FREE_PLAGIARISM_DOCUMENT_EXCEEDS_QUOTA || s2 === S.T8.enum.FREE_PLAGIARISM_REMAINING_QUOTA_INSUFFICIENT || s2 === S.T8.enum.FREE_PLAGIARISM_MONTHLY_QUOTA_LAPSED, fileInputRef: d2, isUploading: x2, handleFileSelected: w2, handlePlagiarismClick: y2, clearError: k2 };
  };
  var eR = n(49863);
  let eN = (e10) => {
    let { authState: t10, isPrime: n10, source: a10 } = e10, { data: i10, isLoading: o10 } = (0, eR.Yq)({ authState: t10, enableSubscriptionHistory: a10 !== D.a.PPC }), l10 = !!n10 && !!(null == i10 ? void 0 : i10.proAnnualPackage), s2 = (0, g.useMemo)(() => {
      if (!i10) return null;
      let e11 = l10 ? i10.proAnnualPackage : i10.annualPackage, t11 = e11.effectivePricePerMonth, n11 = e11.discountedEffectivePricePerMonthDisplay;
      return { pricePerMonth: t11, discountedPrice: n11, hasDiscount: !!n11 };
    }, [i10, l10]);
    return { renderPriceDisplay: (0, g.useMemo)(() => s2 ? s2.hasDiscount ? (0, r.jsxs)(r.Fragment, { children: ["starting at just ", s2.discountedPrice, " ", (0, r.jsx)("s", { children: s2.pricePerMonth }), " /month"] }) : (0, r.jsxs)(r.Fragment, { children: [s2.pricePerMonth, "/month"] }) : null, [s2]), isLoading: o10, showProPricing: l10 };
  }, eM = (e10, t10, n10) => {
    var r10, a10, i10, o10, l10, s2, c2, d2, u2, p2, h2;
    switch (e10) {
      case "ai-chat":
        null == t10 || null == (r10 = t10.onAiChatClick) || r10.call(t10, n10);
        break;
      case "ai-illustrate":
        null == t10 || null == (a10 = t10.onAiIllustrateClick) || a10.call(t10, n10);
        break;
      case "write":
        null == t10 || null == (i10 = t10.onWriteClick) || i10.call(t10, n10);
        break;
      case "ask":
        null == t10 || null == (o10 = t10.onAskClick) || o10.call(t10, n10);
        break;
      case "plagiarism":
        null == t10 || null == (l10 = t10.onPlagiarismClick) || l10.call(t10, n10);
        break;
      case "rewrite":
        null == t10 || null == (s2 = t10.onRewriteClick) || s2.call(t10, n10);
        break;
      case "grammar":
        null == t10 || null == (c2 = t10.onGrammarClick) || c2.call(t10, n10);
        break;
      case "chat-pdf":
        null == t10 || null == (d2 = t10.onChatPdfClick) || d2.call(t10, n10);
        break;
      case "checks":
        null == t10 || null == (u2 = t10.onConsolidatedChecksClick) || u2.call(t10, n10);
        break;
      case "checks-signup":
        null == t10 || null == (p2 = t10.onChecksSignupClick) || p2.call(t10, n10);
        break;
      case "more":
        null == t10 || null == (h2 = t10.onMoreClick) || h2.call(t10, n10);
    }
  }, eL = (e10, t10) => "ai-chat" === e10 && "research" === t10 ? "dashboard_research" : "dashboard";
  var eF = n(2341), ez = n(49155), eO = n(65e3);
  let eW = (e10) => {
    var t10;
    let { shouldShowPaywall: n10, isPrime: a10, showProPricing: i10, currentFeature: o10, renderPriceDisplay: l10, isFeatureLoading: s2, loadingText: c2 } = e10;
    return (0, r.jsxs)(r.Fragment, { children: [n10 && a10 && i10 && (0, r.jsxs)(eB, { direction: "column", boxType: "blur", children: [(0, r.jsx)(eH, { size: "small", children: (0, r.jsxs)("div", { children: ["Monthly limit reached.", (0, r.jsx)("br", {}), (0, r.jsx)(eU, { children: "Get unlimited usage for your research and writing with Pro" }), " ", l10] }) }), (0, r.jsx)(eF.u, { size: "tiny", href: "/plans", trackingName: "dashboard-prompt-upgrade-to-pro", trackingProperties: { intent: "upgrade-to-pro", CTALabel: "Upgrade" }, "data-test-id": "upgrade-to-pro-button", leftIcon: (0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/pro_icon.webp", alt: "pro", width: 16, height: 16 }), children: "Upgrade" })] }), n10 && !(a10 && i10) && (null == o10 ? void 0 : o10.paywallMessage) && (0, r.jsxs)(eB, { direction: "column", boxType: "blur", children: [(0, r.jsx)(eH, { size: "small", children: (0, r.jsxs)("div", { children: [o10.paywallMessage, (0, r.jsx)("br", {}), (0, r.jsx)(eU, { children: null != (t10 = o10.paywallCustomText) ? t10 : "Get unlimited writing with Prime" }), " ", o10.paywallDescription && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("br", {}), o10.paywallDescription, " "] }), l10] }) }), (0, r.jsx)(eF.u, { size: "tiny", href: "/plans", trackingName: "dashboard-prompt-upgrade-prime", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-to-prime-button", leftIcon: (0, r.jsx)(ez.v, { stroke: "transparent", width: 16 }), children: "Upgrade" })] }), s2 && (0, r.jsx)(eB, { boxType: "blur", children: (0, r.jsxs)(G.P, { size: "small", css: { fontWeight: q.w4.fontWeights.medium, display: "flex", gap: "12px" }, children: [(0, r.jsx)(eO.y, { color: q.w4.colors.blue9, size: 20 }), c2] }) })] });
  }, eB = (0, q.I4)("div", { display: "flex", flex: 1, borderRadius: "16px", width: "calc(100% - 2px)", alignItems: "center", justifyContent: "center", height: "100%", padding: "0 20px", variants: { boxType: { blur: { backdropFilter: "blur(4px)", position: "absolute", top: 0, left: 0, zIndex: 2, height: "100%" } }, direction: { column: { flexDirection: "column", gap: "8px" } } } }), eU = (0, q.I4)("div", { display: "inline", color: q.w4.colors.blue11 }), eH = (0, q.I4)(G.P, { textAlign: "center", color: q.w4.colors.gray12, fontWeight: q.w4.fontWeights.medium, alignItems: "center", display: "flex", gap: "12px", background: q.w4.colors.gray1, padding: "4px 16px", borderRadius: "12px", "& a:hover": { textDecoration: "underline" } });
  var eq = n(98956), eG = n(58973), eV = n(23170);
  let eK = (e10) => {
    let { flowMode: t10, source: n10, isLoading: a10, isSingleFeature: o10, importDocumentCtaText: l10, importDocumentCtaTooltipText: s2, onUploadInitiated: c2 } = e10, d2 = (0, g.useRef)(null), { editor: u2 } = (0, K.R1)(), { isEditorEmpty: p2 } = (0, eV.y)(u2), { isMobileWeb: h2 } = (0, i.m)();
    if ("grammar" === t10 && p2) {
      let e11 = () => {
        if (n10 === D.a.PPC) {
          var e12;
          null == (e12 = d2.current) || e12.click();
        } else null == c2 || c2(), window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { openFeatureDrawer: h2, tab: h2 ? void 0 : "language", feature: I.A9.Enum.GRAMMAR } }));
      }, t11 = (0, r.jsxs)(eY, { isSingleFeature: o10, children: [(0, r.jsx)(J.$, { disabled: a10, onClick: (t12) => {
        t12.currentTarget.blur(), e11();
      }, color: "secondary", size: "small", leftIcon: (0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/header/word-icon.webp", alt: "Import document", className: "w-4 h-4" }), children: null != l10 ? l10 : "Import document" }), n10 === D.a.PPC && (0, r.jsx)("div", { style: { display: "none" }, children: (0, r.jsx)(eq.E, { ref: d2, accept: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }) })] });
      return a10 ? t11 : (0, r.jsx)(eG.h, { tipInfo: null != s2 ? s2 : "Supports .docx (upto 25 MB)", supportMobileTap: !h2, children: t11 });
    }
    return null;
  }, eY = (0, q.I4)("div", { position: "absolute", top: "110px", left: "15px", "@md": { top: "75px" }, "@sm": { top: "90px" }, "& button": { borderRadius: "25px", border: 0, background: q.w4.colors.gray2, color: q.w4.colors.gray12, "&:hover": { background: q.w4.colors.gray5 } }, variants: { isSingleFeature: { true: { top: "60px", "@sm": { top: "90px" } }, false: {} } } });
  var eJ = n(40898), eX = n(77205), e$ = n(64229), eQ = n(30689), eZ = n(27458), e0 = n(36014);
  let e1 = (e10) => {
    let { editor: t10, onSubmit: n10, isLoading: r10, isFileAttached: a10 = false, onPromptWarningChange: i10, currentFeature: o10, customError: l10, isPrime: s2 = false, shouldShowPaywall: c2 = false } = e10, d2 = (0, H.QM)(), { words: u2 } = (0, Y.D)(t10), { areFilesProcessing: p2 } = (0, U.v)(), [h2, m2] = (0, g.useState)(false), x2 = (0, g.useMemo)(() => {
      let e11 = null == o10 ? void 0 : o10.key;
      return "rewrite" === e11 || "write" === e11;
    }, [o10]), f2 = (0, g.useMemo)(() => {
      if (r10 || a10) return false;
      let e11 = null == t10 ? void 0 : t10.getText().trim();
      return d2.some((t11) => t11.prompt.trim() === e11 && t11.fileRequired);
    }, [t10, a10, r10, d2]), b2 = (0, g.useMemo)(() => s2 ? 500 : e0.f, [s2]), v2 = (0, g.useMemo)(() => (null == o10 ? void 0 : o10.key) === "rewrite" && 0 !== u2 && (u2 < 10 || u2 > b2), [o10, u2, b2]), w2 = (0, g.useMemo)(() => !!x2 && u2 > z.e1, [x2, u2]), y2 = !s2 && h2 && v2 && u2 > 0, k2 = (0, g.useMemo)(() => c2 ? "" : l10 || (h2 && v2 && u2 > 0 ? "Please ensure your text contains minimum 10 and maximum only ".concat(b2, " words.") : w2 && u2 > 0 ? "Please ensure your text is between 1-".concat(z.e1.toLocaleString(), " words") : f2 ? "Please attach a file" : ""), [f2, v2, w2, u2, l10, h2, b2, c2]), j2 = (0, g.useMemo)(() => r10 || f2 || 0 === u2 || w2 || !!p2, [r10, f2, u2, w2, p2]);
    (0, g.useEffect)(() => {
      null == i10 || i10(!!k2);
    }, [k2, i10]);
    let C2 = (0, g.useCallback)(() => {
      if (t10) {
        if (c2) {
          let e11 = t10.getText().trim();
          e11 && n10(e11);
          return;
        }
        if (v2) return void m2(true);
        if (!j2) {
          let e11 = t10.getText().trim();
          e11 && n10(e11), requestAnimationFrame(() => {
            t10.commands.clearContent(false);
          });
        }
      }
    }, [t10, j2, v2, n10, c2]);
    return { error: k2, isSubmitButtonDisabled: j2, onSubmitButtonPress: C2, handleKeyDown: (e11) => {
      e11.stopPropagation(), "Enter" === e11.key && !e11.shiftKey && (null == t10 ? void 0 : t10.getText().trim()) && (e11.preventDefault(), C2());
    }, isRewriteWordCountInvalid: v2, showWordLimitTooltip: y2 };
  };
  var e4 = n(74356), e2 = n(83931), e5 = n.n(e2);
  let e6 = (e10) => {
    let { features: t10 } = e10;
    return (null == t10 ? void 0 : t10.length) ? (0, r.jsx)(e3, { children: (0, r.jsx)(e8, { children: t10.map((e11) => (0, r.jsxs)(e7, { href: e11.href, trackingProperties: { sectionName: "".concat(e11.trackingSectionName), CTALabel: "".concat(e11.title) }, children: [(0, r.jsx)(e5(), { src: e11.icon, alt: e11.iconAlt, width: 54, height: 54 }), (0, r.jsxs)(te, { children: [(0, r.jsx)(e9, { children: e11.title }), (0, r.jsx)(tt, { size: "tiny", children: e11.description })] })] }, e11.href)) }) }) : null;
  }, e3 = (0, q.I4)("div", { padding: "0px 16px 9px 16px", width: "100%" }), e8 = (0, q.I4)("div", { display: "grid", width: "100%", height: "100%", gridTemplateColumns: "repeat(2, 1fr)", gap: "15px", background: q.w4.colors.gray1, "@sm": { gridTemplateColumns: "1fr" } }), e7 = (0, e4.j)((0, q.I4)("a", { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px", padding: "14px", borderRadius: "16px", background: q.w4.colors.gray2, border: q.w4.colors.gray4, textDecoration: "none", "@sm": { flexDirection: "row", padding: "10px" }, "&:hover": { background: q.w4.colors.gray3 } })), e9 = (0, q.I4)("div", { fontSize: "14px", lineHeight: "26px", fontWeight: "500", color: q.w4.colors.gray12 }), te = (0, q.I4)("div", { display: "flex", flexDirection: "column", gap: "6px", "@sm": { gap: "0px" } }), tt = (0, q.I4)(G.P, { color: q.w4.colors.gray11 });
  var tn = n(21562), tr = n(86666);
  let ta = (0, q.I4)("div", { position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", backgroundColor: q.w4.colors.blue4, color: q.w4.colors.blue12, borderRadius: (0, $.D)(16), padding: (0, $.D)(15), variants: { dragOver: { true: { backgroundColor: q.w4.colors.blue5 } } } }), ti = (e10) => {
    let { onDrop: t10, accept: n10, dropFileInfo: a10, dropFileSubText: i10 } = e10, [o10, l10] = (0, g.useState)(false), [s2, c2] = (0, g.useState)(0), u2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), c2(s2 + 1);
    }, [s2]), p2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), l10(true);
    }, []), h2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), c2(s2 - 1), 1 === s2 && l10(false);
    }, [s2]), m2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), l10(false), c2(0), t10(e11);
    }, [t10]), x2 = null == n10 ? void 0 : n10.split(",").map((e11) => e11.trim()), f2 = (null == x2 ? void 0 : x2.length) === 1 ? x2[0] : "".concat(null == x2 ? void 0 : x2.slice(0, -1).join(", "), " and ").concat(null == x2 ? void 0 : x2.at(-1));
    return (0, r.jsx)(r.Fragment, { children: (0, r.jsxs)(ta, { onDragEnter: (e11) => u2(e11), onDragOver: (e11) => p2(e11), onDragLeave: (e11) => h2(e11), onDrop: m2, dragOver: o10, children: [(0, r.jsx)("h2", { style: { margin: "0px" }, children: a10 || "Drop your file here to upload" }), (0, r.jsx)(d.h, { height: 10 }), (0, r.jsx)(G.P, { children: i10 || "File formats supported: ".concat(f2) })] }) });
  }, to = (e10) => {
    var t10, n10, i10, o10, l10;
    let { text: s2, accept: c2, showDocxIcon: d2 = false, showPDFIcon: u2 = false, showChatPdfIcon: p2 = false, isError: h2, source: m2, onUploadClick: x2, onDrop: f2, showDropZone: b2, trackingName: v2, dataTestId: w2, maxFiles: y2, fileUploadSection: k2, isMobileView: j2 = false, onPrimeUpgradeClick: C2, onChecksChange: I2, isUserPrime: S2 = false, disableUploadWhenNoChecksSelected: T2 = false, signupGated: _2 = false, signupGatedTooltip: A2, tooltipTrigger: E2, tooltipContent: P2, uploadButtonText: R2 } = e10, N2 = (0, g.useCallback)(() => {
      var e11;
      let t11 = {};
      return null == k2 || null == (e11 = k2.list) || e11.forEach((e12) => {
        if (e12.checkbox && e12.featureKey) {
          var n11;
          t11[e12.featureKey] = !!S2 && !!e12.isPrime || null != (n11 = e12.defaultChecked) && n11;
        }
      }), t11;
    }, [null == k2 ? void 0 : k2.list, S2]), { data: M2 } = (0, a.w)({ enabled: m2 !== D.a.PPC }), L2 = null == M2 ? void 0 : M2.IS_JOURNAL_FIT_ENABLED_IN_CHECKS, [F2, z2] = (0, g.useState)(N2), O2 = T2 && !(null != (o10 = null == k2 ? void 0 : k2.list) ? o10 : []).some((e11) => {
      var t11, n11;
      return e11.checkbox && e11.featureKey && null != (n11 = null != (t11 = F2[e11.featureKey]) ? t11 : e11.defaultChecked) && n11;
    });
    (0, g.useEffect)(() => {
      let e11 = N2();
      Object.keys(e11).length > 0 && (z2(e11), null == I2 || I2(e11));
    }, [S2, L2]);
    let W2 = (0, g.useCallback)((e11, t11) => {
      z2((n11) => {
        let r10 = { ...n11, [e11]: t11 };
        return null == I2 || I2(r10), r10;
      });
    }, [I2]), U2 = [d2 && { src: "https://cdn.paperpal.com/assets/images/icons/word-doc-illustration.svg", alt: "docx icon", width: 27, height: 28 }, u2 && { src: "https://cdn.paperpal.com/assets/images/icons/pdf-icon.svg", alt: "pdf icon", width: 27, height: 28 }, p2 && { src: "https://cdn.paperpal.com/assets/images/icons/pdf-Illustration.webp", alt: "chat pdf icon", width: 62, height: 62 }].filter((e11) => !!e11), H2 = (0, r.jsxs)(J.$, { color: "primary", size: "small", onClick: x2, disabled: O2, leftIcon: (0, r.jsx)(eC.I, { name: "arrowUpBracket", width: 8, variant: "regular" }), trackingName: v2, "data-test-id": w2, children: [" ", null != (l10 = null != R2 ? R2 : null == k2 || null == (t10 = k2.button) ? void 0 : t10.text) ? l10 : "Upload", (m2 === D.a.PPC || p2) && !_2 && (0, r.jsx)(tv, { children: (0, r.jsx)(eq.E, { accept: c2, maxFiles: y2 }) })] });
    return (0, r.jsx)(r.Fragment, { children: (0, r.jsxs)(tg, { isError: h2, children: [b2 && (0, r.jsx)(ti, { onDrop: f2, accept: c2, dropFileInfo: null == k2 ? void 0 : k2.dropFileInfo, dropFileSubText: null == k2 ? void 0 : k2.dropFileSubText }), (0, r.jsx)(tx, { children: (0, r.jsx)(tf, { children: U2.map((e11, t11) => (0, r.jsx)(e5(), { src: e11.src, alt: e11.alt, width: e11.width, height: e11.height }, t11)) }) }), (0, r.jsxs)(tb, { children: [(0, r.jsx)(G.P, { size: "small", children: s2 }), _2 && A2 ? (0, r.jsx)(tn.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(tn.sb, { children: [(0, r.jsx)(tn.k$, { asChild: true, children: (0, r.jsx)("div", { children: H2 }) }), (0, r.jsx)(tn.KL, { children: (0, r.jsxs)(tn.ZI, { side: "bottom", theme: "gray-card", style: { background: "".concat(q.w4.colors.blue4), border: "1px solid ".concat(q.w4.colors.gray5), textAlign: "left", fontSize: "13px", color: "".concat(q.w4.colors.blue12), fontWeight: 500 }, children: [A2, (0, r.jsx)(tn.PR, {})] }) })] }) }) : (0, r.jsx)("div", { children: H2 })] }), !!(null == k2 || null == (n10 = k2.list) ? void 0 : n10.length) && (0, r.jsxs)(tp, { children: [(0, r.jsx)(tu, { children: j2 ? null == k2 || null == (i10 = k2.listPrefix) ? void 0 : i10.replace(/\s*-\s*$/, "") : null == k2 ? void 0 : k2.listPrefix }), (() => {
      var e11;
      let t11 = null != (e11 = null == k2 ? void 0 : k2.list) ? e11 : [], n11 = (e12) => {
        var t12, n12, a10, i11;
        return (0, r.jsxs)(r.Fragment, { children: [e12.checkbox ? (0, r.jsx)(tc, { checked: e12.featureKey ? null != (n12 = null != (t12 = F2[e12.featureKey]) ? t12 : e12.defaultChecked) && n12 : null != (a10 = e12.defaultChecked) && a10, text: e12.text, onCheckedChange: e12.isPrime && !S2 ? () => null == C2 ? void 0 : C2() : e12.featureKey ? (t13) => W2(e12.featureKey, t13) : void 0 }) : e12.icon ? (0, r.jsx)(e5(), { src: e12.icon, alt: e12.text, width: 16, height: 16 }) : null, (0, r.jsx)(th, { onClick: e12.checkbox ? e12.isPrime && !S2 ? () => null == C2 ? void 0 : C2() : e12.featureKey ? () => {
          var t13, n13;
          return W2(e12.featureKey, !(null != (n13 = null != (t13 = F2[e12.featureKey]) ? t13 : e12.defaultChecked) && n13));
        } : void 0 : void 0, onKeyDown: e12.checkbox ? (t13) => {
          if ("Enter" === t13.key || " " === t13.key) {
            if (t13.preventDefault(), e12.isPrime && !S2) null == C2 || C2();
            else if (e12.featureKey) {
              var n13, r10;
              W2(e12.featureKey, !(null != (r10 = null != (n13 = F2[e12.featureKey]) ? n13 : e12.defaultChecked) && r10));
            }
          }
        } : void 0, tabIndex: e12.checkbox ? 0 : void 0, role: e12.checkbox ? "button" : void 0, css: e12.checkbox ? { cursor: "pointer", userSelect: "none" } : void 0, children: e12.text }), e12.badgeIcon && (0, r.jsx)(tw, { children: (0, r.jsx)(e5(), { src: e12.badgeIcon, alt: null != (i11 = e12.badgeLabel) ? i11 : "", width: 16, height: 16 }) })] });
      };
      return (0, r.jsx)(r.Fragment, { children: t11.map((e12, t12) => (0, r.jsx)(ts, { tooltip: e12.primeTooltip, children: n11(e12) }, t12)) });
    })()] }), (null == k2 ? void 0 : k2.listDescription) && (0, r.jsx)(G.P, { size: "small", children: k2.listDescription }), E2 && (0, r.jsx)(tn.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(tn.sb, { children: [(0, r.jsx)(tn.k$, { css: { background: "transparent", border: 0, padding: 0, cursor: "pointer", marginTop: (0, $.D)(12) }, asChild: true, children: (0, r.jsx)("div", { dangerouslySetInnerHTML: (0, B.Y)(E2) }) }), (0, r.jsxs)(tn.ZI, { size: "big", side: "bottom", theme: "gray-card", style: { maxWidth: "247px", background: "".concat(q.w4.colors.blue2), border: "1px solid ".concat(q.w4.colors.gray5), textAlign: "left", lineHeight: "24px", padding: "17px 12px 17px 19px" }, children: [(0, r.jsx)("div", { dangerouslySetInnerHTML: (0, B.Y)(P2 || "") }), (0, r.jsx)(tn.PR, {})] })] }) }), (null == k2 ? void 0 : k2.textLink) && (0, r.jsx)(td, { children: (0, r.jsx)(J.$, { size: "small", onClick: k2.textLink.onClick, children: k2.textLink.text }) })] }) });
  }, tl = { width: "258px", maxWidth: "258px", padding: 0, borderRadius: (0, $.D)(12), backgroundColor: q.w4.colors.gray1, color: q.w4.colors.blue12, boxShadow: "0px 6px 28px rgba(46, 85, 158, 0.25)", "& svg": { fill: q.w4.colors.gray1 } }, ts = (e10) => {
    let { tooltip: t10, children: n10 } = e10;
    return t10 ? (0, r.jsx)(eG.h, { side: "top", sideOffset: 6, css: tl, tipInfo: (0, r.jsxs)(ty, { children: [(0, r.jsx)(tk, { children: t10.description }), t10.linkHref && (0, r.jsx)(tj, { href: t10.linkHref, target: "_blank", rel: "noopener noreferrer", children: t10.linkText })] }), children: (0, r.jsx)(tm, { children: n10 }) }) : (0, r.jsx)(tm, { children: n10 });
  }, tc = (e10) => {
    let { checked: t10, text: n10, onCheckedChange: a10 } = e10;
    return (0, r.jsx)(tr.S, { size: "small", checked: t10, "aria-label": n10, onCheckedChange: (e11) => null == a10 ? void 0 : a10(true === e11), css: { cursor: "pointer" } });
  }, td = (0, q.I4)("div", { display: "flex", justifyContent: "flex-end", marginTop: (0, $.D)(12), width: "100%", "& button": { background: "none", color: q.w4.colors.gray11, boxShadow: "none", "&:hover": { textDecoration: "underline", boxShadow: "none" } } }), tu = (0, q.I4)("div", { fontSize: (0, $.D)(14), "@sm": { width: "100%", textAlign: "center" } }), tp = (0, q.I4)("div", { display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: (0, $.D)(8), marginTop: (0, $.D)(30) }), th = (0, q.I4)("div", { fontSize: "14px", lineHeight: "16px", fontWeight: "700" }), tm = (0, q.I4)("div", { display: "flex", alignItems: "center", gap: "4px" }), tg = (0, q.I4)("div", { borderRadius: (0, $.D)(16), position: "relative", display: "flex", flex: 1, justifyContent: "center", padding: "".concat((0, $.D)(15), " ").concat((0, $.D)(20)), border: "1px dashed ".concat(q.w4.colors.gray10), background: q.w4.colors.gray1, flexDirection: "column", gap: (0, $.D)(8), textAlign: "center", variants: { isError: { true: { borderColor: q.w4.colors.red10 } } } }), tx = (0, q.I4)("div", { display: "flex", flexDirection: "column", alignItems: "center", gap: (0, $.D)(8) }), tf = (0, q.I4)("div", { display: "flex", gap: (0, $.D)(6) }), tb = (0, q.I4)("div", { display: "flex", flexFlow: "column", gap: "8px", button: { padding: "7px 12px", minWidth: "118px" } }), tv = (0, q.I4)("div", { position: "absolute", inset: 0, zIndex: 1, button: { width: "100%", height: "100%", opacity: 0, cursor: "pointer" } }), tw = (0, q.I4)("span", { display: "inline-flex", alignItems: "center", flexShrink: 0 }), ty = (0, q.I4)("div", { display: "flex", flexDirection: "column", gap: (0, $.D)(4), padding: "".concat((0, $.D)(14), " ").concat((0, $.D)(16)) }), tk = (0, q.I4)("p", { margin: 0, fontSize: (0, $.D)(12), fontWeight: 500, lineHeight: (0, $.D)(20), color: q.w4.colors.blue12 }), tj = (0, q.I4)("a", { alignSelf: "flex-start", fontSize: (0, $.D)(12), fontWeight: 500, lineHeight: (0, $.D)(20), color: q.w4.colors.blue9, textDecoration: "underline", "&:hover": { textDecoration: "none" } }), tC = (e10) => {
    var t10, n10, a10, i10, o10, l10, s2, c2, d2, u2;
    let { currentFeature: p2, isLoading: h2, handleChecksUploadClick: m2, handleDrop: g2, isPrime: x2 = false, customError: f2, source: b2, showDropZone: v2 = false, featureButton: w2, isMobileView: y2, onPlagiarismUploadClick: k2, maxFiles: j2, isFreePlagiarismQuotaExceeded: C2, onUpgradeClick: I2, onChecksChange: S2, tooltipTrigger: T2, tooltipContent: _2, uploadButtonText: A2, dragAndDropFilesTextPlagiarism: E2, dragAndDropText: P2, multipleFilesText: R2, pdfFileText: N2, maxWordsTextForPrime: M2, maxWordsTextForFree: L2 } = e10;
    if (((null == p2 ? void 0 : p2.key) === "checks" || (null == p2 ? void 0 : p2.key) === "checks-signup") && !h2 && m2 && g2) {
      let e11 = "checks-signup" === p2.key;
      return (0, r.jsx)(to, { text: "".concat(null != (i10 = null == p2 || null == (t10 = p2.fileUploadSection) ? void 0 : t10.fileUploadText) ? i10 : "", " ").concat(x2 ? "" : null != (o10 = null == p2 || null == (n10 = p2.fileUploadSection) ? void 0 : n10.maximumWordsText) ? o10 : ""), accept: ".doc,.docx", isError: !!f2, source: b2, onUploadClick: m2, onDrop: g2, showDropZone: v2, showDocxIcon: true, trackingName: "dashboard-prompt-upload-document", dataTestId: "consolidated-checks-upload-button", fileUploadSection: null == w2 || null == (a10 = w2.find((e12) => e12.key === p2.key)) ? void 0 : a10.fileUploadSection, isMobileView: y2, onPrimeUpgradeClick: I2, onChecksChange: S2, isUserPrime: x2, disableUploadWhenNoChecksSelected: b2 === D.a.DASHBOARD, signupGated: e11, signupGatedTooltip: e11 ? "Sign up to upload" : void 0, tooltipTrigger: T2, tooltipContent: _2, uploadButtonText: A2 });
    }
    return (null == p2 ? void 0 : p2.key) === "plagiarism" && !h2 && g2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(to, { text: E2 || (null == p2 || null == (l10 = p2.fileUploadSection) ? void 0 : l10.fileUploadText) || "Drag & drop files, Max. 25 MB", accept: ".pdf,.doc,.docx", isError: !!f2, source: b2, onUploadClick: k2, onDrop: g2, showDropZone: v2, showDocxIcon: true, showPDFIcon: true, trackingName: "dashboard-prompt-upload-document", dataTestId: "plagiarism-upload-button", isMobileView: y2, tooltipTrigger: T2, tooltipContent: _2, uploadButtonText: A2 }), C2 && (0, r.jsxs)(tI, { children: ["Your document exceeds the 7000-word monthly limit.", " ", (0, r.jsx)(tS, { href: "/plans", trackingName: "dashboard-plagiarism-prompt-upgrade-prime", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade to Prime" }, dataId: "upgrade-to-prime-button", variant: "link", children: "Upgrade" })] })] }) : (null == p2 ? void 0 : p2.key) === "chat-pdf" && !h2 && g2 ? (0, r.jsx)(to, { text: "".concat((null == p2 || null == (s2 = p2.fileUploadSection) ? void 0 : s2.fileUploadText) || P2 || "Drag & drop ", " ").concat(b2 === D.a.DASHBOARD ? R2 : (null == p2 || null == (c2 = p2.fileUploadSection) ? void 0 : c2.maximumWordsText) || N2 || "pdf file,", " ").concat(x2 ? M2 || "Max. 100 MB, 500 pages" : "".concat((null == p2 || null == (d2 = p2.fileUploadSection) ? void 0 : d2.maximumWordsText) || L2 || "Max. 50 MB, 100 pages")), isError: !!f2, accept: ".pdf", source: b2, onDrop: g2, showDropZone: v2, showChatPdfIcon: true, trackingName: "dashboard-prompt-upload-chat-pdf", dataTestId: "chat-pdf-upload-button", maxFiles: j2, fileUploadSection: null == w2 || null == (u2 = w2.find((e11) => "chat-pdf" === e11.key)) ? void 0 : u2.fileUploadSection, isMobileView: y2, tooltipTrigger: T2, tooltipContent: _2, uploadButtonText: A2 }) : (null == p2 ? void 0 : p2.key) !== "more" || h2 ? null : (0, r.jsx)(e6, { features: p2.featuresThumbnails });
  }, tI = (0, q.I4)(G.P, { color: q.w4.colors.red11, fontSize: (0, $.D)(14), marginTop: (0, $.D)(8) }), tS = (0, q.I4)(eF.u, { color: q.w4.colors.blue11, fontSize: "inherit", fontWeight: 600, lineHeight: "inherit", fontFamily: "inherit", textDecoration: "none", cursor: "pointer", display: "inline", padding: 0, margin: 0 }), tD = (e10) => {
    let { popoverButtons: t10, selectedPopoverAction: n10, onPopoverSelect: a10, shouldShowPaywall: i10 = false, hasConsumedRewrite: l10, onChipHover: s2, onChipHoverEnd: c2, defaultFirstActive: d2 = true } = e10, { trackCommonEvent: u2 } = (0, o._)(), p2 = t10 && t10.length > 1 && a10 && !i10 && !l10, h2 = (0, g.useCallback)((e11) => {
      u2({ type: "click-to-track-paperpal", trackingName: e11.title, typeofCTA: "button", CTALabel: e11.title }), null == a10 || a10(e11);
    }, [u2, a10]);
    return p2 && t10 ? (0, r.jsx)(tT, { children: t10.map((e11, t11) => {
      let a11 = (null == n10 ? void 0 : n10.title) === e11.title || !n10 && d2 && 0 === t11;
      return (0, r.jsxs)(t_, { isActive: a11, type: "button", onClick: () => h2(e11), onMouseEnter: () => null == s2 ? void 0 : s2(e11), onMouseLeave: () => null == c2 ? void 0 : c2(), "data-test-id": "feature-action-button-".concat(e11.title), children: [a11 && (0, r.jsx)(eC.I, { name: "check", variant: "regular", width: 12, color: "currentColor" }), e11.title] }, t11);
    }) }) : null;
  }, tT = (0, q.I4)("div", { background: q.w4.colors.white, borderRadius: "10px", display: "flex", gap: (0, $.D)(8), overflowX: "auto", scrollbarWidth: "none", width: "100%", flex: 1, "@lg": { paddingRight: (0, $.D)(40) }, "&::-webkit-scrollbar": { display: "none" } }), t_ = (0, q.I4)("button", { display: "flex", alignItems: "center", gap: (0, $.D)(4), padding: "".concat((0, $.D)(6), " ").concat((0, $.D)(14)), borderRadius: (0, $.D)(20), fontSize: (0, $.D)(14), fontWeight: q.w4.fontWeights.medium, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.2s ease", border: "1px solid ".concat(q.w4.colors.gray5), background: q.w4.colors.white, color: q.w4.colors.gray12, variants: { isActive: { true: { background: q.w4.colors.white, border: "1px solid ".concat(q.w4.colors.blue9), color: q.w4.colors.blue11 } } } }), tA = (e10) => {
    let { wordLimitText: t10, wordLimitTooltip: n10 } = e10;
    return (0, r.jsxs)("div", { children: [t10 && (0, r.jsx)(tE, { children: t10 }), n10 && (0, r.jsx)(tn.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(tn.sb, { children: [(0, r.jsx)(tn.k$, { css: { background: "transparent", border: 0, padding: 0, verticalAlign: "middle", marginRight: (0, $.D)(4) }, children: (0, r.jsx)(eC.I, { width: "12", variant: "regular", name: "circleInfo" }) }), (0, r.jsxs)(tn.ZI, { children: [(0, r.jsx)(G.P, { css: { color: q.w4.colors.white, fontSize: "12px", lineHeight: "16px", padding: (0, $.D)(8), display: "block", whiteSpace: "pre-wrap", maxWidth: (0, $.D)(224), wordBreak: "break-word" }, children: n10 }), (0, r.jsx)(tn.PR, {})] })] }) }), " "] });
  }, tE = (0, q.I4)("span", { color: q.w4.colors.gray11, display: "inline-block", marginRight: "6px", fontSize: "14px", "@md": { fontSize: "12px", marginRight: "4px" }, "@sm": { fontSize: "12px", marginRight: "4px" } }), tP = (e10) => {
    var t10, n10, a10, i10;
    let { showFooter: o10, isPrime: l10, onBuyMoreClick: s2, onUpgradeClick: c2, isSubmitButtonDisabled: d2, onSubmitButtonPress: u2, currentFeature: p2, source: h2, isMobileView: m2, isEssential: g2, disableFooter: x2 = false, selectedPopoverAction: f2, onPopoverSelect: b2, shouldShowPaywall: v2, hasConsumedRewrite: w2, upgradeLinkText: y2, onChipHover: k2, onChipHoverEnd: j2, defaultFirstActive: C2 } = e10, I2 = !!(null == p2 ? void 0 : p2.wordLimitText) && !((null == p2 ? void 0 : p2.key) === "chat-pdf" && !g2);
    return x2 ? null : (0, r.jsxs)(tB, { children: [(0, r.jsx)(tD, { popoverButtons: null == p2 || null == (t10 = p2.popover) ? void 0 : t10.buttonMode, selectedPopoverAction: f2, onPopoverSelect: b2, isMobileView: m2, shouldShowPaywall: v2, hasConsumedRewrite: w2, onChipHover: k2, onChipHoverEnd: j2, defaultFirstActive: C2 }), o10 && (null == p2 ? void 0 : p2.key) === "chat-pdf" && h2 === D.a.PPC && (0, r.jsx)(tq, { children: (0, r.jsxs)(tG, { children: [(null == p2 ? void 0 : p2.bottomPreCtaText) && p2.bottomPreCtaText ? (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(p2.bottomPreCtaText) }) : (0, r.jsx)("b", { children: "Tip -" }), " ", (0, r.jsx)(J.$, { href: "".concat("https://sso.editage.com", "/signup?&continue=").concat(encodeURIComponent("".concat("https://edit.paperpal.com", "/login?redirectTo=").concat(encodeURIComponent("/chat-pdf"), "&referral=").concat(encodeURIComponent(window.location.href)))), variant: "link", size: "small", children: (null == p2 || null == (n10 = p2.bottomCta) ? void 0 : n10.text) || "Sign up" }), " ", (null == p2 ? void 0 : p2.bottomPostCtaText) && p2.bottomPostCtaText ? (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(p2.bottomPostCtaText) }) : "to upload multiple files in one go"] }) }), o10 && (null == p2 ? void 0 : p2.key) !== "chat-pdf" && h2 === D.a.PPC && (0, r.jsx)(tq, { children: (0, r.jsxs)(tG, { children: [(0, r.jsx)("b", { children: "Tip:" }), " Upload .docx file to get comprehensive checks of Plagiarism, AI Detection, and Grammar."] }) }), (0, r.jsxs)(tR, { children: [I2 && p2 && (0, r.jsxs)(tH, { children: [(0, r.jsx)(tA, { wordLimitText: p2.wordLimitText, wordLimitTooltip: p2.wordLimitTooltip }), !l10 && !o10 && h2 !== D.a.PPC && (0, r.jsx)(tU, { size: "tiny", variant: "link", ...c2 ? { onClick: c2 } : { href: "/plans" }, trackingName: "dashboard-prompt-upgrade-prime-footer", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button-footer", children: null != (a10 = null != y2 ? y2 : null == p2 ? void 0 : p2.upgradeLinkText) ? a10 : "Upgrade" }), l10 && (null == p2 ? void 0 : p2.showUpgradeinWordLimit) && !o10 && h2 !== D.a.PPC && (0, r.jsx)(tU, { size: "tiny", variant: "link", href: "/plans", trackingName: "dashboard-prompt-upgrade-prime-footer", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button-footer", children: null != (i10 = null != y2 ? y2 : null == p2 ? void 0 : p2.upgradeLinkText) ? i10 : "Upgrade" })] }), (() => {
      if (o10) {
        var e11, t11;
        return (null == p2 ? void 0 : p2.key) === "chat-pdf" ? g2 && h2 !== D.a.PPC ? (0, r.jsx)(tW, { size: "tiny", variant: "link", href: "/plans", trackingName: "dashboard-prompt-upgrade", trackingProperties: { intent: "upgrade", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button", children: null != (e11 = null != y2 ? y2 : null == p2 ? void 0 : p2.upgradeLinkText) ? e11 : "Upgrade" }) : null : l10 && s2 ? (0, r.jsx)(tW, { size: "tiny", variant: "link", onClick: s2, trackingName: "dashboard-prompt-buy-more-word", trackingProperties: { intent: "buy-more-words", CTALabel: "Buy More" }, "data-test-id": "buy-more-words-button", children: "Buy More" }) : h2 === D.a.PPC ? null : (0, r.jsx)(tW, { size: "tiny", variant: "link", ...c2 ? { onClick: c2 } : { href: "/plans" }, trackingName: "dashboard-prompt-upgrade", trackingProperties: { intent: "upgrade", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button", children: null != (t11 = null != y2 ? y2 : null == p2 ? void 0 : p2.upgradeLinkText) ? t11 : "Upgrade" });
      }
      return u2 ? (0, r.jsx)(tN, { children: (0, r.jsx)(eG.h, { tipInfo: "Submit", supportMobileTap: !m2, children: (0, r.jsx)(tO, { onClick: u2, disabled: d2, "data-test-id": "submit-button", ariaLabel: "Submit button", disableGa4Tracking: true, children: (0, r.jsx)(tM, { children: (0, r.jsx)(eC.I, { name: "arrowRight", variant: "solid" }) }) }) }) }) : null;
    })()] })] });
  }, tR = (0, q.I4)("div", { display: "flex", alignItems: "center", gap: (0, $.D)(12), marginLeft: "auto", padding: "".concat((0, $.D)(4), " 0") }), tN = (0, q.I4)("div", { display: "flex" }), tM = (0, q.I4)("span", { width: (0, $.D)(20), height: (0, $.D)(20), "&>svg": { width: "100%", height: "100%" } }), tL = { display: "flex", paddingBlock: (0, $.D)(7), paddingInline: (0, $.D)(5), fontSize: (0, $.D)(12), fontWeight: 600, borderRadius: (0, $.D)(6) }, tF = { background: q.w4.colors.blue11, "&:disabled": { cursor: "not-allowed", background: q.w4.colors.blue4, color: q.w4.colors.gray1 } }, tz = (0, q.I4)(J.$, tL), tO = (0, q.I4)(tz, tF, { width: (0, $.D)(36), height: (0, $.D)(36), padding: 0, alignItems: "center", justifyContent: "center", borderRadius: "9999px", flexShrink: 0, "&:disabled": { background: q.w4.colors.blue6 } }), tW = (0, q.I4)(eF.u, { ...tL, ...tF }), tB = (0, q.I4)("div", { display: "flex", alignItems: "center", paddingTop: (0, $.D)(16), justifyContent: "space-between", background: q.w4.colors.gray1, flexDirection: "column", gap: (0, $.D)(5), "@lg": { flexDirection: "row", gap: (0, $.D)(15), paddingTop: (0, $.D)(10) } }), tU = (0, q.I4)(eF.u, { fontSize: (0, $.D)(12), fontWeight: 600, lineHeight: "20px", padding: 0 }), tH = (0, q.I4)("div", { display: "flex", alignItems: "center", gap: (0, $.D)(4) }), tq = (0, q.I4)("div", { display: "flex", gap: "8px", alignItems: "center" }), tG = (0, q.I4)("div", { fontSize: "14px", color: q.w4.colors.gray12 }), tV = (e10) => {
    var t10, n10;
    let { editor: a10, onSubmit: o10, isLoading: l10, className: s2, isFileAttached: c2, onPromptWarningChange: d2, disableCurrentDocument: u2 = false, hideFileAttachmentOption: p2 = false, disableFileAttachementOption: h2 = false, shouldShowPaywall: m2 = false, isPrime: g2 = false, onBuyMoreClick: x2, showFooter: f2 = false, currentFeature: b2, source: v2, customError: w2, selectedPopoverAction: y2, onPopoverSelect: k2, hasConsumedRewrite: j2, isEssential: C2, disableFooter: I2 = false, disableEditor: S2 = false, handleChecksUploadClick: T2, handleDrop: _2, showDropZone: A2 = false, featureButton: E2, maxFiles: P2, onPlagiarismUploadClick: R2, featureButtonItems: N2, orderedButtonsCount: M2 = 0, onErrorChange: L2, isFreePlagiarismQuotaExceeded: F2, featureName: z2, onUpgradeClick: O2, onChecksChange: W2, tooltipTrigger: B2, tooltipContent: U2, uploadButtonText: H2, dragAndDropText: q2, multipleFilesText: G2, pdfFileText: V2, dragAndDropFilesTextPlagiarism: K2, upgradeLinkText: Y2, placeholderText: J2, maxWordsTextForPrime: X2, maxWordsTextForFree: $2, promptBoxDesktopHeight: Q2, promptBoxMobileHeight: Z2, isSingleFeature: ee2 = false, useAiChatInput: et2 = false, aiChatInputConfig: en2, onSignupClick: er2, onChipHover: ea2, onChipHoverEnd: ei2, defaultFirstActive: eo2 } = e10, { isBreakpointSm: el2 } = (0, i.m)();
    return (0, r.jsxs)(tY, { children: [!el2 && N2 && M2 > 1 && (0, r.jsx)(tZ, { children: N2 }), (0, r.jsx)(t$, { isPaywall: m2, children: et2 ? (0, r.jsx)(eJ.V, { onSend: o10, onCancel: () => {
    }, fullWidth: true, hideQuickActions: true, fillInputRef: null == en2 ? void 0 : en2.fillInputRef, previewPromptRef: null == en2 ? void 0 : en2.previewPromptRef, openFileAttachRef: null == en2 ? void 0 : en2.openFileAttachRef, webSearchEnabled: null == en2 ? void 0 : en2.webSearchEnabled, onWebSearchToggle: null == en2 ? void 0 : en2.onWebSearchToggle, footerRightContent: null == en2 ? void 0 : en2.footerContent, voiceUserId: null == en2 ? void 0 : en2.voiceUserId, voiceUiSurface: null == en2 ? void 0 : en2.voiceUiSurface, footerPills: (null == b2 || null == (n10 = b2.popover) || null == (t10 = n10.buttonMode) ? void 0 : t10.length) ? (0, r.jsx)(tD, { popoverButtons: b2.popover.buttonMode, selectedPopoverAction: y2, onPopoverSelect: k2, isMobileView: el2, shouldShowPaywall: m2, hasConsumedRewrite: j2, onChipHover: ea2, onChipHoverEnd: ei2, defaultFirstActive: eo2 }) : void 0, isFullHeight: true, promptBoxDesktopHeight: Q2, promptBoxMobileHeight: Z2, withoutBorder: true, isPublicPage: v2 === D.a.PPC, onSignupClick: er2, hideLibraryAndConnectApps: v2 !== D.a.PPC }) : (0, r.jsx)(tK, { editor: a10, onSubmit: o10, isLoading: l10, className: s2, isFileAttached: c2, onPromptWarningChange: d2, disableCurrentDocument: u2, hideFileAttachmentOption: p2, disableFileAttachementOption: h2, shouldShowPaywall: m2, isPrime: g2, onBuyMoreClick: x2, showFooter: f2, currentFeature: b2, source: v2, customError: w2, selectedPopoverAction: y2, onPopoverSelect: k2, hasConsumedRewrite: j2, isEssential: C2, disableFooter: I2, disableEditor: S2, handleChecksUploadClick: T2, handleDrop: _2, showDropZone: A2, featureButton: E2, maxFiles: P2, onPlagiarismUploadClick: R2, onErrorChange: L2, isFreePlagiarismQuotaExceeded: F2, featureName: z2, onUpgradeClick: O2, onChecksChange: W2, tooltipTrigger: B2, tooltipContent: U2, uploadButtonText: H2, dragAndDropText: q2, multipleFilesText: G2, pdfFileText: V2, dragAndDropFilesTextPlagiarism: K2, upgradeLinkText: Y2, placeholderText: J2, maxWordsTextForPrime: X2, maxWordsTextForFree: $2, promptBoxDesktopHeight: Q2, promptBoxMobileHeight: Z2, isSingleFeature: ee2, isMobileView: el2, onSignupClick: er2 }) })] });
  }, tK = (e10) => {
    let { editor: t10, onSubmit: n10, isLoading: a10, className: i10, isFileAttached: o10, onPromptWarningChange: l10, disableCurrentDocument: s2 = false, hideFileAttachmentOption: c2 = false, disableFileAttachementOption: d2 = false, shouldShowPaywall: u2 = false, isPrime: p2 = false, onBuyMoreClick: h2, showFooter: m2 = false, currentFeature: x2, source: f2, customError: b2, selectedPopoverAction: v2, onPopoverSelect: w2, hasConsumedRewrite: y2, isEssential: k2, disableFooter: j2 = false, disableEditor: C2 = false, handleChecksUploadClick: I2, handleDrop: S2, showDropZone: T2 = false, featureButton: _2, maxFiles: A2, onPlagiarismUploadClick: E2, onErrorChange: P2, isFreePlagiarismQuotaExceeded: R2, featureName: N2, onUpgradeClick: M2, onChecksChange: L2, tooltipTrigger: F2, tooltipContent: z2, uploadButtonText: O2, dragAndDropText: W2, multipleFilesText: B2, pdfFileText: U2, dragAndDropFilesTextPlagiarism: H2, upgradeLinkText: q2, placeholderText: G2, maxWordsTextForPrime: V2, maxWordsTextForFree: K2, promptBoxDesktopHeight: Y2, promptBoxMobileHeight: J2, isSingleFeature: X2 = false, isMobileView: $2, onSignupClick: Q2 } = e10, { error: Z2, isSubmitButtonDisabled: ee2, onSubmitButtonPress: et2, handleKeyDown: en2, showWordLimitTooltip: er2 } = e1({ editor: t10, onSubmit: n10, isLoading: a10, isFileAttached: o10, onPromptWarningChange: l10, currentFeature: x2, customError: b2, isPrime: p2, shouldShowPaywall: u2 }), { productName: ea2, isExtension: ei2 } = (0, eX.Gz)(), eo2 = (0, eX.R3)(), el2 = !a10, es2 = $2 ? J2 ? X2 ? 80 : 126 : 0 : Y2 ? X2 ? 80 : 126 : 0;
    (0, g.useEffect)(() => {
      null == P2 || P2(Z2, er2);
    }, [Z2, er2, P2]), (0, g.useEffect)(() => {
      if (t10 && (null == t10 ? void 0 : t10.view) && !$2) {
        let e11 = (null == x2 ? void 0 : x2.key) === "chat-pdf" || (null == x2 ? void 0 : x2.key) === "plagiarism";
        requestAnimationFrame(() => {
          if (t10.view) if (e11) t10.commands.blur();
          else try {
            t10.commands.focus("start"), t10.view.dom.scrollIntoView({ block: "nearest" });
          } catch (e12) {
            return;
          }
        });
      }
    }, [t10, $2, null == x2 ? void 0 : x2.key]), (0, g.useEffect)(() => {
      t10 && (C2 ? (t10.setEditable(false), t10.commands.blur()) : t10.setEditable(true));
    }, [t10, C2]);
    let ec2 = (0, g.useMemo)(() => ({ sessionId: "", editorType: eQ.zR.GuestEditor, documentId: "", collabToken: "", aiToken: "", shouldRunOnPersistence: true, shouldClearTextOnLoad: true, indexedDBName: "ungated-editor-indexed-db" }), []);
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(tQ, { isContextAvailable: !!o10, isError: !!Z2, onKeyDown: en2, isEditorDisabled: C2, children: (0, r.jsx)(t0, { isEditorDisabled: C2, className: "editor-wrapper ".concat(i10 || ""), style: { height: $2 ? J2 ? Number(J2) - es2 : "auto" : Y2 ? Number(Y2) - es2 : "auto" }, children: (0, r.jsx)(eZ.T0, { ...ec2, placeholder: G2 }) }) }), (0, r.jsx)(tC, { currentFeature: x2, isLoading: a10, handleChecksUploadClick: I2, handleDrop: S2, isPrime: p2, customError: b2, source: f2, showDropZone: T2, featureButton: _2, isMobileView: $2, onPlagiarismUploadClick: E2, maxFiles: A2, isFreePlagiarismQuotaExceeded: R2, onUpgradeClick: M2, onChecksChange: L2, tooltipTrigger: F2, tooltipContent: z2, uploadButtonText: O2, dragAndDropFilesTextPlagiarism: H2, dragAndDropText: W2, multipleFilesText: B2, pdfFileText: U2, maxWordsTextForPrime: V2, maxWordsTextForFree: K2 }), el2 && (0, r.jsxs)(r.Fragment, { children: [!c2 && (0, r.jsx)(tJ, { stackAttachmentAbove: f2 === D.a.DASHBOARD, children: (0, r.jsx)(tX, { children: (0, r.jsx)(e$.f, { isMobileWeb: $2, productName: ea2, isExtension: ei2, domainConfig: eo2, disableCurrentDocument: s2, hideFileAttachmentOption: c2, isOnDashboard: true, isUngated: true, shouldShowPaywall: u2, disableFileAttachementOption: d2, featureName: N2, onSignupClick: Q2 }) }) }), (0, r.jsx)(tP, { showFooter: m2, isPrime: p2, onBuyMoreClick: h2, onUpgradeClick: M2, isSubmitButtonDisabled: ee2, onSubmitButtonPress: et2, currentFeature: x2, source: f2, isMobileView: $2, isEssential: k2, disableFooter: j2 || u2, selectedPopoverAction: v2, onPopoverSelect: w2, shouldShowPaywall: u2, hasConsumedRewrite: y2, upgradeLinkText: q2 })] })] });
  }, tY = (0, q.I4)("div", { display: "flex", padding: "".concat((0, $.D)(17), " ").concat((0, $.D)(20)), gap: (0, $.D)(10), flexDirection: "column", flex: 1, minHeight: 0, height: "100%" }), tJ = (0, q.I4)("div", { position: "absolute", bottom: -8, left: -8, width: "100%", maxWidth: "600px", variants: { stackAttachmentAbove: { true: { bottom: 33, "@lg": { bottom: 2 } } } } }), tX = (0, q.I4)("div", { position: "relative", background: q.w4.colors.gray1, borderRadius: "0 0 16px 16px", height: "46px" }), t$ = (0, q.I4)("div", { display: "flex", flexDirection: "column", flex: 1, position: "relative", variants: { isPaywall: { true: { flex: "none", height: "1px", display: "none" } } } }), tQ = (0, q.I4)("div", { position: "relative", alignItems: "stretch", borderRadius: (0, $.D)(12), marginInline: (0, $.D)(0), flex: 1, "& .editor-wrapper": { padding: "0 8px", overflowY: "auto", width: "100%", "@sm": { marginTop: "10px", padding: "0 10px" }, "& .tiptap": { maxWidth: "100%", border: 0, paddingInline: (0, $.D)(8), boxShadow: "none", borderRadius: (0, $.D)(12), color: q.w4.colors.gray12, "& p": { margin: 0, lineHeight: "24px", "& > mark": { lineHeight: "40px" } } } }, "@sm": { background: q.w4.colors.white }, variants: { isContextAvailable: { true: {}, false: { "& .rich-text-editor": { "& .tiptap": { minHeight: 110, paddingTop: (0, $.D)(10) } } } }, isEditorDisabled: { true: { flex: "none", height: "1px", visibility: "hidden" } }, isError: { true: { borderColor: q.w4.colors.red9 } } }, compoundVariants: [{ isContextAvailable: true, css: { "& .rich-text-editor": { "& .tiptap": { minHeight: 110, paddingTop: (0, $.D)(40) } } } }] }), tZ = (0, q.I4)("div", { width: "calc(100% - 2px)", overflowX: "auto", display: "flex", gap: (0, $.D)(12), paddingTop: (0, $.D)(4), button: { color: q.w4.colors.gray12, boxShadow: "none", border: "1px solid ".concat(q.w4.colors.gray5), fontSize: (0, $.D)(16), lineHeight: (0, $.D)(18), transition: "background-color 200ms ease, color 200ms ease, border-color 200ms ease", '&[data-active="true"]': { backgroundColor: q.w4.colors.blue4, color: q.w4.colors.blue11 }, "&:disabled": { cursor: "not-allowed", opacity: 0.5 }, "&:hover": { backgroundColor: q.w4.colors.blue2, borderColor: q.w4.colors.blue6, color: q.w4.colors.blue11 } }, "@md": { width: "100%", overflowX: "auto", paddingBottom: (0, $.D)(12), scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } } }), t0 = (0, q.I4)("div", { variants: { isEditorDisabled: { true: { height: "1px", visibility: "hidden" } } } });
  var t1 = n(75385);
  n(68294);
  let t4 = { "ai-chat": "pp-placeholder-write", "ai-illustrate": "", "web-search": "", write: "pp-placeholder-write", ask: "pp-placeholder-research", rewrite: "pp-placeholder-rewrite", grammar: "pp-placeholder-grammar", plagiarism: "pp-placeholder-plagiarism", "chat-pdf": "pp-placeholder-chat-pdf", more: "pp-placeholder-more", checks: "pp-placeholder-checks", "checks-signup": "pp-placeholder-checks" }, t2 = ["chat-pdf", "plagiarism", "more", "checks", "checks-signup"], t5 = (e10) => {
    let { onSubmit: t10, isLoading: n10, onPromptWarningChange: a10, isOnDashboard: i10 = false, flowMode: l10, source: s2, shouldShowPaywall: c2 = false, isPrime: d2, onBuyMoreClick: u2, currentFeature: p2, error: h2, selectedPopoverAction: m2, onPopoverSelect: x2, hasConsumedRewrite: f2, isEssential: b2, isMobileView: v2 = false, onChecksUploadClick: w2, onPlagiarismUploadClick: y2, onFileDrop: k2, showDropZone: j2 = false, featureButton: C2, maxFiles: S2, featureButtonItems: T2, orderedButtonsCount: _2 = 0, onErrorChange: A2, isFreePlagiarismQuotaExceeded: E2, onUpgradeClick: P2, onChecksChange: R2, tooltipTrigger: N2, tooltipContent: M2, uploadButtonText: L2, dragAndDropText: F2, multipleFilesText: z2, pdfFileText: O2, maxWordsTextForPrime: W2, maxWordsTextForFree: B2, dragAndDropFilesTextPlagiarism: H2, upgradeLinkText: q2, placeholderTextMap: G2, promptBoxDesktopHeight: V2, promptBoxMobileHeight: Y2, isSingleFeature: J2 = false, aiChatProps: X2, onSignupClick: $2, onChipHover: Q2, onChipHoverEnd: Z2, defaultFirstActive: ee2 } = e10, { editor: et2 } = (0, K.R1)(), { files: en2, fileCitationInfo: er2 } = (0, U.v)(), { trackCommonEvent: ea2 } = (0, o._)(), ei2 = (0, t1.Lo)((e11) => e11.webSearchEnabled), eo2 = (0, t1.Lo)((e11) => e11.setWebSearchEnabled), el2 = (0, g.useCallback)((e11) => {
      let t11 = t1.Lo.getState().webSearchEnabled, n11 = void 0 !== e11 ? e11 : !t11;
      eo2(n11), (0, ev.bC)({ webSearchEnabled: n11 });
    }, [eo2]), es2 = (0, g.useCallback)(() => {
      eo2(true), (0, ev.bC)({ webSearchEnabled: true });
    }, [eo2]);
    (0, g.useEffect)(() => {
      let e11 = null == X2 ? void 0 : X2.enableWebSearchRef;
      if (e11) return e11.current = es2, () => {
        e11.current = null;
      };
    }, [X2, es2]);
    let ec2 = !["write"].includes(l10) || c2, ed2 = t2.includes(l10) || ("checks" === l10 || "checks-signup" === l10) && v2 || c2, eu2 = Object.values(null != en2 ? en2 : {}).length > 0, ep2 = (0, g.useMemo)(() => t4[l10], [l10]);
    return (0, r.jsx)(tV, { editor: et2, onSubmit: (e11, n11) => {
      i10 && l10 && ea2({ type: "click-to-track-paperpal", typeofCTA: "dashboard-submit", CTALabel: "submit-".concat(l10), sectionName: "dashboard-prompt-editor" }), (0, ev.Wh)((null == n11 ? void 0 : n11.sourceOfRequest) === "user_spoken"), t10(e11, er2);
    }, isLoading: n10, isFileAttached: eu2, onPromptWarningChange: a10, promptBoxDesktopHeight: V2, promptBoxMobileHeight: Y2, isSingleFeature: J2, disableCurrentDocument: true, disableFileAttachementOption: s2 === D.a.PPC, hideFileAttachmentOption: ec2, className: ep2, shouldShowPaywall: c2, onBuyMoreClick: u2, isPrime: d2, showFooter: "plagiarism" === l10 || "chat-pdf" === l10, currentFeature: p2, source: s2, customError: h2, selectedPopoverAction: m2, onPopoverSelect: x2, hasConsumedRewrite: f2, isEssential: b2, disableFooter: "checks" === l10 || "checks-signup" === l10 || "more" === l10 || c2, disableEditor: ed2, handleChecksUploadClick: w2, onPlagiarismUploadClick: y2, handleDrop: k2, showDropZone: j2, featureButton: C2, maxFiles: S2, featureButtonItems: T2, orderedButtonsCount: _2, onErrorChange: A2, isFreePlagiarismQuotaExceeded: E2, featureName: "write" === l10 ? I.A9.Enum.WRITE : void 0, onUpgradeClick: P2, onChecksChange: R2, tooltipTrigger: N2, tooltipContent: M2, uploadButtonText: L2, dragAndDropFilesTextPlagiarism: H2, upgradeLinkText: q2, placeholderText: null == G2 ? void 0 : G2[l10], dragAndDropText: F2, multipleFilesText: z2, pdfFileText: O2, maxWordsTextForPrime: W2, maxWordsTextForFree: B2, useAiChatInput: "ai-chat" === l10, aiChatInputConfig: { fillInputRef: null == X2 ? void 0 : X2.fillInputRef, previewPromptRef: null == X2 ? void 0 : X2.previewPromptRef, openFileAttachRef: null == X2 ? void 0 : X2.openFileAttachRef, webSearchEnabled: ei2, onWebSearchToggle: el2, footerContent: null == X2 ? void 0 : X2.aiChatFooterContent, voiceUserId: null == X2 ? void 0 : X2.voiceUserId, voiceUiSurface: null == X2 ? void 0 : X2.voiceUiSurface }, onSignupClick: $2, onChipHover: Q2, onChipHoverEnd: Z2, defaultFirstActive: ee2 });
  }, t6 = (e10) => {
    let { isMobileView: t10, loadingContent: n10 } = e10;
    return (0, r.jsx)(t3, { children: (0, r.jsxs)(t8, { children: [!t10 && (0, r.jsxs)(t9, { children: [(0, r.jsx)(nn, {}), (0, r.jsx)(nn, {}), (0, r.jsx)(nn, {}), (0, r.jsx)(nn, {}), (0, r.jsx)(nn, {})] }), (0, r.jsx)(t7, { children: (0, r.jsx)("div", { children: n10 || "Setting up your workspace..." }) }), (0, r.jsx)(d.h, { height: 80 }), (0, r.jsx)(d.h, { height: 2 }), t10 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(d.h, { height: 56 }), (0, r.jsx)(d.h, { height: 45 }), (0, r.jsx)(d.h, { height: 45 }), (0, r.jsx)(d.h, { height: 70 })] }), (0, r.jsx)(ne, { children: (0, r.jsx)(nt, {}) })] }) });
  }, t3 = (0, q.I4)("div", { display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center", justifyContent: "center" }), t8 = (0, q.I4)("div", { width: "100%", maxWidth: "72rem", borderRadius: "1rem", border: "1px solid ".concat(q.w4.colors.gray7), backgroundColor: q.w4.colors.gray1, animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite", "@keyframes pulse": { "0%": { opacity: 1 }, "50%": { opacity: 0.5 }, "100%": { opacity: 1 } } }), t7 = (0, q.I4)("div", { paddingBlock: "1.5rem 0.5rem", paddingInline: "1rem" }), t9 = (0, q.I4)("div", { display: "flex", alignItems: "center", borderTopLeftRadius: "1rem", borderTopRightRadius: "1rem", backgroundColor: q.w4.colors.gray2, borderTop: "1px solid ".concat(q.w4.colors.gray7), paddingBlock: "0.5rem", paddingInline: "1rem", gap: "0.75rem" }), ne = (0, q.I4)("div", { display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "2rem 1rem 0.5rem 0.5rem" }), nt = (0, q.I4)("div", { height: "1.75rem", width: "1.75rem", backgroundColor: q.w4.colors.blue4, borderRadius: "0.5rem" }), nn = (0, q.I4)("div", { height: "2rem", width: "7rem", backgroundColor: q.w4.colors.gray6, borderRadius: "0.25rem" }), nr = (e10) => {
    let { error: t10, showWordLimitTooltip: n10, source: a10 } = e10;
    return (0, r.jsxs)(na, { children: [(0, r.jsx)(ni, { children: t10 }), n10 && a10 === D.a.DASHBOARD && (0, r.jsx)(eG.h, { tipInfo: (0, r.jsxs)(no, { children: ["Free users can rewrite up to ", e0.f, " words at a time.", " ", (0, r.jsx)(nl, { href: "/plans", target: "_blank", rel: "noopener noreferrer", children: "Upgrade" }), " ", "to rewrite longer sentences."] }), skipDelayDuration: 100, delayDuration: 100, children: (0, r.jsx)(ns, { children: (0, r.jsx)(eC.I, { name: "circleInfo", variant: "regular" }) }) })] });
  }, na = (0, q.I4)("div", { display: "flex", alignItems: "center", gap: (0, $.D)(4), paddingTop: (0, $.D)(12), paddingInline: 10 }), ni = (0, q.I4)(G.P, { color: q.w4.colors.red11, fontWeight: 400, fontSize: (0, $.D)(16) }), no = (0, q.I4)(G.P, { fontSize: (0, $.D)(14), color: "white", maxWidth: "280px" }), nl = (0, q.I4)("a", { textDecoration: "underline", cursor: "pointer", color: "inherit" }), ns = (0, q.I4)("div", { color: q.w4.colors.red11, cursor: "pointer", display: "flex", alignItems: "center" }), nc = "Please select at least one check to proceed.", nd = (e10) => {
    var t10;
    let { flowConfig: n10, flowMode: a10, activeTabId: o10 = a10, showPromptOptions: l10, showResearchQuestions: s2, promptOptions: c2, onPromptSelect: d2, onResearchSelect: u2, onSubmit: p2, isLoading: h2, setPromptWarning: m2, promptWarning: x2, onAiChatClick: f2, onAiIllustrateClick: b2, onWriteClick: v2, onAskClick: w2, isFeatureButtonLoading: y2, showPaywallNudge: k2, isPrime: j2, authState: C2, onPlagiarismClick: S2, onConsolidatedChecksClick: T2, onChecksSignupClick: E2, onBuyMoreClick: P2, isChinaUser: R2, featureButton: N2, source: M2, onGrammarClick: L2, onRewriteClick: F2, selectedPopoverAction: z2, setSelectedPopoverAction: O2, hasConsumedRewrite: W2, importError: B2, onChatPdfClick: H2, isEssential: q2, onMoreClick: G2, promptBoxDesktopHeight: V2, promptBoxMobileHeight: K2, loadingContent: Y2, onUpgradeClick: X2, tooltipTrigger: Q2, tooltipContent: Z2, uploadButtonText: ee2, dragAndDropText: et2, multipleFilesText: en2, pdfFileText: er2, maxWordsTextForPrime: ea2, maxWordsTextForFree: ei2, importDocumentCtaText: eo2, importDocumentCtaTooltipText: el2, dragAndDropFilesTextPlagiarism: es2, upgradeLinkText: ec2, fewPromptsTryLabel: ed2, sampleQuestionsTryLabel: eu2, placeholderTextMap: ep2, researchQuestions: eh2, onUploadInitiated: em2, showHealthChecksOnRhs: eg2 = true, aiChatFooterContent: ex2, previewPromptRef: ef2, aiIllustrateContent: eb2 } = e10, { renderPriceDisplay: eS2, isLoading: eD2, showProPricing: e_2 } = eN({ authState: C2, isPrime: j2, source: M2 }), [eA2, eE2] = (0, g.useState)(null), [eR2, eF2] = (0, g.useState)(""), [ez2, eO2] = (0, g.useState)(false), eB2 = (0, g.useRef)(null), eU2 = (0, g.useRef)(null), { generateRotationalQuestions: eH2 } = (0, ey.G)(), { isBreakpointSm: eq2 } = (0, i.m)(), { customError: eG2, isFreePlagiarismQuotaExceeded: eV2, fileInputRef: eY2, isUploading: eJ2, handleFileSelected: eX2, handlePlagiarismClick: e$2, clearError: eQ2 } = eP({ isPrime: j2, isMobileView: eq2 }), eZ2 = eV2 ? void 0 : eG2, { addFile: e02, areFilesProcessing: e12 } = (0, U.v)(), e42 = eh2 && eh2.length > 0 ? eh2 : eH2, { currentFeature: e22, shouldShowPaywall: e52, isFeatureLoading: e62, loadingText: e32 } = eT({ flowMode: a10, activeTabId: o10, showPaywallNudge: k2, featureButton: N2, isFeatureButtonLoading: y2, isUploading: ("plagiarism" === a10 || "chat-pdf" === a10 || "checks" === a10) && (eJ2 || e12), isLoading: h2 });
    !(function(e11, t11, n11) {
      let r10 = (0, g.useMemo)(() => {
        var t12, n12;
        return null != (n12 = null == e11 || null == (t12 = e11.popover) ? void 0 : t12.buttonMode) ? n12 : [];
      }, [e11]), a11 = (null == e11 || e11.popover, 1 === r10.length);
      (0, g.useEffect)(() => {
        if (e11 && a11 && r10[0]) {
          null == n11 || n11(r10[0]);
          return;
        }
      }, [e11 ? eI(e11) : void 0]);
    })(e22, 0, O2);
    let { maxFileSize: e82, maxTotalFileSize: e72, maxFiles: e92, allowedFileTypes: te2, pageLimit: tt2 } = null != (t10 = n10[a10].config) ? t10 : {}, tn2 = e82 ? e82 / 1048576 : 100, tr2 = null != tt2 ? tt2 : 500, ta2 = ea2 ? ea2.replace("{{maxFileSize}}", String(tn2)).replace("{{pageLimit}}", String(tr2)) : "Max. ".concat(tn2, " MB, ").concat(tr2, " pages"), { showToast: ti2 } = (0, _._)(), to2 = "plagiarism" === a10, tl2 = (0, g.useCallback)(() => {
      M2 !== D.a.PPC && e$2();
    }, [M2, e$2]), { showDropZone: ts2, setShowDropZone: tc2 } = (0, ek.W)(), td2 = (0, A.useRouter)(), tu2 = (0, g.useCallback)((e11, t11) => {
      let n11 = new URLSearchParams({ tab: e11 });
      t11 && n11.set("tabSource", t11);
      let r10 = encodeURIComponent("/?".concat(n11.toString())), a11 = "".concat("https://edit.paperpal.com", "/login?redirectTo=").concat(r10, "&referral=").concat(encodeURIComponent(window.location.href)), i10 = "".concat("https://sso.editage.com", "/signup?ungated=true&continue=").concat(encodeURIComponent(a11));
      td2.push(i10);
    }, [td2]), tp2 = (0, g.useCallback)(() => tu2("checks"), [tu2]), th2 = (0, g.useCallback)(() => tu2("agents", null == e22 ? void 0 : e22.tabSource), [tu2, null == e22 ? void 0 : e22.tabSource]), tm2 = (0, g.useRef)({}), tg2 = (0, g.useCallback)((e11) => {
      if (tm2.current = e11, M2 === D.a.DASHBOARD) {
        let t11 = Object.values(e11).some(Boolean);
        eE2((e13) => t11 ? e13 === nc ? null : e13 : nc);
      }
    }, [M2]), tx2 = (0, g.useCallback)((e11) => {
      var t11;
      if (e11.preventDefault(), e11.stopPropagation(), tc2(false), "checks-signup" === a10) return void tp2();
      let n11 = Array.from((null == (t11 = e11.dataTransfer) ? void 0 : t11.files) || []);
      if (n11.length) {
        if (e92 && n11.length > e92) {
          let e13 = "Please upload maximum ".concat(e92, " file(s).");
          eE2(e13), ti2({ title: e13, color: "danger" });
          return;
        }
        for (let e13 of n11) {
          let t12 = (0, ej.R)({ file: e13, maxFileSize: e82, maxTotalFileSize: e72, maxFiles: e92, allowedFileTypes: te2 });
          if (t12) {
            eE2(t12), ti2({ title: t12, color: "danger" });
            continue;
          }
          if ("checks" === a10 && M2 === D.a.DASHBOARD) {
            if (!Object.values(tm2.current).some(Boolean)) return void eE2(nc);
            null == em2 || em2(), window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { file: e13, tab: void 0, autoHealthCheck: true, source: ew.M.DASHBOARD, checksToRun: tm2.current } }));
            continue;
          }
          "chat-pdf" === a10 || M2 === D.a.PPC ? e02({ name: e13.name, type: e13.type, data: e13 }) : eX2(e13);
        }
      }
    }, [tc2, e82, e72, e92, te2, a10, M2, ti2, e02, eX2, em2, tp2]), tf2 = (0, g.useCallback)(() => {
      if ("checks-signup" === a10) return void tp2();
      if (M2 === D.a.DASHBOARD) {
        if (!Object.values(tm2.current).some(Boolean)) return void eE2(nc);
        null == em2 || em2(), window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { tab: !eq2 && eg2 ? "language" : void 0, autoHealthCheck: true, feature: I.A9.Enum.CONSOLIDATED_CHECKS, source: ew.M.DASHBOARD, checksToRun: tm2.current } }));
      }
    }, [a10, eg2, eq2, M2, em2, tp2]);
    (0, g.useEffect)(() => {
      to2 || eQ2();
    }, [to2, eQ2]);
    let tb2 = (0, g.useMemo)(() => {
      let e11 = N2.filter((e13) => !(R2 && "ask" === e13.key));
      return eq2 ? [...e11].sort((e13, t11) => {
        var n11, r10;
        return (null != (n11 = e13.mobileOrder) ? n11 : 1 / 0) - (null != (r10 = t11.mobileOrder) ? r10 : 1 / 0);
      }) : e11;
    }, [N2, R2, eq2]), tv2 = (0, g.useMemo)(() => 0 === tb2.length ? null : tb2.map((e11) => (0, r.jsxs)(J.$, { color: "secondary", size: "small", "data-active": o10 === eI(e11), "data-test-id": "feature-button-".concat(eI(e11)), disabled: e62, onClick: () => eM(e11.key, { onAiChatClick: f2, onAiIllustrateClick: b2, onWriteClick: v2, onAskClick: w2, onPlagiarismClick: S2, onGrammarClick: L2, onRewriteClick: F2, onChatPdfClick: H2, onConsolidatedChecksClick: T2, onChecksSignupClick: E2, onMoreClick: G2 }, eI(e11)), children: [e11.icon && (0, r.jsx)(eC.I, { name: e11.icon, variant: "regular" }), e11.icon && (0, r.jsx)("span", { style: { marginRight: "8px" } }), e11.text, e11.badgeLabel && (0, r.jsx)("span", { className: "absolute flex-shrink-0 text-[10px] font-semibold px-0.5 py-0.5 rounded bg-green-11 text-white leading-none uppercase", style: { top: "-0.25rem", right: "-0.25rem" }, children: e11.badgeLabel })] }, eI(e11))), [tb2, o10, e62, f2, b2, v2, w2, S2, L2, F2, H2, T2, E2, G2]);
    (0, g.useEffect)(() => {
      eE2(null), (0, ev.CO)();
    }, [a10, o10]);
    let tw2 = (0, g.useRef)(), ty2 = (0, g.useRef)(), tk2 = (0, g.useCallback)((e11) => {
      if (!e11) {
        clearTimeout(tw2.current), clearTimeout(ty2.current);
        return;
      }
      e11.scrollWidth <= e11.clientWidth || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (tw2.current = setTimeout(() => {
        e11.scrollTo({ left: 48, behavior: "smooth" }), ty2.current = setTimeout(() => {
          e11.scrollTo({ left: 0, behavior: "smooth" });
        }, 500);
      }, 1500));
    }, []);
    (0, g.useEffect)(() => {
      if (eq2) return () => {
        clearTimeout(tw2.current), clearTimeout(ty2.current);
      };
    }, [eq2]);
    let tj2 = (0, g.useCallback)((e11) => {
      var t11, n11, r10;
      e11.prompt && (null == (n11 = eB2.current) || n11.call(eB2, e11.prompt, (null == (t11 = e11.highlightWords) ? void 0 : t11.length) ? [...e11.highlightWords] : void 0), e11.fileRequired && (null == (r10 = eU2.current) || r10.call(eU2)), (0, ev.bC)({ sourceOfRequest: "preset", quickActionOption: e11.title }), null == O2 || O2(e11));
    }, [O2]), tC2 = (0, g.useCallback)((e11) => {
      var t11, n11;
      return null == ef2 || null == (t11 = ef2.current) ? void 0 : t11.call(ef2, null != (n11 = e11.prompt) ? n11 : null);
    }, [ef2]), tI2 = (0, g.useCallback)(() => {
      var e11;
      return null == ef2 || null == (e11 = ef2.current) ? void 0 : e11.call(ef2, null);
    }, [ef2]);
    return eD2 ? (0, r.jsx)(t6, { isMobileView: eq2, loadingContent: Y2 }) : "ai-illustrate" === a10 && eb2 ? (0, r.jsxs)(r.Fragment, { children: [eq2 && tv2 && tb2.length > 1 && (0, r.jsx)(ng, { isDisabled: e62, ref: tk2, children: tv2 }), (0, r.jsxs)(nu, { isError: false, translate: "no", style: { padding: "".concat((0, $.D)(17), " ").concat((0, $.D)(20)) }, children: [!eq2 && tv2 && tb2.length > 1 && (0, r.jsx)(nx, { children: tv2 }), eb2] })] }) : (0, r.jsxs)(r.Fragment, { children: [eq2 && tv2 && tb2.length > 1 && (0, r.jsx)(ng, { isDisabled: e62, ref: tk2, children: tv2 }), (0, r.jsxs)(nu, { isError: !!(eA2 || eZ2 || B2), translate: "no", style: { minHeight: "".concat(eq2 ? K2 : V2, "px") }, children: [(0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(t5, { onSubmit: p2, isLoading: h2, isOnDashboard: true, onPromptWarningChange: m2, flowMode: a10, source: M2, shouldShowPaywall: e52, isPrime: j2, onBuyMoreClick: P2, currentFeature: e22, error: eA2 || eZ2 || B2, selectedPopoverAction: z2, onPopoverSelect: "ai-chat" === a10 ? tj2 : O2, onChipHover: "ai-chat" === a10 ? tC2 : void 0, onChipHoverEnd: "ai-chat" === a10 ? tI2 : void 0, defaultFirstActive: "ai-chat" !== a10, hasConsumedRewrite: W2, isEssential: q2, promptBoxDesktopHeight: V2, promptBoxMobileHeight: K2, isMobileView: eq2, onChecksUploadClick: tf2, onChecksChange: tg2, onPlagiarismUploadClick: tl2, onFileDrop: tx2, showDropZone: ts2, featureButton: N2, maxFiles: e92, featureButtonItems: tv2, orderedButtonsCount: tb2.length, isFreePlagiarismQuotaExceeded: eV2, tooltipTrigger: Q2, tooltipContent: Z2, onErrorChange: (e11, t11) => {
      eF2(e11), eO2(t11);
    }, onUpgradeClick: X2, uploadButtonText: ee2, dragAndDropFilesTextPlagiarism: es2, upgradeLinkText: ec2, placeholderTextMap: ep2, dragAndDropText: et2, multipleFilesText: en2, pdfFileText: null != er2 ? er2 : "pdf file,", maxWordsTextForPrime: ta2, maxWordsTextForFree: ei2, aiChatProps: { aiChatFooterContent: ex2, fillInputRef: eB2, previewPromptRef: ef2, openFileAttachRef: eU2, voiceUserId: (null == C2 ? void 0 : C2.name) === "logged in" ? "".concat(C2.user.ssoUserId) : void 0, voiceUiSurface: eL(a10, null == e22 ? void 0 : e22.tabSource) }, onSignupClick: th2 }, o10), (0, r.jsx)(eK, { flowMode: a10, source: M2, isLoading: h2, isSingleFeature: 1 === tb2.length, importDocumentCtaText: eo2, importDocumentCtaTooltipText: el2, onUploadInitiated: em2 })] }), l10 && "ai-chat" !== a10 && (0, r.jsxs)(nm, { isPromptWarning: x2, children: [(0, r.jsx)(nh, { size: "small", children: null != ed2 ? ed2 : "Few prompts to try" }), c2.map((e11) => (0, r.jsxs)(np, { onClick: () => d2(e11.prompt), children: [(0, r.jsx)(eC.I, { name: "Pen", variant: "regular", width: 16 }), (0, r.jsx)("span", { style: { marginLeft: "8px" } }), e11.label] }, e11.type))] }), s2 && (0, r.jsxs)(nm, { isPromptWarning: x2, children: [(0, r.jsx)(nh, { size: "small", children: null != eu2 ? eu2 : "Sample questions to try" }), e42.map((e11) => (0, r.jsxs)(np, { onClick: () => u2(e11.inputText), children: [(0, r.jsx)(eC.I, { name: "search", variant: "regular", width: 16 }), (0, r.jsx)("span", { style: { marginLeft: "8px" } }), e11.inputText] }, e11.inputText))] }), (0, r.jsx)(eW, { shouldShowPaywall: e52, isPrime: j2, showProPricing: e_2, currentFeature: e22, renderPriceDisplay: eS2, isFeatureLoading: e62, loadingText: e32 }), M2 !== D.a.PPC && "chat-pdf" !== a10 && (0, r.jsx)("input", { ref: eY2, type: "file", accept: ".pdf,.doc,.docx", style: { display: "none" }, onChange: (e11) => {
      var t11;
      let n11 = null == (t11 = e11.target.files) ? void 0 : t11[0];
      n11 && (eX2(n11), e11.target.value = "");
    } })] }), eR2 && !e62 && (0, r.jsx)(nr, { error: eR2, showWordLimitTooltip: ez2, source: M2 })] });
  }, nu = (0, q.I4)("div", { position: "relative", display: "flex", flexDirection: "column", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)", background: q.w4.colors.gray1, variants: { isError: { true: { borderColor: q.w4.colors.red10 } } } }), np = (0, q.I4)("div", { padding: "8px 12px", borderRadius: "6px", backgroundColor: q.w4.colors.blue1, cursor: "pointer", paddingLeft: "36px", "& > svg": { marginLeft: "-24px" } }), nh = (0, q.I4)(G.P, { fontWeight: q.w4.fontWeights.medium, paddingLeft: "11px", marginBottom: "8px" }), nm = (0, q.I4)("div", { display: "flex", flexDirection: "column", border: "1px solid #eee", borderRadius: "8px", top: "calc(100% + 8px)", left: 0, zIndex: 3, position: "absolute", width: "100%", background: q.w4.colors.white, padding: "8px", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)", backgroundColor: q.w4.colors.gray1, "& > div": { backgroundColor: q.w4.colors.gray1, fontWeight: q.w4.fontWeights.medium, "&:hover": { backgroundColor: q.w4.colors.blue2 } }, variants: { isPromptWarning: { true: { top: "calc(100% + 21px)" } }, colorTheme: { slick: { ["& ".concat(nh)]: { fontSize: (0, $.D)(12), paddingLeft: "0px" }, ["& ".concat(np)]: { fontSize: (0, $.D)(12), padding: "16px", paddingLeft: "0px", borderBottom: "1px solid ".concat(q.w4.colors.gray7), borderRadius: "0px", "&:last-child": { borderBottom: "none" } } } } } }), ng = (0, q.I4)("div", { display: "flex", gap: (0, $.D)(8), overflowX: "auto", paddingTop: (0, $.D)(4), paddingBottom: (0, $.D)(12), scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, button: { color: q.w4.colors.gray12, boxShadow: "none", border: "1px solid ".concat(q.w4.colors.gray5), fontSize: (0, $.D)(14), lineHeight: (0, $.D)(18), flexShrink: 0, '&[data-active="true"]': { backgroundColor: q.w4.colors.blue4, color: q.w4.colors.blue11 } }, variants: { isDisabled: { true: { overflow: "hidden", pointerEvents: "none", button: { cursor: "not-allowed", opacity: 0.5 } } } } }), nx = (0, q.I4)("div", { width: "calc(100% - 2px)", overflowX: "auto", display: "flex", gap: (0, $.D)(12), paddingTop: (0, $.D)(4), button: { color: q.w4.colors.gray12, boxShadow: "none", border: "1px solid ".concat(q.w4.colors.gray5), fontSize: (0, $.D)(16), lineHeight: (0, $.D)(18), transition: "background-color 200ms ease, color 200ms ease, border-color 200ms ease", '&[data-active="true"]': { backgroundColor: q.w4.colors.blue4, color: q.w4.colors.blue11 }, "&:disabled": { cursor: "not-allowed", opacity: 0.5 }, "&:hover": { backgroundColor: q.w4.colors.blue2, borderColor: q.w4.colors.blue6, color: q.w4.colors.blue11 } }, "@md": { width: "100%", overflowX: "auto", paddingBottom: (0, $.D)(12), scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }, "@lg": { width: "100%", overflowX: "auto", paddingBottom: (0, $.D)(12), scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } } });
  n(7109);
  var nf = n(89553);
  let nb = (e10) => {
    let { configStats: t10, isLoading: n10 } = (0, nf.F)(e10);
    return { config: (0, g.useMemo)(() => {
      if (!t10) return null;
      let n11 = e10 ? 1 : t10.fileUploadCap, r10 = 1024 * t10.fileSizeLimit * 1024;
      return { maxFiles: n11, maxFileSize: r10, maxTotalFileSize: n11 * r10, allowedFileTypes: [".pdf"], pageLimit: t10.pageLimitPerFile };
    }, [t10, e10]), isLoading: n10 };
  }, nv = (e10) => {
    let { editor: t10, removeAllFiles: n10, flowMode: r10, setActiveTabId: a10, resolveFlowMode: i10, source: o10 } = e10, l10 = (e11) => "write" === e11 || "ai-chat" === e11, [s2, c2] = (0, g.useState)(() => l10(r10)), [d2, u2] = (0, g.useState)(() => "ask" === r10), [p2, h2] = (0, g.useState)(), m2 = (0, g.useCallback)(() => {
      c2(false), u2(false), h2(void 0);
    }, []), x2 = (0, g.useCallback)(() => {
      t10 && !t10.isDestroyed || null == t10 || t10.commands.clearContent();
    }, [t10]), f2 = (0, g.useCallback)((e11, t11) => {
      let r11 = i10(e11), o11 = "write" !== r11;
      a10((a11) => {
        let i11 = a11 === e11;
        return t11 ? (m2(), e11) : i11 ? (h2(void 0), a11) : (m2(), l10(r11) && c2(true), "ask" === r11 && u2(true), x2(), o11 && n10(), e11);
      });
    }, [n10, x2, m2, a10, i10, o10]);
    return { flowMode: r10, showPromptOptions: s2, showResearchQuestions: d2, selectedPopoverAction: p2, setSelectedPopoverAction: h2, setActiveTabId: a10, toggleFlow: f2, resetPopoverState: m2, setShowPromptOptions: c2, setShowResearchQuestions: u2 };
  }, nw = { agents: "ai-chat" }, ny = (e10, t10) => {
    let n10 = (0, A.useRouter)();
    return (0, g.useEffect)(() => {
      var r10;
      if (!n10.isReady) return;
      let a10 = n10.query.tab;
      if (!a10) return;
      let i10 = null != (r10 = nw[a10]) ? r10 : a10, o10 = "string" == typeof n10.query.tabSource ? n10.query.tabSource : void 0, l10 = o10 && e10.find((e11) => e11.key === i10 && e11.tabSource === o10) || e10.find((e11) => e11.key === i10);
      l10 && t10(eI(l10));
    }, [n10.isReady]), (0, g.useMemo)(() => {
      if (!n10.isReady) return e10;
      let t11 = n10.query.tab;
      if (!t11) return e10;
      let r10 = e10.findIndex((e11) => e11.key === t11);
      if (r10 <= 0) return e10;
      let a10 = [...e10], [i10] = a10.splice(r10, 1);
      if (i10) {
        let e11 = a10[0], t12 = e11 && void 0 !== i10.mobileOrder && void 0 !== e11.mobileOrder;
        a10.unshift(t12 ? { ...i10, mobileOrder: e11.mobileOrder } : i10), t12 && (a10[1] = { ...e11, mobileOrder: i10.mobileOrder });
      }
      return a10;
    }, [e10, n10.isReady, n10.query.tab]);
  }, nk = (e10) => {
    var t10;
    let { editor: n10, text: r10, promptList: a10 } = e10;
    if (!n10) return null;
    n10.commands.setContent(r10);
    let i10 = a10.find((e11) => e11.prompt === r10), o10 = null == i10 || null == (t10 = i10.highlightWords) ? void 0 : t10[0];
    if (o10) {
      let e11 = r10.indexOf(o10);
      -1 !== e11 && n10.chain().focus().setTextSelection({ from: e11 + 1, to: e11 + o10.length + 1 }).setMark("highlight").run();
    }
  }, nj = "https://edit.paperpal.com", nC = "https://sso.editage.com", nI = (e10) => null == e10 ? void 0 : e10.map((e11) => "string" == typeof e11 ? e11 : e11.text).filter((e11) => !!e11), nS = (e10) => e10.map((e11) => {
    var t10;
    return (null == (t10 = e11.popover) ? void 0 : t10.buttonMode) ? { ...e11, popover: { ...e11.popover, buttonMode: e11.popover.buttonMode.map((e12) => ({ ...e12, highlightWords: nI(e12.highlightWords) })) } } : e11;
  }), nD = { placeholderTextMap: { "ai-chat": "", "ai-illustrate": "", write: "Tell us what to write & get clear, context-aware writing suggestions", ask: "Ask a question to get science-backed answers & find references", rewrite: "Type or paste text to paraphrase, shorten, or refine academic tone", grammar: "Type or paste text to run academic-grade language & grammar checks", plagiarism: "Upload a document to check for plagiarism", "chat-pdf": "Upload a PDF and ask questions about it", checks: "Import document to unlock polishing checks", "checks-signup": "Import document to unlock polishing checks", "web-search": "", more: "Tell Paperpal what to write" } }, nT = (e10) => {
    var t10, n10, a10;
    let { onUploadSuccessExternal: o10 } = e10, [l10] = (0, g.useState)(() => (0, W.Y)()), s2 = (0, L.E)(), { isBreakpointSm: c2 } = (0, i.m)(), d2 = e10.source !== D.a.DASHBOARD, u2 = (0, A.useRouter)(), p2 = (0, g.useMemo)(() => nS(e10.featureButton), [e10.featureButton]), h2 = p2[0], m2 = h2 ? eI(h2) : void 0, x2 = p2.find((e11) => 0 === e11.mobileOrder), f2 = x2 ? eI(x2) : void 0, b2 = c2 && null != f2 ? f2 : m2, [v2, w2] = (0, g.useState)(b2), y2 = eS(p2, v2), k2 = (0, g.useRef)(null), j2 = (0, g.useRef)(b2);
    (0, g.useEffect)(() => {
      if (!b2 || b2 === j2.current) return;
      let e11 = j2.current;
      j2.current = b2, w2((t11) => t11 === e11 ? b2 : t11);
    }, [b2]);
    let C2 = ny(p2, w2), { config: S2 } = nb(d2), T2 = { write: { config: z.Qf, feature: I.A9.Enum.WRITE }, plagiarism: { config: O.Ms, feature: I.A9.Enum.PLAGIARISM }, "chat-pdf": { config: null != S2 ? S2 : O.pN, feature: I.A9.Enum.CHAT_PDF }, grammar: { config: O.EW, feature: I.A9.Enum.SUGGESTIONS }, ask: { config: O.EW, feature: I.A9.Enum.SUGGESTIONS }, "ai-chat": { config: z.hT, feature: I.A9.Enum.AI_CHAT, maxFilesReachedMessage: "Only ".concat(z.hT.maxFiles, "  files are accepted in a chat.") }, "ai-illustrate": { feature: I.A9.Enum.AI_ILLUSTRATE }, "web-search": { config: z.hT, feature: I.A9.Enum.AI_CHAT }, rewrite: { config: z.Qf, feature: I.A9.Enum.WRITE }, checks: { config: O.x3, feature: I.A9.Enum.CONSOLIDATED_CHECKS }, "checks-signup": { config: O.x3, feature: I.A9.Enum.CONSOLIDATED_CHECKS }, more: { config: O.EW, feature: I.A9.Enum.MORE } }, _2 = T2[y2], E2 = (0, g.useCallback)((e11) => {
      let { files: t11, feature: n11 } = e11;
      if (n11 === I.A9.Enum.CHAT_PDF) {
        if (d2) {
          let e12 = encodeURIComponent("/chat-pdf?source=".concat(D.a.PPC, "&visitorId=").concat(s2)), t12 = "".concat(nj, "/login?redirectTo=").concat(e12, "&referral=").concat(encodeURIComponent(window.location.href)), n12 = "".concat(nC, "/signup?ungated=true&continue=").concat(encodeURIComponent(t12));
          u2.push(n12);
        } else t11 && t11.length > 0 && (null == o10 || o10({ files: t11, flowMode: y2, source: D.a.DASHBOARD }));
        return;
      }
      if (n11 === I.A9.Enum.PLAGIARISM) {
        let e12 = encodeURIComponent("/documents/new?source=".concat(D.a.PPC, "&feature=plagiarism&visitorId=").concat(s2, "&checkForHealthChecks=true")), t12 = "".concat(nj, "/login?redirectTo=").concat(e12, "&referral=").concat(encodeURIComponent(window.location.href)), n12 = "".concat(nC, "/signup?ungated=true&continue=").concat(encodeURIComponent(t12));
        u2.push(n12);
        return;
      }
      if (n11 === I.A9.Enum.CONSOLIDATED_CHECKS) {
        let e12 = encodeURIComponent("/documents/new?source=".concat(D.a.PPC, "&feature=").concat(I.A9.Enum.CONSOLIDATED_CHECKS, "&visitorId=").concat(s2, "&checkForHealthChecks=true")), t12 = "".concat(nj, "/login?redirectTo=").concat(e12, "&referral=").concat(encodeURIComponent(window.location.href)), n12 = "".concat(nC, "/signup?ungated=true&continue=").concat(encodeURIComponent(t12));
        u2.push(n12);
        return;
      }
    }, [u2, d2, o10, y2, s2]), P2 = !!(e10.gradientBgStartColor && e10.gradientBgEndColor), R2 = null != (n10 = e10.promptBoxDesktopHeight) ? n10 : 281, N2 = null != (a10 = e10.promptBoxMobileHeight) ? a10 : 281;
    return (0, r.jsxs)(nN, { sectionPadding: e10.sectionPadding, css: { ...P2 && { background: "linear-gradient(to bottom, ".concat(e10.gradientBgStartColor, ",").concat(e10.gradientBgEndColor, ")") }, ...e10.background && { background: e10.background } }, children: [(0, r.jsxs)(nM, { style: { ...e10.sectionWidth && { maxWidth: "".concat(e10.sectionWidth, "px") } }, children: [e10.isLeftSection && (0, r.jsx)(Z, { title: e10.title, titleMarkColor: null == e10 ? void 0 : e10.titleMarkColor, titleAlign: null == e10 ? void 0 : e10.titleAlign, textColor: e10.textColor, description: e10.description, subTextTop: e10.subTextTop, leftSection: e10.leftSection, isTitleH2: null == e10 ? void 0 : e10.isTitleH2, isPlatformInLeftSection: null == e10 ? void 0 : e10.isPlatformInLeftSection, statisticsDirection: e10.statisticsDirection }), (0, r.jsxs)(nL, { css: { width: e10.promptBoxWidth ? "".concat(e10.promptBoxWidth, "px") : "100%", "@sm": { width: "100%", maxWidth: e10.promptBoxWidth ? "".concat(e10.promptBoxWidth, "px") : "100%" } }, children: [(null == e10 ? void 0 : e10.subTextTop) && !c2 && !(null == e10 ? void 0 : e10.isPlatformInLeftSection) && (0, r.jsx)(nz, { children: null == e10 || null == (t10 = e10.subTextTop) ? void 0 : t10.map((e11, t11) => {
      var n11;
      return (0, r.jsx)(nW, { children: (0, r.jsxs)(nO, { children: [(null == e11 ? void 0 : e11.leftImage) && (0, r.jsx)(nB, { children: (0, r.jsx)("img", { src: e11.leftImage, alt: e11.leftImageAlt || "icon" }) }), (null == e11 ? void 0 : e11.content) && (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(e11.content) }), (null == e11 || null == (n11 = e11.rightImage) ? void 0 : n11.length) ? (0, r.jsx)(nU, { children: e11.rightImage.map((e12) => e12.href ? (0, r.jsx)("a", { href: e12.href, target: "_blank", rel: "noopener noreferrer", children: (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }) }, e12.id) : (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }, e12.id)) }) : null] }) }, t11);
    }) }), (0, r.jsx)(K.t, { children: (0, r.jsx)(U.o, { ..._2.config, feature: eD(p2, v2, _2.feature), isPublic: d2, documentId: l10, onUploadSuccess: E2, maxFilesReachedMessage: _2.maxFilesReachedMessage, children: (0, r.jsx)(n_, { ...e10, featureButton: C2, documentId: l10, flowMode: y2, activeTabId: v2, setActiveTabId: w2, flowConfig: T2, promptBoxDesktopHeight: R2, promptBoxMobileHeight: N2, visitorId: s2, loadingContent: e10.loadingContent, onUpgradeClick: e10.onUpgradeClick, onFlowModeChange: e10.onFlowModeChange, previewPromptRef: k2, uploadButtonText: e10.uploadButtonText }) }) })] })] }), e10.disclaimerText && (0, r.jsx)(nA, { dangerouslySetInnerHTML: (0, B.Y)(e10.disclaimerText) })] });
  }, n_ = (e10) => {
    var t10, n10, a10, o10, l10, s2, c2, d2, u2;
    let { isLoading: p2, onSubmit: h2, isFeatureButtonLoading: m2, isPrime: x2, showPaywallNudge: f2, authState: b2, onBuyMoreClick: v2, onUpgradeClick: w2, onFlowModeChange: y2, isChinaUser: k2, source: j2 = D.a.PPC, documentId: C2, flowMode: S2, activeTabId: T2, setActiveTabId: _2, flowConfig: A2, isEssential: E2, visitorId: P2, uploadButtonText: R2, ...L2 } = e10, [z2, O2] = (0, g.useState)(false), [W2, G2] = (0, g.useState)(false), [J2, X2] = (0, g.useState)(false), { handleSubmit: $2, isLoading: Q2 } = N(P2), { editor: Z2 } = (0, K.R1)(), { words: ee2 } = (0, Y.D)(Z2), { isBreakpointSm: et2 } = (0, i.m)(), en2 = (0, V.o)(), { removeAllFiles: er2, restrictionErrorMessage: ea2, resetErrors: ei2 } = (0, U.v)(), eo2 = "grammar" === S2 && j2 === D.a.PPC ? I.A9.Enum.SUGGESTIONS : void 0, el2 = j2 === D.a.PPC && ("grammar" === S2 || "plagiarism" === S2), { areFilesProcessing: es2, isImporting: ec2, importingError: ed2, isImportingError: eu2 } = (0, M.V)({ editor: Z2, documentId: C2, isPublic: true, feature: eo2, enabled: el2 }), ep2 = (0, g.useMemo)(() => Q2 || es2 || ec2, [Q2, es2, ec2]), eh2 = (0, H.C1)(), em2 = (0, g.useCallback)((e11) => eS(L2.featureButton, e11), [L2.featureButton]), { showPromptOptions: eg2, showResearchQuestions: ex2, selectedPopoverAction: ef2, setSelectedPopoverAction: eb2, toggleFlow: ev2, resetPopoverState: ew2, setShowPromptOptions: ey2, setShowResearchQuestions: ek2 } = nv({ editor: Z2, removeAllFiles: er2, flowMode: S2, setActiveTabId: _2, resolveFlowMode: em2, source: j2 });
    (0, g.useEffect)(() => {
      null == y2 || y2(S2);
    }, [S2]), (0, g.useEffect)(() => {
      if (ee2 > 0) {
        (eg2 || ex2) && ew2();
        return;
      }
      "write" !== S2 || eg2 ? "ask" !== S2 || ex2 || ek2(true) : ey2(true);
    }, [ee2, S2, eg2, ex2]), (0, g.useEffect)(() => {
      "write" === S2 && (null == f2 ? void 0 : f2.write) || "rewrite" === S2 && (null == f2 ? void 0 : f2.write) || "ask" === S2 && (null == f2 ? void 0 : f2.ask) || "grammar" === S2 && (null == f2 ? void 0 : f2.grammar) || X2(false);
    }, [S2, f2]);
    let { importError: ej2, clearImportError: eC2 } = (function(e11) {
      let { editor: t11, isImportingError: n11, importingError: r10 } = e11, [a11, i10] = (0, g.useState)(null), { isEditorEmpty: o11 } = (0, eV.y)(t11);
      return (0, g.useEffect)(() => {
        n11 && r10 && i10(r10);
      }, [n11, r10]), (0, g.useEffect)(() => {
        o11 || i10(null);
      }, [o11]), { importError: n11 ? a11 : null, clearImportError: (0, g.useCallback)(() => {
        i10(null);
      }, []) };
    })({ editor: Z2, isImportingError: eu2, importingError: ed2 }), eD2 = W2 || "grammar" === S2 && eu2, eT2 = (0, g.useCallback)((e11, t11) => {
      var n11;
      if (j2 === D.a.DASHBOARD && ("write" === S2 && (null == f2 ? void 0 : f2.write) || "ai-chat" === S2 && (null == f2 ? void 0 : f2.agents) || "rewrite" === S2 && (null == f2 ? void 0 : f2.write) || "ask" === S2 && (null == f2 ? void 0 : f2.ask) || "grammar" === S2 && (null == f2 ? void 0 : f2.grammar))) return void X2(true);
      let r10 = null == ef2 ? void 0 : ef2.title, a11 = null == (n11 = L2.featureButton.find((e12) => eI(e12) === T2)) ? void 0 : n11.tabSource;
      if ("rewrite" === S2 && O2(true), ew2(), j2 === D.a.DASHBOARD) return void h2({ text: e11, flow: S2, citationIds: t11, rewriteAction: r10, tiptapJson: "grammar" === S2 ? null == Z2 ? void 0 : Z2.getJSON() : void 0, tabSource: a11 });
      $2({ text: e11, flowMode: S2, editorContent: "grammar" === S2 ? null == Z2 ? void 0 : Z2.getJSON() : void 0, tabSource: a11 }, ef2);
    }, [j2, S2, T2, L2.featureButton, h2, $2, ef2, ew2, Z2, f2]), e_2 = (0, g.useCallback)((e11, t11, n11) => {
      if (ep2) return;
      let r10 = em2(e11);
      eC2(), ei2(), er2(), X2(false), null == n11 || n11(), ev2(e11, t11), t11 || et2 || "plagiarism" === r10 || "chat-pdf" === r10 || requestAnimationFrame(() => {
        Z2 && !Z2.isDestroyed && Z2.commands.focus();
      });
    }, [ep2, eC2, ev2, Z2, et2, er2, ei2, em2]), eA2 = (0, g.useCallback)(() => {
      if (j2 === D.a.DASHBOARD) {
        var e11;
        en2({ user: null != (e11 = L2.user) ? e11 : {}, source: D.a.DASHBOARD, flowMode: S2 });
      }
    }, [j2, en2, L2.user, S2]), eE2 = (0, g.useCallback)((e11) => {
      nk({ editor: Z2, text: e11, promptList: eh2 }), ew2();
    }, [Z2, eh2, ew2]), eP2 = (0, g.useCallback)((e11) => {
      Z2 && Z2.view && (Z2.commands.setContent(e11), Z2.commands.focus(), ew2());
    }, [Z2, ew2]), eR2 = "chat-pdf" === S2 ? ea2 : "grammar" === S2 && eu2 ? ej2 : null, eN2 = null != (l10 = L2.promptBoxDesktopHeight) ? l10 : 281, eM2 = null != (s2 = L2.promptBoxMobileHeight) ? s2 : 281, eL2 = { placeholderTextMap: null != (c2 = L2.placeholderTextMap) ? c2 : nD.placeholderTextMap, ...L2.labels, importDocumentCtaText: null != (d2 = null == (t10 = L2.labels) ? void 0 : t10.importDocumentCtaText) ? d2 : null == (n10 = L2.importButton) ? void 0 : n10.importDocumentCtaText, importDocumentCtaTooltipText: null != (u2 = null == (a10 = L2.labels) ? void 0 : a10.importDocumentCtaTooltipText) ? u2 : null == (o10 = L2.importButton) ? void 0 : o10.importDocumentCtaTooltipText };
    return (0, r.jsxs)(F.o, { sectionName: j2 === D.a.DASHBOARD ? "dashboard-prompt-box" : "ppc-prompt-box", children: [L2.title && !L2.isLeftSection && (0, r.jsx)(nF, { as: (null == L2 ? void 0 : L2.isTitleH2) ? "h2" : "h1", css: { mark: { color: null == L2 ? void 0 : L2.titleMarkColor, backgroundColor: "transparent" }, textAlign: (null == L2 ? void 0 : L2.titleAlign) || "left", color: "light" === L2.textColor ? "white" : void 0 }, dangerouslySetInnerHTML: (0, B.Y)(L2.title) }), L2.description && !L2.isLeftSection && (0, r.jsx)(nE, { css: { color: "light" === L2.textColor ? "white" : q.w4.colors.gray11 }, dangerouslySetInnerHTML: (0, B.Y)(L2.description) }), (0, r.jsx)(nR, { children: (0, r.jsx)(nd, { flowConfig: A2, flowMode: S2, activeTabId: T2, showPromptOptions: eg2, showResearchQuestions: ex2, promptOptions: eh2, onPromptSelect: eE2, onResearchSelect: eP2, onSubmit: eT2, isLoading: ep2, isFeatureButtonLoading: m2, showPaywallNudge: null != J2 && J2, setPromptWarning: G2, promptWarning: eD2, onAiChatClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "ai-chat";
      return e_2(e11);
    }, onAiIllustrateClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "ai-illustrate";
      return e_2(e11);
    }, onWriteClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "write";
      return e_2(e11);
    }, onAskClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "ask";
      return e_2(e11);
    }, isPrime: x2, authState: b2, onPlagiarismClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "plagiarism";
      return e_2(e11);
    }, onBuyMoreClick: v2, isChinaUser: k2, featureButton: L2.featureButton, source: j2, onGrammarClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "grammar";
      return e_2(e11);
    }, onRewriteClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "rewrite";
      return e_2(e11, void 0, () => O2(false));
    }, selectedPopoverAction: ef2, setSelectedPopoverAction: eb2, hasConsumedRewrite: z2, importError: eR2, onChatPdfClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "chat-pdf";
      return e_2(e11);
    }, isEssential: E2, onConsolidatedChecksClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "checks";
      return e_2(e11);
    }, onChecksSignupClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "checks-signup";
      return e_2(e11);
    }, onMoreClick: function() {
      let e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "more";
      return e_2(e11);
    }, promptBoxDesktopHeight: eN2, promptBoxMobileHeight: eM2, loadingContent: L2.loadingContent, onUpgradeClick: w2, tooltipTrigger: L2.tooltipTrigger, tooltipContent: L2.tooltipContent, researchQuestions: L2.researchQuestions, onUploadInitiated: eA2, showHealthChecksOnRhs: L2.showHealthChecksOnRhs, ...eL2, aiChatFooterContent: L2.aiChatFooterContent, previewPromptRef: L2.previewPromptRef, aiIllustrateContent: L2.aiIllustrateContent, uploadButtonText: R2 }) }), L2.bottomText && (0, r.jsx)(nP, { css: { color: "light" === L2.textColor ? "white" : q.w4.colors.gray11 }, dangerouslySetInnerHTML: (0, B.Y)(L2.bottomText) })] });
  }, nA = (0, q.I4)("div", { fontSize: "13px", lineHeight: "20px", fontWeight: "500", textAlign: "center", marginTop: "27px", color: q.w4.colors.gray11 }), nE = (0, q.I4)("div", { fontSize: "17px", lineHeight: "24px", fontWeight: "500", textAlign: "center", marginTop: "10px", marginBottom: "40px", "@sm": { marginBottom: "25px" } }), nP = (0, q.I4)("div", { fontSize: "14px", lineHeight: "20px", fontWeight: "600", textAlign: "center", marginTop: "30px" }), nR = (0, q.I4)("div", { position: "relative", width: "100%" }), nN = (0, q.I4)("div", { variants: { sectionPadding: { tiny: { padding: "40px 20px" }, sm: { padding: "60px 20px" }, md: { padding: "80px 20px" }, lg: { padding: "100px 20px" } } } }), nM = (0, q.I4)("div", { width: "100%", maxWidth: "1140px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px", "@lg": { flexDirection: "row" } }), nL = (0, q.I4)("div", { display: "flex", flexDirection: "column", "@md": { margin: "0 auto" } }), nF = (0, q.I4)(G.H2, { fontFamily: "IBM Plex Serif", fontSize: "40px", lineHeight: "48px", "@sm": { fontSize: "24px", lineHeight: "30px" } }), nz = (0, q.I4)("div", { display: "flex", justifyContent: "center", gap: "6px", marginBottom: "16px", "@sm": { flexDirection: "column", alignItems: "center" } }), nO = (0, q.I4)("div", { display: "flex", alignItems: "center", fontSize: "14px", fontWeight: 500 }), nW = (0, q.I4)("div", { display: "flex", alignItems: "center", marginLeft: "10px" }), nB = (0, q.I4)("div", { marginRight: "6px", maxHeight: "34px" }), nU = (0, q.I4)("div", { marginLeft: "2px", "& img": { maxWidth: "24px", marginLeft: "3px" } });
  var nH = n(7908), nq = n(30910), nG = n(63030);
  let nV = y.z.object({ documentId: y.z.string() }), nK = () => {
    let { webApiClient: e10 } = (0, k.p)(), t10 = (0, w.e)(), n10 = (0, g.useCallback)(async (t11) => {
      let { tiptapJson: n11, documentOrigin: r10 } = t11, a10 = await e10.post("/api/v1/tiptap", { tiptapJson: n11, ...void 0 !== r10 && { documentOrigin: r10 } });
      return nV.parse(a10);
    }, [e10]);
    return (0, v.useMutation)({ mutationKey: ["create-draft-content"], mutationFn: n10, onError: (e11) => {
      t10.pushError(e11, { type: "HttpError", context: { errorName: "useContentUpdate" } });
    } });
  };
  var nY = n(20785), nJ = n(4587), nX = n(20417), n$ = n(57261), nQ = n(88260), nZ = n(62524), n0 = n(48433), n1 = n(70067), n4 = n(78634), n2 = n(70995), n5 = n(29685);
  function n6() {
    let e10 = (0, n5.l)(0, "documents-page"), { isPrime: t10, showPaywallNudge: n10, genAIBalance: r10, researchBalance: a10, grammarBalance: i10, agentsBalance: o10, subscriptionData: l10, isPro: s2, planMachineName: c2, subscriptionStatus: d2 } = (0, g.useMemo)(() => {
      var t11;
      let n11 = e10.data, r11 = null == n11 ? void 0 : n11.genAIBalance, a11 = null == n11 ? void 0 : n11.researchBalance, i11 = null == n11 ? void 0 : n11.balance, o11 = null == n11 ? void 0 : n11.agentsBalance, l11 = null != (t11 = null == n11 ? void 0 : n11.planMachineName) ? t11 : "", s3 = !!r11 && !r11.isUnlimited && r11.usedBalance >= r11.totalBalance, c3 = !!a11 && !a11.isUnlimited && a11.usedBalance >= a11.totalBalance, d3 = !!i11 && !i11.isUnlimited && (null == i11 ? void 0 : i11.usedBalance) >= (null == i11 ? void 0 : i11.totalBalance), u2 = !!o11 && !o11.isUnlimited && o11.usedBalance >= o11.totalBalance;
      return { isPro: e10.isSuccess && !!(null == n11 ? void 0 : n11.isPro), isPrime: e10.isSuccess && !!(null == n11 ? void 0 : n11.isPrime), subscriptionStatus: (null == n11 ? void 0 : n11.subscriptionStatus) ? n11.subscriptionStatus : "free", showPaywallNudge: { write: s3, ask: c3, grammar: d3, agents: u2 }, genAIBalance: r11, researchBalance: a11, grammarBalance: i11, agentsBalance: o11, subscriptionData: n11, planMachineName: l11 };
    }, [e10]);
    return { isPro: s2, subscriptionStatus: d2, subscriptionData: l10, isPrime: t10, showPaywallNudge: n10, genAIBalance: r10, researchBalance: a10, grammarBalance: i10, agentsBalance: o10, planMachineName: c2 };
  }
  var n3 = n(46073);
  let n8 = JSON.parse(`{"W02":"Welcome to Paperpal, {{userFirstName}}","W02_no_name":"Welcome to Paperpal","W06":"Nice to meet you, {{userFirstName}}","W06_no_name":"Nice to meet you","W23":"Good morning, {{userFirstName}}","W23_no_name":"Good morning","W25":"Morning, {{userFirstName}}. Let's make today count","W25_no_name":"Morning. Let's make today count","W29":"Bright and early, {{userFirstName}}","W29_no_name":"Bright and early","W31":"Good afternoon, {{userFirstName}}","W31_no_name":"Good afternoon","W32":"Hope your day's going well, {{userFirstName}}","W32_no_name":"Hope your day's going well","W33":"Afternoon, {{userFirstName}}. Picking up where you left off?","W33_no_name":"Afternoon. Picking up where you left off?","W34":"Good afternoon, {{userFirstName}}. Let's keep the momentum","W34_no_name":"Good afternoon. Let's keep the momentum","W35":"Afternoon, {{userFirstName}}. Ready for round two?","W35_no_name":"Afternoon. Ready for round two?","W36":"Hey {{userFirstName}}, midday focus time?","W36_no_name":"Midday focus time?","W39":"Good evening, {{userFirstName}}","W39_no_name":"Good evening","W40":"Evening, {{userFirstName}}. Let's wrap up that draft","W40_no_name":"Evening. Let's wrap up that draft","W41":"Good evening, {{userFirstName}}. Ready for one more session?","W41_no_name":"Good evening. Ready for one more session?","W45":"Evening, {{userFirstName}}. One more paragraph?","W45_no_name":"Evening. One more paragraph?","W48":"Good evening, {{userFirstName}}. Winding down or powering through?","W48_no_name":"Good evening. Winding down or powering through?","W50":"Quiet hours, {{userFirstName}}. Good time to focus","W50_no_name":"Quiet hours. Good time to focus","W52":"Hey {{userFirstName}}, one last edit before bed?","W52_no_name":"One last edit before bed?","W57":"Midnight thoughts, {{userFirstName}}?","W57_no_name":"Midnight thoughts?","W58":"Up past midnight, {{userFirstName}}? Let's make it worthwhile","W58_no_name":"Up past midnight? Let's make it worthwhile","W60":"Late night, {{userFirstName}}. Deadline or inspiration?","W60_no_name":"Late night. Deadline or inspiration?","W61":"Still going, {{userFirstName}}? Don't forget to rest","W61_no_name":"Still going? Don't forget to rest","W63":"Happy weekend, {{userFirstName}}","W63_no_name":"Happy weekend","W64":"Weekend writing, {{userFirstName}}? Nice dedication","W64_no_name":"Weekend writing? Nice dedication","W65":"Making weekends count, {{userFirstName}}?","W65_no_name":"Making weekends count?","W68":"Where should we start, {{userFirstName}}?","W68_no_name":"Where should we start?","W69":"Let's dive in, {{userFirstName}}?","W69_no_name":"Let's dive in?","W70":"Ready when you are, {{userFirstName}}?","W70_no_name":"Ready when you are?","W71":"Morning, {{userFirstName}}. Where should we start","W71_no_name":"Morning. Where should we start","W72":"Morning, {{userFirstName}}. What are we working on today?","W72_no_name":"Morning. What are we working on today?","W73":"Post-lunch research session, {{userFirstName}}?","W73_no_name":"Post-lunch research session?","W74":"Working late, {{userFirstName}}? How can I help?","W74_no_name":"Working late? How can I help?","W75":"Late session, {{userFirstName}}? Ready when you are","W75_no_name":"Late session? Ready when you are","W76":"Late night, {{userFirstName}}? How can I help?","W76_no_name":"Late night? How can I help?","W77":"Weekend inspiration, {{userFirstName}}? Let's dive in","W77_no_name":"Weekend inspiration? Let's dive in","W78":"Weekend mode, {{userFirstName}}. Where should we start?","W78_no_name":"Weekend mode. Where should we start?","welcome_back":"Welcome back"}`), n7 = { firstVisit: "firstVisit", morning: "morning", afternoon: "afternoon", evening: "evening", night: "night", lateNight: "lateNight", weekend: "weekend" }, n9 = { firstVisit: ["W02", "W06", "W68", "W69", "W70"], morning: ["W23", "W25", "W29", "W71", "W72"], afternoon: ["W31", "W32", "W33", "W34", "W35", "W36", "W73"], evening: ["W39", "W40", "W41", "W45"], night: ["W48", "W50", "W52", "W74", "W75"], lateNight: ["W57", "W58", "W60", "W61", "W76"], weekend: ["W63", "W64", "W65", "W77", "W78"] }, re = "welcome_back", rt = [...Object.values(n9).flat(), re], rn = "paperpal:dashboard-greeting:last";
  y.z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/).transform((e10) => new Date(e10)).refine((e10) => !Number.isNaN(e10.getTime()));
  let rr = () => null, ra = y.z.string().refine((e10) => rt.includes(e10)), ri = () => {
    try {
      let e10 = ra.safeParse(window.localStorage.getItem(rn));
      return e10.success ? e10.data : null;
    } catch (e10) {
      return null;
    }
  }, ro = (e10) => {
    try {
      window.localStorage.setItem(rn, e10);
    } catch (e11) {
    }
  }, rl = (e10) => {
    let t10 = null == e10 ? void 0 : e10.trim().split(/\s+/)[0];
    if (t10 && !(t10.length > 20)) return t10.charAt(0).toUpperCase() + t10.slice(1);
  }, rs = (e10) => e10 >= 5 && e10 <= 11 ? n7.morning : e10 >= 12 && e10 <= 16 ? n7.afternoon : e10 >= 17 && e10 <= 20 ? n7.evening : e10 >= 21 && e10 <= 23 ? n7.night : n7.lateNight, rc = (e10) => {
    let t10 = e10.getDay();
    return 0 === t10 || 6 === t10;
  }, rd = (e10, t10) => !(!e10 || Number.isNaN(e10.getTime())) && t10.toDateString() === e10.toDateString(), ru = (e10) => {
    let { now: t10, accountCreatedAt: n10 } = e10;
    if (rd(n10, t10)) return n7.firstVisit;
    let r10 = rs(t10.getHours());
    return (r10 === n7.morning || r10 === n7.afternoon || r10 === n7.evening) && rc(t10) ? n7.weekend : r10;
  }, rp = function(e10, t10) {
    var n10;
    let r10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random, a10 = e10.filter((e11) => e11 !== t10), i10 = a10.length > 0 ? a10 : e10, o10 = Math.min(Math.floor(r10() * i10.length), i10.length - 1);
    return null != (n10 = i10[o10]) ? n10 : e10[0];
  }, rh = (e10) => {
    let { now: t10, accountCreatedAt: n10, previousId: r10, random: a10 } = e10;
    return rp(n9[ru({ now: t10, accountCreatedAt: n10 })], r10, a10);
  }, rm = (e10, t10) => e10 === re ? re : t10 ? e10 : "".concat(e10, "_no_name"), rg = () => {
    try {
      return !!Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch (e10) {
      return false;
    }
  }, rx = (e10) => {
    var t10;
    let { t: n10 } = (0, nX.B)("greeting", { useSuspense: false }), { statisticsData: r10, isStatisticsDataLoading: a10 } = (0, n3.B)(), i10 = null == r10 ? void 0 : r10.accountCreatedAt, [o10, l10] = (0, g.useState)(null);
    if ((0, g.useEffect)(() => {
      if (o10 || a10) return;
      let e11 = rr();
      if (e11) {
        var t11;
        l10(rh({ now: e11.now, accountCreatedAt: null != (t11 = e11.accountCreatedAt) ? t11 : i10 }));
        return;
      }
      let n11 = rg() ? rh({ now: /* @__PURE__ */ new Date(), accountCreatedAt: i10, previousId: ri() }) : re;
      ro(n11), l10(n11);
    }, [o10, a10, i10]), !o10) return "";
    let s2 = rl(e10), c2 = rm(o10, s2);
    return n10(c2, { ns: "greeting", userFirstName: s2, defaultValue: null != (t10 = n8[c2]) ? t10 : c2 });
  };
  var rf = n(9424), rb = n(67314), rv = n(43832), rw = n(59095), ry = n(18698), rk = n(76607), rj = n(49121), rC = n(65175);
  let rI = "https://cdn.paperpal.com/assets/images/icons/prime.svg", rS = "https://cdn.paperpal.com/assets/images/icons/pro-icon.webp", rD = (0, q.I4)(J.$, { fontSize: q.w4.fontSizes.sm, background: "transparent", paddingInline: 0, paddingBlock: 2, color: q.w4.colors.yellow8, display: "inline-block", marginLeft: 4, "&:hover": { color: q.w4.colors.yellow9 }, ">div": { columnGap: 4 } }), rT = (e10) => {
    let { src: t10 } = e10;
    return (0, r.jsx)(e5(), { alt: "Plans", src: t10, width: 16, height: 16 });
  }, r_ = () => {
    rC.kg.auth.redirectToManagePrimeSubscription({ continue: "".concat(window.location.origin, "/membership-resumed"), autoresume: true });
  }, rA = (e10) => {
    let { expireDate: t10 } = e10, { t: n10 } = (0, nX.B)(), a10 = (0, ry.I)(t10), i10 = 0 === a10 ? n10("reverse_trial_ends_today", "Your premium access ends today,") : 1 === a10 ? n10("reverse_trial_ends_in_day", "Your premium access ends in 1 day,", { count: a10 }) : n10("reverse_trial_ends_in_days", "Your premium access ends in ".concat(a10, " days,"), { count: a10 });
    return (0, r.jsxs)("p", { className: "text-gray-11 font-normal text-sm font-sans", children: [i10, (0, r.jsx)(rD, { color: "tertiary", id: "upgrade_reverse_trial", trackingProperties: { intent: "upgrade-intent" }, href: "/plans", rightIcon: (0, r.jsx)(rT, { src: rI }), children: n10("upgrade_reverse_trial_cta", "Upgrade") })] });
  }, rE = (e10) => {
    let { isPausedProPack: t10 } = e10, { t: n10 } = (0, nX.B)();
    return (0, r.jsxs)("p", { className: "text-gray-11 font-normal text-sm", children: [n10("premium_membership_paused", "Your premium membership is paused, "), (0, r.jsx)(rD, { color: "tertiary", onClick: r_, rightIcon: (0, r.jsx)(rT, { src: t10 ? rS : rI }), children: n10("resume_now_cta", "Resume Now") })] });
  }, rP = (e10) => {
    let { savingsValue: t10, currencySymbol: n10, purchaseLocale: a10 } = e10, { t: i10 } = (0, nX.B)();
    return (0, r.jsxs)("p", { className: "text-gray-11 font-normal text-sm font-sans", children: [t10 < 0 ? i10("annual_plan_no_savings_nudge", "8 in 10 researchers who use Paperpal every week choose the annual plan.") : i10("annual_plan_savings_nudge", "Save ".concat(n10).concat(t10.toLocaleString(a10), " with an annual plan. Same Paperpal, billed once a year."), { amount: "".concat(n10).concat(t10.toLocaleString(a10)) }), (0, r.jsx)(rD, { color: "tertiary", id: "upgrade_to_annual", trackingName: "monthly-to-annual", trackingProperties: { intent: "upsell-intent" }, href: "/plans", rightIcon: (0, r.jsx)(rT, { src: rI }), children: i10("switch_and_save_cta", "Switch and Save") })] });
  }, rR = () => {
    let { t: e10 } = (0, nX.B)();
    return (0, r.jsxs)("p", { className: "text-gray-11 font-normal text-sm font-sans", children: [e10("annual_plan_quarterly_nudge", "8 in 10 researchers who use Paperpal every week choose annual."), (0, r.jsx)(rD, { color: "tertiary", id: "upgrade_to_annual", trackingName: "quarterly-to-annual", trackingProperties: { intent: "upsell-intent" }, href: "/plans", rightIcon: (0, r.jsx)(rT, { src: rI }), children: e10("switch_and_save_cta", "Switch and Save") })] });
  }, rN = () => {
    var e10, t10, n10, a10, i10, o10;
    let { t: l10 } = (0, nX.B)(), { authState: s2 } = (0, m.Z)(), { isPro: c2, isPrime: d2, subscriptionData: u2, subscriptionStatus: p2, planMachineName: h2 } = n6(), { shouldUpgrade: x2, shouldMultiYearUpgrade: f2 } = (0, rj.V)(), b2 = (0, eR.Yq)({ purchaseCurrency: null != (n10 = null == u2 ? void 0 : u2.purchaseCurrency) ? n10 : void 0, couponType: x2 ? "upgrade" : void 0, authState: s2 }).data, v2 = null != (a10 = null == b2 ? void 0 : b2.partnerId) ? a10 : "ENG", { showPaymentFailedNudge: w2 } = (0, rf.B)({ partnerId: v2 }), y2 = (0, rb.u)({ planMachineName: null != (i10 = null == u2 ? void 0 : u2.planMachineName) ? i10 : "essential", packageData: b2, isPrime: null == u2 ? void 0 : u2.isPrime }), k2 = (0, g.useMemo)(() => {
      var e11;
      return (null == u2 ? void 0 : u2.planMachineName) === (null == b2 || null == (e11 = b2.legacyAnnualPackage) ? void 0 : e11.name);
    }, [null == u2 ? void 0 : u2.planMachineName, null == b2 || null == (e10 = b2.legacyAnnualPackage) ? void 0 : e10.name]), j2 = (0, rv.z)({ data: b2, isLegacyAnnualPlan: k2 }), C2 = (0, g.useMemo)(() => {
      if (!b2) return [];
      if (!f2) return Object.values(b2.Packs || {});
      let e11 = [j2.twoYearPack, j2.threeYearPack].filter(Boolean);
      return e11.some((e12) => e12.offer) ? e11 : Object.values(b2.Packs || {});
    }, [b2, j2, f2]), I2 = (0, g.useMemo)(() => C2.some((e11) => e11.offer), [C2]);
    if (!u2) return null;
    let S2 = "essential" === h2, D2 = (0, rw.t1)(null != (o10 = null == (t10 = u2.pauseDetails) ? void 0 : t10.packMachineName) ? o10 : ""), T2 = c2 ? "Pro" : d2 ? "Prime" : "Free", _2 = () => (0, r.jsxs)("p", { className: "text-gray-11 font-normal text-sm font-sans", children: [l10("current_plan", "You are on the ".concat(T2, " plan"), { plan: T2 }), !c2 && (0, r.jsxs)(r.Fragment, { children: [", ", (0, r.jsx)(rD, { href: "/plans", color: "tertiary", css: { color: d2 ? q.w4.colors.purple10 : q.w4.colors.yellow8, "&:hover": { color: d2 ? q.w4.colors.purple9 : q.w4.colors.yellow9 } }, rightIcon: (0, r.jsx)(rT, { src: d2 ? rS : rI }), trackingName: "dashboard-upgrade-btn", trackingProperties: { intent: "upgrade-intent", CTALabel: d2 ? "Upgrade to Pro" : "Upgrade" }, children: l10("upgrade_cta", "Upgrade") })] })] });
    return (0, r.jsx)(r.Fragment, { children: (() => {
      var e11, t11, n11, a11, i11;
      if (!S2 && w2 || u2.showReactivateBanner) return null;
      if ("paused" === p2) return (0, r.jsx)(rE, { isPausedProPack: D2 });
      if ("pause-requested" === p2) return null;
      if (x2 && !I2 && rw.gh.includes(h2) && b2) {
        let { monthlyPackage: e12 } = b2, o11 = (null == y2 ? void 0 : y2.discountedPrice) ? 12 * e12.price - y2.discountedPrice : 12 * e12.price - (null != (n11 = null == y2 ? void 0 : y2.price) ? n11 : 0);
        return (0, r.jsx)(rP, { savingsValue: o11, currencySymbol: null != (a11 = u2.purchaseCurrencySymbol) ? a11 : e12.priceSymbol, purchaseLocale: rk.d3[null != (i11 = null == (t11 = u2.purchaseCurrency) ? void 0 : t11.toUpperCase()) ? i11 : ""] });
      }
      return x2 && !I2 && b2 && h2 === (null == (e11 = b2.quaterlyPackage) ? void 0 : e11.name) ? (0, r.jsx)(rR, {}) : "paperpal-free-trial-7-days" === h2 ? (0, r.jsx)(rA, { expireDate: u2.expiresAt }) : c2 || d2 ? null : (0, r.jsx)(_2, {});
    })() });
  }, rM = (e10) => {
    let { isV2DashboardEnabled: t10, isMobileWeb: n10, userDetails: a10 } = e10, { userName: i10, userFirstName: o10 } = a10 || {}, l10 = rx(i10), { planMachineName: s2, isPrime: c2 } = n6(), { t: d2 } = (0, nX.B)();
    return t10 ? (0, r.jsxs)("div", { className: "flex flex-col gap-2 text-center px-3 mb-0", children: [(0, r.jsx)(rN, {}), (0, r.jsx)("h1", { className: "font-medium font-serif text-[24px] text-blue-11 leading-tight min-h-[1.25em]", children: l10 })] }) : (0, r.jsxs)("div", { className: "flex justify-start items-center gap-3 mb-[18px]", children: [(0, r.jsx)("h2", { className: "font-semibold text-[24px] text-blue-11 font-serif", children: n10 ? "".concat(o10, ", ").concat(d2("how_to_start", "how'd you like to start?")) : "".concat(d2("hi_userFirstName", { userFirstName: o10, defaultValue: "Hi ".concat(o10) }), " ").concat(d2("what_to_work_on_today", "what would you like to work on today?")) }), (0, r.jsx)(n2.GamificationPrompt, { planMachineName: null != s2 ? s2 : "essential", isPrime: c2 })] });
  };
  var rL = n(5439), rF = n(51378), rz = n(60078), rO = n(36495);
  let rW = { checks: { key: "placeholder_checks", defaultValue: "Import document to unlock polishing checks" }, "checks-signup": { key: "placeholder_checks", defaultValue: "Import document to unlock polishing checks" }, write: { key: "placeholder_write", defaultValue: "Tell us what to write & get clear, context-aware writing suggestions" }, ask: { key: "placeholder_research", defaultValue: "Ask a question to get science-backed answers & find references" }, rewrite: { key: "placeholder_rewrite", defaultValue: "Type or paste text to paraphrase, shorten, or refine academic tone" }, grammar: { key: "placeholder_grammar", defaultValue: "Type or paste text to run academic-grade language & grammar checks" }, plagiarism: { key: "placeholder_plagiarism", defaultValue: "Upload a document to check for plagiarism" }, "chat-pdf": { key: "placeholder_chat_pdf", defaultValue: "Upload a PDF and ask questions about it" }, more: { key: "placeholder_default", defaultValue: "Tell Paperpal what to write" }, "ai-chat": { key: "", defaultValue: "" }, "ai-illustrate": { key: "", defaultValue: "" }, "web-search": { key: "", defaultValue: "" } }, rB = (e10) => Object.entries(rW).reduce((t10, n10) => {
    let [r10, { key: a10, defaultValue: i10 }] = n10;
    return { ...t10, [r10]: e10(a10, i10) };
  }, {});
  var rU = n(20335), rH = n(66584), rq = n(99790);
  let rG = "https://edit.paperpal.com", rV = "".concat(rG, "/reference-checker/report/a3f7c2e1-84bd-4f92-b601-d19e53a07c48/success?isDemoReport=true"), rK = "".concat(rG).concat(rq.P.landing, "#report-view-section"), rY = "https://cdn.paperpal.com/assets/pdf/journal_fit_sample_report.pdf", rJ = "".concat(rG, "/p/").concat("08122aec-6679-451e-9cd5-742e175c36be"), rX = "https://cdn.paperpal.com/assets/images/icons/pro-icon.webp", r$ = "https://cdn.paperpal.com/assets/images/icons/prime.svg", rQ = { usedBalance: 0, totalBalance: 0, daysForRefill: void 0 }, rZ = (e10, t10, n10, r10) => {
    var a10;
    let i10 = (0, rO.M)(), o10 = null != e10 ? e10 : rQ, l10 = (null == (a10 = o10.freeCreditsBalanceDtoList) ? void 0 : a10.reduce((e11, t11) => {
      if (t11.freeCreditsName.includes("GENAI") && t11.featuresAndLimits) {
        var n11;
        return e11 + ((null == (n11 = t11.featuresAndLimits[0]) ? void 0 : n11.featureLimit) || 0);
      }
      return e11;
    }, 0)) || 0, s2 = o10.totalBalance - l10, c2 = (0, rU.p)(o10, s2, t10, false, void 0, n10, r10, void 0, void 0, void 0, !i10);
    return o10.isUnlimited ? { message: "", toolTipMessage: "" } : c2;
  }, r0 = (e10, t10, n10, r10, o10, l10) => {
    var s2;
    let { t: c2 } = (0, nX.B)(), { isMobileWeb: d2 } = (0, i.m)(), { isConfigStatloading: u2, configStats: p2 } = (0, rH.j)(), h2 = (0, H.C1)(), { data: m2 } = (0, a.w)(), x2 = null != (s2 = null == m2 ? void 0 : m2.IS_JOURNAL_FIT_ENABLED_IN_CHECKS) && s2, f2 = !!(null == m2 ? void 0 : m2.ENABLE_AI_PEER_REVIEW), b2 = (null == m2 ? void 0 : m2.ENABLE_AI_PEER_REVIEW) ? rK : rY, v2 = (0, rO.M)(), w2 = rZ(null == n10 ? void 0 : n10.genAI, c2, e10, r10), y2 = rZ(null == n10 ? void 0 : n10.agents, c2, e10, r10), k2 = rZ(null == n10 ? void 0 : n10.research, c2, e10, r10), j2 = rZ(null == n10 ? void 0 : n10.grammar, c2, e10, r10), C2 = !!r10 && "corporate-essential" === r10;
    return (0, g.useMemo)(() => {
      var n11, r11, a10, i10, s3;
      let m3 = { buttonMode: h2.map((e11) => ({ title: e11.label, prompt: e11.prompt, highlightWords: e11.highlightWords })) }, g2 = { key: "ai-chat", icon: "sparkle", text: d2 ? "Agents" : c2("button_write", "Write"), placeholderText: "Ask Paperpal anything", loadingText: "Thinking...", paywallMessage: "Daily limit reached.", paywallCustomText: "Keep your work moving with Prime!", paywallDescription: "Get higher Agents limits for research, document analysis, paraphrasing, and more", showUpgradeNudge: null == t10 ? void 0 : t10.write, popover: m3, mobileOrder: 0 }, k3 = [{ key: "checks", icon: "feedChecks", text: c2("button_checks", "Checks"), placeholderText: "", loadingText: "Uploading...", mobileOrder: 1, fileUploadSection: r1(c2, null != e10 && e10, x2, b2, f2, v2) }, { key: "grammar", icon: "feather", text: c2("button_grammar", "Grammar"), placeholderText: "Paste your text to get grammar suggestions", loadingText: "Loading...", paywallMessage: "You have reached your monthly free limit.", paywallCustomText: "Get unlimited suggestions with Prime", showUpgradeNudge: null == t10 ? void 0 : t10.grammar, wordLimitText: C2 ? "" : null == j2 ? void 0 : j2.message, wordLimitTooltip: C2 ? "" : null == j2 ? void 0 : j2.toolTipMessage, showUpgradeinWordLimit: null == l10 ? void 0 : l10.grammar, mobileOrder: 2 }, { key: "ai-illustrate", icon: "paintbrushPencil", text: c2("illustrate", "Illustrate"), mobileOrder: 3 }, { key: "chat-pdf", icon: "messageSmile", text: c2("button_chat_pdf", "Chat PDF"), placeholderText: "", loadingText: "Uploading...", showUpgradeNudge: false, mobileOrder: 3, wordLimitText: e10 || u2 ? "" : "".concat(Math.max((null != (n11 = null == p2 ? void 0 : p2.aiWordsLimit) ? n11 : 0) - (null != (r11 = null == p2 ? void 0 : p2.aiWordsUsed) ? r11 : 0), 0).toString(), " ").concat(c2("ai_words", "AI words"), ", ").concat(Math.max(null != (a10 = null == p2 ? void 0 : p2.monthlyFileUploadBalance) ? a10 : 0, 0), " ").concat(c2("file_uploads_remaining", "file uses remaining")), wordLimitTooltip: e10 || u2 ? "" : "".concat(c2("free_users_daily_limit_text1", "Free users have a daily limit of"), " ").concat(null != (i10 = null == p2 ? void 0 : p2.aiWordsLimit) ? i10 : 0, " ").concat(c2("free_users_daily_limit_text2", "AI words and a monthly limit of"), " ").concat(null != (s3 = null == p2 ? void 0 : p2.monthlyFileUploadCap) ? s3 : 0, " ").concat(c2("free_users_daily_limit_text3", "PDF uploads.")) }, g2, { key: "ai-chat", tabSource: "research", icon: "Books", text: c2("button_research", "Research"), placeholderText: "Frame your query as a question", loadingText: "Extracting sources and formulating answers...", paywallMessage: "You have reached your daily free limit.", paywallCustomText: "Ask unlimited research questions with Prime", showUpgradeNudge: null == t10 ? void 0 : t10.agents, wordLimitText: null == y2 ? void 0 : y2.message, wordLimitTooltip: null == y2 ? void 0 : y2.toolTipMessage, showUpgradeinWordLimit: null == l10 ? void 0 : l10.agents, popover: { buttonMode: [{ title: "Literature review", prompt: "Help me draft a detailed, well-structured literature review on my topic. Find high-quality foundational and recent studies, organize findings thematically, critically compare existing research, identify disagreements and research gaps, and synthesize the evidence into a coherent academic narrative with verifiable citations.\n\n[Type or paste your literature review topic here]", highlightWords: ["[Type or paste your literature review topic here]"] }, { title: "Latest research", prompt: "Find the latest relevant academic research on my topic, preferably from the last 3 years. Prioritize credible, peer-reviewed studies, summarize key findings and recent breakthroughs, highlight emerging trends and research gaps, and provide verifiable references.\n\n[Type or paste your research topic here]", highlightWords: ["[Type or paste your research topic here]"] }, { title: "Support claims", prompt: "Find the strongest and most relevant academic citations to support the claims in my text. Match each claim to directly supporting, verifiable references. Flag any claims that are weakly supported, exaggerated, or contradicted by the literature.\n\n[Type/paste your claim(s) text here]", highlightWords: ["[Type/paste your claim(s) text here]"] }, { title: "Get citations", prompt: "Answer my research question using relevant, credible academic sources. Synthesize key findings, explain supporting and conflicting evidence, highlight important limitations, and substantiate your answer with accurate, verifiable citations.\n\n[Type or paste your research question here]", highlightWords: ["[Type or paste your research question here]"] }] }, mobileOrder: 5 }, { key: "rewrite", icon: "repeat", text: c2("button_rewrite", "Rewrite"), placeholderText: "Paste your text here to rewrite", loadingText: "Rewriting...", paywallMessage: "You have reached your daily free limit.", paywallCustomText: "Get unlimited rewrites with Prime", showUpgradeNudge: null == t10 ? void 0 : t10.write, wordLimitText: null == w2 ? void 0 : w2.message, wordLimitTooltip: null == w2 ? void 0 : w2.toolTipMessage, showUpgradeinWordLimit: null == l10 ? void 0 : l10.write, popover: { buttonMode: [{ title: c2("button_paraphrase", "Paraphrase"), icon: "repeat" }, { title: c2("button_make_academic", "Make Academic"), icon: "graduationCap" }, { title: c2("button_improve_fluency", "Improve Fluency"), icon: "leafHeart" }, { title: c2("button_trim", "Trim"), icon: "scissors" }] }, mobileOrder: 6 }], I2 = (null == o10 ? void 0 : o10.showAiIllustrate) === true;
      return k3.filter((e11) => "ai-illustrate" !== e11.key || I2);
    }, [null == t10 ? void 0 : t10.grammar, null == t10 ? void 0 : t10.ask, null == t10 ? void 0 : t10.write, null == t10 ? void 0 : t10.agents, null == l10 ? void 0 : l10.grammar, null == l10 ? void 0 : l10.ask, null == l10 ? void 0 : l10.write, null == l10 ? void 0 : l10.agents, e10, d2, null == o10 ? void 0 : o10.showAiChat, u2, null == p2 ? void 0 : p2.aiWordsLimit, null == p2 ? void 0 : p2.aiWordsUsed, null == p2 ? void 0 : p2.monthlyFileUploadBalance, null == p2 ? void 0 : p2.monthlyFileUploadCap, j2, w2, y2, k2, x2, b2, f2]);
  }, r1 = (e10, t10, n10, r10, a10, i10) => ({ fileUploadText: e10("drag_and_drop_or_upload_files", "Drag & drop files, Max. 25 MB"), button: { text: e10("upload_file", "Upload") }, maximumWordsText: "", listPrefix: e10("all_checks_in_one_click", "Check for grammar and..."), listDescription: "", list: [{ checkbox: true, defaultChecked: true, text: e10("button_plagiarism", "Plagiarism"), featureKey: "PLAGIARISM", primeTooltip: { description: e10("check_sample_desc_plagiarism", "Check similarity against 99B+ webpages includes OA papers and preprints"), linkText: e10("view_sample_report", "Sample Report"), linkHref: rJ } }, { checkbox: true, defaultChecked: true, text: e10("button_ai_detection", "AI Detection"), featureKey: "AI_DETECTION", primeTooltip: { description: e10("check_sample_desc_ai_detection", "See where your text reads as AI-written, blended, or human") } }, { checkbox: true, defaultChecked: t10, text: e10("button_references", "References"), isPrime: !t10, featureKey: "REFERENCE_CHECKS", badgeIcon: r$, primeTooltip: { description: e10("check_sample_desc_references", "Catch retracted, broken, or inaccurate citations"), linkText: e10("view_sample_report", "Sample Report"), linkHref: rV } }, ...n10 ? [{ checkbox: true, defaultChecked: i10, text: e10("button_journal_fit", "Journal Fit"), featureKey: "JOURNAL_FIT", badgeIcon: rX, badgeLabel: "Pro", primeTooltip: { description: a10 ? e10("check_sample_desc_journal_fit", "Get journal-ready with editorial Desk Checks and AI Peer Review") : e10("check_sample_desc_journal_fit_desk_only", "Get journal-ready with editorial desk checks"), linkText: e10("view_sample_report", "Sample Report"), linkHref: r10 } }] : []] }), r4 = "ASK_RESEARCH_INPUT", r2 = "WRITE_RESEARCH_INPUT", r5 = "REWRITE_INPUT", r6 = "REWRITE_EDITOR_INPUT", r3 = async (e10, t10, n10, r10) => {
    let a10 = (0, n$.c)();
    if ("ask" === e10 && t10) return void await a10.setItem(r4, t10);
    if ("rewrite" === e10 && t10) {
      await a10.setItem(r5, JSON.stringify({ text: t10 })), await a10.setItem(r6, JSON.stringify({ text: t10 }));
      return;
    }
    if ("chat-pdf" === e10 && r10) return void await a10.setItem(D.S, JSON.stringify(r10));
    await a10.setItem(r2, JSON.stringify({ prompt: t10, citationIds: n10 }));
  }, r8 = async (e10) => {
    let t10 = (0, n$.c)();
    if ("ask" === e10) return void await t10.removeItem(r4);
    if ("rewrite" === e10) {
      await t10.removeItem(r5), await t10.removeItem(r6);
      return;
    }
    if ("chat-pdf" === e10) return void await t10.removeItem(D.S);
    await t10.removeItem(r2);
  }, r7 = (e10) => {
    var t10, n10, s2, c2, u2, p2;
    let { isChinaUser: h2 } = e10, [x2, b2] = (0, g.useState)(false), [v2, w2] = (0, g.useState)(false), y2 = (0, f.T)({}), k2 = (0, rO.M)(), { trackCommonEvent: j2 } = (0, o._)(), { t: C2 } = (0, nX.B)(), I2 = (0, g.useRef)(false), { data: S2 } = (0, a.w)(), { authState: T2 } = (0, m.Z)(), { isMobileWeb: P2 } = (0, i.m)(), { showToast: R2 } = (0, _._)(), N2 = (0, V.o)(), { mutateAsync: M2, isLoading: L2 } = (0, rL.$E)(), { mutateAsync: z2, isLoading: O2 } = nK(), { push: W2 } = (0, A.useRouter)(), [B2, U2] = (0, g.useState)(void 0), H2 = (0, g.useRef)(false);
    (0, g.useEffect)(() => {
      "ai-chat" !== B2 || H2.current || P2 || (H2.current = true, t1.Lo.setState({ webSearchEnabled: true }));
    }, [B2]);
    let q2 = (0, g.useMemo)(() => "logged in" === T2.name ? T2.user.partner : "ENG", [T2]), G2 = "logged in" === T2.name ? T2.user : void 0, [K2, Y2] = (0, g.useState)(false), [J2, X2] = (0, g.useState)(), $2 = (0, g.useCallback)(async (e11, t11) => {
      t11 && (sessionStorage.setItem(nH.qp, JSON.stringify(e11)), Y2(true), N2({ user: null != G2 ? G2 : {}, source: D.a.DASHBOARD, flowMode: "ai-illustrate" }), await W2("/illustrate/".concat(t11, "?").concat(nQ.vP, "=").concat(nQ.XM.enum.dashboard)), Y2(false));
    }, [W2, N2, G2]), Q2 = (0, g.useCallback)((e11) => {
      X2(e11);
    }, []), { addOnData: Z2 } = (0, nY.c)(q2, { onError: () => {
      R2({ color: "danger", title: "Unable to fetch add-ons. Please try again later" });
    } }), { planMachineName: ee2, genAIBalance: et2, grammarBalance: en2, agentsBalance: er2, isPrime: ea2, showPaywallNudge: ei2 } = n6(), { showProUpgrade: eo2 } = (0, nJ.F)(T2, et2), { showProUpgrade: el2 } = (0, nJ.F)(T2, en2), { showProUpgrade: es2 } = (0, nJ.F)(T2, er2), { showProUpgrade: ec2 } = (0, nJ.F)(T2, er2), ed2 = r0(ea2, ei2, { genAI: et2, research: er2, grammar: en2, agents: er2 }, ee2, { showAiIllustrate: !(0, l.e)() }, { write: eo2, ask: ec2, grammar: el2, agents: es2 }), eu2 = (0, g.useCallback)(async (e11, t11) => {
      let n11 = t11 ? await z2({ tiptapJson: t11, documentOrigin: "PAPERPAL_DASHBOARD" }) : await M2({ title: "Untitled document" });
      R2({ title: "Document created", color: "success" });
      let r10 = P2 && rz.ot[e11] || e11;
      await W2("/drafts/".concat(n11.documentId, "?tab=").concat(r10, "&isListCollapsed=true").concat(P2 ? "&openFeatureDrawer=true" : ""));
    }, [z2, M2, W2, R2, P2]), ep2 = (0, g.useCallback)(async (e11) => {
      let { text: t11, flow: n11, citationIds: r10, rewriteAction: a10, tiptapJson: i10, tabSource: o10 } = e11, l10 = "plagiarism" !== n11;
      if (b2(l10), "ai-chat" === n11 || "ask" === n11) {
        let e12 = (null != r10 ? r10 : []).filter((e13) => !!(null == e13 ? void 0 : e13.s3FileId)).map((e13) => {
          var t12, n12;
          return { uploadId: e13.s3FileId, name: null != (t12 = e13.fileName) ? t12 : "File", type: null != (n12 = e13.fileType) ? n12 : "application/octet-stream", resourceType: e13.resourceType, parentItemId: e13.parentItemId };
        });
        (0, ev.bC)({ webSearchEnabled: t1.Lo.getState().webSearchEnabled, uiSurface: eL(n11, o10) }), await (0, ev.bt)(t11, e12.length > 0 ? e12 : void 0), t1.Lo.setState({ activeSessionId: null, messages: [], hasPendingDashboardFiles: e12.length > 0 });
        let a11 = () => N2({ user: null != G2 ? G2 : {}, source: D.a.DASHBOARD, flowMode: n11 });
        if (P2) {
          a11(), await W2("/ai-agents");
          return;
        }
        try {
          await eu2("agents"), a11();
        } catch (e13) {
          await (0, ev._r)().catch(() => null), t1.Lo.setState({ hasPendingDashboardFiles: false }), console.error(e13), R2({ title: "Unable to create document", color: "danger" });
        } finally {
          b2(false);
        }
        return;
      }
      try {
        var s3, c3;
        l10 && await r3(n11, t11, r10);
        let e12 = null != (c3 = E[null != (s3 = null == a10 ? void 0 : a10.trim().toLowerCase()) ? s3 : n11]) ? c3 : "write";
        await eu2(e12, i10), N2({ user: null != G2 ? G2 : {}, source: D.a.DASHBOARD, flowMode: n11 });
      } catch (e12) {
        l10 && await r8(n11), console.error(e12), R2({ title: "Unable to create document", color: "danger" });
      } finally {
        b2(false);
      }
    }, [eu2, P2, R2, N2, G2]), eh2 = (0, g.useCallback)(() => {
      w2(true);
    }, []);
    (0, g.useEffect)(() => {
      I2.current || (I2.current = true, j2({ type: "view-to-track-paperpal", elementName: "dashboard-prompt-box" }));
    }, [j2]);
    let em2 = (0, g.useCallback)(async (e11) => {
      let { files: t11, flowMode: n11, source: r10 } = e11;
      "chat-pdf" === n11 && (await r3("chat-pdf", void 0, void 0, t11), N2({ user: null != G2 ? G2 : {}, source: D.a.DASHBOARD, flowMode: "chat-pdf" }), await W2("/chat-pdf?source=".concat(r10)));
    }, [W2, N2, G2]), eg2 = rB(C2), ex2 = (0, g.useMemo)(() => (0, ey.F)((0, nZ.e)(C2)), [C2]), ef2 = null != (n10 = null == S2 ? void 0 : S2.SHOW_HEALTH_CHECKS_ON_RHS) && n10, eb2 = { importDocumentCtaText: C2("import_document_cta_text", "Import document"), importDocumentCtaTooltipText: C2("import_document_cta_tooltip_text", "Supports .docx (upto 25 MB)"), dragAndDropFilesTextPlagiarism: C2("drag_and_drop_files_text_plagiarism", "Drag & drop files, Max. 25 MB"), upgradeLinkText: C2("upgrade_link_text", "Upgrade"), fewPromptsTryLabel: C2("few_prompts_try_label", "Few prompts to try"), sampleQuestionsTryLabel: C2("sample_questions_try_label", "Sample questions to try"), dragAndDropText: C2("drag_and_drop_text", "Drag & drop "), multipleFilesText: C2("multiple_files_text", "multiple files,"), pdfFileText: C2("pdf_file_text", "pdf file,"), maxWordsTextForPrime: C2("max_words_text_for_prime", "Max. 100 MB, 500 pages"), maxWordsTextForFree: C2("max_words_text_for_free", "Max. 20 MB, 100 pages") };
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(rM, { userDetails: { userFirstName: null == G2 || null == (t10 = G2.name) ? void 0 : t10.split(" ")[0], userName: null == G2 ? void 0 : G2.name }, isMobileWeb: P2 }), (0, r.jsx)(d.h, { height: 5 }), (0, r.jsx)(nT, { isLoading: L2 || O2, isFeatureButtonLoading: x2, onSubmit: ep2, isPrime: ea2, showPaywallNudge: ei2, authState: T2, onBuyMoreClick: eh2, onUpgradeClick: ea2 ? void 0 : y2.open, onFlowModeChange: U2, isChinaUser: h2, user: G2, featureButton: ed2, source: D.a.DASHBOARD, isEssential: "essential" === ee2, onUploadSuccessExternal: em2, promptBoxDesktopHeight: 300, promptBoxMobileHeight: 300, aiIllustrateContent: (0, r.jsx)(nq.l, { onSubmit: $2, loading: K2, unstyled: true, hideSuggestions: true, onUpgradeIntent: Q2 }), uploadButtonText: C2("upload_button_text", "Upload"), labels: eb2, placeholderTextMap: eg2, researchQuestions: ex2, showHealthChecksOnRhs: ef2, aiChatFooterContent: (0, r.jsx)(n4.X, { isPrime: ea2, totalBalance: null != (s2 = null == er2 ? void 0 : er2.totalBalance) ? s2 : 0, remainingBalance: Math.max((null != (c2 = null == er2 ? void 0 : er2.totalBalance) ? c2 : 0) - (null != (u2 = null == er2 ? void 0 : er2.usedBalance) ? u2 : 0), 0) }) }), (0, r.jsx)(nG.F, { isOpen: !!J2, setOpen: (e11) => {
      e11 || X2(void 0);
    }, intentType: null != (p2 = null == J2 ? void 0 : J2.intentType) ? p2 : "upgrade" }), v2 && Z2 && (0, r.jsx)(n0.F, { packs: Z2, isOpen: v2, setOpen: w2 }), y2.isOpen && (0, r.jsx)(F.o, { sectionName: "Dashboard Prompt Box - Payment Dialog", children: k2 ? (0, r.jsx)(rF.q, { isChinaUser: k2, onClose: y2.close }) : (0, r.jsx)(n1.p, { fileName: "Document", isChinaUser: k2, onClose: y2.close, source: "dashboard-prompt-box-payment-dialog", coreApi: rC.kg, panelInstructions: { scanInfo: "Get 10,000 words of Reference Checks/month.", additionalInfo: "Unlimited AI Detection scans (deep analysis). Up to 10,000 words/scan.", sampleText: "13 flagged" }, cardHeading: "checks" === B2 ? (0, r.jsxs)(r.Fragment, { children: [C2("upgrade_for_complete_check", "Upgrade to run a complete"), (0, r.jsx)("br", {}), C2("document_health_check_label", "Document Health Check")] }) : void 0, isAiDetection: false }) })] });
  };
  var r9 = n(13501), ae = n(50770);
  let at = [{ type: "review_supervisor_feedback", label: "Get supervisor feedback", prompt: "Act as my academic supervisor and give me developmental feedback on my paper.\nAssess it in this order:\n1. Argument \u2014 is the central claim clear, and does the evidence actually support it?\n2. Structure \u2014 does each section do its job, and is anything missing or in the wrong place?\n3. Flow \u2014 where does the reasoning jump, repeat itself, or lose the reader?\nFor each issue: quote the specific passage, explain what is wrong, and show a concrete fix. Then rank the three problems that most affect whether this work gets accepted, and say plainly what I should fix first.\nDo not rewrite the whole document and do not alter my citations. Also tell me what is already working, so I do not undo it. Write in clear, direct language.", highlightWords: [] }, { type: "review_flow_structure_redundancy", label: "Flow, structure, redundancy", prompt: "Review my document for problems with logical flow, structure, and redundancy.\nAssess:\n1. Flow: Identify abrupt transitions, gaps in reasoning, disconnected paragraphs, and places where the narrative becomes difficult to follow.\n2. Structure: Check whether sections and paragraphs follow a logical sequence, serve clear purposes, and are appropriately organized.\n3. Redundancy: Identify repeated arguments, findings, explanations, or information that could be consolidated or removed.\nFor each issue, quote the relevant passage, explain how it affects readability or coherence, and suggest a specific fix, such as reordering, merging, removing, or adding transitions.\nPresent findings in a table with location, issue, recommended change, and priority. Suggest a revised section order if necessary.\nHighlight what already flows well. Focus on substantive improvements rather than grammar, and do not rewrite the entire document or modify citations.", highlightWords: [] }, { type: "review_missing_citations", label: "Identify missing citations", prompt: "Go through the provided document and find every claim that needs a citation but does not have one.\nLook especially for: statistics and figures, statements about what prior research has shown, definitions attributed to a field, and any claim a reviewer could challenge as unsupported.\nPresent the results as a table with three columns: the quoted claim | why it needs support | 2\u20133 real, recent sources that support it, each with authors, year, title, and a DOI or link.\nSearch the web for these sources and cite only work you can verify exists. If you cannot find a genuine source for a claim, say so explicitly and suggest how I could rephrase the claim so it no longer needs one. Never invent a citation, author, year, or DOI.\nDo not flag claims that are already cited, and do not change my existing citations.", highlightWords: [] }, { type: "review_section_strengths_weaknesses", label: "Section-wise Strengths, Weaknesses, & Critical Flaws", prompt: "Provide a section-wise analysis of the strengths, weaknesses, critical flaws, and possibly missing sections in the document", highlightWords: [] }, { type: "review_conclusions_supported", label: "Are conclusions supported by results", prompt: "Examine each major conclusion and trace it to the reported results, analyses, and evidence. Flag unsupported interpretations, exaggerated claims, inconsistencies, and causal overreach. Suggest precise revisions without changing the underlying findings.", highlightWords: [] }], an = "custom", ar = function(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return (0, ae.y)()((n10) => ({ flowMode: e10, showPromptOptions: "write" === e10 && !t10, showResearchQuestions: "ask" === e10, selectedPopoverAction: void 0, hasConsumedRewrite: false, promptWarning: false, showPaywallOnSubmit: false, reviewPresetType: at[0].type, isCustomReviewGoal: false, pickedReviewGoal: null, hideActiveTab: t10, setFlowMode: (e11) => n10((t11) => {
      let n11 = "function" == typeof e11 ? e11(t11.flowMode) : e11;
      return n11 === t11.flowMode ? { flowMode: n11 } : { flowMode: n11, isCustomReviewGoal: false, pickedReviewGoal: null, hideActiveTab: false };
    }), setShowPromptOptions: (e11) => n10({ showPromptOptions: e11 }), setShowResearchQuestions: (e11) => n10({ showResearchQuestions: e11 }), setSelectedPopoverAction: (e11) => n10({ selectedPopoverAction: e11 }), setHasConsumedRewrite: (e11) => n10({ hasConsumedRewrite: e11 }), setPromptWarning: (e11) => n10({ promptWarning: e11 }), setShowPaywallOnSubmit: (e11) => n10({ showPaywallOnSubmit: e11 }), setReviewPresetType: (e11) => n10({ reviewPresetType: e11 }), setIsCustomReviewGoal: (e11) => n10({ isCustomReviewGoal: e11 }), setPickedReviewGoal: (e11) => n10({ pickedReviewGoal: e11 }), setHideActiveTab: (e11) => n10((t11) => ({ hideActiveTab: e11, showPromptOptions: !e11 && "write" === t11.flowMode })), resetPopoverState: () => n10({ showPromptOptions: false, showResearchQuestions: false, selectedPopoverAction: void 0 }) }));
  }, aa = () => {
    let e10, t10 = () => {
      void 0 !== e10 && (clearTimeout(e10), e10 = void 0);
    };
    return { store: (0, ae.y)()((n10) => ({ open: false, toast: { color: "info" }, position: "bottom", showToast: (r10) => {
      n10({ open: false }), t10(), n10({ toast: r10 }), e10 = setTimeout(() => {
        e10 = void 0, n10({ open: true });
      }, 200);
    }, closeToast: () => {
      n10({ open: false }), t10();
    }, setOpen: (e11) => n10({ open: e11 }), setPosition: (e11) => n10({ position: e11 }) })), dispose: t10 };
  }, ai = (0, g.createContext)(void 0), ao = (e10) => {
    let { config: t10, initialFlowMode: n10, initialHideActiveTab: a10 = false, isMobileWeb: i10, children: o10 } = e10, [l10] = (0, g.useState)(() => {
      let e11 = aa();
      return { promptFlowStore: ar(n10, a10), toastStore: e11.store, dispose: e11.dispose };
    });
    (0, g.useEffect)(() => {
      l10.toastStore.getState().setPosition(i10 ? "top" : "bottom");
    }, [i10, l10.toastStore]), (0, g.useEffect)(() => () => l10.dispose(), [l10]);
    let s2 = (0, g.useMemo)(() => ({ config: t10, promptFlowStore: l10.promptFlowStore, toastStore: l10.toastStore }), [t10, l10]);
    return (0, r.jsx)(ai.Provider, { value: s2, children: o10 });
  }, al = () => {
    let e10 = (0, g.useContext)(ai);
    if (!e10) throw Error("Prompt flow hooks must be used within a PromptFlowProvider");
    return e10;
  }, as = (e10) => {
    let { config: t10, children: n10 } = e10, a10 = al(), i10 = (0, g.useMemo)(() => ({ ...a10, config: t10 }), [a10, t10]);
    return (0, r.jsx)(ai.Provider, { value: i10, children: n10 });
  }, ac = () => al().config, ad = (e10) => {
    let { promptFlowStore: t10 } = al();
    return (0, r9.P)(t10, e10);
  }, au = () => al().promptFlowStore, ap = (e10) => {
    let { toastStore: t10 } = al();
    return (0, r9.P)(t10, e10);
  }, ah = () => al().toastStore;
  var am = n(91397), ag = n(44710), ax = n.n(ag);
  let af = (0, e4.j)((0, g.forwardRef)((e10, t10) => (0, r.jsx)("button", { ref: t10, ...e10 }))), ab = (0, g.forwardRef)((e10, t10) => (0, r.jsx)(af, { ref: t10, ...e10 }));
  ab.displayName = "TrackedButton";
  let av = (e10) => {
    let { color: t10, size: n10 } = e10, a10 = n10 / 2 - 2, i10 = n10 / 2, o10 = "".concat(n10 / 16, "rem");
    return (0, r.jsx)("svg", { className: "animate-spin [animation-duration:1.1s]", style: { width: o10, height: o10 }, viewBox: "0 0 ".concat(n10, " ").concat(n10), children: (0, r.jsx)("path", { d: "\n          M ".concat(i10 - a10, ", ").concat(n10 / 2, "\n          a ").concat(a10, ",").concat(a10, " 0 1,0 ").concat(2 * a10, ",0\n        "), fill: "transparent", stroke: null != t10 ? t10 : "currentColor", strokeWidth: 2 }) });
  }, aw = { tiny: "px-2 py-1 rounded-md text-[12px]", small: "px-3 py-2 rounded-md text-[14px]", medium: "px-6 py-3 rounded-lg text-[16px]", large: "px-8 py-4 rounded-[10px] text-[18px]" }, ay = { light: "font-normal", solid: "font-medium", bold: "font-semibold", extraBold: "font-bold" }, ak = { primary: "text-blue-9", secondary: "text-gray-1", tertiary: "text-transparent", tertiaryReversed: "text-transparent", success: "text-green-9", danger: "text-red-9", outlined: "text-transparent", quaternary: "text-[#C39E42]", blueberry: "text-transparent", blueberryReversed: "text-blue-12", royalBlue: "text-transparent", royalBlueReversed: "text-[rgb(27,77,192)]", secondaryBlue: "text-gray-1", yellow: "text-yellow-7" }, aj = { primary: "border border-solid border-transparent bg-blue-9 text-gray-1 stroke-gray-1 shadow-[0px_4px_12px_-6px_#004EDF69] hover:shadow-[0px_4px_22px_-10px_#004EDF69] focus-visible:shadow-[0px_4px_22px_-10px_#004EDF69] [&:active:not(:hover)]:bg-blue-10 [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#004EDF69] disabled:bg-blue-6 disabled:text-blue-3", secondary: "border border-solid border-gray-8 bg-gray-1 text-gray-11 stroke-gray-9 shadow-[0px_4px_12px_-6px_#2E559E40] hover:shadow-[0px_4px_22px_-10px_#2E559E40] focus-visible:shadow-[0px_4px_22px_-10px_#2E559E40] [&:active:not(:hover)]:bg-gray-2 [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#2E559E40] data-[state=active]:bg-blue-3 data-[state=active]:text-blue-12 aria-selected:bg-blue-3 aria-selected:text-blue-12 disabled:text-gray-6", tertiary: "border-0 bg-transparent text-gray-11 stroke-gray-11 shadow-none hover:bg-gray-3 [&:active:not(:hover)]:bg-gray-4 data-[state=active]:bg-blue-3 data-[state=active]:text-blue-12 aria-selected:bg-blue-3 aria-selected:text-blue-12 disabled:text-gray-7", tertiaryReversed: "border-0 bg-transparent text-white stroke-white shadow-none hover:bg-[rgba(255,255,255,0.1)] [&:active:not(:hover)]:bg-[rgba(255,255,255,0.2)] disabled:text-[rgba(255,255,255,0.7)]", success: "border border-solid border-transparent bg-green-9 text-gray-1 shadow-[0px_4px_12px_-6px_#00AD1A7A] hover:shadow-[0px_4px_22px_-10px_#00AD1A7A] focus-visible:shadow-[0px_4px_22px_-10px_#00AD1A7A] [&:active:not(:hover)]:bg-green-10 [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#00AD1A7A] disabled:bg-[#9BE6AB] disabled:text-[#EDFDEF]", danger: "border border-solid border-transparent bg-red-9 text-gray-1 shadow-[0px_4px_12px_-6px_#D50B346B] hover:shadow-[0px_4px_22px_-10px_#D50B346B] focus-visible:shadow-[0px_4px_22px_-10px_#D50B346B] [&:active:not(:hover)]:bg-red-10 [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#D50B346B] disabled:bg-[#F6B0BE] disabled:text-[#FFEAEE]", outlined: "border border-solid border-white bg-transparent text-white shadow-none", quaternary: "border-0 bg-[#C39E42] text-white shadow-none", blueberry: "border-0 bg-transparent text-blue-12 stroke-blue-12 shadow-none hover:bg-gray-3 [&:active:not(:hover)]:bg-gray-4 data-[state=active]:bg-blue-3 data-[state=active]:text-blue-12 aria-selected:bg-blue-3 aria-selected:text-blue-12 disabled:text-gray-7", blueberryReversed: "border-0 bg-blue-12 text-white stroke-white shadow-none hover:bg-blue-9 [&:active:not(:hover)]:bg-blue-9 disabled:text-[rgba(5,255,255,0.7)]", royalBlue: "border-0 bg-transparent text-[rgb(27,77,192)] stroke-[rgb(27,77,192)] shadow-none hover:bg-gray-3 [&:active:not(:hover)]:bg-gray-4 data-[state=active]:bg-blue-3 data-[state=active]:text-[rgb(27,77,192)] aria-selected:bg-blue-3 aria-selected:text-[rgb(27,77,192)] disabled:text-gray-7", royalBlueReversed: "border-0 bg-[rgb(27,77,192)] text-white stroke-white shadow-none hover:bg-blue-12 [&:active:not(:hover)]:bg-blue-12 disabled:text-[rgba(5,255,255,0.7)]", secondaryBlue: "border border-solid border-blue-10 bg-gray-1 text-blue-10 shadow-[0px_4px_12px_-6px_#2E559E40] hover:shadow-[0px_4px_22px_-10px_#2E559E40] focus-visible:shadow-[0px_4px_22px_-10px_#2E559E40] [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#2E559E40] disabled:border-gray-6 disabled:text-gray-6", yellow: "border-0 bg-yellow-7 text-blue-12 shadow-none hover:bg-[#FFE086]" }, aC = (e10) => {
    let { children: t10, leftIcon: n10, rightIcon: a10 } = e10;
    return n10 || a10 ? (0, r.jsxs)("div", { className: "flex items-center justify-center gap-x-2", children: [null != n10 ? n10 : (0, r.jsx)(r.Fragment, {}), (0, r.jsx)("div", { children: null != t10 ? t10 : (0, r.jsx)(r.Fragment, {}) }), null != a10 ? a10 : (0, r.jsx)(r.Fragment, {})] }) : t10;
  }, aI = (0, am.X)(ax()), aS = g.forwardRef((e10, t10) => {
    let { target: n10, children: a10, size: i10 = "medium", color: o10 = "primary", variant: l10 = "solid", disabled: s2 = false, fullWidth: c2 = false, dimmed: d2 = false, type: u2 = "button", loading: p2 = false, leftIcon: h2, rightIcon: m2, href: g2, dataId: x2, ariaLabel: f2, className: b2, ...v2 } = e10, w2 = aC({ leftIcon: h2, rightIcon: m2, children: a10 }), y2 = "link" === l10 ? "".concat("[appearance:none] border-0 bg-transparent p-0 m-0 shadow-none hover:shadow-none", " ").concat(ak[o10]) : "secondary" === o10 && d2 ? "border border-solid border-gray-8 bg-gray-1 text-gray-8 stroke-gray-9 shadow-[0px_4px_12px_-6px_#2E559E40] hover:shadow-[0px_4px_22px_-10px_#2E559E40] focus-visible:shadow-[0px_4px_22px_-10px_#2E559E40] [&:active:not(:hover)]:bg-gray-2 [&:active:not(:hover)]:shadow-[0px_4px_8px_-6px_#2E559E40] data-[state=active]:bg-blue-3 data-[state=active]:text-blue-12 aria-selected:bg-blue-3 aria-selected:text-blue-12 disabled:text-gray-6" : aj[o10], k2 = ["relative shrink-0 cursor-pointer text-center no-underline [font-family:inherit] disabled:pointer-events-none disabled:!shadow-none focus-visible:[outline:2px_solid_#EBA800] focus-visible:[outline-offset:2px]", aw[i10], "link" === l10 ? "" : ay[l10], y2, c2 ? "inline-block w-full" : "", null != b2 ? b2 : ""].filter(Boolean).join(" "), j2 = { target: n10, tabIndex: v2.tabIndex, disabled: s2 || p2, type: u2, "data-test-id": x2, "aria-label": f2, ...v2, className: k2 }, C2 = p2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("span", { className: "absolute inset-0 flex items-center justify-center", children: (0, r.jsx)(av, { size: 16 }) }), (0, r.jsx)("span", { className: "flex opacity-0", children: w2 })] }) : w2;
    if (g2) {
      let { type: e11, disabled: t11, ...n11 } = j2;
      return (0, r.jsx)(aI, { href: g2, ...n11, children: C2 });
    }
    return (0, r.jsx)(ab, { ref: t10, ...j2, children: C2 });
  });
  aS.displayName = "Button";
  let aD = { left: "text-left", center: "text-center", right: "text-right" }, aT = () => {
    let { title: e10, titleMarkColor: t10, titleAlign: n10, textColor: a10, description: i10, subTextTop: o10, leftSection: l10, isTitleH2: s2, isPlatformInLeftSection: c2, statisticsDirection: d2 } = ac(), u2 = "light" === a10, p2 = u2 ? "text-white" : "text-gray-12";
    return (0, r.jsxs)("div", { className: "flex flex-1 flex-col", children: [o10 && c2 && (0, r.jsx)(aE, { subTextTop: o10 }), e10 && (0, r.jsx)(s2 ? "h2" : "h1", { className: "m-0 font-sans font-semibold text-[24px] leading-[34px] sm:text-[38px] sm:leading-[42px] [&_mark]:bg-transparent [&_mark]:text-[color:var(--title-mark-color)] ".concat(u2 ? "text-white" : "text-blue-12", " ").concat(n10 ? aD[n10] : "text-center lg:text-left"), style: t10 ? { "--title-mark-color": t10 } : void 0, dangerouslySetInnerHTML: (0, B.Y)(e10) }), (null == l10 ? void 0 : l10.subHeading) && (0, r.jsx)(s2 ? "h3" : "h2", { className: "mb-0 mt-[18px] text-center text-[14px] font-medium sm:text-[16px] lg:text-left ".concat(p2), dangerouslySetInnerHTML: (0, B.Y)(l10.subHeading) }), (0, r.jsxs)("div", { className: "mx-auto w-full", children: [i10 && (0, r.jsx)("div", { className: "mb-0 mt-[18px] text-center text-[14px] leading-[22px] sm:text-[16px] sm:leading-[24px] lg:text-left ".concat(p2), dangerouslySetInnerHTML: (0, B.Y)(i10) }), (null == l10 ? void 0 : l10.button) && (0, r.jsxs)("div", { className: "mt-[24px] flex flex-col items-center gap-[12px] sm:flex-row sm:gap-[20px] md:justify-center lg:justify-normal", children: [(0, r.jsx)(aS, { ...l10.button, children: (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(l10.button.text) }) }), l10.buttonSubText && (0, r.jsx)("div", { className: "text-[14px] leading-[20px]", dangerouslySetInnerHTML: (0, B.Y)(l10.buttonSubText) })] }), (null == l10 ? void 0 : l10.infoText) && (0, r.jsx)("div", { className: "mt-[20px] text-center text-[16px] leading-[24px] lg:text-left ".concat(u2 ? "text-white" : "text-blue-12"), dangerouslySetInnerHTML: (0, B.Y)(l10.infoText) }), (null == l10 ? void 0 : l10.statistics) && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("div", { className: "h-[44px] shrink-0" }), (0, r.jsx)(aA, { statisticsDirection: d2, statistics: l10.statistics })] })] })] });
  }, a_ = "flex flex-row justify-center lg:justify-between", aA = (e10) => {
    let { statistics: t10, statisticsDirection: n10 } = e10, a10 = "column" === n10 ? "".concat(a_, " ").concat("!gap-[6px] sm:!gap-[20px] [&>*]:flex-col [&>*]:border-l-0 [&>*]:pl-0 [&_span]:text-center lg:[&_span]:text-left") : "".concat(a_, " gap-0");
    return (0, r.jsx)("div", { className: a10, children: null == t10 ? void 0 : t10.map((e11, t11) => (0, r.jsxs)("div", { className: "flex flex-col gap-[10px] border-solid border-gray-6 text-center sm:flex-row sm:border-l sm:pl-[10px] sm:text-left sm:first:border-l-0 sm:first:pl-0", children: [e11.value && (0, r.jsx)("span", { className: "text-[20px] font-medium leading-[28px] sm:text-[24px] sm:leading-[32px]", dangerouslySetInnerHTML: (0, B.Y)(e11.value) }), e11.unit && (0, r.jsx)("span", { className: "text-[14px] font-medium text-gray-11", dangerouslySetInnerHTML: (0, B.Y)(e11.unit) })] }, t11)) });
  }, aE = (e10) => {
    let { subTextTop: t10 } = e10;
    return (0, r.jsx)("div", { className: "mb-[16px] hidden flex-col items-center gap-[6px] sm:flex lg:flex-row", children: t10.map((e11, t11) => {
      var n10;
      return (0, r.jsx)("div", { className: "flex items-center", children: (0, r.jsxs)("div", { className: "flex items-center text-[14px] font-medium", children: [(null == e11 ? void 0 : e11.leftImage) && (0, r.jsx)("div", { className: "mr-[6px] max-h-[34px]", children: (0, r.jsx)("img", { src: e11.leftImage, alt: e11.leftImageAlt || "icon" }) }), (null == e11 ? void 0 : e11.content) && (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(e11.content) }), (null == e11 || null == (n10 = e11.rightImage) ? void 0 : n10.length) ? (0, r.jsx)("div", { className: "ml-[2px] [&_img]:ml-[3px] [&_img]:max-w-[24px]", children: e11.rightImage.map((e12) => e12.href ? (0, r.jsx)("a", { href: e12.href, target: "_blank", rel: "noopener noreferrer", children: (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }) }, e12.id) : (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }, e12.id)) }) : null] }) }, t11);
    }) });
  };
  var aP = n(96610);
  let aR = (0, g.createContext)(null), aN = (0, g.createContext)(null), aM = (e10) => {
    let { value: t10, children: n10 } = e10;
    return (0, r.jsx)(aR.Provider, { value: t10, children: n10 });
  }, aL = (e10) => {
    let { value: t10, children: n10 } = e10;
    return (0, r.jsx)(aN.Provider, { value: t10, children: n10 });
  }, aF = () => {
    let e10 = (0, g.useContext)(aR);
    if (!e10) throw Error("usePromptEditorSettings must be used inside PromptEditorBlock");
    return e10;
  }, az = () => {
    let e10 = (0, g.useContext)(aN);
    if (!e10) throw Error("usePromptEditorState must be used inside PromptEditor");
    return e10;
  }, aO = (0, g.createContext)(null), aW = (e10) => {
    let { value: t10, children: n10 } = e10;
    return (0, r.jsx)(aO.Provider, { value: t10, children: n10 });
  }, aB = () => {
    let e10 = (0, g.useContext)(aO);
    if (!e10) throw Error("usePromptFlowActions must be used inside PromptFlowActionsProvider");
    return e10;
  }, aU = (e10) => {
    let { isFeatureButtonLoading: t10, isUploading: n10, isLoading: r10 } = e10, { featureButton: a10 } = ac(), i10 = ad((e11) => e11.flowMode), o10 = ad((e11) => e11.showPaywallOnSubmit), l10 = (0, g.useMemo)(() => a10.find((e11) => e11.key === i10), [a10, i10]), s2 = n10 && (null == l10 ? void 0 : l10.uploadLoadingText) || (null == l10 ? void 0 : l10.loadingText), c2 = (0, g.useMemo)(() => {
      let e11 = "plagiarism" === i10;
      return { isFullWidth: e11 || o10, isFullWidthWithImportButton: o10, stickToLeft: "ask" === i10 || "rewrite" === i10 || e11 };
    }, [i10, o10]);
    return { currentFeature: l10, shouldShowPaywall: o10, isFeatureLoading: t10 || n10 || r10, loadingText: s2 || "Loading...", wrapperConfig: c2 };
  }, aH = () => {
    let [e10, t10] = (0, g.useState)(false);
    return (0, g.useEffect)(() => {
      if ("function" != typeof window.matchMedia) return;
      let e11 = window.matchMedia("(max-width: 639px)"), n10 = () => t10(e11.matches);
      return n10(), e11.addEventListener("change", n10), () => e11.removeEventListener("change", n10);
    }, []), e10;
  }, aq = ["doc", "docx", "pdf"], aG = { SIZE: "Your document is larger than 25MB. Please upload a smaller file.", TYPE: "Paperpal can scan documents in .doc, .docx or .pdf file formats." }, aV = (e10) => {
    let { isMobileView: t10 } = e10, { isPrime: n10 } = ac(), [r10, a10] = (0, g.useState)(""), [i10, l10] = (0, g.useState)(), [s2, c2] = (0, g.useState)(), d2 = (0, g.useRef)(null), { trackCommonEvent: u2 } = (0, o._)(), p2 = (0, g.useCallback)((e11) => {
      let a11 = new URLSearchParams(window.location.search), i11 = r10.toLowerCase().endsWith(".docx");
      !t10 && (i11 && n10 || !i11) && a11.set("tab", "plagiarism-check"), a11.set("requestId", e11.requestId), a11.set("isFreeReport", String(e11.isFreeReport)), a11.set("healthCheckIntent", "plagiarism");
      let o10 = a11.toString(), l11 = "/drafts/".concat(e11.documentId).concat(o10 ? "?".concat(o10) : "");
      window.location.href = l11;
    }, [r10, n10, t10]), { mutateAsync: h2, reset: m2, isLoading: x2 } = (0, e_.b)({ onSuccessCallback: p2, documentId: void 0, source: e_.x.DASHBOARD }), f2 = (0, g.useCallback)((e11) => {
      let { msg: t11, success: n11, fileName: r11, fileType: a11, fileSize: i11 } = e11;
      u2({ type: n11 ? "file-upload" : "file-upload-failed", Success: n11, message: t11, feature: "PLAGIARISM-CHECK", fileName: null != r11 ? r11 : "", fileType: null != a11 ? a11 : "", fileSizeInBytes: null != i11 ? i11 : 0 });
    }, [u2]), b2 = (0, g.useCallback)((e11) => {
      var t11, n11;
      let r11 = null == (n11 = e11.split(".")) || null == (t11 = n11.pop()) ? void 0 : t11.toLowerCase();
      return !r11 || aq.includes(r11);
    }, []), v2 = (0, g.useCallback)((e11) => {
      let t11 = e11.size / 1048576, n11 = b2(e11.name);
      return t11 > 25 ? { isValid: false, error: aG.SIZE } : n11 ? { isValid: true, error: null } : { isValid: false, error: aG.TYPE };
    }, [b2]), w2 = (0, g.useCallback)(async (e11) => {
      l10(void 0), c2(void 0);
      let t11 = v2(e11);
      if (!t11.isValid) {
        m2(), l10(t11.error), c2(void 0), f2({ msg: t11.error, success: false, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
        return;
      }
      a10(e11.name);
      try {
        await h2(e11), f2({ msg: "File uploaded successfully", success: true, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
      } catch (t12) {
        if (t12 instanceof T.j$ && (0, S.KY)(t12.json)) {
          var n11, r11, i11;
          let a11 = null == (n11 = t12.json) ? void 0 : n11.errorCode, o10 = null == (i11 = t12.json) || null == (r11 = i11.errorDetails) ? void 0 : r11.errorMessage;
          l10(o10), c2(a11), f2({ msg: o10, success: false, fileName: null == e11 ? void 0 : e11.name, fileType: null == e11 ? void 0 : e11.type, fileSize: null == e11 ? void 0 : e11.size });
        }
      }
    }, [v2, m2, f2, h2]), y2 = (0, g.useCallback)(() => {
      var e11;
      l10(void 0), c2(void 0), m2(), null == (e11 = d2.current) || e11.click();
    }, [m2]), k2 = (0, g.useCallback)(() => {
      l10(void 0), c2(void 0);
    }, []);
    return { fileName: r10, customError: i10, isFreePlagiarismQuotaExceeded: s2 === S.T8.enum.FREE_PLAGIARISM_DOCUMENT_EXCEEDS_QUOTA || s2 === S.T8.enum.FREE_PLAGIARISM_REMAINING_QUOTA_INSUFFICIENT || s2 === S.T8.enum.FREE_PLAGIARISM_MONTHLY_QUOTA_LAPSED, fileInputRef: d2, isUploading: x2, handleFileSelected: w2, handlePlagiarismClick: y2, clearError: k2 };
  }, aK = () => [{ type: "draft_outline", label: "Create a detailed outline for a research article", prompt: "Create a detailed outline. For each section and subsection, say what to write and roughly how long. Then, add a reading list of 10 key papers with authors, year, title and DOI.\nArticle type: {Research article}\nTopic: {Impact of climate change on cost of living in urban areas}", highlightWords: [] }, { type: "draft_introduction", label: "Draft the introduction section on mRNA vaccines for treating cancer", prompt: "Write a sample 500-750 word Introduction section for my paper. Cover why the topic matters and what is already known, state the research gap explicitly, and end with the aim and research questions. Cite every factual claim.\nTopic: {Emergence of mRNA vaccines for treating cancer}", highlightWords: [] }, { type: "grant_proposal", label: "Draft a grant proposal for biodegradable seaweed-based packaging", prompt: "Draft a Grant Proposal concept covering Significance & Impact, Specific Aims (2\u20133 measurable), Approach & Timeline, and Expected Outcomes & Risk Mitigation. Support every claim with a real source and follow the funder's actual proposal format where one exists.\nTopic: {Biodegradable seaweed-based packaging to replace single-use plastic takeaway containers}\nFunding Agency/Program: {NIH}", highlightWords: [] }, { type: "case_report", label: "Write a case report on accidental caffeine poisoning", prompt: "Draft a 1,000-word case report following the CARE reporting guidelines and covering the patient's presentation, timeline, diagnostic and therapeutic course, and outcomes, followed by a discussion of its significance in the current literature. Support every clinical claim with a real source, and follow the target journal's specific author guidelines where available.\nCase/Condition: {Accidental caffeine poisoning from over-consuming workout pre-workout powder}\nTarget Journal: {NEJM}", highlightWords: [] }], aY = () => {
    let { authState: e10, isPrime: t10 } = ac(), { data: n10, isLoading: a10 } = (0, eR.Yq)({ authState: e10 }), i10 = !!t10 && !!(null == n10 ? void 0 : n10.proAnnualPackage), o10 = (0, g.useMemo)(() => {
      if (!n10) return null;
      let e11 = i10 ? n10.proAnnualPackage : n10.annualPackage, t11 = e11.effectivePricePerMonth, r10 = e11.discountedEffectivePricePerMonthDisplay;
      return { pricePerMonth: t11, discountedPrice: r10, hasDiscount: !!r10 };
    }, [n10, i10]);
    return { renderPriceDisplay: (0, g.useMemo)(() => o10 ? o10.hasDiscount ? (0, r.jsxs)(r.Fragment, { children: ["starting at just ", o10.discountedPrice, " ", (0, r.jsx)("s", { children: o10.pricePerMonth }), " /month"] }) : (0, r.jsxs)(r.Fragment, { children: [o10.pricePerMonth, "/month"] }) : null, [o10]), isLoading: a10, showProPricing: i10 };
  };
  var aJ = n(26250), aX = n(98594), a$ = n(64682), aQ = n(25758), aZ = n(38926);
  let a0 = { Books: "faBooks", Pen: "faPen", feather: "faFeather", feedChecks: "faBallotCheck", graduationCap: "faGraduationCap", leafHeart: "faLeaf", messageSmile: "faMessageSmile", paintbrushPencil: "faPaintbrushPencil", memoCheck: "faMemoCircleCheck", arrowDownLeft: "faArrowDownLeft", arrowTurnDownLeft: "faArrowTurnDownLeft", repeat: "faRepeat", scissors: "faScissors", sparkle: "faSparkle", arrowRight: "faArrowRight", arrowUpBracket: "faArrowUpFromBracket", check: "faCheck", circleCheck: "faCircleCheck", chevronDown: "faChevronDown", microphone: "faMicrophone", circleInfo: "faCircleInfo", search: "faMagnifyingGlass", x: "faXmark", paperclip: "faPaperclip", upload: "faUpload", sparkles: "faSparkles" }, a1 = { regular: { faBooks: a$.GLP, faPen: a$.hpd, faFeather: a$.xXs, faBallotCheck: a$.sqM, faGraduationCap: a$.eST, faLeaf: a$.YHM, faMessageSmile: a$.da3, faPaintbrushPencil: a$.ffg, faMemoCircleCheck: a$.Wns, faArrowDownLeft: a$.KGv, faArrowTurnDownLeft: a$.JHe, faRepeat: a$.VH5, faScissors: a$.XGd, faSparkle: a$._$C, faArrowRight: a$.dmS, faArrowUpFromBracket: a$.MNJ, faCheck: a$.e68, faCircleCheck: a$.QRE, faChevronDown: a$.Jt$, faMicrophone: a$.A54, faCircleInfo: a$.mEO, faMagnifyingGlass: a$.$UM, faXmark: a$.Jyw, faPaperclip: a$.WMI, faUpload: a$.JmV, faSparkles: a$.p7g }, solid: { faBooks: aQ.GLP, faPen: aQ.hpd, faFeather: aQ.xXs, faBallotCheck: aQ.sqM, faGraduationCap: aQ.eST, faLeaf: aQ.YHM, faMessageSmile: aQ.da3, faPaintbrushPencil: aQ.ffg, faMemoCircleCheck: aQ.Wns, faArrowDownLeft: aQ.KGv, faArrowTurnDownLeft: aQ.JHe, faRepeat: aQ.VH5, faScissors: aQ.XGd, faSparkle: aQ._$C, faArrowRight: aQ.dmS, faArrowUpFromBracket: aQ.MNJ, faCheck: aQ.e68, faCircleCheck: aQ.QRE, faChevronDown: aQ.Jt$, faMicrophone: aQ.A54, faCircleInfo: aQ.mEO, faMagnifyingGlass: aQ.$UM, faXmark: aQ.Jyw, faPaperclip: aQ.WMI, faUpload: aQ.JmV, faSparkles: aQ.p7g }, light: { faBooks: aX.GLP, faPen: aX.hpd, faFeather: aX.xXs, faBallotCheck: aX.sqM, faGraduationCap: aX.eST, faLeaf: aX.YHM, faMessageSmile: aX.da3, faPaintbrushPencil: aX.ffg, faMemoCircleCheck: aX.Wns, faArrowDownLeft: aX.KGv, faArrowTurnDownLeft: aX.JHe, faRepeat: aX.VH5, faScissors: aX.XGd, faSparkle: aX._$C, faArrowRight: aX.dmS, faArrowUpFromBracket: aX.MNJ, faCheck: aX.e68, faCircleCheck: aX.QRE, faChevronDown: aX.Jt$, faMicrophone: aX.A54, faCircleInfo: aX.mEO, faMagnifyingGlass: aX.$UM, faXmark: aX.Jyw, faPaperclip: aX.WMI, faUpload: aX.JmV, faSparkles: aX.p7g }, duotone: { faBooks: aJ.GLP, faPen: aJ.hpd, faFeather: aJ.xXs, faBallotCheck: aJ.sqM, faGraduationCap: aJ.eST, faLeaf: aJ.YHM, faMessageSmile: aJ.da3, faPaintbrushPencil: aJ.ffg, faMemoCircleCheck: aJ.Wns, faArrowDownLeft: aJ.KGv, faArrowTurnDownLeft: aJ.JHe, faRepeat: aJ.VH5, faScissors: aJ.XGd, faSparkle: aJ._$C, faArrowRight: aJ.dmS, faArrowUpFromBracket: aJ.MNJ, faCheck: aJ.e68, faCircleCheck: aJ.QRE, faChevronDown: aJ.Jt$, faMicrophone: aJ.A54, faCircleInfo: aJ.mEO, faMagnifyingGlass: aJ.$UM, faXmark: aJ.Jyw, faPaperclip: aJ.WMI, faUpload: aJ.JmV, faSparkles: aJ.p7g } }, a4 = (e10) => {
    let { name: t10, variant: n10 = "regular", width: a10, color: i10, className: o10 } = e10, l10 = a0[t10];
    if (!l10) return null;
    let s2 = a1[n10][l10];
    return s2 ? (0, r.jsx)(aZ.gc, { icon: s2, className: o10, style: { width: a10 ? "".concat(a10, "px") : void 0, color: i10 } }) : null;
  }, a2 = (e10) => "write" === e10 ? "ask" : e10, a5 = (e10, t10) => {
    var n10, r10, a10, i10, o10, l10, s2, c2, d2;
    switch (e10) {
      case "ai-illustrate":
        null == t10 || null == (n10 = t10.onAiIllustrateClick) || n10.call(t10);
        break;
      case "write":
        null == t10 || null == (r10 = t10.onWriteClick) || r10.call(t10);
        break;
      case "ask":
        null == t10 || null == (a10 = t10.onAskClick) || a10.call(t10);
        break;
      case "review":
        null == t10 || null == (i10 = t10.onReviewClick) || i10.call(t10);
        break;
      case "plagiarism":
        null == t10 || null == (o10 = t10.onPlagiarismClick) || o10.call(t10);
        break;
      case "rewrite":
        null == t10 || null == (l10 = t10.onRewriteClick) || l10.call(t10);
        break;
      case "chat-pdf":
        null == t10 || null == (s2 = t10.onChatPdfClick) || s2.call(t10);
        break;
      case "checks":
        null == t10 || null == (c2 = t10.onConsolidatedChecksClick) || c2.call(t10);
        break;
      case "more":
        null == t10 || null == (d2 = t10.onMoreClick) || d2.call(t10);
    }
  };
  n(30446);
  let a6 = { info: { bg: "bg-blue-2", border: "border-blue-6", title: "text-blue-9" }, success: { bg: "bg-green-2", border: "border-green-6", title: "text-green-9" }, danger: { bg: "bg-red-2", border: "border-red-6", title: "text-red-9" }, warning: { bg: "bg-yellow-2", border: "border-yellow-6", title: "text-yellow-9" } }, a3 = { default: "text-[16px] leading-6", tiny: "text-[12px] leading-4", small: "text-[14px] leading-6", medium: "text-[18px] leading-6", big: "text-[21px] leading-8" }, a8 = { default: "", blue: "text-blue-12", error: "text-red-11" }, a7 = { medium: "font-medium", semiBold: "font-semibold", bold: "font-bold" }, a9 = g.forwardRef((e10, t10) => {
    let { color: n10 = "default", weight: a10, size: i10 = "default", noWrap: o10 = false, className: l10, ...s2 } = e10, c2 = ["m-0 break-words font-sans text-gray-11", a3[i10], a8[n10], a10 ? a7[a10] : "", o10 ? "whitespace-nowrap overflow-hidden text-ellipsis break-all" : "", null != l10 ? l10 : ""].filter(Boolean).join(" ");
    return (0, r.jsx)("p", { ref: t10, className: c2, ...s2 });
  });
  a9.displayName = "P";
  let ie = (e10) => (0, r.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "18", height: "18", viewBox: "0 0 18 18", fill: "none", ...e10, children: [(0, r.jsx)("path", { d: "M14.6704 3.69658L5.7543 1.39618C4.90624 1.17738 4.04137 1.68749 3.82257 2.53555L1.52217 11.4517C1.30337 12.2997 1.81348 13.1646 2.66154 13.3834L11.5776 15.6838C12.4257 15.9026 13.2906 15.3925 13.5094 14.5444L15.8098 5.62831C16.0286 4.78025 15.5185 3.91538 14.6704 3.69658Z", fill: "url(#paint0_linear_800_7971)", fillOpacity: "0.4" }), (0, r.jsx)("path", { d: "M11.2826 2.35474H1.58584C0.710003 2.35474 0 3.06474 0 3.94057V13.6373C0 14.5131 0.710003 15.2231 1.58584 15.2231H11.2826C12.1584 15.2231 12.8684 14.5131 12.8684 13.6373V3.94057C12.8684 3.06474 12.1584 2.35474 11.2826 2.35474Z", fill: "url(#paint1_linear_800_7971)" }), (0, r.jsx)("path", { d: "M9.91831 7.44885L7.6849 7.13985L6.68654 5.21302C6.65926 5.16026 6.61438 5.11756 6.55896 5.09159C6.42 5.02629 6.2511 5.08073 6.18161 5.21302L5.1832 7.13985L2.94982 7.44885C2.88824 7.45722 2.83195 7.48485 2.78884 7.52676C2.73673 7.57774 2.70802 7.64633 2.70901 7.71746C2.71 7.78858 2.74061 7.85641 2.79412 7.90609L4.41003 9.40586L4.02824 11.5236C4.01932 11.5729 4.02503 11.6236 4.04477 11.6699C4.06455 11.7162 4.09754 11.7563 4.14004 11.7857C4.1825 11.8151 4.23281 11.8325 4.28518 11.8361C4.3376 11.8397 4.38997 11.8292 4.43639 11.8058L6.43407 10.806L8.43171 11.8058C8.48626 11.8335 8.54958 11.8427 8.61027 11.8326C8.76335 11.8075 8.86627 11.6693 8.83986 11.5236L8.45811 9.40586L10.074 7.90609C10.118 7.86506 10.147 7.81146 10.1558 7.75282C10.1796 7.60629 10.0723 7.47062 9.91831 7.44885Z", fill: "url(#paint2_linear_800_7971)" }), (0, r.jsxs)("defs", { children: [(0, r.jsxs)("linearGradient", { id: "paint0_linear_800_7971", x1: "14.934", y1: "5.1104", x2: "2.70327", y2: "13.3941", gradientUnits: "userSpaceOnUse", children: [(0, r.jsx)("stop", { offset: "0.0480121", stopColor: "#ECB441" }), (0, r.jsx)("stop", { offset: "1", stopColor: "#FFF1D6" })] }), (0, r.jsxs)("linearGradient", { id: "paint1_linear_800_7971", x1: "11.8525", y1: "3.7093", x2: "-5.07962", y2: "19.9641", gradientUnits: "userSpaceOnUse", children: [(0, r.jsx)("stop", { offset: "0.0480121", stopColor: "#ECB441" }), (0, r.jsx)("stop", { offset: "1", stopColor: "#FFF1D6" })] }), (0, r.jsxs)("linearGradient", { id: "paint2_linear_800_7971", x1: "2.70898", y1: "14.3766", x2: "15.4784", y2: "-1.85479", gradientUnits: "userSpaceOnUse", children: [(0, r.jsx)("stop", { stopColor: "#956A11" }), (0, r.jsx)("stop", { offset: "1", stopColor: "#CC9014", stopOpacity: "0.08" })] })] })] });
  var it = n(61622);
  let ir = (e10) => {
    let { onClick: t10, ...n10 } = e10;
    return (0, r.jsx)(aS, { ...n10, onClick: (e11) => {
      (0, it.ph)(), null == t10 || t10(e11);
    } });
  }, ia = "absolute left-0 top-0 z-[2] flex h-full w-[calc(100%_-_2px)] flex-1 items-center justify-center rounded-[16px] px-[20px] backdrop-blur-[4px]", ii = "flex-col gap-[8px]", io = (e10) => {
    var t10;
    let { showProPricing: n10, currentFeature: a10, renderPriceDisplay: i10, isFeatureLoading: o10, loadingText: l10 } = e10, { isPrime: s2 } = ac(), c2 = ad((e11) => e11.showPaywallOnSubmit);
    return (0, r.jsxs)(r.Fragment, { children: [c2 && s2 && n10 && (0, r.jsxs)("div", { className: "".concat(ia, " ").concat(ii), children: [(0, r.jsx)("p", { className: "m-0 break-words bg-gray-1 px-[16px] py-[4px] text-center font-sans text-[14px] font-medium leading-[24px] text-gray-12 rounded-[12px] flex items-center gap-[12px] [&_a:hover]:underline", children: (0, r.jsxs)("div", { children: ["Monthly limit reached.", (0, r.jsx)("br", {}), (0, r.jsx)("div", { className: "inline text-blue-11", children: "Get unlimited usage for your research and writing with Pro" }), " ", i10] }) }), (0, r.jsx)(ir, { size: "tiny", href: "/plans", trackingName: "dashboard-prompt-upgrade-to-pro", trackingProperties: { intent: "upgrade-to-pro", CTALabel: "Upgrade" }, "data-test-id": "upgrade-to-pro-button", leftIcon: (0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/pro_icon.webp", alt: "pro", width: 16, height: 16 }), children: "Upgrade" })] }), c2 && !(s2 && n10) && (null == a10 ? void 0 : a10.paywallMessage) && (0, r.jsxs)("div", { className: "".concat(ia, " ").concat(ii), children: [(0, r.jsx)("p", { className: "m-0 break-words bg-gray-1 px-[16px] py-[4px] text-center font-sans text-[14px] font-medium leading-[24px] text-gray-12 rounded-[12px] flex items-center gap-[12px] [&_a:hover]:underline", children: (0, r.jsxs)("div", { children: [a10.paywallMessage, (0, r.jsx)("br", {}), (0, r.jsx)("div", { className: "inline text-blue-11", children: null != (t10 = a10.paywallCustomText) ? t10 : "Get unlimited writing with Prime" }), " ", a10.paywallDescription && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("br", {}), a10.paywallDescription, " "] }), i10] }) }), (0, r.jsx)(ir, { size: "tiny", href: "/plans", trackingName: "dashboard-prompt-upgrade-prime", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-to-prime-button", leftIcon: (0, r.jsx)(ie, { stroke: "transparent", width: 16 }), children: "Upgrade" })] }), o10 && (0, r.jsx)("div", { className: ia, children: (0, r.jsxs)(a9, { size: "small", className: "flex gap-[12px] font-medium", children: [(0, r.jsx)(av, { color: "blue-9", size: 20 }), l10] }) })] });
  };
  var il = n(87226);
  let is = "editablePlaceholder", ic = "editable-placeholder", id = "a value";
  function iu(e10) {
    let t10 = [];
    return e10.state.doc.descendants((e11, n10) => e11.type.name !== is || (t10.push({ pos: n10, end: n10 + e11.nodeSize, contentStart: n10 + 1, contentEnd: n10 + e11.nodeSize - 1, node: e11 }), false)), t10;
  }
  function ip(e10) {
    return e10.textContent === e10.attrs.label;
  }
  function ih(e10, t10) {
    var n10;
    return null != (n10 = iu(e10).find((e11) => t10 >= e11.contentStart && t10 <= e11.contentEnd)) ? n10 : null;
  }
  function im(e10, t10) {
    let n10 = e10.state.doc.nodeAt(t10);
    if (!n10) return;
    let r10 = t10 + 1, a10 = t10 + n10.nodeSize - 1;
    e10.chain().focus().setTextSelection(ip(n10) ? { from: r10, to: r10 } : { from: r10, to: a10 }).run();
  }
  function ig(e10, t10) {
    let n10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, r10 = iu(e10), a10 = r10.findIndex((e11) => e11.pos === t10), i10 = -1 === a10 ? void 0 : r10[a10];
    if (!i10) return false;
    let o10 = r10[a10 + n10];
    return o10 ? (im(e10, o10.pos), true) : (1 === n10 && e10.chain().focus().setTextSelection(i10.end).run(), false);
  }
  function ix(e10, t10, n10) {
    var r10;
    let a10 = (r11) => e10.view.dispatch(e10.state.tr.setNodeAttribute(t10, n10, r11).setMeta("addToHistory", false));
    if ((null == (r10 = e10.state.doc.nodeAt(t10)) ? void 0 : r10.attrs[n10]) === true) {
      a10(false), requestAnimationFrame(() => a10(true));
      return;
    }
    a10(true);
  }
  function ib(e10) {
    var t10;
    return (null != (t10 = e10.content) ? t10 : []).map((e11) => {
      var t11;
      return "hardBreak" === e11.type ? "\n" : null != (t11 = e11.text) ? t11 : "";
    }).join("");
  }
  let iv = () => {
    let { t: e10 } = (0, nX.B)("edit-core");
    return (0, g.useMemo)(() => {
      let t10 = (0, z.O)(e10);
      return [{ showInMenu: true, showInToolBar: true, fileRequired: false, prompt: e10("brainstorm_ideas", "I need your assistance in brainstorming the topic of add topic. Give me brainstorming points from multiple different and discrete perspectives on the topic to form a holistic view. Help me deliberate on this topic in detail. Be descriptive in your response and use the most appropriate structure/format in generating your response."), highlightWords: [e10("brainstorm_ideas_highlight", "add topic")], type: z.ki.Enum.BRAINSTORM_IDEAS, label: t10[z.ki.Enum.BRAINSTORM_IDEAS] }, { showInMenu: true, showInToolBar: true, fileRequired: false, type: z.ki.Enum.WRITE_PARAGRAPH, prompt: e10("write_paragraph", "Write a paragraph on add topic."), highlightWords: [e10("write_paragraph_highlight", "add topic")], label: t10[z.ki.Enum.WRITE_PARAGRAPH] }, { showInMenu: true, showInToolBar: true, fileRequired: true, prompt: e10("extract_key_takeaways", "Extract key takeaways from the attached file "), highlightWords: [], type: z.ki.Enum.EXTRACT_KEY_TAKEAWAYS, label: t10[z.ki.Enum.EXTRACT_KEY_TAKEAWAYS] }, { showInMenu: true, showInToolBar: true, fileRequired: true, type: z.ki.Enum.DRAFT_OUTLINE, prompt: e10("draft_outline", "Read attached notes and help me draft my paper outline"), highlightWords: [], label: t10[z.ki.Enum.DRAFT_OUTLINE] }, { showInMenu: true, showInToolBar: true, fileRequired: true, type: z.ki.Enum.DRAFT_LITERATURE_REVIEW, prompt: e10("draft_literature_review", "Using the attached file as context, draft a sample Literature Review on the topic"), highlightWords: [], label: t10[z.ki.Enum.DRAFT_LITERATURE_REVIEW] }, { showInMenu: true, showInToolBar: true, fileRequired: true, type: z.ki.Enum.WRITE_CONCLUSION, prompt: e10("draft_conclusion", "Draft a conclusion section based on the attached notes"), highlightWords: [], label: t10[z.ki.Enum.WRITE_CONCLUSION] }, { showInMenu: true, showInToolBar: true, fileRequired: false, type: z.ki.Enum.WRITE_IDEA, prompt: e10("write_idea", "What more can I write on the topic of add topic."), highlightWords: [e10("write_idea_highlight", "add topic")], label: t10[z.ki.Enum.WRITE_IDEA] }, { showInMenu: true, showInToolBar: true, fileRequired: false, type: z.ki.Enum.THESIS_STATEMENT, prompt: e10("thesis_statement", "Provide 5 suggestions for a strong thesis statement on add topic."), highlightWords: [e10("thesis_statement_highlight", "add topic")], label: t10[z.ki.Enum.THESIS_STATEMENT] }, { showInMenu: true, showInToolBar: true, fileRequired: false, prompt: e10("generate_survey", "Help me draft a structured and hierarchical survey questionnaire on enter your survey topic with a suitable title"), highlightWords: [e10("generate_survey_highlight", "enter your survey topic")], type: z.ki.Enum.GENERATE_SURVEY, label: t10[z.ki.Enum.GENERATE_SURVEY] }, { showInMenu: true, showInToolBar: true, fileRequired: false, type: z.ki.Enum.WRITE_EMAIL, prompt: e10("write_email", "Write a leave application email to my professor"), highlightWords: [], label: t10[z.ki.Enum.WRITE_EMAIL] }];
    }, [e10]);
  }, iw = null;
  function iy(e10, t10, n10) {
    let r10 = iu(e10).filter((e11) => e11.pos < n10 && e11.end > t10);
    if (!r10.length) return false;
    let a10 = [], i10 = t10;
    for (let e11 of r10) {
      if (e11.pos > i10 && (a10.push({ from: i10, to: Math.min(e11.pos, n10) }), i10 = Math.min(e11.pos, n10)), t10 <= e11.contentStart && n10 >= e11.contentEnd) {
        a10.push({ from: e11.pos, to: e11.end }), i10 = e11.end;
        continue;
      }
      i10 = Math.max(i10, e11.contentStart);
      let r11 = Math.min(n10, e11.contentEnd);
      r11 > i10 && a10.push({ from: i10, to: r11 }), i10 = Math.max(i10, e11.end);
    }
    return n10 > i10 && a10.push({ from: i10, to: n10 }), e10.chain().command((e11) => {
      let { tr: t11 } = e11;
      for (let e12 = a10.length - 1; e12 >= 0; e12 -= 1) {
        let n11 = a10[e12];
        n11 && n11.to > n11.from && t11.delete(n11.from, n11.to);
      }
      return true;
    }).setTextSelection(t10).run(), true;
  }
  function ik(e10, t10, n10, r10, a10) {
    let i10 = (e11) => a10 ? Math.min(e11, r10) : Math.max(e11, r10);
    if (t10.metaKey || t10.ctrlKey) return r10;
    if (t10.altKey) {
      let t11 = e10.state.doc.textBetween(a10 ? n10 : r10, a10 ? r10 : n10), o11 = a10 ? /^\s*\S*/.exec(t11) : /\S*\s*$/.exec(t11), l10 = o11 ? o11[0].length : 0;
      return i10(a10 ? n10 + l10 : n10 - l10);
    }
    let o10 = (function(e11, t11, n11) {
      let r11 = e11.state.doc.resolve(t11), a11 = n11 ? r11.nodeAfter : r11.nodeBefore;
      return a11 ? a11.isText ? !(function(e12) {
        if (2 !== e12.length) return false;
        let t12 = e12.charCodeAt(0), n12 = e12.charCodeAt(1);
        return t12 >= 55296 && t12 <= 56319 && n12 >= 56320 && n12 <= 57343;
      })(n11 ? e11.state.doc.textBetween(t11, Math.min(t11 + 2, r11.end())) : e11.state.doc.textBetween(Math.max(t11 - 2, r11.start()), t11)) ? 1 : 2 : a11.nodeSize : 0;
    })(e10, n10, a10);
    return i10(a10 ? n10 + o10 : n10 - o10);
  }
  function ij(e10, t10, n10) {
    if (n10 === t10) return true;
    let r10 = Math.min(t10, n10), a10 = Math.max(t10, n10);
    return e10.chain().deleteRange({ from: r10, to: a10 }).setTextSelection(r10).run(), true;
  }
  function iC(e10, t10) {
    return e10.chain().deleteRange({ from: t10.pos, to: t10.end }).setTextSelection(t10.pos).run(), true;
  }
  function iI(e10, t10, n10, r10, a10) {
    return ip(n10.node) ? iC(e10, n10) : ij(e10, r10, ik(e10, t10, r10, a10 ? n10.contentEnd : n10.contentStart, a10));
  }
  let iS = null, iD = (e10) => iS === e10, iT = (e10, t10) => ({ handleTextInput: (n10, r10, a10, i10) => {
    var o10, l10;
    return (function e11(t11, n11, r11, a11) {
      let i11 = n11 === r11 ? iu(t11).find((e12) => e12.pos === n11 && ip(e12.node)) : void 0;
      if (i11) return e11(t11, i11.contentStart, i11.contentStart, a11);
      let o11 = ih(t11, n11);
      if (o11 && r11 <= o11.contentEnd) {
        let e12 = ip(o11.node) ? { from: o11.contentStart, to: o11.contentEnd } : { from: n11, to: r11 };
        return t11.chain().insertContentAt(e12, a11).run(), true;
      }
      if (n11 !== r11 && iy(t11, n11, r11)) {
        let n12 = t11.state.selection.from;
        return e11(t11, n12, n12, a11) || t11.chain().insertContentAt(n12, a11).run(), true;
      }
      return false;
    })(e10, r10, a10, i10) || null != (l10 = null == (o10 = t10.handleTextInput) ? void 0 : o10.call(t10, n10, r10, a10, i10)) && l10;
  }, handleKeyDown: (n10, r10) => {
    var a10, i10;
    return !(function(e11, t11) {
      if (null == iw ? void 0 : iw.handle(t11)) return true;
      let { selection: n11 } = e11.state, r11 = ih(e11, n11.from), a11 = r11 && n11.to <= r11.contentEnd ? r11 : null;
      return !!(function(e12, t12, n12) {
        if (!n12 || 1 !== t12.key.length || t12.ctrlKey || t12.metaKey || t12.altKey || t12.isComposing || !ip(n12.node)) return false;
        let { from: r12, to: a12 } = e12.state.selection;
        return (r12 !== n12.contentStart || a12 !== n12.contentEnd) && (e12.chain().insertContentAt({ from: n12.contentStart, to: n12.contentEnd }, t12.key).run(), true);
      })(e11, t11, a11) || ("Tab" === t11.key ? !!a11 && (ig(e11, a11.pos, t11.shiftKey ? -1 : 1), true) : "Enter" !== t11.key || t11.shiftKey ? "Backspace" === t11.key ? (function(e12, t12, n12) {
        let { selection: r12 } = e12.state;
        if (!r12.empty) return iy(e12, r12.from, r12.to);
        let a12 = r12.from;
        if (n12) return a12 > n12.contentStart ? iI(e12, t12, n12, a12, false) : ip(n12.node) ? iC(e12, n12) : (function(e13, t13, n13) {
          let r13 = e13.state.doc.resolve(n13.pos);
          if (!r13.nodeBefore) return e13.commands.setTextSelection(n13.pos), true;
          if (r13.nodeBefore.type.name === is) {
            let r14 = iu(e13).find((e14) => e14.end === n13.pos);
            return !!r14 && iI(e13, t13, r14, r14.contentEnd, false);
          }
          let a13 = ik(e13, t13, n13.pos, r13.start(), false);
          return ij(e13, n13.pos, a13);
        })(e12, t12, n12);
        let i11 = iu(e12).find((e13) => e13.end === a12);
        return !!i11 && iI(e12, t12, i11, i11.contentEnd, false);
      })(e11, t11, a11) : "Delete" === t11.key && (function(e12, t12, n12) {
        let { selection: r12 } = e12.state;
        if (!r12.empty) return iy(e12, r12.from, r12.to);
        let a12 = r12.from;
        if (n12) return a12 < n12.contentEnd ? iI(e12, t12, n12, a12, true) : ip(n12.node) ? iC(e12, n12) : (function(e13, t13, n13) {
          let r13 = e13.state.doc.resolve(n13.end);
          if (!r13.nodeAfter) return e13.commands.setTextSelection(n13.end), true;
          if (r13.nodeAfter.type.name === is) {
            let r14 = iu(e13).find((e14) => e14.pos === n13.end);
            return !!r14 && iI(e13, t13, r14, r14.contentStart, true);
          }
          let a13 = ik(e13, t13, n13.end, r13.end(), true);
          return ij(e13, n13.end, a13);
        })(e12, t12, n12);
        let i11 = iu(e12).find((e13) => e13.pos === a12);
        return !!i11 && iI(e12, t12, i11, i11.contentStart, true);
      })(e11, t11, a11) : !!a11 && ig(e11, a11.pos));
    })(e10, r10) ? null != (i10 = null == (a10 = t10.handleKeyDown) ? void 0 : a10.call(t10, n10, r10)) && i10 : (iS = r10, true);
  }, handlePaste: (n10, r10, a10) => {
    var i10, o10;
    return (function(e11, t11) {
      let { selection: n11 } = e11.state;
      n11.empty || iy(e11, n11.from, n11.to);
      let r11 = e11.state.selection, a11 = ih(e11, r11.from);
      if (!a11 || r11.to > a11.contentEnd || !t11) return false;
      let i11 = ip(a11.node) ? { from: a11.contentStart, to: a11.contentEnd } : { from: r11.from, to: r11.to };
      return e11.chain().insertContentAt(i11, (function(e12) {
        let t12 = [];
        return e12.split("\n").forEach((e13, n12) => {
          n12 > 0 && t12.push({ type: "hardBreak" }), e13 && t12.push({ type: "text", text: e13 });
        }), t12;
      })(t11)).run(), true;
    })(e10, a10.content.textBetween(0, a10.content.size, "\n")) || null != (o10 = null == (i10 = t10.handlePaste) ? void 0 : i10.call(t10, n10, r10, a10)) && o10;
  }, handleDOMEvents: { ...t10.handleDOMEvents, cut: (n10, r10) => {
    var a10, i10, o10;
    return (function(e11, t11) {
      let { selection: n11 } = e11.state;
      if (n11.empty || !t11.clipboardData) return false;
      let { from: r11, to: a11 } = n11;
      return !!iu(e11).some((e12) => e12.pos < a11 && e12.end > r11) && (t11.clipboardData.setData("text/plain", e11.state.doc.textBetween(r11, a11, "\n")), t11.preventDefault(), iy(e11, r11, a11), true);
    })(e10, r10) || null != (o10 = null == (i10 = t10.handleDOMEvents) || null == (a10 = i10.cut) ? void 0 : a10.call(i10, n10, r10)) && o10;
  } } }), i_ = (e10) => {
    (0, g.useEffect)(() => {
      if (!e10) return;
      let t10 = null, n10 = () => {
        if (!t10) try {
          let { view: n11 } = e10;
          t10 = { ...n11.props }, n11.setProps(iT(e10, t10));
        } catch (e11) {
          t10 = null;
        }
      };
      return n10(), e10.on("create", n10), () => {
        if (e10.off("create", n10), t10 && !e10.isDestroyed) try {
          e10.view.setProps({ handleTextInput: t10.handleTextInput, handleKeyDown: t10.handleKeyDown, handlePaste: t10.handlePaste, handleDOMEvents: t10.handleDOMEvents });
        } catch (e11) {
        }
      };
    }, [e10]);
  }, iA = (e10) => {
    let { editor: t10, onSubmit: n10, isLoading: r10, isFileAttached: a10 = false, currentFeature: i10, customError: o10, shouldShowPaywall: l10 = false } = e10, { isPrime: s2 = false } = ac(), c2 = ad((e11) => e11.setPromptWarning), d2 = iv(), { words: u2 } = (0, Y.D)(t10), { areFilesProcessing: p2 } = (0, U.v)(), [h2, m2] = (0, g.useState)(false), x2 = (0, g.useMemo)(() => {
      let e11 = null == i10 ? void 0 : i10.key;
      return "rewrite" === e11 || "write" === e11;
    }, [i10]), f2 = (0, g.useMemo)(() => {
      if (r10 || a10) return false;
      let e11 = null == t10 ? void 0 : t10.getText().trim();
      return d2.some((t11) => t11.prompt.trim() === e11 && t11.fileRequired);
    }, [t10, a10, r10, d2]), b2 = (0, g.useMemo)(() => s2 ? 500 : e0.f, [s2]), v2 = (0, g.useMemo)(() => (null == i10 ? void 0 : i10.key) === "rewrite" && 0 !== u2 && (u2 < 10 || u2 > b2), [i10, u2, b2]), w2 = (0, g.useMemo)(() => !!x2 && u2 > z.e1, [x2, u2]), y2 = !s2 && h2 && v2 && u2 > 0, k2 = (0, g.useMemo)(() => l10 ? "" : o10 || (h2 && v2 && u2 > 0 ? "Please ensure your text contains minimum 10 and maximum only ".concat(b2, " words.") : w2 && u2 > 0 ? "Please ensure your text is between 1-".concat(z.e1.toLocaleString(), " words") : f2 ? "Please attach a file" : ""), [f2, v2, w2, u2, o10, h2, b2, l10]), j2 = (0, g.useMemo)(() => r10 || f2 || 0 === u2 || w2 || !!p2, [r10, f2, u2, w2, p2]);
    (0, g.useEffect)(() => {
      c2(!!k2);
    }, [k2, c2]);
    let C2 = (0, g.useRef)(false), I2 = (0, g.useCallback)(() => {
      if (!t10) return null;
      if (!(function(e12) {
        let t11 = false;
        return (function e13(t12, n11) {
          var r11;
          n11(t12), (null != (r11 = t12.content) ? r11 : []).forEach((t13) => e13(t13, n11));
        })(e12.getJSON(), (e13) => {
          e13.type === is && (t11 = true);
        }), t11;
      })(t10)) return C2.current = false, t10.getText().trim();
      let e11 = (function(e12) {
        var t11;
        let n11 = iu(e12).find((e13) => true === e13.node.attrs.askIfEmpty && (ip(e13.node) || !e13.node.textContent.trim()));
        return n11 ? { pos: n11.pos, label: null != (t11 = n11.node.attrs.label) ? t11 : "" } : null;
      })(t10);
      return e11 && !C2.current ? (C2.current = true, ix(t10, e11.pos, "nudge"), null) : (C2.current = false, (function(e12) {
        var t11;
        return (function(e13) {
          if (!e13.includes("\0")) return e13;
          let t12 = [];
          for (let n11 of e13.split("\n")) {
            if (!n11.includes("\0")) {
              t12.push(n11);
              continue;
            }
            let e14 = n11.split("\0").join("").replace(/[ \t]+$/, "");
            e14.trim() && t12.push(e14);
          }
          return t12.join("\n");
        })((null != (t11 = e12.getJSON().content) ? t11 : []).map((e13) => (function e14(t12) {
          var n11, r11, a11, i11, o11, l11;
          if ("text" === t12.type) return null != (n11 = t12.text) ? n11 : "";
          if ("hardBreak" === t12.type) return "\n";
          if (t12.type === is) {
            let e15 = null != (a11 = null == (r11 = t12.attrs) ? void 0 : r11.fallback) ? a11 : "";
            return ib(o11 = t12) === (null == (l11 = o11.attrs) ? void 0 : l11.label) ? e15 || "\0" : ib(t12).trim() || e15 || "\0";
          }
          return (null != (i11 = t12.content) ? i11 : []).map((t13) => e14(t13)).join("");
        })(e13)).join("\n")).trim();
      })(t10));
    }, [t10]), S2 = (0, g.useCallback)(() => {
      if (t10) {
        if (l10) {
          let e11 = I2();
          e11 && n10(e11);
          return;
        }
        if (v2) return void m2(true);
        if (!j2) {
          let e11 = I2();
          if (null === e11) return;
          e11 && n10(e11), requestAnimationFrame(() => {
            t10.commands.clearContent(false);
          });
        }
      }
    }, [t10, I2, j2, v2, n10, l10]);
    return { error: k2, isSubmitButtonDisabled: j2, onSubmitButtonPress: S2, handleKeyDown: (e11) => {
      e11.stopPropagation(), "Enter" === e11.key && !e11.shiftKey && (null == t10 ? void 0 : t10.getText().trim()) && (iD(e11.nativeEvent) || (e11.preventDefault(), S2()));
    }, isRewriteWordCountInvalid: v2, showWordLimitTooltip: y2 };
  }, iE = () => {
    let e10 = ah();
    return { showToast: (0, g.useCallback)((t10) => e10.getState().showToast(t10), [e10]), closeToast: (0, g.useCallback)(() => e10.getState().closeToast(), [e10]) };
  };
  n(37327);
  let iP = (e10) => "ask" === e10 ? "dashboard_research" : "review" === e10 ? "dashboard_review" : "dashboard";
  var iR = n(68102), iN = n(79002), iM = n(14594);
  let iL = { inside: false, allSelected: false };
  function iF(e10) {
    let { node: t10, extension: n10, editor: a10, getPos: i10 } = e10, o10 = t10.attrs.label, l10 = true === t10.attrs.autocomplete, s2 = true === t10.attrs.askIfEmpty, c2 = (function(e11) {
      let t11 = e11.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      return t11 ? "".concat(ic, "-").concat(t11) : ic;
    })(o10), d2 = n10.options, u2 = t10.textContent, p2 = 0 === u2.length, h2 = ip(t10), [m2, x2] = (0, g.useState)(iL), [f2, b2] = (0, g.useState)(false), [v2, w2] = (0, g.useState)(-1), [y2, k2] = (0, g.useState)(false), j2 = (0, g.useRef)(i10);
    j2.current = i10;
    let C2 = (0, g.useRef)(null), I2 = (0, g.useRef)({ getBoundingClientRect: () => {
      var e11, t11;
      return null != (t11 = null == (e11 = C2.current) ? void 0 : e11.getBoundingClientRect()) ? t11 : new DOMRect();
    } }), S2 = () => {
      let e11 = j2.current, t11 = "function" == typeof e11 ? e11() : null;
      return "number" == typeof t11 ? t11 : null;
    };
    (0, g.useEffect)(() => {
      let e11 = () => {
        let e12 = S2(), t11 = null === e12 ? null : a10.state.doc.nodeAt(e12);
        if (null === e12 || !t11 || t11.type.name !== is || !a10.isFocused) return void x2((e13) => e13.inside ? iL : e13);
        let n11 = e12 + 1, r10 = e12 + t11.nodeSize - 1, { from: i11, to: o11 } = a10.state.selection, l11 = i11 >= n11 && o11 <= r10, s3 = l11 && i11 === n11 && o11 === r10 && o11 > i11;
        x2((e13) => e13.inside === l11 && e13.allSelected === s3 ? e13 : { inside: l11, allSelected: s3 });
      };
      return e11(), a10.on("transaction", e11), a10.on("focus", e11), a10.on("blur", e11), () => {
        a10.off("transaction", e11), a10.off("focus", e11), a10.off("blur", e11);
      };
    }, [a10]), (0, g.useEffect)(() => {
      if (true !== t10.attrs.nudge) return;
      k2(true);
      let e11 = window.setTimeout(() => k2(false), 3200);
      return () => window.clearTimeout(e11);
    }, [t10.attrs.nudge]), (0, g.useEffect)(() => {
      h2 || k2(false);
    }, [h2]), (0, g.useEffect)(() => {
      m2.inside || (b2(false), w2(-1));
    }, [m2.inside]);
    let D2 = (0, g.useRef)(u2);
    (0, g.useEffect)(() => {
      let e11 = D2.current !== u2;
      D2.current = u2, e11 && l10 && m2.inside && (b2(true), w2(-1));
    }, [u2, l10, m2.inside]), (0, g.useEffect)(() => {
      if (true !== t10.attrs.autofocus) return;
      l10 && b2(true);
      let e11 = S2();
      null !== e11 && a10.view.dispatch(a10.state.tr.setNodeAttribute(e11, "autofocus", false).setMeta("addToHistory", false));
    }, [t10.attrs.autofocus, l10, a10]);
    let T2 = h2 ? "" : u2, _2 = m2.allSelected ? "" : T2, { selectedList: A2, recentList: E2, mainList: P2, showCustomOption: R2, customValue: N2 } = (0, g.useMemo)(() => {
      var e11;
      if (!l10) return { selectedList: [], recentList: [], mainList: [], showCustomOption: false, customValue: "" };
      let t11 = _2.trim(), n11 = d2.getRecentSuggestions(), r10 = d2.getSupportedSuggestions(), a11 = t11.toLowerCase();
      if (t11) return { selectedList: [], recentList: [], mainList: r10.filter((e12) => e12.toLowerCase().includes(a11)), showCustomOption: !r10.some((e12) => e12.toLowerCase() === a11), customValue: t11 };
      let i11 = T2.trim(), o11 = (e12) => !!i11 && e12.toLowerCase() === i11.toLowerCase(), s3 = new Set(n11);
      return { selectedList: i11 ? [null != (e11 = r10.find(o11)) ? e11 : i11] : [], recentList: n11.filter((e12) => !o11(e12)), mainList: r10.filter((e12) => !s3.has(e12) && !o11(e12)), showCustomOption: false, customValue: "" };
    }, [_2, T2, d2, l10]), M2 = (0, g.useMemo)(() => {
      let e11 = [...A2, ...E2, ...P2];
      return R2 && e11.push(N2), e11;
    }, [A2, E2, P2, R2, N2]), L2 = A2.length, F2 = L2 + E2.length, z2 = F2 + P2.length, O2 = (e11) => {
      let t11 = S2(), n11 = null === t11 ? null : a10.state.doc.nodeAt(t11);
      if (null === t11 || !n11) return;
      let r10 = t11 + 1, i11 = t11 + n11.nodeSize - 1, o11 = a10.state.tr;
      e11 ? o11.replaceWith(r10, i11, a10.schema.text(e11)) : o11.delete(r10, i11), a10.view.dispatch(o11), b2(false), w2(-1), l10 && e11 && d2.onValueUsed(e11), ig(a10, t11);
    }, W2 = (0, g.useRef)(() => false);
    W2.current = (e11) => {
      if ("ArrowDown" === e11.key) return !!M2.length && (w2((e12) => (e12 + 1) % M2.length), true);
      if ("ArrowUp" === e11.key) return !!M2.length && (w2((e12) => e12 <= 0 ? M2.length - 1 : e12 - 1), true);
      if ("Escape" === e11.key) return b2(false), w2(-1), true;
      if ("Enter" === e11.key || "Tab" === e11.key) {
        let e12 = M2[v2];
        if (e12) return O2(e12), true;
        b2(false);
      }
      return false;
    }, (0, g.useEffect)(() => {
      if (f2) {
        let e11 = { handle: (e12) => W2.current(e12) };
        return iw = e11, () => {
          iw === e11 && (iw = null);
        };
      }
    }, [f2]);
    let B2 = h2 || p2, U2 = B2 ? m2.inside ? "hintEditing" : "hint" : m2.inside ? "answerEditing" : "answer", H2 = m2.inside ? "editing" : B2 ? "placeholder" : "committed", q2 = (0, r.jsxs)(iN.VR, { as: "span", ref: C2, onClick: () => {
      l10 && b2(true);
      let e11 = S2();
      null !== e11 && (h2 || l10) && im(a10, e11);
    }, children: [(0, r.jsx)(iN.$p, { as: "span", className: iO({ look: U2, nudging: y2 || void 0 }).toString(), "data-testid": c2, "data-label": o10, "data-state": H2, "data-unfilled": h2 ? "true" : void 0, "aria-label": o10 }), l10 && (0, r.jsxs)(iM.A.Root, { open: f2, modal: false, onOpenChange: (e11) => {
      e11 || b2(false);
    }, children: [(0, r.jsx)(iM.A.VirtualAnchor, { virtualRef: I2 }), (0, r.jsx)(iM.A.Popup, { side: "bottom", align: "start", hideArrow: true, sideOffset: 6, avoidCollisions: true, collisionPadding: 8, onOpenAutoFocus: (e11) => e11.preventDefault(), onCloseAutoFocus: (e11) => e11.preventDefault(), css: { padding: 0, overflow: "hidden" }, children: (0, r.jsx)(iW, { onClick: (e11) => e11.stopPropagation(), children: (0, r.jsxs)(iB, { children: [A2.length > 0 && (0, r.jsxs)(iU, { children: [(0, r.jsx)(iH, { children: "Selected" }), A2.map((e11, t11) => (0, r.jsx)(iq, { type: "button", "data-selected": true, "data-highlighted": v2 === t11 || void 0, onMouseDown: (e12) => e12.preventDefault(), onClick: () => O2(e11), children: e11 }, "selected-".concat(e11)))] }), E2.length > 0 && (0, r.jsxs)(iU, { children: [(0, r.jsx)(iH, { children: "Recently used" }), E2.map((e11, t11) => (0, r.jsx)(iq, { type: "button", "data-highlighted": v2 === L2 + t11 || void 0, onMouseDown: (e12) => e12.preventDefault(), onClick: () => O2(e11), children: e11 }, "recent-".concat(e11)))] }), (0, r.jsxs)(iU, { children: [F2 > 0 && P2.length > 0 && (0, r.jsx)(iH, { children: "All languages" }), P2.map((e11, t11) => (0, r.jsx)(iq, { type: "button", "data-highlighted": v2 === F2 + t11 || void 0, onMouseDown: (e12) => e12.preventDefault(), onClick: () => O2(e11), children: e11 }, e11)), R2 && (0, r.jsxs)(iq, { type: "button", "data-highlighted": v2 === z2 || void 0, onMouseDown: (e11) => e11.preventDefault(), onClick: () => O2(N2), children: ["Use \u201C", N2, "\u201D"] }), 0 === P2.length && !R2 && (0, r.jsx)(iG, { children: "No matching languages" })] })] }) }) })] })] });
    return s2 ? (0, r.jsx)(tn.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(tn.sb, { open: h2 && y2, onOpenChange: (e11) => k2(h2 && e11), children: [(0, r.jsx)(tn.k$, { asChild: true, children: q2 }), (0, r.jsx)(tn.KL, { children: (0, r.jsxs)(tn.ZI, { side: "top", sideOffset: 6, children: [(0, r.jsx)("span", { children: "Please provide your input" }), (0, r.jsx)(tn.PR, {})] }) })] }) }) : q2;
  }
  let iz = (0, q.i7)({ "0%, 100%": { transform: "translateX(0)" }, "20%, 60%": { transform: "translateX(-3px)" }, "40%, 80%": { transform: "translateX(3px)" } }), iO = (0, q.AH)({ display: "inline", fontSize: "inherit", fontFamily: "inherit", fontWeight: 500, lineHeight: "inherit", padding: "0 ".concat((0, $.D)(2)), margin: "0 ".concat((0, $.D)(1)), borderRadius: (0, $.D)(3), verticalAlign: "baseline", outline: "none", cursor: "pointer", transition: "background 0.1s, border-color 0.1s", variants: { look: { hint: { color: q.w4.colors.blue9, fontStyle: "italic", borderBottom: "1px dashed ".concat(q.w4.colors.blue8), "&:hover": { color: q.w4.colors.blue10 } }, hintEditing: { color: q.w4.colors.gray9, fontStyle: "italic", background: q.w4.colors.blue3, borderBottom: "1px solid ".concat(q.w4.colors.blue9), caretColor: q.w4.colors.blue11, cursor: "text" }, answer: { color: q.w4.colors.blue11, background: q.w4.colors.blue3, borderBottom: "1px solid ".concat(q.w4.colors.blue8), "&:hover": { background: q.w4.colors.blue4 } }, answerEditing: { color: q.w4.colors.gray12, background: q.w4.colors.blue3, borderBottom: "1px solid ".concat(q.w4.colors.blue9), caretColor: q.w4.colors.blue11, cursor: "text" } }, nudging: { true: { animation: "".concat(iz, " 0.4s ease-in-out"), color: q.w4.colors.red9, borderBottomColor: q.w4.colors.red8 } } }, defaultVariants: { look: "hint" } }), iW = (0, q.I4)("div", { display: "flex", flexDirection: "column", width: (0, $.D)(245), maxWidth: "var(--radix-popover-content-available-width, 245px)", background: q.w4.colors.gray1 }), iB = (0, q.I4)("div", { display: "flex", flexDirection: "column", maxHeight: (0, $.D)(245), overflowY: "auto", padding: (0, $.D)(4), scrollbarWidth: "thin", scrollbarColor: "".concat(q.w4.colors.gray6, " transparent"), "&::-webkit-scrollbar": { width: "4px" }, "&::-webkit-scrollbar-thumb": { background: q.w4.colors.gray6, borderRadius: "4px" } }), iU = (0, q.I4)("div", { display: "flex", flexDirection: "column" }), iH = (0, q.I4)("p", { margin: 0, padding: "".concat((0, $.D)(6), " ").concat((0, $.D)(8), " ").concat((0, $.D)(2)), fontSize: (0, $.D)(11), fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em", color: q.w4.colors.gray9 }), iq = (0, q.I4)("button", { display: "flex", alignItems: "center", width: "100%", textAlign: "left", padding: "".concat((0, $.D)(7), " ").concat((0, $.D)(8)), borderRadius: (0, $.D)(6), fontSize: (0, $.D)(13), color: q.w4.colors.gray12, background: "transparent", border: "none", cursor: "pointer", outline: "none", "&:hover": { background: q.w4.colors.gray3 }, '&[data-highlighted="true"]': { background: q.w4.colors.gray3 }, '&[data-selected="true"]': { background: q.w4.colors.blue3, color: q.w4.colors.blue11, fontWeight: 500 } }), iG = (0, q.I4)("p", { margin: 0, padding: "".concat((0, $.D)(10), " ").concat((0, $.D)(8)), fontSize: (0, $.D)(13), color: q.w4.colors.gray9 }), iV = iR.bP.create({ name: is, group: "inline", inline: true, content: "(text|hardBreak)*", marks: "", selectable: false, addOptions: () => ({ getRecentSuggestions: () => [], getSupportedSuggestions: () => [], onValueUsed: () => void 0 }), addAttributes: () => ({ label: { default: id, parseHTML: (e10) => e10.getAttribute("data-label") || id, renderHTML: (e10) => ({ "data-label": e10.label }) }, autocomplete: { default: false, parseHTML: (e10) => "true" === e10.getAttribute("data-autocomplete"), renderHTML: (e10) => e10.autocomplete ? { "data-autocomplete": "true" } : {} }, fallback: { default: null, parseHTML: (e10) => e10.getAttribute("data-fallback") || null, renderHTML: (e10) => e10.fallback ? { "data-fallback": e10.fallback } : {} }, askIfEmpty: { default: false, parseHTML: (e10) => "true" === e10.getAttribute("data-ask-if-empty"), renderHTML: (e10) => e10.askIfEmpty ? { "data-ask-if-empty": "true" } : {} }, autofocus: { default: false, parseHTML: () => false, renderHTML: () => ({}) }, nudge: { default: false, parseHTML: () => false, renderHTML: () => ({}) } }), parseHTML: () => [{ tag: 'span[data-type="editable-placeholder"]' }], renderHTML(e10) {
    let { HTMLAttributes: t10 } = e10;
    return ["span", (0, iR.KV)({ "data-type": "editable-placeholder" }, t10), 0];
  }, renderText(e10) {
    let { node: t10 } = e10;
    return t10.textContent || t10.attrs.label;
  }, onUpdate() {
    !(function(e10) {
      let t10 = iu(e10).filter((e11) => 0 === e11.node.content.size);
      if (!t10.length) return;
      let n10 = e10.state.selection.from, r10 = t10.find((e11) => n10 >= e11.contentStart && n10 <= e11.contentEnd), a10 = e10.state.tr, i10 = null;
      t10.forEach((t11) => {
        let n11 = t11.node.attrs.label;
        if (!n11) return;
        let o10 = a10.mapping.map(t11.contentStart);
        t11 === r10 && (i10 = o10), a10.insert(o10, e10.schema.text(n11));
      }), a10.docChanged && (e10.view.dispatch(a10), null !== i10 && e10.commands.setTextSelection(i10));
    })(this.editor);
  }, addNodeView: () => (0, iN.gu)(iF) }), iK = (e10, t10, n10) => {
    let r10;
    if (!t10 || n10) return false;
    try {
      r10 = t10.view.dom;
    } catch (e11) {
      return false;
    }
    return !(e10.target instanceof Node && r10.contains(e10.target)) && (e10.preventDefault(), t10.commands.focus("end"), true);
  }, iY = (e10, t10) => {
    let { maxFileSize: n10, pageLimit: r10 } = null != t10 ? t10 : {}, a10 = n10 ? n10 / 1048576 : 100, i10 = null != r10 ? r10 : 500;
    return e10 ? e10.replace("{{maxFileSize}}", String(a10)).replace("{{pageLimit}}", String(i10)) : "Max. ".concat(a10, " MB, ").concat(i10, " pages");
  }, iJ = (0, e4.j)((0, g.forwardRef)((e10, t10) => (0, r.jsx)("a", { ref: t10, ...e10 }))), iX = (e10) => {
    let { features: t10 } = e10;
    return (null == t10 ? void 0 : t10.length) ? (0, r.jsx)("div", { className: "w-full px-[16px] pb-[9px] pt-0", children: (0, r.jsx)("div", { className: "grid h-full w-full grid-cols-[1fr] gap-[10px] bg-gray-1 sm:grid-cols-[repeat(2,1fr)] sm:gap-[15px]", children: t10.map((e11) => (0, r.jsxs)(iJ, { href: e11.href, trackingProperties: { sectionName: "".concat(e11.trackingSectionName), CTALabel: "".concat(e11.title) }, className: "flex flex-row items-start gap-[6px] rounded-[16px] bg-gray-2 p-[10px] no-underline hover:bg-gray-3 sm:flex-col sm:p-[14px]", children: [(0, r.jsx)(e5(), { src: e11.icon, alt: e11.iconAlt, width: 54, height: 54 }), (0, r.jsxs)("div", { className: "flex flex-col gap-0 sm:gap-[6px]", children: [(0, r.jsx)("div", { className: "text-[14px] font-medium leading-[26px] text-gray-12", children: e11.title }), (0, r.jsx)(a9, { size: "tiny", children: e11.description })] })] }, e11.href)) }) }) : null;
  };
  var i$ = n(69794);
  let iQ = (e10) => {
    let { height: t10, width: n10, backgroundColor: a10 } = e10;
    return (0, r.jsx)("div", { className: "shrink-0", style: { height: "".concat(t10 / 16, "rem"), width: n10 ? "".concat(n10 / 16, "rem") : "unset", backgroundColor: a10 } });
  }, iZ = "absolute inset-0 z-[2] flex flex-col justify-center rounded-[16px] bg-blue-4 p-[15px] text-center text-blue-12", i0 = (e10) => {
    let { onDrop: t10, accept: n10, dropFileInfo: a10, dropFileSubText: i10 } = e10, [o10, l10] = (0, g.useState)(false), [s2, c2] = (0, g.useState)(0), d2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), c2(s2 + 1);
    }, [s2]), u2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), l10(true);
    }, []), p2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), c2(s2 - 1), 1 === s2 && l10(false);
    }, [s2]), h2 = (0, g.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), l10(false), c2(0), t10(e11);
    }, [t10]), m2 = null == n10 ? void 0 : n10.split(",").map((e11) => e11.trim()), x2 = (null == m2 ? void 0 : m2.length) === 1 ? m2[0] : "".concat(null == m2 ? void 0 : m2.slice(0, -1).join(", "), " and ").concat(null == m2 ? void 0 : m2.at(-1));
    return (0, r.jsxs)("div", { className: o10 ? "".concat(iZ, " ").concat("bg-[#CEDEFE]") : iZ, onDragEnter: (e11) => d2(e11), onDragOver: (e11) => u2(e11), onDragLeave: (e11) => p2(e11), onDrop: h2, children: [(0, r.jsx)("h2", { className: "m-0", children: a10 || "Drop your file here to upload" }), (0, r.jsx)(iQ, { height: 10 }), (0, r.jsx)(a9, { children: i10 || "File formats supported: ".concat(x2) })] });
  };
  var i1 = n(51049);
  let i4 = (0, e4.j)(i1.bL), i2 = (0, g.forwardRef)((e10, t10) => {
    let { error: n10 = false, variant: a10 = "default", size: i10 = "default", className: o10, ...l10 } = e10;
    return (0, r.jsx)(i4, { ref: t10, trackingProperties: { typeofCTA: "checkbox" }, ...l10, className: "".concat("flex shrink-0 items-center justify-center rounded-[3px] text-gray-1 border-0 outline-none focus:outline-none focus-visible:outline-none data-[state=unchecked]:bg-gray-1 data-[state=unchecked]:border data-[state=unchecked]:border-solid data-[state=unchecked]:border-gray-8 data-[state=unchecked]:active:bg-gray-3 data-[state=checked]:bg-blue-9 data-[state=checked]:border-0 data-[state=checked]:active:bg-blue-10 data-[state=checked]:data-[disabled]:opacity-50 data-[state=checked]:data-[disabled]:pointer-events-none", " ").concat(n10 ? "data-[state=unchecked]:bg-[#FFF7F9]" : "", " ").concat("yellow" === a10 ? "data-[state=checked]:bg-yellow-8 data-[state=checked]:active:bg-yellow-9" : "", " ").concat("small" === i10 ? "data-[state=unchecked]:w-[16px] data-[state=unchecked]:h-[16px] data-[state=checked]:w-[18px] data-[state=checked]:h-[18px]" : "data-[state=unchecked]:w-[22px] data-[state=unchecked]:h-[22px] data-[state=checked]:w-[24px] data-[state=checked]:h-[24px]", " ").concat(null != o10 ? o10 : ""), children: (0, r.jsx)(i1.C1, { className: "flex items-center justify-center", children: (0, r.jsx)(a4, { name: "check", variant: "regular", className: "!w-[14px] !h-[10px] min-w-[14px] shrink-0" }) }) });
  });
  i2.displayName = "Checkbox";
  var i5 = n(95982), i6 = n(1961);
  let i3 = (0, g.forwardRef)((e10, t10) => {
    let { accept: n10, multiple: a10, maxFiles: i10, inputRef: o10 } = e10, l10 = (0, g.useMemo)(() => void 0 !== a10 ? a10 : (null != i10 ? i10 : 1) > 1, [a10, i10]), { getRootProps: s2, getInputProps: c2 } = (0, i5.V)({ noClick: true }), { getButtonProps: d2, getInputProps: u2 } = (0, i6.W)({ multiple: l10, accept: n10 });
    return (0, r.jsxs)("div", { className: "s3-input-container", children: [(0, r.jsx)("input", { ...c2(), style: { display: "none" } }), (0, r.jsxs)("div", { style: { height: "inherit" }, ...s2(), children: [(0, r.jsx)("input", { ...u2(), ref: o10, style: { opacity: 0 }, className: "w-full" }), (0, r.jsx)("button", { ...d2(), ref: t10, children: "Upload" })] })] });
  });
  i3.displayName = "S3UploadButton";
  var i8 = n(68166), i7 = n(42775);
  let i9 = g.createContext({ open: false, setOpen: () => void 0, supportMobileTap: true });
  function oe() {
    try {
      return matchMedia("(hover: hover)").matches;
    } catch (e10) {
      return window.innerWidth >= 768;
    }
  }
  let ot = i8.Kq, on = (e10) => {
    var t10;
    let { children: n10, supportMobileTap: a10 = true, ...i10 } = e10, [o10, l10] = g.useState(null != (t10 = i10.defaultOpen) && t10);
    return oe() || !a10 ? (0, r.jsx)(i8.bL, { ...i10, children: (0, r.jsx)(i9.Provider, { value: { open: o10, setOpen: l10, supportMobileTap: a10 }, children: n10 }) }) : (0, r.jsx)(i8.bL, { ...i10, delayDuration: 0, onOpenChange: l10, open: o10, children: (0, r.jsx)(i9.Provider, { value: { open: o10, setOpen: l10, supportMobileTap: a10 }, children: n10 }) });
  }, or = g.forwardRef((e10, t10) => {
    let { children: n10, ...a10 } = e10, i10 = oe(), { open: o10, setOpen: l10, supportMobileTap: s2 } = g.useContext(i9);
    return i10 || !s2 ? (0, r.jsx)(i8.l9, { ref: t10, ...a10, children: n10 }) : (0, r.jsx)(i8.l9, { ref: t10, ...a10, onClick: (e11) => {
      if (e11.currentTarget.hasAttribute("href") || e11.currentTarget.querySelector("a[href]")) {
        a10.onClick && a10.onClick(e11);
        return;
      }
      e11.preventDefault(), o10 ? l10(false) : a10.onClick || l10(true);
    }, onFocus: (e11) => {
      e11.preventDefault(), setTimeout(() => l10(true), 0);
    }, onBlur: (e11) => {
      e11.preventDefault(), l10(false);
    }, children: n10 });
  });
  or.displayName = "TooltipTrigger";
  let oa = (e10) => {
    let { size: t10, customStyled: n10, theme: r10 } = e10;
    return n10 ? "relative z-[2147483647] rounded-[10px] border-none bg-gray-11 text-gray-1 text-[14px] leading-[20px] font-medium p-[8px] max-w-[300px] break-words" : "gray-card" === r10 ? "relative z-[2147483647] rounded-[10px] bg-gray-1 text-blue-12 text-[14px] leading-[17px] font-normal p-[10px] w-full max-w-[320px] [filter:drop-shadow(rgba(0,0,0,0.2)_0px_4px_24px)]" : "big" === t10 ? "relative z-[2147483647] rounded-[4px] bg-blue-12 text-gray-1 p-[8px] text-[16px] leading-[16px] font-medium" : "relative z-[2147483647] rounded-[4px] bg-blue-12 text-gray-1 p-[4px] text-[14px] leading-[16px]";
  }, oi = g.forwardRef((e10, t10) => {
    let { children: n10, size: a10, customStyled: i10, theme: o10, className: l10, ...s2 } = e10, c2 = oe(), { setOpen: d2 } = g.useContext(i9), u2 = oa({ size: a10, customStyled: i10, theme: o10 }), p2 = "".concat(u2, " ").concat(null != l10 ? l10 : "");
    return c2 ? (0, r.jsx)(i8.UC, { ref: t10, className: p2, ...s2, children: n10 }) : (0, r.jsx)(i8.UC, { ref: t10, className: p2, ...s2, onClick: (e11) => {
      e11.stopPropagation(), d2(false);
    }, children: n10 });
  });
  oi.displayName = "TooltipContent";
  let oo = (e10) => {
    let { ...t10 } = e10, [n10, a10] = (0, g.useState)(null);
    return (0, g.useLayoutEffect)(() => {
      let e11 = (0, i7.M)();
      e11 && a10(e11);
    }, []), (0, r.jsx)(i8.ZL, { ...t10, container: n10 || void 0 });
  }, ol = (e10) => {
    let { customStyled: t10, className: n10, ...a10 } = e10;
    return (0, r.jsx)(i8.i3, { className: "".concat(t10 ? "fill-gray-11" : "fill-blue-12", " ").concat(null != n10 ? n10 : ""), ...a10 });
  }, os = (e10) => {
    let { tipInfo: t10, children: n10, isCustomStyled: a10, delayDuration: i10 = 0, skipDelayDuration: o10 = 0, supportMobileTap: l10 = true, side: s2 = "bottom", css: c2, sideOffset: d2 = 4, hideArrow: u2 = false } = e10;
    return (0, r.jsx)(ot, { delayDuration: i10, skipDelayDuration: o10, children: (0, r.jsxs)(on, { supportMobileTap: l10, children: [(0, r.jsx)(or, { asChild: true, children: n10 }), (0, r.jsx)(oo, { children: (0, r.jsxs)(oi, { sideOffset: d2, side: s2, customStyled: a10, style: c2, children: ["string" == typeof t10 ? (0, r.jsx)("span", { children: t10 }) : t10, !u2 && (0, r.jsx)(ol, { customStyled: a10 })] }) })] }) });
  }, oc = "font-medium leading-[18px]", od = "[&_button]:h-[40px] [&_button]:w-[132px] [&_button]:rounded-[6px] [&_button]:px-0 [&_button]:py-0 [&_button]:shadow-none", ou = () => (0, r.jsxs)("div", { className: "relative h-[30px] w-[61.63px]", children: [(0, r.jsx)("div", { className: "absolute left-0 top-0 flex h-[32.66px] w-[32.66px] -rotate-[15deg] items-center justify-center", children: (0, r.jsx)(e5(), { src: "https://cdn.paperpal.com/assets/images/icons/word-icon.svg", alt: "docx icon", width: 24.69, height: 24.49 }) }), (0, r.jsx)("div", { className: "absolute left-[21.63px] top-0 flex h-[32.66px] w-[32.66px] rotate-[15deg] items-center justify-center", children: (0, r.jsx)(i$.M, { type: "pdf", height: 24.49, width: 24.49 }) })] }), op = (e10) => {
    var t10, n10, i10, o10, l10, s2;
    let { text: c2, accept: d2, showDocxIcon: u2 = false, showPDFIcon: p2 = false, showChatPdfIcon: h2 = false, isError: m2, onUploadClick: x2, onDrop: f2, showDropZone: b2, trackingName: v2, dataTestId: w2, maxFiles: y2, fileUploadSection: k2, isMobileView: j2 = false, onPrimeUpgradeClick: C2, onChecksChange: I2, disableUploadWhenNoChecksSelected: S2 = false, flowMode: D2, belowContent: T2, attachedContent: _2 } = e10, { isPrime: A2, tooltipTrigger: E2, tooltipContent: P2, uploadButtonText: R2 } = ac(), N2 = null != A2 && A2, M2 = (0, g.useCallback)(() => {
      var e11;
      let t11 = {};
      return null == k2 || null == (e11 = k2.list) || e11.forEach((e12) => {
        if (e12.checkbox && e12.featureKey) {
          var n11;
          t11[e12.featureKey] = !!N2 && !!e12.isPrime || null != (n11 = e12.defaultChecked) && n11;
        }
      }), t11;
    }, [null == k2 ? void 0 : k2.list, N2]), { data: L2 } = (0, a.w)(), F2 = null == L2 ? void 0 : L2.IS_JOURNAL_FIT_ENABLED_IN_CHECKS, [z2, O2] = (0, g.useState)(M2), W2 = S2 && !(null != (l10 = null == k2 ? void 0 : k2.list) ? l10 : []).some((e11) => {
      var t11, n11;
      return e11.checkbox && e11.featureKey && null != (n11 = null != (t11 = z2[e11.featureKey]) ? t11 : e11.defaultChecked) && n11;
    });
    (0, g.useEffect)(() => {
      let e11 = M2();
      Object.keys(e11).length > 0 && (O2(e11), null == I2 || I2(e11));
    }, [N2, F2]);
    let U2 = (0, g.useCallback)((e11, t11) => {
      O2((n11) => {
        let r10 = { ...n11, [e11]: t11 };
        return null == I2 || I2(r10), r10;
      });
    }, [I2]), H2 = [u2 && { src: "https://cdn.paperpal.com/assets/images/icons/word-icon.svg", alt: "docx icon", width: 30, height: 30 }, p2 && { src: "https://cdn.paperpal.com/assets/images/icons/pdf-icon.svg", alt: "pdf icon", width: 27, height: 28 }, h2 && { src: "https://cdn.paperpal.com/assets/images/icons/pdf-Illustration.webp", alt: "chat pdf icon", width: 48, height: 48 }].filter((e11) => !!e11), q2 = !!T2, G2 = !T2 && ("checks" === D2 || !!(null == k2 || null == (t10 = k2.list) ? void 0 : t10.some((e11) => e11.checkbox))), V2 = H2.map((e11, t11) => (0, r.jsx)(e5(), { src: e11.src, alt: e11.alt, width: e11.width, height: e11.height }, t11)), K2 = (0, r.jsxs)(aS, { color: "primary", size: "small", onClick: x2, disabled: W2, leftIcon: (0, r.jsx)("span", { className: "h-6 w-6 flex items-center justify-center", children: (0, r.jsx)(a4, { name: "upload", width: 17, variant: "regular", className: "w-[17px] h-[18px]" }) }), trackingName: v2, "data-test-id": w2, className: q2 || G2 ? "font-medium leading-[20px] !border-[#0062FF] !bg-transparent !text-[#0054F1] !shadow-none disabled:!opacity-50" : "font-medium leading-[20px] !bg-blue-11", children: [" ", null != (s2 = null != R2 ? R2 : null == k2 || null == (n10 = k2.button) ? void 0 : n10.text) ? s2 : "Upload", h2 && (0, r.jsx)("div", { className: "absolute inset-0 z-[1] [&_button]:h-full [&_button]:w-full [&_button]:cursor-pointer [&_button]:opacity-0", children: (0, r.jsx)(i3, { accept: d2, maxFiles: y2 }) })] });
    if (q2) {
      let e11 = c2.replace(/,\s*Max\.\s*/i, " up to ");
      return (0, r.jsxs)("div", { className: "relative flex flex-1 flex-col items-center justify-center sm:justify-start rounded-[12px] bg-gray-1 px-[16px] pt-[16px] text-center sm:text-left", children: [b2 && (0, r.jsx)(i0, { onDrop: f2, accept: d2, dropFileInfo: null == k2 ? void 0 : k2.dropFileInfo, dropFileSubText: null == k2 ? void 0 : k2.dropFileSubText }), _2 ? (0, r.jsx)("div", { className: "flex h-[108px] w-full flex-col items-center pt-[21px]", children: _2 }) : (0, r.jsxs)("div", { className: "flex w-[250px] flex-col items-center  gap-[7px] sm:gap-[9px] md:gap-[11px] lg:gap-[12px] ", children: [(0, r.jsxs)("div", { className: "flex flex-col items-center gap-[8px]", children: [(0, r.jsx)(ou, {}), (0, r.jsx)(a9, { size: "small", className: oc, children: e11 })] }), (0, r.jsx)("div", { className: od, children: K2 })] }), (0, r.jsx)("div", { className: "mt-[14px] flex w-full justify-center", children: T2 })] });
    }
    return (0, r.jsxs)("div", { className: (0, aP.cn)(m2 ? "relative flex flex-1 flex-col justify-center gap-[8px] bg-gray-1 pb-[8px] px-3 text-center" : "relative flex flex-1 flex-col justify-center gap-[8px] bg-gray-1 pb-[8px] px-3 text-center rounded-tl-[12px] rounded-tr-[12px]", "pt-[8px]"), children: [b2 && (0, r.jsx)(i0, { onDrop: f2, accept: d2, dropFileInfo: null == k2 ? void 0 : k2.dropFileInfo, dropFileSubText: null == k2 ? void 0 : k2.dropFileSubText }), (0, r.jsx)("div", { className: "chat-pdf" === D2 ? "flex flex-col items-center gap-[5px] sm:gap-[6px] md:gap-[7px] lg:gap-[8px] mb-[4px]" : "flex flex-col items-center gap-[5px] sm:gap-[6px] md:gap-[7px] lg:gap-[8px]", children: (0, r.jsx)("div", { className: "flex gap-[4px] sm:gap-[5px] md:gap-[5px] lg:gap-[6px]", children: V2 }) }), (0, r.jsxs)("div", { className: G2 ? (0, aP.cn)("flex flex-col gap-[7px] sm:gap-[9px] md:gap-[11px] lg:gap-[12px] -mt-[3px]", od) : "flex flex-col gap-[7px] sm:gap-[9px] md:gap-[11px] lg:gap-[12px] [&_button]:min-w-[71px] sm:[&_button]:min-w-[89px] md:[&_button]:min-w-[106px] lg:[&_button]:min-w-[118px] [&_button]:px-[17px] sm:[&_button]:px-[21px] md:[&_button]:px-[25px] lg:[&_button]:px-[28px] [&_button]:py-[5px] sm:[&_button]:py-[6px] md:[&_button]:py-[7px] lg:[&_button]:py-[8px] -mt-[3px]", children: [(0, r.jsx)(a9, { size: "small", className: "chat-pdf" === D2 ? "font-medium leading-[24px]" : oc, children: c2 }), (0, r.jsx)("div", { children: K2 })] }), !!(null == k2 || null == (i10 = k2.list) ? void 0 : i10.length) && (0, r.jsxs)("div", { className: (0, aP.cn)("flex flex-row flex-wrap items-center justify-center gap-[5px] sm:gap-[6px] md:gap-[7px] lg:gap-[32px]", N2 ? "mt-[16px]" : "mt-[6px]"), children: [(0, r.jsx)("div", { className: "w-full text-center text-[14px]/[24px] sm:w-auto sm:text-left sm:-mr-[24px]", children: j2 ? null == k2 || null == (o10 = k2.listPrefix) ? void 0 : o10.replace(/\s*-\s*$/, "") : null == k2 ? void 0 : k2.listPrefix }), (() => {
      var e11;
      let t11 = null != (e11 = null == k2 ? void 0 : k2.list) ? e11 : [], n11 = (e12) => {
        var t12, n12, a10, i11;
        return (0, r.jsxs)(r.Fragment, { children: [e12.checkbox ? (0, r.jsx)(og, { checked: e12.featureKey ? null != (n12 = null != (t12 = z2[e12.featureKey]) ? t12 : e12.defaultChecked) && n12 : null != (a10 = e12.defaultChecked) && a10, text: e12.text, onCheckedChange: e12.isPrime && !N2 ? () => null == C2 ? void 0 : C2() : e12.featureKey ? (t13) => U2(e12.featureKey, t13) : void 0 }) : e12.icon ? (0, r.jsx)(e5(), { src: e12.icon, alt: e12.text, width: 16, height: 16 }) : null, (0, r.jsx)("div", { className: e12.checkbox ? "text-[14px]/[24px] text-blue-12 font-semibold cursor-pointer select-none" : "text-[14px] font-bold leading-[16px]", onClick: e12.checkbox ? e12.isPrime && !N2 ? () => null == C2 ? void 0 : C2() : e12.featureKey ? () => {
          var t13, n13;
          return U2(e12.featureKey, !(null != (n13 = null != (t13 = z2[e12.featureKey]) ? t13 : e12.defaultChecked) && n13));
        } : void 0 : void 0, onKeyDown: e12.checkbox ? (t13) => {
          if ("Enter" === t13.key || " " === t13.key) {
            if (t13.preventDefault(), e12.isPrime && !N2) null == C2 || C2();
            else if (e12.featureKey) {
              var n13, r10;
              U2(e12.featureKey, !(null != (r10 = null != (n13 = z2[e12.featureKey]) ? n13 : e12.defaultChecked) && r10));
            }
          }
        } : void 0, tabIndex: e12.checkbox ? 0 : void 0, role: e12.checkbox ? "button" : void 0, children: e12.text }), e12.badgeIcon && (0, r.jsx)("span", { className: "inline-flex shrink-0 items-center", children: (0, r.jsx)(e5(), { src: e12.badgeIcon, alt: null != (i11 = e12.badgeLabel) ? i11 : "", width: 16, height: 16 }) })] });
      };
      return (0, r.jsx)(r.Fragment, { children: t11.map((e12, t12) => (0, r.jsx)(om, { tooltip: e12.primeTooltip, className: "flex items-center gap-[5px] sm:gap-[6px] md:gap-[7px] lg:gap-[8px]", children: n11(e12) }, t12)) });
    })()] }), (null == k2 ? void 0 : k2.listDescription) && (0, r.jsx)(a9, { size: "small", children: k2.listDescription }), E2 && (0, r.jsx)(ot, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(on, { children: [(0, r.jsx)(or, { asChild: true, children: (0, r.jsx)("div", { className: "mt-[12px] cursor-pointer border-0 bg-transparent p-0", dangerouslySetInnerHTML: (0, B.Y)(E2) }) }), (0, r.jsxs)(oi, { size: "big", side: "bottom", theme: "gray-card", className: "!max-w-[247px] !border !border-solid !border-gray-5 !bg-blue-2 !pb-[17px] !pl-[19px] !pr-[12px] !pt-[17px] !text-left !leading-[24px]", children: [(0, r.jsx)("div", { dangerouslySetInnerHTML: (0, B.Y)(P2 || "") }), (0, r.jsx)(ol, {})] })] }) }), (null == k2 ? void 0 : k2.textLink) && (0, r.jsx)("div", { className: "[&_button]:bg-none [&_button]:bg-transparent [&_button]:text-gray-11 [&_button]:shadow-none [&_button:hover]:underline mt-[12px] flex w-full justify-end", children: (0, r.jsx)(aS, { size: "small", onClick: k2.textLink.onClick, children: k2.textLink.text }) })] });
  }, oh = { width: "258px", maxWidth: "258px", padding: 0, borderRadius: "12px", backgroundColor: "#FFFFFF", color: "#051E57", boxShadow: "0px 6px 28px rgba(46, 85, 158, 0.25)", "& svg": { fill: "#FFFFFF" } }, om = (e10) => {
    let { tooltip: t10, className: n10, children: a10 } = e10;
    return t10 ? (0, r.jsx)(eG.h, { side: "top", sideOffset: 6, css: oh, tipInfo: (0, r.jsxs)("div", { className: "flex flex-col gap-[4px] px-[16px] py-[14px]", children: [(0, r.jsx)(a9, { className: "font-medium !m-0 !text-[12px] !leading-[20px] !text-blue-12", children: t10.description }), t10.linkHref && (0, r.jsx)("a", { href: t10.linkHref, target: "_blank", rel: "noopener noreferrer", className: "self-start font-medium text-[12px] leading-[20px] text-blue-9 underline hover:no-underline", children: t10.linkText })] }), children: (0, r.jsx)("div", { className: n10, children: a10 }) }) : (0, r.jsx)("div", { className: n10, children: a10 });
  }, og = (e10) => {
    let { checked: t10, text: n10, onCheckedChange: a10 } = e10;
    return (0, r.jsx)(i2, { size: "small", checked: t10, "aria-label": n10, onCheckedChange: (e11) => null == a10 ? void 0 : a10(true === e11), className: "cursor-pointer" });
  }, ox = () => {
    var e10, t10, n10, a10, i10, o10, l10, s2, c2, d2;
    let { isLoading: u2 } = aB(), p2 = aF(), { maxFiles: h2 } = az(), { currentFeature: m2, customError: g2, showDropZone: x2, isMobileView: f2, isFreePlagiarismQuotaExceeded: b2 } = p2, v2 = p2.handleChecksUploadClick, w2 = p2.handleDrop, y2 = p2.handlePlagiarismUploadClick, k2 = p2.handleChecksChange, { isPrime: j2 = false, featureButton: C2, onUpgradeClick: I2, labels: S2, flowConfig: D2 } = ac(), T2 = ad((e11) => e11.flowMode), _2 = iY(null == S2 ? void 0 : S2.maxWordsTextForPrime, null == (e10 = D2[T2]) ? void 0 : e10.config);
    return (null == m2 ? void 0 : m2.key) === "checks" && !u2 && v2 && w2 ? (0, r.jsx)(op, { text: "".concat(null != (i10 = null == m2 || null == (t10 = m2.fileUploadSection) ? void 0 : t10.fileUploadText) ? i10 : "", " ").concat(j2 ? "" : null != (o10 = null == m2 || null == (n10 = m2.fileUploadSection) ? void 0 : n10.maximumWordsText) ? o10 : ""), accept: ".doc,.docx", isError: !!g2, onUploadClick: v2, onDrop: w2, showDropZone: x2, showDocxIcon: true, trackingName: "dashboard-prompt-upload-document", dataTestId: "consolidated-checks-upload-button", fileUploadSection: null == C2 || null == (a10 = C2.find((e11) => e11.key === m2.key)) ? void 0 : a10.fileUploadSection, isMobileView: f2, onPrimeUpgradeClick: I2, onChecksChange: k2, disableUploadWhenNoChecksSelected: true, flowMode: T2 }) : (null == m2 ? void 0 : m2.key) === "plagiarism" && !u2 && w2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(op, { text: (null == S2 ? void 0 : S2.dragAndDropFilesTextPlagiarism) || (null == m2 || null == (l10 = m2.fileUploadSection) ? void 0 : l10.fileUploadText) || "Drag & drop files, Max. 25 MB", accept: ".pdf,.doc,.docx", isError: !!g2, onUploadClick: y2, onDrop: w2, showDropZone: x2, showDocxIcon: true, showPDFIcon: true, trackingName: "dashboard-prompt-upload-document", dataTestId: "plagiarism-upload-button", isMobileView: f2, flowMode: T2 }), b2 && (0, r.jsxs)(a9, { color: "error", size: "small", className: "mt-[8px]", children: ["Your document exceeds the 7000-word monthly limit.", " ", (0, r.jsx)(ir, { href: "/plans", trackingName: "dashboard-plagiarism-prompt-upgrade-prime", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade to Prime" }, dataId: "upgrade-to-prime-button", variant: "link", className: "!inline !m-0 !p-0 !text-[length:inherit] !font-semibold !leading-[inherit] ![font-family:inherit] !text-blue-11 cursor-pointer no-underline", children: "Upgrade" })] })] }) : (null == m2 ? void 0 : m2.key) === "chat-pdf" && !u2 && w2 ? (0, r.jsx)(op, { text: "".concat((null == m2 || null == (s2 = m2.fileUploadSection) ? void 0 : s2.fileUploadText) || (null == S2 ? void 0 : S2.dragAndDropText) || "Drag & drop ", " ").concat(null == S2 ? void 0 : S2.multipleFilesText, " ").concat(j2 ? _2 : "".concat((null == m2 || null == (c2 = m2.fileUploadSection) ? void 0 : c2.maximumWordsText) || (null == S2 ? void 0 : S2.maxWordsTextForFree) || "Max. 50 MB, 100 pages")), isError: !!g2, accept: ".pdf", onDrop: w2, showDropZone: x2, showChatPdfIcon: true, trackingName: "dashboard-prompt-upload-chat-pdf", dataTestId: "chat-pdf-upload-button", maxFiles: h2, fileUploadSection: null == C2 || null == (d2 = C2.find((e11) => "chat-pdf" === e11.key)) ? void 0 : d2.fileUploadSection, isMobileView: f2, flowMode: T2 }) : (null == m2 ? void 0 : m2.key) !== "more" || u2 ? null : (0, r.jsx)(iX, { features: m2.featuresThumbnails });
  };
  var of = n(97973);
  let ob = (e10) => {
    let { popoverButtons: t10, onPopoverSelect: n10, onChipHover: a10, onChipHoverEnd: i10, defaultFirstActive: l10 = true } = e10, { trackCommonEvent: s2 } = (0, o._)(), c2 = ad((e11) => e11.selectedPopoverAction), d2 = ad((e11) => e11.hasConsumedRewrite), u2 = ad((e11) => e11.showPaywallOnSubmit), p2 = t10 && t10.length > 1 && n10 && !u2 && !d2, h2 = (0, g.useCallback)((e11) => {
      s2({ type: "click-to-track-paperpal", trackingName: e11.title, typeofCTA: "button", CTALabel: e11.title }), null == n10 || n10(e11);
    }, [s2, n10]);
    return p2 && t10 ? (0, r.jsx)("div", { className: "flex w-full flex-1 gap-[5px] sm:gap-[6px] md:gap-[7px] lg:gap-[8px] overflow-x-auto rounded-[10px] bg-white px-[2px] py-[2px] [scrollbar-width:none] lg:pr-[40px] [&::-webkit-scrollbar]:hidden", children: t10.map((e11, t11) => {
      let n11 = (null == c2 ? void 0 : c2.title) === e11.title || !c2 && l10 && 0 === t11;
      return (0, r.jsxs)("button", { type: "button", onClick: () => h2(e11), onMouseEnter: () => null == a10 ? void 0 : a10(e11), onMouseLeave: () => null == i10 ? void 0 : i10(), "data-test-id": "feature-action-button-".concat(e11.title), className: "flex shrink-0 cursor-pointer items-center gap-[4px] whitespace-nowrap rounded-[4px] border-[1px] border-solid border-gray-5 bg-gray-1 px-[6px] sm:px-[8px] md:px-[9px] lg:px-[10px] py-[3px] text-[14px] font-medium leading-[16px] [transition:all_0.2s_ease] ".concat(n11 ? " text-blue-9" : " text-gray-12"), children: [n11 && (0, r.jsx)("span", { className: "h-6 w-6 shrink-0 flex items-center justify-center", children: (0, r.jsx)(a4, { name: "check", variant: "regular", className: "w-[13px] h-[9px]", color: "currentColor" }) }), e11.title] }, t11);
    }) }) : null;
  }, ov = [...at.map((e10) => ({ value: e10.type, label: e10.label })), { value: an, label: "Write your own" }], ow = null, oy = (e10) => {
    let { value: t10, options: n10, disabled: a10 = false, ariaLabel: i10, onChange: o10, variant: l10 = "panel", triggerLabel: s2, placeholder: c2 } = e10, [d2, u2] = (0, g.useState)(false), p2 = (0, g.useRef)(null), h2 = (0, g.useRef)(null), m2 = n10.find((e11) => e11.value === t10), x2 = "chip" === l10;
    (0, g.useEffect)(() => {
      if (!d2) return;
      let e11 = (e12) => {
        var t12;
        (null == (t12 = p2.current) ? void 0 : t12.contains(e12.target)) || u2(false);
      }, t11 = (e12) => {
        if ("Escape" === e12.key) {
          var t12;
          u2(false), null == (t12 = h2.current) || t12.focus();
        }
      };
      return document.addEventListener("mousedown", e11), document.addEventListener("keydown", t11), () => {
        document.removeEventListener("mousedown", e11), document.removeEventListener("keydown", t11);
      };
    }, [d2]), (0, g.useLayoutEffect)(() => {
      var e11, t11;
      let n11 = h2.current, r10 = ow;
      if (ow = null, !n11 || !r10 || "function" != typeof n11.animate || performance.now() - r10.time > 400 || (null == (e11 = (t11 = window).matchMedia) ? void 0 : e11.call(t11, "(prefers-reduced-motion: reduce)").matches)) return;
      let a11 = n11.getBoundingClientRect();
      n11.style.overflow = "hidden", n11.style.zIndex = "61";
      let i11 = n11.animate([{ transform: "translate(".concat(r10.rect.left - a11.left, "px, ").concat(r10.rect.top - a11.top, "px)"), width: "".concat(r10.rect.width, "px"), height: "".concat(r10.rect.height, "px") }, { transform: "translate(0, 0)", width: "".concat(a11.width, "px"), height: "".concat(a11.height, "px") }], { duration: 300, easing: "ease-out" }), o11 = () => {
        n11.style.overflow = "", n11.style.zIndex = "";
      };
      return i11.onfinish = o11, i11.oncancel = o11, () => i11.cancel();
    }, []);
    let f2 = (e11) => {
      (x2 ? e11 !== an : e11 === an) && h2.current && (ow = { rect: h2.current.getBoundingClientRect(), time: performance.now() }), u2(false), o10(e11);
    }, b2 = (e11, t11) => {
      ("Enter" === e11.key || " " === e11.key) && (e11.preventDefault(), f2(t11));
    };
    return (0, r.jsxs)("div", { ref: p2, className: x2 ? "relative w-full min-w-0 sm:w-[300px]" : "relative w-full max-w-[340px]", children: [(0, r.jsxs)("button", { ref: h2, type: "button", "aria-haspopup": "listbox", "aria-expanded": d2, "aria-label": i10, disabled: a10, className: x2 ? "relative flex h-[32px] w-full min-w-0 cursor-pointer items-center justify-between rounded-[6px] border border-solid border-[#E1EBFF] bg-white px-[12px] text-[14px] leading-[18px] text-gray-11 disabled:cursor-not-allowed disabled:opacity-50" : "relative flex h-[40px] w-full cursor-pointer items-center justify-between gap-[8px] rounded-[6px] border border-solid border-gray-7 bg-white px-[12px] text-left text-[14px] leading-[20px] text-gray-12 disabled:cursor-not-allowed disabled:opacity-50", onClick: () => u2((e11) => !e11), children: [x2 ? (0, r.jsxs)("span", { className: "flex min-w-0 items-center gap-[8px]", children: [(0, r.jsx)("span", { className: "whitespace-nowrap border-y-0 border-l-0 border-r border-solid border-gray-7 pr-[8px]", children: "Review focus" }), (0, r.jsx)("span", { className: "truncate font-medium text-[#1C4DC0]", children: null != s2 ? s2 : null == m2 ? void 0 : m2.label })] }) : m2 ? (0, r.jsx)("span", { className: "truncate", children: m2.label }) : (0, r.jsx)("span", { className: "truncate text-gray-11", children: c2 }), (0, r.jsx)("span", { className: "shrink-0 text-gray-11", children: (0, r.jsx)(a4, { name: "chevronDown", width: 16 }) })] }), d2 && (0, r.jsx)("ul", { role: "listbox", "aria-label": i10, className: x2 ? "absolute bottom-[calc(100%+8px)] left-0 z-[60] m-0 flex w-[340px] max-w-[calc(100vw-32px)] list-none flex-col gap-0 rounded-[6px] border border-solid border-gray-5 bg-white p-[8px]" : "absolute left-0 top-[50px] z-[60] m-0 flex w-full list-none flex-col gap-0 rounded-[6px] border border-solid border-gray-5 bg-white p-[8px]", children: n10.map((e11) => {
      let n11 = e11.value === t10;
      return (0, r.jsxs)("li", { role: "option", "aria-selected": n11, tabIndex: 0, className: "".concat("flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-[10px] rounded-[6px] px-[8px] py-[7.5px] text-[12px] leading-[18px] text-gray-11 hover:bg-gray-3 font-medium", " ").concat(n11 ? "bg-[#EDF3FF] font-medium text-[#1747A8]" : ""), onClick: () => f2(e11.value), onKeyDown: (t11) => b2(t11, e11.value), children: [(0, r.jsx)("span", { className: "max-w-[216px] text-left", children: e11.label }), n11 && (0, r.jsx)(a4, { name: "circleCheck", variant: "solid", width: 16, color: "#0062FF" })] }, e11.value);
    }) })] });
  }, ok = (e10) => {
    let { wordLimitText: t10, wordLimitTooltip: n10 } = e10;
    return (0, r.jsxs)("div", { className: "flex items-center", children: [t10 && (0, r.jsx)("span", { className: "mr-[5px] sm:mr-[6px] md:mr-[7px] lg:mr-[8px] inline-block text-[14px]/[24px] text-gray-11", children: t10 }), n10 && (0, r.jsx)(ot, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(on, { children: [(0, r.jsx)(or, { className: "border-0 bg-transparent p-0 align-middle flex items-center justify-center", children: (0, r.jsx)(a4, { width: 12, className: "h-3 w-3 text-gray-11", variant: "regular", name: "circleInfo" }) }), (0, r.jsxs)(oi, { children: [(0, r.jsx)(a9, { size: "tiny", className: "block max-w-[224px] whitespace-pre-wrap p-[8px] !text-white [word-break:break-word]", children: n10 }), (0, r.jsx)(ol, {})] })] }) }), " "] });
  }, oj = "flex py-[7px] px-[5px] text-[12px] font-semibold rounded-[6px] bg-blue-11 text-blue-9 disabled:cursor-not-allowed disabled:bg-blue-4 disabled:text-gray-1", oC = "text-[12px] font-semibold leading-[20px] p-0", oI = () => {
    let e10 = ad((e11) => e11.setIsCustomReviewGoal), t10 = ad((e11) => e11.setReviewPresetType), n10 = ad((e11) => e11.setPickedReviewGoal);
    return (0, r.jsx)(oy, { variant: "chip", value: an, options: ov, ariaLabel: "Review focus", triggerLabel: "Write your own", onChange: (r10) => {
      r10 !== an && (n10(r10), t10(r10), e10(false));
    } });
  }, oS = (e10) => "write" === e10 ? I.A9.Enum.AI_CHAT : "ask" === e10 ? I.A9.Enum.AI_CHAT_RESEARCH : void 0, oD = (e10) => {
    let { isMobileView: t10, shouldShowPaywall: n10, featureName: a10, showFileList: i10 = true, hidden: o10 = false, useAgentsFileTypes: l10 = false } = e10, { productName: s2, isExtension: c2 } = (0, eX.Gz)(), d2 = (0, eX.R3)(), { hideFileAttachmentOption: u2 } = az();
    return (0, r.jsx)("div", { className: o10 ? "flex h-[32px] w-[32px] shrink-0 items-center [&_[data-test-id=s3-file-attachment-plus]]:h-[32px] [&_[data-test-id=s3-file-attachment-plus]]:w-[32px] [&_[data-test-id=s3-file-attachment-plus]]:pointer-events-none [&_[data-test-id=s3-file-attachment-plus]]:opacity-0" : "flex h-[32px] w-[32px] shrink-0 items-center [&_[data-test-id=s3-file-attachment-plus]]:h-[32px] [&_[data-test-id=s3-file-attachment-plus]]:w-[32px] [&_svg]:h-[12px] [&_svg]:w-[12px] [&_svg]:shrink-0 -ml-[8px] flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden relative [&>div#chip-scroll-container]:h-[32px] [&>div#chip-scroll-container]:w-full [&>div#chip-scroll-container]:overflow-x-auto [&>div#chip-scroll-container]:overflow-y-hidden [&>div#chip-scroll-container]:[scrollbar-width:none] [&>div#chip-scroll-container]:[&::-webkit-scrollbar]:hidden", children: (0, r.jsx)(e$.f, { isMobileWeb: t10, productName: s2, isExtension: c2, domainConfig: d2, disableCurrentDocument: true, hideFileAttachmentOption: u2, isOnDashboard: true, isUngated: true, shouldShowPaywall: n10, featureName: a10, useAgentsFileTypes: l10, attachmentCss: { position: "static", left: "auto", bottom: "auto" }, showFileList: i10 }) });
  }, oT = (e10) => {
    let { isMobileView: t10, shouldShowPaywall: n10 } = e10, a10 = (0, g.useRef)(null);
    return (0, r.jsxs)("div", { className: "relative h-[32px] w-[119px] shrink-0", children: [(0, r.jsxs)("button", { type: "button", onClick: () => {
      var e11, t11;
      let n11 = null == (e11 = a10.current) ? void 0 : e11.querySelector('[data-test-id="s3-file-attachment-plus"]');
      if (!n11) return;
      let r10 = n11.matches('button, [role="button"]') ? n11 : null != (t11 = n11.querySelector('button, [role="button"]')) ? t11 : n11;
      r10.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerType: "mouse" })), r10.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
    }, className: "relative z-[1] flex h-full w-full cursor-pointer items-center justify-center rounded-[6px] border border-solid border-[#0062FF] bg-white p-0 text-[14px] font-medium leading-[20px] text-[#0054F1]", children: [(0, r.jsxs)("span", { className: "flex items-center gap-[4px]", children: [(0, r.jsx)(a4, { name: "paperclip", width: 16 }), "Attach file"] }), (0, r.jsx)("span", { "aria-hidden": "true", className: "absolute left-[103px] top-0 text-[14px] leading-[20px] text-[#0062FF]", children: "*" })] }), (0, r.jsx)("div", { ref: a10, className: "absolute left-1/2 top-0 -translate-x-1/2", children: (0, r.jsx)(oD, { hidden: true, featureName: I.A9.Enum.AI_CHAT_REVIEW, showFileList: false, isMobileView: t10, shouldShowPaywall: n10 }) })] });
  }, o_ = () => {
    let { productName: e10, isExtension: t10 } = (0, eX.Gz)(), n10 = (0, eX.R3)(), { isMobileView: a10, shouldShowPaywall: i10 } = aF(), { hideFileAttachmentOption: o10 } = az();
    return (0, r.jsx)("div", { className: "relative px-0 -mx-[8px] py-[8px] [&>*]:!static [&>*]:!w-full [&>*]:!pt-0", children: (0, r.jsx)(e$.f, { isMobileWeb: a10, productName: e10, isExtension: t10, domainConfig: n10, hideFileAttachmentOption: o10, isOnDashboard: false, isUngated: true, shouldShowPaywall: i10, showAttachButton: false }) });
  }, oA = () => {
    var e10, t10, n10, a10, i10;
    let { showFooter: o10, isSubmitButtonDisabled: l10, onSubmitButtonPress: s2, disableFooter: c2, hideFileAttachmentOption: d2, dictation: u2 } = az(), { currentFeature: p2, onPopoverSelect: h2, shouldShowPaywall: m2 } = aF(), g2 = ad((e11) => e11.flowMode), x2 = a2(g2), f2 = ad((e11) => e11.isCustomReviewGoal), { isPrime: b2, isEssential: v2, onBuyMoreClick: w2, onUpgradeClick: y2, labels: k2 } = ac(), j2 = aH(), C2 = null == k2 ? void 0 : k2.upgradeLinkText, I2 = !!(null == p2 || null == (t10 = p2.popover) || null == (e10 = t10.buttonMode) ? void 0 : e10.length), S2 = !!(null == p2 ? void 0 : p2.wordLimitText) && !((null == p2 ? void 0 : p2.key) === "chat-pdf" && !v2);
    if (c2) return null;
    let D2 = "review" === g2 && f2, T2 = !d2 && (0, r.jsx)(oD, { showFileList: "review" !== g2 && !j2, isMobileView: j2, shouldShowPaywall: m2, featureName: oS(g2), useAgentsFileTypes: "write" === g2 || "ask" === g2 }), _2 = (0, r.jsxs)("div", { className: "flex items-center gap-[12px] py-0 ".concat(D2 ? "shrink-0" : "ml-auto"), children: [S2 && p2 && (0, r.jsxs)("div", { className: "flex items-center gap-[4px]", children: [(0, r.jsx)(ok, { wordLimitText: p2.wordLimitText, wordLimitTooltip: p2.wordLimitTooltip }), !b2 && !o10 && (0, r.jsx)(ir, { size: "tiny", variant: "link", ...y2 ? { onClick: y2 } : { href: "/plans" }, className: oC, trackingName: "dashboard-prompt-upgrade-prime-footer", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button-footer", children: null != (a10 = null != C2 ? C2 : null == p2 ? void 0 : p2.upgradeLinkText) ? a10 : "Upgrade" }), b2 && (null == p2 ? void 0 : p2.showUpgradeinWordLimit) && !o10 && (0, r.jsx)(ir, { size: "tiny", variant: "link", href: "/plans", className: oC, trackingName: "dashboard-prompt-upgrade-prime-footer", trackingProperties: { intent: "upgrade-to-prime", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button-footer", children: null != (i10 = null != C2 ? C2 : null == p2 ? void 0 : p2.upgradeLinkText) ? i10 : "Upgrade" })] }), (() => {
      if (o10) {
        var e11, t11;
        return (null == p2 ? void 0 : p2.key) === "chat-pdf" ? v2 ? (0, r.jsx)(ir, { size: "tiny", variant: "link", href: "/plans", className: "".concat(oj, " !p-0 !text-sm/[24px] !font-medium text-[#1B4AC0FA]"), trackingName: "dashboard-prompt-upgrade", trackingProperties: { intent: "upgrade", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button", children: null != (e11 = null != C2 ? C2 : null == p2 ? void 0 : p2.upgradeLinkText) ? e11 : "Upgrade" }) : null : b2 && w2 ? (0, r.jsx)(ir, { size: "tiny", variant: "link", onClick: w2, className: oj, trackingName: "dashboard-prompt-buy-more-word", trackingProperties: { intent: "buy-more-words", CTALabel: "Buy More" }, "data-test-id": "buy-more-words-button", children: "Buy More" }) : (0, r.jsx)(ir, { size: "tiny", variant: "link", ...y2 ? { onClick: y2 } : { href: "/plans" }, className: oj, trackingName: "dashboard-prompt-upgrade", trackingProperties: { intent: "upgrade", CTALabel: "Upgrade" }, "data-test-id": "upgrade-button", children: null != (t11 = null != C2 ? C2 : null == p2 ? void 0 : p2.upgradeLinkText) ? t11 : "Upgrade" });
      }
      return s2 ? u2.isActive ? (0, r.jsx)("div", { className: "flex items-center gap-[8px]", children: (0, r.jsx)(of.E0, { onCancel: u2.cancel, onDone: u2.done, onRetry: u2.retry, status: u2.status }) }) : (0, r.jsxs)("div", { className: "flex items-center gap-[8px]", children: [u2.isEnabled && (0, r.jsx)(of.D4, { onStart: u2.start, status: u2.status, permissionState: u2.permissionState }), (0, r.jsx)(os, { tipInfo: "Submit", supportMobileTap: !j2, children: (0, r.jsx)(ab, { ...{ disableGa4Tracking: true }, type: "button", onClick: s2, disabled: l10, "data-test-id": "submit-button", "aria-label": "Submit button", className: "relative flex shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-transparent p-0 w-[32px] h-[32px] text-center text-[12px] font-semibold text-white bg-blue-11 shadow-[0px_4px_12px_-6px_#004EDF69] hover:shadow-[0px_4px_22px_-10px_#004EDF69] active:shadow-[0px_4px_8px_-6px_#004EDF69] focus-visible:shadow-[0px_4px_22px_-10px_#004EDF69] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-8 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-2 disabled:text-gray-6 disabled:shadow-none", children: (0, r.jsx)("span", { className: "flex h-[12.75px] w-[16px] items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: (0, r.jsx)(a4, { name: "arrowTurnDownLeft", variant: "solid" }) }) }) })] }) : null;
    })()] });
    return (0, r.jsxs)("div", { className: "mt-auto flex flex-col items-center justify-between gap-[5px] bg-white pt-4 lg:flex-row lg:gap-[15px] lg:pt-[16px] ".concat(D2 ? "ml-[6px]" : "rewrite" === x2 ? "ml-0" : "ml-2", " ").concat("chat-pdf" === x2 ? "!pt-[2px]" : "ask" === x2 ? "ml-0" : ""), children: [(0, r.jsx)(ob, { popoverButtons: null == p2 || null == (n10 = p2.popover) ? void 0 : n10.buttonMode, onPopoverSelect: h2, defaultFirstActive: true }), D2 ? (0, r.jsxs)("div", { className: "flex w-full flex-wrap items-center gap-[8px]", children: [(0, r.jsx)(oI, {}), (0, r.jsxs)("div", { className: "ml-auto flex items-center gap-[8px]", children: [!d2 && (0, r.jsx)(oT, { isMobileView: j2, shouldShowPaywall: m2 }), _2] })] }) : (0, r.jsxs)("div", { className: "flex w-full items-center justify-between gap-[12px] ".concat(I2 ? "lg:w-auto lg:flex-none" : "lg:w-full lg:flex-1"), children: [T2, u2.isActive && (0, r.jsx)(of.Mn, { analyserRef: u2.analyserRef, startedAt: u2.startedAt, status: u2.status, failure: u2.failure, noMicSound: u2.noMicSound }), _2] })] });
  }, oE = () => (0, r.jsx)("div", { className: "absolute inset-0 flex items-center justify-center", children: (0, r.jsxs)("div", { className: "flex items-center gap-2 animate-pulse", children: [(0, r.jsx)("span", { className: "w-4 h-4 border-2 border-solid border-blue-11 border-t-transparent rounded-full animate-spin" }), (0, r.jsx)("span", { className: "text-sm font-medium text-gray-9", children: "Initializing the editor..." })] }) }), oP = () => {
    let { isLoading: e10 } = aB(), t10 = aF(), n10 = az(), a10 = ac(), i10 = ad((e11) => e11.flowMode), { promptBoxDesktopHeight: o10, promptBoxMobileHeight: l10 } = a10, { isMobileView: s2, currentFeature: c2, onErrorChange: d2 } = t10, { editor: u2, isFileAttached: p2, error: h2, showWordLimitTooltip: m2, handleKeyDown: x2, placeholderClass: f2, placeholderText: b2, disableEditor: v2, dictation: w2 } = n10, y2 = w2.placeholderText, k2 = s2 ? 126 * !!l10 : 126 * !!o10;
    (0, g.useEffect)(() => {
      d2(h2, m2);
    }, [h2, m2, d2]), (0, g.useEffect)(() => {
      if (u2 && (null == u2 ? void 0 : u2.view) && !s2) {
        let e11 = (null == c2 ? void 0 : c2.key) === "chat-pdf" || (null == c2 ? void 0 : c2.key) === "plagiarism";
        requestAnimationFrame(() => {
          if (u2.view) if (e11) u2.commands.blur();
          else try {
            u2.commands.focus("start"), u2.view.dom.scrollIntoView({ block: "nearest" });
          } catch (e12) {
            return;
          }
        });
      }
    }, [u2, s2, null == c2 ? void 0 : c2.key]), (0, g.useEffect)(() => {
      u2 && (v2 ? (u2.setEditable(false), u2.commands.blur()) : u2.setEditable(true));
    }, [u2, v2]);
    let j2 = (0, g.useMemo)(() => ({ sessionId: "", editorType: eQ.zR.GuestEditor, documentId: "", collabToken: "", aiToken: "", shouldRunOnPersistence: true, shouldClearTextOnLoad: true, indexedDBName: "ungated-editor-indexed-db", extraExtensions: [iV] }), []), C2 = s2 ? l10 ? Number(l10) - k2 : "auto" : o10 ? Number(o10) - k2 : "auto";
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { className: "".concat("relative items-stretch rounded-[12px] mx-0 bg-white sm:bg-transparent", " ").concat(v2 ? "flex-none h-[1px] invisible" : "flex min-h-0 flex-1 flex-col", " ").concat(h2 ? "border-red-9" : ""), onKeyDown: x2, onMouseDown: (e11) => iK(e11, u2, v2), children: [("review" === i10 || s2) && (0, r.jsx)(o_, {}), (0, r.jsx)("div", { className: "editor-wrapper ".concat("w-full overflow-y-auto px-[8px] py-0 sm:px-[7px] [&_.tiptap]:w-full [&_.tiptap]:max-w-full [&_.tiptap]:border-0 [&_.tiptap]:px-[8px] [&_.tiptap]:text-[14px] [&_.tiptap]:font-medium [&_.tiptap]:shadow-none [&_.tiptap]:rounded-[12px] [&_.tiptap]:text-gray-12 [&_.tiptap_p]:m-0 [&_.tiptap_p]:leading-[24px] [&_.tiptap_p>mark]:leading-[40px] [&_.rich-text-editor_.tiptap]:min-h-[110px] sm:[&_.tiptap]:px-0 sm:[&_.rich-text-editor_.tiptap]:min-h-[72px]", " ").concat("review" === i10 ? "" : "mt-[8px] sm:mt-0", " ").concat(s2 ? "" : "min-h-0 flex-1", " ").concat(p2 && "review" !== i10 && !s2 ? "[&_.rich-text-editor_.tiptap]:pt-[40px]" : "[&_.rich-text-editor_.tiptap]:pt-[10px] sm:[&_.rich-text-editor_.tiptap]:pt-[12px]", " ").concat(v2 ? "h-[1px] invisible" : "", " ").concat(f2, " ").concat(y2 ? "pp-dictation-placeholder" : ""), style: { ...s2 ? { height: C2 } : {}, ...y2 ? { "--pp-dictation-placeholder": JSON.stringify(y2) } : {} }, children: (0, r.jsx)(eZ.T0, { ...j2, placeholder: b2, editorSkeletonLoader: (0, r.jsx)(oE, {}) }) })] }), (0, r.jsx)(ox, {}), !e10 && (0, r.jsx)(r.Fragment, { children: (0, r.jsx)(oA, {}) })] });
  }, oR = () => {
    let { shouldShowPaywall: e10 } = aF();
    return (0, r.jsx)("div", { className: "flex flex-col gap-[10px] flex-1 min-h-0 h-full py-[8px] px-[8px]", children: (0, r.jsx)("div", { className: e10 ? "relative hidden h-[1px] flex-none" : "relative flex min-h-0 flex-1 flex-col", children: (0, r.jsx)(oP, {}) }) });
  }, oN = { "ai-illustrate": "", review: "pp-review-editor", write: "pp-placeholder-write", ask: "pp-placeholder-research", rewrite: "pp-placeholder-rewrite", plagiarism: "pp-placeholder-plagiarism", "chat-pdf": "pp-placeholder-chat-pdf", more: "pp-placeholder-more", checks: "pp-placeholder-checks" }, oM = ["chat-pdf", "plagiarism", "more", "checks"], oL = ["write", "ask", "review"], oF = () => {
    var e10, t10, n10, a10;
    let { onSubmit: i10, isLoading: l10 } = aB(), s2 = aF(), c2 = ac(), d2 = ad((e11) => e11.flowMode), u2 = ad((e11) => e11.isCustomReviewGoal), p2 = a2(d2), { editor: h2 } = (0, K.R1)();
    i_(h2);
    let { files: m2, fileCitationInfo: x2 } = (0, U.v)(), { trackCommonEvent: f2 } = (0, o._)(), { shouldShowPaywall: b2, isMobileView: v2, currentFeature: w2, customError: y2 } = s2, k2 = !oL.includes(p2) || b2, j2 = oM.includes(p2) || "checks" === p2 && v2 || b2, C2 = Object.values(null != m2 ? m2 : {}).length > 0, { showToast: I2 } = iE(), S2 = (0, g.useCallback)((e11) => I2({ color: "danger", title: e11.title, description: e11.description }), [I2]), { authState: D2 } = c2, T2 = (0, il.j)({ editor: h2, userId: (null == D2 ? void 0 : D2.name) === "logged in" ? "".concat(D2.user.ssoUserId) : void 0, uiSurface: iP(d2), enabled: "ask" === p2 && !j2, onError: S2 }), { error: _2, showWordLimitTooltip: A2, isSubmitButtonDisabled: E2, onSubmitButtonPress: P2, handleKeyDown: R2 } = iA({ editor: h2, onSubmit: (e11) => {
      f2({ type: "click-to-track-paperpal", typeofCTA: "dashboard-submit", CTALabel: "submit-".concat(d2), sectionName: "dashboard-prompt-editor" }), (0, ev.Wh)(T2.takeSpoken()), i10(e11, x2);
    }, isLoading: l10, isFileAttached: C2, currentFeature: w2, customError: y2, shouldShowPaywall: b2 }), N2 = "review" === d2 && u2, M2 = E2 || N2 && !C2, L2 = (0, g.useCallback)((e11) => {
      if (T2.isActive && "Enter" === e11.key && !e11.shiftKey || N2 && !C2 && "Enter" === e11.key && !e11.shiftKey) return void e11.preventDefault();
      R2(e11);
    }, [T2.isActive, N2, C2, R2]), { onErrorChange: F2 } = s2;
    (0, g.useEffect)(() => {
      F2(_2, A2);
    }, [_2, A2, F2]);
    let z2 = null == (t10 = c2.flowConfig[p2]) || null == (e10 = t10.config) ? void 0 : e10.maxFiles, O2 = null == (n10 = c2.placeholderTextMap) ? void 0 : n10[p2], W2 = null != (a10 = oN[p2]) ? a10 : "", B2 = "plagiarism" === p2 || "chat-pdf" === p2, H2 = "checks" === p2 || "more" === p2 || b2, q2 = (0, g.useMemo)(() => ({ editor: h2, isFileAttached: C2, error: _2, showWordLimitTooltip: A2, isSubmitButtonDisabled: M2, onSubmitButtonPress: P2, handleKeyDown: L2, placeholderClass: W2, placeholderText: O2, maxFiles: z2, hideFileAttachmentOption: k2, disableEditor: j2, disableFooter: H2, showFooter: B2, dictation: T2 }), [h2, C2, _2, A2, M2, P2, L2, W2, O2, z2, k2, j2, H2, B2, T2]);
    return (0, r.jsx)(aL, { value: q2, children: (0, r.jsx)(oR, {}) });
  };
  var oz = n(87428);
  let oO = "".concat(z.$s, ",").concat(z.zr), oW = { ...z.hT, maxFiles: 1, maxFileSize: 26214400, maxTotalFileSize: 26214400 }, oB = (e10) => {
    let { name: t10, type: n10, onRemove: a10 } = e10;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("span", { className: "text-[13px] font-medium leading-[20px] text-gray-11", children: "File for review" }), (0, r.jsxs)("div", { className: "mt-[5px] flex h-[53px] w-[210px] items-center gap-[8px] rounded-[6px] border border-solid border-gray-3 bg-gray-2 pl-[8px] pr-[12px]", children: [(0, r.jsx)("span", { className: "flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-white", children: (0, r.jsx)(i$.M, { type: n10, height: 18, width: 18 }) }), (0, r.jsx)("span", { title: t10, className: "min-w-0 flex-1 truncate text-[12px] font-medium leading-[16px] text-gray-11", children: t10 }), (0, r.jsx)("button", { type: "button", "aria-label": "Remove ".concat(t10), onClick: a10, className: "flex h-[16px] w-[16px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-gray-12", children: (0, r.jsx)(a4, { name: "x", width: 16 }) })] })] });
  }, oU = () => {
    var e10, t10, n10, a10;
    let { onSubmit: i10, isLoading: o10 } = aB(), { isMobileView: l10, showDropZone: s2, handleDrop: c2 } = aF(), { files: d2, fileCitationInfo: u2, removeFile: p2 } = (0, U.v)(), h2 = Object.values(null != d2 ? d2 : {})[0], m2 = ad((e11) => e11.setReviewPresetType), x2 = ad((e11) => e11.setIsCustomReviewGoal), f2 = (0, g.useRef)(null), b2 = ad((e11) => e11.pickedReviewGoal), v2 = ad((e11) => e11.setPickedReviewGoal), w2 = (0, oz.Ut)(I.A9.Enum.AI_CHAT_REVIEW), y2 = (null != u2 ? u2 : []).map((e11) => null == e11 ? void 0 : e11.s3FileId).filter(Boolean).join(","), k2 = b2 ? at.find((e11) => e11.type === b2) : void 0, j2 = (0, g.useRef)(null);
    (0, g.useEffect)(() => {
      if (!y2) {
        j2.current = null;
        return;
      }
      if (!k2) return;
      let e11 = "".concat(y2, "|").concat(k2.type);
      j2.current !== e11 && (j2.current = e11, i10(k2.prompt, u2));
    }, [y2, null == k2 ? void 0 : k2.type]);
    let C2 = (e11) => {
      var t11, n11;
      p2(e11.id);
      let r10 = null == (n11 = e11.meta) || null == (t11 = n11.citationInfo) ? void 0 : t11.s3FileId;
      r10 && w2(r10, false);
    };
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(op, { text: "Drag and drop a file, up to ".concat(25, " MB"), accept: oO, onUploadClick: () => {
      var e11;
      return null == (e11 = f2.current) ? void 0 : e11.click();
    }, onDrop: c2, showDropZone: s2, showDocxIcon: true, showPDFIcon: true, trackingName: "dashboard-prompt-upload-review", dataTestId: "review-upload-button", isMobileView: l10, flowMode: "review", attachedContent: h2 ? (0, r.jsx)(oB, { name: null != (e10 = h2.name) ? e10 : "File", type: null != (n10 = null != (t10 = h2.type) ? t10 : h2.name) ? n10 : "", onRemove: () => C2(h2) }) : void 0, belowContent: (0, r.jsx)("div", { className: "w-full max-w-[340px]", children: (0, r.jsx)(oy, { value: null != (a10 = null == k2 ? void 0 : k2.type) ? a10 : null, placeholder: "Pick a review focus", options: ov, disabled: o10, ariaLabel: "Review focus", onChange: (e11) => {
      if (e11 === an) return void x2(true);
      v2(e11), m2(e11);
    } }) }) }), (0, r.jsx)("div", { style: { display: "none" }, "aria-hidden": "true", children: (0, r.jsx)(i3, { accept: oO, multiple: false, inputRef: f2 }) })] });
  }, oH = (e10) => {
    let { isMobileView: t10, loadingContent: n10 } = e10;
    return (0, r.jsxs)("div", { className: "flex w-full flex-col items-center gap-[12px] animate-pulse twp", children: [(0, r.jsxs)("div", { className: "relative z-[50] mx-auto flex min-h-[200px] w-full max-w-[911px] flex-col rounded-[12px] border border-solid border-gray-7 bg-white shadow-[0px_0px_64px_rgba(0,98,255,0.16),16px_8px_32px_16px_rgba(94,150,239,0.02)]", style: { minHeight: t10 ? 300 : 200 }, children: [(0, r.jsx)("div", { className: "px-[16px] pt-[16px] text-[14px]/[24px] text-gray-9", children: n10 || "Setting up your workspace..." }), (0, r.jsx)("div", { className: "mt-auto flex justify-end p-[12px]", children: (0, r.jsx)("div", { className: "h-[28px] w-[28px] rounded-[8px] bg-blue-3" }) })] }), (0, r.jsx)("div", { className: "mx-auto -mt-[11px] flex max-w-full items-center gap-[4px] overflow-hidden px-[6px] pt-[21px] sm:gap-[6px] sm:pt-[23px]", children: Array.from({ length: 6 }, (e11, t11) => (0, r.jsx)("div", { className: "h-[36px] w-[96px] shrink-0 rounded-[12px] border border-solid border-blue-4 bg-blue-1 sm:w-[112px]" }, t11)) })] });
  };
  n(39253);
  let oq = "mx-auto pt-[32px] flex w-[750px] max-w-full flex-col", oG = "flex min-h-[44px] w-full cursor-pointer items-center justify-between !gap-1.5 sm:!gap-2 md:!gap-2 lg:!gap-2.5 !rounded-none !border-0 !border-b-[0.5px] !border-solid !border-gray-6 last:!border-b-0 !bg-white !px-[12px] sm:!px-[16px] md:!px-[20px] lg:!px-[24px] !py-[10px] sm:!py-[12px] md:!py-[14px] lg:!py-[14px] !text-left !text-[14px] !font-normal !leading-normal !text-gray-11 !shadow-none hover:!bg-blue-2", oV = (e10) => {
    let { listKey: t10, items: n10 } = e10, [a10, i10] = (0, g.useState)(t10), [o10, l10] = (0, g.useState)(null), s2 = (0, g.useRef)(n10), c2 = a10 !== t10, d2 = null === n10 && null !== s2.current;
    null === o10 && s2.current && (c2 || d2) && l10(s2.current), c2 && i10(t10), (0, g.useEffect)(() => {
      s2.current = n10;
    }), (0, g.useEffect)(() => {
      if (null === o10) return;
      let e11 = window.setTimeout(() => l10(null), 180);
      return () => window.clearTimeout(e11);
    }, [o10]);
    let u2 = null !== o10, p2 = null != o10 ? o10 : n10;
    return p2 ? (0, r.jsx)("div", { className: u2 ? "".concat(oq, " pp-suggestion-list-exit") : oq, children: p2.map((e11, t11) => (0, r.jsxs)(aS, { className: u2 ? oG : "".concat(oG, " pp-suggestion-item"), style: u2 ? void 0 : { animationDelay: "".concat(100 * t11, "ms") }, onClick: e11.onSelect, children: [e11.label, (0, r.jsx)(a4, { name: "arrowDownLeft", variant: "regular", className: "h-[12px] w-[12px] rotate-180 text-gray-11" })] }, e11.key)) }, u2 ? "exiting" : a10) : null;
  }, oK = (e10) => {
    let { error: t10, showWordLimitTooltip: n10, source: a10 } = e10;
    return (0, r.jsxs)("div", { className: "flex items-center justify-center gap-[4px] px-[10px] pt-[12px] text-center", children: [(0, r.jsx)(a9, { className: "font-normal !text-red-11", children: t10 }), n10 && a10 === D.a.DASHBOARD && (0, r.jsx)(os, { tipInfo: (0, r.jsxs)(a9, { size: "small", className: "max-w-[280px] !text-white", children: ["Free users can rewrite up to ", e0.f, " words at a time.", " ", (0, r.jsx)("a", { className: "cursor-pointer text-inherit underline", href: "/plans", target: "_blank", rel: "noopener noreferrer", children: "Upgrade" }), " ", "to rewrite longer sentences."] }), skipDelayDuration: 100, delayDuration: 100, children: (0, r.jsx)("div", { className: "flex cursor-pointer items-center text-red-11", children: (0, r.jsx)(a4, { name: "circleInfo", variant: "regular" }) }) })] });
  }, oY = "Please select at least one check to proceed.", oJ = "mx-auto -mt-[11px] flex w-fit min-w-0 max-w-full gap-[4px] sm:gap-[5px] md:gap-[5px] lg:gap-[6px] overflow-x-auto px-[6px] pt-[21px] sm:pt-[23px] md:pt-[25px] lg:pt-[27px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_button]:h-[35px] [&_button]:shrink-0 [&_button]:rounded-[6px] [&_button]:border-[1px] [&_button]:border-solid [&_button]:border-blue-6 [&_button]:bg-white [&_button]:px-[8px] sm:[&_button]:px-[10px] md:[&_button]:px-[12px] lg:[&_button]:px-[12px] [&_button]:py-[5px] sm:[&_button]:py-[6px] md:[&_button]:py-[7px] lg:[&_button]:py-[8px] [&_button]:text-[14px] sm:[&_button]:text-[14px] [&_button]:leading-[17px] [&_button]:text-blue-9 [&_button]:shadow-none [&_button]:transition-none [&_button>svg]:h-[15px] [&_button>svg]:w-[15px] [&_button>span.mr-2]:mr-[6px] [&_button[data-active=true]]:bg-blue-9 [&_button[data-active=true]]:text-blue-1 [&_button:not([data-active=true]):hover]:bg-gray-3 [&_button:not([data-active=true]):hover]:border-blue-10 [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-50", oX = "mx-auto flex w-full max-w-[911px] justify-center", o$ = () => {
    var e10, t10, n10;
    let { isLoading: a10, importError: i10, onPromptSelect: o10, onResearchSelect: l10, onUploadInitiated: s2, featureActions: c2 } = aB(), d2 = ac(), u2 = ad((e11) => e11.flowMode), p2 = ad((e11) => e11.hideActiveTab), h2 = ad((e11) => e11.setHideActiveTab), m2 = a2(u2), x2 = ad((e11) => e11.isCustomReviewGoal), f2 = ad((e11) => e11.showPromptOptions), b2 = ad((e11) => e11.showResearchQuestions), v2 = ad((e11) => e11.setSelectedPopoverAction), { flowConfig: w2, featureButton: y2, isFeatureButtonLoading: k2, isChinaUser: j2, loadingContent: C2, researchPresetPrompts: S2, showHealthChecksOnRhs: T2 = true, aiIllustrateContent: _2, promptBoxDesktopHeight: A2, promptBoxMobileHeight: E2 } = d2, { onAiIllustrateClick: P2, onWriteClick: R2, onAskClick: N2, onPlagiarismClick: M2, onRewriteClick: L2, onChatPdfClick: F2, onConsolidatedChecksClick: z2, onMoreClick: O2, onReviewClick: W2 } = c2, B2 = aK(), { renderPriceDisplay: H2, isLoading: q2, showProPricing: G2 } = aY(), [V2, K2] = (0, g.useState)(null), [Y2, J2] = (0, g.useState)(""), [X2, $2] = (0, g.useState)(false), Q2 = (0, g.useRef)(null), Z2 = aH(), { customError: ee2, isFreePlagiarismQuotaExceeded: et2, fileInputRef: en2, isUploading: er2, handleFileSelected: ea2, handlePlagiarismClick: ei2, clearError: eo2 } = aV({ isMobileView: Z2 }), { addFile: el2, areFilesProcessing: es2 } = (0, U.v)(), { currentFeature: ec2, shouldShowPaywall: ed2, isFeatureLoading: eu2, loadingText: ep2 } = aU({ isFeatureButtonLoading: k2, isUploading: ("plagiarism" === u2 || "chat-pdf" === u2 || "checks" === u2 || "review" === u2) && (er2 || es2), isLoading: a10 });
    !(function(e11) {
      ad((e12) => e12.selectedPopoverAction);
      let t11 = ad((e12) => e12.setSelectedPopoverAction), n11 = (0, g.useMemo)(() => {
        var t12, n12;
        return null != (n12 = null == e11 || null == (t12 = e11.popover) ? void 0 : t12.buttonMode) ? n12 : [];
      }, [e11]), r10 = (null == e11 || e11.popover, 1 === n11.length);
      (0, g.useEffect)(() => {
        if (e11 && r10 && n11[0]) return void t11(n11[0]);
      }, [null == e11 ? void 0 : e11.key]);
    })(ec2);
    let { maxFileSize: eh2, maxTotalFileSize: em2, maxFiles: eg2, allowedFileTypes: ex2 } = null != (t10 = null == (e10 = w2[m2]) ? void 0 : e10.config) ? t10 : {}, ef2 = "plagiarism" === u2, eb2 = (0, g.useCallback)(() => {
      ei2();
    }, [ei2]), { showDropZone: ev2, setShowDropZone: ey2 } = (0, ek.W)(), eC2 = (0, g.useRef)({});
    (0, g.useEffect)(() => {
      K2(null);
    }, [u2]);
    let eI2 = (0, g.useCallback)((e11) => {
      eC2.current = e11;
      let t11 = Object.values(e11).some(Boolean);
      K2((e12) => t11 ? e12 === oY ? null : e12 : oY);
    }, []), eS2 = (0, g.useCallback)((e11) => {
      var t11;
      e11.preventDefault(), e11.stopPropagation(), ey2(false);
      let n11 = Array.from((null == (t11 = e11.dataTransfer) ? void 0 : t11.files) || []);
      if (n11.length) {
        if (eg2 && n11.length > eg2) return void K2("Please upload maximum ".concat(eg2, " file(s)."));
        for (let e12 of n11) {
          let t12 = (0, ej.R)({ file: e12, maxFileSize: eh2, maxTotalFileSize: em2, maxFiles: eg2, allowedFileTypes: ex2 });
          if (t12) {
            K2(t12);
            continue;
          }
          if ("checks" === u2) {
            if (!Object.values(eC2.current).some(Boolean)) return void K2(oY);
            null == s2 || s2(), window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { file: e12, tab: void 0, autoHealthCheck: true, source: ew.M.DASHBOARD, checksToRun: eC2.current } }));
            continue;
          }
          "chat-pdf" === u2 || "review" === u2 ? el2({ name: e12.name, type: e12.type, data: e12 }) : ea2(e12);
        }
      }
    }, [ey2, eh2, em2, eg2, ex2, u2, el2, ea2, s2]), eD2 = (0, g.useCallback)(() => {
      if (!Object.values(eC2.current).some(Boolean)) return void K2(oY);
      null == s2 || s2(), window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { tab: !Z2 && T2 ? "language" : void 0, autoHealthCheck: true, feature: I.A9.Enum.CONSOLIDATED_CHECKS, source: ew.M.DASHBOARD, checksToRun: eC2.current } }));
    }, [T2, Z2, s2]);
    (0, g.useEffect)(() => {
      ef2 || eo2();
    }, [ef2, eo2]);
    let eT2 = (0, g.useMemo)(() => y2.filter((e11) => !(j2 && "ask" === e11.key)), [y2, j2]), e_2 = (0, g.useMemo)(() => 0 === eT2.length ? null : eT2.map((e11) => (0, r.jsxs)(aS, { color: "secondary", size: "small", "data-active": u2 === e11.key && !p2, "data-test-id": "feature-button-".concat(e11.key), disabled: eu2, className: "!bg-white !shadow-none !transition-none data-[active=true]:!bg-blue-9 data-[active=true]:!text-blue-1 items-center flex", onClick: () => {
      let t11 = u2 === e11.key && !p2;
      a5(t11 ? "write" : e11.key, { onAiIllustrateClick: P2, onWriteClick: R2, onAskClick: N2, onPlagiarismClick: M2, onRewriteClick: L2, onChatPdfClick: F2, onConsolidatedChecksClick: z2, onMoreClick: O2, onReviewClick: W2 }), h2(t11);
    }, children: [e11.icon && (0, r.jsx)(a4, { name: e11.icon, variant: "regular", className: e11.iconClass }), e11.icon && (0, r.jsx)("span", { className: "mr-[6px]" }), e11.text, e11.badgeLabel && (0, r.jsx)("span", { className: "absolute -top-[11px] right-[-0.25rem] shrink-0 rounded-[5px] bg-green-10 px-[6px] py-[3px] text-[8px] font-semibold uppercase leading-[10px] text-white", children: e11.badgeLabel })] }, e11.key)), [eT2, u2, eu2, P2, R2, N2, M2, L2, F2, z2, O2, W2, p2, h2]);
    (0, g.useEffect)(() => {
      K2(null);
    }, [u2]), (0, g.useEffect)(() => {
      J2("");
    }, [u2]);
    let eA2 = "checks" !== u2 && V2 === oY ? null : V2, eE2 = eA2 || (et2 ? void 0 : ee2) || i10, eP2 = eA2 || i10 || Y2, eR2 = (0, g.useCallback)((e11, t11) => {
      J2(e11), $2(t11);
    }, []), eN2 = (0, g.useMemo)(() => ({ isMobileView: Z2, currentFeature: ec2, shouldShowPaywall: ed2, customError: eE2, showDropZone: ev2, featureButtonItems: e_2, orderedButtonsCount: eT2.length, isFreePlagiarismQuotaExceeded: et2, handleChecksUploadClick: eD2, handleChecksChange: eI2, handlePlagiarismUploadClick: eb2, handleDrop: eS2, onErrorChange: eR2, onPopoverSelect: v2, fillInputRef: Q2 }), [Z2, ec2, ed2, eE2, ev2, e_2, eT2.length, et2, eD2, eI2, eb2, eS2, eR2, v2]);
    if (q2) return (0, r.jsx)(oH, { isMobileView: Z2, loadingContent: C2 });
    if ("ai-illustrate" === u2 && _2) return (0, r.jsx)(aM, { value: eN2, children: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { onMouseDown: (e11) => {
      var t11;
      e11.target.closest("button, a, input, textarea, select, label") || (e11.preventDefault(), null == (t11 = e11.currentTarget.querySelector("textarea")) || t11.focus());
    }, style: { minHeight: "".concat(Z2 ? E2 : A2, "px") }, className: "relative flex flex-col rounded-[12px] bg-gray-1 px-[20px] pt-[16px] !shadow-[0px_0px_64px_rgba(0,98,255,0.16),16px_8px_32px_16px_rgba(94,150,239,0.02)] max-w-[911px] mx-auto !border !border-solid !border-gray-7", translate: "no", children: [(0, r.jsx)("div", { className: "flex flex-1 flex-col min-h-0 [&>form]:flex-1 [&>form>div]:flex-1 [&_textarea]:flex-1 [&_textarea]:!max-h-none", children: _2 }), (0, r.jsx)(io, { showProPricing: G2, currentFeature: ec2, renderPriceDisplay: H2, isFeatureLoading: eu2, loadingText: ep2 })] }), e_2 && eT2.length > 1 && (0, r.jsx)("div", { className: oX, children: (0, r.jsx)("div", { className: oJ, children: e_2 }) }), (0, r.jsx)("div", { className: "transition-[min-height] duration-300", style: { minHeight: Z2 ? 100 : 272 }, children: (0, r.jsx)(oV, { listKey: u2, items: (null == (n10 = d2.illustratePresetPrompts) ? void 0 : n10.length) && !a10 ? d2.illustratePresetPrompts.map((e11) => ({ key: e11.prompt, label: e11.label, onSelect: () => {
      var t11;
      return null == (t11 = d2.onIllustratePromptSelect) ? void 0 : t11.call(d2, e11.prompt);
    } })) : null }) })] }) });
    let eM2 = "review" === u2 && !x2, eL2 = (0, aP.cn)("relative z-[50] flex min-h-[200px] w-full max-w-[911px] flex-col rounded-[12px] border border-solid border-gray-7 bg-white shadow-[0px_0px_64px_rgba(0,98,255,0.16),16px_8px_32px_16px_rgba(94,150,239,0.02)] mx-auto", eE2 && "!border-red-10");
    return (0, r.jsx)(aM, { value: eN2, children: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { className: eL2, translate: "no", style: { height: "".concat(Z2 ? E2 : A2, "px") }, children: [(0, r.jsx)("div", { className: "pp-view-fade-in flex min-h-0 flex-1 flex-col ".concat(eM2 ? "justify-center" : ""), children: eM2 ? (0, r.jsx)(oU, {}) : (0, r.jsx)(oF, {}) }, u2), (0, r.jsx)(io, { showProPricing: G2, currentFeature: ec2, renderPriceDisplay: H2, isFeatureLoading: eu2, loadingText: ep2 }), "chat-pdf" !== u2 && (0, r.jsx)("input", { ref: en2, type: "file", accept: ".pdf,.doc,.docx", className: "hidden", onChange: (e11) => {
      var t11;
      let n11 = null == (t11 = e11.target.files) ? void 0 : t11[0];
      n11 && (ea2(n11), e11.target.value = "");
    } })] }), eP2 && !eu2 && (0, r.jsx)(oK, { error: eP2, showWordLimitTooltip: !eA2 && X2, source: D.a.DASHBOARD }), e_2 && eT2.length > 1 && (0, r.jsx)("div", { className: oX, children: (0, r.jsx)("div", { className: oJ, children: e_2 }) }), (0, r.jsx)("div", { className: "transition-[min-height] duration-300 [@media(max-height:767px)]:!min-h-[56px] ", style: { minHeight: Z2 ? 100 : 272 }, children: (0, r.jsx)(oV, { listKey: u2, items: f2 && "write" === u2 && !a10 ? B2.map((e11) => ({ key: e11.type, label: e11.label, onSelect: () => o10(e11.prompt) })) : b2 && !a10 ? (null != S2 ? S2 : []).map((e11) => ({ key: e11.label, label: e11.label, onSelect: () => l10(e11.prompt) })) : null }) })] }) });
  }, oQ = { tiny: "py-[24px] px-[8px] sm:py-[40px] sm:px-[20px]", sm: "py-[36px] px-[8px] sm:py-[60px] sm:px-[20px]", md: "py-[48px] px-[8px] sm:py-[80px] sm:px-[20px]", lg: "py-[60px] px-[8px] sm:py-[100px] sm:px-[20px]" }, oZ = (e10) => {
    let { sectionPadding: t10, background: n10, children: a10 } = e10;
    return (0, r.jsx)("div", { className: t10 ? oQ[t10] : void 0, style: n10 ? { background: n10 } : void 0, children: a10 });
  }, o0 = (e10) => {
    let { sectionWidth: t10, children: n10 } = e10;
    return (0, r.jsx)("div", { className: "mx-auto flex w-full max-w-[1140px] flex-col gap-[24px] sm:gap-[40px] lg:flex-row", style: t10 ? { maxWidth: "".concat(t10, "px") } : void 0, children: n10 });
  }, o1 = (e10) => {
    let { promptBoxWidth: t10, children: n10 } = e10;
    return (0, r.jsx)("div", { className: "flex w-full max-w-[var(--pf-width)] flex-col md:mx-auto lg:mx-0 sm:w-[var(--pf-width)]", style: { "--pf-width": t10 ? "".concat(t10, "px") : "100%" }, children: n10 });
  }, o4 = (e10) => {
    let { title: t10, isTitleH2: n10, titleAlign: a10, textColor: i10, titleMarkColor: o10 } = e10;
    return (0, r.jsx)(n10 ? "h2" : "h1", { className: "font-serif text-[24px] leading-[30px] sm:text-[40px] sm:leading-[48px] [&_mark]:bg-transparent [&_mark]:text-[var(--pf-mark)]", style: { textAlign: null != a10 ? a10 : "left", color: "light" === i10 ? "white" : void 0, "--pf-mark": o10 }, dangerouslySetInnerHTML: (0, B.Y)(t10) });
  }, o2 = (e10) => {
    let { description: t10, textColor: n10 } = e10;
    return (0, r.jsx)("div", { className: "mb-[25px] mt-[10px] text-center text-[14px] font-medium leading-[22px] sm:mb-[40px] sm:text-[17px] sm:leading-[24px] ".concat("light" === n10 ? "text-white" : "text-gray-11"), dangerouslySetInnerHTML: (0, B.Y)(t10) });
  }, o5 = (e10) => {
    let { bottomText: t10, textColor: n10 } = e10;
    return (0, r.jsx)("div", { className: "mt-[30px] text-center text-[14px] font-semibold leading-[20px] ".concat("light" === n10 ? "text-white" : "text-gray-11"), dangerouslySetInnerHTML: (0, B.Y)(t10) });
  }, o6 = (e10) => {
    let { disclaimerText: t10 } = e10;
    return (0, r.jsx)("div", { className: "mt-[27px] text-center text-[13px] font-medium leading-[20px] text-gray-11", dangerouslySetInnerHTML: (0, B.Y)(t10) });
  }, o3 = (e10) => {
    let { items: t10 } = e10;
    return (0, r.jsx)("div", { className: "mb-[16px] flex flex-col items-center gap-[6px] sm:flex-row sm:items-start sm:justify-center", children: t10.map((e11, t11) => {
      var n10;
      return (0, r.jsx)("div", { className: "ml-[10px] flex items-center", children: (0, r.jsxs)("div", { className: "flex items-center text-[14px] font-medium", children: [(null == e11 ? void 0 : e11.leftImage) && (0, r.jsx)("div", { className: "mr-[6px] max-h-[34px]", children: (0, r.jsx)("img", { src: e11.leftImage, alt: e11.leftImageAlt || "icon" }) }), (null == e11 ? void 0 : e11.content) && (0, r.jsx)("span", { dangerouslySetInnerHTML: (0, B.Y)(e11.content) }), (null == e11 || null == (n10 = e11.rightImage) ? void 0 : n10.length) ? (0, r.jsx)("div", { className: "ml-[2px] [&_img]:ml-[3px] [&_img]:max-w-[24px]", children: e11.rightImage.map((e12) => e12.href ? (0, r.jsx)("a", { href: e12.href, target: "_blank", rel: "noopener noreferrer", children: (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }) }, e12.id) : (0, r.jsx)("img", { src: e12.logoUrl, alt: e12.altText || "icon" }, e12.id)) }) : null] }) }, t11);
    }) });
  };
  var o8 = n(24645);
  let o7 = (e10) => (t10) => (0, r.jsx)(aZ.gc, { icon: e10, ...t10 }), o9 = o7(a$.iW_), le = o7(a$.e68), lt = o7(a$.lEd), ln = { info: { icon: (0, r.jsx)(o9, { size: "lg" }), title: "Did you know?" }, success: { icon: (0, r.jsx)(le, { size: "lg" }), title: "Yay! Everything worked!" }, danger: { icon: (0, r.jsx)(lt, { size: "lg" }), title: "Something went wrong, please try again." }, warning: { icon: (0, r.jsx)(o9, { size: "lg" }), title: "Just a heads up!" } }, lr = () => {
    var e10, t10, n10, a10;
    let i10 = ap((e11) => e11.open), o10 = ap((e11) => e11.toast), l10 = ap((e11) => e11.position), s2 = ap((e11) => e11.setOpen), c2 = null != (e10 = ln[o10.color]) ? e10 : ln.info, d2 = null != (t10 = a6[o10.color]) ? t10 : a6.info, u2 = null != (n10 = o10.icon) ? n10 : c2.icon, p2 = "function" == typeof o10.title, h2 = "function" == typeof o10.description;
    return (0, r.jsxs)(o8.Kq, { children: [(0, r.jsxs)(o8.bL, { open: i10, onOpenChange: s2, role: "listitem", duration: o10.duration, className: "flex w-full max-w-[420px] flex-col gap-2\n        rounded-xl border px-5 py-4 text-sm shadow-soft\n        ".concat(d2.bg, " ").concat(d2.border), style: o10.style, children: [(0, r.jsx)(o8.hE, { asChild: p2, children: p2 ? o10.title : (0, r.jsxs)("span", { className: "flex items-center gap-3 font-medium ".concat(d2.title), children: [(0, r.jsx)("span", { className: "shrink-0", children: u2 }), null != (a10 = o10.title) ? a10 : c2.title] }) }), o10.description && (0, r.jsx)(o8.VY, { asChild: h2, children: h2 ? o10.description : (0, r.jsx)("span", { className: "text-gray-11", children: o10.description }) })] }), (0, r.jsx)(o8.LM, { className: "pointer-events-none fixed left-0 right-0 z-[2147483647] flex justify-center p-[25px] ".concat("top" === l10 ? "top-0" : "bottom-0") })] });
  }, la = { "ai-illustrate": "", write: "Tell us what to write & get clear, context-aware writing suggestions", ask: "Ask a question to get science-backed answers & find references", rewrite: "Type or paste text to paraphrase, shorten, or refine academic tone", plagiarism: "Upload a document to check for plagiarism", "chat-pdf": "Upload a PDF and ask questions about it", checks: "Import document to unlock polishing checks", more: "Tell Paperpal what to write" }, li = () => {
    let { configStats: e10, isLoading: t10 } = (0, nf.F)();
    return { config: (0, g.useMemo)(() => {
      if (!e10) return null;
      let t11 = e10.fileUploadCap, n10 = 1024 * e10.fileSizeLimit * 1024;
      return { maxFiles: t11, maxFileSize: n10, maxTotalFileSize: t11 * n10, allowedFileTypes: [".pdf"], pageLimit: e10.pageLimitPerFile };
    }, [e10]), isLoading: t10 };
  }, lo = (e10) => "write" === e10 || "review" === e10, ll = (e10) => {
    let { editor: t10, removeAllFiles: n10 } = e10, r10 = au(), a10 = ad((e11) => e11.flowMode), i10 = ad((e11) => e11.showPromptOptions), o10 = ad((e11) => e11.showResearchQuestions), l10 = ad((e11) => e11.selectedPopoverAction), s2 = ad((e11) => e11.setSelectedPopoverAction), c2 = ad((e11) => e11.setFlowMode), d2 = ad((e11) => e11.resetPopoverState), u2 = ad((e11) => e11.setShowPromptOptions), p2 = ad((e11) => e11.setShowResearchQuestions), h2 = (0, g.useCallback)(() => {
      t10 && !t10.isDestroyed || null == t10 || t10.commands.clearContent();
    }, [t10]);
    return { flowMode: a10, showPromptOptions: i10, showResearchQuestions: o10, selectedPopoverAction: l10, setSelectedPopoverAction: s2, setFlowMode: c2, toggleFlow: (0, g.useCallback)((e11, t11) => {
      let a11 = r10.getState(), i11 = a11.flowMode, o11 = "write" !== e11;
      if (t11) {
        a11.resetPopoverState(), a11.setFlowMode(e11);
        return;
      }
      if (i11 === e11) return void a11.setSelectedPopoverAction(void 0);
      a11.resetPopoverState(), lo(e11) && a11.setShowPromptOptions(true), "ask" === e11 && a11.setShowResearchQuestions(true), h2(), o11 && i11 !== e11 && n10(), a11.setFlowMode(e11);
    }, [n10, h2, r10]), resetPopoverState: d2, setShowPromptOptions: u2, setShowResearchQuestions: p2 };
  }, ls = (e10, t10) => {
    if (Object.is(e10, t10)) return true;
    let n10 = Object.keys(e10), r10 = Object.keys(t10);
    return n10.length === r10.length && n10.every((n11) => Object.prototype.hasOwnProperty.call(t10, n11) && Object.is(e10[n11], t10[n11]));
  }, lc = (e10) => {
    let t10 = (0, g.useRef)(e10);
    return ls(t10.current, e10) || (t10.current = e10), t10.current;
  }, ld = (e10) => {
    let t10 = (0, A.useRouter)(), n10 = ad((e11) => e11.setFlowMode), r10 = ad((e11) => e11.setHideActiveTab);
    return (0, g.useEffect)(() => {
      if (!t10.isReady) return;
      let a10 = t10.query.tab;
      if (!a10) return;
      if ("agents" === a10) {
        n10("write"), r10(true);
        return;
      }
      let i10 = e10.find((e11) => e11.key === a10);
      i10 && (n10(i10.key), r10(false));
    }, [t10.isReady, t10.query.tab]), (0, g.useMemo)(() => {
      if (!t10.isReady) return e10;
      let n11 = t10.query.tab;
      if (!n11) return e10;
      let r11 = e10.findIndex((e11) => e11.key === n11);
      if (r11 <= 0) return e10;
      let a10 = [...e10], [i10] = a10.splice(r11, 1);
      if (i10) {
        let e11 = a10[0], t11 = e11 && void 0 !== i10.mobileOrder && void 0 !== e11.mobileOrder;
        a10.unshift(t11 ? { ...i10, mobileOrder: e11.mobileOrder } : i10), t11 && (a10[1] = { ...e11, mobileOrder: i10.mobileOrder });
      }
      return a10;
    }, [e10, t10.isReady, t10.query.tab]);
  }, lu = (e10) => null == e10 ? void 0 : e10.map((e11) => "string" == typeof e11 ? e11 : e11.text).filter((e11) => !!e11), lp = (e10) => e10.map((e11) => {
    var t10;
    return (null == (t10 = e11.popover) ? void 0 : t10.buttonMode) ? { ...e11, popover: { ...e11.popover, buttonMode: e11.popover.buttonMode.map((e12) => ({ ...e12, highlightWords: lu(e12.highlightWords) })) } } : e11;
  }), lh = /\[([^\]]+)\]|\{([^}]+)\}/g, lm = (e10, t10) => t10 ? { label: e10, autocomplete: false, fallback: e10, askIfEmpty: false } : { label: e10, autocomplete: false, fallback: null, askIfEmpty: true }, lg = (e10) => {
    let t10 = [], n10 = 0;
    for (let o10 of e10.matchAll(lh)) {
      var r10, a10, i10;
      let l10 = null != (r10 = o10.index) ? r10 : 0;
      l10 > n10 && t10.push({ type: "text", text: e10.slice(n10, l10) });
      let s2 = void 0 !== o10[2], c2 = null != (i10 = null != (a10 = o10[2]) ? a10 : o10[1]) ? i10 : "";
      t10.push({ type: is, attrs: lm(c2, s2), content: [{ type: "text", text: c2 }] }), n10 = l10 + o10[0].length;
    }
    return n10 < e10.length && t10.push({ type: "text", text: e10.slice(n10) }), t10.length > 0 ? { type: "paragraph", content: t10 } : { type: "paragraph" };
  }, lx = (e10) => ({ type: "doc", content: e10.split("\n").map(lg) }), lf = (e10, t10) => {
    e10.commands.setContent(lx(t10));
    let [n10] = iu(e10);
    if (n10) return void im(e10, n10.pos);
    e10.commands.focus();
  }, lb = (e10) => ({ write: { config: z.hT, feature: I.A9.Enum.AI_CHAT }, plagiarism: { config: O.Ms, feature: I.A9.Enum.PLAGIARISM }, "chat-pdf": { config: null != e10 ? e10 : O.pN, feature: I.A9.Enum.CHAT_PDF }, ask: { config: z.hT, feature: I.A9.Enum.AI_CHAT_RESEARCH }, "ai-illustrate": { feature: I.A9.Enum.AI_ILLUSTRATE }, rewrite: { config: z.Qf, feature: I.A9.Enum.WRITE }, checks: { config: O.x3, feature: I.A9.Enum.CONSOLIDATED_CHECKS }, more: { config: O.EW, feature: I.A9.Enum.MORE }, review: { config: oW, feature: I.A9.Enum.AI_CHAT_REVIEW } }), lv = (e10) => {
    var t10;
    let [n10] = (0, g.useState)(() => (0, W.Y)()), a10 = aH(), { config: i10 } = li(), o10 = (0, g.useMemo)(() => lp(e10.featureButton), [e10.featureButton]), l10 = null == (t10 = o10[0]) ? void 0 : t10.key, s2 = o10.some((t11) => t11.key === e10.initialFlowMode) ? e10.initialFlowMode : void 0, c2 = o10.some((e11) => "write" === e11.key) ? "write" : l10, d2 = null != s2 ? s2 : a10 ? c2 : l10, u2 = a10 && !s2, p2 = (0, g.useMemo)(() => lb(i10), [i10]), h2 = lc((0, g.useMemo)(() => {
      var t11, r10, a11, i11, l11, s3, c3, h3, m2;
      return { ...e10, featureButton: o10, placeholderTextMap: null != (l11 = e10.placeholderTextMap) ? l11 : la, labels: { ...e10.labels, importDocumentCtaText: null != (s3 = null == (t11 = e10.labels) ? void 0 : t11.importDocumentCtaText) ? s3 : null == (r10 = e10.importButton) ? void 0 : r10.importDocumentCtaText, importDocumentCtaTooltipText: null != (c3 = null == (a11 = e10.labels) ? void 0 : a11.importDocumentCtaTooltipText) ? c3 : null == (i11 = e10.importButton) ? void 0 : i11.importDocumentCtaTooltipText }, documentId: n10, flowConfig: p2, promptBoxDesktopHeight: null != (h3 = e10.promptBoxDesktopHeight) ? h3 : 281, promptBoxMobileHeight: null != (m2 = e10.promptBoxMobileHeight) ? m2 : 281, defaultFlowMode: d2, defaultHideActiveTab: u2 };
    }, [e10, o10, n10, p2, d2, u2]));
    return (0, r.jsxs)(ao, { config: h2, initialFlowMode: d2, initialHideActiveTab: u2, isMobileWeb: a10, children: [(0, r.jsx)(lw, {}), (0, r.jsx)(lr, {})] });
  }, lw = (0, g.memo)(function() {
    var e10;
    let t10 = ac(), n10 = aH(), a10 = !!(t10.gradientBgStartColor && t10.gradientBgEndColor), i10 = null != (e10 = t10.background) ? e10 : a10 ? "linear-gradient(to bottom, ".concat(t10.gradientBgStartColor, ",").concat(t10.gradientBgEndColor, ")") : void 0;
    return (0, r.jsxs)(oZ, { sectionPadding: t10.sectionPadding, background: i10, children: [(0, r.jsxs)(o0, { sectionWidth: t10.sectionWidth, children: [t10.isLeftSection && (0, r.jsx)(aT, {}), (0, r.jsxs)(o1, { promptBoxWidth: t10.promptBoxWidth, children: [t10.subTextTop && !n10 && !t10.isPlatformInLeftSection && (0, r.jsx)(o3, { items: t10.subTextTop }), (0, r.jsx)(ly, {})] })] }), t10.disclaimerText && (0, r.jsx)(o6, { disclaimerText: t10.disclaimerText })] });
  }), ly = () => {
    var e10, t10;
    let n10 = ac(), a10 = ld(n10.featureButton), i10 = au(), o10 = (0, g.useRef)(n10.defaultFlowMode), l10 = (0, g.useRef)(null != (e10 = n10.defaultHideActiveTab) && e10), s2 = n10.defaultFlowMode, c2 = null != (t10 = n10.defaultHideActiveTab) && t10;
    (0, g.useEffect)(() => {
      if (!s2 || s2 === o10.current && c2 === l10.current) return;
      let e11 = o10.current, t11 = l10.current;
      o10.current = s2, l10.current = c2;
      let n11 = i10.getState();
      n11.flowMode === e11 && n11.hideActiveTab === t11 && (n11.setFlowMode(s2), n11.setHideActiveTab(c2));
    }, [s2, c2, i10]);
    let d2 = (0, g.useMemo)(() => ({ ...n10, featureButton: a10 }), [n10, a10]);
    return (0, r.jsx)(as, { config: d2, children: (0, r.jsx)(lk, {}) });
  }, lk = () => {
    let e10 = ac(), t10 = ad((e11) => e11.flowMode), n10 = e10.flowConfig[t10], a10 = (0, g.useCallback)((n11) => {
      let { files: r10, feature: a11 } = n11;
      if (a11 === I.A9.Enum.CHAT_PDF && r10 && r10.length > 0) {
        var i10;
        null == (i10 = e10.onUploadSuccessExternal) || i10.call(e10, { files: r10, flowMode: t10, source: D.a.DASHBOARD });
      }
    }, [e10, t10]);
    return n10 ? (0, r.jsx)(K.t, { children: (0, r.jsx)(U.o, { ...n10.config, feature: n10.feature, documentId: e10.documentId, onUploadSuccess: a10, errorsAsInline: true, children: (0, r.jsx)(lj, {}) }) }) : null;
  }, lj = () => {
    let e10 = ac(), t10 = ad((e11) => e11.flowMode), n10 = ad((e11) => e11.setHasConsumedRewrite), a10 = ad((e11) => e11.setShowPaywallOnSubmit), { editor: i10 } = (0, K.R1)(), { words: o10 } = (0, Y.D)(i10), l10 = ad((e11) => e11.hideActiveTab), s2 = aH(), c2 = (0, V.o)(), { removeAllFiles: d2, restrictionErrorMessage: u2, resetErrors: p2 } = (0, U.v)(), { showPromptOptions: h2, showResearchQuestions: m2, selectedPopoverAction: x2, toggleFlow: f2, resetPopoverState: b2, setShowPromptOptions: v2, setShowResearchQuestions: w2 } = ll({ editor: i10, removeAllFiles: d2 });
    (0, g.useEffect)(() => {
      var n11;
      null == (n11 = e10.onFlowModeChange) || n11.call(e10, t10);
    }, [t10]), (0, g.useEffect)(() => {
      if (o10 > 0) {
        h2 && "write" !== t10 && b2();
        return;
      }
      !l10 && ("write" !== t10 && "review" !== t10 || h2 ? "ask" !== t10 || m2 || w2(true) : v2(true));
    }, [o10, t10, h2, m2, l10]), (0, g.useEffect)(() => {
      let n11 = e10.showPaywallNudge;
      "write" === t10 && (null == n11 ? void 0 : n11.write) || "rewrite" === t10 && (null == n11 ? void 0 : n11.rewrite) || "ask" === t10 && (null == n11 ? void 0 : n11.ask) || a10(false);
    }, [t10, e10.showPaywallNudge, a10]);
    let y2 = (0, g.useCallback)((r10, i11) => {
      p2();
      let o11 = e10.showPaywallNudge;
      if ("write" === t10 && (null == o11 ? void 0 : o11.write) || "rewrite" === t10 && (null == o11 ? void 0 : o11.rewrite) || "ask" === t10 && (null == o11 ? void 0 : o11.ask)) return void a10(true);
      let s3 = null == x2 ? void 0 : x2.title;
      "rewrite" === t10 && n10(true), b2(), e10.onSubmit({ text: r10, flow: t10, citationIds: i11, rewriteAction: s3, hideActiveTab: l10 });
    }, [t10, l10, e10, x2, p2, b2, n10, a10]), k2 = (0, g.useCallback)((e11, t11, n11) => {
      p2(), d2(), a10(false), null == n11 || n11(), f2(e11, t11), t11 || s2 || "chat-pdf" === e11 || requestAnimationFrame(() => {
        i10 && !i10.isDestroyed && i10.commands.focus();
      });
    }, [f2, i10, s2, d2, p2, a10]), j2 = (0, g.useCallback)(() => {
      var n11;
      c2({ user: null != (n11 = e10.user) ? n11 : {}, source: D.a.DASHBOARD, flowMode: t10 });
    }, [c2, e10.user, t10]), C2 = (0, g.useCallback)((e11) => {
      i10 && i10.view && lf(i10, e11);
    }, [i10]), I2 = (0, g.useCallback)((e11) => {
      i10 && i10.view && lf(i10, e11);
    }, [i10]), S2 = (0, g.useMemo)(() => ({ onAiIllustrateClick: () => k2("ai-illustrate"), onWriteClick: () => k2("write"), onAskClick: () => k2("ask"), onReviewClick: () => k2("review"), onPlagiarismClick: () => k2("plagiarism"), onConsolidatedChecksClick: () => k2("checks"), onMoreClick: () => k2("more"), onRewriteClick: () => k2("rewrite", void 0, () => n10(false)), onChatPdfClick: () => k2("chat-pdf") }), [k2, n10]), T2 = (0, g.useMemo)(() => ({ isLoading: e10.isLoading, importError: null != u2 ? u2 : null, onSubmit: y2, onPromptSelect: C2, onResearchSelect: I2, onUploadInitiated: j2, featureActions: S2 }), [e10.isLoading, u2, y2, C2, I2, j2, S2]);
    return (0, r.jsxs)(F.o, { sectionName: "dashboard-prompt-box", children: [e10.title && !e10.isLeftSection && (0, r.jsx)(o4, { title: e10.title, isTitleH2: e10.isTitleH2, titleAlign: e10.titleAlign, textColor: e10.textColor, titleMarkColor: e10.titleMarkColor }), e10.description && !e10.isLeftSection && (0, r.jsx)(o2, { description: e10.description, textColor: e10.textColor }), (0, r.jsx)("div", { className: "relative w-full", children: (0, r.jsx)(aW, { value: T2, children: (0, r.jsx)(o$, {}) }) }), e10.bottomText && (0, r.jsx)(o5, { bottomText: e10.bottomText, textColor: e10.textColor })] });
  }, lC = { checks: { key: "placeholder_checks", defaultValue: "Import document to unlock polishing checks" }, "checks-signup": { key: "placeholder_checks", defaultValue: "Import document to unlock polishing checks" }, write: { key: "placeholder_write", defaultValue: "Tell us what to write & get clear, context-aware writing suggestions" }, ask: { key: "placeholder_research", defaultValue: "Ask a question to get science-backed answers & find references" }, rewrite: { key: "placeholder_rewrite", defaultValue: "Type or paste text to paraphrase, shorten, or refine academic tone" }, plagiarism: { key: "placeholder_plagiarism", defaultValue: "Upload a document to check for plagiarism" }, "chat-pdf": { key: "placeholder_chat_pdf", defaultValue: "Upload a PDF and ask questions about it" }, more: { key: "placeholder_default", defaultValue: "Tell Paperpal what to write" }, "ai-illustrate": { key: "", defaultValue: "" } }, lI = (e10) => ({ ...Object.entries(lC).reduce((t10, n10) => {
    let [r10, { key: a10, defaultValue: i10 }] = n10;
    return { ...t10, [r10]: e10(a10, i10) };
  }, {}), review: e10("placeholder_review", "Ask me anything"), ask: e10("placeholder_ask_me_anything", "Ask me anything") }), lS = [{ label: "Design a graphical abstract of targeted nanoparticle drug delivery to tumors", prompt: "Design a graphical abstract showing how a targeted drug-delivery nanoparticle reaches diseased tissue, as a single continuous visual journey across the body with 2 zoom-in callouts. Path: nanoparticle/drug carrier icons (small spheres with a surface coating) released into a bloodstream vessel, traveling past healthy cells (shown passing by untouched, greyed out) toward a diseased tissue region (e.g., a tumor, shown as an irregular cluster of abnormal cells). Zoom-in callout 1: the nanoparticle's surface ligands binding specifically to receptor markers on the diseased cells. Zoom-in callout 2: the nanoparticle releasing its drug payload locally inside/around the diseased cell. Small caption strip at the bottom: 'Reduced off-target effects' with a faded icon of healthy tissue remaining undisturbed elsewhere. Use a cool clinical palette (blues, teals, soft red accent only on diseased cells) and label every component (nanoparticle, ligand, receptor, drug payload)." }, { label: "Design a graphical abstract of CRISPR gene therapy for sickle cell disease", prompt: `Single-panel graphical abstract. Left: blood drawn from a patient, CD34+ stem cells isolated. Center: those cells being edited ex vivo with a labeled CRISPR-Cas9 complex at the BCL11A gene's erythroid enhancer region, switching it off. Right: edited cells reinfused into the patient, shown producing fetal hemoglobin (HbF) instead of sickled hemoglobin \u2014 depict one normal round red blood cell replacing a crescent/sickle-shaped cell. Small outcome callout: "97% of patients free of severe vaso-occlusive crises for \u226512 months." Use a clean hematology palette (deep red, white, navy) and label every structure. Add this heading on top "CRISPR-Cas9 Gene-Edited Autologous Hematopoietic Stem Cell Therapy for Sickle Cell Disease"` }, { label: "Create a medical illustration showing the stages of artery blockage", prompt: 'Create a medical illustration titled "Stages of Artery Blockage" with three artery cross-sections side by side connected by arrows: "Healthy Artery," "Plaque Buildup," "Severe Blockage." Healthy artery: a wide, perfectly round open red channel surrounded by a thin, smooth grey-pink wall. Plaque Buildup: the same overall artery diameter, but with a visible yellow-white crescent of plaque bulging into roughly one-third of the channel from one side, narrowing the open red space accordingly. Severe Blockage: the yellow-white plaque now occupies over 80% of the channel, leaving only a thin sliver of red open space in the center. Below each artery, add a circular microscopic inset showing the artery wall layers: Healthy shows three thin, distinct wall layers with no buildup; Plaque Buildup shows a visible yellow fatty layer with foam cells (small bubble-shaped cells) sitting between the wall layers; Severe Blockage shows a thick fibrous cap covering a large yellow lipid core pushing the wall layers apart. Under each circle, add a one-line caption stating the cause and effect, e.g. "Excess LDL cholesterol gets trapped in the artery wall and is engulfed by immune cells, forming fatty deposits" and "The deposit keeps growing and hardening, narrowing the channel and restricting blood flow."' }, { label: "Generate an infographic of injection techniques for laboratory mice", prompt: "Create a clean scientific infographic titled \u201CAdministration Techniques for Mice.\u201D Use five labelled panels to show intravenous injection through the tail vein, subcutaneous injection, intraperitoneal injection, intra defect injection into an injured bone, intra-articular injection into a joint, and intramuscular injection. Include anatomically accurate mice, clearly positioned syringes, subtle highlighting of injection sites, and magnified circular insets for the bone, joint, and muscle. Use a white background, thin blue panel borders, concise labels, and a consistent medical illustration style." }, { label: "Illustrate how antibiotic resistance develops and spreads among bacteria", prompt: "Create a 3-panel infographic explaining how antibiotic resistance develops and spreads, left to right with arrows linking each panel. Panel 1 'Before treatment': a mixed population of bacteria, mostly antibiotic-sensitive (one color) with a few naturally resistant cells (second color, carrying a small plasmid icon). Panel 2 'Antibiotic exposure': sensitive bacteria dying off (faded/crossed out) while resistant bacteria survive and multiply, with the plasmid icon highlighted. Panel 3 'Resistance spreads': surviving resistant bacteria multiplying further and transferring their resistance plasmid to nearby sensitive bacteria via a horizontal-gene-transfer arrow, ending with a population now dominated by resistant cells. Use a clear, slightly alarming but not gory palette (amber/orange for resistant bacteria, neutral blue-grey for sensitive bacteria) and label every structure (bacteria, plasmid, resistance gene transfer)." }], lD = [{ label: "What are the long-term neurological and psychological health effects following the COVID-19 pandemic?", prompt: "Answer my research question using relevant, credible academic sources. Synthesize key findings, explain supporting and conflicting evidence, highlight important limitations, and substantiate your answer with accurate, verifiable citations. \nQuestion: {What are the long-term neurological and psychological health effects following the COVID-19 pandemic?}" }, { label: "Find high quality, relevant high-quality citations for this claim", prompt: 'Find the strongest and most relevant academic citations to support this claim.\n"{greater adherence to various healthy eating patterns was associated with lower risk of cardiovascular disease}"' }, { label: "Find the latest research on green hydrogen production", prompt: "Find the latest relevant academic research on my topic, preferably from the last 3 years. Prioritize credible, peer-reviewed studies, summarize key findings and recent breakthroughs, highlight emerging trends and research gaps, and provide verifiable references.\nTopic: {Green Hydrogen Production}" }, { label: "Find seminal and foundational papers on asymmetric organic synthesis", prompt: "Identify the seminal, foundational, and landmark papers that shaped my research topic. Prioritize original discoveries, influential theories, and pioneering methods. Explain each paper's contribution, scientific significance, and impact on subsequent research, with verifiable citations.\nTopic: {non-linear effects and autocatalysis in asymmetric organic synthesis}." }, { label: "Draft a literature review on AI for hospital discharge summaries", prompt: "Help me draft a detailed, well-structured literature review on my topic. Find high-quality foundational and recent studies, organize findings thematically, critically compare existing research, identify disagreements and research gaps, and synthesize the evidence into a coherent academic narrative with verifiable citations.\nTopic: {Can AI safely generate hospital discharge summaries?}" }], lT = { ask: "dashboard-agents-research", review: "dashboard-agents-review", write: "dashboard-agents", default: "dashboard-agents-default" }, l_ = ["checks", "review", "ask", "write", "rewrite", "ai-illustrate", "chat-pdf"], lA = { usedBalance: 0, totalBalance: 0, daysForRefill: void 0 }, lE = (e10, t10, n10, r10) => {
    var a10;
    let i10 = (0, rO.M)(), o10 = null != e10 ? e10 : lA, l10 = (null == (a10 = o10.freeCreditsBalanceDtoList) ? void 0 : a10.reduce((e11, t11) => {
      if (t11.freeCreditsName.includes("GENAI") && t11.featuresAndLimits) {
        var n11;
        return e11 + ((null == (n11 = t11.featuresAndLimits[0]) ? void 0 : n11.featureLimit) || 0);
      }
      return e11;
    }, 0)) || 0, s2 = o10.totalBalance - l10, c2 = (0, rU.p)(o10, s2, t10, false, void 0, n10, r10, void 0, void 0, void 0, !i10);
    return n10 || o10.isUnlimited ? { message: "", toolTipMessage: "" } : c2;
  }, lP = (e10, t10, n10, r10, i10, o10) => {
    var l10;
    let { t: s2 } = (0, nX.B)(), { isConfigStatloading: c2, configStats: d2 } = (0, rH.j)(), { data: u2 } = (0, a.w)(), p2 = null != (l10 = null == u2 ? void 0 : u2.IS_JOURNAL_FIT_ENABLED_IN_CHECKS) && l10, h2 = !!(null == u2 ? void 0 : u2.ENABLE_AI_PEER_REVIEW), m2 = (null == u2 ? void 0 : u2.ENABLE_AI_PEER_REVIEW) ? rK : rY, x2 = (0, rO.M)(), f2 = lE(null == n10 ? void 0 : n10.genAI, s2, e10, r10), b2 = lE(null == n10 ? void 0 : n10.agents, s2, e10, r10);
    return (0, g.useMemo)(() => {
      let n11 = [{ key: "checks", icon: "feedChecks", iconClass: "w-[13px] h-[15px]", text: s2("button_checks", "Checks"), placeholderText: "", loadingText: "Uploading...", mobileOrder: 1, fileUploadSection: lR(s2, null != e10 && e10, p2, m2, h2, x2) }, { key: "ai-illustrate", icon: "paintbrushPencil", iconClass: "w-[18px] h-[16px]", text: s2("illustrate", "Illustrate"), badgeLabel: s2("badge_new", "New"), mobileOrder: 5 }, { key: "ask", icon: "Books", iconClass: "w-[15px] h-[15px]", text: s2("button_research", "Research"), placeholderText: "Ask me anything", loadingText: "Extracting sources and formulating answers...", paywallMessage: "You have reached your daily free limit.", paywallCustomText: "Ask unlimited research questions with Prime", showUpgradeNudge: null == t10 ? void 0 : t10.ask, wordLimitText: null == b2 ? void 0 : b2.message, wordLimitTooltip: null == b2 ? void 0 : b2.toolTipMessage, showUpgradeinWordLimit: null == o10 ? void 0 : o10.ask, mobileOrder: 3 }, { key: "write", icon: "sparkle", text: s2("button_write", "Write"), placeholderText: "Ask Paperpal anything", loadingText: "Thinking...", paywallMessage: "Daily limit reached.", paywallCustomText: "Keep your work moving with Prime!", paywallDescription: "Get higher Agents limits for research, document analysis, paraphrasing, and more", showUpgradeNudge: null == t10 ? void 0 : t10.write, wordLimitText: null == b2 ? void 0 : b2.message, wordLimitTooltip: null == b2 ? void 0 : b2.toolTipMessage, showUpgradeinWordLimit: null == o10 ? void 0 : o10.write, mobileOrder: 0 }, { key: "rewrite", icon: "repeat", iconClass: "w-[15px] h-[15px]", text: s2("button_rewrite", "Rewrite"), placeholderText: "Paste your text here to rewrite", loadingText: "Rewriting...", paywallMessage: "You have reached your daily free limit.", paywallCustomText: "Get unlimited rewrites with Prime", showUpgradeNudge: null == t10 ? void 0 : t10.rewrite, wordLimitText: null == f2 ? void 0 : f2.message, wordLimitTooltip: null == f2 ? void 0 : f2.toolTipMessage, showUpgradeinWordLimit: null == o10 ? void 0 : o10.write, popover: { buttonMode: [{ title: s2("button_paraphrase", "Paraphrase"), icon: "repeat" }, { title: s2("button_make_academic", "Make Academic"), icon: "graduationCap" }, { title: s2("button_improve_fluency", "Improve Fluency"), icon: "leafHeart" }, { title: s2("button_trim", "Trim"), icon: "scissors" }] }, mobileOrder: 4 }, { key: "review", icon: "memoCheck", iconClass: "w-[14px] h-[16px]", text: s2("button_review", "Review"), placeholderText: "Ask me anything", loadingText: "Reviewing...", uploadLoadingText: "Importing file...", paywallMessage: "You have reached your daily free limit.", paywallCustomText: "Get unlimited reviews with Prime", showUpgradeNudge: false, mobileOrder: 2 }], r11 = (null == i10 ? void 0 : i10.showAiIllustrate) === true, a10 = n11.filter((e11) => "ai-illustrate" !== e11.key || r11), l11 = (e11) => {
        let t11 = l_.indexOf(e11);
        return -1 === t11 ? l_.length : t11;
      };
      return [...a10].sort((e11, t11) => l11(e11.key) - l11(t11.key));
    }, [null == t10 ? void 0 : t10.ask, null == t10 ? void 0 : t10.write, null == t10 ? void 0 : t10.rewrite, null == o10 ? void 0 : o10.ask, null == o10 ? void 0 : o10.write, e10, c2, null == d2 ? void 0 : d2.aiWordsLimit, null == d2 ? void 0 : d2.aiWordsUsed, null == d2 ? void 0 : d2.monthlyFileUploadBalance, null == d2 ? void 0 : d2.monthlyFileUploadCap, f2, b2, p2, m2, h2, null == i10 ? void 0 : i10.showAiIllustrate]);
  }, lR = (e10, t10, n10, r10, a10, i10) => ({ fileUploadText: "Drag and drop a file, up to 25 MB", button: { text: e10("upload_file", "Upload") }, maximumWordsText: "", listPrefix: e10("all_checks_in_one_click", "Check for grammar and..."), listDescription: "", list: [{ checkbox: true, defaultChecked: true, text: e10("button_plagiarism", "Plagiarism"), featureKey: "PLAGIARISM", primeTooltip: { description: e10("check_sample_desc_plagiarism", "Check similarity against 99B+ webpages includes OA papers and preprints"), linkText: e10("view_sample_report", "Sample Report"), linkHref: rJ } }, { checkbox: true, defaultChecked: true, text: e10("button_ai_detection", "AI Detection"), featureKey: "AI_DETECTION", primeTooltip: { description: e10("check_sample_desc_ai_detection", "See where your text reads as AI-written, blended, or human") } }, { checkbox: true, defaultChecked: t10, text: e10("button_references", "References"), isPrime: !t10, featureKey: "REFERENCE_CHECKS", badgeIcon: r$, primeTooltip: { description: e10("check_sample_desc_references", "Catch retracted, broken, or inaccurate citations"), linkText: e10("view_sample_report", "Sample Report"), linkHref: rV } }, ...n10 ? [{ checkbox: true, defaultChecked: i10, text: e10("button_journal_fit", "Journal Fit"), featureKey: "JOURNAL_FIT", badgeIcon: rX, badgeLabel: "Pro", primeTooltip: { description: a10 ? e10("check_sample_desc_journal_fit", "Get journal-ready with editorial desk Checks and AI Peer Review") : e10("check_sample_desc_journal_fit_desk_only", "Get journal-ready with editorial desk checks"), linkText: e10("view_sample_report", "Sample Report"), linkHref: r10 } }] : []] }), lN = "ASK_RESEARCH_INPUT", lM = "WRITE_RESEARCH_INPUT", lL = "REWRITE_INPUT", lF = "REWRITE_EDITOR_INPUT", lz = async (e10, t10, n10, r10) => {
    let a10 = (0, n$.c)();
    if ("ask" === e10 && t10) return void await a10.setItem(lN, t10);
    if ("rewrite" === e10 && t10) {
      await a10.setItem(lL, JSON.stringify({ text: t10 })), await a10.setItem(lF, JSON.stringify({ text: t10 }));
      return;
    }
    if ("chat-pdf" === e10 && r10) return void await a10.setItem(D.S, JSON.stringify(r10));
    await a10.setItem(lM, JSON.stringify({ prompt: t10, citationIds: n10 }));
  }, lO = async (e10) => {
    let t10 = (0, n$.c)();
    if ("ask" === e10) return void await t10.removeItem(lN);
    if ("rewrite" === e10) {
      await t10.removeItem(lL), await t10.removeItem(lF);
      return;
    }
    if ("chat-pdf" === e10) return void await t10.removeItem(D.S);
    await t10.removeItem(lM);
  }, lW = (e10) => {
    var t10, n10;
    let { isChinaUser: s2 } = e10, [c2, u2] = (0, g.useState)(false), [p2, h2] = (0, g.useState)(false), x2 = (0, f.T)({}), b2 = (0, rO.M)(), { trackCommonEvent: v2 } = (0, o._)(), { t: w2 } = (0, nX.B)(), y2 = (0, g.useRef)(false), { data: k2 } = (0, a.w)(), { authState: j2 } = (0, m.Z)(), { isMobileWeb: C2 } = (0, i.m)(), { showToast: I2 } = (0, _._)(), S2 = (0, V.o)(), T2 = (0, n5.l)(0, "documents-page"), { mutateAsync: P2, isLoading: R2 } = (0, rL.$E)(), { mutateAsync: N2, isLoading: M2 } = nK(), { push: L2 } = (0, A.useRouter)(), [z2, O2] = (0, g.useState)(void 0), W2 = (0, g.useMemo)(() => "logged in" === j2.name ? j2.user.partner : "ENG", [j2]), B2 = "logged in" === j2.name ? j2.user : void 0, [U2, H2] = (0, g.useState)(false), [q2, G2] = (0, g.useState)(), K2 = (0, g.useCallback)(async (e11, t11) => {
      t11 && (sessionStorage.setItem(nH.qp, JSON.stringify(e11)), H2(true), S2({ user: null != B2 ? B2 : {}, source: D.a.DASHBOARD, flowMode: "ai-illustrate" }), await L2("/illustrate/".concat(t11, "?").concat(nQ.vP, "=").concat(nQ.XM.enum.dashboard)), H2(false));
    }, [L2, S2, B2]), Y2 = (0, g.useCallback)((e11) => {
      G2(e11);
    }, []), { addOnData: J2 } = (0, nY.c)(W2, { onError: () => {
      I2({ color: "danger", title: "Unable to fetch add-ons. Please try again later" });
    } }), { isPrime: X2, showPaywallNudge: $2, genAIBalance: Q2, agentsBalance: Z2 } = (0, g.useMemo)(() => {
      let e11 = T2.data, t11 = null == e11 ? void 0 : e11.genAIBalance, n11 = null == e11 ? void 0 : e11.researchBalance, r10 = null == e11 ? void 0 : e11.agentsBalance, a10 = !!t11 && !t11.isUnlimited && t11.usedBalance >= t11.totalBalance, i10 = !!r10 && !r10.isUnlimited && r10.usedBalance >= r10.totalBalance;
      return { isPrime: T2.isSuccess && !!(null == e11 ? void 0 : e11.isPrime), showPaywallNudge: { write: i10, ask: i10, rewrite: a10 }, genAIBalance: t11, researchBalance: n11, agentsBalance: r10 };
    }, [T2]), ee2 = (0, g.useMemo)(() => {
      var e11;
      return null == (e11 = T2.data) ? void 0 : e11.planMachineName;
    }, [T2.data]), { showProUpgrade: et2 } = (0, nJ.F)(j2, Q2), { showProUpgrade: en2 } = (0, nJ.F)(j2, Z2), er2 = lP(X2, $2, { agents: Z2, genAI: Q2 }, ee2, { showAiIllustrate: !(0, l.e)() }, { write: et2, ask: en2 }), ea2 = (0, g.useCallback)(async (e11, t11) => {
      let n11 = t11 ? await N2({ tiptapJson: t11, documentOrigin: "PAPERPAL_DASHBOARD" }) : await P2({ title: "Untitled document" });
      I2({ title: "Document created", color: "success" });
      let r10 = C2 && rz.ot[e11] || e11;
      await L2("/drafts/".concat(n11.documentId, "?tab=").concat(r10, "&isListCollapsed=true").concat(C2 ? "&openFeatureDrawer=true" : ""));
    }, [N2, P2, L2, I2, C2]), ei2 = (0, g.useCallback)(async (e11) => {
      let { text: t11, flow: n11, citationIds: r10, rewriteAction: a10, tiptapJson: i10, hideActiveTab: o10 } = e11, l10 = "plagiarism" !== n11;
      if (u2(l10), "review" === n11 || "ask" === n11 || "write" === n11) {
        let e12 = (null != r10 ? r10 : []).filter((e13) => !!(null == e13 ? void 0 : e13.s3FileId)).map((e13) => {
          var t12, n12;
          return { uploadId: e13.s3FileId, name: null != (t12 = e13.fileName) ? t12 : "File", type: null != (n12 = e13.fileType) ? n12 : "application/octet-stream", resourceType: e13.resourceType, parentItemId: e13.parentItemId };
        });
        "ask" === n11 && t1.Lo.setState({ webSearchEnabled: true }), "write" === n11 && t1.Lo.setState({ webSearchEnabled: false }), (0, ev.bC)({ webSearchEnabled: t1.Lo.getState().webSearchEnabled, uiSurface: iP(n11) }), await (0, ev.bt)(t11, e12.length > 0 ? e12 : void 0), t1.Lo.setState({ activeSessionId: null, messages: [], hasPendingDashboardFiles: e12.length > 0 });
        let a11 = () => S2({ user: null != B2 ? B2 : {}, source: D.a.DASHBOARD, flowMode: n11, intent: o10 ? lT.default : lT[n11] });
        if (C2) {
          a11(), await L2("/ai-agents");
          return;
        }
        try {
          await ea2("agents"), a11();
        } catch (e13) {
          await (0, ev._r)().catch(() => null), t1.Lo.setState({ hasPendingDashboardFiles: false }), console.error(e13), I2({ title: "Unable to create document", color: "danger" });
        } finally {
          u2(false);
        }
        return;
      }
      try {
        var s3, c3;
        l10 && await lz(n11, t11, r10);
        let e12 = null != (c3 = E[null != (s3 = null == a10 ? void 0 : a10.trim().toLowerCase()) ? s3 : n11]) ? c3 : "write";
        await ea2(e12, i10), S2({ user: null != B2 ? B2 : {}, source: D.a.DASHBOARD, flowMode: n11 });
      } catch (e12) {
        l10 && await lO(n11), console.error(e12), I2({ title: "Unable to create document", color: "danger" });
      } finally {
        u2(false);
      }
    }, [ea2, C2, I2, S2, B2]), eo2 = (0, g.useCallback)(() => {
      h2(true);
    }, []);
    (0, g.useEffect)(() => {
      y2.current || (y2.current = true, v2({ type: "view-to-track-paperpal", elementName: "dashboard-prompt-box" }));
    }, [v2]);
    let el2 = (0, g.useCallback)(async (e11) => {
      let { files: t11, flowMode: n11, source: r10 } = e11;
      "chat-pdf" === n11 && (await lz("chat-pdf", void 0, void 0, t11), S2({ user: null != B2 ? B2 : {}, source: D.a.DASHBOARD, flowMode: "chat-pdf" }), await L2("/chat-pdf?source=".concat(r10)));
    }, [L2, S2, B2]), es2 = (0, g.useMemo)(() => lI(w2), [w2]), ec2 = null != (t10 = null == k2 ? void 0 : k2.SHOW_HEALTH_CHECKS_ON_RHS) && t10, ed2 = (0, g.useMemo)(() => ({ importDocumentCtaText: w2("import_document_cta_text", "Import document"), importDocumentCtaTooltipText: w2("import_document_cta_tooltip_text", "Supports .docx (upto 25 MB)"), dragAndDropFilesTextPlagiarism: w2("drag_and_drop_files_text_plagiarism", "Drag & drop files, Max. 25 MB"), upgradeLinkText: w2("upgrade_link_text", "Upgrade"), fewPromptsTryLabel: w2("few_prompts_try_label", "Few prompts to try"), sampleQuestionsTryLabel: w2("sample_questions_try_label", "Sample questions to try"), dragAndDropText: w2("drag_and_drop_text", "Drag & drop "), multipleFilesText: w2("multiple_pdfs_text", "multiple pdfs,"), pdfFileText: w2("pdf_file_text", "pdf file,"), maxWordsTextForPrime: w2("max_words_text_for_prime", "Max. 100 MB, 500 pages"), maxWordsTextForFree: w2("max_words_text_for_free", "Max. 20 MB, 100 pages") }), [w2]), eu2 = (0, g.useRef)(null), ep2 = (0, g.useCallback)((e11) => {
      var t11, n11;
      null == (t11 = eu2.current) || t11.setMessage(e11), null == (n11 = eu2.current) || n11.focusMessage();
    }, []), eh2 = (0, g.useMemo)(() => (0, r.jsx)(nq.l, { ref: eu2, onSubmit: K2, loading: U2, unstyled: true, hideSuggestions: true, onUpgradeIntent: Y2 }), [K2, U2, Y2]);
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(rM, { userDetails: { userName: null == B2 ? void 0 : B2.name }, isV2DashboardEnabled: true }), (0, r.jsx)(d.h, { height: 32 }), (0, r.jsx)(lv, { isLoading: R2 || M2 || U2, isFeatureButtonLoading: c2, onSubmit: ei2, isPrime: X2, showPaywallNudge: $2, authState: j2, onBuyMoreClick: eo2, onUpgradeClick: X2 ? void 0 : x2.open, onFlowModeChange: O2, isChinaUser: s2, user: B2, featureButton: er2, isEssential: "essential" === ee2, onUploadSuccessExternal: el2, promptBoxDesktopHeight: 200, promptBoxMobileHeight: 300, aiIllustrateContent: eh2, illustratePresetPrompts: lS, onIllustratePromptSelect: ep2, uploadButtonText: w2("upload_button_text", "Upload"), labels: ed2, placeholderTextMap: es2, researchPresetPrompts: lD, showHealthChecksOnRhs: ec2 }), (0, r.jsx)(nG.F, { isOpen: !!q2, setOpen: (e11) => {
      e11 || G2(void 0);
    }, intentType: null != (n10 = null == q2 ? void 0 : q2.intentType) ? n10 : "upgrade" }), p2 && J2 && (0, r.jsx)(n0.F, { packs: J2, isOpen: p2, setOpen: h2 }), x2.isOpen && (0, r.jsx)(F.o, { sectionName: "Dashboard Prompt Box - Payment Dialog", children: b2 ? (0, r.jsx)(rF.q, { isChinaUser: b2, onClose: x2.close }) : (0, r.jsx)(n1.p, { fileName: "Document", isChinaUser: b2, onClose: x2.close, source: "dashboard-prompt-box-payment-dialog", coreApi: rC.kg, panelInstructions: { scanInfo: "Get 10,000 words of Reference Checks/month.", additionalInfo: "Unlimited AI Detection scans (deep analysis). Up to 10,000 words/scan.", sampleText: "13 flagged" }, cardHeading: "checks" === z2 ? (0, r.jsxs)(r.Fragment, { children: [w2("upgrade_for_complete_check", "Upgrade to run a complete"), (0, r.jsx)("br", {}), w2("document_health_check_label", "Document Health Check")] }) : void 0, isAiDetection: false }) })] });
  };
  var lB = n(79415), lU = n(83467), lH = n(76268), lq = n(70316), lG = n(70559), lV = n(53191), lK = n(93901), lY = n(35405), lJ = (function(e10) {
    return e10.SKIP = "Skip", e10.DOCUMENT_TAG = "SAMPLE_DOCUMENT", e10;
  })({});
  let lX = () => {
    let { t: e10 } = (0, nX.B)("tips-and-tricks"), { mutateAsync: t10, isLoading: n10 } = (0, rL.$E)(), { push: a10 } = (0, A.useRouter)(), i10 = e10("main_title", "Paperpal Tips & Tricks Guide"), o10 = "".concat(e10("welcome_title", "Welcome to Paperpal!"), " ").concat(e10("welcome_description", "Your reliable, AI-powered workspace to write, edit, and refine academic content\u2014faster and easier."));
    return (0, r.jsx)(lK.A, { documentTitle: i10, snippet: o10, loading: n10, onClick: async () => {
      let e11 = await t10({ title: "Paperpal Tips & Tricks Guide", documentTag: "SAMPLE_DOCUMENT" });
      await a10("/drafts/".concat(e11.documentId, "?action=").concat(lY.a.ADD_SAMPLE_DOCUMENT_TEXT));
    }, documentTag: "SAMPLE_DOCUMENT" });
  }, l$ = (0, q.I4)("span", { variants: { match: { true: { backgroundColor: q.w4.colors.yellow6 } } } }), lQ = (e10) => {
    let { text: t10, search: n10 } = e10, a10 = (0, g.useMemo)(() => {
      if (0 === n10.length) return [t10];
      let e11 = RegExp(n10.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), r10 = t10.search(e11);
      return -1 === r10 ? [t10] : [t10.substring(0, r10), t10.substring(r10, r10 + n10.length), t10.substring(r10 + n10.length, t10.length)];
    }, [t10, n10]);
    return (0, r.jsxs)(r.Fragment, { children: [" ", a10.map((e11, t11) => 0 === e11.length ? (0, r.jsx)(g.Fragment, {}, t11) : (0, r.jsx)(l$, { match: 1 === t11, children: e11 }, t11))] });
  }, lZ = () => {
    let { t: e10 } = (0, nX.B)("tips-and-tricks"), { mutateAsync: t10, isLoading: n10 } = (0, rL.$E)(), { push: a10 } = (0, A.useRouter)(), i10 = e10("main_title", "Paperpal Tips & Tricks Guide"), o10 = async () => {
      let e11 = await t10({ title: i10, documentTag: lJ.DOCUMENT_TAG });
      await a10("/drafts/".concat(e11.documentId, "?action=").concat(lY.a.ADD_SAMPLE_DOCUMENT_TEXT));
    };
    return (0, r.jsxs)("tr", { className: "group border-b border-gray-5 hover:bg-blue-2 odd:bg-white even:bg-gray-2", children: [(0, r.jsx)("td", { className: "w-full max-w-0 px-4 py-3", children: (0, r.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, r.jsx)(e5(), { src: "https://cdn.paperpal.com/assets/images/dashboard/Bulb-illustration.webp", alt: "Document logo", width: 20, height: 20, className: "h-5 w-5 shrink-0" }), (0, r.jsx)("button", { type: "button", disabled: n10, "aria-busy": n10, onClick: o10, className: "min-w-0 flex-1 text-left text-sm md:text-base truncate font-medium text-gray-12 no-underline hover:text-blue-11", children: i10 })] }) }), (0, r.jsx)("td", { className: "w-px whitespace-nowrap px-4 py-3 text-right text-sm text-gray-11 sm:table-cell ", children: (0, r.jsx)("span", { className: "text-xs md:text-sm", children: e10("label_Demo", "Demo") }) })] });
  }, l0 = (e10, t10) => "".concat(e10, " ").concat(t10).concat(1 === e10 ? "" : "s"), l1 = (e10) => {
    let t10 = Math.floor(Math.max(Date.now() - e10, 0) / 36e5);
    if (t10 < 1) return "now";
    if (t10 <= 12) return "".concat(t10, "hr ago");
    let n10 = new Date(e10), r10 = /* @__PURE__ */ new Date();
    return n10.toDateString() === r10.toDateString() ? "Today" : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", ...n10.getFullYear() !== r10.getFullYear() && { year: "numeric" } }).format(n10);
  }, l4 = (e10) => {
    let t10 = Math.max(Date.now() - e10, 0), n10 = Math.floor(t10 / 6e4), r10 = Math.floor(t10 / 36e5), a10 = Math.floor(t10 / 864e5);
    return n10 < 1 ? "Modified just now" : n10 < 60 ? "Modified ".concat(n10, " ").concat(1 === n10 ? "min" : "mins", " ago") : r10 < 24 ? "Modified ".concat(l0(r10, "hour"), " ago") : a10 < 30 ? "Modified ".concat(l0(a10, "day"), " ago") : a10 < 365 ? "Modified ".concat(l0(Math.floor(a10 / 30), "month"), " ago") : "Modified ".concat(l0(Math.floor(a10 / 365), "year"), " ago");
  }, l2 = (e10) => {
    let { documents: t10, search: n10, handleDocumentClick: a10, showSampleRow: i10 = false } = e10, { t: o10 } = (0, nX.B)();
    return (0, r.jsx)("div", { className: "twp w-full overflow-x-auto rounded-xl  bg-white", children: (0, r.jsx)("table", { className: "w-full min-w-[320px] border-collapse text-left", children: (0, r.jsxs)("tbody", { children: [i10 && (0, r.jsx)(lZ, {}), t10.map((e11) => {
      let t11 = e11.title.length > 0 ? e11.title : e11.snippet, i11 = e11.documentTag !== lJ.DOCUMENT_TAG && !e11.isReadOnly, l10 = "TIPTAP" !== e11.editorType ? "/documents/".concat(e11.documentId) : "/drafts/".concat(e11.documentId);
      return (0, r.jsxs)("tr", { className: "group border-b border-gray-5 last:border-b-0 hover:bg-blue-2 odd:bg-white even:bg-gray-2", children: [(0, r.jsx)("td", { className: "w-full max-w-0 px-4 py-3", children: (0, r.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, r.jsx)(eC.I, { name: "file", variant: "duotone", width: 20, height: 20 }), (0, r.jsx)(ax(), { href: l10, className: "min-w-0 flex-1 text-sm md:text-base truncate font-medium text-gray-12 no-underline hover:text-blue-11", children: (0, r.jsx)(lQ, { search: n10, text: t11.length > 0 ? t11 : "Untitled document" }) })] }) }), (0, r.jsxs)("td", { className: "relative w-px whitespace-nowrap px-4 py-3 text-right text-sm text-gray-11 sm:table-cell", children: [i11 && (0, r.jsx)(eG.h, { tipInfo: "Delete", children: (0, r.jsx)("button", { type: "button", "aria-label": o10("delete_document", "Delete document"), onClick: () => a10(e11.documentId), className: "shrink-0 text-xs md:text-sm rounded-md p-1 text-gray-10 md:opacity-0 transition-opacity hover:text-red-9 focus-visible:opacity-100 group-hover:opacity-100 absolute top-[10px] -left-[16px]", children: (0, r.jsx)(eC.I, { name: "trash", variant: "regular" }) }) }), (0, r.jsx)(eG.h, { tipInfo: l4(e11.latestUpdate), children: (0, r.jsx)("span", { className: "text-xs md:text-sm", children: l1(e11.latestUpdate) }) })] })] }, e11.documentId);
    })] }) }) });
  }, l5 = [{ value: "document", label: "Document", icon: "file" }], l6 = (0, q.I4)(iM.A.Popup, { background: q.w4.colors.gray1, border: "1px solid ".concat(q.w4.colors.gray7), boxShadow: "0 4px 16px rgba(0,0,0,0.1)", borderRadius: "6px", padding: "8px 0", minWidth: "220px" }), l3 = (e10) => {
    var t10;
    let { value: n10, onChange: a10 } = e10, { t: i10 } = (0, nX.B)(), o10 = (0, g.useRef)(null), [l10, s2] = (0, g.useState)(false), [c2, d2] = (0, g.useState)("document"), u2 = null != (t10 = l5.find((e11) => e11.value === c2)) ? t10 : l5[0];
    return (0, g.useEffect)(() => {
      let e11 = (e12) => {
        var t11;
        if ("/" !== e12.key || e12.metaKey || e12.ctrlKey) return;
        let n11 = e12.target;
        (null == n11 ? void 0 : n11.isContentEditable) || (null == n11 ? void 0 : n11.tagName) === "INPUT" || (null == n11 ? void 0 : n11.tagName) === "TEXTAREA" || (null == n11 ? void 0 : n11.tagName) === "SELECT" || (e12.preventDefault(), null == (t11 = o10.current) || t11.focus());
      };
      return window.addEventListener("keydown", e11), () => window.removeEventListener("keydown", e11);
    }, []), (0, r.jsxs)("div", { className: "flex items-center w-full h-10 rounded-md border border-solid border-gray-7 bg-gray-1 focus-within:border-blue-9 pr-3", children: [(0, r.jsxs)(iM.A.Root, { open: l10, onOpenChange: s2, children: [(0, r.jsx)(iM.A.Anchor, { children: (0, r.jsxs)("button", { type: "button", "aria-haspopup": "dialog", "aria-expanded": l10, className: "flex items-center gap-2 h-full pl-3 pr-3 border-0 border-r border-solid border-gray-6 bg-transparent cursor-default text-sm font-medium text-gray-12 whitespace-nowrap", children: [(0, r.jsx)(eC.I, { name: u2.icon, variant: "regular", width: 18, height: 18 }), (0, r.jsx)("span", { children: u2.label })] }) }), (0, r.jsx)(l6, { align: "start", sideOffset: 6, children: (0, r.jsxs)("div", { role: "radiogroup", "aria-label": "Search within", children: [(0, r.jsx)("p", { className: "px-3 pb-2 pt-1 text-xs font-medium uppercase tracking-wide text-gray-10", children: i10("search_within", "Search within") }), l5.map((e11) => {
      let t11 = e11.value === c2;
      return (0, r.jsxs)("button", { type: "button", role: "radio", "aria-checked": t11, onClick: () => {
        d2(e11.value), s2(false);
      }, className: "flex w-full items-center gap-3 px-3 py-2 border-0 bg-transparent cursor-pointer text-sm text-left ".concat(t11 ? "text-blue-9 bg-blue-3" : "text-gray-11 hover:bg-gray-2"), children: [(0, r.jsx)("span", { className: "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-solid ".concat(t11 ? "border-blue-9" : "border-gray-8"), children: t11 && (0, r.jsx)("span", { className: "h-2 w-2 rounded-full bg-blue-9" }) }), (0, r.jsx)(eC.I, { name: e11.icon, variant: "regular", width: 16, height: 16 }), (0, r.jsx)("span", { children: e11.label })] }, e11.value);
    })] }) })] }), (0, r.jsxs)("div", { className: "flex flex-1 items-center gap-2 pl-3 h-full text-gray-11", children: [(0, r.jsx)(eC.I, { name: "search", variant: "regular", width: 14, height: 14 }), (0, r.jsx)("input", { ref: o10, autoComplete: "off", "aria-autocomplete": "none", onChange: (e11) => a10(e11.target.value), value: n10, name: "search", placeholder: "Search all documents\u2026", "aria-label": "search", className: "flex-1 h-full min-w-0 bg-transparent border-0 outline-0 ring-0 focus:outline-none focus:ring-offset-0 shadow-none text-sm text-gray-12 placeholder:text-gray-9" })] })] });
  };
  var l8 = (function(e10) {
    return e10.All = "all", e10.Collaborated = "shared", e10;
  })({});
  let l7 = [{ type: "all", label: "All" }, { type: "shared", label: "Shared" }], l9 = (e10) => {
    let { selectedTab: t10, onChange: n10 } = e10, { t: a10 } = (0, nX.B)(), i10 = (e11) => "All" === e11 ? a10("all_documents_label", "All") : "Shared" === e11 ? a10("shared_documents_label", "Shared") : e11;
    return (0, r.jsx)("div", { className: "twp flex items-center gap-2", role: "tablist", children: l7.map((e11) => {
      let { type: a11, label: o10 } = e11, l10 = t10 === a11;
      return (0, r.jsx)("button", { type: "button", role: "tab", "aria-selected": l10, onClick: () => n10(a11), className: "min-w-[44px] min-h-[28px] rounded-md border px-4 py-1 text-sm font-normal leading-tight transition-colors ".concat(l10 ? "border-blue-9 text-blue-9" : "border-gray-5 text-gray-11 hover:border-blue-9 hover:text-blue-9"), children: i10(o10) }, a11);
    }) });
  }, se = { src: "/_next/static/media/sad-paperpal-icon.ac3aca03.svg", height: 73, width: 53, blurWidth: 0, blurHeight: 0 }, st = (e10) => {
    let { selectedTab: t10 } = e10, { t: n10 } = (0, nX.B)();
    return (0, r.jsxs)(X.az, { css: { display: "flex", flexDirection: "column", gap: (0, $.D)(24), alignItems: "center", justifyContent: "center", minHeight: 250 }, children: [(0, r.jsx)(e5(), { priority: true, src: se, height: 73, width: 53, alt: "No documents found illustration" }), (0, r.jsx)(G.P, { size: "big", css: { fontWeight: 500, color: q.w4.colors.gray10 }, children: t10 === l8.Collaborated ? n10("no_shared_documents", "No shared documents yet\u2014share one to start collaborating.") : "No search results found" })] });
  };
  var sn = n(85552);
  n(78623);
  var sr = n(59791), sa = n(91595);
  let si = () => {
    let { mutateAsync: e10, isLoading: t10 } = (0, rL.$E)(), [n10, a10] = (0, g.useState)(false), { showToast: i10 } = (0, _._)(), { push: o10 } = (0, A.useRouter)(), l10 = (0, sa.P)(), { t: s2 } = (0, nX.B)();
    return (0, r.jsxs)("div", { className: "flex items-center gap-2.5 relative flex-row max-sm:min-w-0", children: [(0, r.jsx)(J.$, { color: "secondary", css: { height: (0, $.D)(40), minWidth: 0, borderRadius: (0, $.D)(6), fontSize: (0, $.D)(14), fontWeight: 500, whiteSpace: "nowrap", display: "flex", flex: 1, alignItems: "center", $$borderColor: q.w4.colors.blue9, $$foregroundColor: q.w4.colors.blue9, stroke: q.w4.colors.blue9, "@media (max-width: 639px)": { fontSize: (0, $.D)(12), "&&": { paddingInline: (0, $.D)(8) } } }, leftIcon: (0, r.jsx)(eC.I, { width: 18, name: "IconNewDoc", variant: "regular" }), loading: n10 || t10, onClick: async () => {
      try {
        let t11 = await e10({ title: "Untitled document" });
        a10(true), i10({ title: s2("create_document_success_toast_msg", "Document created"), color: "success" }), l10 && (0, sr.Jl)(t11.documentId), await o10("/drafts/".concat(t11.documentId));
      } catch (e11) {
        (0, sr.Lx)(), console.error(e11), i10({ title: s2("create_document_error_toast_msg", "Unable to create document"), color: "danger" });
      } finally {
        a10(false);
      }
    }, trackingProperties: { CTALabel: "Create New Document", sectionName: "my-documents-section" }, dataId: "New Web Document", children: s2("new_web_doc", "Create New Document") }), (0, r.jsx)(sn.UploadDocumentToEditor, { isFromDashboard: true, isDisabled: n10 || t10, defaultTab: "language", isV2Dashboard: true })] });
  }, so = (e10) => {
    let { count: t10 = 5 } = e10;
    return (0, r.jsx)("div", { className: "twp w-full overflow-x-auto rounded-xl bg-white", "aria-busy": "true", "aria-live": "polite", children: (0, r.jsx)("table", { className: "w-full min-w-[320px] border-collapse text-left", children: (0, r.jsx)("tbody", { children: Array.from({ length: null != t10 ? t10 : 5 }, (e11, t11) => (0, r.jsxs)("tr", { className: "border-b border-gray-5 last:border-b-0 odd:bg-white even:bg-gray-2", children: [(0, r.jsx)("td", { className: "px-4 py-3", children: (0, r.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, r.jsx)("div", { className: "h-5 w-5 shrink-0 animate-pulse rounded bg-gray-5" }), (0, r.jsx)("div", { className: "h-4 w-2/3 animate-pulse rounded bg-gray-5" })] }) }), (0, r.jsx)("td", { className: "hidden px-4 py-3 text-right sm:table-cell", children: (0, r.jsx)("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-gray-5" }) })] }, t11)) }) }) });
  }, sl = () => {
    var e10, t10;
    let [n10, a10] = (0, g.useState)(""), i10 = (0, lU.d)(n10, 500), [o10, l10] = (0, g.useState)(l8.All), { showToast: s2 } = (0, _._)(), { mutateAsync: c2 } = (0, rL.KV)(), u2 = o10 === l8.Collaborated, p2 = (0, lB.k)({ skipReadOnly: false, refetchOnWindowFocus: false, pageSize: 10, searchTerm: i10, isCollaborated: u2 }), { hasNextPage: h2, isFetchingNextPage: m2, fetchNextPage: x2 } = p2, f2 = (0, g.useRef)(null);
    (0, g.useEffect)(() => {
      let e11 = f2.current;
      if (!e11) return;
      let t11 = new IntersectionObserver((e12) => {
        let t12 = e12[0];
        t12 && t12.isIntersecting && h2 && !m2 && x2();
      }, { threshold: 0.1 });
      return t11.observe(e11), () => t11.disconnect();
    }, [h2, m2, x2]);
    let b2 = (0, g.useMemo)(() => {
      var e11, t11;
      return null != (t11 = null == (e11 = p2.data) ? void 0 : e11.pages.flatMap((e12) => e12.content)) ? t11 : [];
    }, [p2.data]), v2 = (0, g.useMemo)(() => b2.some((e11) => e11.documentTag === lJ.DOCUMENT_TAG), [b2]), w2 = "success" === p2.status && 0 === b2.length, y2 = w2 && !!i10, k2 = w2 && o10 === l8.Collaborated && !i10, j2 = !v2 && "loading" !== p2.status && "all" === o10 && !i10, [C2, I2] = (0, g.useState)(false), [S2, D2] = (0, g.useState)(""), { t: T2 } = (0, nX.B)(), A2 = null != (t10 = null == (e10 = b2.find((e11) => e11.documentId === S2)) ? void 0 : e10.title) ? t10 : "", E2 = async () => {
      try {
        await c2(S2);
        let e11 = b2.find((e12) => e12.documentId === S2);
        e11 && s2({ color: "success", title: "".concat(T2("delete_document_success_toast_msg_1", "Document"), " '").concat(e11.title, "' ").concat(T2("delete_document_success_toast_msg_2", "was successfully deleted")) });
      } catch (t11) {
        let e11 = b2.find((e12) => e12.documentId === S2);
        e11 && s2({ color: "warning", title: "".concat(T2("delete_document_error_toast_msg_1", "An error occurred while deleting the document"), " '").concat(e11.title, "' ").concat(T2("delete_document_error_toast_msg_2", "")) }), console.error("Functional error: error while deleting the document", JSON.stringify(t11));
      }
    };
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [(0, r.jsxs)("div", { className: "flex items-center gap-3", children: [(0, r.jsx)("span", { className: "font-medium text-gray-11 text-base", children: T2("label_recent", "Recent") }), (0, r.jsx)(l9, { selectedTab: o10, onChange: l10 })] }), !u2 && (0, r.jsx)(si, {})] }), (0, r.jsx)(d.h, { height: 16 }), (0, r.jsx)(l3, { value: n10, onChange: a10 }), (0, r.jsx)(d.h, { height: 16 }), (y2 || k2) && (0, r.jsx)(st, { selectedTab: o10 }), "loading" === p2.status ? (0, r.jsx)(so, {}) : "error" === p2.status ? (0, r.jsx)(lG.d, { dismiss: p2.refetch, error: Error((0, lH.T)("load your documents")), stats: (0, lq.tX)(), email: "demo.user2@example.test" }) : null, (b2.length > 0 || j2) && (0, r.jsx)(l2, { documents: b2, search: i10, handleDocumentClick: (e11) => {
      D2(e11), I2(true);
    }, showSampleRow: j2 }), (0, r.jsx)("div", { ref: f2, children: m2 && (0, r.jsx)(so, { count: 2 }) }), (0, r.jsx)(lV.K, { title: T2("delete_document", "Delete document"), description: 'Are you sure you want to delete "'.concat(A2.length > 0 ? A2 : "Untitled document", '"? Note: This action cannot be undone.'), confirmCaption: T2("delete_document", "Delete document"), open: C2, close: () => {
      I2(false);
    }, confirmAction: E2 })] });
  };
  var ss = n(39267), sc = n(56551), sd = n(44867), su = n(38062), sp = n(21350);
  let sh = (0, q.I4)("div", { position: "relative", overflow: "hidden", zIndex: 0 }), sm = (0, q.I4)("div", { width: "100%", display: "flex", transition: "transform 0.3s ease-in-out", variants: { activeIndex: { 0: { transform: "translateX(0%)" }, 1: { transform: "translateX(-100%)" } } } }), sg = (0, q.I4)("div", { width: "100%", flex: "0 0 auto" }), sx = (0, q.I4)("div", { display: "flex", justifyContent: "center", gap: (0, $.D)(8), marginTop: "-30px", position: "relative", zIndex: 1 }), sf = (0, q.I4)("button", { width: (0, $.D)(12), height: (0, $.D)(12), borderRadius: "50%", border: "none", cursor: "pointer", backgroundColor: q.w4.colors.blue12, opacity: 0.2, transition: "background-color 0.3s ease", variants: { active: { true: { opacity: 1 } } }, "&:hover": { opacity: 0.6 } }), sb = (e10) => {
    let { t: t10, isOddUserId: n10 } = e10, [a10, i10] = (0, g.useState)(+!!n10), o10 = (0, g.useCallback)(() => {
      i10((e11) => (e11 + 1) % 2);
    }, [2]), l10 = (0, g.useCallback)((e11) => {
      i10(e11);
    }, []);
    return (0, g.useEffect)(() => {
      i10(+!!n10);
    }, [n10]), (0, g.useEffect)(() => {
      let e11 = setInterval(o10, 1e4);
      return () => clearInterval(e11);
    }, [o10, 1e4]), (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(sh, { children: (0, r.jsxs)(sm, { activeIndex: a10, children: [(0, r.jsx)(sg, { children: (0, r.jsx)(sp.s, { tagText: t10("live_demo_tag", "Prime Exclusive"), boldTitle: t10("live_demo_title", "Live Demo"), description: t10("live_demo_description", "Join our live expert session to discover features, tips, and get answers to your doubts!"), buttonWidth: "small", buttonText: t10("live_demo_cta", "Book Now"), bannerTheme: "yellow", bannerImg: "live-demo", link: "https://calendly.com/cactusresearch/paperpal-prime-writing-labs", showCloseIcon: false, trackingName: "live-demo", intent: "live-demo-booking" }) }), (0, r.jsx)(sg, { children: (0, r.jsx)(sp.s, { boldTitle: t10("ondemand_demo_title", "The Ultimate Paperpal Walkthrough"), description: t10("ondemand_demo_description", "Master every tool from language editing to AI-powered Research & Citations."), buttonWidth: "small", buttonText: t10("ondemand_demo_cta", "Get Started"), buttonIcon: "play", bannerTheme: "blueGradient", bannerImg: "ondemand-demo", link: "https://www.youtube.com/watch?v=akBvW4Gd334", showCloseIcon: false, trackingName: "ondemand-demo", intent: "ondemand-demo-play" }) })] }) }), (0, r.jsx)(sx, { children: Array.from({ length: 2 }).map((e11, t11) => (0, r.jsx)(sf, { active: a10 === t11, onClick: () => l10(t11), "aria-label": "Go to slide ".concat(t11 + 1) }, t11)) })] });
  }, sv = (0, q.I4)("div", { minHeight: 140, borderRadius: (0, $.D)(16), backgroundColor: q.w4.colors.gray2, padding: (0, $.D)(16), display: "grid", gridTemplateColumns: "max-content auto", gridTemplateRows: "auto auto 1fr", gap: (0, $.D)(2), variants: { size: { collapsed: { gridTemplateColumns: "auto auto" } } } }), sw = (0, q.I4)("div", { display: "flex", alignItems: "center", flexWrap: "wrap", gap: (0, $.D)(10), gridRow: 2, gridColumn: 1, position: "relative", "& > button": { width: "100%", borderColor: q.w4.colors.blue9, color: q.w4.colors.blue9, boxShadow: "none", paddingInline: (0, $.D)(10), whiteSpace: "nowrap", "@md": { fontSize: (0, $.D)(15), paddingInline: (0, $.D)(6) } } }), sy = (0, q.I4)("div", { gridRow: 1, gridColumn: 1, marginBottom: (0, $.D)(4), fontStyle: "italic" }), sk = () => {
    let { mutateAsync: e10, isLoading: t10 } = (0, rL.$E)(), [n10, a10] = (0, g.useState)(false), { showToast: i10 } = (0, _._)(), { push: o10 } = (0, A.useRouter)(), l10 = (0, sa.P)(), { t: s2 } = (0, nX.B)();
    return (0, r.jsxs)(sv, { size: { "@sm": "collapsed", "@md": "collapsed", "@lg": "collapsed" }, children: [(0, r.jsx)(sy, { children: (0, r.jsx)(G.P, { size: "small", children: s2("start_new_text", "Start New") }) }), (0, r.jsxs)(sw, { children: [(0, r.jsx)(J.$, { color: "secondary", leftIcon: (0, r.jsx)(eC.I, { width: 18, name: "Plus", variant: "regular" }), size: "medium", loading: n10 || t10, onClick: async () => {
      try {
        let t11 = await e10({ title: "Untitled document" });
        a10(true), i10({ title: s2("create_document_success_toast_msg", "Document created"), color: "success" }), l10 && (0, sr.Jl)(t11.documentId), await o10("/drafts/".concat(t11.documentId));
      } catch (e11) {
        (0, sr.Lx)(), console.error(e11), i10({ title: s2("create_document_error_toast_msg", "Unable to create document"), color: "danger" });
      } finally {
        a10(false);
      }
    }, trackingProperties: { CTALabel: "Create New Document", sectionName: "my-documents-section" }, dataId: "Create New Document", children: s2("new_web_doc", "Create New Document") }), (0, r.jsx)(sn.UploadDocumentToEditor, { isFromDashboard: true, isDisabled: n10 || t10, defaultTab: "language" })] })] });
  }, sj = (e10) => {
    let { documents: t10, search: n10, handleDocumentClick: a10 } = e10;
    return (0, r.jsx)(r.Fragment, { children: t10.map((e11) => (0, r.jsx)(ax(), { href: "TIPTAP" !== e11.editorType ? "/documents/".concat(e11.documentId) : "/drafts/".concat(e11.documentId), legacyBehavior: true, passHref: true, children: (0, r.jsx)(lK.A, { documentTitle: (0, r.jsx)(lQ, { search: n10, text: e11.title.length > 0 ? e11.title : e11.snippet }), snippet: (0, r.jsx)(lQ, { search: n10, text: e11.snippet.length > 0 ? e11.snippet : "No text" }), lastEdited: new Date(e11.latestUpdate), onDelete: () => a10(e11.documentId), id: e11.documentId, hideOptionMenu: (null == e11 ? void 0 : e11.documentTag) === lJ.DOCUMENT_TAG, documentTag: e11.documentTag, isReadOnly: e11.isReadOnly }) }, e11.documentId)) });
  }, sC = (0, q.I4)("div", { display: "grid", gridTemplateColumns: "repeat(3, minmax(200px, 1fr))", gridGap: (0, $.D)(20), alignItems: "stretch", variants: { size: { small: { gridTemplateColumns: "repeat(1, minmax(200px, 1fr))" }, medium: { gridTemplateColumns: "repeat(2, minmax(200px, 1fr))" } } } }), sI = (0, q.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: (0, $.D)(12) }), sS = (0, q.I4)("div", { position: "relative" }), sD = (0, q.I4)("div", { position: "absolute", right: 12, color: q.w4.colors.gray10, top: "50%", transform: "translateY(-50%)" }), sT = (0, q.I4)(sd.pd, { padding: "7px 12px", boxShadow: "none", "@sm": { width: "167px" } }), s_ = (0, q.I4)(G.H1, { fontFamily: q.w4.fonts.sansSerif, fontSize: (0, $.D)(20), lineHeight: (0, $.D)(24), fontWeight: q.w4.fontWeights.medium }), sA = (0, q.I4)("div", { display: "flex", alignItems: "center", gap: (0, $.D)(20) }), sE = (0, q.I4)(su.o, { minWidth: "44px", border: "1px solid ".concat(q.w4.colors.gray6), padding: "7px 12px", borderRadius: 6, fontWeight: q.w4.fontWeights.medium, "&: hover": { border: "1px solid ".concat(q.w4.colors.blue11) }, variants: { selected: { true: { color: q.w4.colors.blue11, backgroundColor: q.w4.colors.blue2, border: "1px solid ".concat(q.w4.colors.blue11), "&::before": { display: "none" } } } } }), sP = (0, q.I4)("div", { padding: (0, $.D)(20), textAlign: "center", color: q.w4.colors.gray10 }), sR = () => {
    var e10, t10;
    let [n10, a10] = (0, g.useState)(""), i10 = (0, lU.d)(n10, 500), [o10, l10] = (0, g.useState)(l8.All), { showToast: s2 } = (0, _._)(), { mutateAsync: c2 } = (0, rL.KV)(), { authState: u2 } = (0, m.Z)(), p2 = o10 === l8.Collaborated, h2 = (0, lB.k)({ skipReadOnly: false, refetchOnWindowFocus: false, pageSize: 10, searchTerm: i10, isCollaborated: p2 }), { hasNextPage: x2, isFetchingNextPage: f2, fetchNextPage: b2 } = h2, v2 = (0, g.useRef)(null);
    (0, g.useEffect)(() => {
      let e11 = v2.current;
      if (!e11) return;
      let t11 = new IntersectionObserver((e12) => {
        let t12 = e12[0];
        t12 && t12.isIntersecting && x2 && !f2 && b2();
      }, { threshold: 0.1 });
      return t11.observe(e11), () => t11.disconnect();
    }, [x2, f2, b2]);
    let w2 = (0, g.useMemo)(() => {
      var e11, t11;
      return null != (t11 = null == (e11 = h2.data) ? void 0 : e11.pages.flatMap((e12) => e12.content)) ? t11 : [];
    }, [h2.data]), y2 = "logged in" === u2.name ? u2.user.ssoUserId : void 0, k2 = (0, g.useMemo)(() => !!y2 && !isNaN(y2) && y2 % 2 == 1, [y2]), j2 = (0, g.useMemo)(() => w2.some((e11) => e11.documentTag === lJ.DOCUMENT_TAG), [w2]), C2 = "success" === h2.status && 0 === w2.length && !!i10, [I2, S2] = (0, g.useState)(false), [D2, T2] = (0, g.useState)(""), { t: A2 } = (0, nX.B)(), E2 = (0, n5.l)(0, "my-drafts"), P2 = (0, g.useMemo)(() => {
      var e11;
      return E2.isSuccess && (null == (e11 = E2.data) ? void 0 : e11.isPrime);
    }, [E2]), R2 = (0, sc.af)(), N2 = (0, g.useMemo)(() => j2 ? 2 : p2 ? 3 : 1, [j2, p2]), M2 = (P2 || R2) && "loading" !== h2.status && w2.length > 0, L2 = (e11) => {
      T2(e11), S2(true);
    }, F2 = null != (t10 = null == (e10 = w2.find((e11) => e11.documentId === D2)) ? void 0 : e10.title) ? t10 : "", z2 = async () => {
      try {
        await c2(D2);
        let e11 = w2.find((e12) => e12.documentId === D2);
        e11 && s2({ color: "success", title: "".concat(A2("delete_document_success_toast_msg_1", "Document"), " '").concat(e11.title, "' ").concat(A2("delete_document_success_toast_msg_2", "was successfully deleted")) });
      } catch (t11) {
        let e11 = w2.find((e12) => e12.documentId === D2);
        e11 && s2({ color: "warning", title: "".concat(A2("delete_document_error_toast_msg_1", "An error occurred while deleting the document"), " '").concat(e11.title, "' ").concat(A2("delete_document_error_toast_msg_2", "")) }), console.error("Functional error: error while deleting the document", JSON.stringify(t11));
      }
    }, O2 = (0, g.useCallback)((e11) => "All" === e11 ? A2("all_documents_label", "All") : "Shared" === e11 ? A2("shared_documents_label", "Shared") : e11, [A2]);
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(s_, { children: A2("my_documents", "My documents") }), (0, r.jsx)(d.h, { height: 12 }), (0, r.jsxs)(sI, { children: [(0, r.jsx)(sA, { children: (0, r.jsx)(su.o, { css: { ">div": { padding: 0, gap: (0, $.D)(8), "&:before": { display: "none" } } }, children: (0, r.jsx)(su.f, { children: l7.map((e11) => {
      let { type: t11, label: n11 } = e11;
      return (0, r.jsx)(sE, { onClick: () => l10(t11), selected: o10 === t11, children: O2(n11) }, t11);
    }) }) }) }), (0, r.jsxs)(sS, { children: [(0, r.jsx)(sT, { autoComplete: "off", "aria-autocomplete": "none", noError: true, onChange: (e11) => a10(e11.target.value), value: n10, name: "search", placeholder: A2("search", "Search"), "aria-label": "search" }), (0, r.jsx)(sD, { children: (0, r.jsx)(eC.I, { width: 18, name: "search", variant: "solid" }) })] })] }), (0, r.jsx)(d.h, { height: 24 }), C2 && (0, r.jsx)(st, { selectedTab: o10 }), "loading" === h2.status ? (0, r.jsx)(ss.w, {}) : "error" === h2.status ? (0, r.jsx)(lG.d, { dismiss: h2.refetch, error: Error((0, lH.T)("load your documents")), stats: (0, lq.tX)(), email: "demo.user2@example.test" }) : null, (0, r.jsxs)(sC, { size: { "@sm": "small", "@md": "medium" }, children: [!p2 && (0, r.jsx)(sk, {}), !j2 && "loading" !== h2.status && "all" === o10 && !C2 && (0, r.jsx)(lX, {}), (0, r.jsx)(sj, { documents: w2.slice(0, N2), search: i10, handleDocumentClick: L2 })] }), w2.length > N2 && !P2 && (0, r.jsx)(d.h, { height: 24 }), M2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(d.h, { height: 24 }), (0, r.jsx)(sb, { t: A2, isOddUserId: k2 }), (0, r.jsx)(d.h, { height: 40 })] }) : (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(d.h, { height: 24 }), (0, r.jsx)(sp.s, { boldTitle: A2("ondemand_demo_title", "The Ultimate Paperpal Walkthrough"), description: A2("ondemand_demo_description", "Master every tool from language editing to AI-powered Research & Citations."), buttonWidth: "small", buttonText: A2("ondemand_demo_cta", "Get Started"), buttonIcon: "play", bannerTheme: "blueGradient", bannerImg: "ondemand-demo", link: "https://www.youtube.com/watch?v=akBvW4Gd334", showCloseIcon: false, trackingName: "ondemand-demo", intent: "ondemand-demo-play" }), (0, r.jsx)(d.h, { height: 40 })] }), w2.length > N2 && (0, r.jsx)(sC, { size: { "@sm": "small", "@md": "medium" }, children: (0, r.jsx)(sj, { documents: w2.slice(N2), search: i10, handleDocumentClick: L2 }) }), (0, r.jsx)(sP, { ref: v2, children: f2 ? A2("loading_more", "Loading more...") : "" }), (0, r.jsx)(lV.K, { title: A2("delete_document", "Delete document"), description: 'Are you sure you want to delete "'.concat(F2.length > 0 ? F2 : "Untitled document", '"? Note: This action cannot be undone.'), confirmCaption: A2("delete_document", "Delete document"), open: I2, close: () => {
      S2(false);
    }, confirmAction: z2 })] });
  };
  var sN = n(55623), sM = n(12399), sL = n(66921), sF = n(10332), sz = n(30574), sO = n(68315), sW = n(46694), sB = n(10240), sU = n(81215), sH = n.n(sU), sq = n(73951), sG = n(47369), sV = n(65045), sK = n(45293);
  let sY = sH()(() => Promise.resolve().then(n.bind(n, 75593)).then((e10) => e10.ReactivatePrimeBanner), { loadableGenerated: { webpack: () => [75593] } }), sJ = { variants: { isMobile: { true: { padding: "0px" } } }, color: q.w4.colors.blue12, padding: "3px 14px" }, sX = (0, q.I4)(J.$, sJ), s$ = () => {
    var e10, t10, n10, a10, l10, s2;
    let { authState: c2 } = (0, m.Z)(), d2 = (0, n5.l)(0, "subscription-status-draft"), u2 = d2.data, { showSchedulePitch: p2 } = (0, sW.zb)(), { shouldUpgrade: h2, shouldMultiYearUpgrade: x2 } = (0, rj.V)(), f2 = (0, eR.Yq)({ purchaseCurrency: null != (n10 = null == u2 ? void 0 : u2.purchaseCurrency) ? n10 : void 0, couponType: h2 ? "upgrade" : void 0, authState: c2 }), b2 = f2.data, v2 = f2.isLoading, w2 = (0, g.useMemo)(() => {
      var e11;
      return null != (e11 = null == b2 ? void 0 : b2.partnerId) ? e11 : "ENG";
    }, [b2]), y2 = (0, g.useMemo)(() => p2(w2), [w2, p2]), { data: k2 } = (0, sM.s)({ enabled: y2 }), { showPaymentFailedNudge: j2, handleUpdatePaymentDetails: C2, isLoadingBillingPortalLink: I2 } = (0, rf.B)({ partnerId: w2 }), { trackCommonEvent: S2 } = (0, o._)(), [D2, T2] = (0, g.useState)(false), _2 = d2.isSuccess ? u2.planMachineName : "essential", A2 = d2.isSuccess && "essential" === u2.planMachineName, { isMobileWeb: E2 } = (0, i.m)(), P2 = (0, sF.y)(), R2 = (0, g.useMemo)(() => E2 || P2, [E2, P2]), N2 = (0, g.useMemo)(() => {
      var e11;
      return null != (e11 = null == u2 ? void 0 : u2.showReactivateBanner) && e11;
    }, [null == u2 ? void 0 : u2.showReactivateBanner]), M2 = (0, g.useMemo)(() => {
      var e11;
      return (null == u2 ? void 0 : u2.planMachineName) === (null == b2 || null == (e11 = b2.legacyAnnualPackage) ? void 0 : e11.name);
    }, [null == u2 ? void 0 : u2.planMachineName, null == b2 || null == (e10 = b2.legacyAnnualPackage) ? void 0 : e10.name]), L2 = (0, rv.z)({ data: b2, isLegacyAnnualPlan: M2 }), F2 = (0, g.useMemo)(() => {
      if (!b2) return [];
      if (!x2) return Object.values(b2.Packs || {});
      let e11 = [L2.twoYearPack, L2.threeYearPack].filter(Boolean);
      return e11.some((e12) => e12.offer) ? e11 : Object.values(b2.Packs || {});
    }, [b2, L2, x2]), z2 = (0, g.useMemo)(() => F2.some((e11) => e11.offer), [F2]), { handleClose: O2 } = (0, sL.e)(rz.z1);
    (0, g.useEffect)(() => {
      let e11 = setTimeout(() => {
        var e12;
        let t11;
        rw.gh.includes(_2) && S2({ type: "view-to-track-paperpal", elementName: "monthly-to-annual-button" }, { intent: "upsell-view" }), _2 === (null == b2 || null == (e12 = b2.quaterlyPackage) ? void 0 : e12.name) && S2({ type: "view-to-track-paperpal", elementName: "quarterly-to-annual-button" }, { intent: "upsell-view" }), p2(w2) && !D2 && S2({ type: "view-to-track-paperpal", elementName: "schedule-subscription-button" }, { intent: "upgrade-view" });
      }, 2e3);
      return () => {
        clearTimeout(e11);
      };
    }, [_2, S2, d2, D2, w2]), (0, g.useEffect)(() => {
      if (y2) {
        var e11;
        (null == k2 || null == (e11 = k2.upcoming_subscription) ? void 0 : e11.pack_machine_name) && T2(true);
      }
    }, [y2, k2]);
    let W2 = (0, rb.u)({ planMachineName: _2, packageData: b2, isPrime: null == u2 ? void 0 : u2.isPrime });
    if (!b2 || !u2 || v2 || !W2) return (0, r.jsx)(sG.Y, { css: { display: "flex", justifyContent: "center", alignItems: "center" }, children: (0, r.jsx)(eO.y, { size: 32, color: q.w4.colors.gray8 }) });
    let { monthlyPackage: B2, threeYearPackage: U2 } = b2, H2 = null != (a10 = u2.purchaseCurrencySymbol) ? a10 : B2.priceSymbol, G2 = rk.d3[null != (l10 = null == (t10 = u2.purchaseCurrency) ? void 0 : t10.toUpperCase()) ? l10 : ""], V2 = (0, sV.d)(W2, U2);
    if (!A2 && j2) return (0, r.jsx)(sz.I, { type: sz.E.BANNER, handleUpdatePaymentDetails: C2, isLoading: I2 });
    if (N2) return (0, r.jsx)(sY, { subscriptionExpiresAt: null == u2 ? void 0 : u2.expiresAt, showOfferCountdown: true, isUpiMandateCancellation: null != (s2 = null == u2 ? void 0 : u2.isUpiMandateCancellation) && s2, bannerType: E2 ? sB.YI.SMALL_BANNER : sB.YI.DEFAULT, onClose: O2 });
    let K2 = (0, r.jsx)(sO.V, { variant: sO.u.TopBanner, content: (0, r.jsxs)(r.Fragment, { children: ["Lock in 3 years of writing support and save up to", " ", H2, V2.toLocaleString(G2), " compared to current plan\u2014no price hikes, better long term value."] }), children: (0, r.jsx)(sX, { size: R2 ? "small" : "medium", isMobile: E2, color: "tertiary", rightIcon: (0, r.jsx)(e5(), { alt: "Plans", src: sq.A, width: 24, height: 22 }), href: "/plans", id: "upgrade_to_3_year_plan", trackingName: "annual_to_3_year_plan", trackingProperties: { intent: "upgrade-intent" }, children: "Switch now" }) });
    return !A2 && rw.kT.includes(_2) && h2 && !z2 ? K2 : z2 ? (0, r.jsx)("div", { className: "flex justify-end items-center flex-col", children: (0, r.jsx)(sK.F, {}) }) : null;
  };
  var sQ = n(98120);
  let sZ = () => {
    (0, x.rX)("dashboard");
    let { isMobileWeb: e10 } = (0, i.m)(), { authState: t10 } = (0, m.Z)(), n10 = (0, sQ.L)(), p2 = (0, rO.M)(), f2 = (0, l.e)(), { data: b2, isFetching: v2 } = (0, a.w)({ enabled: "logged in" === t10.name }), { trackCommonEvent: w2 } = (0, o._)(), y2 = (0, g.useRef)(false);
    return (0, g.useEffect)(() => {
      !y2.current && (null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED) && (y2.current = true, w2({ type: "view-to-track-paperpal", elementName: "ai-dashboard-revamp-view", sectionName: "ai-dashboard" }));
    }, [null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED]), (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(h(), { children: (0, r.jsx)("title", { children: "Paperpal" }) }), (0, r.jsx)(s.FD, { isChinaUser: p2 }), (0, r.jsx)(c.h, { isChinaUser: p2 }), "logged in" !== t10.name || f2 || v2 ? null : (null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED) ? (0, r.jsx)(s$, {}) : (0, r.jsx)(sN.x4, {}), (0, r.jsx)(sG.Y, { isRevampEnabled: !!(null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED), children: "logging in" === t10.name || "checking if logged in" === t10.name || v2 ? (0, r.jsx)(ss.w, {}) : "logged in" === t10.name ? (0, r.jsxs)(r.Fragment, { children: [(null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED) ? (0, r.jsx)(lW, { isChinaUser: p2 }) : (0, r.jsx)(r7, { isChinaUser: p2 }), (0, r.jsx)(d.h, { height: (null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED) ? e10 ? 40 : 20 : 70 }), (null == b2 ? void 0 : b2.IS_DASHBOARD_REVAMP_ENABLED) ? (0, r.jsx)(sl, {}) : (0, r.jsx)(sR, {}), (0, r.jsx)(u.e, { metadataState: { name: "success", app: "paperpal-edit-for-web", version: "5.80.5", webOrigin: "https://edit.paperpal.com" }, api: rC.kg, sessionId: n10.sessionId, isOutsideDocument: true })] }) : null })] });
  };
}, 7109: () => {
}, 7578: (e, t, n) => {
  "use strict";
  n.d(t, { Bg: () => m, JR: () => i, Jc: () => h, Jm: () => u, Ki: () => l, O1: () => d, QB: () => j, RY: () => w, R_: () => g, Ri: () => b, Uz: () => s, Wf: () => y, YZ: () => o, gl: () => k, hI: () => f, jb: () => v, oG: () => c, r9: () => x });
  var r = n(11445), a = n(69144);
  let i = r.z.object({ pdfUrl: r.z.string(), markdownFileUrl: r.z.string().optional(), ttl: r.z.number().optional(), csl: a.G.optional(), title: r.z.string(), multiChatPdf: r.z.boolean().optional().default(true), type: r.z.string().optional().default("pdf"), documentId: r.z.string(), conversationId: r.z.string(), userCitationId: r.z.number(), selected: r.z.boolean().optional().default(false), loading: r.z.boolean().optional().default(false), error: r.z.boolean().optional().default(false), errorMessage: r.z.string().optional(), uploadId: r.z.string().optional() }), o = r.z.array(i).transform((e2) => e2.map((e3) => ({ ...e3, selected: true }))), l = r.z.object({ usedBalance: r.z.number(), totalBalance: r.z.number(), wordCount: r.z.number(), daysForRefill: r.z.number(), paidUser: r.z.boolean() }), s = r.z.object({ fileUploadCap: r.z.number(), dailyFileUploadCap: r.z.number(), monthlyFileUploadCap: r.z.number(), monthlyFileUploadBalance: r.z.number(), pageLimitPerFile: r.z.number(), fileSizeLimit: r.z.number(), aiWordsLimit: r.z.number(), aiWordsUsed: r.z.number(), aiWordsCap: r.z.string().optional().default("1,200"), aiWordsProcessed: r.z.string().optional().default("0"), isFirstTimeChatPdfUser: r.z.boolean().optional().default(true) }), c = s.extend({ isPrimeUser: r.z.boolean() }), d = r.z.object({ balanceDto: l, title: r.z.string(), primeUser: r.z.boolean(), userTier: r.z.enum(["free", "prime", "pro"]).optional().default("free"), multiChatPdf: r.z.boolean(), isSampleConversation: r.z.boolean().optional().default(false), stats: s }), u = "Files uploaded successfully. Let's get started.", p = function(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "iso";
    if (!e2) return "N/A";
    try {
      let n2 = new Date(e2);
      if (isNaN(n2.getTime())) return "N/A";
      let r2 = n2.getFullYear(), a2 = (n2.getMonth() + 1).toString().padStart(2, "0"), i2 = n2.getDate().toString().padStart(2, "0");
      if ("iso" === t2) return "".concat(r2, "-").concat(a2, "-").concat(i2);
      let o2 = n2.toLocaleString("en-US", { month: "short" }), l2 = r2.toString().slice(-2);
      return "".concat(i2, " ").concat(o2, " \u2018").concat(l2);
    } catch (e3) {
      return "N/A";
    }
  }, h = (e2) => e2.map((e3) => ({ id: e3.conversationId, title: e3.title || "Chat ".concat(e3.conversationId), sources: "".concat(e3.fileCount, " source").concat(e3.fileCount > 1 ? "s" : ""), lastUsed: p(e3.lastUsed), conversationId: e3.conversationId })), m = (e2) => e2.map((e3) => ({ id: e3.documentId, title: e3.title || "Untitled File", lastUsed: "Modified : ".concat(p(e3.lastUsed, "short")), type: e3.type || "PDF" })), g = (e2) => Array.isArray(e2) && e2.every((e3) => "object" == typeof e3 && null !== e3 && "citationId" in e3), x = (e2) => "object" == typeof e2 && null !== e2 && "pages" in e2, f = (e2) => "sources" in e2 && "lastUsed" in e2 && !("type" in e2), b = (e2) => "type" in e2 && "lastUsed" in e2, v = ["PAPERPAL_DOCUMENT", "CITATION_WITH_ATTACHMENT", "CITATION"], w = ["application/pdf"], y = ["CITATION_WITH_ATTACHMENT", "PDF"], k = { chats: { columns: [{ key: "title", label: "Title" }, { key: "sources", label: "Source(s)", width: "160px" }, { key: "lastUsed", label: "Last updated" }], gridTemplate: "32px minmax(180px, 1fr) 160px 180px" }, library: { columns: [{ key: "title", label: "Title" }], gridTemplate: "32px minmax(320px, 1fr) 1fr 1fr" } }, j = { library: [{ value: "title", label: "Title" }, { value: "addedDate", label: "Added Date" }, { value: "updatedAt", label: "Modified Date" }], chats: [{ value: "title", label: "Title" }, { value: "fileCount", label: "Source" }, { value: "updatedAt", label: "Last updated" }] };
}, 8207: (e, t, n) => {
  "use strict";
  n.d(t, { l: () => A, Z: () => N });
  var r = n(80263), a = n(77205), i = n(72171), o = n(77651), l = n(50692), s = n(14594), c = n(16669), d = n(53239), u = n(22674), p = n(73180), h = n(77140), m = n(75385), g = n(57402), x = n(68857), f = n(31030), b = n(47549), v = n(82492), w = n(78895), y = n(8668), k = n(10985);
  function j() {
    let { isPaid: e2, isResolved: t2 } = (0, y.L)();
    return !t2 || e2 ? null : (0, r.jsx)("img", { src: k.Y, alt: "Prime", width: 16, height: 16, className: "shrink-0" });
  }
  var C = n(5795), I = n(90425), S = n(98414);
  let D = { duration: 0.22, ease: [0.4, 0, 0.2, 1] };
  function T(e2) {
    let { isExpanded: t2, visibleChips: n2, hiddenChips: a2, children: i2 } = e2, o2 = (0, d.useRef)(null), l2 = (0, d.useRef)(null), [s2, c2] = (0, d.useState)(), u2 = (0, C.I)(), p2 = u2 ? { duration: 0 } : D, h2 = (0, d.useRef)(false);
    (0, d.useEffect)(() => {
      h2.current = t2;
    }, [t2]), (0, d.useEffect)(() => {
      let e3 = l2.current;
      if (!e3) return;
      let t3 = new ResizeObserver(() => c2(e3.offsetHeight));
      return t3.observe(e3), () => t3.disconnect();
    }, []), (0, d.useLayoutEffect)(() => {
      l2.current && c2(l2.current.offsetHeight);
    }, [t2]);
    let m2 = (0, d.useRef)(false);
    return (0, d.useEffect)(() => {
      m2.current = void 0 !== s2;
    }, [s2]), (0, r.jsx)(I.P.div, { ref: o2, initial: false, animate: { height: null != s2 ? s2 : "auto" }, transition: m2.current ? p2 : { duration: 0 }, onAnimationComplete: () => {
      if (h2.current) {
        h2.current = false;
        let e3 = o2.current, t3 = null == e3 ? void 0 : e3.closest("[".concat(b.tG, "]"));
        e3 && t3 && t3.scrollBy({ top: (0, b.Ap)(e3.getBoundingClientRect(), t3.getBoundingClientRect()), behavior: u2 ? "auto" : "smooth" });
      }
    }, style: { overflow: "hidden" }, children: (0, r.jsxs)(_, { ref: l2, css: { position: "relative" }, children: [n2, (0, r.jsx)(S.N, { initial: false, mode: "popLayout", children: t2 && a2.map((e3) => (0, r.jsx)(I.P.div, { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.96 }, transition: p2, style: { display: "flex" }, children: e3 }, e3.key)) }), i2] }) });
  }
  let _ = (0, c.I4)("div", { display: "flex", flexWrap: "wrap", gap: (0, l.D)(8) });
  var A = (function(e2) {
    return e2.TRANSLATE = "Translate", e2;
  })({});
  let E = function() {
    for (var e2 = arguments.length, t2 = Array(e2), n2 = 0; n2 < e2; n2++) t2[n2] = arguments[n2];
    return t2.map((e3) => ({ token: e3, whenEmpty: "ask" }));
  }, P = [{ label: "Rewrite", icon: { name: "arrowRepeat", variant: "regular" }, requiresSelection: true, visibleCount: 7, actions: [{ label: "Make academic", prompt: "Make this text sound more academic" }, { label: "Paraphrase", prompt: "Paraphrase this text" }, { label: "Improve Fluency", prompt: "Improve the fluency and readability of this text" }, { label: "Simplify", prompt: "Rewrite to simplify this text further" }, { label: "Trim 15%", prompt: "Make a slight word count reduction" }, { label: "Trim 25%", prompt: "Make a moderate word count reduction" }, { label: "Trim 30%", prompt: "Make a significant word count reduction" }, { label: "Creative Tone", prompt: "Rewrite this text with a creative tone" }, { label: "Professional Tone", prompt: "Make it sound professional" }, { label: "Persuasive Tone", prompt: "Make this text sound persuasive" }] }, { label: "Research", displayLabel: "Research", icon: { name: "microscope", variant: "regular" }, note: { prefix: "Searches", emphasis: "300M+", text: "scholarly works", href: "https://paperpal.com/academy/guides/research-agent" }, fillOnly: true, enablesWebSearch: true, visibleCount: 4, actions: [{ label: "Reference-supported answers", prompt: f.GN, highlight: E("[Type or paste your research question here]") }, { label: "Latest research", prompt: f.$Z, highlight: E("[Type or paste your research topic here]") }, { label: "Foundational papers", prompt: f.hN, highlight: E("[Type or paste your research topic here]") }, { label: "Literature review", prompt: f.k, highlight: E("[Type or paste your literature review topic here]") }, { label: "Missing citations", prompt: f._l, fillOnly: false, requiresWordCount: true }, { label: "Best papers", prompt: f.ux, highlight: E("[Type or paste your research topic here]") }, { label: "Support Claim", prompt: f.sm, highlight: E("[Type/paste your text here OR select text in your document]"), usesSelection: true }] }, { label: "Checks", icon: { name: "ballotCheck", variant: "regular" }, actions: [{ label: "Grammar", prompt: "Check the attached document for language and grammar to identify and fix language issues.", attachment: { docxOnly: true, emptyDocumentTitle: "This prompt requires an attached DOCX file", emptyDocumentBody: "Attach a DOCX file to check its language and grammar.", editorPrompt: "Check my document for language and grammar to identify and fix language issues." } }, { label: "Plagiarism", prompt: "Check the attached document for plagiarism and text similarity against published sources.", attachment: { emptyDocumentTitle: "This prompt requires an attached file", emptyDocumentBody: "Attach a DOCX or PDF file to check it for plagiarism.", editorPrompt: "Check my document for plagiarism and text similarity against published sources." } }, { label: "AI Detection", prompt: "Perform an AI detection analysis on the attached document to check for signs of AI-generated content.", attachment: { docxOnly: true, emptyDocumentTitle: "This prompt requires an attached DOCX file", emptyDocumentBody: "Attach a DOCX file to check it for AI-generated content.", editorPrompt: "Perform an AI detection analysis on my document to check for signs of AI-generated content." } }, { label: "Reference checks", prompt: "Run a dedicated reference checks for the attached document.", paidFeature: true, attachment: { emptyDocumentTitle: "This prompt requires an attached file", emptyDocumentBody: "Attach a DOCX or PDF file to run reference checks on it.", editorPrompt: "Run a dedicated reference checks for my document." } }] }, { label: "AI Review", displayLabel: "AI Review", icon: { name: "memoCircleCheck", variant: "regular" }, requiresWordCount: true, visibleCount: 4, actions: [{ label: "Supervisor feedback", prompt: f.qZ }, { label: "Flow, structure, redundancy", prompt: f.UC }, { label: "Missing citations", prompt: f._l, enablesWebSearch: true }, { label: "Scientific Soundness", prompt: "Check the scientific soundness of the document and provide detailed feedback" }, { label: "Missing sections", prompt: "Identify any missing sections or gaps in the document structure" }, { label: "Section-wise Strengths, Weaknesses, and Critical Flaws", prompt: f.Pu }, { label: "Are Conclusions supported by Results?", prompt: f.ty }, { label: "Expert Peer Reviewer Feedback (Journal-Style)", prompt: "Provide expert peer reviewer feedback in journal style for the document" }] }, { label: "Translate", icon: { name: "language", variant: "regular" }, kind: "translate", actions: [] }, { label: "Generate", icon: { name: "hatWizard", variant: "regular" }, requiresWordCount: true, visibleCount: 6, actions: [{ label: "Outline", prompt: f.CX, highlight: E("[enter your article type]", "[describe your topic]"), fillOnly: true, enablesWebSearch: true }, { label: "Introduction", prompt: f.IL, highlight: E("[enter your topic]"), fillOnly: true, enablesWebSearch: true }, { label: "Grant Proposal", prompt: f.JV, highlight: E("[enter your topic here]", "[list your funding agency here]"), fillOnly: true, enablesWebSearch: true }, { label: "Case Report", prompt: f.lv, highlight: E("[describe the clinical condition briefly]", "[name the target journal here]"), fillOnly: true, enablesWebSearch: true }, { label: "Title", prompt: "Read my full document and suggest 5 clear, accurate, and engaging titles for my document." }, { label: "Abstract", prompt: "Read my full document and write a structured abstract with the background, objective, methods, results, and conclusion." }, { label: "Keywords", prompt: "Suggest 5-10 representative keywords for this text" }, { label: "Summary", prompt: "Generate a concise summary of this document" }, { label: "Plain Language Summary", prompt: "Read my full document and write a plain language summary that can be easily understood by for a non-specialist reader. Use clear, simple language without confering an informal tone." }, { label: "Study Highlights", prompt: "Read my full document and create 3\u20135 study highlights that clearly show the key findings, contribution, and importance of the work. Each highlight should be approx. 80-100 characters." }] }];
  function R(e2) {
    let { children: t2 } = e2, n2 = (0, d.useRef)(null), a2 = (0, d.useRef)(null), [i2, o2] = (0, d.useState)(false), l2 = () => {
      n2.current && o2((0, b.Br)(n2.current));
    };
    return (0, d.useEffect)(() => {
      let e3 = new ResizeObserver(l2);
      return n2.current && a2.current && (e3.observe(n2.current), e3.observe(a2.current)), () => e3.disconnect();
    }, []), (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(q, { ref: n2, onScroll: l2, [b.tG]: "", children: (0, r.jsx)(G, { ref: a2, children: t2 }) }), (0, r.jsx)(V, { "aria-hidden": true, isVisible: i2 })] });
  }
  function N(e2) {
    var t2, n2, c2;
    let { onSend: f2, documentController: y2, surface: k2 = "panel", openModeChipsBarRef: C2, insertLanguagePlaceholderRef: I2, fillInputRef: S2, translateDefaultLanguage: D2, translateLanguages: A2, translateRecentLanguages: E2, getUserInputTextRef: N2, hasAttachedOrUploadingDocument: O2, attachedFiles: q2, isDocumentProcessing: G2, triggerQuickActionRef: V2, onPreviewPrompt: ed } = e2, [eu, ep] = (0, d.useState)(false), [eh, em] = (0, d.useState)(false), [eg, ex] = (0, d.useState)(() => /* @__PURE__ */ new Set()), [ef, eb] = (0, d.useState)(""), [ev, ew] = (0, d.useState)(null), ey = (0, d.useRef)(null), ek = (0, d.useRef)({ getBoundingClientRect: () => {
      var e3, t3, n3, r2;
      return null != (r2 = null == (e3 = null != (n3 = null == (t3 = ey.current) ? void 0 : t3.closest("[".concat(b.T0, "]"))) ? n3 : ey.current) ? void 0 : e3.getBoundingClientRect()) ? r2 : new DOMRect();
    }, get contextElement() {
      var ej, eC;
      return null != (eC = null == (ej = ey.current) ? void 0 : ej.closest("[".concat(b.T0, "]"))) ? eC : void 0;
    } }), eI = () => {
      var e3, t3;
      let n3 = null == (e3 = ey.current) ? void 0 : e3.closest("[".concat(b.T0, "]"));
      if (!n3) return null;
      let r2 = n3.closest("[".concat(b.kf, "]"));
      return (0, b.vz)(n3.getBoundingClientRect(), null != (t3 = null == r2 ? void 0 : r2.getBoundingClientRect()) ? t3 : { top: 0, left: 0, right: window.innerWidth });
    }, [eS, eD] = (0, d.useState)(false), eT = (0, m.Lo)((e3) => e3.streamingState.isStreaming), e_ = (0, m.Lo)((e3) => e3.isConnecting), { productName: eA } = (0, a.Gz)(), eE = (0, m.Lo)((e3) => e3.pendingQuickAction), eP = (null != (t2 = null == eE ? void 0 : eE.surface) ? t2 : "panel") === k2 ? eE : null, eR = (0, m.Lo)((e3) => e3.setPendingQuickAction), eN = eT || e_ || !!G2, eM = (0, d.useRef)(D2);
    eM.current = D2;
    let eL = null != D2 ? D2 : i.wk, eF = (0, d.useMemo)(() => Array.from(/* @__PURE__ */ new Set([eL, ...A2])), [eL, A2]), ez = (0, d.useMemo)(() => P.map((e3) => "translate" === e3.kind ? { ...e3, actions: [{ label: "Translate to ".concat(eL), kind: "translate", language: eL }, { label: "Translate to...", kind: "translate", language: null }] } : e3), [eL]), eO = () => {
      ep(false), em(false), ex(/* @__PURE__ */ new Set());
    };
    (0, d.useEffect)(() => {
      null == ed || ed(null), eb("");
    }, [eu, eh, ed]), (0, d.useEffect)(() => {
      var e3;
      if (!eu) return;
      let t3 = (e4) => {
        "Escape" === e4.key && (e4.preventDefault(), ep(false), em(false), ex(/* @__PURE__ */ new Set()));
      }, n3 = () => ew(eI()), r2 = null == (e3 = ey.current) ? void 0 : e3.closest("[".concat(b.T0, "]")), a2 = new ResizeObserver(n3);
      return [r2, null == r2 ? void 0 : r2.closest("[".concat(b.kf, "]"))].forEach((e4) => {
        e4 && a2.observe(e4);
      }), window.addEventListener("keydown", t3, { capture: true }), window.addEventListener("resize", n3), () => {
        window.removeEventListener("keydown", t3, { capture: true }), window.removeEventListener("resize", n3), a2.disconnect();
      };
    }, [eu]);
    let eW = () => {
      ew(eI()), ep(true);
    }, eB = (e3) => {
      e3 ? eW() : eO();
    }, eU = (e3) => {
      var t3, n3, r2, a2, i2, o2;
      let l2 = m.Lo.getState(), s2 = null == (t3 = l2.documentContext) ? void 0 : t3.selectedText, c3 = (0, h.RZ)(l2), d2 = void 0 === e3 ? eM.current : e3, u2 = () => {
        e3 && setTimeout(() => window.dispatchEvent(new Event(x.b8)));
      }, p2 = null != (a2 = null == N2 || null == (n3 = N2.current) ? void 0 : n3.call(N2)) ? a2 : "";
      if (p2) {
        null == I2 || null == (i2 = I2.current) || i2.call(I2, d2, void 0, p2, !e3), u2(), eR({ label: "Translate", prompt: "Translate this to [target language]", stage: "translating", contextKind: "typed", preserveTypedText: true, targetLanguage: e3 }), eO();
        return;
      }
      if (!s2 && "use-response" === c3.mode) {
        null == I2 || null == (o2 = I2.current) || o2.call(I2, d2, "Translate previous response into ", void 0, !e3), u2(), eO();
        return;
      }
      null == S2 || null == (r2 = S2.current) || r2.call(S2, ""), eR({ label: "Translate", prompt: "Translate this to [target language]", stage: "choosing", targetLanguage: e3 }), eO();
    }, eH = (0, d.useRef)();
    (0, d.useEffect)(() => {
      if (C2) return C2.current = (e3, t3) => {
        if ("Translate" === e3) return void eU();
        t3 && (clearTimeout(eH.current), eD(true), eH.current = setTimeout(() => eD(false), 180)), eW();
      }, () => {
        C2.current = null, clearTimeout(eH.current);
      };
    }, [C2]);
    let eq = async function(e3, t3) {
      var n3, r2, a2, o2, l2, s2, c3, d2, g2, x2, b2, w2, k3;
      let j2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "panel", C3 = e3.prompt;
      if (!C3) return;
      let I3 = (e4) => m.Lo.getState().setPendingQuickAction({ ...e4, surface: j2 }), D3 = e3.label, { displayLabel: T2 } = t3;
      if (e3.attachment) {
        let t4 = "web" === eA && !!y2 && await (0, p.kU)(y2) > 0;
        (0, u.y)({ prompt: C3, label: D3, ...e3.attachment, attachedFiles: q2, isProcessing: !!G2, hasEditorDocument: t4, fillInput: null != (r2 = null == S2 ? void 0 : S2.current) ? r2 : void 0, setPendingQuickAction: I3, onSend: f2 }), eO();
        return;
      }
      if (null != (a2 = e3.fillOnly) ? a2 : t3.fillOnly) {
        let { highlight: t4, usesSelection: n4 } = e3, r3 = n4 && t4 ? (0, i.Lm)(C3, t4) : void 0;
        r3 && (null == (l2 = m.Lo.getState().documentContext) || null == (o2 = l2.selectedText) ? void 0 : o2.trim()) ? null == S2 || null == (s2 = S2.current) || s2.call(S2, r3) : null == S2 || null == (c3 = S2.current) || c3.call(S2, C3, t4), I3({ label: D3, displayLabel: T2, prompt: C3, stage: "preset-fill", selectionPrompt: r3 }), eO();
        return;
      }
      if (null != (d2 = e3.requiresWordCount) ? d2 : t3.requiresWordCount) {
        await (0, u.C)({ prompt: C3, label: D3, displayLabel: T2, documentController: y2, hasAttachedOrUploadingDocument: O2, fillInput: null != (g2 = null == S2 ? void 0 : S2.current) ? g2 : void 0, setPendingQuickAction: I3, onSend: f2 }), eO();
        return;
      }
      if (t3.requiresSelection) {
        if ((null != (w2 = null == N2 || null == (x2 = N2.current) ? void 0 : x2.call(N2)) ? w2 : "") || O2) {
          I3({ label: null != D3 ? D3 : C3, prompt: C3, stage: "choosing" }), eO();
          return;
        }
        null == S2 || null == (b2 = S2.current) || b2.call(S2, "");
        let e4 = { sourceOfRequest: "quick_action", quickActionOption: D3, suppressDocumentContext: true }, t4 = (0, h.RZ)(m.Lo.getState());
        if ("use-selection" === t4.mode) {
          let n4 = null == (k3 = m.Lo.getState().documentContext) ? void 0 : k3.selectionHtml;
          f2((0, v.q)(C3, { selectionHtml: n4, selectedText: t4.selectedText }), e4);
        } else "use-response" === t4.mode ? f2((0, v.M)(C3, { kind: "response" }), e4) : I3({ label: null != D3 ? D3 : C3, prompt: C3, stage: "choosing" });
        eO();
        return;
      }
      null == S2 || null == (n3 = S2.current) || n3.call(S2, ""), f2(C3, { sourceOfRequest: "quick_action", quickActionOption: D3, suppressDocumentContext: true }), eO();
    }, eG = function(e3, t3) {
      var n3;
      let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "panel";
      if ("translate" === e3.kind) return void eU(e3.language);
      (null != (n3 = e3.enablesWebSearch) ? n3 : t3.enablesWebSearch) && m.Lo.getState().setWebSearchEnabled(true), eq(e3, t3, r2);
    };
    (0, d.useEffect)(() => {
      V2 && (V2.current = (e3, t3, n3) => {
        let r2 = ez.find((t4) => t4.label === e3), a2 = null == r2 ? void 0 : r2.actions.find((e4) => e4.label === t3);
        r2 && a2 && eG(a2, r2, n3);
      });
    });
    let eV = eh ? ez.find((e3) => "translate" === e3.kind) : void 0, eK = (e3) => {
      ex((t3) => {
        let n3 = new Set(t3);
        return n3.delete(e3) || n3.add(e3), n3;
      });
    }, eY = (e3, t3) => {
      var n3, r2;
      let a2 = "translate" === e3.kind ? "".concat(i.KB).concat(null != (n3 = e3.language) ? n3 : "[select language]") : null != (r2 = e3.prompt) ? r2 : null;
      return { "data-test-id": (0, w.e)("quick-action", e3.label), onClick: () => eG(e3, t3), onMouseEnter: () => null == ed ? void 0 : ed(a2), onMouseLeave: () => null == ed ? void 0 : ed(null), onFocus: () => null == ed ? void 0 : ed(a2), onBlur: () => null == ed ? void 0 : ed(null), disabled: eN };
    }, eJ = (e3, t3) => (0, r.jsxs)(ee, { ...eY(e3, t3), children: [e3.label, e3.paidFeature && (0, r.jsx)(j, {})] }, e3.label), eX = (e3) => (0, r.jsxs)(Y, { children: [(0, r.jsx)(J, { children: (0, r.jsx)(o.I, { name: e3.icon.name, variant: e3.icon.variant, height: 16, width: 16 }) }), (0, r.jsxs)(X, { children: [(0, r.jsx)($, { children: e3.label }), e3.note && (0, r.jsxs)(Q, { children: ["(", e3.note.prefix, " ", (0, r.jsx)(Z, { href: e3.note.href, "data-test-id": (0, w.e)("quick-action-group-note", e3.label), children: e3.note.emphasis }), " ", e3.note.text, ")"] })] })] });
    return (0, r.jsx)(M, { ref: ey, children: (0, r.jsx)(L, { children: (0, r.jsxs)(s.A.Root, { modal: false, open: eu, onOpenChange: eB, children: [(0, r.jsx)(s.A.VirtualAnchor, { virtualRef: ek }), (0, r.jsxs)(g.$, { onClick: () => eB(!eu), disabled: eN, "data-test-id": "quick-actions-trigger", className: "inline-flex items-center gap-[5px] [@container(max-width:380px)]:gap-1 px-3 [@container(max-width:380px)]:px-2 py-[6px] [@container(max-width:380px)]:py-1 rounded-xl text-xs [@container(max-width:380px)]:text-[11px] font-medium cursor-pointer shrink-0 bg-blue-2 hover:bg-blue-3 text-blue-10 border transition-[background-color,border-color,color,transform] duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed ".concat(eS ? "scale-95 bg-blue-3 border-blue-9" : "border-transparent"), children: [(0, r.jsx)(F, { children: (0, r.jsx)(o.I, { name: "brainCircuit", label: "Skills", variant: "regular", height: 16, width: 16 }) }), (0, r.jsx)(z, { children: !(null == eP ? void 0 : eP.suppressPillLabel) && (null != (n2 = null == eP ? void 0 : eP.displayLabel) ? n2 : null == eP ? void 0 : eP.label) || "Skills" })] }), (0, r.jsx)(s.A.Popup, { side: "top", sideOffset: -b.WT, align: "start", alignOffset: null != (c2 = null == ev ? void 0 : ev.alignOffset) ? c2 : 0, hideArrow: true, avoidCollisions: true, style: { border: "none", borderRadius: 0, padding: 0, background: "transparent", boxShadow: "none", zIndex: 100, overflow: "visible", animation: "none" }, onOpenAutoFocus: (e3) => e3.preventDefault(), onInteractOutside: (e3) => {
      var t3;
      (null == (t3 = ey.current) ? void 0 : t3.contains(e3.target)) && e3.preventDefault();
    }, children: (0, r.jsxs)(W, { style: ev ? { width: ev.width, height: ev.height, maxHeight: ev.height } : void 0, children: [(0, r.jsxs)(B, { children: [(0, r.jsxs)(U, { children: [(0, r.jsx)(o.I, { name: "brainCircuit", variant: "regular", height: 16, width: 16 }), "Skills"] }), (0, r.jsx)(H, { type: "button", "data-test-id": "quick-actions-close", onClick: eO, "aria-label": "Close skills", children: (0, r.jsx)(o.I, { name: "x", variant: "regular", width: 16, height: 16 }) })] }), (0, r.jsx)(R, { children: eV ? ((e3) => {
      let t3 = (0, b.Fo)(null != E2 ? E2 : [], eF, ef), n3 = (t4, n4) => (0, r.jsxs)(ea, { children: [n4 && (0, r.jsx)(ei, { children: n4 }), (0, r.jsx)(eo, { children: t4.map((t5) => (0, r.jsx)(el, { title: t5, ...eY({ label: t5, kind: "translate", language: t5 }, e3), children: t5 }, t5)) })] });
      return (0, r.jsxs)(es, { children: [(0, r.jsxs)(ec, { onClick: () => em(false), type: "button", "data-test-id": "quick-actions-back", children: [(0, r.jsx)(o.I, { name: "ChevronLeft", variant: "regular", height: 10, width: 10 }), "Back"] }), (0, r.jsxs)(K, { style: { paddingTop: (0, l.D)(8) }, children: [eX(e3), (0, r.jsx)(en, { autoFocus: true, type: "text", placeholder: "Search languages", "aria-label": "Search languages", "data-test-id": "quick-action-language-search", value: ef, onChange: (e4) => eb(e4.target.value) }), t3.recent.length > 0 && n3(t3.recent, "Recent"), t3.all.length > 0 ? n3(t3.all, t3.recent.length > 0 ? "All languages" : void 0) : (0, r.jsx)(er, { children: "No languages found" })] })] });
    })(eV) : ez.map((e3) => {
      let t3 = eg.has(e3.label), { visible: n3, hiddenCount: a2 } = (0, b.H0)(e3.actions, e3.visibleCount), i2 = (0, w.e)("quick-action-show-more", e3.label);
      return (0, r.jsxs)(K, { children: [eX(e3), a2 > 0 ? (0, r.jsx)(T, { isExpanded: t3, visibleChips: n3.map((t4) => eJ(t4, e3)), hiddenChips: e3.actions.slice(n3.length).map((t4) => eJ(t4, e3)), children: (0, r.jsx)(et, { "data-test-id": i2, "aria-expanded": t3, asLink: t3, onClick: () => eK(e3.label), disabled: eN, children: t3 ? "Show less" : "+Show ".concat(a2, " more") }) }) : (0, r.jsxs)(_, { children: [n3.map((t4) => eJ(t4, e3)), "translate" === e3.kind && (0, r.jsx)(et, { "data-test-id": i2, onClick: () => em(true), disabled: eN, children: "Show more languages" })] })] }, e3.label);
    }) })] }) })] }) }) });
  }
  let M = (0, c.I4)("div", { display: "flex", flexDirection: "column", flexShrink: 0 }), L = (0, c.I4)("div", { display: "flex", overflowX: "auto", gap: (0, l.D)(6), paddingBlock: (0, l.D)(0), scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }), F = (0, c.I4)("span", { fontSize: (0, l.D)(13), lineHeight: 1, display: "flex", alignItems: "center" }), z = (0, c.I4)("span", { lineHeight: 1 }), O = (0, c.i7)({ from: { opacity: 0 }, to: { opacity: 1 } }), W = (0, c.I4)("div", { position: "relative", display: "flex", flexDirection: "column", boxSizing: "border-box", width: "min(382px, var(--radix-popover-content-available-width, 382px))", maxHeight: "min(604px, var(--radix-popover-content-available-height, 604px))", overflow: "hidden", backgroundColor: c.w4.colors.gray1, border: "1px solid ".concat(c.w4.colors.gray6), boxShadow: "0 8px 28px rgba(19, 22, 27, 0.12), 0 1px 4px rgba(19, 22, 27, 0.06)" }), B = (0, c.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, boxSizing: "border-box", height: (0, l.D)(44), paddingInline: "".concat((0, l.D)(12), " ").concat((0, l.D)(8)), borderBottom: "1px solid ".concat(c.w4.colors.gray5) }), U = (0, c.I4)("h2", { display: "flex", alignItems: "center", gap: (0, l.D)(8), margin: 0, fontSize: (0, l.D)(16), fontWeight: 600, color: c.w4.colors.gray12 }), H = (0, c.I4)("button", { display: "flex", alignItems: "center", justifyContent: "center", width: (0, l.D)(28), height: (0, l.D)(28), padding: 0, borderRadius: (0, l.D)(6), color: c.w4.colors.gray10, background: "transparent", border: "none", cursor: "pointer", outline: "none", "&:hover, &:focus-visible": { backgroundColor: c.w4.colors.gray3, color: c.w4.colors.gray12 } }), q = (0, c.I4)("div", { flex: 1, minHeight: 0, overflowY: "auto", padding: "".concat((0, l.D)(20), " ").concat((0, l.D)(16)), scrollbarWidth: "thin", scrollbarColor: "".concat(c.w4.colors.gray6, " transparent"), "&::-webkit-scrollbar": { width: "4px" }, "&::-webkit-scrollbar-thumb": { background: c.w4.colors.gray6, borderRadius: "4px" }, "&::-webkit-scrollbar-track": { background: "transparent" } }), G = (0, c.I4)("div", { display: "flex", flexDirection: "column", gap: (0, l.D)(24), animation: "".concat(O, " 0.12s ease"), "@media (prefers-reduced-motion: reduce)": { animation: "none" } }), V = (0, c.I4)("div", { position: "absolute", insetInline: 0, bottom: 0, height: (0, l.D)(24), background: "linear-gradient(to top, rgba(0, 0, 0, 0.1), transparent)", pointerEvents: "none", opacity: 0, transition: "opacity 0.15s ease", variants: { isVisible: { true: { opacity: 1 } } } }), K = (0, c.I4)("div", { display: "flex", flexDirection: "column", gap: (0, l.D)(12) }), Y = (0, c.I4)("div", { display: "flex", alignItems: "center", gap: (0, l.D)(10) }), J = (0, c.I4)("span", { display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, width: (0, l.D)(28), height: (0, l.D)(28), borderRadius: (0, l.D)(8), color: c.w4.colors.blue10, backgroundColor: c.w4.colors.blue3 }), X = (0, c.I4)("div", { display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: (0, l.D)(4) }), $ = (0, c.I4)("p", { margin: 0, fontSize: (0, l.D)(14), fontWeight: 600, color: c.w4.colors.gray12 }), Q = (0, c.I4)("p", { margin: 0, fontSize: (0, l.D)(12), fontWeight: 400, color: c.w4.colors.gray11 }), Z = (0, c.I4)(g.z, { fontWeight: 500, color: c.w4.colors.blue9, textDecoration: "none", "&:hover, &:focus-visible": { textDecoration: "underline" } }), ee = (0, c.I4)("button", { display: "inline-flex", alignItems: "center", gap: (0, l.D)(4), padding: "".concat((0, l.D)(7), " ").concat((0, l.D)(12)), borderRadius: (0, l.D)(6), fontSize: (0, l.D)(12), fontWeight: 500, color: c.w4.colors.gray12, background: c.w4.colors.gray1, border: "1px solid ".concat(c.w4.colors.gray6), cursor: "pointer", transition: "background 0.1s, border-color 0.1s", outline: "none", textAlign: "left", "&:hover:not(:disabled)": { background: c.w4.colors.gray3, borderColor: c.w4.colors.gray8 }, "&:focus-visible": { borderColor: c.w4.colors.blue8, boxShadow: "0 0 0 2px ".concat(c.w4.colors.blue4) }, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }), et = (0, c.I4)(ee, { color: c.w4.colors.blue9, variants: { asLink: { true: { background: "transparent", borderColor: "transparent", "&:hover:not(:disabled)": { borderColor: "transparent" } } } } }), en = (0, c.I4)("input", { width: "100%", boxSizing: "border-box", padding: "".concat((0, l.D)(8), " ").concat((0, l.D)(12)), borderRadius: (0, l.D)(6), fontSize: (0, l.D)(12), color: c.w4.colors.gray12, background: "transparent", border: "1px solid ".concat(c.w4.colors.gray7), outline: "none", "&:focus": { borderColor: c.w4.colors.blue8 } }), er = (0, c.I4)("p", { margin: 0, fontSize: (0, l.D)(12), color: c.w4.colors.gray10 }), ea = (0, c.I4)("div", { display: "flex", flexDirection: "column", gap: (0, l.D)(4) }), ei = (0, c.I4)("p", { margin: 0, paddingInline: (0, l.D)(10), fontSize: (0, l.D)(11), fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: c.w4.colors.gray11 }), eo = (0, c.I4)("div", { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(max(".concat((0, l.D)(144), ", calc((100% - ").concat((0, l.D)(8), ") / 3)), 1fr))"), gap: "".concat((0, l.D)(2), " ").concat((0, l.D)(4)) }), el = (0, c.I4)("button", { display: "block", minWidth: 0, padding: "".concat((0, l.D)(8), " ").concat((0, l.D)(10)), borderRadius: (0, l.D)(6), fontSize: (0, l.D)(12), fontWeight: 500, color: c.w4.colors.gray12, background: "transparent", border: "none", textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", cursor: "pointer", outline: "none", "&:hover:not(:disabled), &:focus-visible": { background: c.w4.colors.gray3 }, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }), es = (0, c.I4)("div", { display: "flex", flexDirection: "column" }), ec = (0, c.I4)("button", { display: "flex", alignItems: "center", gap: (0, l.D)(5), padding: "".concat((0, l.D)(6), " 0"), fontSize: (0, l.D)(11), fontWeight: 500, color: c.w4.colors.gray9, background: "transparent", border: "none", borderBottom: "1px solid ".concat(c.w4.colors.gray4), cursor: "pointer", outline: "none", marginBottom: (0, l.D)(4), "&:hover": { color: c.w4.colors.gray12 } });
}, 8329: (e, t, n) => {
  "use strict";
  n.d(t, { e: () => T });
  var r = n(80263), a = n(29685), i = n(10500), o = n(53239), l = n(26798), s = n(74356), c = n(84566), d = n(68579), u = n(57261), p = n(40744), h = n(22102), m = n(77651), g = n(96850), x = n(16669), f = n(50692), b = n(85753), v = n(48883);
  let w = (e2) => {
    let { sessionId: t2, notificationSuggestion: n2, upgradeToPrimeState: a2, isPrime: i2, metadata: l2, isOutsideDocument: s2 = false, pathName: x2 } = e2, { getNotifications: { data: f2, refetch: b2 }, updateNotificationsAsync: w2 } = (0, c.y)(), D2 = (0, u.c)(), { trackCommonEvent: T2 } = (0, p._)(), _ = (0, o.useRef)(false), [A, E] = (0, o.useState)(false), { updateRoute: P } = (0, d.G)(), { authState: R } = (0, v.Z)(), N = "logged in" === R.name ? R.user.ssoUserId : "", M = (0, o.useMemo)(() => {
      var e3;
      return null == f2 || null == (e3 = f2.userNotificationTray) ? void 0 : e3.filter((e4) => !e4.readStatus)[0];
    }, [null == f2 ? void 0 : f2.userNotificationTray]), L = (0, o.useCallback)((e3) => {
      setTimeout(() => {
        b2(), E(true);
      }, 288e5 - (Date.now() - e3));
    }, [b2]);
    (0, o.useEffect)(() => {
      !_.current && A && (s2 || !n2) && M && (_.current = true, T2({ type: "view-to-track-paperpal", elementName: M.metadata.title, sectionName: "notification_popup" }));
    }, [s2, n2, A, T2, M]), (0, o.useEffect)(() => {
      (async () => {
        let e3 = setTimeout(async () => {
          let e4 = await D2.getItem("notificationLastShownAt");
          if (e4) {
            let t3 = JSON.parse(e4);
            if (t3.ssoUserId !== N) return void E(true);
            L(t3.notificationLastShownAt);
          } else E(true);
        }, 3e5);
        return () => clearTimeout(e3);
      })();
    }, [L, N, D2]);
    let F = (0, o.useCallback)(() => {
      let e3 = Date.now();
      D2.setItem("notificationLastShownAt", JSON.stringify({ ssoUserId: N, notificationLastShownAt: e3 })), L(e3);
    }, [L, N, D2]), z = (0, o.useCallback)(() => s2 || !n2 ? w2({ notificationIds: [null == M ? void 0 : M.notificationTrayId], sessionId: t2, page: x2 }) : Promise.resolve(), [s2, n2, x2, t2, w2, null == M ? void 0 : M.notificationTrayId]), O = (0, o.useCallback)(async () => {
      E(false), await z(), F();
    }, [z, F]), W = (0, o.useCallback)(() => {
      O(), P("notifications");
    }, [O, P]), B = (0, o.useCallback)((e3) => {
      e3.stopPropagation(), O();
    }, [O]), U = (0, o.useMemo)(() => (null == f2 ? void 0 : f2.unreadNotificationsCount) - 1, [null == f2 ? void 0 : f2.unreadNotificationsCount]), H = (0, o.useMemo)(() => null == f2 ? void 0 : f2.unreadNotificationsCount, [null == f2 ? void 0 : f2.unreadNotificationsCount]), q = (0, o.useCallback)(() => {
      var e3, t3, o2;
      return (0, r.jsx)(r.Fragment, { children: !s2 && A && n2 ? (0, r.jsx)(S, { isWordPlugin: "paperpal-edit-for-word" === l2.app, isGoogleAddon: "paperpal-edit-for-google-doc" === l2.app, position: s2 ? "right" : "left", children: (0, r.jsxs)(k, { children: ["tip" === n2.type ? (0, r.jsx)(n2.card, { state: n2.state, upgradeToPrimeState: a2, isPrime: i2, isWordPlugin: "paperpal-edit-for-word" === l2.app, isGoogleAddon: "paperpal-edit-for-google-doc" === l2.app, onButtonClick: O }) : (0, r.jsx)(n2.card, { state: n2.state, onButtonClick: O }), (null == n2 ? void 0 : n2.id) !== "getting-user-stats" && H > 0 && (0, r.jsxs)(C, { children: [(0, r.jsx)("div", { children: "".concat(H, " more unread notification").concat(H > 1 ? "s" : "") }), (0, r.jsx)(I, { variant: "link", size: "tiny", onClick: (e4) => {
        e4.stopPropagation(), W();
      }, dataId: "Show all", children: "Show all" })] })] }) }) : (0, r.jsx)(r.Fragment, { children: "paperpal-lifesciences-for-web" !== l2.app && M && f2 && A && (0, r.jsx)(S, { isWordPlugin: "paperpal-edit-for-word" === l2.app, isGoogleAddon: "paperpal-edit-for-google-doc" === l2.app, position: s2 ? "right" : "left", children: (0, r.jsxs)(y, { trackingName: null == M || null == (e3 = M.metadata) ? void 0 : e3.title, trackingProperties: { typeOfCTA: "Card", CTALabel: null == M || null == (t3 = M.metadata) ? void 0 : t3.title }, children: [(0, r.jsx)(j, { onClick: (e4) => B(e4), "data-test-id": "cross icon", trackingName: null == M || null == (o2 = M.metadata) ? void 0 : o2.title, children: (0, r.jsx)(m.I, { height: 9, name: "x", variant: "regular" }) }), (0, r.jsx)(g.O, { notificationData: M, isCardPopup: true, onCardClick: O }), !s2 && U > 0 && (0, r.jsxs)(C, { children: [(0, r.jsx)("div", { children: "".concat(U, " more unread notification").concat(U > 1 ? "s" : "") }), (0, r.jsx)(I, { variant: "link", size: "tiny", onClick: (e4) => {
        e4.stopPropagation(), W();
      }, dataId: "Show all", children: "Show all" })] })] }) }) }) });
    }, [A, n2, l2.app, a2, i2, O, s2, H, M, f2, W, U, B]);
    return (0, r.jsx)(h.o, { sectionName: "notification_popup", children: (0, r.jsx)("div", { children: q() }) });
  }, y = (0, s.j)((0, x.I4)("div", { position: "relative", backgroundColor: "white", border: "1px solid ".concat(x.w4.colors.gray6), boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", zIndex: 1e3, borderRadius: "16px" })), k = (0, x.I4)("div", { position: "relative", backgroundColor: "white", border: "1px solid ".concat(x.w4.colors.gray6), boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", zIndex: 1e3, borderRadius: "16px" }), j = (0, s.j)((0, x.I4)("div", { position: "absolute", top: (0, f.D)(10), right: (0, f.D)(10), cursor: "pointer", color: x.w4.colors.gray10, background: x.w4.colors.gray1, borderRadius: "2px", display: "flex", justifyContent: "center", padding: "8px", fontSize: "18px", "@maxHeight700": { top: (0, f.D)(6) }, "@media (max-width: 1280px)": { top: (0, f.D)(6) } })), C = (0, x.I4)("div", { display: "flex", justifyContent: "space-between", background: x.w4.colors.gray2, padding: "12px 20px", fontSize: "12px", lineHeight: "20px", borderRadius: "0 0 16px 16px" }), I = (0, x.I4)(b.$, { fontWeight: "500" }), S = (0, x.I4)("div", { maxWidth: "420px", minHeight: "200px", position: "fixed", bottom: "36px", zIndex: 1e3, width: "100%", "@maxHeight700": { maxWidth: "290px", minHeight: "150px" }, "@media (max-width: 1280px)": { maxWidth: "290px", minHeight: "150px" }, variants: { isWordPlugin: { true: { maxWidth: "100%", width: "calc(100% - 95px)", right: "80px", "@media (max-width: 300px)": { width: "calc(100% - 55px)", right: "40px" }, "@container (min-width: 380px)": { width: "calc(100% - 115px)", right: "100px", maxWidth: "530px" } }, false: {} }, isGoogleAddon: { true: { maxWidth: "100%", width: "calc(100% - 36px)", right: "32px" }, false: {} }, position: { left: { left: "70px", right: "auto" }, right: { right: "70px", left: "auto" } } }, defaultVariants: { position: "right" } });
  var D = n(92590);
  let T = (e2) => {
    var t2, n2;
    let s2 = (0, D.G)(), c2 = (0, a.l)(0, "notification-popup"), { isMobileWeb: d2 } = (0, i.m)(), u2 = (0, o.useCallback)(() => {
      c2.refetch();
    }, [c2]), { upgradeToPrimeState: p2 } = (0, l.n)({ api: e2.api.auth, on: { redirectToPrimeSucceeded: u2 } });
    return d2 ? null : (0, r.jsx)(w, { sessionId: e2.sessionId, notificationSuggestion: null == s2 ? void 0 : s2.notificationSuggestion, upgradeToPrimeState: p2, isPrime: null != (n2 = null == (t2 = c2.data) ? void 0 : t2.isPrime) && n2, metadata: e2.metadataState, isOutsideDocument: e2.isOutsideDocument, pathName: null == s2 ? void 0 : s2.pathName });
  };
}, 8668: (e, t, n) => {
  "use strict";
  n.d(t, { L: () => a });
  var r = n(29685);
  function a(e2) {
    let t2 = (0, r.l)(0, "ai-chat-checks-plan-tier"), n2 = t2.isSuccess ? t2.data : void 0;
    return { isPaid: n2 ? !!n2.isPrime : !!e2, isPro: !!(null == n2 ? void 0 : n2.isPro), isResolved: t2.isSuccess || void 0 !== e2 };
  }
}, 9987: (e, t, n) => {
  "use strict";
  n.d(t, { o: () => l });
  var r = n(77205), a = n(53239);
  function i(e2) {
    if ("undefined" == typeof document) return;
    let t2 = document.createElement("a");
    t2.href = e2, t2.target = "_blank", t2.rel = "noopener noreferrer", t2.style.display = "none", document.body.appendChild(t2), t2.click(), t2.remove();
  }
  let o = "".concat("https://edit.paperpal.com", "/plans");
  function l() {
    let { productName: e2 } = (0, r.Gz)(), t2 = "word" === e2;
    return (0, a.useMemo)(() => ({ isWord: t2, canPurchaseInline: !t2, plansUrl: o, openExternal: i }), [t2]);
  }
}, 10676: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => g });
  var r = n(80263), a = n(40744), i = n(77651), o = n(23965), l = n(16669), s = n(84392), c = n(50692), d = n(83931), u = n.n(d), p = n(53239), h = n(97718);
  let m = [{ threshold: 0, label: "Uploading document" }, { threshold: 25, label: "Processing content" }, { threshold: 50, label: "Analyzing text" }, { threshold: 75, label: "Rendering document" }], g = (e2) => {
    var t2, n2;
    let { progress: l2, timeRemaining: s2 } = e2, { trackCommonEvent: c2 } = (0, a._)(), d2 = (0, p.useRef)(false);
    (0, p.useEffect)(() => {
      d2.current || (d2.current = true, c2({ type: "view-to-track-paperpal", elementName: "ms-word-add-in-banner" }, { sectionName: "upload-doc-loader-ms-word-add-in-nudge" }));
    }, []);
    let g2 = m.findIndex((e3, t3) => {
      var n3, r2;
      let a2 = null != (r2 = null == (n3 = m[t3 + 1]) ? void 0 : n3.threshold) ? r2 : 100;
      return l2 >= e3.threshold && l2 < a2;
    }), N = g2 >= 0 ? null == (t2 = m[g2]) ? void 0 : t2.label : null == (n2 = m[m.length - 1]) ? void 0 : n2.label, M = (e3) => {
      var t3, n3;
      return l2 >= (null != (n3 = null == (t3 = m[e3 + 1]) ? void 0 : t3.threshold) ? n3 : 100) ? (0, r.jsx)(R, { children: (0, r.jsx)(i.I, { name: "circleCheck", variant: "regular", width: 20 }) }) : g2 === e3 ? (0, r.jsx)(I, {}) : (0, r.jsx)(S, {});
    };
    return (0, r.jsx)("div", { className: "flex flex-col py-6 px-6 relative min-w-[320px] max-w-[500px]", children: (0, r.jsxs)("div", { className: "flex flex-col", children: [(0, r.jsx)(x, { children: h.vB }), (0, r.jsx)(o.h, { height: 4 }), (0, r.jsx)(f, { children: h.h_ }), (0, r.jsx)(o.h, { height: 16 }), (0, r.jsxs)(b, { children: [(0, r.jsx)(i.I, { name: "clock", variant: "regular", width: 16 }), (0, r.jsxs)("span", { children: ["About ", ((e3) => {
      let t3 = Math.floor(e3 / 60);
      return "".concat(t3, ":").concat((e3 % 60).toString().padStart(2, "0"));
    })(s2), " remaining"] })] }), (0, r.jsxs)(v, { children: [(0, r.jsxs)(w, { children: [(0, r.jsxs)("span", { children: [l2, "% complete"] }), (0, r.jsx)("span", { style: { fontWeight: 400 }, children: N })] }), (0, r.jsx)(y, { children: (0, r.jsx)(k, { style: { width: "".concat(l2, "%") } }) })] }), (0, r.jsx)(o.h, { height: 16 }), (0, r.jsx)(j, { children: m.map((e3, t3) => {
      var n3, a2;
      let i2 = null != (a2 = null == (n3 = m[t3 + 1]) ? void 0 : n3.threshold) ? a2 : 100;
      return (0, r.jsxs)(C, { completed: l2 >= i2, children: [M(t3), (0, r.jsx)("span", { children: e3.label })] }, e3.label);
    }) }), (0, r.jsx)(o.h, { height: 16 }), (0, r.jsx)(P, { children: h.ed }), (0, r.jsx)(o.h, { height: 16 }), (0, r.jsxs)(D, { children: [(0, r.jsx)(T, { children: "Want to skip formatting hassles?" }), " ", (0, r.jsxs)(_, { children: [(0, r.jsx)(u(), { src: "/wordnew.png", alt: "MS Word", width: 16, height: 16 }), (0, r.jsxs)(A, { href: h.r9, target: "_blank", rel: "noopener noreferrer", "aria-label": "Download for Word", "data-test-id": "upload-doc-loader-download-word-btn", trackingProperties: { CTALabel: "MS Word add-in banner", sectionName: "upload-doc-loader-ms-word-add-in-nudge", intent: "install-ms-word-add-in" }, children: [(0, r.jsx)(E, { children: "Download for Word" }), (0, r.jsx)(i.I, { name: "ArrowUpRightFromSquare", variant: "regular", width: 14 })] })] })] })] }) });
  }, x = (0, l.I4)(s.P, { fontSize: (0, c.D)(16), fontWeight: 500, color: l.w4.colors.gray12, lineHeight: (0, c.D)(24) }), f = (0, l.I4)(s.P, { fontSize: (0, c.D)(14), color: l.w4.colors.gray12, fontWeight: 400, lineHeight: (0, c.D)(24) }), b = (0, l.I4)("div", { display: "flex", alignItems: "center", gap: (0, c.D)(6), fontSize: (0, c.D)(14), color: l.w4.colors.gray11, fontWeight: 400, lineHeight: (0, c.D)(20) }), v = (0, l.I4)("div", { marginTop: (0, c.D)(16) }), w = (0, l.I4)("div", { display: "flex", justifyContent: "space-between", fontSize: (0, c.D)(14), fontWeight: 500, color: l.w4.colors.gray12, marginBottom: (0, c.D)(8), lineHeight: (0, c.D)(24) }), y = (0, l.I4)("div", { width: "100%", height: (0, c.D)(8), backgroundColor: l.w4.colors.gray4, borderRadius: "3px", overflow: "hidden" }), k = (0, l.I4)("div", { height: "100%", backgroundColor: l.w4.colors.blue9, borderRadius: "3px", transition: "width 0.3s ease" }), j = (0, l.I4)("div", { display: "flex", flexDirection: "column", gap: (0, c.D)(12), alignItems: "flex-start" }), C = (0, l.I4)("div", { display: "flex", alignItems: "center", gap: (0, c.D)(12), fontSize: (0, c.D)(14), fontWeight: 400, lineHeight: (0, c.D)(24), color: l.w4.colors.gray11, width: "100%", variants: { completed: { true: { color: "#364153" } } } }), I = (0, l.I4)("div", { width: (0, c.D)(20), height: (0, c.D)(20), flexShrink: 0, background: "conic-gradient(from 270deg, #0062FF, #FFFFFF)", borderRadius: "50%", mask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black 0)", WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black 0)", animation: "spin 1s linear infinite", "@keyframes spin": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } } }), S = (0, l.I4)("div", { width: (0, c.D)(20), height: (0, c.D)(20), flexShrink: 0, borderRadius: "50%", border: "2px solid ".concat(l.w4.colors.gray7), backgroundColor: "transparent" }), D = (0, l.I4)("div", { backgroundColor: l.w4.colors.blue4, borderRadius: (0, c.D)(10), padding: (0, c.D)(12), boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "left", "@sm": { height: "auto", minHeight: (0, c.D)(72), padding: "".concat((0, c.D)(12), " ").concat((0, c.D)(10)) } }), T = (0, l.I4)("div", { display: "flex", alignItems: "center", fontSize: (0, c.D)(12), fontWeight: 500, lineHeight: (0, c.D)(20), color: l.w4.colors.blue12, marginBottom: (0, c.D)(4) }), _ = (0, l.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, c.D)(8), fontSize: (0, c.D)(14), fontWeight: 400, lineHeight: (0, c.D)(24), color: l.w4.colors.gray12, "& img": { flexShrink: 0 }, "@sm": { display: "flex", alignItems: "flex-start", width: "100%", "& img": { marginTop: (0, c.D)(4) } } }), A = (0, l.I4)(s.A, { display: "inline-flex", alignItems: "center", gap: (0, c.D)(4), textDecoration: "none", color: l.w4.colors.blue9, "&:hover": { color: l.w4.colors.blue10 } }), E = (0, l.I4)("span", { textDecoration: "underline", textUnderlineOffset: (0, c.D)(2) }), P = (0, l.I4)("p", { fontSize: (0, c.D)(14), lineHeight: (0, c.D)(24), color: l.w4.colors.gray11, fontWeight: 400, textAlign: "left" }), R = (0, l.I4)("div", { width: (0, c.D)(20), height: (0, c.D)(20), flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#00C950" });
}, 10985: (e, t, n) => {
  "use strict";
  n.d(t, { Y: () => h, e: () => m });
  var r = n(80263), a = n(61622), i = n(53239), o = n(89825), l = n(75385), s = n(12349), c = n(54361), d = n(9987), u = n(8668);
  let p = (0, i.lazy)(() => n.e(42093).then(n.bind(n, 42093)).then((e2) => ({ default: e2.ChecksPaymentDialog }))), h = "https://cdn.paperpal.com/assets/images/icons/prime.svg";
  function m(e2) {
    var t2;
    let { check: n2, isPrime: m2, row: g, surface: x = "result" } = e2, { trackChecksAction: f } = (0, o.hK)(), b = (0, d.o)(), { isPaid: v, isPro: w } = (0, u.L)(m2), [y, k] = (0, i.useState)(false), j = !!(null == (t2 = s.UU[n2]) ? void 0 : t2.supportsAddOn), C = v && j && b.canPurchaseInline, I = v && w && j && "picker" !== x, S = I ? "Buy More Words" : "Upgrade";
    return { ctaLabel: S, ctaIcon: v && !I ? { src: "https://cdn.paperpal.com/assets/images/icons/pro-icon.webp", alt: "Pro" } : { src: h, alt: "Prime" }, activate: () => {
      var e3;
      if (f({ action: "upgrade", checkType: n2, ctaLabel: S, runId: null == g ? void 0 : g.runId, checkRunId: null == g ? void 0 : g.checkRunId }), b.canPurchaseInline) {
        (0, a.Co)((0, c.fb)(l.Lo.getState().activeSessionId)), k(true);
        return;
      }
      b.openExternal(null != (e3 = (0, s.g_)(n2)) ? e3 : b.plansUrl);
    }, dialog: b.canPurchaseInline && y ? (0, r.jsx)(i.Suspense, { fallback: null, children: (0, r.jsx)(p, { mode: C ? "add-on" : "plans", check: n2, row: g, onClose: () => {
      (0, a.WH)(), k(false);
    } }) }) : null, intent: I ? "add-on-purchase-intent" : "upgrade-intent" };
  }
}, 15315: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => r });
  var r = (function(e2) {
    return e2.ChatGPT = "ChatGPT", e2.GoogleDoc = "GoogleDoc", e2.Notion = "Notion", e2.Overleaf = "Overleaf", e2.Unknown = "Unknown", e2;
  })({});
}, 15647: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => l, _: () => o });
  var r = n(80263), a = n(53239);
  let i = (0, a.createContext)({ setPendingImportFile: () => {
  }, consumePendingImportFile: () => null });
  function o(e2) {
    let { children: t2 } = e2, n2 = (0, a.useRef)(null), o2 = (0, a.useMemo)(() => ({ setPendingImportFile: (e3) => {
      n2.current = e3;
    }, consumePendingImportFile: () => {
      let e3 = n2.current;
      return n2.current = null, e3;
    } }), []);
    return (0, r.jsx)(i.Provider, { value: o2, children: t2 });
  }
  let l = () => (0, a.useContext)(i);
}, 17065: (e, t, n) => {
  "use strict";
  n.d(t, { h: () => f });
  var r = n(80263), a = n(24160), i = n(26881), o = n(73168), l = n.n(o), s = n(53239), c = n(16669);
  let d = (e2) => {
    let { timestamp: t2, isChinaUser: n2 } = e2, a2 = (0, s.useMemo)(() => n2 ? "demo.user3@example.test" : "demo.user2@example.test", [n2]), i2 = (0, s.useMemo)(() => null == t2 ? void 0 : t2.toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" }), [t2]);
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)(l(), { children: [(0, r.jsx)("title", { children: "Paperpal - Scheduled Maintenance" }), (0, r.jsx)("meta", { name: "description", content: "Paperpal is currently undergoing scheduled maintenance." }), (0, r.jsx)("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }), (0, r.jsx)("link", { rel: "icon", href: "/favicon.ico" })] }), (0, r.jsx)("main", { children: (0, r.jsxs)(u, { children: [(0, r.jsx)(p, { src: "https://cdn.paperpal.com/assets/images/paperpal_editage_logo.webp", alt: "Paperpal Logo", "data-test-id": "paperpal-logo" }), (0, r.jsxs)(g, { "data-test-id": "downtime-card", children: [(0, r.jsx)(h, { children: "We'll be back soon!" }), (0, r.jsxs)(m, { children: ["We're performing scheduled maintenance to upgrade our product, which will take approximately 10 minutes starting at ", i2, ". We apologise for any inconvenience and appreciate your patience. The service will be back online shortly."] }), (0, r.jsxs)(m, { children: ["For issues, contact support at", " ", (0, r.jsx)("a", { href: "mailto:".concat(a2), "data-test-id": "contact-email", children: a2 })] })] }), (0, r.jsxs)(x, { children: ["\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Paperpal. All rights reserved."] })] }) })] });
  }, u = (0, c.I4)("div", { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", minHeight: "100%", textAlign: "center", background: "linear-gradient(to bottom, ".concat(c.w4.colors.blue2, ", ").concat(c.w4.colors.white, ")") }), p = (0, c.I4)("img", { width: "180px", marginBottom: "2rem" }), h = (0, c.I4)("h1", { fontSize: "2.5rem", fontWeight: 700, color: c.w4.colors.blue9, marginBottom: "1.5rem" }), m = (0, c.I4)("p", { fontSize: "16px", lineHeight: 1.5, color: c.w4.colors.gray12, maxWidth: "700px", marginBottom: "2rem", textAlign: "left" }), g = (0, c.I4)("div", { backgroundColor: c.w4.colors.white, borderRadius: "12px", boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)", padding: "2.5rem", width: "100%", maxWidth: "650px", marginBottom: "2rem" }), x = (0, c.I4)("footer", { marginTop: "auto", padding: "1rem", color: c.w4.colors.gray10, fontSize: "0.9rem" }), f = (e2) => {
    let { isChinaUser: t2 = false } = e2, { isCurrentDowntime: n2, maintainenceStartTimestamp: o2, maintainenceStopTimestamp: l2, isUpcomingDowntime: s2 } = (0, a._)();
    return n2 ? (0, r.jsx)(d, { timestamp: o2, isChinaUser: t2, "data-test-id": "current-downtime-message" }) : s2 ? (0, r.jsx)(i.i, { isChinaUser: t2, startTimestamp: o2, stopTimestamp: l2, "data-test-id": "upcoming-downtime-banner" }) : null;
  };
}, 18563: (e, t, n) => {
  "use strict";
  n.d(t, { Au: () => u, LK: () => p, MN: () => m, Ms: () => d, Nt: () => c, Sz: () => h, Tu: () => g, Wc: () => x, e7: () => l, wW: () => s, zA: () => o });
  var r = n(16669), a = n(50692), i = n(41112);
  let o = (0, r.I4)("div", { containerType: "inline-size", border: "1px solid ".concat(r.w4.colors.gray7), backgroundColor: r.w4.colors.gray1, position: "relative", display: "flex", flexDirection: "column", borderRadius: (0, a.D)(12), marginInline: (0, a.D)(0), boxShadow: "0 1px 4px rgba(0,0,0,0.06)", transition: "border-color 0.15s, box-shadow 0.15s", "&:focus-within": { borderColor: r.w4.colors.blue7, boxShadow: "none" }, "& .rich-text-editor": { width: "100%", position: "relative", zIndex: 1, "& .tiptap": { border: 0, paddingInline: (0, a.D)(12), paddingRight: (0, a.D)(12), minHeight: 60, maxHeight: 180, overflowY: "auto", paddingTop: (0, a.D)(10), paddingBottom: (0, a.D)(6), boxShadow: "none", borderRadius: 0, fontSize: (0, a.D)(16), fontWeight: 400, lineHeight: 1.5, color: r.w4.colors.gray12, caretColor: r.w4.colors.blue11, "@media (max-height: 500px)": { minHeight: 60 }, "@media (max-width: 370px)": { minHeight: 60 }, mark: { fontWeight: 600, backgroundColor: "".concat(r.w4.colors.blueAlpha5, " !important"), color: "".concat(r.w4.colors.blue11, " !important"), paddingBlock: (0, a.D)(2), borderRadius: (0, a.D)(4), boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }, "p.is-empty::before": { color: r.w4.colors.gray8, fontSize: (0, a.D)(16), fontWeight: 400 } } }, "& .rich-text-editor.full-height": { display: "flex", flex: 1, minHeight: 0, "& .tiptap": { flex: 1, minHeight: "100%", maxHeight: "none" } }, "& .full-height": { overflowY: "auto" }, variants: { isContextAvailable: { true: {}, false: {} }, isMobileWeb: { true: { marginBottom: "auto", boxShadow: "none", border: "1.5px solid ".concat(r.w4.colors.gray8) } }, isFileRequired: { true: { borderColor: r.w4.colors.red9, "&:focus-within": { borderColor: r.w4.colors.red9, boxShadow: "0 0 0 3px rgba(204,36,75,0.12)" } } }, isError: { true: { borderColor: r.w4.colors.red9 } }, isOnDashboard: { true: { boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)", background: "linear-gradient(to top, ".concat(r.w4.colors.blue2, " 0px, ").concat(r.w4.colors.blue2, " 45px, white 45px, white 100%)"), marginInline: (0, a.D)(0), "& .rich-text-editor": { width: "100%", "& .tiptap": { maxWidth: "100%" } } } }, fullWidth: { true: { borderRadius: 0, borderInline: 0, borderBottom: 0, marginInline: 0, "&:focus-within": { borderColor: "transparent", boxShadow: "inset 0 1.5px 0 ".concat(r.w4.colors.blue7) } }, false: {} }, withoutBorder: { true: { border: "none", boxShadow: "none", "&:focus-within": { borderColor: "transparent", boxShadow: "none" } } }, layout: { column: {}, row: { "& > [data-chat-footer]": { position: "absolute", right: 0, bottom: 0, flexShrink: 0 }, "& > [data-chat-editor] .rich-text-editor .tiptap": { minHeight: (0, a.D)(2), paddingBottom: (0, a.D)(7) }, '& > [data-chat-footer] [data-test-id="submit-button"]': { height: 27, width: 27, borderRadius: (0, a.D)(6), "> span": { width: (0, a.D)(14), height: (0, a.D)(14) } } } } }, compoundVariants: [] }), l = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(6), paddingInline: (0, a.D)(10), paddingTop: (0, a.D)(8), paddingBottom: (0, a.D)(8), overflow: "hidden", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, flexShrink: 0 }), s = (0, r.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, a.D)(4), position: "relative", backgroundColor: r.w4.colors.white, border: "1px solid ".concat(r.w4.colors.gray5), borderRadius: (0, a.D)(6), padding: "".concat((0, a.D)(3), " ").concat((0, a.D)(6), " ").concat((0, a.D)(3), " ").concat((0, a.D)(4)), fontSize: (0, a.D)(12), fontWeight: 500, color: r.w4.colors.gray12, maxHeight: (0, a.D)(32), flexShrink: 0, "& [data-remove]": { opacity: 0, position: "absolute", right: (0, a.D)(4), top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", width: (0, a.D)(16), height: (0, a.D)(16), borderRadius: (0, a.D)(3), background: r.w4.colors.gray4, border: "none", boxShadow: "none", padding: 0, transition: "opacity 0.15s ease" }, "&:hover [data-remove]": { opacity: 1 }, variants: { variant: { default: {}, loading: { color: r.w4.colors.blue12, backgroundColor: r.w4.colors.blue2 }, error: { color: r.w4.colors.red11, backgroundColor: r.w4.colors.red2 } } } }), c = (0, r.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", paddingInline: (0, a.D)(8), paddingBlock: (0, a.D)(6), "@container (max-width: 380px)": { paddingInline: (0, a.D)(6), paddingBlock: (0, a.D)(4) }, variants: { isNoPadding: { true: { marginTop: (0, a.D)(6), paddingInline: 0, paddingBlock: 0 } } } }), d = (0, r.I4)("div", { width: "100%", paddingInline: (0, a.D)(8), paddingBottom: (0, a.D)(4), "@container (max-width: 380px)": { paddingInline: (0, a.D)(6) } }), u = (0, r.I4)(i.vu, { maxWidth: 160, display: "flex", backgroundColor: r.w4.colors.gray2, alignItems: "center", gap: (0, a.D)(4), paddingLeft: (0, a.D)(8), paddingRight: (0, a.D)(4), height: "27px", flexShrink: 0 });
  (0, r.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, a.D)(5), maxWidth: 220, minWidth: 0, height: (0, a.D)(26), paddingLeft: (0, a.D)(6), paddingRight: (0, a.D)(3), borderRadius: (0, a.D)(20), border: "1px solid ".concat(r.w4.colors.gray5), backgroundColor: r.w4.colors.gray2, fontSize: (0, a.D)(12), fontWeight: 500, color: r.w4.colors.gray12, flexShrink: 0, transition: "background 0.18s ease, border-color 0.18s ease", "&:hover": { backgroundColor: r.w4.colors.gray3, borderColor: r.w4.colors.gray6 }, variants: { isStale: { true: { borderStyle: "dashed", color: r.w4.colors.gray11 } } } }), (0, r.I4)("img", { width: (0, a.D)(14), height: (0, a.D)(14), borderRadius: (0, a.D)(3), flexShrink: 0, objectFit: "contain" }), (0, r.I4)("span", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }), (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(8), minWidth: 0, padding: "".concat((0, a.D)(6), " ").concat((0, a.D)(8)), borderRadius: (0, a.D)(6), border: "1px solid transparent", backgroundColor: r.w4.colors.gray1, variants: { state: { default: {}, attached: { borderColor: r.w4.colors.green7, backgroundColor: r.w4.colors.green2 }, error: { borderColor: r.w4.colors.red7, backgroundColor: r.w4.colors.red2 } } }, defaultVariants: { state: "default" } }), (0, r.I4)("span", { display: "grid", placeItems: "center", width: (0, a.D)(18), height: (0, a.D)(18), flexShrink: 0 }), (0, r.I4)("div", { display: "flex", flexDirection: "column", gap: (0, a.D)(1), flex: 1, minWidth: 0 }), (0, r.I4)("span", { fontSize: (0, a.D)(12), fontWeight: 600, color: r.w4.colors.gray12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }), (0, r.I4)("span", { fontSize: (0, a.D)(10), color: r.w4.colors.gray11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", variants: { isError: { true: { color: r.w4.colors.red11 } } } }), (0, r.I4)("input", { width: (0, a.D)(14), height: (0, a.D)(14), flexShrink: 0, margin: 0, cursor: "pointer", accentColor: r.w4.colors.blue11.toString(), "&:disabled": { cursor: "default", opacity: 0.5 } });
  let p = (0, r.I4)("div", { display: "flex", alignItems: "center", flex: 1, minWidth: 0, overflow: "hidden", gap: (0, a.D)(4) }), h = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(8), minWidth: 0, overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, variants: { isVoiceActive: { true: { "@container (max-width: 560px)": { display: "none" } } } } }), m = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(12), flexShrink: 0 }), g = (0, r.I4)("div", { padding: (0, a.D)(5), backgroundColor: r.w4.colors.white, borderRadius: 6, display: "flex", alignItems: "center", fontSize: (0, a.D)(12) });
  (0, r.I4)("div", { position: "relative" }), (0, r.I4)("div", { display: "flex", flexDirection: "column", marginInline: (0, a.D)(10), marginTop: (0, a.D)(8), marginBottom: 0, backgroundColor: r.w4.colors.gray2, borderTop: "1px solid ".concat(r.w4.colors.gray5), borderLeft: "1px solid ".concat(r.w4.colors.gray5), borderRight: "1px solid ".concat(r.w4.colors.gray5), borderTopLeftRadius: (0, a.D)(10), borderTopRightRadius: (0, a.D)(10), borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }), (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(6), padding: "".concat((0, a.D)(7), " ").concat((0, a.D)(6), " ").concat((0, a.D)(7), " ").concat((0, a.D)(10)) }), (0, r.I4)("button", { display: "flex", alignItems: "center", gap: (0, a.D)(6), flex: 1, minWidth: 0, border: "none", background: "transparent", padding: 0, cursor: "pointer", fontFamily: "inherit", textAlign: "left", color: r.w4.colors.gray12 }), (0, r.I4)("div", { display: "flex", flexDirection: "column", gap: (0, a.D)(4), padding: "0 ".concat((0, a.D)(8), " ").concat((0, a.D)(8)), maxHeight: (0, a.D)(200), overflowY: "auto" }), (0, r.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(6), padding: "0 ".concat((0, a.D)(8), " ").concat((0, a.D)(8)) }), (0, r.I4)("button", { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: (0, a.D)(5), flexShrink: 0, minWidth: 0, cursor: "pointer", fontFamily: "inherit", fontSize: (0, a.D)(11), fontWeight: 600, padding: "".concat((0, a.D)(6), " ").concat((0, a.D)(10)), borderRadius: (0, a.D)(6), border: "1px solid transparent", "&:disabled": { opacity: 0.5, cursor: "default" }, variants: { tone: { primary: { background: r.w4.colors.blue11, color: r.w4.colors.gray1, "&:hover:not(:disabled)": { background: r.w4.colors.blue12 } }, secondary: { background: r.w4.colors.gray1, color: r.w4.colors.blue11, borderColor: r.w4.colors.gray6, "&:hover:not(:disabled)": { background: r.w4.colors.blue2, borderColor: r.w4.colors.blue7 } } } }, defaultVariants: { tone: "primary" } }), (0, r.I4)("div", { display: "inline-flex", alignItems: "stretch", flexShrink: 0, minWidth: 0, "& > button:first-child": { borderTopRightRadius: 0, borderBottomRightRadius: 0 }, "& > button:last-child": { borderTopLeftRadius: 0, borderBottomLeftRadius: 0, borderLeftColor: "transparent", paddingInline: (0, a.D)(6) } }), (0, r.I4)("div", { position: "absolute", bottom: "100%", right: (0, a.D)(10), marginBottom: (0, a.D)(6), zIndex: 20, borderRadius: (0, a.D)(8), border: "1px solid ".concat(r.w4.colors.gray5), background: r.w4.colors.gray1, boxShadow: "0 6px 20px rgba(0,0,0,0.10)", overflow: "hidden" }), (0, r.I4)("button", { display: "flex", alignItems: "center", gap: (0, a.D)(8), width: "100%", border: "none", borderBottom: "1px solid ".concat(r.w4.colors.gray4), background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left", padding: "".concat((0, a.D)(8), " ").concat((0, a.D)(10)), fontSize: (0, a.D)(12), color: r.w4.colors.gray12, "&:hover": { background: r.w4.colors.gray3 } });
  let x = (0, r.I4)("span", { position: "absolute", top: 9.5, left: (0, a.D)(8), backgroundColor: r.w4.colors.blue4, padding: "".concat((0, a.D)(2), " ").concat((0, a.D)(8)), borderRadius: (0, a.D)(6), fontWeight: 600, fontSize: (0, a.D)(13), color: r.w4.colors.blue11, "+ .rich-text-editor .tiptap.ProseMirror": { paddingLeft: 95 }, "+ .rich-text-editor + [data-animated-placeholder]": { left: "95px !important" } });
}, 19710: (e, t, n) => {
  "use strict";
  n.d(t, { I: () => s, W: () => l });
  var r = n(78773), a = n(79211), i = n(53239), o = n(78370);
  let l = function(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n2 = e2.includes("submission");
    return { AI_DETECTION: e2.includes("aiDetection"), PLAGIARISM: e2.includes("plagiarism"), REFERENCE_CHECKS: e2.includes("references"), GRAMMAR: e2.includes("grammar"), ...t2 ? { JOURNAL_FIT: n2 } : { SUBMISSION_CHECK: n2 } };
  };
  function s() {
    let { webApiClient: e2 } = (0, o.p)(), t2 = (0, a.e)(), n2 = (0, i.useCallback)(async (t3) => {
      let { references: n3, ...r2 } = t3, a2 = await e2.post("/api/v1/document/trigger-checks", { ...r2, exportRequest: null != n3 ? n3 : { citations: [] } });
      return { documentId: a2.documentId, isNewHealthCheckRun: a2.isNewHealthCheckRun };
    }, [e2]);
    return (0, r.useMutation)({ mutationFn: n2, retry: false, onError: () => {
      t2.pushError(Error("trigger health check api failed"), { type: "HttpError", context: { errorName: "useTriggerHealthCheckError" } });
    } });
  }
}, 21046: (e, t, n) => {
  "use strict";
  n.d(t, { Fr: () => i, MQ: () => l, Sg: () => o, ht: () => a }), n(80263);
  var r = n(8898);
  let a = ["Checking your manuscript across billions of sources to ensure originality\u2026", "Evaluating clarity, grammar, and quality to strengthen your draft\u2026", "Detecting AI-generated text and finding what\u2019s authentically yours...", "Assessing journal compliance, reviewing methodology and statistics, checking literature novelty and references, and evaluating guideline compliance..."], i = "You deleted this report from your AI detector history. Run a new check to generate a fresh report", o = { FILE_UPLOAD_SUCCESSFUL: "Uploading file", EXTRACTING_DOCUMENT_CONTENT: "Extracting document content", EXTRACTING_REFERENCES: "Extracting references", ENRICHING_REFERENCES: "Enriching references", REFERENCE_ANALYSIS: "Analyzing reference quality", WEB_REPORT_READY: "Preparing report", DOCX_REPORT_READY: "Generating PDF report" }, l = (e2) => {
    var t2;
    return [{ plans: "Plans", free: "Free", prime: "Prime", currentPlan: "Current plan", getStarted: "Get started", onwards: "onwards", perYear: "BEST VALUE", greenTextSaving: "Save ", effectively: "Effectively", buttonCta: "Continue to payment", cardHeading: null != (t2 = e2.cardHeading) ? t2 : "Upgrade", taxStatement: e2.taxStatement, editageCardDetail: e2.editageCardDetail, vwoPerMonthTag: "<b style='font-size: 20px; line-height: 32px; color: #051E57; font-weight: 700;'>{{price}}</b> /month", discountPriceSubtagMonthly: "Pay <span style='text-decoration: line-through; font-size: 14px'>{{strikeOffAmount}}</span> {{discountedPrice}} every month", discountPriceSubtagQuarterly: "Pay <span style='text-decoration: line-through; font-size: 14px'>{{strikeOffAmount}}</span> {{discountedPrice}} every 3 months", discountPriceSubtagAnnual: "Pay <span style='text-decoration: line-through; font-size: 14px'>{{strikeOffAmount}}</span> {{discountedPrice}} once a year", proCardBadgeVariant: r._X.SUBMISSIONS, ...e2 }];
  };
}, 21350: (e, t, n) => {
  "use strict";
  n.d(t, { s: () => v });
  var r = n(80263), a = n(40744), i = n(53239), o = n(16669), l = n(85753), s = n(49155), c = n(77651), d = n(83670);
  let u = (0, o.I4)("div", { padding: "23px 24px", borderRadius: "10px", background: o.w4.colors.blue2, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "inset 0 0 24px rgb(183, 205, 248)", height: "100%", paddingBottom: "40px", "@lg": { paddingBottom: "23px" }, "& > .close-icon": { "@sm": { display: "none" } }, variants: { bannerTheme: { yellow: { background: o.w4.colors.yellow1, border: "1px solid ".concat(o.w4.colors.yellow6), boxShadow: "inset 0 0 24px rgb(255, 235, 163)" }, blue: { boxShadow: "inset 0 0 24px rgb(183, 205, 248)" }, blueGradient: { background: "linear-gradient(104.29deg, #C1D5FE 2.62%, #EDF3FF 30.93%, #F6F6F4 54.74%, #FFE0E6 78%, #FBDFC6 96.07%)", position: "relative", boxShadow: "none", "&::before, &::after": { content: "", position: "absolute", top: 0, backgroundSize: "contain", width: "100px", height: "100%", backgroundImage: "url(https://cdn.paperpal.com/assets/images/texture-bg-blue.webp)", backgroundRepeat: "repeat-y", zIndex: 1 }, "&::before": { left: 0, transform: "scaleX(-1)" }, "&::after": { right: 0 } } } } }), p = (0, o.I4)("div", { display: "flex", flexGrow: "1", justifyContent: "space-between", alignItems: "center", fontSize: "16px", color: o.w4.colors.blue12, flexDirection: "column", gap: "15px", "& > div > p > .bold": { fontWeight: 700 }, "@lg": { flexDirection: "row" }, "@md": { "& > div": { minWidth: "120px" } }, "& > a": { marginLeft: "15px", whiteSpace: "nowrap", fontSize: "12px", lineHeight: "16px", padding: "4px", borderRadius: "4px", border: 0, "@sm": { marginLeft: "12px" } }, "@sm": { fontSize: "12px" }, variants: { isCloseButton: { true: { justifyContent: "flex-start", marginRight: "15px" } } } }), h = (0, o.I4)("div", { "& > a": { padding: "7px", backgroundColor: o.w4.colors.blue11, borderRadius: "5px", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }, variants: { bannerTheme: { yellow: { "& > a": { backgroundColor: o.w4.colors.black } }, blue: { "& > a": { backgroundColor: o.w4.colors.blue11 } }, blueGradient: { "& > a": { backgroundColor: o.w4.colors.blue12, zIndex: 2, position: "relative" } } }, buttonWidth: { default: { minWidth: "247px" }, small: { minWidth: "180px" } } }, defaultVariants: { buttonWidth: "default" } }), m = (0, o.I4)("div", { display: "flex", alignItems: "center" }), g = (0, o.I4)("div", { backgroundRepeat: "no-repeat", backgroundSize: "contain", backgroundPosition: "center", marginRight: "12px", flexShrink: 0, "@sm": { marginRight: "8px" }, variants: { bannerImg: { default: { height: "32px", width: "78px", backgroundImage: "url(https://cdn.paperpal.com/assets/images/icons/trusted-experts-02.png)", "@sm": { backgroundImage: "url(https://cdn.paperpal.com/assets/images/icons/trusted-experts-m-02.png)", width: "32px" } }, "live-demo": { backgroundImage: "url(https://cdn.paperpal.com/assets/images/live-demo.png)", width: "168px", height: "102px", "@md": { width: "85px" }, "@sm": { display: "none" } }, "ondemand-demo": { backgroundImage: "url(https://cdn.paperpal.com/assets/images/ondemand-demo.webp)", width: "245px", height: "102px", "@md": { width: "85px" }, "@sm": { display: "none" } } } }, defaultVariants: { bannerImg: "default" } }), x = (0, o.AH)({ fill: o.w4.colors.blue12, width: "12px", height: "12px" }), f = (0, o.I4)("span", { backgroundColor: o.w4.colors.yellow3, border: "1px solid ".concat(o.w4.colors.yellow8), fontSize: "12px", fontWeight: o.w4.fontWeights.semiBold, borderRadius: "5px", display: "inline-flex", padding: "4px", marginRight: "8px" }), b = (0, o.I4)("span", { fontSize: "24px", fontWeight: o.w4.fontWeights.semiBold, fontFamily: o.w4.fonts.serif }), v = (e2) => {
    let { boldTitle: t2, description: n2, link: o2, buttonWidth: v2, buttonText: w = "Learn More", buttonIcon: y, showCloseIcon: k = false, marginTop: j = "0px", sectionName: C = "Dashboard", isVisible: I = true, onClose: S, bannerTheme: D = "blue", tagText: T, bannerImg: _, trackingName: A = "Editage-service-nudge", intent: E = "paperpal-service-connects" } = e2, { trackCommonEvent: P } = (0, a._)();
    return ((0, i.useEffect)(() => {
      I && P({ type: "view-to-track-paperpal", elementName: A, sectionName: C }, { intent: E });
    }, [P, C, I, A, E]), I) ? (0, r.jsxs)(u, { bannerTheme: D, css: { marginTop: j, pointerEvents: "auto" }, children: [(0, r.jsxs)(p, { isCloseButton: k, children: [(0, r.jsxs)(m, { children: [(0, r.jsx)(g, { bannerImg: _ }), (0, r.jsxs)("p", { children: [t2 && (0, r.jsxs)(r.Fragment, { children: [T && (0, r.jsxs)(f, { children: [(0, r.jsx)(s.v, { stroke: "transparent", width: 20 }), T] }), (0, r.jsx)(b, { children: t2 }), (0, r.jsx)("br", {})] }), (0, r.jsx)("span", { dangerouslySetInnerHTML: { __html: n2 } })] })] }), (0, r.jsx)(h, { bannerTheme: D, buttonWidth: v2, children: (0, r.jsxs)(l.$, { href: o2, target: "_blank", variant: "solid", fullWidth: true, trackingName: A, trackingProperties: { sectionName: C, CTALabel: w, intent: E }, dataId: w, children: [y && (0, r.jsx)(c.I, { name: y, variant: "regular" }), w] }) })] }), k && (0, r.jsx)(l.$, { color: "tertiaryReversed", variant: "link", trackingName: A, trackingProperties: { sectionName: C, CTALabel: "Close", intent: E }, onClick: S, children: (0, r.jsx)(d.x, { className: x() }) })] }) : null;
  };
}, 21901: (e, t, n) => {
  "use strict";
  function r(e2, t2) {
    if (!e2) return "";
    let n2 = null != t2 ? t2 : 2, r2 = e2.trim().split(" ");
    if (r2.length <= 2 * n2) return e2;
    let a = r2.slice(0, n2).join(" "), i = r2.slice(-n2).join(" ");
    return "".concat(a, "...").concat(i);
  }
  n.d(t, { $: () => r });
}, 22674: (e, t, n) => {
  "use strict";
  n.d(t, { C: () => o, y: () => i });
  var r = n(68504), a = n(73180);
  function i(e2) {
    let { prompt: t2, editorPrompt: n2, label: a2, emptyDocumentTitle: i2, emptyDocumentBody: o2, docxOnly: l, suppressPillLabel: s, attachedFiles: c, isProcessing: d, hasEditorDocument: u, fillInput: p, setPendingQuickAction: h, onSend: m } = e2, g = { label: a2, prompt: t2, emptyDocumentTitle: i2, emptyDocumentBody: o2, docxOnly: l, suppressPillLabel: s }, x = (e3) => {
      null == p || p(""), m(e3, { sourceOfRequest: "quick_action", quickActionOption: a2, suppressDocumentContext: true });
    };
    if (!(0, r.B9)(c, l)) return u && n2 ? void x(n2) : (null == p || p(""), void h({ ...g, stage: "attachment-required" }));
    if (d) {
      null == p || p(t2), h({ ...g, stage: "document-ready" });
      return;
    }
    x(t2);
  }
  async function o(e2) {
    let { prompt: t2, label: n2, displayLabel: r2, emptyDocumentTitle: i2, suppressPillLabel: o2, documentController: l, hasAttachedOrUploadingDocument: s, fillInput: c, setPendingQuickAction: d, onSend: u } = e2, p = l ? await (0, a.kU)(l) : 0, h = (0, a.y2)(p);
    if (null === h) {
      null == c || c(""), u(t2, { sourceOfRequest: "quick_action", quickActionOption: n2, suppressDocumentContext: true });
      return;
    }
    if (s) {
      null == c || c(t2), d({ label: n2, displayLabel: r2, prompt: t2, emptyDocumentTitle: i2, suppressPillLabel: o2, stage: "document-ready" });
      return;
    }
    null == c || c(""), d({ label: n2, displayLabel: r2, prompt: t2, emptyDocumentTitle: i2, suppressPillLabel: o2, stage: h });
  }
}, 22874: (e, t, n) => {
  "use strict";
  n.d(t, { If: () => h, JD: () => u, ay: () => s, kR: () => p });
  var r = n(80263), a = n(16669), i = n(50692), o = n(53239), l = n(37034);
  let s = 4e3, c = (0, a.i7)({ "0%": { boxShadow: "0 0 0 0 rgba(0, 84, 241, 0.55)" }, "70%": { boxShadow: "0 0 0 ".concat((0, i.D)(10), " rgba(0, 84, 241, 0)") }, "100%": { boxShadow: "0 0 0 0 rgba(0, 84, 241, 0)" } }), d = (0, a.i7)({ from: { opacity: 0, transform: "translateY(".concat((0, i.D)(6), ")") }, to: { opacity: 1, transform: "translateY(0)" } }), u = (0, a.AH)({ animation: "".concat(c, " 1.4s ease-out 3") });
  function p(e2) {
    let { anchorEl: t2, title: n2, children: a2 } = e2, [i2, s2] = (0, o.useState)(null);
    if ((0, o.useEffect)(() => {
      if (!t2) return void s2(null);
      let e3 = () => s2(t2.getBoundingClientRect());
      return e3(), window.addEventListener("resize", e3), window.addEventListener("scroll", e3, true), () => {
        window.removeEventListener("resize", e3), window.removeEventListener("scroll", e3, true);
      };
    }, [t2]), "undefined" == typeof document || !i2 || 0 === i2.width) return null;
    let c2 = i2.top < 96, d2 = Math.max(12, Math.min(i2.left, window.innerWidth - 296)), u2 = Math.min(24 + Math.max(0, i2.left - d2), 250);
    return (0, l.createPortal)((0, r.jsx)(m, { children: (0, r.jsxs)(g, { below: c2, style: { top: c2 ? i2.bottom + 12 : void 0, bottom: c2 ? void 0 : window.innerHeight - i2.top + 12, left: d2 }, children: [(0, r.jsx)(x, { children: n2 }), (0, r.jsx)(f, { children: a2 }), (0, r.jsx)(b, { below: c2, style: { left: u2 } })] }) }), document.body);
  }
  function h(e2) {
    let { anchorEl: t2 } = e2;
    return (0, r.jsx)(p, { anchorEl: t2, title: "Change citation style", children: "Use this to format citation styles before inserting. The selected style applies to the subsequent responses in this chat." });
  }
  let m = (0, a.I4)("div", { position: "fixed", inset: 0, zIndex: 1002, pointerEvents: "none" }), g = (0, a.I4)("div", { position: "fixed", width: "284px", maxWidth: "90vw", padding: "".concat((0, i.D)(12), " ").concat((0, i.D)(14)), borderRadius: (0, i.D)(10), backgroundColor: a.w4.colors.blue11, color: a.w4.colors.white, boxShadow: "hsl(206 22% 7% / 35%) 0px 10px 30px -12px", animation: "".concat(d, " 220ms ease-out"), variants: { below: { true: {}, false: {} } } }), x = (0, a.I4)("p", { margin: 0, fontSize: (0, i.D)(13), fontWeight: a.w4.fontWeights.semiBold }), f = (0, a.I4)("p", { margin: "".concat((0, i.D)(4), " 0 0"), fontSize: (0, i.D)(12), lineHeight: (0, i.D)(18), opacity: 0.92, "& strong": { fontWeight: a.w4.fontWeights.semiBold, opacity: 1 } }), b = (0, a.I4)("span", { position: "absolute", left: (0, i.D)(24), width: (0, i.D)(10), height: (0, i.D)(10), backgroundColor: a.w4.colors.blue11, transform: "rotate(45deg)", variants: { below: { true: { top: "-4px" }, false: { bottom: "-4px" } } } });
}, 23935: (e, t, n) => {
  "use strict";
  n.d(t, { C: () => p });
  var r = n(80263), a = n(77651), i = n(58973), o = n(16669), l = n(85753), s = n(50692), c = n(84392), d = n(53239), u = n(97718);
  let p = (e2) => {
    let { onReset: t2 } = e2, [n2, o2] = (0, d.useState)(5);
    return (0, d.useEffect)(() => {
      let e3 = setInterval(() => {
        o2((e4) => 0 === e4 ? (t2(), 0) : e4 - 1);
      }, 1e3);
      return () => {
        clearInterval(e3);
      };
    }, [t2]), (0, r.jsxs)("div", { className: "text-center py-6 px-6 flex flex-col gap-3 relative items-center min-w-[320px] w-[500px]", children: [(0, r.jsx)("div", { className: "flex justify-center items-center w-[20px] text-[22px] bg-green-4 text-green-9 rounded-full", children: (0, r.jsx)(a.I, { name: "check", variant: "regular", height: 10, width: 14 }) }), (0, r.jsx)(g, { children: u.wL }), (0, r.jsx)("p", { className: "text-gray-11 font-medium text-[14px]/[24px]", children: u.Ok }), (0, r.jsx)("div", { className: "pt-3", children: (0, r.jsx)(m, { id: "start-editing", ariaLabel: "Start editing", onClick: t2, css: { paddingInline: "40px" }, children: u.v3 }) }), (0, r.jsxs)("p", { className: "text-gray-11 text-[12px]/[18px] font-medium mt-1", children: [u.mw, n2] }), (0, r.jsx)(i.h, { tipInfo: "Cancel", children: (0, r.jsx)(h, { color: "secondary", onClick: t2, id: "close", ariaLabel: "close-upload-dialog", children: (0, r.jsx)(a.I, { name: "circleXmark", variant: "regular" }) }) })] });
  }, h = (0, o.I4)(l.$, { border: 0, fontSize: (0, s.D)(20), background: "transparent", color: o.w4.colors.gray11, paddingInline: 0, paddingBlock: 0, borderRadius: "50%", width: "auto", position: "absolute", right: 14, top: 8 }), m = (0, o.I4)(l.$, { paddingInline: (0, s.D)(16), paddingBlock: (0, s.D)(8), borderRadius: (0, s.D)(6), fontSize: (0, s.D)(14), fontWeight: 500, lineHeight: (0, s.D)(24) }), g = (0, o.I4)(c.P, { fontSize: (0, s.D)(26), fontWeight: 600, color: o.w4.colors.gray12 });
}, 26881: (e, t, n) => {
  "use strict";
  n.d(t, { i: () => l });
  var r = n(80263), a = n(53239), i = n(16669), o = n(84392);
  let l = (e2) => {
    let { isChinaUser: t2 = false, startTimestamp: n2, stopTimestamp: i2, message: l2 } = e2, d = (0, a.useMemo)(() => t2 ? "demo.user3@example.test" : "demo.user2@example.test", [t2]), u = (0, a.useMemo)(() => null == n2 ? void 0 : n2.toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" }), [n2]), p = (0, a.useMemo)(() => null == i2 ? void 0 : i2.toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" }), [i2]), h = (0, a.useMemo)(() => null == n2 ? void 0 : n2.toLocaleDateString("en-US", { month: "long", day: "numeric" }), [n2]);
    return (0, r.jsx)(s, { children: (0, r.jsx)(c, { children: (0, r.jsxs)(o.P, { size: "tiny", css: { lineHeight: "18px" }, children: [(0, r.jsxs)("b", { children: ["Scheduled Maintenance: ", h] }), (0, r.jsx)("br", {}), null != l2 ? l2 : (0, r.jsxs)(r.Fragment, { children: ["Our systems will be briefly unavailable on ", h, " from ", u, " ", "to ", p, " for routine maintenance. Access may be temporarily interrupted during this time. If you face any issues after this window, please contact support at", " ", (0, r.jsx)("a", { href: "mailto:".concat(d), children: d })] })] }) }) });
  }, s = (0, i.I4)("section", { padding: "10px 30px", backgroundColor: i.w4.colors.gray3, width: "100%" }), c = (0, i.I4)(o.P, { color: i.w4.colors.yellow11, fontWeight: i.w4.fontWeights.medium, backgroundColor: i.w4.colors.gray3, maxWidth: "1280px", margin: "0 auto" });
}, 28052: (e, t, n) => {
  "use strict";
  n.d(t, { IN: () => l, Pd: () => p, Vq: () => u, Xn: () => o, Yi: () => d, eH: () => i, iE: () => s, j8: () => c, ww: () => h });
  var r = n(80263), a = n(65e3);
  let i = (e2) => {
    let { children: t2, color: n2 = "default", className: a2 = "", style: i2 } = e2;
    return (0, r.jsx)("p", { className: "m-0 ".concat({ red: "text-red-9", amber: "text-[#D97706]", green: "text-green-9", blue: "text-blue-9", default: "text-blue-12" }[n2], " ").concat(a2, " text-[22px]/[28px] font-semibold"), style: { ...i2 }, children: t2 });
  }, o = (e2) => {
    let { children: t2, className: n2 = "" } = e2;
    return (0, r.jsx)("p", { className: "m-0 text-blue-12 ".concat(n2, " text-sm/[18px]"), children: t2 });
  }, l = (e2) => {
    let { children: t2, className: n2 = "" } = e2;
    return (0, r.jsx)("p", { className: "m-0 text-gray-11 ".concat(n2, " text-[12px]/[16px]"), children: t2 });
  }, s = (e2) => {
    let { children: t2, className: n2 = "" } = e2;
    return (0, r.jsx)("span", { className: "flex items-center gap-1 text-gray-11 ".concat(n2, " text-[12px]/[16px]"), children: t2 });
  }, c = () => (0, r.jsx)("div", { className: "flex-1" }), d = (e2) => {
    let { children: t2, className: n2 = "", ...a2 } = e2;
    return (0, r.jsx)("div", { className: "px-4 pb-6 w-full text-center ".concat(n2), ...a2, children: t2 });
  }, u = (e2) => {
    let { children: t2, className: n2 = "", ...a2 } = e2;
    return (0, r.jsx)("div", { className: "font-medium text-base text-gray-900 leading-3 sm:leading-6 ".concat(n2), ...a2, children: t2 });
  }, p = (e2) => {
    let { children: t2, className: n2 = "", ...a2 } = e2;
    return (0, r.jsx)("p", { className: "text-gray-900 font-normal ".concat(n2), ...a2, children: t2 });
  }, h = () => (0, r.jsx)("div", { className: "flex flex-col gap-6 items-center justify-center min-h-[250px]", children: (0, r.jsx)(a.y, { size: 40 }) });
}, 30446: () => {
}, 30936: (e, t, n) => {
  "use strict";
  n.d(t, { $M: () => l, FD: () => h, KC: () => p, Md: () => u, Xl: () => s });
  var r = n(80263), a = n(5796), i = n(53239), o = n(26881);
  let l = /* @__PURE__ */ new Date("2026-09-24T00:30:00.000Z"), s = /* @__PURE__ */ new Date("2026-09-24T03:00:00.000Z"), c = (e2) => e2.toLocaleDateString("en-US", { month: "long", day: "numeric" }), d = (e2) => e2.toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" }), u = function() {
    var e2, t2;
    let { documentId: n2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { data: r2, isLoading: o2 } = (0, a.w)({ documentId: n2 }), u2 = null != (e2 = null == r2 ? void 0 : r2.LS_DOWNTIME_EDIT_ENABLED) && e2, p2 = null != (t2 = null == r2 ? void 0 : r2.LS_DOWNTIME_BANNER_ENABLED) && t2;
    return (0, i.useMemo)(() => ({ showLsDowntimeEdit: u2, showLsDowntimeBanner: p2, isLsDowntimeResolved: !o2, expectedDowntime: c(l) === c(s) ? "".concat(c(l), ", ").concat(d(l), " to ").concat(d(s)) : "".concat(c(l), ", ").concat(d(l), " to ").concat(c(s), ", ").concat(d(s)) }), [u2, p2, o2]);
  }, p = (e2) => {
    let { isChinaUser: t2 = false } = e2, n2 = t2 ? "demo.user3@example.test" : "demo.user2@example.test", a2 = c(l), i2 = c(s);
    return (0, r.jsxs)(r.Fragment, { children: ["Grammar and Consistency will be temporarily unavailable", " ", a2 === i2 ? "on ".concat(a2, " between ").concat(d(l), " and ").concat(d(s)) : "from ".concat(a2, ", ").concat(d(l), " to ").concat(i2, ", ").concat(d(s)), " ", "for routine maintenance. Please reach out to", " ", (0, r.jsx)("a", { href: "mailto:".concat(n2), children: n2 }), " for any assistance."] });
  }, h = (e2) => {
    let { isChinaUser: t2 = false } = e2, { showLsDowntimeBanner: n2 } = u();
    return n2 ? (0, r.jsx)(o.i, { isChinaUser: t2, startTimestamp: l, stopTimestamp: s, message: (0, r.jsx)(p, { isChinaUser: t2 }) }) : null;
  };
}, 31030: (e, t, n) => {
  "use strict";
  n.d(t, { $Z: () => c, CX: () => x, GN: () => o, HD: () => y, IL: () => f, JV: () => b, Pu: () => m, UC: () => p, Yp: () => r, _l: () => h, ek: () => C, hN: () => d, k: () => u, lv: () => v, mm: () => w, nU: () => i, nY: () => j, qZ: () => k, sm: () => l, ty: () => g, ux: () => s });
  let r = "Create a detailed outline for a [enter document type] \ntopic: [describe your topic]. \nInclude clear sections and subsections, explain what to write under each section, and suggest 10 reliable references to help me get started.", a = ["[enter document type]", "[describe your topic]"];
  a.map((e2) => ({ token: e2, whenEmpty: "ask" }));
  let i = a.map((e2) => ({ token: e2, whenEmpty: "hint" })), o = "Answer my research question using relevant, credible academic sources. Synthesize key findings, explain supporting and conflicting evidence, highlight important limitations, and substantiate your answer with accurate, verifiable citations.\n[Type or paste your research question here]", l = "Find the strongest and most relevant academic citations to support the claims in my text. Match each claim to directly supporting, verifiable references. Flag any claims that are weakly supported, exaggerated, or contradicted by the literature.\n[Type/paste your text here OR select text in your document]", s = "Search deeply and recommend the most relevant, high-quality academic papers on my topic. Prioritize scientific rigor, relevance, and strength of evidence. Include influential and recent studies, summarize key contributions, and provide verifiable references.\n[Type or paste your research topic here]", c = "Find the latest relevant academic research on my topic, preferably from the last 3 years. Prioritize credible, peer-reviewed studies, summarize key findings and recent breakthroughs, highlight emerging trends and research gaps, and provide verifiable references.\n[Type or paste your research topic here]", d = "Identify the seminal, foundational, and landmark papers that shaped my research topic. Prioritize original discoveries, influential theories, and pioneering methods. Explain each paper's contribution, scientific significance, and impact on subsequent research, with verifiable citations.\n[Type or paste your research topic here]", u = "Help me draft a detailed, well-structured literature review on my topic. Find high-quality foundational and recent studies, organize findings thematically, critically compare existing research, identify disagreements and research gaps, and synthesize the evidence into a coherent academic narrative with verifiable citations.\n[Type or paste your literature review topic here]", p = "Review my document for problems with logical flow, structure, and redundancy.\nAssess:\n1. Flow: Identify abrupt transitions, gaps in reasoning, disconnected paragraphs, and places where the narrative becomes difficult to follow.\n2. Structure: Check whether sections and paragraphs follow a logical sequence, serve clear purposes, and are appropriately organized.\n3. Redundancy: Identify repeated arguments, findings, explanations, or information that could be consolidated or removed.\nFor each issue, quote the relevant passage, explain how it affects readability or coherence, and suggest a specific fix, such as reordering, merging, removing, or adding transitions.\nPresent findings in a table with location, issue, recommended change, and priority. Suggest a revised section order if necessary.\nHighlight what already flows well. Focus on substantive improvements rather than grammar, and do not rewrite the entire document or modify citations.", h = "Go through the provided document and find every claim that needs a citation but does not have one.\nLook especially for: statistics and figures, statements about what prior research has shown, definitions attributed to a field, and any claim a reviewer could challenge as unsupported.\nPresent the results as a table with three columns: the quoted claim | why it needs support | 2\u20133 real, recent sources that support it, each with authors, year, title, and a DOI or link.\nSearch the web for these sources and cite only work you can verify exists. If you cannot find a genuine source for a claim, say so explicitly and suggest how I could rephrase the claim so it no longer needs one. Never invent a citation, author, year, or DOI.\nDo not flag claims that are already cited, and do not change my existing citations.", m = "Provide a section-wise analysis of the strengths, weaknesses, critical flaws, and possibly missing sections in the document", g = "Examine each major conclusion and trace it to the reported results, analyses, and evidence. Flag unsupported interpretations, exaggerated claims, inconsistencies, and causal overreach. Suggest precise revisions without changing the underlying findings.", x = "Create a detailed outline. For each section and subsection, say what to write and roughly how long. Then, add a reading list of 10 key papers with authors, year, title and DOI.\nArticle type: [enter your article type]\nTopic: [describe your topic]", f = "Write a sample 500-750 word Introduction section for my paper. Cover why the topic matters and what is already known, state the research gap explicitly, and end with the aim and research questions. Cite every factual claim.\nTopic: [enter your topic]", b = "Draft a Grant Proposal concept covering Significance & Impact, Specific Aims (2\u20133 measurable), Approach & Timeline, and Expected Outcomes & Risk Mitigation. Support every claim with a real source and follow the funder's actual proposal format where one exists.\nTopic: [enter your topic here]\nFunding Agency/Program: [list your funding agency here]", v = "Draft a 1,000-word case report following the CARE reporting guidelines and covering the patient's presentation, timeline, diagnostic and therapeutic course, and outcomes, followed by a discussion of its significance in the current literature. Support every clinical claim with a real source, and follow the target journal's specific author guidelines where available.\nCase/Condition: [describe the clinical condition briefly]\nTarget Journal: [name the target journal here]", w = "Search for recent, reliable, and high-quality research on:", y = "Polish my writing for clarity, flow, and conciseness. Improve the sentence structure, remove redundancy, and make it more professional.", k = "Act as my academic supervisor and give me developmental feedback on my paper.\nAssess it in this order:\n1. Argument \u2014 is the central claim clear, and does the evidence actually support it?\n2. Structure \u2014 does each section do its job, and is anything missing or in the wrong place?\n3. Flow \u2014 where does the reasoning jump, repeat itself, or lose the reader?\nFor each issue: quote the specific passage, explain what is wrong, and show a concrete fix. Then rank the three problems that most affect whether this work gets accepted, and say plainly what I should fix first.\nDo not rewrite the whole document and do not alter my citations. Also tell me what is already working, so I do not undo it. Write in clear, direct language.", j = "Go through my open document and find every claim that needs a citation but does not have one.\nLook especially for: statistics and figures, statements about what prior research has shown, definitions attributed to a field, and any claim a reviewer could challenge as unsupported.\nPresent the results as a table with three columns: the quoted claim | why it needs support | 2\u20133 real, recent sources that support it, each with authors, year, title, and a DOI or link.\nSearch the web for these sources and cite only work you can verify exists. If you cannot find a genuine source for a claim, say so explicitly and suggest how I could rephrase the claim so it no longer needs one. Never invent a citation, author, year, or DOI.\nDo not flag claims that are already cited, and do not change my existing citations.", C = "Go through my open document and find every claim that needs a citation. Now, based on the paper that I've actually cited, verify whether the citation is suitable. If not, suggest a replacement citation. Look especially for any claim a reviewer could challenge as unsupported.\nPresent the results as a table with three columns: the quoted claim | why the current citation won't work | 2\u20133 real, recent sources that support it, each with authors, year, title, and a DOI or link.\nPerform an academic search for these sources. If you cannot find a genuine source for a claim, say so explicitly and suggest how I could rephrase the claim so it no longer needs one. Never invent a citation, author, year, or DOI.\nDo not flag claims that are already cited, and do not change my existing citations.";
}, 31832: (e, t, n) => {
  (window.__NEXT_P = window.__NEXT_P || []).push(["/", function() {
    return n(4354);
  }]);
}, 37327: () => {
}, 39253: () => {
}, 39267: (e, t, n) => {
  "use strict";
  n.d(t, { w: () => l });
  var r = n(80263), a = n(75751), i = n(50692), o = n(65e3);
  let l = () => (0, r.jsx)(a.az, { css: { display: "flex", flexDirection: "column", gap: (0, i.D)(24), alignItems: "center", justifyContent: "center", minHeight: 250 }, children: (0, r.jsx)(o.y, { size: 40 }) });
}, 40898: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => e_ });
  var r = n(80263), a = n(10500), i = n(77205), o = n(13037), l = n(66381), s = n(61993), c = n(50692), d = n(38506), u = n(76700), p = n(81089), h = n(72171), m = n(80485), g = n(58973), x = n(98956), f = n(77651), b = n(41112), v = n(99756), w = n(25885), y = n(38348), k = n(53239), j = n(95696), C = n(42099), I = n(47549), S = n(78773), D = n(78370), T = n(72619);
  let _ = ["translation-supported-languages"];
  var A = n(87226), E = n(75385), P = n(68857), R = n(82492), N = n(68504), M = n(2915), L = n(57376), F = n(16669), z = n(73180), O = n(77140), W = n(21901);
  function B(e2) {
    var t2, n2;
    let a2, { surface: o2 = "panel", onSend: l2, fillInputRef: s2, insertLanguagePlaceholderRef: c2, translateDefaultLanguage: d2, documentController: u2, userInputText: p2, hasAttachedOrUploadingDocument: h2, onOpenFilePicker: m2, attachedFiles: g2, onOpenDocumentCheckFilePicker: x2 } = e2, v2 = (0, E.Lo)((e3) => {
      var t3, n3;
      return (null != (n3 = null == (t3 = e3.pendingQuickAction) ? void 0 : t3.surface) ? n3 : "panel") === o2 ? e3.pendingQuickAction : null;
    }), w2 = (0, E.Lo)((e3) => e3.setPendingQuickAction), y2 = (0, E.Lo)((e3) => e3.clearPendingQuickAction), j2 = (0, E.Lo)((e3) => e3.streamingState.isStreaming), { selectedText: C2, hasResponse: I2 } = (0, O.bf)(), S2 = (0, O.Aj)(), { productName: D2 } = (0, i.Gz)(), T2 = "web" === D2, _2 = null == v2 ? void 0 : v2.stage, A2 = "word-count-empty" === _2 || "word-count-low" === _2 || "word-count-high" === _2, M2 = (0, z.ey)(u2, A2, o2), F2 = (null == v2 ? void 0 : v2.label) === "Translate", B2 = null == v2 ? void 0 : v2.targetLanguage, em2 = void 0 === B2 ? d2 : B2, eg2 = F2 && !!C2 && "use-selection" === S2.mode, ex2 = "choosing" === _2 || "translating" === _2 && (null == v2 ? void 0 : v2.contextKind) === "typed" && !(null == v2 ? void 0 : v2.preserveTypedText);
    (0, k.useEffect)(() => {
      if (v2 && F2) if (ex2 && eg2) {
        var e3;
        null == c2 || null == (e3 = c2.current) || e3.call(c2, em2, void 0, void 0, false), w2({ ...v2, stage: "translating", contextKind: "selection" });
      } else "translating" !== _2 || "selection" !== v2.contextKind || C2 || w2({ ...v2, stage: "choosing", contextKind: void 0 });
    }, [ex2, v2, _2, F2, eg2, C2, c2, em2, w2]), (0, k.useEffect)(() => {
      if (!v2 || !A2 || null === M2) return;
      let e3 = (0, z.y2)(M2);
      null === e3 ? (v2.awaitingDocument && l2(v2.prompt, { sourceOfRequest: "quick_action", quickActionOption: v2.label, suppressDocumentContext: true }), y2()) : e3 !== _2 && w2({ ...v2, stage: e3 });
    }, [M2, A2, v2, _2, l2, y2, w2]);
    let ef2 = !!m2;
    (0, k.useEffect)(() => {
      var e3;
      if (!(null == v2 ? void 0 : v2.awaitingDocument) || !ef2 || !h2) return;
      let { label: t3, displayLabel: n3, prompt: r2 } = v2;
      null == s2 || null == (e3 = s2.current) || e3.call(s2, r2), w2({ label: t3, displayLabel: n3, prompt: r2, surface: v2.surface, stage: "document-ready" });
    }, [v2, ef2, h2, s2, w2]);
    let eb2 = (0, N.B9)(g2, null == v2 ? void 0 : v2.docxOnly);
    if ((0, k.useEffect)(() => {
      var e3;
      (null == v2 ? void 0 : v2.stage) === "attachment-required" && eb2 && (null == s2 || null == (e3 = s2.current) || e3.call(s2, v2.prompt), w2({ ...v2, stage: "document-ready" }));
    }, [v2, eb2, s2, w2]), !v2 || F2 && v2.preserveTypedText || ex2 && eg2 || "document-ready" === _2 || "preset-fill" === _2) return null;
    if ("attachment-required" === _2) return (0, r.jsxs)(U, { children: [(0, r.jsxs)(H, { children: [(0, r.jsxs)(G, { children: [(0, r.jsx)(f.I, { name: "circleInfo", variant: "regular", height: 14, width: 14 }), null != (t2 = v2.emptyDocumentTitle) ? t2 : "".concat(v2.label, " needs an attached file")] }), (0, r.jsx)(b.nj, { size: "tiny", "aria-label": "Dismiss", "data-test-id": "quick-action-widget-dismiss", onClick: (e3) => {
      e3.stopPropagation(), y2();
    }, children: (0, r.jsx)(f.I, { name: "x", variant: "regular" }) })] }), v2.emptyDocumentBody && (0, r.jsx)(V, { children: v2.emptyDocumentBody }), x2 && (0, r.jsxs)(K, { type: "button", "data-test-id": "quick-action-attach-file", onClick: () => x2(v2.docxOnly), children: [(0, r.jsxs)(Y, { children: [(0, r.jsx)(f.I, { name: "arrowUpFromBracket", variant: "regular", height: 14, width: 14 }), "Attach a file"] }), (0, r.jsx)(J, { children: v2.docxOnly ? "DOCX up to 100 MB" : "PDF, DOCX up to 100 MB" })] })] });
    let { label: ev2, prompt: ew2 } = v2, ey2 = { sourceOfRequest: "quick_action", quickActionOption: ev2, suppressDocumentContext: true }, ek2 = (e3) => {
      var t3;
      l2((0, R.M)(ew2, { kind: "text", text: e3 }), ey2), null == s2 || null == (t3 = s2.current) || t3.call(s2, ""), y2();
    }, ej2 = (e3) => {
      var t3;
      null == c2 || null == (t3 = c2.current) || t3.call(c2, em2, e3, void 0, !B2), B2 && window.dispatchEvent(new Event(P.b8));
    }, eC2 = (e3) => {
      var t3;
      let n3 = null == (t3 = E.Lo.getState().documentContext) ? void 0 : t3.selectionHtml;
      l2((0, R.q)(ew2, { selectionHtml: n3, selectedText: e3 }), ey2), y2();
    };
    if (A2) {
      let e3 = "word-count-empty" === _2, { title: t3, body: a3 } = (function(e4) {
        let { stage: t4, copyLabel: n3, emptyTitle: r2, isWeb: a4, documentController: i2, documentWordCount: o3 } = e4;
        return "word-count-empty" === t4 ? { title: null != r2 ? r2 : "".concat(n3, " needs your document"), body: a4 ? i2 ? "Paste your text in the editor or import a file. Feedback is generated for the whole document. For best results, upload one file at a time." : "Paste your text below or import a file for a full-document review from the Agent. For best results, upload one file at a time." : "Paste your text in the message below. Feedback is generated for the whole document." } : "word-count-low" === t4 ? { title: "".concat(n3, " needs more content"), body: "".concat(n3, " needs at least ").concat(z.VK, " words. Your document currently has ").concat(null != o3 ? o3 : 0, ".") } : { title: "".concat(n3, " document is too long"), body: "".concat(n3, " allows up to ").concat(z.Jx.toLocaleString(), " words. Your document currently has ").concat((null != o3 ? o3 : 0).toLocaleString(), ".") };
      })({ stage: _2, copyLabel: null != (n2 = v2.displayLabel) ? n2 : ev2, emptyTitle: v2.emptyDocumentTitle, isWeb: T2, documentController: u2, documentWordCount: M2 });
      return (0, r.jsxs)(U, { children: [(0, r.jsxs)(H, { children: [(0, r.jsxs)(G, { children: [(0, r.jsx)(f.I, { name: e3 ? "circleInfo" : "circleExclamation", variant: "regular", height: 14, width: 14 }), t3] }), (0, r.jsx)(b.nj, { size: "tiny", "aria-label": "Dismiss", "data-test-id": "quick-action-widget-dismiss", onClick: (e4) => {
        e4.stopPropagation(), y2();
      }, children: (0, r.jsx)(f.I, { name: "x", variant: "regular" }) })] }), (0, r.jsx)(V, { children: a3 }), e3 && T2 && (0, r.jsxs)(K, { type: "button", "data-test-id": "quick-action-import-document", onClick: () => {
        w2({ ...v2, awaitingDocument: true }), m2 ? m2() : window.document.dispatchEvent(new CustomEvent("UPLOAD_DOCUMENT_TO_EDITOR", { detail: { source: L.M.AICHAT } }));
      }, children: [(0, r.jsxs)(Y, { children: [(0, r.jsx)(f.I, { name: "arrowUpFromBracket", variant: "regular", height: 14, width: 14 }), "Import a document"] }), (0, r.jsx)(J, { children: m2 ? "PDF, DOCX up to 100 MB" : "DOCX up to 25 MB \u2014 opens in the editor" })] })] });
    }
    let eI2 = v2.contextKind;
    a2 = "translating" === _2 ? "response" === eI2 ? "Previous chat response" : "typed" === eI2 ? "Translating the text you enter below" : C2 ? "Your selected text: \u2018".concat((0, W.$)(C2), "\u2019") : "Your selected text" : "Using the text you type or paste below";
    let eS2 = "response" === eI2 ? "rectangleHistory" : "typed" === eI2 ? "textSize" : "translating" === _2 ? "highlighterLine" : "textSize", eD2 = ev2.toLowerCase(), eT2 = !F2 && !!p2, e_2 = +!!eT2 + +!!C2 + +!!I2, eA = null;
    return F2 || C2 || h2 || (eA = T2 && !u2 ? "Type or paste your text below." : p2 || I2 ? "Or select text in your document to ".concat(eD2, ".") : "Select text in your document, or type a message below, to ".concat(eD2, ".")), (0, r.jsxs)(U, { children: [(0, r.jsxs)(H, { children: [(0, r.jsx)(q, { children: ev2 }), (0, r.jsx)(b.nj, { size: "tiny", "aria-label": "Dismiss", "data-test-id": "quick-action-widget-dismiss", onClick: (e3) => {
      e3.stopPropagation(), y2();
    }, children: (0, r.jsx)(f.I, { name: "x", variant: "regular" }) })] }), "choosing" === _2 ? (0, r.jsxs)(X, { children: [e_2 >= 2 && (0, r.jsx)($, { children: "Which text should I work on?" }), eT2 && (0, r.jsxs)(ec, { type: "button", disabled: j2, "data-test-id": "quick-action-option-entered-text", onClick: () => ek2(p2), children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "textSize", variant: "regular", height: 13, width: 13 }) }), (0, r.jsx)(ed, { children: (0, r.jsxs)(er, { children: [(0, r.jsx)(ea, { children: "Entered text:" }), (0, r.jsxs)(ei, { children: ["\u2018", (0, W.$)(p2), "\u2019"] })] }) }), (0, r.jsx)(eu, { children: (0, r.jsx)(f.I, { name: "ChevronRight", variant: "regular", height: 12, width: 12 }) })] }), C2 && (0, r.jsxs)(ec, { type: "button", disabled: j2, "data-test-id": "quick-action-option-selected-text", onClick: F2 ? () => {
      ej2(), w2({ ...v2, stage: "translating", contextKind: "selection" });
    } : () => eC2(C2), children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "highlighterLine", variant: "regular", height: 13, width: 13 }) }), (0, r.jsx)(ed, { children: (0, r.jsxs)(eo, { children: [(0, r.jsx)(el, { children: "Your selected text:" }), (0, r.jsxs)(es, { children: ["\u2018", (0, W.$)(C2), "\u2019"] })] }) }), (0, r.jsx)(eu, { children: (0, r.jsx)(f.I, { name: "ChevronRight", variant: "regular", height: 12, width: 12 }) })] }), I2 && (0, r.jsxs)(ec, { type: "button", disabled: j2, "data-test-id": "quick-action-option-previous-response", onClick: F2 ? () => {
      ej2("Translate previous response into "), w2({ ...v2, stage: "translating", contextKind: "response" });
    } : () => {
      l2((0, R.M)(ew2, { kind: "response" }), ey2), y2();
    }, children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "rectangleHistory", variant: "regular", height: 13, width: 13 }) }), (0, r.jsx)(ed, { children: "Previous chat response" }), (0, r.jsx)(eu, { children: (0, r.jsx)(f.I, { name: "ChevronRight", variant: "regular", height: 12, width: 12 }) })] }), !C2 && F2 && (0, r.jsxs)(ec, { type: "button", disabled: j2, "data-test-id": "quick-action-option-type-paste", onClick: () => {
      ej2(), w2({ ...v2, stage: "translating", contextKind: "typed" });
    }, children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "textSize", variant: "regular", height: 13, width: 13 }) }), (0, r.jsxs)(ed, { children: ["Type, paste, or select text (in your document) to", " ", ev2.toLowerCase()] }), (0, r.jsx)(eu, { children: (0, r.jsx)(f.I, { name: "ChevronRight", variant: "regular", height: 12, width: 12 }) })] }), eA && (0, r.jsxs)(Q, { children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "circleInfo", variant: "regular", height: 13, width: 13 }) }), eA] }), h2 && (0, r.jsxs)(Z, { children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: "circleInfo", variant: "regular", height: 13, width: 13 }) }), (0, r.jsxs)(ee, { children: [(0, r.jsx)(et, { children: "Heads up \u2014 this action works on text, not attached files." }), (0, r.jsx)(en, { children: "Select text in your document, paste something in the input box, or continue from the last answer." })] })] })] }) : (0, r.jsxs)(eh, { children: [(0, r.jsx)(ep, { children: (0, r.jsx)(f.I, { name: eS2, variant: "regular", height: 13, width: 13 }) }), a2] })] });
  }
  let U = (0, F.I4)("div", { display: "flex", flexDirection: "column", gap: (0, c.D)(6), marginInline: (0, c.D)(10), marginTop: (0, c.D)(8), marginBottom: 0, padding: "".concat((0, c.D)(8), " ").concat((0, c.D)(10)), backgroundColor: F.w4.colors.gray2, borderTop: "1px solid ".concat(F.w4.colors.gray5), borderLeft: "1px solid ".concat(F.w4.colors.gray5), borderRight: "1px solid ".concat(F.w4.colors.gray5), borderTopLeftRadius: (0, c.D)(10), borderTopRightRadius: (0, c.D)(10), borderBottomLeftRadius: 0, borderBottomRightRadius: 0, position: "relative", "&::before": { content: '""', position: "absolute", inset: 0, borderRadius: "inherit", padding: "1.5px", background: "conic-gradient(from var(--pp-running-border-angle), transparent 0deg, transparent 230deg, ".concat(F.w4.colors.blue5, " 270deg, ").concat(F.w4.colors.blue9, " 330deg, ").concat(F.w4.colors.blue11, " 356deg, transparent 360deg)"), WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", pointerEvents: "none", animation: "ppRunningBorder 2.5s linear infinite" } }), H = (0, F.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: (0, c.D)(8) }), q = (0, F.I4)("span", { fontSize: (0, c.D)(11), fontWeight: 600, color: F.w4.colors.gray9, textTransform: "uppercase", letterSpacing: "0.06em" }), G = (0, F.I4)("span", { display: "flex", alignItems: "center", gap: (0, c.D)(6), fontSize: (0, c.D)(13), fontWeight: 600, color: F.w4.colors.gray12 }), V = (0, F.I4)("p", { margin: 0, fontSize: (0, c.D)(13), fontWeight: 400, color: F.w4.colors.gray11, lineHeight: 1.5 }), K = (0, F.I4)("button", { display: "flex", flexDirection: "column", alignItems: "center", gap: (0, c.D)(4), width: "100%", padding: "".concat((0, c.D)(14), " ").concat((0, c.D)(12)), background: F.w4.colors.gray1, border: "1px dashed ".concat(F.w4.colors.gray7), borderRadius: (0, c.D)(8), cursor: "pointer", transition: "background 0.12s, border-color 0.12s, box-shadow 0.12s", outline: "none", "&:hover:not(:disabled)": { background: F.w4.colors.blue2, borderColor: F.w4.colors.blue7 }, "&:focus-visible": { borderColor: F.w4.colors.blue8, boxShadow: "0 0 0 2px ".concat(F.w4.colors.blue4) } }), Y = (0, F.I4)("span", { display: "flex", alignItems: "center", gap: (0, c.D)(8), fontSize: (0, c.D)(14), fontWeight: 600, color: F.w4.colors.blue10 }), J = (0, F.I4)("span", { fontSize: (0, c.D)(12), color: F.w4.colors.gray9 }), X = (0, F.I4)("div", { display: "flex", flexDirection: "column", gap: (0, c.D)(6) }), $ = (0, F.I4)("p", { margin: 0, fontSize: (0, c.D)(12), fontWeight: 500, color: F.w4.colors.gray11 }), Q = (0, F.I4)("div", { display: "flex", alignItems: "center", gap: (0, c.D)(8), padding: "".concat((0, c.D)(2), " ").concat((0, c.D)(2)), fontSize: (0, c.D)(12), fontWeight: 400, color: F.w4.colors.gray10, lineHeight: 1.45 }), Z = (0, F.I4)("div", { display: "flex", alignItems: "flex-start", gap: (0, c.D)(8), padding: "".concat((0, c.D)(8), " ").concat((0, c.D)(10)), borderRadius: (0, c.D)(8), backgroundColor: F.w4.colors.blue2, border: "1px solid ".concat(F.w4.colors.blue5) }), ee = (0, F.I4)("div", { display: "flex", flexDirection: "column", gap: (0, c.D)(3) }), et = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 600, color: F.w4.colors.gray12, lineHeight: 1.45 }), en = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 400, color: F.w4.colors.gray11, lineHeight: 1.45 }), er = (0, F.I4)("div", { display: "flex", flexDirection: "row", gap: (0, c.D)(3) }), ea = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 600, color: F.w4.colors.gray12 }), ei = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 400, color: F.w4.colors.gray11 }), eo = (0, F.I4)("div", { display: "flex", flexDirection: "row", gap: (0, c.D)(3) }), el = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 600, color: F.w4.colors.gray12 }), es = (0, F.I4)("span", { fontSize: (0, c.D)(12), fontWeight: 400, color: F.w4.colors.gray11 }), ec = (0, F.I4)("button", { display: "flex", alignItems: "center", gap: (0, c.D)(8), width: "100%", textAlign: "left", padding: "".concat((0, c.D)(8), " ").concat((0, c.D)(10)), fontSize: (0, c.D)(13), fontWeight: 500, color: F.w4.colors.gray12, background: F.w4.colors.gray1, border: "1px solid ".concat(F.w4.colors.gray6), borderRadius: (0, c.D)(8), cursor: "pointer", transition: "background 0.12s, border-color 0.12s, box-shadow 0.12s", outline: "none", "&:hover:not(:disabled)": { background: F.w4.colors.blue2, borderColor: F.w4.colors.blue7 }, "&:focus-visible": { borderColor: F.w4.colors.blue8, boxShadow: "0 0 0 2px ".concat(F.w4.colors.blue4) }, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }), ed = (0, F.I4)("span", { flex: 1, minWidth: 0 }), eu = (0, F.I4)("span", { display: "flex", alignItems: "center", flexShrink: 0, color: F.w4.colors.gray9 }), ep = (0, F.I4)("span", { display: "flex", alignItems: "center", flexShrink: 0, color: F.w4.colors.gray9, width: (0, c.D)(14) }), eh = (0, F.I4)("div", { display: "flex", alignItems: "center", gap: (0, c.D)(8), padding: "".concat((0, c.D)(8), " ").concat((0, c.D)(10)), fontSize: (0, c.D)(13), fontWeight: 400, color: F.w4.colors.gray11 });
  var em = n(8207), eg = n(18563), ex = n(5422), ef = n(25622), eb = n(22874);
  function ev(e2) {
    var t2;
    let { container: n2 } = e2, a2 = ef.jI.useValue();
    return ((0, k.useEffect)(() => {
      if (!a2) return;
      let e3 = () => ef.jI.clear();
      return window.addEventListener("pointerdown", e3, true), window.addEventListener("keydown", e3, true), () => {
        window.removeEventListener("pointerdown", e3, true), window.removeEventListener("keydown", e3, true);
      };
    }, [a2]), a2) ? (0, r.jsxs)(eb.kR, { anchorEl: null != (t2 = null == n2 ? void 0 : n2.querySelector('[data-test-id="s3-file-attachment-plus"]')) ? t2 : null, title: "Connect Zotero or Mendeley anytime", children: ["Click ", (0, r.jsx)("strong", { children: "+" }), " below, then choose ", (0, r.jsx)("strong", { children: "Connect Apps" }), "."] }) : null;
  }
  var ew = n(53808), ey = n(57402);
  let ek = (0, k.memo)((0, k.forwardRef)(function(e2, t2) {
    let { onSubmitButtonPress: n2, isSubmitButtonDisabled: a2, disabled: i2, isStreaming: o2, isConnecting: l2 } = e2;
    return (0, r.jsx)(ey.$, { className: "flex h-9 w-9 shrink-0 border-0 text-white cursor-pointer items-center justify-center bg-blue-9 p-0 text-xs font-semibold rounded-full disabled:cursor-not-allowed disabled:bg-blue-6 disabled:text-gray-1", ref: t2, onClick: n2, disabled: a2 || !o2 && !l2 && i2, "data-test-id": "submit-button", "aria-label": l2 ? "Loading" : o2 ? "Stop button" : "Submit button", children: l2 ? (0, r.jsx)(eC, {}) : o2 ? (0, r.jsx)(ej, {}) : (0, r.jsx)("span", { className: "w-5 h-5 [&>svg]:w-full [&>svg]:h-full", children: (0, r.jsx)(f.I, { name: "arrowRight", variant: "solid" }) }) });
  }));
  function ej() {
    return (0, r.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: (0, r.jsx)("rect", { x: "1", y: "1", width: "12", height: "12", rx: "2", fill: "currentColor" }) });
  }
  function eC() {
    return (0, r.jsxs)("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", style: { animation: "spin 0.75s linear infinite" }, children: [(0, r.jsx)("style", { children: "@keyframes spin { to { transform: rotate(360deg); } }" }), (0, r.jsx)("circle", { cx: "7", cy: "7", r: "5.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeDasharray: "22 12" })] });
  }
  var eI = n(97973);
  let eS = M.Ol[0];
  function eD(e2) {
    var t2;
    let { previewText: n2 } = e2, [a2, i2] = (0, k.useState)(0);
    return (0, k.useEffect)(() => {
      let e3 = setInterval(() => {
        i2((e4) => (e4 + 1) % M.Ol.length);
      }, 2800);
      return () => clearInterval(e3);
    }, []), (0, r.jsx)("div", { "data-animated-placeholder": "", className: "absolute pointer-events-none text-gray-8 font-normal", style: { zIndex: 0, top: (0, c.D)(10), left: (0, c.D)(12), right: (0, c.D)(12), fontSize: (0, c.D)(13), lineHeight: n2 ? 1.35 : 1.5, animation: "fadeUpPlaceholder 0.35s ease", display: "-webkit-box", WebkitLineClamp: n2 ? 3 : 2, WebkitBoxOrient: "vertical", overflow: "hidden", textOverflow: "ellipsis" }, children: null != (t2 = null != n2 ? n2 : M.Ol[a2]) ? t2 : M.Ol[0] }, null != n2 ? n2 : a2);
  }
  function eT(e2, t2) {
    if (!t2) {
      e2.commands.setContent(t2), e2.commands.focus("end");
      return;
    }
    e2.chain().clearContent().insertContent([{ type: "text", text: t2 }]).focus("end").run();
  }
  let e_ = (0, k.memo)(function(e2) {
    var t2, n2;
    let { onSend: M2, onCancel: L2, fullWidth: F2, isFileAttached: z2, contextType: O2, documentController: W2, hasEditorImport: U2, fillInputRef: H2, previewPromptRef: q2, openFileAttachRef: G2, openModeChipsBarRef: V2, triggerQuickActionRef: K2, pendingUploadIds: Y2 = /* @__PURE__ */ new Set(), failedUploadIds: J2 = /* @__PURE__ */ new Set(), failedUploadReasons: X2, extractionProgress: $2, webSearchEnabled: Q2 = false, onWebSearchToggle: Z2, chatDocumentContext: ee2, footerRightContent: et2, footerPills: en2, onRemoveFile: er2, hideQuickActions: ea2 = false, isFullHeight: ei2 = false, promptBoxDesktopHeight: eo2, promptBoxMobileHeight: el2, withoutBorder: es2 = false, isPublicPage: ec2 = false, onSignupClick: ed2, submitRef: eu2, hideSubmitButton: ep2 = false, prefillText: eh2, prefillHighlight: ef2, onPrefillApplied: eb2, statusStore: ey2, onSubmitIntercept: ej2, layout: eC2 = "column", surface: e_2 = "panel", disableSubmitWhileStreaming: eA = false, voiceUserId: eE, voiceUiSurface: eP, hideLibraryAndConnectApps: eR = false, showMentionChipPlaceholder: eN = false, suppressAutoFocus: eM = false } = e2, { areFilesProcessing: eL, removeFile: eF, maxFileSize: ez, maxFiles: eO } = (0, d.v)(), eW = eO <= 0, eB = (0, k.useMemo)(() => {
      let e10 = (0, s.q)(o.Zk, { maxFiles: o.Oy.maxFiles, maxFileSize: ez ? Math.round(ez / 1048576) : o.Oy.maxFileSize }), t3 = (0, s.q)(o.ue, { maxFiles: o.Oy.maxFiles });
      return eW ? t3 : e10;
    }, [eW, ez]), [eU, eH] = (0, k.useState)(""), { isMobileWeb: eq } = (0, a.m)(), { isExtension: eG, productName: eV } = (0, i.Gz)(), eK = (0, u.QM)(), eY = (0, E.Lo)((e10) => e10.streamingState.isStreaming), eJ = (0, E.Lo)((e10) => e10.isConnecting), eX = (0, E.Lo)((e10) => {
      var t3, n3;
      return (null != (n3 = null == (t3 = e10.pendingQuickAction) ? void 0 : t3.surface) ? n3 : "panel") === e_2 ? e10.pendingQuickAction : null;
    }), e$ = (0, E.Lo)((e10) => e10.messages.length > 0), eQ = (0, E.Lo)((e10) => e10.isSessionCreating), [eZ, e0] = (0, k.useState)(false), [e1, e4] = (0, k.useState)(null), [e22, e5] = (0, k.useState)(false), e6 = (0, k.useRef)(null), e3 = (0, k.useRef)(null), e8 = (0, k.useRef)(null), { contextType: e7, setContextType: e9, shortenText: te } = null != ee2 ? ee2 : {}, { isFileAttached: tt, files: tn } = (0, j.$)(), tr = tn ? Object.keys(tn).length : 0;
    (0, k.useEffect)(() => {
      tr > 0 && e0(false);
    }, [tr]);
    let ta = W2 ? e7 : O2, ti = null != z2 ? z2 : tt, to = !(null != U2 ? U2 : !!W2), tl = !!eL || Y2.size > 0, ts = !!ti || tl, tc = (function(e10, t3) {
      let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2500, [r2, a2] = (0, k.useState)(false);
      return (0, k.useEffect)(() => {
        if (!t3) return void a2(false);
        a2(false);
        let e11 = setTimeout(() => a2(true), n3);
        return () => clearTimeout(e11);
      }, [e10, t3, n3]), r2 && t3;
    })((0, k.useMemo)(() => {
      let e10 = 0;
      for (let r3 of Object.values(null != tn ? tn : {})) {
        var t3, n3;
        e10 += null != (n3 = null == (t3 = r3.progress) ? void 0 : t3.percentage) ? n3 : 0;
      }
      let r2 = 0;
      if ($2) for (let e11 of $2.values()) r2 += e11;
      return "".concat(Math.round(e10), "|").concat(Math.round(r2));
    }, [tn, $2]), !!ti && tl, 3e4), [td, tu] = (0, k.useState)(null);
    (0, k.useEffect)(() => {
      if (q2) return q2.current = (e10) => tu(e10), () => {
        q2 && (q2.current = null);
      };
    }, [q2]);
    let { languageExtensions: tp, translateDefaultLanguage: th, translateLanguages: tm, translateRecentLanguages: tg, persistLanguage: tx } = (function() {
      var e10;
      let { isPublicPage: t3 = false } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { supportedLanguages: n3, recentLanguages: r2 } = (function() {
        var e11, t4;
        let { enabled: n4 = true } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { webApiClient: r3 } = (0, D.p)(), { data: a3, isError: i3 } = (0, S.useQuery)({ queryKey: _, queryFn: () => r3.get("/api/v4/translation/languages").then(T.jB.parse), staleTime: 36e5, retry: false, refetchOnWindowFocus: false, enabled: n4 });
        return { supportedLanguages: null != (e11 = null == a3 ? void 0 : a3.supportedLanguages) ? e11 : [], recentLanguages: null != (t4 = null == a3 ? void 0 : a3.recentlyUsed) ? t4 : [], languagesUnavailable: i3 };
      })({ enabled: !t3 }), { rememberLanguage: a2, persistLanguage: i2 } = (function() {
        let e11 = (0, S.useQueryClient)(), { webApiClient: t4 } = (0, D.p)(), n4 = (0, k.useCallback)((t5) => {
          e11.setQueryData(_, (e12) => {
            if (!e12) return e12;
            let n5 = Array.from(/* @__PURE__ */ new Set([t5, ...e12.recentlyUsed])).slice(0, 5);
            return { ...e12, recentlyUsed: n5 };
          });
        }, [e11]);
        return { rememberLanguage: (0, k.useCallback)((e12) => {
          let t5 = e12.trim();
          t5 && n4(t5);
        }, [n4]), persistLanguage: (0, k.useCallback)((e12) => {
          let r3 = e12.trim();
          r3 && (n4(r3), t4.put("/api/v1/user/translation-language", { language: r3 }).catch((e13) => {
            console.error("[AiChat] Failed to persist last-used translation language:", e13);
          }));
        }, [t4, n4]) };
      })(), o2 = (0, k.useRef)(r2), l2 = (0, k.useRef)(n3), s2 = (0, k.useRef)(a2);
      o2.current = r2, l2.current = n3, s2.current = a2;
      let c2 = (0, k.useMemo)(() => [C.W.configure({ getRecentSuggestions: () => {
        var e11;
        return null != (e11 = o2.current) ? e11 : [];
      }, getSupportedSuggestions: () => {
        var e11;
        return (null == (e11 = l2.current) ? void 0 : e11.length) ? l2.current : [...h.ct];
      }, onValueUsed: (e11) => {
        var t4;
        return null == (t4 = s2.current) ? void 0 : t4.call(s2, e11);
      } })], []);
      return { languageExtensions: c2, translateDefaultLanguage: null != (e10 = null == r2 ? void 0 : r2[0]) ? e10 : null, translateLanguages: (0, k.useMemo)(() => (0, I.kW)(r2, n3, h.ct), [r2, n3]), translateRecentLanguages: r2, persistLanguage: i2 };
    })({ isPublicPage: ec2 }), tf = (0, k.useRef)(null), tb = (0, k.useRef)(null), { editor: tv } = (0, p.W)({ content: "", placeholder: eS, extensions: tp, plainText: true, autofocus: !eM }), tw = null != (t2 = null == tv ? void 0 : tv.getText()) ? t2 : "", ty = tw.trim(), tk = (0, k.useRef)(false), tj = (0, k.useMemo)(() => tw.trim().split(/\s+/).filter((e10) => e10.length > 0).length, [tw]), tC = (0, k.useRef)(false);
    (0, k.useEffect)(() => {
      if (!tv) return;
      let e10 = () => tv.commands.focus("end");
      return window.addEventListener(P.b8, e10), () => window.removeEventListener(P.b8, e10);
    }, [tv]), (0, k.useEffect)(() => {
      if (H2 && tv) return H2.current = (e10, t3) => {
        let n3 = Array.isArray(t3) ? t3 : t3 ? [t3] : [];
        tC.current = false, n3.length > 0 ? (0, h.kZ)(tv, e10, n3) : eT(tv, e10);
      }, () => {
        H2 && (H2.current = null);
      };
    }, [tv, H2]), (0, k.useEffect)(() => {
      if (!tv || void 0 === eh2) return;
      let e10 = Array.isArray(ef2) ? ef2 : ef2 ? [ef2] : [];
      tC.current = false, eh2 && e10.length > 0 ? ((0, h.kZ)(tv, eh2, e10), null == eb2 || eb2()) : eh2 ? (tv.chain().clearContent().insertContent([{ type: "text", text: eh2 }]).setTextSelection(0).run(), null == eb2 || eb2()) : eT(tv, eh2);
    }, [tv, eh2, ef2, eb2]), (0, k.useEffect)(() => {
      if (tf && tv) return tf.current = (e10, t3, n3, r2) => {
        (0, h.Xo)(tv, e10, t3, n3, r2);
      }, () => {
        tf && (tf.current = null);
      };
    }, [tv, tf]), (0, k.useEffect)(() => (tb.current = () => {
      if (!tv) return "";
      let e10 = tv.getText().trim();
      return e10 ? (0, h.KU)(tv) ? (0, h.qo)(tv).trim() : e10 : "";
    }, () => {
      tb.current = null;
    }), [tv]), (0, k.useEffect)(() => {
      if (!tv) return;
      let e10 = (e11) => {
        var t3, n3;
        let r2 = e11.target.closest("mark");
        if (!r2) return;
        let a2 = tv.view.posAtDOM(r2, 0), i2 = a2 + (null != (n3 = null == (t3 = r2.textContent) ? void 0 : t3.length) ? n3 : 0);
        tv.commands.setTextSelection({ from: a2, to: i2 });
      };
      return tv.view.dom.addEventListener("click", e10), () => tv.view.dom.removeEventListener("click", e10);
    }, [tv]), (0, k.useEffect)(() => {
      if (G2) return G2.current = () => e0(true), () => {
        G2 && (G2.current = null);
      };
    }, [G2]);
    let tI = (0, A.j)({ editor: tv, userId: eE, uiSurface: eP, enabled: !ec2 }), tS = (0, k.useCallback)(() => {
      var e10, t3, n3;
      if (eJ) return false;
      if (eY) return L2(), false;
      if (tI.isActive) return false;
      let r2 = tw.trim();
      if (!r2 || eQ || eL || Y2.size > 0) return false;
      if (tj < 1 || tj > 1e4) return eH("Please ensure your message is between 1-".concat(1e4, " words")), false;
      eH("");
      let a2 = (null == eX ? void 0 : eX.selectionPrompt) ? E.Lo.getState().documentContext : void 0, i2 = null == a2 || null == (e10 = a2.selectedText) ? void 0 : e10.trim(), o2 = tv ? (0, h.nw)(tv) : null;
      if (tv && o2 && !tC.current && !i2) return tC.current = true, (0, h.M$)(tv, o2.pos), false;
      let l2 = !!tv && (0, h.KU)(tv), s2 = l2 && tv ? (0, h.qo)(tv) : r2;
      if (!s2) return false;
      let c2 = tI.takeSpoken();
      if ((null == eX ? void 0 : eX.stage) === "typing" || (null == eX ? void 0 : eX.stage) === "word-count-empty" || (null == eX ? void 0 : eX.stage) === "choosing" && "Translate" !== eX.label) M2((0, R.M)(eX.prompt, { kind: "text", text: r2 }), { sourceOfRequest: "quick_action", quickActionOption: eX.label, suppressDocumentContext: true });
      else if ((null == eX ? void 0 : eX.stage) === "translating" && ("response" === eX.contextKind || "typed" === eX.contextKind)) M2(s2, { sourceOfRequest: "quick_action", quickActionOption: eX.label, suppressDocumentContext: true });
      else if ((null == eX ? void 0 : eX.stage) === "translating" && "selection" === eX.contextKind) {
        let e11 = E.Lo.getState().documentContext;
        M2((0, R.q)(s2, { selectionHtml: null == e11 ? void 0 : e11.selectionHtml, selectedText: null != (t3 = null == e11 ? void 0 : e11.selectedText) ? t3 : "" }), { sourceOfRequest: "quick_action", quickActionOption: eX.label, suppressDocumentContext: true });
      } else (null == eX ? void 0 : eX.stage) === "document-ready" ? M2(r2, { sourceOfRequest: "quick_action", quickActionOption: eX.label, suppressDocumentContext: true }) : (null == eX ? void 0 : eX.stage) === "preset-fill" ? M2(i2 && s2.trim() === (null == (n3 = eX.selectionPrompt) ? void 0 : n3.trim()) ? (0, R.q)(s2, { selectionHtml: null == a2 ? void 0 : a2.selectionHtml, selectedText: i2 }) : s2, { sourceOfRequest: "quick_action", quickActionOption: eX.label, suppressDocumentContext: true }) : M2(s2, c2 ? { sourceOfRequest: "user_spoken" } : void 0);
      return l2 && tv && (0, h.kG)(tv).forEach((e11) => tx(e11)), tC.current = false, null == tv || tv.commands.clearContent(false), null == tv || tv.commands.focus("start"), true;
    }, [tw, tj, eY, eJ, M2, L2, tv, eQ, eL, eX, tx, tI.isActive, tI.takeSpoken]);
    (0, k.useEffect)(() => {
      if (eu2) return eu2.current = tS, () => {
        eu2.current = null;
      };
    }, [eu2, tS]), null == tv || tv.setOptions({ editorProps: { attributes: { "aria-label": "Ask me anything..." }, handleTextInput: (e10, t3, n3, r2) => !!tv && (0, m.fV)(tv, t3, n3, r2), handlePaste: (e10, t3, n3) => !!tv && (0, m.Xq)(tv, n3.content.textBetween(0, n3.content.size, "\n")), handleDOMEvents: { cut: (e10, t3) => !!tv && (0, m.kj)(tv, t3) }, handleKeyDown: (e10, t3) => !!(tv && (0, m.hF)(tv, t3)) || "Enter" === t3.key && !t3.shiftKey && !eq && (t3.preventDefault(), t3.stopPropagation(), !!(tI.isActive || (null == ej2 ? void 0 : ej2())) || (eY || eJ || tS(), true)) } }), (0, k.useEffect)(() => {
      if (!tv) return;
      let e10 = () => {
        eU && eH("");
        let e11 = tv.getText().trim().length > 0;
        e11 && !tk.current && window.dispatchEvent(new Event(P.uo)), !e11 && tk.current && window.dispatchEvent(new Event(P.H2)), tk.current = e11;
      };
      return tv.on("update", e10), () => {
        tv.off("update", e10);
      };
    }, [tv, eU]);
    let tD = (0, k.useMemo)(() => !!eJ || !eY && (eQ || !!eL || Y2.size > 0 || !tw.trim().length), [eJ, eY, eQ, eL, Y2, tw]);
    (0, k.useEffect)(() => {
      null == ey2 || ey2.publish({ canSubmit: !tD, hasText: tw.trim().length > 0, isFileAttached: ts, isProcessing: tl, isOverlayOpen: eZ || e22 });
    }, [ey2, tD, tw, ts, tl, eZ, e22]), (0, k.useEffect)(() => () => null == ey2 ? void 0 : ey2.publish(ex.JQ), [ey2]);
    let tT = (0, k.useMemo)(() => eK.some((e10) => e10.prompt.trim() === tw.trim() && e10.fileRequired), [tw]), t_ = (0, k.useMemo)(() => tT && !eY && !e$ && !ti && !G2, [ti, e$, eY, tT]), tA = (0, k.useCallback)((e10) => {
      if (!tv || eY || eJ || eQ) return;
      let t3 = e10.target;
      t3 && (t3.closest('[contenteditable="true"]') || tv.commands.focus("end"));
    }, [tv, eY, eJ, eQ]), tE = eq ? el2 : eo2, tP = void 0 !== tE ? eq ? Math.max(0, tE - 68) : Math.max(0, tE - 114) : void 0, tR = eY && !eA, tN = !ep2 && (0, r.jsx)(g.h, { tipInfo: eJ ? "" : tR ? "Stop" : "Submit", supportMobileTap: !eq, children: (0, r.jsx)(ek, { disabled: eQ, onSubmitButtonPress: tS, isSubmitButtonDisabled: tD || eY && !tR, isStreaming: tR, isConnecting: eJ }) });
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("style", { children: "\n        @keyframes fadeUpPlaceholder { from { opacity: 0; } to { opacity: 1; } }\n        #keep-writing-text-area_2_0 .tiptap p::before { content: none !important; }\n        @property --pp-running-border-angle {\n          syntax: '<angle>';\n          inherits: false;\n          initial-value: 0deg;\n        }\n        @keyframes ppRunningBorder {\n          to { --pp-running-border-angle: 360deg; }\n        }\n      " }), to && (0, r.jsx)("div", { style: { display: "none" }, "aria-hidden": "true", children: (0, r.jsx)(x.E, { accept: "".concat(o.$s, ",").concat(o.zr), multiple: true, inputRef: e6 }) }), (0, r.jsxs)("div", { style: { display: "none" }, "aria-hidden": "true", children: [(0, r.jsx)(x.E, { accept: N.XW, multiple: false, inputRef: e3 }), (0, r.jsx)(x.E, { accept: N.VC, multiple: false, inputRef: e8 })] }), (0, r.jsx)(B, { surface: e_2, onSend: M2, fillInputRef: H2, insertLanguagePlaceholderRef: tf, translateDefaultLanguage: th, documentController: W2, userInputText: ty, hasAttachedOrUploadingDocument: ts, attachedFiles: tn, onOpenDocumentCheckFilePicker: (e10) => {
      var t3;
      return null == (t3 = (e10 ? e8 : e3).current) ? void 0 : t3.click();
    }, onOpenFilePicker: to ? () => {
      var e10;
      return null == (e10 = e6.current) ? void 0 : e10.click();
    } : void 0 }), (0, r.jsxs)(eg.zA, { id: "keep-writing-text-area_2_0", "data-test-id": "writing-text-area", [I.T0]: "", isMobileWeb: eq, isFileRequired: t_, isContextAvailable: !!ta || !!ti, isOnDashboard: false, fullWidth: F2, withoutBorder: es2, layout: eC2, children: [(e7 && "Selected text" === e7 || ti && tn) && (0, r.jsxs)(eg.e7, { children: [e7 && "Selected text" === e7 && (0, r.jsx)(g.h, { side: "top", tipInfo: te, children: (0, r.jsxs)(eg.Au, { children: [(0, r.jsx)(eg.Tu, { children: (0, r.jsx)(f.I, { name: "textSize", variant: "regular" }) }), (0, r.jsx)("span", { children: e7 }), (0, r.jsx)(b.nj, { size: "tiny", "data-test-id": "chat-input-selected-text-remove", onClick: (e10) => {
      e10.stopPropagation(), null == e9 || e9(void 0);
    }, children: (0, r.jsx)(f.I, { name: "x", variant: "regular" }) })] }) }), ti && tn && (0, r.jsx)("div", { className: "flex items-center overflow-x-auto flex-1 scrollbar-none", style: { gap: (0, c.D)(6) }, children: (0, r.jsx)(ew.NK, { filesList: Object.values(tn), onRemove: null != er2 ? er2 : eF, pendingUploadIds: Y2, failedUploadIds: J2, failedUploadReasons: X2, extractionProgress: $2 }) })] }), tc && (0, r.jsx)(ew.iZ, {}), (0, r.jsx)(eI.H9, { notice: tI.notice, onDismiss: tI.dismissNotice }), (0, r.jsxs)("div", { "data-chat-editor": "", className: "relative".concat(ei2 ? " full-height" : ""), onMouseDown: tA, style: { isolation: "isolate", ...tP ? { height: Number(tP) } : {} }, children: [eN && (0, r.jsx)(eg.Wc, { children: " @Paperpal" }), (0, r.jsx)(v.d, { editor: tv, isFullHeight: ei2 }), !tw.length && (0, r.jsx)(eD, { previewText: null != (n2 = tI.placeholderText) ? n2 : td })] }), eq && en2 && (0, r.jsx)(eg.Ms, { children: en2 }), (0, r.jsxs)(eg.Nt, { isNoPadding: ei2, "data-chat-footer": "", children: [(0, r.jsxs)(eg.LK, { ref: e4, children: ["web" === eV && !eR && (0, r.jsx)(ev, { container: e1 }), (0, r.jsx)(w._, { css: { position: "static" }, accept: "".concat(o.$s, ",").concat(o.zr), isPopupOpen: eZ, contextType: e7, setIsPopupOpen: e0, isMobileWeb: eq, uploadFileTooltip: eB, disableUpload: eW, disableViewRecent: eW, disableCurrentDocument: true, tipInfo: "Add files and more", handleViewRecentClick: () => {
      e0(false), e5(true);
    }, setContextType: () => null == e9 ? void 0 : e9("Current Document"), isExtension: eG, webSearchEnabled: Q2, onWebSearchToggle: Z2, disableFileAttachementOption: ec2, onSignupClick: ed2, showConnectApps: "web" === eV, hideLibraryAndConnectApps: eR, featureName: l.A9.Enum.AI_CHAT }), e22 && (0, r.jsx)(y.O, { open: e22, setOpen: e5, isMobileWeb: eq, featureName: l.A9.Enum.AI_CHAT, isExtension: eG }), (0, r.jsxs)(eg.Sz, { isVoiceActive: tI.isActive, children: [!ea2 && (0, r.jsx)(em.Z, { onSend: M2, documentController: W2, surface: e_2, openModeChipsBarRef: V2, insertLanguagePlaceholderRef: tf, fillInputRef: H2, translateDefaultLanguage: th, translateLanguages: tm, translateRecentLanguages: tg, getUserInputTextRef: tb, hasAttachedOrUploadingDocument: ts, attachedFiles: tn, isDocumentProcessing: tl, triggerQuickActionRef: K2, onPreviewPrompt: tu }), !eq && en2] }), tI.isActive && (0, r.jsx)(eI.Mn, { analyserRef: tI.analyserRef, startedAt: tI.startedAt, status: tI.status, failure: tI.failure, noMicSound: tI.noMicSound })] }), (0, r.jsx)(eg.MN, { children: tI.isActive ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(eI.E0, { onCancel: tI.cancel, onDone: tI.done, onRetry: tI.retry, status: tI.status }), (eY || eJ) && tN] }) : (0, r.jsxs)(r.Fragment, { children: [et2, tI.isEnabled && (0, r.jsx)(eI.D4, { onStart: tI.start, status: tI.status, permissionState: tI.permissionState, disabled: eQ }), tN] }) })] })] })] });
  });
}, 42375: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => i, G: () => l });
  var r = n(53239), a = n(62524);
  let i = (e2) => Object.values(e2).flatMap((e3) => (function(e4) {
    let t2 = Math.floor(Math.random() * e4.length);
    return e4[t2] || { inputText: "", submissionId: 0 };
  })(e3)).filter(Boolean), o = (e2, t2) => t2, l = function() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : o;
    return { generateRotationalQuestions: (0, r.useMemo)(() => i((0, a.e)(e2)), [e2]) };
  };
}, 42875: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => a });
  var r = n(53239);
  let a = (e2, t2) => {
    let [n2, a2] = (0, r.useState)(0), [i, o] = (0, r.useState)(120), l = (0, r.useRef)(null), s = (0, r.useRef)(null), c = (0, r.useRef)(false), d = (0, r.useCallback)(() => {
      l.current && (clearInterval(l.current), l.current = null), s.current && (clearInterval(s.current), s.current = null);
    }, []);
    return (0, r.useEffect)(() => {
      e2 && !c.current && (c.current = true, a2(0), o(120), l.current = setInterval(() => {
        a2((e3) => {
          let t3 = e3 + 5;
          return t3 >= 95 ? 95 : t3;
        });
      }, 500), s.current = setInterval(() => {
        o((e3) => e3 > 0 ? e3 - 1 : 0);
      }, 1e3));
    }, [e2]), (0, r.useEffect)(() => {
      t2 && d();
    }, [t2, d]), { progress: n2, timeRemaining: i, setProgress: a2, setTimeRemaining: o, hasStartedProgressRef: c, cleanupProgressTimers: d, progressIntervalRef: l, timerIntervalRef: s };
  };
}, 47549: (e, t, n) => {
  "use strict";
  n.d(t, { Ap: () => d, Br: () => c, Fo: () => s, H0: () => o, T0: () => a, WT: () => u, kW: () => l, kf: () => r, tG: () => i, vz: () => p });
  let r = "data-ai-chat-panel", a = "data-ai-chat-composer", i = "data-quick-actions-scroller";
  function o(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e2.length;
    return { visible: e2.slice(0, t2), hiddenCount: Math.max(0, e2.length - t2) };
  }
  function l(e2, t2, n2) {
    return t2.length ? Array.from(/* @__PURE__ */ new Set([...e2, ...n2.filter((e3) => t2.includes(e3)), ...t2])) : Array.from(/* @__PURE__ */ new Set([...e2, ...n2]));
  }
  function s(e2, t2, n2) {
    let r2 = (function(e3, t3) {
      let n3 = t3.trim().toLowerCase();
      return n3 ? e3.filter((e4) => e4.toLowerCase().includes(n3)) : [...e3];
    })(Array.from(new Set(t2)), n2).sort((e3, t3) => e3.localeCompare(t3, "en"));
    return { recent: n2.trim() ? [] : Array.from(new Set(e2)), all: r2 };
  }
  function c(e2) {
    let { scrollHeight: t2, scrollTop: n2, clientHeight: r2 } = e2;
    return t2 - n2 - r2 > 1;
  }
  function d(e2, t2) {
    let n2 = e2.bottom + 32 - t2.bottom;
    return n2 > 0 ? Math.min(n2, e2.top - t2.top) : 0;
  }
  let u = 1;
  function p(e2, t2) {
    let n2 = Math.max(e2.left, t2.left), r2 = Math.min(e2.right, t2.right), a2 = Math.min(u, Math.max(0, t2.top));
    return { width: r2 - n2, height: Math.max(240, e2.top - t2.top + u + a2), alignOffset: n2 - e2.left };
  }
}, 51378: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => j });
  var r = n(80263), a = n(29685), i = n(80610), o = n(20417), l = n(8549), s = n(8898), c = n(18238), d = n(10500);
  let u = (e2) => {
    let { title: t2 } = e2, n2 = t2.length >= 43 ? "".concat(t2.slice(0, 20), "...").concat(t2.slice(-20)) : t2;
    return (0, r.jsxs)("div", { className: "flex flex-col items-center", children: [(0, r.jsx)("div", { className: "w-16", children: (0, r.jsx)("img", { src: "/assets/pdf-white.svg", width: 56, height: 72, alt: "Pdf File" }) }), (0, r.jsx)("div", { className: "h-2 w-unset" }), (0, r.jsx)("span", { className: "text-blue-12 text-[12px]/[16px] text-center break-all w-[130px] font-medium", children: n2 })] });
  }, p = (e2) => {
    let { title: t2 } = e2, n2 = t2.length >= 43 ? "".concat(t2.slice(0, 20), "...").concat(t2.slice(-20)) : t2;
    return (0, r.jsxs)("div", { className: "flex flex-col items-center", children: [(0, r.jsx)("div", { className: "w-[88px]", children: (0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/plans-popup/prime-document.webp", alt: "Word File" }) }), (0, r.jsx)("div", { className: "h-2 w-unset" }), (0, r.jsx)("span", { className: "text-blue-12 text-[12px]/[16px] text-center break-all w-[130px] font-medium", children: n2 })] });
  };
  var h = n(77651), m = n(78943), g = n(64521);
  let x = () => (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("span", { className: "block text-[14px] font-medium text-gray-12", children: "What's included:" }), (0, r.jsxs)("ul", { className: "flex flex-col gap-4 list-none mt-2.5 mb-0 pl-0", children: [(0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-blue-8", children: (0, r.jsx)(h.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: "Download the edited manuscript and recheck as many times as you need" })] }), (0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-blue-8", children: (0, r.jsx)(h.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: "Check your next manuscript at no extra charge" })] }), (0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-blue-8", children: (0, r.jsx)(h.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: "Get 10,000 words of Plagiarism checks/month" })] }), (0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:fill-blue-8", children: (0, r.jsx)(h.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: "Prime acess to the writing assistant on web and MS word" })] }), (0, r.jsx)("li", { className: "flex gap-3 text-base leading-6", children: (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1 ml-[22px]", children: (0, r.jsxs)(m.S, { href: "/plans", target: "_blank", rel: "noopener noreferrer", children: ["See feature list ", (0, r.jsx)(g.m, {})] }) }) })] })] }), f = (e2) => {
    let { documentTitle: t2 } = e2, n2 = t2.endsWith(".pdf"), { isMobileView: a2 } = (0, d.m)();
    return (0, r.jsx)("div", { className: "flex bg-gray-4 rounded-tl-4 rounded-bl-4 sm:rounded-tr-4 sm:rounded-br-4", children: (0, r.jsxs)("div", { className: "flex flex-col justify-between z-1 p-6 h-full", children: [(0, r.jsxs)("div", { children: [!a2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("div", { className: "h-[30px] w-unset" }), n2 ? (0, r.jsx)(u, { title: t2 }) : (0, r.jsx)(p, { title: t2 }), (0, r.jsx)("div", { className: "h-[40px] w-unset" })] }), (0, r.jsx)(x, {})] }), (0, r.jsxs)("div", { children: [(0, r.jsx)("div", { className: "h-[32px] w-unset" }), (0, r.jsxs)("span", { className: "block text-gray-11 text-[12px]/[16px] pt-2 pl-4 border-t border-gray-7", children: ["If you have questions, please contact us at", " ", (0, r.jsx)("a", { className: "underline text-blue-11", href: "mailto:demo.user2@example.test", children: "demo.user2@example.test" })] })] })] }) });
  }, b = (e2) => {
    let { editedFileName: t2 = "Sample.docx" } = e2;
    return (0, r.jsx)("div", { className: "flex overflow-hidden flex-shrink-0 pt-[1px] pb-[1px] pl-[1px] max-sm:h-auto w-full max-w-[350px] h-full", children: (0, r.jsx)(f, { documentTitle: t2 }) });
  };
  var v = n(39267), w = n(98336), y = n(60078), k = n(65175);
  let j = (e2) => {
    let { onClose: t2, isChinaUser: n2, href: d2, labelOverrides: u2, showPrimeCard: p2, source: h2 } = e2, m2 = (0, a.l)(0, "payment-dialog-box"), g2 = m2.data, { i18n: x2 } = (0, o.B)(), { strapiData: f2 } = (0, w.a)("/plans&locale=".concat(l.r[x2.language])), j2 = f2.pageData[0], { data: C } = (0, i.f)(), I = (0, y.rV)({ taxStatement: j2.tax_statement, editageCardDetail: (null == C ? void 0 : C.data) ? j2.editage_card_info_select_plan : void 0, ...u2 });
    return m2.isSuccess ? (0, r.jsx)(c.f, { subscriptionDetails: g2, resumeMembership: () => {
      k.kg.auth.redirectToManagePrimeSubscription({ continue: "".concat(window.location.origin, "/membership-resumed"), autoresume: true });
    }, pageLabels: I, onClose: t2, open: true, checkoutQueryParams: { continue: d2 ? "".concat(d2).concat(d2.includes("?") ? "&" : "?", "openPostPaymentModal=true") : "".concat(window.location.href).concat(window.location.search ? "&" : "?", "openPostPaymentModal=true") }, isChinaUser: n2, showPrimeCard: p2, source: null != h2 ? h2 : s.pK.JournalFit, children: (0, r.jsx)(b, {}) }) : (0, r.jsx)(v.w, {});
  };
}, 52523: (e, t, n) => {
  "use strict";
  n.d(t, { BS: () => a, K1: () => i, uU: () => r });
  let r = "We encountered an error while processing your file.";
  var a = (function(e2) {
    return e2.IDLE = "idle", e2.LOADING = "loading", e2.SUCCESS = "success", e2.ERROR = "error", e2;
  })({});
  let i = { isOpenAccess: false, journalSJRQuartile: [], publicationDate: "", publicationType: ["Article", "Book Chapter", "Conference Paper", "Component", "Preprint", "Dataset", "Others", "Review", "Report", "Book", "Journal Issue", "Editorial", "Dissertation", "Conference Proceedings", "Letter", "Reference", "Posted Content", "Monograph", "Study", "Standard", "News", "Error", "Trial", "Grant", "Comment", "Conference", "Journal Volume", "Protocol", "Thesis", "Repository", "Dictionary"], selectedPublicationType: [], journalIndexedIn: [], institutionCountry: ["United States", "China", "United Kingdom", "Germany", "Japan", "France", "Canada", "India", "Italy", "Australia", "Brazil", "Spain", "Russia", "South Korea", "Indonesia", "Netherlands", "Switzerland", "Sweden", "Poland", "Turkey", "Iran", "Taiwan", "Belgium", "Israel", "Austria", "Denmark", "Norway", "Mexico", "Portugal", "Finland", "South Africa", "Egypt", "Malaysia", "Greece", "Czechia", "Singapore", "Saudi Arabia", "New Zealand", "Pakistan", "Ireland", "Ukraine", "Hong Kong", "Argentina", "Hungary", "Thailand", "Chile", "Colombia", "Nigeria", "Romania", "Bangladesh", "Croatia", "Vietnam", "Slovakia", "Serbia", "Tunisia", "Bulgaria", "Slovenia", "Iraq", "The Netherlands", "Morocco", "Algeria", "United Arab Emirates", "Peru", "Philippines", "Ethiopia", "Kenya", "Ecuador", "Jordan", "Lithuania", "Ghana", "Qatar", "Cyprus", "Belarus", "Lebanon", "Estonia", "Nepal", "Sri Lanka", "Kazakhstan", "Georgia", "Latvia", "Venezuela", "Uzbekistan", "Tanzania", "Uganda", "Kuwait", "Costa Rica", "Cameroon", "Macao", "Uruguay", "Cuba", "Puerto Rico", "Luxembourg", "Oman", "Iceland", "Azerbaijan", "Armenia", "Bosnia And Herzegovina", "Sudan", "Cambodia"], selectedInstitutionCountry: [], citationCount: "" };
}, 52943: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => i });
  var r = n(38506), a = n(53239);
  let i = () => {
    var e2;
    let { files: t2, removeAllFiles: n2, areFilesProcessing: i2, fileCitationInfo: o, restrictionErrorMessage: l, resetErrors: s } = (0, r.v)(), c = (0, a.useMemo)(() => {
      let e3 = Object.values(t2);
      return e3.length > 0 ? e3[0] : null;
    }, [t2]), d = (0, a.useMemo)(() => {
      if (l) return l;
    }, [l]), u = (0, a.useCallback)(() => {
      n2(), s();
    }, [n2, s]), p = (0, a.useMemo)(() => !!c && i2, [i2, c]), h = (0, a.useMemo)(() => !!c && !!c.meta.citationInfo && !c.meta.processing && !i2, [i2, c]);
    return { file: c, resetFileUpload: u, fileSizeValidation: d, isUploading: p, isUploadComplete: h, hasError: !!l, areFilesProcessing: i2, fileCitationInfo: o, fileName: null == c ? void 0 : c.name, fileSize: null != (e2 = null == c ? void 0 : c.size) ? e2 : void 0, fileType: null == c ? void 0 : c.type };
  };
}, 53808: (e, t, n) => {
  "use strict";
  n.d(t, { NK: () => h, Q8: () => g, iZ: () => m });
  var r = n(80263), a = n(58973), i = n(50692), o = n(77651), l = n(16669), s = n(69794), c = n(41112), d = n(31443), u = n(53239), p = n(18563);
  function h(e2) {
    let { filesList: t2, onRemove: n2, pendingUploadIds: d2, failedUploadIds: h2, failedUploadReasons: m2, extractionProgress: x } = e2, f = (0, u.useRef)({}), b = (0, u.useMemo)(() => {
      let e3 = (e4) => {
        var t3;
        let n3 = null == (t3 = e4.meta) ? void 0 : t3.uploadId;
        return !!e4.error || !!n3 && h2.has(n3) || !e4.meta.citationInfo || !!(n3 && d2.has(n3));
      };
      return [...t2].sort((t3, n3) => {
        let r2 = e3(t3), a2 = e3(n3);
        return r2 && !a2 ? -1 : !r2 && a2 ? 1 : 0;
      });
    }, [t2, h2, d2]);
    return (0, r.jsx)(r.Fragment, { children: b.map((e3, t3) => {
      var u2, b2, v, w;
      let y = null == (u2 = e3.meta) ? void 0 : u2.uploadId, k = !!y && h2.has(y), j = !e3.error && !k && (!e3.meta.citationInfo || 100 !== e3.progress.percentage || !!e3.meta.processing || !!(y && d2.has(y))), C = e3.error || k ? "error" : j ? "loading" : "default", I = "error" === C ? y && (null == m2 ? void 0 : m2.get(y)) || "Failed to process file" : e3.name, S = Math.min(100, Math.round(0.3 * (null != (v = null == (b2 = e3.progress) ? void 0 : b2.percentage) ? v : 0) + 0.7 * (y && null != (w = null == x ? void 0 : x.get(y)) ? w : 0)));
      return (0, r.jsx)(a.h, { tipInfo: I, side: "top", children: (0, r.jsxs)(p.wW, { ref: (e4) => f.current[t3] = e4, variant: C, "data-test-id": "file-chip", onClick: () => {
        var e4;
        return null == (e4 = f.current[t3]) ? void 0 : e4.scrollIntoView({ behavior: "smooth", inline: "center" });
      }, children: [(0, r.jsx)("div", { className: "flex items-center justify-center", style: { width: (0, i.D)(20), height: (0, i.D)(20), minWidth: (0, i.D)(20), position: "relative" }, children: j ? (0, r.jsx)(g, { fileId: e3.id, progress: S }) : "error" === C ? (0, r.jsx)(o.I, { name: "exclamationCircle", variant: "solid", width: 16, height: 16, color: l.w4.colors.red11.toString() }) : (0, r.jsx)(s.M, { type: e3.type, width: 16, height: 16 }) }), (0, r.jsx)("span", { className: "whitespace-nowrap overflow-hidden text-ellipsis", style: { maxWidth: (0, i.D)(120) }, children: e3.name }), (0, r.jsx)(c.nj, { size: "tiny", tabIndex: -1, "data-remove": true, "data-test-id": "file-chip-remove-button", onClick: (t4) => {
        t4.stopPropagation(), n2(e3.id);
      }, children: (0, r.jsx)(o.I, { name: "x", variant: "regular", width: 12, height: 12 }) })] }) }, e3.id);
    }) });
  }
  function m() {
    return (0, r.jsxs)("div", { className: "flex items-center gap-2 px-1 pb-1 text-xs font-medium text-gray-9", role: "status", children: [(0, r.jsx)(d.l, { color: "gray" }), (0, r.jsx)("span", { children: "Processing your file(s)...Large and/or multiple files may take a little longer to process." })] });
  }
  function g(e2) {
    let { fileId: t2, progress: n2 } = e2, a2 = (0, u.useRef)(0), i2 = (0, u.useRef)(t2);
    i2.current !== t2 && (i2.current = t2, a2.current = 0);
    let o2 = Math.max(n2, 8);
    o2 > a2.current && (a2.current = o2);
    let s2 = 2 * Math.PI * 20, c2 = s2 - a2.current / 100 * s2;
    return (0, r.jsxs)("svg", { width: 16, height: 16, viewBox: "0 0 50 50", style: { display: "block" }, "aria-hidden": true, children: [(0, r.jsx)("circle", { cx: "25", cy: "25", r: 20, fill: "none", stroke: l.w4.colors.blue4.toString(), strokeWidth: "5" }), (0, r.jsx)("circle", { cx: "25", cy: "25", r: 20, fill: "none", stroke: l.w4.colors.blue9.toString(), strokeWidth: "5", strokeDasharray: s2, strokeDashoffset: c2, strokeLinecap: "round", transform: "rotate(-90 25 25)", style: { transition: "stroke-dashoffset 0.3s ease" } })] });
  }
}, 54099: (e, t, n) => {
  "use strict";
  n.d(t, { CO: () => c, Sh: () => p, Wh: () => s, _r: () => g, bC: () => l, bt: () => h, u: () => m });
  var r = n(75385);
  let a = "pending-prompts", i = "AI_CHAT_INPUT", o = {};
  function l(e2) {
    o = { ...o, ...e2 };
  }
  function s(e2) {
    if (e2) {
      var t2;
      o = { ...o, sourceOfRequest: null != (t2 = o.sourceOfRequest) ? t2 : "user_spoken" };
    } else "user_spoken" === o.sourceOfRequest && (o = { ...o, sourceOfRequest: void 0 });
  }
  function c() {
    o = {};
  }
  let d = null;
  function u() {
    return d || (d = new Promise((e2, t2) => {
      let n2 = indexedDB.open("paperpal-ai-chat", 1);
      n2.onerror = () => {
        d = null, t2(n2.error);
      }, n2.onblocked = () => {
        d = null, t2(Error("Pending prompt DB upgrade blocked"));
      }, n2.onsuccess = () => {
        e2(n2.result);
      }, n2.onupgradeneeded = (e3) => {
        let t3 = e3.target.result;
        t3.objectStoreNames.contains(a) || t3.createObjectStore(a);
      };
    }));
  }
  let p = "paperpal:pending-ai-chat-prompt";
  async function h(e2, t2, n2) {
    let r2 = await u();
    return new Promise((l2, s2) => {
      let c2 = r2.transaction(a, "readwrite"), d2 = c2.objectStore(a), u2 = { ...o };
      o = {};
      let h2 = { prompt: e2, ...u2 };
      t2 && t2.length > 0 && (h2.files = t2);
      let m2 = d2.put(JSON.stringify(h2), i);
      m2.onerror = () => s2(m2.error), c2.oncomplete = () => {
        (null == n2 ? void 0 : n2.announce) && window.dispatchEvent(new Event(p)), l2();
      }, c2.onerror = () => s2(c2.error), c2.onabort = () => {
        var e3;
        return s2(null != (e3 = c2.error) ? e3 : Error("Pending prompt save aborted"));
      };
    });
  }
  function m(e2) {
    r.Lo.getState().setPendingAgentIntent({ kind: "send", ...e2 });
  }
  async function g() {
    let e2;
    try {
      e2 = await u();
    } catch (e3) {
      return null;
    }
    return new Promise((t2) => {
      let n2 = e2.transaction(a, "readwrite").objectStore(a), r2 = n2.get(i);
      r2.onsuccess = () => {
        let e3 = r2.result;
        if (!e3) return void t2(null);
        n2.delete(i), t2(e3);
      }, r2.onerror = () => {
        t2(null);
      };
    });
  }
}, 55623: (e, t, n) => {
  "use strict";
  n.d(t, { oL: () => ex, x4: () => eg, sJ: () => em });
  var r = n(80263), a = n(29685), i = n(49863), o = n(12399), l = n(9424), s = n(43832), c = n(67314), d = n(12518), u = n(66921), p = n(20417), h = n(10500), m = n(40744), g = n(59095), x = n(18698), f = n(24160), b = n(10332), v = n(76607), w = n(74274), y = n(16669), k = n(85753), j = n(2341), C = n(68315), I = n(23965), S = n(65e3), D = n(30574), T = n(46694), _ = n(49121), A = n(10240), E = n(81215), P = n.n(E), R = n(83931), N = n.n(R), M = n(48883), L = n(53239), F = n(73951), z = n(47369), O = n(78407), W = n(88528), B = n(77651), U = n(84392);
  let H = (e2) => {
    let { referralDetails: t2 } = e2;
    return (0, r.jsxs)(q, { size: { "@sm": "small", "@md": "medium" }, children: [(0, r.jsx)(B.I, { name: "badgePercent", variant: "solid" }), (0, r.jsx)(G, { children: t2.data.coupon_available_message })] });
  }, q = (0, y.I4)("div", { position: "absolute", marginTop: "5px", width: 168, borderRadius: 5, backgroundColor: "".concat(y.w4.colors.yellow6), display: "flex", justifyContent: "center", alignItems: "center", gap: 5, height: 28, color: "".concat(y.w4.colors.yellow11), variants: { size: { small: { position: "static", marginTop: "20%", height: "auto", width: "auto", padding: "0px 6px" }, medium: { position: "static", marginTop: "20%", height: "auto", width: "auto", padding: "0px 6px" } } } }), G = (0, y.I4)(U.P, { fontSize: 12, color: "".concat(y.w4.colors.yellow11), fontWeight: 500 });
  var V = n(80733), K = n(23400), Y = n(17065), J = n(25066), X = n(36495);
  let $ = (e2) => {
    let { isEssential: t2, isMobileOrTabletScreen: n2 } = e2, a2 = (0, X.M)(), i2 = "referralDismiss", [o2, l2] = (0, J.lT)([i2]), { t: s2 } = (0, p.B)(), c2 = (0, L.useCallback)(() => {
      l2(i2, true, { expires: (function() {
        let e3 = /* @__PURE__ */ new Date(), t3 = new Date(e3);
        return t3.setDate(e3.getDate() + 1), t3;
      })(), path: "/" });
    }, [l2]), { isUpcomingDowntime: d2 } = (0, f._)();
    return d2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(en, { size: { "@sm": "small" }, children: (0, r.jsx)(er, { size: { "@sm": "small" }, children: (0, r.jsx)(Q, { size: { "@sm": "small" }, isExtraPadding: false, children: (0, r.jsx)(ee, { size: { "@sm": "small" }, children: (0, r.jsx)(Y.h, { isChinaUser: a2 }) }) }) }) }), (0, r.jsx)(I.h, { height: n2 ? 20 : 45 })] }) : (0, r.jsxs)(r.Fragment, { children: [!o2.referralDismiss && (a2 || !t2) && (0, r.jsx)(en, { size: { "@sm": "small" }, children: (0, r.jsx)(er, { size: { "@sm": "small" }, children: (0, r.jsxs)(Q, { size: { "@sm": "small" }, isExtraPadding: true, children: [(0, r.jsx)(ee, { size: { "@sm": "small" }, children: a2 ? (0, r.jsxs)(U.P, { children: ["Special Launch Offer activated!", " ", (0, r.jsx)(et, { children: "Premium features free for a limited period!" })] }) : (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(U.P, { dangerouslySetInnerHTML: (0, K.Y)(s2("invite_your_network_txt", "Invite your network to try Paperpal and earn <span style='color: #1E5431;'>30%</span> commission on every sale!")) }), (0, r.jsx)(k.$, { size: "tiny", href: "https://paperpal.trackdesk.com/sign-up", target: "_blank", children: s2("join_affliate_cta", "Join Affiliate program") })] }) }), (0, r.jsx)(Z, { onClick: c2, children: (0, r.jsx)(B.I, { name: "circleXmark", variant: "regular", width: 24 }) })] }) }) }), (0, r.jsx)(I.h, { height: n2 ? 20 : 45 })] });
  }, Q = (0, y.I4)("div", { display: "flex", maxWidth: "1024px", margin: "0px auto", justifyContent: "space-between", alignItems: "center", variants: { size: { small: { width: "auto", padding: "10px", gap: 20 } }, isExtraPadding: { true: { padding: "10px 46px" }, false: { padding: "0px" } } }, compoundVariants: [{ size: "small", isExtraPadding: true, css: { padding: "4px 10px", alignItems: "flex-start", "& > div": { flexDirection: "column", alignItems: "flex-start", gap: 10, "& + div": { marginTop: "2px" } } } }] }), Z = (0, y.I4)("div", { cursor: "pointer", width: "24px", flexShrink: "0" }), ee = (0, y.I4)("div", { display: "flex", gap: 20, alignItems: "center", variants: { size: { small: { marginLeft: 0 } } } }), et = (0, y.I4)("span", { color: "".concat(y.w4.colors.green10) }), en = (0, y.I4)("div", { backgroundColor: "".concat(y.w4.colors.blue2), display: "flex", alignItems: "center", width: "100%", top: "0", left: "0", variants: { size: { small: { top: 60 } } } }), er = (0, y.I4)("div", { width: "100%", justifyContent: "center", display: "flex", alignItems: "center", color: "".concat(y.w4.colors.gray11), variants: { size: { small: { gap: 6, padding: "12px 10px" } } } }), ea = (e2) => {
    let { isEssential: t2, isMobileOrTabletScreen: n2 } = e2, { authState: a2 } = (0, M.Z)(), i2 = "logged in" === a2.name ? a2.user.ssoUserId : void 0, o2 = "logged in" === a2.name ? a2.user.partner : void 0, { mutateAsync: l2 } = (0, V.yq)(i2), [s2, c2] = (0, L.useState)(void 0), { showToast: d2 } = (0, O._)(), { t: u2 } = (0, p.B)("refer-and-earn");
    return (0, L.useEffect)(() => {
      let e3 = async () => {
        try {
          let e4 = await l2({ sso_id: i2 });
          c2(e4);
        } catch (e4) {
          d2({ color: "danger", title: u2("failed_fetching_refferal_coupon_toast_msg", "Unable to fetch referral coupon details. Please try again later") }), console.error("Unable to fetch referral coupon details", e4);
        }
      };
      i2 && e3();
    }, [i2]), (0, r.jsxs)(r.Fragment, { children: ["JPN" !== o2 ? (0, r.jsx)($, { isEssential: t2, isMobileOrTabletScreen: n2 }) : (0, r.jsx)(I.h, { height: n2 ? 20 : 45 }), !(0, W.c)(o2 || "ENG") && (null == s2 ? void 0 : s2.data.coupon_expired_on) && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(I.h, { height: 24 }), (0, r.jsx)(ei, { children: (0, r.jsx)(H, { referralDetails: s2 }) })] })] });
  }, ei = (0, y.I4)("div", { display: "flex", flexDirection: "row-reverse" });
  var eo = n(65045), el = n(60078), es = n(45293), ec = n(65175);
  let ed = P()(() => Promise.resolve().then(n.bind(n, 75593)).then((e2) => e2.ReactivatePrimeBanner), { loadableGenerated: { webpack: () => [75593] } }), eu = { variants: { isMobile: { true: { padding: "0px" } } }, color: y.w4.colors.blue12, padding: "3px 14px" }, ep = (0, y.I4)(k.$, eu), eh = (0, y.I4)(j.u, eu), em = (e2, t2, n2) => {
    let a2 = (0, x.I)(e2), i2 = 0 === a2 ? "Today" : "In ".concat(a2 > 0 ? a2 : "", " ").concat(1 === a2 ? "Day" : "Days");
    return (0, r.jsx)(C.V, { content: "You are currently on Free Prime Access. Ends ".concat(i2), children: (0, r.jsx)(eh, { href: "/plans", size: t2 ? "small" : "medium", isMobile: n2, color: "tertiary", leftIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 18, height: 16 }), trackingProperties: { intent: "upgrade-intent" }, children: "Upgrade" }) });
  }, eg = () => {
    var e2, t2, n2, x2, k2, j2, E2, P2, R2, O2, W2;
    let { authState: B2 } = (0, M.Z)(), U2 = (0, a.l)(0, "subscription-status-draft"), H2 = U2.data, q2 = (0, g.t1)(null != (k2 = null == H2 || null == (e2 = H2.pauseDetails) ? void 0 : e2.packMachineName) ? k2 : ""), { showSchedulePitch: G2 } = (0, T.zb)(), { shouldUpgrade: V2, shouldMultiYearUpgrade: K2 } = (0, _.V)(), Y2 = (0, i.Yq)({ purchaseCurrency: null != (j2 = null == H2 ? void 0 : H2.purchaseCurrency) ? j2 : void 0, couponType: V2 ? "upgrade" : void 0, authState: B2 }), J2 = Y2.data, $2 = Y2.isLoading, { isUpcomingDowntime: Q2 } = (0, f._)(), Z2 = (0, L.useMemo)(() => {
      var e3;
      return null != (e3 = null == J2 ? void 0 : J2.partnerId) ? e3 : "ENG";
    }, [J2]), ee2 = (0, L.useMemo)(() => G2(Z2), [Z2, G2]), { data: et2 } = (0, o.s)({ enabled: ee2 }), { showPaymentFailedNudge: en2, handleUpdatePaymentDetails: er2, isLoadingBillingPortalLink: ei2 } = (0, l.B)({ partnerId: Z2 }), eu2 = (0, X.M)(), { trackCommonEvent: eg2 } = (0, m._)(), [ef, eb] = (0, L.useState)(false), ev = U2.isSuccess ? H2.planMachineName : "essential", ew = U2.isSuccess && "essential" === H2.planMachineName, { t: ey } = (0, p.B)(), { isMobileWeb: ek } = (0, h.m)(), ej = (0, b.y)(), eC = (0, L.useMemo)(() => ek || ej, [ek, ej]), eI = (0, L.useMemo)(() => {
      var e3;
      return null != (e3 = null == H2 ? void 0 : H2.showReactivateBanner) && e3;
    }, [null == H2 ? void 0 : H2.showReactivateBanner]), eS = (0, L.useMemo)(() => {
      var e3;
      return (null == H2 ? void 0 : H2.planMachineName) === (null == J2 || null == (e3 = J2.legacyAnnualPackage) ? void 0 : e3.name);
    }, [null == H2 ? void 0 : H2.planMachineName, null == J2 || null == (t2 = J2.legacyAnnualPackage) ? void 0 : t2.name]), eD = (0, s.z)({ data: J2, isLegacyAnnualPlan: eS }), eT = (0, L.useMemo)(() => {
      if (!J2) return [];
      if (!K2) return Object.values(J2.Packs || {});
      let e3 = [eD.twoYearPack, eD.threeYearPack].filter(Boolean);
      return e3.some((e4) => e4.offer) ? e3 : Object.values(J2.Packs || {});
    }, [J2, eD, K2]), e_ = (0, L.useMemo)(() => eT.some((e3) => e3.offer), [eT]), { handleClose: eA } = (0, u.e)(el.z1);
    (0, L.useEffect)(() => {
      let e3 = setTimeout(() => {
        var e4;
        let t3;
        g.gh.includes(ev) && eg2({ type: "view-to-track-paperpal", elementName: "monthly-to-annual-button" }, { intent: "upsell-view" }), ev === (null == J2 || null == (e4 = J2.quaterlyPackage) ? void 0 : e4.name) && eg2({ type: "view-to-track-paperpal", elementName: "quarterly-to-annual-button" }, { intent: "upsell-view" }), G2(Z2) && !ef && eg2({ type: "view-to-track-paperpal", elementName: "schedule-subscription-button" }, { intent: "upgrade-view" });
      }, 2e3);
      return () => {
        clearTimeout(e3);
      };
    }, [ev, eg2, U2, ef, Z2]), (0, L.useEffect)(() => {
      if (ee2) {
        var e3;
        (null == et2 || null == (e3 = et2.upcoming_subscription) ? void 0 : e3.pack_machine_name) && eb(true);
      }
    }, [ee2, et2]);
    let eE = (0, L.useMemo)(() => (function(e3, t3) {
      let n3 = /* @__PURE__ */ new Date(), r2 = new Date(e3), a2 = new Date(t3);
      return n3 >= r2 && n3 <= a2;
    })("2024-07-23", "2024-07-26"), []), eP = (0, L.useMemo)(() => eE ? (0, r.jsx)(ea, { isEssential: ew, isMobileOrTabletScreen: eC }) : eu2 ? (0, r.jsx)(I.h, { height: eC ? 20 : 40 }) : (0, r.jsx)(ea, { isEssential: ew, isMobileOrTabletScreen: eC }), [eu2, eE, ew, eC]), eR = (0, L.useMemo)(() => Q2 ? (0, r.jsx)(ea, { isEssential: ew, isMobileOrTabletScreen: eC }) : e_ ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(es.F, {}), (0, r.jsx)(I.h, { height: eC ? 20 : 40 })] }) : eP, [e_, eP, ew, Q2, eC]), eN = (0, c.u)({ planMachineName: ev, packageData: J2, isPrime: null == H2 ? void 0 : H2.isPrime }), eM = (0, d.f)({ packageData: J2, selectedPack: null != (E2 = null == eN ? void 0 : eN.name) ? E2 : "paperpal-prime-v2", queryParams: { coupon: T.zu } });
    if (!J2 || !H2 || $2 || !eN) return (0, r.jsx)(z.Y, { css: { display: "flex", justifyContent: "center", alignItems: "center" }, children: (0, r.jsx)(S.y, { size: 32, color: y.w4.colors.gray8 }) });
    let { monthlyPackage: eL, convertedAmountWithDiscount: eF, threeYearPackage: ez } = J2, eO = eN.discountedPrice ? 12 * eL.price - eN.discountedPrice : 12 * eL.price - eN.price, eW = eF(null == eN ? void 0 : eN.name, T.kd), eB = null != (P2 = H2.purchaseCurrencySymbol) ? P2 : eL.priceSymbol, eU = v.d3[null != (R2 = null == (n2 = H2.purchaseCurrency) ? void 0 : n2.toUpperCase()) ? R2 : ""], eH = "logged in" === B2.name ? B2.user.name : "", eq = (0, w.A)(H2.expiresAt, "MMMM dd"), eG = (0, eo.d)(eN, ez), eV = null != (O2 = eN.isDifferentialPricingEnabled ? eN.differentialPriceDisplay : eN.priceDisplay) ? O2 : "";
    if (!ew && en2) return (0, r.jsx)(D.I, { type: D.E.BANNER, handleUpdatePaymentDetails: er2, isLoading: ei2 });
    if (eI) return (0, r.jsx)(ed, { subscriptionExpiresAt: null == H2 ? void 0 : H2.expiresAt, showOfferCountdown: true, isUpiMandateCancellation: null != (W2 = null == H2 ? void 0 : H2.isUpiMandateCancellation) && W2, bannerType: ek ? A.YI.SMALL_BANNER : A.YI.DEFAULT, onClose: eA });
    let eK = (0, r.jsx)(C.V, { variant: C.u.TopBanner, content: (0, r.jsx)("span", { dangerouslySetInnerHTML: { __html: ey("upgrade_plan_nudge_text", { userName: eH, formattedExpiryDate: eq, displayPrice: eV, priceDetails: eW.price, discountPercent: T.kd, effectivePricePerMonth: eW.effectivePricePerMonth, defaultValue: "Hi <b>".concat(eH, "</b>, your access to Prime ends on ").concat(eq, ". Renew now for uninterrupted writing support\u2014only <strike>").concat(eV, "</strike> ").concat(eW.price, "/year (").concat(T.kd, "% off). That\u2019s just ").concat(eW.effectivePricePerMonth, "/month to stay ahead in your writing.") }) } }), children: (0, r.jsx)(ep, { size: "medium", color: "tertiary", rightIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 24, height: 22 }), href: eM, id: "schedule_your_renewal", trackingProperties: { intent: "upgrade-intent" }, children: ey("upgrade_plan_nudge_button", { defaultValue: "Renew now" }) }) }), eY = (0, r.jsx)(C.V, { variant: C.u.TopBanner, content: (0, r.jsxs)(r.Fragment, { children: ["Lock in 3 years of writing support and save up to", " ", eB, eG.toLocaleString(eU), " compared to current plan\u2014no price hikes, better long term value."] }), children: (0, r.jsx)(ep, { size: eC ? "small" : "medium", isMobile: ek, color: "tertiary", rightIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 24, height: 22 }), href: "/plans", id: "upgrade_to_3_year_plan", trackingName: "annual_to_3_year_plan", trackingProperties: { intent: "upgrade-intent" }, children: "Switch now" }) }), eJ = (0, r.jsx)(C.V, { content: eO < 0 ? "Move to Annual Plan like 80% of our power users and continue boosting your writing efficiency!" : "Move to the Annual Plan like 80% of our power users and save up to ".concat(eB).concat(eO.toLocaleString(eU), " compared to your current plan"), children: (0, r.jsx)(ep, { size: eC ? "small" : "medium", isMobile: ek, color: "tertiary", leftIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 18, height: 16 }), href: "/plans", id: "upgrade_to_annual", trackingName: "monthly-to-annual", trackingProperties: { intent: "upsell-intent" }, children: "Go annual now" }) }), eX = (0, r.jsx)(C.V, { content: "Move to Annual Plan like 80% of our power users and continue boosting your writing efficiency!", children: (0, r.jsx)(ep, { size: eC ? "small" : "medium", isMobile: ek, color: "tertiary", leftIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 18, height: 16 }), href: "/plans", id: "upgrade_to_annual", trackingName: "quarterly-to-annual", trackingProperties: { intent: "upsell-intent" }, children: "Go annual now" }) }), e$ = (0, r.jsx)(C.V, { content: ey("currenty_free_plan", "You are currently on the free plan"), children: (0, r.jsx)(eh, { href: "/plans", size: eC ? "small" : "medium", isMobile: ek, color: "tertiary", leftIcon: (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 18, height: 16 }), trackingProperties: { intent: "upgrade-intent" }, children: ey("upgrade", "Upgrade") }) }), eQ = (0, r.jsx)(C.V, { content: "You have currently paused your memberhsip", children: (0, r.jsx)(ep, { size: eC ? "small" : "medium", isMobile: ek, color: "tertiary", onClick: () => {
      ec.kg.auth.redirectToManagePrimeSubscription({ continue: "".concat(window.location.origin, "/membership-resumed"), autoresume: true });
    }, rightIcon: q2 ? (0, r.jsx)(N(), { alt: "Plans", src: "https://cdn.paperpal.com/assets/images/icons/pro-icon.webp", width: 24, height: 22 }) : (0, r.jsx)(N(), { alt: "Plans", src: F.A, width: 24, height: 22 }), children: "Resume Now" }) }), eZ = U2.isSuccess ? H2.subscriptionStatus : "free";
    return "paused" === eZ ? eQ : "pause-requested" === eZ ? (0, r.jsx)(r.Fragment, { children: eP }) : G2(Z2) && !ef ? (0, r.jsx)(r.Fragment, { children: eK }) : !ew && g.kT.includes(ev) && V2 && !e_ ? eY : (0, r.jsx)(r.Fragment, { children: ew ? (0, r.jsxs)(ex, { children: [eR, e$] }) : (0, r.jsxs)(ex, { children: [eR, "IND" === Z2 && (0, r.jsx)(I.h, { height: eC ? 20 : 40 }), V2 && !e_ && (0, r.jsxs)(r.Fragment, { children: [g.gh.includes(ev) && eJ, ev === (null == J2 || null == (x2 = J2.quaterlyPackage) ? void 0 : x2.name) && eX] }), "paperpal-free-trial-7-days" === ev && U2.isSuccess && em(H2.expiresAt, eC, ek)] }) });
  }, ex = (0, y.I4)("div", { display: "flex", justifyContent: "end", alignItems: "center", flexDirection: "column", marginBottom: "-40px", "@sm": { marginBottom: "-20px" }, "@md": { marginBottom: "-20px" } });
}, 57376: (e, t, n) => {
  "use strict";
  n.d(t, { M: () => l, a: () => s });
  var r = n(78773), a = n(11445), i = n(80633);
  let o = a.z.string();
  var l = (function(e2) {
    return e2.DASHBOARD = "DASHBOARD", e2.PUBLIC = "PUBLIC", e2.AICHAT = "AI_CHAT", e2;
  })({});
  function s(e2) {
    let t2 = (0, r.useQueryClient)();
    return { importWithFileId: async (n2) => {
      let r2 = { ...n2.fileId && { fileId: n2.fileId }, ...n2.autoHealthCheck && { autoHealthCheck: n2.autoHealthCheck }, ...n2.documentId && { documentId: n2.documentId }, ...n2.s3Key && { s3Key: n2.s3Key }, ...n2.source && { source: n2.source }, detectReferences: true }, a2 = await e2.post("/api/v2/tiptap/import", r2).then(o.parse);
      return t2.invalidateQueries({ queryKey: [i.o] }), n2.autoHealthCheck && t2.invalidateQueries({ queryKey: ["capabilities"] }), n2.documentId && t2.invalidateQueries({ queryKey: ["get-document-details", n2.documentId] }), a2;
    } };
  }
}, 57402: (e, t, n) => {
  "use strict";
  n.d(t, { $: () => c, z: () => p });
  var r = n(80263), a = n(74356), i = n(91397), o = n(53239);
  let l = (0, o.forwardRef)((e2, t2) => {
    let { children: n2, ...a2 } = e2;
    return (0, r.jsx)("button", { ref: t2, ...a2, children: n2 });
  }), s = (0, a.j)(l), c = (0, o.memo)((0, o.forwardRef)((e2, t2) => {
    let { children: n2, ...a2 } = e2;
    return (0, r.jsx)(s, { ref: t2, as: "button", ...a2, children: n2 });
  })), d = (0, o.forwardRef)((e2, t2) => {
    let { children: n2, ...a2 } = e2;
    return (0, r.jsx)("a", { ref: t2, ...a2, children: n2 });
  }), u = (0, i.X)(d), p = (0, o.memo)((0, o.forwardRef)((e2, t2) => {
    let { children: n2, ...a2 } = e2;
    return (0, r.jsx)(u, { ref: t2, target: "_blank", rel: "noopener noreferrer", ...a2, children: n2 });
  }));
}, 57413: (e, t, n) => {
  "use strict";
  n.d(t, { EW: () => a, Ms: () => r, pN: () => i, x3: () => o });
  let r = { maxFiles: 1, maxTotalFileSize: 26214400, maxFileSize: 26214400, allowedFileTypes: [".pdf", ".doc", ".docx"] }, a = { maxFiles: 1, maxTotalFileSize: 26214400, maxFileSize: 26214400, allowedFileTypes: [".docx"] }, i = { pageLimit: 100, maxFiles: 1, maxFileSize: 52428800, maxTotalFileSize: 52428800, allowedFileTypes: [".pdf"] }, o = { maxFiles: 1, maxFileSize: 26214400, maxTotalFileSize: 26214400, allowedFileTypes: [".docx"] };
}, 62524: (e, t, n) => {
  "use strict";
  n.d(t, { e: () => r });
  let r = (e2) => ({ medicine: [{ inputText: e2("rotational_question_medicine_1", "How does the gut microbiome influence the development and progression of chronic diseases?"), submissionId: 0 }, { inputText: e2("rotational_question_medicine_2", "How can countries collaborate to combat antibiotic resistance on a global scale?"), submissionId: 0 }, { inputText: e2("rotational_question_medicine_3", "How can recent advances in genetic editing technologies, like CRISPR-Cas9, be applied to prevent hereditary diseases? "), submissionId: 0 }, { inputText: e2("rotational_question_medicine_4", "What measures can ensure equitable access to advanced healthcare solutions in low-income countries?"), submissionId: 0 }, { inputText: e2("rotational_question_medicine_5", "What are the long-term neurological and psychological health effects following the COVID-19 pandemic?"), submissionId: 0 }], engg: [{ inputText: e2("rotational_question_engg_1", "What are the designs of sustainable infrastructure to minimize environmental impact while still providing necessary services? "), submissionId: 0 }, { inputText: e2("rotational_question_engg_2", "What are the challenges and opportunities in autonomous systems and robotics?"), submissionId: 0 }, { inputText: e2("rotational_question_engg_3", "Can machine learning algorithms be used to optimize the design of materials for use in extreme environments? "), submissionId: 0 }, { inputText: e2("rotational_question_engg_4", "What are the emerging sustainable energy technologies that could replace fossil fuels? "), submissionId: 0 }, { inputText: e2("rotational_question_engg_5", "How can artificial intelligence improve the safety and efficiency of autonomous vehicles? "), submissionId: 0 }], humanities: [{ inputText: e2("rotational_question_humanities_1", "How has the representation of race and ethnicity evolved in popular media over the past century?"), submissionId: 0 }, { inputText: e2("rotational_question_humanities_2", "What is the impact of globalization on local cultures and identities?"), submissionId: 0 }, { inputText: e2("rotational_question_humanities_3", "Can the study of ancient civilizations provide insights into the challenges and opportunities of modern society?"), submissionId: 0 }, { inputText: e2("rotational_question_humanities_4", "What strategies can be employed to preserve cultural heritage in a globalized world?"), submissionId: 0 }, { inputText: e2("rotational_question_humanities_5", "How will the global rollout of 5G networks enhance the capabilities and applications of the Internet of Things (IoT) in smart cities and industries?"), submissionId: 0 }] });
}, 62943: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => i });
  var r = n(53239), a = n(97718);
  function i(e2, t2, n2, i2, o) {
    let l = (0, r.useRef)(null), s = (0, r.useRef)(null), c = (0, r.useRef)(false), d = (0, r.useRef)(null), u = (0, r.useRef)(o);
    return (0, r.useEffect)(() => {
      u.current = o;
    }, [o]), (0, r.useEffect)(() => {
      if (!i2 || !s.current) return;
      let e3 = new DataTransfer();
      e3.items.add(i2), s.current.files = e3.files, s.current.dispatchEvent(new Event("change", { bubbles: true })), u.current();
    }, [i2]), (0, r.useEffect)(() => {
      if (t2.current) {
        if (i2) {
          t2.current = false, c.current = true;
          return;
        }
        let e3 = setTimeout(() => {
          l.current && (l.current.click(), c.current = true), t2.current = false;
        }, 0);
        return () => clearTimeout(e3);
      }
    }, [t2, i2]), (0, r.useEffect)(() => {
      let e3 = s.current;
      if (!e3) return;
      let t3 = () => {
        c.current = false, d.current && (clearTimeout(d.current), d.current = null);
      }, r2 = () => {
        c.current && (n2(false), c.current = false, window.dispatchEvent(new CustomEvent(a.X8)));
      };
      return e3.addEventListener("change", t3), e3.addEventListener("cancel", r2), () => {
        e3.removeEventListener("change", t3), e3.removeEventListener("cancel", r2);
      };
    }, [n2]), (0, r.useEffect)(() => {
      e2 && (c.current = false, d.current && (clearTimeout(d.current), d.current = null));
    }, [e2]), { fileButtonRef: l, fileInputRef: s, filePickerOpenedRef: c };
  }
}, 64229: (e, t, n) => {
  "use strict";
  n.d(t, { f: () => v });
  var r = n(80263), a = n(87428), i = n(82775), o = n(66381), l = n(15315), s = n(13037), c = n(61993), d = n(53239), u = n(16669), p = n(77651), h = n(38348), m = n(38506), g = n(25885), x = n(85745), f = n(41112), b = n(58973);
  let v = (e2) => {
    let { contextText: t2, contextType: n2, isPromptModal: u2, setContextType: v2, isMobileWeb: w2, isExtension: y2, productName: k2, domainConfig: I, disableCurrentDocument: S, hideFileAttachmentOption: D, isOnDashboard: T, isUngated: _, disableFileAttachementOption: A = false, shouldShowPaywall: E = false, featureName: P, onSignupClick: R, attachmentCss: N, showAttachButton: M = true, showFileList: L = true, useAgentsFileTypes: F = false, hideLibraryAndConnectApps: z = false } = e2, O = (0, d.useRef)(null), [W, B] = (0, d.useState)(false), [U, H] = (0, d.useState)(false), q = (0, a.Ut)(o.A9.Enum.WRITE), { editorDetectionState: G } = (0, i.B)(), V = y2 && ((null == I ? void 0 : I.name) === l.q.Overleaf || (null == G ? void 0 : G.isOverleaf)), K = (0, d.useMemo)(() => y2 && (null == I ? void 0 : I.name) === l.q.GoogleDoc, [y2, I]), { files: Y, removeFile: J, maxFiles: X, maxFileSize: $, restrictionErrorMessage: Q, setRestrictionErrorMessage: Z } = (0, m.v)(), ee = (0, d.useMemo)(() => (0, c.q)((0, o.AB)(P) || F ? 1 === X ? s.HD : s.rX : 1 === X ? s.zS : s.lh, { maxFiles: X, maxFileSize: Math.round((null != $ ? $ : 26214400) / 1048576) }), [X, $, P, F]), et = (0, o.AB)(P) || F ? "".concat(s.$s, ",").concat(s.zr) : void 0, en = (0, d.useMemo)(() => Y ? Object.values(Y) : [], [Y]);
    return (0, d.useEffect)(() => {
      n2 && O.current && O.current.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
    }, [n2]), (0, r.jsxs)(r.Fragment, { children: [!u2 && !D && M && (0, r.jsx)(g._, { accept: et, isPopupOpen: W, contextType: n2, setIsPopupOpen: B, isMobileWeb: w2, uploadFileTooltip: ee, handleViewRecentClick: () => {
      B(false), H(true);
    }, disableViewRecent: en.length === X, setContextType: () => null == v2 ? void 0 : v2("Current Document"), isExtension: y2, isOverleaf: V, isGoogleDocs: K, disableCurrentDocument: S, disableFileAttachementOption: A, onSignupClick: R, showConnectApps: "web" === k2, hideLibraryAndConnectApps: z, featureName: P, css: N }), !D && L && (0, r.jsx)(x.T, { filesList: en, setIsPopupOpen: B, onRemove: (e3) => {
      var t3, n3;
      let r2 = en.find((t4) => t4.id === e3);
      if (!r2) return;
      J(e3);
      let a2 = null == r2 || null == (n3 = r2.meta) || null == (t3 = n3.citationInfo) ? void 0 : t3.s3FileId;
      a2 && q(a2, false);
    }, isRestrictionError: !!Q, setRestrictionErrorMessage: Z, isOnDashboard: T, isUngated: _, shouldShowPaywall: E, isExtension: y2, children: n2 && (0, r.jsx)(b.h, { side: "top", tipInfo: "Current Document" !== n2 ? t2 : "Using the content of the current document as context", children: (0, r.jsxs)(C, { ref: O, children: [(0, r.jsx)(j, { children: n2 }, t2), (0, r.jsx)(f.nj, { size: "tiny", onClick: (e3) => {
      e3.stopPropagation(), null == v2 || v2(void 0);
    }, children: (0, r.jsx)(p.I, { name: "x", variant: "regular" }) })] }, t2) }) }), U && (0, r.jsx)(h.O, { open: U, useAgentsFileTypes: F, setOpen: H, isMobileWeb: w2, featureName: P, isExtension: y2 })] });
  }, w = (0, u.i7)({ "0%": { transform: "translateY(20px)", opacity: 0 }, "100%": { transform: "translateY(0)", opacity: 1 } }), y = (0, u.i7)({ "0%": { backgroundColor: u.w4.colors.red2 }, "100%": { backgroundColor: u.w4.colors.white } }), k = (0, u.i7)({ "0%": { color: u.w4.colors.red10 }, "100%": { color: u.w4.colors.gray11 } }), j = (0, u.I4)("span", { color: u.w4.colors.gray11, animation: "".concat(w, " 0.3s ease-out, ").concat(k, " 1s ease-out") }), C = (0, u.I4)(f.vu, { maxWidth: 150, animation: "".concat(y, " 1s ease-out") });
}, 65045: (e, t, n) => {
  "use strict";
  function r(e2, t2) {
    var n2;
    if (!t2) return 0;
    let r2 = Math.ceil((null != (n2 = null == t2 ? void 0 : t2.validityInDays) ? n2 : 0) / 365), a = (null == e2 ? void 0 : e2.isDifferentialPricingEnabled) ? null == e2 ? void 0 : e2.differentialPrice : null == e2 ? void 0 : e2.price, i = (null == t2 ? void 0 : t2.isDifferentialPricingEnabled) ? null == t2 ? void 0 : t2.differentialPrice : null == t2 ? void 0 : t2.price;
    return a && i ? a * r2 - i : 0;
  }
  n.d(t, { d: () => r });
}, 66584: (e, t, n) => {
  "use strict";
  n.d(t, { j: () => s });
  var r = n(89553), a = n(78407), i = n(53239), o = n(26004), l = n(4815);
  let s = () => {
    let { showToast: e2 } = (0, a._)(), { configStats: t2, isLoading: n2, error: s2 } = (0, r.F)(), { setConfigStat: c } = (0, l.f)((0, o.k)((e3) => ({ setConfigStat: e3.setConfigStat })));
    return (0, i.useEffect)(() => {
      if (s2) return void e2({ title: "Error while fetching configuration", color: "danger" });
      !n2 && t2 && c(t2);
    }, [t2, s2, n2, c, e2]), { configStats: t2, isConfigStatloading: n2 };
  };
}, 68294: () => {
}, 68315: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => c, u: () => s });
  var r = n(80263), a = n(16669), i = n(84392);
  let o = (0, a.I4)("div", { display: "flex", alignItems: "center", width: "100%", maxWidth: "1024px", fontSize: 14, justifyContent: "flex-end", variants: { size: { small: { flexDirection: "column", alignItems: "flex-start", padding: "0px 16px" }, medium: { flexDirection: "column", alignItems: "flex-start", padding: "0px 16px" } }, nudgeVariant: { topBanner: { padding: "16px 0px 16px 16px", margin: "0px auto", maxWidth: "990px", backgroundColor: a.w4.colors.gray2, "& div > div": { backgroundColor: a.w4.colors.gray2 } } }, hidden: { true: { opacity: 0 } } } }), l = (0, a.I4)("div", { width: "100%", maxWidth: "1024px", variants: { nudgeVariant: { topBanner: { maxWidth: "100%", backgroundColor: a.w4.colors.gray2 } } } });
  var s = (function(e2) {
    return e2.TopBanner = "topBanner", e2;
  })({});
  let c = (e2) => {
    let { children: t2, content: n2, variant: a2 } = e2;
    return (0, r.jsx)(l, { nudgeVariant: a2, children: (0, r.jsxs)(o, { size: { "@sm": "small", "@md": "medium" }, nudgeVariant: a2, children: [(0, r.jsx)(i.P, { children: n2 }), t2] }) });
  };
}, 68504: (e, t, n) => {
  "use strict";
  n.d(t, { B5: () => l, B9: () => m, PD: () => o, VC: () => h, XW: () => p, no: () => s });
  var r = n(13037);
  let a = new Set(r.$s.split(",").map((e2) => e2.trim().toLowerCase())), i = r.zr.split(",").map((e2) => e2.trim().toLowerCase()), o = "UNSUPPORTED_FILE_TYPE", l = "This file type is not supported. Upload a PDF, DOCX, PPTX, XLSX, MD, PNG, JPG, JPEG, WEBP or GIF file.";
  function s(e2, t2) {
    let n2 = null == t2 ? void 0 : t2.trim().toLowerCase();
    if (n2 && a.has(n2)) return true;
    let r2 = null == e2 ? void 0 : e2.trim().toLowerCase();
    return !!(r2 && i.some((e3) => r2.endsWith(e3))) || !r2 && !n2;
  }
  let c = r.Zo.filter((e2) => "docx" === e2.extension || "pdf" === e2.extension), d = c.filter((e2) => "docx" === e2.extension);
  function u(e2) {
    return [...e2.map((e3) => e3.mimeType), ...e2.map((e3) => ".".concat(e3.extension))].join(",");
  }
  let p = u(c), h = u(d);
  function m(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return Object.values(null != e2 ? e2 : {}).some((e3) => (function(e4, t3) {
      let n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], r2 = null == t3 ? void 0 : t3.trim().toLowerCase(), a2 = null == e4 ? void 0 : e4.trim().toLowerCase();
      return (n2 ? d : c).some((e5) => r2 === e5.mimeType || !!(null == a2 ? void 0 : a2.endsWith(".".concat(e5.extension))));
    })(e3.name, e3.type, t2));
  }
}, 68857: (e, t, n) => {
  "use strict";
  n.d(t, { H2: () => a, b8: () => i, uo: () => r });
  let r = "paperpal:composer-typing", a = "paperpal:composer-cleared", i = "paperpal:composer-focus";
}, 70067: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => y });
  var r = n(80263), a = n(29685), i = n(80610), o = n(20417), l = n(8898), s = n(18238), c = n(48883), d = n(70077), u = n(99882), p = n(28052), h = n(21046);
  let m = (e2) => {
    let { title: t2, sampleText: n2 } = e2, a2 = t2.length >= 43 ? "".concat(t2.slice(0, 20), "...").concat(t2.slice(-20)) : t2;
    return (0, r.jsxs)("div", { className: "flex flex-col items-center", children: [(0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/plans-popup/prime-document.webp", width: 91, height: 118, alt: "file logo" }), (0, r.jsx)("p", { className: "font-medium text-sm/[24px] text-red-9 px-[14px] py-[2px] bg-red-4 rounded-[60px] -mt-[11px]", children: null != n2 ? n2 : "80 - 91%" }), (0, r.jsx)("div", { className: "h-2 w-auto" }), !n2 && (0, r.jsx)("span", { className: "text-gray-10 text-[12px]/[16px] text-center break-all w-[130px]", children: a2 })] });
  };
  var g = n(77651), x = n(78943), f = n(64521);
  let b = (e2) => {
    var t2, n2;
    let { panelInstructions: a2 } = e2;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("span", { className: "block text-[14px] font-medium text-gray-12 mt-5", children: "What's included:" }), (0, r.jsxs)("ul", { className: "flex flex-col gap-2.5 list-none mt-2.5 mb-0 pl-0", children: [(0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:mt-1", children: (0, r.jsx)(g.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: null != (t2 = null == a2 ? void 0 : a2.scanInfo) ? t2 : "Unlimited AI scans. Deep analysis. Up to 10,000 words per scan." })] }), (0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:mt-1", children: (0, r.jsx)(g.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: null != (n2 = null == a2 ? void 0 : a2.additionalInfo) ? n2 : "Get 10,000 words of Plagiarism checks/month" })] }), (0, r.jsxs)("li", { className: "flex gap-3 text-base leading-6", children: [(0, r.jsx)("div", { className: "w-2.5 text-blue-8 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:mt-1", children: (0, r.jsx)(g.I, { name: "circleCheck", variant: "solid" }) }), (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1", children: "Unlimited access to 15+ features to enhance your academic writing" })] }), (0, r.jsx)("li", { className: "flex gap-3 text-base leading-6", children: (0, r.jsx)("span", { className: "text-gray-12 text-[12px] font-medium leading-[18px] flex-1 ml-[22px]", children: (0, r.jsxs)(x.S, { href: "/plans", target: "_blank", rel: "noopener noreferrer", children: ["See feature list ", (0, r.jsx)(f.m, {})] }) }) })] })] });
  }, v = (e2) => {
    let { documentTitle: t2, panelInstructions: n2 } = e2;
    return (0, r.jsx)("div", { className: "flex bg-gray-4 rounded-tl-4 rounded-bl-4 sm:rounded-tr-4 sm:rounded-br-4", children: (0, r.jsxs)("div", { className: "flex flex-col justify-between z-1 pr-4 pl-6 pb-7", children: [(0, r.jsxs)("div", { children: [(0, r.jsxs)("div", { className: "sm:hidden", children: [(0, r.jsx)("div", { className: "h-[40px] w-unset" }), (0, r.jsx)(m, { title: t2, sampleText: null == n2 ? void 0 : n2.sampleText }), (0, r.jsx)("div", { className: "h-[24px] w-unset" })] }), (0, r.jsx)(b, { panelInstructions: n2 })] }), (0, r.jsxs)("div", { children: [(0, r.jsx)("div", { className: "h-[32px] w-unset" }), (0, r.jsxs)("span", { className: "block text-gray-11 text-[12px]/[16px] pt-2 pl-4 border-t border-gray-7", children: ["If you have questions, please contact us at", " ", (0, r.jsx)("a", { className: "underline text-blue-11", href: "mailto:demo.user2@example.test", children: "demo.user2@example.test" })] })] })] }) });
  }, w = (e2) => {
    let { fileName: t2, panelInstructions: n2 } = e2;
    return (0, r.jsx)("div", { className: "flex overflow-hidden w-full max-w-[350px] h-full flex-shrink-0 pt-[1px] pb-[1px] pl-[1px] max-sm:h-auto", children: (0, r.jsx)(v, { documentTitle: t2, panelInstructions: n2 }) });
  }, y = (e2) => {
    var t2, n2;
    let { onClose: m2, isChinaUser: g2, fileName: x2, shouldDirectToLP: f2 = false, source: b2 = "payment-dialog-box-detection", panelInstructions: v2, coreApi: y2, cardHeading: k, cardSubHeading: j, isAiDetection: C = true, comparisonTableSource: I, showPrimeCard: S } = e2, { t: D } = (0, o.B)(), { PLAGIARISM_UPGRADE_POPUP_LABELS: T } = (0, u.Wx)(), _ = (0, a.l)(0, b2), A = _.data, { data: E } = (0, i.f)(), P = null != (t2 = null == A ? void 0 : A.isPrime) && t2, R = null != (n2 = null == A ? void 0 : A.isPro) && n2, N = (0, d.M)(), M = !P || R || N || C ? null != j ? j : "" : D("pro_built_for_larger_files", "Pro is built for larger files"), { authState: L } = (0, c.Z)(), F = "logged in" === L.name ? L.user.partner : "ENG", z = { ...T, proCardHeading: k, upgradeToProCardHeading: k, proCardSubHeading: M, upgradeToProCardSubHeading: M, primeCardDescription: C ? "25k words/mo for AI Detection" : "10k words/mo each for Plagiarism & Reference Checks", proCardDescription: C ? "Unlimited AI Detection" : "30k words/mo each for Plagiarism & Reference Checks" }, O = (0, h.MQ)({ taxStatement: "IND" === F ? "Taxes applicable at checkout" : void 0, editageCardDetail: N && (null == E ? void 0 : E.data) ? "Pay with Editage card and utilise your balance" : void 0, ...z });
    return _.isSuccess ? (0, r.jsx)(s.f, { subscriptionDetails: A, resumeMembership: () => {
      y2.auth.redirectToManagePrimeSubscription({ continue: "".concat(window.location.origin, "/membership-resumed"), autoresume: true });
    }, pageLabels: O, onClose: m2, open: true, checkoutQueryParams: { continue: f2 ? "".concat(window.location.origin, "/ai-detector?openPostPaymentModal=true") : "".concat(window.location.href).concat(window.location.search ? "&" : "?", "openPostPaymentModal=true") }, isChinaUser: g2, customCardHeading: "string" == typeof k ? k : void 0, source: null != I ? I : C ? l.pK.AiDetection : l.pK.References, showPrimeCard: S, children: (0, r.jsx)(w, { fileName: x2, panelInstructions: v2 }) }) : (0, r.jsx)(p.ww, {});
  };
}, 70664: (e, t, n) => {
  "use strict";
  n.d(t, { Ip: () => u, Ny: () => c, jt: () => d, oH: () => p });
  var r = n(53239);
  let a = null, i = /* @__PURE__ */ new Set(), o = () => {
    i.forEach((e2) => e2());
  }, l = (e2) => (i.add(e2), () => {
    i.delete(e2);
  }), s = (e2, t2) => {
    e2 && ((null == a ? void 0 : a.documentId) !== e2 || a.status !== t2) && (a = { documentId: e2, status: t2 }, o());
  }, c = (e2) => {
    s(e2, "importing");
  }, d = (e2) => {
    s(e2, "imported");
  }, u = () => {
    null !== a && "imported" !== a.status && (a = null, o());
  }, p = (e2) => (0, r.useSyncExternalStore)(l, () => e2 && (null == a ? void 0 : a.documentId) === e2 ? a.status : "idle", () => "idle");
}, 70995: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { GamificationPrompt: () => b });
  var r = n(80263), a = n(14594), i = n(99256), o = n(16669), l = n(23718), s = n(81215), c = n.n(s), d = n(83931), u = n.n(d), p = n(53239), h = n(46073), m = n(94999), g = n(60078);
  let x = (e2) => {
    let { planMachineName: t2, isPrime: n2 } = e2, { statisticsData: r2 } = (0, h.B)(), { getUserFlags: a2 } = (0, m.Us)(), i2 = (0, p.useMemo)(() => {
      var e3;
      return (null != (e3 = null == r2 ? void 0 : r2.numberOfWordSessions) ? e3 : 0) >= 1;
    }, [null == r2 ? void 0 : r2.numberOfWordSessions]), o2 = (0, p.useMemo)(() => {
      var e3, t3, n3;
      return null != (n3 = null == a2 || null == (t3 = a2.data) || null == (e3 = t3.find((e4) => e4.feature === m.a3.WORD_ADDIN_GAMIFICATION_REWARD_CLAIMED)) ? void 0 : e3.status) && n3;
    }, [null == a2 ? void 0 : a2.data]), l2 = (0, p.useMemo)(() => {
      var e3, t3, n3;
      return null != (n3 = null == a2 || null == (t3 = a2.data) || null == (e3 = t3.find((e4) => e4.feature === m.a3.KICKSTART_YOUR_JOURNEY_COMPLETED)) ? void 0 : e3.status) && n3;
    }, [a2.data]), s2 = (0, p.useMemo)(() => {
      if (!(!n2 || "paperpal-free-trial-7-days" === t2 && o2)) return false;
      let e3 = !!(null == r2 ? void 0 : r2.firstWordSessionTime) && r2.firstWordSessionTime >= g.jE;
      return o2 || !i2 || e3;
    }, [n2, t2, o2, i2, null == r2 ? void 0 : r2.firstWordSessionTime]), c2 = (0, p.useMemo)(() => {
      var e3;
      return null != (e3 = null == r2 ? void 0 : r2.isUserActivated) && e3;
    }, [null == r2 ? void 0 : r2.isUserActivated]);
    return { showWordAddinGamificationPrompt: s2, isWordAddinInstalled: i2, isWordAddinGamificationRewardClaimed: o2, isKickstartYourJourneyCompleted: (0, p.useMemo)(() => l2 || c2, [l2, c2]) };
  }, f = c()(() => n.e(23753).then(n.bind(n, 23753)).then((e2) => e2.WordAddinGamificationModal), { loadableGenerated: { webpack: () => [23753] } }), b = (e2) => {
    let { planMachineName: t2, isPrime: n2 } = e2, [l2, s2] = (0, p.useState)(false), [c2, d2] = (0, p.useState)(false), { showWordAddinGamificationPrompt: h2, isWordAddinInstalled: m2, isWordAddinGamificationRewardClaimed: g2, isKickstartYourJourneyCompleted: b2 } = x({ planMachineName: t2, isPrime: n2 }), w = (0, p.useMemo)(() => 50 * !!b2 + 50 * !!m2, [b2, m2]);
    return h2 ? (0, r.jsxs)(a.A.Root, { open: l2, onOpenChange: s2, children: [(0, r.jsx)(a.A.Anchor, { children: (0, r.jsx)(v, { dataId: "word-addin-gamification-icon", trackingName: "word-addin-gamification-icon", trackingProperties: { CTALabel: "Gamification Icon", intent: "open-gamification-modal" }, ariaLabel: "Word Addin Gamification Icon", onClick: () => s2(true), children: (0, r.jsx)(i.Q, { size: 32, percentage: w, color: "".concat(o.w4.colors.green9), children: (0, r.jsx)(u(), { src: "https://cdn.paperpal.com/assets/images/icons/gift-wrap.webp", alt: "gift-icon", width: 16, height: 16 }) }) }) }), (0, r.jsx)(a.A.Popup, { align: "center", side: "bottom", sideOffset: 8, css: { borderRadius: "12px" }, onInteractOutside: (e3) => {
      c2 && e3.preventDefault();
    }, children: (0, r.jsx)(f, { onClose: () => s2(false), isStep1Complete: b2, isStep2Complete: m2, isWordAddinGamificationRewardClaimed: g2, onRedeemingStateChange: d2 }) })] }) : null;
  }, v = (0, o.I4)(l.J, { display: "flex", "&:hover": { opacity: 0.8 } });
}, 72090: (e, t, n) => {
  "use strict";
  n.d(t, { x: () => m });
  var r = n(80263), a = n(52523), i = n(78407), o = n(77651), l = n(58973), s = n(16669), c = n(85753), d = n(50692), u = n(84392), p = n(53239), h = n(97718);
  let m = (e2) => {
    let { onTryAgain: t2, setUploadState: n2, onReset: s2, errorReason: c2, isTimedOut: d2 } = e2, { showToast: u2 } = (0, i._)(), m2 = (0, p.useCallback)(() => {
      t2(), n2(a.BS.IDLE);
    }, [t2, n2]), b = (0, p.useCallback)(() => {
      u2({ title: "You can manually copy and paste your document to the editor", color: "success" }), s2();
    }, [s2, u2]);
    return (0, r.jsxs)("div", { className: "text-center py-6 px-6 flex flex-col gap-3 relative items-center min-w-[320px] max-w-[500px]", children: [(0, r.jsx)("div", { className: "flex justify-center items-center w-[28px] h-[28px] text-[24px] bg-yellow-4 text-yellow-9 rounded-full", children: (0, r.jsx)(o.I, { name: "circleExclamation", variant: "regular", height: 16, width: 16 }) }), (0, r.jsx)(f, { children: "We could not open the file" }), (0, r.jsx)("p", { className: "text-gray-11 font-medium text-[14px]", children: d2 ? h.YU : c2 }), (0, r.jsx)("div", { className: "pt-3", children: (0, r.jsx)(x, { id: "try-again", ariaLabel: "try-again", onClick: d2 ? b : m2, children: d2 ? h.oh : h.QC }) }), (0, r.jsx)(l.h, { tipInfo: "Cancel", children: (0, r.jsx)(g, { color: "secondary", onClick: s2, id: "close", ariaLabel: "close-upload-dialog", children: (0, r.jsx)(o.I, { name: "circleXmark", variant: "regular" }) }) })] });
  }, g = (0, s.I4)(c.$, { border: 0, fontSize: (0, d.D)(20), background: "transparent", color: s.w4.colors.gray11, paddingInline: 0, paddingBlock: 0, borderRadius: "50%", width: "auto", position: "absolute", right: 14, top: 8 }), x = (0, s.I4)(c.$, { paddingInline: (0, d.D)(16), paddingBlock: (0, d.D)(8), borderRadius: (0, d.D)(6), fontSize: (0, d.D)(14), fontWeight: 500, lineHeight: (0, d.D)(24) }), f = (0, s.I4)(u.P, { fontSize: (0, d.D)(26), fontWeight: 600, color: s.w4.colors.gray12 });
}, 73180: (e, t, n) => {
  "use strict";
  n.d(t, { Jx: () => l, VK: () => o, ey: () => d, kU: () => s, y2: () => c });
  var r = n(10130), a = n(53239), i = n(19136);
  let o = 150, l = 5e4;
  async function s(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "panel", { paragraphs: n2 } = await e2.getText(), a2 = n2.flatMap((0, i.f)("")).join("\n");
    return /^\/\S*$/.test(a2.trim()) && "panel" !== t2 ? 0 : (0, r.r)(a2);
  }
  function c(e2) {
    return 0 === e2 ? "word-count-empty" : e2 < o ? "word-count-low" : e2 > l ? "word-count-high" : null;
  }
  function d(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "panel", [r2, i2] = (0, a.useState)(null);
    return (0, a.useEffect)(() => {
      if (!e2 || !t2) return void i2(null);
      let r3 = false, a2 = async () => {
        let t3 = await s(e2, n2);
        r3 || i2(t3);
      };
      a2();
      let { removeSelectionChangeListener: o2 } = e2.onSelectionChanged(a2);
      return () => {
        r3 = true, o2();
      };
    }, [e2, t2, n2]), r2;
  }
}, 73951: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => r });
  let r = { src: "/_next/static/media/plans-icon.eb6d5486.png", height: 83, width: 92, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAHCAMAAAACh/xsAAAARVBMVEX1yGvutEDnrDjxwGDrvmLPokfqtEpMaXHzwmDqtkqQZQ3vwWXxwWDxwF3xxGfprDjyxGisfybcsFW5jTTrvmH7zW3/2HUUF6J6AAAAFnRSTlP+QVlHM/4MANkf/Yyi0e52afz8+v/+OC2xgAAAAAlwSFlzAAALEwAACxMBAJqcGAAAADxJREFUeJwdyEkSgCAQBMFCwGZTXGb4/1ONMI/J1cfoUcIXvsq2w3O/VmaF3Jr9YzlTgjgBP6qoKaUYpA9G2wHyuYMHRAAAAABJRU5ErkJggg==", blurWidth: 8, blurHeight: 7 };
}, 75653: (e, t, n) => {
  "use strict";
  n.d(t, { Jg: () => j, YK: () => k, Yv: () => y, iA: () => b });
  var r = n(78773), a = n(79211), i = n(89301), o = n(11445), l = n(78370);
  let s = o.z.object({ status: o.z.string().optional(), requestId: o.z.string().optional(), resultSummary: o.z.object({ freeReport: o.z.boolean().optional(), usedWordCount: o.z.number().optional(), totalWordCount: o.z.number().optional(), overallMatchPercentage: o.z.number().optional(), overallMatchPercentageRange: o.z.array(o.z.number()).optional(), failureReason: o.z.string().optional(), fileWordCount: o.z.number().optional(), errorCode: o.z.string().optional(), errorMessage: o.z.string().optional(), reloadDate: o.z.number().optional() }).optional(), createdAt: o.z.number().optional() }), c = o.z.object({ status: o.z.string().optional(), requestId: o.z.string().optional(), isDeleted: o.z.boolean().optional(), resultSummary: o.z.object({ aiDetectionPercentage: o.z.number().optional().transform((e2) => void 0 !== e2 ? Math.round(e2) : e2), documentLevelTag: o.z.string().optional(), usedWordCount: o.z.number().optional(), totalWordCount: o.z.number().optional(), isPartialScan: o.z.boolean().optional(), partialScanInfo: o.z.object({ processedWordCount: o.z.number().optional(), fileWordCount: o.z.number().optional() }).optional(), failureReason: o.z.string().optional(), errorCode: o.z.string().optional(), errorMessage: o.z.string().optional(), reloadDate: o.z.number().optional() }).optional(), createdAt: o.z.number().optional() }), d = o.z.object({ status: o.z.string().optional(), requestId: o.z.string().optional(), resultSummary: o.z.object({ status: o.z.enum(["PASSED", "PASS", "WARNING", "CRITICAL"]).optional(), realtimeId: o.z.string().optional(), failureReason: o.z.string().optional(), errorCode: o.z.string().optional(), errorMessage: o.z.string().optional() }).optional(), createdAt: o.z.number().optional() }), u = o.z.object({ errorCode: o.z.string().nullish(), errorMessage: o.z.string().nullish(), isRetriable: o.z.boolean().nullish() }), p = o.z.object({ deskChecksStatus: o.z.string().nullish(), status: o.z.enum(["PASSED", "PASS", "WARNING", "CRITICAL"]).nullish(), failureDetails: u.nullish() }), h = o.z.object({ peerReviewStatus: o.z.string().nullish(), peerReviewScore: o.z.number().nullish(), exceedingWordCount: o.z.number().nullish(), partiallyProcessed: o.z.boolean().nullish(), failureDetails: u.nullish() }), m = o.z.object({ status: o.z.string().optional(), requestId: o.z.string().optional(), resultSummary: o.z.object({ deskChecks: p.nullish(), peerReview: h.nullish() }).optional(), createdAt: o.z.number().optional() }), g = o.z.object({ status: o.z.string().optional(), requestId: o.z.string().optional(), resultSummary: o.z.object({ totalReferences: o.z.number().optional(), flaggedReferences: o.z.number().optional(), usedWordCount: o.z.number().optional(), totalWordCount: o.z.number().optional(), failureReason: o.z.string().optional(), remainingWordCount: o.z.number().optional(), errorCode: o.z.string().optional(), errorMessage: o.z.string().optional(), loadingMessage: o.z.string().optional(), reloadDate: o.z.number().optional(), exceedingWordCount: o.z.number().optional(), partiallyProcessed: o.z.boolean().optional() }).optional(), createdAt: o.z.number().optional() }), x = o.z.object({ status: o.z.string().optional(), resultSummary: o.z.object({ unactedCount: o.z.number().optional(), totalSuggestions: o.z.number().optional(), errorCode: o.z.string().optional(), errorMessage: o.z.string().optional() }).optional() }), f = o.z.object({ plagiarism: s.optional(), reference_check: g.optional(), ai_detection: c.optional(), grammar_check: o.z.union([x.optional(), o.z.object({}).optional()]).optional(), submission_check: d.optional(), journal_fit: m.optional() }), b = o.z.enum(["AI_DETECTION_MIGRATION", "AI_DETECTION_VISITOR_SUBMISSION", "CONSOLIDATED_CHECKS_DASHBOARD", "DASHBOARD", "IMPORT_DOCUMENT", "PLAG_DASHBOARD", "PLAG_EDITOR_UPLOAD", "PLAG_EDITOR", "PLAG_LANDING_PAGE", "PLAG_PUBLIC", "PUBLIC", "CONSOLIDATED_CHECKS_RHS"]), v = o.z.object({ wordCountExceededForReferenceChecks: o.z.boolean().optional(), wordCountExceededForPlagiarismChecks: o.z.boolean().optional(), exceedingWordCountForReferenceChecks: o.z.number().optional(), exceedingWordCountForPlagiarismChecks: o.z.number().optional() }), w = o.z.object({ status: o.z.boolean(), message: o.z.string(), articleType: o.z.string().optional(), source: o.z.string().nullish(), checkResults: f.optional(), statusCode: o.z.string().optional(), generatedAt: o.z.number().optional(), wordCountSummary: v.optional() }), y = (e2) => {
    let t2 = null == e2 ? void 0 : e2.journal_fit;
    return !!t2 && Object.keys(t2).length > 0;
  }, k = (e2) => y(e2) ? null == e2 ? void 0 : e2.journal_fit : null == e2 ? void 0 : e2.submission_check;
  function j(e2, t2) {
    var n2;
    let { webApiClient: o2 } = (0, l.p)(), s2 = (0, a.e)(), c2 = async () => {
      let n3 = new URLSearchParams();
      (null == t2 ? void 0 : t2.fromReportPage) && n3.set("fromReportPage", "true");
      let r2 = n3.toString(), a2 = "/api/v1/document/".concat(e2, "/health-check").concat(r2 ? "?".concat(r2) : ""), i2 = await o2.get(a2);
      return w.parse(i2);
    }, { data: d2, isLoading: u2, isFetching: p2, isError: h2, error: m2, refetch: g2, isRefetching: x2 } = (0, r.useQuery)({ queryKey: ["document-health-check", e2], queryFn: c2, enabled: null == (n2 = null == t2 ? void 0 : t2.enabled) || n2, refetchOnMount: false, refetchOnWindowFocus: false, refetchOnReconnect: false, refetchInterval: (e3) => (null == e3 ? void 0 : e3.statusCode) !== "COMPLETED" && 3e4, retry: false, onError: (e3) => {
      s2.pushError(e3, { type: "HttpError", context: { errorName: "getDocumentHealthCheckError" } });
    } });
    return { data: d2, isLoading: u2, isFetching: p2, isError: h2, error: h2 ? (0, i.F)(m2).errorReason : void 0, refetch: g2, isRefetching: x2 };
  }
}, 77140: (e, t, n) => {
  "use strict";
  n.d(t, { Aj: () => l, RZ: () => i, bf: () => o });
  var r = n(75385);
  function a(e2) {
    for (let r2 = e2.length - 1; r2 >= 0; r2--) {
      var t2, n2;
      let a2 = e2[r2];
      if ((null == a2 ? void 0 : a2.role) === "assistant" && "complete" === a2.status && (null != (n2 = null == (t2 = a2.content) ? void 0 : t2.trim().length) ? n2 : 0) > 0) return a2;
    }
  }
  function i(e2) {
    let { documentContext: t2, selectionChangedAt: n2, messages: r2 } = e2, i2 = (null == t2 ? void 0 : t2.selectedText) || void 0, o2 = a(r2);
    return i2 ? !o2 || null !== n2 && n2 > o2.timestamp ? { mode: "use-selection", selectedText: i2 } : { mode: "ambiguous", selectedText: i2 } : o2 ? { mode: "use-response" } : { mode: "type-only" };
  }
  function o() {
    return { selectedText: (0, r.Lo)((e2) => {
      var t2;
      return null == (t2 = e2.documentContext) ? void 0 : t2.selectedText;
    }) || void 0, hasResponse: !!a((0, r.Lo)((e2) => e2.messages)) };
  }
  function l() {
    let e2 = (0, r.Lo)((e3) => e3.documentContext);
    return i({ documentContext: e2, selectionChangedAt: (0, r.Lo)((e3) => e3.selectionChangedAt), messages: (0, r.Lo)((e3) => e3.messages) });
  }
}, 78634: (e, t, n) => {
  "use strict";
  n.d(t, { X: () => d });
  var r = n(80263), a = n(68579), i = n(10500), o = n(21562), l = n(16669), s = n(50692), c = n(2341);
  function d(e2) {
    let { isPrime: t2, totalBalance: n2, remainingBalance: l2 } = e2, { navigateTo: s2 } = (0, a.G)(), { isMobileWeb: c2 } = (0, i.m)(), d2 = l2 <= 0;
    return t2 || n2 <= 0 ? null : (0, r.jsxs)(h, { "data-test-id": "ai-chat-usage-footer", noUsesLeft: d2 ? "true" : void 0, children: [(0, r.jsx)(o.Bc, { delayDuration: 500, skipDelayDuration: 0, children: (0, r.jsxs)(o.sb, { children: [(0, r.jsx)(o.k$, { asChild: true, children: (0, r.jsx)(u, { children: c2 ? "".concat(l2, "/").concat(n2) : d2 ? "No uses left" : "".concat(l2, "/").concat(n2, " uses left") }) }), (0, r.jsx)(o.KL, { children: (0, r.jsxs)(o.ZI, { children: ["Your 5 free uses refill tomorrow", (0, r.jsx)(o.PR, {})] }) })] }) }), (0, r.jsx)(p, { children: "|" }), (0, r.jsx)(m, { type: "button", variant: "link", size: "tiny", dataId: "ai-chat-usage-footer-upgrade-button", ariaLabel: "Upgrade your plan", trackingName: "ai-chat-usage-footer-upgrade", trackingProperties: { CTALabel: "Upgrade", sectionName: "ai-chat-input-footer", intent: "upgrade-intent" }, onClick: () => {
      s2("/plans");
    }, children: "Upgrade" })] });
  }
  let u = (0, l.I4)("span", { fontSize: (0, s.D)(12), fontWeight: 500, color: l.w4.colors.gray11 }), p = (0, l.I4)("span", { color: l.w4.colors.gray5 }), h = (0, l.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, s.D)(6), fontSize: (0, s.D)(12), whiteSpace: "nowrap", background: l.w4.colors.gray2, padding: (0, s.D)(8), borderRadius: (0, s.D)(6), variants: { noUsesLeft: { true: { background: l.w4.colors.yellow3, border: "1px solid ".concat(l.w4.colors.yellow6), borderRadius: (0, s.D)(8), padding: "".concat((0, s.D)(4), " ").concat((0, s.D)(10)), color: l.w4.colors.yellow11 } } } }), m = (0, l.I4)(c.u, { minWidth: "unset", width: "auto", height: "auto", border: "none", boxShadow: "none", background: "transparent !important", color: l.w4.colors.blue11, fontSize: (0, s.D)(12), fontWeight: 600, cursor: "pointer", padding: 0, "&:hover": { textDecoration: "underline" } });
}, 78895: (e, t, n) => {
  "use strict";
  function r() {
    for (var e2 = arguments.length, t2 = Array(e2), n2 = 0; n2 < e2; n2++) t2[n2] = arguments[n2];
    return t2.filter((e3) => null != e3 && "" !== e3).join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  n.d(t, { e: () => r });
}, 80382: (e, t, n) => {
  "use strict";
  n.d(t, { FB: () => s, M3: () => a, kg: () => c, vu: () => o, zT: () => d });
  let r = /failed to fetch|load failed|networkerror|network error/i;
  function a(e2) {
    if ("undefined" != typeof navigator && false === navigator.onLine) return "offline";
    let t2 = null == e2 ? void 0 : e2.status;
    return 401 === t2 || 403 === t2 ? "session-expired" : e2 instanceof TypeError && r.test(e2.message) ? "offline" : "server";
  }
  let i = "Your answer is taking longer than usual. Reopen this chat in a few minutes to see it.", o = "Your session has expired. Refresh the page and try again.", l = { offline: "You seem to be offline. Check your internet connection and try again.", "session-expired": o, server: "Something went wrong on our side. Please try again." };
  function s(e2) {
    return e2.reconnectGaveUp ? i : e2.failureReason ? l[e2.failureReason] : "Something went wrong. Would you like to try again?";
  }
  function c(e2) {
    return e2.reconnectGaveUp ? i : "session-expired" === e2.failureReason ? "This response was interrupted because your session expired. Refresh the page and try again." : "This response was interrupted. Would you like to try again?";
  }
  function d(e2) {
    return !e2.reconnectGaveUp && "session-expired" !== e2.failureReason;
  }
}, 80666: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => a });
  var r = n(53239);
  let a = (e2) => {
    let [t2, n2] = (0, r.useState)(false), a2 = (e3) => {
      e3.stopPropagation(), e3.preventDefault(), n2(true);
    }, i = (e3) => {
      e3.preventDefault(), e3.stopPropagation(), e3.clientX >= 0 && e3.clientX <= window.innerWidth && e3.clientY >= 0 && e3.clientY <= window.innerHeight && (e3.clientX || e3.clientY) || n2(false);
    }, o = (e3) => {
      e3.preventDefault();
    }, l = (e3) => {
      e3.preventDefault(), n2(false);
    };
    return (0, r.useEffect)(() => (e2 || (window.addEventListener("dragenter", a2), window.addEventListener("dragleave", i), window.addEventListener("dragover", o), window.addEventListener("drop", l)), () => {
      window.removeEventListener("dragenter", a2), window.removeEventListener("dragleave", i), window.removeEventListener("dragover", o), window.removeEventListener("drop", l);
    }), [e2]), { setShowDropZone: n2, showDropZone: t2 };
  };
}, 82492: (e, t, n) => {
  "use strict";
  function r(e2, t2) {
    if ("text" === t2.kind) {
      let n3 = /[.!?:]$/.test(e2.trimEnd()) ? "" : ":";
      return "".concat(e2).concat(n3, "\n\n").concat(t2.text);
    }
    let n2 = e2.replace(/\bthis (?:text|document)\b/i, "your previous response");
    return n2 !== e2 ? n2 : "".concat(e2, " (apply this to your previous response)");
  }
  function a(e2, t2) {
    return r(e2, { kind: "text", text: t2.selectionHtml || t2.selectedText });
  }
  n.d(t, { M: () => r, q: () => a });
}, 82775: (e, t, n) => {
  "use strict";
  let r;
  n.d(t, { B: () => i });
  var a = n(53239);
  let i = () => {
    let [e2, t2] = (0, a.useState)(true), [n2, i2] = (0, a.useState)(null);
    return (0, a.useEffect)(() => {
      "loading" === document.readyState && console.warn("OverleafEditorDetector: Unexpected: DOM still loading when React mounted"), (async () => {
        try {
          let e3 = await (function() {
            let e4 = window.location.href;
            return (null == r ? void 0 : r.href) !== e4 && (r = { href: e4, result: s() }), r.result;
          })();
          i2(e3);
        } catch (e3) {
          console.error("OverleafEditorDetector: Detection failed:", e3), i2({ isOverleaf: false, confidence: "low", signals: { hasProjectUrl: false, isOverleafDomain: false, codeMirror: { v5: false, v6: false, anyVersion: false }, hasOverleafUI: false, hasLatexContext: false } });
        } finally {
          t2(false);
        }
      })();
    }, []), { isEditorDetectionLoading: e2, editorDetectionState: n2 };
  };
  function o() {
    return !!(document.querySelector(".lt-overleaf-toolbar") || document.querySelector("main#ide-root") || document.querySelector(".editor[ng-controller='IdeController']") || document.querySelector("source-editor#editor") || document.querySelector(".ide-react-editor-panel") || document.querySelector(".ol-cm-spelling-error") || document.querySelector("input[name='editor'][value='cm6']") || document.querySelector("input[name='editor'][value='rich-text']"));
  }
  function l() {
    let e2 = document.body.textContent || "";
    return /\\documentclass|\\usepackage|\\begin\{document\}|\\maketitle/i.test(e2) || /\\section|\\subsection|\\chapter|\\bibliography/i.test(e2) || !!document.querySelector("script[type='text/latex']") || /\.tex$|latex|bibtex/i.test(document.title);
  }
  async function s() {
    try {
      let e2 = /\/project\/[a-z0-9]+(\/|\?|$|#)/i.test(window.location.href), t2 = /^(.*\.)?overleaf\.com$/i.test(window.location.hostname);
      if (t2 && e2) return { isOverleaf: true, confidence: "high", signals: { hasProjectUrl: e2, isOverleafDomain: t2, codeMirror: { v5: false, v6: false, anyVersion: false }, hasOverleafUI: false, hasLatexContext: false } };
      let n2 = () => {
        let e3 = !!document.querySelector("div.CodeMirror"), t3 = !!document.querySelector(".cm-editor .cm-content");
        return { v5: e3, v6: t3, anyVersion: e3 || t3 };
      }, r2 = async () => {
        let e3 = n2();
        if (e3.anyVersion) return e3;
        let t3 = 150;
        for (let e4 = 0; e4 < 12; e4++) {
          await new Promise((e6) => setTimeout(e6, t3));
          let e5 = n2();
          if (e5.anyVersion) return e5;
          t3 = Math.min(1.5 * t3, 400);
        }
        return { v5: false, v6: false, anyVersion: false };
      }, a2 = e2 ? await r2() : n2(), i2 = e2 && (a2.v6 && o() || a2.v6 && l());
      return !i2 && a2.v5 && console.warn("OverleafEditorDetector: Detected CodeMirror v5 with project URL on: ".concat(window.location.hostname)), { isOverleaf: i2, confidence: i2 ? "high" : "low", signals: { hasProjectUrl: e2, isOverleafDomain: t2, codeMirror: a2, hasOverleafUI: o(), hasLatexContext: l() } };
    } catch (e2) {
      return console.error("OverleafEditorDetector: Error in detectOverleaf on ".concat(window.location.hostname, ":"), e2), { isOverleaf: false, confidence: "low", signals: { hasProjectUrl: false, isOverleafDomain: false, codeMirror: { v5: false, v6: false, anyVersion: false }, hasOverleafUI: false, hasLatexContext: false } };
    }
  }
}, 83670: (e, t, n) => {
  "use strict";
  n.d(t, { x: () => a });
  var r = n(80263);
  n(53239);
  let a = (e2) => (0, r.jsx)("svg", { viewBox: "0 0 31 31", xmlns: "http://www.w3.org/2000/svg", fill: "currentColor", ...e2, children: (0, r.jsx)("path", { d: "M30.5312 29.625C29.9688 30.1875 28.9375 30.1875 28.375 29.625L16 17.1562L3.53125 29.625C2.96875 30.1875 1.9375 30.1875 1.375 29.625C0.8125 29.0625 0.8125 28.0312 1.375 27.4688L13.8438 15L1.375 2.625C0.8125 2.0625 0.8125 1.03125 1.375 0.46875C1.9375 -0.09375 2.96875 -0.09375 3.53125 0.46875L16 12.9375L28.375 0.46875C28.9375 -0.09375 29.9688 -0.09375 30.5312 0.46875C31.0938 1.03125 31.0938 2.0625 30.5312 2.625L18.0625 15L30.5312 27.4688C31.0938 28.0312 31.0938 29.0625 30.5312 29.625Z" }) });
}, 84566: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => l });
  var r = n(78773), a = n(79211), i = n(53239), o = n(78370);
  function l() {
    let { webApiClient: e2 } = (0, o.p)(), t2 = (0, a.e)(), n2 = (0, r.useQueryClient)(), l2 = (0, i.useCallback)(async () => e2.get("/api/v1/user/notification-tray"), [e2]), s = (0, i.useCallback)(async (t3) => {
      let { notificationIds: n3, sessionId: r2, page: a2 } = t3, i2 = "/api/v1/user/notification-tray/read-status";
      return a2 && (i2 += "?page=".concat(a2)), e2.put(i2, { notificationTrayIds: n3, readStatus: true, ...r2 && { sessionId: r2 } });
    }, [e2]);
    return { getNotifications: (0, r.useQuery)({ queryKey: ["notifications"], queryFn: l2, refetchOnMount: false, refetchOnWindowFocus: false, refetchOnReconnect: false, retry: false, enabled: true, onError: (e3) => {
      t2.pushError(e3, { type: "HttpError", context: { errorName: "GetNotifications" } });
    } }), updateNotificationsAsync: (0, r.useMutation)({ mutationKey: ["notifications"], mutationFn: s, onSuccess: (e3, t3) => {
      n2.setQueryData(["notifications"], (e4) => {
        if (!e4) return e4;
        let n3 = e4.userNotificationTray.map((e5) => t3.notificationIds.includes(e5.notificationTrayId) ? { ...e5, readStatus: true } : e5), r2 = e4.unreadNotificationsCount - t3.notificationIds.length;
        return { ...e4, userNotificationTray: n3, unreadNotificationsCount: Math.max(r2, 0) };
      });
    }, onError: (e3) => {
      t2.pushError(e3, { type: "HttpError", context: { errorName: "UpdateNotifications" } });
    } }).mutateAsync };
  }
}, 85552: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { UploadDocumentToEditor: () => H, UploadDocumentToEditorWithProvider: () => q });
  var r = n(80263), a = n(74356), i = n(633), o = n(19710), l = n(52523), s = n(75653), c = n(20417), d = n(10500), u = n(68579), p = n(40744), h = n(99828), m = n(66381), g = n(44003), x = n(72619), f = n(58973), b = n(77651), v = n(38506), w = n(98956), y = n(11757), k = n(50692), j = n(16669), C = n(13234), I = n(70664), S = n(83931), D = n.n(S), T = n(9995), _ = n(48883), A = n(53239), E = n(96610), P = n(30846), R = n(23170), N = n(35405), M = n(97718), L = n(72090), F = n(10676), z = n(15647), O = n(23935), W = n(42875), B = n(62943), U = n(52943);
  let H = (e2) => {
    let { documentId: t2, shouldShowUploadButton: n2 = true, isFromDashboard: a2 = false, isV2Dashboard: i2 = false, isDisabled: o2 = false, isFromPlagiarismPage: l2 = false, defaultTab: s2 } = e2, [u2, p2] = (0, A.useState)(false), h2 = (0, A.useRef)(false), g2 = (0, A.useRef)(false), x2 = (0, A.useRef)({}), w2 = (0, A.useRef)(false), y2 = (0, A.useRef)(void 0), k2 = (0, A.useRef)(false), j2 = (0, T.useRouter)(), { consumePendingImportFile: C2 } = (0, z.A)(), { t: I2 } = (0, c.B)(), { authState: S2 } = (0, _.Z)(), { isMobileWeb: P2 } = (0, d.m)(), [R2, L2] = (0, A.useState)(null), [F2, O2] = (0, A.useState)(null), [W2, B2] = (0, A.useState)(void 0), [U2, H2] = (0, A.useState)(false), G2 = (0, A.useMemo)(() => "logged in" === S2.name ? S2.user.intent : "Skip", [S2]), K2 = (0, E.cn)(a2 ? i2 ? "relative h-10 rounded-md bg-gray-1 px-3 text-gray-11 text-sm font-medium border border-gray-7 hover:bg-gray-2 focus:bg-gray-1 active:bg-gray-2 whitespace-nowrap flex items-center justify-center gap-2 max-sm:w-full max-sm:px-2 max-sm:text-xs" : "relative rounded-[8px] bg-gray-1 py-3 px-[10px] text-gray-11 text-[16px] md:text-[15px] lg:text-[16px] border border-gray-8 hover:bg-gray-1 focus:bg-gray-1 active:bg-gray-1 w-full flex items-center justify-center gap-2" : l2 ? "hidden" : (0, E.cn)("absolute z-10 rounded-[40px] p-[10px] text-sm flex items-center font-sans text-gray-12 border-0 bg-gray-2 leading-4 cursor-pointer font-medium", "hover:bg-gray-200 focus:bg-gray-200 active:bg-gray-200", P2 ? "left-[10px] top-[48px] max-[670px]:top-[70px] max-[360px]:top-[88px]" : "left-[18px] top-[168px] max-[1150px]:top-[180px] max-[842px]:top-[200px]")), Y = i2 ? (0, E.cn)("twp", a2 && "max-sm:flex-1 max-sm:min-w-0") : "twp w-full";
    return (0, A.useEffect)(() => {
      let e3 = () => {
        p2(false), h2.current = false, g2.current = false, x2.current = {}, w2.current = false, y2.current = void 0, L2(null), O2(null), B2(void 0), H2(false);
      };
      return window.addEventListener(M.X8, e3), () => {
        window.removeEventListener(M.X8, e3);
      };
    }, []), (0, A.useEffect)(() => {
      let e3 = (e4) => {
        var t3, n3, r2;
        let a3 = (null == e4 ? void 0 : e4.detail) || {};
        g2.current = null != (t3 = a3.autoHealthCheck) && t3, x2.current = null != (n3 = a3.checksToRun) ? n3 : {}, w2.current = null != (r2 = a3.openFeatureDrawer) && r2, y2.current = a3.tab, h2.current = true, H2(false), p2(true), a3.file && L2(a3.file), a3.feature && O2(a3.feature), a3.source && B2(a3.source);
      };
      return window.document.addEventListener(N.a.UPLOAD_DOCUMENT_TO_EDITOR, e3), () => {
        window.document.removeEventListener(N.a.UPLOAD_DOCUMENT_TO_EDITOR, e3);
      };
    }, []), (0, A.useEffect)(() => {
      if (k2.current || j2.query.action !== N.a.UPLOAD_DOCUMENT_TO_EDITOR) return;
      k2.current = true, H2(true);
      let e3 = C2();
      e3 ? L2(e3) : (h2.current = true, L2(null)), p2(true);
      let { action: t3, ...n3 } = j2.query;
      j2.replace({ pathname: j2.pathname, query: n3 }, void 0, { shallow: true });
    }, [j2, C2]), (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("button", { id: "qa-upload-document-trigger", "data-test-id": "qa-upload-document-trigger", "aria-hidden": "true", tabIndex: -1, onClick: () => p2((e3) => !e3), className: "absolute w-px h-px p-0 -m-px overflow-hidden [clip:rect(0,0,0,0)] whitespace-nowrap border-0 pointer-events-none" }), u2 ? (0, r.jsx)(v.o, { ...M.rh, feature: m.A9.Enum.TIP_TAP_IMPORT, children: (0, r.jsx)(q, { shouldShowUploadButton: n2, isDisabled: o2, documentId: t2, setShowToggle: p2, triggerClickRef: h2, uploadButtonClassName: K2, autoHealthCheckRef: g2, checksToRunRef: x2, openFeatureDrawerRef: w2, tabRef: y2, pendingFile: R2, onPendingFileConsumed: () => L2(null), pendingFeature: F2, uploadSource: W2, suppressSuccessDialog: U2, isOnboardingImport: U2, isFromDashboard: a2, isV2Dashboard: i2 }) }) : (0, r.jsx)("div", { className: Y, children: n2 && (0, r.jsx)(f.h, { css: { maxWidth: 470 }, tipInfo: (0, r.jsxs)("div", { className: "twp flex flex-col gap-2.5 px-3 py-1.5", children: [(0, r.jsxs)("div", { className: "flex gap-2.5 text-sm flex-wrap", children: [(0, r.jsx)("span", { children: I2("upload_document_tooltip_description", M.LA) }), (0, r.jsx)("span", { children: I2("upload_document_tooltip", M.TC) })] }), (0, r.jsxs)("div", { className: "border-t border-gray-1 pt-1 text-sm flex gap-2.5", children: [(0, r.jsx)("span", { className: "mt-0.5", children: (0, r.jsx)(b.I, { name: "shieldCheck", variant: "regular" }) }), (0, r.jsxs)("span", { children: [I2("upload_document_tooltip_security_text", M.GH), " ", (0, r.jsx)("a", { className: "text-gray-1 underline", href: I2("upload_document_tooltip_link_url", M.U5), target: "_blank", rel: "noopener noreferrer", children: I2("upload_document_tooltip_link", M.lj) })] })] })] }), supportMobileTap: !P2, children: (0, r.jsxs)(V, { className: K2, disabled: o2, onClick: (e3) => {
      e3.stopPropagation(), s2 && (y2.current = s2), h2.current = true, L2(null), H2(false), p2(true);
    }, id: M.uR, "data-test-id": M.uR, "aria-label": M.uR, trackingProperties: { CTALabel: I2("upload_document", "Import Document"), intent: G2 }, children: [(0, r.jsx)(D(), { className: i2 ? "shrink-0 max-sm:w-[18px] max-sm:h-[18px]" : void 0, src: "https://cdn.paperpal.com/assets/images/header/word-icon.webp", alt: "Upload Document", width: 16, height: 16 }), (0, r.jsx)("span", { className: "font-sans font-medium", children: I2("upload_document", "Import Document") })] }) }) })] });
  }, q = (e2) => {
    var t2;
    let { shouldShowUploadButton: n2, isDisabled: a2, documentId: v2, setShowToggle: j2, triggerClickRef: S2, uploadButtonClassName: T2, autoHealthCheckRef: N2, checksToRunRef: z2, openFeatureDrawerRef: H2, tabRef: q2, pendingFile: G2, onPendingFileConsumed: Y, pendingFeature: J, uploadSource: X, suppressSuccessDialog: $ = false, isOnboardingImport: Q = false, isFromDashboard: Z = false, isV2Dashboard: ee = false } = e2, { authState: et } = (0, _.Z)(), { isMobileWeb: en } = (0, d.m)(), { navigateTo: er } = (0, u.G)(), { trackCommonEvent: ea } = (0, p._)(), { file: ei, resetFileUpload: eo, fileSizeValidation: el, isUploading: es, isUploadComplete: ec, hasError: ed, areFilesProcessing: eu, fileCitationInfo: ep, fileName: eh, fileSize: em, fileType: eg } = (0, U.y)(), { importWithFileId: ex, uploadState: ef, errorReason: eb, setUploadState: ev } = (0, i.x)(et, J || m.A9.Enum.TIP_TAP_IMPORT), { mutateAsync: ew } = (0, o.I)(), { setIsDocUploaded: ey } = (0, C.X)(), { t: ek } = (0, c.B)(), { editor: ej } = (0, P.R1)(), [eC, eI] = (0, A.useState)(false), { startPerformanceTracking: eS, endPerformanceTracking: eD } = (0, h.L)(), eT = (0, A.useCallback)(() => {
      eD({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }), eD({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME });
    }, [eD]), e_ = (0, A.useMemo)(() => "logged in" === et.name ? et.user.intent : "Skip", [et]), eA = ee ? (0, E.cn)("twp", Z && "max-sm:flex-1 max-sm:min-w-0") : "twp w-full", eE = (0, A.useRef)(eu);
    (0, A.useEffect)(() => {
      if (!(eE.current && !eu) || !ep || 0 === ep.length) {
        eE.current = eu;
        return;
      }
      let e3 = ep[0], t3 = null == e3 ? void 0 : e3.s3FileId;
      if (t3) {
        let e4 = Object.fromEntries(Object.entries(z2.current).filter((e5) => {
          let [, t4] = e5;
          return true === t4;
        })), n3 = Object.keys(e4).length > 0;
        N2.current && n3 ? (ev(l.BS.LOADING), ew({ fileId: t3, source: s.iA.enum.CONSOLIDATED_CHECKS_DASHBOARD, checksToRun: e4, detectReferences: true }).then((e5) => {
          eo(), ev(l.BS.SUCCESS);
          let t4 = q2.current ? "?tab=".concat(q2.current) : "";
          er("/drafts/".concat(e5.documentId).concat(t4));
        }).catch((e5) => {
          var t4, n4, r2, a3;
          ev(l.BS.ERROR), console.error("trigger-checks error:", e5), ea({ type: "file-upload-failed", message: "trigger-checks failed: ".concat(null != (t4 = null == e5 ? void 0 : e5.message) ? t4 : String(e5)), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (n4 = null == ei ? void 0 : ei.name) ? n4 : "", fileType: null != (r2 = null == ei ? void 0 : ei.type) ? r2 : "", fileSizeInBytes: null != (a3 = null == ei ? void 0 : ei.size) ? a3 : 0, userId: "logged in" === et.name ? et.user.ssoUserId : 0 });
        })) : ex(t3, v2, N2.current, eo, eh, eg, em, H2.current, q2.current, X);
      }
      eE.current = eu;
    }, [eu, ep, v2]);
    let { fileButtonRef: eP, filePickerOpenedRef: eR, fileInputRef: eN } = (0, B.y)(ei, S2, j2, G2, Y), { isEditorEmpty: eM } = (0, R.y)(ej), eL = (0, A.useMemo)(() => ed || void 0 !== el || ef === l.BS.ERROR || eC, [ed, el, ef, eC]), eF = !!ei && !eL || ef === l.BS.LOADING || ef === l.BS.SUCCESS && eM, ez = (0, A.useMemo)(() => ef === l.BS.SUCCESS && !eM, [ef, eM]), { progress: eO, setProgress: eW, setTimeRemaining: eB, timeRemaining: eU, hasStartedProgressRef: eH, cleanupProgressTimers: eq } = (0, W.p)(eF, ez), eG = (0, A.useCallback)(() => {
      eo(), ev(l.BS.IDLE), eI(false), eW(0), eB(120), eH.current = false, eq(), eT();
    }, [eq, eT, eH, eo, ev, eW, eB]), eV = (0, A.useCallback)(() => {
      eG(), eR.current = false, window.dispatchEvent(new CustomEvent(M.X8));
    }, [eR, eG]), eK = (0, A.useCallback)(() => {
      eG(), setTimeout(() => {
        eP.current && (eP.current.click(), eR.current = true);
      }, 100);
    }, [eP, eR, eG]);
    (0, A.useEffect)(() => {
      ei && es && eS({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME });
    }, [ei, es]), (0, A.useEffect)(() => {
      ef === l.BS.LOADING && eS({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME });
    }, [ef]), (0, A.useEffect)(() => {
      if (el && ei) {
        var e3, t3, n3, r2;
        ea({ type: "file-upload-failed", message: "File Details \u2192 Name: ".concat((null == ei ? void 0 : ei.name) || "unknown", ", Type: ").concat((null == ei ? void 0 : ei.type) || "unknown", ", Size: ").concat(((null != (e3 = null == ei ? void 0 : ei.size) ? e3 : 0) / 1048576).toFixed(2), " MB"), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (t3 = null == ei ? void 0 : ei.name) ? t3 : "", fileType: null != (n3 = null == ei ? void 0 : ei.type) ? n3 : "", fileSizeInBytes: null != (r2 = null == ei ? void 0 : ei.size) ? r2 : 0, userId: "logged in" === et.name ? et.user.ssoUserId : 0 });
      }
    }, [ei, el, ea, et]), (0, A.useEffect)(() => {
      ec && (ey(true), eD({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }));
    }, [ec]), (0, A.useEffect)(() => {
      eF && (0, I.Ny)(v2);
    }, [eF]), (0, A.useEffect)(() => {
      ez && ((0, I.jt)(v2), eD({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME }));
    }, [ez]);
    let eY = (0, A.useRef)(false);
    (0, A.useEffect)(() => {
      $ && ez && !eY.current && (eY.current = true, eV());
    }, [$, ez, eV]);
    let eJ = (0, A.useRef)(false);
    (0, A.useEffect)(() => {
      var e3;
      Q && !eJ.current && (ez || eL) && (eJ.current = true, ea({ type: "view-to-track-paperpal", elementName: ez ? "document-onboarding-import-success" : "document-onboarding-import-failed", sectionName: "Document onboarding screen" }, ez ? void 0 : { data: null != (e3 = null != el ? el : eb) ? e3 : "unknown" }));
    }, [Q, ez, eL, el, eb, ea]), (0, A.useEffect)(() => {
      eL && ((0, I.Ip)(), eD({ featureName: g.SD.TIPTAP, operationType: g.S5.UPLOADING_TIME }));
    }, [eL]), (0, A.useEffect)(() => {
      if (ef === l.BS.ERROR && eb) {
        var e3, t3, n3;
        ea({ type: "file-upload-failed", message: "Import to editor failed: ".concat(eb), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (e3 = null == ei ? void 0 : ei.name) ? e3 : "", fileType: null != (t3 = null == ei ? void 0 : ei.type) ? t3 : "", fileSizeInBytes: null != (n3 = null == ei ? void 0 : ei.size) ? n3 : 0, userId: "logged in" === et.name ? et.user.ssoUserId : 0 });
      }
    }, [ei, et, eb, ef]), (0, A.useEffect)(() => {
      if (ef === l.BS.SUCCESS && eM) {
        let e3 = setTimeout(() => {
          var e4, t3, n3, r2;
          eI(true), eD({ featureName: g.SD.TIPTAP, operationType: g.S5.LOADING_TIME }), ea({ type: "file-upload-failed", message: "File failed to render within the expected time. File details: Name: ".concat((null == ei ? void 0 : ei.name) || "unknown", ", Type: ").concat((null == ei ? void 0 : ei.type) || "unknown", ", Size: ").concat(((null != (e4 = null == ei ? void 0 : ei.size) ? e4 : 0) / 1048576).toFixed(2), " MB"), Success: false, feature: "UPLOAD-FROM-EDITOR", fileName: null != (t3 = null == ei ? void 0 : ei.name) ? t3 : "", fileType: null != (n3 = null == ei ? void 0 : ei.type) ? n3 : "", fileSizeInBytes: null != (r2 = null == ei ? void 0 : ei.size) ? r2 : 0, userId: "logged in" === et.name ? et.user.ssoUserId : 0 }), console.error("File failed to render within the expected time.");
        }, 12e4);
        return () => clearTimeout(e3);
      }
    }, [ef, eM, et, null == ei ? void 0 : ei.name, null == ei ? void 0 : ei.size, null == ei ? void 0 : ei.type]);
    let eX = (0, A.useMemo)(() => eF || eL || ez && !$, [eF, eL, ez, $]);
    return (0, r.jsxs)("div", { className: eA, children: [n2 && (0, r.jsx)(f.h, { css: { maxWidth: 470 }, tipInfo: (0, r.jsxs)("div", { className: "twp flex flex-col gap-2.5 px-3 py-1.5 ", children: [(0, r.jsxs)("div", { className: "flex gap-2.5 text-sm flex-wrap", children: [(0, r.jsx)("span", { children: ek("upload_document_tooltip_description", M.LA) }), (0, r.jsx)("span", { children: ek("upload_document_tooltip", M.TC) })] }), (0, r.jsxs)("div", { className: " border-t border-gray-1 pt-1 text-sm flex gap-2.5", children: [(0, r.jsx)("span", { className: "mt-0.5", children: (0, r.jsx)(b.I, { name: "shieldCheck", variant: "regular" }) }), (0, r.jsxs)("span", { children: [ek("upload_document_tooltip_security_text", M.GH), " ", (0, r.jsx)("a", { className: "text-gray-1 underline", href: ek("upload_document_tooltip_link_url", M.U5), target: "_blank", rel: "noopener noreferrer", children: ek("upload_document_tooltip_link", M.lj) })] })] })] }), supportMobileTap: !en, children: (0, r.jsxs)(V, { className: T2, disabled: a2, onClick: (e3) => {
      e3.stopPropagation();
    }, id: "Upload Document", "data-test-id": "Upload Document", "data-testid": "Upload Document", "aria-label": "Upload Document", trackingProperties: { CTALabel: ek("upload_document", "Import Document"), intent: e_, sectionName: Z ? "my-documents-section" : "Import Document button" }, children: [(0, r.jsx)(D(), { className: ee ? "shrink-0 max-sm:w-[18px] max-sm:h-[18px]" : void 0, src: "https://cdn.paperpal.com/assets/images/header/word-icon.webp", alt: "Upload Document", width: 16, height: 16 }), (0, r.jsx)("span", { className: "font-sans font-medium", children: ek("upload_document", "Import Document") }), (0, r.jsx)(K, { isV2Dashboard: ee, children: (0, r.jsx)(w.E, { accept: M.WP, ref: eP, inputRef: eN, multiple: false }) })] }) }), eX && (0, r.jsxs)(y.lG, { css: { width: 500, borderRadius: (0, k.D)(10) }, open: true, closeOnEscape: !eF, setOpen: () => {
      eF || eV();
    }, children: [eF && !eC && (0, r.jsx)(F.T, { progress: eO, timeRemaining: eU }), eL && (0, r.jsx)(L.x, { onTryAgain: eK, setUploadState: ev, onReset: eV, errorReason: null != (t2 = null != el ? el : eb) ? t2 : x.uU, isTimedOut: eC }), ez && !$ && (0, r.jsx)(O.C, { onReset: eV })] })] });
  }, G = (0, j.I4)("div", { position: "relative", display: "inline-flex", alignItems: "center", gap: (0, k.D)(4), transition: "all 0.2s ease", cursor: "pointer", variants: { disabled: { true: { opacity: 0.5, cursor: "not-allowed" } } } }), V = (0, a.j)(G), K = (0, j.I4)("div", { width: "100%", height: "100%", position: "absolute", left: 0, top: 0, div: { width: "100%", height: "100%" }, button: { width: "100%", height: "100%", background: "transparent", border: "none", padding: 0, opacity: 0, cursor: "pointer" }, variants: { isV2Dashboard: { true: { button: { "@sm": { fontSize: (0, k.D)(12) } } } } } });
}, 85745: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => u, u: () => p });
  var r = n(80263), a = n(53239), i = n(16669), o = n(77651), l = n(65e3), s = n(58973), c = n(69794), d = n(41112);
  let u = (0, a.forwardRef)((e2, t2) => {
    let { children: n2, setIsPopupOpen: i2, filesList: o2, onRemove: l2, isRestrictionError: s2, isOnDashboard: c2, isUngated: u2, setRestrictionErrorMessage: h, shouldShowPaywall: m, isExtension: g } = e2, x = (0, a.useRef)(null);
    (0, a.useEffect)(() => {
      o2.length && (null == i2 || i2(false), x.current && x.current.scrollTo({ left: x.current.scrollWidth, behavior: "smooth" }));
    }, [o2.length]), (0, a.useEffect)(() => {
      s2 && (null == i2 || i2(false), null == h || h(void 0));
    }, [s2]);
    let f = !!n2 || o2.length > 0;
    return (0, r.jsx)(d.QP, { showBackDropFilter: f, ref: t2, isOnDashboardBackDrop: c2 && f, isUngated: u2, shouldShowPaywall: m, isExtension: g, id: "chip-scroll-container", style: f ? void 0 : { pointerEvents: "none" }, children: (0, r.jsx)(d.p6, { children: (0, r.jsxs)(d.nn, { ref: x, children: [n2 && n2, (0, r.jsx)(p, { filesList: o2, onRemove: l2 })] }) }) });
  });
  u.displayName = "S3FileScroller";
  let p = (0, a.memo)((e2) => {
    let { filesList: t2, onRemove: n2 } = e2, u2 = (0, a.useRef)({}), p2 = (e3) => {
      var t3;
      null == (t3 = u2.current[e3]) || t3.scrollIntoView({ behavior: "smooth", inline: "center" });
    };
    return (0, r.jsx)(r.Fragment, { children: t2.map((e3, t3) => {
      let a2 = !e3.error && 100 !== e3.progress.percentage, h = a2 || !!e3.meta.processing;
      return (0, r.jsx)(s.h, { tipInfo: null == e3 ? void 0 : e3.name, children: (0, r.jsxs)(d.vu, { ref: (e4) => u2.current[t3] = e4, onClick: () => p2(t3), variant: e3.error ? "error" : a2 ? "loading" : "default", children: [(0, r.jsxs)(d.L5, { variant: "doc", children: [!a2 && (0, r.jsx)(c.M, { type: e3.type }), h && (0, r.jsx)("div", { style: { position: "absolute", inset: 0, zIndex: 1 }, children: (0, r.jsx)(l.y, { color: a2 ? i.w4.colors.blue9 : i.w4.colors.yellow10, size: 20 }) })] }), (0, r.jsx)("span", { children: null == e3 ? void 0 : e3.name }), (0, r.jsx)(d.nj, { size: "tiny", tabIndex: -1, onClick: (t4) => {
        t4.stopPropagation(), n2(e3.id);
      }, children: (0, r.jsx)(o.I, { name: "x", variant: "regular" }) })] }) }, t3);
    }) });
  });
  p.displayName = "S3FileListView";
}, 87226: (e, t, n) => {
  "use strict";
  let r;
  n.d(t, { j: () => eS });
  var a = n(53239), i = n(19836), o = n(2650);
  let l = [], s = null;
  function c(e2) {
    var t2;
    return e2 && l.includes(e2) ? e2 : null != (t2 = l[l.length - 1]) ? t2 : null;
  }
  function d(e2) {
    var t2;
    return null != (t2 = c(e2)) ? t2 : s;
  }
  function u(e2) {
    i.W.setState({ parkedText: e2 });
  }
  var p = n(89825), h = n(57261), m = n(39382), g = n(70316);
  let x = ["UNSUPPORTED_FORMAT", "AUDIO_TOO_LARGE", "TRANSCRIPTION_FAILED"];
  var f = n(29645);
  function b(e2, t2, n2) {
    let r2 = Error(e2);
    return r2.code = t2, void 0 !== n2 && (r2.status = n2), r2;
  }
  async function v(e2) {
    var t2, n2;
    let { audioBlob: r2, userId: a2, sessionId: i2, uiSurface: l2, signal: s2 } = e2;
    if (r2.size > o.W4) throw b("Recording is too large", "AUDIO_TOO_LARGE");
    let c2 = await (0, h.c)().getItem("one-login-auth-token"), d2 = "".concat("https://edit-api.paperpal.com/ai-chat", "/agents/").concat(f.s, "/transcriptions"), u2 = new FormData(), p2 = (0, o.ti)(r2.type);
    p2 ? u2.append("file", r2, "voice-message.".concat(p2)) : u2.append("file", r2), i2 && u2.append("session_id", i2), a2 && u2.append("user_id", a2), u2.append("ui_surface", null != l2 ? l2 : f.N);
    let v2 = new AbortController(), w2 = setTimeout(() => v2.abort(), o.nA), y2 = new AbortController(), k2 = () => y2.abort();
    null == s2 || s2.addEventListener("abort", k2), v2.signal.addEventListener("abort", k2);
    try {
      let e3, r3;
      try {
        e3 = await fetch(d2, { method: "POST", headers: { Authorization: "Bearer ".concat(c2), Accept: "application/json", "X-Product": "paperpal-edit-for-web", "X-Host": (0, m.y)(), "X-Device": null != (n2 = null != (t2 = (0, g.uo)().type) ? t2 : (0, g.uo)().model) ? n2 : "unknown", referer: window.location.origin }, credentials: "omit", body: u2, signal: y2.signal }), r3 = await e3.text();
      } catch (e4) {
        if (null == s2 ? void 0 : s2.aborted) throw b("Transcription was cancelled", "CANCELLED");
        if (v2.signal.aborted) throw b("Transcription timed out", "TIMEOUT");
        throw b(e4 instanceof Error ? e4.message : "Network request failed", "NETWORK_ERROR");
      }
      let a3 = (function(e4) {
        try {
          return JSON.parse(e4);
        } catch (e5) {
          return null;
        }
      })(r3);
      if (!e3.ok) throw b("HTTP ".concat(e3.status, ": ").concat(r3.slice(0, 500)), (function(e4, t3) {
        var n3;
        if (401 === e4 || 403 === e4) return "AUTH_ERROR";
        let r4 = "object" == typeof t3 && null !== t3 && "error" in t3 ? null == (n3 = t3.error) ? void 0 : n3.code : void 0;
        if ("string" == typeof r4 && x.includes(r4)) return r4;
        if (void 0 !== r4) return "UNKNOWN";
        switch (e4) {
          case 413:
            return "AUDIO_TOO_LARGE";
          case 422:
            return "UNSUPPORTED_FORMAT";
          case 502:
          case 504:
            return "TRANSCRIPTION_FAILED";
          default:
            return "UNKNOWN";
        }
      })(e3.status, a3), e3.status);
      let i3 = "object" == typeof a3 && null !== a3 && "text" in a3 ? a3.text : void 0;
      if ("string" != typeof i3) throw b("Transcription response was not in the expected shape", "UNKNOWN", e3.status);
      return { text: i3.trim() };
    } finally {
      clearTimeout(w2), null == s2 || s2.removeEventListener("abort", k2);
    }
  }
  var w = n(75385), y = n(87648);
  let k = "[AiChat][Dictation]";
  function j(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = arguments.length > 2 ? arguments[2] : void 0;
    console.error("".concat(k, " ").concat(e2), (0, y.s)(t2, n2));
  }
  function C(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = arguments.length > 2 ? arguments[2] : void 0;
    console.warn("".concat(k, " ").concat(e2), (0, y.s)(t2, n2));
  }
  function I(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    console.info("".concat(k, " ").concat(e2), (0, y.s)(t2));
  }
  function S(e2) {
    let { permissionsPolicy: t2, featurePolicy: n2 } = document, r2 = null != t2 ? t2 : n2;
    return { permission: e2, secureContext: window.isSecureContext, inFrame: window.self !== window.top, policyAllowsMic: null == r2 ? void 0 : r2.allowsFeature("microphone") };
  }
  var D = n(80382);
  let T = { kind: "unsupported", title: "Voice input is not available", description: "Your browser does not support recording audio.", isBlocking: true }, _ = { kind: "unsupported", title: "Voice input is not available", description: "Your browser could not start an audio recording.", isBlocking: true }, A = { kind: "too-short", title: "That was too short", description: "Press the mic and speak for a moment longer.", isBlocking: false }, E = { kind: "interrupted", title: "Recording stopped unexpectedly", description: "Please try again.", isBlocking: false }, P = { kind: "interrupted", title: "Recording stopped", description: "Your microphone stopped, so we used what you said up to then.", isBlocking: false }, R = { kind: "max-duration", title: "Recording stopped at the ".concat(o.CF / 6e4, "-minute limit"), description: "Press the mic again to add more.", isBlocking: false }, N = { kind: "empty-transcript", title: "Didn\u2019t catch that, try again", isBlocking: false }, M = { kind: "empty-transcript", title: "No mic sound", description: "Check your microphone and try again.", isBlocking: false }, L = { peakLevel: null, heardSound: null, meteredMs: 0 }, F = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
  async function z(e2) {
    let t2 = await navigator.mediaDevices.getUserMedia({ audio: F }), n2 = t2.getTracks(), [r2] = n2, a2 = "function" == typeof (null == r2 ? void 0 : r2.getSettings) ? r2.getSettings() : {}, i2 = !!(null == r2 ? void 0 : r2.muted), o2 = () => {
      i2 = true, e2.onMuteChange();
    };
    return n2.forEach((t3) => {
      t3.addEventListener("ended", e2.onEnded), t3.addEventListener("mute", o2), t3.addEventListener("unmute", e2.onMuteChange);
    }), { stream: t2, get muted() {
      return !!(null == r2 ? void 0 : r2.muted);
    }, facts: () => ({ wasMuted: i2, sampleRate: a2.sampleRate, channelCount: a2.channelCount, trackState: null == r2 ? void 0 : r2.readyState }), release: () => {
      n2.forEach((t3) => {
        t3.removeEventListener("ended", e2.onEnded), t3.removeEventListener("mute", o2), t3.removeEventListener("unmute", e2.onMuteChange), t3.stop();
      });
    } };
  }
  let O = null, W = false;
  function B() {
    O && (clearTimeout(O), O = null);
  }
  function U(e2) {
    e2.isBlocking || (O = setTimeout(() => {
      O = null, i.W.setState({ notice: null });
    }, o.JH));
  }
  function H() {
    B(), W = false, i.W.setState({ notice: null });
  }
  let q = { current: null }, G = null, V = null, K = null, Y = null, J = null, X = false, $ = "", Q = "", Z = null, ee = "", et = null, en = null, er = 0, ea = null, ei = false, eo = 0, el = () => i.W.getState().status, es = () => "undefined" == typeof location ? "" : location.pathname;
  function ec() {
    return { recordingId: Q, sessionId: Z, visibility: "undefined" == typeof document ? void 0 : document.visibilityState, online: "undefined" == typeof navigator ? void 0 : navigator.onLine, composers: l.length };
  }
  function ed() {
    var e2, t2;
    return { ...null != (e2 = null == V ? void 0 : V.facts()) ? e2 : L, ...null != (t2 = null == G ? void 0 : G.facts()) ? t2 : { wasMuted: false }, noMicSoundShown: X };
  }
  function eu(e2) {
    var t2, n2;
    B(), i.W.setState({ notice: e2 }), (W = 0 === i.W.getState().consumerCount) || U(e2), null == (n2 = c(et)) || null == (t2 = n2.onError) || t2.call(n2, e2);
  }
  function ep() {
    let { status: e2, startedAt: t2, noMicSound: n2 } = i.W.getState(), r2 = !!(null == G ? void 0 : G.muted), a2 = !!(null == V ? void 0 : V.heardNothingFor(o.fm, t2)), l2 = "recording" === e2 && (r2 || a2);
    l2 !== n2 && (i.W.setState({ noMicSound: l2 }), l2 && !X && (X = true, I("Dictation: showed no mic sound", { ...ec(), ...ed(), muted: r2, durationMs: Date.now() - t2 })));
  }
  function eh() {
    "recording" === el() && es() !== $ && ey("left-page");
  }
  function em() {
    if (l.length > 0 || "recording" !== el()) return void eg();
    J || (J = setTimeout(() => {
      J = null, ev("away-limit");
    }, o.It));
  }
  function eg() {
    J && (clearTimeout(J), J = null);
  }
  function ex() {
    Y && (clearTimeout(Y), Y = null), eg(), q.current = null, null == V || V.close(), V = null, null == K || K.discard(), K = null, null == G || G.release(), G = null, i.W.getState().noMicSound && i.W.setState({ noMicSound: false });
  }
  function ef() {
    var e2;
    ex(), en = null, Z = null, et = null, s = null != (e2 = l[l.length - 1]) ? e2 : null, ei = false, er = 0, eo += 1, i.W.setState({ status: "idle", startedAt: 0, failure: null });
  }
  async function eb(e2) {
    var t2, n2;
    let a2, { userId: s2, uiSurface: c2, consumer: d2, getPermissionState: u2, setPermissionState: p2 } = e2;
    if ("idle" !== el()) return;
    if (Q = "".concat(Date.now().toString(36), "-").concat(Math.random().toString(36).slice(2, 8)), Z = w.Lo.getState().activeSessionId, !(0, o.r)()) {
      j("Dictation: recording isn't supported", { ...ec(), ...S(u2()), hasMediaRecorder: "undefined" != typeof MediaRecorder, hasGetUserMedia: "undefined" != typeof navigator && "function" == typeof (null == (t2 = navigator.mediaDevices) ? void 0 : t2.getUserMedia) }), eu(T);
      return;
    }
    H(), i.W.setState({ status: "requesting" });
    let h2 = "granted" === u2();
    try {
      a2 = await z({ onEnded: () => ew({ source: "track-ended" }), onMuteChange: ep });
    } catch (e3) {
      (function(e4, t3) {
        var n3;
        let { hadPriorGrant: r2, getPermissionState: a3, setPermissionState: i2 } = t3, o2 = S(a3()), l2 = (function(e5, t4) {
          let { hadPriorGrant: n4, userAgent: r3 } = t4;
          switch ("object" == typeof e5 && null !== e5 && "name" in e5 ? String(e5.name) : "") {
            case "NotAllowedError":
            case "PermissionDeniedError":
            case "SecurityError":
              return n4 ? { kind: "permission-os", title: "Microphone access denied", description: (function(e6) {
                switch (/Mac OS X|Macintosh/i.test(e6) ? "mac" : /Windows/i.test(e6) ? "windows" : "other") {
                  case "mac":
                    return "Enable it in System Settings \u2192 Privacy & Security \u2192 Microphone, then reload this page.";
                  case "windows":
                    return "Enable it in Settings \u2192 Privacy & security \u2192 Microphone, then reload this page.";
                  default:
                    return "Enable microphone access for your browser in your system settings, then reload this page.";
                }
              })(r3), isBlocking: true } : { kind: "permission-browser", title: "Microphone access blocked", description: "Allow microphone access for this site from the icon in your browser\u2019s address bar, then try again.", isBlocking: true };
            case "NotFoundError":
            case "DevicesNotFoundError":
            case "OverconstrainedError":
              return { kind: "no-device", title: "No microphone found", description: "Connect a microphone and try again.", isBlocking: true };
            case "NotReadableError":
            case "TrackStartError":
            case "AbortError":
              return { kind: "device-busy", title: "Microphone unavailable", description: "Another app may be using it. Close the other app and try again.", isBlocking: false };
            default:
              return { kind: "unknown", title: "Could not start recording", description: "Something went wrong. Please try again.", isBlocking: false };
          }
        })(e4, { hadPriorGrant: r2, userAgent: "undefined" == typeof navigator ? "" : null != (n3 = navigator.userAgent) ? n3 : "" });
        "unknown" === a3() && ("permission-browser" === l2.kind || "permission-os" === l2.kind) && i2("denied"), ("permission-browser" === l2.kind || "permission-os" === l2.kind || "no-device" === l2.kind ? C : j)("Dictation: couldn't open the microphone", { ...ec(), ...o2, kind: l2.kind, hadPriorGrant: r2 }, e4), eu(l2);
      })(e3, { hadPriorGrant: h2, getPermissionState: u2, setPermissionState: p2 }), i.W.setState({ status: "idle" });
      return;
    }
    if ("requesting" !== el() || !l.includes(d2)) {
      a2.release(), "requesting" === el() && i.W.setState({ status: "idle" });
      return;
    }
    p2("granted"), G = a2, ei = false, et = d2, ee = s2, r = c2, X = false, $ = es(), q.current = null != (n2 = null == (V = (function(e3, t3) {
      let { onSample: n3, onFailed: r2 } = t3, a3 = null;
      try {
        var i2;
        let t4 = null != (i2 = window.AudioContext) ? i2 : window.webkitAudioContext;
        if (!t4) return null;
        let r3 = (a3 = new t4()).createAnalyser();
        return r3.fftSize = 1024, r3.smoothingTimeConstant = 0.6, a3.createMediaStreamSource(e3).connect(r3), (function(e4, t5, n4) {
          "suspended" === e4.state && e4.resume().catch(() => void 0);
          let r4 = (0, o.kC)(), a4 = null, i3 = null, l2 = setInterval(() => {
            "running" === e4.state && (null === i3 && (i3 = Date.now()), a4 = Math.max(null != a4 ? a4 : 0, r4(t5)), n4());
          }, 250);
          return { analyser: t5, heardNothingFor: (e5, t6) => null !== a4 && null !== i3 && a4 < o.Vo && Date.now() - Math.max(t6, i3) >= e5, facts: () => {
            let t6 = null === i3 ? 0 : Date.now() - i3, n5 = null;
            return null !== a4 && a4 >= o.Vo ? n5 = true : null !== a4 && t6 >= 1e3 && (n5 = false), { peakLevel: null === a4 ? null : Number(a4.toFixed(3)), heardSound: n5, meteredMs: t6, audioContextState: e4.state };
          }, close: () => {
            clearInterval(l2), "closed" !== e4.state && e4.close().catch(() => void 0);
          } };
        })(a3, r3, n3);
      } catch (e4) {
        return r2(e4, null == a3 ? void 0 : a3.state), null == a3 || a3.close().catch(() => void 0), null;
      }
    })(a2.stream, { onSample: ep, onFailed: (e3, t3) => C("Dictation: no level meter", { ...ec(), audioContextState: t3 }, e3) })) ? void 0 : V.analyser) ? n2 : null;
    let m2 = (function(e3, t3) {
      let n3, r2 = (0, o.Pi)();
      try {
        n3 = new MediaRecorder(e3, { ...r2 ? { mimeType: r2 } : {}, audioBitsPerSecond: o.H4 });
      } catch (a4) {
        t3.onFormatFallback(r2, a4);
        try {
          n3 = new MediaRecorder(e3);
        } catch (e4) {
          return { recorder: null, failure: { stage: "create", mimeType: r2, error: e4 } };
        }
      }
      let a3 = (function(e4, t4) {
        let n4 = [], r3 = false, a4 = false, i2 = false, o2 = null, l2 = () => {
          let t5 = n4;
          n4 = [];
          let r4 = t5[0];
          return r4 ? new Blob(t5, { type: e4.mimeType || r4.type }) : null;
        };
        return e4.addEventListener("dataavailable", (e5) => {
          !i2 && e5.data && e5.data.size > 0 && n4.push(e5.data);
        }), e4.addEventListener("stop", () => {
          r3 = true, o2 ? o2() : a4 || t4.onInterrupted("recorder-stopped");
        }), e4.addEventListener("error", (e5) => {
          i2 || t4.onInterrupted("recorder-error", e5.error);
        }), { stop: () => (a4 = true, r3) ? Promise.resolve(l2()) : new Promise((r4) => {
          let a5 = setTimeout(() => {
            t4.onStopTimeout({ state: e4.state, chunks: n4.length, mimeType: e4.mimeType }), i3();
          }, 2e3);
          function i3() {
            o2 === i3 && (o2 = null, clearTimeout(a5), r4(l2()));
          }
          if (o2 = i3, "inactive" !== e4.state) try {
            e4.stop();
          } catch (e5) {
            i3();
          }
        }), discard: () => {
          if (a4 = true, i2 = true, n4 = [], "inactive" !== e4.state) try {
            e4.stop();
          } catch (e5) {
          }
        } };
      })(n3, t3);
      try {
        n3.start(o.Kp);
      } catch (e4) {
        return a3.discard(), { recorder: null, failure: { stage: "start", mimeType: n3.mimeType || r2, error: e4 } };
      }
      return { recorder: a3 };
    })(a2.stream, { onInterrupted: (e3, t3) => ew({ source: e3, error: t3 }), onFormatFallback: (e3, t3) => C("Dictation: recording format fell back", { ...ec(), mimeType: e3 }, t3), onStopTimeout: (e3) => C("Dictation: the recorder didn't report stopping", { ...ec(), durationMs: Date.now() - i.W.getState().startedAt, ...e3 }) });
    if (!m2.recorder) {
      let { stage: e3, mimeType: t3, error: n3 } = m2.failure;
      j("Dictation: the recorder couldn't start", { ...ec(), stage: e3, mimeType: t3 }, n3), eu(_), ef();
      return;
    }
    K = m2.recorder, i.W.setState({ status: "recording", startedAt: Date.now(), failure: null }), ep(), Y = setTimeout(() => {
      ev("max-duration");
    }, o.CF);
  }
  function ev() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "user";
    return ey(e2);
  }
  function ew(e2) {
    ey("interrupted", e2);
  }
  async function ey(e2, t2) {
    var n2, r2, a2;
    if ("recording" !== el() || ei) return;
    ei = true;
    let l2 = eo, s2 = Date.now() - i.W.getState().startedAt, c2 = K ? await K.stop() : null;
    if (eo !== l2) return;
    let u2 = ed();
    ex(), null == (r2 = d(et)) || null == (n2 = r2.onFinish) || n2.call(r2, { reason: e2, durationMs: s2 });
    let p2 = !!c2 && s2 >= o.sH;
    if ("interrupted" === e2 && (p2 ? C : j)("Dictation: the recording was interrupted", { ...ec(), ...u2, source: null == t2 ? void 0 : t2.source, kept: p2, durationMs: s2, sizeBytes: null != (a2 = null == c2 ? void 0 : c2.size) ? a2 : 0, mimeType: null == c2 ? void 0 : c2.type }, null == t2 ? void 0 : t2.error), !c2 || !p2) {
      eu("interrupted" === e2 ? E : A), ef();
      return;
    }
    "interrupted" === e2 ? eu(P) : "max-duration" === e2 && eu(R), en = { blob: c2, durationMs: s2, sessionId: Z, endedBy: e2, audio: u2 }, await ek();
  }
  async function ek() {
    let e2, t2 = en;
    if (!t2) return;
    let n2 = eo;
    er += 1;
    let a2 = { endedBy: t2.endedBy, durationMs: t2.durationMs, sizeBytes: t2.blob.size, mimeType: t2.blob.type, attempt: er, ...t2.audio };
    i.W.setState({ status: "transcribing", failure: null });
    let o2 = new AbortController();
    ea = o2;
    let l2 = Date.now();
    try {
      ({ text: e2 } = await v({ audioBlob: t2.blob, userId: ee, sessionId: t2.sessionId, uiSurface: r, signal: o2.signal }));
    } catch (c2) {
      var s2, p2;
      if (eo !== n2) return;
      let { code: e3 = "UNKNOWN", status: t3 } = null != c2 ? c2 : {};
      if ("CANCELLED" === e3) return;
      let r2 = "TRANSCRIPTION_FAILED" === e3 || "NETWORK_ERROR" === e3 || "TIMEOUT" === e3 || "UNKNOWN" === e3;
      j("Dictation: conversion failed", { ...ec(), ...a2, code: e3, status: t3, retryable: r2, latencyMs: Date.now() - l2 }, c2), null == (p2 = d(et)) || null == (s2 = p2.onTranscriptionFailed) || s2.call(p2, { code: e3 });
      let o3 = (function(e4) {
        switch (e4) {
          case "UNSUPPORTED_FORMAT":
            return { kind: "transcription-failed", title: "Couldn\u2019t read that recording", description: "Please record your message again.", isBlocking: false };
          case "AUDIO_TOO_LARGE":
            return { kind: "transcription-failed", title: "Recording is too large", description: "Please record your message again.", isBlocking: false };
          case "AUTH_ERROR":
            return { kind: "transcription-failed", title: D.vu, isBlocking: false };
          case "NETWORK_ERROR":
            return { kind: "transcription-failed", title: "Connection problem", isBlocking: false };
          case "TIMEOUT":
            return { kind: "transcription-failed", title: "That took too long", isBlocking: false };
          default:
            return { kind: "transcription-failed", title: "Couldn\u2019t convert that to text", isBlocking: false };
        }
      })(e3);
      if (r2) return void i.W.setState({ status: "failed", failure: o3 });
      eu(o3), ef();
      return;
    } finally {
      ea === o2 && (ea = null);
    }
    if (eo !== n2) return;
    let h2 = { ...ec(), ...a2, latencyMs: Date.now() - l2 }, m2 = c(et);
    if (ef(), !e2) {
      C("Dictation: no speech heard", h2), eu((function(e3) {
        let { heardSound: t3, wasMuted: n3 } = e3;
        return true === t3 ? N : false === t3 || n3 ? M : N;
      })(t2.audio));
      return;
    }
    I("Dictation: converted", { ...h2, characters: e2.length }), m2 ? m2.onTranscript(e2) : u(e2);
  }
  function ej() {
    var e2, t2;
    "failed" === el() && en && (null == (t2 = d(et)) || null == (e2 = t2.onRetry) || e2.call(t2), ek());
  }
  function eC() {
    var e2, t2, n2;
    let { startedAt: r2 } = i.W.getState(), a2 = null != (n2 = null == en ? void 0 : en.durationMs) ? n2 : r2 ? Date.now() - r2 : 0;
    ei = true, null == ea || ea.abort(), ea = null, null == (t2 = d(et)) || null == (e2 = t2.onCancelled) || e2.call(t2, { durationMs: a2 }), ef();
  }
  let eI = null;
  function eS(e2) {
    let { editor: t2, userId: n2, uiSurface: r2, enabled: c2 = true, onError: d2 } = e2, h2 = (0, i.W)((e3) => null !== e3.parkedText), [m2, g2] = (0, a.useState)(() => null != eI && eI);
    (0, a.useEffect)(() => {
      g2(eI = (0, o.r)());
    }, []);
    let x2 = c2 && !!n2 && m2, f2 = (0, a.useRef)(t2);
    f2.current = t2;
    let b2 = (0, a.useRef)(false), v2 = (0, a.useCallback)((e3) => {
      let t3 = f2.current;
      if (!t3 || t3.isDestroyed) return void u(e3);
      let { $from: n3, $to: r3 } = t3.state.selection, a2 = e3;
      if (n3.parent.isTextblock) {
        let e4 = n3.parent.textBetween(0, n3.parentOffset).slice(-1), t4 = r3.parent.textBetween(r3.parentOffset, r3.parent.content.size).charAt(0);
        e4 && !/\s/.test(e4) && (a2 = " ".concat(a2)), t4 && !/[\s.,;:!?)]/.test(t4) && (a2 = "".concat(a2, " "));
      }
      t3.view.pasteText(a2), t3.commands.focus(), b2.current = true;
    }, []), w2 = (0, a.useCallback)(() => {
      let e3 = b2.current;
      return b2.current = false, e3;
    }, []), y2 = (0, a.useRef)(d2);
    y2.current = d2;
    let k2 = (function(e3) {
      let { userId: t3, uiSurface: n3, enabled: r3, ...o2 } = e3, c3 = (0, i.W)((e4) => e4.status), d3 = (0, i.W)((e4) => e4.startedAt), u2 = (0, i.W)((e4) => e4.failure), p2 = (0, i.W)((e4) => e4.notice), h3 = (0, i.W)((e4) => e4.noMicSound), { permissionState: m3, getStateNow: g3, setPermissionState: x3 } = (function(e4) {
        let [t4, n4] = (0, a.useState)("unknown"), r4 = (0, a.useRef)("unknown"), i2 = (0, a.useCallback)((e5) => {
          r4.current = e5, n4(e5);
        }, []);
        return (0, a.useEffect)(() => {
          if (!e4 || "undefined" == typeof navigator) return;
          let t5 = navigator.permissions;
          if (!(null == t5 ? void 0 : t5.query)) return;
          let n5 = false, r5 = null, a2 = () => {
            !n5 && r5 && i2(r5.state);
          };
          return t5.query({ name: "microphone" }).then((e5) => {
            n5 || (r5 = e5, i2(e5.state), e5.addEventListener("change", a2));
          }).catch(() => {
          }), () => {
            n5 = true, null == r5 || r5.removeEventListener("change", a2);
          };
        }, [e4, i2]), { permissionState: t4, getStateNow: (0, a.useCallback)(() => r4.current, []), setPermissionState: i2 };
      })(r3), f3 = (0, a.useRef)({ userId: t3, uiSurface: n3, ...o2 });
      f3.current = { userId: t3, uiSurface: n3, ...o2 };
      let b3 = (0, a.useMemo)(() => ({ onTranscript: (e4) => f3.current.onTranscript(e4), onError: (e4) => {
        var t4, n4;
        return null == (t4 = (n4 = f3.current).onError) ? void 0 : t4.call(n4, e4);
      }, onTranscriptionFailed: (e4) => {
        var t4, n4;
        return null == (t4 = (n4 = f3.current).onTranscriptionFailed) ? void 0 : t4.call(n4, e4);
      }, onFinish: (e4) => {
        var t4, n4;
        return null == (t4 = (n4 = f3.current).onFinish) ? void 0 : t4.call(n4, e4);
      }, onCancelled: (e4) => {
        var t4, n4;
        return null == (t4 = (n4 = f3.current).onCancelled) ? void 0 : t4.call(n4, e4);
      }, onRetry: () => {
        var e4, t4;
        return null == (e4 = (t4 = f3.current).onRetry) ? void 0 : e4.call(t4);
      } }), []);
      (0, a.useEffect)(() => {
        if (r3) {
          var e4;
          let t4 = (l.push(b3), s = b3, i.W.setState({ consumerCount: l.length }), () => {
            let e5 = l.indexOf(b3);
            -1 !== e5 && l.splice(e5, 1), i.W.setState({ consumerCount: l.length });
          });
          eh(), em();
          let n4 = (function() {
            let { notice: e5 } = i.W.getState();
            return W && e5 ? (W = false, U(e5), e5) : null;
          })();
          return n4 && (null == (e4 = b3.onError) || e4.call(b3, n4)), () => {
            t4(), eh(), em();
          };
        }
      }, [r3, b3]);
      let v3 = (0, a.useRef)(r3);
      return (0, a.useEffect)(() => {
        v3.current && !r3 && (et === b3 ? ey("user") : Promise.resolve()), v3.current = r3;
      }, [r3, b3]), { status: c3, startedAt: d3, failure: u2, notice: p2, noMicSound: h3, permissionState: m3, analyserRef: q, start: (0, a.useCallback)(async () => {
        r3 && await eb({ userId: f3.current.userId, uiSurface: f3.current.uiSurface, consumer: b3, getPermissionState: g3, setPermissionState: x3 });
      }, [r3, b3, g3, x3]), finish: ev, retry: ej, cancel: eC, dismissNotice: H, isActive: "recording" === c3 || "transcribing" === c3 || "failed" === c3 };
    })({ userId: null != n2 ? n2 : "", uiSurface: r2, onTranscript: v2, onError: (0, a.useCallback)((e3) => {
      var t3;
      null == (t3 = y2.current) || t3.call(y2, e3);
    }, []), ...(function() {
      let { trackVoiceInput: e3 } = (0, p.hK)();
      return (0, a.useMemo)(() => ({ onFinish: (t3) => {
        let { reason: n3, durationMs: r3 } = t3;
        "user" !== n3 && e3({ outcome: n3, durationMs: r3 });
      }, onCancelled: (t3) => {
        let { durationMs: n3 } = t3;
        return e3({ outcome: "cancelled", durationMs: n3 });
      }, onTranscriptionFailed: (t3) => {
        let { code: n3 } = t3;
        return e3({ outcome: "failed", errorCode: n3 });
      }, onRetry: () => e3({ outcome: "retried" }) }), [e3]);
    })(), enabled: x2 });
    (0, a.useEffect)(() => {
      if (!x2 || !h2 || !t2) return;
      let e3 = (function() {
        let { parkedText: e4 } = i.W.getState();
        return null !== e4 && i.W.setState({ parkedText: null }), e4;
      })();
      null !== e3 && v2(e3);
    }, [x2, h2, t2, v2]);
    let j2 = x2 && k2.isActive, C2 = x2 ? k2.status : "idle", I2 = x2 ? k2.failure : null, S2 = x2 ? k2.notice : null, D2 = x2 && k2.noMicSound, { startedAt: T2, analyserRef: _2, permissionState: A2, start: E2, finish: P2, cancel: R2, retry: N2, dismissNotice: M2 } = k2, L2 = (0, a.useCallback)(() => {
      E2();
    }, [E2]), F2 = (0, a.useCallback)(() => {
      P2("user");
    }, [P2]);
    return (0, a.useMemo)(() => ({ isEnabled: x2, isActive: j2, status: C2, startedAt: T2, analyserRef: _2, noMicSound: D2, permissionState: A2, failure: I2, placeholderText: "recording" === C2 ? "Listening\u2026 click \u2713 when you\u2019re done" : "transcribing" === C2 ? "Converting to text\u2026" : null, start: L2, cancel: R2, done: F2, retry: N2, notice: S2, dismissNotice: M2, takeSpoken: w2 }), [x2, j2, C2, T2, _2, D2, A2, I2, L2, R2, F2, N2, S2, M2, w2]);
  }
}, 87648: (e, t, n) => {
  "use strict";
  n.d(t, { s: () => a });
  var r = n(80649);
  function a(e2, t2) {
    return JSON.stringify(void 0 === t2 ? e2 : { ...e2, error: (function(e3) {
      if (e3 instanceof Error) {
        var t3;
        return { name: e3.name, message: e3.message.slice(0, 500), ...(0, r.d)(e3) && { status: null == (t3 = e3.response) ? void 0 : t3.status } };
      }
      if (e3 && "object" == typeof e3) {
        let { code: t4, name: n2, message: r2 } = e3;
        return { code: t4, name: n2, message: r2 };
      }
      return { message: String(e3) };
    })(t2) });
  }
}, 88260: (e, t, n) => {
  "use strict";
  n.d(t, { CC: () => g, Jo: () => u, Me: () => d, V2: () => m, XM: () => o, cC: () => l, gw: () => h, he: () => a, iO: () => p, km: () => s, nA: () => c, vP: () => i });
  var r = n(11445), a = (function(e2) {
    return e2.INSUFFICIENT_CREDITS = "INSUFFICIENT_CREDITS", e2;
  })({});
  let i = "request_source", o = r.z.enum(["landing_page", "dashboard"]), l = o.catch(o.enum.landing_page), s = r.z.object({ question_session_id: r.z.number(), questions: r.z.array(r.z.object({ question_id: r.z.string(), question_text: r.z.string(), question_type: r.z.string().nullish(), options: r.z.array(r.z.object({ id: r.z.string(), value: r.z.string(), label: r.z.string(), is_default: r.z.boolean().nullish(), has_free_text: r.z.boolean().nullish() })), help_text: r.z.string().nullish() })) }), c = r.z.object({ question_session_id: r.z.number(), questions: r.z.array(r.z.object({ question_id: r.z.string(), question_text: r.z.string(), options: r.z.array(r.z.object({ id: r.z.string(), value: r.z.string(), label: r.z.string(), is_default: r.z.boolean().nullish(), has_free_text: r.z.boolean().nullish(), selected: r.z.boolean() })), help_text: r.z.string().nullish(), free_text: r.z.string().nullish() })) }), d = r.z.object({ document_id: r.z.string(), user_uploaded_file_name: r.z.string() }), u = r.z.object({ name: r.z.string(), s3_key: r.z.string(), image_id: r.z.string() }), p = r.z.object({ message: r.z.string(), visual_type: r.z.enum(["graphical_abstract", "infographic", "poster"]), aspect_ratio: r.z.enum(["1:1", "4:3", "3:4", "3:2", "2:3", "16:9", "9:16", "5:2", "2:1", "13:7", "11:10"]), illustration_style: r.z.enum(["flat", "isometric", "photorealistic"]), model: r.z.enum(["gpt-image-2", "gpt-image-1.5"]), documents: r.z.array(d).optional(), images: r.z.array(u).optional(), illustrations: r.z.array(r.z.object({ image_name: r.z.string(), file_name: r.z.string(), category: r.z.string(), thumb_suffix_ext: r.z.string() })).optional() }), h = r.z.object({ workflow_stage: r.z.union([r.z.literal("image_generation"), r.z.literal("image_editing")]).nullish(), file_id: r.z.number(), s3_key: r.z.string(), width: r.z.number().nullish(), height: r.z.number().nullish(), aspect_ratio: r.z.string().nullish(), parent_image_id: r.z.number().nullish(), v: r.z.string().nullish().catch(void 0), image_type: r.z.union([r.z.literal("paid"), r.z.literal("free"), r.z.null()]).nullish().catch(null), feedback: r.z.union([r.z.literal(1), r.z.literal(-1), r.z.null()]).nullish(), question_session: c.nullish(), document: d.nullish(), user_reference: r.z.array(u).nullish(), references: r.z.array(r.z.object({ s3_key: r.z.string(), name: r.z.string() })).nullish() }), m = r.z.object({ error: r.z.string() }), g = r.z.object({ upgrade_id: r.z.number(), user_id: r.z.number(), new_tier: r.z.string(), status: r.z.string(), total_images: r.z.number(), images_upgraded: r.z.number(), images_failed: r.z.number(), images_skipped: r.z.number(), error_message: r.z.string().nullable(), started_at: r.z.string(), finished_at: r.z.string().nullable() });
}, 88528: (e, t, n) => {
  "use strict";
  n.d(t, { c: () => r });
  let r = (e2) => "KOR" === e2 || "IND" === e2;
}, 89301: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => o, L: () => l });
  var r = n(72619), a = n(92654);
  let i = ["CHAT_PDF_PAGE_LIMIT_EXCEEDED", "CHAT_PDF_PAGE_LIMIT_EXCEEDED_500", "PASSWORD_PROTECTED_DOCUMENT"];
  function o(e2, t2, n2) {
    let i2 = a.y.safeParse(e2);
    return i2.success ? { errorCode: i2.data.json.errorCode, errorReason: (function(e3, t3, n3) {
      switch (e3) {
        case "ASK_DYSON_PROCESSING_ERROR":
          return "Failed to process your request.";
        case "TRANSLATION_INVALID_TARGET_LANGUAGE":
          return r.vC;
        case "TRANSLATION_WORD_COUNT_EXCEEDED":
          return r.vY;
        case "WORD_COUNT_ERROR":
          var a2;
          if ((null == n3 ? void 0 : n3.feature) === "TRIM" || (null == n3 ? void 0 : n3.feature) === "WRITE") return "Some fields do not have the required word count" === t3 ? (null == n3 ? void 0 : n3.maximumWordCount) === "null" ? "Make sure the preceding sentence contains at least 10 words of text." : "Please ensure your text is between ".concat(null == n3 ? void 0 : n3.minimumWordCount, " - ").concat(null == n3 ? void 0 : n3.maximumWordCount, " words.") : "The text entered should have at least 10 words." === t3 ? "Make sure the preceding sentence contains at least 10 words of text." : "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
          switch (e3) {
            case "PAPERPAL_GEN_ERROR":
              return "We have just encountered a hiccup in processing your text. This might be due to the high interest we\u2019re seeing on Write or perhaps a technical error. We apologize for the inconvenience. Please try again in a while.";
            case "PAYMENT_REQUIRED":
              return "Please upgrade to continue writing with Paperpal";
            case "HTTP_INTERNAL_SERVER_ERROR":
              return "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
            case "USER_TOKEN_INVALID":
              return "Something went wrong. Please refresh the page to continue.";
            case "LLM_BAD_REQUEST":
              return (null == n3 ? void 0 : n3.reason) === "Empty file passed" ? "The attached file appears to be empty. Please try with another file." : (null == n3 ? void 0 : n3.reason) || "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
            case "LANGUAGE_DETECTOR_PROCESSING_ERROR":
              return null != (a2 = null == n3 ? void 0 : n3.errorReason) ? a2 : "Something went wrong while detecting the language. Please try again.";
            default:
              return (null == n3 ? void 0 : n3.errorReason) || "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
          }
        default:
          return t3;
      }
    })(i2.data.json.errorCode, i2.data.json.errorReason, i2.data.json.errorDetails), errorDetails: i2.data.json.errorDetails } : { errorCode: "TRY_AGAIN", errorReason: n2 || "We have just encountered a hiccup in processing your text. This might be due to the high interest we're seeing on ".concat(t2 || "Paperpal", " or a technical error. We apologize for the inconvenience. Please try again in a while.") };
  }
  function l(e2) {
    return !!i.includes(e2);
  }
}, 89553: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => s });
  var r = n(78773), a = n(7578), i = n(89301), o = n(53239), l = n(78370);
  let s = (e2) => {
    let { webApiClient: t2 } = (0, l.p)(), n2 = async () => {
      let e3 = await t2.get("/api/v2/chat-pdf/stats");
      return a.oG.parse(e3);
    }, { data: s2, error: c, isLoading: d } = (0, r.useQuery)({ queryKey: ["chat-pdf-stats"], queryFn: n2, retry: false, refetchOnWindowFocus: false, enabled: !e2 });
    return (0, o.useEffect)(() => {
      c && console.error("ChatPdf error: Error while fetching  multi pdf config stats", JSON.stringify(c));
    }, [c]), { configStats: s2, error: c ? (0, i.F)(c, void 0, "Something went wrong").errorReason : "", isLoading: d };
  };
}, 89825: (e, t, n) => {
  "use strict";
  n.d(t, { ER: () => o, g4: () => c, hK: () => m, il: () => u, mx: () => l });
  var r = n(40744), a = n(53239), i = n(75385);
  let o = "ai-chat-citation-style", l = "onboarding-citation-style", s = "ai-chat-message-actions", c = "ai-chat-document-checks", d = "ai-chat-ai-review-paywall", u = "upgrade-intent", p = (e2) => e2.replace(/_/g, "-"), h = (e2) => JSON.stringify(e2);
  function m() {
    let { trackCommonEvent: e2 } = (0, r._)(), t2 = (0, a.useCallback)((t3) => {
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-citation-style-open", sectionName: o, CTALabel: "Citation Style", typeofCTA: "dropdown", data: h({ current: t3.key }) });
    }, [e2]), n2 = (0, a.useCallback)((t3) => {
      var n3;
      let { messageId: r2, target: a2, ctaLabel: o2 } = t3, { citationStyleByMessageId: l3, citationStyleUserSelectedByMessageId: c2 } = i.Lo.getState(), d2 = l3[r2];
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-message-insert", sectionName: s, CTALabel: o2, typeofCTA: "button", data: h({ target: a2, citationStyle: null != (n3 = null == d2 ? void 0 : d2.key) ? n3 : null, styleUserSelected: !!c2[r2], messageId: r2 }) });
    }, [e2]), l2 = (0, a.useCallback)((t3) => {
      let { messageId: n3, marker: r2, style: a2, isFirstTime: i2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-citation-cite", sectionName: s, CTALabel: "Cite", typeofCTA: "button", data: h({ messageId: n3, marker: r2, citationStyle: a2.key, isFirstTime: i2 }) });
    }, [e2]), m2 = (0, a.useCallback)((t3) => {
      let { outcome: n3, durationMs: r2, errorCode: a2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-voice-input", sectionName: "ai-chat-voice-input", CTALabel: "Voice input", typeofCTA: "button", data: h({ outcome: n3, ...void 0 === r2 ? {} : { durationSeconds: Math.round(r2 / 1e3) }, ...void 0 === a2 ? {} : { errorCode: a2 } }) });
    }, [e2]), g = (0, a.useCallback)((t3) => {
      var n3;
      let { messageId: r2, summary: a2 } = t3, o2 = null == (n3 = i.Lo.getState().messages.find((e3) => e3.id === r2)) ? void 0 : n3.requestId, { total: l3, verified: s2, unverified: c2, unverifiedPapers: d2 } = a2;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-citation-verification", sectionName: "ai-chat-citations", CTALabel: "Verified badge", typeofCTA: "system", paperCount: l3, verifiedCount: s2, unverifiedCount: c2, data: h({ messageId: r2, requestId: null != o2 ? o2 : null, unverifiedPapers: d2 }) });
    }, [e2]), x = (0, a.useCallback)((t3) => {
      let { runId: n3, checks: r2, proposedChecks: a2, approved: i2, ctaLabel: o2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-document-checks-approval", sectionName: c, CTALabel: null != o2 ? o2 : i2 ? "Yes, run them" : "Not now", typeofCTA: "button", data: h({ runId: n3, checks: r2, proposedChecks: a2, approved: i2 }) });
    }, [e2]), f = (0, a.useCallback)((t3) => {
      let { action: n3, checkType: r2, ctaLabel: a2, runId: i2, checkRunId: o2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-document-checks-".concat(n3), sectionName: c, CTALabel: a2, typeofCTA: "button", data: h({ action: n3, checkType: r2, runId: i2, checkRunId: o2 }) });
    }, [e2]), b = (0, a.useCallback)((t3) => {
      let { messageId: n3, format: r2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-diagram-download", sectionName: "ai-chat-diagram", CTALabel: r2.toUpperCase(), typeofCTA: "button", data: h({ format: r2, messageId: n3 }) });
    }, [e2]);
    return { trackCitationStyleDropdownOpen: t2, trackMessageInsert: n2, trackCitationCite: l2, trackVoiceInput: m2, trackCitationVerification: g, trackChecksApproval: x, trackChecksAction: f, trackDiagramDownload: b, trackAiReviewUpgrade: (0, a.useCallback)((t3) => {
      let { variant: n3, placement: r2, ctaLabel: a2, host: i2, runId: o2, reason: l3, again: s2 = false } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-ai-review-upgrade-".concat(p(n3)), sectionName: d, CTALabel: a2, typeofCTA: "panel-footer" === r2 ? "link" : "button", data: h({ variant: n3, placement: r2, reason: l3, host: i2, runId: o2, again: s2 }) }, { intent: u });
    }, [e2]), trackAiReviewUpgradedCheck: (0, a.useCallback)((t3) => {
      let { variant: n3, ctaLabel: r2, host: a2, runId: i2 } = t3;
      e2({ type: "click-to-track-paperpal", trackingName: "ai-chat-ai-review-upgraded-check-".concat(p(n3)), sectionName: d, CTALabel: r2, typeofCTA: "button", data: h({ variant: n3, host: a2, runId: i2 }) });
    }, [e2]) };
  }
}, 92654: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => a });
  var r = n(11445);
  let a = r.z.object({ json: r.z.object({ errorCode: r.z.string(), errorReason: r.z.string(), errorDetails: r.z.record(r.z.string()) }) });
}, 93901: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => D });
  var r = n(80263), a = n(53239), i = n(74356), o = n(6823), l = n(16669), s = n(50692), c = n(32138), d = n(23718), u = n(85753), p = n(77651), h = n(75751), m = n(63864), g = n(14594), x = n(23965), f = n(65e3), b = n(84392), v = n(58973);
  let w = (e2) => {
    let { onDelete: t2, documentTag: n2, isReadOnly: i2 } = e2, [o2, d2] = (0, a.useState)(false), x2 = (0, a.useCallback)((e3) => {
      e3.stopPropagation(), d2(false), t2();
    }, [d2, t2]);
    return (0, r.jsxs)(h.az, { css: { position: "absolute", top: 20, right: 20, display: "flex", alignItems: "center" }, children: [i2 && (0, r.jsx)(c.E, { css: { textTransform: "capitalize", fontSize: (0, s.D)(12), lineHeight: "22px", backgroundColor: l.w4.colors.gray3 }, size: "tiny", children: "View Only" }), "COLLABORATION_DOCUMENT" !== n2 && (0, r.jsxs)(g.A.Root, { open: o2, onOpenChange: d2, children: [(0, r.jsx)(g.A.Anchor, { children: (0, r.jsx)(u.$, { color: "tertiary", onClick: (e3) => {
      e3.stopPropagation(), e3.preventDefault(), d2(!o2);
    }, css: { padding: "0 0 0 20px", backgroundColor: "transparent", color: l.w4.colors.grayAlpha11, fontSize: 20, lineHeight: 1 }, children: (0, r.jsx)(p.I, { width: 15, size: "sm", name: "ellipsis", variant: "regular" }) }) }), (0, r.jsx)(g.A.Popup, { align: "end", hideArrow: true, children: (0, r.jsx)(m.B8, { css: { color: l.w4.colors.gray11 }, children: (0, r.jsx)(m.ck, { children: (0, r.jsxs)(m.Wj, { trackingName: "delete-file", onClick: x2, children: [(0, r.jsx)(m.HM, { children: (0, r.jsx)(p.I, { name: "Trash", variant: "light" }) }), (0, r.jsx)(m.u6, { children: "Delete" })] }) }) }) })] })] });
  }, y = (0, i.j)((0, l.I4)(d.J, { border: "1px solid ".concat(l.w4.colors.gray8), textAlign: "left", borderRadius: 10, "&:hover": { backgroundColor: l.w4.colors.gray3 }, display: "flex", flexDirection: "column", padding: 20, position: "relative", minHeight: 188, variants: { loading: { true: { cursor: "default", "&:hover": { backgroundColor: "unset" } } } } })), k = (0, l.I4)(b.P, { overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", display: "block" }), j = (0, l.I4)("div", { height: 45, width: 45, border: "1px solid ".concat(l.w4.colors.gray8), borderRadius: 10, display: "flex", justifyContent: "center", alignItems: "center", color: l.w4.colors.blue10, position: "relative" }), C = (0, l.I4)(b.P, { marginTop: "auto", fontStyle: "italic", marginBottom: 12 }), I = (0, l.I4)("div", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: l.w4.fonts.sansSerif, fontSize: (0, s.D)(16), lineHeight: (0, s.D)(24), fontWeight: l.w4.fontWeights.medium, color: l.w4.colors.gray12 }), S = (0, l.I4)("span", { position: "absolute", left: 0, right: 0, bottom: 0, top: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, backgroundColor: "rgba(255,255,255,0.4)" });
  (0, l.I4)("a", {});
  let D = (0, a.forwardRef)((e2, t2) => {
    let { documentTitle: n2, snippet: a2, lastEdited: i2, onDelete: l2, hideOptionMenu: s2, id: c2, loading: d2, documentTag: u2, isReadOnly: h2, ...m2 } = e2, g2 = i2 ? (0, o.A)(i2, { includeSeconds: true }) : void 0, { onClick: b2, ...D2 } = m2;
    return (0, r.jsxs)(y, { as: "a", ref: t2, loading: d2, onClick: d2 ? void 0 : b2, ...D2, trackingName: "document-".concat(c2), trackingProperties: { tag: u2 }, children: [d2 && (0, r.jsx)(S, { children: (0, r.jsx)(f.y, { size: 16 }) }), g2 && (0, r.jsxs)(C, { size: "tiny", children: ["Edited ", g2, " ago"] }), s2 ? void 0 : l2 && (0, r.jsx)(w, { onDelete: l2, documentTag: u2, isReadOnly: h2 }), "SAMPLE_DOCUMENT" === u2 ? (0, r.jsx)(j, { children: (0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/dashboard/Bulb-illustration.webp", alt: "Document logo", style: { width: 35, height: 35 } }) }) : "COLLABORATION_DOCUMENT" === u2 ? (0, r.jsx)(v.h, { tipInfo: "Shared File", children: (0, r.jsx)(j, { children: (0, r.jsx)(p.I, { width: 14, name: "userGroup", variant: "duotone" }) }) }) : (0, r.jsx)(j, { children: (0, r.jsx)(p.I, { width: 14, name: "file", variant: "regular" }) }), (0, r.jsx)(x.h, { height: 16 }), (0, r.jsx)(I, { children: n2 }), (0, r.jsx)(k, { size: "small", children: a2 })] });
  });
}, 94326: (e, t, n) => {
  "use strict";
  n.d(t, { b: () => u, x: () => c });
  var r = n(78773), a = n(79211), i = n(53239), o = n(11445), l = n(5796), s = n(78370), c = (function(e2) {
    return e2.LANDING_PAGE = "LANDING_PAGE", e2.EDITOR_UPLOAD = "EDITOR_UPLOAD", e2.DASHBOARD = "DASHBOARD", e2.PUBLIC = "PUBLIC", e2;
  })({});
  let d = o.z.object({ requestId: o.z.string(), isFreeReport: o.z.boolean(), documentId: o.z.string() }), u = (e2) => {
    var t2, n2;
    let { onSuccessCallback: o2, documentId: c2, source: u2 } = e2, { webApiClient: h2 } = (0, s.p)(), g = (0, a.e)(), { data: x, isLoading: f } = (0, l.w)({ enabled: !!c2, documentId: c2 }), b = f ? void 0 : null != (n2 = null == x || null == (t2 = x.DOCUMENT_SETTINGS) ? void 0 : t2.HEALTH_CHECK_WIDGET) && n2, v = (0, i.useCallback)(async (e3) => {
      let t3 = new FormData(), n3 = "/api/v1/plagiarism/upload-from-file", r2 = [];
      return c2 && false === b && r2.push("documentId=".concat(c2)), u2 && r2.push("source=".concat(u2)), "string" != typeof e3 ? t3.append("file", e3) : r2.push("freeReportRequestId=".concat(e3)), r2.length && (n3 += "?".concat(r2.join("&"))), await h2.post(n3, t3).then(d.parse).catch((e4) => !(function(e5) {
        let t4 = p.safeParse(e5), n4 = t4.success && 413 === t4.data;
        return !m.safeParse(e5.json).success && n4;
      })(e4) ? Promise.reject(e4) : Promise.reject(e4.withPayload({ errorCode: "UPLOAD_TOO_LARGE", errorReason: "Document is too large for processing.", errorDetails: { errorMessage: "Your document is a bit too large. Please upload a smaller file." } })));
    }, [c2, u2, h2, b]);
    return (0, r.useMutation)({ mutationFn: v, onSuccess: (e3) => {
      o2 && o2(e3);
    }, onError: (e3) => {
      g.pushError(e3, { type: "HttpError", context: { errorName: "usePlagiarismUploadFromFile" } });
    } });
  }, p = o.z.object({ response: o.z.object({ status: o.z.number() }) }).transform((e2) => e2.response.status), h = o.z.enum(["UPLOAD_TOO_LARGE"]), m = o.z.object({ errorCode: o.z.string(), errorReason: o.z.string(), errorDetails: o.z.object({ errorMessage: o.z.string().optional(), tip: o.z.string().optional(), supportEmail: o.z.boolean().optional() }).optional() }).extend({ errorCode: h });
}, 95696: (e, t, n) => {
  "use strict";
  n.d(t, { $: () => o });
  var r = n(38506), a = n(53239), i = n(75385);
  let o = () => {
    let { files: e2, removeAllFiles: t2 } = (0, r.v)(), n2 = (0, i.Lo)((e3) => e3.setAttachments), o2 = (0, i.Lo)((e3) => e3.setAttachmentProcessing), l = (0, i.Lo)((e3) => e3.clearAttachments), s = (0, a.useMemo)(() => e2 && Object.values(e2).length > 0, [e2]), c = (0, a.useCallback)(() => {
      if (!e2 || 0 === Object.keys(e2).length) return;
      let t3 = Object.values(e2).map((e3) => {
        var t4, n3;
        return { citationId: null != (n3 = null == (t4 = e3.meta) ? void 0 : t4.uploadId) ? n3 : "", fileName: e3.name || "File", fileType: e3.type || "application/octet-stream", fileSize: e3.size || 0 };
      }).filter((e3) => !!e3.citationId);
      t3.length > 0 && n2(e2, t3);
    }, [e2, n2]), d = (0, a.useCallback)(() => {
      t2(), l();
    }, [t2, l]), u = (0, a.useCallback)((e3) => {
      o2(e3);
    }, [o2]);
    return { files: e2, isFileAttached: s, fileCount: e2 ? Object.values(e2).length : 0, handleClearAttachments: d, removeAllFiles: t2, setProcessing: u, syncAttachmentsToStore: c };
  };
}, 96850: (e, t, n) => {
  "use strict";
  n.d(t, { O: () => p });
  var r = n(80263), a = n(74356), i = n(53239), o = n(21562), l = n(16669), s = n(23965), c = n(85753), d = n(84392);
  let u = (e2) => {
    let t2 = new Date(e2), n2 = /* @__PURE__ */ new Date(), r2 = Math.floor((t2.getTime() - n2.getTime()) / 864e5);
    return r2 < 1 ? "few hours" : 1 === r2 ? "1 day" : "".concat(r2, " days");
  }, p = (e2) => {
    let { notificationData: t2, onCardClick: n2, isCardPopup: a2 = false } = e2, { title: d2, description: p2, category: T, button: _, showEndAt: A, imgSrc: E, imgAltText: P, imgPosition: R } = t2.metadata, N = (0, i.useCallback)(() => n2 && !t2.readStatus ? n2() : Promise.resolve(), [t2.readStatus, n2]);
    return (0, r.jsxs)(h, { imgPosition: R, onClick: a2 ? void 0 : N, trackingName: d2, trackingProperties: { typeofCTA: "Card", CTALabel: d2 }, "data-test-id": "notification-card-".concat(d2), isCardPopup: a2, isNotificationRead: true === t2.readStatus, children: [(E && "top" === R || "bottom" === R) && (0, r.jsx)(D, { children: (0, r.jsx)("img", { src: E, width: "420px", alt: P || "" }) }), (0, r.jsxs)(I, { children: [(0, r.jsxs)(m, { children: [d2 && (0, r.jsx)(g, { children: d2 }), !a2 && n2 && !t2.readStatus && (0, r.jsx)(o.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, r.jsxs)(o.sb, { children: [(0, r.jsx)(o.k$, { css: { all: "initial" }, "data-test-id": "tooltip mark as read", "aria-label": "mark-as-read", children: (0, r.jsx)(b, { children: (0, r.jsx)(v, {}) }) }), (0, r.jsxs)(o.ZI, { css: { color: l.w4.colors.blue9, background: l.w4.colors.gray1, border: "1px solid ".concat(l.w4.colors.gray6), "& > span > svg": { fill: l.w4.colors.blue9 } }, children: ["Mark as read", (0, r.jsx)(o.PR, {})] })] }) })] }), (0, r.jsx)(s.h, { height: 8 }), (0, r.jsxs)(y, { children: [(0, r.jsxs)(k, { imgPosition: R, children: [(0, r.jsxs)(j, { children: [p2 && (0, r.jsx)(S, { children: p2 }), (null == _ ? void 0 : _.text) && (0, r.jsx)(C, { children: (0, r.jsx)(c.$, { ..._, trackingName: d2, dataId: "notification-btn-".concat(_.text), onClick: async (e3) => {
      e3.preventDefault(), e3.stopPropagation(), await N(), _.href && window.open(_.href, _.target || "_self");
    }, children: null == _ ? void 0 : _.text }) })] }), (E && "left" === R || "right" === R) && (0, r.jsx)("img", { src: E, style: { width: "48px", height: "48px" }, alt: P || "" })] }), (0, r.jsxs)(x, { size: "tiny", children: [T && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("span", { children: T }), (0, r.jsx)(f, { children: "." })] }), t2.startAt && (0, r.jsxs)("span", { children: [(function(e3) {
      let t3 = new Date(e3), n3 = (/* @__PURE__ */ new Date()).getTime() - t3.getTime(), r2 = Math.floor(n3 / 6e4), a3 = Math.floor(n3 / 36e5), i2 = Math.floor(n3 / 2592e6), o2 = Math.floor(n3 / 864e5), l2 = Math.floor(o2 / 7);
      return r2 < 60 ? "".concat(r2, " min").concat(1 !== r2 ? "s" : "") : a3 < 24 ? "".concat(a3, " hour").concat(1 !== a3 ? "s" : "") : o2 < 7 ? "".concat(o2, " day").concat(1 !== o2 ? "s" : "") : o2 < 30 ? "".concat(l2, " week").concat(1 !== l2 ? "s" : "") : "".concat(i2, " month").concat(1 !== i2 ? "s" : "");
    })(t2.startAt), " ago"] }), A && t2.endAt && (0, r.jsxs)(w, { children: ["Expires in ", u(t2.endAt)] })] })] })] })] });
  }, h = (0, a.j)((0, l.I4)("div", { display: "flex", flexDirection: "column", padding: "16px 12px 8px", gap: "8px", variants: { imgPosition: { right: {}, left: {}, top: {}, bottom: { flexDirection: "column-reverse" } }, isCardPopup: { true: { cursor: "default", "&:hover": { background: "none" } }, false: { "&:hover": { background: l.w4.colors.blue2 } } }, isNotificationRead: { true: { cursor: "default" }, false: { cursor: "pointer" } } } })), m = (0, l.I4)("div", { display: "flex", justifyContent: "space-between", gap: "8px", marginRight: "40px" }), g = (0, l.I4)("div", { fontSize: "14px", lineHeight: "18px", fontWeight: 500, "@maxHeight700": { fontSize: "12px" }, "@media (max-width: 1280px)": { fontSize: "12px" } }), x = (0, l.I4)(d.P, { display: "flex", alignItems: "center", gap: "4px", paddingRight: "20px", "@maxHeight700": { display: "none" }, "@media (max-width: 1280px)": { display: "none" } }), f = (0, l.I4)("span", { fontWeight: 700, width: "2px", height: "2px", background: l.w4.colors.gray11, borderRadius: "50%", display: "inline-block", textIndent: "-10px", overflow: "hidden" }), b = (0, l.I4)("div", { position: "relative", cursor: "pointer" }), v = (0, l.I4)("div", { width: "13px", height: "13px", background: l.w4.colors.blue9, border: "1px solid ".concat(l.w4.colors.gray1), borderRadius: "50%", boxShadow: "inset 0 0 0 2px ".concat(l.w4.colors.gray1), "&:hover": { border: "1px solid ".concat(l.w4.colors.gray6) }, variants: { active: { true: { border: "1px solid ".concat(l.w4.colors.gray6) } } } }), w = (0, l.I4)("span", { color: l.w4.colors.red10, marginLeft: "10px" }), y = (0, l.I4)("div", { display: "flex", flexDirection: "column", gap: "8px" }), k = (0, l.I4)("div", { display: "flex", gap: "15px", paddingRight: "15px", variants: { imgPosition: { right: { paddingRight: "32px" }, left: { flexDirection: "row-reverse" }, top: {}, bottom: {} } } }), j = (0, l.I4)("div", { display: "flex", flexDirection: "column", gap: "8px", flex: "1" }), C = (0, l.I4)("div", { display: "flex" }), I = (0, l.I4)("div", { display: "flex", flexDirection: "column" }), S = (0, l.I4)(d.P, { fontSize: "14px", lineHeight: "24px", color: l.w4.colors.gray11, "@maxHeight700": { fontSize: "12px", lineHeight: "20px" }, "@media (max-width: 1280px)": { fontSize: "12px", lineHeight: "20px" } }), D = (0, l.I4)("div", { "@maxHeight700": { display: "none" }, "@media (max-width: 1280px)": { display: "none" } });
}, 97718: (e, t, n) => {
  "use strict";
  n.d(t, { GH: () => h, LA: () => u, Ok: () => c, QC: () => d, TC: () => p, U5: () => g, WP: () => w, X8: () => y, YU: () => f, ed: () => i, h_: () => x, lj: () => m, mw: () => o, oh: () => b, r9: () => j, rh: () => v, uR: () => k, v3: () => l, vB: () => a, wL: () => s });
  var r = n(96512);
  let a = "Uploading Document", i = "Note- Some elements (images, tables) may not be retained due to format limitations.", o = "This message will close automatically in 0:0", l = "Start Editing", s = "Document is ready!", c = "Your document has been rendered successfully.", d = "Try Again", u = "Import your documents to start editing.", p = "Supports .docx (upto 25 MB)", h = "Paperpal never uses your documents, data or prompts to train AI models.", m = "Learn more", g = "https://paperpal.com/data-security", x = "Rendering is in progress, do not refresh or close the window", f = "We encountered an error rendering your document. You can try pasting the document in editor directly.", b = "Paste on editor", v = { maxFiles: 1, maxTotalFileSize: 26214400, maxFileSize: 26214400, allowedFileTypes: [".docx"] }, w = "".concat("application/vnd.openxmlformats-officedocument.wordprocessingml.document", ",.docx"), y = "upload-flow-reset", k = "Upload Document Placeholder", j = (0, r.rE)(r.DC.word, "upload-loader");
}, 97729: (e, t, n) => {
  "use strict";
  n.d(t, { o: () => p });
  var r = n(78773), a = n(79211), i = n(53239), o = n(78370);
  let l = (e2) => {
    let { webApiClient: t2 } = (0, o.p)(), n2 = (0, a.e)(), l2 = (0, i.useCallback)((e3) => t2.put("/api/v1/user/onboarding", e3), [t2]);
    return (0, r.useMutation)({ mutationFn: l2, onSuccess: (t3, n3) => {
      var r2;
      return null == e2 || null == (r2 = e2.onSuccess) ? void 0 : r2.call(e2, n3);
    }, onError: (e3) => {
      n2.pushError(e3, { type: "HttpError", context: { errorName: "useUpdateFeatureIntent" } });
    } });
  };
  var s = n(45469), c = n(48883);
  let d = { ask: "ask-research", "ai-chat": "agents", "ai-illustrate": "illustrate" }, u = (e2) => e2.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""), p = () => {
    let { authState: e2 } = (0, c.Z)(), { mutate: t2 } = l({ onSuccess: (t3) => {
      let { intent: n2 } = t3;
      !n2 || "logged in" !== e2.name || e2.user.intent || e2.user.isUserActivated || e2.update({ ...e2.user, intent: n2 });
    } });
    return (0, i.useCallback)((e3) => {
      var n2;
      let { user: r2, source: a2, flowMode: i2, tabSource: o2, intent: l2 } = e3;
      if ((null == r2 ? void 0 : r2.isUserActivated) || (null == r2 ? void 0 : r2.intent)) return;
      let c2 = null != (n2 = d[i2]) ? n2 : i2, p2 = a2 === s.a.PPC ? "ungated" : a2;
      t2({ intent: null != l2 ? l2 : u([p2, c2, o2].filter(Boolean).join("-")) });
    }, [t2]);
  };
}, 97973: (e, t, n) => {
  "use strict";
  n.d(t, { D4: () => m, H9: () => f, E0: () => x, Mn: () => g });
  var r = n(80263), a = n(50692), i = n(58973), o = n(16669), l = n(77651), s = n(53239), c = n(57402), d = n(2650);
  let u = (0, s.memo)(function(e2) {
    let { analyserRef: t2, paused: n2 = false } = e2, i2 = (0, s.useRef)(null), l2 = (0, s.useRef)([]), c2 = (0, s.useRef)(n2);
    return c2.current = n2, (0, s.useEffect)(() => {
      let e3 = i2.current;
      if (!e3) return;
      let n3 = e3.getContext("2d");
      if (!n3) return;
      let r2 = 0, a2 = 0, s2 = 24, u2 = (0, d.kC)(), p2 = () => {
        let t3 = window.devicePixelRatio || 1, r3 = e3.getBoundingClientRect();
        a2 = Math.max(1, Math.floor(r3.width)), s2 = Math.max(1, Math.floor(r3.height)), e3.width = Math.floor(a2 * t3), e3.height = Math.floor(s2 * t3), n3.setTransform(t3, 0, 0, t3, 0, 0);
      }, h2 = "undefined" != typeof ResizeObserver ? new ResizeObserver(p2) : null;
      null == h2 || h2.observe(e3), p2();
      let m2 = () => {
        let e4 = t2.current;
        return e4 ? u2(e4) : 0;
      }, g2 = 0, x2 = 0, f2 = 0, b2 = (e4) => {
        r2 = requestAnimationFrame(b2);
        let t3 = Math.max(1, Math.floor(a2 / 4)) + 1, i3 = l2.current;
        c2.current || (g2 = Math.max(g2, m2()), x2 || (x2 = e4), e4 - x2 >= 90 && (i3.push(Math.min(1, g2 / 0.18)), g2 = 0, x2 = e4 - x2 > 180 ? e4 : x2 + 90), f2 = 4 * Math.min(1, (e4 - x2) / 90)), i3.length > t3 && i3.splice(0, i3.length - t3), n3.clearRect(0, 0, a2, s2), n3.fillStyle = o.w4.colors.blue9.value;
        let d2 = s2 / 2, u3 = Math.max(1, s2 / 2 - 1), p3 = a2 - 4 * i3.length - f2;
        for (let e5 = 0; e5 < i3.length; e5 += 1) {
          var h3;
          let t4 = Math.max(1, (null != (h3 = i3[e5]) ? h3 : 0) * u3), r3 = p3 + 4 * e5, a3 = 2 * t4, o2 = Math.min(1, a3 / 2);
          n3.beginPath(), "function" == typeof n3.roundRect ? (n3.roundRect(r3, d2 - t4, 2, a3, o2), n3.fill()) : n3.fillRect(r3, d2 - t4, 2, a3);
        }
      };
      return r2 = requestAnimationFrame(b2), () => {
        cancelAnimationFrame(r2), null == h2 || h2.disconnect(), l2.current = [];
      };
    }, [t2]), (0, r.jsx)("canvas", { ref: i2, "aria-hidden": "true", "data-test-id": "voice-waveform", style: { display: "block", width: "100%", height: (0, a.D)(24), opacity: n2 ? 0.45 : 1, transition: "opacity 0.18s ease" } });
  }), p = "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 transition-colors disabled:cursor-not-allowed disabled:opacity-50", h = { flex: "0 1 ".concat((0, a.D)(120)) }, m = (0, s.memo)(function(e2) {
    let { onStart: t2, status: n2, permissionState: a2, disabled: s2 } = e2, d2 = "denied" === a2;
    return (0, r.jsx)(i.h, { tipInfo: d2 ? "Microphone blocked \u2014 click for help" : "requesting" === n2 ? "Waiting for microphone access\u2026" : "Start dictation", supportMobileTap: true, children: (0, r.jsx)(c.$, { className: p, style: { color: d2 ? o.w4.colors.gray8.value : o.w4.colors.gray11.value }, onClick: t2, disabled: s2 || "idle" !== n2, "data-test-id": "chat-input-voice-record", "aria-label": "Start dictation", trackingName: "ai-chat-voice-record", children: (0, r.jsx)("span", { className: "flex h-4 w-4 items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: "requesting" === n2 ? (0, r.jsx)(b, {}) : (0, r.jsx)(l.I, { name: "microphone", variant: "regular" }) }) }) });
  }), g = (0, s.memo)(function(e2) {
    let { analyserRef: t2, startedAt: n2, status: i2, failure: l2, noMicSound: c2 = false } = e2, p2 = (function(e3) {
      let [t3, n3] = (0, s.useState)(() => Date.now());
      return (0, s.useEffect)(() => {
        if (!e3) return;
        n3(Date.now());
        let t4 = setInterval(() => n3(Date.now()), 200);
        return () => clearInterval(t4);
      }, [e3]), e3 ? Math.max(0, t3 - e3) : 0;
    })("recording" === i2 ? n2 : 0);
    if ("failed" === i2) {
      var m2;
      return (0, r.jsx)("div", { className: "flex min-w-0 flex-1 items-center justify-end", "data-test-id": "chat-input-voice-failed", role: "alert", children: (0, r.jsx)("span", { className: "min-w-0 truncate", style: { fontSize: (0, a.D)(11), fontWeight: 500, color: o.w4.colors.red11.value }, children: null != (m2 = null == l2 ? void 0 : l2.title) ? m2 : "Couldn\u2019t convert that to text" }) });
    }
    let g2 = Math.max(0, d.CF - p2), x2 = g2 <= d.lW, f2 = "transcribing" === i2;
    return (0, r.jsxs)("div", { className: "flex min-w-0 flex-1 items-center justify-end", style: { gap: (0, a.D)(8) }, "data-test-id": "chat-input-voice-meter", role: "status", "aria-live": "polite", children: [(0, r.jsx)("span", { "aria-live": f2 ? void 0 : "off", style: { fontSize: (0, a.D)(11), fontWeight: 500, fontVariantNumeric: "tabular-nums", flexShrink: 0, color: x2 && !f2 ? o.w4.colors.red11.value : o.w4.colors.gray11.value }, children: f2 ? "Converting to text\u2026" : x2 ? "".concat((0, d.a3)(g2), " left") : (0, d.a3)(p2) }, f2 ? "converting" : "clock"), c2 && "recording" === i2 ? (0, r.jsx)("span", { className: "min-w-0 truncate text-right", "data-test-id": "chat-input-voice-no-sound", style: { ...h, fontSize: (0, a.D)(12), color: o.w4.colors.gray11.value }, children: "No mic sound" }) : (0, r.jsx)("div", { className: "min-w-0", style: h, children: (0, r.jsx)(u, { analyserRef: t2, paused: f2 }) })] });
  }), x = (0, s.memo)(function(e2) {
    let { onCancel: t2, onDone: n2, onRetry: a2, status: s2 } = e2, d2 = "transcribing" === s2, u2 = "failed" === s2;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(i.h, { tipInfo: u2 ? "Discard recording" : "Cancel", supportMobileTap: true, children: (0, r.jsx)(c.$, { className: "".concat(p, " hover:bg-gray-4"), style: { color: o.w4.colors.gray11.value }, onClick: t2, "data-test-id": "chat-input-voice-cancel", "aria-label": u2 ? "Discard recording" : "Cancel recording", trackingName: "ai-chat-voice-cancel", children: (0, r.jsx)("span", { className: "flex h-4 w-4 items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: (0, r.jsx)(l.I, { name: "x", variant: "regular" }) }) }) }), u2 ? (0, r.jsx)(i.h, { tipInfo: "Send the recording again", supportMobileTap: true, children: (0, r.jsx)(c.$, { className: "".concat(p, " text-white"), style: { backgroundColor: o.w4.colors.blue9.value, color: o.w4.colors.white.value }, onClick: a2, "data-test-id": "chat-input-voice-retry", "aria-label": "Try again", trackingName: "ai-chat-voice-retry", children: (0, r.jsx)("span", { className: "flex h-4 w-4 items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: (0, r.jsx)(l.I, { name: "arrowRotateRight", variant: "regular" }) }) }) }) : (0, r.jsx)(i.h, { tipInfo: d2 ? "" : "Done", supportMobileTap: true, children: (0, r.jsx)(c.$, { className: "".concat(p, " text-white disabled:bg-blue-6"), style: { backgroundColor: d2 ? o.w4.colors.blue6.value : o.w4.colors.blue9.value, color: o.w4.colors.white.value }, onClick: n2, disabled: d2, "data-test-id": "chat-input-voice-done", "aria-label": d2 ? "Converting to text" : "Done", trackingName: "ai-chat-voice-done", children: (0, r.jsx)("span", { className: "flex h-4 w-4 items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: d2 ? (0, r.jsx)(b, {}) : (0, r.jsx)(l.I, { name: "check", variant: "regular" }) }) }) })] });
  }), f = (0, s.memo)(function(e2) {
    let { notice: t2, onDismiss: n2 } = e2;
    return t2 ? (0, r.jsxs)("div", { role: "alert", "data-test-id": "chat-input-voice-notice", className: "absolute flex items-start", style: { bottom: "calc(100% + ".concat((0, a.D)(8), ")"), left: "50%", transform: "translateX(-50%)", zIndex: 2, width: "max-content", maxWidth: "min(420px, calc(100% - 16px))", gap: (0, a.D)(8), padding: "".concat((0, a.D)(8), " ").concat((0, a.D)(12)), borderRadius: (0, a.D)(8), border: "1px solid ".concat(o.w4.colors.red6.value), backgroundColor: o.w4.colors.red2.value, boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)", color: o.w4.colors.red11.value, fontSize: (0, a.D)(12), lineHeight: 1.4 }, children: [(0, r.jsx)("span", { className: "mt-px flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: (0, r.jsx)(l.I, { name: "circleExclamation", variant: "regular" }) }), (0, r.jsxs)("span", { className: "min-w-0", children: [(0, r.jsx)("span", { style: { fontWeight: 600 }, children: t2.title }), t2.description && (0, r.jsx)("span", { className: "block", style: { color: o.w4.colors.gray11.value }, children: t2.description })] }), t2.isBlocking && (0, r.jsx)(c.$, { className: "flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 [&>svg]:h-full [&>svg]:w-full", style: { color: o.w4.colors.gray11.value }, onClick: n2, "data-test-id": "chat-input-voice-notice-dismiss", "aria-label": "Dismiss", trackingName: "ai-chat-voice-notice-dismiss", children: (0, r.jsx)(l.I, { name: "x", variant: "regular" }) })] }) : null;
  });
  function b() {
    return (0, r.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", className: "animate-spin", style: { animationDuration: "0.75s" }, "aria-hidden": "true", children: (0, r.jsx)("circle", { cx: "7", cy: "7", r: "5.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeDasharray: "22 12" }) });
  }
}, 98336: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => i });
  var r = n(78773), a = n(65175);
  let i = (e2) => {
    var t2, n2;
    let i2 = async () => {
      try {
        return await a.rs.get("/api/edit-contents?route=".concat(e2));
      } catch (e3) {
        return console.error("error in fetching data: ", e3), await a.rs.get("/api/edit-contents?route=/plans&locale=en");
      }
    }, o = (0, r.useQuery)({ queryKey: [e2], queryFn: i2, cacheTime: 36e5, staleTime: 36e5, refetchOnWindowFocus: false, suspense: true });
    return { strapiData: o.data && (null == (n2 = o.data) || null == (t2 = n2.data[0]) ? void 0 : t2.attributes) };
  };
}, 99790: (e, t, n) => {
  "use strict";
  n.d(t, { P: () => a });
  let r = "/manuscript", a = { landing: r, report: (e2) => "".concat(r, "/report/").concat(e2), success: (e2) => "".concat(r, "/report/").concat(e2, "/success") };
} }, (e) => {
  var t = (t2) => e(e.s = t2);
  e.O(0, [97841, 45154, 50512, 85657, 66171, 59804, 84363, 34374, 15761, 42433, 70793, 59210, 15632, 28697, 61721, 68166, 83447, 14876, 67381, 18238, 30964, 6933, 38506, 30657, 53449, 27458, 45148, 69794, 88639, 32417, 44496, 60391, 8535, 90636, 46593, 38792], () => t(31832)), _N_E = e.O();
}]);
