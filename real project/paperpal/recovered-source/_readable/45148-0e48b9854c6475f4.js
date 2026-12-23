(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[45148], { 10960: (e, t, r) => {
  "use strict";
  r.d(t, { k: () => s });
  var o = r(80263), n = r(25758), a = r(38926), l = r(39184), i = r(16669);
  let s = (e2) => {
    let { contentType: t2, src: r2, width: s2, height: d, className: c, style: u } = e2;
    return (0, l.ec)(t2) ? (0, o.jsx)("span", { "data-file-type-icon": "", role: "img", "aria-label": "file icon", className: c, style: { display: "inline-flex", flexShrink: 0, width: s2, height: d, color: "".concat(i.w4.colors.gray10), ...u }, children: (0, o.jsx)(a.gc, { icon: n.Jr4, style: { width: "100%", height: "100%", transform: "scale(0.75)" } }) }) : (0, o.jsx)("img", { "data-file-type-icon": "", src: null != r2 ? r2 : (0, l.I3)(t2), alt: "file icon", width: s2, height: d, className: c, style: u });
  };
}, 11421: (e, t, r) => {
  "use strict";
  r.d(t, { f: () => o });
  var o = (function(e2) {
    return e2.GENAI = "gen-ai", e2.CHATPDF = "chat-pdf", e2.WRITE = "text/generation/keep-writing", e2.AI_DISCLOSURE = "ai-disclosure", e2.PRESENTATION = "presentation", e2.LIBRARY = "library", e2;
  })({});
}, 20992: (e, t, r) => {
  "use strict";
  r.d(t, { l5: () => P, Kj: () => k, GO: () => b, pT: () => D });
  var o = r(80263);
  r(79175);
  var n = r(53239), a = r(16669), l = r(23719);
  let i = "\u3002\uFF0E\uFF0C\u3001\uFF1F\uFF01\uFF1A\uFF1B\uFF08\uFF09\u3010\u3011\u300C\u300D\u300E\u300F\u3008\u3009\u300A\u300B", s = new RegExp("[".concat(i, "]")), d = RegExp("https?://[^\\s".concat(i, "]+"), "g"), c = /^(https?:\/\/|mailto:)/i, u = /[.,:;!?]+$/, p = (e2) => ({ type: "text", value: e2 });
  function g(e2, t2) {
    return { ...e2, url: t2, children: [p(t2)] };
  }
  function h() {
    return (e2) => {
      !(function e3(t2) {
        let r2 = t2.children;
        if (r2) for (let t3 = 0; t3 < r2.length; t3 += 1) {
          let o2 = r2[t3];
          if (!(function(e4) {
            var t4;
            let [r3, ...o3] = null != (t4 = e4.children) ? t4 : [];
            return "link" === e4.type && !!e4.url && c.test(e4.url) && 0 === o3.length && (null == r3 ? void 0 : r3.type) === "text" && r3.value === e4.url;
          })(o2)) {
            e3(o2);
            continue;
          }
          let n2 = o2.url, a2 = n2.search(s);
          if (a2 <= 0) continue;
          let l2 = [g(o2, n2.slice(0, a2)), ...(function(e4, t4) {
            let r3 = [], o3 = 0;
            for (let a3 of e4.matchAll(d)) {
              var n3;
              let l3 = a3[0].replace(u, ""), i2 = null != (n3 = a3.index) ? n3 : 0;
              i2 > o3 && r3.push(p(e4.slice(o3, i2))), r3.push(g(t4, l3)), o3 = i2 + l3.length;
            }
            return o3 < e4.length && r3.push(p(e4.slice(o3))), r3;
          })(n2.slice(a2), o2)];
          r2.splice(t3, 1, ...l2), t3 += l2.length - 1;
        }
      })(e2);
    };
  }
  var f = r(31545), m = r(94123);
  function b() {
    for (var e2 = arguments.length, t2 = Array(e2), r2 = 0; r2 < e2; r2++) t2[r2] = arguments[r2];
    return t2.map((e3) => String(null != e3 ? e3 : "")).join("|");
  }
  let x = (0, a.I4)("div", l.W, { display: "contents", "& .katex-display": { overflowX: "auto", overflowY: "hidden", maxWidth: "100%", paddingBlock: "4px" }, '& [data-streamdown="mermaid-block"] > div:has(> [role="application"])': { pointerEvents: "none" }, '& [data-streamdown="mermaid-block"] > div:has(> [role="application"]) > :not([role="application"])': { display: "none" }, '& [data-streamdown="mermaid-block"] [role="button"] [role="img"] > svg': { width: "100%", height: "100%" }, '& [data-streamdown="mermaid-block"] [role="button"]': { zIndex: 999 }, '& [data-streamdown="mermaid-block"] div:has(> .animate-spin)': { color: a.w4.colors.gray10 }, '& [data-streamdown="mermaid-block"] [role="button"] div:has(> [role="application"]) > :not([role="application"])': { height: "auto" }, "& .bg-background": { backgroundColor: a.w4.colors.gray1, borderColor: a.w4.colors.gray5 }, "& .bg-background\\/90, & .bg-background\\/95": { backgroundColor: "rgba(255, 255, 255, 0.95)", borderColor: a.w4.colors.gray5 }, "& .hover\\:bg-background:hover": { backgroundColor: a.w4.colors.gray1 }, "& .bg-background > button": { appearance: "none", background: "transparent", border: "none", color: a.w4.colors.gray12, cursor: "pointer", fontFamily: "inherit", "&:hover": { backgroundColor: a.w4.colors.gray3 } }, '& [data-streamdown="code-block"]': { borderColor: a.w4.colors.gray5 }, '& [data-streamdown="code-block-header"]': { backgroundColor: a.w4.colors.gray2, color: a.w4.colors.gray10 }, '& [data-streamdown="code-block-copy-button"], & [data-streamdown="code-block-download-button"], & button.text-muted-foreground, & .bg-background\\/90 > button, & [data-streamdown="mermaid-block"] [role="button"] > button': { appearance: "none", background: "transparent", border: "none", borderRadius: "6px", color: a.w4.colors.gray9, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px", "&:hover:not(:disabled)": { backgroundColor: a.w4.colors.gray4, color: a.w4.colors.gray12 }, "&:disabled": { cursor: "not-allowed", opacity: 0.5 } } }), w = null, y = false, v = /* @__PURE__ */ new Set(), C = () => (w || (w = Promise.all([r.e(97841), r.e(16635), r.e(67498)]).then(r.bind(r, 67498))).then(() => {
    y = true, v.forEach((e2) => e2());
  }, () => {
    w = null;
  }), w);
  function k() {
    return C().then(() => void 0);
  }
  let j = (e2) => (v.add(e2), () => {
    v.delete(e2);
  }), S = () => y, I = () => false;
  function D() {
    let e2 = (0, n.useSyncExternalStore)(j, S, I);
    return (0, n.useEffect)(() => {
      e2 || k();
    }, [e2]), e2;
  }
  let N = { strict: "ignore", errorColor: "".concat(a.w4.colors.gray10) }, E = { singleTilde: false };
  function A(e2, t2) {
    return Object.entries(e2).map((e3) => {
      let [r2, o2] = e3, n2 = t2[r2];
      return Array.isArray(o2) ? n2 ? [o2[0], { ...o2[1], ...n2 }] : o2 : n2 && "function" == typeof o2 ? [o2, n2] : o2;
    });
  }
  function R(e2) {
    let t2 = /* @__PURE__ */ new WeakMap();
    return (r2) => {
      if (!r2) return e2;
      let o2 = t2.get(r2);
      return o2 || (o2 = [...e2, ...r2], t2.set(r2, o2)), o2;
    };
  }
  let P = (0, n.lazy)(() => C().then((e2) => {
    let t2 = (function(e3) {
      return { rehypePlugins: A(e3.defaultRehypePlugins, { katex: N }), remarkPlugins: [...A(e3.defaultRemarkPlugins, { gfm: E, cjkFriendlyGfmStrikethrough: E }), h] };
    })(e2), r2 = R(t2.rehypePlugins), a2 = R(t2.remarkPlugins);
    return { default: (t3) => {
      let { rehypePlugins: l2, remarkPlugins: i2, components: s2, mermaid: d2, lang: c2, ...u2 } = t3, p2 = u2.children, g2 = (0, n.useMemo)(() => null != c2 ? c2 : (0, f.c)(null != p2 ? p2 : ""), [c2, p2]);
      return (0, o.jsx)(x, { lang: g2, children: (0, o.jsx)(e2.Streamdown, { ...u2, rehypePlugins: r2(l2), remarkPlugins: a2(i2), components: (0, m.ys)(s2), mermaid: null != d2 ? d2 : m.r5 }) });
    } };
  }));
}, 23719: (e, t, r) => {
  "use strict";
  r.d(t, { W: () => a });
  var o = r(16669);
  let n = (e2) => '"IBM Plex Sans", '.concat(e2, ", Arial, sans-serif"), a = (0, o.AH)({ "&:lang(ja)": { fontFamily: n('"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Yu Gothic", Meiryo, "Noto Sans JP"'), lineBreak: "strict" }, "&:lang(zh)": { fontFamily: n('"PingFang SC", "PingFang TC", "Microsoft YaHei", "Microsoft JhengHei", "Noto Sans SC", "Noto Sans TC"') }, "&:lang(ko)": { fontFamily: n('"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR"'), wordBreak: "keep-all" } });
}, 25974: () => {
}, 27232: (e, t, r) => {
  "use strict";
  r.d(t, { Vt: () => s, Zp: () => l, bw: () => i, kF: () => d });
  var o = r(80263);
  r(60849);
  var n = r(96610), a = r(53239);
  let l = (0, a.forwardRef)((e2, t2) => {
    let { className: r2, ...a2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, n.cn)("tiptap-card", r2), ...a2 });
  });
  l.displayName = "Card", (0, a.forwardRef)((e2, t2) => {
    let { className: r2, ...a2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, n.cn)("tiptap-card-header", r2), ...a2 });
  }).displayName = "CardHeader";
  let i = (0, a.forwardRef)((e2, t2) => {
    let { className: r2, ...a2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, n.cn)("tiptap-card-body", r2), ...a2 });
  });
  i.displayName = "CardBody";
  let s = (0, a.forwardRef)((e2, t2) => {
    let { className: r2, orientation: a2 = "vertical", ...l2 } = e2;
    return (0, o.jsx)("div", { ref: t2, "data-orientation": a2, className: (0, n.cn)("tiptap-card-item-group", r2), ...l2 });
  });
  s.displayName = "CardItemGroup";
  let d = (0, a.forwardRef)((e2, t2) => {
    let { className: r2, ...a2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, n.cn)("tiptap-card-group-label", r2), ...a2 });
  });
  d.displayName = "CardGroupLabel", (0, a.forwardRef)((e2, t2) => {
    let { className: r2, ...a2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, n.cn)("tiptap-card-footer", r2), ...a2 });
  }).displayName = "CardFooter";
}, 29867: (e, t, r) => {
  "use strict";
  r.d(t, { H: () => l, L: () => i });
  var o = r(78773), n = r(84908), a = r(78370);
  let l = "library-collection-list";
  function i(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], { webApiClient: r2 } = (0, a.p)();
    return (0, o.useQuery)({ queryKey: [l, e2], queryFn: async () => {
      let t3 = await r2.get("/api/v1/libraries/".concat(e2, "/collections"));
      return n.E_.parse(t3);
    }, enabled: !!e2 && t2, retry: false, refetchOnWindowFocus: false, staleTime: 3e5 });
  }
}, 30305: (e, t, r) => {
  "use strict";
  r.d(t, { A: () => v });
  var o = r(80263), n = r(85353), a = r(20417), l = r(40744);
  let i = () => ({ word: { label: "Install MS Word Add-in", title: "MS Word Add-in", description: "Write, cite and edit directly in MS Word without any formatting hassles.", ctaLabel: "Install Add-in", statsImage: "https://cdn.paperpal.com/assets/images/user-icon.webp", statistics: [{ label: "320k+ downloads" }, { label: "5M+ users" }] }, google: { label: "Google Docs Add-in" }, overleaf: { label: "Chrome Extension", title: "Chat with PDFs as you browse", description: "Chat with PDFs as you browse", ctaLabel: "Add to Chrome", statsImage: "https://cdn.paperpal.com/assets/images/user-icon.webp", statistics: [{ label: "320k+ downloads" }, { label: "5M+ users" }], bulletPoints: [{ bold: "Clip sources to your library", normal: " as you browse" }, { bold: "Write in Google Docs, Overleaf", normal: " and more" }] }, edge: { label: "Edge Add-on", title: "Chat with PDFs as you browse", description: "Chat with PDFs as you browse", ctaLabel: "Add to Edge", statsImage: "https://cdn.paperpal.com/assets/images/user-icon.webp", statistics: [{ label: "320k+ downloads" }, { label: "5M+ users" }], bulletPoints: [{ bold: "Clip sources to your library", normal: " as you browse" }, { bold: "Write in Google Docs, Overleaf", normal: " and more" }] } });
  var s = r(77651), d = r(95643), c = r(66466), u = r(80264), p = r(8845), g = r(53239);
  r(92097);
  var h = r(73231), f = r(27232), m = r(91034);
  function b(e2) {
    var t2;
    let { icon: r2, label: n2, title: l2, description: i2, ctaLabel: s2, statsImage: d2, statistics: c2, bulletPoints: u2, link: p2, highlight: g2, onInstallClick: h2 } = e2, { t: f2 } = (0, a.B)("tip-tap-web-editor-v3"), m2 = null != (t2 = null != l2 ? l2 : i2) ? t2 : n2;
    return (0, o.jsx)("div", { className: "p-2.5 rounded-md flex flex-col w-ful", children: (0, o.jsxs)("div", { className: "flex p-5 bg-blue-3 rounded-[10px] bg-[url('https://cdn.paperpal.com/assets/images/bg-gradient-blue.webp')] bg-no-repeat bg-[position:top_right] bg-[length:40%] relative", children: [(0, o.jsx)("div", { className: "absolute top-0 left-0 w-full h-full rounded-[10px] bg-[url('https://cdn.paperpal.com/assets/images/bg-gradient-blue.webp')] bg-no-repeat bg-[position:top_right] border border-solid !border-blue-7 bg-[length:40%] scale-[-1] ".concat("glow-pulse" === g2 ? "animate-glow" : "") }), (0, o.jsxs)("div", { className: "relative z-1 flex flex-col gap-3 w-full", children: [(0, o.jsxs)("div", { className: "flex gap-2.5 font-semibold text-base text-gray-12 items-center", children: [r2, (0, o.jsx)("span", { className: "leading-snug", children: f2(m2, m2) })] }), i2 && (!u2 || 0 === u2.length) && (0, o.jsx)("div", { className: "text-gray-11 text-xs font-medium", children: f2(i2, i2) }), u2 && u2.length > 0 && (0, o.jsx)("div", { className: "flex flex-col gap-2 my-0.5", children: u2.map((e3, t3) => (0, o.jsxs)("div", { className: "flex items-center gap-2 text-xs", children: [(0, o.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "shrink-0", children: (0, o.jsx)("path", { d: "M13.3332 4L5.99984 11.3333L2.6665 8", stroke: "#0054F1", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }), (0, o.jsxs)("span", { children: [(0, o.jsx)("strong", { className: "font-semibold text-gray-12", children: f2(e3.bold, e3.bold) }), (0, o.jsx)("span", { className: "text-gray-11", children: f2(e3.normal, e3.normal) })] })] }, t3)) }), s2 && (0, o.jsx)("button", { id: n2, type: "button", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == h2 || h2(), null == (t3 = window) || t3.open(p2, "_blank");
    }, className: "!p-4 !py-2.5 !text-sm border-0 !font-semibold !text-white hover:!text-white !bg-blue-9 hover:!bg-blue-11 cursor-pointer !rounded-[8px] w-full", children: f2(s2, s2) }), d2 && c2 && (0, o.jsxs)("div", { className: "flex items-center gap-2 mt-0.5", children: [(0, o.jsx)("img", { src: d2, alt: "stats", className: "w-8 h-4 object-contain shrink-0" }), (0, o.jsx)("div", { className: "text-xs font-medium text-gray-12 flex items-center gap-1", children: c2.map((e3, t3) => (0, o.jsxs)("span", { children: [f2(e3.label, e3.label), t3 !== c2.length - 1 && " | "] }, t3)) })] })] })] }) });
  }
  function x(e2) {
    let { icon: t2, label: r2, link: n2, badgeLabel: a2, onItemClick: l2 } = e2;
    return (0, o.jsxs)("button", { type: "button", id: r2, onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == l2 || l2(), null == (t3 = window) || t3.open(n2, "_blank");
    }, className: "!p-3 !py-2.5 !text-xs border-0 !bg-transparent w-full !rounded !justify-start flex items-center gap-2 font-medium text-gray-12 hover:!bg-blue-3 cursor-pointer", children: [t2, (0, o.jsxs)("span", { className: "flex-1 text-left", children: [r2, a2 && (0, o.jsx)("span", { className: "flex-shrink-0 text-[8px] ml-2 font-semibold px-1.5 py-0.5 rounded bg-green-10 text-white leading-none uppercase", children: a2 })] }), (0, o.jsx)(s.I, { name: "arrowUpRight", variant: "regular" })] });
  }
  let w = (e2, t2) => {
    if (!e2) return e2;
    try {
      let r2 = new URL(e2);
      return r2.searchParams.set("utm_campaign", t2), r2.toString();
    } catch (t3) {
      return e2;
    }
  }, y = { default: "!bg-gray-2 hover:!bg-black/5 active:!bg-black/5 !text-blue-12", white: "!bg-white hover:!bg-black/5 active:!bg-black/5 !border !border-solid !border-gray-5 !text-blue-12" };
  function v(e2) {
    let { featuredApp: t2 = "word", target: r2, featuredCardDescriptionOverride: v2, featuredCardHighlight: C = "none", open: k, onOpenChange: j, triggerVariant: S = "default", nudgeTrackingEnabled: I = false, nudgeTrackingIntent: D = "" } = e2, { trackCommonEvent: N } = (0, l._)(), { t: E } = (0, a.B)("tip-tap-web-editor-v3"), A = (0, g.useRef)(false), [R, P] = (0, g.useState)(false), L = i(), M = (0, n.y)(), W = "word" !== t2, F = "edge" === t2 ? "edge" : "chrome", H = "edge" === F ? L.edge : L.overleaf, T = "edge" === F ? d.G : c.v, z = "edge" === (null != r2 ? r2 : "edge" === M ? "edge" : "chrome") ? "edge" : "chrome", O = [W ? "word" : null, "gdoc", "overleaf", W && z === F ? null : z, "chatgpt", "claude"].filter((e3) => null !== e3), B = (e3) => {
      var t3;
      return w(null != (t3 = u.Sh[e3].externalUrl) ? t3 : "", W ? "app_menu_chatpdf" : "app_menu_editor");
    }, $ = null != v2 ? v2 : W ? H.description : L.word.description, _ = W ? H.label : L.word.label, G = (0, g.useCallback)(() => I && 1 ? "nudge" : "manual", [I]);
    (0, g.useEffect)(() => {
      if (k) {
        P(true), "nudge" !== G() || A.current || (N({ type: "view-to-track-paperpal", intent: D, elementName: "edge" === F ? "edge-nudge" : "chrome-nudge", sectionName: "apps-dropdown" }), A.current = true);
        return;
      }
      false === k && (P(false), A.current = false);
    }, [G, D, k, N, F]);
    let V = (0, g.useCallback)((e3) => {
      if ("nudge" === e3) return void N({ type: "view-to-track-paperpal", intent: D, elementName: "chrome-nudge", sectionName: "apps-dropdown" });
      N({ type: "view-to-track-paperpal", elementName: "apps-dropdown", sectionName: "apps-dropdown" });
    }, [D, N]), U = (0, g.useCallback)((e3) => {
      if ("nudge" === G() && I) return void N({ type: "click-to-track-paperpal", intent: D, elementName: "chrome-nudge", CTALabel: e3, typeofCTA: "anchor", sectionName: "apps-dropdown" });
      N({ type: "click-to-track-paperpal", elementName: "apps-dropdown", CTALabel: e3, typeofCTA: "anchor", sectionName: "apps-dropdown" });
    }, [G, I, D, N]), J = (0, g.useCallback)((e3) => {
      P(e3), e3 ? "nudge" === G() ? A.current || (V("nudge"), A.current = true) : V("manual") : A.current = false, null == j || j(e3);
    }, [G, j, V]);
    return (0, o.jsxs)(m.rI, { open: R, onOpenChange: J, children: [(0, o.jsx)(m.ty, { asChild: true, children: (0, o.jsxs)(h.$n, { id: "ms-word-addin", tooltip: E("apps", "Apps"), onClick: (e3) => e3.stopPropagation(), className: "... ".concat(y[S]), children: [(0, o.jsx)("div", { className: "w-5 h-5 p-1 grid place-items-center rounded-full !bg-white border border-solid border-gray-7", children: W ? (0, o.jsx)(p.J, {}) : (0, o.jsx)(T, { width: 14 }) }), (0, o.jsx)("div", { className: "w-5 h-5 p-1 grid place-items-center rounded-full !bg-white border border-solid border-gray-7 text-blue-12 -ml-5", children: W ? (0, o.jsx)(T, { width: 14 }) : (0, o.jsx)(p.J, {}) }), E("apps", "Apps"), (0, o.jsx)(s.I, { name: "chevronDown", width: 16, variant: "regular" })] }) }), (0, o.jsx)(m.dc, { children: (0, o.jsx)(m.SQ, { side: "bottom", align: "start", className: "rounded-md p-1 box-shadow-none border border-gray-200", children: (0, o.jsxs)(f.Zp, { className: "p-0 min-w-[21rem] max-w-[23rem] !rounded-md !border !border-solid !border-blue-6 !shadow-none", children: [(0, o.jsx)(m._2, { onClick: (e3) => {
      var r3;
      e3.stopPropagation(), U(_), null == (r3 = window) || r3.open(B(t2), "_blank");
    }, children: W ? (0, o.jsx)(b, { icon: (0, o.jsx)(T, { width: 28, height: 28 }), label: H.label, title: H.title, description: $, ctaLabel: H.ctaLabel, statsImage: H.statsImage, statistics: H.statistics, bulletPoints: H.bulletPoints, link: B(t2), highlight: C, onInstallClick: () => U(_) }) : (0, o.jsx)(b, { icon: (0, o.jsx)(p.J, { width: 28, height: 28 }), label: L.word.label, title: L.word.title, description: $, ctaLabel: L.word.ctaLabel, statsImage: L.word.statsImage, statistics: L.word.statistics, link: B(t2) }) }), O.map((e3) => {
      let t3 = u.Sh[e3], r3 = String(E(t3.i18nKey, t3.defaultLabel));
      return (0, o.jsx)(m._2, { className: "w-full", children: (0, o.jsx)(x, { icon: t3.icon, label: r3, badgeLabel: "chatgpt" === e3 || "claude" === e3 ? u.Sh[e3].badgeLabel : void 0, link: B(e3), onItemClick: () => U(t3.trackingProperties.CTALabel) }) }, e3);
    })] }) }) })] });
  }
}, 31461: (e, t, r) => {
  "use strict";
  r.d(t, { X: () => n });
  var o = r(80263);
  r(53239);
  let n = (e2) => {
    let { color: t2 = "#0062FF", width: r2 = 18, height: n2 = 18, ...a } = e2;
    return (0, o.jsx)("svg", { width: r2, height: n2, viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...a, children: (0, o.jsx)("path", { d: "M3.5998 4.9501C3.3523 4.9501 3.1498 5.1526 3.1498 5.4001V12.6001C3.1498 12.8476 3.3523 13.0501 3.5998 13.0501H14.3998C14.6473 13.0501 14.8498 12.8476 14.8498 12.6001V5.4001C14.8498 5.1526 14.6473 4.9501 14.3998 4.9501H3.5998ZM1.7998 5.4001C1.7998 4.40729 2.60699 3.6001 3.5998 3.6001H14.3998C15.3926 3.6001 16.1998 4.40729 16.1998 5.4001V12.6001C16.1998 13.5929 15.3926 14.4001 14.3998 14.4001H3.5998C2.60699 14.4001 1.7998 13.5929 1.7998 12.6001V5.4001ZM8.9998 6.3001C9.37387 6.3001 9.67481 6.60103 9.67481 6.9751V8.3251H11.0248C11.3989 8.3251 11.6998 8.62603 11.6998 9.0001C11.6998 9.37416 11.3989 9.6751 11.0248 9.6751H9.67481V11.0251C9.67481 11.3992 9.37387 11.7001 8.9998 11.7001C8.62574 11.7001 8.3248 11.3992 8.3248 11.0251V9.6751H6.9748C6.60074 9.6751 6.2998 9.37416 6.2998 9.0001C6.2998 8.62603 6.60074 8.3251 6.9748 8.3251H8.3248V6.9751C8.3248 6.60103 8.62574 6.3001 8.9998 6.3001Z", stroke: t2, strokeWidth: "0.25", fill: t2 }) });
  };
}, 31545: (e, t, r) => {
  "use strict";
  r.d(t, { c: () => d });
  let o = RegExp("[\\p{Script=Hiragana}\\p{Script=Katakana}]", "gu"), n = RegExp("\\p{Script=Hangul}", "gu"), a = RegExp("\\p{Script=Han}", "gu"), l = RegExp("\\p{Script=Latin}", "gu"), i = /(```|~~~)[\s\S]*?(\1|$)/g, s = (e2, t2) => {
    var r2, o2;
    return null != (o2 = null == (r2 = e2.match(t2)) ? void 0 : r2.length) ? o2 : 0;
  };
  function d(e2) {
    let t2 = e2.replace(i, "").slice(0, 2e3), r2 = s(t2, o), d2 = s(t2, n), c = s(t2, a), u = r2 + d2 + c;
    if (!(0 === u || 5 * u < s(t2, l))) return d2 >= r2 + c ? "ko" : 4 * r2 >= c ? "ja" : "zh";
  }
}, 37131: () => {
}, 40043: () => {
}, 42984: (e, t, r) => {
  "use strict";
  r.d(t, { w: () => z });
  var o = r(80263), n = r(53239), a = r(16669), l = r(50692), i = r(85753), s = r(77651), d = r(65e3), c = r(84908), u = r(22543);
  let p = (e2) => (0, o.jsx)("svg", { width: e2.width || "21", height: e2.height || "16", viewBox: "0 0 21 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", color: "currentcolor", ...e2, children: (0, o.jsx)("path", { d: "M2.44875 13.8L4.32375 7.8H18.5512L16.6762 13.8H2.44875ZM9.6 15.6H16.68C17.4675 15.6 18.165 15.09 18.3975 14.3362L20.2725 8.33625C20.6362 7.1775 19.77 6 18.555 6H4.3275C3.54 6 2.8425 6.51 2.61 7.26375L1.8 9.84V2.4C1.8 2.07 2.07 1.8 2.4 1.8H7.60125C7.7325 1.8 7.85625 1.84125 7.96125 1.92L9.40125 3C9.91875 3.39 10.5525 3.6 11.2012 3.6H15.6C15.93 3.6 16.2 3.87 16.2 4.2H18C18 2.87625 16.9237 1.8 15.6 1.8H11.2012C10.9425 1.8 10.6875 1.7175 10.4812 1.56L9.04125 0.48C8.625 0.16875 8.1225 0 7.60125 0H2.4C1.07625 0 0 1.07625 0 2.4V13.2C0 14.5237 1.07625 15.6 2.4 15.6H9.6Z", fill: e2.color || "#5D6A81" }) }), g = (e2) => {
    let { collection: t2, folderWidth: r2, folderHeight: n2 } = e2;
    switch ((0, u._)(t2)) {
      case u.A.REFERENCES:
        return (0, o.jsx)(s.I, { name: "IconReference", variant: "regular" });
      case u.A.PAPERPAL_DOCS:
        return (0, o.jsx)(s.I, { name: "paperpalDocs", variant: "regular" });
      case u.A.UPLOADS:
        return (0, o.jsx)(s.I, { name: "paperclipVertical", variant: "regular" });
      case u.A.FOLDER:
        return (0, o.jsx)(p, { width: r2, height: n2 });
    }
  }, h = (e2) => {
    var t2;
    return !!e2.locked && (null == (t2 = e2.name) ? void 0 : t2.trim().toLowerCase()) === c.Oh.PAPERPAL_DOCUMENTS;
  };
  var f = r(94892);
  let m = (e2, t2) => {
    let [r2, o2] = (0, f.Q)(), [a2, l2] = (0, n.useState)(""), i2 = a2.trim().toLowerCase(), s2 = i2.length > 0, d2 = (0, n.useMemo)(() => {
      let o3 = (function e3(t3, r3) {
        let o4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, n2 = [];
        for (let l3 of t3) {
          var a3;
          n2.push({ collection: l3, depth: o4 }), (null == (a3 = l3.children) ? void 0 : a3.length) && !r3.has(l3.id) && n2.push(...e3(l3.children, r3, o4 + 1));
        }
        return n2;
      })(e2, r2).filter((e3) => !h(e3.collection));
      return t2 ? [{ collection: t2, depth: 0 }, ...o3] : o3;
    }, [e2, r2, t2]), c2 = (0, n.useMemo)(() => s2 ? (function e3(t3) {
      let r3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, o3 = [];
      for (let a3 of t3) {
        var n2;
        o3.push({ collection: a3, depth: r3 }), (null == (n2 = a3.children) ? void 0 : n2.length) && o3.push(...e3(a3.children, r3 + 1));
      }
      return o3;
    })(e2).filter((e3) => {
      let { collection: t3 } = e3;
      return t3.name.toLowerCase().includes(i2) && !h(t3);
    }) : [], [e2, s2, i2]);
    return { search: a2, setSearch: l2, isSearching: s2, collapsedIds: r2, toggleExpand: o2, rows: s2 ? c2 : d2 };
  };
  var b = r(84118);
  let x = (0, a.I4)("div", { paddingInline: (0, l.D)(8), marginTop: (0, l.D)(12), position: "relative", fontFamily: a.w4.fonts.sansSerif, variants: { isInline: { true: { marginTop: 0, "@sm": { flex: 1, minWidth: 0, paddingInline: 0 } } } } }), w = (0, a.I4)("button", { display: "flex", alignItems: "center", justifyContent: "center", gap: (0, l.D)(6), padding: "".concat((0, l.D)(6), " ").concat((0, l.D)(12)), border: "none", borderRadius: (0, l.D)(8), background: a.w4.colors.gray2, fontSize: (0, l.D)(14), fontWeight: 500, color: a.w4.colors.blue11, cursor: "pointer", width: "100%", height: (0, l.D)(32), "&:hover": { backgroundColor: a.w4.colors.blue2 }, "&:disabled": { backgroundColor: a.w4.colors.gray3, color: a.w4.colors.gray9, opacity: 0.4 }, variants: { isInline: { true: { width: (0, l.D)(200), gap: (0, l.D)(16), padding: "".concat((0, l.D)(4), " ").concat((0, l.D)(8)), borderRadius: (0, l.D)(6), border: "".concat((0, l.D)(1), " solid ").concat(a.w4.colors.gray7), background: "transparent", lineHeight: (0, l.D)(24), "@sm": { width: "100%", justifyContent: "space-between" } } }, fullWidth: { true: { width: "100%", justifyContent: "space-between" } } } }), y = (0, a.I4)("span", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "left", flex: 1, minWidth: 0, gap: (0, l.D)(6), display: "flex", alignItems: "center", justifyContent: "flex-start", fontFamily: "IBM Plex Sans", fontWeight: 500, fontStyle: "Medium", fontSize: "14px", leadingTrim: "NONE", lineHeight: "24px", letterSpacing: "0px", color: a.w4.colors.gray12, "& svg": { color: "".concat(a.w4.colors.gray11, " !important") }, variants: { isInline: { true: { color: a.w4.colors.blue11 } } } }), v = (0, a.I4)("div", { position: "absolute", top: "100%", left: (0, l.D)(0), right: (0, l.D)(0), zIndex: 1e3, backgroundColor: "white", border: "1px solid ".concat(a.w4.colors.gray7), borderRadius: (0, l.D)(6), boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)", display: "flex", flexDirection: "column", maxHeight: (0, l.D)(316), marginTop: (0, l.D)(4), variants: { isInline: { true: { right: "auto", minWidth: (0, l.D)(260), width: "max-content", maxWidth: (0, l.D)(300), "@sm": { right: (0, l.D)(0), width: "auto", minWidth: 0, maxWidth: "none" } } }, fullWidth: { true: { right: (0, l.D)(0), width: "auto", minWidth: 0, maxWidth: "none" } } } }), C = (0, a.I4)("div", { margin: "".concat((0, l.D)(0), " ").concat((0, l.D)(10)), padding: "".concat((0, l.D)(8), " ").concat((0, l.D)(0)), position: "relative", borderBottom: "1px solid ".concat(a.w4.colors.gray5), flexShrink: 0 }), k = (0, a.I4)("div", { position: "absolute", left: (0, l.D)(10), top: "50%", transform: "translateY(-50%)", color: a.w4.colors.gray9, pointerEvents: "none", fontSize: (0, l.D)(12) }), j = (0, a.I4)("input", { width: "100%", height: (0, l.D)(44), border: "1px solid ".concat(a.w4.colors.gray7), borderRadius: (0, l.D)(6), padding: "".concat((0, l.D)(6), " ").concat((0, l.D)(8)), paddingLeft: (0, l.D)(28), fontFamily: "inherit", fontSize: (0, l.D)(14), outline: "none", color: a.w4.colors.gray11, boxSizing: "border-box", "&::placeholder": { color: a.w4.colors.gray9 }, "&:focus": { borderColor: a.w4.colors.blue9 }, "@sm": { fontSize: (0, l.D)(16) }, variants: { isInline: { true: { height: (0, l.D)(32), "@sm": { height: (0, l.D)(36) } } } } }), S = (0, a.I4)("div", { flex: 1, overflowY: "auto", maxHeight: (0, l.D)(200), WebkitOverflowScrolling: "touch" }), I = "1px dotted ".concat(a.w4.colors.gray7), D = { top: "-".concat((0, l.D)(14)), borderLeft: I }, N = { "&::before, &::after": { content: '""', position: "absolute", left: "$$railX" }, "&::after": { top: "50%", width: "calc($$indentStep - ".concat((0, l.D)(8), ")"), borderTop: I } }, E = (0, a.I4)("div", { $$indentStep: (0, l.D)(16), $$railX: "calc(".concat((0, l.D)(16), " + (var(--indent-depth, 0) - 1) * $$indentStep)"), position: "relative", display: "flex", alignItems: "center", gap: (0, l.D)(8), padding: "".concat((0, l.D)(8), " ").concat((0, l.D)(12)), paddingLeft: "calc(".concat((0, l.D)(8), " + var(--indent-depth, 0) * $$indentStep)"), cursor: "pointer", height: (0, l.D)(40), fontSize: (0, l.D)(14), fontWeight: 500, color: a.w4.colors.gray12, transition: "background-color 0.15s", "&:hover": { backgroundColor: a.w4.colors.blue3 }, "@sm": { $$indentStep: (0, l.D)(8) }, variants: { active: { true: { backgroundColor: a.w4.colors.blue2, color: a.w4.colors.blue11 } }, rail: { full: { ...N, "&::before": { ...D, bottom: 0 } }, elbow: { ...N, "&::before": { ...D, height: (0, l.D)(34) } } } } }), A = (0, a.I4)("div", { display: "flex", alignItems: "center", gap: (0, l.D)(8), flex: 1, overflow: "hidden", cursor: "pointer" }), R = (0, a.I4)("span", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }), P = (0, a.I4)("span", { display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, width: (0, l.D)(16), color: a.w4.colors.gray9 }), L = (0, a.I4)("button", { background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", color: a.w4.colors.gray9, flexShrink: 0, "&:hover": { color: a.w4.colors.gray12 } }), M = (0, a.I4)("span", { width: (0, l.D)(12), flexShrink: 0 }), W = (0, a.I4)("div", { display: "flex", justifyContent: "center", alignItems: "center", padding: (0, l.D)(16) }), F = (0, a.I4)("div", { padding: (0, l.D)(16), textAlign: "center", fontSize: (0, l.D)(13), color: a.w4.colors.gray9 }), H = (0, a.I4)("div", { borderTop: "1px solid ".concat(a.w4.colors.gray5), flexShrink: 0 }), T = (0, a.I4)(i.$, { display: "flex", alignItems: "center", justifyContent: "center", gap: (0, l.D)(6), border: "none", padding: "".concat((0, l.D)(8), " ").concat((0, l.D)(10)), background: "".concat(a.w4.colors.gray3, " !important"), fontSize: (0, l.D)(14), fontWeight: 500, borderRadius: (0, l.D)(0), color: a.w4.colors.blue11, cursor: "pointer", width: "100%", transition: "background-color 0.15s", height: (0, l.D)(40), "&:hover": { backgroundColor: "".concat(a.w4.colors.blue3, " !important"), borderRadius: (0, l.D)(0) } }), z = (e2) => {
    let { collections: t2, isCollectionsLoading: r2, selectedCollection: l2, onSelect: i2, onCreateCollection: c2, selectedCollectionCount: u2, isInline: p2 = false, fullWidth: h2 = false, libraryRoot: f2 } = e2, [I2, D2] = (0, n.useState)(false), { search: N2, setSearch: z2, isSearching: O, collapsedIds: B, toggleExpand: $, rows: _ } = m(t2, f2), G = (0, n.useRef)(null);
    (0, n.useEffect)(() => {
      let e3 = (e4) => {
        G.current && !G.current.contains(e4.target) && (D2(false), z2(""));
      };
      return I2 && document.addEventListener("mousedown", e3), () => document.removeEventListener("mousedown", e3);
    }, [I2, z2]);
    let V = (0, n.useCallback)((e3, t3) => {
      t3.stopPropagation(), $(e3);
    }, [$]), U = (0, n.useCallback)((e3) => {
      i2(e3), D2(false), z2("");
    }, [i2, z2]), J = (0, n.useCallback)(() => {
      c2 && (c2(true), D2(false), z2(""));
    }, [c2, z2]);
    return (0, o.jsxs)(x, { ref: G, isInline: p2, children: [(0, o.jsxs)(w, { isInline: p2, fullWidth: h2, onClick: () => D2((e3) => !e3), disabled: r2, children: [(0, o.jsxs)(y, { isInline: p2, children: [null == l2 ? void 0 : l2.name, void 0 !== u2 && u2 > 0 && " (".concat(u2, ")")] }), (0, o.jsx)(s.I, { name: I2 ? "chevronUp" : "chevronDown", variant: "regular", width: p2 ? 14 : 12, height: p2 ? 14 : 12 })] }), I2 && (0, o.jsx)(v, { isInline: p2, fullWidth: h2, children: (0, o.jsxs)(o.Fragment, { children: [(0, o.jsxs)(C, { children: [(0, o.jsx)(k, { children: (0, o.jsx)(s.I, { name: "search", variant: "regular" }) }), (0, o.jsx)(j, { placeholder: "Search collections...", value: N2, onChange: (e3) => z2(e3.target.value), autoFocus: true, isInline: p2 })] }), (0, o.jsx)(S, { children: r2 ? (0, o.jsx)(W, { children: (0, o.jsx)(d.y, { size: 16, color: a.w4.colors.blue10 }) }) : 0 === _.length ? (0, o.jsx)(F, { children: "No collections found" }) : _.map((e3, t3) => {
      var r3;
      let { collection: n2, depth: a2 } = e3, i3 = !!(null == (r3 = n2.children) ? void 0 : r3.length), d2 = !B.has(n2.id), c3 = _.slice(t3 + 1).find((e4) => e4.depth <= a2), u3 = O || 0 === a2 ? void 0 : !c3 || c3.depth < a2 ? "elbow" : "full";
      return (0, o.jsxs)(E, { active: (null == l2 ? void 0 : l2.id) === n2.id, rail: u3, onClick: () => U(n2), style: { "--indent-depth": Math.min(a2, 4) }, children: [(0, o.jsxs)(A, { children: [(0, o.jsx)(P, { children: n2.id === b.vQ ? (0, o.jsx)(s.I, { name: "buildingColumns", variant: "regular", width: 14, height: 14 }) : (0, o.jsx)(g, { collection: n2, folderWidth: 16, folderHeight: 12 }) }), (0, o.jsx)(R, { title: n2.name, children: n2.name })] }), i3 ? (0, o.jsx)(L, { onClick: (e4) => V(n2.id, e4), children: (0, o.jsx)(s.I, { name: d2 ? "chevronUp" : "chevronDown", variant: "regular", width: 12, height: 12 }) }) : (0, o.jsx)(M, {})] }, n2.id);
    }) }), c2 && (0, o.jsx)(H, { children: (0, o.jsxs)(T, { onClick: J, children: [(0, o.jsx)(s.I, { name: "Plus", variant: "regular", width: 16, height: 16 }), "Create Collection"] }) })] }) })] });
  };
}, 46471: () => {
}, 54849: (e, t, r) => {
  "use strict";
  r.d(t, { j: () => d });
  var o = r(78773), n = r(11421), a = r(89301), l = r(53239), i = r(78370);
  async function s(e2, t2, r2, o2) {
    let a2 = o2 ? "/api/v2/".concat(t2, "/feedback") : "/api/v1/".concat(t2, "/feedback"), l2 = t2 === n.f.WRITE ? "".concat(a2, "?feature=TPWTW") : a2;
    await e2.post(l2, r2);
  }
  function d() {
    let { v2: e2 = false } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { v2: false }, { webApiClient: t2 } = (0, i.p)(), { mutate: r2, mutateAsync: n2, error: d2 } = (0, o.useMutation)({ mutationFn: (r3) => {
      let { apiparam: o2, updatedInput: n3 } = r3;
      return s(t2, o2, n3, null != e2 && e2);
    }, onError: (e3) => {
      console.error("Error in useFeedback:", e3);
    } }), c = (0, l.useCallback)((e3, t3, o2, n3) => {
      r2({ apiparam: e3, updatedInput: { ...t3, rating: o2, feedback: n3 } });
    }, [r2]), u = (0, l.useCallback)((e3, t3, r3, o2) => n2({ apiparam: e3, updatedInput: { ...t3, rating: r3, feedback: o2 } }), [n2]), p = (0, l.useCallback)((e3, t3) => u(e3, t3, 10), [u]), g = (0, l.useCallback)((e3, t3) => u(e3, t3, 0), [u]), h = (0, l.useCallback)((e3) => {
      let { apiparam: t3, feedback: r3, isLike: o2 = true, params: n3 } = e3;
      return u(t3, n3, 10 * !!o2, r3);
    }, [u]), f = (0, l.useCallback)((e3, t3) => c(e3, t3, 10), [c]);
    return { likeOutput: f, dislikeOutput: (0, l.useCallback)((e3, t3) => c(e3, t3, 0), [c]), commentOnOutput: (0, l.useCallback)((e3) => {
      let { apiparam: t3, feedback: r3, isLike: o2 = true, params: n3 } = e3;
      return c(t3, n3, 10 * !!o2, r3);
    }, [c]), likeOutputAsync: p, dislikeOutputAsync: g, commentOnOutputAsync: h, validationError: d2 ? (0, a.F)(d2) : void 0 };
  }
}, 60849: () => {
}, 62600: (e, t, r) => {
  "use strict";
  r.d(t, { N: () => u });
  var o = r(80263), n = r(58136), a = r(53239), l = r(37034), i = r(16669), s = r(50692), d = r(85753);
  let c = [{ field: "title", label: "Title" }, { field: "createdAt", label: "Date Added" }, { field: "updatedAt", label: "Date Modified" }];
  function u(e2) {
    var t2, r2;
    let { sortField: i2, sortDirection: s2, onSortChange: d2, disabled: u2, isMobileWeb: m, iconOnly: b, portalContainer: x } = e2, [w, y] = (0, a.useState)(false), v = null != (r2 = null == (t2 = c.find((e3) => e3.field === i2)) ? void 0 : t2.label) ? r2 : "Date Modified";
    return (0, o.jsxs)(o.Fragment, { children: [m && w && (0, l.createPortal)((0, o.jsx)("div", { style: { position: "fixed", inset: 0, zIndex: 9998 }, onClick: () => y(false) }), document.body), (0, o.jsxs)(n.bL, { open: w, onOpenChange: u2 ? void 0 : y, children: [(0, o.jsx)(n.l9, { asChild: true, children: (0, o.jsxs)(p, { disabled: u2, children: [!b && (0, o.jsxs)(h, { children: ["Sort by ", v] }), (0, o.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: (0, o.jsx)("path", { d: "M6.96509 10.9647L4.56509 13.3647C4.25259 13.6772 3.74509 13.6772 3.43259 13.3647L1.03259 10.9647C0.720093 10.6522 0.720093 10.1447 1.03259 9.83224C1.34509 9.51974 1.85259 9.51974 2.16509 9.83224L3.20009 10.8672V3.19974C3.20009 2.75724 3.55759 2.39974 4.00009 2.39974C4.44259 2.39974 4.80009 2.75724 4.80009 3.19974V10.8672L5.83509 9.83224C6.14759 9.51974 6.65509 9.51974 6.96759 9.83224C7.28009 10.1447 7.28009 10.6522 6.96759 10.9647H6.96509ZM8.80009 2.39974H9.60009C10.0426 2.39974 10.4001 2.75724 10.4001 3.19974C10.4001 3.64224 10.0426 3.99974 9.60009 3.99974H8.80009C8.35759 3.99974 8.00009 3.64224 8.00009 3.19974C8.00009 2.75724 8.35759 2.39974 8.80009 2.39974ZM8.80009 5.59974H11.2001C11.6426 5.59974 12.0001 5.95724 12.0001 6.39974C12.0001 6.84224 11.6426 7.19974 11.2001 7.19974H8.80009C8.35759 7.19974 8.00009 6.84224 8.00009 6.39974C8.00009 5.95724 8.35759 5.59974 8.80009 5.59974ZM8.80009 8.79974H12.8001C13.2426 8.79974 13.6001 9.15724 13.6001 9.59974C13.6001 10.0422 13.2426 10.3997 12.8001 10.3997H8.80009C8.35759 10.3997 8.00009 10.0422 8.00009 9.59974C8.00009 9.15724 8.35759 8.79974 8.80009 8.79974ZM8.80009 11.9997H14.4001C14.8426 11.9997 15.2001 12.3572 15.2001 12.7997C15.2001 13.2422 14.8426 13.5997 14.4001 13.5997H8.80009C8.35759 13.5997 8.00009 13.2422 8.00009 12.7997C8.00009 12.3572 8.35759 11.9997 8.80009 11.9997Z", fill: "#5D6A81" }) })] }) }), (0, o.jsx)(n.ZL, { container: null != x ? x : void 0, children: (0, o.jsx)(n.UC, { align: "end", sideOffset: 4, style: { zIndex: 9999 }, className: "min-w-[180px] bg-white rounded-lg border border-gray-200 shadow-lg py-1", children: c.map((e3) => (0, o.jsxs)(g, { selected: i2 === e3.field, onClick: () => {
      var t3;
      (t3 = e3.field) === i2 ? d2(t3, "asc" === s2 ? "desc" : "asc") : d2(t3, "asc"), y(false);
    }, children: [e3.label, i2 === e3.field && (0, o.jsxs)(f, { children: [" ", "asc" === s2 ? "\u2191" : "\u2193"] })] }, e3.field)) }) })] })] });
  }
  let p = (0, i.I4)(d.$, { display: "flex", alignItems: "center", gap: "6px", height: (0, s.D)(32), padding: "0 10px", fontSize: "14px", fontWeight: 500, fontFamily: "IBM Plex Sans, sans-serif", borderRadius: "6px", border: "1px solid ".concat(i.w4.colors.gray7), backgroundColor: i.w4.colors.white, cursor: "pointer", color: i.w4.colors.gray11, boxShadow: "none", "&:hover": { backgroundColor: i.w4.colors.gray3 }, "&:disabled": { opacity: 0.4, cursor: "not-allowed", pointerEvents: "none" }, variants: { open: { true: { backgroundColor: i.w4.colors.gray3 } } } }), g = (0, i.I4)(d.$, { width: "100%", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", fontSize: "14px", fontWeight: 500, textAlign: "left", border: "none", cursor: "pointer", color: i.w4.colors.gray11, backgroundColor: "transparent", boxShadow: "none", "&:hover": { backgroundColor: i.w4.colors.gray2, borderRadius: "0px", boxShadow: "none" }, variants: { selected: { true: { color: i.w4.colors.blue11, fontWeight: 600 } } } }), h = (0, i.I4)("span", { "@sm": { display: "none" } }), f = (0, i.I4)("span", { marginLeft: "auto", fontSize: "12px", fontFamily: "IBM Plex Sans, sans-serif", color: i.w4.colors.gray9, fontWeight: 500 });
}, 73231: (e, t, r) => {
  "use strict";
  r.d(t, { $n: () => x, e2: () => w });
  var o = r(80263);
  r(25974), r(46471), r(86021);
  var n = r(90802), a = r(53563), l = r(44020);
  r(37131);
  var i = r(53239);
  let s = (0, i.createContext)(null);
  function d() {
    let e2 = (0, i.useContext)(s);
    if (null === e2) throw Error("Tooltip components must be wrapped in <TooltipProvider />");
    return e2;
  }
  function c(e2) {
    var t2, r2;
    let { children: d2, ...c2 } = e2, u2 = (function() {
      let { initialOpen: e3 = false, placement: t3 = "top", open: r3, onOpenChange: o2, delay: s2 = 600, closeDelay: d3 = 0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, [c3, u3] = (0, i.useState)(e3), p2 = null != r3 ? r3 : c3, g2 = null != o2 ? o2 : u3, h2 = (0, n.we)({ placement: t3, open: p2, onOpenChange: g2, whileElementsMounted: a.ll, middleware: [(0, l.cY)(4), (0, l.UU)({ crossAxis: t3.includes("-"), fallbackAxisSideDirection: "start", padding: 4 }), (0, l.BN)({ padding: 4 })] }), f2 = h2.context, m2 = (0, n.Mk)(f2, { mouseOnly: true, move: false, restMs: s2, enabled: !r3, delay: { close: d3 } }), b2 = (0, n.iQ)(f2, { enabled: !r3 }), x2 = (0, n.s9)(f2), w2 = (0, n.It)(f2, { role: "tooltip" }), y = (0, n.bv)([m2, b2, x2, w2]);
      return (0, i.useMemo)(() => ({ open: p2, setOpen: g2, ...y, ...h2 }), [p2, g2, y, h2]);
    })(c2);
    return c2.useDelayGroup ? (0, o.jsx)(n.T3, { delay: { open: null != (t2 = c2.delay) ? t2 : 0, close: null != (r2 = c2.closeDelay) ? r2 : 0 }, timeoutMs: c2.timeout, children: (0, o.jsx)(s.Provider, { value: u2, children: d2 }) }) : (0, o.jsx)(s.Provider, { value: u2, children: d2 });
  }
  let u = (0, i.forwardRef)(function(e2, t2) {
    let { children: r2, asChild: a2 = false, ...l2 } = e2, s2 = d(), c2 = (0, i.isValidElement)(r2) ? parseInt(i.version, 10) >= 19 ? r2.props.ref : r2.ref : void 0, u2 = (0, n.SV)([s2.refs.setReference, t2, c2]);
    if (a2 && (0, i.isValidElement)(r2)) {
      let e3 = { "data-tooltip-state": s2.open ? "open" : "closed" };
      return (0, i.cloneElement)(r2, s2.getReferenceProps({ ref: u2, ...l2, ..."object" == typeof r2.props ? r2.props : {}, ...e3 }));
    }
    return (0, o.jsx)("button", { ref: u2, "data-tooltip-state": s2.open ? "open" : "closed", ...s2.getReferenceProps(l2), children: r2 });
  }), p = (0, i.forwardRef)(function(e2, t2) {
    let { style: r2, children: a2, portal: l2 = true, portalProps: i2 = {}, ...s2 } = e2, c2 = d(), u2 = (0, n.SV)([c2.refs.setFloating, t2]);
    if (!c2.open) return null;
    let p2 = (0, o.jsx)("div", { ref: u2, style: { ...c2.floatingStyles, ...r2 }, ...c2.getFloatingProps(s2), className: "tiptap-tooltip", children: a2 });
    return l2 ? (0, o.jsx)(n.XF, { ...i2, children: p2 }) : p2;
  });
  c.displayName = "Tooltip", u.displayName = "TooltipTrigger", p.displayName = "TooltipContent";
  var g = r(96610), h = r(74356);
  let f = (e2) => {
    let { shortcuts: t2 } = e2;
    return 0 === t2.length ? null : (0, o.jsx)("div", { children: t2.map((e3, t3) => (0, o.jsxs)(i.Fragment, { children: [t3 > 0 && (0, o.jsx)("kbd", { children: "+" }), (0, o.jsx)("kbd", { children: e3 })] }, t3)) });
  }, m = (0, i.forwardRef)((e2, t2) => {
    let { className: r2, children: n2, tooltip: a2, showTooltip: l2 = true, shortcutKeys: s2, "aria-label": d2, ...h2 } = e2, m2 = (0, i.useMemo)(() => (0, g.wi)({ shortcutKeys: s2 }), [s2]), b2 = (0, o.jsx)("button", { ref: t2, className: (0, g.cn)("tiptap-button", r2), "aria-label": d2, "data-test-id": h2.id, ...h2, children: n2 });
    return l2 && a2 ? (0, o.jsxs)(c, { children: [(0, o.jsx)(u, { asChild: true, children: b2 }), (0, o.jsxs)(p, { children: [a2, m2.length > 0 && (0, o.jsx)(f, { shortcuts: m2 })] })] }) : b2;
  });
  m.displayName = "BaseButton";
  let b = (0, h.j)(m), x = (0, i.memo)((0, i.forwardRef)((e2, t2) => {
    let { children: r2, ...n2 } = e2;
    return (0, o.jsx)(b, { ref: t2, ...n2, children: r2 });
  }));
  x.displayName = "Button";
  let w = (0, i.forwardRef)((e2, t2) => {
    let { className: r2, children: n2, orientation: a2 = "vertical", ...l2 } = e2;
    return (0, o.jsx)("div", { ref: t2, className: (0, g.cn)("tiptap-button-group", r2), "data-orientation": a2, role: "group", ...l2, children: n2 });
  });
  w.displayName = "ButtonGroup";
}, 75121: (e, t, r) => {
  "use strict";
  r.d(t, { y: () => i });
  var o = r(46208), n = r(30503);
  let a = new o.A4();
  a.table = (e2) => {
    let { header: t2, rows: r2 } = e2, o2 = t2.length ? "<thead><tr>".concat(t2.map((e3) => '<th style="border: 1px solid #999; padding: 6px; background: #f5f5f5; text-align: left;">'.concat(a.parser.parseInline(e3.tokens), "</th>")).join(""), "</tr></thead>") : "", n2 = r2.length ? "<tbody>".concat(r2.map((e3) => "<tr>".concat(e3.map((e4) => '<td style="border: 1px solid #999; padding: 6px;">'.concat(a.parser.parseInline(e4.tokens), "</td>")).join(""), "</tr>")).join(""), "</tbody>") : "";
    return '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse: collapse; border: 1px solid #999;">'.concat(o2).concat(n2, "</table>");
  }, a.code = (e2) => {
    let { text: t2 } = e2, r2 = t2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return '<pre style="background: #f5f5f5; padding: 12px; border-radius: 4px; font-family: monospace; white-space: pre-wrap; margin: 8px 0;"><code>'.concat(r2, "</code></pre>");
  }, a.codespan = (e2) => {
    let { text: t2 } = e2;
    return '<code style="background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-family: monospace;">'.concat(t2, "</code>");
  }, a.blockquote = (e2) => {
    let { tokens: t2 } = e2;
    return '<blockquote style="border-left: 3px solid #ccc; padding-left: 12px; margin: 8px 0; color: #555;">'.concat(a.parser.parse(t2), "</blockquote>");
  };
  let l = /* @__PURE__ */ new WeakMap(), i = async (e2, t2) => {
    let { enriched: r2, math: i2, ...s } = null != t2 ? t2 : {};
    if (r2) try {
      return await o.xI.setOptions({ ...s, renderer: a }).parse(e2);
    } catch (t3) {
      return e2;
    }
    return i2 ? await (function(e3) {
      let t3 = l.get(e3);
      return t3 || (t3 = new o.Dz((0, n.Ef)(e3)), l.set(e3, t3)), t3;
    })(true === i2 ? n.eJ : i2).parse(e2, s) : t2 ? await o.xI.setOptions(s).parse(e2) : await o.xI.parse(e2);
  };
}, 78188: (e, t, r) => {
  "use strict";
  r.d(t, { J: () => s });
  var o = r(78773), n = r(53239), a = r(78370), l = r(98238);
  let i = () => {
    let { webApiClient: e2 } = (0, a.p)();
    return async function(t2) {
      let r2 = new URLSearchParams();
      t2.folder && r2.set("folder", t2.folder), t2.syncToLibrary && r2.set("syncToLibrary", String(t2.syncToLibrary));
      let o2 = r2.toString();
      return await e2.post("/api/v1/citation/user/add".concat(o2 ? "?".concat(o2) : ""), t2.paper).then((e3) => l.hL.parse(e3));
    };
  }, s = () => {
    let e2 = i(), t2 = (0, o.useMutation)({ mutationFn: e2, retry: false });
    return { insertCitationsToLibrary: (0, n.useCallback)(async (e3, r2) => await t2.mutateAsync({ paper: e3, folder: r2, syncToLibrary: true }), [t2]) };
  };
}, 79717: (e, t, r) => {
  "use strict";
  r.d(t, { W: () => g });
  var o = r(80263), n = r(39184), a = r(16669), l = r(77651), i = r(10960), s = r(6960);
  let d = "scale(1.33)", c = (0, a.I4)("div", { display: "grid", gridTemplateColumns: "repeat(2, 8px)", gridTemplateRows: "repeat(2, 8px)", placeItems: "center", flexShrink: 0, "& > *": { width: "100%", height: "100%", objectFit: "contain" }, "& > [data-file-type-icon]": { transform: d }, variants: { cells: { 2: { "& > *": { gridRow: "span 2" } }, 3: { "& > :first-child": { gridRow: "span 2" } }, 4: {} } } }), u = (e2) => {
    var t2;
    return null != (t2 = e2.fileType) ? t2 : e2.contentType;
  }, p = (e2) => (0, n.ec)(e2) ? "xml" : (0, n.I3)(e2), g = (e2) => {
    var t2;
    let { attachments: r2 } = e2;
    if (0 === r2.length) return null;
    let n2 = [...new Map(r2.map((e3) => [p(u(e3)), u(e3)])).entries()], g2 = r2.length > Math.min(n2.length, 4), h = n2.slice(0, g2 ? 3 : 4), f = h.length + +!!g2;
    return (0, o.jsx)(s.m, { position: "bottom", delay: 200, className: "cursor-pointer", content: (0, o.jsx)("span", { className: "flex flex-col gap-1 text-[13px]", children: r2.map((e3) => (0, o.jsxs)("span", { className: "flex items-center gap-1.5", children: [(0, o.jsx)(i.k, { contentType: u(e3), width: 16, height: 16, className: "flex-shrink-0" }), (0, o.jsx)("span", { className: "min-w-0 break-words", children: e3.filename || e3.title || "Untitled" })] }, e3.id)) }), contentClassName: "bg-blue-12 text-white shadow-sm max-w-[280px] !whitespace-normal", children: 1 !== n2.length || g2 ? (0, o.jsxs)(c, { cells: f, "aria-label": "".concat(r2.length, " files"), children: [h.map((e3) => {
      let [t3, r3] = e3;
      return (0, o.jsx)(i.k, { contentType: r3 }, t3);
    }), g2 && (0, o.jsx)(l.I, { name: "Plus", variant: "solid", width: 8, height: 8, color: "".concat(a.w4.colors.blue9) })] }) : (0, o.jsx)(i.k, { contentType: null == (t2 = n2[0]) ? void 0 : t2[1], width: 16, height: 16, style: { transform: d } }) });
  };
}, 86021: () => {
}, 88002: (e, t, r) => {
  "use strict";
  r.d(t, { a: () => i });
  var o = r(57261), n = r(54615), a = r(39382), l = r(78296);
  async function i(e2) {
    var t2;
    let r2, i2, { url: s, onError: d, onSuccess: c, transport: u, signal: p } = e2;
    if (!u) try {
      r2 = await (0, o.c)().getItem(n.h);
    } catch (e3) {
      d(Error("Auth SSE error: no auth token available: ".concat(e3)));
      return;
    }
    let g = (0, l.Q)(s) ? (0, l.M)() : {};
    try {
      i2 = u ? await u({ url: s, method: "GET", headers: { Accept: "text/event-stream" }, fields: {}, signal: null != p ? p : new AbortController().signal }) : await fetch(s, { headers: { Authorization: "Bearer ".concat(r2), Accept: "text/event-stream", "X-Product": "paperpal-edit-for-web", "X-Host": (0, a.y)(), ...g }, credentials: "omit", signal: p });
    } catch (e3) {
      (null == p ? void 0 : p.aborted) || d(Error("Auth SSE error: Failed to fetch: ".concat(e3)));
      return;
    }
    if (!i2.ok) {
      let e3 = await i2.text();
      d(Error("Auth SSE error: HTTP Error: ".concat(i2.status, " - ").concat(e3)));
      return;
    }
    let h = null == (t2 = i2.body) ? void 0 : t2.getReader();
    if (!h) return void d(Error("Auth SSE error: No response body"));
    let f = new TextDecoder(), m = "";
    try {
      let e3 = false;
      for (; !e3; ) {
        let { done: t3, value: r3 } = await h.read();
        if (e3 = t3) break;
        m += f.decode(r3, { stream: true });
        try {
          let e4 = m.split(/[\r\n]+/);
          for (let t4 of (m = e4.pop() || "", e4)) if (t4.startsWith("data:")) {
            let e5 = t4.slice(5).trim();
            try {
              c(e5);
            } catch (e6) {
              d(Error("Failed to parse SSE JSON:".concat(e6))), console.error("Auth SSE error: Failed to parse SSE JSON:", JSON.stringify(e6));
            }
          }
        } catch (e4) {
          d(Error("Streaming parse error:".concat(e4))), console.error("Auth SSE error: Streaming parse error:", JSON.stringify(e4));
        }
      }
    } catch (e3) {
      if (null == p ? void 0 : p.aborted) return;
      d(Error("Network or stream read error: ".concat(e3))), console.error("Auth SSE error: Network or stream read error:", JSON.stringify(e3));
    }
    if (!(null == p ? void 0 : p.aborted) && m.startsWith("data:")) try {
      let e3 = m.slice(5).trim();
      c(e3);
    } catch (e3) {
      d(Error("Final buffer parse error:".concat(e3))), console.error("Auth SSE error: Final buffer parse error:", JSON.stringify(e3));
    }
  }
}, 91034: (e, t, r) => {
  "use strict";
  r.d(t, { $e: () => p, M5: () => h, SQ: () => f, _2: () => u, dc: () => s, lv: () => c, nV: () => g, rI: () => i, ty: () => d });
  var o = r(80263), n = r(34374);
  r(40043);
  var a = r(96610), l = r(53239);
  function i(e2) {
    let { ...t2 } = e2;
    return (0, o.jsx)(n.bL, { modal: false, ...t2 });
  }
  function s(e2) {
    let { ...t2 } = e2;
    return (0, o.jsx)(n.ZL, { ...t2 });
  }
  let d = (0, l.forwardRef)((e2, t2) => {
    let { ...r2 } = e2;
    return (0, o.jsx)(n.l9, { onPointerDown: (e3) => {
      var t3;
      null == (t3 = r2.onPointerDown) || t3.call(r2, e3), e3.stopPropagation();
    }, ref: t2, ...r2 });
  });
  d.displayName = n.l9.displayName, n.YJ;
  let c = n.Pb;
  n.z6;
  let u = n.q7, p = n.wv, g = n.ZP, h = (0, l.forwardRef)((e2, t2) => {
    let { className: r2, portal: l2 = true, ...i2 } = e2, d2 = (0, o.jsx)(n.G5, { ref: t2, className: (0, a.cn)("tiptap-dropdown-menu", r2), ...i2 });
    return l2 ? (0, o.jsx)(s, { ..."object" == typeof l2 ? l2 : {}, children: d2 }) : d2;
  });
  h.displayName = n.G5.displayName;
  let f = (0, l.forwardRef)((e2, t2) => {
    let { className: r2, sideOffset: l2 = 4, portal: i2 = false, ...d2 } = e2, c2 = (0, o.jsx)(n.UC, { ref: t2, sideOffset: l2, onCloseAutoFocus: (e3) => e3.preventDefault(), onFocus: (e3) => e3.preventDefault(), className: (0, a.cn)("tiptap-dropdown-menu", r2), ...d2 });
    return i2 ? (0, o.jsx)(s, { ..."object" == typeof i2 ? i2 : {}, children: c2 }) : c2;
  });
  f.displayName = n.UC.displayName;
}, 92097: () => {
}, 94123: (e, t, r) => {
  "use strict";
  r.d(t, { HH: () => f, Im: () => m, Rm: () => b, eM: () => u, r5: () => d, ys: () => v });
  var o = r(80263), n = r(84527), a = r(53239), l = r(16669);
  let i = (0, l.I4)("pre", { margin: 0, padding: "12px", overflowX: "auto", border: "1px solid", borderColor: l.w4.colors.gray5, borderRadius: "8px", backgroundColor: l.w4.colors.gray2, color: l.w4.colors.gray12, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: "13px", lineHeight: 1.5, whiteSpace: "pre" }), s = (0, l.I4)("p", { margin: "8px 0 0", fontSize: "12px", color: l.w4.colors.gray10 }), d = { config: { theme: "neutral", fontFamily: '"IBM Plex Sans", Arial, sans-serif' }, errorComponent: function(e2) {
    let { chart: t2 } = e2;
    return (0, o.jsxs)("div", { "data-streamdown": "mermaid-fallback", children: [(0, o.jsx)(i, { children: (0, o.jsx)("code", { children: t2 }) }), (0, o.jsx)(s, { children: "Couldn't draw this diagram, so its source is shown instead." })] });
  } };
  function c(e2, t2) {
    var r2, o2;
    let n2 = null == e2 || null == (r2 = e2.children) ? void 0 : r2.find((e3) => "code" === e3.tagName), a2 = null == n2 || null == (o2 = n2.properties) ? void 0 : o2.className;
    return Array.isArray(a2) && a2.includes("language-".concat(t2)) ? n2 : void 0;
  }
  let u = "mermaid-streaming", p = (0, l.i7)({ to: { transform: "rotate(360deg)" } }), g = (0, l.I4)("div", { display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", margin: "16px 0", padding: "16px", color: l.w4.colors.gray10, fontSize: "14px", "&::before": { content: '""', width: "16px", height: "16px", flexShrink: 0, borderRadius: "50%", borderBottom: "2px solid currentColor", animation: "".concat(p, " 1s linear infinite"), "@media (prefers-reduced-motion: reduce)": { animation: "none" } } }), h = ["svg", "png", "mmd"];
  function f(e2) {
    var t2;
    let r2 = e2 instanceof Element ? null == (t2 = e2.closest('[data-streamdown="mermaid-block"] button[title]')) ? void 0 : t2.getAttribute("title") : void 0;
    return h.find((e3) => r2 === "Download diagram as ".concat(e3.toUpperCase()));
  }
  function m(e2) {
    var t2, r2;
    return e2 instanceof Element && null != (r2 = null == (t2 = e2.closest("[".concat(n.jd, "]"))) ? void 0 : t2.getAttribute(n.jd)) ? r2 : void 0;
  }
  function b() {
    document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  }
  function x() {
    return (0, a.useEffect)(() => {
      Promise.all([r.e(22232), r.e(98144), r.e(16635)]).then(r.bind(r, 98144)).catch(() => void 0);
    }, []), (0, o.jsx)(g, { "data-streamdown": "mermaid-loading", role: "status", children: "Loading diagram..." });
  }
  let w = { pre: function(e2) {
    let { node: t2, children: r2 } = e2;
    if (c(t2, u)) return (0, o.jsx)(x, {});
    let a2 = (function(e3) {
      var t3;
      let r3 = c(e3, "mermaid");
      if (r3) return (null != (t3 = r3.children) ? t3 : []).map((e4) => {
        var t4;
        return null != (t4 = e4.value) ? t4 : "";
      }).join("").replace(/\n$/, "");
    })(t2);
    return void 0 === a2 ? (0, o.jsx)(o.Fragment, { children: r2 }) : (0, o.jsx)("div", { [n.jd]: a2, style: { display: "contents" }, children: r2 });
  } }, y = /* @__PURE__ */ new WeakMap();
  function v(e2) {
    if (!e2) return w;
    let t2 = y.get(e2);
    return t2 || (t2 = { ...w, ...e2 }, y.set(e2, t2)), t2;
  }
}, 94892: (e, t, r) => {
  "use strict";
  r.d(t, { Q: () => n });
  var o = r(53239);
  let n = (e2) => {
    let [t2, r2] = (0, o.useState)(() => null != e2 ? e2 : /* @__PURE__ */ new Set());
    return [t2, (0, o.useCallback)((e3) => {
      r2((t3) => {
        let r3 = new Set(t3);
        return r3.has(e3) ? r3.delete(e3) : r3.add(e3), r3;
      });
    }, []), r2];
  };
}, 96393: (e, t, r) => {
  "use strict";
  r.d(t, { r: () => g });
  var o = r(80263), n = r(16669), a = r(50692), l = r(85753), i = r(31461), s = r(77651);
  let d = (0, n.I4)("div", { flex: 1, minWidth: 0, display: "flex", alignItems: "center", border: "1px solid ".concat(n.w4.colors.gray6), borderRadius: (0, a.D)(6), paddingInline: (0, a.D)(6), gap: (0, a.D)(6), background: "white", "&:focus-within": { borderColor: n.w4.colors.blue9 } }), c = (0, n.I4)("input", { flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent", color: n.w4.colors.blue12, fontWeight: 500, fontSize: (0, a.D)(14), paddingBlock: (0, a.D)(10), "&::placeholder": { color: n.w4.colors.gray9, fontWeight: 400 }, "@sm": { fontSize: (0, a.D)(16) }, "&:disabled": { opacity: 0.5 } }), u = (0, n.I4)("div", { display: "flex", alignItems: "center", gap: (0, a.D)(4), flexShrink: 0 }), p = (0, n.I4)("button", { display: "flex", alignItems: "center", justifyContent: "center", border: "none", padding: "4px 8px", background: "transparent", cursor: "pointer", color: n.w4.colors.gray6, backgroundColor: n.w4.colors.gray2, borderRadius: (0, a.D)(6), width: (0, a.D)(32), height: (0, a.D)(32), "&:hover": { color: n.w4.colors.blue9, backgroundColor: n.w4.colors.gray3 }, "&:disabled": { opacity: 0.4, backgroundColor: n.w4.colors.gray2 }, variants: { active: { true: { color: n.w4.colors.blue9, backgroundColor: n.w4.colors.blue3, "&:hover": { backgroundColor: n.w4.colors.blue4 } } } } }), g = (e2) => {
    let { value: t2, onChange: r2, onCommit: n2, onClear: a2, placeholder: l2 = "Search in Library...", isLoading: g2 = false, disabled: f = false, inputRef: m, showAddCitationButton: b = false, updateRoute: x } = e2;
    return (0, o.jsxs)(d, { children: [b && (0, o.jsx)(h, { type: "button", id: "add-citation", onClick: x, "data-testid": "add-citation", children: (0, o.jsx)(i.X, { width: 18, height: 18 }) }), (0, o.jsx)(c, { ref: m, value: t2, onChange: (e3) => r2(e3.target.value), onKeyDown: (e3) => {
      "Enter" === e3.key && n2();
    }, placeholder: l2, disabled: f }), (0, o.jsxs)(u, { children: [(0, o.jsx)(p, { type: "button", onClick: () => {
      a2 ? a2() : (r2(""), n2());
    }, active: true, "aria-label": "Clear search", css: { visibility: t2 ? "visible" : "hidden" }, children: (0, o.jsx)(s.I, { name: "circleXmark", variant: "regular" }) }), (0, o.jsx)(p, { type: "button", onClick: n2, disabled: g2, active: !!t2, "aria-label": "Search", children: (0, o.jsx)(s.I, { name: "search", variant: "regular" }) })] })] });
  }, h = (0, n.I4)(l.$, { right: "4px", minHeight: "24px", height: "24px", minWidth: "24px", margin: "0 4px", padding: "2px", border: "none", borderRadius: "4px", backgroundColor: n.w4.colors.gray2, color: n.w4.colors.gray6, fontWeight: 500, "&:hover": { backgroundColor: n.w4.colors.gray3, color: n.w4.colors.gray7 } });
}, 98238: (e, t, r) => {
  "use strict";
  r.d(t, { hL: () => a, in: () => l });
  var o = r(11445);
  let n = o.z.object({ citationId: o.z.number(), pdfUrl: o.z.string() }), a = o.z.record(o.z.string(), o.z.number());
  function l(e2) {
    return { upload: async (t2) => {
      let r2 = { citationItemJson: JSON.stringify(t2.data), uploadId: t2.uploadId, source: t2.source };
      return await e2.post("/api/v2/chat-pdf/upload", r2).then(n.parse);
    } };
  }
} }]);
