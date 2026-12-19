;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "5d9f83cf-511f-c106-adfe-52bb83a88668");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 709366, 114178, (e) => {
  "use strict";
  let t;
  var a, i = e.i(197490), r = e.i(692221);
  let n = (e2) => (0, r.J)(e2), l = (e2) => /^gamma:(file|folder|media|icon|skill|template:(standard|workspace)):/.test(e2) ? "gamma" : /^file:/.test(e2) ? "file" : /^form:/.test(e2) ? "form" : /^cite:/.test(e2) ? "cite" : null, s = (e2) => e2.replace(/%25(?=(?:25|3f|23))/gi, "%").replace(/%(25|3f|23)/gi, (e3, t2) => `__gamma_ari_escape_${t2.toUpperCase()}__`).replace(/(?:%[0-9A-Fa-f]{2})+/g, (e3) => {
    try {
      return decodeURIComponent(e3);
    } catch {
      return e3;
    }
  }).replace(/__gamma_ari_escape_(25|3F|23)__/g, "%$1"), o = /(!?)\[((?:[^[\]\\]|\\.)*)\]\((?:<((?:file|gamma|form):[^<>\n]*)>|((?:file|gamma|form):[^)]*))\)/g;
  function* c(e2) {
    for (let t2 of e2.matchAll(o)) {
      let e3 = t2[3] ?? s(t2[4]);
      if (!l(e3)) continue;
      let a2 = t2.index ?? 0;
      yield { ref: e3, label: t2[2].replace(/\\(.)/g, "$1"), block: "!" === t2[1], start: a2, linkStart: "!" === t2[1] ? a2 + 1 : a2, end: a2 + t2[0].length };
    }
  }
  let d = (e2) => {
    let t2 = [], a2 = 0;
    for (let i2 of c(e2)) i2.linkStart > a2 && t2.push({ kind: "text", text: e2.slice(a2, i2.linkStart) }), t2.push({ kind: "ari", ref: i2.ref, label: i2.label }), a2 = i2.end;
    return a2 < e2.length && t2.push({ kind: "text", text: e2.slice(a2) }), t2;
  }, m = (e2) => {
    let t2 = /* @__PURE__ */ new Set();
    return e2.filter((e3) => {
      let a2 = (0, r.g)(e3);
      return !t2.has(a2) && (t2.add(a2), true);
    });
  }, p = ((a = {}).Pending = "pending", a.Approved = "approved", a.Executing = "executing", a.Succeeded = "succeeded", a.Failed = "failed", a.Unknown = "unknown", a.Denied = "denied", a.Expired = "expired", a.Cancelled = "cancelled", a), u = false;
  function _(e2) {
    try {
      return (0, i.a)(e2);
    } catch {
      return !u && t && (u = true, t()), { base: "" };
    }
  }
  let f = "gamma:template:", g = /* @__PURE__ */ new Set(["brand.import.sending_files", "brand.import.reading.files", "brand.import.reading.website_and_files", "brand.import.sending_guide", "brand.import.reading.website", "brand.import.reading.guide", "brand.import.reading.both", "brand.import.gathering", "brand.normalize.reading", "brand.normalize.reading.colors", "brand.normalize.reading.type", "brand.normalize.reading.logos", "brand.normalize.reading.rules", "brand.normalize.reading.facts", "brand.normalize.fonts", "brand.template.boards"]), k = (e2) => g.has(e2), h = (e2) => {
    if ("object" != typeof e2 || null === e2) return;
    let t2 = "progress" in e2 ? e2.progress : void 0;
    if ("object" != typeof t2 || null === t2) return;
    let a2 = "step" in t2 ? t2.step : void 0;
    return "string" == typeof a2 ? a2 : void 0;
  }, b = (e2) => {
    for (let t2 = e2; t2.length > 0; t2 = t2.slice(0, Math.max(0, t2.lastIndexOf(".")))) if (k(t2)) return t2;
  }, y = (e2) => {
    let t2 = h(e2);
    return void 0 === t2 ? void 0 : b(t2);
  };
  e.s(["C", 0, l, "S", 0, d, "T", 0, n, "_", 0, (e2) => Array.from(c(e2), (e3) => ({ start: e3.linkStart, end: e3.end })), "a", 0, (e2) => _(e2).base.startsWith("file:") && _(e2).base.endsWith("/"), "b", 0, (e2, t2) => {
    let a2 = [], i2 = "", r2 = 0;
    for (let n2 of c(e2)) n2.block && (i2 += e2.slice(r2, n2.start), t2(n2.ref) ? a2.push(n2.ref) : i2 += e2.slice(n2.start + 1, n2.end), r2 = n2.end);
    return { text: i2 += e2.slice(r2), refs: a2 };
  }, "c", 0, function(e2) {
    t = e2;
  }, "d", 0, p, "f", 0, function(e2) {
    return e2?.approval;
  }, "g", 0, (e2) => "string" == typeof e2 ? e2 : e2.filter((e3) => "text" === e3.type && "string" == typeof e3.text).map((e3) => e3.text ?? "").join("\n"), "h", 0, (e2) => {
    if ("custom" !== e2.role || "gamma.sidecar" !== e2.customType) return null;
    let t2 = e2.details;
    return "string" != typeof t2?.toolCallId || "string" != typeof t2.type ? null : { toolCallId: t2.toolCallId, type: t2.type, details: t2.details };
  }, "i", 0, f, "l", 0, (e2) => {
    if (void 0 === e2) return;
    let t2 = n(e2);
    if ((0, r.P)(t2)) return { fileId: t2.fileId, ...void 0 !== t2.pageId ? { pageId: t2.pageId } : {} };
  }, "m", 0, function(e2) {
    let t2 = e2?.resultLink;
    return null === t2 ? null : "string" == typeof t2 && /^https?:\/\//.test(t2) ? t2 : void 0;
  }, "n", 0, h, "o", 0, (e2) => _(e2).base.startsWith(f), "p", 0, function(e2) {
    return "pending" === e2.state || "expired" === e2.state || "cancelled" === e2.state || null !== e2.decision;
  }, "r", 0, b, "s", 0, _, "t", 0, (e2, t2, a2) => {
    let i2;
    for (let r2 of e2) {
      if (a2(r2) || !Object.hasOwn(t2, r2)) continue;
      let e3 = y(t2[r2]);
      void 0 !== e3 && (i2 = { toolCallId: r2, step: e3 });
    }
    return i2;
  }, "u", 0, (e2, t2) => {
    let a2 = e2.fileId;
    if (void 0 === a2) return;
    let i2 = e2.pageId ?? t2?.gammaId;
    return (0, r.T)((0, r.E)({ fileId: a2, pageId: i2 }));
  }, "v", 0, (e2) => m(d(e2).flatMap((e3) => "ari" === e3.kind ? [e3.ref] : [])), "w", 0, s, "x", 0, (e2, t2) => {
    let a2 = /[\s()%]/.test(e2) ? `<${e2}>` : e2;
    return `[${t2.replace(/[[\]\\]/g, "\\$&")}](${a2})`;
  }, "y", 0, m], 114178), e.s(["f", 0, ["webResearch", "workspaceGammaResearch", "connectorResearch", "uploadedFileReview", "showForm", "selectTemplate", "prepareTemplate", "restyleTemplate", "designLook", "createGamma", "updateGamma", "checkGamma", "checkHtmlPage", "writeHtmlPage", "write", "navigation"]], 709366);
}, 815408, (e) => {
  "use strict";
  var t = e.i(340354);
  let a = t.ACCEPTED_UPLOAD_MIME_TYPES, i = [...a, ...t.ACCEPTED_UPLOAD_EXTENSIONS], r = i.join(",");
  e.s(["R", 0, r, "O", 0, i, "B", 0, a]);
}, 631137, 939317, (e) => {
  "use strict";
  var t = e.i(741710), a = e.i(48142), i = e.i(440975);
  let r = "gamma:file:", n = (e2) => e2.startsWith(r);
  e.s(["T", 0, (e2) => {
    let r2 = e2.ari ?? e2.id;
    return { gammaRef: r2, name: e2.name ?? e2.id, thumbnailUrl: e2.previewUrl ?? e2.thumbnail ?? null, format: (0, a.Q)(e2.format), classicFileId: false === e2.canvasCards && "classic" === (0, t.getFileVersion)(e2) ? (0, i.H)(r2) ?? e2.id : void 0 };
  }, "R", 0, (e2, t2) => `${r}${e2}:${t2}`, "m", 0, n], 939317);
  var l = e.i(338079);
  let s = 0, o = () => `attachment-${++s}`, c = (e2, t2) => e2.filter((e3) => e3.kind === t2);
  e.s(["W", 0, (e2) => {
    switch (e2.kind) {
      case "file":
        return e2.file.name;
      case "template":
        return e2.template.name;
      case "gamma":
        return e2.gamma.name;
    }
  }, "w", 0, (e2) => {
    switch (e2.kind) {
      case "template": {
        let { templateRef: t2 } = e2.template;
        return (0, l.f)(t2) ? t2 : null;
      }
      case "gamma": {
        let { gammaRef: t2 } = e2.gamma;
        return n(t2) ? t2 : null;
      }
      case "file":
        return null;
    }
  }, "t", 0, c, "m", 0, (e2, t2) => ({ id: o(), kind: "file", file: e2, slotKey: t2 }), "h", 0, (e2) => c(e2, "file").map(({ file: e3 }) => e3), "G", 0, (e2) => ({ id: o(), kind: "gamma", gamma: e2 }), "V", 0, (e2) => ({ id: o(), kind: "template", template: e2 })], 631137);
}, 47284, (e) => {
  "use strict";
  let t = (e2) => {
    let t2 = e2.trim();
    return 0 === t2.length || /\s/.test(t2) ? null : /^https?:\/\//i.test(t2) ? t2 : /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t2) ? `https://${t2}` : null;
  };
  e.s(["l", 0, ["application/pdf", "image/png", "image/jpeg", "image/webp"], "h", 0, "Brand guide", "t", 0, ["PDF", "PNG", "JPG"], "c", 0, "brand-guide", "_", 0, "medium", "Z", 0, (e2) => {
    let a = t(e2);
    return a ? `Set up my brand from ${a}` : e2;
  }, "S", 0, t]);
}, 200482, (e) => {
  "use strict";
  var t = e.i(524473), a = e.i(408122), i = e.i(47284);
  let r = { import: { key: "import", agentName: "Import brand", icon: t.mw, label: () => a.X._({ id: "AveONp" }), description: () => a.X._({ id: "pXGZf3" }), pillLabel: () => a.X._({ id: "cxYWn5" }) } }, n = [{ kind: "file", key: i.c, label: () => a.X._({ id: "EEoUl1" }), acceptedMimeTypes: i.l, formatHints: i.t, context: i.h }], l = { key: "brand", agentName: "Brand", label: () => a.X._({ id: "LC0xT_" }), icon: t.mw, placeholder: () => a.X._({ id: "3CjUPK" }), attachmentSlots: () => n, defaultSelection: () => ({ key: "brand", subtask: null }) };
  e.s(["o", 0, r, "q", 0, l]);
}, 263460, (e) => {
  "use strict";
  var t = e.i(745725), a = e.i(875748), i = e.i(293086), r = e.i(978431), n = e.i(322377), l = e.i(699383), s = e.i(951895), o = e.i(107749);
  let c = (e2, t2, a2) => {
    let i2 = e2.findIndex(t2), r2 = e2.filter((e3) => !t2(e3)), n2 = -1 === i2 ? r2.length : i2;
    return [...r2.slice(0, n2), a2, ...r2.slice(n2)];
  }, d = (e2) => "template" === e2.kind || "file" === e2.kind && e2.slotKey === n.o, m = () => ({ draftId: (0, t.t)(), suggestedTemplatesId: (0, t.t)(), prompt: "", selectedSkills: [], attachments: [], preset: null, deepResearch: false, pastedPromptHeuristic: false, planMode: null, pace: "standard", brandId: null, htmlModelConfig: null, submission: null, submitError: null, task: null, imageMode: null, animationMode: "none", route: null, samplePromptId: null, destinationFolder: null, sendRequestId: null, filePickSlotKey: null, sendOnArrival: false }), p = (e2, t2, a2) => e2 === t2 && (0, l.w)(a2) ? null : e2, u = null;
  e.s(["f", 0, (e2) => {
    if (!u || u.workspaceId !== e2) {
      let n2, l2;
      u && (0, s.k)(u.getState().attachments), n2 = (0, a.f)(() => m()), l2 = (e3) => n2.setState((t2) => e3(t2)), u = Object.assign(n2, { workspaceId: e2, actions: { peek: () => n2.getState(), subscribe: (e3) => n2.subscribe(e3), shuffleSuggestedTemplates: () => l2(() => ({ suggestedTemplatesId: (0, t.t)() })), setSelectedSkills: (e3) => l2(() => ({ selectedSkills: (0, o.B)(e3) })), addSelectedSkill: (e3) => {
        let t2 = (0, o.B)(n2.getState().selectedSkills ?? [], [e3]), a2 = (0, o.O)(t2);
        return a2 || (l2(() => ({ selectedSkills: t2 })), null);
      }, setPrompt: (e3) => l2((t2) => ({ prompt: e3, samplePromptId: "" === e3 ? null : t2.samplePromptId, pastedPromptHeuristic: "" !== e3 && t2.pastedPromptHeuristic })), applySamplePrompt: (e3) => l2(() => ({ prompt: e3.prompt, samplePromptId: e3.id })), setDeepResearch: (e3) => l2(() => ({ deepResearch: e3 })), setPastedPromptHeuristic: (e3) => l2((t2) => t2.draftId === e3 ? { pastedPromptHeuristic: true } : {}), setPlanMode: (e3) => l2(() => ({ planMode: e3 })), setPace: (e3) => l2(() => ({ pace: e3 })), setBrandId: (e3) => l2(() => ({ brandId: e3 })), setHtmlModelConfig: (e3) => l2(() => ({ htmlModelConfig: e3 })), addAttachments: (t2, { process: a2 = true } = {}) => {
        a2 && (0, s.T)(t2, e2), l2((e3) => ({ attachments: [...e3.attachments, ...t2] }));
      }, processAttachments: () => (0, s.T)(n2.getState().attachments, e2), removeAttachment: (e3) => {
        (0, s.k)(n2.getState().attachments.filter(({ id: t2 }) => t2 === e3)), l2((t2) => ({ attachments: t2.attachments.filter(({ id: t3 }) => t3 !== e3) }));
      }, replaceDesign: (t2) => {
        (0, s.k)(n2.getState().attachments.filter(d)), (0, s.T)([t2], e2), l2((e3) => ({ attachments: c(e3.attachments, d, t2) }));
      }, replaceGamma: (e3) => l2((t2) => ({ attachments: c(t2.attachments, ({ kind: e4 }) => "gamma" === e4, e3) })), setTask: (e3) => l2((t2) => ({ task: e3, htmlModelConfig: e3?.key === t2.task?.key ? t2.htmlModelConfig : null })), setImageMode: (e3) => l2(() => ({ imageMode: e3 })), setAnimationMode: (e3) => l2(() => ({ animationMode: e3 })), setDestinationFolder: (e3) => l2(() => ({ destinationFolder: e3 })), clearMessage: () => {
        (0, s.k)(n2.getState().attachments), l2(() => ({ prompt: "", selectedSkills: [], attachments: [], samplePromptId: null, pastedPromptHeuristic: false }));
      }, requestSend: () => l2(() => ({ sendRequestId: (0, t.t)() })), requestFilePick: (e3) => l2(() => ({ filePickSlotKey: e3 })), requestSendOnArrival: (e3) => l2(() => ({ sendOnArrival: e3 })), markSubmitted: (e3) => l2(() => ({ ...e3.content, preset: e3.preset, pastedPromptHeuristic: e3.pastedPromptHeuristic ?? false, route: e3.route, samplePromptId: e3.samplePromptId, destinationFolder: e3.destinationFolder, submission: e3, submitError: null })), resetSubmission: () => {
        let { submission: e3 } = n2.getState();
        return e3 ? (n2.setState(m(), true), e3) : null;
      }, cancelSubmit: (e3) => l2((t2) => ({ submission: null, submitError: e3, brandId: p(t2.brandId, t2.submission?.sessionBrandId, e3) })), restore: ({ draftId: e3, content: t2, deepResearch: a2, planMode: i2 = true, pace: n3 = "standard", brandId: s2 = null, sessionBrandId: o2, htmlModelConfig: c2 = null, pastedPromptHeuristic: d2 = false, animationMode: m2, preset: u2, route: _, samplePromptId: f, destinationFolder: g }, k) => l2((l3) => ({ ...t2, ...(0, r.f)(t2, l3), ...m2 ? { animationMode: m2 } : {}, draftId: e3, preset: u2, deepResearch: a2, pastedPromptHeuristic: d2, planMode: i2, pace: n3, brandId: p(s2, o2, k), htmlModelConfig: c2, submission: null, route: _, samplePromptId: f, destinationFolder: g, submitError: k })) } }), (0, i.f)(u);
    }
    return u;
  }]);
}, 293086, 873709, 978431, (e) => {
  "use strict";
  var t = e.i(275316), a = e.i(418755), i = e.i(35585), r = e.i(47284), n = e.i(168898), l = e.i(191788), s = e.i(484772);
  e.s(["Q", 0, 6e4, "m", 0, ({ draftId: e2, prompt: t2, route: a2 }) => {
    let i2 = t2.trim().length > 0, r2 = (0, l.useRef)(i2), n2 = (0, l.useRef)({ draftId: e2, prompt: t2 }), o2 = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
      let t3 = i2 && !r2.current;
      r2.current = i2, t3 && (0, s.Y)({ resume: false, draftId: e2, route: a2 });
    }, [e2, i2, a2]), (0, l.useEffect)(() => {
      let i3 = n2.current;
      if (n2.current = { draftId: e2, prompt: t2 }, i3.draftId !== e2) {
        o2.current = null;
        return;
      }
      if (i3.prompt === t2) return;
      let r3 = Date.now(), l2 = o2.current;
      if (null === l2) {
        o2.current = r3;
        return;
      }
      r3 - l2 >= 6e4 && (o2.current = r3, (0, s.d)({ draftId: e2, route: a2 }));
    }, [e2, t2, a2]);
  }], 873709);
  var o = e.i(990820), c = e.i(134939), d = e.i(498402);
  let m = (e2) => e2.attachments.filter((e3) => "file" === e3.kind).map((e3) => e3.id).join(",");
  e.s(["f", 0, (e2) => {
    let l2 = null;
    return e2.actions.subscribe((s2, p2) => {
      let u, _, f, g;
      if (p2.draftId !== s2.draftId) {
        l2 = null;
        return;
      }
      let k = e2.workspaceId;
      if (true !== t.h.get("harnessSandboxPrewarm") || !k || (u = p2.draftId === s2.draftId, _ = p2.prompt !== s2.prompt || m(p2) !== m(s2), f = s2.prompt.trim().length > 0 || "" !== m(s2), g = null !== s2.submission, !u || !_ || !f || g) || "brand_import" === (0, n.S)(s2.task) && true === t.h.get("harnessBrandImportSizedLaunch")) return;
      let h = Date.now();
      if (null === l2 || h - l2 >= 6e4) {
        let e3, m2, p3, u2, _2, f2;
        l2 = h, (0, o.K)(k, (e3 = (0, i.n)((0, a.R)().getState()).isGammaOrgUser || true === t.h.get("agentCustomModelPicker"), m2 = t.h.get("agentModelPresets.default"), p3 = (0, d.p)({ storedPreset: d._.get(), defaultPreset: (0, c.M)(m2) ? m2 : c.N, canUseCustomPreset: e3, premiumPresetAccess: { high: true } }), u2 = (0, n.f)(s2.task) && e3 && (null !== s2.htmlModelConfig || "custom" === p3), _2 = (0, n.N)(s2.task) ? r._ : u2 ? "custom" : p3, f2 = true === t.h.get("agentPace") && false !== s2.planMode ? s2.pace : "standard", { ...(0, c.M)(_2) ? { powerLevel: _2 } : {}, ..."standard" !== f2 ? { pace: f2 } : {} }));
      }
    });
  }], 293086);
  var p = e.i(107749);
  e.s(["f", 0, (e2, t2) => ({ prompt: t2.prompt && t2.prompt !== e2.prompt ? [e2.prompt, t2.prompt].filter(Boolean).join("\n") : e2.prompt, attachments: [...new Map([...e2.attachments, ...t2.attachments].map((e3) => [e3.id, e3])).values()], selectedSkills: (0, p.B)(e2.selectedSkills ?? [], t2.selectedSkills ?? []) })], 978431);
}, 322377, (e) => {
  "use strict";
  var t = e.i(951895), a = e.i(631137);
  let i = (e2) => e2.filter((e3) => "file" === e3.kind), r = (e2, r2) => {
    let n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
    for (let s of i(e2)) {
      let e3 = (0, a.t)(r2, "file").filter(({ id: e4 }) => !l.has(e4)), i2 = e3.find(({ slotKey: e4 }) => e4 === s.key) ?? (s.explicitOnly ? void 0 : e3.find(({ file: e4, slotKey: a2 }) => void 0 === a2 && s.acceptedMimeTypes.includes((0, t.C)(e4))));
      i2 && (n.set(s.key, i2), l.add(i2.id));
    }
    return n;
  };
  e.s(["o", 0, "design", "N", 0, r, "_", 0, i, "H", 0, (e2, t2) => {
    let i2 = r(e2, t2), n = (0, a.t)(t2, "gamma").length, l = 0;
    return e2.filter((e3) => "gamma" === e3.kind ? l++ >= n : !i2.has(e3.key));
  }]);
}, 19082, 822172, 738869, (e) => {
  "use strict";
  var t = e.i(524473), a = e.i(408122), i = e.i(103104);
  let r = ["restyle", "rework_layouts", "tighten_writing"], n = ["translate", "restyle", "text_to_presentation", "presentation_to_one_pager", "adapt_audience", "split_into_social"], l = ["preserve", "generate", "summarize"], s = ["template"], o = { restyle: { key: "restyle", agentName: "Change the styling", icon: t.Js, label: () => a.X._({ id: "wSSCzh" }), description: () => a.X._({ id: "dtsX0Y" }), fallbackPrompt: () => a.X._({ id: "ADLQoB" }) }, rework_layouts: { key: "rework_layouts", agentName: "Rework the layouts", icon: t.cU, label: () => a.X._({ id: "D4fVN1" }), description: () => a.X._({ id: "ot1I3a" }), fallbackPrompt: () => a.X._({ id: "iHnSkw" }) }, tighten_writing: { key: "tighten_writing", agentName: "Tighten the writing", icon: t.cE, label: () => a.X._({ id: "3b-lxK" }), description: () => a.X._({ id: "5tGCB4" }), fallbackPrompt: () => a.X._({ id: "X2jN98" }) } }, c = { translate: { key: "translate", agentName: "Translate", icon: t.Zm, label: () => a.X._({ id: "pi8x_S" }), description: () => a.X._({ id: "EryU_a", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } }) }, restyle: { key: "restyle", agentName: "Restyle", icon: t.Js, label: () => a.X._({ id: "ObRh1R" }), description: () => a.X._({ id: "rnlf19" }) }, text_to_presentation: { key: "text_to_presentation", agentName: "Text \u2192 presentation", icon: t.tE, label: () => a.X._({ id: "fzomLd" }), description: () => a.X._({ id: "scSvuG" }) }, presentation_to_one_pager: { key: "presentation_to_one_pager", agentName: "Presentation \u2192 one-pager", icon: t.rq, label: () => a.X._({ id: "4HaMDP" }), description: () => a.X._({ id: "KY8xrL" }) }, adapt_audience: { key: "adapt_audience", agentName: "Adapt for a different audience", icon: t.VX, label: () => a.X._({ id: "eS_W2t" }), description: () => a.X._({ id: "-qkYLo" }) }, split_into_social: { key: "split_into_social", agentName: "Split into a social carousel", icon: t.ut, label: () => a.X._({ id: "lAK9RE" }), description: () => a.X._({ id: "NyxlfN" }) } }, d = { preserve: { key: "preserve", agentName: "Preserve - Keep the exact text provided, laid out as written", icon: t.yG, label: () => a.X._({ id: "c0sF7y" }), description: () => a.X._({ id: "XQ3ILf" }) }, generate: { key: "generate", agentName: "Generate - Expand the notes or outline provided into content", icon: t.$O, label: () => a.X._({ id: "ziAjHi" }), description: () => a.X._({ id: "OBq04O" }) }, summarize: { key: "summarize", agentName: "Summarize - Condense the long document provided", icon: t.rq, label: () => a.X._({ id: "F1nkJm" }), description: () => a.X._({ id: "Us_ChR" }) } }, m = ["infographic", "poster", "social_post", "diagram", "logo", "team_structure", "invite", "calendar"], p = { infographic: { key: "infographic", agentName: "Infographic", icon: t.UP, defaultAspectRatio: "4:5", label: () => a.X._({ id: "uSFHsO" }), description: () => a.X._({ id: "wiIeqI" }) }, poster: { key: "poster", agentName: "Poster", icon: t.NZ, defaultAspectRatio: "3:4", label: () => a.X._({ id: "d62Stt" }), description: () => a.X._({ id: "TbBv9o" }) }, diagram: { key: "diagram", agentName: "Diagram", icon: t.ag, defaultAspectRatio: "4:3", label: () => a.X._({ id: "i-ShMB" }), description: () => a.X._({ id: "Ehw_DW" }) }, team_structure: { key: "team_structure", agentName: "Team structure", icon: t.rP, defaultAspectRatio: "16:9", label: () => a.X._({ id: "lgMW47" }), description: () => a.X._({ id: "R40geU" }) }, social_post: { key: "social_post", agentName: "Social media post", icon: t.MQ, defaultAspectRatio: "4:5", label: () => a.X._({ id: "taWubD" }), description: () => a.X._({ id: "ffBxIh" }) }, logo: { key: "logo", agentName: "Logo", icon: t.ic, defaultAspectRatio: "1:1", label: () => a.X._({ id: "iG7KNr" }), description: () => a.X._({ id: "ZTWiH_" }) }, invite: { key: "invite", agentName: "Invite", icon: t.m_, defaultAspectRatio: "4:5", label: () => a.X._({ id: "MFKlMB" }), description: () => a.X._({ id: "hmdukI" }) }, calendar: { key: "calendar", agentName: "Calendar & schedule", icon: t.ju, defaultAspectRatio: "16:9", label: () => a.X._({ id: "eOlz1W" }), description: () => a.X._({ id: "Td7zVn" }) } }, u = { template: { key: "template", agentName: "Import a workspace template", icon: t.tE, label: () => a.X._({ id: "CbV3yL" }), description: () => a.X._({ id: "R112I8" }), pillLabel: () => a.X._({ id: "A5hiCy" }) } };
  e.s(["M", 0, o, "D", 0, p, "v", 0, u, "l", 0, c, "m", 0, d, "E", 0, () => r.map((e2) => o[e2]), "G", 0, () => m.map((e2) => p[e2]), "F", 0, () => s.map((e2) => u[e2]), "Y", 0, () => n.map((e2) => c[e2]), "L", 0, () => l.map((e2) => d[e2])], 19082);
  let _ = ["image/png", "image/jpeg", "image/gif", "image/webp"], f = (e2) => ({ slot: { kind: "file", key: e2.key, label: e2.label, acceptedMimeTypes: _, formatHints: [], context: e2.context, explicitOnly: true, hidden: true, badgeIcon: e2.icon }, icon: e2.icon, description: e2.description }), g = [f({ key: "style_reference", context: "Style reference \u2014 use only its style; the subject comes from the prompt", icon: t.Js, label: () => a.X._({ id: "8ZMqa9" }), description: () => a.X._({ id: "zfNn_0" }) }), f({ key: "character_reference", context: "Character reference \u2014 put this person or object into the new image, likeness kept recognizable", icon: t.R6, label: () => a.X._({ id: "fPH7qv" }), description: () => a.X._({ id: "7m6W3A" }) }), f({ key: "content_reference", context: "Content reference \u2014 reuse its objects and elements in the new image", icon: t.t$, label: () => a.X._({ id: "VU3YTx" }), description: () => a.X._({ id: "qQglou" }) })], k = g.map(({ slot: e2 }) => e2);
  e.s(["i", 0, g, "y", 0, k], 822172), e.s(["x", 0, "1:1", "c", 0, 3, "O", 0, ["1:1", "16:9", "4:3", "3:4", "4:5", "9:16"], "j", 0, [1, 2, 3, 4]], 738869);
}, 168898, (e) => {
  "use strict";
  var t = e.i(524473), a = e.i(408122), i = e.i(103104), r = e.i(979928), n = e.i(19082), l = e.i(822172), s = e.i(738869), o = e.i(837075), c = e.i(200482);
  let d = [], m = { key: "create_presentation", agentName: "Presentation", label: () => a.X._({ id: "FOoDGS" }), icon: r.m.deck.icon, placeholder: () => a.X._({ id: "VToOQH" }), attachmentSlots: () => d, defaultSelection: () => ({ key: "create_presentation" }) }, p = { key: "create_document", agentName: "Document", label: () => a.X._({ id: "7Zdnlq" }), icon: r.m.document.icon, placeholder: () => a.X._({ id: "bl_MsF" }), attachmentSlots: () => d, defaultSelection: () => ({ key: "create_document" }) }, u = { key: "create_webpage", agentName: "Webpage", label: () => a.X._({ id: "YVokw8" }), icon: r.m.webpage.icon, placeholder: () => a.X._({ id: "zjvGFA" }), attachmentSlots: () => d, defaultSelection: () => ({ key: "create_webpage" }) }, _ = { key: "create_social", agentName: "Social carousel", label: () => a.X._({ id: "1eMre1" }), icon: r.m.social.icon, placeholder: () => a.X._({ id: "ohRmIB" }), attachmentSlots: () => d, defaultSelection: () => ({ key: "create_social" }) }, f = { key: "create_image", agentName: "Image", label: () => a.X._({ id: "hG89Ed" }), icon: t.t$, placeholder: () => a.X._({ id: "M6838v" }), attachmentSlots: () => l.y, defaultSelection: () => ({ key: "create_image", aspectRatio: s.x, variants: s.c, subtask: null }) }, g = { key: "create_html_experimental", agentName: "HTML page", label: () => a.X._({ id: "FBknns" }), icon: t.dL, placeholder: () => a.X._({ id: "qlFdwN" }), attachmentSlots: () => d, defaultSelection: () => ({ key: "create_html_experimental" }) }, k = { key: "transform_text", agentName: "Transform text", label: () => a.X._({ id: "vUNaW8" }), icon: t.Ub, placeholder: () => a.X._({ id: "56WMOO" }), attachmentSlots: () => [{ kind: "file", key: "document", label: () => a.X._({ id: "Hfe2fU" }), acceptedMimeTypes: o.Z, formatHints: o.d }], defaultSelection: () => ({ key: "transform_text", subtask: null }) }, h = { key: "beautify", agentName: "Beautify a file", label: () => a.X._({ id: "NWtY-w" }), icon: t.zt, placeholder: () => a.X._({ id: "sApCi_" }), attachmentSlots: () => [{ kind: "file", key: "document", label: () => a.X._({ id: "Hfe2fU" }), acceptedMimeTypes: o.Z, formatHints: o.T }], defaultSelection: () => ({ key: "beautify", subtask: null }) }, b = (e2) => ({ kind: "gamma", key: "gamma", label: e2 }), y = { key: "remix", agentName: "Create from an existing gamma", label: () => a.X._({ id: "pbyT4b", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } }), icon: t.NG, placeholder: () => a.X._({ id: "z2ABxw" }), attachmentSlots: () => [b(() => a.X._({ id: "E_qjf9", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } }))], defaultSelection: () => ({ key: "remix", subtask: null }) }, T = { key: "edit_gamma", agentName: "Edit a gamma", label: () => a.X._({ id: "hEB80J", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } }), icon: t.il, placeholder: () => a.X._({ id: "WKfbix" }), attachmentSlots: () => [b(() => a.X._({ id: "E_qjf9", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } }))], defaultSelection: () => ({ key: "edit_gamma" }) }, E = "document", A = [{ kind: "file", key: E, label: () => a.X._({ id: "Hfe2fU" }), acceptedMimeTypes: o.Z, formatHints: o.T }], S = [{ kind: "file", key: E, label: () => a.X._({ id: "LbIbgd" }), acceptedMimeTypes: o.Z, formatHints: o.T, context: "Workspace template to import" }], I = { create_presentation: m, create_document: p, create_webpage: u, create_social: _, create_image: f, create_html_experimental: g, transform_text: k, beautify: h, remix: y, edit_gamma: T, import_file: { key: "import_file", agentName: "Import a file", label: () => a.X._({ id: "l3s5ri" }), icon: t.$Q, placeholder: ({ subtask: e2 }) => {
    switch (e2) {
      case "template":
        return a.X._({ id: "Sb5y4a" });
      case null:
        return a.X._({ id: "E5XrXY" });
    }
  }, attachmentSlots: ({ subtask: e2 }) => {
    switch (e2) {
      case "template":
        return S;
      case null:
        return A;
    }
  }, defaultSelection: () => ({ key: "import_file", subtask: null }) }, brand: c.q }, X = { create_html_experimental: "htmlGeneration", brand: "brandImport", create_webpage: "webpageEntry" }, N = (e2) => I[e2.key], C = (e2) => e2?.key === "brand";
  e.s(["k", 0, ["create_presentation", "create_document", "create_webpage", "create_social", "create_image", "create_html_experimental", "transform_text", "beautify", "remix", "edit_gamma", "import_file", "brand"], "n", 0, { model: "claude-opus-5-5", thinkingLevel: "medium" }, "M", 0, E, "S", 0, (e2) => e2?.key === "create_html_experimental" ? e2.supergamma ? void 0 : "create_html_experimental" : C(e2) && (e2.subtask ?? "import") === "import" ? "brand_import" : void 0, "b", 0, (e2) => I[e2], "T", 0, (e2) => e2?.key === "create_html_experimental" && e2.supergamma ? "html_supergamma" : void 0, "N", 0, C, "O", 0, (e2, t2) => {
    let a2 = X[e2];
    return void 0 === a2 || t2[a2];
  }, "q", 0, (e2) => void 0 !== X[e2], "f", 0, (e2) => e2?.key === "create_html_experimental", "t", 0, (e2) => e2 ? I[e2.key] : null, "E", 0, (e2) => N(e2).attachmentSlots(e2), "u", 0, (e2) => {
    switch (e2) {
      case "create_presentation":
        return "deck";
      case "create_document":
        return "document";
      case "create_webpage":
        return "webpage";
      case "create_social":
        return "social";
      default:
        return null;
    }
  }, "X", 0, (e2) => {
    switch (e2.key) {
      case "create_presentation":
        return a.X._({ id: "dE8atT" });
      case "create_document":
        return a.X._({ id: "tr8iL5" });
      case "create_webpage":
        return a.X._({ id: "7VCt05" });
      case "create_social":
        return a.X._({ id: "TU-8IV" });
      case "create_image":
        return a.X._({ id: "X1B_sP" });
      case "create_html_experimental":
        return a.X._({ id: "7qvgsY" });
      case "transform_text":
        return a.X._({ id: "vTZpJe" });
      case "beautify":
        return e2.subtask ? n.M[e2.subtask].fallbackPrompt() : a.X._({ id: "e2pwZo" });
      case "remix":
        return a.X._({ id: "5asYEj", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } });
      case "edit_gamma":
        return a.X._({ id: "iGzFje", values: { GAMMA_ARTIFACT_PROPER_NOUN: i.rS } });
      case "brand":
        return a.X._({ id: "MwDUxX" });
      case "import_file":
        switch (e2.subtask) {
          case "template":
            return a.X._({ id: "1XhOks" });
          case null:
            return a.X._({ id: "Ee_pso" });
        }
    }
  }, "_", 0, (e2) => N(e2).placeholder(e2)]);
}, 837075, (e) => {
  "use strict";
  let t = e.i(815408).O;
  e.s(["Z", 0, t, "T", 0, ["PPTX", "DOCX", "PDF"], "d", 0, ["TXT", "DOCX", "PDF"]]);
}, 460596, (e) => {
  "use strict";
  e.s(["U", 0, "Upgrade this gamma to Gamma 5", "h", 0, "Upgrade this template to Gamma 5", "E", 0, (e2 = "") => /^(?:upgrade|rebuild) this (?:template|gamma) to Gamma 5$/i.test(e2.trim())]);
}, 706225, 852647, (e) => {
  "use strict";
  var t = e.i(408122), a = e.i(203828), i = e.i(191788), r = e.i(105725), n = e.i(857105), l = e.i(468738), s = e.i(78387), o = e.i(939317), c = e.i(631137), d = e.i(200482), m = e.i(322377), p = e.i(168898), u = e.i(460596), _ = e.i(124896), f = e.i(418755), g = e.i(35585), k = e.i(263460);
  let h = () => {
    let e2 = (0, f.g)(g.m) ?? null;
    return (0, k.f)(e2);
  }, b = (e2) => (0, _.f)(h(), e2), y = () => h().actions;
  e.s(["n", 0, b, "h", 0, y], 852647);
  var T = e.i(440975);
  let E = "/agents";
  e.s(["f", 0, () => {
    let e2 = (0, l.T)(), _2 = (0, a.useRouter)(), f2 = y(), g2 = b((e3) => e3.draftId), k2 = (0, r.$)();
    (0, i.useEffect)(() => {
      k2 && _2.prefetch(E);
    }, [k2, _2]);
    let h2 = (0, i.useCallback)(async ({ replace: e3 = false } = {}) => {
      if (!(e3 ? await _2.replace(E) : await _2.push(E))) throw Error("Could not open the chat");
    }, [_2]), A = (0, i.useCallback)(async (e3) => {
      f2.setDestinationFolder(e3), await h2();
    }, [f2, h2]), S = (0, i.useCallback)(async ({ fileId: e3, name: a2, thumbnailUrl: i2, brandId: r2 }, l2) => {
      let s2 = (0, T.F)(e3);
      r2 && f2.setBrandId(r2), f2.replaceDesign((0, c.V)({ templateRef: s2, name: a2 ?? t.X._({ id: "wja8aL" }), thumbnailUrl: i2 })), (0, n.k)({ kind: "template", draftId: g2, templateType: (0, n.g)(s2), surface: "templatePreview" }), await h2(l2);
    }, [f2, g2, h2]), I = (0, i.useCallback)(async (e3) => {
      f2.setPrompt(u.h), await S(e3);
    }, [f2, S]), X = (0, i.useCallback)(async ({ fileId: e3, pageId: a2, name: i2, thumbnailUrl: r2 }, l2) => {
      f2.replaceGamma((0, c.G)({ gammaRef: (0, o.R)(e3, a2), name: i2 ?? t.X._({ id: "wja8aL" }), thumbnailUrl: r2 })), f2.setTask({ key: "remix", subtask: null }), (0, n.k)({ kind: "gamma", draftId: g2, task: "remix", surface: "remix" }), await h2(l2);
    }, [f2, g2, h2]), N = (0, i.useCallback)(async ({ fileId: e3, pageId: a2, name: i2, thumbnailUrl: r2 }) => {
      f2.replaceGamma((0, c.G)({ gammaRef: (0, o.R)(e3, a2), name: i2 ?? t.X._({ id: "wja8aL" }), thumbnailUrl: r2 })), f2.setTask(null), f2.setPrompt(u.U), (0, n.k)({ kind: "gamma", draftId: g2, task: null, surface: "upgrade" }), await h2();
    }, [f2, g2, h2]), C = (0, i.useCallback)(async () => {
      let e3 = f2.peek(), t2 = { key: "import_file", subtask: "template" }, a2 = (0, m.N)((0, p.E)(t2), e3.attachments).get(p.M);
      a2 && f2.removeAttachment(a2.id), f2.setTask(t2), f2.requestFilePick(p.M);
      try {
        await h2();
      } catch (t3) {
        throw f2.requestFilePick(null), a2 && f2.addAttachments([a2]), f2.setTask(e3.task), t3;
      }
    }, [f2, h2]), P = (0, i.useRef)(0);
    return { enabled: k2, startBrandImport: (0, i.useCallback)(async () => {
      P.current += 1;
      let t2 = P.current;
      f2.clearMessage(), f2.setTask({ key: d.q.key, subtask: "import", entryPoint: "brand_dashboard" }), e2?.track(s.o.AGENT_ENTRY_TASK_SELECTED, { draftId: g2, task: d.q.key }), f2.requestSendOnArrival(true);
      try {
        await h2();
      } catch (e3) {
        if (P.current !== t2) return;
        throw f2.requestSendOnArrival(false), e3;
      }
    }, [f2, e2, g2, h2]), startTemplateImport: C, startCreateInFolder: A, startFromTemplate: S, startTemplateUpgrade: I, startRemix: X, startGammaUpgrade: N };
  }], 706225);
}, 440975, 338079, 603844, 588956, (e) => {
  "use strict";
  e.i(709366);
  var t = e.i(114178);
  e.s(["f", () => t.o], 338079);
  var t = t, a = t;
  e.s(["f", () => a.s], 603844);
  var a = t, i = t, r = t;
  e.s(["f", () => r.i], 588956);
  var r = t, n = e.i(275885);
  (0, i.c)(() => (0, n.T)("Malformed template reference in persisted session data", "warning"));
  let l = "gamma:file:", s = (e2) => {
    let t2 = (0, a.s)(e2).base;
    return t2.startsWith(l) && t2.slice(l.length).split(":")[0] || null;
  };
  function o(e2) {
    if (null === e2) return e2;
    let i2 = s(e2 = (0, a.s)(e2).base);
    if (null !== i2) return i2;
    if (!(0, t.o)(e2)) return e2;
    let n2 = e2.slice(r.i.length), l2 = n2.indexOf(":");
    return l2 <= 0 || l2 === n2.length - 1 ? e2 : n2.slice(l2 + 1);
  }
  e.s(["y", 0, (e2) => {
    let t2 = (0, a.s)(e2).base;
    return t2 ? t2.startsWith("gamma:") ? [t2] : [`${r.i}standard:${t2}`, `${r.i}workspace:${t2}`] : [];
  }, "S", 0, (e2, i2) => {
    if (null == i2 || "" === i2 || !(i2 = (0, a.s)(i2).base)) return false;
    let r2 = e2.ari ? (0, a.s)(e2.ari).base : null;
    if (null != r2 && r2 === i2) return true;
    let n2 = s(i2);
    return null !== n2 ? null != e2.ari && s(e2.ari) === n2 : null != e2.ari && (0, t.o)(i2) ? r2 === i2 : e2.id === i2 || e2.id === o(i2);
  }, "H", 0, s, "m", 0, (e2, t2) => {
    if (e2 = e2 ? (0, a.s)(e2).base : e2, t2 = t2 ? (0, a.s)(t2).base : t2, "" === e2 || "" === t2) return false;
    if (e2 === t2) return true;
    if (null === e2 || null === t2) return false;
    let i2 = e2.startsWith("gamma:"), r2 = t2.startsWith("gamma:");
    if (i2 && r2) {
      let a2 = s(e2), i3 = s(t2);
      return null !== a2 && null !== i3 && a2 === i3;
    }
    return o(e2) === o(t2);
  }, "D", 0, o, "M", 0, (e2) => e2.ari ?? e2.id, "L", 0, (e2) => {
    if ((e2 = (0, a.s)(e2).base).startsWith(l)) return "gamma";
    if (!(0, t.o)(e2)) return null;
    let i2 = e2.slice(r.i.length).split(":")[0];
    return "standard" === i2 || "workspace" === i2 ? i2 : null;
  }, "F", 0, (e2) => `${r.i}workspace:${e2}`], 440975);
}, 857105, (e) => {
  "use strict";
  var t = e.i(440975), a = e.i(430378), i = e.i(78387);
  e.s(["g", 0, (e2) => {
    let a2 = (0, t.L)(e2);
    return "gamma" === a2 ? null : a2;
  }, "k", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_ATTACHMENT_ADDED, e2);
  }, "_", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_ATTACHMENT_REMOVED, e2);
  }]);
}, 484772, (e) => {
  "use strict";
  var t = e.i(191788), a = e.i(430378), i = e.i(78387);
  e.s(["i", 0, { Create: "/create", Generate: "/create/generate", Paste: "/create/paste", Import: "/create/import", GenerateV3: "/generate-v3", Remix: "/remix", Agents: "/agents", Home: "/", Onboarding: "/onboarding" }, "n", 0, { Card: "card", AcceptedPlaceholder: "accepted-placeholder" }, "P", 0, { Gen3Suggestions: "gen3Suggestions", Gen2ExamplePrompts: "gen2ExamplePrompts" }, "N", 0, (e2, t2) => 0 === t2 ? "success" : 0 === e2 ? "failed" : "partially-failed", "U", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_COMPOSER_VIEWED, e2);
  }, "d", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_DRAFT_ACTIVE, e2);
  }, "Y", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_DRAFT_STARTED, e2);
  }, "V", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_SEND_CLICKED, e2);
  }, "$", 0, (e2) => {
    a.f?.track(i.o.AGENT_ENTRY_SEND_FAILED, e2);
  }, "t", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_ADD_CONTEXT_CLICKED, e2);
  }, "H", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_AGENT_COLLAPSED, e2);
  }, "y", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_AGENT_EXPANDED, e2);
  }, "A", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_AGENT_SESSION_STARTED, e2);
  }, "W", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_ASK_USER_QUESTIONS_ASKED, e2);
  }, "O", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_ASK_USER_QUESTIONS_RESOLVED, e2);
  }, "c", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_ATTACHMENT_COMPLETED, e2);
  }, "X", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_ATTACHMENT_STARTED, e2);
  }, "K", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_OUTLINE_GENERATED, e2);
  }, "e", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_SAMPLE_PROMPT_CLICKED, e2);
  }, "Z", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_SAMPLE_PROMPTS_SHOWN, e2);
  }, "l", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_SUGGESTED_PROMPT_CLICKED, e2);
  }, "D", 0, (e2) => {
    a.f?.track(i.o.AI_DOC_CREATION_VIEW_OUTLINE_CLICKED, e2);
  }, "I", 0, (e2) => {
    let r = (0, t.useRef)(false);
    (0, t.useEffect)(() => {
      e2 && !r.current && (r.current = true, a.f?.track(i.o.AI_DOC_CREATION_SURFACE_VIEWED, e2));
    }, [e2]);
  }]);
}, 741710, (e, t, a) => {
  "use strict";
  Object.defineProperty(a, "__esModule", { value: true }), a.getFileVersion = void 0, a.getFileVersion = (e2) => "aurora" === e2.contentType || e2.canvasCards ? "gamma5" : "classic";
}, 340354, (e, t, a) => {
  "use strict";
  Object.defineProperty(a, "__esModule", { value: true }), a.ACCEPTED_UPLOAD_EXTENSIONS = a.isAcceptedUploadMimeType = a.ACCEPTED_UPLOAD_MIME_TYPES = void 0, a.ACCEPTED_UPLOAD_MIME_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml", "image/heic", "image/heif", "image/tiff", "image/bmp", "image/avif", "application/pdf", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.openxmlformats-officedocument.presentationml.template", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel", "text/plain", "text/markdown", "text/html", "text/css", "text/csv", "application/json", "application/xml", "application/javascript", "font/ttf", "font/otf"];
  let i = new Set(a.ACCEPTED_UPLOAD_MIME_TYPES);
  a.isAcceptedUploadMimeType = (e2) => i.has(e2), a.ACCEPTED_UPLOAD_EXTENSIONS = [".md", ".markdown"];
}]);
