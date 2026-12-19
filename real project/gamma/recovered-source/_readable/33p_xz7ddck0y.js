;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a214c3ca-ca25-ad19-c6a4-626e694447a4");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 108579, (e) => {
  "use strict";
  var t = e.i(755453);
  let n = (e2) => (0, t.textInputRule)({ find: /(?:^|[\s{[(<'"\u2018\u201C])(")$/, replace: null != e2 ? e2 : "\u201C" }), o = (e2) => (0, t.textInputRule)({ find: /"$/, replace: null != e2 ? e2 : "\u201D" }), r = (e2) => (0, t.textInputRule)({ find: /(?:^|[\s{[(<'"\u2018\u201C])(')$/, replace: null != e2 ? e2 : "\u2018" }), s = (e2) => (0, t.textInputRule)({ find: /'$/, replace: null != e2 ? e2 : "\u2019" }), i = t.Extension.create({ name: "typography", addOptions: () => ({ closeDoubleQuote: "\u201D", closeSingleQuote: "\u2019", copyright: "\xA9", ellipsis: "\u2026", emDash: "\u2014", laquo: "\xAB", leftArrow: "\u2190", multiplication: "\xD7", notEqual: "\u2260", oneHalf: "\xBD", oneQuarter: "\xBC", openDoubleQuote: "\u201C", openSingleQuote: "\u2018", plusMinus: "\xB1", raquo: "\xBB", registeredTrademark: "\xAE", rightArrow: "\u2192", servicemark: "\u2120", superscriptThree: "\xB3", superscriptTwo: "\xB2", threeQuarters: "\xBE", trademark: "\u2122" }), addInputRules() {
    var e2, i2;
    let a, l, c, d, u, p, h, f, m, g, y, v, x, b, w, S, A, M, k = [];
    false !== this.options.emDash && k.push((a = this.options.emDash, (0, t.textInputRule)({ find: /--$/, replace: null != a ? a : "\u2014" }))), false !== this.options.ellipsis && k.push((l = this.options.ellipsis, (0, t.textInputRule)({ find: /\.\.\.$/, replace: null != l ? l : "\u2026" })));
    let C = "rtl" === this.editor.options.textDirection;
    if (null == (e2 = this.options.doubleQuotes) ? void 0 : e2.rtl) {
      let { open: e3, close: t2 } = this.options.doubleQuotes.rtl;
      k.push(n(e3)), k.push(o(t2));
    } else C ? (k.push(n("\u201D")), k.push(o("\u201C"))) : (false !== this.options.openDoubleQuote && k.push(n(this.options.openDoubleQuote)), false !== this.options.closeDoubleQuote && k.push(o(this.options.closeDoubleQuote)));
    if (null == (i2 = this.options.singleQuotes) ? void 0 : i2.rtl) {
      let { open: e3, close: t2 } = this.options.singleQuotes.rtl;
      k.push(r(e3)), k.push(s(t2));
    } else C ? (k.push(r("\u2019")), k.push(s("\u2018"))) : (false !== this.options.openSingleQuote && k.push(r(this.options.openSingleQuote)), false !== this.options.closeSingleQuote && k.push(s(this.options.closeSingleQuote)));
    return false !== this.options.leftArrow && k.push((c = this.options.leftArrow, (0, t.textInputRule)({ find: /<-$/, replace: null != c ? c : "\u2190" }))), false !== this.options.rightArrow && k.push((d = this.options.rightArrow, (0, t.textInputRule)({ find: /->$/, replace: null != d ? d : "\u2192" }))), false !== this.options.copyright && k.push((u = this.options.copyright, (0, t.textInputRule)({ find: /\(c\)$/, replace: null != u ? u : "\xA9" }))), false !== this.options.trademark && k.push((p = this.options.trademark, (0, t.textInputRule)({ find: /\(tm\)$/, replace: null != p ? p : "\u2122" }))), false !== this.options.servicemark && k.push((h = this.options.servicemark, (0, t.textInputRule)({ find: /\(sm\)$/, replace: null != h ? h : "\u2120" }))), false !== this.options.registeredTrademark && k.push((f = this.options.registeredTrademark, (0, t.textInputRule)({ find: /\(r\)$/, replace: null != f ? f : "\xAE" }))), false !== this.options.oneHalf && k.push((m = this.options.oneHalf, (0, t.textInputRule)({ find: /(?:^|\s)(1\/2)\s$/, replace: null != m ? m : "\xBD" }))), false !== this.options.plusMinus && k.push((g = this.options.plusMinus, (0, t.textInputRule)({ find: /\+\/-$/, replace: null != g ? g : "\xB1" }))), false !== this.options.notEqual && k.push((y = this.options.notEqual, (0, t.textInputRule)({ find: /!=$/, replace: null != y ? y : "\u2260" }))), false !== this.options.laquo && k.push((v = this.options.laquo, (0, t.textInputRule)({ find: /<<$/, replace: null != v ? v : "\xAB" }))), false !== this.options.raquo && k.push((x = this.options.raquo, (0, t.textInputRule)({ find: />>$/, replace: null != x ? x : "\xBB" }))), false !== this.options.multiplication && k.push((b = this.options.multiplication, (0, t.textInputRule)({ find: /\d+\s?([*x])\s?\d+$/, replace: null != b ? b : "\xD7" }))), false !== this.options.superscriptTwo && k.push((w = this.options.superscriptTwo, (0, t.textInputRule)({ find: /\^2$/, replace: null != w ? w : "\xB2" }))), false !== this.options.superscriptThree && k.push((S = this.options.superscriptThree, (0, t.textInputRule)({ find: /\^3$/, replace: null != S ? S : "\xB3" }))), false !== this.options.oneQuarter && k.push((A = this.options.oneQuarter, (0, t.textInputRule)({ find: /(?:^|\s)(1\/4)\s$/, replace: null != A ? A : "\xBC" }))), false !== this.options.threeQuarters && k.push((M = this.options.threeQuarters, (0, t.textInputRule)({ find: /(?:^|\s)(3\/4)\s$/, replace: null != M ? M : "\xBE" }))), k;
  } });
  e.s(["f", 0, i]);
}, 570824, (e, t, n) => {
  var o = Math.floor;
  t.exports = function(e2, t2) {
    var n2 = "";
    if (!e2 || t2 < 1 || t2 > 9007199254740991) return n2;
    do
      t2 % 2 && (n2 += e2), (t2 = o(t2 / 2)) && (e2 += e2);
    while (t2);
    return n2;
  };
}, 277236, (e, t, n) => {
  var o = e.r(570824), r = e.r(925055), s = e.r(596351), i = e.r(234464), a = e.r(965478), l = e.r(291475), c = Math.ceil;
  t.exports = function(e2, t2) {
    var n2 = (t2 = void 0 === t2 ? " " : r(t2)).length;
    if (n2 < 2) return n2 ? o(t2, e2) : t2;
    var d = o(t2, c(e2 / a(t2)));
    return i(t2) ? s(l(d), 0, e2).join("") : d.slice(0, e2);
  };
}, 671414, (e, t, n) => {
  var o = e.r(277236), r = e.r(965478), s = e.r(372285), i = e.r(782346);
  t.exports = function(e2, t2, n2) {
    e2 = i(e2);
    var a = (t2 = s(t2)) ? r(e2) : 0;
    return t2 && a < t2 ? o(t2 - a, n2) + e2 : e2;
  };
}, 617209, (e) => {
  "use strict";
  var t = e.i(175863), n = e.i(322830), o = e.i(625878), r = e.i(851427);
  e.s(["f", 0, (e2) => {
    if (!e2) return null;
    let s = e2.state.selection;
    if (!s) return null;
    let i = (0, n.N)({ editor: e2, selection: s }), a = (0, r.f)(e2, s.from);
    if (i?.mediaType === "image") return { type: "image", attrs: i.attrs, id: i.id, from: (0, o.x)(e2.state, s.from), to: (0, o.x)(e2.state, s.to), cardId: a };
    if (s instanceof t.k) return { type: "text", from: (0, o.x)(e2.state, s.from), to: (0, o.x)(e2.state, s.to), text: e2.state.doc.textBetween(s.from, s.to), cardId: a, length: s.to - s.from };
    let l = e2.state.doc.nodeAt(s.from);
    return s instanceof t.C && l?.type.name === "card" ? { type: "card", cardId: l.attrs.id } : null;
  }]);
}, 217473, 712731, 625722, 141984, (e) => {
  "use strict";
  let t;
  e.s(["b", () => ec, "o", () => el, "_", () => ea], 141984), e.s(["f", () => eo], 625722);
  var n = e.i(979021), o = e.i(191788), r = e.i(82050), s = e.i(418755), i = e.i(412809), a = e.i(617209);
  e.s(["f", 0, (e2) => {
    let t2 = (0, s.g)(r.$), l2 = (0, o.useRef)(t2);
    l2.current = t2, (0, o.useEffect)(() => {
      if (!e2) return;
      let t3 = () => {
        let t4 = (0, a.f)(e2);
        if (!t4 && !e2.isFocused) return;
        let n2 = (0, i.I)((0, s.R)().getState());
        n2 && n2.docId === l2.current && n2.setEditorSelection(t4);
      }, o2 = (0, n.default)(t3, 200, { leading: true, maxWait: 500 });
      return e2.on("update", o2), e2.on("selectionUpdate", o2), t3(), () => {
        o2.cancel(), e2.off("update", o2), e2.off("selectionUpdate", o2);
      };
    }, [e2]);
  }], 217473);
  var l = e.i(391398), c = e.i(865799), d = e.i(428683), u = e.i(996651), p = e.i(843946), h = e.i(555145), f = e.i(344233), m = e.i(935020), g = e.i(864860), y = e.i(7820), v = e.i(887527), x = e.i(654656), b = e.i(524473), w = e.i(575084), S = e.i(541075);
  e.i(795399);
  var A = e.i(978351), M = e.i(424567), k = e.i(175863);
  e.i(144786);
  var C = e.i(731378);
  e.i(75524);
  var E = e.i(353865), I = e.i(195305), T = e.i(25747), j = e.i(792565), R = e.i(208321), D = e.i(969641), P = e.i(382167), O = e.i(775493), _ = e.i(704077), z = e.i(112010), L = e.i(588183), N = e.i(75495), U = e.i(575329), B = e.i(751827), q = e.i(963912), F = e.i(620020), G = e.i(367792), $ = e.i(150536);
  e.i(261991);
  var W = e.i(305524);
  let H = (0, o.memo)(function({ isOpen: e2, onClose: t2, context: n2 }) {
    let i2 = (0, F.f)(), a2 = (0, s.Q)(), [d2, u2] = (0, o.useState)(""), [p2, f2] = (0, o.useState)(false), [m2, g2] = (0, o.useState)(null), [y2, w2] = (0, o.useState)([]);
    (0, o.useEffect)(() => {
      e2 || (u2(""), g2(null), w2([]));
    }, [e2]), (0, o.useEffect)(() => {
      if (!e2) return;
      let t3 = (0, r.o)(a2.getState())?.createdByHarnessSessionId;
      if (!t3) return;
      let n3 = false;
      return (0, $.u)(t3).then((e3) => {
        n3 || w2(e3);
      }), () => {
        n3 = true;
      };
    }, [e2, a2]);
    let A2 = (0, o.useCallback)((e3) => {
      let t3 = (0, r.A)(a2.getState()), n3 = t3?.id ?? (0, I.x)();
      if (!n3) return Promise.resolve(null);
      let o2 = new File([JSON.stringify({ gml: e3 })], "generated-deck.gml.json", { type: "application/json" });
      return new Promise((e4) => {
        (0, W.uploadFile)(o2, n3, { onUploadComplete: (t4) => e4(t4.src), onUploadFailed: () => e4(null) }, "node", "json", G.S.TRANSLOADIT_FILE_TEMPLATE_ID);
      });
    }, [a2]), M2 = (0, o.useCallback)(async () => {
      if (n2 && d2.trim()) {
        f2(true);
        try {
          let e3 = (0, r.o)(a2.getState()), t3 = e3?.createdByHarnessSessionId ?? void 0, o2 = await A2(n2.deckGml);
          null === o2 && i2({ title: "Deck GML attachment upload failed", description: "Filing the issue without the deck GML attachment.", status: "warning", position: "top", duration: 5e3, isClosable: true });
          let s2 = window.location.pathname.match(/^\/docs\/([^/]+)/), l2 = s2 ? `${window.location.origin}/docs/${s2[1]}` : void 0, c2 = await fetch(`${G.S.API_HOST}/ai/import-structure-issue`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ notes: d2.trim(), reasonCode: n2.clause.code, reasonLabel: n2.clause.label, nodeType: n2.nodeType, nodeGml: n2.nodeGml, docUrl: l2, pageUrl: window.location.href, deckGmlUrl: o2 ?? void 0, harnessSessionId: t3, importedFiles: t3 ? (0, $.w)(t3) : void 0 }) });
          if (!c2.ok) throw Error(`Server error: ${c2.status}`);
          let u3 = await c2.json();
          g2({ identifier: u3.issueIdentifier, url: u3.issueUrl });
        } catch (e3) {
          i2({ title: "Failed to file the issue", description: e3 instanceof Error ? e3.message : "Unknown error", status: "error", position: "top", duration: 5e3, isClosable: true });
        } finally {
          f2(false);
        }
      }
    }, [n2, d2, a2, A2, i2]);
    return n2 ? (0, l.jsxs)(O.n, { isOpen: e2, onClose: t2, size: "2xl", children: [(0, l.jsx)(B.f, {}), (0, l.jsxs)(L.f, { children: [(0, l.jsx)(U.f, { children: "Report an import structure issue" }), (0, l.jsx)(z.f, {}), m2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(_.f, { children: (0, l.jsxs)(x.f, { align: "stretch", spacing: 2, children: [(0, l.jsxs)(v.f, { children: ["Issue filed and queued for structure triage:", " ", (0, l.jsxs)(P.f, { href: m2.url, isExternal: true, color: "blue.500", fontWeight: "semibold", children: [m2.identifier, " ", (0, l.jsx)(S.f, { icon: b.MR, size: "xs" })] })] }), (0, l.jsx)(v.f, { fontSize: "sm", color: "gray.600", children: "It carries the tagged decision, the node and deck GML, and the source file when available." })] }) }), (0, l.jsx)(N.f, { children: (0, l.jsx)(D.f, { onClick: t2, children: "Done" }) })] }) : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(_.f, { children: (0, l.jsxs)(x.f, { align: "stretch", spacing: 4, children: [(0, l.jsxs)(x.f, { align: "stretch", spacing: 1, children: [(0, l.jsx)(v.f, { fontSize: "sm", fontWeight: "semibold", children: "Tagged decision" }), (0, l.jsxs)(h.f, { spacing: 2, align: "start", children: [(0, l.jsx)(c.f, { textTransform: "none", fontFamily: "mono", children: n2.clause.code }), (0, l.jsx)(v.f, { fontSize: "sm", color: "gray.600", children: n2.clause.label })] })] }), (0, l.jsxs)(x.f, { align: "stretch", spacing: 1, children: [(0, l.jsxs)(v.f, { fontSize: "sm", fontWeight: "semibold", children: ["Node GML (", n2.nodeType, ")"] }), (0, l.jsx)(q.f, { value: n2.nodeGml, isReadOnly: true, fontFamily: "mono", fontSize: "xs", rows: 8, resize: "vertical" })] }), (0, l.jsxs)(x.f, { align: "stretch", spacing: 1, children: [(0, l.jsx)(v.f, { fontSize: "sm", fontWeight: "semibold", children: "What's wrong?" }), (0, l.jsx)(q.f, { value: d2, onChange: (e3) => u2(e3.target.value), placeholder: "What should the importer have done with this element instead?", rows: 4 })] }), y2.length > 0 && (0, l.jsxs)(x.f, { align: "stretch", spacing: 1, children: [(0, l.jsx)(v.f, { fontSize: "sm", fontWeight: "semibold", children: "Source files" }), y2.map((e3) => {
      let t3;
      return (0, l.jsxs)(v.f, { fontSize: "sm", color: "gray.600", children: [e3.name, " (", (t3 = e3.sizeBytes) >= 1048576 ? `${(t3 / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(t3 / 1024))} KB`, ")"] }, e3.id);
    })] }), (0, l.jsx)(v.f, { fontSize: "xs", color: "gray.500", children: "Filing attaches the deck GML, the gamma link, and the source PowerPoint when available, and queues the issue for the structure triage flow." })] }) }), (0, l.jsx)(N.f, { children: (0, l.jsxs)(h.f, { spacing: 3, children: [(0, l.jsx)(D.f, { variant: "ghost", onClick: t2, children: "Cancel" }), (0, l.jsx)(D.f, { colorScheme: "orange", onClick: M2, isLoading: p2, isDisabled: !d2.trim(), children: "File issue" })] }) })] })] })] }) : null;
  }), Q = { card: "card", grid: "grid", gridItem: "gridItem", freeformBlock: "freeformBlock", textBox: "positionedTextbox", imageBox: "positionedImageBox", contentBox: "positionedContentBox", shapeBox: "shape", image: "image", group: "positionedGroup", spacer: "spacer", divider: "divider", table: "table", tableRow: "tableRow", tableCell: "tableCell" }, Y = (e2) => {
    let t2 = e2.state.doc.firstChild?.attrs.settings, n2 = t2?.importStructureUrl ?? null;
    return null !== n2 && ((e3) => {
      try {
        let { protocol: t3, hostname: n3 } = new URL(e3);
        if ("https:" !== t3 && "http:" !== t3) return false;
        return "localhost" === n3 || "127.0.0.1" === n3 || "gamma.app" === n3 || n3.endsWith(".gamma.app");
      } catch {
        return false;
      }
    })(n2) ? n2 : null;
  }, V = async (e2) => {
    let t2, n2 = await fetch(e2);
    if (!n2.ok) throw Error(`structure sidecar fetch failed: ${n2.status}`);
    return t2 = [], (await n2.json()).cards.forEach((e3, n3) => {
      let o2 = /* @__PURE__ */ new Map(), r2 = (e4) => {
        let s2 = Q[e4.kind];
        if (void 0 !== s2) {
          let r3 = o2.get(s2) ?? 0;
          for (let i2 of (o2.set(s2, r3 + 1), e4.reasons ?? [])) t2.push({ cardIndex: n3, nodeName: s2, ordinal: r3, nodeKind: e4.kind, code: i2.code, label: i2.label });
        }
        e4.children?.forEach(r2);
      };
      r2(e3);
    }), t2;
  }, J = { ".hljs-tag": { color: "gray.400" }, ".hljs-name": { color: "cyan.300" }, ".hljs-attr": { color: "purple.300" }, ".hljs-string": { color: "orange.200" }, ".hljs-comment": { color: "gray.500" } }, X = (e2, t2, n2) => `${e2}:${t2}:${n2}`, K = ({ reasons: e2, pinnedPos: t2, hoverLinePos: n2, widthPct: o2, onResizeStart: r2, scrollRef: s2, onHover: i2, onSelect: a2, onReportIssue: u2 }) => {
    let p2 = Math.min(...e2.map((e3) => e3.depth));
    return (0, l.jsxs)(d.f, { position: "relative", w: `${o2}%`, flexShrink: 0, minH: 0, borderInlineStart: "1px solid", borderColor: "whiteAlpha.300", children: [(0, l.jsx)(d.f, { position: "absolute", insetInlineStart: 0, top: 0, bottom: 0, w: "6px", cursor: "col-resize", zIndex: 2, onPointerDown: r2, _hover: { bg: "gray.600" } }), (0, l.jsxs)(x.f, { ref: s2, align: "stretch", spacing: 0, h: "100%", overflow: "auto", children: [(0, l.jsx)(v.f, { px: 3, py: 1, fontSize: "xs", fontWeight: "semibold", color: "gray.300", borderBottom: "1px solid", borderColor: "whiteAlpha.300", position: "sticky", top: 0, bg: "gray.900", zIndex: 1, children: "Import reasons" }), (0, l.jsx)(x.f, { align: "stretch", spacing: 0, onMouseLeave: () => i2(null), children: e2.map((e3) => (0, l.jsxs)(x.f, { "data-reason-pos": e3.pos, align: "stretch", spacing: 1, ps: 3 + (e3.depth - p2) * 4, pe: 3, py: 2, cursor: "pointer", bg: t2 === e3.pos ? "whiteAlpha.300" : n2 === e3.pos ? "whiteAlpha.200" : void 0, _hover: { bg: "whiteAlpha.200" }, onMouseEnter: () => i2(e3.pos), onClick: () => a2(e3.pos), borderBottom: "1px solid", borderColor: "whiteAlpha.100", children: [(0, l.jsxs)(h.f, { spacing: 2, flexWrap: "wrap", children: [(0, l.jsx)(v.f, { fontSize: "xs", fontFamily: "mono", color: "cyan.300", children: e3.nodeType }), e3.nodeId && (0, l.jsx)(c.f, { colorScheme: "gray", textTransform: "none", fontFamily: "mono", children: e3.nodeId }), e3.clauses.map((t3, n3) => {
      let o3;
      return (0, l.jsxs)(h.f, { spacing: 1, children: [(0, l.jsx)(c.f, { colorScheme: "card-freeform" === (o3 = t3.code) ? "orange" : o3.startsWith("card-") ? "green" : "purple", textTransform: "none", fontFamily: "mono", children: t3.code }), u2 && (0, l.jsx)(f.f, { "aria-label": "Report an import structure issue", title: "[EMPLOYEE ONLY] Report an import structure issue", icon: (0, l.jsx)(S.f, { icon: w.iZ, size: "sm" }), size: "xs", minW: "18px", h: "18px", variant: "ghost", color: "orange.300", onClick: (n4) => {
        n4.stopPropagation(), u2(e3, t3);
      } })] }, n3);
    })] }), e3.clauses.map((e4, t3) => (0, l.jsx)(v.f, { fontSize: "xs", color: "gray.300", children: e4.label }, t3))] }, e3.pos)) })] })] });
  }, Z = ({ editor: e2, pos: t2, faded: n2 = false, ignoreScrollWithinRef: r2 }) => {
    let [s2, i2] = (0, o.useState)(null);
    return ((0, o.useEffect)(() => {
      if (e2.isDestroyed) return;
      let n3 = null;
      try {
        n3 = e2.view.nodeDOM(t2);
      } catch {
        n3 = null;
      }
      i2(n3 instanceof HTMLElement ? n3.getBoundingClientRect() : null);
    }, [e2, t2]), (0, o.useEffect)(() => {
      let e3 = (e4) => {
        e4.target instanceof globalThis.Node && r2.current?.contains(e4.target) || i2(null);
      }, t3 = () => i2(null);
      return document.addEventListener("scroll", e3, { capture: true, passive: true }), document.addEventListener("wheel", e3, { capture: true, passive: true }), window.addEventListener("resize", t3), () => {
        document.removeEventListener("scroll", e3, { capture: true }), document.removeEventListener("wheel", e3, { capture: true }), window.removeEventListener("resize", t3);
      };
    }, [r2]), s2) ? (0, l.jsx)(d.f, { position: "fixed", pointerEvents: "none", zIndex: "banner", style: { left: s2.left - 2, top: s2.top - 2, width: s2.width + 4, height: s2.height + 4 }, border: "2px solid", borderColor: "cyan.400", borderRadius: "sm", opacity: +!n2, transition: "opacity 0.4s ease-out" }) : null;
  }, ee = (0, o.memo)(({ editor: n2 }) => {
    let r2 = (0, s.t)(), { isGammaOrgUser: i2 } = (0, T.G)(), [a2, w2] = (0, o.useState)(null), [I2, D2] = (0, o.useState)(false), [P2, O2] = (0, o.useState)(), [_2, z2] = (0, o.useState)(false), [L2, N2] = (0, o.useState)(false), [U2, B2] = (0, o.useState)(null), [q2, F2] = (0, o.useState)(null), [G2, $2] = (0, o.useState)(null), [W2, Q2] = (0, o.useState)(null), [ee2, et2] = (0, o.useState)(null), [en2, eo2] = (0, j.j)("gmlInspectorHeight", 320), [er2, es2] = (0, j.j)("gmlInspectorShowImportReasons", true), [ei2, ea2] = (0, j.j)("gmlInspectorReasonsWidthPct", 35), [el2, ec2] = (0, o.useState)([]);
    (0, o.useEffect)(() => {
      if (!n2 || n2.isDestroyed) return;
      ec2([]);
      let e2 = Y(n2);
      if (!e2) return;
      let t2 = false;
      return V(e2).then((e3) => {
        t2 || ec2(e3);
      }).catch((e3) => {
        console.debug("[GmlInspector] Failed to load structure sidecar", e3);
      }), () => {
        t2 = true;
      };
    }, [n2]);
    let ed = (0, o.useRef)(null), eu = (0, o.useRef)(null), ep = (0, o.useRef)(null), eh = (0, o.useRef)(null);
    eh.current = U2;
    let ef = (0, o.useRef)(/* @__PURE__ */ new Set()), em = (0, o.useRef)(null);
    (0, o.useEffect)(() => () => em.current?.(), []), (0, o.useEffect)(() => {
      ef.current = new Set((P2?.entries ?? []).map((e2) => e2.pos));
    }, [P2]);
    let eg = (0, o.useMemo)(() => {
      let e2 = /* @__PURE__ */ new Map();
      for (let t2 of P2?.entries ?? []) e2.has(t2.line) || e2.set(t2.line, t2);
      return e2;
    }, [P2]), ey = (0, o.useCallback)((e2) => {
      e2.preventDefault();
      let t2 = e2.clientY, n3 = (e3) => {
        eo2(Math.min(Math.max(en2 + t2 - e3.clientY, 120), 0.8 * window.innerHeight));
      }, o2 = () => {
        document.removeEventListener("pointermove", n3), document.removeEventListener("pointerup", o2), document.body.style.cursor = "", document.body.style.userSelect = "", em.current = null;
      };
      document.addEventListener("pointermove", n3), document.addEventListener("pointerup", o2), document.body.style.cursor = "row-resize", document.body.style.userSelect = "none", em.current = o2;
    }, [en2, eo2]), ev = (0, o.useCallback)((e2) => {
      e2.preventDefault();
      let t2 = eu.current;
      if (!t2) return;
      let n3 = (e3) => {
        let n4 = t2.getBoundingClientRect();
        ea2(Math.min(Math.max(("rtl" === getComputedStyle(t2).direction ? e3.clientX - n4.left : n4.right - e3.clientX) / n4.width * 100, 10), 90));
      }, o2 = () => {
        document.removeEventListener("pointermove", n3), document.removeEventListener("pointerup", o2), document.body.style.cursor = "", document.body.style.userSelect = "", em.current = null;
      };
      document.addEventListener("pointermove", n3), document.addEventListener("pointerup", o2), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", em.current = o2;
    }, [ea2]);
    (0, o.useEffect)(() => {
      let o2;
      if (!n2 || n2.isDestroyed) return;
      let r3 = 0, s2 = async () => {
        let o3 = ++r3;
        try {
          let s3, i4 = ((e2, t2, n3) => {
            let { doc: o4, selection: r4 } = e2.state, s4 = o4.firstChild;
            if (!s4) return;
            let i5 = (t3, n4) => {
              let r5 = o4.resolve(n4), { gml: s5, serializedNodes: i6 } = (0, R.H)(e2, t3);
              return { gml: s5, serializedNodes: i6, positions: (0, R.A)(t3, n4), scopeLabel: `card ${r5.index(r5.depth) + 1}` };
            };
            if (!t2) {
              if (null !== n3) {
                let e4 = o4.nodeAt(n3);
                if (e4 && (0, E.U)(e4)) return i5(e4, n3);
              }
              if (r4 instanceof k.C && (0, E.U)(r4.node)) return i5(r4.node, r4.from);
              let { $from: e3 } = r4;
              for (let t3 = e3.depth; t3 > 0; t3--) {
                let n4 = e3.node(t3);
                if ((0, E.U)(n4)) return i5(n4, e3.before(t3));
              }
            }
            let { gml: a4, serializedNodes: l3 } = (0, R.H)(e2, s4.content);
            return { gml: a4, serializedNodes: l3, positions: (0, R.A)(s4.content, 1), scopeLabel: "whole doc", head: ((e3) => {
              let t3 = (0, A.f)(e3);
              if (0 !== Object.keys(t3).length) return (0, M.f)({ documentAttrs: t3 });
            })(o4) };
          })(n2, I2, ee2);
          if (!i4) return;
          let { html: a3 } = await e.A(512756), l2 = a3(i4.gml, { indent_size: 2, indent_char: " ", max_preserve_newlines: 1, preserve_newlines: true, wrap_line_length: 0, wrap_attributes: "auto", end_with_newline: false, inline_custom_elements: false }).replace(/="([^"]*)"/g, (e2, t2) => t2.includes("&quot;") ? `='${t2.replaceAll("&quot;", '"')}'` : e2), { text: c2, entries: d2 } = (0, R.U)(i4.head ? `${i4.head}
${l2}` : l2, i4.serializedNodes, i4.positions);
          try {
            s3 = (await (t ??= Promise.all([e.A(718989), e.A(804393)]).then(([e2, t2]) => (e2.default.registerLanguage("xml", t2.default), e2.default)))).highlight(c2, { language: "xml" }).value.split("\n");
          } catch {
          }
          o3 === r3 && O2({ gml: c2, lines: c2.split("\n"), highlightedLines: s3, entries: d2, importReasons: ((e2, t2, n3) => {
            if (0 === n3.length) return [];
            let o4 = /* @__PURE__ */ new Map();
            for (let e3 of n3) {
              let t3 = X(e3.cardIndex, e3.nodeName, e3.ordinal), n4 = { code: e3.code, label: e3.label }, r5 = o4.get(t3);
              r5 ? r5.push(n4) : o4.set(t3, [n4]);
            }
            let r4 = /* @__PURE__ */ new Map(), s4 = -1, i5 = /* @__PURE__ */ new Map();
            return e2.state.doc.descendants((t3, n4) => {
              let a4 = t3.type.name;
              if ("card" === a4 && 1 === e2.state.doc.resolve(n4).depth && (s4 += 1, i5 = /* @__PURE__ */ new Map()), s4 < 0) return true;
              let l3 = i5.get(a4) ?? 0;
              i5.set(a4, l3 + 1);
              let c3 = o4.get(X(s4, a4, l3));
              return c3 && r4.set(String(n4), c3), true;
            }), t2.flatMap(({ node: t3, pos: n4 }) => {
              let o5 = r4.get(String(n4));
              if (!o5) return [];
              let s5 = "string" == typeof t3.attrs.id ? t3.attrs.id : null;
              return [{ pos: n4, nodeType: t3.type.name, nodeId: s5, depth: e2.state.doc.resolve(n4).depth, clauses: o5 }];
            });
          })(n2, i4.positions, el2), hasImportReasons: null !== Y(n2), scopeLabel: i4.scopeLabel });
        } catch (e2) {
          console.debug("[GmlInspector] Failed to serialize GML", e2);
        }
      }, i3 = () => {
        window.clearTimeout(o2), o2 = window.setTimeout(s2, 300);
      };
      return s2(), n2.on("transaction", i3), () => {
        r3++, window.clearTimeout(o2), n2.off("transaction", i3);
      };
    }, [n2, I2, ee2, el2]), (0, o.useEffect)(() => {
      if (!n2 || n2.isDestroyed) return;
      let e2 = ({ transaction: e3 }) => {
        if (!e3.docChanged) return;
        let t2 = (t3) => null === t3 ? null : e3.mapping.map(t3);
        B2(t2), F2(t2), $2(t2), et2(t2);
      };
      return n2.on("transaction", e2), () => {
        n2.off("transaction", e2);
      };
    }, [n2]), (0, o.useEffect)(() => {
      if (!L2 || !n2 || n2.isDestroyed) return;
      let e2 = n2.view, t2 = (t3) => {
        if (eu.current?.contains(t3.target)) return void B2(null);
        let n3 = e2.posAtCoords({ left: t3.clientX, top: t3.clientY });
        if (!n3) return void B2(null);
        let o3 = ((e3, t4, n4) => {
          if (t4.inside >= 0 && n4.has(t4.inside)) return t4.inside;
          let o4 = e3.resolve(t4.pos);
          for (let e4 = o4.depth; e4 > 0; e4--) {
            let t5 = o4.before(e4);
            if (n4.has(t5)) return t5;
          }
          return null;
        })(e2.state.doc, n3, ef.current);
        if (null !== o3) return void B2(o3);
        B2(null);
        let r4 = ((e3, t4) => {
          let n4 = e3.resolve(t4);
          for (let e4 = n4.depth; e4 > 0; e4--) if ((0, E.U)(n4.node(e4))) return n4.before(e4);
          let o4 = e3.nodeAt(t4);
          return o4 && (0, E.U)(o4) ? t4 : null;
        })(e2.state.doc, n3.pos);
        null !== r4 && et2(r4);
      }, o2 = (e3) => {
        eu.current?.contains(e3.target) || (e3.preventDefault(), e3.stopPropagation());
      }, r3 = (t3) => {
        if (eu.current?.contains(t3.target)) return;
        t3.preventDefault(), t3.stopPropagation();
        let o3 = eh.current;
        if (N2(false), et2(null), null === o3) return;
        F2(o3);
        let r4 = e2.state.doc.nodeAt(o3);
        r4 && !r4.isText && false !== r4.type.spec.selectable ? n2.commands.setNodeSelection(o3) : n2.commands.setTextSelection(o3 + 1);
      }, s2 = (e3) => {
        "Escape" === e3.key && (N2(false), B2(null), et2(null));
      };
      return document.addEventListener("mousemove", t2, true), document.addEventListener("mousedown", o2, true), document.addEventListener("mouseup", o2, true), document.addEventListener("click", r3, true), document.addEventListener("keydown", s2, true), document.body.style.cursor = "crosshair", () => {
        document.removeEventListener("mousemove", t2, true), document.removeEventListener("mousedown", o2, true), document.removeEventListener("mouseup", o2, true), document.removeEventListener("click", r3, true), document.removeEventListener("keydown", s2, true), document.body.style.cursor = "";
      };
    }, [L2, n2]);
    let ex = L2 ? U2 : q2;
    (0, o.useEffect)(() => {
      if (null === ex || !P2) return;
      let e2 = P2.entries.find((e3) => e3.pos === ex);
      e2 && ep.current?.querySelector(`[data-gml-line="${e2.line}"]`)?.scrollIntoView({ block: "center" });
    }, [ex, P2]);
    let eb = null !== q2;
    (0, o.useEffect)(() => {
      if (!eb) return void Q2(null);
      Q2("visible");
      let e2 = window.setTimeout(() => Q2("fading"), 1e3), t2 = window.setTimeout(() => Q2(null), 1500);
      return () => {
        window.clearTimeout(e2), window.clearTimeout(t2);
      };
    }, [eb]);
    let ew = (0, o.useCallback)(() => {
      N2((e2) => (e2 ? (B2(null), et2(null)) : (B2(null), F2(null), $2(null)), !e2));
    }, []), eS = (0, o.useCallback)((e2) => {
      if (!n2 || n2.isDestroyed || !P2) return;
      let { doc: t2 } = n2.state, o2 = t2.nodeAt(e2), r3 = o2 ? e2 + o2.nodeSize : e2, s2 = P2.importReasons.find((t3) => t3.pos === e2);
      if (!(s2 ??= P2.importReasons.find((t3) => t3.pos > e2 && t3.pos < r3))) {
        let n3 = t2.resolve(Math.min(e2 + 1, t2.content.size));
        for (let e3 = n3.depth; e3 > 0 && !s2; e3--) {
          let t3 = n3.before(e3);
          s2 = P2.importReasons.find((e4) => e4.pos === t3);
        }
      }
      s2 && ed.current?.querySelector(`[data-reason-pos="${s2.pos}"]`)?.scrollIntoView({ block: "start" });
    }, [n2, P2]), eA = (0, o.useCallback)((e2) => {
      if (!n2 || n2.isDestroyed) return;
      F2(e2);
      let { doc: t2 } = n2.state, o2 = t2.nodeAt(e2);
      if (o2 && !o2.isText && false !== o2.type.spec.selectable) return void n2.commands.setNodeSelection(e2);
      let r3 = t2.resolve(e2 + 1);
      for (let e3 = r3.depth; e3 > 0; e3--) {
        let t3 = r3.node(e3);
        if (false !== t3.type.spec.selectable && !(0, E.U)(t3)) return void n2.commands.setNodeSelection(r3.before(e3));
      }
      n2.commands.setTextSelection(e2 + 1);
    }, [n2]), eM = (0, o.useCallback)((e2) => {
      eA(e2), eS(e2);
    }, [eA, eS]), ek = (0, o.useCallback)((e2, t2) => {
      if (!n2 || n2.isDestroyed) return;
      let o2 = n2.state.doc.nodeAt(e2.pos);
      if (!o2) return;
      let { gml: r3 } = (0, R.H)(n2, o2), s2 = r3.replace(/ data-gml-inspect="\d+"(?=[^<]*>)/g, "");
      w2({ nodeType: e2.nodeType, clause: t2, nodeGml: s2, deckGml: P2?.gml ?? "" });
    }, [n2, P2]), eC = (0, o.useCallback)(() => {
      P2 && (navigator.clipboard.writeText(P2.gml), z2(true), setTimeout(() => z2(false), 1500));
    }, [P2]), eE = (0, o.useCallback)(() => {
      r2((0, C.u)({ showGmlInspector: false }));
    }, [r2]);
    if (!n2) return null;
    let eI = null !== W2 ? q2 : null, eT = L2 ? U2 : G2 ?? eI, ej = !L2 && null === G2 && "fading" === W2, eR = L2 && null !== U2 ? P2?.entries.find((e2) => e2.pos === U2) : void 0, eD = null !== q2 ? P2?.entries.find((e2) => e2.pos === q2) : void 0;
    return (0, l.jsxs)(m.f, { children: [null !== eT && (0, l.jsx)(Z, { editor: n2, pos: eT, faded: ej, ignoreScrollWithinRef: eu }), (0, l.jsxs)(x.f, { ref: eu, position: "fixed", bottom: 0, insetInlineStart: 0, insetInlineEnd: 0, h: `${en2}px`, zIndex: "overlay", bg: "gray.900", color: "gray.100", align: "stretch", spacing: 0, borderTopWidth: "1px", borderTopColor: "gray.700", children: [(0, l.jsx)(d.f, { h: "6px", flexShrink: 0, cursor: "row-resize", onPointerDown: ey, _hover: { bg: "gray.600" } }), (0, l.jsxs)(h.f, { px: 3, py: 2, spacing: 3, borderBottomWidth: "1px", borderBottomColor: "gray.700", children: [(0, l.jsx)(f.f, { "aria-label": "Select an element to inspect", icon: (0, l.jsx)(S.f, { icon: b.Ra }), size: "xs", variant: "ghost", colorScheme: "whiteAlpha", isActive: L2, color: L2 ? "cyan.300" : void 0, onClick: ew }), (0, l.jsx)(v.f, { fontSize: "xs", fontWeight: "semibold", children: "GML inspector" }), P2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(c.f, { colorScheme: "purple", children: P2.scopeLabel }), (0, l.jsxs)(v.f, { fontSize: "2xs", color: "gray.400", children: [P2.gml.length.toLocaleString(), " chars"] })] }), (0, l.jsx)(g.f, {}), P2?.hasImportReasons && (0, l.jsx)(u.K, { w: "auto", children: (0, l.jsxs)(h.f, { spacing: 1.5, children: [(0, l.jsx)(p.f, { htmlFor: "gml-inspector-import-reasons", fontSize: "xs", lineHeight: 1, m: 0, color: "gray.300", cursor: "pointer", children: "Import reasons" }), (0, l.jsx)(y.f, { id: "gml-inspector-import-reasons", size: "sm", isChecked: er2, onChange: (e2) => es2(e2.target.checked) })] }) }), (0, l.jsx)(u.K, { w: "auto", children: (0, l.jsxs)(h.f, { spacing: 1.5, children: [(0, l.jsx)(p.f, { htmlFor: "gml-inspector-whole-doc", fontSize: "xs", lineHeight: 1, m: 0, color: "gray.300", cursor: "pointer", children: "Whole doc" }), (0, l.jsx)(y.f, { id: "gml-inspector-whole-doc", size: "sm", isChecked: I2, onChange: (e2) => D2(e2.target.checked) })] }) }), (0, l.jsx)(f.f, { "aria-label": "Copy GML", icon: (0, l.jsx)(S.f, { icon: _2 ? b.Ld : b.ci }), size: "xs", variant: "ghost", colorScheme: "whiteAlpha", onClick: eC }), (0, l.jsx)(f.f, { "aria-label": "Close GML inspector", icon: (0, l.jsx)(S.f, { icon: b.CX }), size: "xs", variant: "ghost", colorScheme: "whiteAlpha", onClick: eE })] }), (0, l.jsxs)(h.f, { flex: 1, minH: 0, align: "stretch", spacing: 0, children: [(0, l.jsx)(d.f, { as: "pre", ref: ep, flex: 1, overflow: "auto", p: 3, fontSize: "xs", fontFamily: "mono", whiteSpace: "pre-wrap", wordBreak: "break-word", userSelect: "text", sx: J, onMouseLeave: () => $2(null), children: P2?.lines.map((e2, t2) => {
      let n3 = eg.get(t2), o2 = eR?.line === t2, r3 = eD?.line === t2, s2 = P2.highlightedLines?.[t2];
      return (0, l.jsx)(d.f, { "data-gml-line": t2, bg: o2 ? "rgba(236, 201, 75, 0.25)" : r3 ? "whiteAlpha.300" : n3 && G2 === n3.pos ? "whiteAlpha.200" : void 0, cursor: n3 ? "pointer" : void 0, onMouseEnter: n3 ? () => $2(n3.pos) : void 0, onClick: n3 ? () => eM(n3.pos) : void 0, ...void 0 !== s2 ? { dangerouslySetInnerHTML: { __html: "" === s2 ? "\xA0" : s2 } } : { children: "" === e2 ? "\xA0" : e2 } }, t2);
    }) }), er2 && P2 && P2.hasImportReasons && P2.importReasons.length > 0 && (0, l.jsx)(K, { reasons: P2.importReasons, pinnedPos: q2, hoverLinePos: G2, widthPct: ei2, onResizeStart: ev, scrollRef: ed, onHover: $2, onSelect: eA, onReportIssue: i2 ? ek : null })] })] }), (0, l.jsx)(H, { isOpen: null !== a2, onClose: () => w2(null), context: a2 })] });
  });
  ee.displayName = "GmlInspector", e.s(["f", 0, ee], 712731);
  var et = e.i(799321), en = e.i(849187);
  let eo = () => {
    let e2 = (0, en.S)("offlineEditing"), t2 = ec();
    return e2 && t2;
  };
  var er = e.i(54120), es = e.i(588848), ei = e.i(420564);
  let ea = () => {
    let e2 = (0, o.useRef)("unsynced"), t2 = (0, s.Q)(), n2 = eo(), r2 = (0, o.useCallback)(async (o2, r3, s2) => {
      !((0, ei.s)(t2.getState()) || n2) || ("unsynced" !== e2.current ? console.warn(`Cannot load doc from cache when it is already ${e2.current}`) : await (0, er.f)().loadYDoc(o2, r3) && (e2.current = "loaded", s2()));
    }, [n2, t2]), i2 = (0, o.useCallback)((o2, r3) => {
      if (!((0, ei.s)(t2.getState()) || n2)) return;
      let s2 = (0, et.f)();
      "unsynced" !== e2.current ? console.warn(`Cannot sync doc to cache when it is already ${e2.current}`) : s2 && (0, er.f)().syncYDoc(o2, r3);
    }, [n2, t2]);
    return (0, o.useMemo)(() => ({ loadYDoc: r2, syncYDoc: i2 }), [r2, i2]);
  }, el = () => {
    let e2 = (0, s.t)(), t2 = (0, s.Q)();
    return (0, o.useCallback)((n2, o2 = (/* @__PURE__ */ new Date()).toISOString()) => {
      if ((0, ei.s)(t2.getState())) return e2((0, ei.t)({ docId: n2, lastSynced: o2 }));
    }, [e2, t2]);
  }, ec = () => (0, o.useMemo)(() => (0, es.J)(), []);
}, 896199, 983378, 106142, 480102, 745356, 568786, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), o = e.i(887527), r = e.i(755147), s = e.i(612209), i = e.i(17911), a = e.i(108579), l = e.i(191788), c = e.i(867752), d = e.i(802818), u = e.i(367792), p = e.i(606004), h = e.i(584139), f = e.i(996324), m = e.i(217473), g = e.i(59554), y = e.i(350807);
  e.i(144786);
  var v = e.i(731378), x = e.i(849187), b = e.i(712731), w = e.i(141984), S = e.i(418755), A = e.i(402589), M = e.i(755453), k = e.i(175863);
  let C = new k.p("yDocSize"), E = M.Extension.create({ name: "yDocSize", addProseMirrorPlugins() {
    let { document: e10 } = this.options;
    return [new k.x({ key: C, state: { init: () => new I(e10), apply: (e11, t10) => t10 } })];
  } });
  class I {
    ydoc;
    constructor(e10) {
      this.ydoc = e10;
    }
    getYDocSize() {
      return d.encodeStateAsUpdate(this.ydoc).byteLength;
    }
  }
  e.s(["e", 0, E, "K", 0, (e10) => {
    let t10 = C.getState(e10.state);
    return t10 ? t10.getYDocSize() : null;
  }], 983378);
  var T = e.i(167391);
  e.i(615835);
  var j = e.i(25747), R = e.i(972785), D = e.i(480850), P = e.i(100726);
  let O = (0, l.createContext)("toast"), _ = () => (0, l.useContext)(O);
  e.s(["c", 0, O, "F", 0, _], 106142);
  var z = e.i(29704), L = e.i(49202), N = e.i(979021), U = e.i(745725), B = e.i(422276), q = e.i(89699), F = e.i(576897), G = e.i(907839), $ = e.i(708378), W = e.i(615505), H = e.i(304521), Q = e.i(75524), Y = e.i(353865), V = e.i(106147), J = e.i(480267), X = e.i(396662);
  let K = (e10, t10, n10) => e10 !== t10, Z = (e10) => {
    let t10 = document.createElement("span");
    t10.classList.add("ProseMirror-yjs-cursor"), t10.setAttribute("style", `border-color: ${e10.color}`);
    let n10 = document.createElement("div");
    n10.setAttribute("style", `background-color: ${e10.color}`), n10.insertBefore(document.createTextNode(e10.name), null);
    let o2 = document.createTextNode("\u2060"), r2 = document.createTextNode("\u2060");
    return t10.insertBefore(o2, null), t10.insertBefore(n10, null), t10.insertBefore(r2, null), t10;
  }, ee = (e10) => ({ style: `background-color: ${e10.color}70`, class: "ProseMirror-yjs-selection" }), et = (e10, t10) => (n10, o2, r2, s2) => {
    let i2 = [];
    i2.push(W.G.widget(s2, () => t10(n10), { key: o2 + "", side: 10 }));
    let a2 = X.t(r2, s2), l2 = X.y(r2, s2);
    return i2.push(W.G.inline(a2, l2, e10(n10), { inclusiveEnd: true, inclusiveStart: false })), i2;
  }, en = /^#[0-9a-fA-F]{6}$/, eo = (e10, t10, n10, o2) => {
    let s2 = r.d.getState(e10), i2 = s2.doc, a2 = [];
    return null != s2.snapshot || null != s2.prevSnapshot || null === s2.binding ? W.q.create(e10.doc, []) : (t10.getStates().forEach((t11, r2) => {
      if (n10(i2.clientID, r2, t11) && null != t11.cursor) {
        let n11 = t11.user || {};
        null == n11.color ? n11.color = "#ffa500" : en.test(n11.color) || console.warn("A user uses an unsupported color format", n11), null == n11.name && (n11.name = `User: ${r2}`);
        let l2 = (0, J.q)(i2, s2.type, d.createRelativePositionFromJSON(t11.cursor.anchor), s2.binding.mapping), c2 = (0, J.q)(i2, s2.type, d.createRelativePositionFromJSON(t11.cursor.head), s2.binding.mapping);
        if (null !== l2 && null !== c2) {
          let t12 = X.y(e10.doc.content.size - 1, 0);
          l2 = X.t(l2, t12), c2 = X.t(c2, t12), a2.push(...o2(e10, n11, r2, l2, c2));
        }
      }
    }), W.q.create(e10.doc, a2));
  };
  var er = e.i(337802);
  let es = () => null, ei = (e10) => Array.from(e10.entries()).map(([e11, t10]) => ({ clientId: e11, ...t10.user })), ea = M.Extension.create({ name: "collaborationCursor", addOptions: () => ({ provider: null, user: { name: null, color: null }, render: (e10) => {
    let t10 = (0, er.c)(document.createElement("span"));
    if (!e10.isReady) return t10;
    t10.classList.add("collaboration-cursor__caret"), t10.setAttribute("style", `border-color: ${e10.color}`);
    let n10 = document.createElement("div");
    n10.classList.add("collaboration-cursor__label"), n10.setAttribute("style", `background-color: ${e10.color}; color: ${(0, H.default)(e10.color).isDark() ? "white" : "black"}`);
    let o2 = e10.name.split(" ")[0];
    return n10.insertBefore(document.createTextNode(o2), null), t10.insertBefore(n10, null), t10;
  }, buildSelection: (e10) => ({ style: `background-color: ${e10.color}70`, class: "ProseMirror-yjs-selection" }), onUpdate: es }), addStorage: () => ({ users: [] }), addCommands() {
    return { user: (e10) => ({ tr: t10 }) => (t10.setMeta("preventDispatch", true), this.options.user = (0, $.default)({}, this.options.user, e10), this.options.provider.awareness.setLocalStateField("user", this.options.user), true) };
  }, addProseMirrorPlugins() {
    return [((e10, { awarenessStateFilter: t10 = K, cursorBuilder: n10 = Z, selectionBuilder: o2 = ee, getSelection: s2 = (e11) => e11.selection, isPublishing: i2 = () => true, createCursorDecorations: a2 = et(o2, n10) } = {}, l2 = "cursor") => new k.x({ key: r.I, state: { init: (n11, o3) => eo(o3, e10, t10, a2), apply(n11, o3, s3, i3) {
      let l3 = r.d.getState(i3), c2 = n11.getMeta(r.I);
      return l3 && l3.isChangeOrigin || c2 && c2.awarenessUpdated ? eo(i3, e10, t10, a2) : o3.map(n11.mapping, n11.doc);
    } }, props: { decorations: (e11) => r.I.getState(e11) }, view: (t11) => {
      let n11 = (e11, n12) => {
        "local" !== n12 && t11.docView && (0, J.F)(t11, r.I, { awarenessUpdated: true });
      }, o3 = () => {
        if (!i2()) return;
        let n12 = r.d.getState(t11.state), o4 = e10.getLocalState() || {};
        if (null != n12.binding) if (t11.hasFocus()) {
          let r2 = s2(t11.state), i3 = (0, J.f)(r2.anchor, n12.type, n12.binding.mapping), a3 = (0, J.f)(r2.head, n12.type, n12.binding.mapping);
          null != o4.cursor && d.compareRelativePositions(d.createRelativePositionFromJSON(o4.cursor.anchor), i3) && d.compareRelativePositions(d.createRelativePositionFromJSON(o4.cursor.head), a3) || e10.setLocalStateField(l2, { anchor: i3, head: a3 });
        } else null != o4.cursor && null !== (0, J.q)(n12.doc, n12.type, d.createRelativePositionFromJSON(o4.cursor.anchor), n12.binding.mapping) && e10.setLocalStateField(l2, null);
      };
      return e10.on("change", n11), t11.dom.addEventListener("focusin", o3), t11.dom.addEventListener("focusout", o3), { update: o3, destroy: () => {
        t11.dom.removeEventListener("focusin", o3), t11.dom.removeEventListener("focusout", o3), e10.off("change", n11), i2() && e10.setLocalStateField(l2, null);
      } };
    } }))((this.options.provider.awareness.setLocalStateField("user", this.options.user), this.storage.users = ei(this.options.provider.awareness.states), this.options.provider.awareness.on("update", () => {
      this.storage.users = ei(this.options.provider.awareness.states);
    }), this.options.provider.awareness), { isPublishing: () => !this.storage.frameOwnsCursor, createCursorDecorations: (e10, t10, n10, o2, r2) => {
      var s2;
      let i2, a2, l2, c2, d2 = [];
      if (s2 = e10.doc, i2 = s2.resolve(o2), a2 = s2.resolve(r2), l2 = i2.nodeAfter, c2 = a2.nodeBefore, l2 && l2 === c2 && ((0, Y.U)(l2) || (0, V.R)(l2) || (0, V.Z)(l2))) return d2;
      d2.push(W.G.widget(r2, () => this.options.render(t10), { key: n10 + "", side: 10 }));
      let u2 = o2 < r2 ? o2 : r2, p2 = o2 > r2 ? o2 : r2;
      return d2.push(W.G.inline(u2, p2, this.options.buildSelection(t10), { inclusiveEnd: true, inclusiveStart: false })), d2;
    } })];
  } });
  var el = e.i(551880);
  let ec = (0, U.O)("1234567890", 10), ed = Number.MAX_SAFE_INTEGER;
  e.i(1605), (0, String.fromCharCode)(65535);
  let eu = "u" > typeof TextEncoder ? new TextEncoder() : null, ep = eu ? (e10) => eu.encode(e10) : (e10) => {
    let t10 = unescape(encodeURIComponent(e10)), n10 = t10.length, o2 = new Uint8Array(n10);
    for (let e11 = 0; e11 < n10; e11++) o2[e11] = t10.codePointAt(e11);
    return o2;
  }, eh = "u" < typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  eh && 1 === eh.decode(new Uint8Array()).length && (eh = null);
  var ef = e.i(422855);
  class em {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let eg = (e10) => {
    let t10 = new Uint8Array(((e11) => {
      let t11 = e11.cpos;
      for (let n11 = 0; n11 < e11.bufs.length; n11++) t11 += e11.bufs[n11].length;
      return t11;
    })(e10)), n10 = 0;
    for (let o2 = 0; o2 < e10.bufs.length; o2++) {
      let r2 = e10.bufs[o2];
      t10.set(r2, n10), n10 += r2.length;
    }
    return t10.set(new Uint8Array(e10.cbuf.buffer, 0, e10.cpos), n10), t10;
  }, ey = (e10, t10) => {
    let n10 = e10.cbuf.length;
    e10.cpos === n10 && (e10.bufs.push(e10.cbuf), e10.cbuf = new Uint8Array(2 * n10), e10.cpos = 0), e10.cbuf[e10.cpos++] = t10;
  }, ev = (e10, t10) => {
    for (; t10 > 127; ) ey(e10, 128 | 127 & t10), t10 = X.w(t10 / 128);
    ey(e10, 127 & t10);
  }, ex = new Uint8Array(3e4), eb = ex.length / 3, ew = eu && eu.encodeInto ? (e10, t10) => {
    if (t10.length < eb) {
      let n10 = eu.encodeInto(t10, ex).written || 0;
      ev(e10, n10);
      for (let t11 = 0; t11 < n10; t11++) ey(e10, ex[t11]);
    } else eS(e10, ep(t10));
  } : (e10, t10) => {
    let n10 = unescape(encodeURIComponent(t10)), o2 = n10.length;
    ev(e10, o2);
    for (let t11 = 0; t11 < o2; t11++) ey(e10, n10.codePointAt(t11));
  }, eS = (e10, t10) => {
    let n10, o2, r2, s2;
    ev(e10, t10.byteLength), n10 = e10.cbuf.length, o2 = e10.cpos, r2 = X.t(n10 - o2, t10.length), s2 = t10.length - r2, e10.cbuf.set(t10.subarray(0, r2), o2), e10.cpos += r2, s2 > 0 && (e10.bufs.push(e10.cbuf), e10.cbuf = new Uint8Array(X.y(2 * n10, s2)), e10.cbuf.set(t10.subarray(r2)), e10.cpos = s2);
  }, eA = (new DataView(new ArrayBuffer(4)), ef.f("Unexpected end of array")), eM = ef.f("Integer out of Range");
  class ek {
    constructor(e10) {
      this.arr = e10, this.pos = 0;
    }
  }
  let eC = (e10) => new ek(e10), eE = (e10) => {
    var t10;
    let n10;
    return t10 = eT(e10), n10 = new Uint8Array(e10.arr.buffer, e10.pos + e10.arr.byteOffset, t10), e10.pos += t10, n10;
  }, eI = (e10) => e10.arr[e10.pos++], eT = (e10) => {
    let t10 = 0, n10 = 1, o2 = e10.arr.length;
    for (; e10.pos < o2; ) {
      let o3 = e10.arr[e10.pos++];
      if (t10 += (127 & o3) * n10, n10 *= 128, o3 < 128) return t10;
      if (t10 > ed) throw eM;
    }
    throw eA;
  }, ej = eh ? (e10) => eh.decode(eE(e10)) : (e10) => {
    let t10 = eT(e10);
    if (0 === t10) return "";
    {
      let n10 = String.fromCodePoint(eI(e10));
      if (--t10 < 100) for (; t10--; ) n10 += String.fromCodePoint(eI(e10));
      else for (; t10 > 0; ) {
        let o2 = t10 < 1e4 ? t10 : 1e4, r2 = e10.arr.subarray(e10.pos, e10.pos + o2);
        e10.pos += o2, n10 += String.fromCodePoint.apply(null, r2), t10 -= o2;
      }
      return decodeURIComponent(escape(n10));
    }
  }, eR = (e10, t10) => {
    let n10 = new DataView(e10.arr.buffer, e10.arr.byteOffset + e10.pos, t10);
    return e10.pos += t10, n10;
  }, eD = [(e10) => void 0, (e10) => null, (e10) => {
    let t10 = e10.arr[e10.pos++], n10 = 63 & t10, o2 = 64, r2 = (64 & t10) > 0 ? -1 : 1;
    if ((128 & t10) == 0) return r2 * n10;
    let s2 = e10.arr.length;
    for (; e10.pos < s2; ) {
      if (n10 += (127 & (t10 = e10.arr[e10.pos++])) * o2, o2 *= 128, t10 < 128) return r2 * n10;
      if (n10 > ed) throw eM;
    }
    throw eA;
  }, (e10) => eR(e10, 4).getFloat32(0, false), (e10) => eR(e10, 8).getFloat64(0, false), (e10) => eR(e10, 8).getBigInt64(0, false), (e10) => false, (e10) => true, ej, (e10) => {
    let t10 = eT(e10), n10 = {};
    for (let o2 = 0; o2 < t10; o2++) n10[ej(e10)] = eP(e10);
    return n10;
  }, (e10) => {
    let t10 = eT(e10), n10 = [];
    for (let o2 = 0; o2 < t10; o2++) n10.push(eP(e10));
    return n10;
  }, eE], eP = (e10) => eD[127 - eI(e10)](e10);
  var eO = e.i(671414), e_ = e.i(195305);
  let ez = (e10) => JSON.stringify(Array.from(e10.entries())), eL = (e10) => Array.from(e10.entries()), eN = (e10) => e10 instanceof d.Item ? { __type: e10.constructor.name, id: e10.id, length: e10.length, info: e10.info, parent: e10.parent, parentSub: e10.parentSub, content: { __type: e10.content.constructor.name, ...e10.content } } : e10;
  class eU {
    docId;
    dir;
    timestamp;
    messageType;
    typeName;
    transaction;
    constructor(e10, t10, n10) {
      this.docId = e10, this.dir = t10, this.timestamp = n10, this.messageType = null, this.typeName = "DebugHocuspocusMessage", this.transaction = null;
    }
    setTransaction(e10) {
      this.transaction = e10;
    }
    shouldAssociateTransaction() {
      return false;
    }
    getPayload() {
      return {};
    }
    toString() {
      let e10 = "in" === this.dir ? "\u{1F7E9}\u2B07\uFE0F" : "\u{1F7E6}\u2B06\uFE0F", t10 = (0, eO.default)(String(this.timestamp), 5);
      return `[HocuspocusMessage] ${t10} ${e10} ${this.typeName}`;
    }
    toDebugObject() {
      return { event: "hocuspocus-message", docId: this.docId, userId: (0, e_.i)()?.id, hocuspocusMessage: { dir: this.dir, timestamp: this.timestamp, typeName: this.typeName, messageType: this.messageType, payload: this.getPayload() } };
    }
    static fromOutgoingMessage(e10, t10) {
      let n10, o2 = 0 === e10.encoder.cpos && 0 === e10.encoder.bufs.length ? (ew(n10 = new em(), ""), ev(n10, i.d.Sync), ev(n10, 1), eS(n10, new Uint8Array([])), eg(n10)) : eg(e10.encoder);
      return eU.fromData("out", o2, t10);
    }
    static fromIncomingMessage(e10, t10) {
      return eU.fromData("in", new Uint8Array(e10), t10);
    }
    static fromData(e10, t10, n10) {
      let o2 = eC(t10), r2 = ej(o2);
      switch (eT(o2)) {
        case i.d.Sync:
          return new eB(r2, e10, o2, n10);
        case i.d.Awareness:
          return new eq(r2, e10, o2, n10);
        case i.d.Auth:
          return new eF(r2, e10, o2, n10);
        case i.d.QueryAwareness:
          return new eG(r2, e10, o2, n10);
        case i.d.Stateless:
          return new e$(r2, e10, o2, n10);
        case i.d.CLOSE:
          return new eW(r2, e10, o2, n10);
        case i.d.SyncStatus:
          return new eH(r2, e10, o2, n10);
        default:
          return new eU(r2, e10, n10);
      }
    }
  }
  class eB extends eU {
    messageType = i.d.Sync;
    typeName = "Sync";
    syncStep;
    syncStepName;
    update;
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2), this.syncStep = eT(n10), this.syncStepName = 0 === this.syncStep ? "SyncStep1" : 1 === this.syncStep ? "SyncStep2" : "Update", this.update = eE(n10);
    }
    getPayload() {
      let { transaction: e10 } = this, t10 = null, n10 = null;
      if (0 === this.syncStep) {
        var o2;
        o2 = this.update, t10 = JSON.stringify(eL(d.decodeStateVector(o2)));
      } else this.syncStep > 0 && (n10 = (function(e11) {
        try {
          let t11 = d.decodeUpdate(new Uint8Array(e11));
          return { ds: JSON.stringify(eL(t11.ds.clients)), structs: JSON.stringify(t11.structs.map(eN)) };
        } catch (e12) {
          return {};
        }
      })(this.update));
      let r2 = { syncStepName: this.syncStepName, syncStep: this.syncStep, update: JSON.stringify(Array.from(this.update)), stateVector: t10, decodedUpdate: n10, transaction: null };
      return null !== e10 && (r2.transaction = { beforeState: ez(e10.beforeState), beforeStateSize: e10.beforeState.size, afterState: ez(e10.afterState), afterStateSize: e10.afterState.size, changed: ez(e10.changed), changedSize: e10.changed.size, deleteSet: ez(e10.deleteSet.clients), deleteSetSize: e10.deleteSet.clients.size }), r2;
    }
    shouldAssociateTransaction() {
      return 2 === this.syncStep;
    }
    toString() {
      let e10 = super.toString();
      return `${e10} [step=${this.syncStepName}]`;
    }
  }
  class eq extends eU {
    messageType = i.d.Awareness;
    typeName = "Awareness";
    states = [];
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2);
      let r2 = eC(eE(n10)), s2 = eT(r2);
      for (let e11 = 0; e11 < s2; e11++) {
        let e12 = eT(r2), t11 = eT(r2), n11 = ej(r2);
        this.states.push({ clientId: e12, clock: t11, state: n11 });
      }
    }
    getPayload() {
      return { len: this.states.length, states: this.states };
    }
  }
  class eF extends eU {
    messageType = i.d.Auth;
    typeName = "Auth";
    scope;
    authMessageType;
    authMessageTypeName;
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2), this.authMessageType = eT(n10), this.authMessageTypeName = 0 === this.authMessageType ? "Token" : 1 === this.authMessageType ? "PermissionDenied" : "Authenticated", this.scope = ej(n10);
    }
    getPayload() {
      return { authMessageType: this.authMessageTypeName, scope: this.scope };
    }
    toString() {
      let e10 = super.toString();
      return `${e10} [authType=${this.authMessageTypeName}]`;
    }
  }
  class eG extends eU {
    messageType = i.d.QueryAwareness;
    typeName = "QueryAwareness";
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2);
    }
  }
  class e$ extends eU {
    messageType = i.d.Stateless;
    typeName = "Stateless";
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2);
    }
  }
  class eW extends eU {
    messageType = i.d.CLOSE;
    typeName = "Close";
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2);
    }
  }
  class eH extends eU {
    messageType = i.d.SyncStatus;
    typeName = "SyncStatus";
    saved;
    constructor(e10, t10, n10, o2) {
      super(e10, t10, o2), this.saved = 1 === eT(n10);
    }
    getPayload() {
      return { saved: this.saved };
    }
  }
  class eQ {
    bufferSize;
    buffer;
    constructor(e10 = 50) {
      this.bufferSize = e10, this.buffer = [];
    }
    onMessage(e10) {
      e10.messageType !== i.d.Awareness && (this.buffer.push(e10), this.buffer.length > this.bufferSize && this.buffer.shift());
    }
    getMessages() {
      return this.buffer;
    }
    flushMessages() {
      let e10 = this.buffer;
      return this.buffer = [], e10;
    }
  }
  var eY = e.i(473226), eV = e.i(40317), eJ = e.i(404529), eX = e.i(531768), eK = e.i(131669), eZ = e.i(969641), e0 = e.i(24790), e1 = e.i(555145), e5 = e.i(306841), e2 = e.i(891494), e8 = e.i(882255), e4 = e.i(50034), e7 = e.i(156518), e3 = e.i(654656), e6 = e.i(500425), e9 = e.i(541075), te = e.i(358280), tt = e.i(408122), tn = e.i(103104), to = e.i(601583);
  let tr = ({ timestamp: e10 }) => e10 ? (0, t.jsx)(o.f, { children: (0, t.jsx)(te.O, { id: "VxWwaW", values: { 0: (0, to.U)(new Date(e10).toISOString()) } }) }) : null, ts = () => (0, t.jsxs)(e3.f, { align: "start", spacing: 2, children: [(0, t.jsx)(eK.f, { children: (0, t.jsx)(te.O, { id: "ig8qWj" }) }), (0, t.jsx)(eJ.f, { children: (0, t.jsxs)(e3.f, { align: "start", spacing: 1, children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(te.O, { id: "MAFfcs" }) }), (0, t.jsx)(o.f, { children: (0, t.jsx)(te.O, { id: "_vuJlA" }) })] }) }), (0, t.jsx)(eZ.f, { size: "sm", onClick: () => window.location.reload(), children: (0, t.jsx)(te.O, { id: "HpK_8d" }) })] }), ti = ({ state: e10 }) => (0, t.jsxs)(e3.f, { align: "start", spacing: 1, children: [(0, t.jsx)(eK.f, { children: "error" === e10.kind ? (0, t.jsx)(te.O, { id: "DgKz0c", values: { GAMMA_PROPER_NOUN: tn.Wk } }) : (0, t.jsx)(te.O, { id: "BM8j3v", values: { GAMMA_PROPER_NOUN: tn.Wk } }) }), (0, t.jsx)(eJ.f, { children: (0, t.jsxs)(e3.f, { align: "start", spacing: 1, children: ["offline-warn" === e10.kind ? (0, t.jsx)(o.f, { children: (0, t.jsx)(te.O, { id: "I1QCnH" }) }) : (0, t.jsx)(tr, { timestamp: e10.yDocLastSynced }), "error" === e10.kind ? (0, t.jsx)(o.f, { children: (0, t.jsx)(te.O, { id: "Pw5K5r" }) }) : null] }) })] }), ta = ({ kind: e10, dataSyncState: n10 }) => "schema-outdated" === e10 ? (0, t.jsx)(ts, {}) : n10 ? (0, t.jsx)(ti, { state: n10 }) : null, tl = ({ kind: e10, dataSyncState: n10 }) => {
    let o2 = "error" === e10;
    return (0, t.jsxs)(e5.f, { placement: "top-start", isLazy: true, children: [(0, t.jsx)(e4.f, { children: (0, t.jsxs)(e7.E, { as: "button", "data-testid": "editor-status-indicator", size: "sm", borderRadius: "full", variant: "subtle", colorScheme: o2 ? "red" : "gray", children: [(0, t.jsx)(e7.l, { as: e9.f, icon: o2 ? e6.nA : e6.AF }), (0, t.jsx)(e7.w, { children: o2 ? (0, t.jsx)(te.O, { id: "2JLulL" }) : (0, t.jsx)(te.O, { id: "ig8qWj" }) })] }) }), (0, t.jsx)(e8.f, { width: "auto", maxW: "280px", children: (0, t.jsx)(e2.f, { p: 0, children: (0, t.jsx)(eV.f, { status: o2 ? "error" : "info", colorScheme: o2 ? "red" : "gray", variant: "subtle", children: (0, t.jsx)(ta, { kind: e10, dataSyncState: n10 }) }) }) })] });
  }, tc = ({ state: e10 }) => {
    let [n10, o2] = (0, l.useState)(false);
    return n10 ? null : (0, t.jsxs)(e5.f, { placement: "top-start", isLazy: true, children: [(0, t.jsxs)(e7.E, { "data-testid": "editor-status-indicator", size: "sm", borderRadius: "full", variant: "subtle", colorScheme: "gray", children: [(0, t.jsx)(e4.f, { children: (0, t.jsxs)(e1.f, { as: "button", type: "button", spacing: 1, children: [(0, t.jsx)(e7.l, { as: e9.f, icon: e6.AF }), (0, t.jsx)(e7.w, { children: (0, t.jsx)(te.O, { id: "jkegLB" }) })] }) }), (0, t.jsx)(e7.G, { "aria-label": tt.X._({ id: "wTygFx" }), onClick: () => o2(true) })] }), (0, t.jsx)(e8.f, { width: "auto", maxW: "280px", children: (0, t.jsx)(e2.f, { p: 0, children: (0, t.jsx)(eV.f, { status: "info", colorScheme: "gray", variant: "subtle", children: (0, t.jsx)(ti, { state: e10 }) }) }) })] });
  }, td = ({ kind: e10, dataSyncState: o2 }) => {
    let [r2, s2] = (0, l.useState)(false);
    if ("warn" === e10 || "offline-warn" === e10) return o2 ? (0, t.jsx)(tc, { state: o2 }) : null;
    if (r2) return (0, t.jsx)(tl, { kind: e10, dataSyncState: o2 });
    let i2 = "error" === e10;
    return (0, t.jsxs)(eV.f, { "data-testid": "editor-status-indicator", status: i2 ? "error" : "info", colorScheme: i2 ? "red" : "gray", variant: "subtle", alignItems: "start", borderStartColor: i2 ? "red.500" : void 0, borderStartWidth: i2 ? 1 : void 0, boxShadow: "lg", maxW: "320px", paddingEnd: 8, width: "100%", children: [(0, t.jsx)(eX.f, {}), (0, t.jsx)(n.f, { flex: "1", minW: 0, children: (0, t.jsx)(ta, { kind: e10, dataSyncState: o2 }) }), (0, t.jsx)(e0.f, { "aria-label": tt.X._({ id: "wTygFx" }), size: "sm", onClick: () => s2(true), position: "absolute", insetEnd: 1, top: 1 })] });
  }, tu = ({ isSchemaOutdated: e10, dataSyncState: n10 }) => {
    let o2 = e10 ? "schema-outdated" : n10?.kind ?? null;
    return null === o2 ? null : (0, t.jsx)(td, { kind: o2, dataSyncState: n10 }, o2);
  };
  var tp = e.i(147349), th = e.i(620020), tf = e.i(613616), tm = e.i(382167), tg = e.i(865799), ty = e.i(85583), tv = e.i(78387);
  let tx = "not-connecting-toast", tb = () => {
    let e10 = "dev" === u.S.APPLICATION_ENVIRONMENT || "staging" === u.S.APPLICATION_ENVIRONMENT;
    return (0, t.jsx)(tf.f, { direction: "column", p: 4, color: "white", bg: "yellow.500", borderRadius: "md", children: (0, t.jsxs)(tf.f, { alignItems: "center", children: [(0, t.jsx)(tp.f, { mr: 4 }), (0, t.jsxs)(n.f, { ml: 3, children: [(0, t.jsx)(o.f, { lineHeight: 6, fontSize: "sm", fontWeight: "bold", children: (0, t.jsx)(te.O, { id: "9tGBiL", values: { GAMMA_ARTIFACT_PROPER_NOUN: tn.rS } }) }), (0, t.jsx)(o.f, { lineHeight: 6, fontSize: "sm", children: (0, t.jsx)(te.O, { id: "xpqx-T" }) }), e10 && (0, t.jsx)(e1.f, { children: (0, t.jsxs)(tm.f, { href: "https://github.com/gamma-app/gamma/blob/main/packages/client/src/modules/tiptap_editor/CollaborativeEditor/DEBUG_NOT_CONNECTING_TOAST.md", color: "blue.500", children: [(0, t.jsx)(tg.f, { colorScheme: "orange", fontSize: "xxs", me: 1, children: "Gamma Only" }), "Debug Developer Connection Issues"] }) })] })] }) });
  };
  var tw = e.i(52714), tS = e.i(166929), tA = e.i(523986);
  e.i(185340);
  var tM = e.i(420564), tk = e.i(625722), tC = e.i(402818), tE = e.i(275885), tI = e.i(24533);
  let tT = () => !!window.navigator && false === window.navigator.onLine;
  var tj = e.i(82050);
  e.i(734710);
  var tR = e.i(468738), tD = e.i(136484), tP = e.i(267158), tO = e.i(992168);
  let t_ = async (e10, t10, n10, o2) => {
    try {
      let { id: r2, length: s2 } = n10 || {}, i2 = await fetch(`${u.S.MULTIPLAYER_WS_URL.replace("wss", "https")}/${e10}/verify/${t10}`, { method: "POST", mode: "cors", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify({ id: r2, length: s2, clientCount: o2?.clientCount, totalCount: o2?.totalCount }) });
      return await i2.json();
    } catch (e11) {
    }
  }, tz = async (e10, t10, n10) => {
    let o2 = ((e11) => {
      let t11 = e11.document.store.clients.get(e11.document.clientID);
      if (t11 && t11.length) return t11[t11.length - 1];
    })(t10), r2 = { clientCount: t10.document.store.clients.size, totalCount: [...t10.document.store.clients.values()].reduce((e11, t11) => e11 + t11.reduce((e12, t12) => e12 + t12.length, 0), 0) }, s2 = await t_(e10.gammaDocId, t10.document.clientID, o2, r2);
    if (!s2) return console.warn("[compareClocks] Failed to fetch remote clock"), false;
    try {
      let e11 = (o2?.id.clock || 0) + (o2?.length || 0), t11 = (s2?.lastKnownItem.id?.clock || 0) + (s2?.lastKnownItem.length || 0), i2 = e11 - t11;
      i2 > 0 && console.warn("[compareClocks] Clock drift detected", { diffLastItem: i2 });
      let a2 = r2.clientCount - (s2.itemSummary.clientCount || 0), l2 = r2.totalCount - (s2.itemSummary.totalCount || 0);
      return a2 > 0 && console.warn("[compareClocks] clientCount drift detected", { diffClientCount: a2 }), l2 > 0 && console.warn("[compareClocks] totalCount drift detected", { diffTotalCount: l2 }), 0 === a2 && l2 <= n10 && i2 <= n10;
    } catch (e11) {
      console.warn("[compareClocks] Failed to fetch remote clock");
    }
    return false;
  }, tL = "data-sync-error-toast", tN = "data-sync-not-saved-toast", tU = (0, t.jsx)(e9.f, { icon: e6.AF, size: "2x" }), tB = (0, t.jsx)(e9.f, { icon: e6.nA, size: "2x" });
  e.i(624994);
  var tq = e.i(655650);
  let tF = () => (0, t.jsxs)(e3.f, { align: "flex-end", borderRadius: "base", shadow: "lg", p: 3, bg: "gray.50", spacing: 4, maxW: "300px", direction: "row", children: [(0, t.jsxs)(n.f, { children: [(0, t.jsx)(o.f, { fontSize: "md", fontWeight: "bold", children: (0, t.jsx)(te.O, { id: "8kh5VW", values: { GAMMA_PROPER_NOUN: tn.Wk } }) }), (0, t.jsxs)(o.f, { fontSize: "sm", children: [(0, t.jsx)(te.O, { id: "CDva2g" }), " ", (0, t.jsx)("em", { children: (0, t.jsx)(te.O, { id: "_vuJlA" }) }), " ", "\u{1F60E}"] })] }), (0, t.jsx)(n.f, { children: (0, t.jsx)(eZ.f, { size: "sm", onClick: () => {
    window.location.reload();
  }, children: (0, t.jsx)(te.O, { id: "HpK_8d" }) }) })] });
  var tG = e.i(966792), t$ = e.i(44850), tW = e.i(509510);
  let tH = () => {
    let e10 = (0, er.c)(document.createElement("span"));
    e10.classList.add("collaboration-cursor__caret", "streaming-cursor"), e10.setAttribute("style", "border-color: var(--chakra-colors-trueblue-100)");
    let t10 = document.createElement("div");
    return t10.classList.add("collaboration-cursor__label", "streaming-cursor__label"), t10.setAttribute("style", "background-color: var(--chakra-colors-trueblue-100); color: var(--chakra-colors-trueblue-400)"), e10.insertBefore(t10, null), e10;
  }, tQ = () => {
    let e10 = document.createElement("span");
    e10.classList.add("streaming-cursor", "streaming-cursor--node-selection");
    let t10 = document.createElement("div");
    return t10.classList.add("streaming-cursor__label"), t10.setAttribute("style", "background-color: var(--chakra-colors-trueblue-100); color: var(--chakra-colors-trueblue-400)"), e10.insertBefore(t10, null), e10;
  }, tY = M.Extension.create({ name: "aiGeneration", addOptions: () => ({ provider: null }), addStorage: () => ({ generationEnabled: false }), onCreate() {
    let { provider: e10 } = this.options;
    e10 && e10.awareness && e10.awareness.on("change", () => {
      if (!e10.awareness) return;
      let t10 = false;
      for (let [n11, o2] of e10.awareness.getStates()) o2.isStreaming && n11 !== e10.awareness.clientID && (t10 = true);
      let n10 = (0, S.R)();
      (0, t$.B)(n10.getState()) !== t10 && n10.dispatch((0, t$.C)(t10));
    });
  }, addCommands() {
    return { setAIGenerationRunning: (e10) => () => (this.storage.generationEnabled = e10, this.options.provider?.awareness?.setLocalStateField("isStreaming", e10), true) };
  }, addProseMirrorPlugins() {
    let { storage: e10 } = this;
    return [new k.x({ key: new k.p("aiGeneration"), props: { decorations(t10) {
      if (!e10.generationEnabled) return W.q.empty;
      let n10 = [], o2 = t10.doc.content.size - 2, r2 = (0, M.findParentNodeClosestToPos)(t10.doc.resolve(o2), Y.U), s2 = r2 ? (0, tW.V)(t10.doc.resolve(r2.pos), -1) : null;
      return s2 && r2 && (s2 instanceof k.k ? (n10.push(W.G.widget(s2.from, tH, { key: "sal", side: 10 })), n10.push(W.G.node(r2.pos, r2.pos + r2.node.nodeSize, { class: "ai-generate-streaming-card" }))) : s2 instanceof k.C && (n10.push(W.G.widget(s2.from, tQ, { key: "sal-node", side: -1 })), n10.push(W.G.node(r2.pos, r2.pos + r2.node.nodeSize, { class: "ai-generate-streaming-card ai-generate-streaming-card--node-selection" })))), W.q.create(t10.doc, n10);
    } } })];
  } });
  var tV = e.i(977581), tJ = e.i(625878);
  let tX = new k.p("aiModifications");
  class tK {
    queuedMoveRanges = {};
    ranges = {};
    getExistingRangeId(e10, t10) {
      let n10 = (0, tJ.X)(e10, t10);
      if (!n10) return null;
      let o2 = Object.entries(this.ranges).find(([t11, o3]) => {
        let r2 = (0, tJ.X)(e10, o3);
        return !!r2 && n10.from === r2.from && n10.to === r2.to;
      });
      return o2 ? o2[0] : null;
    }
    getRangeParentCardId(e10, t10) {
      let n10 = this.ranges[t10];
      if (!n10) return null;
      let o2 = (0, tJ.X)(e10, n10);
      if (!o2) return null;
      let r2 = o2.from, s2 = e10.doc.nodeAt(r2), i2 = e10.doc.resolve(r2), a2 = s2 && (0, Y.U)(s2) ? { node: s2, pos: r2, start: i2.start, depth: i2.depth } : (0, tV.i)(i2, Y.U)[0];
      return a2 ? a2.node.attrs.id : null;
    }
    getRange(e10, t10) {
      let n10 = this.queuedMoveRanges[t10];
      if (n10) return n10;
      let o2 = this.ranges[t10];
      return o2 ? (0, tJ.X)(e10, o2) : null;
    }
    apply(e10, t10) {
      let n10 = e10.getMeta("aiModificationAction");
      n10 && "setInteractionRange" === n10.type && this.setInteractionRange(n10, t10);
      let o2 = e10.getMeta("applyingAiModification");
      if (o2) return this.handleRangeMapping(t10, e10, o2.rangeId), this;
      let r2 = e10.getMeta("appendedTransaction");
      return r2 && this.handleAppendedTransaction(t10, e10, r2), this;
    }
    handleAppendedTransaction(e10, t10, n10) {
      if (n10.getMeta("applyingAiModification")) {
        let o2 = n10.getMeta("applyingAiModification");
        o2 && this.handleRangeMapping(e10, t10, o2.rangeId);
      }
    }
    handleRangeMapping(e10, t10, n10) {
      let o2 = this.getRange(e10, n10);
      if (!o2) return void console.warn(`[AiModificationState] Could not find range for rangeId=${n10}`);
      let r2 = { from: o2.from, to: t10.mapping.map(o2.to) };
      (o2.from !== r2.to || o2.to !== r2.to) && this.enqueueMoveInstructions(n10, r2);
    }
    enqueueMoveInstructions(e10, t10) {
      this.queuedMoveRanges[e10] = t10;
    }
    flushMoveInstructionQueue(e10) {
      for (let [t10, n10] of Object.entries(this.queuedMoveRanges)) this.ranges[t10] = (0, tJ.h)(e10, n10);
      this.queuedMoveRanges = {};
    }
    setInteractionRange(e10, t10) {
      this.ranges[e10.rangeId] = e10.range;
    }
  }
  let tZ = M.Extension.create({ name: "aiModifications", onCreate() {
    this.options.document.on("afterAllTransactions", (e10) => {
      let t10 = tX.getState(this.editor.view.state);
      t10 && t10.flushMoveInstructionQueue(this.editor.view.state);
    });
  }, addProseMirrorPlugins: () => [new k.x({ key: tX, state: { init: () => new tK(), apply: (e10, t10, n10, o2) => t10.apply(e10, o2) } })], addCommands: () => ({ setInteractionRange: (e10, t10) => ({ tr: n10 }) => (n10.setMeta("aiModificationAction", { type: "setInteractionRange", rangeId: e10, range: t10 }), true) }) });
  var t0 = e.i(853081), t1 = e.i(61143), t5 = e.i(929508), t2 = e.i(402261), t8 = e.i(360137), t4 = e.i(408614), t7 = e.i(275316), t3 = e.i(285598), t6 = e.i(555999), t9 = e.i(503752), ne = e.i(305463);
  let nt = /(\+\+\+)/, nn = M.Extension.create({ name: "autocomplete", addProseMirrorPlugins() {
    let e10;
    return [(e10 = this.editor, new k.x({ key: t9.d, state: { init: () => ({ loading: false, insertedRange: null }), apply(e11, t10) {
      let n10 = e11.getMeta("autocompleteEvent");
      return n10?.type === "reset" ? { loading: false, insertedRange: null } : n10?.type === "load" ? { loading: true, insertedRange: null } : n10?.type === "insert" ? { loading: false, insertedRange: n10.range } : (0, t6.o)(e11) ? { loading: false, insertedRange: null } : t10;
    } }, props: { handleKeyDown(t10) {
      let n10 = t9.d.getState(t10.state);
      return n10?.insertedRange && e10.commands.setMeta("autocompleteEvent", { type: "reset" }), false;
    }, decorations(e11) {
      let t10 = [], n10 = t9.d.getState(e11), { selection: o2, doc: r2 } = e11, { loading: s2, insertedRange: i2 } = n10 || {};
      if (s2) {
        let e12 = W.G.widget(o2.from, () => {
          let e13 = document.createElement("span");
          return e13.className = "autocomplete-loading", e13;
        });
        t10.push(e12);
      }
      if (i2) {
        let e12;
        try {
          e12 = (0, M.findChildrenInRange)(r2, i2, (e13) => e13.isTextblock);
        } catch (t11) {
          e12 = [];
        }
        e12.forEach(({ node: e13, pos: n11 }) => {
          let o3 = Math.max(n11 + 1, i2.from), r3 = Math.min(n11 + e13.nodeSize - 1, i2.to), s3 = W.G.inline(o3, r3, { class: "autocomplete-inserted autocomplete-highlight" });
          t10.push(s3);
        });
      }
      return t10.length ? W.q.create(r2, t10) : W.q.empty;
    } } }))];
  }, addCommands: () => ({ autoOutline: () => ({ state: e10, tr: t10 }) => {
    let { selection: n10 } = e10, { $from: o2 } = n10, r2 = (0, tJ.x)(e10, o2.after());
    return !!(0, M.findParentNode)(Y.U)(n10) && !!r2 && (t10.setMeta("autocompleteEvent", { type: "load" }), true);
  }, autoComplete: () => ({ editor: e10, state: t10, tr: n10 }) => {
    let { selection: o2, doc: r2 } = t10, { from: s2 } = o2, i2 = (0, tJ.x)(t10, s2);
    if (!(t7.h.get("aiAutocomplete") && o2.empty && o2 instanceof k.k && i2)) return false;
    let a2 = (0, S.R)().getState(), l2 = (0, tj.A)(a2);
    if (!(0, t4.L)("autocomplete", l2)) return false;
    let c2 = (0, ne.x)(r2, Math.max(o2.from - 1e3, 0), o2.from), d2 = (0, t1.U)(c2).slice(-200), u2 = (0, t1.V)(d2), p2 = r2.textBetween(o2.from - 10, o2.to);
    n10.setMeta("autocompleteEvent", { type: "load" });
    let h2 = (0, t2.f)(), f2 = performance.now(), m2 = { interactionId: h2, interface: "autocomplete", inputContent: c2 };
    return (0, t5.T)(m2), (0, t0.Y)({ promptKey: "Autocomplete", variables: { text: u2 }, interactionId: h2, workspaceId: (0, e_.x)() }).then((n11) => {
      let o3 = (0, tJ.H)(t10, i2);
      if (!n11 || !o3) throw Error("No completion or insertPos");
      n11 = n11.trim();
      let r3 = { from: o3, to: o3 }, s3 = e10.chain().insertMarkdownAt(r3, n11).command(({ tr: e11 }) => {
        let t11 = (0, t3.R)(e11);
        return !t11 || (r3.to = t11.to, e11.setSelection(t11).scrollIntoView(), true);
      }), a3 = t10.doc.resolve(o3);
      a3.nodeBefore?.isText && !(p2.endsWith(" ") || p2.endsWith("\n")) && s3.insertContentAt(o3, " ", { updateSelection: false }).command(({ tr: e11 }) => (r3.to += 1, e11.setSelection(new k.k(e11.doc.resolve(r3.to))), true)), s3.setMeta("autocompleteEvent", { range: r3, type: "insert" }).run(), (0, t5._)({ ...m2, outputContent: n11, latency: performance.now() - f2, timeToComplete: performance.now() - f2 }), e10.commands.focus(), (0, t8.X)("autocomplete", l2, h2);
    }).catch((t11) => {
      console.warn("Error fetching autocomplete", t11), e10.commands.setMeta("autocompleteEvent", { type: "reset" });
    }), true;
  } }), addInputRules: () => [new M.InputRule({ find: nt, handler: ({ range: e10, chain: t10 }) => {
    t10().setTextSelection(e10).deleteSelection().autoComplete().run();
  } })] });
  var no = e.i(470645), nr = e.i(412809), ns = e.i(853361);
  let ni = M.Extension.create({ name: "buddyExtension", addProseMirrorPlugins() {
    let e10;
    return [(e10 = this.editor, new k.x({ props: { attributes: () => {
      let e11 = (0, S.R)().getState();
      return { class: (0, ns.y)("buddy-chat")(e11) ? "buddy-active" : "" };
    }, decorations: ({ doc: t10, selection: n10 }) => {
      if (!e10.isEditable) return;
      let { from: o2, to: r2 } = n10, s2 = [], i2 = (0, S.R)().getState();
      if ((0, tV.y)(e10)) return;
      let a2 = (0, nr.I)(i2)?.store.getState().editorSelection ?? null;
      if ((0, ns.y)("buddy-chat")(i2) && a2) return n10 instanceof k.k ? s2.push(W.G.inline(o2, r2, { class: (0, no.f)("is-selecting-text") })) : n10 instanceof k.C && s2.push(W.G.node(o2, r2, { class: (0, no.f)("is-selecting-node") })), W.q.create(t10, s2);
    } } }))];
  } });
  var na = e.i(768050), nl = e.i(524617), nc = e.i(712968);
  class nd extends nc.f {
    yarray;
    constructor(e10) {
      super(), this.yarray = e10, this.doc = e10.doc, this.map = /* @__PURE__ */ new Map();
      let t10 = e10.toArray();
      this.doc.transact((n10) => {
        for (let n11 = t10.length - 1; n11 >= 0; n11--) {
          let o2 = t10[n11];
          this.map.has(o2.key) ? e10.delete(n11) : this.map.set(o2.key, o2);
        }
      }), e10.observe((t11) => {
        let n10 = /* @__PURE__ */ new Map(), o2 = Array.from(t11.changes.added);
        t11.changes.deleted.forEach((e11) => {
          e11.content.getContent().forEach((e12) => {
            this.map.get(e12.key) === e12 && (this.map.delete(e12.key), n10.set(e12.key, { action: "delete", oldValue: e12.val }));
          });
        });
        let r2 = /* @__PURE__ */ new Map();
        o2.map((e11) => e11.content.getContent()).flat().forEach((e11) => {
          r2.set(e11.key, e11);
        });
        let s2 = /* @__PURE__ */ new Set(), i2 = e10.toArray();
        this.doc.transact((t12) => {
          for (let t13 = i2.length - 1; t13 >= 0 && (r2.size > 0 || s2.size > 0); t13--) {
            let o3 = i2[t13];
            if (s2.has(o3.key)) s2.delete(o3.key), e10.delete(t13, 1);
            else if (r2.get(o3.key) === o3) {
              let e11 = this.map.get(o3.key);
              if (e11) s2.add(o3.key), n10.set(o3.key, { action: "update", oldValue: e11.val, newValue: o3.val });
              else {
                let e12 = n10.get(o3.key);
                e12 && "delete" === e12.action ? n10.set(o3.key, { action: "update", newValue: o3.val, oldValue: e12.oldValue }) : n10.set(o3.key, { action: "add", newValue: o3.val });
              }
              r2.delete(o3.key), this.map.set(o3.key, o3);
            } else r2.has(o3.key) && (s2.add(o3.key), r2.delete(o3.key));
          }
        }), n10.size > 0 && this.emit("change", [n10]);
      });
    }
    [Symbol.iterator]() {
      return this.yarray[Symbol.iterator]();
    }
    values() {
      let e10 = this.yarray.length, t10 = -1;
      return { [Symbol.iterator]: () => ({ next() {
        return ++t10 === e10 ? { value: void 0, done: true } : { value: this.yarray.get(t10), done: false };
      } }) };
    }
    forEach(e10) {
      return this.yarray.forEach(e10);
    }
    set(e10, t10) {
      return this.doc.transact((n10) => {
        this.map.has(e10) && this.delete(e10), this.yarray.push([{ key: e10, val: t10 }]);
      }), t10;
    }
    delete(e10) {
      let t10 = 0;
      for (let n10 of this.yarray) {
        if (n10.key === e10) {
          this.yarray.delete(t10);
          break;
        }
        t10++;
      }
    }
    get(e10) {
      let t10 = this.map.get(e10);
      return t10 && t10.val;
    }
    has(e10) {
      return this.map.has(e10);
    }
  }
  class nu {
    name;
    run(e10) {
    }
  }
  class np extends nu {
    name = "AnnotationsYKeyValue";
    createKeyValue(e10, t10) {
      return new nd(e10.getArray(t10));
    }
    getRestoreMap(e10) {
      return e10.getMap("annotationsAbsolute");
    }
    run(e10) {
      let t10 = this.createKeyValue(e10, "annotationsAbsoluteKV");
      for (let [n10, o2] of this.getRestoreMap(e10).entries()) t10.set(n10, o2);
    }
  }
  class nh {
    static ANNOTATION_MIGRATIONS_KEY = "annotationMigrations";
    document;
    migrations = [new np()];
    annotations;
    annotationsAbsolute;
    constructor(e10) {
      this.document = e10, this.document.transact(() => {
        this.runMigrations();
      }), this.annotations = this.document.getMap("annotations"), this.annotationsAbsolute = new nd(this.document.getArray("annotationsAbsoluteKV"));
    }
    runMigrations() {
      let e10 = this.getMigrationsMap();
      for (let t10 of this.migrations) if (!this.hasRunMigration(t10.name)) try {
        t10.run(this.document), e10.set(t10.name, true);
      } catch (e11) {
      }
    }
    getMigrationsMap() {
      return this.document.getMap(nh.ANNOTATION_MIGRATIONS_KEY);
    }
    hasRunMigration(e10) {
      return this.getMigrationsMap().get(e10) || false;
    }
  }
  class nf {
    decoration;
    constructor(e10) {
      this.decoration = e10;
    }
    get id() {
      return this.decoration.type.spec.id;
    }
    get from() {
      return this.decoration.from;
    }
    get data() {
      return this.decoration.type.spec.data;
    }
    get HTMLAttributes() {
      return this.decoration.type.attrs;
    }
    toString() {
      return JSON.stringify({ id: this.id, data: this.data, from: this.from, HTMLAttributes: this.HTMLAttributes });
    }
  }
  var nm = e.i(763498), ng = e.i(921679), ny = e.i(484742), nv = e.i(437994);
  function nx(e10) {
    let t10 = [];
    for (let n10 = e10.length - 1; n10 >= 0; n10--) {
      let o2 = e10[n10];
      t10.push({ ...o2, prev: o2.next, next: o2.prev });
    }
    return t10;
  }
  class nb {
    map;
    undoQueue;
    constructor(e10) {
      this.map = e10, this.undoQueue = [];
    }
    flushUndoQueue() {
      let { undoQueue: e10 } = this;
      return this.undoQueue = [], e10;
    }
    set(e10, t10) {
      let n10 = this.map.get(e10);
      return this.undoQueue.unshift({ type: "set", key: e10, next: n10, prev: t10 }), this.map.set(e10, t10);
    }
    delete(e10) {
      let t10 = this.map.get(e10);
      return void 0 === t10 || this.undoQueue.unshift({ type: "set", key: e10, next: t10, prev: void 0 }), this.map.delete(e10);
    }
  }
  var nw = e.i(576826), nS = e.i(45954), nA = e.i(6419);
  class nM {
    options;
    decorations;
    annotations;
    map;
    restoreMap;
    refreshDecorations;
    hasChanges;
    undoableMap;
    filmstripCutData;
    cutData;
    moveInstructionMap;
    constructor(e10) {
      this.options = e10, this.decorations = W.q.empty, this.annotations = [], this.refreshDecorations = false, this.hasChanges = false, this.filmstripCutData = null, this.cutData = null, this.moveInstructionMap = {}, this.map = e10.map, this.restoreMap = e10.restoreMap, this.undoableMap = new nb(this.map);
    }
    persistRestoreMap(e10, t10 = false) {
      let n10 = { deletion: 0, relToAbs: 0, setting: 0, total: 0 }, o2 = performance.now();
      (t10 || this.hasChanges) && (this.transactYDoc(() => {
        let t11 = performance.now();
        for (let { key: e11 } of this.restoreMap) this.restoreMap.delete(e11);
        n10.deletion = performance.now() - t11, this.map.forEach(({ id: t12, pos: o3, data: r2 }) => {
          try {
            let s2 = performance.now(), i2 = this.relToAbs(e10, o3);
            n10.relToAbs += performance.now() - s2;
            let a2 = performance.now();
            this.restoreMap.set(t12, { id: t12, data: r2, absPos: i2 }), n10.setting += performance.now() - a2;
          } catch (e11) {
            console.error("[Annotations] persistRestoreMap error: ", e11.message);
          }
        });
      }), n10.total = performance.now() - o2, this.log(`[Annotations] persistRestoreMap in ${n10.total}ms`, { values: this.restoreMap.yarray.toArray(), performance: n10 }), this.hasChanges = false);
    }
    flushMoveInstructionQueue() {
      let { moveInstructionMap: e10 } = this;
      return this.moveInstructionMap = {}, Object.values(e10);
    }
    clearCutData() {
      this.cutData = null, this.filmstripCutData = null;
    }
    getAnnotationsBetween(e10, t10, n10) {
      let o2 = [];
      for (let r2 of this.map.values()) try {
        let s2 = this.relToAbs(e10, r2.pos);
        if (null === s2) continue;
        t10 <= s2 && s2 < n10 && o2.push({ id: r2.id, data: r2.data, pos: s2, relativePos: r2.pos });
      } catch (e11) {
        console.warn("[Annotations] getAnnotationsBetween error: ", e11.message);
      }
      return o2;
    }
    apply(e10, t10) {
      if ((0, t6.c)(e10)) {
        try {
          this.createDecorations(t10);
        } catch (e11) {
          console.warn(`[Annotations] handle remote change, not create decorations: ${e11.message}`);
        }
        return this;
      }
      let n10 = e10.getMeta(nm.f);
      if (n10) {
        switch (n10.type) {
          case "addAnnotation":
            this.addAnnotation(n10, t10);
            break;
          case "restoreAnnotations":
            this.restoreAnnotations(n10);
            break;
          case "clearAnnotations":
            this.clearAnnotations();
            break;
          case "deleteAnnotation":
            this.deleteAnnotation(n10.id);
            break;
          case "refreshAnnotationDecorations":
            try {
              this.createDecorations(t10);
            } catch (e11) {
              console.warn(`could not create decorations: ${e11.message}`);
            }
            break;
          case "moveAnnotations":
            this.moveAnnotations(t10, n10.toMove);
        }
        return this.hasChanges = true, this;
      }
      switch (e10.getMeta("uiEvent")) {
        case "cut":
          this.handleCutTransaction(t10, e10);
          break;
        case "paste":
          this.handlePasteTransaction(t10, e10);
      }
      let o2 = e10.getMeta("annotationEvent");
      switch (o2?.type) {
        case "split-card":
          this.handleSplitCard(t10, e10, o2);
          break;
        case "split-block":
          this.handleSplitBlock(t10, e10, o2);
          break;
        case "join-forward":
          this.handleJoinForward(t10, e10, o2);
          break;
        case "join-backward":
          this.handleJoinBackward(t10, e10, o2);
          break;
        case "update-node-attrs":
          this.handleUpdateNodeAttrs(t10, e10, o2);
          break;
        case "rearrange-cards":
          this.handleRearrangeCards(t10, e10, o2);
          break;
        case "move":
          this.handleMove(t10, e10, o2);
          break;
        case "merge-cards":
          this.handleMergeCards(t10, e10, o2);
          break;
        case "drop":
          this.handleDropAnnotations(t10, e10, o2);
          break;
        case "unwrap-node":
          this.handleUnwrapNode(t10, e10, o2);
          break;
        case "wrap-nodes":
          this.handleWrapNodes(t10, e10, o2);
          break;
        case "filmstrip-cut":
          this.handleFilmstripCut(t10, e10, o2);
          break;
        case "filmstrip-paste":
          this.handleFilmstripPaste(t10, e10, o2);
          break;
        case "grid-restructure":
          this.handleGridRestructure(t10, e10, o2);
          break;
        default:
          e10.getMeta("appendedTransaction") || (this.handleReplaceTransaction(t10, e10), this.handleReplaceAroundTransaction(t10, e10));
      }
      return e10.docChanged && (this.hasChanges = true), this.handleLocalChange(e10);
    }
    restore(e10, t10) {
      t10.forEach((t11) => {
        let { next: n10, key: o2 } = t11;
        void 0 === n10 ? this.map.delete(o2) : this.map.set(o2, { ...n10, pos: this.refreshRelativePos(e10, n10.pos) });
      }), this.persistRestoreMap(e10, true);
    }
    handleUnwrapNode(e10, t10, { pos: n10 }) {
      let o2 = t10.before.resolve(n10), r2 = o2.start(o2.depth + 1), s2 = t10.before.resolve(r2).end(), i2 = this.getAnnotationsBetween(e10, r2, s2).map(({ id: t11, relativePos: o3 }) => {
        let s3 = this.relToAbs(e10, o3);
        return null === s3 ? null : { id: t11, newPos: n10 + (s3 - r2) };
      }).filter((e11) => !!e11);
      this.log("%c[Annotations] unwrap node", "color: green", { tr: t10, pos: n10, start: r2, end: s2, toMove: i2 }), i2.length > 0 && this.enqueueMoveInstructions(i2);
    }
    handleWrapNodes(e10, t10, { start: n10, end: o2, level: r2 }) {
      let s2 = this.getAnnotationsBetween(e10, n10, o2).map(({ id: e11, pos: t11 }) => ({ id: e11, newPos: t11 + r2 })).filter((e11) => !!e11);
      this.log("%c[Annotations] wrap nodes", "color: green", { tr: t10, start: n10, end: o2, toMove: s2 }), s2.length > 0 && this.enqueueMoveInstructions(s2);
    }
    handleMergeCards(e10, t10, { insertPos: n10, contentPos: o2 }) {
      let r2 = t10.before.nodeAt(o2);
      if (!r2) return void console.error("[AnnotationState] trying to merge cards, but cannot resolve content wrapper");
      let s2 = this.getAnnotationsBetween(e10, o2, o2 + r2.nodeSize).map(({ id: e11, pos: t11 }) => ({ id: e11, newPos: n10 + (t11 - o2 - 1) }));
      this.log("%c[Annotations] merge cards", "color: green", { transaction: t10, insertPos: n10, contentPos: o2, toMove: s2 }), s2.length > 0 && this.enqueueMoveInstructions(s2);
    }
    handleRearrangeCards(e10, t10, { rearrangedCardPositions: n10, contentMapping: o2 }) {
      let r2 = (0, Q.t)(t10.doc), s2 = (0, Q.t)(t10.before);
      if (!r2 || !s2) return;
      let i2 = [], a2 = false;
      for (let { node: l2, pos: c2 } of s2) {
        let s3 = r2.find(({ node: e11 }) => e11.attrs.id === l2.attrs.id);
        (s3 || o2) && (o2 || c2 !== s3?.pos || t10.getMeta("rearrangeCards") || 0 !== n10.length) && i2.push(...this.getAnnotationsBetween(e10, c2, c2 + l2.nodeSize).flatMap(({ id: e11, pos: t11 }) => {
          let r3 = o2?.mapResult(t11);
          return r3?.deleted ? (this.undoableMap.delete(e11), a2 = true, []) : !s3 || o2 && 0 === n10.length && r3?.pos === t11 ? [] : [{ id: e11, newPos: s3.pos + ((r3?.pos ?? t11) - (o2?.map(c2) ?? c2)) }];
        }));
      }
      this.log("%c[Annotations] rearrange cards", "color: green", { transaction: t10, rearrangedCardPositions: n10, toMove: i2 }), i2.length > 0 && this.enqueueMoveInstructions(i2), a2 && requestAnimationFrame(() => this.writeUndoStack(e10));
    }
    handleMove(e10, t10, { insertPos: n10, insertPosRaw: o2, pos: r2, end: s2 }) {
      let i2 = this.getAnnotationsBetween(e10, r2, s2).map(({ id: e11, pos: t11 }) => ({ id: e11, newPos: n10 + (t11 - r2) })), a2 = this.getAnnotationsBetween(e10, Math.min(o2, s2), Math.max(o2, r2)).map(({ id: e11, pos: n11 }) => ({ id: e11, newPos: t10.mapping.map(n11) }));
      this.log("%c[Annotations] move", "color: green", { transaction: t10, insertPos: n10, insertPosRaw: o2, pos: r2, end: s2, annotationsInCard: i2, jumpedAnnotations: a2 });
      let l2 = [...i2, ...a2];
      l2.length > 0 && this.enqueueMoveInstructions(l2);
    }
    handleUpdateNodeAttrs(e10, t10, { pos: n10 }) {
      let o2 = t10.doc.nodeAt(n10);
      if (!o2) return;
      let r2 = this.getAnnotationsBetween(e10, n10, n10 + o2.nodeSize).map(({ id: e11, pos: t11 }) => ({ id: e11, newPos: t11 }));
      this.log("%c[Annotations] update node attrs", "color: green", { transaction: t10, pos: n10, toMove: r2 }), r2.length > 0 && this.enqueueMoveInstructions(r2);
    }
    handleJoinBackward(e10, t10, { atBeginning: n10, joinPos: o2 }) {
      if (!n10) return;
      let r2 = t10.before.resolve(o2), s2 = t10.before.resolve(r2.before()), i2 = s2.nodeBefore, a2 = s2.nodeAfter;
      if (!i2 || !a2) return;
      let l2 = s2.pos + a2.nodeSize, c2 = s2.pos - i2.nodeSize, d2 = e10.selection.from;
      this.log("%c[Annotations] join backward", "color: green", { transaction: t10, prevBlock: i2, nextBlock: a2, nextBlockPos: s2.pos, nextBlockEnd: l2, prevBlockPos: c2, joinPoint: d2 });
      let u2 = this.getAnnotationsBetween(e10, s2.pos, l2);
      0 === u2.length ? this.enqueueRefreshDecorations() : 0 === a2.content.size ? (u2.forEach(({ id: e11 }) => this.undoableMap.delete(e11)), requestAnimationFrame(() => {
        this.writeUndoStack(e10);
      })) : this.enqueueMoveInstructions(u2.map(({ id: e11, pos: t11 }) => {
        let n11 = Math.max(t11 - s2.pos - 1, 0);
        return { id: e11, newPos: (0 === i2.content.size ? c2 : d2) + n11 };
      }));
    }
    handleJoinForward(e10, t10, { atEnd: n10, joinPos: o2 }) {
      if (!n10) return;
      let r2 = t10.before.resolve(o2), { pos: s2, node: i2 } = (0, tV.i)(r2, (e11) => e11.isBlock)[0], a2 = t10.before.resolve(r2.after()), l2 = a2.nodeAfter;
      if (!l2) return;
      let c2 = a2.pos + l2.nodeSize;
      this.log("%c[Annotations] join forward", "color: green", { sel: e10.selection, prevBlock: i2, transaction: t10, deleteAnnotations: !!l2.isAtom, joinPos: r2.pos, prevBlockPos: s2, nextBlockPos: a2.pos, nextBlock: l2 });
      let d2 = this.getAnnotationsBetween(e10, s2, s2 + i2.nodeSize), u2 = this.getAnnotationsBetween(e10, a2.pos, c2);
      if (0 === u2.length && 0 === d2.length) return void this.enqueueRefreshDecorations();
      let p2 = (t11) => {
        t11.forEach(({ id: e11 }) => this.undoableMap.delete(e11)), requestAnimationFrame(() => {
          this.writeUndoStack(e10);
        });
      };
      l2.isAtom && i2.content.size > 0 ? p2(u2) : 0 === i2.content.size ? p2(d2) : this.enqueueMoveInstructions(u2.map(({ id: e11, pos: t11 }) => {
        let n11 = Math.max(t11 - a2.pos - 1, 0);
        return { id: e11, newPos: (0 === i2.content.size ? s2 : o2) + n11 };
      }));
    }
    handleSplitBlock(e10, t10, { splitPos: n10, atBeginning: o2 }) {
      let r2 = t10.before.resolve(n10), { pos: s2, node: i2 } = (0, tV.i)(r2, (e11) => e11.isBlock)[0], { $from: a2 } = e10.selection, l2 = (0, tV.i)(a2, (e11) => e11.isBlock)[0];
      if (o2) {
        let t11 = this.getAnnotationsBetween(e10, s2, s2 + i2.nodeSize).map(({ id: e11, pos: t12 }) => ({ id: e11, newPos: l2.pos + (t12 - s2) }));
        t11.length > 0 ? this.enqueueMoveInstructions(t11) : this.enqueueRefreshDecorations();
        return;
      }
      let c2 = this.getAnnotationsBetween(e10, n10, s2 + i2.nodeSize).map(({ id: e11, pos: t11 }) => {
        let o3 = t11 - n10;
        return { id: e11, newPos: l2.pos + (0 === o3 ? o3 : o3 + 1) };
      });
      c2.length > 0 ? this.enqueueMoveInstructions(c2) : this.enqueueRefreshDecorations(), this.log("%c[Annotations] split block", "color: green", { sel: e10.selection, transaction: t10, splitPos: n10, toMove: c2, $before: r2 });
    }
    handleSplitCard(e10, t10, n10) {
      let { splitPos: o2 } = n10, r2 = t10.before.resolve(o2), s2 = (0, tV.i)(r2, Y.U)[0];
      if (!s2) return;
      let i2 = s2.pos, a2 = s2.pos + s2.node.nodeSize, l2 = this.getAnnotationsBetween(e10, i2, a2).map(({ id: e11, pos: n11 }) => ({ id: e11, newPos: n11 === o2 ? t10.mapping.map(n11 + 1) - 1 : t10.mapping.map(n11) }));
      this.log("%c[Annotations] split card", "color: green", { transaction: t10, splitPos: o2, parentEnd: a2, toMove: l2 }), this.enqueueMoveInstructions(l2);
    }
    handlePasteTransaction(e10, t10) {
      if (!this.cutData && !this.filmstripCutData) return;
      let n10 = t10.steps.find((e11) => "replace" === e11.jsonID);
      if (!n10) return;
      let { from: o2, to: r2, slice: { openStart: s2 } } = n10, i2 = e10.doc.resolve(n10.from), a2 = r2 === o2 ? o2 : o2 + 1, l2 = null == i2.nodeBefore && i2.parent.isBlock, c2 = !s2 || l2;
      if (this.log("%c[Annotations] paste transaction", "color: green", { transaction: t10, insertPos: o2, resolved: i2, isPasteBeginning: l2, pasteType: this.cutData ? "cut" : "filmstrip-cut" }), this.cutData) {
        let e11 = this.cutData;
        this.cutData = null;
        let t11 = e11.toMove.map(({ id: e12, offset: t12 }) => ({ id: e12, newPos: a2 + (c2 ? t12 : Math.max(0, t12)) }));
        t11 && t11.length > 0 && (this.log("[Annotations] paste from cut final move", t11), this.enqueueMoveInstructions(t11));
      } else if (this.filmstripCutData) {
        let n11 = this.filmstripCutData;
        this.filmstripCutData = null;
        let o3 = a2 - 1;
        for (; o3 < e10.doc.nodeSize; ) {
          let t11 = e10.doc.nodeAt(o3);
          if (t11 && (0, Y.U)(t11)) break;
          o3++;
        }
        let r3 = this.getMoveInstructionsForFilmstripPaste(t10, n11, o3);
        r3 && r3.length > 0 && (this.log("[Annotations] paste from filmstrip cut final move", r3), this.enqueueMoveInstructions(r3));
      }
    }
    getMoveInstructionsForFilmstripPaste(e10, t10, n10) {
      if (!t10) return;
      let o2 = (0, M.findChildren)(e10.doc, Y.U);
      if (!o2) return;
      let r2 = e10.doc.resolve(n10).depth, s2 = o2.filter(({ pos: t11 }) => e10.doc.resolve(t11).depth === r2), i2 = s2.findIndex((e11) => e11.pos === n10);
      if (-1 === i2) return;
      let a2 = s2.slice(i2);
      return t10.flatMap(({ cardIndex: e11, annotations: t11 }) => t11.map(({ id: t12, offset: n11 }) => {
        let o3 = a2[e11];
        if (o3) return { id: t12, newPos: o3.pos + n11 };
      }).filter((e12) => !!e12));
    }
    handleFilmstripPaste(e10, t10, n10) {
      if (!this.cutData && !this.filmstripCutData) return;
      let { insertPos: o2 } = n10;
      if (this.cutData) {
        let e11 = this.cutData;
        this.cutData = null;
        let n11 = e11.toMove.map(({ id: e12, offset: t11 }) => ({ id: e12, newPos: o2 + t11 }));
        n11 && n11.length > 0 && (this.log("[Annotations] filmstripPaste from cut final move", { tr: t10, cutData: e11, moveInstructions: n11 }), this.enqueueMoveInstructions(n11));
      } else if (this.filmstripCutData) {
        let e11 = this.filmstripCutData;
        this.filmstripCutData = null;
        let n11 = this.getMoveInstructionsForFilmstripPaste(t10, e11, o2);
        n11 && n11.length > 0 && (this.log("%c[Annotations] filmstripPaste from filmstrip cut final move", "color: green", { tr: t10, filmstripCutData: e11, moveInstructions: n11 }), this.enqueueMoveInstructions(n11));
      }
    }
    handleFilmstripCut(e10, t10, n10) {
      this.cutData = null, this.filmstripCutData = n10.deleted.map(({ cardIndex: n11, pos: o2 }) => {
        let r2 = t10.before.resolve(o2), s2 = o2 + r2.nodeAfter.nodeSize;
        return { cardIndex: n11, annotations: this.getAnnotationsBetween(e10, o2, s2).map(({ id: e11, pos: t11 }) => ({ id: e11, offset: t11 - o2 })) };
      }), this.log("%c[Annotations] filmstripCut", "color: green", { tr: t10, filmstripCutData: this.filmstripCutData });
    }
    handleCutTransaction(e10, t10) {
      let n10 = t10.steps.find((e11) => "replace" === e11.jsonID);
      if (!n10) return;
      this.filmstripCutData = null;
      let { from: o2, to: r2 } = n10, s2 = e10.doc.resolve(o2), i2 = null == s2.nodeAfter && null == s2.nodeBefore && s2.parent.isBlock, a2 = this.getAnnotationsBetween(e10, o2 - !!i2, r2), l2 = a2.map((e11) => ({ id: e11.id, offset: e11.pos - o2 }));
      this.cutData = { slice: n10.slice, toMove: l2 }, this.log("%c[Annotations] cut transaction", "color:green", { isWholeBlock: i2, resolved: s2, transaction: t10, annotations: a2, moveData: l2 });
    }
    handlePrependContentToBlock(e10, t10) {
      let n10 = t10.steps.find((e11) => "replace" === e11.jsonID);
      if (!n10) return;
      let { from: o2 } = n10, r2 = t10.before.resolve(o2);
      if (!r2.nodeAfter) return;
      let s2 = this.getAnnotationsBetween(e10, o2, o2 + r2.nodeAfter.nodeSize).map(({ id: e11, pos: n11 }) => ({ id: e11, newPos: n11 === o2 ? t10.mapping.map(n11 + 1) - 1 : t10.mapping.map(n11) }));
      s2.length > 0 && (this.log("%c[Annotations] replace transaction - prepend content", "color:green", { tr: t10, annotationsToMove: s2 }), this.enqueueMoveInstructions(s2));
    }
    handleReplaceTransaction(e10, t10) {
      let n10 = t10.steps.find((e11) => "replace" === e11.jsonID);
      if (!n10) return;
      let { from: o2, to: r2 } = n10, s2 = t10.before.resolve(o2), i2 = t10.before.resolve(r2), a2 = s2.parent !== i2.parent, l2 = 0 == n10.slice.content.size, c2 = 0 === s2.parentOffset && r2 >= o2 + s2.parent.nodeSize - 2, d2 = c2 && l2;
      if (0 === i2.parentOffset && i2.depth === s2.depth + 1 && i2.pos - s2.pos == 1) return this.handlePrependContentToBlock(e10, t10);
      let u2 = false;
      if (a2) {
        let n11 = [...d2 ? [] : this.getAnnotationsBetween(e10, o2 - s2.parentOffset - 1, o2).map(({ id: e11, pos: t11 }) => ({ id: e11, newPos: t11 })), ...i2.nodeAfter ? this.getAnnotationsBetween(e10, r2, r2 + i2.nodeAfter.nodeSize + 1).map(({ id: e11, pos: n12 }) => ({ id: e11, newPos: t10.mapping.map(n12) })) : []];
        this.log("[Annotations] multiline to move", n11), n11.length > 0 && (u2 = true, this.enqueueMoveInstructions(n11));
      }
      let p2 = this.getAnnotationsBetween(e10, o2 - (d2 || a2 && 0 === s2.parentOffset ? 1 : 0), r2);
      p2.length > 0 && (u2 = true, this.log("[Annotations] to delete", p2), p2.forEach((e11) => {
        this.undoableMap.delete(e11.id);
      })), u2 && (this.log("%c[Annotations] replace transaction", "color:green", { tr: t10, annotationsToDelete: p2, isWholeBlock: d2, isMultiline: a2, replacingEntireFromBlock: c2, replacingWithNothing: l2 }), requestAnimationFrame(() => {
        this.writeUndoStack(e10);
      }));
    }
    handleReplaceAroundTransaction(e10, t10) {
      let n10 = (0, ny.default)(t10.steps.filter((e11) => "replaceAround" === e11.jsonID), ({ from: t11, to: n11 }) => this.getAnnotationsBetween(e10, t11, n11)), o2 = (0, nv.default)(n10, (e11) => e11.id).map(({ id: e11, pos: n11 }) => ({ id: e11, newPos: t10.mapping.map(n11) }));
      return o2.length > 0 && this.log("%c[Annotations] replaceAround transaction", "color:green", { tr: t10, moveInsturctions: o2 }), 0 !== o2.length && (this.enqueueMoveInstructions(o2), true);
    }
    clearAnnotations() {
      this.transactYDoc(() => {
        this.map.forEach((e10, t10) => {
          this.map.delete(t10);
        });
      });
    }
    restoreAnnotations(e10) {
      this.log("%c[Annotations] restoreAnnotations", "color: green", e10);
      let { toRestore: t10 } = e10;
      this.clearAnnotations(), this.enqueueMoveInstructions(t10.flatMap(({ absPos: e11, id: t11 }) => null == e11 ? [] : [{ id: t11, newPos: e11 }]));
    }
    addAnnotation(e10, t10) {
      this.log("%c[Annotations] addAnnotation", "color: green", e10);
      let { pos: n10, id: o2, data: r2 } = e10, s2 = this.absToRel(t10, n10);
      this.map.set(o2, { id: o2, pos: s2, data: r2 });
    }
    deleteAnnotation(e10) {
      this.log("%c[Annotations] deleteAnnotation", "color: green", e10), this.map.delete(e10);
    }
    moveAnnotations(e10, t10) {
      let { map: n10 } = this;
      this.log("%c[Annotations] moveAnnotations", "color: green", t10), this.transactYDoc(() => {
        t10.forEach(({ id: t11, newPos: o2 }) => {
          let r2 = n10.get(t11) || { id: t11 };
          this.undoableMap.set(t11, { ...r2, pos: this.absToRel(e10, o2) });
        });
      }), this.writeUndoStack(e10);
    }
    writeUndoStack(e10) {
      let t10 = r.R.getState(e10).undoManager;
      if (0 === t10.undoStack.length) return;
      let n10 = this.undoableMap.flushUndoQueue();
      if (0 === n10.length) return;
      let o2 = t10.undoStack[t10.undoStack.length - 1], s2 = "annotations", i2 = o2.meta.get(s2) || [];
      i2.length > 0 && this.log("[Annotations] existing undo stack", { existing: i2, toWrite: n10, stack: t10.undoStack });
      let a2 = [...n10, ...i2];
      o2.meta.set(s2, a2), this.log("[Annotations] writing to undo stack", a2);
    }
    handleGridRestructure(e10, t10, n10) {
      let { moved: o2, deleted: r2, remapFrom: s2, remapTo: i2, extraRemap: a2 = [] } = n10, l2 = /* @__PURE__ */ new Set(), c2 = [], d2 = r2.flatMap(({ from: t11, to: n11 }) => this.getAnnotationsBetween(e10, t11, n11));
      d2.length > 0 && (d2.forEach(({ id: e11 }) => {
        l2.add(e11), this.undoableMap.delete(e11);
      }), requestAnimationFrame(() => {
        this.writeUndoStack(e10);
      })), o2.forEach(({ from: t11, to: n11, newFrom: o3 }) => {
        this.getAnnotationsBetween(e10, t11, n11).forEach(({ id: e11, pos: n12 }) => {
          l2.has(e11) || (l2.add(e11), c2.push({ id: e11, newPos: o3 + (n12 - t11) }));
        });
      }), [{ from: s2, to: i2 }, ...a2].forEach(({ from: n11, to: o3 }) => this.getAnnotationsBetween(e10, n11, o3).forEach(({ id: e11, pos: n12 }) => {
        l2.has(e11) || (l2.add(e11), c2.push({ id: e11, newPos: t10.mapping.map(n12) }));
      })), this.log("%c[Annotations] grid restructure", "color: green", { transaction: t10, event: n10, annotationsToDelete: d2, toMove: c2 }), c2.length > 0 ? this.enqueueMoveInstructions(c2) : this.enqueueRefreshDecorations();
    }
    createDecorations(e10) {
      let { map: t10 } = this.options, n10 = (0, nw.T)(e10.doc);
      this.refreshDecorations = false;
      let o2 = [], r2 = [];
      t10.forEach((t11, n11) => {
        let s2 = (0, tJ.H)(e10, t11.pos);
        if (null == s2) return;
        let i2 = e10.doc.nodeAt(s2);
        i2 && (i2?.isInline ? o2.push(W.G.inline(s2, s2 + 1, { class: "debug-comment-cursor" })) : o2.push(W.G.node(s2, s2 + i2.nodeSize, { class: "debug-comment-block" }))), r2.push({ id: n11, data: t11.data, relativePos: t11.pos, pos: s2 });
      }), e10.doc.descendants((t11, s2, i2) => {
        if (s2 > 0 && !(0, nA.J)(i2, n10) && !(0, nA.J)(t11, n10)) return false;
        let a2 = r2.filter((e11) => e11.pos >= s2 && e11.pos < s2 + t11.nodeSize), l2 = (0, V.Z)(t11) || (0, V.R)(t11) || (0, V.T)(t11) || (0, nA.P)(t11) || (0, nA.s)(t11) || (0, nS.E)(t11) || (0, nA.b)(t11) || (0, nA.G)(t11);
        return n10 && l2 && (a2 = a2.filter((n11) => {
          if (n11.pos === s2) return true;
          if (!(0, V.T)(t11)) return false;
          let o3 = e10.doc.nodeAt(n11.pos);
          return null != o3 && (0, V.X)(o3) && e10.doc.resolve(n11.pos).parent === t11;
        })), a2.forEach(({ id: e11, data: n11 }) => {
          o2.push(W.G.node(s2, s2 + t11.nodeSize, {}, { isAnnotation: true, id: e11, data: n11 }));
        }), !(0, nA.T)(t11);
      }), this.decorations = W.q.create(e10.doc, o2), this.annotations = r2;
    }
    handleDropAnnotations(e10, t10, n10) {
      let { dragging: { origNodePos: o2, inBlock: r2, inCard: s2 }, droppedBlockPos: i2 } = n10, a2 = [];
      r2.forEach((e11) => {
        let t11 = e11.pos - o2;
        a2.push({ id: e11.id, newPos: i2 + t11 });
      }), this.getAnnotationsBetween(e10, i2, i2 + 1).filter((e11) => !a2.find((t11) => t11.id === e11.id)).forEach((e11) => {
        a2.push({ id: e11.id, newPos: t10.mapping.map(e11.pos) });
      }), s2.filter((e11) => !a2.find((t11) => t11.id === e11.id)).forEach((e11) => {
        let n11 = t10.mapping.map(e11.pos);
        a2.push({ newPos: n11, id: e11.id });
      }), this.log("%c[Annotations] handleDropAnnotations", "color: green", { action: n10, tr: t10, toMove: a2 }), a2.length > 0 && this.enqueueMoveInstructions(a2);
    }
    handleLocalChange(e10) {
      let t10 = [...this.decorations.find(void 0, void 0, (e11) => e11.isAnnotation && this.moveInstructionMap[e11.id])], n10 = this.decorations.remove((0, ng.default)(t10)).map(e10.mapping, e10.doc).add(e10.doc, t10);
      return this.decorations = n10, this;
    }
    absToRel(e10, t10) {
      let n10 = (0, tJ.x)(e10, t10);
      if (!n10) throw Error("Y.State non initialized");
      return n10;
    }
    relToAbs(e10, t10) {
      return (0, tJ.H)(e10, t10);
    }
    refreshRelativePos(e10, t10) {
      let { doc: n10, type: o2, binding: s2 } = r.d.getState(e10), i2 = (0, J.q)(n10, o2, t10, s2.mapping);
      return (0, J.f)(i2, o2, s2.mapping);
    }
    enqueueMoveInstructions(e10) {
      e10.forEach((e11) => {
        this.moveInstructionMap[e11.id] && console.error(`[AnnotationState] trying to enqueue two move instructions for annotation with targetId=${e11.id}`), this.moveInstructionMap[e11.id] = e11;
      });
    }
    enqueueRefreshDecorations() {
      this.refreshDecorations = true;
    }
    transactYDoc(e10) {
      this.options.document.transact(e10);
    }
    log(...e10) {
      t7.h.get("debugComments") ? console.log(...e10) : console.debug(...e10);
    }
  }
  let nk = M.Extension.create({ name: "annotation", addStorage: () => ({ document: null, onAfterAllTransactions: null, annotationMap: null, onAnnotationMapChange: null, undoManager: null, onStackItemPopped: null, registerUndoListenerTimeout: null }), onCreate() {
    let e10 = (...e11) => {
      t7.h.get("debugComments") ? console.log(...e11) : console.debug(...e11);
    }, t10 = () => {
      let t11 = nm.f.getState(this.editor.view.state), n11 = t11.flushMoveInstructionQueue();
      n11.length > 0 ? (e10("%c[Annotations] afterAllTransactions handling queued moves", "color:pink", n11), this.editor.commands.moveAnnotations(n11)) : t11.refreshDecorations && (e10("%c[Annotations] afterAllTransactions refreshDecorations", "color:pink"), queueMicrotask(() => {
        this.editor.commands.refreshDecorations();
      }));
    };
    this.options.document.on("afterAllTransactions", t10), this.storage.document = this.options.document, this.storage.onAfterAllTransactions = t10;
    let n10 = nm.f.getState(this.editor.state);
    window.gammaAnnotations = n10;
    let o2 = r.R.getState(this.editor.state).undoManager, s2 = (e11) => {
      let t11 = e11.stackItem.meta.get("annotations");
      if (!t11) return void n10.persistRestoreMap(this.editor.state, true);
      let { undoStack: r2, redoStack: s3 } = o2;
      "undo" === e11.type && s3.length > 0 ? s3[s3.length - 1].meta.set("annotations", nx(t11)) : "redo" === e11.type && r2.length > 0 && r2[r2.length - 1].meta.set("annotations", nx(t11)), n10.restore(this.editor.state, t11);
    };
    this.storage.undoManager = o2, this.storage.onStackItemPopped = s2, this.storage.registerUndoListenerTimeout = setTimeout(() => {
      o2.on("stack-item-popped", s2), this.storage.registerUndoListenerTimeout = null;
    }, 0);
    let i2 = (0, N.default)(() => {
      e10("[Annotations] map observe -> resfreshDecorations"), this.editor.commands.refreshDecorations();
    });
    n10.map.observe(i2), this.storage.annotationMap = n10.map, this.storage.onAnnotationMapChange = i2, this.editor.commands.refreshDecorations();
  }, onDestroy() {
    let { undoManager: e10, onStackItemPopped: t10, registerUndoListenerTimeout: n10, document: o2, onAfterAllTransactions: r2, annotationMap: s2, onAnnotationMapChange: i2 } = this.storage;
    n10 && clearTimeout(n10), e10 && t10 && e10.off("stack-item-popped", t10), o2 && r2 && o2.off("afterAllTransactions", r2), s2 && i2 && (s2.unobserve(i2), i2.cancel()), this.storage.document = null, this.storage.onAfterAllTransactions = null, this.storage.annotationMap = null, this.storage.onAnnotationMapChange = null, this.storage.undoManager = null, this.storage.onStackItemPopped = null, this.storage.registerUndoListenerTimeout = null;
  }, addCommands: () => ({ restoreAnnotations: (e10) => ({ dispatch: t10, tr: n10 }) => (t10 && (n10.setMeta(nm.f, { type: "restoreAnnotations", toRestore: Object.values(e10) }), t10(n10)), true), wrapWithAnnotations: (e10, t10) => ({ state: n10, tr: o2, dispatch: r2 }) => {
    let s2 = n10.schema.nodes[e10], { $from: i2, $to: a2 } = n10.selection, l2 = i2.blockRange(a2), c2 = l2 && (0, nl.H)(l2, s2, t10);
    if (!c2 || !l2) return false;
    let { start: d2, end: u2 } = l2;
    return !r2 || (o2.wrap(l2, c2).setMeta("annotationEvent", { type: "wrap-nodes", start: d2, end: u2, level: 1 }).scrollIntoView(), true);
  }, moveAnnotations: (e10) => ({ dispatch: t10, tr: n10 }) => (t10 && (n10.setMeta(nm.f, { type: "moveAnnotations", toMove: e10 }), t10(n10)), true), clearAnnotations: () => ({ dispatch: e10, tr: t10 }) => (e10 && (t10.setMeta(nm.f, { type: "clearAnnotations" }), e10(t10)), true), refreshDecorations: () => ({ dispatch: e10, tr: t10 }) => (e10 && (t10.setMeta(nm.f, { type: "refreshAnnotationDecorations" }), e10(t10)), true), addAnnotation: ({ pos: e10, id: t10, data: n10 }) => ({ dispatch: o2, state: r2 }) => (o2 && r2.tr.setMeta(nm.f, { type: "addAnnotation", id: t10, data: n10, pos: e10 }), true), deleteAnnotation: (e10) => ({ dispatch: t10, state: n10 }) => (t10 && n10.tr.setMeta(nm.f, { type: "deleteAnnotation", id: e10 }), true) }), addProseMirrorPlugins() {
    var e10;
    let t10, { document: n10, onUpdate: o2 } = this.options, r2 = new nh(n10);
    return [(e10 = { document: n10, editor: this.editor, map: r2.annotations, restoreMap: r2.annotationsAbsolute, onUpdate: o2 }, t10 = (0, N.default)((e11) => {
      nm.f.getState(e11.state).persistRestoreMap(e11.state);
    }, 500), new k.x({ key: nm.f, state: { init: () => new nM(e10), apply: (e11, t11, n11, o3) => t11.apply(e11, o3) }, view: () => ({ update(e11) {
      t10(e11);
    } }), props: { transformPasted(t11) {
      let n11 = this.getState(e10.editor.state), o3 = t11.content.firstChild?.attrs.docId;
      return o3 && o3 !== e10.editor.gammaDocId && n11.clearCutData(), t11;
    }, handleDOMEvents: { copy(e11) {
      return this.getState(e11.state).clearCutData(), false;
    } }, decorations(t11) {
      let { decorations: n11, annotations: o3 } = this.getState(t11);
      return e10.onUpdate && e10.onUpdate(n11.find().map((e11) => new nf(e11)), o3), n11;
    } } }))];
  } });
  var nC = e.i(318258);
  let nE = M.Extension.create({ name: "draftComments", addCommands: () => ({ removeDraftComments: (e10) => ({ dispatch: t10, tr: n10 }) => {
    if (t10) {
      let o2 = { type: "removeDraftComment", comments: Array.isArray(e10) ? e10 : [e10] };
      n10.setMeta(nC.d, o2), t10(n10);
    }
    return true;
  }, createDraftComment: (e10) => ({ dispatch: t10, tr: n10 }) => (t10 && (n10.setMeta(nC.d, { type: "createDraftComment", comment: e10 }), t10(n10)), true) }), addProseMirrorPlugins: () => [(0, nC.k)()] });
  var nI = e.i(256266);
  let nT = new k.p("mobileAnnotationPluginKey");
  class nj {
    pos = null;
    lastTap = null;
    touchStart = null;
    apply(e10, t10) {
      let n10 = e10.getMeta(nT);
      if (n10 && "setPos" in n10) this.pos = n10.setPos;
      else if (this.pos && e10.docChanged) {
        let t11 = e10.mapping.mapResult(this.pos.pos, 1), n11 = e10.mapping.map(this.pos.end, -1), o2 = t11.deleted ? null : e10.doc.nodeAt(t11.pos);
        this.pos = o2 && t11.pos + o2.nodeSize === n11 ? { ...this.pos, pos: t11.pos, end: n11 } : null;
      }
      return this;
    }
  }
  let nR = (e10, t10) => Math.hypot(e10.clientX - t10.clientX, e10.clientY - t10.clientY), nD = (e10) => ({ time: Date.now(), clientX: e10.clientX, clientY: e10.clientY, pageX: e10.pageX, pageY: e10.pageY }), nP = M.Extension.create({ name: "mobileAnnotation", addCommands: () => ({ setMobileAddBlockComment: (e10) => ({ dispatch: t10, tr: n10, view: o2 }) => {
    if (!t10) return false;
    if (null === e10) return n10.setMeta(nT, { setPos: null }), t10(n10), true;
    let { clientX: r2, clientY: s2, pageX: i2, pageY: a2 } = e10, l2 = o2.posAtCoords({ left: r2, top: s2 });
    if (null === l2) return true;
    let c2 = (0, nA.i)(l2.inside, o2);
    return !!c2 && (n10.setMeta(nT, { setPos: { pos: c2.pos, end: c2.end, pageX: i2, pageY: a2 } }), t10(n10), true);
  } }), addProseMirrorPlugins() {
    var e10;
    return [(e10 = this.editor, new k.x({ key: nT, state: { init: () => new nj(), apply: (e11, t10, n10, o2) => t10.apply(e11, o2) }, props: { attributes: () => (0, nI.r)() ? { style: "touch-action: manipulation" } : {}, handleDOMEvents: { touchstart(e11, t10) {
      if (!(0, nI.r)()) return false;
      let n10 = nT.getState(e11.state);
      return 1 !== t10.touches.length || t10.target instanceof Element && t10.target?.closest?.("[data-comments-wrapper]") ? (n10.touchStart = null, n10.lastTap = null) : n10.touchStart = nD(t10.touches[0]), false;
    }, touchmove(e11, t10) {
      if (!(0, nI.r)()) return false;
      let n10 = nT.getState(e11.state);
      return !!n10.touchStart && ((1 !== t10.touches.length || nR(n10.touchStart, nD(t10.touches[0])) > 12) && (n10.touchStart = null, n10.lastTap = null), false);
    }, touchcancel(e11) {
      if (!(0, nI.r)()) return false;
      let t10 = nT.getState(e11.state);
      return t10.touchStart = null, t10.lastTap = null, false;
    }, touchend(t10, n10) {
      if (!(0, nI.r)()) return false;
      let o2 = nT.getState(t10.state), r2 = o2.touchStart;
      if (o2.touchStart = null, !r2 || 1 !== n10.changedTouches.length || n10.touches.length > 0) return o2.lastTap = null, false;
      let s2 = nD(n10.changedTouches[0]);
      if (s2.time - r2.time > 500 || nR(r2, s2) > 12) return o2.lastTap = null, false;
      let i2 = o2.lastTap;
      return null !== i2 && s2.time - i2.time <= 350 && 40 >= nR(i2, s2) ? (o2.lastTap = null, e10.commands.setMobileAddBlockComment({ clientX: s2.clientX, clientY: s2.clientY, pageX: s2.pageX, pageY: s2.pageY }), n10.preventDefault(), true) : (o2.lastTap = s2, false);
    } }, decorations(e11) {
      let t10 = nT.getState(e11).pos;
      if (null === t10) return W.q.empty;
      let n10 = W.G.node(t10.pos, t10.end, {}, { isMobileAnnotation: true, type: "show-buttons", pageX: t10.pageX, pageY: t10.pageY });
      return W.q.create(e11.doc, [n10]);
    } } }))];
  } });
  var nO = e.i(616820);
  let n_ = M.Extension.create({ name: "BlockHover", addProseMirrorPlugins() {
    return [(0, nO.P)(this.editor)];
  } });
  e.s(["f", 0, n_], 480102);
  let nz = new k.p("agentCaret"), nL = () => {
    let e10 = (0, er.c)(document.createElement("span"));
    return e10.classList.add("collaboration-cursor__caret", "agent-caret"), e10.setAttribute("data-testid", "ai-typing-caret"), e10;
  }, nN = (e10, t10) => !!e10 && e10.length === t10.length && e10.every((e11, n10) => e11 === t10[n10]), nU = (e10, t10) => {
    let n10 = Object.fromEntries(t10.map((e11) => [e11, null])), o2 = new Set(t10);
    return e10.descendants((e11) => {
      let t11;
      if (0 === o2.size) return false;
      let r2 = (0, Y.U)(e11) ? e11.attrs.id : null;
      return r2 && o2.has(r2) ? (n10[r2] = (t11 = [], e11.descendants((e12) => {
        if (e12.isTextblock) {
          let n11 = e12.textContent.trim();
          n11.length > 0 && t11.push(n11);
        }
        return true;
      }), t11.length > 0 ? t11.join("\0") : null), o2.delete(r2), true) : !e11.isTextblock;
    }), n10;
  }, nB = M.Extension.create({ name: "agentCaret", addProseMirrorPlugins: () => [new k.x({ key: nz, state: { init: () => ({ requestedIds: [], activeIds: [], baselines: {} }), apply: (e10, t10, n10, o2) => ((e11, t11, n11, o3, r2) => {
    let s2 = e11.requestedIds, i2 = e11.activeIds, a2 = e11.baselines, l2 = false;
    if (t11 && !nN(s2, t11)) {
      let e12 = new Set(s2), o4 = new Set(t11), r3 = nU(n11, t11.filter((t12) => !e12.has(t12))), c2 = {};
      for (let n12 of t11) c2[n12] = e12.has(n12) ? a2[n12] ?? null : r3[n12];
      s2 = t11, i2 = i2.filter((e13) => o4.has(e13)), a2 = c2, l2 = true;
    }
    if (r2) {
      let e12 = new Set(i2), t12 = s2.filter((t13) => !e12.has(t13)), n12 = nU(o3, t12);
      for (let o4 of t12) {
        let t13 = n12[o4];
        null !== t13 && t13 !== (a2[o4] ?? null) && (e12.add(o4), l2 = true);
      }
      i2 = s2.filter((t13) => e12.has(t13));
    }
    return l2 ? { requestedIds: s2, activeIds: i2, baselines: a2 } : e11;
  })(t10, e10.getMeta(nz), n10.doc, o2.doc, e10.docChanged) }, view(e10) {
    let t10 = null;
    return { destroy: (0, S.b)(el.Ta, (n10) => {
      t10 = n10, queueMicrotask(() => {
        t10 !== n10 || e10.isDestroyed || (t10 = null, nN(nz.getState(e10.state)?.requestedIds, n10) || e10.dispatch(e10.state.tr.setMeta(nz, n10)));
      });
    }) };
  }, props: { decorations(e10) {
    let t10 = nz.getState(e10)?.activeIds;
    if (!t10 || 0 === t10.length) return W.q.empty;
    let n10 = new Set(t10), o2 = [];
    return e10.doc.descendants((e11, t11) => {
      if (0 === n10.size) return false;
      let r2 = (0, Y.U)(e11) ? e11.attrs.id : null;
      if (r2 && n10.has(r2)) {
        let s2;
        n10.delete(r2);
        let i2 = (s2 = null, e11.descendants((e12, n11) => (e12.isTextblock && e12.textContent.trim().length > 0 && (s2 = t11 + 1 + n11 + 1 + e12.content.size), true)), s2);
        return null !== i2 && o2.push(W.G.widget(i2, nL, { key: `agent-caret-${r2}`, side: 10 })), true;
      }
      return !e11.isTextblock;
    }), W.q.create(e10.doc, o2);
  } } })] });
  e.s(["f", 0, nB], 745356);
  var nq = e.i(104855), nF = e.i(430378), nG = e.i(963576);
  let n$ = M.Extension.create({ name: "editCardAI", onTransaction({ transaction: e10 }) {
    if (!(!e10.docChanged || e10.getMeta("isEditCardVariant")) && this.editor.isEditable && t7.h.get("editCard2")) if (e10.getMeta(r.d)?.isUndoRedoOperation) nH(e10);
    else {
      if (false === e10.getMeta("addToHistory")) return;
      nW(e10);
    }
  } }), nW = (0, N.default)((e10) => {
    try {
      let t10 = (0, S.R)(), n10 = t10.getState(), o2 = (0, nq.d)(n10);
      if (0 === Object.keys(o2).length) return;
      (0, nG.f)(e10).forEach((n11) => {
        let r2 = { from: n11.newStart, to: n11.newEnd }, s2 = (0, M.findChildrenInRange)(e10.doc, r2, (e11) => (0, Y.U)(e11) && !!o2[e11.attrs.id]);
        s2.length && s2.forEach(({ node: e11 }) => {
          let n12 = e11.attrs.id;
          console.debug("Clearing suggestions for card", n12), nF.f?.track(tv.o.AI_CARD_VARIATION_KEPT, { cardId: n12, variantId: o2[n12].selected, isOriginal: o2[n12].variants.find((e12) => e12.id === o2[n12].selected)?.isOriginal, interactionId: o2[n12].interactionId, source: "edit" }), t10.dispatch((0, nq.G)({ cardId: n12 }));
        });
      });
    } catch (e11) {
      console.error("[caught] EditCard clearSuggestions error", e11);
    }
  }, 250), nH = (e10) => {
    try {
      let t10 = e10.steps[0];
      if (!t10 || !(t10 instanceof nl.z)) return;
      let n10 = t10.slice.content, o2 = (0, S.R)(), r2 = o2.getState(), s2 = (0, nq.d)(r2);
      if (0 === Object.keys(s2).length) return;
      n10.descendants((e11) => {
        if (!(0, Y.U)(e11)) return;
        let t11 = e11.attrs.id, n11 = s2[t11];
        if (!n11) return;
        let r3 = n11.variants.find((t12) => JSON.stringify(t12.card) === JSON.stringify(e11.toJSON()));
        r3 && o2.dispatch((0, nq.A)({ cardId: t11, variantId: r3.id }));
      });
    } catch (e11) {
      console.error("[caught] EditCard updateVariations error", e11);
    }
  };
  var nQ = e.i(287737);
  let nY = M.Extension.create({ name: "generateCard", addCommands: () => ({ removeGeneratorInputsOnLoad: () => ({ tr: e10, state: t10, editor: n10 }) => {
    if (!n10.isEditable) return false;
    let o2 = Date.now();
    return (0, M.findChildren)(t10.doc, (e11) => (0, Y.U)(e11) && ((e12, t11 = Date.now()) => !!e12 && ("done" === e12.status || "generating" === e12.status && (void 0 === e12.startedAt || t11 - e12.startedAt > 3e5)))(e11.attrs.generatorInput, o2)).forEach(({ node: t11, pos: n11 }) => {
      e10.setNodeAttribute(n11, "generatorInput", (0, nQ.C)(t11));
    }), true;
  } }) });
  var nV = e.i(820555);
  let nJ = () => {
    let e10 = (0, S.g)(el.Ta), n10 = !(0, nI.r)() && !(0, nV.Q)() && e10.length > 0 && e10.length <= 2, o2 = (0, l.useRef)(false), r2 = (0, l.useRef)(null), s2 = (0, l.useRef)(null), i2 = (0, l.useRef)({ count: 0, lastDelta: 0 });
    return ((0, l.useEffect)(() => {
      if (!n10) return;
      let e11 = setInterval(() => {
        let e12 = document.querySelectorAll('[data-testid="ai-typing-caret"]'), t10 = e12[e12.length - 1];
        if (!t10) return;
        let n11 = r2.current;
        if (!n11 || !n11.isConnected) {
          if (s2.current?.(), !(n11 = ((e14) => {
            let t11 = e14.parentElement;
            for (; t11; ) {
              let e15 = window.getComputedStyle(t11);
              if (/(auto|scroll|overlay)/.test(e15.overflowY) && t11.scrollHeight > t11.clientHeight + 1) return t11;
              t11 = t11.parentElement;
            }
            return document.scrollingElement ?? null;
          })(t10))) return;
          r2.current = n11;
          let e13 = () => {
            o2.current = false, i2.current = { count: 0, lastDelta: 0 };
          };
          n11.addEventListener("wheel", e13, { passive: true }), n11.addEventListener("touchstart", e13, { passive: true }), n11.addEventListener("pointerdown", e13), s2.current = () => {
            n11?.removeEventListener("wheel", e13), n11?.removeEventListener("touchstart", e13), n11?.removeEventListener("pointerdown", e13);
          };
        }
        let a2 = n11 === document.scrollingElement, l2 = n11.getBoundingClientRect(), c2 = a2 ? 0 : l2.top, d2 = a2 ? window.innerHeight : l2.height, u2 = t10.getBoundingClientRect(), p2 = u2.bottom > c2 && u2.top < c2 + d2;
        if (!o2.current) {
          if (!p2) return;
          o2.current = true;
        }
        let h2 = t10.closest(".gml-card, .card-body"), f2 = h2?.getBoundingClientRect(), m2 = !!f2 && f2.height <= d2 - 48, g2 = 0;
        if (f2 && m2) g2 = f2.top - c2 - 24;
        else {
          let e13 = u2.bottom - c2;
          (e13 > 0.72 * d2 || e13 < 0) && (g2 = e13 - 0.55 * d2);
        }
        if (g2 >= 12) {
          i2.current = { count: 0, lastDelta: 0 }, n11.scrollTop += g2;
          return;
        }
        if (g2 <= -12) {
          let e13 = i2.current;
          i2.current = { count: e13.count > 0 && 24 >= Math.abs(g2 - e13.lastDelta) ? e13.count + 1 : 1, lastDelta: g2 }, i2.current.count >= 4 && (i2.current = { count: 0, lastDelta: 0 }, n11.scrollTop += g2);
          return;
        }
        i2.current = { count: 0, lastDelta: 0 };
      }, 200);
      return () => {
        clearInterval(e11);
      };
    }, [n10]), (0, l.useEffect)(() => () => {
      s2.current?.();
    }, []), n10) ? (0, t.jsx)("span", { hidden: true, "data-testid": "generation-frontier-follower" }) : null;
  };
  e.s(["f", 0, nJ], 568786);
  var nX = e.i(975304), nK = e.i(814179);
  e.i(254884);
  var nZ = e.i(753801), n0 = e.i(647031), n1 = e.i(615393), n5 = e.i(746616), n2 = e.i(119099), n8 = e.i(438106);
  let n4 = M.Extension.create({ name: "collaboration", priority: n8.f.Collaboration, addOptions: () => ({ document: null, field: "default", fragment: null, getUnifiedUndoManager: () => null }), onCreate() {
    this.editor.extensionManager.extensions.find((e10) => "undoRedo" === e10.name) && console.warn('[tiptap warn]: "@tiptap/extension-collaboration" comes with its own history support and is not compatible with "@tiptap/extension-undo-redo".');
  }, addCommands() {
    let e10 = (e11) => this.options.getUnifiedUndoManager() ?? r.R.getState(e11).undoManager;
    return { undo: () => ({ tr: t10, state: n10, dispatch: o2 }) => {
      t10.setMeta("preventDispatch", true);
      let r2 = e10(n10);
      return !!r2.canUndo() && (!o2 || false !== r2.undo());
    }, redo: () => ({ tr: t10, state: n10, dispatch: o2 }) => {
      t10.setMeta("preventDispatch", true);
      let r2 = e10(n10);
      return !!r2.canRedo() && (!o2 || false !== r2.redo());
    } };
  }, onTransaction({ transaction: e10 }) {
    ((e11, t10) => {
      let n10;
      if (!(t10.docChanged && t10.getMeta(r.d)?.isUndoRedoOperation === true) || (0, el.C9)((0, S.R)().getState()) === n1.f.SLIDE_VIEW) return;
      let { doc: o2 } = t10, s2 = (n10 = null, t10.mapping.maps.forEach((e12) => {
        e12.forEach((e13, t11, o3) => {
          (null === n10 || o3 < n10) && (n10 = o3);
        });
      }), n10);
      if (null === s2) return;
      let i2 = (0, n0.o)(o2, Math.min(s2, o2.content.size)), a2 = i2?.node.attrs.id;
      if (!a2) return;
      let l2 = e11.view.dom ?? document, c2 = l2.querySelector(`[data-card-id="${a2}"]`);
      if (c2) {
        if ((0, nZ.t)(c2)?.inView) return;
        (0, nZ.b)("editor").scrollElementIntoView({ element: c2 });
        return;
      }
      let d2 = l2.querySelector(`[data-card-virtualized-placeholder="${a2}"]`);
      d2 && (0, nZ.b)("editor").scrollElementIntoView({ element: d2, behavior: "auto", sync: true });
    })(this.editor, e10);
  }, addKeyboardShortcuts() {
    return { "Mod-z": () => this.editor.commands.undo(), "Mod-y": () => this.editor.commands.redo(), "Shift-Mod-z": () => this.editor.commands.redo() };
  }, addProseMirrorPlugins() {
    let e10 = this.options.fragment ? this.options.fragment : this.options.document.getXmlFragment(this.options.field);
    return [(0, nX.i)(e10, { restoreSelection: (e11, t10, n10, o2) => {
      if ("presentation" === o2.type) return n5.f.create(e11.doc, Math.min(t10, n10));
      if ("canvas" === o2.type) {
        let o3 = this.editor.state.selection;
        if (o3 instanceof n2.f) {
          let t11 = o3.map(e11.doc, e11.mapping);
          if (t11 instanceof n2.f) return t11;
        }
        let r2 = Math.min(t10, n10), s2 = r2 <= e11.doc.content.size ? e11.doc.nodeAt(r2) : null;
        if (s2 && n2.f.isSelectable(s2)) return n2.f.single(e11.doc, r2);
      }
      return null;
    } }), (0, nK.e)()];
  } }), n7 = M.Extension.create({ name: "undoHistory", priority: n8.f.UndoHistory, addProseMirrorPlugins: () => {
    let e10;
    return [new k.x({ key: new k.p("undoHistoryPlugin"), appendTransaction(t10, n10, o2) {
      let r2 = t10[0].getMeta("appendedTransaction") ?? t10[0], s2 = e10?.rootTr === r2 ? e10 : void 0;
      if (!s2 && !t10.some((e11) => false === e11.getMeta("addToHistory"))) return null;
      let i2 = s2?.addToHistory === true || false !== r2.getMeta("addToHistory") && (t10[0] === r2 ? t10 : [r2, ...t10]).some((e11) => e11.docChanged && false !== e11.getMeta("addToHistory"));
      return e10 = { rootTr: r2, addToHistory: i2 }, o2.tr.setMeta("addToHistory", i2);
    } })];
  }, addCommands: () => ({ noUndo: () => ({ tr: e10 }) => (e10.setMeta("addToHistory", false), true) }) });
  var n3 = e.i(976315), n6 = e.i(639014);
  let n9 = new k.p("erasingContent");
  class oe {
    tr;
    timestamp;
    constructor(e10) {
      this.tr = e10, this.timestamp = new Date((/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
    }
    toJSON() {
      return { datetime: this.timestamp.toISOString(), meta: this.tr.meta, steps: this.tr.steps.map((e10) => e10.toJSON()) };
    }
  }
  class ot {
    transactions = [];
    apply(e10, t10) {
      return e10.docChanged && (this.transactions.unshift(new oe(e10)), this.transactions.length > 5 && this.transactions.pop()), this;
    }
  }
  class on extends Error {
    name = "ContentErasedError";
    constructor(e10) {
      super(e10 || "Content erased");
    }
  }
  let oo = M.Extension.create({ name: "ErasingContent", addProseMirrorPlugins() {
    let e10 = this, t10 = (t11) => {
      try {
        let n10 = (0, e_.i)();
        for (let t12 of this.options.messageLogger.flushMessages()) {
          let n11 = { ...t12.toDebugObject(), clientID: e10.options.provider.document.clientID };
          ty.f.logger.info(t12.toString(), n11), console.log(t12.toString(), n11);
        }
        let o2 = Math.floor(performance.now() - this.options.startTime), r2 = { event: "CONTENT_ERASED", didFilterTransaction: t11.didFilterTransaction, tr: t11.tr.toJSON(), prevTrs: t11.prevTrs?.map((e11) => e11.toJSON()), timeSinceOpened: o2, isBackgrounded: !!document.hidden, docId: this.options.provider.configuration.name, clientID: this.options.provider.document.clientID, userId: n10?.id };
        ty.f.logger.error(`[ErasingContent] ${o2} content erased (FILTERED: ${t11.didFilterTransaction})`, r2), tE.y(new on());
      } catch (e11) {
        console.error("Failed to log content erased", e11), tE.y(e11);
      }
    };
    return [new k.x({ key: n9, filterTransaction: (e11, n10) => {
      if (!e11.docChanged) return true;
      let o2 = n10.doc.type.createAndFill().content;
      if (null === e11.doc.content.findDiffStart(o2)) {
        let o3 = new oe(e11), r2 = n9.getState(n10), s2 = t7.h.get("filterContentErasingTrs");
        return t10({ tr: o3, didFilterTransaction: s2, prevTrs: r2?.transactions }), !s2;
      }
      return true;
    }, state: { init: () => new ot(), apply: (e11, t11, n10, o2) => t11.apply(e11, o2) } })];
  } });
  var or = e.i(657729), os = e.i(710776);
  let oi = M.Extension.create({ name: "filmstrip", addStorage: () => ({ undoManager: null, onStackItemPopped: null }), onCreate() {
    let e10 = r.R.getState(this.editor.state).undoManager, t10 = (t11) => {
      let { undoStack: n10, redoStack: o2 } = e10, r2 = t11.stackItem.meta.get("filmstripState");
      if (!r2) return;
      let s2 = (0, os._)((0, S.R)().getState());
      "undo" === t11.type && o2.length > 0 ? o2[o2.length - 1].meta.set("filmstripState", s2) : "redo" === t11.type && n10.length > 0 && n10[n10.length - 1].meta.set("filmstripState", s2), (0, S.R)().dispatch((0, os.L)(r2));
    };
    this.storage.undoManager = e10, this.storage.onStackItemPopped = t10, e10.on("stack-item-popped", t10);
  }, onDestroy() {
    let { undoManager: e10, onStackItemPopped: t10 } = this.storage;
    e10 && t10 && e10.off("stack-item-popped", t10), this.storage.undoManager = null, this.storage.onStackItemPopped = null;
  } });
  var oa = e.i(807727);
  e.i(534635);
  var ol = e.i(546150);
  e.i(988162);
  var oc = e.i(391303);
  e.i(876361);
  var od = e.i(288294), ou = e.i(85547);
  let op = { top: ou.i, bottom: ou.i, left: 0, right: 0 }, oh = { top: ou.i, bottom: ou.i, left: 5, right: 5 }, of = M.Extension.create({ name: "scrollMargin", addProseMirrorPlugins: () => [new k.x({ props: { scrollMargin: oh, scrollThreshold: op } })] });
  var om = e.i(959819), og = e.i(196444), oy = e.i(39921);
  e.i(11821);
  var ov = e.i(906857), ox = e.i(785580), ob = e.i(579863), ow = e.i(967233), oS = e.i(45139), oA = e.i(935020), oM = e.i(918228), ok = e.i(788411);
  let oC = ({ editor: e10 }) => {
    let [n10, o2] = (0, l.useState)(null);
    (0, l.useEffect)(() => {
      if (!e10) return;
      let t10 = () => {
        o2(e10.state.selection);
      };
      return t10(), e10.on("selectionUpdate", t10), () => {
        e10.off("selectionUpdate", t10);
      };
    }, [e10]);
    let r2 = n10 instanceof k.C, s2 = n10 instanceof n5.f, i2 = (0, ok.default)(n10?.toJSON().type || "none"), a2 = (0, ok.default)(r2 && n10?.node.type.name || ""), c2 = s2 ? void 0 : r2 ? "blue" : "green";
    return (0, t.jsx)(oA.f, { children: (0, t.jsx)(tf.f, { className: "selection-debugger", position: "absolute", top: "50px", left: "10px", zIndex: "999999", children: (0, t.jsxs)(oM.f, { direction: "column", children: [(0, t.jsxs)(tg.f, { colorScheme: c2, children: [i2, a2 && (0, t.jsxs)("i", { children: [" (", a2, ")"] })] }), n10 && (0, t.jsxs)(tg.f, { colorScheme: "gray", children: ["f:", n10.from, " - t:", n10.to, s2 && ` | side:${n10.side}`] })] }) }) });
  }, oE = /too.*large/i, oI = (0, l.memo)(({ docId: e10, file: M2, onCreate: k2, readOnly: C2 = false, scrollingParentSelector: I2, hideForPreview: O2 = false, animationsExtensionEnabled: U2 = false, nodeViewComponents: $2 }) => {
    let W2, [H2] = (0, l.useState)(() => performance.now()), Q2 = (0, y.w)(), Y2 = _(), V2 = "inline" === Y2, { isUserLoading: J2 } = (0, j.G)(), [X2, K2] = (0, l.useState)(false), Z2 = (0, l.useRef)(false);
    Z2.current = X2;
    let [ee2, et2] = (0, l.useState)(false), [en2, eo2] = (0, l.useState)(false), er2 = (0, l.useRef)([]), [es2, ed2] = (0, l.useState)(), [eu2, ep2] = (0, l.useState)(), [eh2, ef2] = (0, l.useState)(), [em2, eg2] = (0, l.useState)(null), [ey2] = (0, l.useState)(() => new eQ()), ev2 = (0, ow.f)(), ex2 = (0, T.v)(), eb2 = (0, l.useRef)(null), ew2 = (0, l.useCallback)(() => eb2.current, []), { onTransaction: eS2, getTransaction: eA2 } = (W2 = (0, l.useRef)(null), { onTransaction: (0, l.useCallback)((e11) => {
      W2.current = e11;
    }, []), getTransaction: (0, l.useCallback)(() => {
      let e11 = W2.current;
      return W2.current = null, e11;
    }, []) }), eM2 = (0, w._)(), ek2 = (0, w.o)(), { isInOfflineMode: eC2 } = (0, p.f)(), eE2 = ((e11, t10) => {
      let { isInOfflineMode: n10 } = (0, p.f)(), o2 = (0, tk.f)(), r2 = (0, S.g)(tM.s), s2 = ((e13, t11) => {
        let n11, o3, [r3, s3] = (0, l.useState)(false), i2 = (0, l.useRef)(null);
        (0, l.useEffect)(() => {
          if (t11) {
            i2.current && clearTimeout(i2.current), s3(false);
            return;
          }
          return i2.current = setTimeout(() => {
            s3(true);
          }, 1e4), () => {
            i2.current && clearTimeout(i2.current);
          };
        }, [t11]);
        let a2 = (0, S.g)(tM.q)[e13];
        if (!a2) return false;
        let c2 = a2.lastSynced;
        return !!(c2 && (n11 = (0, tA.f)(c2), o3 = /* @__PURE__ */ new Date(), 4 >= Math.abs((0, tS.f)(o3, n11)))) || r3;
      })(e11, t10);
      return n10 || (o2 || r2) && s2;
    })(e10, ee2), eI2 = ((e11, t10 = "toast") => {
      let n10 = (0, th.f)(), [o2, r2] = (0, l.useState)(false);
      return (0, l.useEffect)(() => {
        if (!e11) return;
        let t11 = () => {
          let t12 = e11.getMap("SCHEMA_VERSION").get("REQUIRED_VERSION"), n11 = !!(t12 && t12 > tq.f);
          r2(n11), console[n11 ? "warn" : "debug"]("[SchemaVerifier] onUpdate", { requiredVersion: t12, MY_VERSION: tq.f, outdated: n11 });
        };
        return e11.on("update", t11), () => {
          e11.off("update", t11);
        };
      }, [e11]), (0, l.useEffect)(() => {
        "toast" === t10 && o2 && !n10.isActive("schema_outdated") && n10({ id: "schema_outdated", duration: null, status: "warning", isClosable: false, position: "bottom-left", render: tF });
      }, [o2, t10, n10]), o2;
    })(eu2, Y2);
    ((e11, t10) => {
      let { user: n10, isUserLoading: o2, anonymousUser: r2, color: s2 } = (0, j.G)(), i2 = (0, l.useRef)(false), a2 = (0, B.p)(), c2 = (0, l.useMemo)(() => (() => {
        let e13 = q.k.getItem(G.f.sessionId);
        if (e13) return e13;
        let t11 = `${+/* @__PURE__ */ new Date()}__${ec()}`;
        return q.k.setItem(G.f.sessionId, t11), t11;
      })(), []), d2 = (0, S.g)(el.sQ), u2 = (0, l.useMemo)(() => ({ id: n10?.id || r2.id, color: s2.value, sessionId: d2 ? c2 + "__pv" : c2, isPresenterView: d2, idleSince: null, name: n10?.displayName || r2.displayName || "", profileImageUrl: n10?.profileImageUrl || "", isReady: !o2, spotlight: { pos: null, cardId: null } }), [n10, s2, o2, d2, r2, c2]);
      (0, l.useEffect)(() => {
        e11 && !e11.isDestroyed && t10?.awareness && ((0, F.P)() ? t10.awareness.setLocalState(null) : e11.commands.user(u2), i2.current || !u2.isReady || (0, F.P)() || (e11.chain().blur().focusDelayed().run(), i2.current = true), a2((0, el.G)({ sessionId: u2.sessionId })));
      }, [u2, e11, t10, a2]), (0, l.useEffect)(() => {
        if (!e11 || e11.isDestroyed || !t10?.awareness) return;
        let n11 = true, o3 = ({ added: e13, updated: o4, removed: r4 }, s3) => {
          requestIdleCallback(() => {
            if (!n11 || !t10.awareness) return;
            let e14 = ei(t10.awareness.states);
            a2((0, el.Lo)({ collaborators: e14 }));
          }, { timeout: 500 });
        };
        t10.awareness.on("change", o3);
        let r3 = (0, N.default)(o3, el.TM);
        return t10.awareness.on("update", r3), () => {
          n11 = false, t10.awareness?.off("change", o3), t10.awareness?.off("update", r3);
        };
      }, [e11, t10, a2]), (0, l.useEffect)(() => {
        if (!e11) return;
        let t11 = (0, N.default)((t12) => {
          e11.isDestroyed || e11.commands.user(t12);
        }, 10);
        return (0, S.b)(el.GV, t11);
      }, [e11]);
    })(es2, eh2);
    let eT2 = (({ editor: e11, yProvider: r2, enabled: s2, onStatusChange: i2, canEditWhileDisconnected: a2 = false }) => {
      let d2 = (0, S.g)(el.tK), u2 = (0, tD.p)("comment"), p2 = (0, S.g)(tj.j), h2 = (0, tR.T)(), { user: f2 } = (0, j.G)(), m2 = (0, l.useRef)(void 0), g2 = (0, x.S)("dataSyncErrorThreshold"), { errorCount: y2, yDocLastSynced: v2 } = (({ editor: e13, yProvider: t10, enabled: n10 }) => {
        let o2 = (0, S.Q)(), [r3, s3] = (0, l.useState)(Date.now()), [i3, a3] = (0, l.useState)(0), d3 = ((e14) => {
          let [t11, n11] = (0, l.useState)(e14?.status);
          return (0, l.useEffect)(() => {
            if (!e14) return;
            let t12 = ({ status: e15 }) => {
              n11(e15);
            };
            return e14.on("status", t12), () => {
              e14.off("status", t12);
            };
          }, [e14]), t11;
        })(t10), [u3, p3] = (0, l.useState)(n10);
        (0, l.useEffect)(() => {
          if (!n10) return void p3(false);
          p3(false);
          let e14 = c.Q(() => {
            p3(true);
          }, 5e3);
          return () => {
            c.z(e14);
          };
        }, [n10, d3]);
        let h3 = (0, x.S)("dataSyncClockDriftTolerance"), f3 = (0, l.useCallback)(async () => {
          if (!e13 || !t10 || !e13.gammaDocId) return;
          let { online: n11, backgrounded: r4 } = (0, tO.n)(o2.getState());
          !n11 || r4 || (await tz(e13, t10, h3) ? (a3(0), s3(Date.now())) : (a3((e14) => e14 + 1), console.warn("[useDataPersistenceSync_2] Clocks out of sync for doc", e13.gammaDocId)));
        }, [h3, e13, o2, t10]), m3 = 0 === i3 ? 2e4 : 4e3;
        return (0, l.useEffect)(() => {
          if (!e13 || !t10 || !u3) return;
          let n11 = setInterval(() => {
            f3();
          }, m3);
          return () => {
            n11 && clearInterval(n11);
          };
        }, [e13, t10, u3, m3, h3, f3]), { errorCount: i3, yDocLastSynced: r3, checkDataInSync: f3 };
      })({ editor: e11, yProvider: r2, enabled: s2 && u2 }), b2 = { docSavedTime: p2, yDocLastSynced: v2, errorCount: y2, clientID: r2?.document.clientID, userId: f2?.id }, w2 = (0, l.useRef)(b2);
      w2.current = b2;
      let A2 = ((e13 = 3e4) => {
        let [t10, n10] = (0, l.useState)(tT), o2 = (0, l.useRef)(null);
        return (0, tI.n)("offline", () => {
          o2.current = setTimeout(() => {
            n10(true);
          }, e13);
        }), (0, tI.n)("online", () => {
          o2.current && (clearTimeout(o2.current), o2.current = null), n10(false);
        }), t10;
      })(), M3 = ((e13 = 15e3) => {
        let [t10, n10] = (0, l.useState)(true), o2 = (0, l.useRef)(null);
        return (0, tI.n)("foreground", ({ timeInBackground: t11 }) => {
          if (null === t11) return void n10(true);
          if (t11 > 6e4) {
            o2.current = setTimeout(() => {
              n10(true);
            }, e13);
            return;
          }
          n10(true);
        }), (0, tI.n)("background", () => {
          o2.current && (clearTimeout(o2.current), o2.current = null), n10(false);
        }), t10;
      })(), k3 = (0, l.useRef)(void 0);
      k3.current = { errorCount: y2, enabled: s2, errorCountThreshold: g2, isPresentModeAndNotEditing: d2, background: !M3, offline: A2 };
      let C3 = (({ enabled: e13, errorCount: t10, errorCountThreshold: n10, isPresentModeAndNotEditing: o2, background: r3, offline: s3 }) => !e13 || o2 || r3 || s3 || -1 === n10 ? "ignored" : t10 > 2 * n10 ? "error" : t10 > n10 ? "warn" : "ok")(k3.current), E2 = (({ offline: e13, yDocLastSynced: r3 }) => {
        let s3 = (0, th.f)(), [i3, a3] = (0, l.useState)(false), c2 = (0, tk.f)(), d3 = (0, S.g)(tM.s), u3 = (c2 || d3) && !e13;
        return (0, l.useMemo)(() => ({ warnOrError: (e14) => {
          if (u3) return !s3.isActive(tN) && !i3 && (s3({ id: tN, duration: null, render: ({ onClose: e15 }) => (({ onClose: e16 }) => (0, t.jsxs)(eV.f, { status: "info", colorScheme: "gray", alignItems: "start", borderRadius: "md", boxShadow: "lg", paddingEnd: 8, textAlign: "start", width: "auto", children: [(0, t.jsx)(eX.f, {}), (0, t.jsxs)(n.f, { flex: "1", maxWidth: "100%", children: [(0, t.jsx)(eK.f, { children: (0, t.jsx)(te.O, { id: "BM8j3v", values: { GAMMA_PROPER_NOUN: tn.Wk } }) }), (0, t.jsx)(eJ.f, { display: "block", children: (0, t.jsx)(te.O, { id: "I1QCnH" }) })] }), (0, t.jsx)(e0.f, { size: "sm", onClick: e16, position: "absolute", insetEnd: 1, top: 1 })] }))({ onClose: () => {
            e15(), a3(true);
          } }) }), true);
          let l2 = (({ type: e15, yDocLastSynced: r4 }) => () => (0, t.jsx)(tf.f, { direction: "column", p: 4, color: "white", bg: "warn" === e15 ? "yellow.500" : "red.500", borderRadius: "md", children: (0, t.jsxs)(tf.f, { alignItems: "center", children: ["warn" === e15 ? tU : tB, (0, t.jsxs)(n.f, { ml: 3, children: [(0, t.jsx)(o.f, { lineHeight: 6, fontSize: "sm", fontWeight: "bold", children: "warn" === e15 ? (0, t.jsx)(te.O, { id: "BM8j3v", values: { GAMMA_PROPER_NOUN: tn.Wk } }) : (0, t.jsx)(te.O, { id: "DgKz0c", values: { GAMMA_PROPER_NOUN: tn.Wk } }) }), r4 && (0, t.jsx)(o.f, { lineHeight: 6, fontSize: "sm", children: (0, t.jsx)(te.O, { id: "VxWwaW", values: { 0: (0, to.U)(new Date(r4).toISOString()) } }) }), "error" === e15 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tC.f, { pt: 2 }), (0, t.jsx)(o.f, { lineHeight: 6, fontSize: "sm", pt: 2, children: (0, t.jsx)(te.O, { id: "Pw5K5r" }) })] })] })] }) }))({ type: e14, yDocLastSynced: r3 });
          return s3.isActive(tL) ? (s3.update(tL, { render: l2 }), false) : (s3({ render: l2, duration: null, id: tL }), true);
        }, recovered: (e14) => !!(u3 ? s3.isActive(tN) || i3 : s3.isActive(tL)) && ((s3.isActive(tL) || s3.isActive(tN)) && s3.closeAll(), "ignored" !== e14 && (u3 && (s3({ title: (0, t.jsx)(te.O, { id: "flElqq", values: { GAMMA_PROPER_NOUN: tn.Wk } }), description: (0, t.jsx)(te.O, { id: "Gm5OG1" }), status: "success", duration: 5e3, id: "data-sync-saved-toast", isClosable: true }), a3(false)), true)) }), [i3, s3, u3, r3]);
      })({ offline: A2, yDocLastSynced: v2 }), I3 = (({ yDocLastSynced: e13, onStatusChange: t10, canEditWhileDisconnected: n10 }) => {
        let o2 = (0, l.useRef)(null);
        return (0, l.useMemo)(() => ({ warnOrError: (r3) => {
          t10?.({ kind: n10 ? "offline-warn" : r3, yDocLastSynced: e13 });
          let s3 = null === o2.current;
          return o2.current = r3, s3;
        }, recovered: (e14) => null !== o2.current && (o2.current = null, t10?.(null), "ignored" !== e14) }), [n10, t10, e13]);
      })({ yDocLastSynced: v2, onStatusChange: i2, canEditWhileDisconnected: a2 }), T2 = i2 ? I3 : E2;
      return (0, tP.f)(() => {
        if ("ok" === C3 || "ignored" === C3) {
          if (!T2.recovered(C3)) return;
          let t10 = m2.current ? /* @__PURE__ */ new Date() - m2.current : void 0;
          h2?.trackDocEvent(tv.m.DATA_SYNC_RECOVER, { ...w2.current, duration: t10 }), ty.f.logger.info("Data sync recovered", { event: tv.m.DATA_SYNC_RECOVER, docId: e11?.gammaDocId, errorStatusInput: k3.current, docEventData: w2.current }), m2.current = void 0;
          return;
        }
        T2.warnOrError(C3) && (h2?.trackDocEvent(tv.m.DATA_SYNC_ERROR, w2.current), ty.f.logger.info("Data sync error", { event: tv.m.DATA_SYNC_ERROR, docId: e11?.gammaDocId, dataSyncErrorType: C3, errorStatusInput: k3.current, docEventData: w2.current }), "error" === C3 && tE.y(`[useDataPersistenceSync] ERROR_THRESHOLD_EXCEEDED. docId: ${e11?.gammaDocId}`));
      }, [h2, e11?.gammaDocId, C3, T2], [C3]), "error" === C3;
    })({ editor: es2, yProvider: eh2, enabled: ee2 && !C2 && !Q2, onStatusChange: V2 ? eg2 : void 0, canEditWhileDisconnected: eE2 });
    (0, ox.M)(es2);
    let [ej2, eR2, eD2, eP2] = ((e11 = 1e3, t10 = 5) => {
      let n10 = (0, l.useRef)(0), o2 = (0, l.useRef)(0), [r2, s2] = (0, l.useState)(false), [i2, a2] = (0, l.useState)(0), [d2, u2] = (0, l.useState)(document.hidden), p2 = (0, l.useRef)(() => {
        n10.current++, n10.current >= t10 && (console.warn(`[useRateLimiter] Limit hit! (${t10} per ${e11 / 1e3}s)`), r2 || (s2(true), a2((e13) => e13 + 1))), o2.current || (o2.current = c.y(() => {
          n10.current > 0 ? n10.current-- : (s2(false), c.x(o2.current), o2.current = 0);
        }, e11 / t10));
      });
      return (0, l.useEffect)(() => {
        let e13 = () => {
          u2(document.hidden), p2.current();
        };
        return document.addEventListener("visibilitychange", e13), () => document.removeEventListener("visibilitychange", e13);
      }, []), [p2.current, r2, i2, d2];
    })(), eO2 = M2?.workspace?.id, e_2 = (({ enabled: e11, docId: t10 }) => {
      let n10 = (0, th.f)(), o2 = (0, l.useRef)(null), r2 = (0, l.useCallback)(() => {
        n10.close(tx), o2.current && (clearTimeout(o2.current), o2.current = null);
      }, [n10]);
      return (0, l.useEffect)(() => {
        if (e11) return o2.current = setTimeout(() => {
          n10.isActive(tx) || (n10({ render: tb, duration: null, id: tx }), ty.f.logger.info("Editor slow load toast shown", { event: tv.m.EDITOR_SLOW_LOAD, docId: t10 }));
        }, 15e3), () => {
          o2.current && (clearTimeout(o2.current), o2.current = null);
        };
      }, [t10, e11, n10]), r2;
    })({ docId: e10, enabled: !ee2 }), ez2 = (0, x.S)("debugLogging"), eL2 = (0, S.g)(v.q), eN2 = (0, S.g)(v.W), eB2 = (0, x.S)("waitForGammaPersistenceMeta"), eq2 = (0, S.t)(), { logMessages: eF2, logPerfMessage: eG2, dumpLog: e$2 } = ((e11) => {
      let [t10, n10] = (0, l.useState)([]);
      return { logMessages: t10, logPerfMessage: (0, l.useCallback)((t11) => {
        if (!e11) return;
        let o2 = performance.now(), r2 = { msg: t11, timestamp: o2 };
        n10((e13) => 0 === e13.length ? [...e13, r2] : e13.find((e14) => e14.msg === t11) || e13[e13.length - 1].msg === t11 ? e13 : (r2.duration = (0, eY.default)(o2 - e13[e13.length - 1].timestamp, 2), [...e13, r2]));
      }, [e11]), dumpLog: (0, l.useCallback)(() => {
        e11 && n10((e13) => {
          try {
            console.table(e13);
          } catch (e14) {
          }
          return [];
        });
      }, [e11]) };
    })(ez2);
    (0, R.f)((0, l.useCallback)(() => {
      eh2 && (eh2.disconnect(), eh2.configuration.parameters = (0, oS.f)(e10), setTimeout(() => eh2.connect(), 500));
    }, [eh2, e10])), (0, tw.f)(es2), (0, P.f)(() => {
      if (!es2 || !ex2) {
        eb2.current = null;
        return;
      }
      let e11 = r.R.getState(es2.state).undoManager;
      eb2.current = ex2;
      let t10 = ex2.register(e11);
      return () => {
        eb2.current === ex2 && (eb2.current = null), t10();
      };
    }, [es2, ex2]), (0, l.useEffect)(() => {
      let e11;
      if (!eh2) return;
      let t10 = eD2 > 10;
      if (eR2) {
        console.warn(`[CollaborativeEditor] Attempted to re-connect while rate limited (${eD2} of 10).`), eh2.disconnect();
        return;
      }
      if (t10) {
        console.error("[CollaborativeEditor - RECONNECT_RATE_LIMIT] Max rate limit violations reached (10). Will reload."), setTimeout(() => {
          window.location.reload();
        }, 500);
        return;
      }
      if (Z2.current) return eP2 ? (console.debug("[CollaborativeEditor] Backgrounded, will wait 120000s before disconnect"), e11 = c.Q(() => {
        console.debug("[CollaborativeEditor] Disconnecting after grace period"), eh2.disconnect();
      }, 12e4)) : (console.debug("[CollaborativeEditor] Foregrounded, so re-connecting"), eh2.connect()), () => {
        e11 && c.z(e11);
      };
    }, [eh2, eP2, eR2, eD2]), (0, l.useEffect)(() => {
      es2 && !es2.isDestroyed && eO2 && (es2.commands.removeGeneratorInputsOnLoad(), es2.commands.cancelStuckImageCardExtractionsOnLoad());
    }, [es2, eO2]), (0, l.useEffect)(() => {
      eu2 && e10 && eE2 && !Q2 && eM2.loadYDoc(e10, eu2, () => {
        console.debug("offlineMode - [ydocOfflineApi] YDoc loaded from indexeddb"), et2(true), K2(true);
      });
    }, [eE2, eu2, e10, eM2]), (0, l.useEffect)(() => {
      let t10, n10;
      console.debug("[CollaborativeEditor] Creating yProvider for doc", e10);
      let o2 = Q2 ? Q2.ydoc : new d.Doc({});
      o2.getXmlFragment("default").observeDeep((e11, t11) => {
        eS2(t11);
      }), ep2(o2), o2.getMap("GammaPersistenceMeta").observeDeep((e11, t11) => {
        o2.getMap("GammaPersistenceMeta").get("READY") && (eG2("Document data downloaded"), eo2(true));
      }), eG2("Setting up hocuspocus");
      let r2 = false, l2 = Q2 ? Q2.provider : (t10 = new i.g({ url: u.S.MULTIPLAYER_WS_URL, parameters: (0, oS.f)(e10) }), (n10 = new i.a({ name: e10, document: o2, forceSyncInterval: 15e3, token: (0, oS.f)(e10).SHARE_TOKEN || "null", websocketProvider: t10, preserveConnection: false, onOutgoingMessage({ message: e11 }) {
        try {
          let t11 = Math.floor(performance.now() - H2), n11 = eU.fromOutgoingMessage(e11, t11);
          n11.shouldAssociateTransaction() && n11.setTransaction(eA2()), ey2.onMessage(n11);
        } catch (e13) {
          console.error("[CollaborativeEditor] Error processing outgoing message for debug", e13);
        }
      }, onMessage({ message: e11 }) {
        try {
          let t11 = Math.floor(performance.now() - H2), n11 = eU.fromIncomingMessage(e11.data, t11);
          n11.shouldAssociateTransaction() && n11.setTransaction(eA2()), ey2.onMessage(n11);
        } catch (e13) {
          console.error("[CollaborativeEditor] Error processing incoming message for debug", e13);
        }
      }, onStatus({ status: e11 }) {
        console.debug("[CollaborativeEditor][onStatus]", { status: e11 }), "connected" === e11 ? (eG2("Hocuspocus connected"), K2(true), Z2.current = true) : "connecting" === e11 && (eG2("Hocuspocus connecting"), ej2());
      }, onSynced() {
        console.debug("[CollaborativeEditor] Provider synced"), r2 = true, et2(true), L.T.emit(L.X.COLLABORATION_SYNCED, {}), e_2(), eG2("Document data downloaded"), t10.configuration.parameters.HAS_LOCAL_STATE = "true", eM2.syncYDoc(e10, o2);
      }, onAuthenticationFailed({ reason: e11 }) {
        oE.test(e11) ? (L.T.emit(L.X.Y_DOC_IS_TOO_LARGE, {}), console.error("[CollaborativeEditor][onAuthenticationFailed] Document is too large, not loading")) : r2 || L.T.emit(L.X.COLLABORATION_AUTH_FAILED, { reason: e11 });
      }, onDisconnect({ event: e11 }) {
        e11.code === s.w.code ? console.error('[CollaborativeEditor] Provider disconnected with "Unauthorized.code", which is unexpected.', e11) : 1008 === e11.code && (n10.disconnect(), L.T.emit(L.X.Y_DOC_IS_TOO_LARGE, {}), console.error("[CollaborativeEditor][onDisconnect] Document is too large, disconnecting"));
      } })).subscribeToBroadcastChannel(), n10);
      return Q2 && (K2(true), Z2.current = true, et2(true), eo2(true), L.T.emit(L.X.COLLABORATION_SYNCED, {}), e_2()), ef2(l2), u.S.DEBUG_ENABLED && (window.gammaEditorProvider = l2), er2.current = [...U2 ? [na.f] : [], ol.f, of, ov.z.configure({ scrollerSelector: I2 }), n4.configure({ document: o2, getUnifiedUndoManager: ew2 }), n7, tY.configure({ provider: l2 }), nB, tG.O, ea.configure({ provider: l2 }), nk.configure({ document: o2 }), nP, n_, nE.configure(), oa.g, oy.f, tZ.configure({ document: o2 }), ni, od._, n6.p, oc.f, or.y, og.J, om.W, a.f.configure({ openDoubleQuote: false, closeDoubleQuote: false, openSingleQuote: false, closeSingleQuote: false }), n3.M.configure({ scrollerSelector: I2 }), nn, nY, n$, oi, E.configure({ document: o2 }), oo.configure({ startTime: H2, messageLogger: ey2, provider: l2 })], () => {
        console.warn("[CollaborativeEditor] Destroying yProvider for doc \u27A1\uFE0F", e10), Q2 || (l2.disconnect(), l2.destroy(), o2.destroy()), delete window.gammaEditorProvider, ef2(void 0), et2(false), K2(false), eo2(false), setTimeout(() => {
          if (!Q2 && l2 && l2.awareness) try {
            l2.awareness.destroy();
          } catch (e11) {
            console.warn("[CollaborativeEditor] Error destroying awareness provider.");
          }
        });
      };
    }, []);
    let eW2 = !!(X2 && eh2 && ee2 && (!eB2 || en2) && M2 && !J2);
    (0, l.useEffect)(() => {
      eW2 && eG2("Is ready for TipTap");
    }, [eW2, eG2]), (0, h.t)(), (0, f.Q)(), (0, m.f)(es2);
    let eH2 = !eE2 && eT2, eZ2 = (0, g.Z)(), e12 = (0, x.S)("exportScaleContentToFit");
    return (0, t.jsxs)(n.f, { display: O2 ? "none" : "block", w: "100%", minH: V2 ? "100%" : void 0, "data-testid": "collaborative-editor-wrapper", children: [eW2 && (0, t.jsx)(nJ, {}), eW2 && eL2 && (0, t.jsx)(oC, { editor: es2 }), eW2 && eN2 && (0, t.jsx)(b.f, { editor: es2 }), !es2 && (0, t.jsx)(A.f, { testId: "collaborative-editor-skeleton", children: eF2.map(({ msg: e11 }, n10) => (0, t.jsx)(o.f, { children: e11 }, n10)) }), eW2 && (0, t.jsx)(z.f, { extensions: er2.current, docId: e10, file: M2, editorId: "main", onCreate: ({ editor: t10 }) => {
      setTimeout(() => {
        ed2(t10), eq2((0, el.UV)({ hocuspocusProvider: eh2 ?? null })), k2 && k2(t10), requestAnimationFrame(() => {
          if (eC2 || ek2(e10), eZ2(t10), e12) {
            let e11 = (0, S.R)();
            (0, D.m)({ editor: t10, store: e11, viewportScaleFactor: ev2 });
          }
          eG2("Editor rendered"), e$2();
        });
      }, 10);
    }, readOnly: eI2 || C2 || eH2, shouldSupportComments: true, shouldSupportMenus: true, scrollingParentSelector: I2, nodeViewComponents: $2, children: es2 && (0, t.jsx)(oT, {}) }), V2 && es2 ? (0, t.jsx)(n.f, { position: "sticky", bottom: 4, h: 0, w: "100%", zIndex: "toast", pointerEvents: "none", children: (0, t.jsx)(n.f, { position: "absolute", bottom: 0, insetStart: 4, width: "calc(100% - var(--chakra-space-8))", maxW: "320px", pointerEvents: "auto", children: (0, t.jsx)(tu, { isSchemaOutdated: eI2, dataSyncState: em2 }) }) }) : null] });
  });
  oI.displayName = "CollaborativeEditor";
  let oT = () => ((0, ob.f)(), null);
  e.s(["f", 0, oI], 896199);
}, 402589, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), o = e.i(349904), r = e.i(147349), s = e.i(918228), i = e.i(283591);
  e.s(["f", 0, ({ children: e2, testId: a = "editor-loading-panel" }) => {
    let l = (0, i.N)();
    return (0, t.jsx)(n.f, { flexDirection: "column", flex: "1", w: "100%", h: "var(--100vh)", bg: l ? "gray.800" : "gray.50", zIndex: "overlay", "data-testid": a, inset: 0, children: (0, t.jsx)(o.V, { h: "100%", children: (0, t.jsxs)(s.f, { align: "center", children: [(0, t.jsx)(r.f, {}), e2] }) }) });
  }]);
}, 484484, 994757, (e) => {
  "use strict";
  e.i(108611), e.i(896199);
  var t = e.i(182535), n = e.i(852123);
  let o = (e2) => ({ type: "card", content: [{ type: "grid", attrs: { options: { gridStyle: "flexible", divider: {} } }, content: [{ type: "gridItem", attrs: { options: {} }, content: e2 }] }] });
  e.s(["B", 0, (e2 = {}) => (0, t.createDocWithCards)({ ...e2, docFlags: { ...e2.docFlags, canvasCards: true } }, [o([{ type: "title", attrs: { level: n.f.DefaultTitle } }])]), "p", 0, (e2 = {}) => (0, t.createDocWithCards)(e2, [{ type: "card", content: [{ type: "cardLayoutItem", attrs: { itemId: "body" }, content: [{ type: "title", attrs: { level: n.f.DefaultTitle } }] }] }]), "j", 0, (e2, r = { docFlags: {} }, { canvasCards: s = false } = {}) => s ? (0, t.createDocWithCards)({ ...r, docFlags: { ...r.docFlags, canvasCards: true } }, [o([{ type: "title", attrs: { level: n.f.DefaultTitle } }, { type: "contributors" }]), o([{ type: "heading" }])]) : (0, t.createDocWithCards)(r, [{ type: "card", content: [{ type: "cardLayoutItem", attrs: { itemId: "body" }, content: [{ type: "title", attrs: { level: n.f.DefaultTitle } }, { type: "contributors" }] }] }, { type: "card", content: [{ type: "cardLayoutItem", attrs: { itemId: "body" }, content: [{ type: "heading" }] }] }]), "c", 0, (e2, t2 = { docFlags: {} }) => ({ type: "doc", content: [{ type: "document", attrs: t2, content: [{ type: "card", content: [{ type: "title", attrs: { level: n.f.DefaultTitle } }, { type: "contributors" }] }, { type: "card", attrs: { previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank" }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 2 }, content: [{ type: "text", text: "Quick Start Checklist" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "zap", native: "\u26A1" } }, { type: "text", text: "\uFE0F " }, { type: "text", marks: [{ type: "bold" }], text: "Type " }, { type: "text", marks: [{ type: "code" }], text: "/" }, { type: "text", marks: [{ type: "bold" }], text: " in a card to open the slash menu" }] }, { type: "bullet", attrs: { indent: 1, fontSize: null }, content: [{ type: "text", text: "It lets you browse and add content blocks quickly" }] }, { type: "bullet", attrs: { indent: 1, fontSize: null }, content: [{ type: "text", text: "Content blocks can be added from the " }, { type: "text", marks: [{ type: "footnoteLabel", attrs: { noteId: "7jZEg" } }], text: "insert menu" }, { type: "footnote", attrs: { noteId: "7jZEg" }, content: [{ type: "image", attrs: { id: "Y3FmX", horizontalAlign: null, src: "https://cdn.gamma.app/zc87vhr30n8uf3n/b98e59519a994c7abd900f44683bbb5d/optimized/insert-menu-explainer.gif", tempUrl: "blob:https://gamma.app/983566b4-f21e-4d28-bc69-d448c1976833", uploadStatus: 0, meta: { width: 700, height: 459, date_file_modified: "2023/01/20 23:08:42 GMT", duration: 4.42, aspect_ratio: 1.525, has_clipping_path: false, frame_count: 36, colorspace: "RGB", average_color: "#f7f5f5" }, providerMeta: null, name: "insert-menu-explainer.gif", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null } } }] }, { type: "text", text: " if you prefer to drag" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "heavy_plus_sign", native: "\u2795" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Add a new card" }, { type: "text", text: " (type " }, { type: "text", marks: [{ type: "code" }], text: "/card" }, { type: "text", text: ") or select a template via the " }, { type: "text", marks: [{ type: "footnoteLabel", attrs: { noteId: "xLt8J" } }], text: "plus button" }, { type: "footnote", attrs: { noteId: "xLt8J" }, content: [{ type: "image", attrs: { id: "3CSXR", horizontalAlign: null, src: "https://cdn.gamma.app/zc87vhr30n8uf3n/a8d6b7149f75401ebd54e6b022670a3e/optimized/image.png", tempUrl: "blob:https://gamma.app/5368f25a-cf30-4410-bf62-bd26080b01f5", uploadStatus: 0, meta: { width: 844, height: 608, date_file_modified: "2023/01/20 21:38:09 GMT", aspect_ratio: 1.388, has_clipping_path: false, frame_count: 1, colorspace: "RGB", average_color: "#f7f5f5" }, providerMeta: null, name: "image.png", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null } } }] }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "newspaper", native: "\u{1F4F0}" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Create multi-column layouts" }, { type: "text", text: " (type " }, { type: "text", marks: [{ type: "code" }], text: "/columns" }, { type: "text", text: ") or " }, { type: "text", marks: [{ type: "footnoteLabel", attrs: { noteId: "JyryA" } }], text: "drag blocks" }, { type: "footnote", attrs: { noteId: "JyryA" }, content: [{ type: "image", attrs: { id: "iJXTh", horizontalAlign: null, src: "https://cdn.gamma.app/zc87vhr30n8uf3n/3e47c137ba5d4d13bdafda584b3a8f94/optimized/drag-columns-optimized.gif", tempUrl: "blob:https://gamma.app/654cd2e0-6972-4a24-a7c0-25eff0cf9050", uploadStatus: 0, meta: { width: 500, height: 313, date_file_modified: "2023/01/20 21:35:04 GMT", duration: 9.83, aspect_ratio: 1.597, has_clipping_path: false, frame_count: 62, colorspace: "RGB", average_color: "#e8cac5" }, providerMeta: null, name: "drag-columns-optimized.gif", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null } } }] }, { type: "text", text: " side by side" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "bridge_at_night", native: "\u{1F309}" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Add an image " }, { type: "text", text: "(type " }, { type: "text", marks: [{ type: "code" }], text: "/image" }, { type: "text", text: "). You can drag in or paste image files too!" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "art", native: "\u{1F3A8}" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Change the deck " }, { type: "text", marks: [{ type: "bold" }, { type: "footnoteLabel", attrs: { noteId: "mTOBc" } }], text: "theme" }, { type: "footnote", attrs: { noteId: "mTOBc" }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: "Click the " }, { type: "text", marks: [{ type: "code" }], text: "Theme" }, { type: "text", text: " button in the top toolbar, then try clicking some of the different options" }] }, { type: "image", attrs: { id: "GHNdu", horizontalAlign: "center", src: "https://cdn.gamma.app/zc87vhr30n8uf3n/db839cee72b7497b9ff1424987641ed5/optimized/image.png", tempUrl: null, uploadStatus: 0, meta: { width: 806, height: 1678, date_file_modified: "2022/08/01 23:13:09 GMT", aspect_ratio: 0.48, has_clipping_path: false, frame_count: 1, colorspace: "RGB", average_color: "#ccc7ca" }, providerMeta: null, name: "image.png", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: "inset", clipPath: ["17.31441903150651%", "0%", "41.5572854690296%", "0%"], clipAspectRatio: 1.1678975712005124, width: 209.77777777777777 } } }] }, { type: "text", text: " to give it a different look and feel" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "arrow_forward", native: "\u25B6\uFE0F" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Try present mode" }, { type: "text", text: " and use your arrow keys and " }, { type: "text", marks: [{ type: "footnoteLabel", attrs: { noteId: "UGnAU" } }], text: "spotlight" }, { type: "footnote", attrs: { noteId: "UGnAU" }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: "Spotlight lets you" }, { type: "text", marks: [{ type: "bold" }], text: " focus " }, { type: "text", text: "on" }, { type: "text", marks: [{ type: "bold" }], text: " one piece of content at a time. " }, { type: "text", text: "While presenting, press " }, { type: "text", marks: [{ type: "code" }], text: "s" }, { type: "text", text: " to enter spotlight mode." }] }, { type: "image", attrs: { id: "YOFhU", horizontalAlign: null, src: "https://cdn.gamma.app/zc87vhr30n8uf3n/ed0b362f6c2f4a438cd3188ba7697a02/optimized/spotlight-compressed.gif", tempUrl: "blob:https://gamma.app/d2eaae7f-515e-4e06-b396-4b0551a5a999", uploadStatus: 0, meta: { width: 1200, height: 750, date_file_modified: "2023/01/13 21:48:00 GMT", duration: 6.66, aspect_ratio: 1.6, has_clipping_path: false, frame_count: 34, colorspace: "RGB", average_color: "#323030" }, providerMeta: null, name: "spotlight-compressed.gif", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null } } }] }, { type: "text", text: " to move around" }] }, { type: "todo", attrs: { indent: 0, checked: false, fontSize: null }, content: [{ type: "emoji", attrs: { id: "tada", native: "\u{1F389}" } }, { type: "text", text: " " }, { type: "text", marks: [{ type: "bold" }], text: "Share your deck" }, { type: "text", text: "." }, { type: "text", marks: [{ type: "bold" }], text: " " }, { type: "text", text: "Publish it to the world, invite others, or export a PDF" }] }] }] }] })], 994757), e.i(29704), e.s([], 484484);
}, 108611, (e) => {
  "use strict";
  e.i(615505).j.prototype.updateState = function(e2) {
    this.docView && this.updateStateInner(e2, this.state.plugins != e2.plugins);
  }, e.s([]);
}]);
