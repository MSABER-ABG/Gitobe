;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "c14bf02f-bb43-a671-06ca-17021b0baddb");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 477341, 578518, 263606, 493423, 78105, 457752, 716544, 55204, (e) => {
  "use strict";
  var t = e.i(755453), r = e.i(308822);
  e.s(["f", 0, function(e2, a2, n2) {
    if ("u" < typeof window) throw Error("generateJSON can only be used in a browser environment\nIf you want to use this in a Node environment, use the `@tiptap/html/server` import instead.");
    let i2 = (0, t.getSchema)(a2), o2 = new window.DOMParser().parseFromString(e2, "text/html");
    if (!o2) throw Error("Failed to parse HTML string");
    return r.p.fromSchema(i2).parse(o2.body, n2).toJSON();
  }], 477341);
  var a = e.i(175863);
  e.i(838054);
  var n = e.i(408767);
  let i = ["chart", "table", "instruction"];
  var o = e.i(391398), s = e.i(428683), l = e.i(613616), d = e.i(344233), c = e.i(887527), u = e.i(524473), p = e.i(575084), f = e.i(541075);
  e.i(828525);
  var h = e.i(896620), m = e.i(408122), g = e.i(191788), b = e.i(498817), x = e.i(198311), y = e.i(432247), v = e.i(370379), S = e.i(963912);
  let j = { table: { bg: "aurora.50", headerBg: "aurora.200", headerBorder: "aurora.300", headerText: "aurora.700", typeText: "aurora.500", bodyText: "aurora.700", bodyBorder: "aurora.200", stripeBg: "aurora.100", icon: "aurora.600" }, chart: { bg: "rocketfire.50", headerBg: "rocketfire.200", headerBorder: "rocketfire.300", headerText: "rocketfire.700", typeText: "rocketfire.500", bodyText: "rocketfire.700", bodyBorder: "rocketfire.200", stripeBg: "rocketfire.100", icon: "rocketfire.600" }, instruction: { bg: "evergreen.50", headerBg: "evergreen.200", headerBorder: "evergreen.300", headerText: "evergreen.700", typeText: "evergreen.500", bodyText: "evergreen.700", bodyBorder: "evergreen.200", stripeBg: "evergreen.100", icon: "evergreen.600" } }, w = (0, g.memo)(({ attachment: e2 }) => {
    if ("table" === e2.type) {
      let t2 = e2.data;
      return Array.isArray(t2.columns) && Array.isArray(t2.rows) ? (0, o.jsx)(T, { columns: t2.columns, rows: t2.rows.map((e3) => e3.map(String)), colors: j.table }) : (0, o.jsx)(A, { data: e2.data });
    }
    if ("chart" === e2.type) {
      let t2 = e2.data;
      return Array.isArray(t2.columns) && Array.isArray(t2.rows) ? (0, o.jsx)(k, { data: t2, colors: j.chart }) : (0, o.jsx)(A, { data: e2.data });
    }
    if ("instruction" === e2.type) {
      let t2 = e2.data, r2 = j.instruction;
      return (0, o.jsx)(s.f, { bg: r2.bg, _dark: { bg: "whiteAlpha.50" }, borderRadius: "md", p: 2, children: (0, o.jsx)(c.f, { fontSize: "sm", color: r2.bodyText, _dark: { color: "gray.300" }, children: t2.instruction ?? JSON.stringify(e2.data) }) });
    }
    return (0, o.jsx)(A, { data: e2.data });
  });
  w.displayName = "AttachmentDataPreview";
  let C = ({ attachment: e2, onUpdate: t2 }) => {
    let r2 = String(e2.data.instruction ?? JSON.stringify(e2.data)), [a2, n2] = (0, g.useState)(r2);
    return (0, o.jsx)(S.f, { value: a2, onChange: (e3) => n2(e3.target.value), onBlur: () => {
      a2 !== r2 && t2 && t2(a2);
    }, fontSize: "sm", color: "evergreen.700", bg: "white", _dark: { bg: "whiteAlpha.100", color: "gray.300" }, borderRadius: "sm", px: 2, resize: "vertical", minH: "80px", border: "none", _focus: { border: "none", boxShadow: "none" }, _focusVisible: { border: "none", boxShadow: "none" } });
  }, k = ({ data: e2, colors: t2 }) => (0, o.jsxs)(o.Fragment, { children: [e2.insight && (0, o.jsx)(c.f, { fontSize: "xs", color: t2?.bodyText ?? "gray.500", _dark: { color: "gray.400" }, mb: 1, fontStyle: "italic", children: e2.insight }), (0, o.jsx)(T, { columns: e2.columns, rows: e2.rows.map((e3) => e3.map(String)), colors: t2 })] }), A = ({ data: e2 }) => (0, o.jsx)(v.f, { display: "block", whiteSpace: "pre-wrap", p: 4, borderRadius: "md", fontSize: "xs", bg: "gray.50", color: "gray.600", _dark: { bg: "whiteAlpha.50", color: "gray.300" }, children: JSON.stringify(e2, null, 2) }), T = ({ columns: e2, rows: t2, colors: r2 }) => (0, o.jsx)(s.f, { overflowX: "auto", fontSize: "sm", children: (0, o.jsxs)(s.f, { as: "table", minW: "100%", m: 0, children: [(0, o.jsx)(s.f, { as: "thead", children: (0, o.jsx)(s.f, { as: "tr", bg: r2?.headerBg, children: e2.map((e3, t3) => (0, o.jsx)(s.f, { as: "th", px: 3, py: 2, textAlign: "start", fontWeight: "semibold", whiteSpace: "nowrap", color: r2?.headerText, sx: { background: r2?.headerBg ? `var(--chakra-colors-${r2.headerBg.replace(".", "-")}) !important` : void 0, borderBottom: "2px solid", borderColor: r2?.headerBorder ? `var(--chakra-colors-${r2.headerBorder.replace(".", "-")}) !important` : "var(--chakra-colors-gray-200)" }, children: e3 }, t3)) }) }), (0, o.jsx)(s.f, { as: "tbody", children: t2.map((e3, t3) => (0, o.jsx)(s.f, { as: "tr", _odd: { bg: r2?.stripeBg ?? "gray.50" }, children: e3.map((e4, t4) => (0, o.jsx)(s.f, { as: "td", px: 3, py: 1.5, minW: "100px", sx: { borderBottom: "1px solid", borderColor: r2?.bodyBorder ? `var(--chakra-colors-${r2.bodyBorder.replace(".", "-")}) !important` : "var(--chakra-colors-gray-100)" }, color: r2?.bodyText, children: String(e4) }, t4)) }, t3)) })] }) }), M = x.f.create(s.f), L = { table: "Table", chart: "Chart", instruction: "Instruction" }, E = (0, g.createContext)({ focusedId: null, toggle: () => {
  } }), N = () => (0, g.useContext)(E), z = (0, g.memo)((e2) => {
    let { node: t2, editor: r2, getPos: a2 } = e2, [n2, i2] = (0, g.useState)(null), l2 = (0, g.useCallback)((e3) => i2((t3) => t3 === e3 ? null : e3), []), d2 = null != n2 ? (function(e3, t3) {
      for (let r3 = 0; r3 < e3.childCount; r3++) {
        let a3 = e3.child(r3);
        if ("attachment" === a3.type.name && a3.attrs.id === t3) return { id: a3.attrs.id, type: a3.attrs.type, display: a3.attrs.display, data: a3.attrs.data };
      }
      return null;
    })(t2, n2) : null, u2 = (0, g.useCallback)((e3) => {
      if (null == n2) return;
      let i3 = a2();
      if (null == i3) return;
      let o2 = 1;
      for (let a3 = 0; a3 < t2.childCount; a3++) {
        let s2 = t2.child(a3);
        if (s2.attrs.id === n2) {
          let t3 = i3 + o2;
          r2.view.dispatch(r2.view.state.tr.setNodeMarkup(t3, void 0, { ...s2.attrs, data: { ...s2.attrs.data, instruction: e3 } }));
          return;
        }
        o2 += s2.nodeSize;
      }
    }, [r2, a2, t2, n2]);
    return (0, o.jsx)(E.Provider, { value: { focusedId: n2, toggle: l2 }, children: (0, o.jsxs)(s.f, { pt: 3, pb: 1, contentEditable: false, userSelect: "none", borderBottomRadius: "inherit", minW: 0, maxW: "1240px", sx: { containerType: "inline-size", "@container (max-width: 400px)": { "& .node-attachment": { minW: "132px" } } }, children: [(0, o.jsx)(_, {}), (0, o.jsx)(s.f, { children: (0, o.jsx)(b.f, { initial: false, children: d2 && (0, o.jsx)(M, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: { duration: 0.25, ease: "easeOut" }, style: { overflow: "hidden" }, children: (0, o.jsxs)(s.f, { mt: 2, bg: j[d2.type].bg, borderRadius: "md", border: "1px solid", borderColor: j[d2.type].bodyBorder, _dark: { bg: "whiteAlpha.50", borderColor: "whiteAlpha.200" }, p: 2, maxW: "1240px", children: [(0, o.jsx)(c.f, { fontSize: "sm", fontWeight: "semibold", color: j[d2.type].headerText, _dark: { color: "gray.200" }, mb: 1, children: "instruction" === d2.type ? L.instruction : `${L[d2.type]}: ${d2.display}` }), "instruction" === d2.type ? (0, o.jsx)(C, { attachment: d2, onUpdate: u2 }, d2.id) : (0, o.jsx)(w, { attachment: d2 })] }) }, "shared-detail") }) })] }) });
  });
  z.displayName = "Gen3AttachmentListView";
  let _ = () => {
    let e2 = (0, g.useRef)(null), [t2, r2] = (0, g.useState)("none"), a2 = (0, g.useCallback)(() => {
      let t3 = e2.current;
      if (!t3) return;
      let { scrollLeft: a3, scrollWidth: n3, clientWidth: i2 } = t3, o2 = a3 <= 1, s2 = a3 + i2 >= n3 - 1;
      o2 && s2 ? r2("none") : o2 ? r2("start") : s2 ? r2("end") : r2("middle");
    }, []);
    (0, g.useEffect)(() => {
      a2();
      let t3 = e2.current;
      if (!t3) return;
      let r3 = new ResizeObserver(a2);
      r3.observe(t3);
      let n3 = new MutationObserver(a2);
      return n3.observe(t3, { childList: true, subtree: true }), () => {
        r3.disconnect(), n3.disconnect();
      };
    }, [a2]);
    let n2 = "start" === t2 ? "linear-gradient(to right, black 0%, black calc(100% - 24px), transparent 100%)" : "end" === t2 ? "linear-gradient(to right, transparent 0%, black 24px, black 100%)" : "middle" === t2 ? "linear-gradient(to right, transparent 0%, black 24px, black calc(100% - 24px), transparent 100%)" : "none";
    return (0, o.jsx)(l.f, { ref: e2, gap: 2, align: "start", overflowX: "auto", pt: "6px", mt: "-6px", onScroll: a2, sx: { scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, WebkitMaskImage: n2, maskImage: n2, "& [data-node-view-content], & [data-node-view-content-inner]": { display: "contents" }, "& .node-attachment": { flex: "1 1 0", maxW: "200px", minW: "132px" } }, children: (0, o.jsx)(y.f, {}) });
  };
  e.s(["I", 0, z, "J", 0, N], 578518);
  let O = { chart: u.Y2, table: u.l$, instruction: u.Tq }, I = { chart: () => m.X._({ id: "nuBbBr" }), table: () => m.X._({ id: "4hJhzz" }), instruction: () => m.X._({ id: "p7xApR" }) }, W = "40px", B = (0, g.memo)((e2) => {
    let { node: t2, editor: r2, getPos: n2 } = e2, { focusedId: i2, toggle: u2 } = N(), b2 = t2.attrs.id, x2 = i2 === b2, y2 = (0, g.useMemo)(() => ({ id: t2.attrs.id, type: t2.attrs.type, display: t2.attrs.display, data: t2.attrs.data }), [t2.attrs.id, t2.attrs.type, t2.attrs.display, t2.attrs.data]), v2 = (0, g.useCallback)(() => {
      let e3 = n2();
      if ("number" == typeof e3) if (i2 !== b2) {
        let t3 = a.C.create(r2.state.doc, e3);
        r2.view.dispatch(r2.state.tr.setSelection(t3)), r2.view.focus(), console.log("[attachment] expand \u2192 NodeSelection at", e3, r2.state.selection.constructor.name);
      } else {
        let t3 = r2.state.doc.resolve(e3);
        for (let e4 = t3.depth; e4 > 0; e4--) if ("attachmentList" === t3.node(e4).type.name) {
          let n3 = t3.before(e4), i3 = a.k.create(r2.state.doc, n3 - 1);
          r2.view.dispatch(r2.state.tr.setSelection(i3)), r2.view.focus(), console.log("[attachment] collapse \u2192 TextSelection at", n3, r2.state.selection.constructor.name);
          break;
        }
      }
      u2(b2);
    }, [u2, b2, r2, n2, i2]), S2 = (0, g.useRef)(null), w2 = (0, g.useCallback)((e3) => {
      let t3 = n2();
      if ("number" != typeof t3 || !e3.dataTransfer) return;
      let { view: i3 } = r2;
      if (!i3.state.doc.nodeAt(t3)) return;
      e3.dataTransfer.effectAllowed = "move";
      let o2 = a.C.create(i3.state.doc, t3);
      i3.dispatch(i3.state.tr.setSelection(o2)), i3.dragging = { slice: o2.content(), move: true };
    }, [r2, n2]), C2 = (0, g.useCallback)(() => {
      let e3 = n2();
      if ("number" != typeof e3) return;
      let { tr: t3 } = r2.state, a2 = t3.doc.nodeAt(e3);
      a2 && (t3.delete(e3, e3 + a2.nodeSize), r2.view.dispatch(t3));
    }, [r2, n2]), k2 = j[y2.type];
    return (0, o.jsx)(h.f, { label: y2.display, placement: "top", isDisabled: x2, children: (0, o.jsxs)(s.f, { ref: S2, bg: x2 ? k2.stripeBg : k2.bg, _dark: { bg: "whiteAlpha.100", borderColor: x2 ? "whiteAlpha.400" : "whiteAlpha.200" }, _hover: { bg: k2.stripeBg, borderColor: k2.headerBg, _dark: { bg: "whiteAlpha.200", borderColor: "whiteAlpha.300" } }, border: "1px solid", borderColor: x2 ? k2.headerBg : k2.bodyBorder, borderRadius: "md", minW: 0, maxW: "200px", pos: "relative", draggable: true, onDragStart: w2, transition: "background-color 0.15s, border-color 0.15s", _focusVisible: { outline: "none" }, sx: { WebkitUserDrag: "element", "& > .att-x": { opacity: 0 }, "&:hover > .att-x": { opacity: 1 } }, children: [(0, o.jsx)(d.f, { className: "att-x", "aria-label": m.X._({ id: "uowbPn" }), icon: (0, o.jsx)(f.f, { icon: p.gP }), size: "xs", pos: "absolute", top: "-6px", insetEnd: "-6px", zIndex: 1, transition: "opacity 0.15s", onMouseDown: (e3) => {
      e3.stopPropagation(), C2();
    } }), (0, o.jsxs)(l.f, { align: "center", gap: 2, px: 2, py: 2, h: "56px", cursor: "pointer", onClick: v2, children: [(0, o.jsx)(l.f, { align: "center", justify: "center", w: W, h: W, flexShrink: 0, borderRadius: "base", bg: k2.headerBg, _dark: { bg: "whiteAlpha.200" }, color: k2.icon, fontSize: "md", children: (0, o.jsx)(f.f, { icon: O[y2.type] }) }), (0, o.jsxs)(l.f, { direction: "column", gap: "2px", minW: 0, flex: 1, children: [(0, o.jsx)(c.f, { fontSize: "2xs", fontWeight: "medium", color: k2.typeText, lineHeight: "short", children: I[y2.type]() }), (0, o.jsx)(c.f, { fontSize: "xs", fontWeight: "medium", isTruncated: true, color: k2.bodyText, _dark: { color: "gray.200" }, lineHeight: "short", children: y2.display })] })] })] }) });
  });
  B.displayName = "Gen3AttachmentView", e.s(["f", 0, B], 263606);
  var H = e.i(745725);
  e.i(566358);
  var D = e.i(907648);
  let R = (0, H.O)("0123456789abcdefghijklmnopqrstuvwxyz", 15), P = new a.p("Gen3CardId"), X = D.M.extend({ name: "Gen3CardId" }).configure({ attributeName: "id", types: ["card"], initialValue: () => R(), pluginKey: P });
  e.s(["D", 0, X, "d", 0, R], 493423);
  let F = t.Node.create({ name: "attachment", atom: true, draggable: true, addAttributes: () => ({ id: { default: null, parseHTML: (e2) => e2.getAttribute("id") || R(), renderHTML: (e2) => e2.id ? { id: e2.id } : {} }, type: { default: "instruction", parseHTML: (e2) => e2.getAttribute("type"), renderHTML: (e2) => e2.type ? { type: e2.type } : {} }, display: { default: "", parseHTML: (e2) => e2.getAttribute("display") || "", renderHTML: (e2) => e2.display ? { display: e2.display } : {} }, data: { default: {}, parseHTML: (e2) => ((e3) => {
    try {
      return JSON.parse(e3);
    } catch {
      return {};
    }
  })(e2.textContent || "{}"), renderHTML: () => ({}) } }), parseHTML: () => [{ tag: "attachment", getAttrs: (e2) => {
    let t2 = e2.getAttribute("type");
    return !!t2 && !!i.includes(t2) && null;
  } }, { tag: "attachment", ignore: true }], renderHTML({ node: e2 }) {
    let { data: t2, ...r2 } = e2.attrs;
    return ["attachment", r2, JSON.stringify(t2)];
  }, addNodeView: () => (0, n.f)(B), addProseMirrorPlugins: () => [new a.x({ props: { transformPasted: (e2) => {
    let t2 = (e3) => {
      let a2 = [];
      return e3.forEach((e4) => {
        "attachment" === e4.type.name ? a2.push(e4.type.create({ ...e4.attrs, id: R() }, e4.content, e4.marks)) : a2.push(e4.copy(t2(e4.content)));
      }), r.y.from(a2);
    };
    return new r.k(t2(e2.content), e2.openStart, e2.openEnd);
  } } })] });
  e.s(["f", 0, F], 78105);
  let G = t.Node.create({ name: "attachmentList", group: "", content: "attachment*", isolating: true, selectable: false, draggable: false, parseHTML: () => [{ tag: "attachment-list" }], renderHTML: () => ["attachment-list", 0], addProseMirrorPlugins: () => [new a.x({ appendTransaction: (e2, t2, r2) => {
    if (!e2.some((e3) => e3.docChanged)) return null;
    let { tr: a2 } = r2, n2 = [];
    if (r2.doc.descendants((e3, t3) => {
      "attachmentList" === e3.type.name && 0 === e3.childCount && n2.push({ from: t3, to: t3 + e3.nodeSize });
    }), 0 === n2.length) return null;
    for (let e3 = n2.length - 1; e3 >= 0; e3--) a2.delete(a2.mapping.map(n2[e3].from), a2.mapping.map(n2[e3].to));
    return a2;
  } })] });
  e.s(["f", 0, G], 457752);
  var V = e.i(577281), U = e.i(959022);
  let q = (e2) => (0, o.jsx)(U.f, { as: "li", children: (0, o.jsx)(y.f, {}) });
  e.s(["f", 0, q], 716544);
  let J = t.Node.create({ name: "bullet", content: "inline*", group: "block", defining: true, selectable: false, addNodeView: () => (0, n.f)(q, { as: "ul", update: V.b, updateWrapperEl: (e2, t2) => {
    e2.setAttribute("indent", String(t2.node.attrs.indent));
  } }), addAttributes: () => ({ indent: { default: 0 } }), parseHTML: () => [{ tag: 'li[variant="bullet"]', getAttrs: (e2) => ({ indent: parseInt(e2.getAttribute("indent") || "0", 10) }) }, { tag: "li", getAttrs: (e2) => {
    let t2 = e2.parentElement;
    return t2?.tagName.toLowerCase() === "ul" && {};
  } }], renderHTML({ HTMLAttributes: e2 }) {
    let { indent: r2, ...a2 } = e2;
    return ["li", (0, t.mergeAttributes)(a2, { variant: "bullet", indent: r2 > 0 ? r2 : void 0 }), 0];
  } });
  e.s(["f", 0, J], 55204);
}, 706198, (e) => {
  "use strict";
  let t = (0, e.i(191788).createContext)(null);
  e.s(["f", 0, t]);
}, 396460, (e) => {
  "use strict";
  var t = e.i(408122);
  let r = { deckStyle: "classic", imageSourceMode: "default", imageModel: "flux-1-quick", imageProvider: "aiGenerated", imageLicense: "All", themeId: "pearl", locale: "en", styleTemplate: "deck_default", textMode: "generate", artStylePrompt: "", styleReferenceKey: "narrative_illustration", styleReferenceImages: [], accentColors: [], fontFamily: "" }, a = [{ deckStyle: "minimal", label: () => t.X._({ id: "8GG-Pa" }), description: () => t.X._({ id: "WYV7OE" }) }, { deckStyle: "visual", label: () => t.X._({ id: "Mb_20S" }), description: () => t.X._({ id: "JWVsYt" }) }, { deckStyle: "classic", label: () => t.X._({ id: "1gUYFw" }), description: () => t.X._({ id: "qnwqf1" }) }, { deckStyle: "consultant", label: () => t.X._({ id: "m5xed-" }), description: () => t.X._({ id: "xtM2l5" }) }];
  e.s(["z", 0, "__custom__", "e", 0, { minimal: "MINIMAL DECK STYLE: Target 30-40 words per card. Most cards get a title and one short bullet point. Favor punchy phrases over full sentences. A few cards can be title-only for impact. HARD LIMIT: No card may exceed 40 words of outline content.", visual: "VISUAL DECK STYLE: Each card gets a title and an image \u2014 no bullet points or body text in the outline. The images carry the story. Include an image idea note per card describing what visual to show.", classic: "CLASSIC DECK STYLE: Target 60-80 words of content per card. Vary bullet counts \u2014 ~10% title-only, ~15% single-bullet, ~50% two-bullet, ~25% dense 3-4+ bullets. HARD LIMIT: No content card may exceed 90 words. When a card exceeds 5 bullet points, condense to the 3 strongest. Use <p> sparingly (1-2 cards total).", consultant: "CONSULTANT DECK STYLE: Target 200-300 words per card. Dense and information-rich. Most cards get 3-4+ bullets with specific data, metrics, and structured arguments. HARD LIMIT: No card may exceed 320 words. Suggest charts and diagrams where data supports them. Demonstrate breadth of knowledge." }, "f", 0, a, "u", 0, {}, "P", 0, "choose_for_me", "E", 0, "last_used", "Y", 0, r, "_", 0, function(e2) {
    return "aiGenerated" === e2 || "aiAnimation" === e2;
  }, "g", 0, function(e2) {
    return { ...r, ...e2 };
  }]);
}, 549950, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(979928), a = e.i(396460), n = e.i(495676);
  let i = () => () => {
  }, o = () => {
    let e2 = (0, t.useContext)(n.V), o2 = () => e2 ? (0, a.g)(e2.store.getState().settings).styleTemplate : void 0, s = (0, t.useSyncExternalStore)(e2 ? e2.store.subscribe : i, o2, o2);
    return s ? r.$[s]?.formatType : void 0;
  };
  e.s(["s", 0, (e2) => {
    let t2 = (0, a.g)(e2).styleTemplate;
    return (0, r.h)(t2 ? r.$[t2]?.formatType : void 0);
  }, "t", 0, () => (0, r.h)(o()), "L", 0, o]);
}, 582690, 864652, 771401, 696305, 597514, 932049, 883838, 113957, 411045, (e) => {
  "use strict";
  var t = e.i(755453), r = e.i(477341), a = e.i(308822), n = e.i(8518), i = e.i(154258);
  e.i(768169);
  var o = e.i(388773), s = e.i(399685), l = e.i(676095), d = e.i(952660), c = e.i(936265), u = e.i(383865), p = e.i(520100), f = e.i(70146), h = e.i(13948), m = e.i(241507), g = e.i(639014), b = e.i(807727), x = e.i(391736);
  e.i(988162);
  var y = e.i(391303), v = e.i(196444), S = e.i(357128), j = e.i(78105), w = e.i(457752), C = e.i(55204), k = e.i(54182), A = e.i(175863), T = e.i(332600);
  e.i(838054);
  var M = e.i(408767), L = e.i(353865), E = e.i(493423), N = e.i(391398), z = e.i(428683), _ = e.i(969641), O = e.i(402818), I = e.i(613616), W = e.i(555145), B = e.i(344233), H = e.i(306841), D = e.i(891494), R = e.i(882255), P = e.i(50034), X = e.i(935020), F = e.i(887527), G = e.i(892194), V = e.i(406112), U = e.i(654656), q = e.i(524473), J = e.i(575084), $ = e.i(541075);
  e.i(828525);
  var Y = e.i(896620);
  e.i(197071);
  var K = e.i(836675), Q = e.i(358280), Z = e.i(408122), ee = e.i(191788), et = e.i(619668), er = e.i(166179), ea = e.i(549950), en = e.i(684252), ei = e.i(418755), eo = e.i(959022), es = e.i(432247), el = e.i(899611), ed = e.i(261442), ec = e.i(706198);
  let eu = (e2) => {
    let { editor: t2, getPos: r2, node: a2, generator: n2 } = e2, i2 = (0, ee.useRef)(null), o2 = (0, ee.useRef)(null), s2 = "chapter-title" === a2.attrs.role, l2 = (0, ei.g)(en.S).cardViewMode, d2 = (0, ei.g)(en.K), c2 = d2?.cardId === a2.attrs.id, u2 = (0, ea.t)(), { cardNumber: p2, chapterNumber: f2, totalCards: h2 } = em(t2, r2, s2), [m2, g2] = (0, ee.useState)(false);
    (0, ee.useEffect)(() => {
      g2(false);
    }, [t2.state.doc]);
    let b2 = (0, G.W)("white", "elevation.2"), x2 = (0, G.W)("blackAlpha.100", "whiteAlpha.100"), y2 = (0, G.W)("gray.600", "gray.400"), v2 = (0, G.W)("gray.400", "gray.500"), S2 = (0, G.W)("orange.200", "orange.700"), j2 = (0, G.W)("orange.600", "orange.300"), { maxCards: w2, getUpgradeForCardCount: C2 } = (0, er.v)({ generator: n2 }), k2 = p2 > w2, A2 = p2 === w2 + 1, T2 = !!C2(p2), M2 = (0, ee.useContext)(ec.f), E2 = (0, et.s)(p2, h2, w2, k2), _2 = (0, ee.useCallback)((e3) => {
      let a3 = r2();
      "number" == typeof a3 && ((0, el.f)(t2, e3.nativeEvent, a3, o2.current ?? void 0), e3.stopPropagation(), g2(true));
    }, [t2, r2]), B2 = (0, ee.useCallback)(() => {
      g2(false);
    }, []), H2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      "number" == typeof e3 && t2.chain().addCardAfter(e3).focus().run();
    }, [t2, r2]), D2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      "number" == typeof e3 && t2.chain().mergeCardWithCardAbove(e3).focus().run();
    }, [t2, r2]), R2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      "number" == typeof e3 && t2.chain().mergeCardWithCardBelow(e3).focus().run();
    }, [t2, r2]), P2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      if ("number" != typeof e3) return true;
      let n3 = t2.state.doc, i3 = false;
      return n3.nodesBetween(e3 + a2.nodeSize, n3.content.size, (e4) => !(i3 || (0, L.U)(e4)) || (i3 = true, false)), !i3;
    }, [t2, r2, a2]), X2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      "number" == typeof e3 && t2.commands.selectNodeAtPos(e3);
    }, [t2, r2]), V2 = (0, ee.useCallback)(() => {
      let e3 = r2();
      if ("number" != typeof e3) return;
      let a3 = t2.state.doc.nodeAt(e3);
      a3 && (0, L.U)(a3) && t2.chain().deleteRange({ from: e3, to: e3 + a3.nodeSize }).focus().run();
    }, [t2, r2]);
    return "chapter" !== l2 || s2 ? (0, N.jsxs)(eo.f, { as: z.f, ref: i2, onDragOver: ed.L, className: "gen3-card", role: "group", style: { position: "relative" }, children: [A2 && M2 && T2 && (0, N.jsx)(z.f, { "data-max-cards-divider": true, mb: 3, contentEditable: false, userSelect: "none", children: (0, N.jsx)(M2, { cardTerm: u2, maxCards: w2, totalCards: h2 }) }), A2 && !(M2 && T2) && (0, N.jsxs)(W.f, { "data-max-cards-divider": true, spacing: 3, py: 2, mb: 1.5, contentEditable: false, userSelect: "none", children: [(0, N.jsx)(O.f, { borderColor: S2 }), (0, N.jsxs)(W.f, { spacing: 1.5, flexShrink: 0, color: j2, fontSize: "xs", fontWeight: "medium", children: [(0, N.jsx)($.f, { icon: q.yG, size: "sm" }), (0, N.jsx)(F.f, { whiteSpace: "nowrap", children: "slide" === u2 ? (0, N.jsx)(Q.O, { id: "8nvQHF" }) : (0, N.jsx)(Q.O, { id: "U2OtAU" }) })] }), (0, N.jsx)(O.f, { borderColor: S2 })] }), (0, N.jsxs)(z.f, { ref: o2, border: "1px solid", borderColor: c2 ? "var(--chakra-ring-color)" : x2, shadow: m2 || k2 ? "none" : "sm", _hover: m2 || k2 ? void 0 : { shadow: "md" }, transition: "box-shadow 0.2s, opacity 0.2s", bg: b2, borderRadius: "lg", "data-selection-ring": true, pos: "relative", opacity: m2 ? 0.4 : k2 ? 0.5 : 1, children: [(0, N.jsx)(ef, { cardTerm: u2, onDragStart: _2, onDragEnd: B2, selectCard: X2, addCardAfter: H2, mergeWithCardAbove: 0 === r2() ? void 0 : D2, deleteCard: V2 }), (0, N.jsxs)(W.f, { spacing: 0, align: "stretch", children: [(0, N.jsx)(Y.f, { placement: "top", label: k2 ? (0, N.jsxs)(N.Fragment, { children: [(0, N.jsxs)(F.f, { children: ["slide" === u2 ? (0, N.jsx)(Q.O, { id: "a-QvfZ" }) : (0, N.jsx)(Q.O, { id: "h0LpSC" }), " "] }), (0, N.jsx)(F.f, { color: v2, children: T2 ? "slide" === u2 ? (0, N.jsx)(Q.O, { id: "haITpe" }) : (0, N.jsx)(Q.O, { id: "kGXSkw" }) : (0, N.jsx)(Q.O, { id: "yLG7qf" }) })] }) : void 0, children: (0, N.jsx)(I.f, { align: "center", justify: "center", px: 4, minW: 12, cursor: k2 ? "help" : "grab", draggable: true, onDragStart: _2, onDragEnd: B2, contentEditable: false, fontSize: p2 >= 100 ? "xs" : "sm", fontFamily: "mono", fontWeight: "600", borderStartRadius: "7px", userSelect: "none", _active: { cursor: "grabbing" }, bg: E2.bg, color: E2.text, children: p2 }) }), s2 ? (0, N.jsxs)(z.f, { p: { base: "0.75em", md: "1em" }, flex: 1, pos: "relative", display: "flex", flexDirection: "column", justifyContent: "center", children: [(0, N.jsx)(F.f, { fontSize: "xs", fontWeight: "semibold", color: "gray.500", whiteSpace: "nowrap", contentEditable: false, userSelect: "none", children: (0, N.jsx)(Q.O, { id: "kQtd3o", values: { chapterNumber: f2 } }) }), (0, N.jsx)(z.f, { fontWeight: "semibold", color: "gray.900", _dark: { color: "gray.100" }, children: (0, N.jsx)(es.f, {}) })] }) : (0, N.jsx)(z.f, { flex: 1, minW: 0, children: (0, N.jsx)(z.f, { p: { base: "0.75em", md: "1em" }, fontSize: "sm", color: k2 ? y2 : "gray.700", _dark: { color: k2 ? y2 : "gray.200" }, pos: "relative", sx: { ..."card" === l2 && { "& [data-node-view-content-inner] > *:not(:first-child)": { display: "none" } }, "& img": { borderRadius: "md" }, "& .block-image": { display: "inline-block", verticalAlign: "top", marginBlock: 1, marginInlineEnd: 1 } }, children: (0, N.jsx)(es.f, {}) }) })] })] }), (0, N.jsx)(ep, { cardTerm: u2, onAddCard: H2, onMergeCards: R2, showMerge: !P2() })] }) : (0, N.jsx)(eo.f, { as: z.f, ref: i2, onDragOver: ed.L, className: "gen3-card gen3-card-hidden", display: "none", children: (0, N.jsx)(es.f, {}) });
  };
  eu.displayName = "Gen3CardView";
  let ep = (0, ee.memo)(({ cardTerm: e2, onAddCard: t2, onMergeCards: r2, showMerge: a2 = true }) => (0, N.jsxs)(I.f, { position: "absolute", top: "100%", mt: "0.375rem", transform: "translateY(-50%)", insetStart: 0, insetEnd: 0, h: 1, align: "center", justify: "center", contentEditable: false, zIndex: 1, opacity: 0, _hover: { opacity: 1 }, _focusWithin: { opacity: 1 }, transition: "opacity 0.15s", children: [(0, N.jsx)(z.f, { position: "absolute", top: -4, bottom: -4, insetStart: 0, insetEnd: 0 }), (0, N.jsx)(z.f, { position: "absolute", h: "2px", insetStart: 0, insetEnd: 0, bg: "trueblue.200", borderRadius: "full" }), (0, N.jsxs)(W.f, { spacing: 1, position: "relative", zIndex: 1, children: [(0, N.jsx)(Y.f, { label: "slide" === e2 ? (0, N.jsx)(Q.O, { id: "lNISTF" }) : (0, N.jsx)(Q.O, { id: "RxFV0G" }), shortcut: "---", placement: "top", children: (0, N.jsx)(B.f, { "aria-label": "slide" === e2 ? Z.X._({ id: "lNISTF" }) : Z.X._({ id: "RxFV0G" }), icon: (0, N.jsx)($.f, { icon: J.$E }), size: "xs", isRound: true, variant: "solid", colorScheme: "trueblue", onClick: t2, tabIndex: -1 }) }), a2 && (0, N.jsx)(_.f, { size: "xs", variant: "solid", colorScheme: "gray", borderRadius: "full", onClick: r2, tabIndex: -1, fontWeight: "medium", children: (0, N.jsx)(Q.O, { id: "UODtG8" }) })] })] }));
  ep.displayName = "CardDivider";
  let ef = (0, ee.memo)(({ cardTerm: e2, onDragStart: t2, onDragEnd: r2, selectCard: a2, addCardAfter: n2, mergeWithCardAbove: i2, deleteCard: o2 }) => {
    let { isOpen: s2, onOpen: l2, onClose: d2 } = (0, V.f)(), c2 = (0, G.W)("gray.400", "gray.500"), u2 = (0, G.W)("white", "elevation.3"), p2 = (0, G.W)("gray.100", "elevation.4"), f2 = (0, G.W)("gray.600", "gray.50"), h2 = (0, G.W)("gray.200", "whiteAlpha.200"), m2 = (0, ee.useCallback)(() => {
      window.matchMedia("(hover: none)").matches || a2(), l2();
    }, [a2, l2]);
    return (0, N.jsxs)(H.f, { returnFocusOnClose: false, isOpen: s2, onClose: d2, placement: "top", closeOnBlur: true, isLazy: true, autoFocus: false, children: [(0, N.jsx)(P.f, { children: (0, N.jsx)(z.f, { className: "gen3-card-handle", position: "absolute", top: 1, insetInlineStart: -2, zIndex: 2, opacity: +!!s2, _groupHover: { opacity: 1 }, transition: "opacity 0.15s", contentEditable: false, children: (0, N.jsx)(Y.f, { label: s2 ? void 0 : (0, N.jsxs)(U.f, { spacing: 0, children: [(0, N.jsx)(F.f, { color: c2, children: (0, N.jsx)(Q.O, { id: "63lY3K", components: { 0: (0, N.jsx)(F.f, { color: "white", as: "span" }) } }) }), (0, N.jsx)(F.f, { color: c2, children: (0, N.jsx)(Q.O, { id: "COhrZ5", components: { 0: (0, N.jsx)(F.f, { color: "white", as: "span" }) } }) })] }), placement: "top", children: (0, N.jsx)(I.f, { align: "center", justify: "center", w: "20px", h: "22px", cursor: "pointer", draggable: true, onDragStart: t2, onDragEnd: r2, onClick: m2, userSelect: "none", fontSize: "md", fontWeight: "900", lineHeight: "1", color: f2, bg: u2, border: "1px solid", borderColor: h2, borderRadius: "md", boxShadow: "sm", _hover: { bg: p2 }, _active: { cursor: "grabbing" }, children: "\u22EE" }) }) }) }), (0, N.jsx)(X.f, { children: (0, N.jsx)(R.f, { p: "0", w: "fit-content", boxShadow: "lg", children: (0, N.jsx)(D.f, { p: "1", children: (0, N.jsxs)(W.f, { spacing: 1, children: [(0, N.jsx)(eh, { testId: "add-card", label: "slide" === e2 ? Z.X._({ id: "_M2Rzg" }) : Z.X._({ id: "jwaRJc" }), icon: J.$E, onClick: n2, onClose: d2 }), i2 && (0, N.jsx)(eh, { testId: "merge-card", label: "slide" === e2 ? Z.X._({ id: "vgiU1x" }) : Z.X._({ id: "bQtW9K" }), icon: q.F_, onClick: i2, onClose: d2 }), (0, N.jsx)(O.f, { orientation: "vertical", h: "6" }), (0, N.jsx)(eh, { testId: "delete-card", label: "slide" === e2 ? Z.X._({ id: "RwVw1e" }) : Z.X._({ id: "6LG0Il" }), icon: q.ff, colorScheme: "red", onClick: o2, onClose: d2 })] }) }) }) })] });
  });
  ef.displayName = "CardDragHandle";
  let eh = (0, ee.memo)(({ testId: e2, label: t2, icon: r2, colorScheme: a2, onClick: n2, onClose: i2 }) => (0, N.jsx)(Y.f, { label: t2, placement: "top", children: (0, N.jsx)(B.f, { "data-testid": e2, "aria-label": t2, variant: "ghost", size: "sm", borderRadius: "md", colorScheme: a2, icon: (0, N.jsx)($.f, { icon: r2, fixedWidth: true }), onClick: () => {
    n2(), i2();
  } }) }));
  eh.displayName = "CardActionButton";
  let em = (e2, t2, r2) => {
    let a2 = (0, ee.useMemo)(() => {
      let r3 = t2();
      if (null == r3) return 0;
      let a3 = 0;
      return e2.state.doc.forEach((e3, t3) => {
        "card" === e3.type.name && t3 <= r3 && a3++;
      }), a3;
    }, [e2.state.doc, t2]);
    return { cardNumber: a2, chapterNumber: (0, ee.useMemo)(() => {
      if (!r2) return 0;
      let a3 = t2();
      if ("number" != typeof a3) return 1;
      let n2 = 0;
      return e2.state.doc.nodesBetween(0, a3, (e3) => {
        "card" === e3.type.name && "chapter-title" === e3.attrs.role && n2++;
      }), n2 + 1;
    }, [e2.state.doc, t2, r2]), totalCards: (0, K.f)(({ doc: e3 }) => {
      let t3 = 0;
      return e3.forEach((e4) => {
        "card" === e4.type.name && t3++;
      }), t3;
    }) };
  };
  e.s(["f", 0, eu], 864652);
  let eg = (e2, t2) => {
    let r2 = e2.nodeAt(t2);
    if (!r2) return null;
    let a2 = null;
    return r2.forEach((e3, r3) => {
      "attachmentList" !== e3.type.name || a2 || (a2 = { pos: t2 + 1 + r3, node: e3 });
    }), a2;
  }, eb = (e2, t2, r2, n2) => {
    let i2 = e2.steps.length, o2 = ((e3, t3, r3) => {
      let a2 = [], n3 = eg(e3.doc, r3);
      n3 && (n3.node.forEach((e4) => a2.push(e4)), e3.delete(n3.pos, n3.pos + n3.node.nodeSize));
      let i3 = eg(e3.doc, t3);
      if (i3) {
        let t4 = [];
        i3.node.forEach((e4) => t4.push(e4)), a2.unshift(...t4), e3.delete(i3.pos, i3.pos + i3.node.nodeSize);
      }
      return a2;
    })(e2, t2, r2), s2 = e2.mapping.slice(i2), l2 = n2(s2.map(t2), s2.map(r2));
    return l2 && o2.length > 0 && ((e3, t3, r3) => {
      if (0 === r3.length) return;
      let n3 = e3.doc.nodeAt(t3);
      if (!n3) return;
      let { schema: i3 } = e3.doc.type, o3 = i3.nodes.attachmentList.create(null, a.y.from(r3));
      e3.insert(t3 + n3.nodeSize - 1, o3);
    })(e2, e2.mapping.slice(i2).map(t2), o2), l2;
  }, ex = /^(---|—-)$/, ey = t.Node.create({ name: "card", content: "block+ attachmentList?", selectable: true, draggable: true, isolating: true, addAttributes: () => ({ id: { default: null, parseHTML: (e2) => e2.getAttribute("id"), renderHTML: (e2) => e2.id ? { id: e2.id } : {} }, role: { default: null, parseHTML: (e2) => e2.getAttribute("role"), renderHTML: (e2) => e2.role ? { role: e2.role } : {} }, archetype: { default: null, parseHTML: (e2) => e2.getAttribute("archetype"), renderHTML: (e2) => e2.archetype ? { archetype: e2.archetype } : {} }, sourceCardId: { default: null, parseHTML: (e2) => e2.getAttribute("source-card-id"), renderHTML: (e2) => e2.sourceCardId ? { "source-card-id": e2.sourceCardId } : {} }, imageCard: { default: null, parseHTML: (e2) => "true" === e2.getAttribute("image-card") || null, renderHTML: (e2) => true !== e2.imageCard ? {} : { "image-card": "true" } } }), parseHTML: () => [{ tag: "card" }], renderHTML: ({ HTMLAttributes: e2 }) => ["card", (0, t.mergeAttributes)(e2), 0], addNodeView: () => (0, M.f)(eu), addInputRules: () => [new t.InputRule({ find: ex, handler: ({ state: e2, range: r2 }) => {
    let { tr: a2 } = e2;
    a2.deleteRange(r2.from, r2.to);
    let n2 = (0, t.findParentNode)(L.U)(a2.selection);
    if (!n2) return;
    let { $from: i2 } = a2.selection, { node: o2, depth: s2 } = n2, l2 = i2.depth - s2 + 1;
    a2.split(i2.pos, l2, [{ type: o2.type, attrs: o2.attrs }]);
  } })], addKeyboardShortcuts() {
    return { Backspace: () => this.editor.commands.mergeCardsOnDelete(false), Delete: () => this.editor.commands.mergeCardsOnDelete(true) };
  }, addCommands: () => ({ mergeCardsOnDelete: (e2) => ({ tr: r2, state: a2, dispatch: n2 }) => {
    if (!n2) return true;
    let { selection: i2 } = a2, o2 = (0, t.findParentNode)(L.U)(i2);
    if (!o2 || !i2.empty) return false;
    try {
      if (!((e3, r3, a3) => {
        if (!r3) return (0, T.V)(e3, r3);
        if (!e3.empty) return false;
        let n4 = e3 instanceof k.O;
        if (!(0, t.isTextSelection)(e3) && !n4) return false;
        let { from: i3, $from: o3 } = e3, s3 = a3.pos + 1;
        if (a3.node.forEach((e4, t2) => {
          "attachmentList" !== e4.type.name && (s3 = a3.pos + 1 + t2 + e4.nodeSize);
        }), n4) return i3 >= s3;
        if (o3.parentOffset !== o3.parent.content.size) return false;
        let l2 = ["paragraph", "heading", "title"];
        for (let e4 = o3.depth; e4 > 0; e4--) {
          let t2 = o3.node(e4);
          if ((0, L.U)(t2)) break;
          if (!l2.includes(t2.type.name)) return false;
        }
        return i3 === s3 - 1;
      })(i2, e2, o2)) return false;
      if (e2) {
        let e3 = o2.pos + o2.node.nodeSize;
        return eb(r2, o2.pos, e3, (e4) => (0, T.R)(e4, r2, a2));
      }
      let n3 = r2.doc.resolve(o2.pos);
      if (!n3.nodeBefore) return false;
      let s2 = o2.pos - n3.nodeBefore.nodeSize;
      return eb(r2, s2, o2.pos, (e3, t2) => (0, T.T)(t2, r2));
    } catch (e3) {
      return console.debug("[Gen3Card] mergeCardsOnDelete failed", e3), false;
    }
  }, splitCard: () => ({ tr: e2, dispatch: r2 }) => {
    if (!r2) return true;
    let a2 = (0, t.findParentNode)(L.U)(e2.selection);
    if (!a2) return false;
    let { $from: n2 } = e2.selection, { node: i2, depth: o2 } = a2, s2 = n2.depth - o2 + 1;
    return e2.split(n2.pos, s2, [{ type: i2.type, attrs: i2.attrs }]), true;
  }, addCardAfter: (e2) => ({ tr: t2, dispatch: r2, state: a2 }) => {
    if (!r2) return true;
    let n2 = a2.doc.nodeAt(e2);
    if (!n2 || "card" !== n2.type.name) return false;
    let i2 = e2 + n2.nodeSize, o2 = a2.schema.nodes.card.create(null, [a2.schema.nodes.paragraph.create()]);
    return t2.insert(i2, o2), t2.setSelection(A.e.near(t2.doc.resolve(i2 + 2))), true;
  }, mergeCardWithCardAbove: (e2) => ({ tr: t2, dispatch: r2 }) => {
    if (!r2) return true;
    let a2 = t2.doc.resolve(e2);
    return !!a2.nodeBefore && eb(t2, e2 - a2.nodeBefore.nodeSize, e2, (e3, r3) => (0, T.T)(r3, t2));
  }, mergeCardWithCardBelow: (e2) => ({ tr: t2, state: r2, dispatch: a2 }) => {
    if (!a2) return true;
    let n2 = r2.doc.nodeAt(e2);
    if (!n2 || "card" !== n2.type.name) return false;
    let i2 = e2 + n2.nodeSize, o2 = r2.doc.nodeAt(i2);
    return !!o2 && "card" === o2.type.name && eb(t2, e2, i2, (e3, r3) => (0, T.T)(r3, t2));
  }, toggleCardChapter: (e2) => ({ tr: t2, state: r2, dispatch: a2 }) => {
    if (!a2) return true;
    let n2 = r2.doc.nodeAt(e2);
    if (!n2 || "card" !== n2.type.name) return false;
    let i2 = "chapter-title" === n2.attrs.role;
    return t2.setNodeMarkup(e2, void 0, { ...n2.attrs, role: i2 ? null : "chapter-title" }), true;
  } }), addProseMirrorPlugins: () => [new A.x({ props: { handlePaste: (e2, r2, n2) => {
    let i2 = [], o2 = [], s2 = (e3) => e3.type.create({ ...e3.attrs, id: (0, E.d)() }, e3.content, e3.marks);
    if (n2.content.forEach((e3) => {
      "attachmentList" === e3.type.name ? e3.forEach((e4) => i2.push(s2(e4))) : "attachment" === e3.type.name ? i2.push(s2(e3)) : o2.push(e3);
    }), 0 === i2.length) return false;
    let { state: l2 } = e2, d2 = (0, t.findParentNode)(L.U)(l2.selection);
    if (!d2) return false;
    let { tr: c2 } = l2;
    if (o2.length > 0) {
      let e3 = new a.k(a.y.from(o2), n2.openStart, n2.openEnd);
      c2.replaceSelection(e3);
    }
    let u2 = c2.mapping.map(d2.pos), p2 = c2.doc.nodeAt(u2);
    if (!p2) return false;
    let f2 = eg(c2.doc, u2), { schema: h2 } = c2.doc.type;
    if (f2) {
      let e3 = f2.pos + f2.node.nodeSize - 1;
      for (let t2 of i2) c2.insert(e3, t2), e3 += t2.nodeSize;
    } else {
      let e3 = h2.nodes.attachmentList.create(null, a.y.from(i2));
      c2.insert(u2 + p2.nodeSize - 1, e3);
    }
    return e2.dispatch(c2), true;
  }, handleDrop: (e2, t2, r2, n2) => {
    if (!r2) return false;
    let i2 = [], o2 = [];
    if (r2.content.forEach((e3) => {
      "attachmentList" === e3.type.name ? e3.forEach((e4) => i2.push(e4)) : "attachment" === e3.type.name ? i2.push(e3) : o2.push(e3);
    }), 0 === i2.length || o2.length > 0) return false;
    let s2 = e2.posAtCoords({ left: t2.clientX, top: t2.clientY });
    if (!s2) return false;
    let l2 = e2.state.doc.resolve(s2.pos), d2 = null;
    for (let e3 = l2.depth; e3 > 0; e3--) if ("card" === l2.node(e3).type.name) {
      d2 = l2.before(e3);
      break;
    }
    if (null === d2) return false;
    let { tr: c2 } = e2.state;
    n2 && c2.deleteSelection();
    let u2 = c2.mapping.map(d2), p2 = c2.doc.nodeAt(u2);
    if (!p2) return false;
    let f2 = n2 ? i2 : i2.map((e3) => e3.type.create({ ...e3.attrs, id: (0, E.d)() }, e3.content, e3.marks)), h2 = eg(c2.doc, u2), { schema: m2 } = c2.doc.type;
    if (h2) {
      let e3 = h2.pos + h2.node.nodeSize - 1;
      for (let t3 of f2) c2.insert(e3, t3), e3 += t3.nodeSize;
    } else {
      let e3 = m2.nodes.attachmentList.create(null, a.y.from(f2));
      c2.insert(u2 + p2.nodeSize - 1, e3);
    }
    return e2.dispatch(c2), true;
  } } })] });
  e.s(["f", 0, ey], 771401);
  var ev = e.i(577281), eS = e.i(154374);
  let ej = ({ node: e2 }) => {
    let { sourceId: t2 } = e2.attrs;
    return (0, N.jsx)(eo.f, { as: "span", style: { display: "inline" }, children: (0, N.jsx)(eS.n, { sourceId: t2, verticalAlign: "middle", ms: "0.35em", my: "0.1em" }) });
  };
  e.s(["f", 0, ej], 696305);
  let ew = t.Node.create({ name: "gen3Citation", group: "inline", inline: true, atom: true, selectable: false, addAttributes: () => ({ sourceId: { default: "", parseHTML: (e2) => e2.getAttribute("source-id") || "", renderHTML: (e2) => ({ "source-id": e2.sourceId }) }, passage: { default: "", parseHTML: (e2) => (e2.textContent || "").trim() } }), parseHTML: () => [{ tag: "cite[source-id]" }], renderHTML: ({ node: e2 }) => ["cite", { "source-id": e2.attrs.sourceId }, e2.attrs.passage], addNodeView: () => (0, M.f)(ej, { update: ev.b }) });
  e.s(["f", 0, ew], 597514);
  var eC = e.i(127969);
  let ek = (e2, t2) => {
    let r2 = e2.schema.nodes[t2];
    if (!r2) return false;
    let { $from: a2 } = e2.selection;
    return a2.parent.type === r2;
  }, eA = (e2, t2) => {
    let r2 = "state" in e2 ? e2.state : e2, a2 = Object.values(eC.S).filter((e3) => e3 !== t2);
    return ek(r2, t2) && !a2.some((e3) => ek(r2, e3));
  }, eT = t.Extension.create({ name: "gen3List", addCommands: () => ({ toggleListItems: ({ variant: e2 }) => ({ tr: t2, dispatch: r2, state: a2, editor: n2 }) => {
    if (!r2) return true;
    let { from: i2, to: o2 } = a2.selection, s2 = eA(n2, e2) ? a2.schema.nodes.paragraph : a2.schema.nodes[e2], l2 = [];
    return a2.doc.nodesBetween(i2, o2, (e3, t3) => {
      ("paragraph" === e3.type.name || "heading" === e3.type.name || "bullet" === e3.type.name || "numbered" === e3.type.name) && (o2 <= t3 + 1 || l2.push({ pos: t3, node: e3 }));
    }), l2.reverse().forEach(({ pos: e3, node: r3 }) => {
      let a3 = "paragraph" === s2.name ? {} : { indent: r3.attrs.indent ?? 0 };
      t2.setNodeMarkup(e3, s2, a3);
    }), l2.length > 0;
  }, indent: (e2) => ({ tr: t2, dispatch: r2, state: a2 }) => {
    if (!r2) return true;
    let n2 = false, i2 = Object.values(eC.S);
    return t2.selection.ranges.forEach((r3) => {
      let o2 = r3.$from.pos, s2 = r3.$to.pos;
      a2.doc.nodesBetween(o2, s2, (r4, a3) => {
        let { indent: o3 } = r4.attrs;
        i2.includes(r4.type.name) && o3 + e2 >= 0 && o3 + e2 <= 8 && (t2.setNodeMarkup(a3, void 0, { ...r4.attrs, indent: o3 + e2 }), n2 = true);
      });
    }), n2;
  } }), addKeyboardShortcuts: () => ({ Enter: ({ editor: e2 }) => {
    let t2, r2;
    for (let a3 of Object.values(eC.S)) if (e2.isActive(a3)) {
      r2 = e2.getAttributes(a3), t2 = a3;
      break;
    }
    if (void 0 === t2) return false;
    let { from: a2, $from: n2, empty: i2 } = e2.state.selection;
    if (!i2) return false;
    if (0 === n2.parent.content.size) if (r2 && r2.indent > 0) return e2.commands.indent(-1);
    else return e2.commands.setNode("paragraph");
    return 0 === n2.parentOffset ? e2.chain().insertContentAt(a2 - 1, { type: t2, attrs: r2 }).selectInsertedNode().run() : n2.parentOffset === n2.parent.content.size && e2.chain().insertContentAt(a2 + 1, { type: t2, attrs: r2 }).command(({ tr: e3 }) => {
      let t3 = e3.doc.resolve(a2 + 2);
      return e3.setSelection(new A.k(t3)), true;
    }).run();
  }, Backspace: ({ editor: e2 }) => {
    let t2;
    for (let r3 of Object.values(eC.S)) if (e2.isActive(r3)) {
      t2 = r3;
      break;
    }
    if (void 0 === t2) return false;
    let { $from: r2, empty: a2 } = e2.state.selection;
    return !!a2 && 0 === r2.parentOffset && e2.commands.setNode("paragraph");
  }, Tab: ({ editor: e2 }) => e2.commands.indent(1), "Shift-Tab": ({ editor: e2 }) => e2.commands.indent(-1), "Mod-]": ({ editor: e2 }) => e2.commands.indent(1), "Mod-[": ({ editor: e2 }) => e2.commands.indent(-1) }) });
  e.s(["U", 0, eT, "x", 0, eA], 932049);
  var eM = e.i(521689), eL = e.i(615505);
  let eE = (0, eM.default)(10), eN = t.Extension.create({ name: "gen3ListPlugin", addProseMirrorPlugins: () => [new A.x({ key: new A.p("Gen3ListPlugin"), props: { decorations: ({ doc: e2 }) => {
    let t2 = [], r2 = /* @__PURE__ */ new Map(), a2 = (e3, t3 = 0) => {
      let a3 = r2.get(e3) || {};
      eE.filter((e4) => e4 >= t3).forEach((e4) => {
        a3[e4] = 1;
      }), r2.set(e3, a3);
    }, n2 = 0;
    return e2.descendants((e3, i2, o2) => {
      var s2;
      let l2, d2;
      if ((0, eC.M)(e3) && e3.firstChild) {
        let r3 = e3.firstChild.marks.find((e4) => "textColor" === e4.type.name);
        r3?.attrs.variant && t2.push(eL.G.node(i2, i2 + e3.nodeSize, { "data-text-color": r3.attrs.variant })), r3?.attrs.hex && t2.push(eL.G.node(i2, i2 + e3.nodeSize, { style: `--list-marker-text-color: ${r3.attrs.hex}` }));
      }
      if (!o2 || (l2 = n2, "numbered" === e3.type.name || (0, eC.M)(e3) && e3.attrs.indent > l2 || e3.isAtom || a2(o2), "numbered" !== e3.type.name)) return;
      r2.get(o2) || a2(o2);
      let c2 = e3.attrs.indent;
      n2 = c2;
      let u2 = r2.get(o2)?.[c2] || 1;
      s2 = u2 + 1, (d2 = r2.get(o2)) && (d2[c2] = s2), a2(o2, c2 + 1), t2.push(eL.G.node(i2, i2 + e3.nodeSize, {}, { listNumber: u2 }));
    }), 0 === t2.length ? eL.q.empty : eL.q.create(e2, t2);
  } } })] }), ez = (e2) => {
    let { decorations: t2 } = e2, r2 = t2.find((e3) => e3.spec.listNumber)?.spec.listNumber;
    return (0, N.jsx)(eo.f, { as: "li", "data-list-counter": r2, children: (0, N.jsx)(es.f, {}) });
  };
  e.s(["f", 0, ez], 883838);
  let e_ = t.Node.create({ name: "numbered", content: "inline*", group: "block", defining: true, selectable: false, addNodeView: () => (0, M.f)(ez, { as: "ol", update: ev.b, updateWrapperEl: (e2, t2) => {
    e2.setAttribute("indent", String(t2.node.attrs.indent));
  } }), addAttributes: () => ({ indent: { default: 0 } }), parseHTML: () => [{ tag: 'li[variant="numbered"]', getAttrs: (e2) => ({ indent: parseInt(e2.getAttribute("indent") || "0", 10) }) }, { tag: "li", getAttrs: (e2) => {
    let t2 = e2.parentElement;
    return t2?.tagName.toLowerCase() === "ol" && {};
  } }], renderHTML({ HTMLAttributes: e2 }) {
    let { indent: r2, ...a2 } = e2;
    return ["li", (0, t.mergeAttributes)(a2, { variant: "numbered", indent: r2 > 0 ? r2 : void 0 }), 0];
  } });
  e.s(["f", 0, e_], 113957);
  var eO = e.i(470645), eI = e.i(977581);
  let eW = new A.p("gen3SelectionPersist"), eB = t.Extension.create({ name: "gen3SelectionPersist", addProseMirrorPlugins() {
    let e2 = this.editor;
    return [new A.x({ key: eW, props: { decorations: ({ doc: t2, selection: r2 }) => {
      if (!e2.isEditable || (0, eI.y)(e2)) return;
      let a2 = (0, ei.R)().getState();
      if (!(0, en.K)(a2)) return;
      let { from: n2, to: i2 } = r2, o2 = [];
      if (r2 instanceof A.k && n2 !== i2 ? o2.push(eL.G.inline(n2, i2, { class: (0, eO.f)("is-selecting-text") })) : r2 instanceof A.C && o2.push(eL.G.node(n2, i2, { class: (0, eO.f)("is-selecting-node") })), 0 !== o2.length) return eL.q.create(t2, o2);
    } } })];
  } }), eH = [o.Y, h.A, b.g, c.P, u.f, g.g, s.D, ew, n.D, p.O, l.j, d.L.configure({ openOnClick: false }), eT, eN, C.f, e_, S.o, m.f, o.F, o.I.configure({ color: "var(--chakra-colors-trueblue-200)", width: 3, class: "ProseMirror-dropcursor" }), v.J, eB, f.f, y.f, x.q], eD = [...eH, j.f, w.f, ey, E.D, i.Y.extend({ content: "card+" })];
  e.s(["k", 0, eH, "_", 0, eD], 411045);
  let eR = null, eP = () => (eR || (eR = (0, t.getSchema)(eD)), eR);
  e.s(["D", 0, (e2) => {
    let t2 = eP(), r2 = t2.nodeFromJSON(e2), n2 = a.h.fromSchema(t2).serializeFragment(r2.content), i2 = document.createElement("div");
    return i2.appendChild(n2), i2.querySelectorAll("[id]").forEach((e3) => {
      e3.removeAttribute("id");
    }), Array.from(i2.children).map((e3) => e3.outerHTML);
  }, "V", 0, (e2) => {
    let t2 = eP(), r2 = t2.nodeFromJSON(e2), n2 = a.h.fromSchema(t2).serializeFragment(r2.content), i2 = document.createElement("div");
    return i2.appendChild(n2), i2.querySelectorAll("card").forEach((e3, t3) => {
      e3.setAttribute("data-card-number", String(t3 + 1));
    }), i2.innerHTML;
  }, "t", 0, (e2) => e2.toJSON(), "p", 0, (e2) => {
    let t2 = ((e3) => {
      if (!e3.includes("<chapter") && !e3.includes("<section")) return e3;
      let t3 = new DOMParser().parseFromString(`<div>${e3}</div>`, "text/html"), r2 = t3.body.firstElementChild;
      return r2.querySelectorAll("chapter, section").forEach((e4) => {
        let r3 = t3.createDocumentFragment(), a2 = e4.querySelector("title, section-title");
        if (a2) {
          let e5 = t3.createElement("card");
          e5.setAttribute("role", "chapter-title");
          let n2 = t3.createElement("h1");
          n2.innerHTML = a2.innerHTML, e5.appendChild(n2), r3.appendChild(e5), a2.remove();
        }
        e4.querySelectorAll("card").forEach((e5) => {
          r3.appendChild(e5.cloneNode(true));
        }), e4.replaceWith(r3);
      }), r2.innerHTML;
    })(e2);
    return (0, r.f)(t2, eD);
  }, "w", 0, (e2, t2) => {
    if (!e2.content) return e2;
    let r2 = [], a2 = 0;
    for (let n2 of e2.content) {
      if (a2 >= t2) break;
      r2.push(n2), "card" === n2.type && a2++;
    }
    return { ...e2, content: r2 };
  }], 582690);
}]);
