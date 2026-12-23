(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[8535], { 2669: () => {
}, 7908: (e, t, a) => {
  "use strict";
  a.d(t, { $Q: () => s, FV: () => o, X1: () => d, YL: () => c, ik: () => i, j4: () => n, qp: () => r, tW: () => u, ui: () => l });
  let r = "ai-illustrate-session-dto", n = [{ value: "infographic", label: "Infographic", shortLabel: "Infographic" }, { value: "poster", label: "Poster", shortLabel: "Poster" }, { value: "graphical_abstract", label: "Graphical Abstract", shortLabel: "GA" }], l = [{ value: "1:1", label: "1:1", width: 48, height: 48 }, { value: "4:3", label: "4:3", width: 48, height: 36 }, { value: "3:4", label: "3:4", width: 36, height: 48 }, { value: "3:2", label: "3:2", width: 48, height: 32 }, { value: "2:3", label: "2:3", width: 32, height: 48 }, { value: "16:9", label: "16:9", width: 56, height: 32 }, { value: "9:16", label: "9:16", width: 32, height: 56 }, { value: "5:2", label: "5:2", width: 56, height: 22 }, { value: "2:1", label: "2:1", width: 56, height: 28 }, { value: "13:7", label: "13:7", width: 56, height: 30 }, { value: "11:10", label: "11:10", width: 48, height: 44 }], i = [{ value: "flat", label: "Flat Illustration" }, { value: "isometric", label: "Isometric 3D" }, { value: "photorealistic", label: "Photorealistic" }], s = [{ value: "gpt-image-2", label: "GPT Image 2" }], o = { message: "", visual_type: n[0].value, aspect_ratio: l[1].value, illustration_style: i[0].value, model: s[0].value }, c = { svg: "SVG", pptx: "PowerPoint (.pptx)", png: "PNG" }, d = { edit: "Tell us what you would like to change. Describe anything you want to add, remove, or edit in the image.", create: "Describe the scientific concept your visual should communicate. Add a document to provide context." }, u = [{ visualType: "graphical_abstract", message: "Create a graphical abstract on " }, { visualType: "infographic", message: "Create an infographic on " }, { visualType: "poster", message: "Create a poster on " }];
}, 8679: (e) => {
  e.exports = { Container: "mtg-reference-search_Container__IvXhX", InputGroup: "mtg-reference-search_InputGroup__RCxtm", Chip: "mtg-reference-search_Chip__FbEoi", SearchIcon: "mtg-reference-search_SearchIcon__wGy0_", Chips: "mtg-reference-search_Chips__wjja_", SearchButtonWrapper: "mtg-reference-search_SearchButtonWrapper__63fLq", ChipRemove: "mtg-reference-search_ChipRemove__wWVBQ", Input: "mtg-reference-search_Input__wJnJk", Positioner: "mtg-reference-search_Positioner__NTFe8", Popup: "mtg-reference-search_Popup__lz6Ve", Item: "mtg-reference-search_Item__68k7k", ItemText: "mtg-reference-search_ItemText__gUF4n", ItemIndicator: "mtg-reference-search_ItemIndicator__IASoL", Empty: "mtg-reference-search_Empty___x0DC" };
}, 26333: (e, t, a) => {
  "use strict";
  a.d(t, { G4: () => m, Hr: () => p, Ht: () => h, SQ: () => d, _2: () => u, lh: () => g, mB: () => f, rI: () => o, ty: () => c });
  var r = a(80263), n = a(34374), l = a(53239), i = a(77651), s = a(31285);
  function o(e2) {
    let { ...t2 } = e2;
    return (0, r.jsx)(n.bL, { "data-slot": "dropdown-menu", ...t2 });
  }
  a(2669);
  let c = l.forwardRef((e2, t2) => (0, r.jsx)(n.l9, { ref: t2, "data-slot": "dropdown-menu-trigger", ...e2 }));
  function d(e2) {
    let { className: t2, align: a2 = "start", sideOffset: l2 = 4, ...i2 } = e2;
    return (0, r.jsx)(n.ZL, { children: (0, r.jsx)(n.UC, { "data-slot": "dropdown-menu-content", sideOffset: l2, align: a2, className: (0, s.cn)("dropdown-menu-content", t2), ...i2 }) });
  }
  function u(e2) {
    let { className: t2, inset: a2, variant: l2 = "default", ...i2 } = e2;
    return (0, r.jsx)(n.q7, { "data-slot": "dropdown-menu-item", "data-inset": a2, "data-variant": l2, className: (0, s.cn)("dropdown-menu-item", t2), ...i2 });
  }
  function m(e2) {
    let { className: t2, inset: a2, variant: l2 = "default", ...i2 } = e2;
    return (0, r.jsx)(n.q7, { "data-slot": "dropdown-menu-box", "data-inset": a2, "data-variant": l2, className: (0, s.cn)("dropdown-menu-box", t2), ...i2 });
  }
  function p(e2) {
    let { ...t2 } = e2;
    return (0, r.jsx)(n.z6, { "data-slot": "dropdown-menu-radio-group", ...t2 });
  }
  function h(e2) {
    let { className: t2, children: a2, inset: l2, ...o2 } = e2;
    return (0, r.jsxs)(n.hN, { "data-slot": "dropdown-menu-radio-item", "data-inset": l2, className: (0, s.cn)("dropdown-menu-radio-item", t2), ...o2, children: [(0, r.jsx)("span", { className: "pointer-events-none absolute right-2 flex items-center justify-center", "data-slot": "dropdown-menu-radio-item-indicator", children: (0, r.jsx)(n.VF, { children: (0, r.jsx)(i.I, { name: "check", variant: "regular" }) }) }), a2] });
  }
  function g(e2) {
    let { className: t2, children: a2, inset: l2, ...i2 } = e2;
    return (0, r.jsx)(n.hN, { "data-slot": "dropdown-menu-radio-box", "data-inset": l2, className: (0, s.cn)("dropdown-menu-radio-box", t2), ...i2, children: a2 });
  }
  function f(e2) {
    let { className: t2, ...a2 } = e2;
    return (0, r.jsx)(n.wv, { "data-slot": "dropdown-menu-separator", className: (0, s.cn)("dropdown-menu-separator", t2), ...a2 });
  }
  c.displayName = "DropdownMenuTrigger";
}, 30910: (e, t, a) => {
  "use strict";
  a.d(t, { l: () => ev });
  var r = a(80263), n = a(470), l = a(53646), i = a(39382);
  async function s(e2, t2, a2) {
    if ((0, l.R)("CloudFront-Access") === a2) return;
    let r2 = localStorage.getItem(t2);
    try {
      let t3 = await fetch("".concat(e2, "/auth/cdn-token"), { method: "POST", headers: { "X-Host": (0, i.y)(), Authorization: "Bearer ".concat(r2) }, redirect: "follow", credentials: "include" });
      if (!t3.ok) return;
      await t3.text();
    } catch (e3) {
    }
  }
  var o = a(78773), c = a(53239), d = a(78370);
  let u = () => {
    let { NEXT_PUBLIC_AI_ILLUSTRATE_API_AGENT: e2 } = (0, n.v)(), { aiIllustrateApiClient: t2 } = (0, d.p)(), a2 = (0, c.useCallback)(async () => await t2.post("/sessions?type=agent", { agent_id: e2 }), [t2, e2]);
    return (0, o.useMutation)({ mutationFn: a2, retry: false });
  };
  var m = a(53939), p = a(40744), h = a(22102), g = a(80649), f = a(78407), x = a(65e3), y = a(69794), b = a(77651), v = a(21562), w = a(58973), _ = a(50692), j = a(16669), C = a(85753), I = a(84392), k = a(48883), D = a(7908);
  async function N(e2, t2, a2) {
    let r2 = new FormData();
    return r2.append("session_id", t2.session_id), r2.append("filename", t2.filename), r2.append("size_bytes", String(t2.size_bytes)), e2.post("/document-upload/prepare", r2, { signal: a2 });
  }
  async function S(e2, t2, a2) {
    let r2 = await fetch(e2, { method: "PUT", headers: { "Content-Type": t2.type || "application/octet-stream" }, body: t2, signal: a2 });
    if (!r2.ok) throw Error("S3 upload failed: ".concat(r2.status, " ").concat(r2.statusText));
  }
  async function P(e2, t2, a2) {
    let r2 = new FormData();
    return r2.append("document_id", t2), e2.post("/document-upload/service-upload", r2, { signal: a2 });
  }
  async function E(e2, t2, a2) {
    let r2 = Date.now() + 9e5;
    for (; !a2.aborted; ) {
      let n2 = new FormData();
      n2.append("document_id", t2);
      let l2 = await e2.post("/document-upload/status", n2, { signal: a2 });
      if ("completed" === l2.status) return;
      if ("failed" === l2.status) throw Error("Document processing failed");
      if (Date.now() + 3e3 > r2) throw Error("Document processing timed out after ".concat(900, "s"));
      await (function(e3, t3) {
        return new Promise((e4, a3) => {
          if (t3.aborted) return void a3(new DOMException("Aborted", "AbortError"));
          let r3 = setTimeout(e4, 3e3);
          t3.addEventListener("abort", () => {
            clearTimeout(r3), a3(new DOMException("Aborted", "AbortError"));
          }, { once: true });
        });
      })(0, a2);
    }
    throw new DOMException("Aborted", "AbortError");
  }
  async function R(e2, t2, a2) {
    let r2 = await N(e2, t2, a2);
    await S(r2.presigned_url, t2.file, a2);
    let n2 = await P(e2, r2.document_id, a2);
    return await E(e2, r2.document_id, a2), { document_id: n2.document_id, s3_key: r2.s3_key };
  }
  async function T(e2, t2, a2) {
    let r2 = new FormData();
    return r2.append("session_id", t2.session_id), r2.append("filename", t2.filename), r2.append("size_bytes", String(t2.size_bytes)), e2.post("/reference-image-upload/prepare", r2, { signal: a2 });
  }
  async function A(e2, t2, a2) {
    let r2 = await fetch(e2, { method: "PUT", headers: { "Content-Type": t2.type || "application/octet-stream" }, body: t2, signal: a2 });
    if (!r2.ok) throw Error("S3 upload failed: ".concat(r2.status, " ").concat(r2.statusText));
  }
  async function L(e2, t2, a2) {
    let r2 = new FormData();
    return r2.append("image_id", t2), e2.post("/reference-image-upload/complete", r2, { signal: a2 });
  }
  async function H(e2, t2, a2) {
    let r2 = await T(e2, t2, a2);
    return await A(r2.presigned_url, t2.file, a2), { image_id: (await L(e2, r2.image_id, a2)).image_id, s3_key: r2.s3_key };
  }
  let M = [0.92, 0.8, 0.6, 0.4, 0.2], z = { "image/jpeg": "jpg", "image/webp": "webp" };
  async function B(e2) {
    if ("function" == typeof createImageBitmap) {
      let t3 = await createImageBitmap(e2);
      return { bitmap: t3, width: t3.width, height: t3.height, cleanup: () => t3.close() };
    }
    let t2 = URL.createObjectURL(e2);
    try {
      let e3 = new Image();
      return await new Promise((a2, r2) => {
        e3.onload = () => a2(), e3.onerror = () => r2(Error("Failed to decode image")), e3.src = t2;
      }), { bitmap: e3, width: e3.naturalWidth, height: e3.naturalHeight, cleanup: () => URL.revokeObjectURL(t2) };
    } catch (e3) {
      throw URL.revokeObjectURL(t2), e3;
    }
  }
  async function U(e2, t2) {
    var a2, r2, n2, l2;
    let i2, s2 = null != (a2 = null == t2 ? void 0 : t2.maxBytes) ? a2 : 2097152, o2 = null != (r2 = null == t2 ? void 0 : t2.maxDimension) ? r2 : 2048, c2 = null != (n2 = null == t2 ? void 0 : t2.qualitySteps) ? n2 : M, d2 = ".webp" === (l2 = e2.name).toLowerCase().substring(l2.lastIndexOf(".")) ? "image/webp" : "image/jpeg";
    try {
      i2 = await B(e2);
    } catch (e3) {
      return { ok: false, reason: "decode_failed" };
    }
    try {
      let { bitmap: t3, width: a3, height: r3 } = i2, n3 = Math.min(1, o2 / Math.max(a3, r3)), l3 = null;
      for (let i3 = 0; i3 <= 4; i3++) {
        let i4 = Math.round(a3 * n3), o3 = Math.round(r3 * n3), u2 = (function(e3, t4, a4) {
          let r4 = document.createElement("canvas");
          r4.width = t4, r4.height = a4;
          let n4 = r4.getContext("2d");
          if (!n4) throw Error("Failed to get canvas context");
          return n4.fillStyle = "#ffffff", n4.fillRect(0, 0, t4, a4), n4.drawImage(e3, 0, 0, t4, a4), r4;
        })(t3, i4, o3);
        for (let t4 of c2) {
          let a4 = await (function(e3, t5, a5) {
            return Promise.race([new Promise((r4) => {
              e3.toBlob((e4) => r4(e4), t5, a5);
            }), new Promise((e4) => setTimeout(() => e4(null), 5e3))]);
          })(u2, d2, t4);
          if (a4 && ((!l3 || a4.size < l3.size) && (l3 = a4), a4.size <= s2)) return { ok: true, file: new File([a4], (function(e3, t5) {
            var a5;
            let r4 = null != (a5 = z[t5]) ? a5 : "jpg", n4 = e3.lastIndexOf("."), l4 = n4 > 0 ? e3.substring(0, n4) : e3;
            return "".concat(l4, ".").concat(r4);
          })(e2.name, d2), { type: d2 }) };
        }
        n3 *= 0.75;
      }
      if (l3) return { ok: false, reason: "too_large_after_compression" };
      return { ok: false, reason: "compression_failed" };
    } finally {
      i2.cleanup();
    }
  }
  var F = a(60366), W = a(18878), O = a(78393), V = a(53042), Y = a(82175);
  let $ = (e2) => {
    let { copiedPrompt: t2 } = e2, [a2, n2] = (0, c.useState)(false);
    return ((0, c.useEffect)(() => {
      t2 && n2(true);
    }, [t2]), a2) ? (0, r.jsxs)(X, { children: [(0, r.jsx)(b.I, { name: "circleInfo", variant: "regular" }), (0, r.jsx)("div", { className: "flex-grow flex flex-wrap gap-x-2", children: "This prompt captures the original concept, AI-generated images may differ even with the same prompt." }), (0, r.jsx)(G, { color: "tertiary", onClick: () => n2(false), children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) })] }) : null;
  }, X = (0, j.I4)("div", { marginInline: (0, _.D)(16), display: "flex", alignItems: "center", gap: (0, _.D)(8), paddingInline: "".concat((0, _.D)(16), " ").concat((0, _.D)(8)), paddingBlock: (0, _.D)(4), backgroundColor: j.w4.colors.gray3, color: j.w4.colors.gray11, borderRadius: "".concat((0, _.D)(12), " ").concat((0, _.D)(12), " 0 0"), border: "1px solid ".concat(j.w4.colors.gray7), borderBottomWidth: 0, fontSize: (0, _.D)(12), fontWeight: j.w4.fontWeights.medium }), G = (0, j.I4)(C.$, { width: (0, _.D)(24), height: (0, _.D)(24), padding: 0, display: "flex", alignItems: "center", justifyContent: "center" });
  var q = a(74298);
  let Q = [50, 80, 100], J = (e2) => {
    let { onVisibilityChange: t2, onUpgradeIntent: a2, unstyled: n2 } = e2, { data: l2 } = (0, m.a)(), [i2, s2] = (0, c.useState)(false), [o2, d2] = (0, c.useState)(null), u2 = (0, c.useRef)(null);
    return ((0, c.useEffect)(() => {
      null == t2 || t2(i2);
    }, [i2, t2]), (0, c.useEffect)(() => {
      if (!l2) return;
      let e3 = l2.usedPercent, t3 = [...Q].reverse().find((t4) => e3 >= t4);
      if (!t3) return void s2(false);
      null !== u2.current && t3 <= u2.current || (d2((function(e4) {
        return e4 >= 100 ? "You've used all your credits. To continue," : e4 >= 50 ? "You've used ".concat(Math.floor(e4), "% of your limit.") : null;
      })(e3)), s2(true));
    }, [l2]), i2 && o2) ? (0, r.jsxs)(Z, { unstyled: n2, children: [(0, r.jsx)(b.I, { name: "circleInfo", variant: "regular" }), (0, r.jsxs)("div", { className: "flex-grow flex flex-wrap gap-x-2", children: [o2, (0, r.jsx)(q.R, { upgradeButtonVariant: "text", size: "tiny", onClick: () => null == a2 ? void 0 : a2({ intentType: "upgrade" }) })] }), (0, r.jsx)(K, { color: "tertiary", onClick: () => {
      s2(false), l2 && (u2.current = l2.usedPercent);
    }, children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) })] }) : null;
  }, Z = (0, j.I4)("div", { marginInline: (0, _.D)(16), display: "flex", alignItems: "center", gap: (0, _.D)(8), paddingInline: "".concat((0, _.D)(16), " ").concat((0, _.D)(8)), paddingBlock: (0, _.D)(4), backgroundColor: j.w4.colors.gray3, color: j.w4.colors.gray11, borderRadius: "".concat((0, _.D)(12), " ").concat((0, _.D)(12), " 0 0"), border: "1px solid ".concat(j.w4.colors.gray7), borderBottomWidth: 0, fontSize: (0, _.D)(12), fontWeight: j.w4.fontWeights.medium, variants: { unstyled: { true: { marginInline: 0, marginTop: (0, _.D)(16), borderRadius: (0, _.D)(12), borderBottomWidth: "1px" } } } }), K = (0, j.I4)(C.$, { width: (0, _.D)(24), height: (0, _.D)(24), padding: 0, display: "flex", alignItems: "center", justifyContent: "center" });
  var ee = a(74340), et = a(75751), ea = a(87046);
  let er = ["https://svg.staging.mindthegraph.com/realistic/heart_cut/heart_cut-04.svg", "https://svg.staging.mindthegraph.com/realistic/heart/heart-04.svg"], en = "https://cdn.paperpal.com/assets/images/ai-illustrate/".concat(encodeURIComponent("How Coronary Artery Blockage leads to Heart Attack"), ".png"), el = [{ title: "Browse expert designed scientific illustrations", description: "Search by organ, cell, pathway, organism, or anatomical view you want to show in the figure" }, { title: "Anchor your visual to it", description: "Paperpal Illustrate uses your selected references to guide the scientific context and visual accuracy." }, { title: "Specify what the visual should show", description: "Describe the full visual, including any labels, pathways, processes, or supporting elements" }], ei = (e2) => {
    let { onClose: t2, onBrowseReferences: a2 } = e2, [n2, l2] = c.useState(false);
    return (0, r.jsx)(ee.y, { onClose: t2, style: "screenCover", children: (0, r.jsxs)(es, { children: [(0, r.jsx)(eo, { onClick: t2, color: "tertiary", "aria-label": "Close", children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) }), (0, r.jsxs)(ec, { children: [(0, r.jsxs)(eu, { className: "text-xs inline-flex items-center gap-2 self-start text-xs font-semibold text-blue-11 bg-blue-3 rounded-full px-3 py-1 mb-4", children: [(0, r.jsx)(b.I, { name: "microscope", variant: "regular" }), "Library of 25,000+ hand drawn illustrations"] }), (0, r.jsx)("h2", { className: "text-xl font-semibold mb-6", children: "Give the AI scientifically accurate visual references" }), (0, r.jsx)("ul", { className: "ps-0 flex flex-col gap-4 mb-8", children: el.map((e3, t3) => (0, r.jsxs)("li", { className: "flex gap-3", children: [(0, r.jsx)(em, { children: t3 + 1 }), (0, r.jsxs)("div", { children: [(0, r.jsx)("div", { className: "text-sm font-semibold text-gray-12 mb-2", children: e3.title }), (0, r.jsx)("div", { className: "text-xs text-gray-11", children: e3.description })] })] }, e3.title)) }), (0, r.jsx)("div", { className: "flex items-center gap-4 mt-auto", children: (0, r.jsx)(C.$, { color: "primary", size: "small", fullWidth: true, onClick: a2, children: "Browse illustrations" }) })] }), (0, r.jsxs)(ed, { children: [(0, r.jsx)("div", { className: "text-xs font-semibold text-gray-11 pe-4 mb-2", children: "SELECTED ILLUSTRATIONS \xB7 up to 2" }), (0, r.jsx)("div", { className: "flex gap-2", children: er.map((e3) => (0, r.jsx)(ep, { children: (0, r.jsx)("img", { src: e3, alt: "Reference example", className: "w-full h-full object-contain" }) }, e3)) }), (0, r.jsx)(eh, { className: "my-6", children: (0, r.jsx)(b.I, { name: "ArrowDown", variant: "regular" }) }), (0, r.jsx)("div", { className: "text-xs font-semibold text-gray-11 mb-2", children: "MADE WITH PAPERPAL ILLUSTRATE" }), (0, r.jsxs)(eg, { children: [(0, r.jsx)("img", { src: en, alt: "Generated visual example", className: "w-full h-full object-contain pt-2 px-2 pb-8" }), (0, r.jsx)(ef, { type: "button", color: "secondary", size: "tiny", leftIcon: (0, r.jsx)(b.I, { name: "zoomIn", variant: "regular" }), onClick: () => l2(true), children: "Enlarge" })] })] }), n2 && (0, r.jsx)(ee.y, { style: "containedFlush", onClose: () => l2(false), isDismissable: false, children: (0, r.jsxs)("div", { className: "h-full relative p-4", children: [(0, r.jsx)(eo, { onClick: () => l2(false), color: "tertiary", "aria-label": "Close", children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) }), (0, r.jsx)(ea.a, { src: en, alt: "Generated visual example" })] }) })] }) });
  }, es = (0, j.I4)(et.az, { width: "calc(100% - 6rem)", height: "calc(100vh - 6rem)", maxWidth: "56rem", maxHeight: "45rem", borderRadius: (0, _.D)(16), background: j.w4.colors.white, margin: "auto", display: "flex", position: "relative", overflow: "hidden", opacity: 1, transform: "scale(1)", transition: "opacity 200ms ease-out, transform 200ms ease-out", "@starting-style": { opacity: 0, transform: "scale(0.95)" }, "@sm": { width: "calc(100% - 2rem)", flexDirection: "column", overflowY: "auto" } }), eo = (0, j.I4)(C.$, { width: (0, _.D)(28), height: (0, _.D)(28), padding: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", top: (0, _.D)(16), right: (0, _.D)(16), zIndex: 1 }), ec = (0, j.I4)("div", { flexShrink: 0, padding: (0, _.D)(28), display: "flex", flexDirection: "column", overflowY: "auto", width: "22rem", alignSelf: "center", borderRight: "1px solid ".concat(j.w4.colors.gray6), "@sm": { overflowY: "unset", width: "100%", borderRight: "none", borderBottom: "1px solid ".concat(j.w4.colors.gray6) } }), ed = (0, j.I4)("div", { flex: 1, backgroundColor: j.w4.colors.gray2, padding: (0, _.D)(24), display: "flex", flexDirection: "column" }), eu = (0, j.I4)("div", {}), em = (0, j.I4)("div", { flexShrink: 0, width: (0, _.D)(20), height: (0, _.D)(20), borderRadius: "50%", backgroundColor: j.w4.colors.blue11, color: j.w4.colors.white, fontFamily: j.w4.fonts.inter, fontSize: (0, _.D)(10), fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }), ep = (0, j.I4)("div", { flex: 1, aspectRatio: "4/3", borderRadius: (0, _.D)(8), border: "1px solid ".concat(j.w4.colors.gray6), backgroundColor: j.w4.colors.white, overflow: "hidden", padding: (0, _.D)(8), display: "flex", alignItems: "center", justifyContent: "center" }), eh = (0, j.I4)("div", { width: (0, _.D)(24), height: (0, _.D)(24), fontSize: (0, _.D)(14), borderRadius: "50%", border: "1px solid ".concat(j.w4.colors.gray11), color: j.w4.colors.gray11, display: "flex", alignItems: "center", justifyContent: "center", alignSelf: "center" }), eg = (0, j.I4)("div", { position: "relative", flex: 1, minHeight: (0, _.D)(180), borderRadius: (0, _.D)(8), border: "1px solid ".concat(j.w4.colors.gray6), backgroundColor: j.w4.colors.white, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }), ef = (0, j.I4)(C.$, { position: "absolute", bottom: (0, _.D)(8), right: (0, _.D)(8), boxShadow: "0 0 4px rgba(0, 0, 0, 0.1)" });
  var ex = a(57068), ey = a(96864);
  a(65362);
  var eb = a(26333);
  let ev = c.forwardRef(function(e2, t2) {
    var a2, l2, i2, o2, j2, C2, I2, N2, S2, P2, E2, T2;
    let { value: A2, onSubmit: L2, onChange: M2, loading: z2, parentImage: B2, onParentImage: X2, showVisualType: G2, sessionId: q2, unstyled: Q2, hideSuggestions: Z2, copiedPrompt: K2, onUpgradeIntent: ee2, allowSubmitDuringUpload: et2 } = e2, { showToast: ea2 } = (0, f._)(), { trackCommonEvent: er2 } = (0, p._)(), { authState: en2 } = (0, k.Z)(), el2 = "logged in" === en2.name ? String(en2.user.ssoUserId) : "", { NEXT_PUBLIC_AI_ILLUSTRATE_API_BASE_URL: es2, AUTH_TOKEN_KEY: eo2 } = (0, n.v)();
    (0, c.useEffect)(() => {
      s(null != es2 ? es2 : "", eo2, el2);
    }, [es2, eo2, el2]);
    let [ec2, ed2] = (0, c.useState)(null != (j2 = null == A2 ? void 0 : A2.message) ? j2 : D.FV.message), [eu2, em2] = (0, c.useState)(null != (C2 = null == A2 ? void 0 : A2.visual_type) ? C2 : D.FV.visual_type), [ep2, eh2] = (0, c.useState)(null != (I2 = null == A2 ? void 0 : A2.aspect_ratio) ? I2 : D.FV.aspect_ratio), [eg2, ef2] = (0, c.useState)(null != (N2 = null == A2 ? void 0 : A2.illustration_style) ? N2 : D.FV.illustration_style), [ev2, eU] = (0, c.useState)(null != (S2 = null == A2 ? void 0 : A2.model) ? S2 : D.FV.model), [eF, eW] = (0, c.useState)(null != (P2 = null == A2 ? void 0 : A2.documents) ? P2 : []), [eO, eV] = (0, c.useState)(null != (E2 = null == A2 ? void 0 : A2.images) ? E2 : []), [eY, e$] = (0, c.useState)(null != (T2 = null == A2 ? void 0 : A2.illustrations) ? T2 : []), eX = (0, c.useRef)(null);
    (0, c.useImperativeHandle)(t2, () => ({ setMessage: (e10) => ed2(e10), focusMessage: () => {
      var e10, t3;
      null == (e10 = eX.current) || e10.focus({ preventScroll: true }), null == (t3 = eX.current) || t3.scrollIntoView({ behavior: "smooth", block: "center" });
    } }), []);
    let [eG, eq] = (0, c.useState)(true), [eQ, eJ] = (0, c.useState)(false), [eZ, eK] = (0, c.useState)(false), [e0, e1] = (0, c.useState)(false), e22 = (0, c.useRef)(null);
    (0, c.useEffect)(() => {
      K2 && ed2(K2.text);
    }, [K2]);
    let [e4, e6] = (0, c.useState)(false), e3 = u(), e8 = (0, c.useRef)(null), { startUpload: e5, getUpload: e9, cancelUpload: e7 } = (function(e10) {
      let { onComplete: t3, onError: a3 } = e10, { aiIllustrateApiClient: r2 } = (0, d.p)(), n2 = (0, c.useRef)(/* @__PURE__ */ new Map()), l3 = (0, c.useRef)(/* @__PURE__ */ new Map()), i3 = (0, c.useCallback)((e11) => {
        let { sessionId: i4, file: s2 } = e11, o3 = s2.name;
        if (n2.current.has(o3)) throw Error('File "'.concat(s2.name, '" is already being uploaded'));
        let c2 = new AbortController();
        n2.current.set(o3, c2);
        let d2 = (async () => {
          try {
            let { document_id: e12, s3_key: a4 } = await R(r2, { session_id: i4, filename: s2.name, size_bytes: s2.size, file: s2 }, c2.signal);
            return n2.current.get(o3) === c2 && (n2.current.delete(o3), t3(s2, { document_id: e12, s3_key: a4 })), { ok: true, data: { document_id: e12, s3_key: a4 } };
          } catch (t4) {
            let e12 = t4 instanceof DOMException && "AbortError" === t4.name || t4 instanceof Error && "Request has been cancelled" === t4.message;
            return e12 || a3(s2, t4), { ok: false, error: t4, cancelled: e12 };
          } finally {
            n2.current.get(o3) === c2 && n2.current.delete(o3);
          }
        })();
        return l3.current.set(o3, d2), d2;
      }, [r2, t3, a3]);
      return { startUpload: i3, getUpload: (0, c.useCallback)((e11) => l3.current.get(e11), []), cancelUpload: (0, c.useCallback)((e11) => {
        let t4 = n2.current.get(e11);
        t4 && (n2.current.delete(e11), t4.abort());
      }, []) };
    })({ onComplete: (e10, t3) => {
      eW((a3) => {
        let r2 = a3.findIndex((t4) => t4.user_uploaded_file_name === e10.name);
        if (-1 !== r2) {
          let n2 = [...a3];
          return n2[r2] = { user_uploaded_file_name: e10.name, document_id: t3.document_id }, n2;
        }
        return a3;
      });
    }, onError: (e10) => {
      eW((t3) => t3.filter((t4) => t4.user_uploaded_file_name !== e10.name)), ea2({ title: "Failed to upload file. Please try again.", color: "danger", duration: 4e3 });
    } }), { startUpload: te, getUpload: tt, cancelUpload: ta } = (function(e10) {
      let { onComplete: t3, onError: a3 } = e10, { aiIllustrateApiClient: r2 } = (0, d.p)(), n2 = (0, c.useRef)(/* @__PURE__ */ new Map()), l3 = (0, c.useRef)(/* @__PURE__ */ new Map()), i3 = (0, c.useCallback)((e11) => {
        let { sessionId: i4, file: s2 } = e11, o3 = s2.name;
        if (n2.current.has(o3)) throw Error('File "'.concat(s2.name, '" is already being uploaded'));
        let c2 = new AbortController();
        n2.current.set(o3, c2);
        let d2 = (async () => {
          try {
            let e12 = await U(s2);
            if (!e12.ok) {
              let t4 = Error(e12.reason);
              return n2.current.get(o3) === c2 && (n2.current.delete(o3), a3(s2, t4)), { ok: false, error: t4, cancelled: false };
            }
            if (c2.signal.aborted) return { ok: false, error: new DOMException("Upload cancelled", "AbortError"), cancelled: true };
            let l4 = e12.file, { image_id: d3, s3_key: u2 } = await H(r2, { session_id: i4, filename: l4.name, size_bytes: l4.size, file: l4 }, c2.signal);
            return n2.current.get(o3) === c2 && (n2.current.delete(o3), t3(s2, { image_id: d3, s3_key: u2 })), { ok: true, data: { image_id: d3, s3_key: u2 } };
          } catch (t4) {
            let e12 = t4 instanceof DOMException && "AbortError" === t4.name || t4 instanceof Error && "Request has been cancelled" === t4.message;
            return e12 || a3(s2, t4), { ok: false, error: t4, cancelled: e12 };
          } finally {
            n2.current.get(o3) === c2 && n2.current.delete(o3);
          }
        })();
        return l3.current.set(o3, d2), d2;
      }, [r2, t3, a3]);
      return { startUpload: i3, getUpload: (0, c.useCallback)((e11) => l3.current.get(e11), []), cancelUpload: (0, c.useCallback)((e11) => {
        let t4 = n2.current.get(e11);
        t4 && (n2.current.delete(e11), t4.abort());
      }, []) };
    })({ onComplete: (e10, t3) => {
      eV((a3) => {
        let r2 = a3.findIndex((t4) => t4.name === e10.name);
        if (-1 !== r2) {
          let n2 = [...a3];
          return n2[r2] = { name: e10.name, ...t3 }, n2;
        }
        return a3;
      });
    }, onError: (e10, t3) => {
      eV((t4) => t4.filter((t5) => t5.name !== e10.name));
      let a3 = "Failed to upload file. Please try again.";
      t3 instanceof Error && "too_large_after_compression" === t3.message && (a3 = "Please upload a smaller image."), ea2({ title: a3, color: "danger", duration: 4e3 });
    } }), { data: tr } = (0, m.a)(), tn = !!tr && tr.usedPercent >= 100, tl = (0, c.useCallback)(async () => {
      if (q2) return q2;
      if (e8.current) return e8.current;
      try {
        let e10 = await e3.mutateAsync();
        return e8.current = e10.session_id, e10.session_id;
      } catch (e10) {
        if (e10 instanceof g.j$ && 402 === e10.response.status) throw null == ee2 || ee2({ intentType: "creditsExhaustedCreating" }), e10;
        throw ea2({ title: "Something went wrong. Please try again.", color: "danger", duration: 4e3 }), e10;
      }
    }, [q2, e3, ea2, ee2]), ti = (0, c.useCallback)(async (e10) => {
      if (tn) {
        null == ee2 || ee2({ intentType: "creditsExhausted" });
        return;
      }
      e5({ sessionId: await tl(), file: e10 }), eW((t3) => [...t3, { user_uploaded_file_name: e10.name, document_id: "", status: "pending" }]);
    }, [tn, ee2, tl, e5]), ts = (0, c.useCallback)(async (e10) => {
      if (tn) {
        null == ee2 || ee2({ intentType: "creditsExhausted" });
        return;
      }
      te({ sessionId: await tl(), file: e10 }), eV((t3) => [...t3, { name: e10.name, s3_key: "", image_id: "", status: "pending" }]);
    }, [tn, ee2, tl, te]), to = (0, c.useRef)(null), tc = async (e10) => {
      var t3;
      let a3 = null == (t3 = e10.target.files) ? void 0 : t3[0];
      if (e10.target.value = "", !a3) return;
      let r2 = eF.find((e11) => e11.user_uploaded_file_name === a3.name), n2 = eO.find((e11) => e11.name === a3.name);
      if (r2 || n2) return void ea2({ title: "A file with this name has already been uploaded.", color: "danger", duration: 4e3 });
      if ((0, F.u)(a3.name)) {
        if (eO.length > 0) return void ea2({ title: "You can only upload one image at a time.", color: "danger", duration: 4e3 });
        let e11 = (0, W.Wl)(a3);
        return e11.valid ? void ts(a3) : void ea2({ title: e11.error, color: "danger", duration: 4e3 });
      }
      if (eF.length > 0) return void ea2({ title: "You can only upload one document at a time.", color: "danger", duration: 4e3 });
      let l3 = (0, W.nJ)(a3);
      if (!l3.valid) return void ea2({ title: l3.error, color: "danger", duration: 4e3 });
      ti(a3);
    }, td = ec2.length > 4e3, tu = !ec2.trim() || z2 || e3.isLoading || td || !et2 && (eF.some((e10) => "pending" === e10.status) || eO.some((e10) => "pending" === e10.status)), tm = z2 || e3.isLoading || (B2 ? eO.length > 0 : eF.length > 0 && eO.length > 0);
    (0, c.useEffect)(() => {
      var e10, t3, a3, r2, n2, l3, i3, s2;
      A2 && A2 === e22.current || (ed2(null != (e10 = null == A2 ? void 0 : A2.message) ? e10 : D.FV.message), em2(null != (t3 = null == A2 ? void 0 : A2.visual_type) ? t3 : D.FV.visual_type), eh2(null != (a3 = null == A2 ? void 0 : A2.aspect_ratio) ? a3 : D.FV.aspect_ratio), ef2(null != (r2 = null == A2 ? void 0 : A2.illustration_style) ? r2 : D.FV.illustration_style), eU(null != (n2 = null == A2 ? void 0 : A2.model) ? n2 : D.FV.model), eW(null != (l3 = null == A2 ? void 0 : A2.documents) ? l3 : []), eV(null != (i3 = null == A2 ? void 0 : A2.images) ? i3 : []), e$(null != (s2 = null == A2 ? void 0 : A2.illustrations) ? s2 : []));
    }, [A2]), (0, c.useEffect)(() => {
      let e10 = { message: ec2, visual_type: eu2, aspect_ratio: ep2, illustration_style: eg2, model: ev2, documents: eF, images: eO, illustrations: eY };
      e22.current = e10, null == M2 || M2(e10);
    }, [ec2, eu2, ep2, eg2, ev2, eF, eO, eY, M2]);
    let tp = async (e10) => {
      if (e10.preventDefault(), tu) return;
      if (tn) {
        null == ee2 || ee2({ intentType: B2 ? "creditsExhaustedEditing" : "creditsExhaustedCreating" });
        return;
      }
      let t3 = await tl(), a3 = { message: ec2.trim(), visual_type: eu2, aspect_ratio: ep2, illustration_style: eg2, model: ev2, documents: eF, images: eO, illustrations: eY }, r2 = eO.find((e11) => "pending" === e11.status), n2 = eF.find((e11) => "pending" === e11.status), l3 = r2 ? tt(r2.name) : void 0, i3 = n2 ? e9(n2.user_uploaded_file_name) : void 0;
      (!r2 || l3 && et2) && (!n2 || i3 && et2) && ((l3 || i3) && (0, Y.Yu)(t3, { formValue: a3, imageUpload: l3, documentUpload: i3, cancelUploads: () => {
        r2 && ta(r2.name), n2 && e7(n2.user_uploaded_file_name);
      } }), L2(a3, t3, { uploadPending: !!l3 || !!i3 }));
    };
    return (0, r.jsxs)(h.o, { sectionName: "Form", children: [(0, r.jsx)(J, { onVisibilityChange: e6, onUpgradeIntent: ee2, unstyled: Q2 }), !e4 && (0, r.jsx)($, { copiedPrompt: K2 }), (0, r.jsx)("form", { onSubmit: tp, className: "flex flex-col bg-gray-1", children: (0, r.jsxs)(ew, { className: "flex flex-col ".concat(Q2 ? "" : "px-4 py-2 rounded-xl shadow-[0_0_16px_rgba(0,0,0,0.08)] border border-solid border-gray-5 bg-gray-1"), children: [(B2 || eF.length > 0 || eO.length > 0 || eY.length > 0) && (0, r.jsxs)(eE, { className: "flex flex-wrap gap-1 py-2", children: [B2 && (0, r.jsx)(eT, { as: "button", type: "button", onClick: X2, style: { cursor: "pointer" }, children: (0, r.jsx)("img", { src: (0, O.f)(B2.s3_key), alt: "Editing", className: "flex-shrink-0 w-12 h-12 object-contain bg-gray-1 border border-solid border-gray-6 rounded-lg" }) }), eF.map((e10) => (0, r.jsxs)(eR, { children: [(0, r.jsxs)(eA, { children: [(0, r.jsx)("div", { className: "flex-shrink-0 w-6 h-6 bg-gray-1 flex items-center justify-center rounded-md text-gray-11 text-sm", children: "pending" === e10.status ? (0, r.jsx)(x.y, { size: 16 }) : (0, r.jsx)(y.M, { type: (0, F.Q)(e10.user_uploaded_file_name).toLowerCase(), height: 18, width: 18 }) }), (0, r.jsx)(eL, { type: "button", "aria-label": "Remove file", onClick: () => {
      eW((t3) => t3.filter((t4) => t4.user_uploaded_file_name !== e10.user_uploaded_file_name)), e7(e10.user_uploaded_file_name);
    }, children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) })] }), (0, r.jsx)(eH, { children: e10.user_uploaded_file_name })] }, e10.user_uploaded_file_name)), eO.map((e10) => (0, r.jsxs)(eR, { children: [(0, r.jsxs)(eA, { children: ["pending" === e10.status ? (0, r.jsx)("div", { className: "flex-shrink-0 w-6 h-6 bg-gray-1 flex items-center justify-center rounded-md text-gray-11 text-sm", children: (0, r.jsx)(x.y, { size: 16 }) }) : (0, r.jsx)("img", { src: (0, O.f)(e10.s3_key), alt: e10.name, className: "flex-shrink-0 w-6 h-6 object-contain bg-gray-1 rounded-md p-0.5" }), (0, r.jsx)(eL, { type: "button", "aria-label": "Remove file", onClick: () => {
      eV((t3) => t3.filter((t4) => t4.name !== e10.name)), ta(e10.name);
    }, children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) })] }), (0, r.jsx)(eH, { children: e10.name })] }, e10.name)), eY.map((e10) => (0, r.jsxs)(eR, { children: [(0, r.jsxs)(eA, { children: [(0, r.jsx)("img", { src: (0, V.Zv)(e10), alt: e10.image_name, className: "flex-shrink-0 w-6 h-6 object-contain bg-gray-1 rounded-md p-0.5" }), (0, r.jsx)(eL, { type: "button", "aria-label": "Remove ".concat(e10.image_name), onClick: () => e$((t3) => t3.filter((t4) => t4.file_name !== e10.file_name)), children: (0, r.jsx)(b.I, { name: "faClose", variant: "regular" }) })] }), (0, r.jsx)(eH, { children: e10.image_name })] }, e10.file_name))] }), (0, r.jsx)("textarea", { ref: eX, value: ec2, onInput: (e10) => {
      ed2(e10.target.value), eq(false);
    }, onKeyDown: (e10) => {
      "Enter" !== e10.key || e10.shiftKey || (e10.preventDefault(), tp(e10));
    }, placeholder: z2 ? "" : B2 ? D.X1.edit : D.X1.create, className: "text-sm font-medium outline-none border-none py-2 w-full placeholder:text-gray-9", style: { resize: "none", fieldSizing: "content", minHeight: 96, maxHeight: 192 } }), (0, r.jsxs)("div", { className: "text-xs text-end ".concat(!ec2 ? "invisible" : "", " ").concat(td ? "text-red-10" : "text-gray-9"), children: [ec2.length.toLocaleString(), " /", " ", 4e3.toLocaleString()] }), (0, r.jsxs)(e_, { className: "flex flex-wrap gap-2 items-center py-2", children: [(0, r.jsxs)(ej, { className: "flex gap-2 flex-wrap items-center", children: [(0, r.jsx)("input", { ref: to, type: "file", style: { display: "none" }, onChange: tc, accept: B2 || eF.length > 0 ? ".jpg, .jpeg, .png, .webp" : eO.length > 0 ? ".pdf, .docx, .pptx" : ".pdf, .docx, .pptx, .jpg, .jpeg, .png, .webp" }), (0, r.jsx)(v.Bc, { delayDuration: 100, skipDelayDuration: 0, children: (0, r.jsxs)(v.sb, { children: [(0, r.jsx)(v.k$, { asChild: true, children: (0, r.jsx)(eS, { type: "button", color: "secondary", size: "tiny", onClick: () => {
      var e10;
      return null == (e10 = to.current) ? void 0 : e10.click();
    }, disabled: tm, children: (0, r.jsx)(b.I, { name: "paperclipVertical", variant: "regular" }) }) }), (0, r.jsxs)(v.ZI, { side: "bottom", children: [(0, r.jsx)("div", { className: "py-1 px-2 max-w-xs", children: B2 || eF.length > 0 ? "Upload JPG, PNG, or WEBP up to 20 MB." : eO.length > 0 ? "Upload PDF, DOCX, or PPTX up to 20 MB." : "Upload PDF, DOCX, PPTX, JPG, PNG, or WEBP up to 20 MB." }), (0, r.jsx)(v.PR, {})] })] }) })] }), (0, r.jsxs)(eI, { className: "ms-auto flex gap-2 flex-wrap justify-end items-center", children: [(0, r.jsx)("div", { className: "rotating-border", children: (0, r.jsx)(w.h, { side: "bottom", supportMobileTap: false, tipInfo: (0, r.jsx)("div", { className: "py-1 px-2 max-w-xs", children: "Choose human-drawn, scientifically accurate illustrations to guide AI in creating your visual." }), children: (0, r.jsxs)(eD, { type: "button", color: "secondary", size: "tiny", onClick: () => {
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-gallery-open", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: "Gallery" }), eJ(true);
    }, children: [(0, r.jsx)(b.I, { name: "image", variant: "regular" }), "Gallery", (0, r.jsx)(eC, { type: "button", color: "tertiary", size: "tiny", onClick: (e10) => {
      e10.stopPropagation(), eK(true);
    }, "aria-label": "About scientific references", children: (0, r.jsx)(b.I, { name: "circleInfo", variant: "regular", width: 12 }) })] }) }) }), G2 && (0, r.jsxs)(eb.rI, { children: [(0, r.jsx)(eb.ty, { asChild: true, children: (0, r.jsxs)(ek, { color: "secondary", size: "tiny", children: [(0, r.jsx)(b.I, { name: "fileImage", variant: "regular" }), (0, r.jsxs)(eN, { children: [null == (a2 = D.j4.find((e10) => e10.value === eu2)) ? void 0 : a2.label, (0, r.jsx)(b.I, { name: "chevronDown", variant: "regular" })] })] }) }), (0, r.jsx)(eb.SQ, { align: "end", className: "space-y-1", style: { width: (0, _.D)(180) }, children: (0, r.jsx)(eb.Hr, { value: eu2, onValueChange: (e10) => em2(e10), children: D.j4.map((e10) => (0, r.jsx)(eb.Ht, { value: e10.value, className: "py-2", children: e10.label }, e10.value)) }) })] }), !B2 && (0, r.jsxs)(eb.rI, { children: [(0, r.jsx)(v.Bc, { delayDuration: 100, skipDelayDuration: 0, children: (0, r.jsxs)(v.sb, { children: [(0, r.jsx)(v.k$, { asChild: true, children: (0, r.jsx)(eb.ty, { asChild: true, children: (0, r.jsxs)(ek, { color: "secondary", size: "tiny", onClick: () => er2({ type: "click-to-track-paperpal", trackingName: "illustrate-aspect-ratio-open", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: "Aspect ratio", data: JSON.stringify({ current_value: ep2 }) }), children: [(0, r.jsx)(b.I, { name: "frame", variant: "regular" }), (0, r.jsxs)(eN, { children: [null == (l2 = D.ui.find((e10) => e10.value === ep2)) ? void 0 : l2.label, (0, r.jsx)(b.I, { name: "chevronDown", variant: "regular" })] })] }) }) }), (0, r.jsxs)(v.ZI, { side: "bottom", children: [(0, r.jsx)("div", { className: "py-1 px-2 max-w-xs", children: "Select the layout for your visual" }), (0, r.jsx)(v.PR, {})] })] }) }), (0, r.jsx)(eb.SQ, { align: "end", style: { width: (0, _.D)(316) }, children: (0, r.jsx)(eb.Hr, { value: ep2, onValueChange: (e10) => {
      var t3, a3;
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-aspect-ratio-selected", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: null != (a3 = null == (t3 = D.ui.find((t4) => t4.value === e10)) ? void 0 : t3.label) ? a3 : e10, data: JSON.stringify({ previous_value: ep2, selected_value: e10 }) }), eh2(e10);
    }, className: "grid place-items-center gap-4 p-4", style: { gridTemplateColumns: "repeat(4, 56px)", gridAutoRows: "56px" }, children: D.ui.map((e10) => (0, r.jsx)(eb.lh, { value: e10.value, style: { width: e10.width, height: e10.height }, children: e10.label }, e10.value)) }) })] }), !B2 && (0, r.jsxs)(eb.rI, { children: [(0, r.jsx)(v.Bc, { delayDuration: 100, skipDelayDuration: 0, children: (0, r.jsxs)(v.sb, { children: [(0, r.jsx)(v.k$, { asChild: true, children: (0, r.jsx)(eb.ty, { asChild: true, children: (0, r.jsxs)(ek, { color: "secondary", size: "tiny", onClick: () => er2({ type: "click-to-track-paperpal", trackingName: "illustrate-visual-style-open", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: "Visual style", data: JSON.stringify({ current_value: eg2 }) }), children: [(0, r.jsx)(b.I, { name: "fileLines", variant: "regular" }), (0, r.jsxs)(eN, { children: [null == (i2 = D.ik.find((e10) => e10.value === eg2)) ? void 0 : i2.label, (0, r.jsx)(b.I, { name: "chevronDown", variant: "regular" })] })] }) }) }), (0, r.jsxs)(v.ZI, { side: "bottom", children: [(0, r.jsx)("div", { className: "py-1 px-2 max-w-xs", children: "Pick how you want your visual to look" }), (0, r.jsx)(v.PR, {})] })] }) }), (0, r.jsxs)(eb.SQ, { align: "end", className: "space-y-1", style: { width: (0, _.D)(180) }, children: [(0, r.jsx)(eb.Hr, { value: eg2, onValueChange: (e10) => {
      var t3, a3;
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-visual-style-selected", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: null != (a3 = null == (t3 = D.ik.find((t4) => t4.value === e10)) ? void 0 : t3.label) ? a3 : e10, data: JSON.stringify({ previous_value: eg2, selected_value: e10 }) }), ef2(e10);
    }, children: D.ik.map((e10) => (0, r.jsx)(eb.Ht, { value: e10.value, className: "py-2", children: e10.label }, e10.value)) }), (0, r.jsx)(eb.mB, {}), (0, r.jsx)(eb._2, { role: "button", onClick: () => {
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-visual-styles-explore", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: "Explore visual styles" }), requestAnimationFrame(() => e1(true));
    }, className: "text-blue-9 font-medium", children: (0, r.jsxs)("span", { className: "flex items-center gap-2", children: ["Explore visual styles", (0, r.jsx)(b.I, { name: "arrowRight", variant: "regular", width: 14 })] }) })] })] }), (0, r.jsxs)(eb.rI, { onOpenChange: (e10) => {
      e10 && er2({ type: "click-to-track-paperpal", trackingName: "illustrate-model-open", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: "Model selection", data: JSON.stringify({ current_value: ev2 }) });
    }, children: [(0, r.jsx)(v.Bc, { delayDuration: 100, skipDelayDuration: 0, children: (0, r.jsxs)(v.sb, { children: [(0, r.jsx)(v.k$, { asChild: true, children: (0, r.jsx)(eb.ty, { asChild: true, children: (0, r.jsxs)(ek, { color: "secondary", size: "tiny", children: [(0, r.jsx)(b.I, { name: "cube", variant: "regular" }), (0, r.jsxs)(eN, { children: [null == (o2 = D.$Q.find((e10) => e10.value === ev2)) ? void 0 : o2.label, (0, r.jsx)(b.I, { name: "chevronDown", variant: "regular" })] })] }) }) }), (0, r.jsxs)(v.ZI, { side: "bottom", children: [(0, r.jsx)("div", { className: "py-1 px-2 max-w-xs", children: "Choose the model Paperpal Illustrate uses to create your visual. Results may vary slightly based on how each model interprets your instructions" }), (0, r.jsx)(v.PR, {})] })] }) }), (0, r.jsx)(eb.SQ, { align: "end", className: "space-y-1", style: { width: (0, _.D)(195) }, children: (0, r.jsxs)(eb.Hr, { value: ev2, onValueChange: (e10) => eU(e10), children: [D.$Q.map((e10) => (0, r.jsx)(eb.Ht, { value: e10.value, className: "py-2", onSelect: () => {
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-model-selected", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: e10.label, data: JSON.stringify({ previous_value: ev2, selected_value: e10.value }) });
    }, children: e10.label }, e10.value)), (0, r.jsx)(eb._2, { disabled: true, className: "py-2", children: (0, r.jsxs)("div", { className: "flex gap-1 items-center justify-between w-full", children: ["Nano Banana Pro", (0, r.jsx)("span", { className: "text-[10px]", children: "Coming Soon" })] }) }), (0, r.jsx)(eb._2, { disabled: true, className: "py-2", children: (0, r.jsxs)("div", { className: "flex gap-1 items-center justify-between w-full", children: ["Nano Banana 2", (0, r.jsx)("span", { className: "text-[10px]", children: "Coming Soon" })] }) })] }) })] }), (0, r.jsx)(eP, { type: "submit", size: "tiny", disabled: tu, "aria-label": "Submit", children: z2 || e3.isLoading ? (0, r.jsx)(x.y, { size: 18 }) : (0, r.jsx)(b.I, { name: "arrowDownLeft", variant: "regular" }) })] })] })] }) }), !Z2 && eG && (0, r.jsxs)(eM, { children: [(0, r.jsx)(eB, { size: "small", children: "Few prompts to try" }), D.tW.map((e10) => (0, r.jsxs)(ez, { onClick: () => {
      var t3;
      ed2(e10.message), em2(e10.visualType), eq(false), null == (t3 = eX.current) || t3.focus();
    }, children: [(0, r.jsx)(b.I, { name: "Pen", variant: "regular" }), (0, r.jsx)("span", { className: "ms-2" }), e10.message] }, e10.message))] }), eQ && (0, r.jsx)(ex.X, { illustrations: eY, onClose: (e10) => {
      eJ(false), e10 && e$(e10);
    } }), eZ && (0, r.jsx)(ei, { onClose: () => eK(false), onBrowseReferences: () => {
      eK(false), eJ(true);
    } }), e0 && (0, r.jsx)(ey.q, { value: eg2, onClose: () => e1(false), onUseStyle: (e10) => {
      var t3, a3;
      er2({ type: "click-to-track-paperpal", trackingName: "illustrate-visual-style-selected", sectionName: "ai-illustrate-form", typeofCTA: "button", CTALabel: null != (a3 = null == (t3 = D.ik.find((t4) => t4.value === e10)) ? void 0 : t3.label) ? a3 : e10, data: JSON.stringify({ previous_value: eg2, selected_value: e10, source: "visual-style-modal" }) }), ef2(e10), e1(false);
    } })] });
  }), ew = (0, j.I4)("div", {}), e_ = (0, j.I4)("div", {}), ej = (0, j.I4)("div", {}), eC = (0, j.I4)(C.$, { width: (0, _.D)(24), height: (0, _.D)(24), padding: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "none" }), eI = (0, j.I4)("div", {}), ek = (0, j.I4)(C.$, { height: (0, _.D)(32), minWidth: (0, _.D)(32), display: "flex", alignItems: "center", justifyContent: "center", gap: (0, _.D)(8), color: j.w4.colors.gray12, borderColor: j.w4.colors.gray5, boxShadow: "none", "&:disabled": { color: j.w4.colors.gray6 }, '&[data-state="open"], &[aria-expanded="true"]': { color: j.w4.colors.blue9, borderColor: j.w4.colors.blue9 } }), eD = (0, j.I4)(ek, { height: (0, _.D)(30), paddingBlock: (0, _.D)(3), paddingInlineEnd: (0, _.D)(3), border: "none" }), eN = (0, j.I4)("span", { display: "flex", alignItems: "center", gap: (0, _.D)(8), '[data-highlighted="true"] &': { display: "none" }, "@sm": { display: "none" } }), eS = (0, j.I4)(ek, { width: (0, _.D)(32) }), eP = (0, j.I4)(C.$, { width: (0, _.D)(32), height: (0, _.D)(32), padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }), eE = (0, j.I4)("div", {}), eR = (0, j.I4)("div", { backgroundColor: j.w4.colors.gray2, color: j.w4.colors.gray12, border: "1px solid ".concat(j.w4.colors.gray3), borderRadius: (0, _.D)(6), height: (0, _.D)(36), display: "inline-flex", alignItems: "center", paddingInlineStart: (0, _.D)(6), "& button": { opacity: 0 }, "&:hover button": { opacity: 1 } }), eT = (0, j.I4)(eR, { padding: 0 }), eA = (0, j.I4)("div", { position: "relative", width: (0, _.D)(24), height: (0, _.D)(24), flexShrink: 0 }), eL = (0, j.I4)("button", { position: "absolute", inset: 0, background: "rgba(0, 0, 0, 0.4)", borderRadius: (0, _.D)(6), display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: (0, _.D)(14), cursor: "pointer", border: "none", padding: 0, transition: "opacity 150ms ease" }), eH = (0, j.I4)("span", { maxWidth: (0, _.D)(120), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: (0, _.D)(12), fontWeight: 500, marginInline: (0, _.D)(6) }), eM = (0, j.I4)("div", { display: "flex", flexDirection: "column", border: "1px solid #eee", borderRadius: "8px", top: "calc(100% + 8px)", left: 0, zIndex: 3, position: "absolute", width: "100%", background: j.w4.colors.white, padding: "8px", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)", backgroundColor: j.w4.colors.gray1, "& > div": { backgroundColor: j.w4.colors.gray1, fontWeight: j.w4.fontWeights.medium, "&:hover": { backgroundColor: j.w4.colors.blue2 } }, variants: { isPromptWarning: { true: { top: "calc(100% + 21px)" } } } }), ez = (0, j.I4)("div", { padding: "8px 12px", borderRadius: "6px", backgroundColor: j.w4.colors.blue1, cursor: "pointer", paddingLeft: "36px", "& > svg": { marginLeft: "-24px" } }), eB = (0, j.I4)(I.P, { fontWeight: j.w4.fontWeights.medium, paddingLeft: "11px", marginBottom: "8px" });
}, 31285: (e, t, a) => {
  "use strict";
  a.d(t, { cn: () => l });
  var r = a(3638), n = a(42433);
  let l = function() {
    for (var e2 = arguments.length, t2 = Array(e2), a2 = 0; a2 < e2; a2++) t2[a2] = arguments[a2];
    return (0, n.Q)((0, r.$)(t2));
  };
}, 53042: (e, t, a) => {
  "use strict";
  function r(e2) {
    return "realistic/".concat(e2.file_name, "/").concat(e2.file_name).concat(e2.thumb_suffix_ext);
  }
  function n(e2) {
    return "".concat("https://svg.mindthegraph.com", "/").concat(r(e2));
  }
  function l(e2) {
    let t2 = e2.split("/");
    if ((null == t2 ? void 0 : t2[0]) === "realistic" && (null == t2 ? void 0 : t2[1])) return t2[1];
  }
  function i(e2) {
    return "".concat("https://svg.mindthegraph.com", "/").concat(e2);
  }
  function s(e2) {
    return "".concat("https://svg.mindthegraph.com", "/realistic/").concat(e2.file_name, "/").concat(e2.file_name, "-04.svg");
  }
  a.d(t, { MM: () => i, Vs: () => s, Zv: () => n, bN: () => r, d9: () => l });
}, 57068: (e, t, a) => {
  "use strict";
  a.d(t, { $: () => q, X: () => Q });
  var r = a(80263), n = a(74340), l = a(77651), i = a(85753), s = a(16669), o = a(75751), c = a(50692), d = a(53239), u = a(53042);
  let m = (e2) => {
    let { illustration: t2, isSelected: a2 = false, isDisabled: o2 = false, onToggle: c2, onClose: d2 } = e2;
    return (0, r.jsx)(n.y, { style: "containedFlush", onClose: d2, isDismissable: false, children: (0, r.jsxs)("div", { className: "h-full flex flex-col gap-4 overflow-y-auto", children: [(0, r.jsx)("div", { className: "px-6", children: (0, r.jsx)(p, { color: "tertiary", size: "small", leftIcon: (0, r.jsx)(l.I, { name: "arrowLeft", variant: "regular" }), onClick: () => d2(), children: "Back" }) }), (0, r.jsxs)("div", { className: "grid grid-cols-2 gap-6 px-6", children: [(0, r.jsx)("img", { src: (0, u.Vs)(t2), alt: t2.image_name, className: "object-contain border border-solid border-gray-6 p-4 rounded-md w-full aspect-square" }), (0, r.jsxs)("div", { className: "py-4", children: [(0, r.jsx)("div", { className: "text-xl font-medium mb-2", children: t2.image_name }), (0, r.jsx)("div", { className: "text-sm font-medium text-gray-11 mb-8", children: t2.category }), (0, r.jsx)(i.$, { color: a2 ? "outlined" : "primary", disabled: o2, onClick: () => {
      c2(t2), d2();
    }, css: { width: "100%", ...a2 && { borderColor: s.w4.colors.gray6, color: s.w4.colors.red9 }, ...o2 && { opacity: 0.5 } }, children: a2 ? "Remove" : "Select" })] })] })] }) });
  }, p = (0, s.I4)(i.$, { paddingInline: 8, marginInlineStart: -8 });
  var h = a(78773), g = a(78370);
  let f = function() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", { mtgApiClient: t2 } = (0, g.p)(), a2 = (0, d.useCallback)(async (a3) => {
      let { pageParam: r2 = 1 } = a3, n2 = new URLSearchParams({ category: "", page: r2.toString(), perPage: "24", search: e2, use_new_elastic_search: "true" }), l2 = await t2.get("/v1/illustrations?".concat(n2.toString()));
      return { images: l2.images.filter((e3) => !!e3.thumb_suffix_ext).map((e3) => ({ image_name: e3.image_name, file_name: e3.file_name, category: e3.category, thumb_suffix_ext: e3.thumb_suffix_ext })), search_metadata: { page: l2.search_metadata.page, perPage: l2.search_metadata.perPage }, total: l2.total };
    }, [t2, e2]);
    return (0, h.useInfiniteQuery)({ queryKey: ["mtg-illustrations", e2], queryFn: a2, getNextPageParam: (e3) => {
      let { page: t3, perPage: a3 } = e3.search_metadata;
      return t3 < Math.ceil(e3.total / a3) ? t3 + 1 : void 0;
    }, enabled: e2.length > 0, refetchOnWindowFocus: false, retry: false });
  };
  var x = a(98280), y = a(65e3);
  let b = [{ image_name: "Heart infarct", file_name: "heart_infarct", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Heart with endocarditis", file_name: "heart_with_endocarditis", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Heart surgery finochietto 2", file_name: "heart_surgery_finochietto_2", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Pregnant Rat", file_name: "pregnant_rat", category: "Laboratory animals", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Brain hypothalamus lateral", file_name: "brain_hypothalamus_lateral", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Brain transversal cut perspective view", file_name: "brain_transversal_cut_perspective_view", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Left lung heart human", file_name: "left_lung_heart_human", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Lung cancer", file_name: "lung_cancer", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Nervous system", file_name: "nervous_system", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Nervous system body", file_name: "nervous_system_body", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Apoptosis cell 1", file_name: "apoptosis_cell_1", category: "Cells", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Cell fusion proteins surface fusing", file_name: "cell_fusion_proteins_surface_fusing", category: "Biomolecules", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Stem cells 2", file_name: "stem_cells_2", category: "Cells", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Cell prophase 2", file_name: "cell_prophase_2", category: "Cells", thumb_suffix_ext: "-thumb.webp" }, { image_name: "2d cell culture", file_name: "2d_cell_culture", category: "Cells", thumb_suffix_ext: "-thumb.webp" }, { image_name: "petri dish cell totipotent", file_name: "petri_dish_totipotent", category: "Cells", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Rat 3", file_name: "rat_3", category: "Laboratory animals", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Rat intracardiac puncture", file_name: "rat_intracardiac_puncture", category: "Laboratory animals", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Mouse omentum", file_name: "mouse_omentum", category: "Laboratory animals", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Rat heart", file_name: "rat_heart", category: "Laboratory animals", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Heart", file_name: "heart", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Cranial nerves brain", file_name: "cranial_nerves_brain", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Hemopneumothorax lung", file_name: "hemopneumothorax_lung", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }, { image_name: "Liver side", file_name: "liver_side", category: "Human Anatomy", thumb_suffix_ext: "-thumb.webp" }], v = (e2) => {
    let { illustration: t2, isSelected: a2, isDisabled: n2 = false, onToggle: o2, onPreview: c2 } = e2;
    return (0, r.jsxs)("div", { className: ["flex flex-col rounded-lg border border-solid shadow-md overflow-hidden", a2 ? "border-blue-10" : "border-gray-6"].filter(Boolean).join(" "), children: [(0, r.jsxs)("div", { className: "relative group", children: [(0, r.jsx)("img", { src: (0, u.Zv)(t2), alt: t2.image_name, className: "h-44 p-2 w-full object-contain" }), c2 && (0, r.jsx)("div", { className: "absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none", children: (0, r.jsx)(w, { color: "tertiary", size: "small", onClick: () => c2(t2), leftIcon: (0, r.jsx)(l.I, { name: "Eye", variant: "regular" }), "aria-label": "Preview reference", children: "Preview" }) }), a2 && (0, r.jsx)("button", { type: "button", disabled: n2, onClick: () => o2(t2), "aria-label": "Deselect reference", className: "absolute top-2 right-2 w-5 h-5 rounded border-2 border-solid flex items-center justify-center cursor-pointer p-0 bg-blue-10 border-blue-10", children: (0, r.jsx)(l.I, { name: "check", variant: "solid", width: 10, color: "white" }) })] }), (0, r.jsxs)("div", { className: "flex flex-col pt-2 px-3 pb-4 border-t border-b-0 border-x-0 border-solid border-gray-6", children: [(0, r.jsx)("div", { className: "text-sm font-medium mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap", children: t2.image_name }), (0, r.jsx)("div", { className: "text-xs text-gray-10 mb-3", children: t2.category }), (0, r.jsx)(i.$, { color: a2 ? "outlined" : "secondaryBlue", size: "small", disabled: n2, onClick: () => o2(t2), css: { paddingBlock: 4, ...a2 && { borderColor: s.w4.colors.gray6, color: s.w4.colors.red9 }, ...n2 && { opacity: 0.5 } }, children: a2 ? "Remove" : "Select" })] })] });
  }, w = (0, s.I4)(i.$, { pointerEvents: "auto", backgroundColor: s.w4.colors.gray1, color: s.w4.colors.gray12, paddingBlock: 0, height: (0, c.D)(32) }), _ = (e2) => {
    var t2;
    let { studyField: a2, tags: n2, selectedIllustrations: s2, maxSelections: o2 = q, onToggle: c2, onSearchFocus: u2, onPreview: m2 } = e2, p2 = !a2 && 0 === n2.length, { data: h2, isInitialLoading: g2, fetchNextPage: w2, hasNextPage: _2, isFetchingNextPage: j2 } = f(n2.length ? n2.join("---") : a2), C2 = p2 ? b : null != (t2 = null == h2 ? void 0 : h2.pages.flatMap((e3) => e3.images)) ? t2 : [], I2 = d.useRef(null);
    return d.useEffect(() => {
      let e3 = I2.current;
      if (!e3) return;
      let t3 = new IntersectionObserver((e4) => {
        let [t4] = e4;
        (null == t4 ? void 0 : t4.isIntersecting) && _2 && !j2 && w2();
      }, { threshold: 0.1 });
      return t3.observe(e3), () => t3.disconnect();
    }, [_2, j2, w2]), (0, r.jsx)("div", { className: "relative flex-grow", style: { minHeight: 0 }, children: (0, r.jsxs)("div", { className: "h-full overflow-y-auto pt-2 px-6 pb-4", children: [p2 && (0, r.jsxs)("h3", { className: "text-xs font-medium text-gray-12 flex gap-2 items-center mb-2 text-blue-9", children: [(0, r.jsx)("span", { className: "text-blue-9", children: (0, r.jsx)(l.I, { name: "arrowTrendUp", variant: "regular" }) }), "POPULAR ILLUSTRATIONS"] }), (0, r.jsx)("h3", { className: "text-xs font-medium text-gray-11 mb-3", children: 1 === o2 ? "Select one illustration as a base for your visual" : "Select upto two illustrations as a base for your visual" }), (0, r.jsxs)("div", { className: "grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4", children: [!p2 && g2 && Array.from({ length: 3 }).map((e3, t3) => (0, r.jsx)(x.j, { height: "160px" }, t3)), C2.map((e3) => (0, r.jsx)(v, { illustration: e3, isSelected: s2.some((t3) => t3.file_name === e3.file_name), isDisabled: s2.length >= o2 && !s2.some((t3) => t3.file_name === e3.file_name), onToggle: c2, onPreview: m2 }, e3.file_name))] }), p2 && (0, r.jsxs)("div", { className: "flex gap-2 items-center border border-solid border-gray-6 rounded-xl bg-gray-2 p-4 mt-6", children: [(0, r.jsxs)("div", { className: "flex-grow", children: [(0, r.jsx)("h3", { className: "text-base text-gray-12 font-semibold mb-1", children: "Looking for something specific?" }), (0, r.jsx)("p", { className: "text-sm text-gray-11", children: "Search our full library by organ, cell, pathway, or topic." })] }), (0, r.jsx)(i.$, { leftIcon: (0, r.jsx)(l.I, { name: "magnifyingGlass", variant: "regular" }), onClick: u2, children: "Search all illustrations" })] }), !p2 && _2 && (0, r.jsx)("div", { ref: I2, className: "flex justify-center mt-4 py-2", children: j2 && (0, r.jsx)(y.y, { size: 24 }) })] }) });
  };
  var j = a(60083), C = a(65026), I = a(87529), k = a(22465), D = a(16089), N = a(57138), S = a(14997), P = a(90589), E = a(36061), R = a(64719), T = a(88634), A = a(58855), L = a(65697), H = a(17608);
  let M = (e2) => {
    let { mtgApiClient: t2 } = (0, g.p)(), a2 = (0, d.useCallback)(async () => {
      let a3 = "/v1/tags?search=".concat(encodeURIComponent(e2));
      return await t2.get(a3);
    }, [t2, e2]);
    return (0, h.useQuery)({ queryKey: ["mtg-tags", e2], queryFn: a2, retry: false });
  };
  var z = a(83467), B = a(8679), U = a.n(B);
  let F = (e2) => {
    let { setTags: t2, inputRef: a2 } = e2, n2 = d.useId(), [i2, s2] = d.useState(false), [o2, c2] = d.useState(""), [u2, m2] = d.useState([]), { data: p2 = [], isLoading: h2 } = M((0, z.d)(o2, 300)), g2 = (e3) => {
      m2(e3), null == t2 || t2(e3);
    }, f2 = () => {
      let e3 = o2.trim();
      if (!e3) return;
      let t3 = e3.toLowerCase(), a3 = p2.find((e4) => e4.toLowerCase() === t3), r2 = null != a3 ? a3 : e3;
      u2.includes(r2) || g2([...u2, r2]), c2("");
    }, x2 = (e3) => {
      "Enter" === e3.key && f2();
    };
    return (0, r.jsxs)(j.i, { items: p2, value: u2, multiple: true, filter: null, onValueChange: g2, inputValue: o2, onInputValueChange: c2, inputRef: a2, open: i2, onOpenChange: s2, children: [(0, r.jsx)("div", { className: U().Container, children: (0, r.jsxs)(C.v, { className: U().InputGroup, children: [(0, r.jsx)(I.H, { className: U().Chips, children: (0, r.jsx)(k.p, { children: (e3) => (0, r.jsxs)(d.Fragment, { children: [e3.map((e4) => (0, r.jsxs)(D.e, { className: U().Chip, "aria-label": e4, children: [e4, (0, r.jsx)(N.a, { className: U().ChipRemove, "aria-label": "Remove ".concat(e4), children: (0, r.jsx)(l.I, { name: "faClose", variant: "regular" }) })] }, e4)), (0, r.jsx)(S.o, { id: n2, placeholder: e3.length > 0 ? "" : "Search illustrations, diagrams, organs, pathways, cells", className: U().Input, onKeyDown: x2, onFocus: () => s2(true) })] }) }) }), (0, r.jsx)("span", { className: U().SearchButtonWrapper, onMouseDown: (e3) => e3.preventDefault(), children: (0, r.jsx)(W, { type: "button", size: "small", "aria-label": "Search", onClick: () => f2(), children: (0, r.jsx)(l.I, { name: "magnifyingGlass", variant: "regular" }) }) })] }) }), (0, r.jsx)(P.K, { children: (0, r.jsx)(E.o, { className: U().Positioner, sideOffset: 4, children: (0, r.jsxs)(R.I, { className: U().Popup, "data-region-annotation-scope": "true", children: [(0, r.jsx)(T.$, { children: (0, r.jsx)("div", { className: U().Empty, children: h2 ? "Loading..." : "No tags found." }) }), (0, r.jsx)(A.e, { children: (e3) => (0, r.jsxs)(L.x, { className: U().Item, value: e3, children: [(0, r.jsx)(H.Q, { className: U().ItemIndicator, children: (0, r.jsx)(l.I, { name: "check", variant: "regular" }) }), (0, r.jsx)("span", { className: U().ItemText, children: e3 })] }, e3) })] }) }) })] });
  }, W = (0, s.I4)(i.$, { width: (0, c.D)(24), height: (0, c.D)(24), padding: 0 }), O = (e2) => {
    let { selectedIllustrations: t2, onToggle: a2, onBack: n2, onPreview: i2 } = e2;
    return (0, r.jsxs)("div", { className: "relative flex-grow flex flex-col gap-4", style: { minHeight: 0 }, children: [(0, r.jsxs)("div", { className: "px-6", children: [(0, r.jsx)(V, { color: "tertiary", size: "small", leftIcon: (0, r.jsx)(l.I, { name: "arrowLeft", variant: "regular" }), onClick: n2, children: "Back" }), (0, r.jsx)("h3", { className: "text-xs font-semibold text-gray-11 mt-2", children: "SELECTED ILLUSTRATIONS" })] }), (0, r.jsx)("div", { className: "flex-grow overflow-y-auto px-6 pb-4", style: { minHeight: 0 }, children: (0, r.jsx)("div", { className: "grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4", children: t2.map((e3) => (0, r.jsx)(v, { illustration: e3, isSelected: true, onToggle: a2, onPreview: i2 }, e3.file_name)) }) })] });
  }, V = (0, s.I4)(i.$, { paddingInline: 8, marginInlineStart: -8 }), Y = () => {
    let { mtgApiClient: e2 } = (0, g.p)(), t2 = (0, d.useCallback)(async () => await e2.get("/v1/study-fields"), [e2]);
    return (0, h.useQuery)({ queryKey: ["mtg-study-fields"], queryFn: t2, retry: false });
  }, $ = { "Medical Science": "heart", Nutrition: "appleWhole", Odontology: "stethoscope", Pharmacy: "capsules", Nursing: "heartPulse", "Animal Science": "pawSimple", "Plant Science": "leaf", Biology: "microscope", "Molecular Sciences": "atomSimple", "Life Science": "dna", Pharmacology: "flask", "Environmental Science": "tree", Humanities: "bookOpen", STEM: "graduationCap", Others: "borderAll" }, X = (e2) => {
    let { studyField: t2, setStudyField: a2 } = e2, { data: n2, isLoading: i2 } = Y();
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("h3", { className: "text-xs font-medium text-gray-11 mb-3", children: "SUBJECT AREAS" }), (0, r.jsxs)("div", { className: "flex flex-col gap-1", children: [i2 && (0, r.jsx)(r.Fragment, { children: Array.from({ length: 10 }).map((e3, t3) => (0, r.jsx)("span", { className: "rounded-full overflow-hidden", children: (0, r.jsx)(x.j, { height: "37px", width: "100%" }, t3) }, t3)) }), null == n2 ? void 0 : n2.map((e3) => {
      var n3;
      return (0, r.jsxs)(G, { onClick: () => a2(t2 === e3.name ? "" : e3.name), color: "tertiary", size: "small", "aria-selected": t2 === e3.name, children: [(0, r.jsx)(l.I, { name: null != (n3 = $[e3.name]) ? n3 : "borderAll", variant: "regular" }), e3.name] }, e3.id);
    })] })] });
  }, G = (0, s.I4)(i.$, { textAlign: "start", color: s.w4.colors.gray12, display: "flex", alignItems: "center", gap: (0, c.D)(8), paddingInline: (0, c.D)(16), borderRadius: "9999px", '&[data-state="active"], &[aria-selected="true"]': { color: s.w4.colors.blue11 } }), q = 2, Q = (e2) => {
    let { illustrations: t2 = [], onClose: a2, maxSelections: s2 = q } = e2, [o2, c2] = d.useState(""), [u2, p2] = d.useState([]), [h2, g2] = d.useState(t2), [f2, x2] = d.useState(false), [y2, b2] = d.useState(null), v2 = d.useRef(null), w2 = (e3) => {
      g2(e3), 0 === e3.length && x2(false);
    }, j2 = (e3) => {
      h2.some((t3) => t3.file_name === e3.file_name) ? w2(h2.filter((t3) => t3.file_name !== e3.file_name)) : h2.length < s2 && w2([...h2, e3]);
    };
    return (0, r.jsx)(n.y, { onClose: a2, style: "screenCover", isDismissable: false, children: (0, r.jsxs)(J, { "data-region-annotation-scope": "true", onContextMenu: (e3) => e3.preventDefault(), children: [(0, r.jsxs)("div", { className: "flex items-center justify-between p-4", children: [(0, r.jsx)("h2", { className: "text-xl font-medium px-2", children: "Choose from 25,000+ scientifically accurate illustrations to guide your AI-generated visual" }), (0, r.jsx)(Z, { onClick: () => a2(), color: "tertiary", "aria-label": "Clear", children: (0, r.jsx)(l.I, { name: "faClose", variant: "regular" }) })] }), (0, r.jsxs)("div", { className: "relative flex-grow flex", style: { minHeight: 0 }, children: [0 === u2.length && (0, r.jsx)("div", { className: "hidden sm:block flex-shrink-0 ps-6 pb-4 w-60 h-full overflow-y-auto", children: (0, r.jsx)(X, { studyField: o2, setStudyField: (e3) => {
      b2(null), requestAnimationFrame(() => c2(e3));
    } }) }), (0, r.jsxs)("div", { className: "flex-grow flex flex-col gap-2 h-full", children: [(0, r.jsx)(F, { inputRef: v2, setTags: p2 }), f2 ? (0, r.jsx)(O, { selectedIllustrations: h2, onToggle: j2, onBack: () => x2(false), onPreview: b2 }) : (0, r.jsx)(_, { studyField: o2, tags: u2, selectedIllustrations: h2, maxSelections: s2, onToggle: j2, onSearchFocus: () => {
      var e3;
      return null == (e3 = v2.current) ? void 0 : e3.focus();
    }, onPreview: b2 })] }), y2 && (0, r.jsx)(m, { illustration: y2, isSelected: h2.some((e3) => e3.file_name === y2.file_name), isDisabled: h2.length >= s2 && !h2.some((e3) => e3.file_name === y2.file_name), onToggle: (e3) => {
      j2(e3), b2(null);
    }, onClose: () => b2(null) })] }), h2.length > 0 && (0, r.jsxs)("div", { className: "flex flex-wrap gap-4 items-center border-t border-b-0 border-x-0 border-solid border-gray-6 px-6 py-4", children: [(0, r.jsxs)("div", { className: "text-sm font-medium text-blue-10 me-auto", children: [h2.length, "/", s2, " illustrations selected.", s2 - h2.length > 0 && " You can add ".concat(s2 - h2.length, " more.")] }), (0, r.jsx)(i.$, { color: "secondaryBlue", onClick: () => a2(), children: "Cancel" }), 1 === h2.length || f2 ? (0, r.jsx)(i.$, { color: "primary", onClick: () => a2(h2), children: 1 === h2.length ? "Add selected illustration" : "Add selected illustrations" }) : (0, r.jsx)(i.$, { color: "primary", onClick: () => x2(true), children: "Preview selected illustrations" })] })] }) });
  }, J = (0, s.I4)(o.az, { width: "calc(100% - 6rem)", height: "calc(100vh - 6rem)", "@sm": { width: "calc(100% - 2rem)" }, maxWidth: (0, c.D)(1176), maxHeight: (0, c.D)(752), borderRadius: (0, c.D)(16), background: s.w4.colors.white, margin: "auto", display: "flex", flexDirection: "column", opacity: 1, transform: "scale(1)", transition: "opacity 200ms ease-out, transform 200ms ease-out", "@starting-style": { opacity: 0, transform: "scale(0.95)" }, "& img": { userSelect: "none", "-webkit-user-drag": "none", "-webkit-touch-callout": "none" } }), Z = (0, s.I4)(i.$, { width: (0, c.D)(36), height: (0, c.D)(36), fontSize: (0, c.D)(20), padding: 0, display: "flex", alignItems: "center", justifyContent: "center" });
}, 60366: (e, t, a) => {
  "use strict";
  a.d(t, { Q: () => n, u: () => l });
  var r = a(18878);
  function n(e2) {
    let t2 = e2.lastIndexOf(".");
    return -1 === t2 || 0 === t2 ? "" : e2.slice(t2 + 1);
  }
  function l(e2) {
    let t2 = ".".concat(n(e2).toLowerCase());
    return r.dg.includes(t2);
  }
}, 63030: (e, t, a) => {
  "use strict";
  a.d(t, { F: () => _ });
  var r = a(80263), n = a(53939), l = a(49318), i = a(5796), s = a(49863), o = a(20785), c = a(12518), d = a(10500), u = a(22102), m = a(94652), p = a(8898), h = a(26204), g = a(68492), f = a(16669), x = a(11757), y = a(48883), b = a(53239);
  let v = (e2) => [{ boosterCardSubHeading: "Covers generating and exporting your figures.<br>One-time, no auto-renewal.", upgradeToProCardSubHeading: "Pro offers higher limits", primeCardDescription: "3x more image generation", proCardDescription: "6x more image generation", addonProNudgeText: "Get higher limits for more illustrations", featureList: [{ id: 1, featureName: "AI-assisted figure generation", primePlan: "3x more", proPlan: "6x more" }, { id: 2, featureName: "Upscaling", primePlan: "300, 600, 900 DPI", proPlan: "300, 600, 900 DPI" }, { id: 3, featureName: "Custom expert - designed illustration", primePlan: "-", proPlan: "1/mo" }, { id: 4, featureName: "High-resolution SVG exports", showTickPrime: true, showTickPro: true }, { id: 5, featureName: "Commercial use authorization", showTickPrime: true, showTickPro: true }, { id: 6, featureName: "Canvas editing (coming soon)", showTickPrime: true, showTickPro: true }, { id: 7, featureName: "Early access to new features", primePlan: "-", showTickPro: true }], plans: "Plans", free: "Free", prime: "Prime", currentPlan: "Current plan", getStarted: "Get started", onwards: "onwards", perYear: "BEST VALUE", greenTextSaving: "Save ", effectively: "Effectively", cardSubHeading: "Valid for one year from purchase", cardHeading: "Buy More", buttonCta: "Continue to payment", vwoPerMonthTag: "<b style='font-size: 20px; line-height: 32px; color: #051E57; font-weight: 700;'>{{price}}</b> /month", taxStatement: "Taxes applicable at checkout", ...e2 }], w = (e2, t2) => {
    let a2 = { upgrade: "Keep creating illustrations with more allowance, upgrade now!", creditsExhausted: "You don't have enough usage credits to complete this action. Upgrade to continue creating illustrations.", creditsExhaustedCreating: "Upgrade to create more visuals, keep editing & unlock more export options.", creditsExhaustedEditing: "Upgrade to keep editing your visuals, create more & unlock more export options.", exportSvg: "Upgrade to export editable SVGs, create more visuals & keep refining your work.", exportPptx: "Upgrade to export editable PPTX files, create more visuals & keep refining your work.", exportUpscale: "Upgrade for high-resolution upscaling.", exportWatermarkFree: "Upgrade for more figures and watermark free exports" }, r2 = t2 || "creditsExhaustedCreating" !== e2 && "creditsExhaustedEditing" !== e2 ? e2 : "creditsExhausted";
    return r2 ? a2[r2] : a2.upgrade;
  }, _ = (e2) => {
    var t2;
    let { isOpen: a2, setOpen: f2, intentType: x2 } = e2, { authState: _2 } = (0, y.Z)(), C = "logged in" === _2.name ? _2.user.partner : "ENG", { data: I } = (0, n.a)(), k = !!I && !I.isPrime && !I.isPro, [D, N] = (0, b.useState)((null == I ? void 0 : I.isPrime) ? "IND" === C ? "credits-ind-2000" : "credits-2000" : "paperpal-prime"), { shouldShowProNudge: S, shouldShowProUpgradeNudge: P, isLoading: E, isActivePrimePlan: R } = (0, l.o)(_2), { data: T } = (0, i.w)(), A = null != (t2 = null == T ? void 0 : T.ENABLE_TWO_STEP_PLAN_SELECTION) && t2 && S && !P, { data: L } = (0, s.Yq)({ authState: _2, couponType: P ? "upgrade" : void 0 }), { addOnData: H } = (0, o.c)(C, { feature: "CREDITS" }), M = (0, b.useMemo)(() => {
      if (!H) return null;
      let e3 = 0;
      for (let t4 in H) {
        let a3 = H[t4].features.find((e4) => e4.featureName === m.Sg.CREDITS), r2 = Number(null == a3 ? void 0 : a3.featureLimit);
        a3 && r2 > 0 && (e3 = Math.max(e3, H[t4].price / r2));
      }
      for (let a3 in H) {
        let r2 = H[a3].features.find((e4) => e4.featureName === m.Sg.CREDITS);
        if (r2) {
          var t3;
          let n2, l2 = null != (t3 = { 500: "Enough to finish what you're working on", 1e3: "2x the usage, at a better rate", 2e3: "4x the usage, at our best rate" }[r2.featureLimit]) ? t3 : "", i2 = Number(r2.featureLimit);
          if (i2 > 0 && e3 > 0) {
            let t4 = H[a3].price / i2;
            e3 > t4 && (n2 = Math.max(0, Math.round((e3 - t4) / e3 * 100)).toString());
          }
          H[a3] = { ...H[a3], canBuyInQuantity: false, label: "", priceSubTag: l2, savingPercentage: n2 };
        }
      }
      return H;
    }, [H]), z = w(x2, k), B = (null == I ? void 0 : I.isPrime) ? v({ proCardHeading: z, upgradeToProCardHeading: z, proCardSubHeading: "Pro offers higher limits" }) : v({ proCardHeading: z, upgradeToProCardHeading: z }), U = (0, h.e)(), { isMobileWeb: F } = (0, d.m)(), W = window.location.origin + window.location.pathname, O = (0, c.f)({ packageData: L, selectedPack: D, queryParams: { isAddon: null != I && !!I.isPrime, ...!(null == I ? void 0 : I.isPrime) && (null == T ? void 0 : T.ENABLE_NEW_CHECKOUT) && { newCheckout: true }, continue: "exportWatermarkFree" === x2 ? "".concat(W, "?removeWatermark=true") : W } });
    if (!a2 || !L || !M || E) return null;
    let V = L.proMonthlyPackage && L.proAnnualPackage ? { prime: { [p.$j.Monthly]: L.monthlyPackage.name, [p.$j.Annual]: L.annualPackage.name }, pro: { [p.$j.Monthly]: L.proMonthlyPackage.name, [p.$j.Annual]: L.proAnnualPackage.name } } : void 0, Y = { variant: p.Qp.proPlansPopup, planPackNames: V, shouldShowProUpgradeNudge: P, partnerId: C, packs: (null == I ? void 0 : I.isPrime) ? M : L.Packs, proPacks: L.ProPacks, pack: D, selectPack: N, labels: B, popupType: (null == I ? void 0 : I.isPro) ? "add-on" : "plans", redirectToCheckoutUrl: O, continueUrl: W, isMobileWeb: F, feature: p.FZ.AI_CREDITS, showComparisonTable: !!k || void 0, enableTwoStepPlanSelection: A, source: x2 ? void 0 : p.pK.Illustrate, isActivePrimePlan: R, intentType: x2 };
    return (0, r.jsx)(u.o, { sectionName: "Illustrate Plan Purchase", children: (0, r.jsx)(j, { isRegionEnabled: U, open: a2, setOpen: f2, size: { "@sm": "small" }, children: (0, r.jsx)(g.z, { ...Y, close: () => f2(false) }) }) });
  }, j = (0, f.I4)(x.lG, { minWidth: "33rem", variants: { size: { small: { minWidth: "100%", minHeight: "100vh", msOverflowStyle: "none", "&::-webkit-scrollbar": { display: "none" }, borderRadius: 0, marginBottom: "32px" } }, isRegionEnabled: { true: { minHeight: 1 }, false: { minHeight: 300 } } } });
}, 65362: () => {
}, 74298: (e, t, a) => {
  "use strict";
  a.d(t, { R: () => d });
  var r = a(80263), n = a(53939), l = a(8122), i = a(2341), s = a(16669), o = a(83931), c = a.n(o);
  let d = (e2) => {
    let { upgradeButtonVariant: t2, ...a2 } = e2, { getAsset: s2 } = (0, l.Q)(), { data: o2 } = (0, n.a)();
    if (!o2 || (o2.isPrime || o2.isPro) && o2.usedPercent < 80) return null;
    let d2 = o2.isPro ? "Buy Usage" : "Upgrade", p = o2.isPro ? "buy-booster-button" : o2.isPrime ? "upgrade-to-pro-button" : "upgrade-to-prime-button", h = o2.isPro || o2.isPrime ? (0, r.jsx)(c(), { src: "https://cdn.paperpal.com/assets/images/icons/pro-icon.webp", alt: "pro-icon", width: 18, height: 16 }) : (0, r.jsx)(c(), { src: s2("/plans-icon.png"), alt: "prime-icon", width: 18, height: 16 }), g = o2.isPro || o2.isPrime ? "blueberryReversed" : "primary", f = o2.isPro || o2.isPrime ? "pro" : "prime";
    return "text" === t2 ? (0, r.jsx)(u, { variant: "link", dataId: p, trackingProperties: { intent: "upgrade-intent" }, rightIcon: h, ...a2, children: d2 }) : "outline" === t2 ? (0, r.jsx)(i.u, { color: "secondaryBlue", dataId: p, trackingProperties: { intent: "upgrade-intent" }, ...a2, children: d2 }) : (0, r.jsx)(m, { color: g, upgradeTo: f, dataId: p, trackingProperties: { intent: "upgrade-intent" }, leftIcon: h, ...a2, children: d2 });
  }, u = (0, s.I4)(i.u, { fontWeight: s.w4.fontWeights.medium, color: s.w4.colors.blue9 }), m = (0, s.I4)(i.u, { variants: { upgradeTo: { prime: { "&:hover": { backgroundColor: s.w4.colors.blue10 }, "&:active": { backgroundColor: s.w4.colors.blue10 } }, pro: { "&:hover": { backgroundColor: s.w4.colors.blue11 }, "&:active": { backgroundColor: s.w4.colors.blue11 } } } } });
}, 78393: (e, t, a) => {
  "use strict";
  function r(e2, t2) {
    let a2 = "".concat("https://cdn-paperpal-prod.paperpal.com", "/").concat(e2);
    return t2 ? "".concat(a2, "?v=").concat(t2) : a2;
  }
  a.d(t, { f: () => r });
}, 82175: (e, t, a) => {
  "use strict";
  a.d(t, { UV: () => l, Yu: () => n, sI: () => i });
  let r = /* @__PURE__ */ new Map();
  function n(e2, t2) {
    r.set(e2, t2);
  }
  function l(e2) {
    let t2, a2, n2 = r.get(e2);
    if (!n2) return;
    r.delete(e2);
    let l2 = () => {
      n2.cancelUploads();
    };
    return { formValue: n2.formValue, cancel: l2, resolve: () => {
      var e3, r2;
      if (a2) return a2;
      let i2 = new Promise((e4) => {
        t2 = setTimeout(() => {
          l2(), e4({ ok: false, error: Error("Attachment upload timed out"), cancelled: false });
        }, 96e4);
      });
      return a2 = Promise.race([Promise.all([null != (e3 = n2.imageUpload) ? e3 : Promise.resolve(void 0), null != (r2 = n2.documentUpload) ? r2 : Promise.resolve(void 0)]), i2]).then((e4) => {
        var t3, a3;
        if (!Array.isArray(e4)) throw e4.error;
        let [r3, l3] = e4;
        if (r3 && !r3.ok) throw r3.error;
        if (l3 && !l3.ok) throw l3.error;
        let i3 = null == (t3 = n2.formValue.images) ? void 0 : t3[0], s = null == (a3 = n2.formValue.documents) ? void 0 : a3[0];
        return { ...n2.formValue, images: i3 && r3 ? [{ name: i3.name, ...r3.data }] : n2.formValue.images, documents: s && l3 ? [{ user_uploaded_file_name: s.user_uploaded_file_name, document_id: l3.data.document_id }] : n2.formValue.documents };
      }).finally(() => {
        t2 && clearTimeout(t2);
      });
    } };
  }
  function i(e2) {
    let t2 = r.get(e2);
    null == t2 || t2.cancelUploads(), r.delete(e2);
  }
}, 87046: (e, t, a) => {
  "use strict";
  a.d(t, { a: () => c });
  var r = a(80263), n = a(77651), l = a(16669), i = a(85753), s = a(50692), o = a(53239);
  let c = (e2) => {
    let { disablePanZoom: t2, renderImageWrapper: a2, onImageBoxChange: l2, ...i2 } = e2, s2 = (0, o.useRef)(null), c2 = (0, o.useRef)(null), u2 = (0, o.useRef)(null), g = (0, o.useRef)({ scale: 1, tx: 0, ty: 0, baseScale: 1, imgW: 0, imgH: 0 }), f = (0, o.useRef)(null), x = (0, o.useRef)(null), [y, b] = (0, o.useState)(100), [v, w] = (0, o.useState)("grab"), _ = (0, o.useRef)(t2);
    _.current = t2;
    let j = (0, o.useCallback)(() => {
      let { scale: e3, tx: t3, ty: a3, imgW: r2, imgH: n2, baseScale: l3 } = g.current, i3 = u2.current, s3 = c2.current;
      i3 && s3 && r2 && (_.current ? (i3.style.width = "".concat(r2 * e3, "px"), i3.style.height = "".concat(n2 * e3, "px"), s3.style.transform = "translate(-50%, -50%)") : (i3.style.width = "".concat(r2, "px"), i3.style.height = "".concat(n2, "px"), s3.style.transform = "translate(calc(-50% + ".concat(t3, "px), calc(-50% + ").concat(a3, "px)) scale(").concat(e3, ")")), b(Math.round(e3 / l3 * 100)));
    }, []), C = (0, o.useCallback)(() => {
      let e3 = s2.current;
      if (!e3) return;
      let { scale: t3, imgW: a3, imgH: r2 } = g.current, n2 = Math.max(0, (a3 * t3 - e3.clientWidth) / 2), l3 = Math.max(0, (r2 * t3 - e3.clientHeight) / 2);
      g.current.tx = Math.max(-n2, Math.min(n2, g.current.tx)), g.current.ty = Math.max(-l3, Math.min(l3, g.current.ty));
    }, []), I = (0, o.useCallback)(() => {
      let e3 = s2.current;
      if (!e3) return;
      let { imgW: t3, imgH: a3 } = g.current;
      if (!t3 || !a3) return;
      let r2 = Math.max(e3.clientHeight - 64, 0), n2 = Math.min(e3.clientWidth / t3, r2 / a3);
      g.current = { ...g.current, scale: n2, baseScale: n2, tx: 0, ty: 0 }, j();
    }, [j]), k = (0, o.useCallback)((e3, t3, a3) => {
      let { scale: r2 } = g.current, n2 = e3 / r2;
      g.current.tx = t3 + (g.current.tx - t3) * n2, g.current.ty = a3 + (g.current.ty - a3) * n2, g.current.scale = e3, C(), j();
    }, [C, j]), D = (0, o.useCallback)((e3, t3, a3) => {
      let r2 = s2.current;
      if (!r2) return;
      let n2 = r2.getBoundingClientRect(), l3 = t3 - n2.left - r2.clientWidth / 2, i3 = a3 - n2.top - r2.clientHeight / 2, { scale: o2, baseScale: c3 } = g.current;
      k(Math.max(0.25 * c3, Math.min(2 * c3, o2 * e3)), l3, i3);
    }, [k]), N = (0, o.useCallback)(() => {
      let { scale: e3, baseScale: t3 } = g.current, a3 = Math.round(e3 / t3 * 100) / 100;
      a3 >= 2 || k(Math.min(2, (Math.floor(a3 / 0.25) + 1) * 0.25) * t3, 0, 0);
    }, [k]), S = (0, o.useCallback)(() => {
      let { scale: e3, baseScale: t3 } = g.current, a3 = Math.round(e3 / t3 * 100) / 100;
      a3 <= 0.25 || k(Math.max(0.25, (Math.ceil(a3 / 0.25) - 1) * 0.25) * t3, 0, 0);
    }, [k]);
    (0, o.useEffect)(() => {
      let e3 = u2.current;
      if (!e3) return;
      let t3 = () => {
        g.current.imgW = e3.naturalWidth, g.current.imgH = e3.naturalHeight, I();
      };
      if (!e3.complete || !e3.naturalWidth) return e3.addEventListener("load", t3), () => e3.removeEventListener("load", t3);
      t3();
    }, [i2.src, I]), (0, o.useEffect)(() => {
      t2 && I();
    }, [t2, I]);
    let P = (0, o.useRef)(l2);
    P.current = l2;
    let E = (0, o.useCallback)(() => {
      let e3 = P.current;
      if (!e3) return;
      let t3 = u2.current, { imgW: a3, imgH: r2 } = g.current;
      if (!t3 || !a3 || !r2) return void e3(void 0);
      let n2 = t3.getBoundingClientRect();
      e3({ left: n2.left, top: n2.top, width: n2.width, height: n2.height, naturalWidth: a3, naturalHeight: r2 });
    }, []);
    (0, o.useEffect)(() => {
      E();
    }, [y, t2, E]), (0, o.useEffect)(() => {
      let e3 = s2.current;
      if (!e3) return;
      let t3 = new ResizeObserver(() => E());
      return t3.observe(e3), () => t3.disconnect();
    }, [E]), (0, o.useEffect)(() => {
      let e3 = s2.current;
      if (!e3 || t2) return;
      let a3 = (e4) => {
        f.current = { lastX: e4.clientX, lastY: e4.clientY }, w("grabbing"), e4.preventDefault();
      }, r2 = (e4) => {
        f.current && (g.current.tx += e4.clientX - f.current.lastX, g.current.ty += e4.clientY - f.current.lastY, f.current = { lastX: e4.clientX, lastY: e4.clientY }, C(), j());
      }, n2 = () => {
        f.current = null, w("grab");
      }, l3 = (e4) => {
        e4.preventDefault(), D(e4.deltaY < 0 ? 1.1 : 0.9, e4.clientX, e4.clientY);
      }, i3 = (e4) => {
        if (e4.preventDefault(), 1 === e4.touches.length) {
          let t3 = e4.touches[0];
          f.current = { lastX: t3.clientX, lastY: t3.clientY }, x.current = null;
        } else if (2 === e4.touches.length) {
          f.current = null;
          let t3 = e4.touches[0], a4 = e4.touches[1];
          x.current = { dist: Math.hypot(t3.clientX - a4.clientX, t3.clientY - a4.clientY), midX: (t3.clientX + a4.clientX) / 2, midY: (t3.clientY + a4.clientY) / 2 };
        }
      }, o2 = (e4) => {
        if (e4.preventDefault(), 1 === e4.touches.length && f.current) {
          let t3 = e4.touches[0];
          g.current.tx += t3.clientX - f.current.lastX, g.current.ty += t3.clientY - f.current.lastY, f.current = { lastX: t3.clientX, lastY: t3.clientY }, C(), j();
        } else if (2 === e4.touches.length && x.current) {
          let t3 = e4.touches[0], a4 = e4.touches[1], r3 = Math.hypot(t3.clientX - a4.clientX, t3.clientY - a4.clientY), n3 = (t3.clientX + a4.clientX) / 2, l4 = (t3.clientY + a4.clientY) / 2;
          D(r3 / x.current.dist, n3, l4), g.current.tx += n3 - x.current.midX, g.current.ty += l4 - x.current.midY, x.current = { dist: r3, midX: n3, midY: l4 }, C(), j();
        }
      }, c3 = (e4) => {
        e4.touches.length < 2 && (x.current = null), 0 === e4.touches.length && (f.current = null);
      };
      return e3.addEventListener("mousedown", a3), window.addEventListener("mousemove", r2), window.addEventListener("mouseup", n2), e3.addEventListener("wheel", l3, { passive: false }), e3.addEventListener("touchstart", i3, { passive: false }), e3.addEventListener("touchmove", o2, { passive: false }), e3.addEventListener("touchend", c3), () => {
        e3.removeEventListener("mousedown", a3), window.removeEventListener("mousemove", r2), window.removeEventListener("mouseup", n2), e3.removeEventListener("wheel", l3), e3.removeEventListener("touchstart", i3), e3.removeEventListener("touchmove", o2), e3.removeEventListener("touchend", c3);
      };
    }, [D, C, j, t2]);
    let R = (0, r.jsx)("img", { ref: u2, ...i2, draggable: false, style: { display: "block", maxWidth: "none", pointerEvents: "none" } });
    return (0, r.jsxs)("div", { ref: s2, style: { position: "relative", width: "100%", height: "100%", overflow: "hidden", cursor: t2 ? "crosshair" : v, touchAction: "none", userSelect: "none" }, children: [(0, r.jsx)("div", { ref: c2, style: { position: "absolute", left: "50%", top: "50%", willChange: "transform" }, children: a2 ? a2(R) : R }), (0, r.jsxs)("div", { className: "absolute bottom-0 right-0 flex", children: [(0, r.jsx)(m, { onClick: S, color: "secondary", size: "tiny", "aria-label": "Zoom out", children: (0, r.jsx)(n.I, { name: "minus", variant: "regular" }) }), (0, r.jsxs)(d, { color: "secondary", size: "tiny", onClick: I, children: [y, "%"] }), (0, r.jsx)(p, { onClick: N, color: "secondary", size: "tiny", "aria-label": "Zoom in", children: (0, r.jsx)(n.I, { name: "Plus", variant: "regular" }) }), (0, r.jsx)(h, { onClick: I, color: "secondary", size: "tiny", "aria-label": "Reset zoom", children: (0, r.jsx)(n.I, { name: "arrowRotateLeft", variant: "regular" }) })] })] });
  }, d = (0, l.I4)(i.$, { color: l.w4.colors.gray12, borderRadius: 0, borderLeftWidth: 0, borderRightWidth: 0, minWidth: (0, s.D)(56) }), u = (0, l.I4)(i.$, { color: l.w4.colors.gray12, width: (0, s.D)(32), height: (0, s.D)(32), padding: 0 }), m = (0, l.I4)(u, { borderTopRightRadius: 0, borderBottomRightRadius: 0 }), p = (0, l.I4)(u, { borderRadius: 0, borderRightWidth: 0 }), h = (0, l.I4)(u, { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 });
}, 96864: (e, t, a) => {
  "use strict";
  a.d(t, { q: () => h });
  var r = a(80263), n = a(74340), l = a(77651), i = a(85753), s = a(16669), o = a(50692), c = a(53239), d = a(7908), u = a(87046);
  let m = { flat: "https://cdn.paperpal.com/assets/images/ai-illustrate/".concat(encodeURIComponent("heart-flat"), ".png"), isometric: "https://cdn.paperpal.com/assets/images/ai-illustrate/".concat(encodeURIComponent("heart-isometric-3d"), ".png"), photorealistic: "https://cdn.paperpal.com/assets/images/ai-illustrate/".concat(encodeURIComponent("heart-photorealistic"), ".png") }, p = d.ik.map((e2) => ({ ...e2, imageUrl: m[e2.value] })), h = (e2) => {
    var t2;
    let { value: a2, onClose: s2, onUseStyle: o2, loading: d2 = false } = e2, [m2, h2] = c.useState(a2), C = null != (t2 = p.find((e3) => e3.value === m2)) ? t2 : p[0];
    return (0, r.jsx)(n.y, { onClose: s2, style: "screenCover", children: (0, r.jsxs)(g, { children: [(0, r.jsx)(f, { onClick: s2, color: "tertiary", "aria-label": "Close", children: (0, r.jsx)(l.I, { name: "faClose", variant: "regular" }) }), (0, r.jsxs)("div", { className: "pt-5 px-5 pb-3", children: [(0, r.jsx)("h2", { className: "text-xl font-semibold mb-1", children: "Choose an output style" }), (0, r.jsx)("p", { className: "text-sm text-gray-11", children: "Your figure, shown in each style. Tap a style below \u2014 nothing is generated yet." })] }), (0, r.jsxs)(x, { children: [(0, r.jsx)(u.a, { src: C.imageUrl, alt: C.label }, C.value), (0, r.jsx)(y, { children: C.label })] }), (0, r.jsx)(b, { children: p.map((e3) => (0, r.jsxs)(v, { color: "secondary", onClick: () => h2(e3.value), children: [(0, r.jsx)(w, { src: e3.imageUrl, alt: e3.label, isSelected: e3.value === m2 }), (0, r.jsx)(_, { children: e3.label })] }, e3.value)) }), (0, r.jsxs)(j, { children: [(0, r.jsxs)("div", { className: "flex items-center gap-2 text-xs text-gray-11", children: [(0, r.jsx)(l.I, { name: "circleInfo", variant: "regular", width: 12 }), "Same subject, rendered in each style"] }), (0, r.jsxs)(i.$, { size: "small", disabled: d2, onClick: () => o2(m2), children: ["Use ", C.label] })] })] }) });
  }, g = (0, s.I4)("div", { width: "calc(100% - 6rem)", height: "calc(100vh - 6rem)", maxWidth: "38rem", maxHeight: "42rem", borderRadius: (0, o.D)(16), background: s.w4.colors.white, margin: "auto", display: "flex", flexDirection: "column", overflowY: "auto", position: "relative", opacity: 1, transform: "scale(1)", transition: "opacity 200ms ease-out, transform 200ms ease-out", "@starting-style": { opacity: 0, transform: "scale(0.95)" }, "@sm": { width: "calc(100% - 2rem)" } }), f = (0, s.I4)(i.$, { width: (0, o.D)(28), height: (0, o.D)(28), padding: 0, display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", top: (0, o.D)(16), right: (0, o.D)(16), zIndex: 1 }), x = (0, s.I4)("div", { position: "relative", flex: 1, minHeight: (0, o.D)(300), padding: (0, o.D)(12), marginInline: (0, o.D)(20), borderRadius: (0, o.D)(14), border: "1px solid ".concat(s.w4.colors.gray6), backgroundColor: s.w4.colors.gray1, overflow: "hidden" }), y = (0, s.I4)("div", { position: "absolute", top: (0, o.D)(12), left: (0, o.D)(12), backgroundColor: s.w4.colors.blue9, color: s.w4.colors.white, fontSize: (0, o.D)(12), fontWeight: 500, padding: "".concat((0, o.D)(4), " ").concat((0, o.D)(12)), borderRadius: (0, o.D)(8), pointerEvents: "none" }), b = (0, s.I4)("div", { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: (0, o.D)(12), paddingTop: (0, o.D)(24), paddingInline: (0, o.D)(20), paddingBottom: (0, o.D)(8) }), v = (0, s.I4)(i.$, { padding: 0, border: 0, boxShadow: "none", "&:hover": { boxShadow: "none" }, "&:active": { backgroundColor: "transparent" } }), w = (0, s.I4)("img", { width: "100%", height: (0, o.D)(130), objectFit: "contain", borderRadius: (0, o.D)(8), backgroundColor: s.w4.colors.gray2, border: "1px solid transparent", variants: { isSelected: { true: { borderColor: s.w4.colors.blue9 }, false: { borderColor: s.w4.colors.gray6 } } } }), _ = (0, s.I4)("div", { fontSize: (0, o.D)(12), fontWeight: 600, color: s.w4.colors.gray11, textAlign: "center", padding: (0, o.D)(6) }), j = (0, s.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: (0, o.D)(16), padding: (0, o.D)(20), borderTop: "1px solid ".concat(s.w4.colors.gray6) });
} }]);
