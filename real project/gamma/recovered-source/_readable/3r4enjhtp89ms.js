;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "1027d81f-2049-e0af-3bda-6c4914341d64");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 607374, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(613616), i = e.i(455902), s = e.i(707065), r = e.i(82487), a = e.i(191788);
  e.i(615835);
  var o = e.i(25747), l = e.i(581997), d = e.i(651406), c = e.i(34663);
  e.i(571432);
  var h = e.i(671660), u = e.i(641758), p = e.i(97612);
  let g = { dash: r.b.Solid, isFilled: true, color: r.O.White };
  e.s(["f", 0, ({ isDark: e2, font: m, ...f }) => {
    let { currentWorkspace: v } = (0, o.G)(), [b, y] = (0, a.useState)(), [S, I] = (0, a.useState)(false), w = (0, a.useCallback)((e3) => {
      y(e3), e3.style(g, []), I(true);
    }, []), { onAssetCreate: k, onAssetDelete: E } = (0, u.f)(v?.id);
    (0, a.useEffect)(() => {
      b && void 0 !== e2 && b.setSetting("isDarkMode", e2);
    }, [b, e2]);
    let x = (0, a.useMemo)(() => (0, p.e)(e2), [e2]), P = (0, a.useMemo)(() => (0, p.$)(m), [m]);
    return (0, t.jsxs)(n.f, { sx: { ".tl-canvas": { "div, text, textarea": { ...P }, ...x, 'g[cursor="grab"][aria-label="link handle"]': { display: "none" } } }, onDrop: () => {
    }, onPaste: () => {
    }, position: "relative", h: "100%", w: "100%", className: "highlight-mask", children: [(0, t.jsx)(s.B, { styles: { "#__textLabelMeasure, #__textMeasure": { ...P } } }), (0, t.jsxs)(h.u.Provider, { value: b || {}, children: [(0, t.jsx)(r.W, { onAssetCreate: k, onAssetDelete: E, ...f, onMount: (0, i.c)(f.onMount, w) }), S && !f.readOnly && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(l.f, {}), (0, t.jsx)(d.f, {})] }), S && (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(c.f, {}) })] })] });
  }]);
}, 581997, 671660, 571432, 651406, 34663, 641758, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(335799), i = e.i(613616), s = e.i(555145), r = e.i(306841), a = e.i(882255), o = e.i(50034), l = e.i(500425), d = e.i(82487), c = e.i(408122), h = e.i(191788);
  e.i(615835);
  var u = e.i(25747);
  let p = h.createContext({});
  function g() {
    return h.useContext(p);
  }
  e.s(["u", 0, p, "G", 0, g], 671660), e.s([], 571432);
  var m = e.i(344233), f = e.i(969641), v = e.i(428683), b = e.i(641099), y = e.i(843946), S = e.i(654656), I = e.i(358280);
  let w = { src: e.i(387767).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAALUlEQVR42pWNwQkAAAgC3X/NbI+EIPr48HMciIoqki2urIs4+7EI28in8g/XGMPmquHKvrM+AAAAAElFTkSuQmCC" }, k = { [d.O.White]: "#f0f1f3", [d.O.Gray]: "#788492", [d.O.Green]: "#36b24d", [d.O.Blue]: "#1c7ed6", [d.O.Violet]: "#7746f1", [d.O.Red]: "#ff2133", [d.O.Orange]: "#ff9433", [d.O.Yellow]: "#ffc936" }, E = (e2) => e2.appState.currentStyle, x = (e2) => e2.document.pageStates[e2.appState.currentPageId].selectedIds, P = (e2) => e2.settings.isDarkMode ? "dark" : "light", C = ({ style: e2, colorMode: n2 }) => (0, t.jsx)(v.f, { backgroundColor: e2.isFilled ? d.z.fills[n2][e2.color] : void 0, backgroundImage: e2.isFilled ? void 0 : w.src, backgroundSize: "4em", borderColor: d.z.strokes[n2][e2.color], borderWidth: "2px", h: "1em", w: "1em", borderRadius: "md" }), B = Object.keys(d.z.defaultTextStyle), M = (e2, t2) => {
    let { page: n2 } = e2, i2 = {};
    if (t2.length <= 0) return {};
    {
      let e3 = /* @__PURE__ */ new Set([]);
      t2.map((e4) => n2.shapes[e4]).forEach((t3) => {
        B.forEach((n3) => {
          if (!e3.has(n3)) if (void 0 === i2[n3]) i2[n3] = t3.style[n3];
          else {
            if (i2[n3] === t3.style[n3]) return;
            e3.add(n3);
          }
        });
      }), e3.forEach((e4) => {
        delete i2[e4];
      });
    }
    return i2;
  }, T = () => {
    let e2 = g(), n2 = e2.useStore(P), i2 = e2.useStore(E), s2 = e2.useStore(x), l2 = M(e2, s2), c2 = { ...i2, ...l2 };
    return (0, t.jsxs)(r.f, { trigger: "hover", children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(m.f, { icon: (0, t.jsx)(C, { style: c2, colorMode: n2 }), variant: "ghost", size: "sm", "aria-label": "" }) }), (0, t.jsx)(a.f, { w: "fit-content", bg: "#F9FAFBFA", p: 4, children: (0, t.jsxs)(S.f, { spacing: 2, align: "flex-start", children: [(0, t.jsx)(y.f, { children: (0, t.jsx)(I.O, { id: "TuM2Yu" }) }), (0, t.jsx)(b.f, { columns: 2, spacing: 2, children: [true, false].map((i3) => (0, t.jsx)(f.f, { leftIcon: (0, t.jsx)(C, { style: { ...c2, isFilled: i3 }, colorMode: n2 }), variant: "ghost", size: "sm", isActive: c2.isFilled === i3, onClick: () => e2.style({ isFilled: i3 }), children: i3 ? (0, t.jsx)(I.O, { id: "5bi1la" }) : (0, t.jsx)(I.O, { id: "dD7NPy" }) }, i3 ? "fill" : "outline")) }), (0, t.jsx)(y.f, { children: (0, t.jsx)(I.O, { id: "1HfW_F" }) }), (0, t.jsx)(b.f, { columns: 4, spacing: 2, w: "100%", children: Object.entries(d.O).map(([i3, s3]) => k[s3] ? (0, t.jsx)(m.f, { icon: (0, t.jsx)(C, { style: { ...c2, color: s3 }, colorMode: n2 }), variant: "ghost", size: "md", "aria-label": i3, isActive: c2.color === s3, onClick: () => e2.style({ color: s3 }) }, s3) : null) })] }) })] });
  };
  var _ = e.i(216912), A = e.i(541075);
  e.i(828525);
  var O = e.i(896620);
  let D = (0, _.f)(({ label: e2, icon: n2, tooltipPlacement: i2 = "top", ...s2 }, r2) => (0, t.jsx)(O.f, { placement: i2, label: e2, isDisabled: !e2, children: (0, t.jsx)(m.f, { "aria-label": e2 || "", ref: r2, size: "sm", variant: "", icon: (0, t.jsx)(A.f, { icon: n2 }), color: "trueblue.600", textShadow: "0px 1px 0px rgba(0,0,0,0)", fontWeight: "500", borderRadius: "md", borderWidth: "1px", backdropFilter: "blur(20px)", borderColor: "transparent", _hover: { bg: "gray.50", borderColor: "gray.200" }, _focus: { bg: "gray.50", borderColor: "gray.200" }, _active: { bg: "trueblue.100", borderColor: "trueblue.200" }, ...s2 }) })), R = ({ children: e2, ...n2 }) => (0, t.jsx)(i.f, { bg: "#F9FAFBDD", p: 1, borderWidth: "1px", borderColor: "whiteAlpha.600", borderRadius: "xl", shadow: "xl", ...n2, children: e2 }), j = { [d.r.Start]: l.nD, [d.r.Middle]: l.EZ, [d.r.End]: l.jV }, L = () => {
    let e2 = g(), i2 = e2.useStore(E), s2 = e2.useStore(x), h2 = M(e2, s2), u2 = { ...i2, ...h2 };
    return (0, t.jsxs)(r.f, { trigger: "hover", children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(D, { icon: j[u2.textAlign || d.r.Start] }) }), (0, t.jsx)(a.f, { background: "none", shadow: "none", w: "fit-content", children: (0, t.jsx)(R, { direction: "column", children: (0, t.jsxs)(n.f, { children: [(0, t.jsx)(D, { icon: l.nD, label: c.X._({ id: "IR6Txi" }), onClick: () => e2.style({ textAlign: d.r.Start }), isActive: u2.textAlign === d.r.Start }, "align-left"), (0, t.jsx)(D, { icon: l.EZ, label: c.X._({ id: "8nOdkO" }), onClick: () => e2.style({ textAlign: d.r.Middle }), isActive: u2.textAlign === d.r.Middle }, "align-center"), (0, t.jsx)(D, { icon: l.jV, label: c.X._({ id: "pd0UH2" }), onClick: () => e2.style({ textAlign: d.r.End }), isActive: u2.textAlign === d.r.End }, "align-right"), (0, t.jsx)(D, { icon: l.dW, label: c.X._({ id: "18P2qJ" }), onClick: () => e2.style({ textAlign: d.r.Justify }), isActive: u2.textAlign === d.r.Justify }, "justify")] }) }) })] });
  }, z = (e2) => e2.document.pageStates[e2.appState.currentPageId].selectedIds.some((t2) => void 0 !== e2.document.pages[e2.appState.currentPageId].shapes[t2].children), H = (e2) => "idle" === e2.appState.status && e2.document.pageStates[e2.appState.currentPageId].selectedIds.length > 0, F = (e2) => e2.document.pageStates[e2.appState.currentPageId].selectedIds.length, N = (e2) => {
    let t2 = e2.appState.currentPageId, n2 = e2.document.pages[t2];
    for (let i2 of e2.document.pageStates[t2].selectedIds) if ("text" in n2.shapes[i2]) return true;
    return false;
  }, U = h.memo(function() {
    let e2 = g(), { isGammaOrgUser: n2 } = (0, u.G)(), r2 = e2.useStore(H), a2 = e2.useStore(z), o2 = e2.useStore(F), h2 = e2.useStore(N);
    return (0, t.jsx)(i.f, { w: "100%", direction: "row", position: "absolute", bottom: 2, align: "flex-end", justify: "center", zIndex: 1, children: (0, t.jsx)(R, { children: (0, t.jsxs)(s.f, { spacing: 2, children: [n2 && (0, t.jsx)(D, { icon: l.U$, label: c.X._({ id: "SpTWH3" }), onClick: () => e2.exportImage(d.k.SVG, { scale: 1, quality: 1 }) }, "download"), r2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(D, { icon: l.LT, label: c.X._({ id: "_Wgayn" }), onClick: () => e2.delete(), "data-testid": "drawing-edit-toolbar-delete" }, "delete"), (0, t.jsx)(K, {}), o2 >= 2 && (0, t.jsx)(X, {}), o2 >= 2 || a2 ? (0, t.jsx)(D, { icon: l.Oa, label: a2 ? "Ungroup selection" : "Group selection", onClick: () => a2 ? e2.ungroup() : e2.group(), isActive: a2 }, "group") : null] }), (0, t.jsx)(T, {}), h2 && (0, t.jsx)(L, {})] }) }) });
  }), K = () => {
    let e2 = g();
    return (0, t.jsxs)(r.f, { trigger: "hover", children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(D, { icon: l.DW }) }), (0, t.jsx)(a.f, { background: "none", shadow: "none", w: "fit-content", children: (0, t.jsxs)(R, { direction: "row", children: [(0, t.jsx)(D, { icon: l.MN, label: c.X._({ id: "J6qWQV" }), onClick: () => e2.moveToFront() }, "front"), (0, t.jsx)(D, { icon: l.DW, label: c.X._({ id: "9xFjqz" }), onClick: () => e2.moveForward() }, "forward"), (0, t.jsx)(D, { icon: l.LR, label: c.X._({ id: "OfSb1W" }), onClick: () => e2.moveBackward() }, "backward"), (0, t.jsx)(D, { icon: l.dJ, label: c.X._({ id: "_zBSYY" }), onClick: () => e2.moveToBack() }, "back")] }) })] });
  }, X = () => {
    let e2 = g();
    return (0, t.jsxs)(r.f, { trigger: "hover", children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(D, { icon: l.Kv }) }), (0, t.jsx)(a.f, { background: "none", shadow: "none", w: "fit-content", children: (0, t.jsxs)(R, { direction: "column", children: [(0, t.jsxs)(n.f, { children: [(0, t.jsx)(D, { icon: l.Kv, label: c.X._({ id: "IR6Txi" }), onClick: () => e2.align(d.p.Left) }, "align-left"), (0, t.jsx)(D, { icon: l.cg, label: c.X._({ id: "8nOdkO" }), onClick: () => e2.align(d.p.CenterHorizontal) }, "align-center"), (0, t.jsx)(D, { icon: l.YX, label: c.X._({ id: "pd0UH2" }), onClick: () => e2.align(d.p.Right) }, "align-right"), (0, t.jsx)(D, { icon: l.MD, label: c.X._({ id: "8lqfXb" }), onClick: () => e2.distribute(d.u.Horizontal) }, "distribute-h")] }), (0, t.jsxs)(n.f, { children: [(0, t.jsx)(D, { icon: l.G, label: c.X._({ id: "_Q0jUh" }), onClick: () => e2.align(d.p.Top) }, "align-top"), (0, t.jsx)(D, { icon: l.o1, label: c.X._({ id: "QhuQN2" }), onClick: () => e2.align(d.p.CenterVertical) }, "align-middle"), (0, t.jsx)(D, { icon: l.Vj, label: c.X._({ id: "EPnxoe" }), onClick: () => e2.align(d.p.Bottom) }, "align-bottom"), (0, t.jsx)(D, { icon: l.Xz, label: c.X._({ id: "a1NrWf" }), onClick: () => e2.distribute(d.u.Vertical) }, "distribute-v")] })] }) })] });
  };
  e.s(["f", 0, U], 581997);
  var $ = e.i(402818), G = e.i(575084);
  let Y = (e2) => e2.appState.activeTool, W = h.memo(function() {
    let e2 = g(), n2 = e2.useStore(Y);
    return (0, t.jsx)(i.f, { h: "100%", direction: "column", position: "absolute", right: 2, align: "flex-end", justify: "center", zIndex: 1, children: (0, t.jsx)(R, { children: (0, t.jsx)(S.f, { spacing: 2, children: [{ icon: G.Ra, label: c.X._({ id: "rG3WVm" }), tool: "select" }, { icon: l.DN, label: c.X._({ id: "Ajc4TJ" }), tool: "erase" }, { icon: G.Ak, label: c.X._({ id: "rjuFFw" }), tool: d.H.Line }, { icon: G.mS, label: c.X._({ id: "zFkhx3" }), tool: d.H.Arrow }, { icon: G.WQ, label: c.X._({ id: "30KLDI" }), tool: d.H.Rectangle }, { icon: G.YH, label: c.X._({ id: "7xMmki" }), tool: d.H.Ellipse }, { icon: G.bR, label: c.X._({ id: "ucHvJP" }), tool: d.H.Triangle }, { icon: G.yy, label: c.X._({ id: "xeiujy" }), tool: d.H.Text }].map(({ label: i2, icon: s2, tool: r2 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(D, { icon: s2, label: i2, onClick: () => e2.selectTool(r2), isActive: n2 === r2, tooltipPlacement: "left", "data-testid": `drawing-insert-toolbar-${r2}` }, i2), "select" == r2 && (0, t.jsx)($.f, {}, "selectDivider")] })) }) }) });
  });
  e.s(["f", 0, W], 651406);
  var V = e.i(721455), Z = e.i(148318), q = e.i(285042), J = e.i(704273);
  let Q = (e2) => e2.document.pageStates[e2.appState.currentPageId].camera.zoom, ee = (e2) => e2.settings.showGrid, et = h.default.memo(function() {
    let e2 = g(), n2 = e2.useStore(ee);
    return (0, t.jsx)(i.f, { position: "absolute", top: 2, left: 2, zIndex: 1, children: (0, t.jsx)(R, { children: (0, t.jsxs)(s.f, { spacing: 2, children: [(0, t.jsx)(en, {}), (0, t.jsx)(D, { icon: G.FT, label: n2 ? c.X._({ id: "IsBZFj" }) : c.X._({ id: "mWgfWA" }), isActive: n2, onClick: () => e2.setSetting("showGrid", !n2) }, "grid")] }) }) });
  }), en = h.default.memo(function() {
    let e2 = g(), n2 = e2.useStore(Q);
    return (0, t.jsxs)(V.k, { children: [(0, t.jsxs)(Z.f, { as: f.f, "data-test-id": "zoom-menu-button", size: "sm", variant: "ghost", leftIcon: (0, t.jsx)(A.f, { icon: l.CL }), children: [Math.round(100 * n2), "%"] }), (0, t.jsxs)(J.f, { children: [(0, t.jsx)(q.f, { command: "#+", onClick: e2.zoomIn, children: (0, t.jsx)(I.O, { id: "AWOSPo" }) }), (0, t.jsx)(q.f, { command: "#-", onClick: e2.zoomOut, children: (0, t.jsx)(I.O, { id: "FjkaiT" }) }), (0, t.jsx)(q.f, { command: "\u21E70", onClick: e2.resetZoom, children: (0, t.jsx)(I.O, { id: "41NrIs" }) }), (0, t.jsx)(q.f, { command: "\u21E71", onClick: e2.zoomToFit, "data-test-id": "zoom-to-fit-button", children: (0, t.jsx)(I.O, { id: "pLI1Is" }) })] })] });
  });
  e.s(["f", 0, et], 34663), e.i(261991);
  var ei = e.i(305524);
  e.s(["f", 0, (e2) => ({ onAssetCreate: (0, h.useCallback)(async (t2, n2, i2) => {
    if (!e2) return console.warn("[useAssetUpload] OrgId is required to upload assets"), false;
    let s2 = URL.createObjectURL(n2);
    console.debug("[useAssetUpload] Handling upload for file", { file: n2, id: i2, tempUrl: s2 });
    let r2 = (e3) => {
      let n3 = t2.assets.find((e4) => e4.id === i2);
      if (n3) {
        console.debug("[useAssetUpload] Upload complete. Replacing temp asset", { id: i2, src: e3.src });
        let s3 = { document: { assets: { [i2]: { ...n3, src: e3.src } } } };
        t2.patchState(s3, "upload"), t2.persist(s3, "upload");
      }
    };
    return (0, ei.uploadFile)(n2, e2, { onOriginalFileUpload: r2, onUploadComplete: r2 }), t2.patchState({ document: { assets: { [i2]: { id: i2, type: d.c.Image, fileName: n2.name, src: s2 } } } }), s2;
  }, [e2]), onAssetDelete: (0, h.useCallback)(async (e3, t2) => true, []) })], 641758);
}, 97612, (e) => {
  "use strict";
  var t = e.i(82487);
  let n = (e2) => `${e2} !important`;
  e.s(["e", 0, (e2) => {
    let i = { "[data-shape=image]": { ".tl-inner-div": {} }, img: { '&[src^="blob:"]': { animation: "loading-pulse-animation 1.5s infinite" } } }, s = Object.values(t.O), r = e2 ? "dark" : "light";
    return s.forEach((e3) => {
      i[`[data-color="${e3}"]`] = { color: n(t.z.strokes[r][e3]), ":not(mask) > [fill], &[fill]": { "&:not([fill=none])": { fill: n(t.z.fills[r][e3]), "text, tspan": { fill: n(t.z.strokes[r][e3]) } } }, "[stroke]": { "&:not([stroke=none])": { stroke: n(t.z.strokes[r][e3]) } } };
    }), i;
  }, "$", 0, (e2) => ({ fontFamily: n(e2) })]);
}, 82487, 492696, 481304, (e) => {
  "use strict";
  let t, n, i, s, r, a, o, l, d, c, h, u, p, g, m, f, v, b, y, S, I, w, k, E, x, P;
  var C, B = e.i(191788), M = Object.defineProperty, T = (e10, t10, n10) => {
    let i10;
    return (i10 = "symbol" != typeof t10 ? t10 + "" : t10) in e10 ? M(e10, i10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[i10] = n10, n10;
  }, _ = class {
    static clamp(e10, t10, n10) {
      return Math.max(t10, void 0 !== n10 ? Math.min(e10, n10) : e10);
    }
    static clampV(e10, t10, n10) {
      return e10.map((e11) => n10 ? _.clamp(e11, t10, n10) : _.clamp(e11, t10));
    }
    static cross(e10, t10, n10) {
      return (t10[0] - e10[0]) * (n10[1] - e10[1]) - (n10[0] - e10[0]) * (t10[1] - e10[1]);
    }
    static snap(e10, t10 = 1) {
      return [Math.round(e10[0] / t10) * t10, Math.round(e10[1] / t10) * t10];
    }
  };
  T(_, "neg", (e10) => [-e10[0], -e10[1]]), T(_, "add", (e10, t10) => [e10[0] + t10[0], e10[1] + t10[1]]), T(_, "addScalar", (e10, t10) => [e10[0] + t10, e10[1] + t10]), T(_, "sub", (e10, t10) => [e10[0] - t10[0], e10[1] - t10[1]]), T(_, "subScalar", (e10, t10) => [e10[0] - t10, e10[1] - t10]), T(_, "vec", (e10, t10) => [t10[0] - e10[0], t10[1] - e10[1]]), T(_, "mul", (e10, t10) => [e10[0] * t10, e10[1] * t10]), T(_, "mulV", (e10, t10) => [e10[0] * t10[0], e10[1] * t10[1]]), T(_, "div", (e10, t10) => [e10[0] / t10, e10[1] / t10]), T(_, "divV", (e10, t10) => [e10[0] / t10[0], e10[1] / t10[1]]), T(_, "per", (e10) => [e10[1], -e10[0]]), T(_, "dpr", (e10, t10) => e10[0] * t10[0] + e10[1] * t10[1]), T(_, "cpr", (e10, t10) => e10[0] * t10[1] - t10[0] * e10[1]), T(_, "len2", (e10) => e10[0] * e10[0] + e10[1] * e10[1]), T(_, "len", (e10) => Math.hypot(e10[0], e10[1])), T(_, "pry", (e10, t10) => _.dpr(e10, t10) / _.len(t10)), T(_, "uni", (e10) => _.div(e10, _.len(e10))), T(_, "normalize", (e10) => _.uni(e10)), T(_, "tangent", (e10, t10) => _.uni(_.sub(e10, t10))), T(_, "dist2", (e10, t10) => _.len2(_.sub(e10, t10))), T(_, "dist", (e10, t10) => Math.hypot(e10[1] - t10[1], e10[0] - t10[0])), T(_, "fastDist", (e10, t10) => {
    let n10 = [t10[0] - e10[0], t10[1] - e10[1]], i10 = [Math.abs(n10[0]), Math.abs(n10[1])], s10 = 1 / Math.max(i10[0], i10[1]);
    return [n10[0] * (s10 *= 1.29289 - (i10[0] + i10[1]) * s10 * 0.29289), n10[1] * s10];
  }), T(_, "ang", (e10, t10) => Math.atan2(_.cpr(e10, t10), _.dpr(e10, t10))), T(_, "angle", (e10, t10) => Math.atan2(t10[1] - e10[1], t10[0] - e10[0])), T(_, "med", (e10, t10) => _.mul(_.add(e10, t10), 0.5)), T(_, "rot", (e10, t10 = 0) => [e10[0] * Math.cos(t10) - e10[1] * Math.sin(t10), e10[0] * Math.sin(t10) + e10[1] * Math.cos(t10)]), T(_, "rotWith", (e10, t10, n10 = 0) => {
    if (0 === n10) return e10;
    let i10 = Math.sin(n10), s10 = Math.cos(n10), r10 = e10[0] - t10[0], a10 = e10[1] - t10[1];
    return [r10 * s10 - a10 * i10 + t10[0], r10 * i10 + a10 * s10 + t10[1]];
  }), T(_, "isEqual", (e10, t10) => e10[0] === t10[0] && e10[1] === t10[1]), T(_, "lrp", (e10, t10, n10) => _.add(e10, _.mul(_.sub(t10, e10), n10))), T(_, "int", (e10, t10, n10, i10, s10 = 1) => {
    let r10 = (_.clamp(n10, i10) - n10) / (i10 - n10);
    return _.add(_.mul(e10, 1 - r10), _.mul(t10, s10));
  }), T(_, "ang3", (e10, t10, n10) => {
    let i10 = _.vec(t10, e10), s10 = _.vec(t10, n10);
    return _.ang(i10, s10);
  }), T(_, "abs", (e10) => [Math.abs(e10[0]), Math.abs(e10[1])]), T(_, "rescale", (e10, t10) => {
    let n10 = _.len(e10);
    return [t10 * e10[0] / n10, t10 * e10[1] / n10];
  }), T(_, "isLeft", (e10, t10, n10) => (t10[0] - e10[0]) * (n10[1] - e10[1]) - (n10[0] - e10[0]) * (t10[1] - e10[1])), T(_, "clockwise", (e10, t10, n10) => _.isLeft(e10, t10, n10) > 0), T(_, "toFixed", (e10) => e10.map((e11) => Math.round(100 * e11) / 100)), T(_, "nearestPointOnLineThroughPoint", (e10, t10, n10) => _.add(e10, _.mul(t10, _.pry(_.sub(n10, e10), t10)))), T(_, "distanceToLineThroughPoint", (e10, t10, n10) => _.dist(n10, _.nearestPointOnLineThroughPoint(e10, t10, n10))), T(_, "nearestPointOnLineSegment", (e10, t10, n10, i10 = true) => {
    let s10 = _.uni(_.sub(t10, e10)), r10 = _.add(e10, _.mul(s10, _.pry(_.sub(n10, e10), s10)));
    if (i10) {
      if (r10[0] < Math.min(e10[0], t10[0])) return e10[0] < t10[0] ? e10 : t10;
      if (r10[0] > Math.max(e10[0], t10[0])) return e10[0] > t10[0] ? e10 : t10;
      if (r10[1] < Math.min(e10[1], t10[1])) return e10[1] < t10[1] ? e10 : t10;
      if (r10[1] > Math.max(e10[1], t10[1])) return e10[1] > t10[1] ? e10 : t10;
    }
    return r10;
  }), T(_, "distanceToLineSegment", (e10, t10, n10, i10 = true) => _.dist(n10, _.nearestPointOnLineSegment(e10, t10, n10, i10))), T(_, "nearestPointOnBounds", (e10, t10) => [_.clamp(t10[0], e10.minX, e10.maxX), _.clamp(t10[1], e10.minY, e10.maxY)]), T(_, "distanceToBounds", (e10, t10) => _.dist(t10, _.nearestPointOnBounds(e10, t10))), T(_, "nudge", (e10, t10, n10) => _.isEqual(e10, t10) ? e10 : _.add(e10, _.mul(_.uni(_.sub(t10, e10)), n10))), T(_, "nudgeAtAngle", (e10, t10, n10) => [Math.cos(t10) * n10 + e10[0], Math.sin(t10) * n10 + e10[1]]), T(_, "toPrecision", (e10, t10 = 4) => [+e10[0].toPrecision(t10), +e10[1].toPrecision(t10)]), T(_, "pointsBetween", (e10, t10, n10 = 6) => Array.from(Array(n10)).map((i10, s10) => {
    let r10 = s10 / (n10 - 1), a10 = Math.min(1, 0.5 + Math.abs(0.5 - r10));
    return [..._.lrp(e10, t10, r10), a10];
  })), T(_, "slope", (e10, t10) => e10[0] === t10[0] ? 0 / 0 : (e10[1] - t10[1]) / (e10[0] - t10[0])), T(_, "max", (...e10) => [Math.max(...e10.map((e11) => e11[0])), Math.max(...e10.map((e11) => e11[1]))]), T(_, "min", (...e10) => [Math.min(...e10.map((e11) => e11[0])), Math.min(...e10.map((e11) => e11[1]))]), e.s(["f", 0, _], 492696);
  let A = { toVector: (e10, t10) => (void 0 === e10 && (e10 = t10), Array.isArray(e10) ? e10 : [e10, e10]), add: (e10, t10) => [e10[0] + t10[0], e10[1] + t10[1]], sub: (e10, t10) => [e10[0] - t10[0], e10[1] - t10[1]], addTo(e10, t10) {
    e10[0] += t10[0], e10[1] += t10[1];
  }, subTo(e10, t10) {
    e10[0] -= t10[0], e10[1] -= t10[1];
  } };
  function O(e10, t10, n10) {
    return 0 === t10 || 1 / 0 === Math.abs(t10) ? Math.pow(e10, 5 * n10) : e10 * t10 * n10 / (t10 + n10 * e10);
  }
  function D(e10, t10, n10, i10 = 0.15) {
    return 0 === i10 ? Math.max(t10, Math.min(e10, n10)) : e10 < t10 ? -O(t10 - e10, n10 - t10, i10) + t10 : e10 > n10 ? +O(e10 - n10, n10 - t10, i10) + n10 : e10;
  }
  function R(e10, t10, n10) {
    return t10 in e10 ? Object.defineProperty(e10, t10, { value: n10, enumerable: true, configurable: true, writable: true }) : e10[t10] = n10, e10;
  }
  function j(e10, t10) {
    var n10 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var i10 = Object.getOwnPropertySymbols(e10);
      t10 && (i10 = i10.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), n10.push.apply(n10, i10);
    }
    return n10;
  }
  function L(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var n10 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? j(Object(n10), true).forEach(function(t11) {
        R(e10, t11, n10[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(n10)) : j(Object(n10)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(n10, t11));
      });
    }
    return e10;
  }
  let z = { pointer: { start: "down", change: "move", end: "up" }, mouse: { start: "down", change: "move", end: "up" }, touch: { start: "start", change: "move", end: "end" }, gesture: { start: "start", change: "change", end: "end" } };
  function H(e10) {
    return e10 ? e10[0].toUpperCase() + e10.slice(1) : "";
  }
  let F = ["enter", "leave"], N = ["gotpointercapture", "lostpointercapture"];
  function U(e10) {
    return "touches" in e10;
  }
  function K(e10) {
    return U(e10) ? "touch" : "pointerType" in e10 ? e10.pointerType : "mouse";
  }
  function X(e10) {
    return U(e10) ? ("touchend" === e10.type || "touchcancel" === e10.type ? e10.changedTouches : e10.targetTouches)[0] : e10;
  }
  function $(e10, t10) {
    let n10 = t10.clientX - e10.clientX, i10 = t10.clientY - e10.clientY, s10 = (t10.clientX + e10.clientX) / 2, r10 = (t10.clientY + e10.clientY) / 2, a10 = Math.hypot(n10, i10);
    return { angle: -(180 * Math.atan2(n10, i10)) / Math.PI, distance: a10, origin: [s10, r10] };
  }
  function G(e10, t10) {
    let [n10, i10] = Array.from(e10.touches).filter((e11) => t10.includes(e11.identifier));
    return $(n10, i10);
  }
  function Y(e10) {
    let t10 = X(e10);
    return U(e10) ? t10.identifier : t10.pointerId;
  }
  function W(e10) {
    let t10 = X(e10);
    return [t10.clientX, t10.clientY];
  }
  function V(e10) {
    let { deltaX: t10, deltaY: n10, deltaMode: i10 } = e10;
    return 1 === i10 ? (t10 *= 40, n10 *= 40) : 2 === i10 && (t10 *= 800, n10 *= 800), [t10, n10];
  }
  function Z(e10, ...t10) {
    return "function" == typeof e10 ? e10(...t10) : e10;
  }
  function q() {
  }
  function J(e10, t10) {
    return Object.assign({}, t10, e10 || {});
  }
  class Q {
    constructor(e10, t10, n10) {
      this.ctrl = e10, this.args = t10, this.key = n10, this.state || (this.state = {}, this.computeValues([0, 0]), this.computeInitial(), this.init && this.init(), this.reset());
    }
    get state() {
      return this.ctrl.state[this.key];
    }
    set state(e10) {
      this.ctrl.state[this.key] = e10;
    }
    get shared() {
      return this.ctrl.state.shared;
    }
    get eventStore() {
      return this.ctrl.gestureEventStores[this.key];
    }
    get timeoutStore() {
      return this.ctrl.gestureTimeoutStores[this.key];
    }
    get config() {
      return this.ctrl.config[this.key];
    }
    get sharedConfig() {
      return this.ctrl.config.shared;
    }
    get handler() {
      return this.ctrl.handlers[this.key];
    }
    reset() {
      let { state: e10, shared: t10, ingKey: n10, args: i10 } = this;
      t10[n10] = e10._active = e10.active = e10._blocked = e10._force = false, e10._step = [false, false], e10.intentional = false, e10._movement = [0, 0], e10._distance = [0, 0], e10._direction = [0, 0], e10._delta = [0, 0], e10._bounds = [[-1 / 0, 1 / 0], [-1 / 0, 1 / 0]], e10.args = i10, e10.axis = void 0, e10.memo = void 0, e10.elapsedTime = 0, e10.direction = [0, 0], e10.distance = [0, 0], e10.overflow = [0, 0], e10._movementBound = [false, false], e10.velocity = [0, 0], e10.movement = [0, 0], e10.delta = [0, 0], e10.timeStamp = 0;
    }
    start(e10) {
      let t10 = this.state, n10 = this.config;
      t10._active || (this.reset(), this.computeInitial(), t10._active = true, t10.target = e10.target, t10.currentTarget = e10.currentTarget, t10.lastOffset = n10.from ? Z(n10.from, t10) : t10.offset, t10.offset = t10.lastOffset), t10.startTime = t10.timeStamp = e10.timeStamp;
    }
    computeValues(e10) {
      let t10 = this.state;
      t10._values = e10, t10.values = this.config.transform(e10);
    }
    computeInitial() {
      let e10 = this.state;
      e10._initial = e10._values, e10.initial = e10.values;
    }
    compute(e10) {
      let { state: t10, config: n10, shared: i10 } = this;
      t10.args = this.args;
      let s10 = 0;
      if (e10 && (t10.event = e10, n10.preventDefault && e10.cancelable && t10.event.preventDefault(), t10.type = e10.type, i10.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size, i10.locked = !!document.pointerLockElement, Object.assign(i10, (function(e11) {
        let t11 = {};
        if ("buttons" in e11 && (t11.buttons = e11.buttons), "shiftKey" in e11) {
          let { shiftKey: n11, altKey: i11, metaKey: s11, ctrlKey: r11 } = e11;
          Object.assign(t11, { shiftKey: n11, altKey: i11, metaKey: s11, ctrlKey: r11 });
        }
        return t11;
      })(e10)), i10.down = i10.pressed = i10.buttons % 2 == 1 || i10.touches > 0, s10 = e10.timeStamp - t10.timeStamp, t10.timeStamp = e10.timeStamp, t10.elapsedTime = t10.timeStamp - t10.startTime), t10._active) {
        let e11 = t10._delta.map(Math.abs);
        A.addTo(t10._distance, e11);
      }
      this.axisIntent && this.axisIntent(e10);
      let [r10, a10] = t10._movement, [o10, l10] = n10.threshold, { _step: d2, values: c2 } = t10;
      if (n10.hasCustomTransform ? (false === d2[0] && (d2[0] = Math.abs(r10) >= o10 && c2[0]), false === d2[1] && (d2[1] = Math.abs(a10) >= l10 && c2[1])) : (false === d2[0] && (d2[0] = Math.abs(r10) >= o10 && Math.sign(r10) * o10), false === d2[1] && (d2[1] = Math.abs(a10) >= l10 && Math.sign(a10) * l10)), t10.intentional = false !== d2[0] || false !== d2[1], !t10.intentional) return;
      let h2 = [0, 0];
      if (n10.hasCustomTransform) {
        let [e11, t11] = c2;
        h2[0] = false !== d2[0] ? e11 - d2[0] : 0, h2[1] = false !== d2[1] ? t11 - d2[1] : 0;
      } else h2[0] = false !== d2[0] ? r10 - d2[0] : 0, h2[1] = false !== d2[1] ? a10 - d2[1] : 0;
      this.restrictToAxis && !t10._blocked && this.restrictToAxis(h2);
      let u2 = t10.offset, p2 = t10._active && !t10._blocked || t10.active;
      p2 && (t10.first = t10._active && !t10.active, t10.last = !t10._active && t10.active, t10.active = i10[this.ingKey] = t10._active, e10 && (t10.first && ("bounds" in n10 && (t10._bounds = Z(n10.bounds, t10)), this.setup && this.setup()), t10.movement = h2, this.computeOffset()));
      let [g2, m2] = t10.offset, [[f2, v2], [b2, y2]] = t10._bounds;
      t10.overflow = [g2 < f2 ? -1 : +(g2 > v2), m2 < b2 ? -1 : +(m2 > y2)], t10._movementBound[0] = !!t10.overflow[0] && (false === t10._movementBound[0] ? t10._movement[0] : t10._movementBound[0]), t10._movementBound[1] = !!t10.overflow[1] && (false === t10._movementBound[1] ? t10._movement[1] : t10._movementBound[1]);
      let S2 = t10._active && n10.rubberband || [0, 0];
      if (t10.offset = (function(e11, [t11, n11], [i11, s11]) {
        let [[r11, a11], [o11, l11]] = e11;
        return [D(t11, r11, a11, i11), D(n11, o11, l11, s11)];
      })(t10._bounds, t10.offset, S2), t10.delta = A.sub(t10.offset, u2), this.computeMovement(), p2 && (!t10.last || s10 > 32)) {
        t10.delta = A.sub(t10.offset, u2);
        let e11 = t10.delta.map(Math.abs);
        A.addTo(t10.distance, e11), t10.direction = t10.delta.map(Math.sign), t10._direction = t10._delta.map(Math.sign), !t10.first && s10 > 0 && (t10.velocity = [e11[0] / s10, e11[1] / s10]);
      }
    }
    emit() {
      let e10 = this.state, t10 = this.shared, n10 = this.config;
      if (e10._active || this.clean(), (e10._blocked || !e10.intentional) && !e10._force && !n10.triggerAllEvents) return;
      let i10 = this.handler(L(L(L({}, t10), e10), {}, { [this.aliasKey]: e10.values }));
      void 0 !== i10 && (e10.memo = i10);
    }
    clean() {
      this.eventStore.clean(), this.timeoutStore.clean();
    }
  }
  class ee extends Q {
    constructor(...e10) {
      super(...e10), R(this, "aliasKey", "xy");
    }
    reset() {
      super.reset(), this.state.axis = void 0;
    }
    init() {
      this.state.offset = [0, 0], this.state.lastOffset = [0, 0];
    }
    computeOffset() {
      this.state.offset = A.add(this.state.lastOffset, this.state.movement);
    }
    computeMovement() {
      this.state.movement = A.sub(this.state.offset, this.state.lastOffset);
    }
    axisIntent(e10) {
      let t10 = this.state, n10 = this.config;
      if (!t10.axis && e10) {
        let i10 = "object" == typeof n10.axisThreshold ? n10.axisThreshold[K(e10)] : n10.axisThreshold;
        t10.axis = (function([e11, t11], n11) {
          let i11 = Math.abs(e11), s10 = Math.abs(t11);
          return i11 > s10 && i11 > n11 ? "x" : s10 > i11 && s10 > n11 ? "y" : void 0;
        })(t10._movement, i10);
      }
      t10._blocked = (n10.lockDirection || !!n10.axis) && !t10.axis || !!n10.axis && n10.axis !== t10.axis;
    }
    restrictToAxis(e10) {
      if (this.config.axis || this.config.lockDirection) switch (this.state.axis) {
        case "x":
          e10[1] = 0;
          break;
        case "y":
          e10[0] = 0;
      }
    }
  }
  let et = (e10) => e10, en = { enabled: (e10 = true) => e10, eventOptions: (e10, t10, n10) => L(L({}, n10.shared.eventOptions), e10), preventDefault: (e10 = false) => e10, triggerAllEvents: (e10 = false) => e10, rubberband(e10 = 0) {
    switch (e10) {
      case true:
        return [0.15, 0.15];
      case false:
        return [0, 0];
      default:
        return A.toVector(e10);
    }
  }, from: (e10) => "function" == typeof e10 ? e10 : null != e10 ? A.toVector(e10) : void 0, transform(e10, t10, n10) {
    let i10 = e10 || n10.shared.transform;
    return this.hasCustomTransform = !!i10, i10 || et;
  }, threshold: (e10) => A.toVector(e10, 0) }, ei = 0, es = L(L({}, en), {}, { axis(e10, t10, { axis: n10 }) {
    if (this.lockDirection = "lock" === n10, !this.lockDirection) return n10;
  }, axisThreshold: (e10 = ei) => e10, bounds(e10 = {}) {
    if ("function" == typeof e10) return (t11) => es.bounds(e10(t11));
    if ("current" in e10) return () => e10.current;
    if ("function" == typeof HTMLElement && e10 instanceof HTMLElement) return e10;
    let { left: t10 = -1 / 0, right: n10 = 1 / 0, top: i10 = -1 / 0, bottom: s10 = 1 / 0 } = e10;
    return [[t10, n10], [i10, s10]];
  } }), er = { ArrowRight: (e10 = 1) => [10 * e10, 0], ArrowLeft: (e10 = 1) => [-10 * e10, 0], ArrowUp: (e10 = 1) => [0, -10 * e10], ArrowDown: (e10 = 1) => [0, 10 * e10] }, ea = "u" > typeof window && window.document && window.document.createElement;
  function eo() {
    return ea && "ontouchstart" in window || ea && window.navigator.maxTouchPoints > 1;
  }
  let el = { isBrowser: ea, gesture: (function() {
    try {
      return "constructor" in GestureEvent;
    } catch (e10) {
      return false;
    }
  })(), touch: eo(), touchscreen: eo(), pointer: ea && "onpointerdown" in window, pointerLock: ea && "exitPointerLock" in window.document }, ed = { mouse: 0, touch: 0, pen: 8 }, ec = L(L({}, es), {}, { device(e10, t10, { pointer: { touch: n10 = false, lock: i10 = false, mouse: s10 = false } = {} }) {
    return (this.pointerLock = i10 && el.pointerLock, el.touch && n10) ? "touch" : this.pointerLock ? "mouse" : el.pointer && !s10 ? "pointer" : el.touch ? "touch" : "mouse";
  }, preventScrollAxis(e10, t10, { preventScroll: n10 }) {
    if (this.preventScrollDelay = "number" == typeof n10 ? n10 : n10 || void 0 === n10 && e10 ? 250 : void 0, el.touchscreen && false !== n10) return e10 || (void 0 !== n10 ? "y" : void 0);
  }, pointerCapture(e10, t10, { pointer: { capture: n10 = true, buttons: i10 = 1 } = {} }) {
    return this.pointerButtons = i10, !this.pointerLock && "pointer" === this.device && n10;
  }, keys: (e10 = true) => e10, threshold(e10, t10, { filterTaps: n10 = false, tapsThreshold: i10 = 3, axis: s10 }) {
    let r10 = A.toVector(e10, n10 ? i10 : +!!s10);
    return this.filterTaps = n10, this.tapsThreshold = i10, r10;
  }, swipe({ velocity: e10 = 0.5, distance: t10 = 50, duration: n10 = 250 } = {}) {
    return { velocity: this.transform(A.toVector(e10)), distance: this.transform(A.toVector(t10)), duration: n10 };
  }, delay(e10 = 0) {
    switch (e10) {
      case true:
        return 180;
      case false:
        return 0;
      default:
        return e10;
    }
  }, axisThreshold: (e10) => e10 ? L(L({}, ed), e10) : ed }), eh = L(L({}, en), {}, { device(e10, t10, { shared: n10, pointer: { touch: i10 = false } = {} }) {
    if (n10.target && !el.touch && el.gesture) return "gesture";
    if (el.touch && i10) return "touch";
    if (el.touchscreen) {
      if (el.pointer) return "pointer";
      if (el.touch) return "touch";
    }
  }, bounds(e10, t10, { scaleBounds: n10 = {}, angleBounds: i10 = {} }) {
    let s10 = (e11) => {
      let t11 = J(Z(n10, e11), { min: -1 / 0, max: 1 / 0 });
      return [t11.min, t11.max];
    }, r10 = (e11) => {
      let t11 = J(Z(i10, e11), { min: -1 / 0, max: 1 / 0 });
      return [t11.min, t11.max];
    };
    return "function" != typeof n10 && "function" != typeof i10 ? [s10(), r10()] : (e11) => [s10(e11), r10(e11)];
  }, threshold(e10, t10, n10) {
    return this.lockDirection = "lock" === n10.axis, A.toVector(e10, this.lockDirection ? [0.1, 3] : 0);
  }, modifierKey: (e10) => void 0 === e10 ? "ctrlKey" : e10 }), eu = L(L({}, es), {}, { mouseOnly: (e10 = true) => e10 }), ep = L(L({}, es), {}, { mouseOnly: (e10 = true) => e10 }), eg = /* @__PURE__ */ new Map(), em = /* @__PURE__ */ new Map();
  function ef(e10) {
    eg.set(e10.key, e10.engine), em.set(e10.key, e10.resolver);
  }
  let ev = { key: "drag", engine: class extends ee {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "dragging");
    }
    reset() {
      super.reset();
      let e10 = this.state;
      e10._pointerId = void 0, e10._pointerActive = false, e10._keyboardActive = false, e10._preventScroll = false, e10._delayed = false, e10.swipe = [0, 0], e10.tap = false, e10.canceled = false, e10.cancel = this.cancel.bind(this);
    }
    setup() {
      let e10 = this.state;
      if (e10._bounds instanceof HTMLElement) {
        let t10 = e10._bounds.getBoundingClientRect(), n10 = e10.currentTarget.getBoundingClientRect(), i10 = { left: t10.left - n10.left + e10.offset[0], right: t10.right - n10.right + e10.offset[0], top: t10.top - n10.top + e10.offset[1], bottom: t10.bottom - n10.bottom + e10.offset[1] };
        e10._bounds = es.bounds(i10);
      }
    }
    cancel() {
      let e10 = this.state;
      e10.canceled || (e10.canceled = true, e10._active = false, setTimeout(() => {
        this.compute(), this.emit();
      }, 0));
    }
    setActive() {
      this.state._active = this.state._pointerActive || this.state._keyboardActive;
    }
    clean() {
      this.pointerClean(), this.state._pointerActive = false, this.state._keyboardActive = false, super.clean();
    }
    pointerDown(e10) {
      let t10 = this.config, n10 = this.state;
      if (null != e10.buttons && (Array.isArray(t10.pointerButtons) ? !t10.pointerButtons.includes(e10.buttons) : -1 !== t10.pointerButtons && t10.pointerButtons !== e10.buttons)) return;
      let i10 = this.ctrl.setEventIds(e10);
      t10.pointerCapture && e10.target.setPointerCapture(e10.pointerId), i10 && i10.size > 1 && n10._pointerActive || (this.start(e10), this.setupPointer(e10), n10._pointerId = Y(e10), n10._pointerActive = true, this.computeValues(W(e10)), this.computeInitial(), t10.preventScrollAxis && "mouse" !== K(e10) ? (n10._active = false, this.setupScrollPrevention(e10)) : t10.delay > 0 ? (this.setupDelayTrigger(e10), t10.triggerAllEvents && (this.compute(e10), this.emit())) : this.startPointerDrag(e10));
    }
    startPointerDrag(e10) {
      let t10 = this.state;
      t10._active = true, t10._preventScroll = true, t10._delayed = false, this.compute(e10), this.emit();
    }
    pointerMove(e10) {
      let t10 = this.state, n10 = this.config;
      if (!t10._pointerActive || t10.type === e10.type && e10.timeStamp === t10.timeStamp) return;
      let i10 = Y(e10);
      if (void 0 !== t10._pointerId && i10 !== t10._pointerId) return;
      let s10 = W(e10);
      if (document.pointerLockElement === e10.target ? t10._delta = [e10.movementX, e10.movementY] : (t10._delta = A.sub(s10, t10._values), this.computeValues(s10)), A.addTo(t10._movement, t10._delta), this.compute(e10), t10._delayed && t10.intentional) {
        this.timeoutStore.remove("dragDelay"), t10.active = false, this.startPointerDrag(e10);
        return;
      }
      if (n10.preventScrollAxis && !t10._preventScroll) if (!t10.axis) return;
      else if (t10.axis === n10.preventScrollAxis || "xy" === n10.preventScrollAxis) {
        t10._active = false, this.clean();
        return;
      } else {
        this.timeoutStore.remove("startPointerDrag"), this.startPointerDrag(e10);
        return;
      }
      this.emit();
    }
    pointerUp(e10) {
      this.ctrl.setEventIds(e10);
      try {
        this.config.pointerCapture && e10.target.hasPointerCapture(e10.pointerId) && e10.target.releasePointerCapture(e10.pointerId);
      } catch (e11) {
      }
      let t10 = this.state, n10 = this.config;
      if (!t10._active || !t10._pointerActive) return;
      let i10 = Y(e10);
      if (void 0 !== t10._pointerId && i10 !== t10._pointerId) return;
      this.state._pointerActive = false, this.setActive(), this.compute(e10);
      let [s10, r10] = t10._distance;
      if (t10.tap = s10 <= n10.tapsThreshold && r10 <= n10.tapsThreshold, t10.tap && n10.filterTaps) t10._force = true;
      else {
        let [e11, i11] = t10.direction, [s11, r11] = t10.velocity, [a10, o10] = t10.movement, [l10, d2] = n10.swipe.velocity, [c2, h2] = n10.swipe.distance, u2 = n10.swipe.duration;
        t10.elapsedTime < u2 && (Math.abs(s11) > l10 && Math.abs(a10) > c2 && (t10.swipe[0] = e11), Math.abs(r11) > d2 && Math.abs(o10) > h2 && (t10.swipe[1] = i11));
      }
      this.emit();
    }
    pointerClick(e10) {
      !this.state.tap && e10.detail > 0 && (e10.preventDefault(), e10.stopPropagation());
    }
    setupPointer(e10) {
      let t10 = this.config, n10 = t10.device;
      t10.pointerLock && e10.currentTarget.requestPointerLock(), t10.pointerCapture || (this.eventStore.add(this.sharedConfig.window, n10, "change", this.pointerMove.bind(this)), this.eventStore.add(this.sharedConfig.window, n10, "end", this.pointerUp.bind(this)), this.eventStore.add(this.sharedConfig.window, n10, "cancel", this.pointerUp.bind(this)));
    }
    pointerClean() {
      this.config.pointerLock && document.pointerLockElement === this.state.currentTarget && document.exitPointerLock();
    }
    preventScroll(e10) {
      this.state._preventScroll && e10.cancelable && e10.preventDefault();
    }
    setupScrollPrevention(e10) {
      var t10;
      this.state._preventScroll = false, "persist" in (t10 = e10) && "function" == typeof t10.persist && t10.persist();
      let n10 = this.eventStore.add(this.sharedConfig.window, "touch", "change", this.preventScroll.bind(this), { passive: false });
      this.eventStore.add(this.sharedConfig.window, "touch", "end", n10), this.eventStore.add(this.sharedConfig.window, "touch", "cancel", n10), this.timeoutStore.add("startPointerDrag", this.startPointerDrag.bind(this), this.config.preventScrollDelay, e10);
    }
    setupDelayTrigger(e10) {
      this.state._delayed = true, this.timeoutStore.add("dragDelay", () => {
        this.state._step = [0, 0], this.startPointerDrag(e10);
      }, this.config.delay);
    }
    keyDown(e10) {
      let t10 = er[e10.key];
      if (t10) {
        let n10 = this.state, i10 = e10.shiftKey ? 10 : e10.altKey ? 0.1 : 1;
        this.start(e10), n10._delta = t10(i10), n10._keyboardActive = true, A.addTo(n10._movement, n10._delta), this.compute(e10), this.emit();
      }
    }
    keyUp(e10) {
      e10.key in er && (this.state._keyboardActive = false, this.setActive(), this.compute(e10), this.emit());
    }
    bind(e10) {
      let t10 = this.config.device;
      e10(t10, "start", this.pointerDown.bind(this)), this.config.pointerCapture && (e10(t10, "change", this.pointerMove.bind(this)), e10(t10, "end", this.pointerUp.bind(this)), e10(t10, "cancel", this.pointerUp.bind(this)), e10("lostPointerCapture", "", this.pointerUp.bind(this))), this.config.keys && (e10("key", "down", this.keyDown.bind(this)), e10("key", "up", this.keyUp.bind(this))), this.config.filterTaps && e10("click", "", this.pointerClick.bind(this), { capture: true, passive: false });
    }
  }, resolver: ec }, eb = { key: "hover", engine: class extends ee {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "hovering");
    }
    enter(e10) {
      this.config.mouseOnly && "mouse" !== e10.pointerType || (this.start(e10), this.computeValues(W(e10)), this.compute(e10), this.emit());
    }
    leave(e10) {
      if (this.config.mouseOnly && "mouse" !== e10.pointerType) return;
      let t10 = this.state;
      if (!t10._active) return;
      t10._active = false;
      let n10 = W(e10);
      t10._movement = t10._delta = A.sub(n10, t10._values), this.computeValues(n10), this.compute(e10), t10.delta = t10.movement, this.emit();
    }
    bind(e10) {
      e10("pointer", "enter", this.enter.bind(this)), e10("pointer", "leave", this.leave.bind(this));
    }
  }, resolver: ep }, ey = { key: "move", engine: class extends ee {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "moving");
    }
    move(e10) {
      this.config.mouseOnly && "mouse" !== e10.pointerType || (this.state._active ? this.moveChange(e10) : this.moveStart(e10), this.timeoutStore.add("moveEnd", this.moveEnd.bind(this)));
    }
    moveStart(e10) {
      this.start(e10), this.computeValues(W(e10)), this.compute(e10), this.computeInitial(), this.emit();
    }
    moveChange(e10) {
      if (!this.state._active) return;
      let t10 = W(e10), n10 = this.state;
      n10._delta = A.sub(t10, n10._values), A.addTo(n10._movement, n10._delta), this.computeValues(t10), this.compute(e10), this.emit();
    }
    moveEnd(e10) {
      this.state._active && (this.state._active = false, this.compute(e10), this.emit());
    }
    bind(e10) {
      e10("pointer", "change", this.move.bind(this)), e10("pointer", "leave", this.moveEnd.bind(this));
    }
  }, resolver: eu }, eS = { key: "pinch", engine: class extends Q {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "pinching"), R(this, "aliasKey", "da");
    }
    init() {
      this.state.offset = [1, 0], this.state.lastOffset = [1, 0], this.state._pointerEvents = /* @__PURE__ */ new Map();
    }
    reset() {
      super.reset();
      let e10 = this.state;
      e10._touchIds = [], e10.canceled = false, e10.cancel = this.cancel.bind(this), e10.turns = 0;
    }
    computeOffset() {
      let { type: e10, movement: t10, lastOffset: n10 } = this.state;
      "wheel" === e10 ? this.state.offset = A.add(t10, n10) : this.state.offset = [(1 + t10[0]) * n10[0], t10[1] + n10[1]];
    }
    computeMovement() {
      let { offset: e10, lastOffset: t10 } = this.state;
      this.state.movement = [e10[0] / t10[0], e10[1] - t10[1]];
    }
    axisIntent() {
      let e10 = this.state, [t10, n10] = e10._movement;
      if (!e10.axis) {
        let i10 = 30 * Math.abs(t10) - Math.abs(n10);
        i10 < 0 ? e10.axis = "angle" : i10 > 0 && (e10.axis = "scale");
      }
    }
    restrictToAxis(e10) {
      this.config.lockDirection && ("scale" === this.state.axis ? e10[1] = 0 : "angle" === this.state.axis && (e10[0] = 0));
    }
    cancel() {
      let e10 = this.state;
      e10.canceled || setTimeout(() => {
        e10.canceled = true, e10._active = false, this.compute(), this.emit();
      }, 0);
    }
    touchStart(e10) {
      this.ctrl.setEventIds(e10);
      let t10 = this.state, n10 = this.ctrl.touchIds;
      if (t10._active && t10._touchIds.every((e11) => n10.has(e11)) || n10.size < 2) return;
      this.start(e10), t10._touchIds = Array.from(n10).slice(0, 2);
      let i10 = G(e10, t10._touchIds);
      this.pinchStart(e10, i10);
    }
    pointerStart(e10) {
      if (null != e10.buttons && e10.buttons % 2 != 1) return;
      this.ctrl.setEventIds(e10), e10.target.setPointerCapture(e10.pointerId);
      let t10 = this.state, n10 = t10._pointerEvents, i10 = this.ctrl.pointerIds;
      if (t10._active && Array.from(n10.keys()).every((e11) => i10.has(e11)) || (n10.size < 2 && n10.set(e10.pointerId, e10), t10._pointerEvents.size < 2)) return;
      this.start(e10);
      let s10 = $(...Array.from(n10.values()));
      this.pinchStart(e10, s10);
    }
    pinchStart(e10, t10) {
      this.state.origin = t10.origin, this.computeValues([t10.distance, t10.angle]), this.computeInitial(), this.compute(e10), this.emit();
    }
    touchMove(e10) {
      if (!this.state._active) return;
      let t10 = G(e10, this.state._touchIds);
      this.pinchMove(e10, t10);
    }
    pointerMove(e10) {
      let t10 = this.state._pointerEvents;
      if (t10.has(e10.pointerId) && t10.set(e10.pointerId, e10), !this.state._active) return;
      let n10 = $(...Array.from(t10.values()));
      this.pinchMove(e10, n10);
    }
    pinchMove(e10, t10) {
      let n10 = this.state, i10 = n10._values[1], s10 = t10.angle - i10, r10 = 0;
      Math.abs(s10) > 270 && (r10 += Math.sign(s10)), this.computeValues([t10.distance, t10.angle - 360 * r10]), n10.origin = t10.origin, n10.turns = r10, n10._movement = [n10._values[0] / n10._initial[0] - 1, n10._values[1] - n10._initial[1]], this.compute(e10), this.emit();
    }
    touchEnd(e10) {
      this.ctrl.setEventIds(e10), this.state._active && this.state._touchIds.some((e11) => !this.ctrl.touchIds.has(e11)) && (this.state._active = false, this.compute(e10), this.emit());
    }
    pointerEnd(e10) {
      let t10 = this.state;
      this.ctrl.setEventIds(e10);
      try {
        e10.target.releasePointerCapture(e10.pointerId);
      } catch (e11) {
      }
      t10._pointerEvents.has(e10.pointerId) && t10._pointerEvents.delete(e10.pointerId), t10._active && t10._pointerEvents.size < 2 && (t10._active = false, this.compute(e10), this.emit());
    }
    gestureStart(e10) {
      e10.cancelable && e10.preventDefault();
      let t10 = this.state;
      t10._active || (this.start(e10), this.computeValues([e10.scale, e10.rotation]), t10.origin = [e10.clientX, e10.clientY], this.compute(e10), this.emit());
    }
    gestureMove(e10) {
      if (e10.cancelable && e10.preventDefault(), !this.state._active) return;
      let t10 = this.state;
      this.computeValues([e10.scale, e10.rotation]), t10.origin = [e10.clientX, e10.clientY];
      let n10 = t10._movement;
      t10._movement = [e10.scale - 1, e10.rotation], t10._delta = A.sub(t10._movement, n10), this.compute(e10), this.emit();
    }
    gestureEnd(e10) {
      this.state._active && (this.state._active = false, this.compute(e10), this.emit());
    }
    wheel(e10) {
      let t10 = this.config.modifierKey;
      (!t10 || e10[t10]) && (this.state._active ? this.wheelChange(e10) : this.wheelStart(e10), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this)));
    }
    wheelStart(e10) {
      this.start(e10), this.wheelChange(e10);
    }
    wheelChange(e10) {
      "uv" in e10 || e10.cancelable && e10.preventDefault();
      let t10 = this.state;
      t10._delta = [-V(e10)[1] / 100 * t10.offset[0], 0], A.addTo(t10._movement, t10._delta), this.state.origin = [e10.clientX, e10.clientY], this.compute(e10), this.emit();
    }
    wheelEnd() {
      this.state._active && (this.state._active = false, this.compute(), this.emit());
    }
    bind(e10) {
      let t10 = this.config.device;
      t10 && (e10(t10, "start", this[t10 + "Start"].bind(this)), e10(t10, "change", this[t10 + "Move"].bind(this)), e10(t10, "end", this[t10 + "End"].bind(this)), e10(t10, "cancel", this[t10 + "End"].bind(this))), e10("wheel", "", this.wheel.bind(this), { passive: false });
    }
  }, resolver: eh }, eI = { key: "scroll", engine: class extends ee {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "scrolling");
    }
    scroll(e10) {
      this.state._active || this.start(e10), this.scrollChange(e10), this.timeoutStore.add("scrollEnd", this.scrollEnd.bind(this));
    }
    scrollChange(e10) {
      e10.cancelable && e10.preventDefault();
      let t10 = this.state, n10 = (function(e11) {
        var t11, n11;
        let { scrollX: i10, scrollY: s10, scrollLeft: r10, scrollTop: a10 } = e11.currentTarget;
        return [null != (t11 = null != i10 ? i10 : r10) ? t11 : 0, null != (n11 = null != s10 ? s10 : a10) ? n11 : 0];
      })(e10);
      t10._delta = A.sub(n10, t10._values), A.addTo(t10._movement, t10._delta), this.computeValues(n10), this.compute(e10), this.emit();
    }
    scrollEnd() {
      this.state._active && (this.state._active = false, this.compute(), this.emit());
    }
    bind(e10) {
      e10("scroll", "", this.scroll.bind(this));
    }
  }, resolver: es }, ew = { key: "wheel", engine: class extends ee {
    constructor(...e10) {
      super(...e10), R(this, "ingKey", "wheeling");
    }
    wheel(e10) {
      this.state._active || this.start(e10), this.wheelChange(e10), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this));
    }
    wheelChange(e10) {
      let t10 = this.state;
      t10._delta = V(e10), A.addTo(t10._movement, t10._delta);
      let [n10, i10] = t10.overflow, [s10, r10] = t10._delta, [a10, o10] = t10._direction;
      (n10 < 0 && s10 > 0 && a10 < 0 || n10 > 0 && s10 < 0 && a10 > 0) && (t10._movement[0] = t10._movementBound[0]), (i10 < 0 && r10 > 0 && o10 < 0 || i10 > 0 && r10 < 0 && o10 > 0) && (t10._movement[1] = t10._movementBound[1]), this.compute(e10), this.emit();
    }
    wheelEnd() {
      this.state._active && (this.state._active = false, this.compute(), this.emit());
    }
    bind(e10) {
      e10("wheel", "", this.wheel.bind(this));
    }
  }, resolver: es }, ek = { target(e10) {
    if (e10) return () => "current" in e10 ? e10.current : e10;
  }, enabled: (e10 = true) => e10, window: (e10 = el.isBrowser ? window : void 0) => e10, eventOptions: ({ passive: e10 = true, capture: t10 = false } = {}) => ({ passive: e10, capture: t10 }), transform: (e10) => e10 }, eE = ["target", "eventOptions", "window", "enabled", "transform"];
  function ex(e10 = {}, t10) {
    let n10 = {};
    for (let [i10, s10] of Object.entries(t10)) switch (typeof s10) {
      case "function":
        n10[i10] = s10.call(n10, e10[i10], i10, e10);
        break;
      case "object":
        n10[i10] = ex(e10[i10], s10);
        break;
      case "boolean":
        s10 && (n10[i10] = e10[i10]);
    }
    return n10;
  }
  class eP {
    constructor(e10, t10) {
      R(this, "_listeners", /* @__PURE__ */ new Set()), this._ctrl = e10, this._gestureKey = t10;
    }
    add(e10, t10, n10, i10, s10) {
      let r10 = this._listeners, a10 = (function(e11, t11 = "") {
        let n11 = z[e11];
        return e11 + (n11 && n11[t11] || t11);
      })(t10, n10), o10 = L(L({}, this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}), s10);
      e10.addEventListener(a10, i10, o10);
      let l10 = () => {
        e10.removeEventListener(a10, i10, o10), r10.delete(l10);
      };
      return r10.add(l10), l10;
    }
    clean() {
      this._listeners.forEach((e10) => e10()), this._listeners.clear();
    }
  }
  class eC {
    constructor() {
      R(this, "_timeouts", /* @__PURE__ */ new Map());
    }
    add(e10, t10, n10 = 140, ...i10) {
      this.remove(e10), this._timeouts.set(e10, window.setTimeout(t10, n10, ...i10));
    }
    remove(e10) {
      let t10 = this._timeouts.get(e10);
      t10 && window.clearTimeout(t10);
    }
    clean() {
      this._timeouts.forEach((e10) => void window.clearTimeout(e10)), this._timeouts.clear();
    }
  }
  class eB {
    constructor(e10) {
      var t10, n10;
      R(this, "gestures", /* @__PURE__ */ new Set()), R(this, "_targetEventStore", new eP(this)), R(this, "gestureEventStores", {}), R(this, "gestureTimeoutStores", {}), R(this, "handlers", {}), R(this, "config", {}), R(this, "pointerIds", /* @__PURE__ */ new Set()), R(this, "touchIds", /* @__PURE__ */ new Set()), R(this, "state", { shared: { shiftKey: false, metaKey: false, ctrlKey: false, altKey: false } }), t10 = this, (n10 = e10).drag && eM(t10, "drag"), n10.wheel && eM(t10, "wheel"), n10.scroll && eM(t10, "scroll"), n10.move && eM(t10, "move"), n10.pinch && eM(t10, "pinch"), n10.hover && eM(t10, "hover");
    }
    setEventIds(e10) {
      if (U(e10)) return this.touchIds = new Set(Array.from(e10.touches).filter((t10) => {
        var n10, i10;
        return t10.target === e10.currentTarget || (null == (n10 = e10.currentTarget) || null == (i10 = n10.contains) ? void 0 : i10.call(n10, t10.target));
      }).map((e11) => e11.identifier)), this.touchIds;
      if ("pointerId" in e10) return "pointerup" === e10.type || "pointercancel" === e10.type ? this.pointerIds.delete(e10.pointerId) : "pointerdown" === e10.type && this.pointerIds.add(e10.pointerId), this.pointerIds;
    }
    applyHandlers(e10, t10) {
      this.handlers = e10, this.nativeHandlers = t10;
    }
    applyConfig(e10, t10) {
      this.config = (function(e11, t11) {
        let { target: n10, eventOptions: i10, window: s10, enabled: r10, transform: a10 } = e11, o10 = (function(e12, t12) {
          if (null == e12) return {};
          var n11, i11, s11 = (function(e13, t13) {
            if (null == e13) return {};
            var n12, i12, s12 = {}, r12 = Object.keys(e13);
            for (i12 = 0; i12 < r12.length; i12++) n12 = r12[i12], t13.indexOf(n12) >= 0 || (s12[n12] = e13[n12]);
            return s12;
          })(e12, t12);
          if (Object.getOwnPropertySymbols) {
            var r11 = Object.getOwnPropertySymbols(e12);
            for (i11 = 0; i11 < r11.length; i11++) n11 = r11[i11], !(t12.indexOf(n11) >= 0) && Object.prototype.propertyIsEnumerable.call(e12, n11) && (s11[n11] = e12[n11]);
          }
          return s11;
        })(e11, eE), l10 = { shared: ex({ target: n10, eventOptions: i10, window: s10, enabled: r10, transform: a10 }, ek) };
        if (t11) {
          let e12 = em.get(t11);
          l10[t11] = ex(L({ shared: l10.shared }, o10), e12);
        } else for (let e12 in o10) {
          let t12 = em.get(e12);
          t12 && (l10[e12] = ex(L({ shared: l10.shared }, o10[e12]), t12));
        }
        return l10;
      })(e10, t10);
    }
    clean() {
      for (let e10 of (this._targetEventStore.clean(), this.gestures)) this.gestureEventStores[e10].clean(), this.gestureTimeoutStores[e10].clean();
    }
    effect() {
      return this.config.shared.target && this.bind(), () => this._targetEventStore.clean();
    }
    bind(...e10) {
      let t10, n10 = this.config.shared, i10 = {};
      if (!n10.target || (t10 = n10.target())) {
        if (n10.enabled) {
          for (let n11 of this.gestures) {
            let s11 = this.config[n11], r10 = eT(i10, s11.eventOptions, !!t10);
            s11.enabled && new (eg.get(n11))(this, e10, n11).bind(r10);
          }
          let s10 = eT(i10, n10.eventOptions, !!t10);
          for (let t11 in this.nativeHandlers) s10(t11, "", (n11) => this.nativeHandlers[t11](L(L({}, this.state.shared), {}, { event: n11, args: e10 })), void 0, true);
        }
        for (let e11 in i10) i10[e11] = (function(...e12) {
          return 0 === e12.length ? q : 1 === e12.length ? e12[0] : function() {
            let t11;
            for (let n11 of e12) t11 = n11.apply(this, arguments) || t11;
            return t11;
          };
        })(...i10[e11]);
        if (!t10) return i10;
        for (let e11 in i10) {
          let { device: n11, capture: s10, passive: r10 } = (function(e12) {
            let t11 = e12.substring(2).toLowerCase(), n12 = !!~t11.indexOf("passive");
            n12 && (t11 = t11.replace("passive", ""));
            let i11 = N.includes(t11) ? "capturecapture" : "capture", s11 = !!~t11.indexOf(i11);
            return s11 && (t11 = t11.replace("capture", "")), { device: t11, capture: s11, passive: n12 };
          })(e11);
          this._targetEventStore.add(t10, n11, "", i10[e11], { capture: s10, passive: r10 });
        }
      }
    }
  }
  function eM(e10, t10) {
    e10.gestures.add(t10), e10.gestureEventStores[t10] = new eP(e10, t10), e10.gestureTimeoutStores[t10] = new eC();
  }
  let eT = (e10, t10, n10) => (i10, s10, r10, a10 = {}, o10 = false) => {
    var l10, d2;
    let c2 = null != (l10 = a10.capture) ? l10 : t10.capture, h2 = null != (d2 = a10.passive) ? d2 : t10.passive, u2 = o10 ? i10 : (function(e11, t11 = "", n11 = false) {
      let i11 = z[e11], s11 = i11 && i11[t11] || t11;
      return "on" + H(e11) + H(s11) + (!(function(e12 = false, t12) {
        return e12 && !F.includes(t12);
      })(n11, s11) ? "" : "Capture");
    })(i10, s10, c2);
    n10 && h2 && (u2 += "Passive"), e10[u2] = e10[u2] || [], e10[u2].push(r10);
  }, e_ = /^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;
  function eA(e10, t10, n10, i10, s10, r10) {
    if (!e10.has(n10) || !eg.has(i10)) return;
    let a10 = n10 + "Start", o10 = n10 + "End";
    s10[i10] = (e11) => {
      let i11;
      return e11.first && a10 in t10 && t10[a10](e11), n10 in t10 && (i11 = t10[n10](e11)), e11.last && o10 in t10 && t10[o10](e11), i11;
    }, r10[i10] = r10[i10] || {};
  }
  function eO(e10, t10, n10, i10 = (e11) => e11) {
    return e10 * i10(0.5 - t10 * (0.5 - n10));
  }
  function eD(e10, t10) {
    return [e10[0] + t10[0], e10[1] + t10[1]];
  }
  function eR(e10, t10) {
    return [e10[0] - t10[0], e10[1] - t10[1]];
  }
  function ej(e10, t10) {
    return [e10[0] * t10, e10[1] * t10];
  }
  function eL(e10) {
    return [e10[1], -e10[0]];
  }
  function ez(e10, t10) {
    var n10;
    return (n10 = eR(e10, t10))[0] * n10[0] + n10[1] * n10[1];
  }
  function eH(e10) {
    var t10;
    return t10 = Math.hypot(e10[0], e10[1]), [e10[0] / t10, e10[1] / t10];
  }
  function eF(e10, t10, n10) {
    let i10 = Math.sin(n10), s10 = Math.cos(n10), r10 = e10[0] - t10[0], a10 = e10[1] - t10[1];
    return [r10 * s10 - a10 * i10 + t10[0], r10 * i10 + a10 * s10 + t10[1]];
  }
  function eN(e10, t10, n10) {
    return eD(e10, ej(eR(t10, e10), n10));
  }
  var { min: eU, PI: eK } = Math, eX = eK + 1e-4;
  function e$(e10, ...t10) {
    return { didIntersect: t10.length > 0, message: e10, points: t10 };
  }
  Object.prototype.hasOwnProperty, Object.prototype.propertyIsEnumerable;
  var eG = Object.defineProperty, eY = Object.defineProperties, eW = Object.getOwnPropertyDescriptors, eV = Object.getOwnPropertySymbols, eZ = Object.prototype.hasOwnProperty, eq = Object.prototype.propertyIsEnumerable, eJ = (e10, t10, n10) => t10 in e10 ? eG(e10, t10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[t10] = n10, eQ = (e10, t10) => {
    for (var n10 in t10 || (t10 = {})) eZ.call(t10, n10) && eJ(e10, n10, t10[n10]);
    if (eV) for (var n10 of eV(t10)) eq.call(t10, n10) && eJ(e10, n10, t10[n10]);
    return e10;
  }, e0 = (e10, t10) => {
    var n10 = {};
    for (var i10 in e10) eZ.call(e10, i10) && 0 > t10.indexOf(i10) && (n10[i10] = e10[i10]);
    if (null != e10 && eV) for (var i10 of eV(e10)) 0 > t10.indexOf(i10) && eq.call(e10, i10) && (n10[i10] = e10[i10]);
    return n10;
  }, e1 = (e10, t10, n10) => (eJ(e10, "symbol" != typeof t10 ? t10 + "" : t10, n10), n10), e2 = B.createContext({});
  function e5() {
    return B.useContext(e2);
  }
  var e3 = ((n = e3 || {}).TransformSelected = "transform_selected", n.TranslateSelected = "translate_selected", n.TransformAll = "transform_all", n.TranslateAll = "translate_all", n), e8 = ((i = e8 || {}).Top = "top_edge", i.Right = "right_edge", i.Bottom = "bottom_edge", i.Left = "left_edge", i), e6 = ((s = e6 || {}).TopLeft = "top_left_corner", s.TopRight = "top_right_corner", s.BottomRight = "bottom_right_corner", s.BottomLeft = "bottom_left_corner", s), e4 = ((r = e4 || {}).minX = "minX", r.midX = "midX", r.maxX = "maxX", r.minY = "minY", r.midY = "midY", r.maxY = "maxY", r);
  String.prototype.replaceAll || (String.prototype.replaceAll = function(e10, t10) {
    return "[object regexp]" === Object.prototype.toString.call(e10).toLowerCase() ? this.replace(e10, t10) : this.replace(RegExp(e10, "g"), t10);
  });
  var e9 = 2 * Math.PI, e7 = class {
    static lerp(e10, t10, n10) {
      return e10 * (1 - (n10 = e7.clamp(n10, 0, 1))) + t10 * n10;
    }
    static lerpColor(e10, t10, n10 = 0.5) {
      function i10(e11) {
        let t11 = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e11);
        return [parseInt(t11[1], 16), parseInt(t11[2], 16), parseInt(t11[3], 16)];
      }
      let s10 = i10(e10) || [0, 0, 0], r10 = i10(t10) || [0, 0, 0], a10 = s10.slice();
      for (let e11 = 0; e11 < 3; e11++) a10[e11] = Math.round(a10[e11] + n10 * (r10[e11] - s10[e11]));
      return "#" + (16777216 + (a10[0] << 16) + (a10[1] << 8) + a10[2]).toString(16).slice(1);
    }
    static modulate(e10, t10, n10, i10 = false) {
      let [s10, r10] = t10, [a10, o10] = n10, l10 = a10 + (e10 - s10) / (r10 - s10) * (o10 - a10);
      return i10 ? a10 < o10 ? Math.max(Math.min(l10, o10), a10) : Math.max(Math.min(l10, a10), o10) : l10;
    }
    static clamp(e10, t10, n10) {
      return Math.max(t10, void 0 !== n10 ? Math.min(e10, n10) : e10);
    }
    static deepClone(e10) {
      if (null === e10) return e10;
      if (Array.isArray(e10)) return [...e10];
      if ("object" == typeof e10) {
        let t10 = eQ({}, e10);
        return Object.keys(t10).forEach((n10) => t10[n10] = "object" == typeof e10[n10] ? e7.deepClone(e10[n10]) : e10[n10]), t10;
      }
      return e10;
    }
    static rng(e10 = "") {
      let t10 = 0, n10 = 0, i10 = 0, s10 = 0;
      function r10() {
        let e11 = t10 ^ t10 << 11;
        return t10 = n10, n10 = i10, i10 = s10, (s10 ^= (s10 >>> 19 ^ e11 ^ e11 >>> 8) >>> 0) / 4294967296;
      }
      for (let n11 = 0; n11 < e10.length + 64; n11++) t10 ^= e10.charCodeAt(n11), r10();
      return r10;
    }
    static pointsToLineSegments(e10, t10 = false) {
      let n10 = [];
      for (let t11 = 1; t11 < e10.length; t11++) n10.push([e10[t11 - 1], e10[t11]]);
      return t10 && n10.push([e10[e10.length - 1], e10[0]]), n10;
    }
    static getRectangleSides(e10, t10, n10 = 0) {
      let i10 = [e10[0] + t10[0] / 2, e10[1] + t10[1] / 2], s10 = _.rotWith(e10, i10, n10), r10 = _.rotWith(_.add(e10, [t10[0], 0]), i10, n10), a10 = _.rotWith(_.add(e10, t10), i10, n10), o10 = _.rotWith(_.add(e10, [0, t10[1]]), i10, n10);
      return [["top", [s10, r10]], ["right", [r10, a10]], ["bottom", [a10, o10]], ["left", [o10, s10]]];
    }
    static circleFromThreePoints(e10, t10, n10) {
      let [i10, s10] = e10, [r10, a10] = t10, [o10, l10] = n10, d2 = i10 * (a10 - l10) - s10 * (r10 - o10) + r10 * l10 - o10 * a10, c2 = -((i10 * i10 + s10 * s10) * (l10 - a10) + (r10 * r10 + a10 * a10) * (s10 - l10) + (o10 * o10 + l10 * l10) * (a10 - s10)) / (2 * d2), h2 = -((i10 * i10 + s10 * s10) * (r10 - o10) + (r10 * r10 + a10 * a10) * (o10 - i10) + (o10 * o10 + l10 * l10) * (i10 - r10)) / (2 * d2);
      return [c2, h2, Math.hypot(c2 - i10, h2 - s10)];
    }
    static perimeterOfEllipse(e10, t10) {
      let n10 = Math.pow(e10 - t10, 2) / Math.pow(e10 + t10, 2);
      return Math.PI * (e10 + t10) * (1 + 3 * n10 / (10 + Math.sqrt(4 - 3 * n10)));
    }
    static shortAngleDist(e10, t10) {
      let n10 = 2 * Math.PI, i10 = (t10 - e10) % n10;
      return 2 * i10 % n10 - i10;
    }
    static longAngleDist(e10, t10) {
      return 2 * Math.PI - e7.shortAngleDist(e10, t10);
    }
    static lerpAngles(e10, t10, n10) {
      return e10 + e7.shortAngleDist(e10, t10) * n10;
    }
    static angleDelta(e10, t10) {
      return e7.shortAngleDist(e10, t10);
    }
    static getSweep(e10, t10, n10) {
      return e7.angleDelta(_.angle(e10, t10), _.angle(e10, n10));
    }
    static clampRadians(e10) {
      return (2 * Math.PI + e10) % (2 * Math.PI);
    }
    static snapAngleToSegments(e10, t10) {
      let n10 = 2 * Math.PI / t10;
      return Math.floor((e7.clampRadians(e10) + n10 / 2) / n10) * n10;
    }
    static isAngleBetween(e10, t10, n10) {
      if (n10 === e10 || n10 === t10) return true;
      let i10 = (t10 - e10 + e9) % e9;
      return i10 <= Math.PI != (n10 - e10 + e9) % e9 > i10;
    }
    static degreesToRadians(e10) {
      return e10 * Math.PI / 180;
    }
    static radiansToDegrees(e10) {
      return 180 * e10 / Math.PI;
    }
    static getArcLength(e10, t10, n10, i10) {
      return 2 * Math.PI * t10 * (e7.getSweep(e10, n10, i10) / (2 * Math.PI));
    }
    static getSweepFlag(e10, t10, n10) {
      let i10 = _.angle(e10, n10);
      return (_.angle(e10, t10) - i10 + 3 * Math.PI) % (2 * Math.PI) - Math.PI > 0 ? 0 : 1;
    }
    static getLargeArcFlag(e10, t10, n10) {
      let i10 = _.angle(n10, e10);
      return Math.abs((_.angle(n10, t10) - i10 + 3 * Math.PI) % (2 * Math.PI) - Math.PI) > Math.PI / 2 ? 0 : 1;
    }
    static getArcDashOffset(e10, t10, n10, i10, s10) {
      let r10 = e7.getSweepFlag(e10, n10, i10), a10 = e7.getArcLength(e10, t10, n10, i10);
      return -(r10 < 0 ? a10 : 2 * Math.PI * e10[2] - a10) / 2 + s10;
    }
    static getEllipseDashOffset(e10, t10) {
      return -(2 * Math.PI * e10[2]) / 2 + -t10;
    }
    static pointInCircle(e10, t10, n10) {
      return _.dist(e10, t10) <= n10;
    }
    static pointInEllipse(e10, t10, n10, i10, s10 = 0) {
      let r10 = Math.cos(s10 = s10 || 0), a10 = Math.sin(s10), o10 = _.sub(e10, t10), l10 = r10 * o10[0] + a10 * o10[1], d2 = a10 * o10[0] - r10 * o10[1];
      return l10 * l10 / (n10 * n10) + d2 * d2 / (i10 * i10) <= 1;
    }
    static pointInRect(e10, t10) {
      return !(e10[0] < t10[0] || e10[0] > e10[0] + t10[0] || e10[1] < t10[1] || e10[1] > e10[1] + t10[1]);
    }
    static pointInPolygon(e10, t10) {
      let n10 = 0;
      return t10.forEach((i10, s10) => {
        let r10 = t10[(s10 + 1) % t10.length];
        i10[1] <= e10[1] ? r10[1] > e10[1] && _.cross(i10, r10, e10) > 0 && (n10 += 1) : r10[1] <= e10[1] && 0 > _.cross(i10, r10, e10) && (n10 -= 1);
      }), 0 !== n10;
    }
    static pointInBounds(e10, t10) {
      return !(e10[0] < t10.minX || e10[0] > t10.maxX || e10[1] < t10.minY || e10[1] > t10.maxY);
    }
    static pointInPolyline(e10, t10, n10 = 3) {
      for (let i10 = 1; i10 < t10.length; i10++) if (_.distanceToLineSegment(t10[i10 - 1], t10[i10], e10) < n10) return true;
      return false;
    }
    static getBoundsSides(e10) {
      return this.getRectangleSides([e10.minX, e10.minY], [e10.width, e10.height]);
    }
    static expandBounds(e10, t10) {
      return { minX: e10.minX - t10, minY: e10.minY - t10, maxX: e10.maxX + t10, maxY: e10.maxY + t10, width: e10.width + 2 * t10, height: e10.height + 2 * t10 };
    }
    static boundsCollide(e10, t10) {
      return !(e10.maxX < t10.minX || e10.minX > t10.maxX || e10.maxY < t10.minY || e10.minY > t10.maxY);
    }
    static boundsContain(e10, t10) {
      return e10.minX < t10.minX && e10.minY < t10.minY && e10.maxY > t10.maxY && e10.maxX > t10.maxX;
    }
    static boundsContained(e10, t10) {
      return e7.boundsContain(t10, e10);
    }
    static boundsAreEqual(e10, t10) {
      return t10.maxX === e10.maxX && t10.minX === e10.minX && t10.maxY === e10.maxY && t10.minY === e10.minY;
    }
    static getBoundsFromPoints(e10, t10 = 0) {
      let n10 = 1 / 0, i10 = 1 / 0, s10 = -1 / 0, r10 = -1 / 0;
      if (e10.length < 2) n10 = 0, i10 = 0, s10 = 1, r10 = 1;
      else for (let [t11, a10] of e10) n10 = Math.min(t11, n10), i10 = Math.min(a10, i10), s10 = Math.max(t11, s10), r10 = Math.max(a10, r10);
      return 0 !== t10 ? e7.getBoundsFromPoints(e10.map((e11) => _.rotWith(e11, [(n10 + s10) / 2, (i10 + r10) / 2], t10))) : { minX: n10, minY: i10, maxX: s10, maxY: r10, width: Math.max(1, s10 - n10), height: Math.max(1, r10 - i10) };
    }
    static centerBounds(e10, t10) {
      let n10 = this.getBoundsCenter(e10), i10 = t10[0] - n10[0], s10 = t10[1] - n10[1];
      return this.translateBounds(e10, [i10, s10]);
    }
    static snapBoundsToGrid(e10, t10) {
      let n10 = Math.round(e10.minX / t10) * t10, i10 = Math.round(e10.minY / t10) * t10, s10 = Math.round(e10.maxX / t10) * t10, r10 = Math.round(e10.maxY / t10) * t10;
      return { minX: n10, minY: i10, maxX: s10, maxY: r10, width: Math.max(1, s10 - n10), height: Math.max(1, r10 - i10) };
    }
    static translateBounds(e10, t10) {
      return { minX: e10.minX + t10[0], minY: e10.minY + t10[1], maxX: e10.maxX + t10[0], maxY: e10.maxY + t10[1], width: e10.width, height: e10.height };
    }
    static rotateBounds(e10, t10, n10) {
      let [i10, s10] = _.rotWith([e10.minX, e10.minY], t10, n10), [r10, a10] = _.rotWith([e10.maxX, e10.maxY], t10, n10);
      return { minX: i10, minY: s10, maxX: r10, maxY: a10, width: e10.width, height: e10.height };
    }
    static getRotatedEllipseBounds(e10, t10, n10, i10, s10 = 0) {
      let r10 = Math.cos(s10), a10 = Math.sin(s10), o10 = Math.hypot(n10 * r10, i10 * a10), l10 = Math.hypot(n10 * a10, i10 * r10);
      return { minX: e10 + n10 - o10, minY: t10 + i10 - l10, maxX: e10 + n10 + o10, maxY: t10 + i10 + l10, width: 2 * o10, height: 2 * l10 };
    }
    static getExpandedBounds(e10, t10) {
      let n10 = Math.min(e10.minX, t10.minX), i10 = Math.min(e10.minY, t10.minY), s10 = Math.max(e10.maxX, t10.maxX), r10 = Math.max(e10.maxY, t10.maxY), a10 = Math.abs(s10 - n10), o10 = Math.abs(r10 - i10);
      return { minX: n10, minY: i10, maxX: s10, maxY: r10, width: a10, height: o10 };
    }
    static getCommonBounds(e10) {
      if (e10.length < 2) return e10[0];
      let t10 = e10[0];
      for (let n10 = 1; n10 < e10.length; n10++) t10 = e7.getExpandedBounds(t10, e10[n10]);
      return t10;
    }
    static getRotatedCorners(e10, t10 = 0) {
      let n10 = [e10.minX + e10.width / 2, e10.minY + e10.height / 2];
      return [[e10.minX, e10.minY], [e10.maxX, e10.minY], [e10.maxX, e10.maxY], [e10.minX, e10.maxY]].map((e11) => _.rotWith(e11, n10, t10));
    }
    static getTransformedBoundingBox(e10, t10, n10, i10 = 0, s10 = false) {
      let [r10, a10] = [e10.minX, e10.minY], [o10, l10] = [e10.maxX, e10.maxY], [d2, c2] = [e10.minX, e10.minY], [h2, u2] = [e10.maxX, e10.maxY];
      if ("center" === t10) return { minX: d2 + n10[0], minY: c2 + n10[1], maxX: h2 + n10[0], maxY: u2 + n10[1], width: h2 - d2, height: u2 - c2, scaleX: 1, scaleY: 1 };
      let [p2, g2] = _.rot(n10, -i10);
      switch (t10) {
        case "top_edge":
        case "top_left_corner":
        case "top_right_corner":
          c2 += g2;
          break;
        case "bottom_edge":
        case "bottom_left_corner":
        case "bottom_right_corner":
          u2 += g2;
      }
      switch (t10) {
        case "left_edge":
        case "top_left_corner":
        case "bottom_left_corner":
          d2 += p2;
          break;
        case "right_edge":
        case "top_right_corner":
        case "bottom_right_corner":
          h2 += p2;
      }
      let m2 = o10 - r10, f2 = l10 - a10, v2 = (h2 - d2) / m2, b2 = (u2 - c2) / f2, y2 = Math.abs(h2 - d2), S2 = Math.abs(u2 - c2);
      if (s10) {
        let e11 = m2 / f2, n11 = e11 < y2 / S2, i11 = y2 * (b2 < 0 ? 1 : -1) * (1 / e11), s11 = S2 * (v2 < 0 ? 1 : -1) * e11;
        switch (t10) {
          case "top_left_corner":
            n11 ? c2 = u2 + i11 : d2 = h2 + s11;
            break;
          case "top_right_corner":
            n11 ? c2 = u2 + i11 : h2 = d2 - s11;
            break;
          case "bottom_right_corner":
            n11 ? u2 = c2 - i11 : h2 = d2 - s11;
            break;
          case "bottom_left_corner":
            n11 ? u2 = c2 - i11 : d2 = h2 + s11;
            break;
          case "bottom_edge":
          case "top_edge": {
            let t11 = (d2 + h2) / 2, n12 = S2 * e11;
            d2 = t11 - n12 / 2, h2 = t11 + n12 / 2;
            break;
          }
          case "left_edge":
          case "right_edge": {
            let t11 = (c2 + u2) / 2, n12 = y2 / e11;
            c2 = t11 - n12 / 2, u2 = t11 + n12 / 2;
          }
        }
      }
      if (i10 % (2 * Math.PI) != 0) {
        let e11 = [0, 0], n11 = _.med([r10, a10], [o10, l10]), s11 = _.med([d2, c2], [h2, u2]);
        switch (t10) {
          case "top_left_corner":
            e11 = _.sub(_.rotWith([h2, u2], s11, i10), _.rotWith([o10, l10], n11, i10));
            break;
          case "top_right_corner":
            e11 = _.sub(_.rotWith([d2, u2], s11, i10), _.rotWith([r10, l10], n11, i10));
            break;
          case "bottom_right_corner":
            e11 = _.sub(_.rotWith([d2, c2], s11, i10), _.rotWith([r10, a10], n11, i10));
            break;
          case "bottom_left_corner":
            e11 = _.sub(_.rotWith([h2, c2], s11, i10), _.rotWith([o10, a10], n11, i10));
            break;
          case "top_edge":
            e11 = _.sub(_.rotWith(_.med([d2, u2], [h2, u2]), s11, i10), _.rotWith(_.med([r10, l10], [o10, l10]), n11, i10));
            break;
          case "left_edge":
            e11 = _.sub(_.rotWith(_.med([h2, c2], [h2, u2]), s11, i10), _.rotWith(_.med([o10, a10], [o10, l10]), n11, i10));
            break;
          case "bottom_edge":
            e11 = _.sub(_.rotWith(_.med([d2, c2], [h2, c2]), s11, i10), _.rotWith(_.med([r10, a10], [o10, a10]), n11, i10));
            break;
          case "right_edge":
            e11 = _.sub(_.rotWith(_.med([d2, c2], [d2, u2]), s11, i10), _.rotWith(_.med([r10, a10], [r10, l10]), n11, i10));
        }
        [d2, c2] = _.sub([d2, c2], e11), [h2, u2] = _.sub([h2, u2], e11);
      }
      return h2 < d2 && ([h2, d2] = [d2, h2]), u2 < c2 && ([u2, c2] = [c2, u2]), { minX: d2, minY: c2, maxX: h2, maxY: u2, width: h2 - d2, height: u2 - c2, scaleX: (h2 - d2) / (o10 - r10 || 1) * (v2 < 0 ? -1 : 1), scaleY: (u2 - c2) / (l10 - a10 || 1) * (b2 < 0 ? -1 : 1) };
    }
    static getTransformAnchor(e10, t10, n10) {
      let i10 = e10;
      switch (e10) {
        case "top_left_corner":
          i10 = t10 && n10 ? "bottom_right_corner" : t10 ? "top_right_corner" : n10 ? "bottom_left_corner" : "bottom_right_corner";
          break;
        case "top_right_corner":
          i10 = t10 && n10 ? "bottom_left_corner" : t10 ? "top_left_corner" : n10 ? "bottom_right_corner" : "bottom_left_corner";
          break;
        case "bottom_right_corner":
          i10 = t10 && n10 ? "top_left_corner" : t10 ? "bottom_left_corner" : n10 ? "top_right_corner" : "top_left_corner";
          break;
        case "bottom_left_corner":
          i10 = t10 && n10 ? "top_right_corner" : t10 ? "bottom_right_corner" : n10 ? "top_left_corner" : "top_right_corner";
      }
      return i10;
    }
    static getRelativeTransformedBoundingBox(e10, t10, n10, i10, s10) {
      let r10 = (i10 ? t10.maxX - n10.maxX : n10.minX - t10.minX) / t10.width, a10 = (s10 ? t10.maxY - n10.maxY : n10.minY - t10.minY) / t10.height, o10 = n10.width / t10.width, l10 = n10.height / t10.height, d2 = e10.minX + e10.width * r10, c2 = e10.minY + e10.height * a10, h2 = e10.width * o10, u2 = e10.height * l10;
      return { minX: d2, minY: c2, maxX: d2 + h2, maxY: c2 + u2, width: h2, height: u2 };
    }
    static getRotatedSize(e10, t10) {
      let n10 = _.div(e10, 2), i10 = [[0, 0], [e10[0], 0], e10, [0, e10[1]]].map((e11) => _.rotWith(e11, n10, t10)), s10 = e7.getBoundsFromPoints(i10);
      return [s10.width, s10.height];
    }
    static getBoundsCenter(e10) {
      return [e10.minX + e10.width / 2, e10.minY + e10.height / 2];
    }
    static getBoundsWithCenter(e10) {
      let t10 = e7.getBoundsCenter(e10);
      return eY(eQ({}, e10), eW({ midX: t10[0], midY: t10[1] }));
    }
    static getCommonTopLeft(e10) {
      let t10 = [1 / 0, 1 / 0];
      return e10.forEach((e11) => {
        t10[0] = Math.min(t10[0], e11[0]), t10[1] = Math.min(t10[1], e11[1]);
      }), t10;
    }
    static getFromCache(e10, t10, n10) {
      let i10 = e10.get(t10);
      if (void 0 === i10 && (e10.set(t10, n10()), void 0 === (i10 = e10.get(t10)))) throw Error("Cache did not include item!");
      return i10;
    }
    static uniqueId(e10 = "") {
      return e10 ? ((Number(e10) ^ 16 * Math.random()) >> Number(e10) / 4).toString(16) : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, e7.uniqueId);
    }
    static rotateArray(e10, t10) {
      return e10.map((n10, i10) => e10[(i10 + t10) % e10.length]);
    }
    static debounce(e10, t10 = 0) {
      let n10;
      return function(...i10) {
        clearTimeout(n10), n10 = setTimeout(() => e10.apply(i10), t10);
      };
    }
    static getSvgPathFromStroke(e10) {
      let t10 = e10.length;
      if (!t10) return "";
      let n10 = e10[0], i10 = `M${n10[0].toFixed(3)},${n10[1].toFixed(3)}Q`;
      for (let n11 = 0, a10 = t10 - 1; n11 < a10; n11++) {
        var s10, r10;
        let t11 = e10[n11], a11 = e10[n11 + 1];
        i10 += `${t11[0].toFixed(3)},${t11[1].toFixed(3)} ${(s10 = t11[0], (s10 + a11[0]) / 2).toFixed(3)},${(r10 = t11[1], (r10 + a11[1]) / 2).toFixed(3)} `;
      }
      return i10 + "Z";
    }
    static getSvgPathFromStrokePoints(e10) {
      let t10 = e10.length;
      if (!t10) return "";
      let n10 = e10[0].point, i10 = `M${n10[0].toFixed(3)},${n10[1].toFixed(3)}Q`;
      for (let n11 = 0, a10 = t10 - 1; n11 < a10; n11++) {
        var s10, r10;
        let t11 = e10[n11].point, a11 = e10[n11 + 1].point;
        i10 += `${t11[0].toFixed(3)},${t11[1].toFixed(3)} ${(s10 = t11[0], (s10 + a11[0]) / 2).toFixed(3)},${(r10 = t11[1], (r10 + a11[1]) / 2).toFixed(3)} `;
      }
      return i10;
    }
    static getPerfectDashProps(e10, t10, n10, i10 = 1, s10 = true, r10 = 2) {
      let a10, o10, l10;
      if ("dashed" === n10.toLowerCase()) a10 = t10 * r10, l10 = 1, o10 = s10 ? (a10 / 2).toString() : "0";
      else {
        if ("dotted" !== n10.toLowerCase()) return { strokeDasharray: "none", strokeDashoffset: "none" };
        a10 = t10 / 100, l10 = 100, o10 = "0";
      }
      let d2 = Math.floor(e10 / a10 / (2 * l10));
      d2 -= d2 % i10, d2 = Math.max(d2, 4);
      let c2 = Math.max(a10, (e10 - d2 * a10) / (s10 ? d2 : d2 - 1));
      return { strokeDasharray: [a10, c2].join(" "), strokeDashoffset: o10 };
    }
    static isMobileSafari() {
      let e10 = window.navigator.userAgent, t10 = !!e10.match(/iPad/i) || !!e10.match(/iPhone/i), n10 = !!e10.match(/WebKit/i);
      return t10 && n10 && !e10.match(/CriOS/i);
    }
    static throttle(e10, t10) {
      let n10, i10;
      return function(...s10) {
        return n10 || (n10 = true, setTimeout(() => n10 = false, t10), i10 = e10(...s10)), i10;
      };
    }
    static isDarwin() {
      return /Mac|iPod|iPhone|iPad/.test(window.navigator.platform);
    }
    static metaKey(e10) {
      return e7.isDarwin() ? e10.metaKey : e10.ctrlKey;
    }
    static lns(e10) {
      let t10 = e10.split("");
      return t10.push(...t10.splice(0, Math.round(t10.length / 5))), t10.push(...t10.splice(0, Math.round(t10.length / 4))), t10.push(...t10.splice(0, Math.round(t10.length / 3))), t10.push(...t10.splice(0, Math.round(t10.length / 2))), t10.reverse().map((e11) => +e11 ? 5 > +e11 ? 5 + +e11 : +e11 > 5 ? e11 - 5 : e11 : e11).join("");
    }
  }, te = e7;
  e1(te, "getSnapPoints", (e10, t10, n10) => {
    let i10 = eQ({}, e10), s10 = [0, 0], r10 = [], a10 = { minX: { id: "minX", isSnapped: false }, midX: { id: "midX", isSnapped: false }, maxX: { id: "maxX", isSnapped: false }, minY: { id: "minY", isSnapped: false }, midY: { id: "midY", isSnapped: false }, maxY: { id: "maxY", isSnapped: false } }, o10 = ["midX", "minX", "maxX"], l10 = ["midY", "minY", "maxY"], d2 = t10.map((e11) => {
      let t11 = o10.flatMap((t12, n12) => o10.map((s11, r11) => {
        let a11 = i10[t12] - e11[s11], o11 = Math.abs(a11);
        return { f: t12, t: s11, gap: a11, distance: o11, isCareful: 0 === n12 || n12 + r11 === 3 };
      })), n11 = l10.flatMap((t12, n12) => l10.map((s11, r11) => {
        let a11 = i10[t12] - e11[s11], o11 = Math.abs(a11);
        return { f: t12, t: s11, gap: a11, distance: o11, isCareful: 0 === n12 || n12 + r11 === 3 };
      }));
      return [e11, t11, n11];
    }), c2 = 1 / 0, h2 = 1 / 0, u2 = 1 / 0, p2 = 1 / 0;
    return d2.forEach(([e11, t11, i11]) => {
      t11.forEach((e12) => {
        e12.distance < n10 && e12.distance < u2 && (u2 = e12.distance, c2 = e12.gap);
      }), i11.forEach((e12) => {
        e12.distance < n10 && e12.distance < p2 && (p2 = e12.distance, h2 = e12.gap);
      });
    }), d2.forEach(([e11, t11, n11]) => {
      1 / 0 !== c2 && t11.forEach((t12) => {
        2 > Math.abs(t12.gap - c2) && (a10[t12.f] = eY(eQ({}, a10[t12.f]), eW({ isSnapped: true, to: e11[t12.t], B: e11, distance: t12.distance })));
      }), 1 / 0 !== h2 && n11.forEach((t12) => {
        2 > Math.abs(t12.gap - h2) && (a10[t12.f] = eY(eQ({}, a10[t12.f]), eW({ isSnapped: true, to: e11[t12.t], B: e11, distance: t12.distance })));
      });
    }), s10[0] = 1 / 0 === c2 ? 0 : c2, s10[1] = 1 / 0 === h2 ? 0 : h2, i10.minX -= s10[0], i10.midX -= s10[0], i10.maxX -= s10[0], i10.minY -= s10[1], i10.midY -= s10[1], i10.maxY -= s10[1], o10.forEach((e11) => {
      let t11 = a10[e11];
      if (!t11.isSnapped) return;
      let { id: n11, B: s11 } = t11, o11 = i10[n11];
      r10.push("minX" === n11 ? [[o11, i10.midY], [o11, s11.minY], [o11, s11.maxY]] : [[o11, i10.minY], [o11, i10.maxY], [o11, s11.minY], [o11, s11.maxY]]);
    }), l10.forEach((e11) => {
      let t11 = a10[e11];
      if (!t11.isSnapped) return;
      let { id: n11, B: s11 } = t11, o11 = i10[n11];
      r10.push("midY" === n11 ? [[i10.midX, o11], [s11.minX, o11], [s11.maxX, o11]] : [[i10.minX, o11], [i10.maxX, o11], [s11.minX, o11], [s11.maxX, o11]]);
    }), { offset: s10, snapLines: r10 };
  }), e1(te, "deepMerge", (e10, t10) => {
    let n10 = eQ({}, e10);
    for (let [e11, i10] of Object.entries(t10)) n10[e11] = i10 !== Object(i10) || Array.isArray(i10) ? i10 : e7.deepMerge(n10[e11], i10);
    return n10;
  });
  var tt = /* @__PURE__ */ new Map(), tn = { accent: "rgb(255, 0, 0)", brushFill: "rgba(0,0,0,.05)", brushStroke: "rgba(0,0,0,.25)", brushDashStroke: "rgba(0,0,0,.6)", selectStroke: "rgb(66, 133, 244)", selectFill: "rgba(65, 132, 244, 0.05)", binding: "rgba(65, 132, 244, 0.12)", background: "rgb(248, 249, 250)", foreground: "rgb(51, 51, 51)", grid: "rgba(144, 144, 144, 1)" }, ti = ((e10, ...t10) => e10.reduce((e11, n10, i10) => e11 + n10 + (i10 < t10.length ? t10[i10] : ""), ""))`
  .tl-container {
    --tl-zoom: 1;
    --tl-scale: calc(1 / var(--tl-zoom));
    --tl-padding: calc(64px * max(1, var(--tl-scale)));
    --tl-performance-all: auto;
    --tl-performance-selected: auto;
    position: relative;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    box-sizing: border-box;
    padding: 0px;
    margin: 0px;
    z-index: 100;
    overflow: hidden;
    touch-action: none;
    overscroll-behavior: none;
    background-color: var(--tl-background);
  }
  .tl-container * {
    box-sizing: border-box;
  }
  .tl-overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    touch-action: none;
    pointer-events: none;
  }
  .tl-grid {
    position: absolute;
    width: 100%;
    height: 100%;
    touch-action: none;
    pointer-events: none;
    user-select: none;
  }
  .tl-snap-line {
    stroke: var(--tl-accent);
    stroke-width: calc(1px * var(--tl-scale));
  }
  .tl-snap-point {
    stroke: var(--tl-accent);
    stroke-width: calc(1px * var(--tl-scale));
  }
  .tl-canvas {
    position: absolute;
    width: 100%;
    height: 100%;
    touch-action: none;
    pointer-events: all;
    overflow: clip;
  }
  .tl-layer {
    position: absolute;
    top: 0px;
    left: 0px;
    height: 0px;
    width: 0px;
    contain: layout style size;
  }
  .tl-absolute {
    position: absolute;
    top: 0px;
    left: 0px;
    transform-origin: center center;
    contain: layout style size;
  }
  .tl-positioned {
    position: absolute;
    top: 0px;
    left: 0px;
    transform-origin: center center;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    contain: layout style size;
    will-change: var(--tl-performance-all);
  }
  .tl-positioned-svg {
    width: 100%;
    height: 100%;
    overflow: hidden;
    contain: layout style size;
  }
  .tl-positioned-div {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    padding: var(--tl-padding);
    overflow: hidden;
    contain: layout style size;
  }
  .tl-positioned-selected {
    will-change: var(--tl-performance-selected);
  }
  .tl-inner-div {
    position: relative;
    width: 100%;
    height: 100%;
  }
  .tl-stroke-hitarea {
    fill: none;
    stroke: transparent;
    stroke-width: calc(24px * var(--tl-scale));
    pointer-events: stroke;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .tl-fill-hitarea {
    fill: transparent;
    stroke: transparent;
    stroke-width: calc(24px * var(--tl-scale));
    pointer-events: all;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .tl-counter-scaled {
    transform: scale(var(--tl-scale));
  }
  .tl-dashed {
    stroke-dasharray: calc(2px * var(--tl-scale)), calc(2px * var(--tl-scale));
  }
  .tl-transparent {
    fill: transparent;
    stroke: transparent;
  }
  .tl-cursor-ns {
    cursor: ns-resize;
  }
  .tl-cursor-ew {
    cursor: ew-resize;
  }
  .tl-cursor-nesw {
    cursor: nesw-resize;
  }
  .tl-cursor-nwse {
    cursor: nwse-resize;
  }
  .tl-corner-handle {
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
    stroke-width: calc(1.5px * var(--tl-scale));
  }
  .tl-rotate-handle {
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
    stroke-width: calc(1.5px * var(--tl-scale));
    cursor: grab;
  }
  .tl-binding {
    fill: var(--tl-selectFill);
    stroke: var(--tl-selectStroke);
    stroke-width: calc(1px * var(--tl-scale));
    pointer-events: none;
  }
  .tl-user {
    left: calc(-15px * var(--tl-scale));
    top: calc(-15px * var(--tl-scale));
    height: calc(35px * var(--tl-scale));
    width: calc(35px * var(--tl-scale));
    transform: scale(var(--tl-scale));
    pointer-events: none;
    will-change: transform;
  }
  .tl-animated {
    transition: transform 200ms linear;
  }
  .tl-indicator {
    fill: transparent;
    stroke-width: calc(1.5px * var(--tl-scale));
    pointer-events: none;
  }
  .tl-user-indicator-bounds {
    border-style: solid;
    border-width: calc(1px * var(--tl-scale));
  }
  .tl-hovered {
    stroke: var(--tl-selectStroke);
  }
  .tl-selected {
    stroke: var(--tl-selectStroke);
  }
  .tl-locked {
    stroke-dasharray: calc(3px * var(--tl-scale)) calc(3px * var(--tl-scale));
  }
  .tl-editing {
    stroke-width: calc(2.5px * min(5, var(--tl-scale)));
  }
  .tl-performance {
    will-change: transform, contents;
  }
  .tl-clone-target {
    pointer-events: all;
  }
  .tl-clone-target:hover .tl-clone-button {
    opacity: 1;
  }
  .tl-clone-button-target {
    cursor: pointer;
    pointer-events: all;
  }
  .tl-clone-button-target:hover .tl-clone-button {
    fill: var(--tl-selectStroke);
  }
  .tl-clone-button {
    opacity: 0;
    r: calc(8px * var(--tl-scale));
    stroke-width: calc(1.5px * var(--tl-scale));
    stroke: var(--tl-selectStroke);
    fill: var(--tl-background);
  }
  .tl-bounds {
    pointer-events: none;
    contain: layout style size;
  }
  .tl-bounds-bg {
    stroke: none;
    fill: var(--tl-selectFill);
    pointer-events: all;
    contain: layout style size;
  }
  .tl-bounds-center {
    fill: transparent;
    stroke: var(--tl-selectStroke);
    stroke-width: calc(1.5px * var(--tl-scale));
  }
  .tl-brush {
    fill: var(--tl-brushFill);
    stroke: var(--tl-brushStroke);
    stroke-width: calc(1px * var(--tl-scale));
    pointer-events: none;
    contain: layout style size;
  }
  .tl-dashed-brush-line {
    fill: none;
    stroke: var(--tl-brushDashStroke);
    stroke-width: calc(1px * var(--tl-scale));
    pointer-events: none;
  }
  .tl-brush.dashed {
    stroke: none;
  }
  .tl-handle {
    pointer-events: all;
    cursor: grab;
  }
  .tl-handle:hover .tl-handle-bg {
    fill: var(--tl-selectFill);
  }
  .tl-handle:hover .tl-handle-bg > * {
    stroke: var(--tl-selectFill);
  }
  .tl-handle:active .tl-handle-bg {
    cursor: grabbing;
    fill: var(--tl-selectFill);
  }
  .tl-handle:active .tl-handle-bg > * {
    stroke: var(--tl-selectFill);
  }
  .tl-handle {
    fill: var(--tl-background);
    stroke: var(--tl-selectStroke);
    stroke-width: 1.5px;
  }
  .tl-handle-bg {
    fill: transparent;
    stroke: none;
    pointer-events: all;
    r: calc(16px / max(1, var(--tl-zoom)));
  }
  .tl-binding-indicator {
    fill: transparent;
    stroke: var(--tl-binding);
  }
  .tl-centered-g {
    transform: translate(var(--tl-padding), var(--tl-padding));
  }
  .tl-current-parent > *[data-shy='true'] {
    opacity: 1;
  }
  .tl-binding {
    fill: none;
    stroke: var(--tl-selectStroke);
    stroke-width: calc(2px * var(--tl-scale));
  }
  .tl-grid-dot {
    fill: var(--tl-grid);
  }
  .tl-erase-line {
    stroke-linejoin: round;
    stroke-linecap: round;
    pointer-events: none;
    fill: var(--tl-grid);
    opacity: 0.32;
  }
`;
  function ts(e10) {
    let { callbacks: t10, inputs: n10 } = e5(), i10 = B.useCallback((i11) => {
      var s11, r11, a10;
      if (i11.dead || (i11.dead = true, !n10.pointerIsValid(i11))) return;
      let o10 = n10.pointerDown(i11, e10);
      if (2 === i11.button) {
        null == (s11 = t10.onRightPointBoundsHandle) || s11.call(t10, o10, i11);
        return;
      }
      0 === i11.button && (null == (r11 = t10.onPointBoundsHandle) || r11.call(t10, o10, i11)), null == (a10 = t10.onPointerDown) || a10.call(t10, o10, i11);
    }, [n10, t10, e10]), s10 = B.useCallback((i11) => {
      var s11, r11, a10;
      if (i11.dead || (i11.dead = true, 2 === i11.button || !n10.pointerIsValid(i11))) return;
      let o10 = n10.pointerUp(i11, e10), l10 = n10.isDoubleClick();
      0 === i11.button && (l10 && !(o10.altKey || o10.metaKey) && (null == (s11 = t10.onDoubleClickBoundsHandle) || s11.call(t10, o10, i11)), null == (r11 = t10.onReleaseBoundsHandle) || r11.call(t10, o10, i11)), null == (a10 = t10.onPointerUp) || a10.call(t10, o10, i11);
    }, [n10, t10, e10]), r10 = B.useCallback((i11) => {
      var s11, r11;
      if (i11.dead || (i11.dead = true, !n10.pointerIsValid(i11)) || 2 === i11.buttons) return;
      let a10 = n10.pointerMove(i11, e10);
      1 === i11.buttons && i11.currentTarget.hasPointerCapture(i11.pointerId) && (null == (s11 = t10.onDragBoundsHandle) || s11.call(t10, a10, i11)), null == (r11 = t10.onPointerMove) || r11.call(t10, a10, i11);
    }, [n10, t10, e10]);
    return { onPointerDown: i10, onPointerUp: s10, onPointerEnter: B.useCallback((i11) => {
      var s11;
      n10.pointerIsValid(i11) && null != (s11 = t10.onHoverBoundsHandle) && s11.call(t10, n10.pointerEnter(i11, e10), i11);
    }, [n10, t10, e10]), onPointerMove: r10, onPointerLeave: B.useCallback((i11) => {
      var s11;
      n10.pointerIsValid(i11) && null != (s11 = t10.onUnhoverBoundsHandle) && s11.call(t10, n10.pointerEnter(i11, e10), i11);
    }, [n10, t10, e10]) };
  }
  function tr(e10, t10) {
    return [(e10[0] + t10.point[0]) * t10.zoom, (e10[1] + t10.point[1]) * t10.zoom];
  }
  function ta(e10, t10 = 0) {
    let n10 = B.useRef(null);
    return B.useLayoutEffect(() => {
      let i10 = n10.current, s10 = `
    translate(
      calc(${e10.minX}px - var(--tl-padding)),
      calc(${e10.minY}px - var(--tl-padding))
    )
    rotate(${t10 + (e10.rotation || 0)}rad)`;
      i10.style.setProperty("transform", s10), i10.style.setProperty("width", `calc(${Math.floor(e10.width)}px + (var(--tl-padding) * 2))`), i10.style.setProperty("height", `calc(${Math.floor(e10.height)}px + (var(--tl-padding) * 2))`);
    }, [e10, t10]), n10;
  }
  var to = B.memo(function(e10) {
    var { id: t10, bounds: n10, rotation: i10 = 0, isGhost: s10 = false, isSelected: r10 = false, children: a10 } = e10, o10 = e0(e10, ["id", "bounds", "rotation", "isGhost", "isSelected", "children"]);
    let l10 = ta(n10, i10);
    return B.createElement("div", eQ({ id: t10, ref: l10, className: `tl-positioned${s10 ? " tl-ghost" : ""}${r10 ? " tl-positioned-selected" : ""}`, "aria-label": "container", "data-testid": "container" }, o10), a10);
  }), tl = B.memo(function({ brush: e10, zoom: t10, dashed: n10 }) {
    return B.createElement(to, { bounds: e10, rotation: 0 }, B.createElement(tg, null, B.createElement("rect", { className: "tl-brush" + (n10 ? " dashed" : ""), opacity: 1, x: 0, y: 0, width: e10.width, height: e10.height, "aria-label": "brush" }), n10 && B.createElement("g", { className: "tl-dashed-brush-line" }, B.createElement(td, { x1: 0, y1: 0, x2: e10.width, y2: 0, zoom: t10 }), B.createElement(td, { x1: e10.width, y1: 0, x2: e10.width, y2: e10.height, zoom: t10 }), B.createElement(td, { x1: 0, y1: e10.height, x2: e10.width, y2: e10.height, zoom: t10 }), B.createElement(td, { x1: 0, y1: 0, x2: 0, y2: e10.height, zoom: t10 }))));
  });
  function td({ x1: e10, y1: t10, x2: n10, y2: i10, zoom: s10 }) {
    let r10 = te.getPerfectDashProps(Math.hypot(n10 - e10, i10 - t10), 1 / s10, "dashed", 1, true, 3);
    return B.createElement("line", { x1: e10, y1: t10, x2: n10, y2: i10, strokeWidth: 1 / s10, strokeDasharray: r10.strokeDasharray, strokeDashoffset: r10.strokeDashoffset });
  }
  var tc = B.memo(function({ points: e10, zoom: t10 }) {
    if (0 === e10.length) return null;
    let n10 = te.getSvgPathFromStroke((function(e11, t11 = {}) {
      return (function(e12, t12 = {}) {
        var n11, i10;
        let { size: s10 = 16, smoothing: r10 = 0.5, thinning: a10 = 0.5, simulatePressure: o10 = true, easing: l10 = (e13) => e13, start: d2 = {}, end: c2 = {}, last: h2 = false } = t12, { cap: u2 = true, easing: p2 = (e13) => e13 * (2 - e13) } = d2, { cap: g2 = true, easing: m2 = (e13) => --e13 * e13 * e13 + 1 } = c2;
        if (0 === e12.length || s10 <= 0) return [];
        let f2 = e12[e12.length - 1].runningLength, v2 = false === d2.taper ? 0 : true === d2.taper ? Math.max(s10, f2) : d2.taper, b2 = false === c2.taper ? 0 : true === c2.taper ? Math.max(s10, f2) : c2.taper, y2 = Math.pow(s10 * r10, 2), S2 = [], I2 = [], w2 = e12.slice(0, 10).reduce((e13, t13) => {
          let n12 = t13.pressure;
          if (o10) {
            let i11 = eU(1, t13.distance / s10), r11 = eU(1, 1 - i11);
            n12 = eU(1, e13 + 0.275 * i11 * (r11 - e13));
          }
          return (e13 + n12) / 2;
        }, e12[0].pressure), k2 = eO(s10, a10, e12[e12.length - 1].pressure, l10), E2, x2 = e12[0].vector, P2 = e12[0].point, C2 = P2, B2 = P2, M2 = C2;
        for (let t13 = 0; t13 < e12.length; t13++) {
          let { pressure: n12 } = e12[t13], { point: i11, vector: r11, distance: d3, runningLength: c3 } = e12[t13];
          if (t13 < e12.length - 1 && f2 - c3 < 3) continue;
          if (a10) {
            if (o10) {
              let e13 = eU(1, d3 / s10), t14 = eU(1, 1 - e13);
              n12 = eU(1, w2 + 0.275 * e13 * (t14 - w2));
            }
            k2 = eO(s10, a10, n12, l10);
          } else k2 = s10 / 2;
          if (void 0 === E2 && (E2 = k2), k2 = Math.max(0.01, k2 * Math.min(c3 < v2 ? p2(c3 / v2) : 1, f2 - c3 < b2 ? m2((f2 - c3) / b2) : 1)), t13 === e12.length - 1) {
            let e13 = ej(eL(r11), k2);
            S2.push(eR(i11, e13)), I2.push(eD(i11, e13));
            continue;
          }
          let h3 = e12[t13 + 1].vector, u3 = r11[0] * h3[0] + r11[1] * h3[1];
          if (u3 < 0) {
            let e13 = ej(eL(x2), k2);
            for (let t14 = 1 / 13, n13 = 0; n13 <= 1; n13 += t14) B2 = eF(eR(i11, e13), i11, eX * n13), S2.push(B2), M2 = eF(eD(i11, e13), i11, -(eX * n13)), I2.push(M2);
            P2 = B2, C2 = M2;
            continue;
          }
          let g3 = ej(eL(eN(h3, r11, u3)), k2);
          B2 = eR(i11, g3), (t13 <= 1 || ez(P2, B2) > y2) && (S2.push(B2), P2 = B2), M2 = eD(i11, g3), (t13 <= 1 || ez(C2, M2) > y2) && (I2.push(M2), C2 = M2), w2 = n12, x2 = r11;
        }
        let T2 = e12[0].point.slice(0, 2), _2 = e12.length > 1 ? e12[e12.length - 1].point.slice(0, 2) : eD(e12[0].point, [1, 1]), A2 = [], O2 = [];
        if (1 === e12.length) {
          if (!(v2 || b2) || h2) {
            let e13 = (n11 = eH(eL(eR(T2, _2))), eD(T2, ej(n11, -(E2 || k2)))), t13 = [];
            for (let n12 = 1 / 13, i11 = n12; i11 <= 1; i11 += n12) t13.push(eF(e13, T2, 2 * eX * i11));
            return t13;
          }
        } else {
          if (!(v2 || b2 && 1 === e12.length)) if (u2) for (let e13 = 1 / 13, t14 = e13; t14 <= 1; t14 += e13) {
            let e14 = eF(I2[0], T2, eX * t14);
            A2.push(e14);
          }
          else {
            let e13 = eR(S2[0], I2[0]), t14 = ej(e13, 0.5), n12 = ej(e13, 0.51);
            A2.push(eR(T2, t14), eR(T2, n12), eD(T2, n12), eD(T2, t14));
          }
          let t13 = eL([-(i10 = e12[e12.length - 1].vector)[0], -i10[1]]);
          if (b2 || v2 && 1 === e12.length) O2.push(_2);
          else if (g2) {
            let e13 = eD(_2, ej(t13, k2));
            for (let t14 = 1 / 29, n12 = t14; n12 < 1; n12 += t14) O2.push(eF(e13, _2, 3 * eX * n12));
          } else O2.push(eD(_2, ej(t13, k2)), eD(_2, ej(t13, 0.99 * k2)), eR(_2, ej(t13, 0.99 * k2)), eR(_2, ej(t13, k2)));
        }
        return S2.concat(O2, I2.reverse(), A2);
      })((function(e12, t12 = {}) {
        var n11, i10, s10;
        let { streamline: r10 = 0.5, size: a10 = 16, last: o10 = false } = t12;
        if (0 === e12.length) return [];
        let l10 = 0.15 + (1 - r10) * 0.85, d2 = Array.isArray(e12[0]) ? e12 : e12.map(({ x: e13, y: t13, pressure: n12 = 0.5 }) => [e13, t13, n12]);
        if (2 === d2.length) {
          let e13 = d2[1];
          d2 = d2.slice(0, -1);
          for (let t13 = 1; t13 < 5; t13++) d2.push(eN(d2[0], e13, t13 / 4));
        }
        1 === d2.length && (d2 = [...d2, [...eD(d2[0], [1, 1]), ...d2[0].slice(2)]]);
        let c2 = [{ point: [d2[0][0], d2[0][1]], pressure: d2[0][2] >= 0 ? d2[0][2] : 0.25, vector: [1, 1], distance: 0, runningLength: 0 }], h2 = false, u2 = 0, p2 = c2[0], g2 = d2.length - 1;
        for (let e13 = 1; e13 < d2.length; e13++) {
          let t13 = o10 && e13 === g2 ? d2[e13].slice(0, 2) : eN(p2.point, d2[e13], l10);
          if (i10 = p2.point, i10[0] === t13[0] && i10[1] === t13[1]) continue;
          let n12 = (s10 = p2.point, Math.hypot(t13[1] - s10[1], t13[0] - s10[0]));
          if (u2 += n12, e13 < g2 && !h2) {
            if (u2 < a10) continue;
            h2 = true;
          }
          p2 = { point: t13, pressure: d2[e13][2] >= 0 ? d2[e13][2] : 0.5, vector: eH(eR(p2.point, t13)), distance: n12, runningLength: u2 }, c2.push(p2);
        }
        return c2[0].vector = (null == (n11 = c2[1]) ? void 0 : n11.vector) || [0, 0], c2;
      })(e11, t11), t11);
    })(e10, { size: 16 / t10, start: { taper: true } }));
    return B.createElement("path", { d: n10, className: "tl-erase-line" });
  }), th = [[-1, 0.15, 64], [0.05, 0.375, 16], [0.15, 1, 4], [0.7, 2.5, 1]];
  function tu({ grid: e10, camera: t10 }) {
    return B.createElement("svg", { className: "tl-grid", version: "1.1", xmlns: "http://www.w3.org/2000/svg" }, B.createElement("defs", null, th.map(([n10, i10, s10], r10) => {
      let a10 = s10 * e10 * t10.zoom, o10 = t10.point[0] * t10.zoom, l10 = t10.point[1] * t10.zoom, d2 = o10 > 0 ? o10 % a10 : a10 + o10 % a10, c2 = l10 > 0 ? l10 % a10 : a10 + l10 % a10, h2 = t10.zoom < i10 ? te.modulate(t10.zoom, [n10, i10], [0, 1]) : 1;
      return B.createElement("pattern", { key: `grid-pattern-${r10}`, id: `grid-${r10}`, width: a10, height: a10, patternUnits: "userSpaceOnUse" }, B.createElement("circle", { className: "tl-grid-dot", cx: d2, cy: c2, r: 1, opacity: h2 }));
    })), th.map((e11, t11) => B.createElement("rect", { key: `grid-rect-${t11}`, width: "100%", height: "100%", fill: `url(#grid-${t11})` })));
  }
  var tp = B.memo(function({ camera: { zoom: e10, point: t10 }, children: n10 }) {
    let i10 = 2.5 / e10;
    return B.createElement("svg", { className: "tl-overlay" }, B.createElement("defs", null, B.createElement("g", { id: "tl-snap-point" }, B.createElement("path", { className: "tl-snap-point", d: `M ${-i10},${-i10} L ${i10},${i10} M ${-i10},${i10} L ${i10},${-i10}` }))), B.createElement("g", { transform: `scale(${e10}) translate(${t10})` }, n10));
  }), tg = B.memo(B.forwardRef(function(e10, t10) {
    var { id: n10, className: i10 = "", children: s10, shapeStyle: r10 } = e10, a10 = e0(e10, ["id", "className", "children", "shapeStyle"]);
    let o10 = r10 ? { "data-color": r10.color, "data-fill": r10.isFilled } : {};
    return B.createElement("svg", eQ({ ref: t10, className: `tl-positioned-svg ${i10}` }, a10), B.createElement("g", eQ({ id: n10, className: "tl-centered-g" }, o10), s10));
  })), tm = B.memo(function({ bounds: e10, isLocked: t10, isHidden: n10 }) {
    return B.createElement("rect", { className: ["tl-bounds-center", t10 ? "tl-dashed" : ""].join(" "), x: -1, y: -1, width: e10.width + 2, height: e10.height + 2, opacity: +!n10, pointerEvents: "none", "aria-label": "center handle" });
  }), tf = { right: 0, bottomRight: 45, bottom: 90, bottomLeft: 135, left: 180, topLeft: 225, top: 270, topRight: 315 }, tv = B.memo(function({ bounds: e10, side: t10, targetSize: n10, size: i10 }) {
    let s10 = 2 * n10, r10 = { left: -s10, topLeft: -s10, bottomLeft: -s10, right: e10.width, topRight: e10.width, bottomRight: e10.width, top: e10.width / 2 - s10 / 2, bottom: e10.width / 2 - s10 / 2 }[t10], a10 = { left: e10.height / 2 - s10 / 2, right: e10.height / 2 - s10 / 2, top: -(2 * s10), topLeft: -s10, topRight: -s10, bottom: e10.height, bottomLeft: e10.height, bottomRight: e10.height }[t10], { callbacks: o10, inputs: l10 } = e5(), d2 = B.useCallback((e11) => {
      var n11;
      e11.stopPropagation();
      let i11 = l10.pointerDown(e11, t10);
      null == (n11 = o10.onShapeClone) || n11.call(o10, i11, e11);
    }, [o10.onShapeClone]);
    return B.createElement("g", { className: "tl-clone-target", transform: `translate(${r10}, ${a10})`, "aria-label": "clone button" }, B.createElement("rect", { className: "tl-transparent", width: 2 * n10, height: 2 * n10 }), B.createElement("g", { className: "tl-clone-button-target", onPointerDown: d2, transform: `translate(${n10}, ${n10}) rotate(${tf[t10]})` }, B.createElement("circle", { className: "tl-transparent ", r: n10 }), B.createElement("path", { className: "tl-clone-button", d: `M -${i10 / 2},-${i10 / 2} L ${i10 / 2},0 -${i10 / 2},${i10 / 2} Z`, strokeLinejoin: "round" })));
  }), tb = B.memo(function({ targetSize: e10, size: t10, bounds: n10 }) {
    return B.createElement(B.Fragment, null, B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "top" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "right" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "bottom" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "left" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "topLeft" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "topRight" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "bottomLeft" }), B.createElement(tv, { targetSize: e10, size: t10, bounds: n10, side: "bottomRight" }));
  }), ty = { top_left_corner: "tl-cursor-nwse", top_right_corner: "tl-cursor-nesw", bottom_right_corner: "tl-cursor-nwse", bottom_left_corner: "tl-cursor-nesw" }, tS = B.memo(function({ size: e10, targetSize: t10, isHidden: n10, corner: i10, bounds: s10 }) {
    let r10 = ts(i10), a10 = "top_left_corner" === i10 || "top_right_corner" === i10, o10 = "top_left_corner" === i10 || "bottom_left_corner" === i10;
    return B.createElement("g", { opacity: +!n10 }, B.createElement("rect", eQ({ className: "tl-transparent " + (n10 ? "" : ty[i10]), "aria-label": "corner transparent", x: (o10 ? -1 : s10.width + 1) - t10, y: (a10 ? -1 : s10.height + 1) - t10, width: 2 * t10, height: 2 * t10, pointerEvents: n10 ? "none" : "all" }, r10)), B.createElement("rect", { className: "tl-corner-handle", "aria-label": "corner handle", x: (o10 ? -1 : s10.width + 1) - e10 / 2, y: (a10 ? -1 : s10.height + 1) - e10 / 2, width: e10, height: e10, pointerEvents: "none" }));
  }), tI = { top_edge: "tl-cursor-ns", right_edge: "tl-cursor-ew", bottom_edge: "tl-cursor-ns", left_edge: "tl-cursor-ew" }, tw = B.memo(function({ size: e10, isHidden: t10, bounds: n10, edge: i10 }) {
    let s10 = ts(i10), r10 = "top_edge" === i10 || "bottom_edge" === i10, a10 = "right_edge" === i10 || "bottom_edge" === i10, { height: o10, width: l10 } = n10;
    return B.createElement("rect", eQ({ pointerEvents: t10 ? "none" : "all", className: "tl-transparent tl-edge-handle " + (t10 ? "" : tI[i10]), "aria-label": `${i10} handle`, opacity: +!t10, x: r10 ? e10 / 2 : (a10 ? l10 + 1 : -1) - e10 / 2, y: r10 ? (a10 ? o10 + 1 : -1) - e10 / 2 : e10 / 2, width: r10 ? Math.max(0, l10 + 1 - e10) : e10, height: r10 ? e10 : Math.max(0, o10 + 1 - e10) }, s10));
  }), tk = B.memo(function({ size: e10, bounds: t10, isHidden: n10 }) {
    let i10 = ts("left"), s10 = ts("center"), r10 = ts("right");
    return B.createElement("g", { cursor: "grab", transform: `translate(${t10.width / 2 - 4 * e10}, ${t10.height + 2 * e10})`, "aria-label": "link handle" }, B.createElement("g", { className: "tl-transparent", pointerEvents: n10 ? "none" : "all" }, B.createElement("rect", eQ({ x: 0, y: 0, width: 2 * e10, height: 2 * e10 }, i10)), B.createElement("rect", eQ({ x: 3 * e10, y: 0, width: 2 * e10, height: 2 * e10 }, s10)), B.createElement("rect", eQ({ x: 6 * e10, y: 0, width: 2 * e10, height: 2 * e10 }, r10))), B.createElement("g", { className: "tl-rotate-handle", transform: `translate(${e10 / 2}, ${e10 / 2})`, "aria-label": "link rotate handle" }, B.createElement("path", { d: `M 0,${e10 / 2} L ${e10},${e10} ${e10},0 Z`, pointerEvents: "none", opacity: +!n10 }), B.createElement("path", { transform: `translate(${3 * e10}, 0)`, d: `M 0,0 L ${e10},0 ${e10 / 2},${e10} Z`, pointerEvents: "none", opacity: +!n10 }), B.createElement("path", { transform: `translate(${6 * e10}, 0)`, d: `M ${e10},${e10 / 2} L 0,0 0,${e10} Z`, pointerEvents: "none", opacity: +!n10 })));
  }), tE = B.memo(function({ bounds: e10, targetSize: t10, size: n10, isHidden: i10 }) {
    let s10 = ts("rotate");
    return B.createElement("g", { cursor: "grab", opacity: +!i10 }, B.createElement("circle", eQ({ className: "tl-transparent", "aria-label": "rotate handle transparent", cx: e10.width / 2, cy: -2 * n10, r: t10, pointerEvents: i10 ? "none" : "all" }, s10)), B.createElement("circle", { className: "tl-rotate-handle", "aria-label": "rotate handle", cx: e10.width / 2, cy: -2 * n10, r: n10 / 2, pointerEvents: "none" }));
  }), tx = B.memo(function({ zoom: e10, bounds: t10, viewportWidth: n10, rotation: i10, isHidden: s10, isLocked: r10, hideCloneHandles: a10, hideResizeHandles: o10, hideRotateHandle: l10, hideBindingHandles: d2 }) {
    let c2 = (n10 < 768 ? 16 : 8) / e10, h2 = 8 / e10, u2 = Math.min(t10.width, t10.height) * e10, p2 = !l10 && !s10 && !r10 && u2 > 32, g2 = !s10 && !r10 && u2 > 24, m2 = !s10 && !r10 && u2 > 20;
    return B.createElement(to, { bounds: t10, rotation: i10 }, B.createElement(tg, null, B.createElement(tm, { bounds: t10, isLocked: r10, isHidden: s10 }), o10 || r10 ? null : B.createElement(B.Fragment, null, B.createElement(tw, { targetSize: c2, size: h2, bounds: t10, edge: "top_edge", isHidden: !g2 }), B.createElement(tw, { targetSize: c2, size: h2, bounds: t10, edge: "right_edge", isHidden: !g2 }), B.createElement(tw, { targetSize: c2, size: h2, bounds: t10, edge: "bottom_edge", isHidden: !g2 }), B.createElement(tw, { targetSize: c2, size: h2, bounds: t10, edge: "left_edge", isHidden: !g2 }), B.createElement(tS, { targetSize: c2, size: h2, bounds: t10, isHidden: s10 || !m2, corner: "top_left_corner" }), B.createElement(tS, { targetSize: c2, size: h2, bounds: t10, isHidden: s10 || !m2, corner: "top_right_corner" }), B.createElement(tS, { targetSize: c2, size: h2, bounds: t10, isHidden: s10 || !m2, corner: "bottom_right_corner" }), B.createElement(tS, { targetSize: c2, size: h2, bounds: t10, isHidden: s10 || !m2, corner: "bottom_left_corner" })), p2 && B.createElement(tE, { targetSize: c2, size: h2, bounds: t10, isHidden: !g2 }), !a10 && u2 > 24 && B.createElement(tb, { bounds: t10, targetSize: c2, size: h2 }), !d2 && B.createElement(tk, { targetSize: c2, size: h2, bounds: t10, isHidden: !g2 })));
  }), tP = B.memo(function({ bounds: e10, rotation: t10, isHidden: n10 }) {
    let i10 = (function() {
      let { callbacks: e11, inputs: t11 } = e5();
      return B.useMemo(() => ({ onPointerDown: (n11) => {
        var i11, s10, r10, a10;
        if (n11.dead || (n11.dead = true, !t11.pointerIsValid(n11))) return;
        if (2 === n11.button) {
          null == (i11 = e11.onRightPointBounds) || i11.call(e11, t11.pointerDown(n11, "bounds"), n11);
          return;
        }
        let o10 = t11.pointerDown(n11, "bounds");
        null == (s10 = n11.currentTarget) || s10.setPointerCapture(n11.pointerId), 0 === n11.button && (null == (r10 = e11.onPointBounds) || r10.call(e11, o10, n11)), null == (a10 = e11.onPointerDown) || a10.call(e11, o10, n11);
      }, onPointerUp: (n11) => {
        var i11, s10, r10, a10;
        if (n11.dead || (n11.dead = true, 2 === n11.button) || (t11.activePointer = void 0, !t11.pointerIsValid(n11))) return;
        let o10 = t11.isDoubleClick(), l10 = t11.pointerUp(n11, "bounds");
        n11.currentTarget.hasPointerCapture(n11.pointerId) && (null == (i11 = n11.currentTarget) || i11.releasePointerCapture(n11.pointerId)), 0 === n11.button && (o10 && !(l10.altKey || l10.metaKey) && (null == (s10 = e11.onDoubleClickBounds) || s10.call(e11, l10, n11)), null == (r10 = e11.onReleaseBounds) || r10.call(e11, l10, n11)), null == (a10 = e11.onPointerUp) || a10.call(e11, l10, n11);
      }, onPointerMove: (n11) => {
        var i11, s10;
        if (n11.dead || (n11.dead = true, !t11.pointerIsValid(n11))) return;
        1 === n11.buttons && n11.currentTarget.hasPointerCapture(n11.pointerId) && (null == (i11 = e11.onDragBounds) || i11.call(e11, t11.pointerMove(n11, "bounds"), n11));
        let r10 = t11.pointerMove(n11, "bounds");
        null == (s10 = e11.onPointerMove) || s10.call(e11, r10, n11);
      }, onPointerEnter: (n11) => {
        var i11;
        t11.pointerIsValid(n11) && null != (i11 = e11.onHoverBounds) && i11.call(e11, t11.pointerEnter(n11, "bounds"), n11);
      }, onPointerLeave: (n11) => {
        var i11;
        t11.pointerIsValid(n11) && null != (i11 = e11.onUnhoverBounds) && i11.call(e11, t11.pointerEnter(n11, "bounds"), n11);
      } }), [t11, e11]);
    })();
    return B.createElement(to, { bounds: e10, rotation: t10 }, B.createElement(tg, null, B.createElement("rect", eQ({ className: "tl-bounds-bg", "aria-label": "bounds bg", width: e10.width, height: e10.height, opacity: +!n10 }, i10))));
  }), tC = B.memo(function({ id: e10, point: t10 }) {
    let n10 = (function(e11) {
      let { inputs: t11, callbacks: n11 } = e5();
      return B.useMemo(() => ({ onPointerDown: (i10) => {
        var s10, r10, a10;
        if (i10.dead || (i10.dead = true, !t11.pointerIsValid(i10)) || 2 === i10.button) return;
        null == (s10 = i10.currentTarget) || s10.setPointerCapture(i10.pointerId);
        let o10 = t11.pointerDown(i10, e11);
        0 === i10.button && (null == (r10 = n11.onPointHandle) || r10.call(n11, o10, i10)), null == (a10 = n11.onPointerDown) || a10.call(n11, o10, i10);
      }, onPointerUp: (i10) => {
        var s10, r10, a10, o10;
        if (i10.dead || (i10.dead = true, !t11.pointerIsValid(i10)) || 2 === i10.button) return;
        let l10 = t11.isDoubleClick(), d2 = t11.pointerUp(i10, e11);
        i10.currentTarget.hasPointerCapture(i10.pointerId) && (null == (s10 = i10.currentTarget) || s10.releasePointerCapture(i10.pointerId), 0 === i10.button && (l10 && !(d2.altKey || d2.metaKey) && (null == (r10 = n11.onDoubleClickHandle) || r10.call(n11, d2, i10)), null == (a10 = n11.onReleaseHandle) || a10.call(n11, d2, i10))), null == (o10 = n11.onPointerUp) || o10.call(n11, d2, i10);
      }, onPointerMove: (i10) => {
        var s10, r10;
        if (i10.dead || (i10.dead = true, !t11.pointerIsValid(i10)) || 2 === i10.buttons) return;
        let a10 = t11.pointerMove(i10, e11);
        1 === i10.buttons && i10.currentTarget.hasPointerCapture(i10.pointerId) && (null == (s10 = n11.onDragHandle) || s10.call(n11, a10, i10)), null == (r10 = n11.onPointerMove) || r10.call(n11, a10, i10);
      }, onPointerEnter: (i10) => {
        var s10;
        if (!t11.pointerIsValid(i10)) return;
        let r10 = t11.pointerEnter(i10, e11);
        null == (s10 = n11.onHoverHandle) || s10.call(n11, r10, i10);
      }, onPointerLeave: (i10) => {
        var s10;
        if (!t11.pointerIsValid(i10)) return;
        let r10 = t11.pointerEnter(i10, e11);
        null == (s10 = n11.onUnhoverHandle) || s10.call(n11, r10, i10);
      } }), [t11, n11, e11]);
    })(e10);
    return B.createElement(to, { bounds: te.translateBounds({ minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 }, t10) }, B.createElement(tg, null, B.createElement("g", eQ({ className: "tl-handle", "aria-label": "handle" }, n10), B.createElement("circle", { className: "tl-handle-bg", pointerEvents: "all" }), B.createElement("circle", { className: "tl-counter-scaled tl-handle", pointerEvents: "none", r: 4 }))));
  }), tB = B.memo(function({ shape: e10, zoom: t10 }) {
    if (void 0 === e10.handles) return null;
    let n10 = null, i10 = Object.values(e10.handles).reduce((i11, s10) => {
      let r10 = _.add(s10.point, e10.point);
      return (!n10 || _.dist(r10, n10) * t10 >= 32) && (i11.push(s10), n10 = r10), i11;
    }, []);
    return 1 === i10.length ? null : B.createElement(B.Fragment, null, i10.map((t11) => B.createElement(tC, { key: e10.id + "_" + t11.id, id: t11.id, point: _.add(t11.point, e10.point) })));
  }), tM = B.memo(function(e10) {
    let t10 = e10.utils.getRef(e10.shape);
    return B.createElement(e10.utils.Component, eQ({ ref: t10 }, e10));
  }, (e10, t10) => e10.isHovered === t10.isHovered && e10.isSelected === t10.isSelected && e10.isEditing === t10.isEditing && e10.isBinding === t10.isBinding && e10.isGhost === t10.isGhost && e10.meta === t10.meta && (t10.shape === e10.shape || !t10.utils.shouldRender(t10.shape, e10.shape))), tT = B.memo(function(e10) {
    var { shape: t10, utils: n10, meta: i10 } = e10, s10 = e0(e10, ["shape", "utils", "meta"]);
    let { callbacks: r10 } = e5(), a10 = n10.getBounds(t10), o10 = (function(e11) {
      let { rPageState: t11, rSelectionBounds: n11, callbacks: i11, inputs: s11 } = B.useContext(e2);
      return B.useMemo(() => ({ onPointerDown: (r11) => {
        var a11, o11, l10, d2, c2, h2, u2;
        if (r11.dead || (r11.dead = true, !s11.pointerIsValid(r11))) return;
        if (2 === r11.button) {
          null == (a11 = i11.onRightPointShape) || a11.call(i11, s11.pointerDown(r11, e11), r11);
          return;
        }
        let p2 = s11.pointerDown(r11, e11);
        if (null == (o11 = r11.currentTarget) || o11.setPointerCapture(r11.pointerId), n11.current && te.pointInBounds(p2.point, n11.current) && !t11.current.selectedIds.includes(e11)) {
          0 === r11.button && (null == (l10 = i11.onPointBounds) || l10.call(i11, s11.pointerDown(r11, "bounds"), r11), null == (d2 = i11.onPointShape) || d2.call(i11, p2, r11)), null == (c2 = i11.onPointerDown) || c2.call(i11, p2, r11);
          return;
        }
        0 === r11.button && (null == (h2 = i11.onPointShape) || h2.call(i11, p2, r11)), null == (u2 = i11.onPointerDown) || u2.call(i11, p2, r11);
      }, onPointerUp: (t12) => {
        var n12, r11, a11, o11;
        if (t12.dead || (t12.dead = true, !s11.pointerIsValid(t12)) || 2 === t12.button) return;
        s11.activePointer = void 0;
        let l10 = s11.isDoubleClick(), d2 = s11.pointerUp(t12, e11);
        t12.pointerId && t12.currentTarget.hasPointerCapture(t12.pointerId) && (null == (n12 = t12.currentTarget) || n12.releasePointerCapture(t12.pointerId)), 0 === t12.button && (l10 && !(d2.altKey || d2.metaKey) && (null == (r11 = i11.onDoubleClickShape) || r11.call(i11, d2, t12)), null == (a11 = i11.onReleaseShape) || a11.call(i11, d2, t12)), null == (o11 = i11.onPointerUp) || o11.call(i11, d2, t12);
      }, onPointerMove: (t12) => {
        var n12, r11;
        if (t12.dead || (t12.dead = true, 2 === t12.buttons || !s11.pointerIsValid(t12) || s11.pointer && t12.pointerId !== s11.pointer.pointerId)) return;
        let a11 = s11.pointerMove(t12, e11);
        1 === t12.buttons && t12.currentTarget.hasPointerCapture(t12.pointerId) && (null == (n12 = i11.onDragShape) || n12.call(i11, a11, t12)), null == (r11 = i11.onPointerMove) || r11.call(i11, a11, t12);
      }, onPointerEnter: (t12) => {
        var n12;
        if (!s11.pointerIsValid(t12)) return;
        let r11 = s11.pointerEnter(t12, e11);
        null == (n12 = i11.onHoverShape) || n12.call(i11, r11, t12);
      }, onPointerLeave: (t12) => {
        var n12;
        if (!s11.pointerIsValid(t12)) return;
        let r11 = s11.pointerEnter(t12, e11);
        null == (n12 = i11.onUnhoverShape) || n12.call(i11, r11, t12);
      } }), [s11, i11, e11]);
    })(t10.id);
    return B.createElement(to, { id: t10.id, bounds: a10, rotation: t10.rotation, "data-shape": t10.type, isGhost: s10.isGhost, isSelected: s10.isSelected }, B.createElement(tM, eQ({ shape: t10, utils: n10, meta: i10, events: o10, bounds: a10, onShapeChange: r10.onShapeChange, onShapeBlur: r10.onShapeBlur }, s10)));
  }), t_ = B.memo(function(e10) {
    var { shape: t10, utils: n10, meta: i10, children: s10 } = e10, r10 = e0(e10, ["shape", "utils", "meta", "children"]);
    return B.createElement(B.Fragment, null, B.createElement(tT, eQ({ shape: t10, utils: n10[t10.type], meta: i10 }, r10)), s10 && s10.map((e11) => B.createElement(t_, eQ({ key: e11.shape.id, utils: n10 }, e11))));
  }), tA = B.memo(function({ isHovered: e10 = false, isSelected: t10 = false, isEditing: n10 = false, shape: i10, user: s10, meta: r10 }) {
    let { shapeUtils: a10 } = e5(), o10 = a10[i10.type], l10 = o10.getBounds(i10), d2 = ta(l10, i10.rotation);
    return B.createElement("div", { ref: d2, draggable: false, className: ["tl-indicator tl-absolute", t10 && !s10 ? "tl-selected" : "tl-hovered", n10 ? "tl-editing" : "", i10.isLocked ? "tl-locked" : ""].join(" ") }, B.createElement("svg", { width: "100%", height: "100%" }, B.createElement("g", { className: "tl-centered-g", stroke: null == s10 ? void 0 : s10.color }, B.createElement(o10.Indicator, { shape: i10, meta: r10, user: s10, bounds: l10, isSelected: t10, isHovered: e10 }))));
  }), tO = B.memo(function({ page: e10, pageState: t10, assets: n10, hideBounds: i10, hideHandles: s10, hideIndicators: r10, hideBindingHandles: a10, hideCloneHandles: o10, hideRotateHandle: l10, hideResizeHandles: d2, meta: c2 }) {
    let { bounds: h2, shapeUtils: u2 } = e5(), p2 = (function(e11, t11, n11, i11) {
      let { callbacks: s11, shapeUtils: r11, bounds: a11 } = e5(), o11 = B.useRef(), l11 = B.useRef(-1), d3 = B.useRef(/* @__PURE__ */ new Set()), c3 = B.useRef(/* @__PURE__ */ new Set()), { selectedIds: h3, camera: u3 } = t11, [p3, g3] = _.sub(_.div([0, 0], u3.zoom), u3.point), [m3, f3] = _.sub(_.div([a11.width, a11.height], u3.zoom), u3.point), v3 = { minX: p3, minY: g3, maxX: m3, maxY: f3, height: m3 - p3, width: f3 - g3 }, b3 = c3.current, y3 = d3.current;
      b3.clear(), y3.clear(), Object.values(e11.shapes).filter((e12) => {
        var t12;
        return r11[e12.type].isStateful || h3.includes(e12.id) || (t12 = r11[e12.type].getBounds(e12), te.boundsContain(v3, t12) || te.boundsCollide(v3, t12));
      }).forEach((t12) => {
        if (t12.parentId === e11.id) {
          y3.add(t12.id), b3.add(t12);
          return;
        }
        let n12 = e11.shapes[t12.parentId];
        if (void 0 === n12) throw Error(`A shape (${t12.id}) has a parent (${t12.parentId}) that does not exist!`);
        y3.add(n12.id), b3.add(n12);
      }), b3.size !== l11.current && (o11.current && clearTimeout(o11.current), o11.current = requestAnimationFrame(() => {
        var e12;
        null == (e12 = s11.onRenderCountChange) || e12.call(s11, Array.from(y3.values()));
      }), l11.current = b3.size);
      let S3 = t11.bindingId ? e11.bindings[t11.bindingId].toId : void 0, I3 = [];
      return b3.forEach((s12) => {
        if (void 0 === s12) throw Error("Rendered shapes included a missing shape");
        !(function e12(t12, n12, i12, s13, r12, a12 = false, o12 = false, l12) {
          let d4 = { shape: t12, asset: t12.assetId ? r12[t12.assetId] : void 0, meta: l12, isChildOfSelected: o12, isGhost: t12.isGhost || a12, isEditing: s13.editingId === t12.id, isBinding: s13.bindingTargetId === t12.id, isSelected: s13.selectedIds.includes(t12.id), isHovered: s13.hoveredId === t12.id || void 0 !== t12.children && (s13.hoveredId && t12.children.includes(s13.hoveredId) || t12.children.some((e13) => s13.selectedIds.includes(e13))) };
          n12.push(d4), t12.children && (d4.children = [], t12.children.map((e13) => i12[e13]).filter((e13) => i12[e13.id]).sort((e13, t13) => e13.childIndex - t13.childIndex).forEach((t13) => e12(t13, d4.children, i12, s13, r12, d4.isGhost, d4.isSelected || d4.isChildOfSelected, l12)));
        })(s12, I3, e11.shapes, eY(eQ({}, t11), eW({ bindingTargetId: S3 })), n11, s12.isGhost, false, i11);
      }), I3.sort((e12, t12) => e12.shape.childIndex - t12.shape.childIndex), I3;
    })(e10, t10, n10, c2), { bounds: g2, isLinked: m2, isLocked: f2, rotation: v2 } = (function(e11, t11, n11) {
      let { rSelectionBounds: i11 } = e5(), { selectedIds: s11 } = t11, r11 = B.useRef(), a11, o11 = 0, l11 = false, d3 = false;
      if (1 === s11.length) {
        let t12 = s11[0], i12 = e11.shapes[t12];
        if (!i12) throw Error(`selectedIds is set to the id of a shape that doesn't exist: ${t12}`);
        o11 = i12.rotation || 0, l11 = i12.isLocked || false;
        let r12 = n11[i12.type];
        a11 = r12.hideBounds ? void 0 : r12.getBounds(i12);
      } else if (s11.length > 1) {
        let t12 = s11.map((t13) => e11.shapes[t13]);
        o11 = 0, l11 = t12.every((e12) => e12.isLocked), a11 = t12.reduce((e12, t13, i12) => 0 === i12 ? n11[t13.type].getRotatedBounds(t13) : te.getExpandedBounds(e12, n11[t13.type].getRotatedBounds(t13)), {});
      }
      if (a11) {
        let [n12, r12] = tr([a11.minX, a11.minY], t11.camera), [o12, l12] = tr([a11.maxX, a11.maxY], t11.camera);
        d3 = !!Object.values(e11.bindings).find((e12) => s11.includes(e12.toId) || s11.includes(e12.fromId)), i11.current = { minX: n12, minY: r12, maxX: o12, maxY: l12, width: o12 - n12, height: l12 - r12 };
      } else i11.current = null;
      let c3 = r11.current;
      return c3 && a11 ? a11 && c3.minX === a11.minX && c3.minY === a11.minY && c3.maxX === a11.maxX && c3.maxY === a11.maxY && (a11 = r11.current) : r11.current = a11, { bounds: a11, rotation: o11, isLocked: l11, isLinked: d3 };
    })(e10, t10, u2), { selectedIds: b2, hoveredId: y2, editingId: S2, camera: { zoom: I2 } } = t10, w2 = r10, k2 = true, E2 = false, x2, P2 = b2.map((t11) => e10.shapes[t11]);
    if (1 === P2.length) {
      let e11 = P2[0];
      (E2 = S2 === e11.id) && (w2 = true);
      let t11 = u2[e11.type];
      k2 = o10 || !t11.showCloneHandles, void 0 === e11.handles || E2 || (x2 = e11);
    }
    return B.createElement(B.Fragment, null, g2 && B.createElement(tP, { bounds: g2, rotation: v2, isHidden: i10 }), p2.map((e11) => B.createElement(t_, eQ({ key: e11.shape.id, utils: u2 }, e11))), !w2 && P2.map((e11) => B.createElement(tA, { key: "selected_" + e11.id, shape: e11, meta: c2, isSelected: true, isEditing: E2 })), !w2 && y2 && y2 !== S2 && B.createElement(tA, { key: "hovered_" + y2, shape: e10.shapes[y2], meta: c2, isHovered: true }), g2 && B.createElement(tx, { zoom: I2, bounds: g2, viewportWidth: h2.width, isLocked: f2, rotation: v2, isHidden: i10, hideRotateHandle: l10, hideResizeHandles: d2, hideBindingHandles: a10 || !m2, hideCloneHandles: k2 }), !s10 && x2 && B.createElement(tB, { shape: x2, zoom: I2 }));
  }), tD = B.memo(function({ snapLine: e10 }) {
    let t10 = te.getBoundsFromPoints(e10);
    return B.createElement(B.Fragment, null, B.createElement("line", { className: "tl-snap-line", x1: t10.minX, y1: t10.minY, x2: t10.maxX, y2: t10.maxY }), e10.map(([e11, t11], n10) => B.createElement("use", { key: n10, href: "#tl-snap-point", x: e11, y: t11 })));
  }), tR = B.memo(function({ snapLines: e10 }) {
    return B.createElement(B.Fragment, null, e10.map((e11, t10) => B.createElement(tD, { key: t10, snapLine: e11 })));
  });
  function tj({ user: e10 }) {
    let t10 = B.useRef(null);
    return B.useLayoutEffect(() => {
      t10.current && (t10.current.style.transform = `translate(${e10.point[0]}px, ${e10.point[1]}px)`);
    }, [e10.point]), B.createElement("svg", { ref: t10, className: `tl-absolute tl-user tl-counter-scaled ${e10.session ? "" : "tl-animated"}`, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 35 35", fill: "none", fillRule: "evenodd" }, B.createElement("g", { fill: "rgba(0,0,0,.2)", transform: "translate(1,1)" }, B.createElement("path", { d: "m12 24.4219v-16.015l11.591 11.619h-6.781l-.411.124z" }), B.createElement("path", { d: "m21.0845 25.0962-3.605 1.535-4.682-11.089 3.686-1.553z" })), B.createElement("g", { fill: "white" }, B.createElement("path", { d: "m12 24.4219v-16.015l11.591 11.619h-6.781l-.411.124z" }), B.createElement("path", { d: "m21.0845 25.0962-3.605 1.535-4.682-11.089 3.686-1.553z" })), B.createElement("g", { fill: e10.color }, B.createElement("path", { d: "m19.751 24.4155-1.844.774-3.1-7.374 1.841-.775z" }), B.createElement("path", { d: "m13 10.814v11.188l2.969-2.866.428-.139h4.768z" })));
  }
  function tL({ userId: e10, users: t10 }) {
    return B.createElement(B.Fragment, null, Object.values(t10).filter((t11) => t11 && t11.id !== e10).map((e11) => B.createElement(tj, { key: e11.id, user: e11 })));
  }
  function tz({ userId: e10, users: t10, meta: n10, page: i10 }) {
    let { shapeUtils: s10 } = e5();
    return B.createElement(B.Fragment, null, Object.values(t10).filter(Boolean).filter((t11) => t11.id !== e10 && t11.selectedIds.length > 0).map((e11) => {
      let t11 = e11.selectedIds.map((e12) => i10.shapes[e12]).filter(Boolean);
      if (0 === t11.length) return null;
      let r10 = te.getCommonBounds(t11.map((e12) => s10[e12.type].getBounds(e12)));
      return B.createElement(B.Fragment, { key: e11.id + "_shapes" }, B.createElement("div", { className: "tl-absolute tl-user-indicator-bounds", style: { backgroundColor: e11.color + "0d", borderColor: e11.color + "78", transform: `translate(${r10.minX}px, ${r10.minY}px)`, width: r10.width, height: r10.height, pointerEvents: "none" } }), t11.map((t12) => B.createElement(tA, { key: `${e11.id}_${t12.id}_indicator`, shape: t12, user: e11, meta: n10, isHovered: true })));
    }));
  }
  var tH = B.memo(function({ id: e10, page: t10, pageState: n10, assets: i10, snapLines: s10, eraseLine: r10, grid: a10, users: o10, userId: l10, meta: d2, performanceMode: c2, externalContainerRef: h2, showDashedBrush: u2, hideHandles: p2, hideBounds: g2, hideIndicators: m2, hideBindingHandles: f2, hideCloneHandles: v2, hideResizeHandles: b2, hideRotateHandle: y2, hideGrid: S2, onBoundsChange: I2 }) {
    let w2, k2, E2 = B.useRef(null), x2 = B.useRef(n10.camera.zoom);
    x2.current = n10.camera.zoom, (function(e11, t11) {
      var n11, i11;
      let s11 = B.useRef(void 0), r11 = B.useRef(void 0), a11 = B.useRef([0, 0]), { inputs: o11, bounds: l11, callbacks: d3 } = e5();
      B.useEffect(() => {
        let e12 = (e13) => e13.preventDefault();
        return document.addEventListener("gesturestart", e12), document.addEventListener("gesturechange", e12), () => {
          document.removeEventListener("gesturestart", e12), document.removeEventListener("gesturechange", e12);
        };
      }, []), n11 = { onWheel: B.useCallback(({ event: e12 }) => {
        var t12, n12, i12, s12;
        if (e12.preventDefault(), o11.isPinching) return;
        let [r12, a12, c3] = (function(e13) {
          let { deltaY: t13, deltaX: n13 } = e13, i13 = 0;
          if (e13.ctrlKey || e13.metaKey) {
            let n14 = Math.sign(e13.deltaY), s13 = Math.abs(e13.deltaY), r13 = t13;
            s13 > 10 && (r13 = 10 * n14), i13 = r13;
          }
          return [n13, t13, i13];
        })(e12);
        if ((e12.altKey || e12.ctrlKey || e12.metaKey) && 0 === e12.buttons) {
          let s13 = [...null != (n12 = null == (t12 = o11.pointer) ? void 0 : t12.point) ? n12 : [l11.width / 2, l11.height / 2], 0.618 * c3], r13 = o11.pan(s13, e12);
          null == (i12 = d3.onZoom) || i12.call(d3, eY(eQ({}, r13), eW({ delta: s13 })), e12);
          return;
        }
        let h3 = _.mul(e12.shiftKey && !te.isDarwin ? [a12, 0] : [r12, a12], 0.5);
        if (_.isEqual(h3, [0, 0])) return;
        let u3 = o11.pan(h3, e12);
        null == (s12 = d3.onPan) || s12.call(d3, u3, e12);
      }, [d3, o11, l11]), onPinchStart: B.useCallback(({ origin: e12, event: n12 }) => {
        var i12;
        if (n12 instanceof WheelEvent) return;
        let l12 = t11.current;
        if (!l12 || !(n12.target === l12 || l12.contains(n12.target))) return;
        let c3 = o11.pinch(e12, e12);
        o11.isPinching = true, null == (i12 = d3.onPinchStart) || i12.call(d3, c3, n12), r11.current = c3.point, s11.current = c3.origin, a11.current = [0, 0];
      }, [d3, o11, l11]), onPinch: B.useCallback(({ origin: e12, offset: n12, event: i12 }) => {
        var l12;
        if (i12 instanceof WheelEvent) return;
        let c3 = t11.current;
        if (!(i12.target === c3 || (null == c3 ? void 0 : c3.contains(i12.target))) || !s11.current) return;
        let h3 = o11.pinch(e12, s11.current), u3 = _.sub(h3.delta, a11.current);
        a11.current = h3.delta, null == (l12 = d3.onPinch) || l12.call(d3, eY(eQ({}, h3), eW({ point: h3.point, origin: s11.current, delta: [...u3, n12[0]] })), i12), r11.current = e12;
      }, [d3, o11, l11]), onPinchEnd: B.useCallback(({ origin: e12, event: n12 }) => {
        var i12;
        let l12 = t11.current;
        if (!(n12.target === l12 || (null == l12 ? void 0 : l12.contains(n12.target)))) return;
        let c3 = o11.pinch(e12, e12);
        o11.isPinching = false, null == (i12 = d3.onPinchEnd) || i12.call(d3, c3, n12), r11.current = void 0, s11.current = void 0, a11.current = [0, 0];
      }, []) }, i11 = { target: t11, eventOptions: { passive: false }, pinch: { from: [e11.current, 0], scaleBounds: () => ({ from: e11.current, max: 5, min: 0.1 }) } }, ([ev, eS, eI, ew, ey, eb].forEach(ef), function(e12, t12) {
        let { handlers: n12, nativeHandlers: i12, config: s12 } = (function(e13, t13) {
          let [n13, i13, s13] = (function(e14) {
            let t14 = {}, n14 = {}, i14 = /* @__PURE__ */ new Set();
            for (let s14 in e14) e_.test(s14) ? (i14.add(RegExp.lastMatch), n14[s14] = e14[s14]) : t14[s14] = e14[s14];
            return [n14, t14, i14];
          })(e13), r12 = {};
          return eA(s13, n13, "onDrag", "drag", r12, t13), eA(s13, n13, "onWheel", "wheel", r12, t13), eA(s13, n13, "onScroll", "scroll", r12, t13), eA(s13, n13, "onPinch", "pinch", r12, t13), eA(s13, n13, "onMove", "move", r12, t13), eA(s13, n13, "onHover", "hover", r12, t13), { handlers: r12, config: t13, nativeHandlers: i13 };
        })(e12, t12 || {});
        return (function(e13, t13 = {}, n13, i13) {
          let s13 = B.default.useMemo(() => new eB(e13), []);
          if (s13.applyHandlers(e13, i13), s13.applyConfig(t13, n13), B.default.useEffect(s13.effect.bind(s13)), B.default.useEffect(() => s13.clean.bind(s13), []), void 0 === t13.target) return s13.bind.bind(s13);
        })(n12, s12, void 0, i12);
      })(n11, i11 || {});
    })(x2, h2 || E2), (function(e11, t11) {
      let { inputs: n11, callbacks: i11 } = e5(), s11 = B.useRef(false), r11 = B.useCallback(() => {
        var r12, a11;
        if (s11.current) {
          let s12 = null == (r12 = e11.current) ? void 0 : r12.getBoundingClientRect();
          if (s12) {
            let e12 = { minX: s12.left, maxX: s12.left + s12.width, minY: s12.top, maxY: s12.top + s12.height, width: s12.width, height: s12.height };
            n11.bounds = e12, t11(e12), null == (a11 = i11.onBoundsChange) || a11.call(i11, e12);
          }
        } else s11.current = true;
      }, [e11, n11, i11.onBoundsChange]);
      B.useEffect(() => {
        let t12 = e11.current ? ((e12) => {
          let t13 = e12.parentElement;
          for (; t13 && t13 !== document.body; ) {
            let { overflowY: e13 } = window.getComputedStyle(t13);
            if (t13.scrollHeight > t13.clientHeight && ("auto" === e13 || "scroll" === e13 || "overlay" === e13)) return t13;
            t13 = t13.parentElement;
          }
          return document;
        })(e11.current) : document, n12 = te.debounce(r11, 100);
        return t12.addEventListener("scroll", n12), window.addEventListener("resize", n12), () => {
          t12.removeEventListener("scroll", n12), window.removeEventListener("resize", n12);
        };
      }, []), B.useEffect(() => {
        let t12 = new ResizeObserver((e12) => {
          n11.isPinching || e12[0].contentRect && r11();
        });
        return e11.current && t12.observe(e11.current), () => {
          t12.disconnect();
        };
      }, [e11, n11]), B.useEffect(() => {
        r11();
      }, [e11]);
    })(E2, I2), (function() {
      let { callbacks: e11 } = e5();
      (0, B.useEffect)(() => {
        function t11() {
          var t12;
          null == (t12 = e11.onShapeBlur) || t12.call(e11);
        }
        return te.isMobileSafari() ? (document.addEventListener("focusout", t11), () => document.removeEventListener("focusout", t11)) : () => null;
      }, [e11]);
    })(), (function(e11) {
      let { bounds: t11 } = e5();
      B.useEffect(() => {
        let n11 = (e12) => {
          e12.preventDefault();
        }, i11 = (e12) => {
          let n12 = e12.touches[0].pageX, i12 = e12.touches[0].radiusX || 0;
          (n12 - i12 < 10 || n12 + i12 > t11.width - 10) && e12.preventDefault();
        }, s11 = e11.current;
        return s11 ? (s11.addEventListener("gestureend", n11), s11.addEventListener("gesturechange", n11), s11.addEventListener("gesturestart", n11), s11.addEventListener("touchstart", i11), () => {
          s11 && (s11.removeEventListener("gestureend", n11), s11.removeEventListener("gesturechange", n11), s11.removeEventListener("gesturestart", n11), s11.removeEventListener("touchstart", i11));
        }) : () => {
        };
      }, [e11, t11.width]);
    })(E2);
    let P2 = B.useRef(null), C2 = B.useRef(null);
    w2 = B.useRef(), k2 = B.useRef(), B.useLayoutEffect(() => {
      let { zoom: e11, point: t11 } = n10.camera, i11 = e11 !== w2.current, s11 = t11 !== k2.current;
      if (w2.current = e11, k2.current = t11, i11 || s11) {
        let n11 = C2.current;
        if (P2 && "current" in P2) {
          let s12 = P2.current;
          i11 && s12 && s12.style.setProperty("--tl-zoom", e11.toString()), n11 && n11.style.setProperty("transform", `scale(${e11}) translateX(${t11[0]}px) translateY(${t11[1]}px)`);
        }
      }
    }, [n10.camera.zoom, n10.camera.point]), B.useLayoutEffect(() => {
      if (P2 && "current" in P2) {
        let e11 = null == P2 ? void 0 : P2.current;
        if (e11) switch (c2) {
          case "transform_selected":
            e11.style.setProperty("--tl-performance-all", "auto"), e11.style.setProperty("--tl-performance-selected", "transform, contents");
            break;
          case "transform_all":
            e11.style.setProperty("--tl-performance-all", "transform, contents"), e11.style.setProperty("--tl-performance-selected", "transform, contents");
            break;
          case "translate_selected":
            e11.style.setProperty("--tl-performance-all", "auto"), e11.style.setProperty("--tl-performance-selected", "transform");
            break;
          case "translate_all":
            e11.style.setProperty("--tl-performance-all", "transform"), e11.style.setProperty("--tl-performance-selected", "transform");
            break;
          default:
            e11.style.setProperty("--tl-performance-all", "auto"), e11.style.setProperty("--tl-performance-selected", "auto");
        }
      }
    }, [c2]), (function() {
      let { inputs: e11, callbacks: t11 } = e5();
      B.useEffect(() => {
        let n11 = (n12) => {
          var i12;
          null == (i12 = t11.onKeyDown) || i12.call(t11, n12.key, e11.keydown(n12), n12);
        }, i11 = (n12) => {
          var i12;
          e11.keyup(n12), null == (i12 = t11.onKeyUp) || i12.call(t11, n12.key, e11.keyup(n12), n12);
        };
        return window.addEventListener("keydown", n11), window.addEventListener("keyup", i11), () => {
          window.removeEventListener("keydown", n11), window.removeEventListener("keyup", i11);
        };
      }, [e11, t11]);
    })();
    let M2 = (function() {
      let { callbacks: e11, inputs: t11 } = e5();
      return B.useMemo(() => ({ onPointerDown: (n11) => {
        var i11, s11;
        if (n11.dead || (n11.dead = true, !t11.pointerIsValid(n11)) || 2 === n11.button) return;
        n11.currentTarget.setPointerCapture(n11.pointerId);
        let r11 = t11.pointerDown(n11, "canvas");
        0 === n11.button && (null == (i11 = e11.onPointCanvas) || i11.call(e11, r11, n11)), null == (s11 = e11.onPointerDown) || s11.call(e11, r11, n11);
      }, onPointerMove: (n11) => {
        var i11, s11;
        if (n11.dead || (n11.dead = true, !t11.pointerIsValid(n11))) return;
        let r11 = t11.pointerMove(n11, "canvas");
        1 === n11.buttons && n11.currentTarget.hasPointerCapture(n11.pointerId) && (null == (i11 = e11.onDragCanvas) || i11.call(e11, r11, n11)), null == (s11 = e11.onPointerMove) || s11.call(e11, r11, n11);
      }, onPointerUp: (n11) => {
        var i11, s11, r11, a11;
        if (n11.dead || (n11.dead = true, t11.activePointer = void 0, !t11.pointerIsValid(n11)) || 2 === n11.button) return;
        let o11 = t11.pointerUp(n11, "canvas"), l11 = t11.isDoubleClick();
        n11.currentTarget.hasPointerCapture(n11.pointerId) && (null == (i11 = n11.currentTarget) || i11.releasePointerCapture(n11.pointerId)), 0 === n11.button && (l11 && !(o11.altKey || o11.metaKey) && (null == (s11 = e11.onDoubleClickCanvas) || s11.call(e11, o11, n11)), null == (r11 = e11.onReleaseCanvas) || r11.call(e11, o11, n11)), null == (a11 = e11.onPointerUp) || a11.call(e11, o11, n11);
      }, onDrop: e11.onDrop, onDragOver: e11.onDragOver }), [e11, t11]);
    })();
    return B.createElement("div", { id: e10, className: "tl-container", ref: P2 }, B.createElement("div", eQ({ id: "canvas", className: "tl-absolute tl-canvas", ref: E2 }, M2), !S2 && a10 && B.createElement(tu, { grid: a10, camera: n10.camera }), B.createElement("div", { ref: C2, className: "tl-absolute tl-layer", "data-testid": "layer" }, B.createElement(tO, { page: t10, pageState: n10, assets: i10, hideBounds: g2, hideIndicators: m2, hideHandles: p2, hideBindingHandles: f2, hideCloneHandles: v2, hideResizeHandles: b2, hideRotateHandle: y2, meta: d2 }), o10 && l10 && B.createElement(tz, { userId: l10, users: o10, page: t10, meta: d2 }), n10.brush && B.createElement(tl, { brush: n10.brush, dashed: u2, zoom: n10.camera.zoom }), o10 && B.createElement(tL, { userId: l10, users: o10 })), B.createElement(tp, { camera: n10.camera }, r10 && B.createElement(tc, { points: r10, zoom: n10.camera.zoom }), s10 && B.createElement(tR, { snapLines: s10 }))));
  }), tF = class {
    constructor() {
      e1(this, "pointer"), e1(this, "keyboard"), e1(this, "keys", {}), e1(this, "isPinching", false), e1(this, "bounds", { minX: 0, maxX: 640, minY: 0, maxY: 480, width: 640, height: 480 }), e1(this, "pointerUpTime", 0), e1(this, "activePointer"), e1(this, "panStart", (e10) => {
        var t10, n10;
        let { shiftKey: i10, ctrlKey: s10, metaKey: r10, altKey: a10 } = e10, o10 = { target: "wheel", pointerId: (null == (t10 = this.pointer) ? void 0 : t10.pointerId) || 0, origin: (null == (n10 = this.pointer) ? void 0 : n10.origin) || [0, 0], delta: [0, 0], pressure: 0.5, point: tF.getPoint(e10, this.bounds), shiftKey: i10, ctrlKey: s10, metaKey: r10, altKey: a10, spaceKey: this.keys[" "] };
        return this.pointer = o10, o10;
      }), e1(this, "pan", (e10, t10) => {
        if (!this.pointer || "wheel" !== this.pointer.target) return this.panStart(t10);
        let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = t10, a10 = this.pointer, o10 = tF.getPoint(t10, this.bounds), l10 = eY(eQ({}, a10), eW({ target: "wheel", delta: e10, point: o10, shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10, spaceKey: this.keys[" "] }));
        return this.pointer = l10, l10;
      }), e1(this, "keydown", (e10) => {
        var t10, n10;
        let { shiftKey: i10, ctrlKey: s10, metaKey: r10, altKey: a10 } = e10;
        return this.keys[e10.key] = true, { point: (null == (t10 = this.pointer) ? void 0 : t10.point) || [0, 0], origin: (null == (n10 = this.pointer) ? void 0 : n10.origin) || [0, 0], key: e10.key, keys: Object.keys(this.keys), shiftKey: i10, ctrlKey: s10, metaKey: te.isDarwin() ? r10 : s10, altKey: a10 };
      }), e1(this, "keyup", (e10) => {
        var t10, n10;
        let { shiftKey: i10, ctrlKey: s10, metaKey: r10, altKey: a10 } = e10;
        return delete this.keys[e10.key], { point: (null == (t10 = this.pointer) ? void 0 : t10.point) || [0, 0], origin: (null == (n10 = this.pointer) ? void 0 : n10.origin) || [0, 0], key: e10.key, keys: Object.keys(this.keys), shiftKey: i10, ctrlKey: s10, metaKey: te.isDarwin() ? r10 : s10, altKey: a10 };
      });
    }
    pointerIsValid(e10) {
      if ("pointerId" in e10 && this.activePointer && this.activePointer !== e10.pointerId) return false;
      if ("touches" in e10) {
        let t10 = e10.changedTouches[0];
        if (this.activePointer && this.activePointer !== t10.identifier) return false;
      }
      return true;
    }
    touchStart(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = e10.changedTouches[0];
      this.activePointer = a10.identifier;
      let o10 = { target: t10, pointerId: a10.identifier, origin: tF.getPoint(a10, this.bounds), delta: [0, 0], point: tF.getPoint(a10, this.bounds), pressure: tF.getPressure(a10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] };
      return this.pointer = o10, o10;
    }
    touchEnd(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = e10.changedTouches[0], o10 = { target: t10, pointerId: a10.identifier, origin: tF.getPoint(a10, this.bounds), delta: [0, 0], point: tF.getPoint(a10, this.bounds), pressure: tF.getPressure(a10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] };
      return this.pointer = o10, this.activePointer = void 0, o10;
    }
    touchMove(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = e10.changedTouches[0], o10 = this.pointer, l10 = tF.getPoint(a10, this.bounds), d2 = (null == o10 ? void 0 : o10.point) ? _.sub(l10, o10.point) : [0, 0], c2 = eY(eQ({ origin: l10 }, o10), eW({ target: t10, pointerId: a10.identifier, point: l10, delta: d2, pressure: tF.getPressure(a10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] }));
      return this.pointer = c2, c2;
    }
    pointerDown(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = tF.getPoint(e10, this.bounds);
      this.activePointer = e10.pointerId;
      let o10 = { target: t10, pointerId: e10.pointerId, origin: a10, point: a10, delta: [0, 0], pressure: tF.getPressure(e10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] };
      return this.pointer = o10, o10;
    }
    pointerEnter(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = tF.getPoint(e10, this.bounds), o10 = { target: t10, pointerId: e10.pointerId, origin: a10, delta: [0, 0], point: a10, pressure: tF.getPressure(e10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] };
      return this.pointer = o10, o10;
    }
    pointerMove(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = this.pointer, o10 = tF.getPoint(e10, this.bounds), l10 = (null == a10 ? void 0 : a10.point) ? _.sub(o10, a10.point) : [0, 0], d2 = eY(eQ({ origin: o10 }, a10), eW({ target: t10, pointerId: e10.pointerId, point: o10, delta: l10, pressure: tF.getPressure(e10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] }));
      return this.pointer = d2, d2;
    }
    pointerUp(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = e10, a10 = this.pointer, o10 = tF.getPoint(e10, this.bounds), l10 = (null == a10 ? void 0 : a10.point) ? _.sub(o10, a10.point) : [0, 0];
      this.activePointer = void 0;
      let d2 = eY(eQ({ origin: o10 }, a10), eW({ target: t10, pointerId: e10.pointerId, point: o10, delta: l10, pressure: tF.getPressure(e10), shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] }));
      return this.pointer = d2, this.pointerUpTime = performance.now(), d2;
    }
    isDoubleClick() {
      if (!this.pointer) return false;
      let { origin: e10, point: t10 } = this.pointer, n10 = performance.now() - this.pointerUpTime < 250 && 4 > _.dist(e10, t10);
      return n10 && (this.activePointer = void 0), n10;
    }
    clear() {
      this.pointer = void 0;
    }
    resetDoubleClick() {
      this.pointerUpTime = 0;
    }
    pinch(e10, t10) {
      let { shiftKey: n10, ctrlKey: i10, metaKey: s10, altKey: r10 } = this.keys, a10 = _.sub(t10, e10), o10 = { pointerId: 0, target: "pinch", origin: t10, delta: a10, point: _.sub(_.toFixed(e10), [this.bounds.minX, this.bounds.minY]), pressure: 0.5, shiftKey: n10, ctrlKey: i10, metaKey: te.isDarwin() ? s10 : i10, altKey: r10, spaceKey: this.keys[" "] };
      return this.pointer = o10, o10;
    }
    reset() {
      this.pointerUpTime = 0, this.pointer = void 0, this.keyboard = void 0, this.activePointer = void 0, this.keys = {};
    }
    static getPoint(e10, t10) {
      return [e10.clientX.toFixed(2) - t10.minX, e10.clientY.toFixed(2) - t10.minY];
    }
    static getPressure(e10) {
      return "pressure" in e10 && +e10.pressure.toFixed(2) || 0.5;
    }
    static commandKey() {
      return te.isDarwin() ? "\u2318" : "Ctrl";
    }
  };
  new tF();
  var tN = {}, tU = B.memo(function(e10) {
    var t10, { id: n10 = "tl", shapeUtils: i10, page: s10, pageState: r10, assets: a10 = tN, users: o10, userId: l10, theme: d2, meta: c2, snapLines: h2, eraseLine: u2, grid: p2, containerRef: g2, performanceMode: m2, hideHandles: f2 = false, hideIndicators: v2 = false, hideCloneHandles: b2 = false, hideBindingHandles: y2 = false, hideResizeHandles: S2 = false, hideRotateHandles: I2 = false, hideBounds: w2 = false, hideGrid: k2 = true, showDashedBrush: E2 = false } = e10, x2 = e0(e10, ["id", "shapeUtils", "page", "pageState", "assets", "users", "userId", "theme", "meta", "snapLines", "eraseLine", "grid", "containerRef", "performanceMode", "hideHandles", "hideIndicators", "hideCloneHandles", "hideBindingHandles", "hideResizeHandles", "hideRotateHandles", "hideBounds", "hideGrid", "showDashedBrush"]);
    (function(e11, t11 = ":root") {
      B.useLayoutEffect(() => {
        let n11 = document.createElement("style"), i11 = Object.keys(e11).reduce((t12, n12) => {
          let i12 = e11[n12];
          return i12 ? t12 + `--tl-${n12}: ${i12};
` : t12;
        }, "");
        return n11.setAttribute("id", "tl-theme"), n11.setAttribute("data-selector", t11), n11.innerHTML = `
        ${t11} {
          ${i11}
        }
      `, document.head.appendChild(n11), () => {
          n11 && document.head.contains(n11) && document.head.removeChild(n11);
        };
      }, ["tl", e11, t11]);
    })(B.useMemo(() => eQ(eQ({}, tn), d2), [d2]), "#" + n10), t10 = "tl-canvas", B.useLayoutEffect(() => {
      if (tt.get(t10)) return () => {
      };
      let e11 = document.createElement("style");
      return e11.innerHTML = ti, e11.setAttribute("id", t10), document.head.appendChild(e11), tt.set(t10, e11), () => {
        e11 && document.head.contains(e11) && (document.head.removeChild(e11), tt.delete(t10));
      };
    }, [t10, ti]);
    let P2 = B.useRef(null), C2 = B.useRef(r10);
    B.useEffect(() => {
      C2.current = r10;
    }, [r10]);
    let [M2, T2] = B.useState(() => ({ callbacks: x2, shapeUtils: i10, rSelectionBounds: P2, rPageState: C2, bounds: { minX: 0, minY: 0, maxX: 1 / 0, maxY: 1 / 0, width: 1 / 0, height: 1 / 0 }, inputs: new tF() })), _2 = B.useCallback((e11) => {
      T2((t11) => eY(eQ({}, t11), eW({ bounds: e11 })));
    }, []);
    return B.createElement(e2.Provider, { value: M2 }, B.createElement(tH, { id: n10, page: s10, pageState: r10, assets: a10, snapLines: h2, eraseLine: u2, grid: p2, users: o10, userId: l10, externalContainerRef: g2, hideBounds: w2, hideIndicators: v2, hideHandles: f2, hideCloneHandles: b2, hideBindingHandles: y2, hideRotateHandle: I2, hideResizeHandles: S2, hideGrid: k2, showDashedBrush: E2, onBoundsChange: _2, performanceMode: m2, meta: c2 }));
  }), tK = B.memo(B.forwardRef(function(e10, t10) {
    var { children: n10, className: i10 = "" } = e10, s10 = e0(e10, ["children", "className"]);
    return B.createElement("div", eQ({ ref: t10, className: `tl-positioned-div ${i10}`, draggable: false }, s10), B.createElement("div", { className: "tl-inner-div" }, n10));
  })), tX = class {
    constructor() {
      e1(this, "refMap", /* @__PURE__ */ new Map()), e1(this, "boundsCache", /* @__PURE__ */ new WeakMap()), e1(this, "showCloneHandles", false), e1(this, "hideBounds", false), e1(this, "isStateful", false), e1(this, "shouldRender", (e10, t10) => true), e1(this, "getRef", (e10) => (this.refMap.has(e10.id) || this.refMap.set(e10.id, B.createRef()), this.refMap.get(e10.id))), e1(this, "hitTestBounds", (e10, t10) => {
        var n10, i10;
        let s10 = this.getBounds(e10), r10 = te.getRotatedCorners(s10, e10.rotation);
        return r10.every((e11) => te.pointInBounds(e11, t10)) || (n10 = [t10.minX, t10.minY], i10 = [t10.width, t10.height], (function(e11, t11, n11 = 0) {
          let i11 = [e11[0] + t11[0] / 2, e11[1] + t11[1] / 2], s11 = _.rotWith(e11, i11, n11), r11 = _.rotWith(_.add(e11, [t11[0], 0]), i11, n11), a10 = _.rotWith(_.add(e11, t11), i11, n11), o10 = _.rotWith(_.add(e11, [0, t11[1]]), i11, n11);
          return [["top", [s11, r11]], ["right", [r11, a10]], ["bottom", [a10, o10]], ["left", [o10, s11]]];
        })(n10, i10).reduce((e11, [t11, [n11, i11]]) => {
          let s11 = (function(e12, t12, n12) {
            let i12 = [];
            for (let s12 = 1; s12 < n12.length + 1; s12++) {
              let r11 = (function(e13, t13, n13, i13) {
                let s13 = _.sub(e13, n13), r12 = _.sub(i13, n13), a10 = _.sub(t13, e13), o10 = r12[0] * s13[1] - r12[1] * s13[0], l10 = a10[0] * s13[1] - a10[1] * s13[0], d2 = r12[1] * a10[0] - r12[0] * a10[1];
                if (0 === o10 || 0 === l10) return e$("coincident");
                if (0 === d2) return e$("parallel");
                if (0 !== d2) {
                  let t14 = o10 / d2, n14 = l10 / d2;
                  if (0 <= t14 && t14 <= 1 && 0 <= n14 && n14 <= 1) return e$("intersection", _.add(e13, _.mul(a10, t14)));
                }
                return e$("no intersection");
              })(e12, t12, n12[s12 - 1], n12[s12 % n12.length]);
              i12.push(...r11.points);
            }
            return 0 === i12.length ? e$("no intersection") : e$("intersection", ...n12);
          })(n11, i11, r10);
          return s11.didIntersect && e11.push(e$(t11, ...s11.points)), e11;
        }, []).filter((e11) => e11.didIntersect)).length > 0;
      }), e1(this, "getRotatedBounds", (e10) => te.getBoundsFromPoints(te.getRotatedCorners(this.getBounds(e10), e10.rotation)));
    }
  };
  e1(tX, "Component", (e10) => B.forwardRef(e10)), e1(tX, "Indicator", (e10) => e10), e.s(["N", 0, tK, "V", 0, tU, "t", 0, tg, "K", 0, e6, "B", 0, tX, "C", 0, te], 481304);
  var t$ = e.i(246596), tG = function(e10, t10) {
    return (tG = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e11, t11) {
      e11.__proto__ = t11;
    } || function(e11, t11) {
      for (var n10 in t11) Object.prototype.hasOwnProperty.call(t11, n10) && (e11[n10] = t11[n10]);
    })(e10, t10);
  }, tY = function() {
    return (tY = Object.assign || function(e10) {
      for (var t10, n10 = 1, i10 = arguments.length; n10 < i10; n10++) for (var s10 in t10 = arguments[n10]) Object.prototype.hasOwnProperty.call(t10, s10) && (e10[s10] = t10[s10]);
      return e10;
    }).apply(this, arguments);
  };
  function tW(e10, t10) {
    var n10 = {};
    for (var i10 in e10) Object.prototype.hasOwnProperty.call(e10, i10) && 0 > t10.indexOf(i10) && (n10[i10] = e10[i10]);
    if (null != e10 && "function" == typeof Object.getOwnPropertySymbols) for (var s10 = 0, i10 = Object.getOwnPropertySymbols(e10); s10 < i10.length; s10++) 0 > t10.indexOf(i10[s10]) && Object.prototype.propertyIsEnumerable.call(e10, i10[s10]) && (n10[i10[s10]] = e10[i10[s10]]);
    return n10;
  }
  function tV(e10, t10, n10) {
    if (void 0 === n10 && (n10 = Error), !e10) throw new n10(t10);
  }
  e.i(706036);
  var tZ = function(e10, t10) {
    return (tZ = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e11, t11) {
      e11.__proto__ = t11;
    } || function(e11, t11) {
      for (var n10 in t11) Object.prototype.hasOwnProperty.call(t11, n10) && (e11[n10] = t11[n10]);
    })(e10, t10);
  };
  function tq(e10, t10) {
    if ("function" != typeof t10 && null !== t10) throw TypeError("Class extends value " + String(t10) + " is not a constructor or null");
    function n10() {
      this.constructor = e10;
    }
    tZ(e10, t10), e10.prototype = null === t10 ? Object.create(t10) : (n10.prototype = t10.prototype, new n10());
  }
  var tJ = function() {
    return (tJ = Object.assign || function(e10) {
      for (var t10, n10 = 1, i10 = arguments.length; n10 < i10; n10++) for (var s10 in t10 = arguments[n10]) Object.prototype.hasOwnProperty.call(t10, s10) && (e10[s10] = t10[s10]);
      return e10;
    }).apply(this, arguments);
  };
  function tQ(e10, t10, n10) {
    if (n10 || 2 == arguments.length) for (var i10, s10 = 0, r10 = t10.length; s10 < r10; s10++) !i10 && s10 in t10 || (i10 || (i10 = Array.prototype.slice.call(t10, 0, s10)), i10[s10] = t10[s10]);
    return e10.concat(i10 || Array.prototype.slice.call(t10));
  }
  var t0 = function(e10, t10) {
    return (t0 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e11, t11) {
      e11.__proto__ = t11;
    } || function(e11, t11) {
      for (var n10 in t11) Object.prototype.hasOwnProperty.call(t11, n10) && (e11[n10] = t11[n10]);
    })(e10, t10);
  };
  function t1(e10, t10) {
    if ("function" != typeof t10 && null !== t10) throw TypeError("Class extends value " + String(t10) + " is not a constructor or null");
    function n10() {
      this.constructor = e10;
    }
    t0(e10, t10), e10.prototype = null === t10 ? Object.create(t10) : (n10.prototype = t10.prototype, new n10());
  }
  var t2 = function() {
    return (t2 = Object.assign || function(e10) {
      for (var t10, n10 = 1, i10 = arguments.length; n10 < i10; n10++) for (var s10 in t10 = arguments[n10]) Object.prototype.hasOwnProperty.call(t10, s10) && (e10[s10] = t10[s10]);
      return e10;
    }).apply(this, arguments);
  };
  function t5(e10, t10, n10) {
    if (n10 || 2 == arguments.length) for (var i10, s10 = 0, r10 = t10.length; s10 < r10; s10++) !i10 && s10 in t10 || (i10 || (i10 = Array.prototype.slice.call(t10, 0, s10)), i10[s10] = t10[s10]);
    return e10.concat(i10 || Array.prototype.slice.call(t10));
  }
  var t3 = function() {
    return (t3 = Object.assign || function(e10) {
      for (var t10, n10 = 1, i10 = arguments.length; n10 < i10; n10++) for (var s10 in t10 = arguments[n10]) Object.prototype.hasOwnProperty.call(t10, s10) && (e10[s10] = t10[s10]);
      return e10;
    }).apply(this, arguments);
  };
  function t8(e10) {
    return e10.type === sd.literal;
  }
  function t6(e10) {
    return e10.type === sd.number;
  }
  function t4(e10) {
    return e10.type === sd.date;
  }
  function t9(e10) {
    return e10.type === sd.time;
  }
  function t7(e10) {
    return e10.type === sd.select;
  }
  function ne(e10) {
    return e10.type === sd.plural;
  }
  function nt(e10) {
    return e10.type === sd.tag;
  }
  function nn(e10) {
    return !!(e10 && "object" == typeof e10 && e10.type === sc.number);
  }
  function ni(e10) {
    return !!(e10 && "object" == typeof e10 && e10.type === sc.dateTime);
  }
  (sn = sl || (sl = {}))[sn.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", sn[sn.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", sn[sn.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", sn[sn.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", sn[sn.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", sn[sn.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", sn[sn.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", sn[sn.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", sn[sn.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", sn[sn.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", sn[sn.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", sn[sn.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", sn[sn.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", sn[sn.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", sn[sn.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", sn[sn.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", sn[sn.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", sn[sn.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", sn[sn.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", sn[sn.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", sn[sn.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", sn[sn.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", sn[sn.INVALID_TAG = 23] = "INVALID_TAG", sn[sn.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", sn[sn.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", sn[sn.UNCLOSED_TAG = 27] = "UNCLOSED_TAG", (si = sd || (sd = {}))[si.literal = 0] = "literal", si[si.argument = 1] = "argument", si[si.number = 2] = "number", si[si.date = 3] = "date", si[si.time = 4] = "time", si[si.select = 5] = "select", si[si.plural = 6] = "plural", si[si.pound = 7] = "pound", si[si.tag = 8] = "tag", (ss = sc || (sc = {}))[ss.number = 0] = "number", ss[ss.dateTime = 1] = "dateTime";
  var ns = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, nr = function() {
    return (nr = Object.assign || function(e10) {
      for (var t10, n10 = 1, i10 = arguments.length; n10 < i10; n10++) for (var s10 in t10 = arguments[n10]) Object.prototype.hasOwnProperty.call(t10, s10) && (e10[s10] = t10[s10]);
      return e10;
    }).apply(this, arguments);
  }, na = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i, no = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, nl = /^(@+)?(\+|#+)?[rs]?$/g, nd = /(\*)(0+)|(#+)(0+)|(0+)/g, nc = /^(0+)$/;
  function nh(e10) {
    var t10 = {};
    return "r" === e10[e10.length - 1] ? t10.roundingPriority = "morePrecision" : "s" === e10[e10.length - 1] && (t10.roundingPriority = "lessPrecision"), e10.replace(nl, function(e11, n10, i10) {
      return "string" != typeof i10 ? (t10.minimumSignificantDigits = n10.length, t10.maximumSignificantDigits = n10.length) : "+" === i10 ? t10.minimumSignificantDigits = n10.length : "#" === n10[0] ? t10.maximumSignificantDigits = n10.length : (t10.minimumSignificantDigits = n10.length, t10.maximumSignificantDigits = n10.length + ("string" == typeof i10 ? i10.length : 0)), "";
    }), t10;
  }
  function nu(e10) {
    switch (e10) {
      case "sign-auto":
        return { signDisplay: "auto" };
      case "sign-accounting":
      case "()":
        return { currencySign: "accounting" };
      case "sign-always":
      case "+!":
        return { signDisplay: "always" };
      case "sign-accounting-always":
      case "()!":
        return { signDisplay: "always", currencySign: "accounting" };
      case "sign-except-zero":
      case "+?":
        return { signDisplay: "exceptZero" };
      case "sign-accounting-except-zero":
      case "()?":
        return { signDisplay: "exceptZero", currencySign: "accounting" };
      case "sign-never":
      case "+_":
        return { signDisplay: "never" };
    }
  }
  function np(e10) {
    var t10 = nu(e10);
    return t10 || {};
  }
  var ng = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g, nm = { AX: ["H"], BQ: ["H"], CP: ["H"], CZ: ["H"], DK: ["H"], FI: ["H"], ID: ["H"], IS: ["H"], ML: ["H"], NE: ["H"], RU: ["H"], SE: ["H"], SJ: ["H"], SK: ["H"], AS: ["h", "H"], BT: ["h", "H"], DJ: ["h", "H"], ER: ["h", "H"], GH: ["h", "H"], IN: ["h", "H"], LS: ["h", "H"], PG: ["h", "H"], PW: ["h", "H"], SO: ["h", "H"], TO: ["h", "H"], VU: ["h", "H"], WS: ["h", "H"], "001": ["H", "h"], AL: ["h", "H", "hB"], TD: ["h", "H", "hB"], "ca-ES": ["H", "h", "hB"], CF: ["H", "h", "hB"], CM: ["H", "h", "hB"], "fr-CA": ["H", "h", "hB"], "gl-ES": ["H", "h", "hB"], "it-CH": ["H", "h", "hB"], "it-IT": ["H", "h", "hB"], LU: ["H", "h", "hB"], NP: ["H", "h", "hB"], PF: ["H", "h", "hB"], SC: ["H", "h", "hB"], SM: ["H", "h", "hB"], SN: ["H", "h", "hB"], TF: ["H", "h", "hB"], VA: ["H", "h", "hB"], CY: ["h", "H", "hb", "hB"], GR: ["h", "H", "hb", "hB"], CO: ["h", "H", "hB", "hb"], DO: ["h", "H", "hB", "hb"], KP: ["h", "H", "hB", "hb"], KR: ["h", "H", "hB", "hb"], NA: ["h", "H", "hB", "hb"], PA: ["h", "H", "hB", "hb"], PR: ["h", "H", "hB", "hb"], VE: ["h", "H", "hB", "hb"], AC: ["H", "h", "hb", "hB"], AI: ["H", "h", "hb", "hB"], BW: ["H", "h", "hb", "hB"], BZ: ["H", "h", "hb", "hB"], CC: ["H", "h", "hb", "hB"], CK: ["H", "h", "hb", "hB"], CX: ["H", "h", "hb", "hB"], DG: ["H", "h", "hb", "hB"], FK: ["H", "h", "hb", "hB"], GB: ["H", "h", "hb", "hB"], GG: ["H", "h", "hb", "hB"], GI: ["H", "h", "hb", "hB"], IE: ["H", "h", "hb", "hB"], IM: ["H", "h", "hb", "hB"], IO: ["H", "h", "hb", "hB"], JE: ["H", "h", "hb", "hB"], LT: ["H", "h", "hb", "hB"], MK: ["H", "h", "hb", "hB"], MN: ["H", "h", "hb", "hB"], MS: ["H", "h", "hb", "hB"], NF: ["H", "h", "hb", "hB"], NG: ["H", "h", "hb", "hB"], NR: ["H", "h", "hb", "hB"], NU: ["H", "h", "hb", "hB"], PN: ["H", "h", "hb", "hB"], SH: ["H", "h", "hb", "hB"], SX: ["H", "h", "hb", "hB"], TA: ["H", "h", "hb", "hB"], ZA: ["H", "h", "hb", "hB"], "af-ZA": ["H", "h", "hB", "hb"], AR: ["H", "h", "hB", "hb"], CL: ["H", "h", "hB", "hb"], CR: ["H", "h", "hB", "hb"], CU: ["H", "h", "hB", "hb"], EA: ["H", "h", "hB", "hb"], "es-BO": ["H", "h", "hB", "hb"], "es-BR": ["H", "h", "hB", "hb"], "es-EC": ["H", "h", "hB", "hb"], "es-ES": ["H", "h", "hB", "hb"], "es-GQ": ["H", "h", "hB", "hb"], "es-PE": ["H", "h", "hB", "hb"], GT: ["H", "h", "hB", "hb"], HN: ["H", "h", "hB", "hb"], IC: ["H", "h", "hB", "hb"], KG: ["H", "h", "hB", "hb"], KM: ["H", "h", "hB", "hb"], LK: ["H", "h", "hB", "hb"], MA: ["H", "h", "hB", "hb"], MX: ["H", "h", "hB", "hb"], NI: ["H", "h", "hB", "hb"], PY: ["H", "h", "hB", "hb"], SV: ["H", "h", "hB", "hb"], UY: ["H", "h", "hB", "hb"], JP: ["H", "h", "K"], AD: ["H", "hB"], AM: ["H", "hB"], AO: ["H", "hB"], AT: ["H", "hB"], AW: ["H", "hB"], BE: ["H", "hB"], BF: ["H", "hB"], BJ: ["H", "hB"], BL: ["H", "hB"], BR: ["H", "hB"], CG: ["H", "hB"], CI: ["H", "hB"], CV: ["H", "hB"], DE: ["H", "hB"], EE: ["H", "hB"], FR: ["H", "hB"], GA: ["H", "hB"], GF: ["H", "hB"], GN: ["H", "hB"], GP: ["H", "hB"], GW: ["H", "hB"], HR: ["H", "hB"], IL: ["H", "hB"], IT: ["H", "hB"], KZ: ["H", "hB"], MC: ["H", "hB"], MD: ["H", "hB"], MF: ["H", "hB"], MQ: ["H", "hB"], MZ: ["H", "hB"], NC: ["H", "hB"], NL: ["H", "hB"], PM: ["H", "hB"], PT: ["H", "hB"], RE: ["H", "hB"], RO: ["H", "hB"], SI: ["H", "hB"], SR: ["H", "hB"], ST: ["H", "hB"], TG: ["H", "hB"], TR: ["H", "hB"], WF: ["H", "hB"], YT: ["H", "hB"], BD: ["h", "hB", "H"], PK: ["h", "hB", "H"], AZ: ["H", "hB", "h"], BA: ["H", "hB", "h"], BG: ["H", "hB", "h"], CH: ["H", "hB", "h"], GE: ["H", "hB", "h"], LI: ["H", "hB", "h"], ME: ["H", "hB", "h"], RS: ["H", "hB", "h"], UA: ["H", "hB", "h"], UZ: ["H", "hB", "h"], XK: ["H", "hB", "h"], AG: ["h", "hb", "H", "hB"], AU: ["h", "hb", "H", "hB"], BB: ["h", "hb", "H", "hB"], BM: ["h", "hb", "H", "hB"], BS: ["h", "hb", "H", "hB"], CA: ["h", "hb", "H", "hB"], DM: ["h", "hb", "H", "hB"], "en-001": ["h", "hb", "H", "hB"], FJ: ["h", "hb", "H", "hB"], FM: ["h", "hb", "H", "hB"], GD: ["h", "hb", "H", "hB"], GM: ["h", "hb", "H", "hB"], GU: ["h", "hb", "H", "hB"], GY: ["h", "hb", "H", "hB"], JM: ["h", "hb", "H", "hB"], KI: ["h", "hb", "H", "hB"], KN: ["h", "hb", "H", "hB"], KY: ["h", "hb", "H", "hB"], LC: ["h", "hb", "H", "hB"], LR: ["h", "hb", "H", "hB"], MH: ["h", "hb", "H", "hB"], MP: ["h", "hb", "H", "hB"], MW: ["h", "hb", "H", "hB"], NZ: ["h", "hb", "H", "hB"], SB: ["h", "hb", "H", "hB"], SG: ["h", "hb", "H", "hB"], SL: ["h", "hb", "H", "hB"], SS: ["h", "hb", "H", "hB"], SZ: ["h", "hb", "H", "hB"], TC: ["h", "hb", "H", "hB"], TT: ["h", "hb", "H", "hB"], UM: ["h", "hb", "H", "hB"], US: ["h", "hb", "H", "hB"], VC: ["h", "hb", "H", "hB"], VG: ["h", "hb", "H", "hB"], VI: ["h", "hb", "H", "hB"], ZM: ["h", "hb", "H", "hB"], BO: ["H", "hB", "h", "hb"], EC: ["H", "hB", "h", "hb"], ES: ["H", "hB", "h", "hb"], GQ: ["H", "hB", "h", "hb"], PE: ["H", "hB", "h", "hb"], AE: ["h", "hB", "hb", "H"], "ar-001": ["h", "hB", "hb", "H"], BH: ["h", "hB", "hb", "H"], DZ: ["h", "hB", "hb", "H"], EG: ["h", "hB", "hb", "H"], EH: ["h", "hB", "hb", "H"], HK: ["h", "hB", "hb", "H"], IQ: ["h", "hB", "hb", "H"], JO: ["h", "hB", "hb", "H"], KW: ["h", "hB", "hb", "H"], LB: ["h", "hB", "hb", "H"], LY: ["h", "hB", "hb", "H"], MO: ["h", "hB", "hb", "H"], MR: ["h", "hB", "hb", "H"], OM: ["h", "hB", "hb", "H"], PH: ["h", "hB", "hb", "H"], PS: ["h", "hB", "hb", "H"], QA: ["h", "hB", "hb", "H"], SA: ["h", "hB", "hb", "H"], SD: ["h", "hB", "hb", "H"], SY: ["h", "hB", "hb", "H"], TN: ["h", "hB", "hb", "H"], YE: ["h", "hB", "hb", "H"], AF: ["H", "hb", "hB", "h"], LA: ["H", "hb", "hB", "h"], CN: ["H", "hB", "hb", "h"], LV: ["H", "hB", "hb", "h"], TL: ["H", "hB", "hb", "h"], "zu-ZA": ["H", "hB", "hb", "h"], CD: ["hB", "H"], IR: ["hB", "H"], "hi-IN": ["hB", "h", "H"], "kn-IN": ["hB", "h", "H"], "ml-IN": ["hB", "h", "H"], "te-IN": ["hB", "h", "H"], KH: ["hB", "h", "H", "hb"], "ta-IN": ["hB", "h", "hb", "H"], BN: ["hb", "hB", "h", "H"], MY: ["hb", "hB", "h", "H"], ET: ["hB", "hb", "h", "H"], "gu-IN": ["hB", "hb", "h", "H"], "mr-IN": ["hB", "hb", "h", "H"], "pa-IN": ["hB", "hb", "h", "H"], TW: ["hB", "hb", "h", "H"], KE: ["hB", "hb", "H", "h"], MM: ["hB", "hb", "H", "h"], TZ: ["hB", "hb", "H", "h"], UG: ["hB", "hb", "H", "h"] }, nf = new RegExp("^".concat(ns.source, "*")), nv = new RegExp("".concat(ns.source, "*$"));
  function nb(e10, t10) {
    return { start: e10, end: t10 };
  }
  var ny = !!String.prototype.startsWith, nS = !!String.fromCodePoint, nI = !!Object.fromEntries, nw = !!String.prototype.codePointAt, nk = !!String.prototype.trimStart, nE = !!String.prototype.trimEnd, nx = Number.isSafeInteger ? Number.isSafeInteger : function(e10) {
    return "number" == typeof e10 && isFinite(e10) && Math.floor(e10) === e10 && 9007199254740991 >= Math.abs(e10);
  }, nP = true;
  try {
    nP = (null == (sh = nO("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu").exec("a")) ? void 0 : sh[0]) === "a";
  } catch (e10) {
    nP = false;
  }
  var nC = ny ? function(e10, t10, n10) {
    return e10.startsWith(t10, n10);
  } : function(e10, t10, n10) {
    return e10.slice(n10, n10 + t10.length) === t10;
  }, nB = nS ? String.fromCodePoint : function() {
    for (var e10, t10 = [], n10 = 0; n10 < arguments.length; n10++) t10[n10] = arguments[n10];
    for (var i10 = "", s10 = t10.length, r10 = 0; s10 > r10; ) {
      if ((e10 = t10[r10++]) > 1114111) throw RangeError(e10 + " is not a valid code point");
      i10 += e10 < 65536 ? String.fromCharCode(e10) : String.fromCharCode(((e10 -= 65536) >> 10) + 55296, e10 % 1024 + 56320);
    }
    return i10;
  }, nM = nI ? Object.fromEntries : function(e10) {
    for (var t10 = {}, n10 = 0; n10 < e10.length; n10++) {
      var i10 = e10[n10], s10 = i10[0], r10 = i10[1];
      t10[s10] = r10;
    }
    return t10;
  }, nT = nw ? function(e10, t10) {
    return e10.codePointAt(t10);
  } : function(e10, t10) {
    var n10, i10 = e10.length;
    if (!(t10 < 0) && !(t10 >= i10)) {
      var s10 = e10.charCodeAt(t10);
      return s10 < 55296 || s10 > 56319 || t10 + 1 === i10 || (n10 = e10.charCodeAt(t10 + 1)) < 56320 || n10 > 57343 ? s10 : (s10 - 55296 << 10) + (n10 - 56320) + 65536;
    }
  }, n_ = nk ? function(e10) {
    return e10.trimStart();
  } : function(e10) {
    return e10.replace(nf, "");
  }, nA = nE ? function(e10) {
    return e10.trimEnd();
  } : function(e10) {
    return e10.replace(nv, "");
  };
  function nO(e10, t10) {
    return new RegExp(e10, t10);
  }
  if (nP) {
    var nD = nO("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
    su = function(e10, t10) {
      var n10;
      return nD.lastIndex = t10, null != (n10 = nD.exec(e10)[1]) ? n10 : "";
    };
  } else su = function(e10, t10) {
    for (var n10 = []; ; ) {
      var i10, s10 = nT(e10, t10);
      if (void 0 === s10 || nL(s10) || (i10 = s10) >= 33 && i10 <= 35 || 36 === i10 || i10 >= 37 && i10 <= 39 || 40 === i10 || 41 === i10 || 42 === i10 || 43 === i10 || 44 === i10 || 45 === i10 || i10 >= 46 && i10 <= 47 || i10 >= 58 && i10 <= 59 || i10 >= 60 && i10 <= 62 || i10 >= 63 && i10 <= 64 || 91 === i10 || 92 === i10 || 93 === i10 || 94 === i10 || 96 === i10 || 123 === i10 || 124 === i10 || 125 === i10 || 126 === i10 || 161 === i10 || i10 >= 162 && i10 <= 165 || 166 === i10 || 167 === i10 || 169 === i10 || 171 === i10 || 172 === i10 || 174 === i10 || 176 === i10 || 177 === i10 || 182 === i10 || 187 === i10 || 191 === i10 || 215 === i10 || 247 === i10 || i10 >= 8208 && i10 <= 8213 || i10 >= 8214 && i10 <= 8215 || 8216 === i10 || 8217 === i10 || 8218 === i10 || i10 >= 8219 && i10 <= 8220 || 8221 === i10 || 8222 === i10 || 8223 === i10 || i10 >= 8224 && i10 <= 8231 || i10 >= 8240 && i10 <= 8248 || 8249 === i10 || 8250 === i10 || i10 >= 8251 && i10 <= 8254 || i10 >= 8257 && i10 <= 8259 || 8260 === i10 || 8261 === i10 || 8262 === i10 || i10 >= 8263 && i10 <= 8273 || 8274 === i10 || 8275 === i10 || i10 >= 8277 && i10 <= 8286 || i10 >= 8592 && i10 <= 8596 || i10 >= 8597 && i10 <= 8601 || i10 >= 8602 && i10 <= 8603 || i10 >= 8604 && i10 <= 8607 || 8608 === i10 || i10 >= 8609 && i10 <= 8610 || 8611 === i10 || i10 >= 8612 && i10 <= 8613 || 8614 === i10 || i10 >= 8615 && i10 <= 8621 || 8622 === i10 || i10 >= 8623 && i10 <= 8653 || i10 >= 8654 && i10 <= 8655 || i10 >= 8656 && i10 <= 8657 || 8658 === i10 || 8659 === i10 || 8660 === i10 || i10 >= 8661 && i10 <= 8691 || i10 >= 8692 && i10 <= 8959 || i10 >= 8960 && i10 <= 8967 || 8968 === i10 || 8969 === i10 || 8970 === i10 || 8971 === i10 || i10 >= 8972 && i10 <= 8991 || i10 >= 8992 && i10 <= 8993 || i10 >= 8994 && i10 <= 9e3 || 9001 === i10 || 9002 === i10 || i10 >= 9003 && i10 <= 9083 || 9084 === i10 || i10 >= 9085 && i10 <= 9114 || i10 >= 9115 && i10 <= 9139 || i10 >= 9140 && i10 <= 9179 || i10 >= 9180 && i10 <= 9185 || i10 >= 9186 && i10 <= 9254 || i10 >= 9255 && i10 <= 9279 || i10 >= 9280 && i10 <= 9290 || i10 >= 9291 && i10 <= 9311 || i10 >= 9472 && i10 <= 9654 || 9655 === i10 || i10 >= 9656 && i10 <= 9664 || 9665 === i10 || i10 >= 9666 && i10 <= 9719 || i10 >= 9720 && i10 <= 9727 || i10 >= 9728 && i10 <= 9838 || 9839 === i10 || i10 >= 9840 && i10 <= 10087 || 10088 === i10 || 10089 === i10 || 10090 === i10 || 10091 === i10 || 10092 === i10 || 10093 === i10 || 10094 === i10 || 10095 === i10 || 10096 === i10 || 10097 === i10 || 10098 === i10 || 10099 === i10 || 10100 === i10 || 10101 === i10 || i10 >= 10132 && i10 <= 10175 || i10 >= 10176 && i10 <= 10180 || 10181 === i10 || 10182 === i10 || i10 >= 10183 && i10 <= 10213 || 10214 === i10 || 10215 === i10 || 10216 === i10 || 10217 === i10 || 10218 === i10 || 10219 === i10 || 10220 === i10 || 10221 === i10 || 10222 === i10 || 10223 === i10 || i10 >= 10224 && i10 <= 10239 || i10 >= 10240 && i10 <= 10495 || i10 >= 10496 && i10 <= 10626 || 10627 === i10 || 10628 === i10 || 10629 === i10 || 10630 === i10 || 10631 === i10 || 10632 === i10 || 10633 === i10 || 10634 === i10 || 10635 === i10 || 10636 === i10 || 10637 === i10 || 10638 === i10 || 10639 === i10 || 10640 === i10 || 10641 === i10 || 10642 === i10 || 10643 === i10 || 10644 === i10 || 10645 === i10 || 10646 === i10 || 10647 === i10 || 10648 === i10 || i10 >= 10649 && i10 <= 10711 || 10712 === i10 || 10713 === i10 || 10714 === i10 || 10715 === i10 || i10 >= 10716 && i10 <= 10747 || 10748 === i10 || 10749 === i10 || i10 >= 10750 && i10 <= 11007 || i10 >= 11008 && i10 <= 11055 || i10 >= 11056 && i10 <= 11076 || i10 >= 11077 && i10 <= 11078 || i10 >= 11079 && i10 <= 11084 || i10 >= 11085 && i10 <= 11123 || i10 >= 11124 && i10 <= 11125 || i10 >= 11126 && i10 <= 11157 || 11158 === i10 || i10 >= 11159 && i10 <= 11263 || i10 >= 11776 && i10 <= 11777 || 11778 === i10 || 11779 === i10 || 11780 === i10 || 11781 === i10 || i10 >= 11782 && i10 <= 11784 || 11785 === i10 || 11786 === i10 || 11787 === i10 || 11788 === i10 || 11789 === i10 || i10 >= 11790 && i10 <= 11798 || 11799 === i10 || i10 >= 11800 && i10 <= 11801 || 11802 === i10 || 11803 === i10 || 11804 === i10 || 11805 === i10 || i10 >= 11806 && i10 <= 11807 || 11808 === i10 || 11809 === i10 || 11810 === i10 || 11811 === i10 || 11812 === i10 || 11813 === i10 || 11814 === i10 || 11815 === i10 || 11816 === i10 || 11817 === i10 || i10 >= 11818 && i10 <= 11822 || 11823 === i10 || i10 >= 11824 && i10 <= 11833 || i10 >= 11834 && i10 <= 11835 || i10 >= 11836 && i10 <= 11839 || 11840 === i10 || 11841 === i10 || 11842 === i10 || i10 >= 11843 && i10 <= 11855 || i10 >= 11856 && i10 <= 11857 || 11858 === i10 || i10 >= 11859 && i10 <= 11903 || i10 >= 12289 && i10 <= 12291 || 12296 === i10 || 12297 === i10 || 12298 === i10 || 12299 === i10 || 12300 === i10 || 12301 === i10 || 12302 === i10 || 12303 === i10 || 12304 === i10 || 12305 === i10 || i10 >= 12306 && i10 <= 12307 || 12308 === i10 || 12309 === i10 || 12310 === i10 || 12311 === i10 || 12312 === i10 || 12313 === i10 || 12314 === i10 || 12315 === i10 || 12316 === i10 || 12317 === i10 || i10 >= 12318 && i10 <= 12319 || 12320 === i10 || 12336 === i10 || 64830 === i10 || 64831 === i10 || i10 >= 65093 && i10 <= 65094) break;
      n10.push(s10), t10 += s10 >= 65536 ? 2 : 1;
    }
    return nB.apply(void 0, n10);
  };
  var nR = (function() {
    function e10(e11, t10) {
      void 0 === t10 && (t10 = {}), this.message = e11, this.position = { offset: 0, line: 1, column: 1 }, this.ignoreTag = !!t10.ignoreTag, this.locale = t10.locale, this.requiresOtherClause = !!t10.requiresOtherClause, this.shouldParseSkeletons = !!t10.shouldParseSkeletons;
    }
    return e10.prototype.parse = function() {
      if (0 !== this.offset()) throw Error("parser can only be used once");
      return this.parseMessage(0, "", false);
    }, e10.prototype.parseMessage = function(e11, t10, n10) {
      for (var i10 = []; !this.isEOF(); ) {
        var s10 = this.char();
        if (123 === s10) {
          var r10 = this.parseArgument(e11, n10);
          if (r10.err) return r10;
          i10.push(r10.val);
        } else if (125 === s10 && e11 > 0) break;
        else if (35 === s10 && ("plural" === t10 || "selectordinal" === t10)) {
          var a10 = this.clonePosition();
          this.bump(), i10.push({ type: sd.pound, location: nb(a10, this.clonePosition()) });
        } else if (60 !== s10 || this.ignoreTag || 47 !== this.peek()) if (60 === s10 && !this.ignoreTag && nj(this.peek() || 0)) {
          var r10 = this.parseTag(e11, t10);
          if (r10.err) return r10;
          i10.push(r10.val);
        } else {
          var r10 = this.parseLiteral(e11, t10);
          if (r10.err) return r10;
          i10.push(r10.val);
        }
        else if (!n10) return this.error(sl.UNMATCHED_CLOSING_TAG, nb(this.clonePosition(), this.clonePosition()));
        else break;
      }
      return { val: i10, err: null };
    }, e10.prototype.parseTag = function(e11, t10) {
      var n10 = this.clonePosition();
      this.bump();
      var i10 = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>")) return { val: { type: sd.literal, value: "<".concat(i10, "/>"), location: nb(n10, this.clonePosition()) }, err: null };
      if (!this.bumpIf(">")) return this.error(sl.INVALID_TAG, nb(n10, this.clonePosition()));
      var s10 = this.parseMessage(e11 + 1, t10, true);
      if (s10.err) return s10;
      var r10 = s10.val, a10 = this.clonePosition();
      if (!this.bumpIf("</")) return this.error(sl.UNCLOSED_TAG, nb(n10, this.clonePosition()));
      if (this.isEOF() || !nj(this.char())) return this.error(sl.INVALID_TAG, nb(a10, this.clonePosition()));
      var o10 = this.clonePosition();
      return i10 !== this.parseTagName() ? this.error(sl.UNMATCHED_CLOSING_TAG, nb(o10, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">")) ? { val: { type: sd.tag, value: i10, children: r10, location: nb(n10, this.clonePosition()) }, err: null } : this.error(sl.INVALID_TAG, nb(a10, this.clonePosition()));
    }, e10.prototype.parseTagName = function() {
      var e11, t10 = this.offset();
      for (this.bump(); !this.isEOF() && (45 === (e11 = this.char()) || 46 === e11 || e11 >= 48 && e11 <= 57 || 95 === e11 || e11 >= 97 && e11 <= 122 || e11 >= 65 && e11 <= 90 || 183 == e11 || e11 >= 192 && e11 <= 214 || e11 >= 216 && e11 <= 246 || e11 >= 248 && e11 <= 893 || e11 >= 895 && e11 <= 8191 || e11 >= 8204 && e11 <= 8205 || e11 >= 8255 && e11 <= 8256 || e11 >= 8304 && e11 <= 8591 || e11 >= 11264 && e11 <= 12271 || e11 >= 12289 && e11 <= 55295 || e11 >= 63744 && e11 <= 64975 || e11 >= 65008 && e11 <= 65533 || e11 >= 65536 && e11 <= 983039); ) this.bump();
      return this.message.slice(t10, this.offset());
    }, e10.prototype.parseLiteral = function(e11, t10) {
      for (var n10 = this.clonePosition(), i10 = ""; ; ) {
        var s10 = this.tryParseQuote(t10);
        if (s10) {
          i10 += s10;
          continue;
        }
        var r10 = this.tryParseUnquoted(e11, t10);
        if (r10) {
          i10 += r10;
          continue;
        }
        var a10 = this.tryParseLeftAngleBracket();
        if (a10) {
          i10 += a10;
          continue;
        }
        break;
      }
      var o10 = nb(n10, this.clonePosition());
      return { val: { type: sd.literal, value: i10, location: o10 }, err: null };
    }, e10.prototype.tryParseLeftAngleBracket = function() {
      var e11;
      return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (nj(e11 = this.peek() || 0) || 47 === e11) ? null : (this.bump(), "<");
    }, e10.prototype.tryParseQuote = function(e11) {
      if (this.isEOF() || 39 !== this.char()) return null;
      switch (this.peek()) {
        case 39:
          return this.bump(), this.bump(), "'";
        case 123:
        case 60:
        case 62:
        case 125:
          break;
        case 35:
          if ("plural" === e11 || "selectordinal" === e11) break;
          return null;
        default:
          return null;
      }
      this.bump();
      var t10 = [this.char()];
      for (this.bump(); !this.isEOF(); ) {
        var n10 = this.char();
        if (39 === n10) if (39 === this.peek()) t10.push(39), this.bump();
        else {
          this.bump();
          break;
        }
        else t10.push(n10);
        this.bump();
      }
      return nB.apply(void 0, t10);
    }, e10.prototype.tryParseUnquoted = function(e11, t10) {
      if (this.isEOF()) return null;
      var n10 = this.char();
      return 60 === n10 || 123 === n10 || 35 === n10 && ("plural" === t10 || "selectordinal" === t10) || 125 === n10 && e11 > 0 ? null : (this.bump(), nB(n10));
    }, e10.prototype.parseArgument = function(e11, t10) {
      var n10 = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(sl.EXPECT_ARGUMENT_CLOSING_BRACE, nb(n10, this.clonePosition()));
      if (125 === this.char()) return this.bump(), this.error(sl.EMPTY_ARGUMENT, nb(n10, this.clonePosition()));
      var i10 = this.parseIdentifierIfPossible().value;
      if (!i10) return this.error(sl.MALFORMED_ARGUMENT, nb(n10, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF()) return this.error(sl.EXPECT_ARGUMENT_CLOSING_BRACE, nb(n10, this.clonePosition()));
      switch (this.char()) {
        case 125:
          return this.bump(), { val: { type: sd.argument, value: i10, location: nb(n10, this.clonePosition()) }, err: null };
        case 44:
          if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(sl.EXPECT_ARGUMENT_CLOSING_BRACE, nb(n10, this.clonePosition()));
          return this.parseArgumentOptions(e11, t10, i10, n10);
        default:
          return this.error(sl.MALFORMED_ARGUMENT, nb(n10, this.clonePosition()));
      }
    }, e10.prototype.parseIdentifierIfPossible = function() {
      var e11 = this.clonePosition(), t10 = this.offset(), n10 = su(this.message, t10), i10 = t10 + n10.length;
      return this.bumpTo(i10), { value: n10, location: nb(e11, this.clonePosition()) };
    }, e10.prototype.parseArgumentOptions = function(e11, t10, n10, i10) {
      var s10, r10 = this.clonePosition(), a10 = this.parseIdentifierIfPossible().value, o10 = this.clonePosition();
      switch (a10) {
        case "":
          return this.error(sl.EXPECT_ARGUMENT_TYPE, nb(r10, o10));
        case "number":
        case "date":
        case "time":
          this.bumpSpace();
          var l10 = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var d2 = this.clonePosition(), c2 = this.parseSimpleArgStyleIfPossible();
            if (c2.err) return c2;
            var h2 = nA(c2.val);
            if (0 === h2.length) return this.error(sl.EXPECT_ARGUMENT_STYLE, nb(this.clonePosition(), this.clonePosition()));
            l10 = { style: h2, styleLocation: nb(d2, this.clonePosition()) };
          }
          var u2 = this.tryParseArgumentClose(i10);
          if (u2.err) return u2;
          var p2 = nb(i10, this.clonePosition());
          if (l10 && nC(null == l10 ? void 0 : l10.style, "::", 0)) {
            var g2 = n_(l10.style.slice(2));
            if ("number" === a10) {
              var c2 = this.parseNumberSkeletonFromString(g2, l10.styleLocation);
              if (c2.err) return c2;
              return { val: { type: sd.number, value: n10, location: p2, style: c2.val }, err: null };
            }
            if (0 === g2.length) return this.error(sl.EXPECT_DATE_TIME_SKELETON, p2);
            var m2, f2 = g2;
            this.locale && (f2 = (function(e12, t11) {
              for (var n11 = "", i11 = 0; i11 < e12.length; i11++) {
                var s11 = e12.charAt(i11);
                if ("j" === s11) {
                  for (var r11 = 0; i11 + 1 < e12.length && e12.charAt(i11 + 1) === s11; ) r11++, i11++;
                  var a11 = 1 + (1 & r11), o11 = r11 < 2 ? 1 : 3 + (r11 >> 1), l11 = (function(e13) {
                    var t12, n12 = e13.hourCycle;
                    if (void 0 === n12 && e13.hourCycles && e13.hourCycles.length && (n12 = e13.hourCycles[0]), n12) switch (n12) {
                      case "h24":
                        return "k";
                      case "h23":
                        return "H";
                      case "h12":
                        return "h";
                      case "h11":
                        return "K";
                      default:
                        throw Error("Invalid hourCycle");
                    }
                    var i12 = e13.language;
                    return "root" !== i12 && (t12 = e13.maximize().region), (nm[t12 || ""] || nm[i12 || ""] || nm["".concat(i12, "-001")] || nm["001"])[0];
                  })(t11);
                  for (("H" == l11 || "k" == l11) && (o11 = 0); o11-- > 0; ) n11 += "a";
                  for (; a11-- > 0; ) n11 = l11 + n11;
                } else "J" === s11 ? n11 += "H" : n11 += s11;
              }
              return n11;
            })(g2, this.locale));
            var h2 = { type: sc.dateTime, pattern: f2, location: l10.styleLocation, parsedOptions: this.shouldParseSkeletons ? (m2 = {}, f2.replace(ng, function(e12) {
              var t11 = e12.length;
              switch (e12[0]) {
                case "G":
                  m2.era = 4 === t11 ? "long" : 5 === t11 ? "narrow" : "short";
                  break;
                case "y":
                  m2.year = 2 === t11 ? "2-digit" : "numeric";
                  break;
                case "Y":
                case "u":
                case "U":
                case "r":
                  throw RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
                case "q":
                case "Q":
                  throw RangeError("`q/Q` (quarter) patterns are not supported");
                case "M":
                case "L":
                  m2.month = ["numeric", "2-digit", "short", "long", "narrow"][t11 - 1];
                  break;
                case "w":
                case "W":
                  throw RangeError("`w/W` (week) patterns are not supported");
                case "d":
                  m2.day = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "D":
                case "F":
                case "g":
                  throw RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
                case "E":
                  m2.weekday = 4 === t11 ? "short" : 5 === t11 ? "narrow" : "short";
                  break;
                case "e":
                  if (t11 < 4) throw RangeError("`e..eee` (weekday) patterns are not supported");
                  m2.weekday = ["short", "long", "narrow", "short"][t11 - 4];
                  break;
                case "c":
                  if (t11 < 4) throw RangeError("`c..ccc` (weekday) patterns are not supported");
                  m2.weekday = ["short", "long", "narrow", "short"][t11 - 4];
                  break;
                case "a":
                  m2.hour12 = true;
                  break;
                case "b":
                case "B":
                  throw RangeError("`b/B` (period) patterns are not supported, use `a` instead");
                case "h":
                  m2.hourCycle = "h12", m2.hour = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "H":
                  m2.hourCycle = "h23", m2.hour = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "K":
                  m2.hourCycle = "h11", m2.hour = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "k":
                  m2.hourCycle = "h24", m2.hour = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "j":
                case "J":
                case "C":
                  throw RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
                case "m":
                  m2.minute = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "s":
                  m2.second = ["numeric", "2-digit"][t11 - 1];
                  break;
                case "S":
                case "A":
                  throw RangeError("`S/A` (second) patterns are not supported, use `s` instead");
                case "z":
                  m2.timeZoneName = t11 < 4 ? "short" : "long";
                  break;
                case "Z":
                case "O":
                case "v":
                case "V":
                case "X":
                case "x":
                  throw RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
              }
              return "";
            }), m2) : {} };
            return { val: { type: "date" === a10 ? sd.date : sd.time, value: n10, location: p2, style: h2 }, err: null };
          }
          return { val: { type: "number" === a10 ? sd.number : "date" === a10 ? sd.date : sd.time, value: n10, location: p2, style: null != (s10 = null == l10 ? void 0 : l10.style) ? s10 : null }, err: null };
        case "plural":
        case "selectordinal":
        case "select":
          var v2 = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(",")) return this.error(sl.EXPECT_SELECT_ARGUMENT_OPTIONS, nb(v2, t3({}, v2)));
          this.bumpSpace();
          var b2 = this.parseIdentifierIfPossible(), y2 = 0;
          if ("select" !== a10 && "offset" === b2.value) {
            if (!this.bumpIf(":")) return this.error(sl.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, nb(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var c2 = this.tryParseDecimalInteger(sl.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, sl.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (c2.err) return c2;
            this.bumpSpace(), b2 = this.parseIdentifierIfPossible(), y2 = c2.val;
          }
          var S2 = this.tryParsePluralOrSelectOptions(e11, a10, t10, b2);
          if (S2.err) return S2;
          var u2 = this.tryParseArgumentClose(i10);
          if (u2.err) return u2;
          var I2 = nb(i10, this.clonePosition());
          if ("select" === a10) return { val: { type: sd.select, value: n10, options: nM(S2.val), location: I2 }, err: null };
          return { val: { type: sd.plural, value: n10, options: nM(S2.val), offset: y2, pluralType: "plural" === a10 ? "cardinal" : "ordinal", location: I2 }, err: null };
        default:
          return this.error(sl.INVALID_ARGUMENT_TYPE, nb(r10, o10));
      }
    }, e10.prototype.tryParseArgumentClose = function(e11) {
      return this.isEOF() || 125 !== this.char() ? this.error(sl.EXPECT_ARGUMENT_CLOSING_BRACE, nb(e11, this.clonePosition())) : (this.bump(), { val: true, err: null });
    }, e10.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var e11 = 0, t10 = this.clonePosition(); !this.isEOF(); ) switch (this.char()) {
        case 39:
          this.bump();
          var n10 = this.clonePosition();
          if (!this.bumpUntil("'")) return this.error(sl.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, nb(n10, this.clonePosition()));
          this.bump();
          break;
        case 123:
          e11 += 1, this.bump();
          break;
        case 125:
          if (!(e11 > 0)) return { val: this.message.slice(t10.offset, this.offset()), err: null };
          e11 -= 1;
          break;
        default:
          this.bump();
      }
      return { val: this.message.slice(t10.offset, this.offset()), err: null };
    }, e10.prototype.parseNumberSkeletonFromString = function(e11, t10) {
      var n10 = [];
      try {
        n10 = (function(e12) {
          if (0 === e12.length) throw Error("Number skeleton cannot be empty");
          for (var t11 = e12.split(na).filter(function(e13) {
            return e13.length > 0;
          }), n11 = [], i10 = 0; i10 < t11.length; i10++) {
            var s10 = t11[i10].split("/");
            if (0 === s10.length) throw Error("Invalid number skeleton");
            for (var r10 = s10[0], a10 = s10.slice(1), o10 = 0; o10 < a10.length; o10++) if (0 === a10[o10].length) throw Error("Invalid number skeleton");
            n11.push({ stem: r10, options: a10 });
          }
          return n11;
        })(e11);
      } catch (e12) {
        return this.error(sl.INVALID_NUMBER_SKELETON, t10);
      }
      return { val: { type: sc.number, tokens: n10, location: t10, parsedOptions: this.shouldParseSkeletons ? (function(e12) {
        for (var t11 = {}, n11 = 0; n11 < e12.length; n11++) {
          var i10 = e12[n11];
          switch (i10.stem) {
            case "percent":
            case "%":
              t11.style = "percent";
              continue;
            case "%x100":
              t11.style = "percent", t11.scale = 100;
              continue;
            case "currency":
              t11.style = "currency", t11.currency = i10.options[0];
              continue;
            case "group-off":
            case ",_":
              t11.useGrouping = false;
              continue;
            case "precision-integer":
            case ".":
              t11.maximumFractionDigits = 0;
              continue;
            case "measure-unit":
            case "unit":
              t11.style = "unit", t11.unit = i10.options[0].replace(/^(.*?)-/, "");
              continue;
            case "compact-short":
            case "K":
              t11.notation = "compact", t11.compactDisplay = "short";
              continue;
            case "compact-long":
            case "KK":
              t11.notation = "compact", t11.compactDisplay = "long";
              continue;
            case "scientific":
              t11 = nr(nr(nr({}, t11), { notation: "scientific" }), i10.options.reduce(function(e13, t12) {
                return nr(nr({}, e13), np(t12));
              }, {}));
              continue;
            case "engineering":
              t11 = nr(nr(nr({}, t11), { notation: "engineering" }), i10.options.reduce(function(e13, t12) {
                return nr(nr({}, e13), np(t12));
              }, {}));
              continue;
            case "notation-simple":
              t11.notation = "standard";
              continue;
            case "unit-width-narrow":
              t11.currencyDisplay = "narrowSymbol", t11.unitDisplay = "narrow";
              continue;
            case "unit-width-short":
              t11.currencyDisplay = "code", t11.unitDisplay = "short";
              continue;
            case "unit-width-full-name":
              t11.currencyDisplay = "name", t11.unitDisplay = "long";
              continue;
            case "unit-width-iso-code":
              t11.currencyDisplay = "symbol";
              continue;
            case "scale":
              t11.scale = parseFloat(i10.options[0]);
              continue;
            case "integer-width":
              if (i10.options.length > 1) throw RangeError("integer-width stems only accept a single optional option");
              i10.options[0].replace(nd, function(e13, n12, i11, s11, r11, a11) {
                if (n12) t11.minimumIntegerDigits = i11.length;
                else if (s11 && r11) throw Error("We currently do not support maximum integer digits");
                else if (a11) throw Error("We currently do not support exact integer digits");
                return "";
              });
              continue;
          }
          if (nc.test(i10.stem)) {
            t11.minimumIntegerDigits = i10.stem.length;
            continue;
          }
          if (no.test(i10.stem)) {
            if (i10.options.length > 1) throw RangeError("Fraction-precision stems only accept a single optional option");
            i10.stem.replace(no, function(e13, n12, i11, s11, r11, a11) {
              return "*" === i11 ? t11.minimumFractionDigits = n12.length : s11 && "#" === s11[0] ? t11.maximumFractionDigits = s11.length : r11 && a11 ? (t11.minimumFractionDigits = r11.length, t11.maximumFractionDigits = r11.length + a11.length) : (t11.minimumFractionDigits = n12.length, t11.maximumFractionDigits = n12.length), "";
            });
            var s10 = i10.options[0];
            "w" === s10 ? t11 = nr(nr({}, t11), { trailingZeroDisplay: "stripIfInteger" }) : s10 && (t11 = nr(nr({}, t11), nh(s10)));
            continue;
          }
          if (nl.test(i10.stem)) {
            t11 = nr(nr({}, t11), nh(i10.stem));
            continue;
          }
          var r10 = nu(i10.stem);
          r10 && (t11 = nr(nr({}, t11), r10));
          var a10 = (function(e13) {
            var t12;
            if ("E" === e13[0] && "E" === e13[1] ? (t12 = { notation: "engineering" }, e13 = e13.slice(2)) : "E" === e13[0] && (t12 = { notation: "scientific" }, e13 = e13.slice(1)), t12) {
              var n12 = e13.slice(0, 2);
              if ("+!" === n12 ? (t12.signDisplay = "always", e13 = e13.slice(2)) : "+?" === n12 && (t12.signDisplay = "exceptZero", e13 = e13.slice(2)), !nc.test(e13)) throw Error("Malformed concise eng/scientific notation");
              t12.minimumIntegerDigits = e13.length;
            }
            return t12;
          })(i10.stem);
          a10 && (t11 = nr(nr({}, t11), a10));
        }
        return t11;
      })(n10) : {} }, err: null };
    }, e10.prototype.tryParsePluralOrSelectOptions = function(e11, t10, n10, i10) {
      for (var s10, r10 = false, a10 = [], o10 = /* @__PURE__ */ new Set(), l10 = i10.value, d2 = i10.location; ; ) {
        if (0 === l10.length) {
          var c2 = this.clonePosition();
          if ("select" !== t10 && this.bumpIf("=")) {
            var h2 = this.tryParseDecimalInteger(sl.EXPECT_PLURAL_ARGUMENT_SELECTOR, sl.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (h2.err) return h2;
            d2 = nb(c2, this.clonePosition()), l10 = this.message.slice(c2.offset, this.offset());
          } else break;
        }
        if (o10.has(l10)) return this.error("select" === t10 ? sl.DUPLICATE_SELECT_ARGUMENT_SELECTOR : sl.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, d2);
        "other" === l10 && (r10 = true), this.bumpSpace();
        var u2 = this.clonePosition();
        if (!this.bumpIf("{")) return this.error("select" === t10 ? sl.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : sl.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, nb(this.clonePosition(), this.clonePosition()));
        var p2 = this.parseMessage(e11 + 1, t10, n10);
        if (p2.err) return p2;
        var g2 = this.tryParseArgumentClose(u2);
        if (g2.err) return g2;
        a10.push([l10, { value: p2.val, location: nb(u2, this.clonePosition()) }]), o10.add(l10), this.bumpSpace(), l10 = (s10 = this.parseIdentifierIfPossible()).value, d2 = s10.location;
      }
      return 0 === a10.length ? this.error("select" === t10 ? sl.EXPECT_SELECT_ARGUMENT_SELECTOR : sl.EXPECT_PLURAL_ARGUMENT_SELECTOR, nb(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !r10 ? this.error(sl.MISSING_OTHER_CLAUSE, nb(this.clonePosition(), this.clonePosition())) : { val: a10, err: null };
    }, e10.prototype.tryParseDecimalInteger = function(e11, t10) {
      var n10 = 1, i10 = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (n10 = -1);
      for (var s10 = false, r10 = 0; !this.isEOF(); ) {
        var a10 = this.char();
        if (a10 >= 48 && a10 <= 57) s10 = true, r10 = 10 * r10 + (a10 - 48), this.bump();
        else break;
      }
      var o10 = nb(i10, this.clonePosition());
      return s10 ? nx(r10 *= n10) ? { val: r10, err: null } : this.error(t10, o10) : this.error(e11, o10);
    }, e10.prototype.offset = function() {
      return this.position.offset;
    }, e10.prototype.isEOF = function() {
      return this.offset() === this.message.length;
    }, e10.prototype.clonePosition = function() {
      return { offset: this.position.offset, line: this.position.line, column: this.position.column };
    }, e10.prototype.char = function() {
      var e11 = this.position.offset;
      if (e11 >= this.message.length) throw Error("out of bound");
      var t10 = nT(this.message, e11);
      if (void 0 === t10) throw Error("Offset ".concat(e11, " is at invalid UTF-16 code unit boundary"));
      return t10;
    }, e10.prototype.error = function(e11, t10) {
      return { val: null, err: { kind: e11, message: this.message, location: t10 } };
    }, e10.prototype.bump = function() {
      if (!this.isEOF()) {
        var e11 = this.char();
        10 === e11 ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += e11 < 65536 ? 1 : 2);
      }
    }, e10.prototype.bumpIf = function(e11) {
      if (nC(this.message, e11, this.offset())) {
        for (var t10 = 0; t10 < e11.length; t10++) this.bump();
        return true;
      }
      return false;
    }, e10.prototype.bumpUntil = function(e11) {
      var t10 = this.offset(), n10 = this.message.indexOf(e11, t10);
      return n10 >= 0 ? (this.bumpTo(n10), true) : (this.bumpTo(this.message.length), false);
    }, e10.prototype.bumpTo = function(e11) {
      if (this.offset() > e11) throw Error("targetOffset ".concat(e11, " must be greater than or equal to the current offset ").concat(this.offset()));
      for (e11 = Math.min(e11, this.message.length); ; ) {
        var t10 = this.offset();
        if (t10 === e11) break;
        if (t10 > e11) throw Error("targetOffset ".concat(e11, " is at invalid UTF-16 code unit boundary"));
        if (this.bump(), this.isEOF()) break;
      }
    }, e10.prototype.bumpSpace = function() {
      for (; !this.isEOF() && nL(this.char()); ) this.bump();
    }, e10.prototype.peek = function() {
      if (this.isEOF()) return null;
      var e11 = this.char(), t10 = this.offset(), n10 = this.message.charCodeAt(t10 + (e11 >= 65536 ? 2 : 1));
      return null != n10 ? n10 : null;
    }, e10;
  })();
  function nj(e10) {
    return e10 >= 97 && e10 <= 122 || e10 >= 65 && e10 <= 90;
  }
  function nL(e10) {
    return e10 >= 9 && e10 <= 13 || 32 === e10 || 133 === e10 || e10 >= 8206 && e10 <= 8207 || 8232 === e10 || 8233 === e10;
  }
  function nz(e10, t10) {
    void 0 === t10 && (t10 = {});
    var n10 = new nR(e10, t10 = t3({ shouldParseSkeletons: true, requiresOtherClause: true }, t10)).parse();
    if (n10.err) {
      var i10 = SyntaxError(sl[n10.err.kind]);
      throw i10.location = n10.err.location, i10.originalMessage = n10.err.message, i10;
    }
    return (null == t10 ? void 0 : t10.captureLocation) || (function e11(t11) {
      t11.forEach(function(t12) {
        if (delete t12.location, t7(t12) || ne(t12)) for (var n11 in t12.options) delete t12.options[n11].location, e11(t12.options[n11].value);
        else t6(t12) && nn(t12.style) || (t4(t12) || t9(t12)) && ni(t12.style) ? delete t12.style.location : nt(t12) && e11(t12.children);
      });
    })(n10.val), n10.val;
  }
  function nH(e10, t10) {
    var n10 = t10 && t10.cache ? t10.cache : nX, i10 = t10 && t10.serializer ? t10.serializer : nU;
    return (t10 && t10.strategy ? t10.strategy : function(e11, t11) {
      var n11, i11, s10 = 1 === e11.length ? nF : nN;
      return n11 = t11.cache.create(), i11 = t11.serializer, s10.bind(this, e11, n11, i11);
    })(e10, { cache: n10, serializer: i10 });
  }
  function nF(e10, t10, n10, i10) {
    var s10 = null == i10 || "number" == typeof i10 || "boolean" == typeof i10 ? i10 : n10(i10), r10 = t10.get(s10);
    return void 0 === r10 && (r10 = e10.call(this, i10), t10.set(s10, r10)), r10;
  }
  function nN(e10, t10, n10) {
    var i10 = Array.prototype.slice.call(arguments, 3), s10 = n10(i10), r10 = t10.get(s10);
    return void 0 === r10 && (r10 = e10.apply(this, i10), t10.set(s10, r10)), r10;
  }
  var nU = function() {
    return JSON.stringify(arguments);
  };
  function nK() {
    this.cache = /* @__PURE__ */ Object.create(null);
  }
  nK.prototype.get = function(e10) {
    return this.cache[e10];
  }, nK.prototype.set = function(e10, t10) {
    this.cache[e10] = t10;
  };
  var nX = { create: function() {
    return new nK();
  } }, n$ = { variadic: function(e10, t10) {
    var n10, i10;
    return n10 = t10.cache.create(), i10 = t10.serializer, nN.bind(this, e10, n10, i10);
  }, monadic: function(e10, t10) {
    var n10, i10;
    return n10 = t10.cache.create(), i10 = t10.serializer, nF.bind(this, e10, n10, i10);
  } };
  (sr = sp || (sp = {})).MISSING_VALUE = "MISSING_VALUE", sr.INVALID_VALUE = "INVALID_VALUE", sr.MISSING_INTL_API = "MISSING_INTL_API";
  var nG = (function(e10) {
    function t10(t11, n10, i10) {
      var s10 = e10.call(this, t11) || this;
      return s10.code = n10, s10.originalMessage = i10, s10;
    }
    return t1(t10, e10), t10.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t10;
  })(Error), nY = (function(e10) {
    function t10(t11, n10, i10, s10) {
      return e10.call(this, 'Invalid values for "'.concat(t11, '": "').concat(n10, '". Options are "').concat(Object.keys(i10).join('", "'), '"'), sp.INVALID_VALUE, s10) || this;
    }
    return t1(t10, e10), t10;
  })(nG), nW = (function(e10) {
    function t10(t11, n10, i10) {
      return e10.call(this, 'Value for "'.concat(t11, '" must be of type ').concat(n10), sp.INVALID_VALUE, i10) || this;
    }
    return t1(t10, e10), t10;
  })(nG), nV = (function(e10) {
    function t10(t11, n10) {
      return e10.call(this, 'The intl string context variable "'.concat(t11, '" was not provided to the string "').concat(n10, '"'), sp.MISSING_VALUE, n10) || this;
    }
    return t1(t10, e10), t10;
  })(nG);
  function nZ(e10) {
    return "function" == typeof e10;
  }
  function nq(e10) {
    return { create: function() {
      return { get: function(t10) {
        return e10[t10];
      }, set: function(t10, n10) {
        e10[t10] = n10;
      } };
    } };
  }
  (sa = sg || (sg = {}))[sa.literal = 0] = "literal", sa[sa.object = 1] = "object";
  var nJ = (function() {
    function e10(t10, n10, i10, s10) {
      void 0 === n10 && (n10 = e10.defaultLocale);
      var r10, a10, o10 = this;
      if (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }, this.format = function(e11) {
        var t11 = o10.formatToParts(e11);
        if (1 === t11.length) return t11[0].value;
        var n11 = t11.reduce(function(e12, t12) {
          return e12.length && t12.type === sg.literal && "string" == typeof e12[e12.length - 1] ? e12[e12.length - 1] += t12.value : e12.push(t12.value), e12;
        }, []);
        return n11.length <= 1 ? n11[0] || "" : n11;
      }, this.formatToParts = function(e11) {
        return (function e12(t11, n11, i11, s11, r11, a11, o11) {
          if (1 === t11.length && t8(t11[0])) return [{ type: sg.literal, value: t11[0].value }];
          for (var l10 = [], d2 = 0; d2 < t11.length; d2++) {
            var c2 = t11[d2];
            if (t8(c2)) {
              l10.push({ type: sg.literal, value: c2.value });
              continue;
            }
            if (c2.type === sd.pound) {
              "number" == typeof a11 && l10.push({ type: sg.literal, value: i11.getNumberFormat(n11).format(a11) });
              continue;
            }
            var h2 = c2.value;
            if (!(r11 && h2 in r11)) throw new nV(h2, o11);
            var u2 = r11[h2];
            if (c2.type === sd.argument) {
              u2 && "string" != typeof u2 && "number" != typeof u2 || (u2 = "string" == typeof u2 || "number" == typeof u2 ? String(u2) : ""), l10.push({ type: "string" == typeof u2 ? sg.literal : sg.object, value: u2 });
              continue;
            }
            if (t4(c2)) {
              var p2 = "string" == typeof c2.style ? s11.date[c2.style] : ni(c2.style) ? c2.style.parsedOptions : void 0;
              l10.push({ type: sg.literal, value: i11.getDateTimeFormat(n11, p2).format(u2) });
              continue;
            }
            if (t9(c2)) {
              var p2 = "string" == typeof c2.style ? s11.time[c2.style] : ni(c2.style) ? c2.style.parsedOptions : s11.time.medium;
              l10.push({ type: sg.literal, value: i11.getDateTimeFormat(n11, p2).format(u2) });
              continue;
            }
            if (t6(c2)) {
              var p2 = "string" == typeof c2.style ? s11.number[c2.style] : nn(c2.style) ? c2.style.parsedOptions : void 0;
              p2 && p2.scale && (u2 *= p2.scale || 1), l10.push({ type: sg.literal, value: i11.getNumberFormat(n11, p2).format(u2) });
              continue;
            }
            if (nt(c2)) {
              var g2 = c2.children, m2 = c2.value, f2 = r11[m2];
              if (!nZ(f2)) throw new nW(m2, "function", o11);
              var v2 = f2(e12(g2, n11, i11, s11, r11, a11).map(function(e13) {
                return e13.value;
              }));
              Array.isArray(v2) || (v2 = [v2]), l10.push.apply(l10, v2.map(function(e13) {
                return { type: "string" == typeof e13 ? sg.literal : sg.object, value: e13 };
              }));
            }
            if (t7(c2)) {
              var b2 = c2.options[u2] || c2.options.other;
              if (!b2) throw new nY(c2.value, u2, Object.keys(c2.options), o11);
              l10.push.apply(l10, e12(b2.value, n11, i11, s11, r11));
              continue;
            }
            if (ne(c2)) {
              var b2 = c2.options["=".concat(u2)];
              if (!b2) {
                if (!Intl.PluralRules) throw new nG('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', sp.MISSING_INTL_API, o11);
                var y2 = i11.getPluralRules(n11, { type: c2.pluralType }).select(u2 - (c2.offset || 0));
                b2 = c2.options[y2] || c2.options.other;
              }
              if (!b2) throw new nY(c2.value, u2, Object.keys(c2.options), o11);
              l10.push.apply(l10, e12(b2.value, n11, i11, s11, r11, u2 - (c2.offset || 0)));
              continue;
            }
          }
          return l10.length < 2 ? l10 : l10.reduce(function(e13, t12) {
            var n12 = e13[e13.length - 1];
            return n12 && n12.type === sg.literal && t12.type === sg.literal ? n12.value += t12.value : e13.push(t12), e13;
          }, []);
        })(o10.ast, o10.locales, o10.formatters, o10.formats, e11, void 0, o10.message);
      }, this.resolvedOptions = function() {
        var e11;
        return { locale: (null == (e11 = o10.resolvedLocale) ? void 0 : e11.toString()) || Intl.NumberFormat.supportedLocalesOf(o10.locales)[0] };
      }, this.getAst = function() {
        return o10.ast;
      }, this.locales = n10, this.resolvedLocale = e10.resolveLocale(n10), "string" == typeof t10) {
        if (this.message = t10, !e10.__parse) throw TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        this.ast = e10.__parse(t10, { ignoreTag: null == s10 ? void 0 : s10.ignoreTag, locale: this.resolvedLocale });
      } else this.ast = t10;
      if (!Array.isArray(this.ast)) throw TypeError("A message must be provided as a String or AST.");
      this.formats = (r10 = e10.formats, i10 ? Object.keys(r10).reduce(function(e11, t11) {
        var n11, s11;
        return e11[t11] = (n11 = r10[t11], (s11 = i10[t11]) ? t2(t2(t2({}, n11 || {}), s11 || {}), Object.keys(n11).reduce(function(e12, t12) {
          return e12[t12] = t2(t2({}, n11[t12]), s11[t12] || {}), e12;
        }, {})) : n11), e11;
      }, t2({}, r10)) : r10), this.formatters = s10 && s10.formatters || (void 0 === (a10 = this.formatterCache) && (a10 = { number: {}, dateTime: {}, pluralRules: {} }), { getNumberFormat: nH(function() {
        for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
        return new ((e11 = Intl.NumberFormat).bind.apply(e11, t5([void 0], t11, false)))();
      }, { cache: nq(a10.number), strategy: n$.variadic }), getDateTimeFormat: nH(function() {
        for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
        return new ((e11 = Intl.DateTimeFormat).bind.apply(e11, t5([void 0], t11, false)))();
      }, { cache: nq(a10.dateTime), strategy: n$.variadic }), getPluralRules: nH(function() {
        for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
        return new ((e11 = Intl.PluralRules).bind.apply(e11, t5([void 0], t11, false)))();
      }, { cache: nq(a10.pluralRules), strategy: n$.variadic }) });
    }
    return Object.defineProperty(e10, "defaultLocale", { get: function() {
      return e10.memoizedDefaultLocale || (e10.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e10.memoizedDefaultLocale;
    }, enumerable: false, configurable: true }), e10.memoizedDefaultLocale = null, e10.resolveLocale = function(e11) {
      if (void 0 !== Intl.Locale) {
        var t10 = Intl.NumberFormat.supportedLocalesOf(e11);
        return new Intl.Locale(t10.length > 0 ? t10[0] : "string" == typeof e11 ? e11 : e11[0]);
      }
    }, e10.__parse = nz, e10.formats = { number: { integer: { maximumFractionDigits: 0 }, currency: { style: "currency" }, percent: { style: "percent" } }, date: { short: { month: "numeric", day: "numeric", year: "2-digit" }, medium: { month: "short", day: "numeric", year: "numeric" }, long: { month: "long", day: "numeric", year: "numeric" }, full: { weekday: "long", month: "long", day: "numeric", year: "numeric" } }, time: { short: { hour: "numeric", minute: "numeric" }, medium: { hour: "numeric", minute: "numeric", second: "numeric" }, long: { hour: "numeric", minute: "numeric", second: "numeric", timeZoneName: "short" }, full: { hour: "numeric", minute: "numeric", second: "numeric", timeZoneName: "short" } } }, e10;
  })();
  (so = sm || (sm = {})).FORMAT_ERROR = "FORMAT_ERROR", so.UNSUPPORTED_FORMATTER = "UNSUPPORTED_FORMATTER", so.INVALID_CONFIG = "INVALID_CONFIG", so.MISSING_DATA = "MISSING_DATA", so.MISSING_TRANSLATION = "MISSING_TRANSLATION";
  var nQ = (function(e10) {
    function t10(n10, i10, s10) {
      var r10 = this, a10 = s10 ? s10 instanceof Error ? s10 : Error(String(s10)) : void 0;
      return (r10 = e10.call(this, "[@formatjs/intl Error ".concat(n10, "] ").concat(i10, "\n").concat(a10 ? "\n".concat(a10.message, "\n").concat(a10.stack) : "")) || this).code = n10, "function" == typeof Error.captureStackTrace && Error.captureStackTrace(r10, t10), r10;
    }
    return tq(t10, e10), t10;
  })(Error), n0 = (function(e10) {
    function t10(t11, n10) {
      return e10.call(this, sm.UNSUPPORTED_FORMATTER, t11, n10) || this;
    }
    return tq(t10, e10), t10;
  })(nQ), n1 = (function(e10) {
    function t10(t11, n10) {
      return e10.call(this, sm.INVALID_CONFIG, t11, n10) || this;
    }
    return tq(t10, e10), t10;
  })(nQ), n2 = (function(e10) {
    function t10(t11, n10) {
      return e10.call(this, sm.MISSING_DATA, t11, n10) || this;
    }
    return tq(t10, e10), t10;
  })(nQ), n5 = (function(e10) {
    function t10(t11, n10, i10) {
      return e10.call(this, sm.FORMAT_ERROR, "".concat(t11, "\nLocale: ").concat(n10, "\n"), i10) || this;
    }
    return tq(t10, e10), t10;
  })(nQ), n3 = (function(e10) {
    function t10(t11, n10, i10, s10) {
      var r10 = e10.call(this, "".concat(t11, "\nMessageID: ").concat(null == i10 ? void 0 : i10.id, "\nDefault Message: ").concat(null == i10 ? void 0 : i10.defaultMessage, "\nDescription: ").concat(null == i10 ? void 0 : i10.description, "\n"), n10, s10) || this;
      return r10.descriptor = i10, r10;
    }
    return tq(t10, e10), t10;
  })(n5), n8 = (function(e10) {
    function t10(t11, n10) {
      var i10 = e10.call(this, sm.MISSING_TRANSLATION, 'Missing message: "'.concat(t11.id, '" for locale "').concat(n10, '", using ').concat(t11.defaultMessage ? "default message (".concat("string" == typeof t11.defaultMessage ? t11.defaultMessage : t11.defaultMessage.map(function(e11) {
        var t12;
        return null != (t12 = e11.value) ? t12 : JSON.stringify(e11);
      }).join(), ")") : "id", " as fallback.")) || this;
      return i10.descriptor = t11, i10;
    }
    return tq(t10, e10), t10;
  })(nQ);
  function n6(e10, t10, n10) {
    return void 0 === n10 && (n10 = {}), t10.reduce(function(t11, i10) {
      return i10 in e10 ? t11[i10] = e10[i10] : i10 in n10 && (t11[i10] = n10[i10]), t11;
    }, {});
  }
  var n4 = { formats: {}, messages: {}, timeZone: void 0, defaultLocale: "en", defaultFormats: {}, fallbackOnEmptyString: true, onError: function(e10) {
  }, onWarn: function(e10) {
  } };
  function n9() {
    return { dateTime: {}, number: {}, message: {}, relativeTime: {}, pluralRules: {}, list: {}, displayNames: {} };
  }
  function n7(e10) {
    return { create: function() {
      return { get: function(t10) {
        return e10[t10];
      }, set: function(t10, n10) {
        e10[t10] = n10;
      } };
    } };
  }
  function ie(e10, t10, n10, i10) {
    var s10, r10 = e10 && e10[t10];
    if (r10 && (s10 = r10[n10]), s10) return s10;
    i10(new n0("No ".concat(t10, " format named: ").concat(n10)));
  }
  function it(e10) {
    tV(e10, "[React Intl] Could not find required `intl` object. <IntlProvider> needs to exist in the component ancestry.");
  }
  var ii = tY(tY({}, n4), { textComponent: B.Fragment });
  function is(e10, t10) {
    if (e10 === t10) return true;
    if (!e10 || !t10) return false;
    var n10 = Object.keys(e10), i10 = Object.keys(t10), s10 = n10.length;
    if (i10.length !== s10) return false;
    for (var r10 = 0; r10 < s10; r10++) {
      var a10 = n10[r10];
      if (e10[a10] !== t10[a10] || !Object.prototype.hasOwnProperty.call(t10, a10)) return false;
    }
    return true;
  }
  var ir = B.createContext(null);
  ir.Consumer;
  var ia = ir.Provider;
  function io(e10, t10) {
    return Object.keys(e10).reduce(function(n10, i10) {
      return n10[i10] = tJ({ timeZone: t10 }, e10[i10]), n10;
    }, {});
  }
  function il(e10, t10) {
    return Object.keys(tJ(tJ({}, e10), t10)).reduce(function(n10, i10) {
      return n10[i10] = tJ(tJ({}, e10[i10] || {}), t10[i10] || {}), n10;
    }, {});
  }
  function id(e10, t10) {
    if (!t10) return e10;
    var n10 = nJ.formats;
    return tJ(tJ(tJ({}, n10), e10), { date: il(io(n10.date, t10), io(e10.date || {}, t10)), time: il(io(n10.time, t10), io(e10.time || {}, t10)) });
  }
  var ic = function(e10, t10, n10, i10, s10) {
    var r10 = e10.locale, a10 = e10.formats, o10 = e10.messages, l10 = e10.defaultLocale, d2 = e10.defaultFormats, c2 = e10.fallbackOnEmptyString, h2 = e10.onError, u2 = e10.timeZone, p2 = e10.defaultRichTextElements;
    void 0 === n10 && (n10 = { id: "" });
    var g2 = n10.id, m2 = n10.defaultMessage;
    tV(!!g2, "[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.io/docs/tooling/linter#enforce-id)\nto autofix this issue");
    var f2 = String(g2), v2 = o10 && Object.prototype.hasOwnProperty.call(o10, f2) && o10[f2];
    if (Array.isArray(v2) && 1 === v2.length && v2[0].type === sd.literal) return v2[0].value;
    if (!i10 && v2 && "string" == typeof v2 && !p2) return v2.replace(/'\{(.*?)\}'/gi, "{$1}");
    if (i10 = tJ(tJ({}, p2), i10 || {}), a10 = id(a10, u2), d2 = id(d2, u2), !v2) {
      if (false === c2 && "" === v2) return v2;
      if ((!m2 || r10 && r10.toLowerCase() !== l10.toLowerCase()) && h2(new n8(n10, r10)), m2) try {
        var b2 = t10.getMessageFormat(m2, l10, d2, s10);
        return b2.format(i10);
      } catch (e11) {
        return h2(new n3('Error formatting default message for: "'.concat(f2, '", rendering default message verbatim'), r10, n10, e11)), "string" == typeof m2 ? m2 : f2;
      }
      return f2;
    }
    try {
      var b2 = t10.getMessageFormat(v2, r10, a10, tJ({ formatters: t10 }, s10 || {}));
      return b2.format(i10);
    } catch (e11) {
      h2(new n3('Error formatting message: "'.concat(f2, '", using ').concat(m2 ? "default message" : "id", " as fallback."), r10, n10, e11));
    }
    if (m2) try {
      var b2 = t10.getMessageFormat(m2, l10, d2, s10);
      return b2.format(i10);
    } catch (e11) {
      h2(new n3('Error formatting the default message for: "'.concat(f2, '", rendering message verbatim'), r10, n10, e11));
    }
    return "string" == typeof v2 ? v2 : "string" == typeof m2 ? m2 : f2;
  }, ih = ["style", "currency", "currencyDisplay", "unit", "unitDisplay", "useGrouping", "minimumIntegerDigits", "minimumFractionDigits", "maximumFractionDigits", "minimumSignificantDigits", "maximumSignificantDigits", "compactDisplay", "currencyDisplay", "currencySign", "notation", "signDisplay", "unit", "unitDisplay", "numberingSystem"];
  function iu(e10, t10, n10) {
    var i10 = e10.locale, s10 = e10.formats, r10 = e10.onError;
    void 0 === n10 && (n10 = {});
    var a10 = n10.format;
    return t10(i10, n6(n10, ih, a10 && ie(s10, "number", a10, r10) || {}));
  }
  function ip(e10, t10, n10, i10) {
    void 0 === i10 && (i10 = {});
    try {
      return iu(e10, t10, i10).format(n10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting number.", t11));
    }
    return String(n10);
  }
  function ig(e10, t10, n10, i10) {
    void 0 === i10 && (i10 = {});
    try {
      return iu(e10, t10, i10).formatToParts(n10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting number.", t11));
    }
    return [];
  }
  var im = ["numeric", "style"];
  function iv(e10, t10, n10, i10, s10) {
    void 0 === s10 && (s10 = {}), i10 || (i10 = "second"), Intl.RelativeTimeFormat || e10.onError(new nG('Intl.RelativeTimeFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-relativetimeformat"\n', sp.MISSING_INTL_API));
    try {
      var r10, a10, o10, l10, d2;
      return (r10 = s10, a10 = e10.locale, o10 = e10.formats, l10 = e10.onError, void 0 === r10 && (r10 = {}), d2 = r10.format, t10(a10, n6(r10, im, !!d2 && ie(o10, "relative", d2, l10) || {}))).format(n10, i10);
    } catch (t11) {
      e10.onError(new n5("Error formatting relative time.", e10.locale, t11));
    }
    return String(n10);
  }
  var ib = ["formatMatcher", "timeZone", "hour12", "weekday", "era", "year", "month", "day", "hour", "minute", "second", "timeZoneName", "hourCycle", "dateStyle", "timeStyle", "calendar", "numberingSystem", "fractionalSecondDigits"];
  function iy(e10, t10, n10, i10) {
    var s10 = e10.locale, r10 = e10.formats, a10 = e10.onError, o10 = e10.timeZone;
    void 0 === i10 && (i10 = {});
    var l10 = i10.format, d2 = n6(i10, ib, tJ(tJ({}, o10 && { timeZone: o10 }), l10 && ie(r10, t10, l10, a10)));
    return "time" !== t10 || d2.hour || d2.minute || d2.second || d2.timeStyle || d2.dateStyle || (d2 = tJ(tJ({}, d2), { hour: "numeric", minute: "numeric" })), n10(s10, d2);
  }
  function iS(e10, t10) {
    for (var n10 = [], i10 = 2; i10 < arguments.length; i10++) n10[i10 - 2] = arguments[i10];
    var s10 = n10[0], r10 = n10[1], a10 = "string" == typeof s10 ? new Date(s10 || 0) : s10;
    try {
      return iy(e10, "date", t10, void 0 === r10 ? {} : r10).format(a10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting date.", t11));
    }
    return String(a10);
  }
  function iI(e10, t10) {
    for (var n10 = [], i10 = 2; i10 < arguments.length; i10++) n10[i10 - 2] = arguments[i10];
    var s10 = n10[0], r10 = n10[1], a10 = "string" == typeof s10 ? new Date(s10 || 0) : s10;
    try {
      return iy(e10, "time", t10, void 0 === r10 ? {} : r10).format(a10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting time.", t11));
    }
    return String(a10);
  }
  function iw(e10, t10) {
    for (var n10 = [], i10 = 2; i10 < arguments.length; i10++) n10[i10 - 2] = arguments[i10];
    var s10 = n10[0], r10 = n10[1], a10 = n10[2], o10 = e10.timeZone, l10 = e10.locale, d2 = e10.onError, c2 = n6(void 0 === a10 ? {} : a10, ib, o10 ? { timeZone: o10 } : {});
    try {
      return t10(l10, c2).formatRange(s10, r10);
    } catch (e11) {
      d2(new nQ(sm.FORMAT_ERROR, "Error formatting date time range.", e11));
    }
    return String(s10);
  }
  function ik(e10, t10) {
    for (var n10 = [], i10 = 2; i10 < arguments.length; i10++) n10[i10 - 2] = arguments[i10];
    var s10 = n10[0], r10 = n10[1], a10 = "string" == typeof s10 ? new Date(s10 || 0) : s10;
    try {
      return iy(e10, "date", t10, void 0 === r10 ? {} : r10).formatToParts(a10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting date.", t11));
    }
    return [];
  }
  function iE(e10, t10) {
    for (var n10 = [], i10 = 2; i10 < arguments.length; i10++) n10[i10 - 2] = arguments[i10];
    var s10 = n10[0], r10 = n10[1], a10 = "string" == typeof s10 ? new Date(s10 || 0) : s10;
    try {
      return iy(e10, "time", t10, void 0 === r10 ? {} : r10).formatToParts(a10);
    } catch (t11) {
      e10.onError(new nQ(sm.FORMAT_ERROR, "Error formatting time.", t11));
    }
    return [];
  }
  var ix = ["type"];
  function iP(e10, t10, n10, i10) {
    var s10 = e10.locale, r10 = e10.onError;
    void 0 === i10 && (i10 = {}), Intl.PluralRules || r10(new nG('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', sp.MISSING_INTL_API));
    var a10 = n6(i10, ix);
    try {
      return t10(s10, a10).select(n10);
    } catch (e11) {
      r10(new n5("Error formatting plural.", s10, e11));
    }
    return "other";
  }
  var iC = ["type", "style"], iB = Date.now();
  function iM(e10, t10, n10, i10) {
    void 0 === i10 && (i10 = {});
    var s10 = iT(e10, t10, n10, i10).reduce(function(e11, t11) {
      var n11 = t11.value;
      return "string" != typeof n11 ? e11.push(n11) : "string" == typeof e11[e11.length - 1] ? e11[e11.length - 1] += n11 : e11.push(n11), e11;
    }, []);
    return 1 === s10.length ? s10[0] : 0 === s10.length ? "" : s10;
  }
  function iT(e10, t10, n10, i10) {
    var s10 = e10.locale, r10 = e10.onError;
    void 0 === i10 && (i10 = {}), Intl.ListFormat || r10(new nG('Intl.ListFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-listformat"\n', sp.MISSING_INTL_API));
    var a10 = n6(i10, iC);
    try {
      var o10 = {}, l10 = n10.map(function(e11, t11) {
        if ("object" == typeof e11) {
          var n11 = "".concat(iB, "_").concat(t11, "_").concat(iB);
          return o10[n11] = e11, n11;
        }
        return String(e11);
      });
      return t10(s10, a10).formatToParts(l10).map(function(e11) {
        return "literal" === e11.type ? e11 : tJ(tJ({}, e11), { value: o10[e11.value] || e11.value });
      });
    } catch (e11) {
      r10(new nQ(sm.FORMAT_ERROR, "Error formatting list.", e11));
    }
    return n10;
  }
  var i_ = ["style", "type", "fallback"];
  function iA(e10, t10, n10, i10) {
    var s10 = e10.locale, r10 = e10.onError;
    Intl.DisplayNames || r10(new nG('Intl.DisplayNames is not available in this environment.\nTry polyfilling it using "@formatjs/intl-displaynames"\n', sp.MISSING_INTL_API));
    var a10 = n6(i10, i_);
    try {
      return t10(s10, a10).of(n10);
    } catch (e11) {
      r10(new nQ(sm.FORMAT_ERROR, "Error formatting display name.", e11));
    }
  }
  function iO(e10) {
    return { locale: e10.locale, timeZone: e10.timeZone, fallbackOnEmptyString: e10.fallbackOnEmptyString, formats: e10.formats, textComponent: e10.textComponent, messages: e10.messages, defaultLocale: e10.defaultLocale, defaultFormats: e10.defaultFormats, onError: e10.onError, onWarn: e10.onWarn, wrapRichTextChunksInFragment: e10.wrapRichTextChunksInFragment, defaultRichTextElements: e10.defaultRichTextElements };
  }
  function iD(e10) {
    return e10 ? Object.keys(e10).reduce(function(t10, n10) {
      var i10 = e10[n10];
      return t10[n10] = nZ(i10) ? function(e11) {
        return i10(B.Children.toArray(e11));
      } : i10, t10;
    }, {}) : e10;
  }
  var iR = function(e10, t10, n10, i10) {
    for (var s10 = [], r10 = 4; r10 < arguments.length; r10++) s10[r10 - 4] = arguments[r10];
    var a10 = iD(i10), o10 = ic.apply(void 0, (function(e11, t11, n11) {
      if (n11 || 2 == arguments.length) for (var i11, s11 = 0, r11 = t11.length; s11 < r11; s11++) !i11 && s11 in t11 || (i11 || (i11 = Array.prototype.slice.call(t11, 0, s11)), i11[s11] = t11[s11]);
      return e11.concat(i11 || Array.prototype.slice.call(t11));
    })([e10, t10, n10, a10], s10, false));
    return Array.isArray(o10) ? B.Children.toArray(o10) : o10;
  }, ij = function(e10, t10) {
    var n10, i10, s10, r10, a10, o10, l10, d2, c2, h2, u2, p2, g2, m2, f2 = e10.defaultRichTextElements, v2 = tW(e10, ["defaultRichTextElements"]), b2 = iD(f2), y2 = (n10 = tY(tY(tY({}, ii), v2), { defaultRichTextElements: b2 }), void 0 === (i10 = t10) && (i10 = n9()), s10 = Intl.RelativeTimeFormat, r10 = Intl.ListFormat, a10 = Intl.DisplayNames, o10 = nH(function() {
      for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
      return new ((e11 = Intl.DateTimeFormat).bind.apply(e11, tQ([void 0], t11, false)))();
    }, { cache: n7(i10.dateTime), strategy: n$.variadic }), l10 = nH(function() {
      for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
      return new ((e11 = Intl.NumberFormat).bind.apply(e11, tQ([void 0], t11, false)))();
    }, { cache: n7(i10.number), strategy: n$.variadic }), d2 = nH(function() {
      for (var e11, t11 = [], n11 = 0; n11 < arguments.length; n11++) t11[n11] = arguments[n11];
      return new ((e11 = Intl.PluralRules).bind.apply(e11, tQ([void 0], t11, false)))();
    }, { cache: n7(i10.pluralRules), strategy: n$.variadic }), c2 = { getDateTimeFormat: o10, getNumberFormat: l10, getMessageFormat: nH(function(e11, t11, n11, i11) {
      return new nJ(e11, t11, n11, tJ({ formatters: { getNumberFormat: l10, getDateTimeFormat: o10, getPluralRules: d2 } }, i11 || {}));
    }, { cache: n7(i10.message), strategy: n$.variadic }), getRelativeTimeFormat: nH(function() {
      for (var e11 = [], t11 = 0; t11 < arguments.length; t11++) e11[t11] = arguments[t11];
      return new (s10.bind.apply(s10, tQ([void 0], e11, false)))();
    }, { cache: n7(i10.relativeTime), strategy: n$.variadic }), getPluralRules: d2, getListFormat: nH(function() {
      for (var e11 = [], t11 = 0; t11 < arguments.length; t11++) e11[t11] = arguments[t11];
      return new (r10.bind.apply(r10, tQ([void 0], e11, false)))();
    }, { cache: n7(i10.list), strategy: n$.variadic }), getDisplayNames: nH(function() {
      for (var e11 = [], t11 = 0; t11 < arguments.length; t11++) e11[t11] = arguments[t11];
      return new (a10.bind.apply(a10, tQ([void 0], e11, false)))();
    }, { cache: n7(i10.displayNames), strategy: n$.variadic }) }, u2 = (h2 = tJ(tJ({}, n4), n10)).locale, p2 = h2.defaultLocale, g2 = h2.onError, u2 ? !Intl.NumberFormat.supportedLocalesOf(u2).length && g2 ? g2(new n2('Missing locale data for locale: "'.concat(u2, '" in Intl.NumberFormat. Using default locale: "').concat(p2, '" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))) : !Intl.DateTimeFormat.supportedLocalesOf(u2).length && g2 && g2(new n2('Missing locale data for locale: "'.concat(u2, '" in Intl.DateTimeFormat. Using default locale: "').concat(p2, '" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))) : (g2 && g2(new n1('"locale" was not configured, using "'.concat(p2, '" as fallback. See https://formatjs.io/docs/react-intl/api#intlshape for more details'))), h2.locale = h2.defaultLocale || "en"), h2.onWarn && h2.defaultRichTextElements && "string" == typeof (m2 = h2.messages || {})[Object.keys(m2)[0]] && h2.onWarn('[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. \nPlease consider using "@formatjs/cli" to pre-compile your messages for performance.\nFor more details see https://formatjs.io/docs/getting-started/message-distribution'), tJ(tJ({}, h2), { formatters: c2, formatNumber: ip.bind(null, h2, c2.getNumberFormat), formatNumberToParts: ig.bind(null, h2, c2.getNumberFormat), formatRelativeTime: iv.bind(null, h2, c2.getRelativeTimeFormat), formatDate: iS.bind(null, h2, c2.getDateTimeFormat), formatDateToParts: ik.bind(null, h2, c2.getDateTimeFormat), formatTime: iI.bind(null, h2, c2.getDateTimeFormat), formatDateTimeRange: iw.bind(null, h2, c2.getDateTimeFormat), formatTimeToParts: iE.bind(null, h2, c2.getDateTimeFormat), formatPlural: iP.bind(null, h2, c2.getPluralRules), formatMessage: ic.bind(null, h2, c2), $t: ic.bind(null, h2, c2), formatList: iM.bind(null, h2, c2.getListFormat), formatListToParts: iT.bind(null, h2, c2.getListFormat), formatDisplayName: iA.bind(null, h2, c2.getDisplayNames) })), S2 = { locale: y2.locale, timeZone: y2.timeZone, fallbackOnEmptyString: y2.fallbackOnEmptyString, formats: y2.formats, defaultLocale: y2.defaultLocale, defaultFormats: y2.defaultFormats, messages: y2.messages, onError: y2.onError, defaultRichTextElements: b2 };
    return tY(tY({}, y2), { formatMessage: iR.bind(null, S2, y2.formatters), $t: iR.bind(null, S2, y2.formatters) });
  }, iL = (function(e10) {
    if ("function" != typeof e10 && null !== e10) throw TypeError("Class extends value " + String(e10) + " is not a constructor or null");
    function t10() {
      this.constructor = n10;
    }
    function n10() {
      var t11 = null !== e10 && e10.apply(this, arguments) || this;
      return t11.cache = n9(), t11.state = { cache: t11.cache, intl: ij(iO(t11.props), t11.cache), prevConfig: iO(t11.props) }, t11;
    }
    return tG(n10, e10), n10.prototype = null === e10 ? Object.create(e10) : (t10.prototype = e10.prototype, new t10()), n10.getDerivedStateFromProps = function(e11, t11) {
      var n11 = t11.prevConfig, i10 = t11.cache, s10 = iO(e11);
      return is(n11, s10) ? null : { intl: ij(s10, i10), prevConfig: s10 };
    }, n10.prototype.render = function() {
      return it(this.state.intl), B.createElement(ia, { value: this.state.intl }, this.props.children);
    }, n10.displayName = "IntlProvider", n10.defaultProps = ii, n10;
  })(B.PureComponent);
  function iz(e10) {
    var t10, n10 = (it(t10 = B.useContext(ir)), t10), i10 = n10.formatMessage, s10 = n10.textComponent, r10 = void 0 === s10 ? B.Fragment : s10, a10 = e10.id, o10 = e10.description, l10 = e10.defaultMessage, d2 = e10.values, c2 = e10.children, h2 = e10.tagName, u2 = void 0 === h2 ? r10 : h2, p2 = i10({ id: a10, description: o10, defaultMessage: l10 }, d2, { ignoreTag: e10.ignoreTag });
    return "function" == typeof c2 ? c2(Array.isArray(p2) ? p2 : [p2]) : u2 ? B.createElement(u2, null, B.Children.toArray(p2)) : B.createElement(B.Fragment, null, p2);
  }
  iz.displayName = "FormattedMessage";
  var iH = B.memo(iz, function(e10, t10) {
    var n10 = e10.values, i10 = tW(e10, ["values"]), s10 = t10.values, r10 = tW(t10, ["values"]);
    return is(s10, n10) && is(i10, r10);
  });
  iH.displayName = "MemoizedFormattedMessage";
  var iF = "u" > typeof navigator && navigator.userAgent.toLowerCase().indexOf("firefox") > 0;
  function iN(e10, t10, n10, i10) {
    e10.addEventListener ? e10.addEventListener(t10, n10, i10) : e10.attachEvent && e10.attachEvent("on".concat(t10), function() {
      n10(window.event);
    });
  }
  function iU(e10, t10) {
    for (var n10 = t10.slice(0, t10.length - 1), i10 = 0; i10 < n10.length; i10++) n10[i10] = e10[n10[i10].toLowerCase()];
    return n10;
  }
  function iK(e10) {
    "string" != typeof e10 && (e10 = "");
    for (var t10 = (e10 = e10.replace(/\s/g, "")).split(","), n10 = t10.lastIndexOf(""); n10 >= 0; ) t10[n10 - 1] += ",", t10.splice(n10, 1), n10 = t10.lastIndexOf("");
    return t10;
  }
  for (var iX = { backspace: 8, tab: 9, clear: 12, enter: 13, return: 13, esc: 27, escape: 27, space: 32, left: 37, up: 38, right: 39, down: 40, del: 46, delete: 46, ins: 45, insert: 45, home: 36, end: 35, pageup: 33, pagedown: 34, capslock: 20, num_0: 96, num_1: 97, num_2: 98, num_3: 99, num_4: 100, num_5: 101, num_6: 102, num_7: 103, num_8: 104, num_9: 105, num_multiply: 106, num_add: 107, num_enter: 108, num_subtract: 109, num_decimal: 110, num_divide: 111, "\u21EA": 20, ",": 188, ".": 190, "/": 191, "`": 192, "-": iF ? 173 : 189, "=": iF ? 61 : 187, ";": iF ? 59 : 186, "'": 222, "[": 219, "]": 221, "\\": 220 }, i$ = { "\u21E7": 16, shift: 16, "\u2325": 18, alt: 18, option: 18, "\u2303": 17, ctrl: 17, control: 17, "\u2318": 91, cmd: 91, command: 91 }, iG = { 16: "shiftKey", 18: "altKey", 17: "ctrlKey", 91: "metaKey", shiftKey: 16, ctrlKey: 17, altKey: 18, metaKey: 91 }, iY = { 16: false, 18: false, 17: false, 91: false }, iW = {}, iV = 1; iV < 20; iV++) iX["f".concat(iV)] = 111 + iV;
  var iZ = [], iq = false, iJ = "all", iQ = [], i0 = function(e10) {
    return iX[e10.toLowerCase()] || i$[e10.toLowerCase()] || e10.toUpperCase().charCodeAt(0);
  };
  function i1(e10) {
    iJ = e10 || "all";
  }
  function i2() {
    return iJ || "all";
  }
  var i5 = function(e10) {
    var t10 = e10.key, n10 = e10.scope, i10 = e10.method, s10 = e10.splitKey, r10 = void 0 === s10 ? "+" : s10;
    iK(t10).forEach(function(e11) {
      var t11 = e11.split(r10), s11 = t11.length, a10 = t11[s11 - 1], o10 = "*" === a10 ? "*" : i0(a10);
      if (iW[o10]) {
        n10 || (n10 = i2());
        var l10 = s11 > 1 ? iU(i$, t11) : [];
        iW[o10] = iW[o10].filter(function(e12) {
          return !((!i10 || e12.method === i10) && e12.scope === n10 && (function(e13, t12) {
            for (var n11 = e13.length >= t12.length ? e13 : t12, i11 = e13.length >= t12.length ? t12 : e13, s12 = true, r11 = 0; r11 < n11.length; r11++) -1 === i11.indexOf(n11[r11]) && (s12 = false);
            return s12;
          })(e12.mods, l10));
        });
      }
    });
  };
  function i3(e10, t10, n10, i10) {
    var s10;
    if (t10.element === i10 && (t10.scope === n10 || "all" === t10.scope)) {
      for (var r10 in s10 = t10.mods.length > 0, iY) Object.prototype.hasOwnProperty.call(iY, r10) && (!iY[r10] && t10.mods.indexOf(+r10) > -1 || iY[r10] && -1 === t10.mods.indexOf(+r10)) && (s10 = false);
      (0 !== t10.mods.length || iY[16] || iY[18] || iY[17] || iY[91]) && !s10 && "*" !== t10.shortcut || false !== t10.method(e10, t10) || (e10.preventDefault ? e10.preventDefault() : e10.returnValue = false, e10.stopPropagation && e10.stopPropagation(), e10.cancelBubble && (e10.cancelBubble = true));
    }
  }
  function i8(e10, t10) {
    var n10 = iW["*"], i10 = e10.keyCode || e10.which || e10.charCode;
    if (i6.filter.call(this, e10)) {
      if ((93 === i10 || 224 === i10) && (i10 = 91), -1 === iZ.indexOf(i10) && 229 !== i10 && iZ.push(i10), ["ctrlKey", "altKey", "shiftKey", "metaKey"].forEach(function(t11) {
        var n11 = iG[t11];
        e10[t11] && -1 === iZ.indexOf(n11) ? iZ.push(n11) : !e10[t11] && iZ.indexOf(n11) > -1 ? iZ.splice(iZ.indexOf(n11), 1) : "metaKey" === t11 && e10[t11] && 3 === iZ.length && !(e10.ctrlKey || e10.shiftKey || e10.altKey) && (iZ = iZ.slice(iZ.indexOf(n11)));
      }), i10 in iY) {
        for (var s10 in iY[i10] = true, i$) i$[s10] === i10 && (i6[s10] = true);
        if (!n10) return;
      }
      for (var r10 in iY) Object.prototype.hasOwnProperty.call(iY, r10) && (iY[r10] = e10[iG[r10]]);
      e10.getModifierState && !(e10.altKey && !e10.ctrlKey) && e10.getModifierState("AltGraph") && (-1 === iZ.indexOf(17) && iZ.push(17), -1 === iZ.indexOf(18) && iZ.push(18), iY[17] = true, iY[18] = true);
      var a10 = i2();
      if (n10) for (var o10 = 0; o10 < n10.length; o10++) n10[o10].scope === a10 && ("keydown" === e10.type && n10[o10].keydown || "keyup" === e10.type && n10[o10].keyup) && i3(e10, n10[o10], a10, t10);
      if (i10 in iW) {
        for (var l10 = 0; l10 < iW[i10].length; l10++) if (("keydown" === e10.type && iW[i10][l10].keydown || "keyup" === e10.type && iW[i10][l10].keyup) && iW[i10][l10].key) {
          for (var d2 = iW[i10][l10], c2 = d2.splitKey, h2 = d2.key.split(c2), u2 = [], p2 = 0; p2 < h2.length; p2++) u2.push(i0(h2[p2]));
          u2.sort().join("") === iZ.sort().join("") && i3(e10, d2, a10, t10);
        }
      }
    }
  }
  function i6(e10, t10, n10) {
    iZ = [];
    var i10, s10 = iK(e10), r10 = [], a10 = "all", o10 = document, l10 = 0, d2 = false, c2 = true, h2 = "+", u2 = false;
    for (void 0 === n10 && "function" == typeof t10 && (n10 = t10), "[object Object]" === Object.prototype.toString.call(t10) && (t10.scope && (a10 = t10.scope), t10.element && (o10 = t10.element), t10.keyup && (d2 = t10.keyup), void 0 !== t10.keydown && (c2 = t10.keydown), void 0 !== t10.capture && (u2 = t10.capture), "string" == typeof t10.splitKey && (h2 = t10.splitKey)), "string" == typeof t10 && (a10 = t10); l10 < s10.length; l10++) e10 = s10[l10].split(h2), r10 = [], e10.length > 1 && (r10 = iU(i$, e10)), (e10 = "*" === (e10 = e10[e10.length - 1]) ? "*" : i0(e10)) in iW || (iW[e10] = []), iW[e10].push({ keyup: d2, keydown: c2, scope: a10, mods: r10, shortcut: s10[l10], method: n10, key: s10[l10], splitKey: h2, element: o10 });
    void 0 !== o10 && (i10 = o10, !(iQ.indexOf(i10) > -1)) && window && (iQ.push(o10), iN(o10, "keydown", function(e11) {
      i8(e11, o10);
    }, u2), iq || (iq = true, iN(window, "focus", function() {
      iZ = [];
    }, u2)), iN(o10, "keyup", function(e11) {
      i8(e11, o10);
      var t11 = e11.keyCode || e11.which || e11.charCode, n11 = iZ.indexOf(t11);
      if (n11 >= 0 && iZ.splice(n11, 1), e11.key && "meta" === e11.key.toLowerCase() && iZ.splice(0, iZ.length), (93 === t11 || 224 === t11) && (t11 = 91), t11 in iY) for (var i11 in iY[t11] = false, i$) i$[i11] === t11 && (i6[i11] = false);
    }, u2));
  }
  var i4 = { setScope: i1, getScope: i2, deleteScope: function(e10, t10) {
    var n10, i10;
    for (var s10 in e10 || (e10 = i2()), iW) if (Object.prototype.hasOwnProperty.call(iW, s10)) for (n10 = iW[s10], i10 = 0; i10 < n10.length; ) n10[i10].scope === e10 ? n10.splice(i10, 1) : i10++;
    i2() === e10 && i1(t10 || "all");
  }, getPressedKeyCodes: function() {
    return iZ.slice(0);
  }, isPressed: function(e10) {
    return "string" == typeof e10 && (e10 = i0(e10)), -1 !== iZ.indexOf(e10);
  }, filter: function(e10) {
    var t10 = e10.target || e10.srcElement, n10 = t10.tagName, i10 = true;
    return (t10.isContentEditable || ("INPUT" === n10 || "TEXTAREA" === n10 || "SELECT" === n10) && !t10.readOnly) && (i10 = false), i10;
  }, trigger: function(e10) {
    var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "all";
    Object.keys(iW).forEach(function(n10) {
      var i10 = iW[n10].find(function(n11) {
        return n11.scope === t10 && n11.shortcut === e10;
      });
      i10 && i10.method && i10.method();
    });
  }, unbind: function(e10) {
    if (void 0 === e10) Object.keys(iW).forEach(function(e11) {
      return delete iW[e11];
    });
    else if (Array.isArray(e10)) e10.forEach(function(e11) {
      e11.key && i5(e11);
    });
    else if ("object" == typeof e10) e10.key && i5(e10);
    else if ("string" == typeof e10) {
      for (var t10 = arguments.length, n10 = Array(t10 > 1 ? t10 - 1 : 0), i10 = 1; i10 < t10; i10++) n10[i10 - 1] = arguments[i10];
      var s10 = n10[0], r10 = n10[1];
      "function" == typeof s10 && (r10 = s10, s10 = ""), i5({ key: e10, scope: s10, method: r10, splitKey: "+" });
    }
  }, keyMap: iX, modifier: i$, modifierMap: iG };
  for (var i9 in i4) Object.prototype.hasOwnProperty.call(i4, i9) && (i6[i9] = i4[i9]);
  if ("u" > typeof window) {
    var i7 = window.hotkeys;
    i6.noConflict = function(e10) {
      return e10 && window.hotkeys === i6 && (window.hotkeys = i7), i6;
    }, window.hotkeys = i6;
  }
  i6.filter = function() {
    return true;
  };
  var se = function(e10, t10) {
    var n10 = e10.target, i10 = n10 && n10.tagName;
    return !!(i10 && t10 && t10.includes(i10));
  };
  function st(e10, t10, n10, i10) {
    n10 instanceof Array && (i10 = n10, n10 = void 0);
    var s10 = n10 || {}, r10 = s10.enableOnTags, a10 = s10.filter, o10 = s10.keyup, l10 = s10.keydown, d2 = s10.filterPreventDefault, c2 = void 0 === d2 || d2, h2 = s10.enabled, u2 = void 0 === h2 || h2, p2 = s10.enableOnContentEditable, g2 = void 0 !== p2 && p2, m2 = (0, B.useRef)(null), f2 = (0, B.useCallback)(function(e11, n11) {
      var i11, s11;
      return a10 && !a10(e11) ? !c2 : !(!se(e11, ["INPUT", "TEXTAREA", "SELECT"]) || se(e11, r10)) || null != (i11 = e11.target) && !!i11.isContentEditable && !g2 || !!(null === m2.current || document.activeElement === m2.current || null != (s11 = m2.current) && s11.contains(document.activeElement)) && (t10(e11, n11), true);
    }, i10 ? [m2, r10, a10].concat(i10) : [m2, r10, a10]);
    return (0, B.useEffect)(function() {
      return u2 ? (o10 && true !== l10 && (n10.keydown = false), i6(e10, n10 || {}, f2), function() {
        return i6.unbind(e10, f2);
      }) : void i6.unbind(e10, f2);
    }, [f2, e10, u2]), m2;
  }
  i6.isPressed;
  var sn, si, ss, sr, sa, so, sl, sd, sc, sh, su, sp, sg, sm, sf, sv = "colors", sb = "sizes", sy = "space", sS = { gap: sy, gridGap: sy, columnGap: sy, gridColumnGap: sy, rowGap: sy, gridRowGap: sy, inset: sy, insetBlock: sy, insetBlockEnd: sy, insetBlockStart: sy, insetInline: sy, insetInlineEnd: sy, insetInlineStart: sy, margin: sy, marginTop: sy, marginRight: sy, marginBottom: sy, marginLeft: sy, marginBlock: sy, marginBlockEnd: sy, marginBlockStart: sy, marginInline: sy, marginInlineEnd: sy, marginInlineStart: sy, padding: sy, paddingTop: sy, paddingRight: sy, paddingBottom: sy, paddingLeft: sy, paddingBlock: sy, paddingBlockEnd: sy, paddingBlockStart: sy, paddingInline: sy, paddingInlineEnd: sy, paddingInlineStart: sy, top: sy, right: sy, bottom: sy, left: sy, scrollMargin: sy, scrollMarginTop: sy, scrollMarginRight: sy, scrollMarginBottom: sy, scrollMarginLeft: sy, scrollMarginX: sy, scrollMarginY: sy, scrollMarginBlock: sy, scrollMarginBlockEnd: sy, scrollMarginBlockStart: sy, scrollMarginInline: sy, scrollMarginInlineEnd: sy, scrollMarginInlineStart: sy, scrollPadding: sy, scrollPaddingTop: sy, scrollPaddingRight: sy, scrollPaddingBottom: sy, scrollPaddingLeft: sy, scrollPaddingX: sy, scrollPaddingY: sy, scrollPaddingBlock: sy, scrollPaddingBlockEnd: sy, scrollPaddingBlockStart: sy, scrollPaddingInline: sy, scrollPaddingInlineEnd: sy, scrollPaddingInlineStart: sy, fontSize: "fontSizes", background: sv, backgroundColor: sv, backgroundImage: sv, borderImage: sv, border: sv, borderBlock: sv, borderBlockEnd: sv, borderBlockStart: sv, borderBottom: sv, borderBottomColor: sv, borderColor: sv, borderInline: sv, borderInlineEnd: sv, borderInlineStart: sv, borderLeft: sv, borderLeftColor: sv, borderRight: sv, borderRightColor: sv, borderTop: sv, borderTopColor: sv, caretColor: sv, color: sv, columnRuleColor: sv, fill: sv, outline: sv, outlineColor: sv, stroke: sv, textDecorationColor: sv, fontFamily: "fonts", fontWeight: "fontWeights", lineHeight: "lineHeights", letterSpacing: "letterSpacings", blockSize: sb, minBlockSize: sb, maxBlockSize: sb, inlineSize: sb, minInlineSize: sb, maxInlineSize: sb, width: sb, minWidth: sb, maxWidth: sb, height: sb, minHeight: sb, maxHeight: sb, flexBasis: sb, gridTemplateColumns: sb, gridTemplateRows: sb, borderWidth: "borderWidths", borderTopWidth: "borderWidths", borderRightWidth: "borderWidths", borderBottomWidth: "borderWidths", borderLeftWidth: "borderWidths", borderStyle: "borderStyles", borderTopStyle: "borderStyles", borderRightStyle: "borderStyles", borderBottomStyle: "borderStyles", borderLeftStyle: "borderStyles", borderRadius: "radii", borderTopLeftRadius: "radii", borderTopRightRadius: "radii", borderBottomRightRadius: "radii", borderBottomLeftRadius: "radii", boxShadow: "shadows", textShadow: "shadows", transition: "transitions", zIndex: "zIndices" }, sI = (e10, t10) => "function" == typeof t10 ? { "()": Function.prototype.toString.call(t10) } : t10, sw = () => {
    let e10 = /* @__PURE__ */ Object.create(null);
    return (t10, n10, ...i10) => {
      let s10 = JSON.stringify(t10, sI);
      return s10 in e10 ? e10[s10] : e10[s10] = n10(t10, ...i10);
    };
  }, sk = /* @__PURE__ */ Symbol.for("sxs.internal"), sE = (e10, t10) => Object.defineProperties(e10, Object.getOwnPropertyDescriptors(t10)), sx = (e10) => {
    for (let t10 in e10) return true;
    return false;
  }, { hasOwnProperty: sP } = Object.prototype, sC = (e10) => e10.includes("-") ? e10 : e10.replace(/[A-Z]/g, (e11) => "-" + e11.toLowerCase()), sB = /\s+(?![^()]*\))/, sM = (e10) => (t10) => e10(..."string" == typeof t10 ? String(t10).split(sB) : [t10]), sT = { appearance: (e10) => ({ WebkitAppearance: e10, appearance: e10 }), backfaceVisibility: (e10) => ({ WebkitBackfaceVisibility: e10, backfaceVisibility: e10 }), backdropFilter: (e10) => ({ WebkitBackdropFilter: e10, backdropFilter: e10 }), backgroundClip: (e10) => ({ WebkitBackgroundClip: e10, backgroundClip: e10 }), boxDecorationBreak: (e10) => ({ WebkitBoxDecorationBreak: e10, boxDecorationBreak: e10 }), clipPath: (e10) => ({ WebkitClipPath: e10, clipPath: e10 }), content: (e10) => ({ content: e10.includes('"') || e10.includes("'") || /^([A-Za-z]+\([^]*|[^]*-quote|inherit|initial|none|normal|revert|unset)$/.test(e10) ? e10 : `"${e10}"` }), hyphens: (e10) => ({ WebkitHyphens: e10, hyphens: e10 }), maskImage: (e10) => ({ WebkitMaskImage: e10, maskImage: e10 }), maskSize: (e10) => ({ WebkitMaskSize: e10, maskSize: e10 }), tabSize: (e10) => ({ MozTabSize: e10, tabSize: e10 }), textSizeAdjust: (e10) => ({ WebkitTextSizeAdjust: e10, textSizeAdjust: e10 }), userSelect: (e10) => ({ WebkitUserSelect: e10, userSelect: e10 }), marginBlock: sM((e10, t10) => ({ marginBlockStart: e10, marginBlockEnd: t10 || e10 })), marginInline: sM((e10, t10) => ({ marginInlineStart: e10, marginInlineEnd: t10 || e10 })), maxSize: sM((e10, t10) => ({ maxBlockSize: e10, maxInlineSize: t10 || e10 })), minSize: sM((e10, t10) => ({ minBlockSize: e10, minInlineSize: t10 || e10 })), paddingBlock: sM((e10, t10) => ({ paddingBlockStart: e10, paddingBlockEnd: t10 || e10 })), paddingInline: sM((e10, t10) => ({ paddingInlineStart: e10, paddingInlineEnd: t10 || e10 })) }, s_ = /([\d.]+)([^]*)/, sA = (e10, t10) => e10.length ? e10.reduce((e11, n10) => (e11.push(...t10.map((e12) => e12.includes("&") ? e12.replace(/&/g, /[ +>|~]/.test(n10) && /&.*&/.test(e12) ? `:is(${n10})` : n10) : n10 + " " + e12)), e11), []) : t10, sO = (e10, t10) => e10 in sD && "string" == typeof t10 ? t10.replace(/^((?:[^]*[^\w-])?)(fit-content|stretch)((?:[^\w-][^]*)?)$/, (t11, n10, i10, s10) => n10 + ("stretch" === i10 ? `-moz-available${s10};${sC(e10)}:${n10}-webkit-fill-available` : `-moz-fit-content${s10};${sC(e10)}:${n10}fit-content`) + s10) : String(t10), sD = { blockSize: 1, height: 1, inlineSize: 1, maxBlockSize: 1, maxHeight: 1, maxInlineSize: 1, maxWidth: 1, minBlockSize: 1, minHeight: 1, minInlineSize: 1, minWidth: 1, width: 1 }, sR = (e10) => e10 ? e10 + "-" : "", sj = (e10, t10, n10) => e10.replace(/([+-])?((?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?)?(\$|--)([$\w-]+)/g, (e11, i10, s10, r10, a10) => "$" == r10 == !!s10 ? e11 : (i10 || "--" == r10 ? "calc(" : "") + "var(--" + ("$" === r10 ? sR(t10) + (a10.includes("$") ? "" : sR(n10)) + a10.replace(/\$/g, "-") : a10) + ")" + (i10 || "--" == r10 ? "*" + (i10 || "") + (s10 || "1") + ")" : "")), sL = /\s*,\s*(?![^()]*\))/, sz = Object.prototype.toString, sH = (e10, t10, n10, i10, s10) => {
    let r10, a10, o10, l10 = (e11, t11, n11) => {
      let d2, c2, h2 = (e12) => {
        var u2;
        for (d2 in e12) {
          let p2 = 64 === d2.charCodeAt(0);
          for (c2 of p2 && Array.isArray(e12[d2]) ? e12[d2] : [e12[d2]]) {
            let e13 = /[A-Z]/.test(u2 = d2) ? u2 : u2.replace(/-[^]/g, (e14) => e14[1].toUpperCase()), g2 = "object" == typeof c2 && c2 && c2.toString === sz && (!i10.utils[e13] || !t11.length);
            if (e13 in i10.utils && !g2) {
              let t12 = i10.utils[e13];
              if (t12 !== a10) {
                a10 = t12, h2(t12(c2)), a10 = null;
                continue;
              }
            } else if (e13 in sT) {
              let t12 = sT[e13];
              if (t12 !== o10) {
                o10 = t12, h2(t12(c2)), o10 = null;
                continue;
              }
            }
            if (p2 && (d2 = (d2.slice(1) in i10.media ? "@media " + i10.media[d2.slice(1)] : d2).replace(/\(\s*([\w-]+)\s*(=|<|<=|>|>=)\s*([\w-]+)\s*(?:(<|<=|>|>=)\s*([\w-]+)\s*)?\)/g, (e14, t12, n12, i11, s11, r11) => {
              let a11 = s_.test(t12), o11 = 0.0625 * (a11 ? -1 : 1), [l11, d3] = a11 ? [i11, t12] : [t12, i11];
              return "(" + ("=" === n12[0] ? "" : ">" === n12[0] === a11 ? "max-" : "min-") + l11 + ":" + ("=" !== n12[0] && 1 === n12.length ? d3.replace(s_, (e15, t13, i12) => Number(t13) + o11 * (">" === n12 ? 1 : -1) + i12) : d3) + (s11 ? ") and (" + (">" === s11[0] ? "min-" : "max-") + l11 + ":" + (1 === s11.length ? r11.replace(s_, (e15, t13, n13) => Number(t13) + o11 * (">" === s11 ? -1 : 1) + n13) : r11) : "") + ")";
            })), g2) {
              let e14 = p2 ? n11.concat(d2) : [...n11], i11 = p2 ? [...t11] : sA(t11, d2.split(sL));
              void 0 !== r10 && s10(sF(...r10)), r10 = void 0, l10(c2, i11, e14);
            } else void 0 === r10 && (r10 = [[], t11, n11]), d2 = p2 || 36 !== d2.charCodeAt(0) ? d2 : `--${sR(i10.prefix)}${d2.slice(1).replace(/\$/g, "-")}`, c2 = g2 ? c2 : "number" == typeof c2 ? c2 && e13 in sN ? String(c2) + "px" : String(c2) : sj(sO(e13, null == c2 ? "" : c2), i10.prefix, i10.themeMap[e13]), r10[0].push(`${p2 ? `${d2} ` : `${sC(d2)}:`}${c2}`);
          }
        }
      };
      h2(e11), void 0 !== r10 && s10(sF(...r10)), r10 = void 0;
    };
    l10(e10, t10, n10);
  }, sF = (e10, t10, n10) => `${n10.map((e11) => `${e11}{`).join("")}${t10.length ? `${t10.join(",")}{` : ""}${e10.join(";")}${t10.length ? "}" : ""}${Array(n10.length ? n10.length + 1 : 0).join("}")}`, sN = { animationDelay: 1, animationDuration: 1, backgroundSize: 1, blockSize: 1, border: 1, borderBlock: 1, borderBlockEnd: 1, borderBlockEndWidth: 1, borderBlockStart: 1, borderBlockStartWidth: 1, borderBlockWidth: 1, borderBottom: 1, borderBottomLeftRadius: 1, borderBottomRightRadius: 1, borderBottomWidth: 1, borderEndEndRadius: 1, borderEndStartRadius: 1, borderInlineEnd: 1, borderInlineEndWidth: 1, borderInlineStart: 1, borderInlineStartWidth: 1, borderInlineWidth: 1, borderLeft: 1, borderLeftWidth: 1, borderRadius: 1, borderRight: 1, borderRightWidth: 1, borderSpacing: 1, borderStartEndRadius: 1, borderStartStartRadius: 1, borderTop: 1, borderTopLeftRadius: 1, borderTopRightRadius: 1, borderTopWidth: 1, borderWidth: 1, bottom: 1, columnGap: 1, columnRule: 1, columnRuleWidth: 1, columnWidth: 1, containIntrinsicSize: 1, flexBasis: 1, fontSize: 1, gap: 1, gridAutoColumns: 1, gridAutoRows: 1, gridTemplateColumns: 1, gridTemplateRows: 1, height: 1, inlineSize: 1, inset: 1, insetBlock: 1, insetBlockEnd: 1, insetBlockStart: 1, insetInline: 1, insetInlineEnd: 1, insetInlineStart: 1, left: 1, letterSpacing: 1, margin: 1, marginBlock: 1, marginBlockEnd: 1, marginBlockStart: 1, marginBottom: 1, marginInline: 1, marginInlineEnd: 1, marginInlineStart: 1, marginLeft: 1, marginRight: 1, marginTop: 1, maxBlockSize: 1, maxHeight: 1, maxInlineSize: 1, maxWidth: 1, minBlockSize: 1, minHeight: 1, minInlineSize: 1, minWidth: 1, offsetDistance: 1, offsetRotate: 1, outline: 1, outlineOffset: 1, outlineWidth: 1, overflowClipMargin: 1, padding: 1, paddingBlock: 1, paddingBlockEnd: 1, paddingBlockStart: 1, paddingBottom: 1, paddingInline: 1, paddingInlineEnd: 1, paddingInlineStart: 1, paddingLeft: 1, paddingRight: 1, paddingTop: 1, perspective: 1, right: 1, rowGap: 1, scrollMargin: 1, scrollMarginBlock: 1, scrollMarginBlockEnd: 1, scrollMarginBlockStart: 1, scrollMarginBottom: 1, scrollMarginInline: 1, scrollMarginInlineEnd: 1, scrollMarginInlineStart: 1, scrollMarginLeft: 1, scrollMarginRight: 1, scrollMarginTop: 1, scrollPadding: 1, scrollPaddingBlock: 1, scrollPaddingBlockEnd: 1, scrollPaddingBlockStart: 1, scrollPaddingBottom: 1, scrollPaddingInline: 1, scrollPaddingInlineEnd: 1, scrollPaddingInlineStart: 1, scrollPaddingLeft: 1, scrollPaddingRight: 1, scrollPaddingTop: 1, shapeMargin: 1, textDecoration: 1, textDecorationThickness: 1, textIndent: 1, textUnderlineOffset: 1, top: 1, transitionDelay: 1, transitionDuration: 1, verticalAlign: 1, width: 1, wordSpacing: 1 }, sU = (e10) => String.fromCharCode(e10 + (e10 > 25 ? 39 : 97)), sK = (e10) => ((e11) => {
    let t10, n10 = "";
    for (t10 = Math.abs(e11); t10 > 52; t10 = t10 / 52 | 0) n10 = sU(t10 % 52) + n10;
    return sU(t10 % 52) + n10;
  })(((e11, t10) => {
    let n10 = t10.length;
    for (; n10; ) e11 = 33 * e11 ^ t10.charCodeAt(--n10);
    return e11;
  })(5381, JSON.stringify(e10)) >>> 0), sX = ["themed", "global", "styled", "onevar", "resonevar", "allvar", "inline"], s$ = (e10) => {
    if (e10.href && !e10.href.startsWith(location.origin)) return false;
    try {
      return !!e10.cssRules;
    } catch (e11) {
      return false;
    }
  }, sG = (e10) => {
    let t10 = e10.group, n10 = t10.cssRules.length;
    e10.apply = (e11) => {
      try {
        t10.insertRule(e11, n10), ++n10;
      } catch (e12) {
      }
    };
  }, sY = /* @__PURE__ */ Symbol(), sW = sw(), sV = (e10, t10) => sW(e10, () => (...n10) => {
    let i10 = { type: null, composers: /* @__PURE__ */ new Set() };
    for (let t11 of n10) if (null != t11) if (t11[sk]) for (let e11 of (null == i10.type && (i10.type = t11[sk].type), t11[sk].composers)) i10.composers.add(e11);
    else t11.constructor !== Object || t11.$$typeof ? null == i10.type && (i10.type = t11) : i10.composers.add(sZ(t11, e10));
    return null == i10.type && (i10.type = "span"), i10.composers.size || i10.composers.add(["PJLV", {}, [], [], {}, []]), sq(e10, i10, t10);
  }), sZ = ({ variants: e10, compoundVariants: t10, defaultVariants: n10, ...i10 }, s10) => {
    let r10 = `${sR(s10.prefix)}c-${sK(i10)}`, a10 = [], o10 = [], l10 = /* @__PURE__ */ Object.create(null), d2 = [];
    for (let e11 in n10) l10[e11] = String(n10[e11]);
    if ("object" == typeof e10 && e10) for (let t11 in e10) {
      sP.call(l10, t11) || (l10[t11] = "undefined");
      let n11 = e10[t11];
      for (let e11 in n11) {
        let i11 = { [t11]: String(e11) };
        "undefined" === String(e11) && d2.push(t11);
        let s11 = n11[e11], r11 = [i11, s11, !sx(s11)];
        a10.push(r11);
      }
    }
    if ("object" == typeof t10 && t10) for (let e11 of t10) {
      let { css: t11, ...n11 } = e11;
      for (let e12 in t11 = "object" == typeof t11 && t11 || {}, n11) n11[e12] = String(n11[e12]);
      let i11 = [n11, t11, !sx(t11)];
      o10.push(i11);
    }
    return [r10, i10, a10, o10, l10, d2];
  }, sq = (e10, t10, n10) => {
    let [i10, s10, r10, a10] = sJ(t10.composers), o10 = "function" == typeof t10.type || t10.type.$$typeof ? ((e11) => {
      function t11() {
        for (let n11 = 0; n11 < t11[sY].length; n11++) {
          let [i11, s11] = t11[sY][n11];
          e11.rules[i11].apply(s11);
        }
        return t11[sY] = [], null;
      }
      return t11[sY] = [], t11.rules = {}, sX.forEach((e12) => t11.rules[e12] = { apply: (n11) => t11[sY].push([e12, n11]) }), t11;
    })(n10) : null, l10 = (o10 || n10).rules, d2 = `.${i10}${s10.length > 1 ? `:where(.${s10.slice(1).join(".")})` : ""}`, c2 = (c3) => {
      let { css: h2, ...u2 } = c3 = "object" == typeof c3 && c3 || s0, p2 = {};
      for (let e11 in r10) if (delete u2[e11], e11 in c3) {
        let t11 = c3[e11];
        "object" == typeof t11 && t11 ? p2[e11] = { "@initial": r10[e11], ...t11 } : (t11 = String(t11), p2[e11] = "undefined" !== t11 || a10.has(e11) ? t11 : r10[e11]);
      } else p2[e11] = r10[e11];
      let g2 = /* @__PURE__ */ new Set([...s10]);
      for (let [i11, s11, r11, a11] of t10.composers) {
        n10.rules.styled.cache.has(i11) || (n10.rules.styled.cache.add(i11), sH(s11, [`.${i11}`], [], e10, (e11) => {
          l10.styled.apply(e11);
        }));
        let t11 = sQ(r11, p2, e10.media), o11 = sQ(a11, p2, e10.media, true);
        for (let s12 of t11) if (void 0 !== s12) for (let [t12, r12, a12] of s12) {
          let s13 = `${i11}-${sK(r12)}-${t12}`;
          g2.add(s13);
          let o12 = (a12 ? n10.rules.resonevar : n10.rules.onevar).cache, d3 = a12 ? l10.resonevar : l10.onevar;
          o12.has(s13) || (o12.add(s13), sH(r12, [`.${s13}`], [], e10, (e11) => {
            d3.apply(e11);
          }));
        }
        for (let t12 of o11) if (void 0 !== t12) for (let [s12, r12] of t12) {
          let t13 = `${i11}-${sK(r12)}-${s12}`;
          g2.add(t13), n10.rules.allvar.cache.has(t13) || (n10.rules.allvar.cache.add(t13), sH(r12, [`.${t13}`], [], e10, (e11) => {
            l10.allvar.apply(e11);
          }));
        }
      }
      if ("object" == typeof h2 && h2) {
        let t11 = `${i10}-i${sK(h2)}-css`;
        g2.add(t11), n10.rules.inline.cache.has(t11) || (n10.rules.inline.cache.add(t11), sH(h2, [`.${t11}`], [], e10, (e11) => {
          l10.inline.apply(e11);
        }));
      }
      for (let e11 of String(c3.className || "").trim().split(/\s+/)) e11 && g2.add(e11);
      let m2 = u2.className = [...g2].join(" ");
      return { type: t10.type, className: m2, selector: d2, props: u2, toString: () => m2, deferredInjector: o10 };
    };
    return sE(c2, { className: i10, selector: d2, [sk]: t10, toString: () => (n10.rules.styled.cache.has(i10) || c2(), i10) });
  }, sJ = (e10) => {
    let t10 = "", n10 = [], i10 = {}, s10 = [];
    for (let [r10, , , , a10, o10] of e10) for (let e11 in "" === t10 && (t10 = r10), n10.push(r10), s10.push(...o10), a10) {
      let t11 = a10[e11];
      (void 0 === i10[e11] || "undefined" !== t11 || o10.includes(t11)) && (i10[e11] = t11);
    }
    return [t10, n10, i10, new Set(s10)];
  }, sQ = (e10, t10, n10, i10) => {
    let s10 = [];
    e: for (let [r10, a10, o10] of e10) {
      if (o10) continue;
      let e11, l10 = 0, d2 = false;
      for (e11 in r10) {
        let i11 = r10[e11], s11 = t10[e11];
        if (s11 !== i11) {
          if ("object" != typeof s11 || !s11) continue e;
          {
            let e12, t11, r11 = 0;
            for (let a11 in s11) {
              if (i11 === String(s11[a11])) {
                if ("@initial" !== a11) {
                  let e13 = a11.slice(1);
                  (t11 = t11 || []).push(e13 in n10 ? n10[e13] : a11.replace(/^@media ?/, "")), d2 = true;
                }
                l10 += r11, e12 = true;
              }
              ++r11;
            }
            if (t11 && t11.length && (a10 = { ["@media " + t11.join(", ")]: a10 }), !e12) continue e;
          }
        }
      }
      (s10[l10] = s10[l10] || []).push([i10 ? "cv" : `${e11}-${r10[e11]}`, a10, d2]);
    }
    return s10;
  }, s0 = {}, s1 = sw(), s2 = sw(), s5 = class {
    constructor(e10, t10, n10, i10) {
      this.token = null == e10 ? "" : String(e10), this.value = null == t10 ? "" : String(t10), this.scale = null == n10 ? "" : String(n10), this.prefix = null == i10 ? "" : String(i10);
    }
    get computedValue() {
      return "var(" + this.variable + ")";
    }
    get variable() {
      return "--" + sR(this.prefix) + sR(this.scale) + this.token;
    }
    toString() {
      return this.computedValue;
    }
  }, s3 = sw(), s8 = sw(), s6 = sw(), s4 = (e10) => {
    let t10, n10, i10 = (t10 = false, n10 = s8(e10, (e11) => {
      let n11, i11, s10;
      t10 = true;
      let r10 = "prefix" in (e11 = "object" == typeof e11 && e11 || {}) ? String(e11.prefix) : "", a10 = "object" == typeof e11.media && e11.media || {}, o10 = "object" == typeof e11.root ? e11.root || null : globalThis.document || null, l10 = "object" == typeof e11.theme && e11.theme || {}, d2 = { prefix: r10, media: a10, theme: l10, themeMap: "object" == typeof e11.themeMap && e11.themeMap || { ...sS }, utils: "object" == typeof e11.utils && e11.utils || {} }, c2 = (i11 = () => {
        let { cssRules: e12 } = n11.sheet;
        return [].map.call(e12, (t11, i12) => {
          let { cssText: s11 } = t11, r11 = "";
          if (s11.startsWith("--sxs")) return "";
          if (e12[i12 - 1] && (r11 = e12[i12 - 1].cssText).startsWith("--sxs")) {
            if (!t11.cssRules.length) return "";
            for (let e13 in n11.rules) if (n11.rules[e13].group === t11) return `--sxs{--sxs:${[...n11.rules[e13].cache].join(" ")}}${s11}`;
            return t11.cssRules.length ? `${r11}${s11}` : "";
          }
          return s11;
        }).join("");
      }, (s10 = () => {
        if (n11) {
          let { rules: e13, sheet: t12 } = n11;
          if (!t12.deleteRule) {
            for (; 3 === Object(Object(t12.cssRules)[0]).type; ) t12.cssRules.splice(0, 1);
            t12.cssRules = [];
          }
          for (let t13 in e13) delete e13[t13];
        }
        for (let e13 of Object(o10).styleSheets || []) if (s$(e13)) {
          for (let t12 = 0, r11 = e13.cssRules; r11[t12]; ++t12) {
            let a11 = Object(r11[t12]);
            if (1 !== a11.type) continue;
            let o11 = Object(r11[t12 + 1]);
            if (4 !== o11.type) continue;
            ++t12;
            let { cssText: l11 } = a11;
            if (!l11.startsWith("--sxs")) continue;
            let d3 = l11.slice(14, -3).trim().split(/\s+/), c3 = sX[d3[0]];
            c3 && (n11 || (n11 = { sheet: e13, reset: s10, rules: {}, toString: i11 }), n11.rules[c3] = { group: o11, index: t12, cache: new Set(d3) });
          }
          if (n11) break;
        }
        if (!n11) {
          let e13 = (t12, n12) => ({ type: n12, cssRules: [], insertRule(t13, n13) {
            this.cssRules.splice(n13, 0, e13(t13, { import: 3, undefined: 1 }[(t13.toLowerCase().match(/^@([a-z]+)/) || [])[1]] || 4));
          }, get cssText() {
            return "@media{}" === t12 ? `@media{${[].map.call(this.cssRules, (e14) => e14.cssText).join("")}}` : t12;
          } });
          n11 = { sheet: o10 ? (o10.head || o10).appendChild(document.createElement("style")).sheet : e13("", "text/css"), rules: {}, reset: s10, toString: i11 };
        }
        let { sheet: e12, rules: t11 } = n11;
        for (let n12 = sX.length - 1; n12 >= 0; --n12) {
          let i12 = sX[n12];
          if (!t11[i12]) {
            let s11 = sX[n12 + 1], r11 = t11[s11] ? t11[s11].index : e12.cssRules.length;
            e12.insertRule("@media{}", r11), e12.insertRule(`--sxs{--sxs:${n12}}`, r11), t11[i12] = { group: e12.cssRules[r11 + 1], index: r11, cache: /* @__PURE__ */ new Set([n12]) };
          }
          sG(t11[i12]);
        }
      })(), n11), h2 = { css: sV(d2, c2), globalCss: s1(d2, () => (...e12) => {
        let t11 = () => {
          for (let t12 of e12) {
            let e13 = sK(t12 = "object" == typeof t12 && t12 || {});
            if (!c2.rules.global.cache.has(e13)) {
              if (c2.rules.global.cache.add(e13), "@import" in t12) {
                let e14 = [].indexOf.call(c2.sheet.cssRules, c2.rules.themed.group) - 1;
                for (let n12 of [].concat(t12["@import"])) n12 = n12.includes('"') || n12.includes("'") ? n12 : `"${n12}"`, c2.sheet.insertRule(`@import ${n12};`, e14++);
                delete t12["@import"];
              }
              sH(t12, [], [], d2, (e14) => {
                c2.rules.global.apply(e14);
              });
            }
          }
          return "";
        };
        return sE(t11, { toString: t11 });
      }), keyframes: s2(d2, () => (e12) => {
        let t11 = `${sR(d2.prefix)}k-${sK(e12)}`, n12 = () => {
          if (!c2.rules.global.cache.has(t11)) {
            c2.rules.global.cache.add(t11);
            let n13 = [];
            sH(e12, [], [], d2, (e13) => n13.push(e13));
            let i12 = `@keyframes ${t11}{${n13.join("")}}`;
            c2.rules.global.apply(i12);
          }
          return t11;
        };
        return sE(n12, { get name() {
          return n12();
        }, toString: n12 });
      }), createTheme: s3(d2, () => (e12, t11) => {
        t11 = "object" == typeof e12 && e12 || Object(t11);
        let n12 = `.${e12 = (e12 = "string" == typeof e12 ? e12 : "") || `${sR(d2.prefix)}t-${sK(t11)}`}`, i12 = {}, s11 = [];
        for (let e13 in t11) for (let n13 in i12[e13] = {}, t11[e13]) {
          let r12 = `--${sR(d2.prefix)}${e13}-${n13}`, a11 = sj(String(t11[e13][n13]), d2.prefix, e13);
          i12[e13][n13] = new s5(n13, a11, e13, d2.prefix), s11.push(`${r12}:${a11}`);
        }
        let r11 = () => {
          if (s11.length && !c2.rules.themed.cache.has(e12)) {
            c2.rules.themed.cache.add(e12);
            let n13 = `${t11 === d2.theme ? ":root," : ""}.${e12}{${s11.join(";")}}`;
            c2.rules.themed.apply(n13);
          }
          return e12;
        };
        return { ...i12, get className() {
          return r11();
        }, selector: n12, toString: r11 };
      }), reset() {
        c2.reset(), h2.theme.toString();
      }, theme: {}, sheet: c2, config: d2, prefix: r10, getCssText: c2.toString, toString: c2.toString };
      return String(h2.theme = h2.createTheme(l10)), h2;
    }), t10 || n10.reset(), n10);
    return i10.styled = (({ config: e11, sheet: t11 }) => s6(e11, () => {
      let n11 = sV(e11, t11);
      return (...e12) => {
        let t12 = n11(...e12), i11 = t12[sk].type, s10 = B.default.forwardRef((e13, n12) => {
          let s11 = e13 && e13.as || i11, { props: r10, deferredInjector: a10 } = t12(e13);
          return delete r10.as, r10.ref = n12, a10 ? B.default.createElement(B.default.Fragment, null, B.default.createElement(s11, r10), B.default.createElement(a10, null)) : B.default.createElement(s11, r10);
        });
        return s10.className = t12.className, s10.displayName = `Styled.${i11.displayName || i11.name || i11}`, s10.selector = t12.selector, s10.toString = () => t12.selector, s10[sk] = t12[sk], s10;
      };
    }))(i10), i10;
  }, s9 = (...e10) => (sf || (sf = s4())).styled(...e10), s7 = Object.defineProperty, re = (e10, t10, n10) => {
    let i10;
    return (i10 = "symbol" != typeof t10 ? t10 + "" : t10) in e10 ? s7(e10, i10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[i10] = n10, n10;
  }, rt = class {
    static clamp(e10, t10, n10) {
      return Math.max(t10, void 0 !== n10 ? Math.min(e10, n10) : e10);
    }
    static clampV(e10, t10, n10) {
      return e10.map((e11) => n10 ? rt.clamp(e11, t10, n10) : rt.clamp(e11, t10));
    }
    static cross(e10, t10, n10) {
      return (t10[0] - e10[0]) * (n10[1] - e10[1]) - (n10[0] - e10[0]) * (t10[1] - e10[1]);
    }
    static snap(e10, t10 = 1) {
      return [Math.round(e10[0] / t10) * t10, Math.round(e10[1] / t10) * t10];
    }
  };
  re(rt, "neg", (e10) => [-e10[0], -e10[1]]), re(rt, "add", (e10, t10) => [e10[0] + t10[0], e10[1] + t10[1]]), re(rt, "addScalar", (e10, t10) => [e10[0] + t10, e10[1] + t10]), re(rt, "sub", (e10, t10) => [e10[0] - t10[0], e10[1] - t10[1]]), re(rt, "subScalar", (e10, t10) => [e10[0] - t10, e10[1] - t10]), re(rt, "vec", (e10, t10) => [t10[0] - e10[0], t10[1] - e10[1]]), re(rt, "mul", (e10, t10) => [e10[0] * t10, e10[1] * t10]), re(rt, "mulV", (e10, t10) => [e10[0] * t10[0], e10[1] * t10[1]]), re(rt, "div", (e10, t10) => [e10[0] / t10, e10[1] / t10]), re(rt, "divV", (e10, t10) => [e10[0] / t10[0], e10[1] / t10[1]]), re(rt, "per", (e10) => [e10[1], -e10[0]]), re(rt, "dpr", (e10, t10) => e10[0] * t10[0] + e10[1] * t10[1]), re(rt, "cpr", (e10, t10) => e10[0] * t10[1] - t10[0] * e10[1]), re(rt, "len2", (e10) => e10[0] * e10[0] + e10[1] * e10[1]), re(rt, "len", (e10) => Math.hypot(e10[0], e10[1])), re(rt, "pry", (e10, t10) => rt.dpr(e10, t10) / rt.len(t10)), re(rt, "uni", (e10) => rt.div(e10, rt.len(e10))), re(rt, "normalize", (e10) => rt.uni(e10)), re(rt, "tangent", (e10, t10) => rt.uni(rt.sub(e10, t10))), re(rt, "dist2", (e10, t10) => rt.len2(rt.sub(e10, t10))), re(rt, "dist", (e10, t10) => Math.hypot(e10[1] - t10[1], e10[0] - t10[0])), re(rt, "fastDist", (e10, t10) => {
    let n10 = [t10[0] - e10[0], t10[1] - e10[1]], i10 = [Math.abs(n10[0]), Math.abs(n10[1])], s10 = 1 / Math.max(i10[0], i10[1]);
    return [n10[0] * (s10 *= 1.29289 - (i10[0] + i10[1]) * s10 * 0.29289), n10[1] * s10];
  }), re(rt, "ang", (e10, t10) => Math.atan2(rt.cpr(e10, t10), rt.dpr(e10, t10))), re(rt, "angle", (e10, t10) => Math.atan2(t10[1] - e10[1], t10[0] - e10[0])), re(rt, "med", (e10, t10) => rt.mul(rt.add(e10, t10), 0.5)), re(rt, "rot", (e10, t10 = 0) => [e10[0] * Math.cos(t10) - e10[1] * Math.sin(t10), e10[0] * Math.sin(t10) + e10[1] * Math.cos(t10)]), re(rt, "rotWith", (e10, t10, n10 = 0) => {
    if (0 === n10) return e10;
    let i10 = Math.sin(n10), s10 = Math.cos(n10), r10 = e10[0] - t10[0], a10 = e10[1] - t10[1];
    return [r10 * s10 - a10 * i10 + t10[0], r10 * i10 + a10 * s10 + t10[1]];
  }), re(rt, "isEqual", (e10, t10) => e10[0] === t10[0] && e10[1] === t10[1]), re(rt, "lrp", (e10, t10, n10) => rt.add(e10, rt.mul(rt.sub(t10, e10), n10))), re(rt, "int", (e10, t10, n10, i10, s10 = 1) => {
    let r10 = (rt.clamp(n10, i10) - n10) / (i10 - n10);
    return rt.add(rt.mul(e10, 1 - r10), rt.mul(t10, s10));
  }), re(rt, "ang3", (e10, t10, n10) => {
    let i10 = rt.vec(t10, e10), s10 = rt.vec(t10, n10);
    return rt.ang(i10, s10);
  }), re(rt, "abs", (e10) => [Math.abs(e10[0]), Math.abs(e10[1])]), re(rt, "rescale", (e10, t10) => {
    let n10 = rt.len(e10);
    return [t10 * e10[0] / n10, t10 * e10[1] / n10];
  }), re(rt, "isLeft", (e10, t10, n10) => (t10[0] - e10[0]) * (n10[1] - e10[1]) - (n10[0] - e10[0]) * (t10[1] - e10[1])), re(rt, "clockwise", (e10, t10, n10) => rt.isLeft(e10, t10, n10) > 0), re(rt, "toFixed", (e10) => e10.map((e11) => Math.round(100 * e11) / 100)), re(rt, "nearestPointOnLineThroughPoint", (e10, t10, n10) => rt.add(e10, rt.mul(t10, rt.pry(rt.sub(n10, e10), t10)))), re(rt, "distanceToLineThroughPoint", (e10, t10, n10) => rt.dist(n10, rt.nearestPointOnLineThroughPoint(e10, t10, n10))), re(rt, "nearestPointOnLineSegment", (e10, t10, n10, i10 = true) => {
    let s10 = rt.uni(rt.sub(t10, e10)), r10 = rt.add(e10, rt.mul(s10, rt.pry(rt.sub(n10, e10), s10)));
    if (i10) {
      if (r10[0] < Math.min(e10[0], t10[0])) return e10[0] < t10[0] ? e10 : t10;
      if (r10[0] > Math.max(e10[0], t10[0])) return e10[0] > t10[0] ? e10 : t10;
      if (r10[1] < Math.min(e10[1], t10[1])) return e10[1] < t10[1] ? e10 : t10;
      if (r10[1] > Math.max(e10[1], t10[1])) return e10[1] > t10[1] ? e10 : t10;
    }
    return r10;
  }), re(rt, "distanceToLineSegment", (e10, t10, n10, i10 = true) => rt.dist(n10, rt.nearestPointOnLineSegment(e10, t10, n10, i10))), re(rt, "nearestPointOnBounds", (e10, t10) => [rt.clamp(t10[0], e10.minX, e10.maxX), rt.clamp(t10[1], e10.minY, e10.maxY)]), re(rt, "distanceToBounds", (e10, t10) => rt.dist(t10, rt.nearestPointOnBounds(e10, t10))), re(rt, "nudge", (e10, t10, n10) => rt.isEqual(e10, t10) ? e10 : rt.add(e10, rt.mul(rt.uni(rt.sub(t10, e10)), n10))), re(rt, "nudgeAtAngle", (e10, t10, n10) => [Math.cos(t10) * n10 + e10[0], Math.sin(t10) * n10 + e10[1]]), re(rt, "toPrecision", (e10, t10 = 4) => [+e10[0].toPrecision(t10), +e10[1].toPrecision(t10)]), re(rt, "pointsBetween", (e10, t10, n10 = 6) => Array.from(Array(n10)).map((i10, s10) => {
    let r10 = s10 / (n10 - 1), a10 = Math.min(1, 0.5 + Math.abs(0.5 - r10));
    return [...rt.lrp(e10, t10, r10), a10];
  })), re(rt, "slope", (e10, t10) => e10[0] === t10[0] ? 0 / 0 : (e10[1] - t10[1]) / (e10[0] - t10[0])), re(rt, "max", (...e10) => [Math.max(...e10.map((e11) => e11[0])), Math.max(...e10.map((e11) => e11[1]))]), re(rt, "min", (...e10) => [Math.min(...e10.map((e11) => e11[0])), Math.min(...e10.map((e11) => e11[1]))]);
  var rn = Object.defineProperty, ri = Object.defineProperties, rs = Object.getOwnPropertyDescriptors, rr = Object.getOwnPropertySymbols, ra = Object.prototype.hasOwnProperty, ro = Object.prototype.propertyIsEnumerable, rl = (e10, t10, n10) => t10 in e10 ? rn(e10, t10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[t10] = n10, rd = (e10, t10) => {
    for (var n10 in t10 || (t10 = {})) ra.call(t10, n10) && rl(e10, n10, t10[n10]);
    if (rr) for (var n10 of rr(t10)) ro.call(t10, n10) && rl(e10, n10, t10[n10]);
    return e10;
  };
  function rc(e10, ...t10) {
    return { didIntersect: t10.length > 0, message: e10, points: t10 };
  }
  function rh(e10, t10, n10 = 0) {
    let i10 = [e10[0] + t10[0] / 2, e10[1] + t10[1] / 2], s10 = rt.rotWith(e10, i10, n10), r10 = rt.rotWith(rt.add(e10, [t10[0], 0]), i10, n10), a10 = rt.rotWith(rt.add(e10, t10), i10, n10), o10 = rt.rotWith(rt.add(e10, [0, t10[1]]), i10, n10);
    return [["top", [s10, r10]], ["right", [r10, a10]], ["bottom", [a10, o10]], ["left", [o10, s10]]];
  }
  function ru(e10, t10, n10, i10) {
    let [s10, r10] = e10, [a10, o10] = t10, [l10, d2] = n10, [c2, h2] = i10;
    if (o10 / a10 != (h2 - d2) / (c2 - l10)) {
      let e11 = a10 * (h2 - d2) - o10 * (c2 - l10);
      if (0 !== e11) {
        let t11 = ((r10 - d2) * (c2 - l10) - (s10 - l10) * (h2 - d2)) / e11, n11 = ((r10 - d2) * a10 - (s10 - l10) * o10) / e11;
        if (t11 >= 0 && n11 >= 0 && n11 <= 1) return rc("intersection", [s10 + t11 * a10, r10 + t11 * o10]);
      }
    }
    return rc("no intersection");
  }
  function rp(e10, t10, n10, i10, s10, r10) {
    return rv(e10, rt.mul(t10, 999999999), n10, i10, s10, r10);
  }
  function rg(e10, t10, n10, i10 = 0) {
    let { minX: s10, minY: r10, width: a10, height: o10 } = n10;
    return (function(e11, t11, n11, i11, s11 = 0) {
      var r11, a11, o11, l10, d2;
      return r11 = n11, a11 = i11, o11 = s11, l10 = e11, d2 = t11, rh(r11, a11, o11).reduce((e12, [t12, [n12, i12]]) => {
        let s12 = ru(l10, d2, n12, i12);
        return e12.push(rc(t12, ...s12.points)), e12;
      }, []).filter((e12) => e12.didIntersect);
    })(e10, t10, [s10, r10], [a10, o10], i10);
  }
  function rm(e10, t10, n10, i10) {
    let s10 = rt.sub(e10, n10), r10 = rt.sub(i10, n10), a10 = rt.sub(t10, e10), o10 = r10[0] * s10[1] - r10[1] * s10[0], l10 = a10[0] * s10[1] - a10[1] * s10[0], d2 = r10[1] * a10[0] - r10[0] * a10[1];
    if (0 === o10 || 0 === l10) return rc("coincident");
    if (0 === d2) return rc("parallel");
    if (0 !== d2) {
      let t11 = o10 / d2, n11 = l10 / d2;
      if (0 <= t11 && t11 <= 1 && 0 <= n11 && n11 <= 1) return rc("intersection", rt.add(e10, rt.mul(a10, t11)));
    }
    return rc("no intersection");
  }
  function rf(e10, t10, n10, i10) {
    let s10 = (t10[0] - e10[0]) * (t10[0] - e10[0]) + (t10[1] - e10[1]) * (t10[1] - e10[1]), r10 = 2 * ((t10[0] - e10[0]) * (e10[0] - n10[0]) + (t10[1] - e10[1]) * (e10[1] - n10[1])), a10 = r10 * r10 - 4 * s10 * (n10[0] * n10[0] + n10[1] * n10[1] + e10[0] * e10[0] + e10[1] * e10[1] - 2 * (n10[0] * e10[0] + n10[1] * e10[1]) - i10 * i10);
    if (a10 < 0) return rc("outside");
    if (0 === a10) return rc("tangent");
    let o10 = Math.sqrt(a10), l10 = (-r10 + o10) / (2 * s10), d2 = (-r10 - o10) / (2 * s10);
    if ((l10 < 0 || l10 > 1) && (d2 < 0 || d2 > 1)) if (l10 < 0 && d2 < 0 || l10 > 1 && d2 > 1) return rc("outside");
    else return rc("inside");
    let c2 = [];
    return 0 <= l10 && l10 <= 1 && c2.push(rt.lrp(e10, t10, l10)), 0 <= d2 && d2 <= 1 && c2.push(rt.lrp(e10, t10, d2)), rc("intersection", ...c2);
  }
  function rv(e10, t10, n10, i10, s10, r10 = 0) {
    if (0 === i10 || 0 === s10 || rt.isEqual(e10, t10)) return rc("no intersection");
    i10 = i10 < 0 ? i10 : -i10, s10 = s10 < 0 ? s10 : -s10, e10 = rt.sub(rt.rotWith(e10, n10, -r10), n10), t10 = rt.sub(rt.rotWith(t10, n10, -r10), n10);
    let a10 = rt.sub(t10, e10), o10 = a10[0] * a10[0] / i10 / i10 + a10[1] * a10[1] / s10 / s10, l10 = 2 * e10[0] * a10[0] / i10 / i10 + 2 * e10[1] * a10[1] / s10 / s10, d2 = e10[0] * e10[0] / i10 / i10 + e10[1] * e10[1] / s10 / s10 - 1, c2 = [], h2 = l10 * l10 - 4 * o10 * d2;
    if (0 === h2) c2.push(-l10 / 2 / o10);
    else if (h2 > 0) {
      let e11 = Math.sqrt(h2);
      c2.push((-l10 + e11) / 2 / o10), c2.push((-l10 - e11) / 2 / o10);
    }
    return rc("intersection", ...c2.filter((e11) => e11 >= 0 && e11 <= 1).map((i11) => rt.add(n10, rt.add(e10, rt.mul(rt.sub(t10, e10), i11)))).map((e11) => rt.rotWith(e11, n10, r10)));
  }
  function rb(e10, t10, n10) {
    let i10 = [];
    for (let s10 = 1; s10 < n10.length; s10++) {
      let r10 = rm(e10, t10, n10[s10 - 1], n10[s10]);
      i10.push(...r10.points);
    }
    return 0 === i10.length ? rc("no intersection") : rc("intersection", ...n10);
  }
  function ry(e10, t10, n10, i10) {
    return rh(e10, t10).reduce((e11, [t11, [s10, r10]]) => {
      let a10 = rm(n10, i10, s10, r10);
      return e11.push(rc(t11, ...a10.points)), e11;
    }, []).filter((e11) => e11.didIntersect);
  }
  function rS(e10, t10, n10) {
    let { minX: i10, minY: s10, width: r10, height: a10 } = e10;
    return ry([i10, s10], [r10, a10], t10, n10);
  }
  function rI(e10, t10) {
    var n10, i10;
    return n10 = [t10.minX, t10.minY], i10 = [t10.width, t10.height], rh(n10, i10).reduce((t11, [n11, [i11, s10]]) => {
      let r10 = rb(i11, s10, e10);
      return r10.didIntersect && t11.push(rc(n11, ...r10.points)), t11;
    }, []).filter((e11) => e11.didIntersect);
  }
  function rw(e10, t10, n10, i10 = (e11) => e11) {
    return e10 * i10(0.5 - t10 * (0.5 - n10));
  }
  function rk(e10, t10) {
    return [e10[0] + t10[0], e10[1] + t10[1]];
  }
  function rE(e10, t10) {
    return [e10[0] - t10[0], e10[1] - t10[1]];
  }
  function rx(e10, t10) {
    return [e10[0] * t10, e10[1] * t10];
  }
  function rP(e10) {
    return [e10[1], -e10[0]];
  }
  function rC(e10, t10) {
    return e10[0] * t10[0] + e10[1] * t10[1];
  }
  function rB(e10, t10) {
    var n10;
    return (n10 = rE(e10, t10))[0] * n10[0] + n10[1] * n10[1];
  }
  function rM(e10) {
    var t10;
    return t10 = Math.hypot(e10[0], e10[1]), [e10[0] / t10, e10[1] / t10];
  }
  function rT(e10, t10, n10) {
    let i10 = Math.sin(n10), s10 = Math.cos(n10), r10 = e10[0] - t10[0], a10 = e10[1] - t10[1];
    return [r10 * s10 - a10 * i10 + t10[0], r10 * i10 + a10 * s10 + t10[1]];
  }
  function r_(e10, t10, n10) {
    return rk(e10, rx(rE(t10, e10), n10));
  }
  var { min: rA, PI: rO } = Math, rD = rO + 1e-4;
  function rR(e10, t10 = {}) {
    var n10, i10;
    let { size: s10 = 16, smoothing: r10 = 0.5, thinning: a10 = 0.5, simulatePressure: o10 = true, easing: l10 = (e11) => e11, start: d2 = {}, end: c2 = {}, last: h2 = false } = t10, { cap: u2 = true, easing: p2 = (e11) => e11 * (2 - e11) } = d2, { cap: g2 = true, easing: m2 = (e11) => --e11 * e11 * e11 + 1 } = c2;
    if (0 === e10.length || s10 <= 0) return [];
    let f2 = e10[e10.length - 1].runningLength, v2 = false === d2.taper ? 0 : true === d2.taper ? Math.max(s10, f2) : d2.taper, b2 = false === c2.taper ? 0 : true === c2.taper ? Math.max(s10, f2) : c2.taper, y2 = Math.pow(s10 * r10, 2), S2 = [], I2 = [], w2 = e10.slice(0, 10).reduce((e11, t11) => {
      let n11 = t11.pressure;
      if (o10) {
        let i11 = rA(1, t11.distance / s10), r11 = rA(1, 1 - i11);
        n11 = rA(1, e11 + 0.275 * i11 * (r11 - e11));
      }
      return (e11 + n11) / 2;
    }, e10[0].pressure), k2 = rw(s10, a10, e10[e10.length - 1].pressure, l10), E2, x2 = e10[0].vector, P2 = e10[0].point, C2 = P2, B2 = P2, M2 = C2, T2 = false;
    for (let t11 = 0; t11 < e10.length; t11++) {
      let { pressure: n11 } = e10[t11], { point: i11, vector: r11, distance: d3, runningLength: c3 } = e10[t11];
      if (t11 < e10.length - 1 && f2 - c3 < 3) continue;
      if (a10) {
        if (o10) {
          let e11 = rA(1, d3 / s10), t12 = rA(1, 1 - e11);
          n11 = rA(1, w2 + 0.275 * e11 * (t12 - w2));
        }
        k2 = rw(s10, a10, n11, l10);
      } else k2 = s10 / 2;
      void 0 === E2 && (E2 = k2), k2 = Math.max(0.01, k2 * Math.min(c3 < v2 ? p2(c3 / v2) : 1, f2 - c3 < b2 ? m2((f2 - c3) / b2) : 1));
      let h3 = (t11 < e10.length - 1 ? e10[t11 + 1] : e10[t11]).vector, u3 = t11 < e10.length - 1 ? rC(r11, h3) : 1, g3 = 0 > rC(r11, x2) && !T2, _3 = null !== u3 && u3 < 0;
      if (g3 || _3) {
        let e11 = rx(rP(x2), k2);
        for (let t12 = 1 / 13, n12 = 0; n12 <= 1; n12 += t12) B2 = rT(rE(i11, e11), i11, rD * n12), S2.push(B2), M2 = rT(rk(i11, e11), i11, -(rD * n12)), I2.push(M2);
        P2 = B2, C2 = M2, _3 && (T2 = true);
        continue;
      }
      if (T2 = false, t11 === e10.length - 1) {
        let e11 = rx(rP(r11), k2);
        S2.push(rE(i11, e11)), I2.push(rk(i11, e11));
        continue;
      }
      let A3 = rx(rP(r_(h3, r11, u3)), k2);
      B2 = rE(i11, A3), (t11 <= 1 || rB(P2, B2) > y2) && (S2.push(B2), P2 = B2), M2 = rk(i11, A3), (t11 <= 1 || rB(C2, M2) > y2) && (I2.push(M2), C2 = M2), w2 = n11, x2 = r11;
    }
    let _2 = e10[0].point.slice(0, 2), A2 = e10.length > 1 ? e10[e10.length - 1].point.slice(0, 2) : rk(e10[0].point, [1, 1]), O2 = [], D2 = [];
    if (1 === e10.length) {
      if (!(v2 || b2) || h2) {
        let e11 = (n10 = rM(rP(rE(_2, A2))), rk(_2, rx(n10, -(E2 || k2)))), t11 = [];
        for (let n11 = 1 / 13, i11 = n11; i11 <= 1; i11 += n11) t11.push(rT(e11, _2, 2 * rD * i11));
        return t11;
      }
    } else {
      if (!(v2 || b2 && 1 === e10.length)) if (u2) for (let e11 = 1 / 13, t12 = e11; t12 <= 1; t12 += e11) {
        let e12 = rT(I2[0], _2, rD * t12);
        O2.push(e12);
      }
      else {
        let e11 = rE(S2[0], I2[0]), t12 = rx(e11, 0.5), n11 = rx(e11, 0.51);
        O2.push(rE(_2, t12), rE(_2, n11), rk(_2, n11), rk(_2, t12));
      }
      let t11 = rP([-(i10 = e10[e10.length - 1].vector)[0], -i10[1]]);
      if (b2 || v2 && 1 === e10.length) D2.push(A2);
      else if (g2) {
        let e11 = rk(A2, rx(t11, k2));
        for (let t12 = 1 / 29, n11 = t12; n11 < 1; n11 += t12) D2.push(rT(e11, A2, 3 * rD * n11));
      } else D2.push(rk(A2, rx(t11, k2)), rk(A2, rx(t11, 0.99 * k2)), rE(A2, rx(t11, 0.99 * k2)), rE(A2, rx(t11, k2)));
    }
    return S2.concat(D2, I2.reverse(), O2);
  }
  function rj(e10, t10 = {}) {
    var n10, i10, s10;
    let { streamline: r10 = 0.5, size: a10 = 16, last: o10 = false } = t10;
    if (0 === e10.length) return [];
    let l10 = 0.15 + (1 - r10) * 0.85, d2 = Array.isArray(e10[0]) ? e10 : e10.map(({ x: e11, y: t11, pressure: n11 = 0.5 }) => [e11, t11, n11]);
    if (2 === d2.length) {
      let e11 = d2[1];
      d2 = d2.slice(0, -1);
      for (let t11 = 1; t11 < 5; t11++) d2.push(r_(d2[0], e11, t11 / 4));
    }
    1 === d2.length && (d2 = [...d2, [...rk(d2[0], [1, 1]), ...d2[0].slice(2)]]);
    let c2 = [{ point: [d2[0][0], d2[0][1]], pressure: d2[0][2] >= 0 ? d2[0][2] : 0.25, vector: [1, 1], distance: 0, runningLength: 0 }], h2 = false, u2 = 0, p2 = c2[0], g2 = d2.length - 1;
    for (let e11 = 1; e11 < d2.length; e11++) {
      let t11 = o10 && e11 === g2 ? d2[e11].slice(0, 2) : r_(p2.point, d2[e11], l10);
      if (i10 = p2.point, i10[0] === t11[0] && i10[1] === t11[1]) continue;
      let n11 = (s10 = p2.point, Math.hypot(t11[1] - s10[1], t11[0] - s10[0]));
      if (u2 += n11, e11 < g2 && !h2) {
        if (u2 < a10) continue;
        h2 = true;
      }
      p2 = { point: t11, pressure: d2[e11][2] >= 0 ? d2[e11][2] : 0.5, vector: rM(rE(p2.point, t11)), distance: n11, runningLength: u2 }, c2.push(p2);
    }
    return c2[0].vector = (null == (n10 = c2[1]) ? void 0 : n10.vector) || [0, 0], c2;
  }
  var rL = function(e10, t10 = {}) {
    return rR(rj(e10, t10), t10);
  };
  function rz(e10) {
    return new Promise((t10, n10) => {
      e10.oncomplete = e10.onsuccess = () => t10(e10.result), e10.onabort = e10.onerror = () => n10(e10.error);
    });
  }
  function rH() {
    var e10;
    let n10, i10;
    return t || (e10 = "keyval", (n10 = indexedDB.open("keyval-store")).onupgradeneeded = () => n10.result.createObjectStore(e10), i10 = rz(n10), t = (t10, n11) => i10.then((i11) => n11(i11.transaction(e10, t10).objectStore(e10)))), t;
  }
  function rF(e10, t10 = rH()) {
    return t10("readonly", (t11) => rz(t11.get(e10)));
  }
  function rN(e10, t10, n10 = rH()) {
    return n10("readwrite", (n11) => (n11.put(t10, e10), rz(n11.transaction)));
  }
  let rU = (e10) => {
    let t10, n10 = /* @__PURE__ */ new Set(), i10 = (e11, i11) => {
      let s11 = "function" == typeof e11 ? e11(t10) : e11;
      if (s11 !== t10) {
        let e12 = t10;
        t10 = (null != i11 ? i11 : "object" != typeof s11) ? s11 : Object.assign({}, t10, s11), n10.forEach((n11) => n11(t10, e12));
      }
    }, s10 = () => t10, r10 = { setState: i10, getState: s10, subscribe: (e11) => (n10.add(e11), () => n10.delete(e11)), destroy: () => n10.clear() };
    return t10 = e10(i10, s10, r10), r10;
  }, rK = (e10) => e10 ? rU(e10) : rU, { useSyncExternalStoreWithSelector: rX } = e.i(978334).default, r$ = (e10) => {
    let t10 = "function" == typeof e10 ? rK(e10) : e10, n10 = (e11, n11) => (function(e12, t11 = e12.getState, n12) {
      let i10 = rX(e12.subscribe, e12.getState, e12.getServerState || e12.getState, t11, n12);
      return (0, B.useDebugValue)(i10), i10;
    })(t10, e11, n11);
    return Object.assign(n10, t10), n10;
  }, rG = (() => {
    if ("u" < typeof self) return false;
    if ("top" in self && self !== top) try {
      top;
    } catch (e10) {
    }
    else if ("showOpenFilePicker" in self) return "showOpenFilePicker";
    return false;
  })(), rY = rG ? Promise.resolve().then(function() {
    return r1;
  }) : Promise.resolve().then(function() {
    return r7;
  });
  async function rW(...e10) {
    return (await rY).default(...e10);
  }
  let rV = rG ? Promise.resolve().then(function() {
    return r8;
  }) : Promise.resolve().then(function() {
    return at;
  });
  async function rZ(...e10) {
    return (await rV).default(...e10);
  }
  let rq = rG ? Promise.resolve().then(function() {
    return r4;
  }) : Promise.resolve().then(function() {
    return ai;
  });
  async function rJ(...e10) {
    return (await rq).default(...e10);
  }
  let rQ = async (e10) => {
    let t10 = await e10.getFile();
    return t10.handle = e10, t10;
  };
  var r0 = async (e10 = [{}]) => {
    Array.isArray(e10) || (e10 = [e10]);
    let t10 = [];
    e10.forEach((e11, n11) => {
      t10[n11] = { description: e11.description || "Files", accept: {} }, e11.mimeTypes ? e11.mimeTypes.map((i11) => {
        t10[n11].accept[i11] = e11.extensions || [];
      }) : t10[n11].accept["*/*"] = e11.extensions || [];
    });
    let n10 = await window.showOpenFilePicker({ id: e10[0].id, startIn: e10[0].startIn, types: t10, multiple: e10[0].multiple || false, excludeAcceptAllOption: e10[0].excludeAcceptAllOption || false }), i10 = await Promise.all(n10.map(rQ));
    return e10[0].multiple ? i10 : i10[0];
  }, r1 = { __proto__: null, default: r0 };
  function r2(e10) {
    function t10(e11) {
      if (Object(e11) !== e11) return Promise.reject(TypeError(e11 + " is not an object."));
      var t11 = e11.done;
      return Promise.resolve(e11.value).then(function(e12) {
        return { value: e12, done: t11 };
      });
    }
    return (r2 = function(e11) {
      this.s = e11, this.n = e11.next;
    }).prototype = { s: null, n: null, next: function() {
      return t10(this.n.apply(this.s, arguments));
    }, return: function(e11) {
      var n10 = this.s.return;
      return void 0 === n10 ? Promise.resolve({ value: e11, done: true }) : t10(n10.apply(this.s, arguments));
    }, throw: function(e11) {
      var n10 = this.s.return;
      return void 0 === n10 ? Promise.reject(e11) : t10(n10.apply(this.s, arguments));
    } }, new r2(e10);
  }
  let r5 = async (e10, t10, n10 = e10.name, i10) => {
    let s10 = [], r10 = [];
    var a10, o10 = false, l10 = false;
    try {
      for (var d2, c2 = (function(e11) {
        var t11, n11, i11, s11 = 2;
        for ("u" > typeof Symbol && (n11 = Symbol.asyncIterator, i11 = Symbol.iterator); s11--; ) {
          if (n11 && null != (t11 = e11[n11])) return t11.call(e11);
          if (i11 && null != (t11 = e11[i11])) return new r2(t11.call(e11));
          n11 = "@@asyncIterator", i11 = "@@iterator";
        }
        throw TypeError("Object is not async iterable");
      })(e10.values()); o10 = !(d2 = await c2.next()).done; o10 = false) {
        let a11 = d2.value, o11 = `${n10}/${a11.name}`;
        "file" === a11.kind ? r10.push(a11.getFile().then((t11) => (t11.directoryHandle = e10, t11.handle = a11, Object.defineProperty(t11, "webkitRelativePath", { configurable: true, enumerable: true, get: () => o11 })))) : "directory" !== a11.kind || !t10 || i10 && i10(a11) || s10.push(r5(a11, t10, o11, i10));
      }
    } catch (e11) {
      l10 = true, a10 = e11;
    } finally {
      try {
        o10 && null != c2.return && await c2.return();
      } finally {
        if (l10) throw a10;
      }
    }
    return [...(await Promise.all(s10)).flat(), ...await Promise.all(r10)];
  };
  var r3 = async (e10 = {}) => (e10.recursive = e10.recursive || false, e10.mode = e10.mode || "read", r5(await window.showDirectoryPicker({ id: e10.id, startIn: e10.startIn, mode: e10.mode }), e10.recursive, void 0, e10.skipDirectory)), r8 = { __proto__: null, default: r3 }, r6 = async (e10, t10 = [{}], n10 = null, i10 = false, s10 = null) => {
    Array.isArray(t10) || (t10 = [t10]), t10[0].fileName = t10[0].fileName || "Untitled";
    let r10 = [], a10 = null;
    if (e10 instanceof Blob && e10.type ? a10 = e10.type : e10.headers && e10.headers.get("content-type") && (a10 = e10.headers.get("content-type")), t10.forEach((e11, t11) => {
      r10[t11] = { description: e11.description || "Files", accept: {} }, e11.mimeTypes ? (0 === t11 && a10 && e11.mimeTypes.push(a10), e11.mimeTypes.map((n11) => {
        r10[t11].accept[n11] = e11.extensions || [];
      })) : a10 ? r10[t11].accept[a10] = e11.extensions || [] : r10[t11].accept["*/*"] = e11.extensions || [];
    }), n10) try {
      await n10.getFile();
    } catch (e11) {
      if (n10 = null, i10) throw e11;
    }
    let o10 = n10 || await window.showSaveFilePicker({ suggestedName: t10[0].fileName, id: t10[0].id, startIn: t10[0].startIn, types: r10, excludeAcceptAllOption: t10[0].excludeAcceptAllOption || false });
    !n10 && s10 && s10(o10);
    let l10 = await o10.createWritable();
    if ("stream" in e10) {
      let t11 = e10.stream();
      return await t11.pipeTo(l10), o10;
    }
    return "body" in e10 ? await e10.body.pipeTo(l10) : (await l10.write(await e10), await l10.close()), o10;
  }, r4 = { __proto__: null, default: r6 }, r9 = async (e10 = [{}]) => (Array.isArray(e10) || (e10 = [e10]), new Promise((t10, n10) => {
    let i10 = document.createElement("input");
    i10.type = "file";
    let s10 = [...e10.map((e11) => e11.mimeTypes || []), ...e10.map((e11) => e11.extensions || [])].join();
    i10.multiple = e10[0].multiple || false, i10.accept = s10 || "", i10.style.display = "none", document.body.append(i10);
    let r10 = (e11) => {
      "function" == typeof a10 && a10(), t10(e11);
    }, a10 = e10[0].legacySetup && e10[0].legacySetup(r10, () => a10(n10), i10), o10 = () => {
      window.removeEventListener("focus", o10), i10.remove();
    };
    i10.addEventListener("click", () => {
      window.addEventListener("focus", o10);
    }), i10.addEventListener("change", () => {
      window.removeEventListener("focus", o10), i10.remove(), r10(i10.multiple ? Array.from(i10.files) : i10.files[0]);
    }), i10.click();
  })), r7 = { __proto__: null, default: r9 }, ae = async (e10 = [{}]) => (Array.isArray(e10) || (e10 = [e10]), e10[0].recursive = e10[0].recursive || false, new Promise((t10, n10) => {
    let i10 = document.createElement("input");
    i10.type = "file", i10.webkitdirectory = true;
    let s10 = (e11) => {
      "function" == typeof r10 && r10(), t10(e11);
    }, r10 = e10[0].legacySetup && e10[0].legacySetup(s10, () => r10(n10), i10);
    i10.addEventListener("change", () => {
      let t11 = Array.from(i10.files);
      e10[0].recursive ? e10[0].recursive && e10[0].skipDirectory && (t11 = t11.filter((t12) => t12.webkitRelativePath.split("/").every((t13) => !e10[0].skipDirectory({ name: t13, kind: "directory" })))) : t11 = t11.filter((e11) => 2 === e11.webkitRelativePath.split("/").length), s10(t11);
    }), i10.click();
  })), at = { __proto__: null, default: ae }, an = async (e10, t10 = {}) => {
    Array.isArray(t10) && (t10 = t10[0]);
    let n10 = document.createElement("a"), i10 = e10;
    "body" in e10 && (i10 = await (async function(e11, t11) {
      let n11 = e11.getReader(), i11 = new Response(new ReadableStream({ start: (e12) => (async function t12() {
        return n11.read().then(({ done: n12, value: i12 }) => {
          if (!n12) return e12.enqueue(i12), t12();
          e12.close();
        });
      })() })), s11 = await i11.blob();
      return n11.releaseLock(), new Blob([s11], { type: t11 });
    })(e10.body, e10.headers.get("content-type"))), n10.download = t10.fileName || "Untitled", n10.href = URL.createObjectURL(await i10);
    let s10 = () => {
      "function" == typeof r10 && r10();
    }, r10 = t10.legacySetup && t10.legacySetup(s10, () => r10(), n10);
    return n10.addEventListener("click", () => {
      setTimeout(() => URL.revokeObjectURL(n10.href), 3e4), s10();
    }), n10.click(), null;
  }, ai = { __proto__: null, default: an };
  e.s(["directoryOpen", 0, rZ, "directoryOpenLegacy", 0, ae, "directoryOpenModern", 0, r3, "fileOpen", 0, rW, "fileOpenLegacy", 0, r9, "fileOpenModern", 0, r0, "fileSave", 0, rJ, "fileSaveLegacy", 0, an, "fileSaveModern", 0, r6, "supported", 0, rG], 849333);
  var as = e.i(849333), ar = Object.defineProperty, aa = Object.defineProperties, ao = Object.getOwnPropertyDescriptor, al = Object.getOwnPropertyDescriptors, ad = Object.getOwnPropertyNames, ac = Object.getOwnPropertySymbols, ah = Object.prototype.hasOwnProperty, au = Object.prototype.propertyIsEnumerable, ap = (e10, t10, n10) => t10 in e10 ? ar(e10, t10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[t10] = n10, ag = (e10, t10) => {
    for (var n10 in t10 || (t10 = {})) ah.call(t10, n10) && ap(e10, n10, t10[n10]);
    if (ac) for (var n10 of ac(t10)) au.call(t10, n10) && ap(e10, n10, t10[n10]);
    return e10;
  }, am = (e10, t10) => aa(e10, al(t10)), af = (e10, t10) => {
    for (var n10 in t10) ar(e10, n10, { get: t10[n10], enumerable: true });
  }, av = (e10, t10, n10) => (ap(e10, "symbol" != typeof t10 ? t10 + "" : t10, n10), n10), ab = (e10, t10, n10) => new Promise((i10, s10) => {
    var r10 = (e11) => {
      try {
        o10(n10.next(e11));
      } catch (e12) {
        s10(e12);
      }
    }, a10 = (e11) => {
      try {
        o10(n10.throw(e11));
      } catch (e12) {
        s10(e12);
      }
    }, o10 = (e11) => e11.done ? i10(e11.value) : Promise.resolve(e11.value).then(r10, a10);
    o10((n10 = n10.apply(e10, t10)).next());
  }), ay = class {
    constructor() {
      av(this, "onPinchStart"), av(this, "onPinchEnd"), av(this, "onPinch"), av(this, "onKeyDown"), av(this, "onKeyUp"), av(this, "onPointerMove"), av(this, "onPointerUp"), av(this, "onPan"), av(this, "onZoom"), av(this, "onPointerDown"), av(this, "onPointCanvas"), av(this, "onDoubleClickCanvas"), av(this, "onRightPointCanvas"), av(this, "onDragCanvas"), av(this, "onReleaseCanvas"), av(this, "onPointShape"), av(this, "onDoubleClickShape"), av(this, "onRightPointShape"), av(this, "onDragShape"), av(this, "onHoverShape"), av(this, "onUnhoverShape"), av(this, "onReleaseShape"), av(this, "onPointBounds"), av(this, "onDoubleClickBounds"), av(this, "onRightPointBounds"), av(this, "onDragBounds"), av(this, "onHoverBounds"), av(this, "onUnhoverBounds"), av(this, "onReleaseBounds"), av(this, "onPointBoundsHandle"), av(this, "onDoubleClickBoundsHandle"), av(this, "onRightPointBoundsHandle"), av(this, "onDragBoundsHandle"), av(this, "onHoverBoundsHandle"), av(this, "onUnhoverBoundsHandle"), av(this, "onReleaseBoundsHandle"), av(this, "onPointHandle"), av(this, "onDoubleClickHandle"), av(this, "onRightPointHandle"), av(this, "onDragHandle"), av(this, "onHoverHandle"), av(this, "onUnhoverHandle"), av(this, "onReleaseHandle"), av(this, "onShapeBlur"), av(this, "onShapeClone");
    }
  }, aS = ((a = aS || {}).Idle = "idle", a.Connecting = "connecting", a.Connected = "connected", a.Disconnected = "disconnected", a), aI = ((o = aI || {}).Transform = "transform", o.Translate = "translate", o.TransformSingle = "transformSingle", o.Brush = "brush", o.Arrow = "arrow", o.Draw = "draw", o.Erase = "erase", o.Rotate = "rotate", o.Handle = "handle", o.Grid = "grid", o.Edit = "edit", o), aw = ((l = aw || {}).Idle = "idle", l.PointingHandle = "pointingHandle", l.PointingBounds = "pointingBounds", l.PointingBoundsHandle = "pointingBoundsHandle", l.TranslatingLabel = "translatingLabel", l.TranslatingHandle = "translatingHandle", l.Translating = "translating", l.Transforming = "transforming", l.Rotating = "rotating", l.Pinching = "pinching", l.Brushing = "brushing", l.Creating = "creating", l.EditingText = "editing-text", l), ak = ((d = ak || {}).Backward = "backward", d.Forward = "forward", d.ToFront = "toFront", d.ToBack = "toBack", d), aE = ((c = aE || {}).Top = "top", c.CenterVertical = "centerVertical", c.Bottom = "bottom", c.Left = "left", c.CenterHorizontal = "centerHorizontal", c.Right = "right", c), ax = ((h = ax || {}).Horizontal = "horizontal", h.Vertical = "vertical", h), aP = ((u = aP || {}).Horizontal = "horizontal", u.Vertical = "vertical", u), aC = ((p = aC || {}).Horizontal = "horizontal", p.Vertical = "vertical", p), aB = ((g = aB || {}).Sticky = "sticky", g.Ellipse = "ellipse", g.Rectangle = "rectangle", g.Triangle = "triangle", g.Draw = "draw", g.Arrow = "arrow", g.Line = "line", g.Text = "text", g.Group = "group", g.Image = "image", g.Video = "video", g), aM = ((m = aM || {}).Arrow = "arrow", m), aT = ((f = aT || {}).White = "white", f.LightGray = "lightGray", f.Gray = "gray", f.Black = "black", f.Green = "green", f.Cyan = "cyan", f.Blue = "blue", f.Indigo = "indigo", f.Violet = "violet", f.Red = "red", f.Orange = "orange", f.Yellow = "yellow", f), a_ = ((v = a_ || {}).Small = "small", v.Medium = "medium", v.Large = "large", v), aA = ((b = aA || {}).Draw = "draw", b.Solid = "solid", b.Dashed = "dashed", b.Dotted = "dotted", b), aO = ((y = aO || {}).Small = "small", y.Medium = "medium", y.Large = "large", y.ExtraLarge = "extraLarge", y), aD = ((S = aD || {}).Start = "start", S.Middle = "middle", S.End = "end", S.Justify = "justify", S), aR = ((I = aR || {}).Script = "script", I.Sans = "sans", I.Serif = "serif", I.Mono = "mono", I), aj = ((w = aj || {}).Image = "image", w.Video = "video", w), aL = ((k = aL || {}).PNG = "png", k.JPG = "jpeg", k.WEBP = "webp", k.SVG = "svg", k.JSON = "json", k), az = ((E = az || {}).Transparent = "transparent", E.Auto = "auto", E.Light = "light", E.Dark = "dark", E), aH = /* @__PURE__ */ new Map(), aF = "tldraw-fonts", aN = `
@import url('https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Source+Code+Pro&family=Source+Sans+Pro&family=Crimson+Pro&display=block');

@font-face {
  font-family: 'Recursive';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImKsvxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
    format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: 'Recursive';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImKsvxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
    format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: 'Recursive Mono';
  font-style: normal;
  font-weight: 420;
  font-display: swap;
  src: url(https://fonts.gstatic.com/s/recursive/v23/8vI-7wMr0mhh-RQChyHEH06TlXhq_gukbYrFMk1QuAIcyEwG_X-dpEfaE5YaERmK-CImqvTxvU-MXGX2fSqasNfUlTGZnI14ZeY.woff2)
    format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
`, aU = B.createContext({});
  function aK() {
    return B.useContext(aU);
  }
  var aX = B.createContext({}), a$ = { "style.menu.color": "Color", "style.menu.fill": "Fill", "style.menu.dash": "Dash", "style.menu.size": "Size", "style.menu.keep.open": "Keep Open", "style.menu.font": "Font", "style.menu.align": "Align", styles: "Styles", "zoom.in": "Zoom In", "zoom.out": "Zoom Out", to: "To", "menu.tools": "Tools", "menu.transform": "Transform", "menu.file": "File", "menu.edit": "Edit", "menu.view": "View", "menu.preferences": "Preferences", "menu.sign.in": "Sign In", "menu.sign.out": "Sign Out", "become.a.sponsor": "Become a Sponsor", "zoom.to.content": "Back to content", "zoom.to.selection": "Zoom to Selection", "zoom.to.fit": "Zoom to Fit", "zoom.to": "Zoom to", "preferences.dark.mode": "Dark Mode", "preferences.focus.mode": "Focus Mode", "preferences.debug.mode": "Debug Mode", "preferences.show.grid": "Show Grid", "preferences.use.cad.selection": "Use CAD Selection", "preferences.keep.stylemenu.open": "Keep Style Menu Open", "preferences.always.show.snaps": "Always Show Snaps", "preferences.rotate.handles": "Rotate Handles", "preferences.binding.handles": "Binding Handles", "preferences.clone.handles": "Clone Handles", undo: "Undo", redo: "Redo", cut: "Cut", copy: "Copy", paste: "Paste", "copy.as": "Copy As", "export.as": "Export As", "select.all": "Select All", "select.none": "Select None", delete: "Delete", "new.project": "New Project", open: "Open", save: "Save", "save.as": "Save As", "upload.media": "Upload Media", "create.page": "Create Page", "new.page": "New Page", "page.name": "Page Name", duplicate: "Duplicate", cancel: "Cancel", "copy.invite.link": "Copy Invite Link", "copy.readonly.link": "Copy ReadOnly Link", "create.multiplayer.project": "Create a Multiplayer Project", "copy.multiplayer.project": "Copy to Multiplayer Project", select: "Select", eraser: "Eraser", draw: "Draw", arrow: "Arrow", text: "Text", sticky: "Sticky", rectangle: "Rectangle", ellipse: "Ellipse", triangle: "Triangle", line: "Line", rotate: "Rotate", "lock.aspect.ratio": "Lock Aspect Ratio", "unlock.aspect.ratio": "Unlock Aspect Ratio", group: "Group", ungroup: "Ungroup", "move.to.back": "Move to Back", "move.backward": "Move Backward", "move.forward": "Move Forward", "move.to.front": "Move to Front", "reset.angle": "Reset Angle", lock: "Lock", unlock: "Unlock", "align.distribute": "Align / Distribute", "move.to.page": "Move to Page", "flip.horizontal": "Flip Horizontal", "flip.vertical": "Flip Vertical", move: "Move", "to.front": "To Front", forward: "Forward", backward: "Backward", back: "To Back", language: "Language", "translation.link": "Learn More", "dock.position": "Dock Position", bottom: "Bottom", left: "Left", right: "Right", top: "Top", page: "Page", "keyboard.shortcuts": "Keyboard shortcuts", search: "Search", loading: "Loading{dots}", "export.background": "Export Background", transparent: "Transparent", auto: "Auto", light: "Light", dark: "Dark", github: "Github", twitter: "Twitter", discord: "Discord", image: "Image", "align.left": "Align Left", "align.center.x": "Align Horizontal Center", "align.right": "Align Right", "align.top": "Align Top", "align.center.y": "Align Vertical Center", "align.bottom": "Align Bottom", "distribute.x": "Distribute Horizontal", "distribute.y": "Distribute Vertical", "stretch.x": "Stretch Horizontal", "stretch.y": "Stretch Vertical", "dialog.save.firsttime": "Do you want to save your current project?", "dialog.save.again": "Do you want to save changes to your current project?", "dialog.cancel": "Cancel", "dialog.no": "No", "dialog.yes": "Yes", "enter.file.name": "Enter file name" }, aG = [{ locale: "ar", label: "\u0639\u0631\u0628\u064A", messages: { "style.menu.color": "\u0627\u0644\u0644\u0648\u0646", "style.menu.fill": "\u064A\u0645\u0644\u0623", "style.menu.dash": "\u0645\u062A\u0642\u0637\u0639", "style.menu.size": "\u062D\u062C\u0645", "style.menu.keep.open": "\u062A\u0628\u0642\u0649 \u0645\u0641\u062A\u0648\u062D\u0629", "style.menu.font": "\u0627\u0644\u062E\u0637", "style.menu.align": "\u0645\u062D\u0627\u0630\u0627\u0629", styles: "\u0627\u0644\u0623\u0646\u0645\u0627\u0637", "zoom.in": "\u062A\u0643\u0628\u064A\u0631", "zoom.out": "\u062A\u0635\u063A\u064A\u0631", to: "\u0625\u0644\u0649", "menu.tools": "\u0623\u062F\u0648\u0627\u062A", "menu.transform": "\u0627\u0644\u062A\u062D\u0648\u064A\u0644\u0627\u062A", "menu.file": "\u0645\u0644\u0641", "menu.edit": "\u062A\u062D\u0631\u064A\u0631", "menu.view": "\u0645\u0639\u0627\u064A\u0646\u0629", "menu.preferences": "\u0627\u0644\u062A\u0641\u0636\u064A\u0644\u0627\u062A", "menu.sign.in": "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644", "menu.sign.out": "\u062E\u0631\u0648\u062C", "become.a.sponsor": "\u0643\u0646 \u0631\u0627\u0639\u064A\u0627\u064B", "zoom.to.content": "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062D\u062A\u0648\u0649", "zoom.to.selection": "\u062A\u0643\u0628\u064A\u0631 \u0644\u0644\u062A\u062D\u062F\u064A\u062F", "zoom.to.fit": "\u062A\u0643\u0628\u064A\u0631 \u0644\u062A\u0646\u0627\u0633\u0628", "zoom.to": "\u062A\u0643\u0628\u064A\u0631 \u0625\u0644\u0649", "preferences.dark.mode": "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646", "preferences.focus.mode": "\u0648\u0636\u0639 \u0627\u0644\u062A\u0631\u0643\u064A\u0632", "preferences.debug.mode": "\u0648\u0636\u0639 \u0627\u0644\u062A\u0635\u062D\u064A\u062D", "preferences.show.grid": "\u0627\u0638\u0647\u0631 \u0627\u0644\u0634\u0628\u0643\u0629", "preferences.use.cad.selection": "\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u062A\u062D\u062F\u064A\u062F CAD", "preferences.keep.stylemenu.open": "\u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0646\u0645\u0637 \u0645\u0641\u062A\u0648\u062D\u0629", "preferences.always.show.snaps": "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0644\u0642\u0637\u0627\u062A \u062F\u0627\u0626\u0645\u064B\u0627", "preferences.rotate.handles": "\u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0645\u0642\u0627\u0628\u0636", "preferences.binding.handles": "\u0645\u0642\u0627\u0628\u0636 \u0645\u0644\u0632\u0645\u0629", "preferences.clone.handles": "\u0645\u0642\u0627\u0628\u0636 \u0627\u0633\u062A\u0646\u0633\u0627\u062E", undo: "\u0627\u0644\u063A\u0627\u0621", redo: "\u0625\u0639\u0627\u062F\u0629", cut: "\u0642\u0637\u0639", copy: "\u0646\u0633\u062D", paste: "\u0644\u0635\u0642", "copy.as": "\u0646\u0633\u062E \u0627\u0644\u0649", "export.as": "\u0635\u062F\u0631 \u0627\u0644\u0649", "select.all": "\u0627\u062E\u062A\u0631 \u0627\u0644\u0643\u0644", "select.none": "\u0644\u0627 \u062A\u062E\u062A\u0631 \u0634\u064A\u0621", delete: "\u062D\u0630\u0641", "new.project": "\u0645\u0634\u0631\u0648\u0639 \u062C\u062F\u064A\u062F", open: "\u0641\u062A\u062D", save: "\u062D\u0641\u0638", "save.as": "\u062D\u0641\u0638 \u0628\u0627\u0633\u0645", "upload.media": "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0648\u0633\u0627\u0626\u0637", "create.page": "\u0625\u0646\u0634\u0627\u0621 \u0635\u0641\u062D\u0629", "new.page": "\u0635\u0641\u062D\u0629 \u062C\u062F\u064A\u062F\u0629", "page.name": "\u0627\u0633\u0645 \u0627\u0644\u0635\u0641\u062D\u0629", duplicate: "\u0646\u0633\u062E", cancel: "\u0627\u0644\u063A\u0627\u0621", "copy.invite.link": "\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u062F\u0639\u0648\u0629", "copy.readonly.link": "\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u062F\u0639\u0648\u0629 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0641\u0642\u0637", "create.multiplayer.project": "\u0642\u0645 \u0628\u0625\u0646\u0634\u0627\u0621 \u0645\u0634\u0631\u0648\u0639 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646", "copy.multiplayer.project": "\u0646\u0633\u062E \u0625\u0644\u0649 \u0645\u0634\u0631\u0648\u0639 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646", select: "\u0627\u062E\u062A\u0631", eraser: "\u0645\u0645\u062D\u0627\u0629", draw: "\u0631\u0633\u0645", arrow: "\u0633\u0647\u0645", text: "\u0646\u0635", sticky: "\u0644\u0627\u0635\u0642", rectangle: "\u0645\u0631\u0628\u0639", ellipse: "\u0628\u064A\u0636\u0627\u0648\u064A", triangle: "\u0645\u062B\u0644\u062B", line: "\u062E\u0637", rotate: "\u062F\u0648\u0651\u0631", "lock.aspect.ratio": "\u0642\u0641\u0644 \u0646\u0633\u0628\u0629 \u0627\u0644\u0627\u0628\u0639\u0627\u062F", "unlock.aspect.ratio": "\u0641\u062A\u062D \u0642\u0641\u0644 \u0646\u0633\u0628\u0629 \u0627\u0644\u0627\u0628\u0639\u0627\u062F", group: "\u062C\u0645\u0651\u0639", ungroup: "\u0641\u0643 \u0627\u0644\u062A\u062C\u0645\u0639", "move.to.back": "\u0627\u0646\u062A\u0642\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0644\u0641", "move.backward": "\u062A\u062D\u0631\u064A\u0643 \u0644\u0644\u062E\u0644\u0641", "move.forward": "\u062A\u062D\u0631\u064A\u0643 \u0644\u0644\u0623\u0645\u0627\u0645", "move.to.front": "\u062A\u062D\u0631\u0643 \u0644\u0644\u0623\u0645\u0627\u0645", "reset.angle": "\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0632\u0627\u0648\u064A\u0629", lock: "\u0642\u0641\u0644", unlock: "\u0627\u0644\u063A\u0627\u0621 \u0627\u0644\u0642\u0641\u0644", "move.to.page": "\u0627\u0646\u0642\u0644 \u0625\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629", "flip.horizontal": "\u0627\u0646\u0639\u0643\u0627\u0633 \u0623\u0641\u0642\u064A", "flip.vertical": "\u0627\u0646\u0639\u0643\u0627\u0633 \u0639\u0645\u0648\u062F\u064A", move: "\u062D\u0631\u0651\u0643", "to.front": "\u0644\u0644\u0627\u0645\u0627\u0645", forward: "\u0644\u0644\u062E\u0644\u0641", backward: "\u0644\u0644\u0648\u0631\u0627\u0621", back: "\u062E\u0644\u0641", language: "\u0644\u063A\u0629", "translation.link": "\u0644\u0644\u0645\u0632\u064A\u062F", "dock.position": "\u0645\u0648\u0642\u0639 \u0627\u0644\u0627\u062F\u0648\u0627\u062A", bottom: "\u0627\u0633\u0641\u0644", left: "\u064A\u0633\u0627\u0631", right: "\u064A\u0645\u064A\u0646", top: "\u0623\u0639\u0644\u0649", page: "\u0635\u0641\u062D\u0629", "keyboard.shortcuts": "\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0641\u0627\u062A\u064A\u062D", search: "\u0628\u062D\u062B", loading: "{dots}\u062A\u062D\u0645\u064A\u0644 ", "export.background": "\u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u062E\u0644\u0641\u064A\u0629", transparent: "\u0634\u0640\u0641\u0627\u0641", auto: "\u0630\u0627\u062A\u064A", light: "\u062E\u0641\u064A\u0641", dark: "\u063A\u0627\u0645\u0642" } }, { locale: "da", label: "Danish", messages: { "style.menu.color": "Farve", "style.menu.fill": "Fyld", "style.menu.dash": "Streg", "style.menu.size": "St\xF8rrelse", "style.menu.keep.open": "Hold \xE5ben", "style.menu.font": "Skrifttype", "style.menu.align": "Juster", styles: "Format", "zoom.in": "Zoom ind", "zoom.out": "Zoom ud", to: "til", "menu.file": "Fil", "menu.edit": "Rediger", "menu.view": "Vis", "menu.preferences": "Indstillinger", "menu.sign.in": "Log ind", "menu.sign.out": "Log ud", "become.a.sponsor": "Bliv sponsor", "zoom.to.selection": "Zoom til valgte", "zoom.to.fit": "Zoom til l\xE6rred", "zoom.to": "Zoom til", "preferences.dark.mode": "M\xF8rkt udseende", "preferences.focus.mode": "Fokus tilstand", "preferences.debug.mode": "Debug tilstand", "preferences.show.grid": "Vis net", "preferences.use.cad.selection": "Brug CAD udv\xE6lgelse", "preferences.keep.stylemenu.open": "Hold formatmenuen \xE5ben", "preferences.always.show.snaps": "Vis altid snaps", "preferences.rotate.handles": "Roteringsh\xE5ndtag", "preferences.binding.handles": "Bindingsh\xE5ndtag", "preferences.clone.handles": "Kloningsh\xE5ndtag", undo: "Fortryd", redo: "Gentag", cut: "Klip", copy: "Kopier", paste: "Inds\xE6t", "copy.as": "Kopier som", "export.as": "Eksporter som", "select.all": "V\xE6lg alt", "select.none": "Frav\xE6lg alt", delete: "Slet", "new.project": "Nyt projekt", open: "\xC5ben", save: "Gem", "save.as": "Gem som", "upload.media": "Upload medie", "create.page": "Opret side", "new.page": "Ny side", "page.name": "Sidenavn", duplicate: "Dupliker", cancel: "Fortryd", "copy.invite.link": "Kopier invitationslink", "create.multiplayer.project": "Opret multiplayer projekt", "copy.multiplayer.project": "Kopier til multiplayer projekt", select: "V\xE6lg", eraser: "Viskel\xE6der", draw: "Tegn", arrow: "Pil", text: "Tekst", sticky: "Note", rectangle: "Rektangel", ellipse: "Ellipse", triangle: "Trekant", line: "Linje", rotate: "Roter", "lock.aspect.ratio": "L\xE5s billedformat", "unlock.aspect.ratio": "Frig\xF8r billedformat", group: "Grupper", ungroup: "Opdel gruppe", "move.to.back": "Placer bagerst", "move.backward": "Flyt tilbage", "move.forward": "Flyt frem", "move.to.front": "L\xE6g forrest", "reset.angle": "Nulstil vinkel", lock: "L\xE5s", unlock: "L\xE5s op", "move.to.page": "Flyt til side", "flip.horizontal": "Vend vandret", "flip.vertical": "Vend lodret", move: "Flyt", "to.front": "Forrest", forward: "Frem", backward: "Tilbage", back: "Bagerst", language: "Sprog" } }, { locale: "de", label: "Deutsch", messages: { "style.menu.color": "Farbe", "style.menu.fill": "F\xFCllen", "style.menu.dash": "Strich", "style.menu.size": "Gr\xF6\xDFe", "style.menu.keep.open": "Offen halten", "style.menu.font": "Schriftart", "style.menu.align": "Ausrichten", styles: "Stile", "zoom.in": "Heranzoomen", "zoom.out": "Herauszoomen", to: "zu", "menu.file": "Datei", "menu.edit": "Bearbeiten", "menu.view": "Ansicht", "menu.preferences": "Pr\xE4ferenzen", "menu.sign.in": "Einloggen", "menu.sign.out": "Ausloggen", "become.a.sponsor": "Sponsor werden", "zoom.to.selection": "Zur Auswahl zoomen", "zoom.to.fit": "Zoom anpassen", "zoom.to": "Zoomen nach", "preferences.dark.mode": "Dunkler Modus", "preferences.focus.mode": "Fokus Modus", "preferences.debug.mode": "Debug Modus", "preferences.show.grid": "Gitter anzeigen", "preferences.use.cad.selection": "CAD Auswahl verwenden", "preferences.keep.stylemenu.open": "Stilmen\xFC offen halten", "preferences.always.show.snaps": "Hilfslinien immer anzeigen", "preferences.rotate.handles": "Rotiergriffe", "preferences.binding.handles": "Bindegriffe", "preferences.clone.handles": "Klongriffe", undo: "R\xFCckg\xE4ngig machen", redo: "Wiederherstellen", cut: "Ausschneiden", copy: "Kopieren", paste: "Einf\xFCgen", "copy.as": "Kopieren als", "export.as": "Exportieren als", "select.all": "Alles ausw\xE4hlen", "select.none": "Nichts ausw\xE4hlen", delete: "L\xF6schen", "new.project": "Neues Projekt", open: "\xD6ffnen", save: "Speichern", "save.as": "Speichern als", "upload.media": "Medien hochladen", "create.page": "Seite erstellen", "new.page": "Neue Seite", "page.name": "Seitenname", duplicate: "Duplizieren", cancel: "Abbrechen", "copy.invite.link": "Einladungslink kopieren", "create.multiplayer.project": "Mehrspielerprojekt kreieren", "copy.multiplayer.project": "In Mehrspielerprojekt kopieren", select: "Ausw\xE4hlen", eraser: "Radierer", draw: "Malen", arrow: "Pfeil", text: "Text", sticky: "Notiz", rectangle: "Rechteck", ellipse: "Ellipse", triangle: "Dreieck", line: "Linie", rotate: "Drehen", "lock.aspect.ratio": "Seitenverh\xE4ltnis sperren", "unlock.aspect.ratio": "Seitenverh\xE4ltnis entsperren", group: "Gruppieren", ungroup: "Gruppierung aufheben", "move.to.back": "Nach Hinten verschieben", "move.backward": "R\xFCckw\xE4rts schieben", "move.forward": "Vorw\xE4rts schieben", "move.to.front": "Nach Vorne verschieben", "reset.angle": "Winkel zur\xFCcksetzen", lock: "Sperren", unlock: "Entsperren", "move.to.page": "Zu Seite verschieben", "flip.horizontal": "Horizontal spiegeln", "flip.vertical": "Vertikal spiegeln", move: "Verschieben", "to.front": "Nach Vorne", forward: "Vorw\xE4rts", backward: "R\xFCckw\xE4rts", back: "Hinten", language: "Sprache" } }, { locale: "en", label: "English", messages: {} }, { locale: "es", label: "Espa\xF1ol", messages: { "style.menu.color": "Color", "style.menu.fill": "Relleno", "style.menu.dash": "L\xEDnea", "style.menu.size": "Tama\xF1o", "style.menu.keep.open": "Mantener abierto", "style.menu.font": "Fuente", "style.menu.align": "Alineaci\xF3n", styles: "Estilos", "zoom.in": "Acercar", "zoom.out": "Alejar", to: "A", "menu.file": "Archivo", "menu.edit": "Editar", "menu.view": "Ver", "menu.preferences": "Preferencias", "menu.sign.in": "Iniciar sesi\xF3n", "menu.sign.out": "Cerrar sesi\xF3n", "become.a.sponsor": "Convi\xE9rtete en patrocinador", "zoom.to.content": "Acercar al contenido", "zoom.to.selection": "Acercar a la selecci\xF3n", "zoom.to.fit": "Ajustar a la ventana", "zoom.to": "Acercar a", "preferences.dark.mode": "Modo oscuro", "preferences.focus.mode": "Modo concentraci\xF3n", "preferences.debug.mode": "Modo depuraci\xF3n", "preferences.show.grid": "Mostrar cuadr\xEDcula", "preferences.use.cad.selection": "Usar selecci\xF3n CAD", "preferences.keep.stylemenu.open": "Mantener men\xFA de estilos abierto", "preferences.always.show.snaps": "Mostrar puntos de ajuste", "preferences.rotate.handles": "Control de rotaci\xF3n", "preferences.binding.handles": "Control de vinculaci\xF3n", "preferences.clone.handles": "Control de clonaci\xF3n", undo: "Deshacer", redo: "Rehacer", cut: "Cortar", copy: "Copiar", paste: "Pegar", "copy.as": "Copiar como", "export.as": "Exportar como", "select.all": "Selecionar todo", "select.none": "Selecionar nada", delete: "Borrar", "new.project": "Nuevo Proyecto", open: "Abrir", save: "Guardar", "save.as": "Guardar como", "upload.media": "Subir medios", "create.page": "Crear p\xE1gina", "new.page": "Nueva p\xE1gina", "page.name": "Nombre de p\xE1gina", duplicate: "Duplicar", cancel: "Cancelar", "copy.invite.link": "Copiar invitaci\xF3n", "copy.readonly.link": "Copiar invitaci\xF3n (solo lectura)", "create.multiplayer.project": "Crear proyecto multijugador", "copy.multiplayer.project": "Copiar proyecto multijugador", select: "Seleccionar", eraser: "Borrador", draw: "Dibujar", arrow: "Flecha", text: "Texto", sticky: "Pegatina", rectangle: "Rect\xE1ngulo", ellipse: "Elipse", triangle: "Tri\xE1ngulo", line: "L\xEDnea", rotate: "Rotar", "lock.aspect.ratio": "Bloquear relaci\xF3n de aspecto", "unlock.aspect.ratio": "Desbloquear relaci\xF3n de aspecto", group: "Agrupar", ungroup: "Desagrupar", "move.to.back": "Mover al fondo", "move.backward": "Mover atr\xE1s", "move.forward": "Mover adelante", "move.to.front": "Mover al frente", "reset.angle": "Restablecer \xE1ngulo", lock: "Bloquear", unlock: "Desbloquear", "move.to.page": "Mover a p\xE1gina", "flip.horizontal": "Voltear horizontalmente", "flip.vertical": "Voltear verticalmente", move: "Mover", "to.front": "Al frente", forward: "Adelante", backward: "Atr\xE1s", back: "Fondo", language: "Idioma", "translation.link": "Saber m\xE1s", "dock.position": "Posici\xF3n del dock", bottom: "Abajo", "keyboard.shortcuts": "Atajos de teclado", loading: "Cargando{dots}", left: "Izquierda", right: "Derecha", top: "Arriba", search: "Buscar", page: "P\xE1gina", image: "Imagen" } }, { locale: "fa", label: "\u0641\u0627\u0631\u0633\u06CC", messages: { "style.menu.color": "\u0631\u0646\u06AF", "style.menu.fill": "\u062A\u0648\u067E\u064F\u0631", "style.menu.dash": "\u062E\u0637\u200C \u0686\u06CC\u0646", "style.menu.size": "\u0627\u0646\u062F\u0627\u0632\u0647", "style.menu.keep.open": "\u0628\u0627\u0632 \u0628\u0627\u0634", "style.menu.font": "\u0641\u0648\u0646\u062A", "style.menu.align": "\u062A\u0631\u0627\u0632", styles: "\u0627\u0633\u062A\u0627\u06CC\u0644\u200C\u0647\u0627", "zoom.in": "\u0632\u0648\u0645 \u062C\u0644\u0648", "zoom.out": "\u0632\u0648\u0645 \u0639\u0642\u0628", to: "\u0628\u0647", "menu.file": "\u0641\u0627\u06CC\u0644", "menu.edit": "\u0648\u06CC\u0631\u0627\u06CC\u0634", "menu.view": "\u0646\u0645\u0627\u06CC\u0634", "menu.preferences": "\u062A\u0646\u0638\u06CC\u0645\u200C\u0647\u0627", "menu.sign.in": "\u0648\u0631\u0648\u062F", "menu.sign.out": "\u062E\u0631\u0648\u062C", "become.a.sponsor": " \u062D\u0627\u0645\u06CC \u0634\u0648", "zoom.to.selection": "\u0646\u0645\u0627\u06CC\u0634 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647\u200C\u0647\u0627", "zoom.to.fit": "\u0646\u0645\u0627\u06CC\u0634 \u06A9\u0644 \u0635\u0641\u062D\u0647", "zoom.to": "\u0632\u0648\u0645 \u0628\u0647 ", "preferences.dark.mode": "\u062D\u0627\u0644\u062A \u0634\u0628", "preferences.focus.mode": "\u062D\u0627\u0644\u062A \u062A\u0645\u0631\u06A9\u0632", "preferences.debug.mode": "\u062D\u0627\u0644\u062A \u0639\u06CC\u0628\u200C\u06CC\u0627\u06CC\u06CC", "preferences.show.grid": "\u0646\u0645\u0627\u06CC\u0634 \u062E\u0637\u0648\u0637 \u0631\u0627\u0647\u0646\u0645\u0627", "preferences.use.cad.selection": "\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u062D\u0627\u0644\u062A \u0627\u0646\u062A\u062E\u0627\u0628\u06CC CAD", "preferences.keep.stylemenu.open": "\u0645\u0646\u0648\u06CC \u0627\u0633\u062A\u0627\u06CC\u0644 \u0628\u0627\u0632 \u0628\u0627\u0634\u0647", "preferences.always.show.snaps": "\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0644\u0628\u0647\u200C\u0647\u0627 \u0631\u0648 \u0646\u0634\u0648\u0646 \u0628\u062F\u0647", "preferences.rotate.handles": "\u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u200C\u0647\u0627\u06CC \u0686\u0631\u062E\u0634 \u0631\u0648 \u0646\u0634\u0648\u0646 \u0628\u062F\u0647", "preferences.binding.handles": "\u062F\u0633\u062A\u0647\u0654 \u0644\u0628\u0647\u200C\u0647\u0627 \u0631\u0648 \u0646\u0634\u0648\u0646 \u0628\u062F\u0647", "preferences.clone.handles": "\u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u200C\u0647\u0627\u06CC \u06A9\u067E\u06CC \u0631\u0648 \u0646\u0634\u0648\u0646 \u0628\u062F\u0647", undo: "\u06CC\u0647 \u0642\u062F\u0645 \u0639\u0642\u0628", redo: "\u06CC\u0647 \u0642\u062F\u0645 \u062C\u0644\u0648", cut: "\u0628\u0631\u06CC\u062F\u0646", copy: "\u06A9\u067E\u06CC", paste: "\u062C\u0627\u06CC\u200C\u06AF\u0630\u0627\u0631\u06CC", "copy.as": "\u06A9\u067E\u06CC \u0628\u0647\u200C\u200C\u0639\u0646\u0648\u0627\u0646", "export.as": "\u062E\u0631\u0648\u062C\u06CC \u0628\u0627 \u0641\u0631\u0645\u062A", "select.all": "\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0645\u0647", "select.none": "\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u06CC\u0686", delete: " \u067E\u0627\u06A9\u200C\u06A9\u0631\u062F\u0646", "new.project": "\u067E\u0631\u0648\u0698\u0647\u0654 \u062A\u0627\u0632\u0647", open: "\u0628\u0627\u0632 \u06A9\u0646", save: "\u0630\u062E\u06CC\u0631\u0647", "save.as": "\u0630\u062E\u06CC\u0631\u0647 \u0628\u0627 \u0627\u0633\u0645", "upload.media": "\u0622\u067E\u0644\u0648\u062F \u0639\u06A9\u0633", "create.page": "\u0633\u0627\u062E\u062A \u0635\u0641\u062D\u0647", "new.page": "\u0635\u0641\u062D\u0647\u0654 \u062A\u0627\u0632\u0647", "page.name": "\u0627\u0633\u0645 \u0635\u0641\u062D\u0647", duplicate: "\u06A9\u067E\u06CC \u062F\u0631\u062C\u0627", cancel: "\u0628\u06CC\u200C\u062E\u06CC\u0627\u0644", "copy.invite.link": "\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9 \u062F\u0639\u0648\u062A", "create.multiplayer.project": "\u0633\u0627\u062E\u062A \u067E\u0631\u0648\u0698\u0647\u0654 \u0686\u0646\u062F\u0646\u0641\u0631\u0647", "copy.multiplayer.project": "\u06A9\u067E\u06CC \u062F\u0631 \u067E\u0631\u0648\u0698\u0647\u0654 \u0686\u0646\u062F\u0646\u0641\u0631\u0647", select: "\u0627\u0646\u062A\u062E\u0627\u0628", eraser: "\u067E\u0627\u06A9\u200C\u06A9\u0646", draw: "\u0631\u0633\u0645", arrow: "\u0641\u0644\u0650\u0634", text: "\u0645\u062A\u0646", sticky: "\u06CC\u0627\u062F\u062F\u0627\u0634\u062A", rectangle: "\u0686\u0627\u0631\u06AF\u0648\u0634", ellipse: "\u06AF\u0631\u062F\u06CC", triangle: "\u0633\u0647\u200C\u06AF\u0648\u0634", line: "\u062E\u0637", rotate: "\u0686\u0631\u062E\u0634", "lock.aspect.ratio": "\u062A\u062B\u0628\u06CC\u062A \u0646\u0633\u0628\u062A \u0627\u0628\u0639\u0627\u062F", "unlock.aspect.ratio": "\u0646\u0633\u0628\u062A \u0627\u0628\u0639\u0627\u062F \u0645\u062A\u063A\u06CC\u0631", group: "\u062C\u0645\u0639 \u06A9\u0646", ungroup: "\u062C\u062F\u0627 \u06A9\u0646", "move.to.back": "\u0628\u0628\u0631 \u0622\u062E\u0631", "move.backward": "\u0628\u0628\u0631 \u0639\u0642\u0628", "move.forward": "\u0628\u0628\u0631 \u0627\u0648\u0644", "move.to.front": "\u0628\u0628\u0631 \u062C\u0644\u0648", "reset.angle": "\u062D\u0630\u0641 \u0686\u0631\u062E\u0634", lock: "\u0642\u0641\u0644\u200C \u06A9\u0646", unlock: "\u0628\u0627\u0632 \u06A9\u0646", "move.to.page": "\u0628\u0628\u0631 \u0628\u0647 \u0635\u0641\u062D\u0647", "flip.horizontal": "\u0628\u0631\u06AF\u0631\u062F\u0648\u0646 \u0627\u0641\u0642\u06CC", "flip.vertical": "\u0628\u0631\u06AF\u0631\u062F\u0648\u0646 \u0639\u0645\u0648\u062F\u06CC", move: "\u062C\u0627\u0628\u0647\u200C\u062C\u0627\u0634 \u06A9\u0646", "to.front": "\u0628\u0647 \u0627\u0648\u0644", forward: "\u0628\u0647 \u062C\u0644\u0648", backward: "\u0628\u0647 \u0639\u0642\u0628", back: "\u0628\u0647 \u0622\u062E\u0631", language: "\u0632\u0628\u0627\u0646" } }, { locale: "fr", label: "Fran\xE7ais", messages: { "style.menu.color": "Couleur", "style.menu.fill": "Remplir", "style.menu.dash": "Bordure", "style.menu.size": "Taille", "style.menu.keep.open": "Toujours afficher le menu", "style.menu.font": "Police", "style.menu.align": "Alignement", styles: "Styles", "zoom.in": "Zoom avant", "zoom.out": "Zoom arri\xE8re", to: "\xC0", "menu.tools": "Outils", "menu.transform": "Transformation", "menu.file": "Fichier", "menu.edit": "\xC9dition", "menu.view": "Afficher", "menu.preferences": "Pr\xE9f\xE9rences", "menu.sign.in": "S'authentifier", "menu.sign.out": "Se d\xE9connecter", "become.a.sponsor": "Devenir un sponsor", "zoom.to.content": "Retour au contenu", "zoom.to.selection": "Ajuster le zoom \xE0 la s\xE9lection", "zoom.to.fit": "Adapter le zoom au contenu", "zoom.to": "R\xE9tablir le zoom \xE0", "preferences.dark.mode": "Mode sombre", "preferences.focus.mode": "Mode focus", "preferences.debug.mode": "Afficher la barre d\xE9veloppeur", "preferences.show.grid": "Afficher la grille", "preferences.use.cad.selection": "Utiliser la s\xE9lection CAD", "preferences.keep.stylemenu.open": "Toujours afficher le menu styles", "preferences.always.show.snaps": "Afficher les rep\xE8res dynamiques", "preferences.rotate.handles": "Manier la rotation", "preferences.binding.handles": "Manier les liaisons", "preferences.clone.handles": "Manier le clonage", undo: "Annuler", redo: "R\xE9tablir", cut: "Couper", copy: "Copier", paste: "Coller", "copy.as": "Copier au format", "export.as": "Exporter au format", "select.all": "Tout s\xE9lectionner", "select.none": "Tout d\xE9s\xE9lectionner", delete: "Supprimer", "new.project": "Nouveau project", open: "Ouvrir", save: "Enregistrer", "save.as": "Enregistrer sous", "upload.media": "Importer un m\xE9dia", "create.page": "Cr\xE9er une page", "new.page": "Nouvelle Page", "page.name": "Nom de la page", duplicate: "Dupliquer", cancel: "Annuler", "copy.invite.link": "Copier le lien d'invitation", "copy.readonly.link": "Copier le lien en lecture seule d'invitation", "create.multiplayer.project": "Cr\xE9er un project multi-joueurs", "copy.multiplayer.project": "Copier dans un projet multi-joueurs", select: "S\xE9lection", eraser: "Gomme", draw: "Crayon", arrow: "Fl\xE8che", text: "Texte", sticky: "Note", rectangle: "Rectangle", ellipse: "Cercle", triangle: "Triangle", line: "Ligne", rotate: "Rotation", "lock.aspect.ratio": "Verrouiller les proportions", "unlock.aspect.ratio": "D\xE9verrouiller les proportions", group: "Grouper", ungroup: "D\xE9grouper", "move.to.back": "D\xE9placer \xE0 l'arri\xE8re-plan", "move.backward": "Reculer d'un plan", "move.forward": "Avancer d'un plan", "move.to.front": "Placer au premier plan", "reset.angle": "R\xE9initialiser la rotation", lock: "Verrouiller", unlock: "D\xE9verrouiller", "align.distribute": "Alignement / R\xE9partion", "move.to.page": "D\xE9placer vers la page", "flip.horizontal": "Retourner horizontalement", "flip.vertical": "Retourner verticalement", move: "Disposition", "to.front": "Placer au premier plan", forward: "Avancer d'un plan", backward: "Reculer d'un plan", back: "D\xE9placer \xE0 l'arri\xE8re-plan", language: "Langage", "translation.link": "En savoir plus", "dock.position": "Position du dock", bottom: "En bas", left: "\xC0 gauche", right: "\xC0 droite", top: "En haut", page: "Page", "keyboard.shortcuts": "Raccourcis clavier", search: "Rechercher", loading: "Chargement{dots}", "export.background": "Couleur d'arri\xE8re-plan de l'export", transparent: "Transparent", auto: "Automatique", light: "Clair", dark: "Sombre" } }, { locale: "he", label: "\u05E2\u05D1\u05E8\u05D9\u05EA", messages: { "style.menu.color": "\u05E6\u05D1\u05E2", "style.menu.fill": "\u05DE\u05DC\u05D0", "style.menu.dash": "\u05D2\u05D1\u05D5\u05DC", "style.menu.size": "\u05D2\u05D5\u05D3\u05DC", "style.menu.keep.open": "\u05D4\u05E9\u05D0\u05E8 \u05E4\u05EA\u05D5\u05D7", "style.menu.font": "\u05D2\u05D5\u05E4\u05DF", "style.menu.align": "\u05D9\u05D9\u05E9\u05D5\u05E8", styles: "\u05E2\u05D9\u05E6\u05D5\u05D1", "zoom.in": "\u05D4\u05D2\u05D3\u05DC \u05EA\u05E6\u05D5\u05D2\u05D4", "zoom.out": "\u05D4\u05E7\u05D8\u05DF \u05EA\u05E6\u05D5\u05D2\u05D4", to: "\u05DC", "menu.file": "\u05E7\u05D5\u05D1\u05E5", "menu.edit": "\u05E2\u05E8\u05D9\u05DB\u05D4", "menu.view": "\u05EA\u05E6\u05D5\u05D2\u05D4", "menu.preferences": "\u05DE\u05D0\u05E4\u05D9\u05D9\u05E0\u05D9\u05DD", "menu.sign.in": "\u05D4\u05D9\u05E8\u05E9\u05DD", "menu.sign.out": "\u05D4\u05EA\u05E0\u05EA\u05E7", "become.a.sponsor": "\u05DE\u05EA\u05DF \u05D7\u05E1\u05D5\u05EA", "zoom.to.selection": "\u05D6\u05D5\u05DD \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4", "zoom.to.fit": "\u05D6\u05D5\u05DD \u05DC\u05D4\u05EA\u05D0\u05DE\u05D4", "zoom.to": "\u05D6\u05D5\u05DD \u05DC", "preferences.dark.mode": "\u05DE\u05E6\u05D1 \u05D7\u05E9\u05D5\u05DA", "preferences.focus.mode": "\u05DE\u05E6\u05D1 \u05E4\u05D5\u05E7\u05D5\u05E1", "preferences.debug.mode": "\u05DE\u05E6\u05D1 \u05D3\u05D9\u05D1\u05D0\u05D2", "preferences.show.grid": "(\u05D2\u05E8\u05D9\u05D3)\u05D4\u05E8\u05D0\u05D4 \u05E8\u05E9\u05EA \u05E2\u05D9\u05DE\u05D5\u05D3", "preferences.use.cad.selection": "\u05E1\u05D9\u05DE\u05D5\u05DF CAD", "preferences.keep.stylemenu.open": "\u05D4\u05E9\u05D0\u05E8 \u05EA\u05E4\u05E8\u05D9\u05D8 \u05E2\u05D9\u05E6\u05D5\u05D1 \u05E4\u05EA\u05D5\u05D7", "preferences.always.show.snaps": "\u05D4\u05E8\u05D0\u05D4 \u05E7\u05D5\u05D5\u05D9 \u05DE\u05EA\u05D0\u05E8", "preferences.rotate.handles": "\u05D4\u05E8\u05D0\u05D4 \u05D9\u05D3\u05D9\u05D5\u05EA \u05E1\u05D9\u05D1\u05D5\u05D1", "preferences.binding.handles": "\u05D4\u05E8\u05D0\u05D4 \u05D9\u05D3\u05D9\u05D5\u05EA \u05E7\u05E9\u05D9\u05E8\u05D4", "preferences.clone.handles": "\u05D4\u05E8\u05D0\u05D4 \u05D9\u05D3\u05D9\u05D5\u05EA \u05E9\u05D9\u05DB\u05E4\u05D5\u05DC", undo: "\u05D1\u05D8\u05DC", redo: "\u05E2\u05E9\u05D4 \u05DE\u05D7\u05D3\u05E9", cut: "\u05D2\u05D6\u05D5\u05E8", copy: "\u05D4\u05E2\u05EA\u05E7", paste: "\u05D4\u05D3\u05D1\u05E7", "copy.as": "\u05D4\u05E2\u05EA\u05E7 \u05DB", "export.as": "\u05D9\u05D9\u05E6\u05D0 \u05DB", "select.all": "\u05D1\u05D7\u05E8 \u05D4\u05DB\u05DC", "select.none": "\u05D1\u05D8\u05DC \u05D1\u05D7\u05D9\u05E8\u05D4", delete: "\u05DE\u05D7\u05E7", "new.project": "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D7\u05D3\u05E9", open: "\u05E4\u05EA\u05D7", save: "\u05E9\u05DE\u05D5\u05E8", "save.as": "\u05E9\u05DE\u05D5\u05E8 \u05DB", "upload.media": "\u05D4\u05E2\u05DC\u05D0\u05EA \u05DE\u05D3\u05D9\u05D4", "create.page": "\u05E6\u05D5\u05E8 \u05D3\u05E3", "new.page": "\u05D3\u05E3 \u05D7\u05D3\u05E9", "page.name": "\u05E9\u05DD \u05D4\u05D3\u05E3", duplicate: "\u05E9\u05DB\u05E4\u05DC", cancel: "\u05D1\u05D8\u05DC", "copy.invite.link": "\u05D4\u05E2\u05EA\u05E7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D6\u05DE\u05E0\u05D4", "create.multiplayer.project": "\u05E6\u05D5\u05E8 \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05E8\u05D1 \u05DE\u05E9\u05EA\u05EA\u05E4\u05D9\u05DD", "copy.multiplayer.project": "\u05D4\u05E2\u05EA\u05E7 \u05DC\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05E8\u05D1 \u05DE\u05E9\u05EA\u05EA\u05E4\u05D9\u05DD", select: "\u05E1\u05DE\u05DF", eraser: "\u05DE\u05D7\u05E7", draw: "\u05E6\u05D9\u05D9\u05E8", arrow: "\u05D7\u05E5", text: "\u05D8\u05E7\u05E1\u05D8", sticky: "\u05D3\u05D1\u05D9\u05E7\u05D9", rectangle: "\u05DE\u05E8\u05D5\u05D1\u05E2", ellipse: "\u05D0\u05DC\u05D9\u05E4\u05E1\u05D4", triangle: "\u05DE\u05E9\u05D5\u05DC\u05E9", line: "\u05E7\u05D5", rotate: "\u05E1\u05D5\u05D1\u05D1", "lock.aspect.ratio": "\u05E0\u05E2\u05DC \u05D9\u05D7\u05E1 \u05E8\u05D5\u05D7\u05D1-\u05D2\u05D5\u05D1\u05D4", "unlock.aspect.ratio": "\u05E9\u05D7\u05E8\u05E8 \u05E0\u05E2\u05D9\u05DC\u05EA \u05D9\u05D7\u05E1 \u05E8\u05D5\u05D7\u05D1-\u05D2\u05D5\u05D1\u05D4", group: "\u05E7\u05D1\u05E5", ungroup: "\u05D1\u05D8\u05DC \u05E7\u05D9\u05D1\u05D5\u05E5", "move.to.back": "\u05D4\u05D1\u05D0 \u05DC\u05EA\u05D7\u05EA\u05D9\u05EA", "move.backward": "\u05D4\u05D6\u05D6 \u05D0\u05D7\u05D5\u05E8\u05D4", "move.forward": "\u05D4\u05D6\u05D6 \u05E7\u05D3\u05D9\u05DE\u05D4", "move.to.front": "\u05D4\u05D1\u05D0 \u05DC\u05D7\u05D6\u05D9\u05EA", "reset.angle": "\u05D0\u05E4\u05E1 \u05D6\u05D5\u05D5\u05D9\u05EA", lock: "\u05E0\u05E2\u05DC", unlock: "\u05E9\u05D7\u05E8\u05E8 \u05E0\u05E2\u05D9\u05DC\u05D4", "move.to.page": "\u05D4\u05D6\u05D6 \u05DC\u05D3\u05E3", "flip.horizontal": "\u05D4\u05E4\u05D5\u05DA \u05D0\u05D5\u05E4\u05E7\u05D9\u05EA", "flip.vertical": "\u05D4\u05E4\u05D5\u05DA \u05D0\u05E0\u05DB\u05D9\u05EA", move: "\u05D4\u05D6\u05D6", "to.front": "\u05D4\u05D1\u05D0 \u05DC\u05E7\u05D3\u05D9\u05DE\u05D4", forward: "\u05E7\u05D3\u05D9\u05DE\u05D4", backward: "\u05D0\u05D7\u05D5\u05E8\u05D4", back: "\u05D1\u05D7\u05D6\u05E8\u05D4", language: "\u05E9\u05E4\u05D4" } }, { locale: "it", label: "Italiano", messages: { "style.menu.color": "Colore", "style.menu.fill": "Riempi", "style.menu.dash": "Tratteggo", "style.menu.size": "Dimensione", "style.menu.keep.open": "Mantieni aperto", "style.menu.font": "Font", "style.menu.align": "Allineamento", styles: "Stile", "zoom.in": "Ingrandisci", "zoom.out": "Rimpicciolisci", to: "Imposta", "menu.file": "File", "menu.edit": "Modifica", "menu.view": "Visualizzazione", "menu.preferences": "Preferenze", "menu.sign.in": "Accedi", "menu.sign.out": "Esci", "become.a.sponsor": "Sponsorizza", "zoom.to.selection": "Adatta alla selezione", "zoom.to.fit": "Adatta", "zoom.to": "Ingrandisci", "preferences.dark.mode": "Modalit\xE0 scura", "preferences.focus.mode": "Modalit\xE0 zen", "preferences.debug.mode": "Modalit\xE0 sviluppatore", "preferences.show.grid": "Mostra griglia", "preferences.use.cad.selection": "Selezione CAD", "preferences.keep.stylemenu.open": "Mantieni menu stile aperto", "preferences.always.show.snaps": "Mostra sempre le guide", "preferences.rotate.handles": "Controlli d'inclinazione", "preferences.binding.handles": "Controlli d'associazione", "preferences.clone.handles": "Controlli di clonazione", undo: "Annulla", redo: "Ripristina", cut: "Taglia", copy: "Copia", paste: "Incolla", "copy.as": "Copia come", "export.as": "Esporta come", "select.all": "Seleziona tutto", "select.none": "Deseleziona tutto", delete: "Elimina", "new.project": "Nuovo progetto", open: "Apri", save: "Salva", "save.as": "Salva come", "upload.media": "Carica contenuti multimediali", "create.page": "Crea nuova pagina", "new.page": "Nuova pagina", "page.name": "Nome pagina", page: "Pagina", duplicate: "Duplica", cancel: "Chiudi", "copy.invite.link": "Copia link invito", "create.multiplayer.project": "Crea progetto multiplayer", "copy.multiplayer.project": "Trasforma in progetto multiplayer", select: "Seleziona", eraser: "Gomma", draw: "Matita", arrow: "Freccia", text: "Casella di testo", sticky: "Post-it", rectangle: "Rettangolo", ellipse: "Ellisse", triangle: "Triangolo", line: "Linea", rotate: "Ruota", "lock.aspect.ratio": "Blocca rapporto lati", "unlock.aspect.ratio": "Sblocca rapporto lati", group: "Raggruppa", ungroup: "Separa", "move.to.back": "Muovi in fondo", "move.backward": "Sposta indietro", "move.forward": "Sposta avanti", "move.to.front": "Muovi in fronte", "reset.angle": "Reimposta angolo", lock: "Blocca", unlock: "Sblocca", "move.to.page": "Trasferisci a pagina", "flip.horizontal": "Ribalta orizzontalmente", "flip.vertical": "Ribalta verticalmente", move: "Sposta", "to.front": "In primo piano", forward: "Sposta avanti", backward: "Sposta indietro", back: "In fondo", language: "Lingua", "dock.position": "Posizione dock", bottom: "In basso", left: "Sinistra", right: "Destra", top: "In Alto" } }, { locale: "ja", label: "\u65E5\u672C\u8A9E", messages: { "style.menu.color": "\u8272", "style.menu.fill": "\u5857\u308A\u3064\u3076\u3057", "style.menu.dash": "\u7DDA", "style.menu.size": "\u5927\u304D\u3055", "style.menu.keep.open": "\u5E38\u306B\u8868\u793A", "style.menu.font": "\u30D5\u30A9\u30F3\u30C8", "style.menu.align": "\u914D\u7F6E", styles: "\u30B9\u30BF\u30A4\u30EB", "zoom.in": "\u62E1\u5927", "zoom.out": "\u7E2E\u5C0F", to: " ", "menu.file": "\u30D5\u30A1\u30A4\u30EB", "menu.edit": "\u7DE8\u96C6", "menu.view": "\u8868\u793A", "menu.preferences": "\u8A2D\u5B9A", "menu.sign.in": "\u30B5\u30A4\u30F3\u30A4\u30F3", "menu.sign.out": "\u30B5\u30A4\u30F3\u30A2\u30A6\u30C8", "become.a.sponsor": "\u652F\u63F4\u3059\u308B", "zoom.to.selection": "\u9078\u629E\u3057\u305F\u30A2\u30A4\u30C6\u30E0\u306B\u5408\u308F\u305B\u3066\u62E1\u5927", "zoom.to.fit": "\u62E1\u5927\u3057\u3066\u3059\u3079\u3066\u3092\u8868\u793A", "zoom.to": " ", "preferences.dark.mode": "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9", "preferences.focus.mode": "\u30D5\u30A9\u30FC\u30AB\u30B9\u30E2\u30FC\u30C9", "preferences.debug.mode": "\u30C7\u30D0\u30C3\u30B0\u30E2\u30FC\u30C9", "preferences.show.grid": "\u30B0\u30EA\u30C3\u30C9\u3092\u8868\u793A", "preferences.use.cad.selection": "CAD\u306E\u9078\u629E\u6CD5\u3092\u4F7F\u7528", "preferences.keep.stylemenu.open": "\u30B9\u30BF\u30A4\u30EB\u30E1\u30CB\u30E5\u30FC\u3092\u5E38\u306B\u8868\u793A", "preferences.always.show.snaps": "\u30B9\u30CA\u30C3\u30D7\u3092\u5E38\u306B\u8868\u793A", "preferences.rotate.handles": "\u56DE\u8EE2\u30CF\u30F3\u30C9\u30EB\u3092\u8868\u793A", "preferences.binding.handles": "\u7D50\u5408\u30CF\u30F3\u30C9\u30EB\u3092\u8868\u793A", "preferences.clone.handles": "\u30AF\u30ED\u30FC\u30F3\u30CF\u30F3\u30C9\u30EB\u3092\u8868\u793A", undo: "\u5143\u306B\u623B\u3059", redo: "\u3084\u308A\u76F4\u3057", cut: "\u5207\u308A\u53D6\u308A", copy: "\u30B3\u30D4\u30FC", paste: "\u8CBC\u308A\u4ED8\u3051", "copy.as": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u30B3\u30D4\u30FC", "export.as": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8", "select.all": "\u3059\u3079\u3066\u9078\u629E", "select.none": "\u9078\u629E\u3092\u89E3\u9664", delete: "\u524A\u9664", "new.project": "\u65B0\u3057\u3044\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8", open: "\u958B\u304F", save: "\u4FDD\u5B58", "save.as": "\u540D\u524D\u3092\u3064\u3051\u3066\u4FDD\u5B58", "upload.media": "\u30E1\u30C7\u30A3\u30A2\u3092\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9", "create.page": "\u30DA\u30FC\u30B8\u3092\u4F5C\u6210", "new.page": "\u65B0\u898F\u30DA\u30FC\u30B8", "page.name": "\u30DA\u30FC\u30B8\u540D", duplicate: "\u8907\u88FD", cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB", "copy.invite.link": "\u5171\u6709\u30EA\u30F3\u30AF\u3092\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC", "create.multiplayer.project": "\u30DE\u30EB\u30C1\u30D7\u30EC\u30A4\u30E4\u30FC\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3092\u4F5C\u6210", "copy.multiplayer.project": "\u30DE\u30EB\u30C1\u30D7\u30EC\u30A4\u30E4\u30FC\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306B\u30B3\u30D4\u30FC", select: "\u9078\u629E", eraser: "\u6D88\u3057\u30B4\u30E0", draw: "\u63CF\u753B", arrow: "\u77E2\u5370", text: "\u30C6\u30AD\u30B9\u30C8", sticky: "\u3075\u305B\u3093", rectangle: "\u9577\u65B9\u5F62", ellipse: "\u6955\u5186\u5F62", triangle: "\u4E09\u89D2\u5F62", line: "\u7DDA", rotate: "\u56DE\u8EE2", "lock.aspect.ratio": "\u7E26\u6A2A\u6BD4\u3092\u56FA\u5B9A", "unlock.aspect.ratio": "\u7E26\u6A2A\u6BD4\u306E\u56FA\u5B9A\u3092\u89E3\u9664", group: "\u30B0\u30EB\u30FC\u30D4\u30F3\u30B0", ungroup: "\u30B0\u30EB\u30FC\u30D7\u89E3\u9664", "move.to.back": "\u6700\u5F8C\u9762\u306B\u79FB\u52D5", "move.backward": "\u3072\u3068\u3064\u5F8C\u308D\u306B\u79FB\u52D5", "move.forward": "\u3072\u3068\u3064\u524D\u306B\u79FB\u52D5", "move.to.front": "\u6700\u80CC\u9762\u306B\u79FB\u52D5", "reset.angle": "\u89D2\u5EA6\u3092\u521D\u671F\u5316", lock: "\u30ED\u30C3\u30AF", unlock: "\u30A2\u30F3\u30ED\u30C3\u30AF", "move.to.page": "\u30DA\u30FC\u30B8\u3078\u79FB\u52D5", "flip.horizontal": "\u6C34\u5E73\u65B9\u5411\u306B\u53CD\u8EE2", "flip.vertical": "\u5782\u76F4\u65B9\u5411\u306B\u53CD\u8EE2", move: "\u79FB\u52D5", "to.front": "\u6700\u524D\u9762\u3078", forward: "\u3072\u3068\u3064\u524D\u3078", backward: "\u3072\u3068\u3064\u5F8C\u308D\u3078", back: "\u6700\u80CC\u9762\u3078", language: "\u8A00\u8A9E" } }, { locale: "ko-kr", label: "\uD55C\uAD6D\uC5B4", messages: { "style.menu.color": "\uC0C9\uAE54", "style.menu.fill": "\uCC44\uC6B0\uAE30", "style.menu.dash": "\uD14C\uB450\uB9AC", "style.menu.size": "\uD06C\uAE30", "style.menu.keep.open": "\uD56D\uC0C1 \uC5F4\uAE30", "style.menu.font": "\uAE00\uAF34", "style.menu.align": "\uC815\uB82C", styles: "\uC2A4\uD0C0\uC77C", "zoom.in": "\uD655\uB300", "zoom.out": "\uCD95\uC18C", to: "to", "menu.file": "\uD30C\uC77C", "menu.edit": "\uD3B8\uC9D1", "menu.view": "\uBCF4\uAE30", "menu.preferences": "\uC124\uC815", "menu.sign.in": "\uB85C\uADF8\uC778", "menu.sign.out": "\uB85C\uADF8\uC544\uC6C3", "become.a.sponsor": "\uD6C4\uC6D0\uC790 \uB418\uAE30", "zoom.to.selection": "\uC120\uD0DD \uC694\uC18C \uB9DE\uCD94\uAE30", "zoom.to.fit": "\uC804\uCCB4 \uB9DE\uCD94\uAE30", "zoom.to": "\uB9DE\uCD94\uAE30", "preferences.dark.mode": "\uB2E4\uD06C \uBAA8\uB4DC", "preferences.focus.mode": "\uC9D1\uC911 \uBAA8\uB4DC", "preferences.debug.mode": "\uB514\uBC84\uADF8 \uBAA8\uB4DC", "preferences.show.grid": "\uACA9\uC790 \uBCF4\uAE30", "preferences.use.cad.selection": "CAD \uC120\uD0DD \uC0AC\uC6A9", "preferences.keep.stylemenu.open": "\uC2A4\uD0C0\uC77C \uBA54\uB274 \uD56D\uC0C1 \uC5F4\uAE30", "preferences.always.show.snaps": "Snap \uD56D\uC0C1 \uC5F4\uAE30", "preferences.rotate.handles": "\uD68C\uC804 \uBCF4\uC774\uAE30", "preferences.binding.handles": "Binding Handles", "preferences.clone.handles": "\uBCF5\uC81C \uBCF4\uC774\uAE30", undo: "\uC2E4\uD589 \uCDE8\uC18C", redo: "\uB2E4\uC2DC \uC2E4\uD589", cut: "\uC790\uB974\uAE30", copy: "\uBCF5\uC0AC", paste: "\uBD99\uC5EC\uB123\uAE30", "copy.as": "\uB2E4\uB978 \uD615\uC2DD\uC73C\uB85C \uBCF5\uC0AC\uD558\uAE30", "export.as": "\uB0B4\uBCF4\uB0B4\uAE30", "select.all": "\uC804\uCCB4 \uC120\uD0DD", "select.none": "\uC120\uD0DD \uC548\uD568", delete: "\uC0AD\uC81C\uD558\uAE30", "new.project": "\uC0C8 \uD504\uB85C\uC81D\uD2B8", open: "\uC5F4\uAE30", save: "\uC800\uC7A5", "save.as": "\uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC800\uC7A5", "upload.media": "\uBBF8\uB514\uC5B4 \uC5C5\uB85C\uB4DC", "create.page": "\uC0C8 \uD398\uC774\uC9C0 \uB9CC\uB4E4\uAE30", "new.page": "\uC0C8 \uD398\uC774\uC9C0", "page.name": "\uD398\uC774\uC9C0 \uC774\uB984", duplicate: "\uBCF5\uC81C", cancel: "\uCDE8\uC18C", "copy.invite.link": "\uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC\uD558\uAE30", "create.multiplayer.project": "\uACF5\uB3D9 \uD504\uB85C\uC81D\uD2B8 \uB9CC\uB4E4\uAE30", "copy.multiplayer.project": "\uACF5\uB3D9 \uD504\uB85C\uC81D\uD2B8\uB85C \uBCF5\uC0AC\uD558\uAE30", select: "\uC120\uD0DD", eraser: "\uC9C0\uC6B0\uAC1C", draw: "\uADF8\uB9AC\uAE30", arrow: "\uD654\uC0B4\uD45C", text: "\uD14D\uC2A4\uD2B8", sticky: "\uBA54\uBAA8", rectangle: "\uC0AC\uAC01\uD615", ellipse: "\uC6D0", triangle: "\uC0BC\uAC01\uD615", line: "\uC120", rotate: "\uD68C\uC804", "lock.aspect.ratio": "\uBE44\uC728 \uC7A0\uAE08", "unlock.aspect.ratio": "\uBE44\uC728 \uC7A0\uAE08 \uD574\uC81C", group: "\uADF8\uB8F9\uD654", ungroup: "\uADF8\uB8F9\uD654 \uD574\uC81C", "move.to.back": "\uB9E8 \uB4A4\uB85C \uBCF4\uB0B4\uAE30", "move.backward": "\uB4A4\uB85C \uBCF4\uB0B4\uAE30", "move.forward": "\uC55E\uC73C\uB85C \uAC00\uC838\uC624\uAE30", "move.to.front": "\uB9E8 \uC55E\uC73C\uB85C \uAC00\uC838\uC624\uAE30", "reset.angle": "\uD68C\uC804 \uCD08\uAE30\uD654", lock: "\uC7A0\uAD6C\uAE30", unlock: "\uC7A0\uAE08 \uD574\uC81C\uD558\uAE30", "move.to.page": "\uD398\uC774\uC9C0\uB85C \uC774\uB3D9", "flip.horizontal": "\uC218\uD3C9\uC73C\uB85C \uB4A4\uC9D1\uAE30", "flip.vertical": "\uC218\uC9C1\uC73C\uB85C \uB4A4\uC9D1\uAE30", move: "\uC21C\uC11C", "to.front": "\uB9E8 \uC55E\uC73C\uB85C", forward: "\uC55E\uC73C\uB85C", backward: "\uB4A4\uB85C", back: "\uB9E8 \uB4A4\uB85C", language: "\uC5B8\uC5B4" } }, { locale: "ne", label: "\u0928\u0947\u092A\u093E\u0932\u0940", messages: { "style.menu.color": "\u0930\u0902\u0917", "style.menu.fill": "\u092D\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "style.menu.dash": "\u0927\u0930\u094D\u0915\u093E", "style.menu.size": "\u0906\u0915\u093E\u0930", "style.menu.keep.open": "\u0916\u0941\u0932\u093E \u0930\u093E\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "style.menu.font": "\u092B\u0928\u094D\u091F", "style.menu.align": "\u092A\u0919\u094D\u0915\u094D\u0924\u093F\u092C\u0926\u094D\u0927", styles: "\u0936\u0948\u0932\u0940\u0939\u0930\u0942", "zoom.in": "\u091C\u0941\u092E \u0907\u0928", "zoom.out": "\u091C\u0941\u092E \u0906\u0909\u091F", to: "\u091F\u0941", "menu.file": "\u092B\u093E\u0907\u0932", "menu.edit": "\u0938\u092E\u094D\u092A\u093E\u0926\u0928 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "menu.view": "\u092D\u094D\u092F\u0942", "menu.preferences": "\u092A\u094D\u0930\u093E\u0925\u092E\u093F\u0915\u0924\u093E\u0939\u0930\u0942", "menu.sign.in": "\u0938\u093E\u0907\u0928 \u0907\u0928 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "menu.sign.out": "\u0938\u093E\u0907\u0928 \u0906\u0909\u091F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "become.a.sponsor": "\u092A\u094D\u0930\u093E\u092F\u094B\u091C\u0915 \u092C\u0928\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "zoom.to.selection": "\u091C\u0941\u092E \u091F\u0941 \u0938\u0947\u0932\u0947\u0915\u094D\u0938\u0928", "zoom.to.fit": "\u091C\u0941\u092E \u091F\u0941 \u092B\u093F\u091F", "zoom.to": "\u091C\u0941\u092E \u091F\u0941", "preferences.dark.mode": "\u0905\u0901\u0927\u094D\u092F\u093E\u0930\u094B \u092E\u094B\u0921", "preferences.focus.mode": "\u092B\u094B\u0915\u0938 \u092E\u094B\u0921", "preferences.debug.mode": "\u0921\u093F\u092C\u0917 \u092E\u094B\u0921", "preferences.show.grid": "\u0917\u094D\u0930\u093F\u0921 \u0926\u0947\u0916\u093E\u0909\u0928\u0941\u0939\u094B\u0938\u094D", "preferences.use.cad.selection": "CAD \u0938\u0947\u0932\u0947\u0915\u094D\u0938\u0928 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "preferences.keep.stylemenu.open": "\u0938\u094D\u091F\u093E\u0907\u0932 \u092E\u0947\u0928\u0941 \u0916\u0941\u0932\u093E \u0930\u093E\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "preferences.always.show.snaps": "\u0938\u0927\u0948\u0901 \u0938\u094D\u0928\u094D\u092F\u093E\u092A\u0939\u0930\u0942 \u0926\u0947\u0916\u093E\u0909\u0928\u0941\u0939\u094B\u0938\u094D", "preferences.rotate.handles": "\u0939\u094D\u092F\u093E\u0928\u094D\u0921\u0932\u0939\u0930\u0942 \u0918\u0941\u092E\u093E\u0909\u0928\u0941\u0939\u094B\u0938\u094D", "preferences.binding.handles": "\u092C\u093E\u0907\u0928\u094D\u0921\u093F\u0919 \u0939\u094D\u092F\u093E\u0928\u094D\u0921\u0932\u0939\u0930\u0942", "preferences.clone.handles": "\u0915\u094D\u0932\u094B\u0928 \u0939\u094D\u092F\u093E\u0928\u094D\u0921\u0932\u0939\u0930\u0942", undo: "\u092A\u0942\u0930\u094D\u0935\u0935\u0924 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", redo: "\u092A\u0941\u0928\u0903 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", cut: "\u0915\u091F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", copy: "\u0915\u092A\u093F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", paste: "\u092A\u0947\u0938\u094D\u091F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "copy.as": "\u0915\u092A\u093F \u090F\u091C", "export.as": "\u090F\u0915\u094D\u0938\u092A\u094B\u0930\u094D\u091F \u090F\u091C", "select.all": "\u0938\u092C\u0948 \u091B\u093E\u0928\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "select.none": "\u0915\u0947\u0939\u093F \u092A\u0928\u093F \u0938\u0947\u0932\u0947\u0915\u094D\u091F \u0928\u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", delete: "\u092E\u0947\u091F\u093E\u0909\u0928\u0941\u0939\u094B\u0938\u094D", "new.project": "\u0928\u092F\u093E\u0901 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E", open: "\u0916\u094B\u0932\u094D\u0928\u0941\u0939\u094B\u0938\u094D", save: "\u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "save.as": "\u0938\u0947\u092D \u090F\u091C", "upload.media": "\u092E\u093F\u0921\u093F\u092F\u093E \u0905\u092A\u0932\u094B\u0921 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "create.page": "\u092A\u0943\u0937\u094D\u0920 \u0938\u093F\u0930\u094D\u091C\u0928\u093E \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "new.page": "\u0928\u092F\u093E\u0901 \u092A\u0943\u0937\u094D\u0920 \u0938\u093F\u0930\u094D\u091C\u0928\u093E \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "page.name": "\u092A\u0943\u0937\u094D\u0920\u0915\u094B \u0928\u093E\u092E", duplicate: "\u0905\u0928\u0941\u0932\u093F\u092A\u093F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", cancel: "\u0930\u0926\u094D\u0926 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "copy.invite.link": "\u0928\u093F\u092E\u0928\u094D\u0924\u094D\u0930\u0923\u093E \u0932\u093F\u0919\u094D\u0915 \u0915\u092A\u093F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "create.multiplayer.project": "\u092E\u0932\u094D\u091F\u093F\u092A\u094D\u0932\u0947\u092F\u0930 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E \u0938\u093F\u0930\u094D\u091C\u0928\u093E \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "copy.multiplayer.project": "\u092E\u0932\u094D\u091F\u093F\u092A\u094D\u0932\u0947\u092F\u0930 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F\u092E\u093E \u0915\u092A\u093F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", select: "\u0938\u0947\u0932\u0947\u0915\u094D\u091F", eraser: "\u0907\u0930\u0947\u091C\u0930", draw: "\u091A\u093F\u0924\u094D\u0930 \u092C\u0928\u093E\u0909\u0928\u0941", arrow: "\u0924\u0940\u0930", text: "\u0936\u092C\u094D\u0926", sticky: "\u091F\u093E\u0901\u0938\u093F\u0928\u0947", rectangle: "\u0906\u092F\u0924", ellipse: "\u0926\u0940\u0930\u094D\u0918\u0935\u0943\u0924\u094D\u0924", triangle: "\u0924\u094D\u0930\u093F\u092D\u0941\u091C", line: "\u0930\u0947\u0916\u093E", rotate: "\u0918\u0941\u092E\u093E\u0909\u0928\u0941\u0939\u094B\u0938\u094D", "lock.aspect.ratio": "\u0906\u0915\u093E\u0930 \u0905\u0928\u0941\u092A\u093E\u0924 \u0932\u0915 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "unlock.aspect.ratio": "\u0906\u0915\u093E\u0930 \u0905\u0928\u0941\u092A\u093E\u0924 \u0905\u0928\u0932\u0915 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", group: "\u0938\u092E\u0942\u0939", ungroup: "\u0938\u092E\u0942\u0939 \u0930\u0926\u094D\u0926 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "move.to.back": "\u092A\u091B\u093E\u0921\u093F \u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "move.backward": "\u0925\u092A \u092A\u091B\u093E\u0921\u093F \u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "move.forward": "\u0905\u0917\u093E\u0921\u093F \u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "move.to.front": "\u0925\u092A \u0905\u0917\u093E\u0921\u093F \u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "reset.angle": "\u0915\u094B\u0923 \u0930\u093F\u0938\u0947\u091F \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", lock: "\u0932\u0915 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", unlock: "\u0905\u0928\u0932\u0915 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "move.to.page": "\u092A\u0943\u0937\u094D\u0920\u092E\u093E \u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "flip.horizontal": "\u0924\u0947\u0930\u094D\u0938\u094B \u092B\u094D\u0932\u093F\u092A \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "flip.vertical": "\u0920\u093E\u0921\u094B \u092B\u094D\u0932\u093F\u092A \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", move: "\u0938\u093E\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D", "to.front": "\u0925\u092A \u0905\u0917\u093E\u0921\u093F", forward: "\u0905\u0917\u093E\u0921\u093F", backward: "\u092A\u091B\u093E\u0921\u093F", back: "\u0925\u092A \u092A\u091B\u093E\u0921\u093F", language: "\u092D\u093E\u0937\u093E" } }, { locale: "no", label: "Norwegian", messages: { "style.menu.color": "Farge", "style.menu.fill": "Fyll", "style.menu.dash": "Linje", "style.menu.size": "St\xF8rrelse", "style.menu.keep.open": "Hold \xE5pen", "style.menu.font": "Teksttype", "style.menu.align": "Juster", styles: "Stiler", "zoom.in": "Zoom inn", "zoom.out": "Zoom ut", to: "til", "menu.file": "Fil", "menu.edit": "Rediger", "menu.view": "Vis", "menu.preferences": "Preferanser", "menu.sign.in": "Logg inn", "menu.sign.out": "Logg ut", "become.a.sponsor": "Bli en sponsor", "zoom.to.selection": "Zoom til valg", "zoom.to.fit": "Zoom for \xE5 passe", "zoom.to": "Zoom til", "preferences.dark.mode": "M\xF8rk modus", "preferences.focus.mode": "Fokus modus", "preferences.debug.mode": "Debug modus", "preferences.show.grid": "Vis rutenett", "preferences.use.cad.selection": "Bruk CAD seleksjon", "preferences.keep.stylemenu.open": "Hold stilmeny \xE5pen", "preferences.always.show.snaps": "Vis alltid snaps", "preferences.rotate.handles": "Vis roteringsh\xE5ndtak", "preferences.binding.handles": "Vis bindingsh\xE5ndtak", "preferences.clone.handles": "Vis kloningsh\xE5ndtak", undo: "Angre", redo: "Gj\xF8r om", cut: "Klipp ut", copy: "Kopier", paste: "Lim inn", "copy.as": "Kopier som", "export.as": "Eksporter som", "select.all": "Velg alle", "select.none": "Velg ingen", delete: "Slett", "new.project": "Nytt prosjekt", open: "\xC5pne", save: "Lagre", "save.as": "Lagre som", "upload.media": "Last opp media", "create.page": "Opprett side", "new.page": "Ny side", "page.name": "Sidenavn", duplicate: "Dupliser", cancel: "Avbryt", "copy.invite.link": "Kopier invitasjonslink", "create.multiplayer.project": "Opprett et flerspiller prosjekt", "copy.multiplayer.project": "Kopier til flerspiller prosjekt", select: "Velg", eraser: "Viskel\xE6r", draw: "Tegn", arrow: "Pil", text: "Tekst", sticky: "Lapp", rectangle: "Rektangel", ellipse: "Ellipse", triangle: "Trekant", line: "Linje", rotate: "Roter", "lock.aspect.ratio": "L\xE5s st\xF8rrelsesforhold", "unlock.aspect.ratio": "L\xE5s opp st\xF8rrelsesforhold", group: "Grupper", ungroup: "Avgrupper", "move.to.back": "Flytt bakerst", "move.backward": "Flytt bakover", "move.forward": "Flytt forover", "move.to.front": "Flytt til front", "reset.angle": "Tilbakestill vinkel", lock: "L\xE5s", unlock: "L\xE5s opp", "move.to.page": "Flytt til side", "flip.horizontal": "Snu horisontalt", "flip.vertical": "Snu vertikalt", move: "Flytt", "to.front": "Foran", forward: "Framover", backward: "Bakover", back: "Bakerst", language: "Spr\xE5k" } }, { locale: "pl", label: "Polski", messages: { "style.menu.color": "Kolor", "style.menu.fill": "Wype\u0142nienie", "style.menu.dash": "Linia", "style.menu.size": "Rozmiar", "style.menu.keep.open": "Zachowaj otwarte", "style.menu.font": "Czcionka", "style.menu.align": "Wyr\xF3wnanie", styles: "Style", "zoom.in": "Przybli\u017C", "zoom.out": "Oddal", to: "do", "menu.file": "Plik", "menu.edit": "Edycja", "menu.view": "Widok", "menu.preferences": "Preferencje", "menu.sign.in": "Zaloguj", "menu.sign.out": "Wyloguj", "become.a.sponsor": "Zosta\u0144 sponsorem", "zoom.to.selection": "Przybli\u017C do zaznaczenia", "zoom.to.fit": "Wype\u0142nij ekran", "zoom.to": "Przybli\u017C do", "preferences.dark.mode": "Tryb ciemny", "preferences.focus.mode": "Tryb skupienia", "preferences.debug.mode": "Tryb debugowania", "preferences.show.grid": "Poka\u017C siatk\u0119", "preferences.use.cad.selection": "U\u017Cyj zaznaczania CAD", "preferences.keep.stylemenu.open": "Zachowaj menu styli otwarte", "preferences.always.show.snaps": "Przyci\u0105gaj obiekty", "preferences.rotate.handles": "Uchwyty obrotu", "preferences.binding.handles": "Uchwyty powi\u0105zania", "preferences.clone.handles": "Uchwyty klonuj\u0105ce", undo: "Cofnij", redo: "Powt\xF3rz", cut: "Wytnij", copy: "Kopiuj", paste: "Wklej", "copy.as": "Kopiuj jako", "export.as": "Eksportuj jako", "select.all": "Zaznacz wszystko", "select.none": "Odznacz wszystko", delete: "Usu\u0144", "new.project": "Nowy projekt", open: "Otw\xF3rz", save: "Zapisz", "save.as": "Zapisz jako", "upload.media": "Za\u0142aduj multimedia", "create.page": "Utw\xF3rz stron\u0119", "new.page": "Nowa strona", "page.name": "Nazwa strony", duplicate: "Powiel", cancel: "Anuluj", "copy.invite.link": "Kopiuj link zaproszenia", "create.multiplayer.project": "Stw\xF3rz projekt wieloosobowy", "copy.multiplayer.project": "Kopiuj do projektu wieloosobowego", select: "Zaznacz", eraser: "Gumka", draw: "Rysuj", arrow: "Strza\u0142ka", text: "Tekst", sticky: "Naklejka", rectangle: "Prostok\u0105t", ellipse: "Elipsa", triangle: "Tr\xF3jk\u0105t", line: "Linia", rotate: "Obr\xF3\u0107", "lock.aspect.ratio": "Zablokuj proporcje", "unlock.aspect.ratio": "Odblokuj proporcje", group: "Grupuj", ungroup: "Rozgrupuj", "move.to.back": "Przenie\u015B na ty\u0142", "move.backward": "Przesu\u0144 do ty\u0142u", "move.forward": "Przesu\u0144 do przodu", "move.to.front": "Przenie\u015B na prz\xF3d", "reset.angle": "Resetuj k\u0105t", lock: "Zablokuj", unlock: "Odblokuj", "move.to.page": "Przenie\u015B na stron\u0119", "flip.horizontal": "Odwr\xF3\u0107 w poziomie", "flip.vertical": "Odwr\xF3\u0107 w pionie", move: "Przenie\u015B", "to.front": "Na wierzch", forward: "Do przodu", backward: "Do ty\u0142u", back: "Na sp\xF3d", language: "J\u0119zyk" } }, { locale: "pt", label: "Portugu\xEAs - Europeu", messages: { "style.menu.color": "Cor", "style.menu.fill": "Preencher", "style.menu.dash": "Tra\xE7o", "style.menu.size": "Tamanho", "style.menu.keep.open": "Manter aberto", "style.menu.font": "Fonte", "style.menu.align": "Alinhamento", styles: "Estilos", "zoom.in": "Aumentar zoom", "zoom.out": "Diminuir zoom", to: "para", "menu.file": "Ficheiro", "menu.edit": "Editar", "menu.view": "Visualizar", "menu.preferences": "Prefer\xEAncias", "menu.sign.in": "Entrar", "menu.sign.out": "Sair", "become.a.sponsor": "Torne-se um patrocinador", "zoom.to.selection": "Zoom na sele\xE7\xE3o", "zoom.to.fit": "Zoom para caber", "zoom.to": "Zoom para", "preferences.dark.mode": "Modo Escuro", "preferences.focus.mode": "Modo Foco", "preferences.debug.mode": "Modo Debug", "preferences.show.grid": "Mostrar Grelha", "preferences.use.cad.selection": "Usar sele\xE7\xE3o CAD", "preferences.keep.stylemenu.open": "Manter Menu de Estilos Aberto", "preferences.always.show.snaps": "Mostrar Pontos de Ajuste", "preferences.rotate.handles": "Controlo de Rota\xE7\xE3o", "preferences.binding.handles": "Controlo de Binds", "preferences.clone.handles": "Controlo de Clone", undo: "Desfazer", redo: "Refazer", cut: "Cortar", copy: "Copiar", paste: "Colar", "copy.as": "Copiar como", "export.as": "Exportar como", "select.all": "Selecionar todos", "select.none": "Selecionar nenhum", delete: "Apagar", "new.project": "Novo Projeto", open: "Abrir", save: "Salvar", "save.as": "Salvar Como", "upload.media": "Upload M\xE9dia", "create.page": "Criar P\xE1gina", "new.page": "Nova P\xE1gina", "page.name": "Nome da P\xE1gina", duplicate: "Duplicar", cancel: "Cancelar", "copy.invite.link": "Copiar Link de Convite", "create.multiplayer.project": "Criar um Projeto Multi-Utilizador", "copy.multiplayer.project": "Copiar num Projeto Multi-Utilizador", select: "Selecionar", eraser: "Borracha", draw: "Desenhar", arrow: "Seta", text: "Texto", sticky: "Post-it", rectangle: "Ret\xE2ngulo", ellipse: "Elipse", triangle: "Tri\xE2ngulo", line: "Linha", rotate: "Rodar", "lock.aspect.ratio": "Trancar a Propor\xE7\xE3o", "unlock.aspect.ratio": "Destrancar a Propor\xE7\xE3o", group: "Agrupar", ungroup: "Desagrupar", "move.to.back": "Colocar no Fundo", "move.backward": "Mover abaixo", "move.forward": "Mover acima", "move.to.front": "Colocar \xE0 Frente", "reset.angle": "Reiniciar \xC2ngulo", lock: "Trancar", unlock: "Destrancar", "move.to.page": "Mover para P\xE1gina", "flip.horizontal": "Inverter Horizontalmente", "flip.vertical": "Inverter Verticalmente", move: "Mover", "to.front": "Para Frente", forward: "Avan\xE7ar", backward: "Recuar", back: "Voltar", language: "L\xEDngua" } }, { locale: "pt-br", label: "Portugu\xEAs - Brasil", messages: { "style.menu.color": "Cor", "style.menu.fill": "Preencher", "style.menu.dash": "Tra\xE7o", "style.menu.size": "Tamanho", "style.menu.keep.open": "Manter aberto", "style.menu.font": "Fonte", "style.menu.align": "Alinhamento", styles: "Estilos", "zoom.in": "Aumentar zoom", "zoom.out": "Diminuir zoom", to: "para", "menu.file": "Arquivo", "menu.edit": "Editar", "menu.view": "Visualizar", "menu.preferences": "Prefer\xEAncias", "menu.sign.in": "Entrar", "menu.sign.out": "Sair", "become.a.sponsor": "Torne-se um patrocinador", "zoom.to.selection": "Zoom para a sele\xE7\xE3o", "zoom.to.fit": "Zoom para ajuste", "zoom.to": "Zoom para", "preferences.dark.mode": "Modo Escuro", "preferences.focus.mode": "Modo Foco", "preferences.debug.mode": "Modo Debug", "preferences.show.grid": "Mostrar Grade", "preferences.use.cad.selection": "Usar sele\xE7\xE3o CAD", "preferences.keep.stylemenu.open": "Manter Menu de Estilos Aberto", "preferences.always.show.snaps": "Mostrar Pontos de Ajuste", "preferences.rotate.handles": "Controle de Rota\xE7\xE3o", "preferences.binding.handles": "Controle de V\xEDnculos", "preferences.clone.handles": "Controle de Clone", undo: "Desfazer", redo: "Refazer", cut: "Cortar", copy: "Copiar", paste: "Colar", "copy.as": "Copiar como", "export.as": "Exportar como", "select.all": "Selecionar todos", "select.none": "Selecionar nenhum", delete: "Deletar", "new.project": "Novo Projeto", open: "Abrir", save: "Salvar", "save.as": "Salvar Como", "upload.media": "Carregar M\xEDdia", "create.page": "Criar P\xE1gina", "new.page": "Nova P\xE1gina", "page.name": "Nome da P\xE1gina", duplicate: "Duplicar", cancel: "Cancelar", "copy.invite.link": "Copiar Link de Convite", "create.multiplayer.project": "Criar um Projeto Multijogador", "copy.multiplayer.project": "Copiar para Projeto Multijogador", select: "Selecionar", eraser: "Borracha", draw: "Desenhar", arrow: "Seta", text: "Texto", sticky: "Adesivo", rectangle: "Ret\xE2ngulo", ellipse: "Elipse", triangle: "Tri\xE2ngulo", line: "Linha", rotate: "Rotacionar", "lock.aspect.ratio": "Travar Propor\xE7\xE3o da Tela", "unlock.aspect.ratio": "Destravar Propor\xE7\xE3o da Tela", group: "Agrupar", ungroup: "Desagrupar", "move.to.back": "Recuar", "move.backward": "Enviar para Tr\xE1s", "move.forward": "Avan\xE7ar", "move.to.front": "Trazer para Frente", "reset.angle": "Reiniciar \xC2ngulo", lock: "Travar", unlock: "Destravar", "move.to.page": "Mover para P\xE1gina", "flip.horizontal": "Virar Horizontalmente", "flip.vertical": "Virar Verticalmente", move: "Mover", "to.front": "Para Frente", forward: "Avan\xE7ar", backward: "Recuar", back: "Voltar", language: "Idioma" } }, { locale: "ru", label: "Russian", messages: { "style.menu.color": "\u0426\u0432\u0435\u0442", "style.menu.fill": "\u0417\u0430\u043F\u043E\u043B\u043D\u044F\u0442\u044C", "style.menu.dash": "\u0428\u0442\u0440\u0438\u0445", "style.menu.size": "\u0420\u0430\u0437\u043C\u0435\u0440", "style.menu.keep.open": "\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C", "style.menu.font": "\u0428\u0440\u0438\u0444\u0442", "style.menu.align": "\u0412\u044B\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u043D\u0438\u0435", styles: "\u0421\u0442\u0438\u043B\u044C", "zoom.in": "\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C", "zoom.out": "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C", to: "\u043A", "menu.tools": "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B", "menu.transform": "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435", "menu.file": "\u0424\u0430\u0439\u043B", "menu.edit": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435", "menu.view": "\u0412\u0438\u0434", "menu.preferences": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "menu.sign.in": "\u0412\u043E\u0439\u0442\u0438", "menu.sign.out": "\u0412\u044B\u0439\u0442\u0438", "become.a.sponsor": "\u0421\u0442\u0430\u0442\u044C \u0441\u043F\u043E\u043D\u0441\u043E\u0440\u043E\u043C", "zoom.to.content": "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u043C\u0443", "zoom.to.selection": "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044E", "zoom.to.fit": "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0443 \u044D\u043A\u0440\u0430\u043D\u0430", "zoom.to": "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A", "preferences.dark.mode": "\u0422\u0451\u043C\u043D\u0430\u044F \u0442\u0435\u043C\u0430", "preferences.focus.mode": "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u0438\u0441\u0442\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C", "preferences.debug.mode": "\u0420\u0435\u0436\u0438\u043C \u043E\u0442\u043B\u0430\u0434\u043A\u0438", "preferences.show.grid": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0435\u0442\u043A\u0443", "preferences.use.cad.selection": "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C CAD \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435", "preferences.keep.stylemenu.open": "\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u043C\u0435\u043D\u044E \u0441\u0442\u0438\u043B\u0435\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C", "preferences.always.show.snaps": "\u0412\u0441\u0435\u0433\u0434\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438", "preferences.rotate.handles": "\u0420\u0443\u0447\u043A\u0438 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F", "preferences.binding.handles": "\u0420\u0443\u0447\u043A\u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438", "preferences.clone.handles": "\u0420\u0443\u0447\u043A\u0438 \u043A\u043B\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F", undo: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C", redo: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", cut: "\u0412\u044B\u0440\u0435\u0437\u0430\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", paste: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C", "copy.as": "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u043A", "export.as": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u043A", "select.all": "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0441\u0451", "select.none": "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435", delete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", "new.project": "\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", open: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C", save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C", "save.as": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u043A", "upload.media": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0435\u0434\u0438\u0430\u0444\u0430\u0439\u043B", "create.page": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443", "new.page": "\u041D\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430", "page.name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", duplicate: "\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C", cancel: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C", "copy.invite.link": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F", "copy.readonly.link": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F", "create.multiplayer.project": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043C\u043D\u043E\u0433\u043E\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", "copy.multiplayer.project": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432 \u043C\u043D\u043E\u0433\u043E\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", select: "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C", eraser: "\u041B\u0430\u0441\u0442\u0438\u043A", draw: "\u0420\u0438\u0441\u043E\u0432\u0430\u0442\u044C", arrow: "\u0421\u0442\u0440\u0435\u043B\u043A\u0430", text: "\u0422\u0435\u043A\u0441\u0442", sticky: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430", rectangle: "\u041F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A", ellipse: "\u042D\u043B\u043B\u0438\u043F\u0441", triangle: "\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A", line: "\u041B\u0438\u043D\u0438\u044F", rotate: "\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C", "lock.aspect.ratio": "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D", "unlock.aspect.ratio": "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 \u0441\u0442\u043E\u0440\u043E\u043D", group: "\u0421\u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", ungroup: "\u0420\u0430\u0437\u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "move.to.back": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0430\u0437\u0430\u0434", "move.backward": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0430 \u0437\u0430\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", "move.forward": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u043F\u0435\u0440\u0451\u0434", "move.to.front": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", "reset.angle": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0443\u0433\u043E\u043B", lock: "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C", unlock: "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "align.distribute": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C / \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C", "move.to.page": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443", "flip.horizontal": "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E", "flip.vertical": "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E", move: "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C", "to.front": "\u041D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", forward: "\u0412\u043F\u0435\u0440\u0435\u0434", backward: "\u041D\u0430 \u0437\u0430\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D", back: "\u041D\u0430\u0437\u0430\u0434", language: "\u042F\u0437\u044B\u043A", "translation.link": "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435", "dock.position": "\u0420\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432", bottom: "\u0421\u043D\u0438\u0437\u0443", left: "\u0421\u043B\u0435\u0432\u0430", right: "\u0421\u043F\u0440\u0430\u0432\u0430", top: "\u0421\u0432\u0435\u0440\u0445\u0443", page: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430", "keyboard.shortcuts": "\u0421\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448", search: "\u041F\u043E\u0438\u0441\u043A", loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430", "export.background": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0444\u043E\u043D\u0430", transparent: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439", auto: "\u0410\u0432\u0442\u043E", light: "\u0421\u0432\u0435\u0442\u043B\u044B\u0439", dark: "\u0422\u0451\u043C\u043D\u044B\u0439", image: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", "align.left": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u043B\u0435\u0432\u043E\u043C\u0443 \u043A\u0440\u0430\u044E", "align.center.x": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E", "align.right": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u043F\u0440\u0430\u0432\u043E\u043C\u0443 \u043A\u0440\u0430\u044E", "align.top": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u0432\u0435\u0440\u0445\u043D\u0435\u043C\u0443 \u043A\u0440\u0430\u044E", "align.center.y": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E", "align.bottom": "\u0412\u044B\u0440\u043E\u0432\u043D\u044F\u0442\u044C \u043F\u043E \u043D\u0438\u0436\u043D\u0435\u043C\u0443 \u043A\u0440\u0430\u044E", "distribute.x": "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E", "distribute.y": "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E", "stretch.x": "\u0420\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044C \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E", "stretch.y": "\u0420\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044C \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E", share: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F", "copy.current.page.link": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443", "copy.project.link": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u043F\u0440\u043E\u0435\u043A\u0442", "data.too.big.encoded": "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u0435\u043B\u0438\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0445 \u0432 \u0441\u0441\u044B\u043B\u043A\u0435. \u041D\u0435 \u0432\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0432\u0438\u0434\u0435\u043E!", "dialog.save.firsttime": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442?", "dialog.save.again": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0435?", "dialog.cancel": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C", "dialog.no": "\u041D\u0435\u0442", "dialog.yes": "\u0414\u0430", "enter.file.name": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430" } }, { locale: "sv", label: "Svenska", messages: { "style.menu.color": "F\xE4rg", "style.menu.fill": "Ifylld", "style.menu.dash": "Streck", "style.menu.size": "Storlek", "style.menu.keep.open": "H\xE5ll stilmenyn \xF6ppen", "style.menu.font": "Typsnitt", "style.menu.align": "Justera", styles: "Utseende", "zoom.in": "Zooma in", "zoom.out": "Zooma ut", to: "Till", "menu.tools": "Verktyg", "menu.transform": "Transform", "menu.file": "Arkiv", "menu.edit": "Redigera", "menu.view": "Inneh\xE5ll", "menu.preferences": "Inst\xE4llningar", "menu.sign.in": "Logga in", "menu.sign.out": "Logga ut", "become.a.sponsor": "Bli en sponsor", "zoom.to.content": "Anpassa zoom till inneh\xE5ll", "zoom.to.selection": "Anpassa zoom till urval", "zoom.to.fit": "Anpassa zoom till sk\xE4rm", "zoom.to": "Zooma till", "preferences.dark.mode": "M\xF6rkt l\xE4ge", "preferences.focus.mode": "Fokusl\xE4ge", "preferences.debug.mode": "Debugl\xE4ge", "preferences.show.grid": "Visa rutn\xE4t", "preferences.use.cad.selection": "V\xE4lj som i CAD-mjukvara", "preferences.keep.stylemenu.open": "H\xE5ll stilmenyn \xF6ppen", "preferences.always.show.snaps": "Visa alltid f\xE4stpunkter", "preferences.rotate.handles": "Rotationshandtag", "preferences.binding.handles": "Bindningshandtag", "preferences.clone.handles": "Kloningshandtag", undo: "\xC5ngra", redo: "G\xF6r om", cut: "Klipp ut", copy: "Kopiera", paste: "Klistra in", "copy.as": "Kopiera som", "export.as": "Exportera till", "select.all": "V\xE4lj alla", "select.none": "V\xE4lj ingen", delete: "Radera", "new.project": "Nytt projekt", open: "\xD6ppna", save: "Spara", "save.as": "Spara som", "upload.media": "Ladda upp media", "create.page": "Skapa sida", "new.page": "Ny sida", "page.name": "Sidnamn", duplicate: "Duplicera", cancel: "Avbryt", "copy.invite.link": "Kopiera l\xE4nk med redigeringsr\xE4ttigheter", "copy.readonly.link": "Kopiera l\xE4nk med l\xE4sr\xE4ttigheter", "create.multiplayer.project": "Skapa ett Multiplayer-projekt", "copy.multiplayer.project": "Kopiera till Multiplayer-project", select: "V\xE4lj", eraser: "Radera", draw: "Rita", arrow: "Pil", text: "Text", sticky: "Klisterlapp", rectangle: "Rektangel", ellipse: "Ellips", triangle: "Triangel", line: "Linje", rotate: "Rotera", "lock.aspect.ratio": "L\xE5s storleksf\xF6rh\xE5llande", "unlock.aspect.ratio": "L\xE5s upp storleksf\xF6rh\xE5llande", group: "Gruppera", ungroup: "Avgruppera", "move.to.back": "Placera l\xE4ngst bak", "move.backward": "Flytta bak\xE5t", "move.forward": "Flytta fram\xE5t", "move.to.front": "Placera l\xE4ngst fram", "reset.angle": "\xC5terst\xE4ll vinkel", lock: "L\xE5s", unlock: "L\xE5s upp", "align.distribute": "Justera / Placera", "move.to.page": "Flytta till sida", "flip.horizontal": "V\xE4nd horisontellt", "flip.vertical": "V\xE4nd vertikalt", move: "Flytta", "to.front": "Till l\xE4ngst fram", forward: "Fram\xE5t", backward: "Bak\xE5t", back: "Till l\xE4ngst bak", language: "Spr\xE5k", "translation.link": "Mer information", "dock.position": "Dockningsposition", bottom: "Botten", left: "V\xE4nster", right: "H\xF6ger", top: "Topp", page: "Sida", "keyboard.shortcuts": "Tangentbordsgenv\xE4gar", search: "S\xF6k", loading: "Laddar{dots}", "export.background": "Exportbakgrund", transparent: "Transparent", auto: "Auto", light: "Ljus", dark: "M\xF6rk", github: "Github", twitter: "Twitter", discord: "Discord", image: "Bild" } }, { locale: "tr", label: "T\xFCrk\xE7e", messages: { "style.menu.color": "Renk", "style.menu.fill": "Doldur", "style.menu.dash": "\xC7izgi", "style.menu.size": "Boyut", "style.menu.keep.open": "A\xE7\u0131k Tut", "style.menu.font": "Yaz\u0131 Tipi", "style.menu.align": "Hizala", styles: "Stiller", "zoom.in": "Yak\u0131nla\u015Ft\u0131r", "zoom.out": "Uzakla\u015Ft\u0131r", to: "", "menu.file": "Dosya", "menu.edit": "D\xFCzenle", "menu.view": "G\xF6r\xFCnt\xFC", "menu.preferences": "Tercihler", "menu.sign.in": "Giri\u015F Yap", "menu.sign.out": "Oturumu Kapat", "become.a.sponsor": "Sponsor Ol", "zoom.to.selection": "Se\xE7ime Yak\u0131nla\u015Ft\u0131r", "zoom.to.fit": "S\u0131\u011Fd\u0131rmak i\xE7in Yak\u0131nla\u015Ft\u0131r", "zoom.to": "Yak\u0131nla\u015Ft\u0131r", "preferences.dark.mode": "Karanl\u0131k Mod", "preferences.focus.mode": "Odak Modu", "preferences.debug.mode": "Debug Modu", "preferences.show.grid": "Izgaray\u0131 G\xF6ster", "preferences.use.cad.selection": "CAD Se\xE7imi Kullan", "preferences.keep.stylemenu.open": "Stil Men\xFCs\xFCn\xFC A\xE7\u0131k Tut", "preferences.always.show.snaps": "Hiza \xC7izgilerini Hep G\xF6ster", "preferences.rotate.handles": "Rotasyon Kontrolc\xFCleri", "preferences.binding.handles": "Ba\u011Flama Kontrolc\xFCleri", "preferences.clone.handles": "Klon Kontrolc\xFCleri", undo: "Geri Al", redo: "Yinele", cut: "Kes", copy: "Kopyala", paste: "Yap\u0131\u015Ft\u0131r", "copy.as": "Olarak Kopyala", "export.as": "Olarak D\u0131\u015Far\u0131 Aktar", "select.all": "Hepsini Se\xE7", "select.none": "Hi\xE7birini Se\xE7me", delete: "Sil", "new.project": "Yeni Proje", open: "A\xE7", save: "Kaydet", "save.as": "Farkl\u0131 Kaydet", "upload.media": "Medya Y\xFCkle", "create.page": "Sayfa Olu\u015Ftur", "new.page": "Yeni Sayfa", "page.name": "Sayfa \u0130smi", duplicate: "Kopya Olu\u015Ftur", cancel: "\u0130ptal", "copy.invite.link": "Davet Linkini Kopyala", "create.multiplayer.project": "\xC7ok Oyunculu Proje Olu\u015Ftur", "copy.multiplayer.project": "\xC7ok Oyunculu Projeye Kopyala", select: "Se\xE7", eraser: "Silgi", draw: "\xC7izim", arrow: "Ok", text: "Yaz\u0131", sticky: "Yap\u0131\u015Fkan", rectangle: "Dikd\xF6rtgen", ellipse: "Elips", triangle: "\xDC\xE7gen", line: "\xC7izgi", rotate: "D\xF6nd\xFCr", "lock.aspect.ratio": "En Boy Oran\u0131n\u0131 Kilitle", "unlock.aspect.ratio": "En Boy Oran\u0131 Kilidini A\xE7", group: "Grupla", ungroup: "Gruplamay\u0131 Kald\u0131r", "move.to.back": "Arkaya Ta\u015F\u0131", "move.backward": "En Arkaya Ta\u015F\u0131", "move.forward": "En \xD6ne Ta\u015F\u0131", "move.to.front": "\xD6ne Ta\u015F\u0131", "reset.angle": "A\xE7\u0131y\u0131 S\u0131f\u0131rla", lock: "Kilitle", unlock: "Kilidini A\xE7", "move.to.page": "Sayfaya Ta\u015F\u0131", "flip.horizontal": "Yatay \xC7evir", "flip.vertical": "Dikey \xC7evir", move: "Ta\u015F\u0131", "to.front": "\xD6ne", forward: "En \xD6ne", backward: "En Arkaya", back: "Arkaya", language: "Dil" } }, { locale: "uk", label: "Ukrainian", messages: { "style.menu.color": "\u041A\u043E\u043B\u0456\u0440", "style.menu.fill": "\u0417\u0430\u043F\u043E\u0432\u043D\u044E\u0432\u0430\u0442\u0438", "style.menu.dash": "\u0428\u0442\u0440\u0438\u0445", "style.menu.size": "\u0420\u043E\u0437\u043C\u0456\u0440", "style.menu.keep.open": "\u0422\u0440\u0438\u043C\u0430\u0442\u0438 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438\u043C", "style.menu.font": "\u0428\u0440\u0438\u0444\u0442", "style.menu.align": "\u0412\u0438\u0440\u0456\u0432\u043D\u044F\u0442\u0438", styles: "\u0421\u0442\u0438\u043B\u044C", "zoom.in": "\u0417\u0431\u0456\u043B\u044C\u0448\u0438\u0442\u0438", "zoom.out": "\u0417\u043C\u0435\u043D\u0448\u0438\u0442\u0438", to: "\u0434\u043E", "menu.file": "\u0424\u0430\u0439\u043B", "menu.edit": "\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u043D\u043D\u044F", "menu.view": "\u0412\u0438\u0433\u043B\u044F\u0434", "menu.preferences": "\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F", "menu.sign.in": "\u0423\u0432\u0456\u0439\u0442\u0438", "menu.sign.out": "\u0412\u0438\u0439\u0442\u0438", "become.a.sponsor": "\u0421\u0442\u0430\u0442\u0438 \u0441\u043F\u043E\u043D\u0441\u043E\u0440\u043E\u043C", "zoom.to.selection": "\u041D\u0430\u0431\u043B\u0438\u0437\u0438\u0442\u0438 \u0434\u043E \u0432\u0438\u0434\u0456\u043B\u0435\u043D\u043D\u044F", "zoom.to.fit": "\u0417\u0431\u0456\u043B\u044C\u0448\u0438\u0442\u0438 \u0437\u0430 \u0440\u043E\u0437\u043C\u0456\u0440\u043E\u043C \u0435\u043A\u0440\u0430\u043D\u0443", "zoom.to": "\u041D\u0430\u0431\u043B\u0438\u0437\u0438\u0442\u0438 \u0434\u043E", "preferences.dark.mode": "\u0422\u0435\u043C\u043D\u0430 \u0442\u0435\u043C\u0430", "preferences.focus.mode": "\u041C\u0456\u043D\u0456\u043C\u0430\u043B\u0456\u0441\u0442\u0438\u0447\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C", "preferences.debug.mode": "\u0420\u0435\u0436\u0438\u043C \u043D\u0430\u043B\u0430\u0433\u043E\u0434\u0436\u0435\u043D\u043D\u044F", "preferences.show.grid": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0441\u0456\u0442\u043A\u0443", "preferences.use.cad.selection": "\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0432\u0430\u0442\u0438 CAD \u0432\u0438\u0434\u0456\u043B\u0435\u043D\u043D\u044F", "preferences.keep.stylemenu.open": "\u0422\u0440\u0438\u043C\u0430\u0442\u0438 \u043C\u0435\u043D\u044E \u0441\u0442\u0438\u043B\u0456\u0432 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438\u043C", "preferences.always.show.snaps": "\u0417\u0430\u0432\u0436\u0434\u0438 \u043F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043F\u0440\u0438\u0432'\u044F\u0437\u043A\u0438", "preferences.rotate.handles": "\u0420\u0443\u0447\u043A\u0438 \u043E\u0431\u0435\u0440\u0442\u0430\u043D\u043D\u044F", "preferences.binding.handles": "\u0420\u0443\u0447\u043A\u0438 \u043F\u0440\u0438\u0432'\u044F\u0437\u043A\u0438", "preferences.clone.handles": "\u0420\u0443\u0447\u043A\u0438 \u043A\u043B\u043E\u043D\u0443\u0432\u0430\u043D\u043D\u044F", undo: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438", redo: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438", cut: "\u0412\u0438\u0440\u0456\u0437\u0430\u0442\u0438", copy: "\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438", paste: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u0438", "copy.as": "\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u044F\u043A", "export.as": "\u0415\u043A\u0441\u043F\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u044F\u043A", "select.all": "\u041E\u0431\u0440\u0430\u0442\u0438 \u0432\u0441\u0435", "select.none": "\u0417\u043D\u044F\u0442\u0438 \u0432\u0438\u0434\u0456\u043B\u0435\u043D\u043D\u044F", delete: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438", "new.project": "\u041D\u043E\u0432\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", open: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438", save: "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438", "save.as": "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u044F\u043A", "upload.media": "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043C\u0435\u0434\u0456\u0430", "create.page": "\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443", "new.page": "\u041D\u043E\u0432\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430", "page.name": "\u041D\u0430\u0437\u0432\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438", duplicate: "\u0414\u0443\u0431\u043B\u044E\u0432\u0430\u0442\u0438", cancel: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438", "copy.invite.link": "\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u0437\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u043D\u044F", "create.multiplayer.project": "\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u0431\u0430\u0433\u0430\u0442\u043E\u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0446\u044C\u043A\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", "copy.multiplayer.project": "\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u0432 \u0431\u0430\u0433\u0430\u0442\u043E\u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0446\u044C\u043A\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442", select: "\u0412\u0438\u0431\u0438\u0440\u0430\u0442\u0438", eraser: "\u041B\u0430\u0441\u0442\u0438\u043A", draw: "\u041C\u0430\u043B\u044E\u0432\u0430\u0442\u0438", arrow: "\u0421\u0442\u0440\u0456\u043B\u043A\u0430", text: "\u0422\u0435\u043A\u0441\u0442", sticky: "\u041D\u043E\u0442\u0430\u0442\u043A\u0430", rectangle: "\u041F\u0440\u044F\u043C\u043E\u043A\u0443\u0442\u043D\u0438\u043A", ellipse: "\u0415\u043B\u0456\u043F\u0441", triangle: "\u0422\u0440\u0438\u043A\u0443\u0442\u043D\u0438\u043A", line: " \u041B\u0456\u043D\u0456\u044F", rotate: "\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438", "lock.aspect.ratio": "\u0417\u0430\u0431\u043B\u043E\u043A\u0443\u0432\u0430\u0442\u0438 \u0441\u043F\u0456\u0432\u0432\u0456\u0434\u043D\u043E\u0448\u0435\u043D\u043D\u044F \u0441\u0442\u043E\u0440\u0456\u043D", "unlock.aspect.ratio": " \u0420\u043E\u0437\u0431\u043B\u043E\u043A\u0443\u0432\u0430\u0442\u0438 \u0441\u043F\u0456\u0432\u0432\u0456\u0434\u043D\u043E\u0448\u0435\u043D\u043D\u044F \u0441\u0442\u043E\u0440\u0456\u043D", group: "\u0417\u0433\u0440\u0443\u043F\u0443\u0432\u0430\u0442\u0438", ungroup: " \u0420\u043E\u0437\u0433\u0440\u0443\u043F\u0443\u0432\u0430\u0442\u0438", "move.to.back": "\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u043D\u0430\u0437\u0430\u0434", "move.backward": "\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u043D\u0430 \u0437\u0430\u0434\u043D\u0456\u0439 \u043F\u043B\u0430\u043D", "move.forward": "\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u0432\u043F\u0435\u0440\u0435\u0434", "move.to.front": "\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043F\u043B\u0430\u043D", "reset.angle": "\u0421\u043A\u0438\u0434\u0430\u043D\u043D\u044F \u043A\u0443\u0442\u0430", lock: "\u0411\u043B\u043E\u043A\u0443\u0432\u0430\u043D\u043D\u044F", unlock: " \u0420\u043E\u0437\u0431\u043B\u043E\u043A\u0443\u0432\u0430\u043D\u043D\u044F", "move.to.page": "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443", "flip.horizontal": "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E", "flip.vertical": "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E", move: "\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438", "to.front": "\u041D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043F\u043B\u0430\u043D", forward: " \u0412\u043F\u0435\u0440\u0435\u0434", backward: "\u041D\u0430 \u0437\u0430\u0434\u043D\u0456\u0439 \u043F\u043B\u0430\u043D", back: "\u041D\u0430\u0437\u0430\u0434", language: "\u041C\u043E\u0432\u0430" } }, { locale: "zh-ch", label: "\u7B80\u4F53\u4E2D\u6587", messages: { "style.menu.color": "\u989C\u8272", "style.menu.fill": "\u586B\u5145", "style.menu.dash": "\u8FB9\u6846", "style.menu.size": "\u5C3A\u5BF8", "style.menu.keep.open": "\u4FDD\u6301\u5E38\u5F00", "style.menu.font": "\u5B57\u4F53", "style.menu.align": "\u5BF9\u9F50", styles: "\u6837\u5F0F", "zoom.in": "\u653E\u5927", "zoom.out": "\u7F29\u5C0F", to: "\u7F29\u653E\u81F3", "menu.tools": "\u5DE5\u5177", "menu.transform": "\u8F6C\u6362", "menu.file": "\u6587\u4EF6", "menu.edit": "\u7F16\u8F91", "menu.view": "\u89C6\u56FE", "menu.preferences": "\u504F\u597D", "menu.sign.in": "\u767B\u5F55", "menu.sign.out": "\u767B\u51FA", search: "\u641C\u7D22", "become.a.sponsor": "\u6210\u4E3A\u8D5E\u52A9\u8005", "zoom.to.selection": "\u7F29\u653E\u9009\u4E2D", "zoom.to.fit": "\u81EA\u9002\u5E94\u7F29\u653E", "zoom.to": "\u7F29\u653E\u81F3", "zoom.to.content": "\u7F29\u653E\u81F3\u5185\u5BB9", "preferences.dark.mode": "\u6697\u9ED1\u6A21\u5F0F", "preferences.focus.mode": "\u4E13\u6CE8\u6A21\u5F0F", "preferences.debug.mode": "\u8C03\u8BD5\u6A21\u5F0F", "preferences.show.grid": "\u663E\u793A\u7F51\u683C", "preferences.use.cad.selection": "\u4F7F\u7528 CAD \u9009\u62E9", "preferences.keep.stylemenu.open": "\u4FDD\u6301\u6837\u5F0F\u83DC\u5355\u5E38\u5F00", "preferences.always.show.snaps": "\u603B\u662F\u5C55\u793A\u5BF9\u9F50\u7EBF", "preferences.rotate.handles": "\u65CB\u8F6C\u624B\u67C4", "preferences.binding.handles": "\u6346\u7ED1\u624B\u67C4", "preferences.clone.handles": "\u514B\u9686\u624B\u67C4", undo: "\u64A4\u9500", redo: "\u91CD\u505A", cut: "\u526A\u5207", copy: "\u590D\u5236", paste: "\u7C98\u8D34", "copy.as": "\u590D\u5236\u4E3A", "export.as": "\u5BFC\u51FA\u4E3A", "select.all": "\u9009\u4E2D\u5168\u90E8", "select.none": "\u53D6\u6D88\u9009\u4E2D", delete: "\u5220\u9664", "new.project": "\u65B0\u9879\u76EE", open: "\u6253\u5F00", save: "\u4FDD\u5B58", "save.as": "\u4FDD\u5B58\u4E3A", "upload.media": "\u4E0A\u4F20\u5A92\u4F53\u6587\u4EF6", "create.page": "\u521B\u5EFA\u9875\u9762", "new.page": "\u65B0\u9875\u9762", "page.name": "\u9875\u9762\u540D\u79F0", duplicate: "\u590D\u5236", cancel: "\u53D6\u6D88", "copy.invite.link": "\u590D\u5236\u9080\u8BF7\u94FE\u63A5", "create.multiplayer.project": "\u521B\u5EFA\u591A\u4EBA\u9879\u76EE", "copy.multiplayer.project": "\u590D\u5236\u5230\u591A\u4EBA\u9879\u76EE", select: "\u9009\u62E9", eraser: "\u6A61\u76AE", draw: "\u753B\u7B14", arrow: "\u7BAD\u5934", text: "\u6587\u672C", sticky: "\u4FBF\u5229\u8D34", rectangle: "\u77E9\u5F62", ellipse: "\u692D\u5706\u5F62", triangle: "\u4E09\u89D2\u5F62", line: "\u76F4\u7EBF", rotate: "\u65CB\u8F6C", "lock.aspect.ratio": "\u9501\u5B9A\u5BBD\u9AD8\u6BD4", "unlock.aspect.ratio": "\u89E3\u9501\u5BBD\u9AD8\u6BD4", group: "\u5206\u7EC4", ungroup: "\u53D6\u6D88\u5206\u7EC4", "move.to.back": "\u7F6E\u5E95", "move.backward": "\u4E0B\u79FB\u4E00\u5C42", "move.forward": "\u4E0A\u79FB\u4E00\u5C42", "move.to.front": "\u7F6E\u9876", "reset.angle": "\u91CD\u7F6E\u65CB\u8F6C\u89D2\u5EA6", lock: "\u9501\u5B9A", unlock: "\u89E3\u9501", "move.to.page": "\u79FB\u52A8\u5230\u9875\u9762", "flip.horizontal": "\u6C34\u5E73\u7FFB\u8F6C", "flip.vertical": "\u5782\u76F4\u7FFB\u8F6C", move: "\u79FB\u52A8", "to.front": "\u7F6E\u9876", forward: "\u4E0A\u4E00\u5C42", backward: "\u4E0B\u4E00\u5C42", back: "\u7F6E\u5E95", language: "\u8BED\u8A00", "keyboard.shortcuts": "\u952E\u76D8\u5FEB\u6377\u952E", "translation.link": "\u4E86\u89E3\u66F4\u591A", page: "\u9875\u9762", "dock.position": "\u951A\u70B9\u4F4D\u7F6E", bottom: "\u4E0B\u9762", left: "\u5DE6\u9762", right: "\u53F3\u9762", top: "\u4E0A\u9762", "export.background": "\u5BFC\u51FA\u80CC\u666F\u8272", transparent: "\u900F\u660E", auto: "\u81EA\u52A8", light: "\u660E\u4EAE", dark: "\u6697\u9ED1", "copy.readonly.link": "\u590D\u5236\u53EA\u8BFB\u94FE\u63A5", image: "\u56FE\u7247", "align.distribute": "\u5BF9\u9F50 / \u5206\u6563", "dialog.save.firsttime": "\u60A8\u662F\u5426\u60F3\u4FDD\u5B58\u5F53\u524D\u7684\u9879\u76EE\uFF1F", "dialog.save.again": "\u60A8\u662F\u5426\u60F3\u4FDD\u5B58\u5BF9\u5F53\u524D\u9879\u76EE\u7684\u66F4\u6539\uFF1F", "dialog.cancel": "\u53D6\u6D88", "dialog.no": "\u5426", "dialog.yes": "\u662F" } }, { locale: "zh-tw", label: "\u7E41\u9AD4\u4E2D\u6587 (\u53F0\u7063)", messages: { "style.menu.color": "\u984F\u8272", "style.menu.fill": "\u586B\u5145", "style.menu.dash": "\u865B\u7DDA", "style.menu.size": "\u5927\u5C0F", "style.menu.keep.open": "\u4FDD\u6301\u958B\u555F", "style.menu.font": "\u5B57\u578B", "style.menu.align": "\u5C0D\u9F4A", styles: "\u6A23\u5F0F", "zoom.in": "\u653E\u5927", "zoom.out": "\u7E2E\u5C0F", to: "\u81F3", "menu.file": "\u6A94\u6848", "menu.edit": "\u7DE8\u8F2F", "menu.view": "\u6AA2\u8996", "menu.preferences": "\u9078\u9805", "menu.sign.in": "\u767B\u5165", "menu.sign.out": "\u767B\u51FA", "become.a.sponsor": "\u6210\u70BA\u8D0A\u52A9\u8005", "zoom.to.selection": "\u7E2E\u653E\u81F3\u9078\u53D6\u7BC4\u570D", "zoom.to.fit": "\u7E2E\u653E\u81F3\u9069\u7576\u5927\u5C0F", "zoom.to": "\u7E2E\u653E\u81F3", "preferences.dark.mode": "\u6DF1\u8272\u6A21\u5F0F", "preferences.focus.mode": "\u5C08\u6CE8\u6A21\u5F0F", "preferences.debug.mode": "\u9664\u932F\u6A21\u5F0F", "preferences.show.grid": "\u986F\u793A\u7DB2\u683C", "preferences.use.cad.selection": "\u4F7F\u7528 CAD \u9078\u53D6", "preferences.keep.stylemenu.open": "\u6A23\u5F0F\u9078\u55AE\u4FDD\u6301\u958B\u555F", "preferences.always.show.snaps": "\u6C38\u9060\u986F\u793A\u5C0D\u9F4A\u7DDA", "preferences.rotate.handles": "\u65CB\u8F49\u63A7\u9EDE", "preferences.binding.handles": "\u7D81\u5B9A\u63A7\u9EDE", "preferences.clone.handles": "\u8907\u88FD\u63A7\u9EDE", undo: "\u5FA9\u539F", redo: "\u53D6\u6D88\u5FA9\u539F", cut: "\u526A\u4E0B", copy: "\u8907\u88FD", paste: "\u8CBC\u4E0A", "copy.as": "\u8907\u88FD\u6210", "export.as": "\u532F\u51FA\u6210", "select.all": "\u5168\u9078", "select.none": "\u53D6\u6D88\u9078\u53D6", delete: "\u522A\u9664", "new.project": "\u65B0\u5C08\u6848", open: "\u958B\u555F", save: "\u5132\u5B58", "save.as": "\u53E6\u5B58\u70BA", "upload.media": "\u4E0A\u50B3\u5A92\u9AD4", "create.page": "\u5EFA\u7ACB\u9801\u9762", "new.page": "\u65B0\u9801\u9762", "page.name": "\u9801\u9762\u540D\u7A31", duplicate: "\u8907\u88FD", cancel: "\u53D6\u6D88", "copy.invite.link": "\u8907\u88FD\u9080\u8ACB\u9023\u7D50", "copy.readonly.link": "\u8907\u88FD\u552F\u8B80\u9023\u7D50", "create.multiplayer.project": "\u5EFA\u7ACB\u591A\u4EBA\u5C08\u6848", "copy.multiplayer.project": "\u8907\u88FD\u81F3\u591A\u4EBA\u5C08\u6848", select: "\u9078\u53D6", eraser: "\u6A61\u76AE\u64E6", draw: "\u624B\u7E6A", arrow: "\u7BAD\u982D", text: "\u6587\u5B57", sticky: "\u4FBF\u5229\u8CBC", rectangle: "\u9577\u65B9\u5F62", ellipse: "\u6A62\u5713\u5F62", triangle: "\u4E09\u89D2\u5F62", line: "\u76F4\u7DDA", rotate: "\u65CB\u8F49", "lock.aspect.ratio": "\u9396\u5B9A\u9577\u5BEC\u6BD4", "unlock.aspect.ratio": "\u89E3\u9396\u9577\u5BEC\u6BD4", group: "\u7D44\u6210\u7FA4\u7D44", ungroup: "\u53D6\u6D88\u7FA4\u7D44", "move.to.back": "\u79FB\u5230\u6700\u4E0B\u5C64", "move.backward": "\u4E0B\u79FB\u4E00\u5C64", "move.forward": "\u4E0A\u79FB\u4E00\u5C64", "move.to.front": "\u79FB\u5230\u6700\u4E0A\u5C64", "reset.angle": "\u91CD\u8A2D\u89D2\u5EA6", lock: "\u9396\u5B9A", unlock: "\u89E3\u9396", "move.to.page": "\u79FB\u81F3\u9801\u9762", "flip.horizontal": "\u6C34\u5E73\u7FFB\u8F49", "flip.vertical": "\u5782\u76F4\u7FFB\u8F49", move: "\u79FB\u52D5", "to.front": "\u5230\u6700\u4E0A\u5C64", forward: "\u5230\u4E0A\u4E00\u5C64", backward: "\u5230\u4E0B\u4E00\u5C64", back: "\u5230\u6700\u4E0B\u5C64", language: "\u8A9E\u8A00", "translation.link": "\u4E86\u89E3\u8A73\u60C5", "dock.position": "\u5DE5\u5177\u5217\u4F4D\u7F6E", bottom: "\u4E0B\u65B9", left: "\u5DE6\u5074", right: "\u53F3\u5074", top: "\u4E0A\u65B9", page: "\u9801\u9762" } }];
  aG.sort((e10, t10) => e10.locale < t10.locale ? -1 : 1);
  var aY = B.createContext({}), { styled: aW, createTheme: aV } = s4({ themeMap: ag({}, sS), theme: { colors: { bounds: "rgba(65, 132, 244, 1.000)", boundsBg: "rgba(65, 132, 244, 0.05)", hover: "#ececec", overlay: "rgba(0, 0, 0, 0.15)", overlayContrast: "rgba(255, 255, 255, 0.15)", panel: "#fefefe", panelContrast: "#ffffff", selected: "rgba(66, 133, 244, 1.000)", selectedContrast: "#fefefe", text: "#333333", tooltip: "#1d1d1d", tooltipContrast: "#ffffff", warn: "rgba(255, 100, 100, 1)", canvas: "rgb(248, 249, 250)" }, shadows: { 2: "0px 1px 1px rgba(0, 0, 0, 0.14)", 3: "0px 2px 3px rgba(0, 0, 0, 0.14)", 4: "0px 4px 5px -1px rgba(0, 0, 0, 0.14)", 8: "0px 12px 17px rgba(0, 0, 0, 0.14)", 12: "0px 12px 17px rgba(0, 0, 0, 0.14)", 24: "0px 24px 38px rgba(0, 0, 0, 0.14)", key: "1px 1px rgba(0,0,0,1)", panel: `0px 0px 16px -1px rgba(0, 0, 0, 0.05), 
        0px 0px 16px -8px rgba(0, 0, 0, 0.05), 
        0px 0px 16px -12px rgba(0, 0, 0, 0.12),
        0px 0px 2px 0px rgba(0, 0, 0, 0.08)` }, space: { 0: "2px", 1: "3px", 2: "4px", 3: "8px", 4: "12px", 5: "16px", 6: "32px", 7: "48px" }, fontSizes: { 0: "10px", 1: "12px", 2: "13px", 3: "16px", 4: "18px" }, fonts: { ui: '"Recursive", system-ui, sans-serif', body: '"Recursive", system-ui, sans-serif', mono: '"Recursive Mono", monospace' }, fontWeights: {}, lineHeights: {}, letterSpacings: {}, sizes: {}, borderWidths: { 0: "$1" }, borderStyles: {}, radii: { 0: "2px", 1: "4px", 2: "8px", 3: "12px", 4: "16px" }, zIndices: {}, transitions: {} }, media: { micro: "(max-width: 370px)", sm: "(min-width: 640px)", md: "(min-width: 768px)", lg: "(min-width: 1024px)" }, utils: { zStrokeWidth: () => (e10) => Array.isArray(e10) ? { strokeWidth: `calc(${e10[0]}px / var(--camera-zoom))` } : { strokeWidth: `calc(${e10}px / var(--camera-zoom))` } } }), aZ = aV({ colors: { bounds: "rgba(38, 150, 255, 1.000)", boundsBg: "rgba(38, 150, 255, 0.05)", hover: "#444A50", overlay: "rgba(0, 0, 0, 0.15)", overlayContrast: "rgba(255, 255, 255, 0.15)", panel: "#363D44", panelContrast: "#49555f", selected: "rgba(38, 150, 255, 1.000)", selectedContrast: "#fefefe", text: "#f8f9fa", tooltip: "#1d1d1d", tooltipContrast: "#ffffff", canvas: "#212529" }, shadows: { 2: "0px 1px 1px rgba(0, 0, 0, 0.24)", 3: "0px 2px 3px rgba(0, 0, 0, 0.24)", 4: "0px 4px 5px -1px rgba(0, 0, 0, 0.24)", 8: "0px 12px 17px rgba(0, 0, 0, 0.24)", 12: "0px 12px 17px rgba(0, 0, 0, 0.24)", 24: "0px 24px 38px rgba(0, 0, 0, 0.24)", panel: `0px 0px 16px -1px rgba(0, 0, 0, 0.05), 
      0px 0px 16px -8px rgba(0, 0, 0, 0.09), 
      0px 0px 16px -12px rgba(0, 0, 0, 0.2)` } }), aq = (e10) => e10.appState.isLoading;
  function aJ() {
    let e10 = aK().useStore(aq);
    return B.createElement(aQ, { hidden: !e10 }, B.createElement(iH, { id: "loading", values: { dots: "..." } }));
  }
  var aQ = aW("div", { position: "absolute", top: 0, left: "50%", transform: "translate(-50%, 0)", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", padding: "8px 16px", fontFamily: "var(--fonts-ui)", fontSize: "var(--fontSizes-1)", boxShadow: "var(--shadows-panel)", backgroundColor: "white", zIndex: 200, pointerEvents: "none", "& > div > *": { pointerEvents: "all" }, variants: { transform: { hidden: { transform: "translate(-50%, 100%)" }, visible: { transform: "translate(-50%, 0%)" } } } }), a0 = "-0.03em", a1 = [0.5, 0.5], a2 = ".tldr", a5 = { linear: (e10) => e10, easeInQuad: (e10) => e10 * e10, easeOutQuad: (e10) => e10 * (2 - e10), easeInOutQuad: (e10) => e10 < 0.5 ? 2 * e10 * e10 : -1 + (4 - 2 * e10) * e10, easeInCubic: (e10) => e10 * e10 * e10, easeOutCubic: (e10) => --e10 * e10 * e10 + 1, easeInOutCubic: (e10) => e10 < 0.5 ? 4 * e10 * e10 * e10 : (e10 - 1) * (2 * e10 - 2) * (2 * e10 - 2) + 1, easeInQuart: (e10) => e10 * e10 * e10 * e10, easeOutQuart: (e10) => 1 - --e10 * e10 * e10 * e10, easeInOutQuart: (e10) => e10 < 0.5 ? 8 * e10 * e10 * e10 * e10 : 1 - 8 * --e10 * e10 * e10 * e10, easeInQuint: (e10) => e10 * e10 * e10 * e10 * e10, easeOutQuint: (e10) => 1 + --e10 * e10 * e10 * e10 * e10, easeInOutQuint: (e10) => e10 < 0.5 ? 16 * e10 * e10 * e10 * e10 * e10 : 1 + 16 * --e10 * e10 * e10 * e10 * e10, easeInSine: (e10) => 1 - Math.cos(e10 * Math.PI / 2), easeOutSine: (e10) => Math.sin(e10 * Math.PI / 2), easeInOutSine: (e10) => -(Math.cos(Math.PI * e10) - 1) / 2, easeInExpo: (e10) => e10 <= 0 ? 0 : Math.pow(2, 10 * e10 - 10), easeOutExpo: (e10) => e10 >= 1 ? 1 : 1 - Math.pow(2, -10 * e10), easeInOutExpo: (e10) => e10 <= 0 ? 0 : e10 >= 1 ? 1 : e10 < 0.5 ? Math.pow(2, 20 * e10 - 10) / 2 : (2 - Math.pow(2, -20 * e10 + 10)) / 2 }, a3 = ["#EC5E41", "#F2555A", "#F04F88", "#E34BA9", "#BD54C6", "#9D5BD2", "#7B66DC", "#02B1CC", "#11B3A3", "#39B178", "#55B467", "#FF802B"], a8 = "u" > typeof Window && /^((?!chrome|android).)*safari/i.test(navigator.userAgent), a6 = "u" > typeof Window && /linux/i.test(navigator.userAgent), a4 = [".png", ".svg", ".jpg", ".jpeg", ".gif"], a9 = a8 ? [] : [".mp4", ".webm"], a7 = {};
  function oe(e10, t10) {
    let n10 = te.getFromCache(t10, e10, () => {
      let [t11, n11] = e10.size;
      return { minX: 0, maxX: t11, minY: 0, maxY: n11, width: t11, height: n11 };
    });
    return te.translateBounds(n10, e10.point);
  }
  af(a7, { LabelMask: () => oc, PolygonUtils: () => op, TextAreaUtils: () => oj, TextLabel: () => oK, clearPrevSize: () => oa, defaultStyle: () => oD, defaultTextStyle: () => oR, fills: () => oS, getBoundsRectangle: () => oe, getFontFace: () => oB, getFontSize: () => oC, getFontStyle: () => oT, getOffsetPolygon: () => og, getShapeStyle: () => oO, getStickyFontSize: () => oM, getStickyFontStyle: () => o_, getStickyShapeStyle: () => oA, getStrokeWidth: () => oP, getTextAlign: () => on, getTextLabelSize: () => oo, getTextSvgElement: () => od, stickyFills: () => ob, strokes: () => oy, transformRectangle: () => oW, transformSingleRectangle: () => oV });
  var ot = { start: "left", middle: "center", end: "right", justify: "justify" };
  function on(e10 = "start") {
    return ot[e10];
  }
  null == (lS = document.getElementById("__textLabelMeasure")) || lS.remove(), (x = document.createElement("pre")).id = "__textLabelMeasure", Object.assign(x.style, { whiteSpace: "pre", width: "auto", border: "1px solid transparent", padding: "4px", margin: "0px", letterSpacing: a0, opacity: "0", position: "absolute", top: "-500px", left: "0px", zIndex: "9999", pointerEvents: "none", userSelect: "none", alignmentBaseline: "mathematical", dominantBaseline: "mathematical", lineHeight: 1.3 }), x.tabIndex = -1, document.body.appendChild(x);
  var oi = "", os = "", or = [0, 0];
  function oa() {
    oi = "";
  }
  function oo(e10, t10) {
    return e10 ? x ? (x.parent || document.body.appendChild(x), e10 === oi && t10 === os) ? or : (oi = e10, os = t10, x.textContent = e10, x.style.font = t10, or = [x.offsetWidth || 1, x.offsetHeight || 1]) : [10, 10] : [16, 32];
  }
  var ol = RegExp(`${[32, 160, 4961, 65792, 65793, 4153, 4241].map((e10) => String.fromCodePoint(e10)).join("|")}`);
  function od(e10, t10, n10, i10, s10, r10 = false) {
    let a10 = "normal", o10 = (function(e11) {
      let t11 = document.createElement("div");
      t11.style.setProperty("position", "absolute"), t11.style.setProperty("top", "-9999px"), t11.style.setProperty("left", "-9999px"), t11.style.setProperty("width", e11.width + "px"), t11.style.setProperty("height", "min-content"), t11.style.setProperty("font-size", e11.fontSize + "px"), t11.style.setProperty("font-family", e11.fontFamily), t11.style.setProperty("font-weight", e11.fontWeight), t11.style.setProperty("line-height", e11.lineHeight * e11.fontSize + "px"), t11.style.setProperty("letter-spacing", e11.letterSpacing), t11.style.setProperty("text-align", e11.textAlign), document.body.appendChild(t11);
      let n11 = e11.text.split(ol).flatMap((e12) => e12.replaceAll(`
`, ` 
`)).join(" ").split(" ");
      t11.innerText = n11[0];
      let i11 = t11.offsetHeight, s11 = [n11[0]], r11 = [s11];
      for (let e12 = 1; e12 < n11.length; e12++) {
        let a11 = n11[e12];
        t11.innerText += " " + a11;
        let o11 = t11.offsetHeight;
        o11 > i11 && (i11 = o11, s11 = [], r11.push(s11)), s11.push(a11);
      }
      return t11.remove(), r11.map((e12) => e12.join(" "));
    })({ text: e10, wrap: r10, width: s10, fontSize: t10, fontWeight: a10, fontFamily: n10, fontStyle: "normal", textAlign: "left", letterSpacing: a0, lineHeight: 1 }), l10 = document.createElementNS("http://www.w3.org/2000/svg", "text");
    l10.setAttribute("font-size", t10 + "px"), l10.setAttribute("font-family", n10), l10.setAttribute("font-weight", a10), l10.setAttribute("line-height", 1.3 * t10 + "px"), l10.setAttribute("letter-spacing", a0), l10.setAttribute("text-align", null != i10 ? i10 : "left"), l10.setAttribute("dominant-baseline", "mathematical"), l10.setAttribute("alignment-baseline", "mathematical");
    let d2 = o10.map((e11, n11) => {
      let i11 = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
      return i11.textContent = e11 + `
`, i11.setAttribute("y", 1.3 * t10 * (n11 + 0.5) + "px"), l10.appendChild(i11), i11;
    });
    switch (i10) {
      case "middle":
        l10.setAttribute("text-align", "center"), l10.setAttribute("text-anchor", "middle"), d2.forEach((e11) => e11.setAttribute("x", 4 + s10 / 2 + ""));
        break;
      case "end":
        l10.setAttribute("text-align", "right"), l10.setAttribute("text-anchor", "end"), d2.forEach((e11) => e11.setAttribute("x", 4 + s10 + ""));
        break;
      default:
        l10.setAttribute("text-align", "left"), l10.setAttribute("text-anchor", "start"), d2.forEach((e11) => e11.setAttribute("x", "4"));
    }
    return l10;
  }
  function oc({ id: e10, bounds: t10, labelSize: n10, offset: i10, scale: s10 = 1 }) {
    return B.createElement("defs", null, B.createElement("mask", { id: e10 + "_clip" }, B.createElement("rect", { x: -100, y: -100, width: t10.width + 200, height: t10.height + 200, fill: "white" }), B.createElement("rect", { x: t10.width / 2 - n10[0] / 2 * s10 + ((null == i10 ? void 0 : i10[0]) || 0), y: t10.height / 2 - n10[1] / 2 * s10 + ((null == i10 ? void 0 : i10[1]) || 0), width: n10[0] * s10, height: n10[1] * s10, rx: 4 * s10, ry: 4 * s10, fill: "black", opacity: Math.max(s10, 0.8) })));
  }
  var oh = 2 * Math.PI, ou = class {
    static inwardEdgeNormal(e10) {
      let t10 = rt.sub(e10[1], e10[0]), n10 = rt.len2(t10);
      return [-t10[0] / n10, t10[1] / n10];
    }
    static outwardEdgeNormal(e10) {
      return rt.neg(ou.inwardEdgeNormal(e10));
    }
    static isReflexVertex(e10, t10) {
      let n10 = e10.length, i10 = e10[(t10 + n10 - 1) % n10], s10 = e10[t10], r10 = e10[(t10 + 1) % n10];
      return 0 > ou.leftSide(i10, r10, s10);
    }
    static getEdges(e10) {
      return e10.map((t10, n10) => [t10, e10[(n10 + 1) % e10.length]]);
    }
    static edgesIntersection([e10, t10], [n10, i10]) {
      let s10 = (i10[1] - n10[1]) * (t10[0] - e10[0]) - (i10[0] - n10[0]) * (t10[1] - e10[1]);
      if (0 == s10) return null;
      let r10 = ((i10[0] - n10[0]) * (e10[1] - n10[1]) - (i10[1] - n10[1]) * (e10[0] - n10[0])) / s10, a10 = ((t10[0] - e10[0]) * (e10[1] - n10[1]) - (t10[1] - e10[1]) * (e10[0] - n10[0])) / s10;
      return r10 < 0 || a10 < 0 || r10 > 1 || a10 > 1 ? null : [e10[0] + r10 * (t10[0] - e10[0]), e10[1] + r10 * (t10[1] - e10[1])];
    }
    static appendArc(e10, t10, n10, i10, s10, r10 = false) {
      let a10 = [...e10], o10 = Math.atan2(i10[1] - t10[1], i10[0] - t10[0]), l10 = Math.atan2(s10[1] - t10[1], s10[0] - t10[0]);
      o10 < 0 && (o10 += oh), l10 < 0 && (l10 += oh);
      let d2 = o10 > l10 ? o10 - l10 : o10 + oh - l10, c2 = (r10 ? -d2 : oh - d2) / 5;
      a10.push(i10);
      for (let e11 = 1; e11 < 5; ++e11) {
        let i11 = o10 + c2 * e11;
        a10.push([t10[0] + Math.cos(i11) * n10, t10[1] + Math.sin(i11) * n10]);
      }
      return a10.push(s10), a10;
    }
    static createOffsetEdge(e10, t10) {
      return e10.map((e11) => rt.add(e11, t10));
    }
    static getOffsetPolygon(e10, t10 = 0) {
      let n10 = ou.getEdges(e10), i10 = n10.map((e11) => ou.createOffsetEdge(e11, rt.mul(ou.outwardEdgeNormal(e11), t10))), s10 = [];
      for (let e11 = 0; e11 < i10.length; e11++) {
        let r10 = i10[e11], a10 = i10[(e11 + i10.length - 1) % i10.length], o10 = ou.edgesIntersection(a10, r10);
        o10 ? s10.push(o10) : ou.appendArc(s10, n10[e11][0], t10, a10[1], r10[0], false);
      }
      return s10;
    }
    static createPaddingPolygon(e10, t10 = 0) {
      let n10 = e10.map((e11) => ou.createOffsetEdge(e11, ou.inwardEdgeNormal(e11))), i10 = [];
      for (let s10 = 0; s10 < n10.length; s10++) {
        let r10 = n10[s10], a10 = n10[(s10 + n10.length - 1) % n10.length], o10 = ou.edgesIntersection(a10, r10);
        o10 ? i10.push(o10) : ou.appendArc(i10, e10[s10][0], t10, a10[1], r10[0], true);
      }
      return i10;
    }
  }, op = ou;
  function og(e10, t10) {
    if (e10.length < 3) throw Error("Polygon must have at least 3 points");
    let n10 = e10.length;
    return e10.map((t11, i10) => [t11, e10[(i10 + 1) % n10]]).map(([e11, n11]) => {
      let i10 = rt.mul(rt.per(rt.uni(rt.sub(n11, e11))), t10);
      return [rt.add(e11, i10), rt.add(n11, i10)];
    }).map((e11, t11, n11) => {
      let i10 = (function(e12, t12) {
        let n12 = rt.slope(e12[0], e12[1]), i11 = rt.slope(t12[0], t12[1]);
        if (n12 === i11) return;
        if (Number.isNaN(n12) && !Number.isNaN(i11)) return [e12[0][0], (e12[0][0] - t12[0][0]) * i11 + t12[0][1]];
        if (Number.isNaN(i11) && !Number.isNaN(n12)) return [t12[0][0], (t12[0][0] - e12[0][0]) * n12 + e12[0][1]];
        let s10 = (n12 * e12[0][0] - i11 * t12[0][0] + t12[0][1] - e12[0][1]) / (n12 - i11), r10 = i11 * (s10 - t12[0][0]) + t12[0][1];
        return [s10, r10];
      })(e11, n11[(t11 + 1) % n11.length]);
      if (void 0 === i10) throw Error("Expected an intersection");
      return i10;
    });
  }
  av(op, "leftSide", rt.isLeft);
  var om = "#fafafa", of = "#343d45", ov = { white: "#f0f1f3", lightGray: "#c6cbd1", gray: "#788492", black: "#1d1d1d", green: "#36b24d", cyan: "#0e98ad", blue: "#1c7ed6", indigo: "#4263eb", violet: "#7746f1", red: "#ff2133", orange: "#ff9433", yellow: "#ffc936" }, ob = { light: am(ag({}, Object.fromEntries(Object.entries(ov).map(([e10, t10]) => [e10, te.lerpColor(t10, om, 0.45)]))), { white: "#ffffff", black: "#3d3d3d" }), dark: am(ag({}, Object.fromEntries(Object.entries(ov).map(([e10, t10]) => [e10, te.lerpColor(te.lerpColor(t10, "#999999", 0.3), of, 0.4)]))), { white: "#1d1d1d", black: "#bbbbbb" }) }, oy = { light: am(ag({}, ov), { white: "#1d1d1d" }), dark: am(ag({}, Object.fromEntries(Object.entries(ov).map(([e10, t10]) => [e10, te.lerpColor(t10, of, 0.1)]))), { white: "#cecece", black: "#cecece" }) }, oS = { light: am(ag({}, Object.fromEntries(Object.entries(ov).map(([e10, t10]) => [e10, te.lerpColor(t10, om, 0.82)]))), { white: "#fefefe" }), dark: am(ag({}, Object.fromEntries(Object.entries(ov).map(([e10, t10]) => [e10, te.lerpColor(t10, of, 0.82)]))), { white: "rgb(30,33,37)", black: "#1e1e1f" }) }, oI = { small: 2, medium: 3.5, large: 5 }, ow = { small: 28, medium: 48, large: 96, auto: "auto" }, ok = { script: '"Caveat Brush"', sans: '"Source Sans Pro"', serif: '"Crimson Pro"', mono: '"Source Code Pro"' }, oE = { script: 1, sans: 1, serif: 1, mono: 1 }, ox = { small: 24, medium: 36, large: 48, auto: "auto" };
  function oP(e10) {
    return oI[e10];
  }
  function oC(e10, t10 = "script") {
    return ow[e10] * oE[t10];
  }
  function oB(e10 = "script") {
    return ok[e10];
  }
  function oM(e10) {
    return ox[e10];
  }
  function oT(e10) {
    let t10 = oC(e10.size, e10.font), n10 = oB(e10.font), { scale: i10 = 1 } = e10;
    return `${t10 * i10}px/1.3 ${n10}`;
  }
  function o_(e10) {
    let t10 = ox[e10.size], n10 = oB(e10.font), { scale: i10 = 1 } = e10;
    return `${t10 * i10}px/1 ${n10}`;
  }
  function oA(e10, t10 = false) {
    let { color: n10 } = e10, i10 = t10 ? "dark" : "light", s10 = "white" === n10 || "black" === n10 ? "yellow" : n10;
    return { fill: ob[i10][s10], stroke: oy[i10][s10], color: t10 ? "#1d1d1d" : "#0d0d0d" };
  }
  function oO(e10, t10) {
    let { color: n10, size: i10, isFilled: s10 } = e10, r10 = oI[i10], a10 = t10 ? "dark" : "light";
    return { stroke: oy[a10][n10], fill: s10 ? oS[a10][n10] : "none", strokeWidth: r10 };
  }
  var oD = { color: "black", size: "small", isFilled: false, dash: "draw", scale: 1 }, oR = am(ag({}, oD), { font: "script", textAlign: "middle" }), oj = class {
    static insertTextFirefox(e10, t10) {
      e10.setRangeText(t10, e10.selectionStart || 0, e10.selectionEnd || 0, "end"), e10.dispatchEvent(new InputEvent("input", { data: t10, inputType: "insertText", isComposing: false }));
    }
    static insert(e10, t10) {
      let n10 = e10.ownerDocument, i10 = n10.activeElement;
      i10 !== e10 && e10.focus(), n10.execCommand("insertText", false, t10) || oj.insertTextFirefox(e10, t10), i10 === n10.body ? e10.blur() : i10 instanceof HTMLElement && i10 !== e10 && i10.focus();
    }
    static set(e10, t10) {
      e10.select(), oj.insert(e10, t10);
    }
    static getSelection(e10) {
      let { selectionStart: t10, selectionEnd: n10 } = e10;
      return e10.value.slice(t10 || void 0, n10 || void 0);
    }
    static wrapSelection(e10, t10, n10) {
      let { selectionStart: i10, selectionEnd: s10 } = e10, r10 = oj.getSelection(e10);
      oj.insert(e10, t10 + r10 + (null != n10 ? n10 : t10)), e10.selectionStart = (i10 || 0) + t10.length, e10.selectionEnd = (s10 || 0) + t10.length;
    }
    static replace(e10, t10, n10) {
      let i10 = 0;
      e10.value.replace(t10, (...t11) => {
        let s10 = i10 + t11[t11.length - 2], r10 = t11[0].length;
        e10.selectionStart = s10, e10.selectionEnd = s10 + r10;
        let a10 = "string" == typeof n10 ? n10 : n10(...t11);
        return oj.insert(e10, a10), e10.selectionStart = s10, i10 += a10.length - r10, a10;
      });
    }
    static findLineEnd(e10, t10) {
      let n10 = e10.lastIndexOf(`
`, t10 - 1) + 1;
      return "	" !== e10.charAt(n10) ? t10 : n10 + 1;
    }
    static indent(e10) {
      var t10;
      let { selectionStart: n10, selectionEnd: i10, value: s10 } = e10, r10 = s10.slice(n10, i10), a10 = null == (t10 = /\n/g.exec(r10)) ? void 0 : t10.length;
      if (a10 && a10 > 0) {
        let t11 = s10.lastIndexOf(`
`, n10 - 1) + 1, r11 = e10.value.slice(t11, i10 - 1), a11 = r11.replace(/^|\n/g, "$&  "), o10 = a11.length - r11.length;
        e10.setSelectionRange(t11, i10 - 1), oj.insert(e10, a11), e10.setSelectionRange(n10 + 1, i10 + o10);
      } else oj.insert(e10, "  ");
    }
    static unindent(e10) {
      let { selectionStart: t10, selectionEnd: n10, value: i10 } = e10, s10 = i10.lastIndexOf(`
`, t10 - 1) + 1, r10 = oj.findLineEnd(i10, n10), a10 = e10.value.slice(s10, r10), o10 = a10.replace(/(^|\n)(\t| {1,2})/g, "$1"), l10 = a10.length - o10.length;
      e10.setSelectionRange(s10, r10), oj.insert(e10, o10);
      let d2 = /\t| {1,2}/.exec(i10.slice(s10, t10)), c2 = d2 ? d2[0].length : 0, h2 = t10 - c2;
      e10.setSelectionRange(t10 - c2, Math.max(h2, n10 - l10));
    }
  }, oL = (e10) => e10.stopPropagation();
  function oz(e10) {
    if (null === e10) return e10;
    if (e10 instanceof Date) return new Date(e10.getTime());
    if ("object" == typeof e10) if ("function" == typeof e10[Symbol.iterator]) {
      let t10 = [];
      if (e10.length > 0) for (let n10 of e10) t10.push(oz(n10));
      return t10;
    } else {
      let t10 = Object.keys(e10), n10 = {};
      if (t10.length > 0) for (let i10 of t10) n10[i10] = oz(e10[i10]);
      return n10;
    }
    return e10;
  }
  function oH(e10, t10 = 0, n10 = 0) {
    let [i10, s10] = e10, r10 = [[i10 / 2, 0], [i10, s10], [0, s10]];
    return t10 && (r10 = og(r10, t10)), n10 && (r10 = r10.map((e11) => rt.rotWith(e11, [i10 / 2, s10 / 2], n10))), r10;
  }
  function oF(e10) {
    let [t10, n10] = e10, i10 = [[t10 / 2, 0], [t10, n10], [0, n10]];
    return [(i10[0][0] + i10[1][0] + i10[2][0]) / 3, (i10[0][1] + i10[1][1] + i10[2][1]) / 3];
  }
  function oN(e10, t10, n10) {
    let { strokeWidth: i10 } = oO(n10), { points: s10 } = (function(e11, t11, n11) {
      let [i11, s11] = t11, r10 = te.rng(e11), a10 = Array.from([, , ,]).map(() => [r10() * n11 * 0.75, r10() * n11 * 0.75]), o10 = [rt.add([i11 / 2, 0], a10[0]), rt.add([i11, s11], a10[1]), rt.add([0, s11], a10[2])], l10 = Math.round(Math.abs(2 * r10() * 3)), d2 = te.rotateArray([rt.pointsBetween(o10[0], o10[1], 32), rt.pointsBetween(o10[1], o10[2], 32), rt.pointsBetween(o10[2], o10[0], 32)], l10);
      return { points: [...d2.flat(), ...d2[0]] };
    })(e10, t10, i10);
    return { points: s10, options: { size: i10, thinning: 0.65, streamline: 0.3, smoothing: 1, simulatePressure: false, last: true } };
  }
  var oU = class {
    static getShapeUtil(e10) {
      return l0(e10);
    }
    static getSelectedShapes(e10, t10) {
      let n10 = oU.getPage(e10, t10);
      return oU.getSelectedIds(e10, t10).map((e11) => n10.shapes[e11]);
    }
    static screenToWorld(e10, t10) {
      let n10 = oU.getPageState(e10, e10.appState.currentPageId).camera;
      return rt.sub(rt.div(t10, n10.zoom), n10.point);
    }
    static getCameraZoom(e10) {
      return te.clamp(e10, 0.1, 5);
    }
    static getPage(e10, t10) {
      return e10.document.pages[t10];
    }
    static getPageState(e10, t10) {
      return e10.document.pageStates[t10];
    }
    static getSelectedIds(e10, t10) {
      return oU.getPageState(e10, t10).selectedIds;
    }
    static getShapes(e10, t10) {
      return Object.values(oU.getPage(e10, t10).shapes);
    }
    static getCamera(e10, t10) {
      return oU.getPageState(e10, t10).camera;
    }
    static getShape(e10, t10, n10) {
      return oU.getPage(e10, n10).shapes[t10];
    }
    static getCenter(e10) {
      return oU.getShapeUtil(e10).getCenter(e10);
    }
    static getBounds(e10) {
      return oU.getShapeUtil(e10).getBounds(e10);
    }
    static getRotatedBounds(e10) {
      return oU.getShapeUtil(e10).getRotatedBounds(e10);
    }
    static getSelectedBounds(e10) {
      return te.getCommonBounds(oU.getSelectedShapes(e10, e10.appState.currentPageId).map((e11) => oU.getShapeUtil(e11).getBounds(e11)));
    }
    static getParentId(e10, t10, n10) {
      return oU.getShape(e10, t10, n10).parentId;
    }
    static getDocumentBranch(e10, t10, n10) {
      let i10 = oU.getShape(e10, t10, n10);
      return void 0 === i10.children ? [t10] : [t10, ...i10.children.flatMap((t11) => oU.getDocumentBranch(e10, t11, n10))];
    }
    static getSelectedBranchSnapshot(e10, t10, n10) {
      let i10 = oU.getPage(e10, t10), s10 = oU.getSelectedIds(e10, t10).flatMap((n11) => oU.getDocumentBranch(e10, n11, t10).map((e11) => i10.shapes[e11])).filter((e11) => !e11.isLocked).map(te.deepClone);
      return void 0 !== n10 ? s10.map((e11) => ag({ id: e11.id }, n10(e11))) : s10;
    }
    static getSelectedShapeSnapshot(e10, t10, n10) {
      let i10 = oU.getSelectedShapes(e10, t10).filter((e11) => !e11.isLocked).map(te.deepClone);
      return void 0 !== n10 ? i10.map((e11) => ag({ id: e11.id }, n10(e11))) : i10;
    }
    static getAllEffectedShapeIds(e10, t10, n10) {
      let i10 = oU.getPage(e10, n10), s10 = new Set(t10);
      return t10.forEach((e11) => {
        let t11 = i10.shapes[e11];
        !(function e12(t12) {
          void 0 !== t12.children && t12.children.filter((e13) => !s10.has(e13)).forEach((t13) => {
            s10.add(t13), e12(i10.shapes[t13]);
          });
        })(t11), (function e12(t12) {
          let n11 = t12.parentId;
          n11 !== i10.id && (s10.has(n11) || (s10.add(n11), e12(i10.shapes[n11])));
        })(t11), s10.forEach((e12) => {
          Object.values(i10.bindings).filter((t12) => t12.fromId === e12 || t12.toId === e12).forEach((t12) => s10.add(t12.fromId === e12 ? t12.toId : t12.fromId));
        });
      }), Array.from(s10.values());
    }
    static getLinkedShapeIds(e10, t10, n10, i10 = true) {
      let s10 = oU.getSelectedIds(e10, t10), r10 = oU.getPage(e10, t10), a10 = new Set(s10), o10 = /* @__PURE__ */ new Set(), l10 = [...s10], d2 = new Set(Object.values(r10.shapes).filter((e11) => {
        var t11;
        return "arrow" === e11.type && (e11.handles.start.bindingId || (null == (t11 = e11.handles) ? void 0 : t11.end.bindingId));
      }));
      for (; l10.length; ) {
        let e11 = l10.pop();
        if (!(e11 && d2.size)) break;
        o10.has(e11) || (o10.add(e11), d2.forEach((t11) => {
          var s11, o11;
          let { handles: { start: { bindingId: c2 }, end: { bindingId: h2 } } } = t11, u2 = c2 ? r10.bindings[c2] : null, p2 = h2 ? r10.bindings[h2] : null;
          u2 && u2.toId === e11 ? ("center" === n10 || ((null == (s11 = t11.decorations) ? void 0 : s11.start) && p2 ? "left" === n10 : "right" === n10)) && (i10 && a10.add(t11.id), a10.add(e11), p2 && (a10.add(p2.toId), l10.push(p2.toId))) : p2 && p2.toId === e11 && ("center" === n10 || ((null == (o11 = t11.decorations) ? void 0 : o11.end) && u2 ? "left" === n10 : "right" === n10)) && (i10 && a10.add(t11.id), a10.add(e11), u2 && (a10.add(u2.toId), l10.push(u2.toId))), (!u2 || a10.has(u2.toId)) && (!p2 || a10.has(p2.toId)) && d2.delete(t11);
        }));
      }
      return Array.from(a10.values());
    }
    static getChildIndexAbove(e10, t10, n10) {
      let i10 = e10.document.pages[n10], s10 = i10.shapes[t10], r10;
      if (s10.parentId === i10.id) r10 = Object.values(i10.shapes).filter((e11) => e11.parentId === i10.id).sort((e11, t11) => e11.childIndex - t11.childIndex);
      else {
        let e11 = i10.shapes[s10.parentId];
        if (!e11.children) throw Error("No children in parent!");
        r10 = e11.children.map((e12) => i10.shapes[e12]).sort((e12, t11) => e12.childIndex - t11.childIndex);
      }
      let a10 = r10.indexOf(s10), o10 = r10[a10 + 1];
      return o10 ? o10.childIndex : s10.childIndex + 1;
    }
    static getBeforeShape(e10, t10) {
      return Object.fromEntries(Object.keys(t10).map((t11) => [t11, e10[t11]]));
    }
    static mutateShapes(e10, t10, n10, i10, s10 = false) {
      let r10 = {}, a10 = {};
      t10.forEach((o11, l10) => {
        let d2 = oU.getShape(e10, o11, i10);
        if (d2.isLocked) return;
        (null == d2 ? void 0 : d2.type) === "group" && (1 === t10.length || s10) && d2.children.forEach((t11, s11) => {
          let o12 = oU.getShape(e10, t11, i10);
          if (o12.isLocked) return;
          let l11 = n10(o12, s11);
          l11 && (r10[t11] = oU.getBeforeShape(o12, l11), a10[t11] = l11);
        });
        let c2 = n10(d2, l10);
        c2 && (r10[o11] = oU.getBeforeShape(d2, c2), a10[o11] = c2);
      });
      let o10 = te.deepMerge(e10, { document: { pages: { [e10.appState.currentPageId]: { shapes: a10 } } } });
      return { before: r10, after: a10, data: o10 };
    }
    static createShapes(e10, t10, n10) {
      return { before: { document: { pages: { [n10]: { shapes: ag({}, Object.fromEntries(t10.flatMap((t11) => {
        let i10 = [[t11.id, void 0]];
        if (t11.parentId !== n10) {
          let s10 = oU.getShape(e10, t11.parentId, n10);
          if (!s10.children) throw Error("No children in parent!");
          i10.push([s10.id, { children: s10.children }]);
        }
        return i10;
      }))) } } } }, after: { document: { pages: { [n10]: { shapes: { shapes: ag({}, Object.fromEntries(t10.flatMap((t11) => {
        let i10 = [[t11.id, t11]];
        if (t11.parentId !== n10) {
          let s10 = oU.getShape(e10, t11.parentId, n10);
          if (!s10.children) throw Error("No children in parent!");
          i10.push([s10.id, { children: [...s10.children, t11.id] }]);
        }
        return i10;
      }))) } } } } } };
    }
    static deleteShapes(e10, t10, n10) {
      n10 = n10 || e10.appState.currentPageId;
      let i10 = oU.getPage(e10, n10), s10 = "string" == typeof t10[0] ? t10 : t10.map((e11) => e11.id);
      return { before: { document: { pages: { [n10]: { shapes: ag({}, Object.fromEntries(s10.flatMap((e11) => {
        let t11 = i10.shapes[e11], s11 = [[t11.id, t11]];
        if (t11.parentId !== n10) {
          let e12 = i10.shapes[t11.parentId];
          if (!e12.children) throw Error("No children in parent!");
          s11.push([e12.id, { children: e12.children }]);
        }
        return s11;
      }))), bindings: ag({}, Object.fromEntries(Object.values(i10.bindings).filter((e11) => s10.includes(e11.fromId) || s10.includes(e11.toId)).map((e11) => [e11.id, e11]))) } } } }, after: { document: { pages: { [n10]: { shapes: ag({}, Object.fromEntries(s10.flatMap((e11) => {
        let t11 = i10.shapes[e11], n11 = [[t11.id, void 0]];
        if (t11.parentId !== i10.id) {
          let e12 = i10.shapes[t11.parentId];
          if (!e12.children) throw Error("No children in parent!");
          n11.push([e12.id, { children: e12.children.filter((e13) => e13 !== t11.id) }]);
        }
        return n11;
      }))) } } } } };
    }
    static onSessionComplete(e10) {
      var t10, n10;
      let i10 = null == (n10 = (t10 = oU.getShapeUtil(e10)).onSessionComplete) ? void 0 : n10.call(t10, e10);
      return i10 ? ag(ag({}, e10), i10) : e10;
    }
    static onChildrenChange(e10, t10, n10) {
      var i10, s10;
      if (!t10.children) return;
      let r10 = null == (s10 = (i10 = oU.getShapeUtil(t10)).onChildrenChange) ? void 0 : s10.call(i10, t10, t10.children.map((t11) => oU.getShape(e10, t11, n10)));
      return r10 ? ag(ag({}, t10), r10) : t10;
    }
    static updateArrowBindings(e10, t10) {
      var n10, i10, s10, r10, a10, o10;
      let l10 = { start: oz(t10.handles.start), end: oz(t10.handles.end) }, d2 = { isBound: false, handle: t10.handles.start, point: rt.add(t10.handles.start.point, t10.point) }, c2 = { isBound: false, handle: t10.handles.end, point: rt.add(t10.handles.end.point, t10.point) };
      if (t10.handles.start.bindingId) {
        let i11 = (null == (n10 = t10.decorations) ? void 0 : n10.start) !== void 0, s11 = t10.handles.start, r11 = e10.bindings[t10.handles.start.bindingId];
        if (!r11) throw Error("Could not find a binding to match the start handle's bindingId");
        let a11 = e10.shapes[r11.toId], o11 = oU.getShapeUtil(a11), l11 = o11.getBounds(a11), c3 = o11.getExpandedBounds(a11), h2 = i11 ? te.expandBounds(l11, r11.distance) : l11, { minX: u2, minY: p2, width: g2, height: m2 } = c3, f2 = rt.add([u2, p2], rt.mulV([g2, m2], rt.rotWith(r11.point, [0.5, 0.5], a11.rotation || 0)));
        d2 = { isBound: true, hasDecoration: i11, binding: r11, handle: s11, point: f2, util: o11, target: a11, bounds: l11, expandedBounds: c3, intersectBounds: h2, center: o11.getCenter(a11) };
      }
      if (t10.handles.end.bindingId) {
        let n11 = (null == (i10 = t10.decorations) ? void 0 : i10.end) !== void 0, s11 = t10.handles.end, r11 = e10.bindings[t10.handles.end.bindingId];
        if (!r11) throw Error("Could not find a binding to match the end handle's bindingId");
        let a11 = e10.shapes[r11.toId], o11 = oU.getShapeUtil(a11), l11 = o11.getBounds(a11), d3 = o11.getExpandedBounds(a11), h2 = n11 ? te.expandBounds(l11, r11.distance) : l11, { minX: u2, minY: p2, width: g2, height: m2 } = d3, f2 = rt.add([u2, p2], rt.mulV([g2, m2], rt.rotWith(r11.point, [0.5, 0.5], a11.rotation || 0)));
        c2 = { isBound: true, hasDecoration: n11, binding: r11, handle: s11, point: f2, util: o11, target: a11, bounds: l11, expandedBounds: d3, intersectBounds: h2, center: o11.getCenter(a11) };
      }
      for (let e11 of ["end", "start"]) {
        let n11 = "start" === e11 ? d2 : c2, i11 = "start" === e11 ? c2 : d2;
        if (n11.isBound) if (n11.binding.distance) {
          let a11 = rt.uni(rt.sub(n11.point, i11.point));
          switch (n11.target.type) {
            case "ellipse": {
              let s11 = rp(i11.point, a11, n11.center, n11.target.radius[0] + (n11.hasDecoration ? n11.binding.distance : 0), n11.target.radius[1] + (n11.hasDecoration ? n11.binding.distance : 0), n11.target.rotation || 0).points.sort((e12, t11) => rt.dist(e12, i11.point) - rt.dist(t11, i11.point));
              void 0 !== s11[0] && (l10[e11].point = rt.toFixed(rt.sub(s11[0], t10.point)));
              break;
            }
            case "triangle": {
              let s11 = n11.target.point, r11 = oH(n11.target.size, 16 * !!n11.hasDecoration, n11.target.rotation).map((e12) => rt.add(e12, s11)), o11 = te.pointsToLineSegments(r11, true).map(([e12, t11]) => ru(i11.point, a11, e12, t11)).filter((e12) => e12.didIntersect).flatMap((e12) => e12.points).sort((e12, t11) => rt.dist(e12, i11.point) - rt.dist(t11, i11.point));
              void 0 !== o11[0] && (l10[e11].point = rt.toFixed(rt.sub(o11[0], t10.point)));
              break;
            }
            default: {
              let o11, d3 = rg(i11.point, a11, n11.intersectBounds, n11.target.rotation).filter((e12) => e12.didIntersect).map((e12) => e12.points[0]).sort((e12, t11) => rt.dist(e12, i11.point) - rt.dist(t11, i11.point));
              if (!d3[0]) continue;
              if (i11.isBound && (o11 = rg(i11.point, a11, i11.intersectBounds, i11.target.rotation).filter((e12) => e12.didIntersect).map((e12) => e12.points[0]).sort((e12, t11) => rt.dist(e12, i11.point) - rt.dist(t11, i11.point))[0]), i11.isBound && (d3.length < 2 || o11 && d3[0] && 40 > Math.ceil(rt.dist(d3[0], o11)) || te.boundsContain(n11.expandedBounds, i11.expandedBounds) || te.boundsCollide(n11.expandedBounds, i11.expandedBounds))) {
                let s11 = rt.uni(rt.sub(i11.point, n11.point)), r11 = rg(n11.point, s11, n11.bounds, n11.target.rotation).filter((e12) => e12.didIntersect).map((e12) => e12.points[0]);
                if (!r11[0]) continue;
                l10[e11].point = rt.toFixed(rt.sub(r11[0], t10.point)), l10["start" === e11 ? "end" : "start"].point = rt.toFixed(rt.add(rt.sub(r11[0], t10.point), rt.mul(s11, Math.min(rt.dist(r11[0], i11.point), 40 * (te.boundsContain(i11.bounds, n11.intersectBounds) ? -1 : 1)))));
              } else if (!i11.isBound && (d3[0] && 40 > rt.dist(d3[0], i11.point) || te.pointInBounds(i11.point, n11.intersectBounds))) {
                let a12 = rt.uni(rt.sub(n11.center, i11.point));
                return null == (r10 = (s10 = oU.getShapeUtil(t10)).onHandleChange) ? void 0 : r10.call(s10, t10, { [e11]: am(ag({}, t10.handles[e11]), { point: rt.toFixed(rt.add(rt.sub(i11.point, t10.point), rt.mul(a12, 40))) }) });
              } else d3[0] && (l10[e11].point = rt.toFixed(rt.sub(d3[0], t10.point)));
            }
          }
        } else l10[e11].point = rt.sub(n11.point, t10.point);
      }
      return null == (o10 = (a10 = oU.getShapeUtil(t10)).onHandleChange) ? void 0 : o10.call(a10, t10, l10);
    }
    static transform(e10, t10, n10) {
      let i10 = oU.getShapeUtil(e10).transform(e10, t10, n10);
      return i10 ? ag(ag({}, e10), i10) : e10;
    }
    static transformSingle(e10, t10, n10) {
      let i10 = oU.getShapeUtil(e10).transformSingle(e10, t10, n10);
      return i10 ? ag(ag({}, e10), i10) : e10;
    }
    static getRotatedShapeMutation(e10, t10, n10, i10) {
      var s10, r10;
      let a10 = rt.sub(t10, e10.point), o10 = rt.rotWith(t10, n10, i10), l10 = rt.toFixed(rt.sub(o10, a10));
      return void 0 !== e10.handles ? null == (r10 = (s10 = this.getShapeUtil(e10)).onHandleChange) ? void 0 : r10.call(s10, am(ag({}, e10), { point: l10 }), Object.fromEntries(Object.entries(e10.handles).map(([e11, t11]) => {
        let n11 = rt.toFixed(rt.rotWith(t11.point, a10, i10));
        return [e11, am(ag({}, t11), { point: n11 })];
      }))) : { point: l10, rotation: te.clampRadians((e10.rotation || 0) + i10) };
    }
    static updateParents(e10, t10, n10) {
      let i10 = oU.getPage(e10, t10);
      if (0 === n10.length) return;
      let { shapes: s10 } = oU.getPage(e10, t10), r10 = Array.from(new Set(n10.map((e11) => s10[e11].parentId).values())).filter((e11) => e11 !== i10.id);
      for (let n11 of r10) {
        let i11 = s10[n11];
        if (!i11.children) throw Error("A shape is parented to a shape without a children array.");
        oU.onChildrenChange(e10, i11, t10);
      }
      oU.updateParents(e10, t10, r10);
    }
    static getBinding(e10, t10, n10) {
      return oU.getPage(e10, n10).bindings[t10];
    }
    static getBindings(e10, t10) {
      return Object.values(oU.getPage(e10, t10).bindings);
    }
    static getBindableShapeIds(e10) {
      return oU.getShapes(e10, e10.appState.currentPageId).filter((e11) => oU.getShapeUtil(e11).canBind).sort((e11, t10) => t10.childIndex - e11.childIndex).map((e11) => e11.id);
    }
    static getBindingsWithShapeIds(e10, t10, n10) {
      return Array.from(new Set(oU.getBindings(e10, n10).filter((e11) => t10.includes(e11.toId) || t10.includes(e11.fromId))).values());
    }
    static getRelatedBindings(e10, t10, n10) {
      let i10 = new Set(t10), s10 = Object.values(oU.getPage(e10, n10).bindings), r10 = new Set(s10.filter((e11) => i10.has(e11.toId) || i10.has(e11.fromId))), a10 = r10.size, o10 = -1;
      for (; 0 !== o10; ) r10.forEach((e11) => {
        let t11 = e11.fromId;
        for (let e12 of s10) e12.fromId === t11 && r10.add(e12), e12.toId === t11 && r10.add(e12);
      }), o10 = r10.size - a10, a10 = r10.size;
      return Array.from(r10.values());
    }
    static normalizeText(e10) {
      return e10.replace(oU.fixNewLines, `
`).split(`
`).map((e11) => e11 || " ").join(`
`);
    }
    static assertShapeHasProperty(e10, t10) {
      if (void 0 === e10[t10]) throw Error();
    }
    static warn(e10) {
    }
    static error(e10) {
    }
    static getSvgString(e10, t10 = 1) {
      let n10 = e10.cloneNode(true);
      return e10.setAttribute("width", e10.getAttribute("width") * t10 + ""), e10.setAttribute("height", e10.getAttribute("height") * t10 + ""), new XMLSerializer().serializeToString(n10).replaceAll("&#10;      ", "").replaceAll(/((\s|")[0-9]*\.[0-9]{2})([0-9]*)(\b|"|\))/g, "$1");
    }
    static getSvgAsDataUrl(e10, t10 = 1) {
      let n10 = oU.getSvgString(e10, t10);
      return `data:image/svg+xml;base64,${window.btoa(unescape(n10))}`;
    }
    static getImageForSvg(e10) {
      return ab(this, arguments, function* (e11, t10 = "png", n10 = {}) {
        let { scale: i10 = 2, quality: s10 = 1 } = n10, r10 = oU.getSvgString(e11, i10), a10 = +e11.getAttribute("width"), o10 = +e11.getAttribute("height");
        if (!r10) return;
        let l10 = yield new Promise((e12) => {
          let t11 = new Image();
          t11.crossOrigin = "anonymous";
          let n11 = `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(r10)))}`;
          t11.onload = () => {
            let i11 = document.createElement("canvas"), s11 = i11.getContext("2d");
            i11.width = a10, i11.height = o10, s11.drawImage(t11, 0, 0, a10, o10), URL.revokeObjectURL(n11), e12(i11);
          }, t11.onerror = () => {
            console.warn("Could not convert that SVG to an image.");
          }, t11.src = n11;
        });
        return yield new Promise((e12) => l10.toBlob((t11) => e12(t11), "image/" + t10, s10));
      });
    }
  };
  av(oU, "copyStringToClipboard", (e10) => {
    try {
      navigator.clipboard && navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([e10], { type: "text/plain" }) })]);
    } catch (n10) {
      let t10 = document.createElement("textarea");
      t10.setAttribute("position", "fixed"), t10.setAttribute("top", "0"), t10.setAttribute("readonly", "true"), t10.setAttribute("contenteditable", "true"), t10.style.position = "fixed", t10.value = e10, document.body.appendChild(t10), t10.focus(), t10.select();
      try {
        let e11 = document.createRange();
        e11.selectNodeContents(t10);
        let n11 = window.getSelection();
        n11 && (n11.removeAllRanges(), n11.addRange(e11), t10.setSelectionRange(0, t10.value.length)), document.execCommand("copy");
      } catch (e11) {
      } finally {
        document.body.removeChild(t10);
      }
    }
  }), av(oU, "flattenShape", (e10, t10) => {
    var n10;
    return [t10, ...(null != (n10 = t10.children) ? n10 : []).map((t11) => oU.getShape(e10, t11, e10.appState.currentPageId)).sort((e11, t11) => e11.childIndex - t11.childIndex).flatMap((t11) => oU.flattenShape(e10, t11))];
  }), av(oU, "flattenPage", (e10, t10) => Object.values(e10.document.pages[t10].shapes).sort((e11, t11) => e11.childIndex - t11.childIndex).reduce((t11, n10) => [...t11, ...oU.flattenShape(e10, n10)], [])), av(oU, "getTopChildIndex", (e10, t10) => {
    let n10 = oU.getShapes(e10, t10);
    return 0 === n10.length ? 1 : n10.filter((e11) => e11.parentId === t10).sort((e11, t11) => t11.childIndex - e11.childIndex)[0].childIndex + 1;
  }), av(oU, "fixNewLines", /\r?\n|\r/g);
  var oK = B.memo(function({ font: e10, text: t10, color: n10, offsetX: i10 = 0, offsetY: s10 = 0, scale: r10 = 1, isEditing: a10 = false, onBlur: o10, onChange: l10, shape: d2 }) {
    let c2 = B.useRef(null), h2 = B.useRef(false), u2 = B.useCallback((e11) => {
      l10(oU.normalizeText(e11.currentTarget.value));
    }, [l10]), p2 = B.useCallback((e11) => {
      if ("Escape" === e11.key) {
        e11.preventDefault(), e11.stopPropagation(), null == o10 || o10();
        return;
      }
      if ("Tab" === e11.key && 0 === t10.length) return void e11.preventDefault();
      if ("Meta" === e11.key || e11.metaKey) {
        if ("z" === e11.key && e11.metaKey) {
          e11.shiftKey ? document.execCommand("redo", false) : document.execCommand("undo", false), e11.stopPropagation(), e11.preventDefault();
          return;
        }
      } else e11.stopPropagation();
      (e11.metaKey || e11.ctrlKey) && "=" === e11.key && e11.preventDefault(), "Tab" === e11.key && (e11.preventDefault(), e11.shiftKey ? oj.unindent(e11.currentTarget) : oj.indent(e11.currentTarget), null == l10 || l10(oU.normalizeText(e11.currentTarget.value)));
    }, [l10]), g2 = B.useCallback((e11) => {
      e11.currentTarget.setSelectionRange(0, 0), null == o10 || o10();
    }, [o10]), m2 = B.useCallback((e11) => {
      a10 && h2.current && document.activeElement === e11.currentTarget && e11.currentTarget.select();
    }, [a10]), f2 = B.useCallback((e11) => {
      a10 && e11.stopPropagation();
    }, [a10]);
    B.useEffect(() => {
      a10 ? requestAnimationFrame(() => {
        h2.current = true;
        let e11 = c2.current;
        e11 && (e11.focus(), e11.select());
      }) : null == o10 || o10();
    }, [a10, o10]);
    let v2 = B.useRef(null);
    return B.useLayoutEffect(() => {
      let n11 = v2.current;
      if (!n11) return;
      let a11 = oo(t10, e10);
      n11.style.transform = `scale(${r10}, ${r10}) translate(${i10}px, ${s10}px)`, n11.style.width = a11[0] + 1 + "px", n11.style.height = a11[1] + 1 + "px";
    }, [t10, e10, s10, i10, r10]), B.createElement(oX, null, B.createElement(oG, { ref: v2, hasText: !!t10, isEditing: a10, style: { font: e10, color: n10 }, "data-color": null == d2 ? void 0 : d2.style.color }, a10 ? B.createElement(oY, { ref: c2, style: { font: e10, color: n10 }, name: "text", tabIndex: -1, autoComplete: "false", autoCapitalize: "false", autoCorrect: "false", autoSave: "false", autoFocus: true, placeholder: "", spellCheck: "true", wrap: "off", dir: "auto", datatype: "wysiwyg", defaultValue: t10, color: n10, onFocus: m2, onChange: u2, onKeyDown: p2, onBlur: g2, onPointerDown: f2, onContextMenu: oL, onCopy: oL, onPaste: oL, onCut: oL }) : t10, "\u200B"));
  }), oX = aW("div", { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", userSelect: "none", variants: { isGhost: { false: { opacity: 1 }, true: { transition: "opacity .2s", opacity: 0.3 } } } }), o$ = { whiteSpace: "pre-wrap", overflowWrap: "break-word", letterSpacing: a0 }, oG = aW("div", ag({ position: "absolute", padding: "4px", zIndex: 1, minHeight: 1, minWidth: 1, lineHeight: 1, outline: 0, fontWeight: "500", textAlign: "center", backfaceVisibility: "hidden", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", variants: { hasText: { false: { pointerEvents: "none" }, true: { pointerEvents: "all" } }, isEditing: { false: { userSelect: "none" }, true: { background: "$boundsBg", userSelect: "text", WebkitUserSelect: "text" } } } }, o$)), oY = aW("textarea", am(ag({ position: "absolute", top: 0, left: 0, zIndex: 1, width: "100%", height: "100%", border: "none", padding: "4px", resize: "none", textAlign: "inherit", minHeight: "inherit", minWidth: "inherit", lineHeight: "inherit", outline: 0, fontWeight: "inherit", overflow: "hidden", backfaceVisibility: "hidden", display: "inline-block", pointerEvents: "all", background: "$boundsBg", userSelect: "text", WebkitUserSelect: "text", fontSmooth: "always", WebkitFontSmoothing: "subpixel-antialiased", MozOsxFontSmoothing: "auto" }, o$), { "&:focus": { outline: "none", border: "none" } }));
  function oW(e10, t10, { initialShape: n10, transformOrigin: i10, scaleX: s10, scaleY: r10 }) {
    return e10.rotation || n10.isAspectRatioLocked ? { size: rt.toFixed(rt.mul(n10.size, Math.min(Math.abs(s10), Math.abs(r10)))), point: rt.toFixed([t10.minX + (t10.width - e10.size[0]) * (s10 < 0 ? 1 - i10[0] : i10[0]), t10.minY + (t10.height - e10.size[1]) * (r10 < 0 ? 1 - i10[1] : i10[1])]), rotation: s10 < 0 && r10 >= 0 || r10 < 0 && s10 >= 0 ? n10.rotation ? -n10.rotation : 0 : n10.rotation } : { point: rt.toFixed([t10.minX, t10.minY]), size: rt.toFixed([t10.width, t10.height]) };
  }
  function oV(e10, t10) {
    return { size: rt.toFixed([t10.width, t10.height]), point: rt.toFixed([t10.minX, t10.minY]) };
  }
  var oZ = class extends tX {
    constructor() {
      super(...arguments), av(this, "canBind", false), av(this, "canEdit", false), av(this, "canClone", false), av(this, "isAspectRatioLocked", false), av(this, "hideResizeHandles", false), av(this, "bindingDistance", 16), av(this, "hitTestPoint", (e10, t10) => te.pointInBounds(t10, this.getRotatedBounds(e10))), av(this, "hitTestLineSegment", (e10, t10, n10) => {
        let i10 = te.getBoundsFromPoints([t10, n10]), s10 = this.getBounds(e10);
        return te.boundsContain(s10, i10) || e10.rotation ? rb(t10, n10, te.getRotatedCorners(this.getBounds(e10))).didIntersect : rS(this.getBounds(e10), t10, n10).length > 0;
      }), av(this, "create", (e10) => (this.refMap.set(e10.id, B.createRef()), this.getShape(e10))), av(this, "getCenter", (e10) => te.getBoundsCenter(this.getBounds(e10))), av(this, "getExpandedBounds", (e10) => te.expandBounds(this.getBounds(e10), this.bindingDistance)), av(this, "getBindingPoint", (e10, t10, n10, i10, s10, r10) => {
        let a10 = this.getBounds(e10), o10 = this.getExpandedBounds(e10);
        if (!te.pointInBounds(n10, o10)) return;
        let l10 = rg(i10, s10, o10).filter((e11) => e11.didIntersect).map((e11) => e11.points[0]);
        if (!l10.length) return;
        let d2 = this.getCenter(e10), c2 = l10.sort((e11, t11) => rt.dist(t11, i10) - rt.dist(e11, i10))[0], h2 = rt.med(n10, c2), u2, p2;
        r10 ? (u2 = 8 > rt.dist(n10, d2) ? d2 : n10, p2 = 0) : (u2 = 8 > rt.distanceToLineSegment(n10, h2, d2) ? d2 : h2, p2 = te.pointInBounds(n10, a10) ? this.bindingDistance : Math.max(this.bindingDistance, te.getBoundsSides(a10).map((e11) => rt.distanceToLineSegment(e11[1][0], e11[1][1], n10)).sort((e11, t11) => e11 - t11)[0]));
        let g2 = rt.divV(rt.sub(u2, [o10.minX, o10.minY]), [o10.width, o10.height]);
        return { point: rt.clampV(g2, 0, 1), distance: p2 };
      }), av(this, "mutate", (e10, t10) => t10), av(this, "transform", (e10, t10, n10) => am(ag({}, e10), { point: [t10.minX, t10.minY] })), av(this, "transformSingle", (e10, t10, n10) => this.transform(e10, t10, n10)), av(this, "updateChildren"), av(this, "onChildrenChange"), av(this, "onHandleChange"), av(this, "onRightPointHandle"), av(this, "onDoubleClickHandle"), av(this, "onDoubleClickBoundsHandle"), av(this, "onSessionComplete"), av(this, "getSvgElement", (e10, t10) => {
        var n10, i10, s10, r10, a10;
        let o10 = null == (n10 = document.getElementById(e10.id + "_svg")) ? void 0 : n10.cloneNode(true);
        if (o10) {
          if (null != (r10 = null == (s10 = null == (i10 = e10.label) ? void 0 : i10.trim()) ? void 0 : s10.length) && r10) {
            let n11 = document.createElementNS("http://www.w3.org/2000/svg", "g"), i11 = oT(e10.style), s11 = oo(e10.label, i11), r11 = oC(e10.style.size, e10.style.font) * (null != (a10 = e10.style.scale) ? a10 : 1), l10 = oB(e10.style.font).slice(1, -1), d2 = od(e10.label, r11, l10, "middle", s11[0], false), c2 = this.getBounds(e10);
            return d2.setAttribute("transform", `translate(${c2.width / 2 - s11[0] / 2}, ${c2.height / 2 - s11[1] / 2})`), d2.setAttribute("fill", oO(e10.style, t10).stroke), d2.setAttribute("data-color", e10.style.color), d2.setAttribute("transform-origin", "center center"), n11.setAttribute("text-align", "center"), n11.setAttribute("text-anchor", "middle"), n11.appendChild(o10), n11.appendChild(d2), n11;
          }
          return o10;
        }
      });
    }
  };
  function oq(e10, t10) {
    let { start: n10, end: i10 } = e10, s10 = rt.dist(n10.point, i10.point), r10 = rt.med(n10.point, i10.point), a10 = s10 / 2 * t10, o10 = rt.uni(rt.vec(n10.point, i10.point));
    return rt.toFixed(10 > Math.abs(a10) ? r10 : rt.add(r10, rt.mul(rt.per(o10), a10)));
  }
  function oJ(e10, t10, n10) {
    return te.circleFromThreePoints(e10, n10, t10);
  }
  function oQ(e10, t10, n10, i10, s10) {
    var r10;
    let a10, o10, l10, d2, c2, h2 = (r10 = 0.618 * t10, d2 = ((l10 = Math.sqrt((a10 = n10[0] - e10[0]) * a10 + (o10 = n10[1] - e10[1]) * o10)) * l10 - i10 * i10 + r10 * r10) / (2 * l10), c2 = Math.sqrt(r10 * r10 - d2 * d2), a10 /= l10, o10 /= l10, rc("intersection", [e10[0] + a10 * d2 - o10 * c2, e10[1] + o10 * d2 + a10 * c2], [e10[0] + a10 * d2 + o10 * c2, e10[1] + o10 * d2 - a10 * c2])).points;
    if (!h2) return oU.warn("Could not find an intersection for the arrow head."), { left: e10, right: e10 };
    let u2 = s10 ? h2[0] : h2[1];
    return { left: u2 ? rt.nudge(rt.rotWith(u2, e10, Math.PI / 6), e10, -0.382 * t10) : e10, right: u2 ? rt.nudge(rt.rotWith(u2, e10, -Math.PI / 6), e10, -0.382 * t10) : e10 };
  }
  function o0(e10, t10, n10) {
    let i10 = rf(e10, t10, e10, n10).points;
    if (!i10) return oU.warn("Could not find an intersection for the arrow head."), { left: e10, right: e10 };
    let s10 = i10[0];
    return { left: s10 ? rt.rotWith(s10, e10, Math.PI / 6) : e10, right: s10 ? rt.rotWith(s10, e10, -Math.PI / 6) : e10 };
  }
  function o1(e10, t10, n10, i10, s10) {
    let { left: r10, right: a10 } = oQ(e10, t10, n10, i10, s10);
    return `M ${r10} L ${e10} ${a10}`;
  }
  function o2(e10, t10, n10) {
    let { left: i10, right: s10 } = o0(e10, t10, n10);
    return `M ${i10} L ${e10} ${s10}`;
  }
  function o5(e10, t10, n10) {
    if (4 >= rt.dist2(t10, rt.med(e10, n10))) return [e10, n10];
    let i10 = [], s10 = oJ(e10, t10, n10), r10 = [s10[0], s10[1]], a10 = s10[2], o10 = rt.angle(r10, e10), l10 = rt.angle(r10, n10);
    for (let e11 = 0.05; e11 < 1; e11 += 0.05) {
      let t11 = te.lerpAngles(o10, l10, e11);
      i10.push(rt.nudgeAtAngle(r10, t11, a10));
    }
    return i10;
  }
  function o3(e10, t10, n10, i10) {
    return 2 * Math.PI * t10 * (te.getSweep(e10, n10, i10) / (2 * Math.PI));
  }
  function o8({ left: e10, middle: t10, right: n10, stroke: i10, strokeWidth: s10 }) {
    return B.createElement("g", null, B.createElement("path", { className: "tl-stroke-hitarea", d: `M ${e10} L ${t10} ${n10}` }), B.createElement("path", { d: `M ${e10} L ${t10} ${n10}`, fill: "none", stroke: i10, strokeWidth: s10, strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }));
  }
  var o6 = B.memo(function({ id: e10, style: t10, start: n10, bend: i10, end: s10, arrowBend: r10, decorationStart: a10, decorationEnd: o10, isDraw: l10, isDarkMode: d2 }) {
    let c2 = rt.dist(n10, s10);
    if (c2 < 2) return null;
    let h2 = oO(t10, d2), { strokeWidth: u2 } = h2, p2 = 1 + 1.618 * u2, g2 = oJ(n10, i10, s10), m2 = [g2[0], g2[1]], f2 = g2[2], v2 = o3(m2, f2, n10, s10), b2 = a5[te.rng(e10)() > 0 ? "easeInOutSine" : "easeInOutCubic"], y2 = l10 ? (function(e11, t11, n11, i11, s11, r11, a11, o11, l11, d3) {
      let c3 = te.rng(e11), h3 = oO(t11).strokeWidth, u3 = s11 ? rt.rotWith(n11, a11, h3 / l11) : n11, p3 = r11 ? rt.rotWith(i11, a11, -(h3 / l11)) : i11, g3 = rt.angle(a11, u3), m3 = rt.angle(a11, p3), f3 = [], v3 = 8 + Math.floor(Math.abs(l11) / 20 * 1 + c3() / 2);
      for (let e12 = 0; e12 < v3; e12++) {
        let t12 = d3(e12 / v3), n12 = te.lerpAngles(g3, m3, t12);
        f3.push(rt.toFixed(rt.nudgeAtAngle(a11, n12, o11)));
      }
      let b3 = rL([u3, ...f3, p3], { size: 1 + h3, thinning: 0.618 + 0.2 * c3(), easing: a5.easeOutQuad, simulatePressure: false, streamline: 0, last: true });
      return te.getSvgPathFromStroke(b3);
    })(e10, t10, n10, s10, a10, o10, m2, f2, v2, b2) : ["M", n10[0], n10[1], "A", g2[2], g2[2], "0 0", r10 < 0 ? 0 : 1, s10[0], s10[1]].join(" "), { strokeDasharray: S2, strokeDashoffset: I2 } = te.getPerfectDashProps(Math.abs(v2), p2, t10.dash, 2, false), w2 = Math.min(c2 / 3, 8 * u2), k2 = a10 ? oQ(n10, w2, m2, f2, v2 < 0) : null, E2 = o10 ? oQ(s10, w2, m2, f2, v2 >= 0) : null;
    return B.createElement(B.Fragment, null, B.createElement("path", { className: "tl-stroke-hitarea", d: y2 }), B.createElement("path", { d: y2, fill: l10 ? h2.stroke : "none", stroke: h2.stroke, strokeWidth: l10 ? 0 : p2, strokeDasharray: S2, strokeDashoffset: I2, strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }), k2 && B.createElement(o8, { left: k2.left, middle: n10, right: k2.right, stroke: h2.stroke, strokeWidth: p2 }), E2 && B.createElement(o8, { left: E2.left, middle: s10, right: E2.right, stroke: h2.stroke, strokeWidth: p2 }));
  }), o4 = B.memo(function({ id: e10, style: t10, start: n10, end: i10, decorationStart: s10, decorationEnd: r10, isDraw: a10, isDarkMode: o10 }) {
    let l10, d2, c2, h2 = rt.dist(n10, i10);
    if (h2 < 2) return null;
    let u2 = oO(t10, o10), { strokeWidth: p2 } = u2, g2 = 1 + 1.618 * p2, m2 = a10 ? (l10 = te.rng(e10), d2 = oO(t10).strokeWidth, c2 = rL([s10 ? rt.nudge(n10, i10, d2) : n10, r10 ? rt.nudge(i10, n10, d2) : i10], { size: d2, thinning: 0.618 + 0.2 * l10(), easing: a5.easeOutQuad, simulatePressure: true, streamline: 0, last: true }), te.getSvgPathFromStroke(c2)) : "M" + rt.toFixed(n10) + "L" + rt.toFixed(i10), { strokeDasharray: f2, strokeDashoffset: v2 } = te.getPerfectDashProps(h2, 1.618 * p2, t10.dash, 2, false), b2 = Math.min(h2 / 3, 8 * p2), y2 = s10 ? o0(n10, i10, b2) : null, S2 = r10 ? o0(i10, n10, b2) : null;
    return B.createElement(B.Fragment, null, B.createElement("path", { className: "tl-stroke-hitarea", d: m2 }), B.createElement("path", { d: m2, fill: u2.stroke, stroke: u2.stroke, strokeWidth: a10 ? g2 / 2 : g2, strokeDasharray: f2, strokeDashoffset: v2, strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "stroke" }), y2 && B.createElement(o8, { left: y2.left, middle: n10, right: y2.right, stroke: u2.stroke, strokeWidth: g2 }), S2 && B.createElement(o8, { left: S2.left, middle: i10, right: S2.right, stroke: u2.stroke, strokeWidth: g2 }));
  }), o9 = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "arrow"), av(this, "hideBounds", true), av(this, "canEdit", true), av(this, "pathCache", /* @__PURE__ */ new WeakMap()), av(this, "getShape", (e10) => {
        var t10, n10, i10, s10;
        return ag({ id: "id", type: "arrow", name: "Arrow", parentId: "page", childIndex: 1, point: [0, 0], rotation: 0, bend: 0, handles: { start: ag({ id: "start", index: 0, point: [0, 0], canBind: true }, null == (t10 = e10.handles) ? void 0 : t10.start), end: ag({ id: "end", index: 1, point: [1, 1], canBind: true }, null == (n10 = e10.handles) ? void 0 : n10.end), bend: ag({ id: "bend", index: 2, point: [0.5, 0.5] }, null == (i10 = e10.handles) ? void 0 : i10.bend) }, decorations: null != (s10 = e10.decorations) ? s10 : { end: "arrow" }, style: ag(am(ag({}, oD), { isFilled: false }), e10.style), label: "", labelPoint: [0.5, 0.5] }, e10);
      }), av(this, "Component", oZ.Component(({ shape: e10, isEditing: t10, isGhost: n10, meta: i10, events: s10, onShapeChange: r10, onShapeBlur: a10 }, o10) => {
        var l10, d2;
        let { id: c2, label: h2 = "", handles: { start: u2, bend: p2, end: g2 }, decorations: m2 = {}, style: f2 } = e10, v2 = null != (d2 = null == (l10 = null == h2 ? void 0 : h2.trim()) ? void 0 : l10.length) && d2, b2 = 1 > rt.dist(p2.point, rt.toFixed(rt.med(u2.point, g2.point))), y2 = oT(f2), S2 = oO(f2, i10.isDarkMode), I2 = v2 || t10 ? oo(h2, y2) : [0, 0], w2 = this.getBounds(e10), k2 = B.useMemo(() => {
          let { start: t11, bend: n11, end: i11 } = e10.handles;
          if (b2) return rt.dist(t11.point, i11.point);
          let s11 = oJ(t11.point, n11.point, i11.point);
          return Math.abs(o3(s11.slice(0, 2), s11[2], t11.point, i11.point));
        }, [e10.handles]), E2 = Math.max(0.5, Math.min(1, Math.max(k2 / (I2[1] + 128), k2 / (I2[0] + 128)))), x2 = B.useMemo(() => {
          let t11 = this.getBounds(e10);
          return rt.sub(e10.handles.bend.point, rt.toFixed([t11.width / 2, t11.height / 2]));
        }, [e10, E2]), P2 = B.useCallback((e11) => {
          null == r10 || r10({ id: c2, label: e11 });
        }, [r10]);
        return B.createElement(o7, ag({ ref: o10 }, s10), B.createElement(oK, { font: y2, text: h2, color: S2.stroke, offsetX: x2[0], offsetY: x2[1], scale: E2, isEditing: t10, onChange: P2, onBlur: a10, shape: e10 }), B.createElement(tg, { id: e10.id + "_svg", shapeStyle: f2 }, B.createElement("defs", null, B.createElement("mask", { id: e10.id + "_clip" }, B.createElement("rect", { x: -100, y: -100, width: w2.width + 200, height: w2.height + 200, fill: "white" }), B.createElement("rect", { x: w2.width / 2 - I2[0] / 2 * E2 + x2[0], y: w2.height / 2 - I2[1] / 2 * E2 + x2[1], width: I2[0] * E2, height: I2[1] * E2, rx: 4 * E2, ry: 4 * E2, fill: "black", opacity: 1 }))), B.createElement("g", { pointerEvents: "none", opacity: n10 ? 0.3 : 1, mask: v2 || t10 ? `url(#${e10.id}_clip)` : "" }, B.createElement(b2 ? o4 : o6, { id: c2, style: f2, start: u2.point, end: g2.point, bend: p2.point, arrowBend: e10.bend, decorationStart: null == m2 ? void 0 : m2.start, decorationEnd: null == m2 ? void 0 : m2.end, isDraw: "draw" === f2.dash, isDarkMode: i10.isDarkMode }))));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10, bounds: t10 }) => {
        var n10, i10;
        let { style: s10, decorations: r10, label: a10, handles: { start: o10, bend: l10, end: d2 } } = e10, c2 = null != (i10 = null == (n10 = null == a10 ? void 0 : a10.trim()) ? void 0 : n10.length) && i10, h2 = oT(s10), u2 = c2 ? oo(a10, h2) : [0, 0], p2 = 1 > rt.dist(l10.point, rt.toFixed(rt.med(o10.point, d2.point))), g2 = B.useMemo(() => {
          let { start: t11, bend: n11, end: i11 } = e10.handles;
          if (p2) return rt.dist(t11.point, i11.point);
          let s11 = oJ(t11.point, n11.point, i11.point);
          return Math.abs(o3(s11.slice(0, 2), s11[2], t11.point, i11.point));
        }, [e10.handles]), m2 = Math.max(0.5, Math.min(1, Math.max(g2 / (u2[1] + 128), g2 / (u2[0] + 128)))), f2 = B.useMemo(() => {
          let t11 = this.getBounds(e10);
          return rt.sub(e10.handles.bend.point, [t11.width / 2, t11.height / 2]);
        }, [e10, m2]);
        return B.createElement(B.Fragment, null, c2 && B.createElement(oc, { id: e10.id, scale: m2, offset: f2, bounds: t10, labelSize: u2 }), B.createElement("path", { d: (function(e11, t11, n11, i11, s11, r11) {
          let { strokeWidth: a11 } = oO(e11, false), o11 = Math.min(rt.dist(t11, i11) / 3, 8 * a11), l11 = [];
          if (1 > rt.dist(n11, rt.toFixed(rt.med(t11, i11)))) l11.push(`M ${t11} L ${i11}`), s11 && l11.push(o2(t11, i11, o11)), r11 && l11.push(o2(i11, t11, o11));
          else {
            let e12 = oJ(t11, n11, i11), a12 = [e12[0], e12[1]], d3 = e12[2], c3 = o3(a12, d3, t11, i11);
            l11.push(`M ${t11} A ${d3} ${d3} 0 0 ${c3 > 0 ? "1" : "0"} ${i11}`), s11 && l11.push(o1(t11, o11, a12, d3, c3 < 0)), r11 && l11.push(o1(i11, o11, a12, d3, c3 >= 0));
          }
          return l11.join(" ");
        })(s10, o10.point, l10.point, d2.point, null == r10 ? void 0 : r10.start, null == r10 ? void 0 : r10.end), mask: c2 ? `url(#${e10.id}_clip)` : "" }), c2 && B.createElement("rect", { x: t10.width / 2 - u2[0] / 2 * m2 + f2[0], y: t10.height / 2 - u2[1] / 2 * m2 + f2[1], width: u2[0] * m2, height: u2[1] * m2, rx: 4 * m2, ry: 4 * m2, fill: "transparent" }));
      })), av(this, "getBounds", (e10) => {
        let t10 = te.getFromCache(this.boundsCache, e10, () => {
          let { handles: { start: t11, bend: n10, end: i10 } } = e10;
          return te.getBoundsFromPoints(o5(t11.point, n10.point, i10.point));
        });
        return te.translateBounds(t10, e10.point);
      }), av(this, "getRotatedBounds", (e10) => {
        let { handles: { start: t10, bend: n10, end: i10 } } = e10, s10 = o5(t10.point, n10.point, i10.point), { minX: r10, minY: a10, maxX: o10, maxY: l10 } = te.getBoundsFromPoints(s10);
        return 0 !== e10.rotation && (s10 = s10.map((t11) => rt.rotWith(t11, [(r10 + o10) / 2, (a10 + l10) / 2], e10.rotation || 0))), te.translateBounds(te.getBoundsFromPoints(s10), e10.point);
      }), av(this, "getCenter", (e10) => {
        let { start: t10, end: n10 } = e10.handles;
        return rt.add(e10.point, rt.med(t10.point, n10.point));
      }), av(this, "shouldRender", (e10, t10) => t10.decorations !== e10.decorations || t10.handles !== e10.handles || t10.style !== e10.style || t10.label !== e10.label), av(this, "hitTestPoint", (e10, t10) => {
        let { handles: { start: n10, bend: i10, end: s10 } } = e10, r10 = rt.sub(t10, e10.point), a10 = o5(n10.point, i10.point, s10.point);
        for (let e11 = 1; e11 < a10.length; e11++) if (1 > rt.distanceToLineSegment(a10[e11 - 1], a10[e11], r10)) return true;
        return false;
      }), av(this, "hitTestLineSegment", (e10, t10, n10) => {
        let { handles: { start: i10, bend: s10, end: r10 } } = e10, a10 = rt.sub(t10, e10.point), o10 = rt.sub(n10, e10.point), l10 = o5(i10.point, s10.point, r10.point);
        for (let e11 = 1; e11 < l10.length; e11++) if (rm(l10[e11 - 1], l10[e11], a10, o10).didIntersect) return true;
        return false;
      }), av(this, "hitTestBounds", (e10, t10) => {
        let { start: n10, end: i10, bend: s10 } = e10.handles, r10 = rt.add(e10.point, n10.point), a10 = rt.add(e10.point, i10.point);
        if (te.pointInBounds(r10, t10) || te.pointInBounds(a10, t10)) return true;
        if (rt.isEqual(rt.med(n10.point, i10.point), s10.point)) return rS(t10, r10, a10).length > 0;
        {
          let [o10, l10, d2] = oJ(n10.point, s10.point, i10.point);
          return (function(e11, t11, n11, i11, s11) {
            var r11, a11;
            let { minX: o11, minY: l11, width: d3, height: c2 } = s11;
            return rh(r11 = [o11, l11], a11 = [d3, c2]).reduce((s12, [r12, [a12, o12]]) => {
              let l12 = (function(e12, t12, n12, i12, s13, r13) {
                let a13 = rt.angle(e12, n12), o13 = rt.angle(e12, i12), l13 = (function(e13, t13, n13, i13 = 0, s14, r14) {
                  return t13 === n13 ? rf(s14, r14, e13, t13) : rv(s14, r14, e13, t13, n13, i13);
                })(e12, t12, t12, 0, s13, r13);
                if (!l13.didIntersect) return rc("no intersection");
                let d4 = l13.points.filter((t13) => (function(e13, t14, n13) {
                  if (n13 === e13 || n13 === t14) return true;
                  let i13 = 2 * Math.PI, s14 = (t14 - e13 + i13) % i13;
                  return s14 <= Math.PI != (n13 - e13 + i13) % i13 > s14;
                })(a13, o13, rt.angle(e12, t13)));
                return 0 === d4.length ? rc("no intersection") : rc("intersection", ...d4);
              })(e11, t11, n11, i11, a12, o12);
              return l12 && s12.push(ri(rd({}, l12), rs({ message: r12 }))), s12;
            }, []).filter((e12) => e12.didIntersect);
          })(rt.add(e10.point, [o10, l10]), d2, r10, a10, t10).length > 0;
        }
      }), av(this, "transform", (e10, t10, { initialShape: n10, scaleX: i10, scaleY: s10 }) => {
        let r10 = this.getBounds(n10), a10 = ag({}, n10.handles);
        ["start", "end"].forEach((e11) => {
          let [n11, o11] = a10[e11].point, l11 = n11 / r10.width, d3 = o11 / r10.height;
          a10[e11] = am(ag({}, a10[e11]), { point: [t10.width * (i10 < 0 ? 1 - l11 : l11), t10.height * (s10 < 0 ? 1 - d3 : d3)] });
        });
        let { start: o10, bend: l10, end: d2 } = a10, c2 = rt.dist(o10.point, d2.point), h2 = rt.med(o10.point, d2.point), u2 = c2 / 2 * n10.bend, p2 = rt.uni(rt.vec(o10.point, d2.point)), g2 = rt.add(h2, rt.mul(rt.per(p2), u2));
        return a10.bend = am(ag({}, l10), { point: rt.toFixed(10 > Math.abs(u2) ? h2 : g2) }), { point: rt.toFixed([t10.minX, t10.minY]), handles: a10 };
      }), av(this, "onDoubleClickHandle", (e10, t10) => {
        var n10, i10;
        switch (t10) {
          case "bend":
            return { bend: 0, handles: am(ag({}, e10.handles), { bend: am(ag({}, e10.handles.bend), { point: oq(e10.handles, e10.bend) }) }) };
          case "start":
            return { decorations: am(ag({}, e10.decorations), { start: (null == (n10 = e10.decorations) ? void 0 : n10.start) ? void 0 : "arrow" }) };
          case "end":
            return { decorations: am(ag({}, e10.decorations), { end: (null == (i10 = e10.decorations) ? void 0 : i10.end) ? void 0 : "arrow" }) };
        }
        return this;
      }), av(this, "onHandleChange", (e10, t10) => {
        let n10 = te.deepMerge(e10.handles, t10), i10 = e10.bend;
        if (n10 = te.deepMerge(n10, { start: { point: rt.toFixed(n10.start.point) }, end: { point: rt.toFixed(n10.end.point) } }), rt.isEqual(n10.start.point, n10.end.point)) return;
        if ("bend" in t10) {
          let { start: e11, end: t11, bend: s11 } = n10, r11 = rt.dist(e11.point, t11.point), a11 = rt.med(e11.point, t11.point), o11 = rt.angle(e11.point, t11.point), l10 = rt.uni(rt.vec(e11.point, t11.point)), d2 = rt.add(a11, rt.mul(rt.per(l10), r11)), c2 = rt.sub(a11, rt.mul(rt.per(l10), r11)), h2 = rt.nearestPointOnLineSegment(d2, c2, s11.point, true), u2 = rt.dist(a11, h2) / (r11 / 2);
          i10 = te.clamp(u2, -0.99, 0.99);
          let p2 = rt.angle(e11.point, h2);
          rt.isEqual(a11, oq(n10, i10)) ? i10 = 0 : (function(e12, t12, n11) {
            if (n11 === e12 || n11 === t12) return true;
            let i11 = 2 * Math.PI, s12 = (t12 - e12 + i11) % i11;
            return s12 <= Math.PI != (n11 - e12 + i11) % i11 > s12;
          })(o11, o11 + Math.PI, p2) && (i10 *= -1);
        }
        let s10 = { point: e10.point, bend: i10, handles: am(ag({}, n10), { bend: am(ag({}, n10.bend), { point: oq(n10, i10) }) }) }, r10 = e10.point, a10 = this.getBounds(ag({}, s10)), o10 = rt.sub([a10.minX, a10.minY], r10);
        return rt.isEqual(o10, [0, 0]) || (Object.values(s10.handles).forEach((e11) => {
          e11.point = rt.toFixed(rt.sub(e11.point, o10));
        }), s10.point = rt.toFixed(rt.add(s10.point, o10))), s10;
      }), av(this, "getSvgElement", (e10, t10) => {
        var n10, i10, s10, r10, a10;
        let o10 = null == (n10 = document.getElementById(e10.id + "_svg")) ? void 0 : n10.cloneNode(true);
        if (o10) {
          if (null != (r10 = null == (s10 = null == (i10 = e10.label) ? void 0 : i10.trim()) ? void 0 : s10.length) && r10) {
            let n11 = document.createElementNS("http://www.w3.org/2000/svg", "g"), i11 = oT(e10.style), s11 = oo(e10.label, i11), r11 = oC(e10.style.size, e10.style.font) * (null != (a10 = e10.style.scale) ? a10 : 1), l10 = oB(e10.style.font).slice(1, -1), d2 = od(e10.label, r11, l10, "start", s11[0], false), c2, { start: h2, bend: u2, end: p2 } = e10.handles;
            if (1 > rt.dist(u2.point, rt.toFixed(rt.med(h2.point, p2.point)))) c2 = rt.dist(h2.point, p2.point);
            else {
              let e11 = oJ(h2.point, u2.point, p2.point);
              c2 = Math.abs(o3(e11.slice(0, 2), e11[2], h2.point, p2.point));
            }
            let g2 = Math.max(0.5, Math.min(1, Math.max(c2 / (s11[1] + 128), c2 / (s11[0] + 128)))), m2 = this.getBounds(e10), f2 = rt.sub(e10.handles.bend.point, [m2.width / 2, m2.height / 2]), v2 = m2.width / 2 - s11[0] / 2 * g2 + f2[0], b2 = m2.height / 2 - s11[1] / 2 * g2 + f2[1];
            return d2.setAttribute("transform", `translate(${v2}, ${b2})`), d2.setAttribute("fill", oO(e10.style, t10).stroke), d2.setAttribute("transform-origin", "center center"), n11.setAttribute("text-align", "center"), n11.setAttribute("text-anchor", "middle"), n11.appendChild(o10), n11.appendChild(d2), n11;
          }
          return o10;
        }
      });
    }
  }, o7 = aW("div", { width: "100%", height: "100%" }), le = { easing: (e10) => Math.sin(e10 * Math.PI / 2), simulatePressure: true }, lt = { easing: (e10) => e10 * e10, simulatePressure: false };
  function ln(e10) {
    return am(ag({ size: 1 + 1.5 * oO(e10.style).strokeWidth, thinning: 0.65, streamline: 0.65, smoothing: 0.65 }, 0.5 === e10.points[1][2] ? le : lt), { last: e10.isComplete });
  }
  function li(e10) {
    let { points: t10 } = e10;
    if (t10.length < 2) return "M 0 0 L 0 0";
    let n10 = ln(e10), i10 = rj(e10.points, n10), s10 = t10[t10.length - 1];
    return rt.isEqual(i10[0].point, s10) || i10.push({ point: s10 }), te.getSvgPathFromStrokePoints(i10);
  }
  var ls = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "draw"), av(this, "pointsBoundsCache", /* @__PURE__ */ new WeakMap([])), av(this, "shapeBoundsCache", /* @__PURE__ */ new Map()), av(this, "rotatedCache", /* @__PURE__ */ new WeakMap([])), av(this, "pointCache", {}), av(this, "canClone", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "draw", name: "Draw", parentId: "page", childIndex: 1, point: [0, 0], rotation: 0, style: oD, points: [], isComplete: false }, e10)), av(this, "Component", oZ.Component(({ shape: e10, meta: t10, isSelected: n10, isGhost: i10, events: s10 }, r10) => {
        let { points: a10, style: o10, isComplete: l10 } = e10, d2 = B.useMemo(() => e10.points.length < 2 ? "" : te.getSvgPathFromStroke(rj(e10.points, ln(e10)).map((e11) => e11.point)), [a10, o10.size]), c2 = B.useMemo(() => "draw" === o10.dash ? (function(e11) {
          if (e11.points.length < 2) return "";
          let t11 = ln(e11), n11 = rj(e11.points, t11);
          return te.getSvgPathFromStroke(rR(n11, t11));
        })(e10) : li(e10), [a10, o10.size, o10.dash, l10]), { stroke: h2, fill: u2, strokeWidth: p2 } = oO(o10, t10.isDarkMode), g2 = this.getBounds(e10);
        if (g2.width <= p2 / 2 && g2.height <= p2 / 2) return B.createElement(tg, ag({ ref: r10, id: e10.id + "_svg" }, s10), B.createElement("circle", { r: 1 + p2, fill: h2, stroke: h2, pointerEvents: "all", opacity: i10 ? 0.3 : 1 }));
        let m2 = o10.isFilled && a10.length > 3 && rt.dist(a10[0], a10[a10.length - 1]) < 2 * p2;
        if ("draw" === e10.style.dash) return B.createElement(tg, ag({ ref: r10, id: e10.id + "_svg" }, s10), B.createElement("g", { opacity: i10 ? 0.3 : 1 }, B.createElement("path", { className: m2 || n10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", d: c2 }), m2 && B.createElement("path", { d: d2, stroke: "none", fill: u2, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }), B.createElement("path", { d: c2, fill: h2, stroke: h2, strokeWidth: p2 / 2, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" })));
        let f2 = { draw: "none", solid: "none", dotted: `0.1 ${4 * p2}`, dashed: `${4 * p2} ${4 * p2}` }[o10.dash], v2 = { draw: "none", solid: "none", dotted: "0", dashed: "0" }[o10.dash];
        return B.createElement(tg, ag({ ref: r10, id: e10.id + "_svg" }, s10), B.createElement("g", { opacity: i10 ? 0.3 : 1 }, B.createElement("path", { className: m2 && n10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", d: c2 }), B.createElement("path", { d: c2, fill: m2 ? u2 : "none", stroke: "none", strokeWidth: Math.min(4, 2 * p2), strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }), B.createElement("path", { d: c2, fill: "none", stroke: h2, strokeWidth: 1 + 1.5 * p2, strokeDasharray: f2, strokeDashoffset: v2, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { points: t10 } = e10, n10 = B.useMemo(() => li(e10), [t10]), i10 = this.getBounds(e10);
        return i10.width < 4 && i10.height < 4 ? B.createElement("circle", { x: i10.width / 2, y: i10.height / 2, r: 1 }) : B.createElement("path", { d: n10 });
      })), av(this, "transform", (e10, t10, { initialShape: n10, scaleX: i10, scaleY: s10 }) => {
        let r10 = te.getFromCache(this.boundsCache, n10, () => te.getBoundsFromPoints(n10.points)), a10 = n10.points.map(([e11, n11, a11]) => [t10.width * (i10 < 0 ? 1 - e11 / r10.width : e11 / r10.width), t10.height * (s10 < 0 ? 1 - n11 / r10.height : n11 / r10.height), a11]), o10 = te.getBoundsFromPoints(e10.points);
        return { points: a10, point: rt.sub([t10.minX, t10.minY], [o10.minX, o10.minY]) };
      }), av(this, "getBounds", (e10) => {
        let t10 = !this.pointsBoundsCache.has(e10.points), n10 = this.pointCache[e10.id] !== e10.point;
        if (t10) {
          let t11 = te.getBoundsFromPoints(e10.points);
          this.pointsBoundsCache.set(e10.points, t11), this.shapeBoundsCache.set(e10.id, te.translateBounds(t11, e10.point)), this.pointCache[e10.id] = e10.point;
        } else n10 && !t10 && (this.pointCache[e10.id] = e10.point, this.shapeBoundsCache.set(e10.id, te.translateBounds(this.pointsBoundsCache.get(e10.points), e10.point)));
        return this.shapeBoundsCache.get(e10.id);
      }), av(this, "shouldRender", (e10, t10) => t10.points !== e10.points || t10.style !== e10.style || t10.isComplete !== e10.isComplete), av(this, "hitTestPoint", (e10, t10) => {
        let n10 = rt.sub(t10, e10.point);
        return te.pointInPolyline(n10, e10.points);
      }), av(this, "hitTestLineSegment", (e10, t10, n10) => {
        let { points: i10, point: s10 } = e10, r10 = rt.sub(t10, s10), a10 = rt.sub(n10, s10), o10 = this.getBounds(e10);
        if (o10.width < 8 && o10.height < 8) return 5 > rt.distanceToLineSegment(t10, n10, te.getBoundsCenter(o10));
        if (rS(o10, r10, a10)) {
          for (let e11 = 1; e11 < i10.length; e11++) if (rm(i10[e11 - 1], i10[e11], r10, a10).didIntersect) return true;
        }
        return false;
      }), av(this, "hitTestBounds", (e10, t10) => {
        var n10, i10, s10, r10, a10;
        if (!e10.rotation) {
          let o11 = this.getBounds(e10);
          return te.boundsContain(t10, o11) || (te.boundsContain(o11, t10) || (n10 = [o11.minX, o11.minY], i10 = [o11.width, o11.height], s10 = [t10.minX, t10.minY], r10 = [t10.width, t10.height], rh(n10, i10).reduce((e11, [t11, [n11, i11]]) => {
            let a11 = ry(s10, r10, n11, i11);
            return e11.push(...a11.map((e12) => rc(`${t11} ${e12.message}`, ...e12.points))), e11;
          }, []).filter((e11) => e11.didIntersect)).length > 0) && (a10 = te.translateBounds(t10, rt.neg(e10.point)), rI(e10.points, a10)).length > 0;
        }
        let o10 = this.getRotatedBounds(e10), l10 = te.getFromCache(this.rotatedCache, e10, () => {
          let t11 = te.getBoundsCenter(te.getBoundsFromPoints(e10.points));
          return e10.points.map((n11) => rt.rotWith(n11, t11, e10.rotation || 0));
        });
        return te.boundsContain(t10, o10) || rI(l10, te.translateBounds(t10, rt.neg(e10.point))).length > 0;
      });
    }
  }, lr = B.memo(function({ radius: e10, style: t10, isSelected: n10, isDarkMode: i10 }) {
    let { stroke: s10, strokeWidth: r10, fill: a10 } = oO(t10, i10), o10 = 1 + 1.618 * r10, l10 = Math.max(0, e10[0] - o10 / 2), d2 = Math.max(0, e10[1] - o10 / 2), c2 = te.perimeterOfEllipse(l10, d2), { strokeDasharray: h2, strokeDashoffset: u2 } = te.getPerfectDashProps(c2 < 64 ? 2 * c2 : c2, 1.618 * r10, t10.dash, 4);
    return B.createElement(B.Fragment, null, B.createElement("ellipse", { className: t10.isFilled || n10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", cx: e10[0], cy: e10[1], rx: e10[0], ry: e10[1] }), B.createElement("ellipse", { cx: e10[0], cy: e10[1], rx: l10, ry: d2, fill: a10, stroke: s10, strokeWidth: o10, strokeDasharray: h2, strokeDashoffset: u2, pointerEvents: "none", strokeLinecap: "round", strokeLinejoin: "round" }));
  });
  function la(e10, t10, n10) {
    let { strokeWidth: i10 } = oO(n10), s10 = te.rng(e10), r10 = t10[0] + s10() * i10 * 2, a10 = t10[1] + s10() * i10 * 2, o10 = te.perimeterOfEllipse(r10, a10), l10 = [], d2 = Math.PI + Math.PI * s10(), c2 = Math.abs(s10()), h2 = Math.max(16, o10 / 10);
    for (let e11 = 0; e11 < h2; e11++) {
      let n11 = a5.easeInOutSine(e11 / (h2 + 1)), i11 = 2 * d2 + Math.PI * (2 + c2) * n11, o11 = Math.cos(i11), u2 = Math.sin(i11);
      l10.push([r10 * o11 + t10[0], a10 * u2 + t10[1], n11 + 0.5 + s10() / 2]);
    }
    return rj(l10, { size: 1 + 2 * i10, thinning: 0.618, end: { taper: o10 / 8 }, start: { taper: o10 / 12 }, streamline: 0, simulatePressure: true });
  }
  function lo(e10, t10, n10) {
    return te.getSvgPathFromStrokePoints(la(e10, t10, n10));
  }
  var ll = B.memo(function({ id: e10, radius: t10, style: n10, isSelected: i10, isDarkMode: s10 }) {
    let { stroke: r10, strokeWidth: a10, fill: o10 } = oO(n10, s10), l10 = (function(e11, t11, n11) {
      let { strokeWidth: i11 } = oO(n11), s11 = te.rng(e11), r11 = t11[0] + s11() * i11 * 2, a11 = t11[1] + s11() * i11 * 2, o11 = te.perimeterOfEllipse(r11, a11);
      return te.getSvgPathFromStroke(rR(la(e11, t11, n11), { size: 2 + 2 * i11, thinning: 0.618, end: { taper: o11 / 8 }, start: { taper: o11 / 12 }, streamline: 0, simulatePressure: true }));
    })(e10, t10, n10);
    return B.createElement(B.Fragment, null, B.createElement("ellipse", { className: n10.isFilled || i10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", cx: t10[0], cy: t10[1], rx: t10[0], ry: t10[1] }), n10.isFilled && B.createElement("path", { d: lo(e10, t10, n10), stroke: "none", fill: o10, pointerEvents: "none" }), B.createElement("path", { d: l10, fill: r10, stroke: r10, strokeWidth: a10, pointerEvents: "none", strokeLinecap: "round", strokeLinejoin: "round" }));
  }), ld = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "ellipse"), av(this, "canBind", true), av(this, "canClone", true), av(this, "canEdit", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "ellipse", name: "Ellipse", parentId: "page", childIndex: 1, point: [0, 0], radius: [1, 1], rotation: 0, style: oD, label: "", labelPoint: [0.5, 0.5] }, e10)), av(this, "Component", oZ.Component(({ shape: e10, isGhost: t10, isSelected: n10, isBinding: i10, isEditing: s10, meta: r10, bounds: a10, events: o10, onShapeChange: l10, onShapeBlur: d2 }, c2) => {
        let { id: h2, radius: u2, style: p2, label: g2 = "", labelPoint: m2 = a1 } = e10, f2 = oT(e10.style), v2 = oO(p2, r10.isDarkMode), b2 = 1 + 1.618 * v2.strokeWidth, y2 = Math.max(0, u2[0] - b2 / 2), S2 = Math.max(0, u2[1] - b2 / 2), I2 = "draw" === p2.dash ? ll : lr, w2 = B.useCallback((e11) => null == l10 ? void 0 : l10({ id: h2, label: e11 }), [l10]);
        return B.createElement(lc, ag({ ref: c2 }, o10), B.createElement(oK, { isEditing: s10, onChange: w2, onBlur: d2, font: f2, text: g2, color: v2.stroke, offsetX: (m2[0] - 0.5) * a10.width, offsetY: (m2[1] - 0.5) * a10.height, shape: e10 }), B.createElement(tg, { id: e10.id + "_svg", opacity: t10 ? 0.3 : 1, shapeStyle: p2 }, i10 && B.createElement("ellipse", { className: "tl-binding-indicator", cx: u2[0], cy: u2[1], rx: y2, ry: S2, strokeWidth: this.bindingDistance }), B.createElement(I2, { id: h2, radius: u2, style: p2, isSelected: n10, isDarkMode: r10.isDarkMode })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { id: t10, radius: n10, style: i10 } = e10, s10 = 1 + 1.618 * oO(i10).strokeWidth, r10 = Math.max(0, n10[0] - s10 / 2), a10 = Math.max(0, n10[1] - s10 / 2);
        return "draw" === i10.dash ? B.createElement("path", { d: lo(t10, n10, i10) }) : B.createElement("ellipse", { cx: n10[0], cy: n10[1], rx: r10, ry: a10 });
      })), av(this, "hitTestPoint", (e10, t10) => te.pointInBounds(t10, this.getRotatedBounds(e10)) && te.pointInEllipse(t10, this.getCenter(e10), e10.radius[0], e10.radius[1], e10.rotation || 0)), av(this, "hitTestLineSegment", (e10, t10, n10) => rv(t10, n10, this.getCenter(e10), e10.radius[0], e10.radius[1], e10.rotation || 0).didIntersect), av(this, "getBounds", (e10) => te.getFromCache(this.boundsCache, e10, () => te.getRotatedEllipseBounds(e10.point[0], e10.point[1], e10.radius[0], e10.radius[1], 0))), av(this, "getRotatedBounds", (e10) => te.getRotatedEllipseBounds(e10.point[0], e10.point[1], e10.radius[0], e10.radius[1], e10.rotation)), av(this, "hitTestBounds", (e10, t10) => {
        let n10 = this.getBounds(e10);
        return te.boundsContained(n10, t10) || (function(e11, t11, n11, i10, s10) {
          let { minX: r10, minY: a10, width: o10, height: l10 } = s10;
          return (function(e12, t12, n12, i11 = 0, s11, r11) {
            if (t12 === n12) return rh(s11, r11).reduce((n13, [i12, [s12, r12]]) => {
              let a11 = rf(s12, r12, e12, t12);
              return a11 && n13.push(ri(rd({}, a11), rs({ message: i12 }))), n13;
            }, []).filter((e13) => e13.didIntersect);
            return (function(e13, t13, n13, i12, s12, r12 = 0) {
              return rh(e13, t13).reduce((e14, [t14, [a11, o11]]) => {
                let l11 = rv(a11, o11, n13, i12, s12, r12);
                return l11 && e14.push(ri(rd({}, l11), rs({ message: t14 }))), e14;
              }, []).filter((e14) => e14.didIntersect);
            })(s11, r11, e12, t12, n12, i11);
          })(e11, t11, n11, i10, [r10, a10], [o10, l10]);
        })(this.getCenter(e10), e10.radius[0], e10.radius[1], e10.rotation || 0, t10).length > 0;
      }), av(this, "shouldRender", (e10, t10) => t10.radius !== e10.radius || t10.style !== e10.style || t10.label !== e10.label), av(this, "getCenter", (e10) => rt.add(e10.point, e10.radius)), av(this, "getBindingPoint", (e10, t10, n10, i10, s10, r10) => {
        {
          let t11 = this.getExpandedBounds(e10), a10 = this.getCenter(e10), o10, l10;
          if (!te.pointInEllipse(n10, a10, e10.radius[0] + this.bindingDistance, e10.radius[1] + this.bindingDistance)) return;
          if (r10) o10 = 12 > rt.dist(n10, this.getCenter(e10)) ? [0.5, 0.5] : rt.divV(rt.sub(n10, [t11.minX, t11.minY]), [t11.width, t11.height]), l10 = 0;
          else {
            let r11 = rp(i10, s10, a10, e10.radius[0], e10.radius[1], e10.rotation || 0).points.sort((e11, t12) => rt.dist(e11, i10) - rt.dist(t12, i10))[0];
            if (r11 || (r11 = rv(n10, a10, a10, e10.radius[0], e10.radius[1], e10.rotation || 0).points.sort((e11, t12) => rt.dist(e11, n10) - rt.dist(t12, n10))[0]), !r11) return;
            let d2 = rt.med(n10, r11);
            if (o10 = 12 > rt.distanceToLineSegment(n10, d2, this.getCenter(e10)) ? [0.5, 0.5] : rt.divV(rt.sub(d2, [t11.minX, t11.minY]), [t11.width, t11.height]), te.pointInEllipse(n10, a10, e10.radius[0], e10.radius[1], e10.rotation || 0)) l10 = this.bindingDistance / 2;
            else {
              let t12 = rv(n10, a10, a10, e10.radius[0], e10.radius[1], e10.rotation || 0).points[0];
              if (!t12) return;
              l10 = Math.max(this.bindingDistance / 2, rt.dist(n10, t12));
            }
          }
          return { point: o10, distance: l10 };
        }
      }), av(this, "transform", (e10, t10, { scaleX: n10, scaleY: i10, initialShape: s10 }) => {
        let { rotation: r10 = 0 } = s10;
        return { point: [t10.minX, t10.minY], radius: [t10.width / 2, t10.height / 2], rotation: n10 < 0 && i10 >= 0 || i10 < 0 && n10 >= 0 ? -(r10 || 0) : r10 || 0 };
      }), av(this, "transformSingle", (e10, t10) => ({ point: rt.toFixed([t10.minX, t10.minY]), radius: rt.div([t10.width, t10.height], 2) }));
    }
  }, lc = aW("div", { width: "100%", height: "100%" }), lh = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "group"), av(this, "canBind", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "group", name: "Group", parentId: "page", childIndex: 1, point: [0, 0], size: [100, 100], rotation: 0, children: [], style: oD }, e10)), av(this, "Component", oZ.Component(({ shape: e10, isBinding: t10, isGhost: n10, isHovered: i10, isSelected: s10, events: r10 }, a10) => {
        let { id: o10, size: l10 } = e10, d2 = Math.max(0, l10[0] - 1), c2 = Math.max(0, l10[1] - 1), h2 = [[[1, 1], [d2, 1], d2 - 1], [[d2, 1], [d2, c2], c2 - 1], [[d2, c2], [1, c2], d2 - 1], [[1, c2], [1, 1], c2 - 1]].map(([e11, t11], n11) => B.createElement("line", { key: o10 + "_" + n11, x1: e11[0], y1: e11[1], x2: t11[0], y2: t11[1] }));
        return B.createElement(tg, ag({ ref: a10 }, r10), t10 && B.createElement("rect", { className: "tl-binding-indicator", strokeWidth: this.bindingDistance }), B.createElement("g", { opacity: n10 ? 0.3 : 1 }, B.createElement("rect", { x: 0, y: 0, width: l10[0], height: l10[1], fill: "transparent", pointerEvents: "all" }), B.createElement(lu, { stroke: "black", opacity: i10 || s10 ? 1 : 0, strokeLinecap: "round", pointerEvents: "stroke" }, h2)));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { id: t10, size: n10 } = e10, i10 = Math.max(0, n10[0] - 1), s10 = Math.max(0, n10[1] - 1), r10 = [[[1, 1], [i10, 1], i10 - 1], [[i10, 1], [i10, s10], s10 - 1], [[i10, s10], [1, s10], i10 - 1], [[1, s10], [1, 1], s10 - 1]].map(([e11, n11], i11) => B.createElement("line", { key: t10 + "_" + i11, x1: e11[0], y1: e11[1], x2: n11[0], y2: n11[1] }));
        return B.createElement(lu, { strokeLinecap: "round", pointerEvents: "stroke" }, r10);
      })), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style);
    }
  }, lu = aW("g", { strokeWidth: "calc(1.5px * var(--tl-scale))", strokeDasharray: "calc(1px * var(--tl-scale)), calc(3px * var(--tl-scale))" }), lp = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "image"), av(this, "canBind", true), av(this, "canClone", true), av(this, "isAspectRatioLocked", true), av(this, "showCloneHandles", false), av(this, "getShape", (e10) => te.deepMerge({ id: "image", type: "image", name: "Image", parentId: "page", childIndex: 1, point: [0, 0], size: [1, 1], rotation: 0, style: am(ag({}, oD), { isFilled: true }), assetId: "assetId" }, e10)), av(this, "Component", oZ.Component(({ shape: e10, asset: t10 = { src: "" }, isBinding: n10, isGhost: i10, meta: s10, events: r10, onShapeChange: a10 }, o10) => {
        let { size: l10, style: d2 } = e10, { bindingDistance: c2 } = this, h2 = B.useRef(null), u2 = B.useRef(null);
        return B.useLayoutEffect(() => {
          let e11 = u2.current;
          if (!e11) return;
          let [t11, n11] = l10;
          e11.style.width = `${t11}px`, e11.style.height = `${n11}px`;
        }, [l10]), B.createElement(tK, ag({ ref: o10 }, r10), n10 && B.createElement("div", { className: "tl-binding-indicator", style: { position: "absolute", top: `calc(${-c2}px * var(--tl-zoom))`, left: `calc(${-c2}px * var(--tl-zoom))`, width: `calc(100% + ${2 * c2}px * var(--tl-zoom))`, height: `calc(100% + ${2 * c2}px * var(--tl-zoom))`, backgroundColor: "var(--tl-selectFill)" } }), B.createElement(lg, { ref: u2, isDarkMode: s10.isDarkMode, isFilled: d2.isFilled, isGhost: i10 }, B.createElement(lm, { id: e10.id + "_image", ref: h2, src: t10.src, alt: "tl_image_asset", draggable: false })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { size: [t10, n10] } = e10;
        return B.createElement("rect", { x: 0, y: 0, rx: 2, ry: 2, width: Math.max(1, t10), height: Math.max(1, n10) });
      })), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style), av(this, "transform", oW), av(this, "transformSingle", oV), av(this, "getSvgElement", (e10) => {
        let t10 = this.getBounds(e10), n10 = document.createElementNS("http://www.w3.org/2000/svg", "image");
        return n10.setAttribute("width", `${t10.width}`), n10.setAttribute("height", `${t10.height}`), n10.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), n10;
      });
    }
  }, lg = s9("div", { pointerEvents: "all", position: "relative", fontFamily: "sans-serif", fontSize: "2em", height: "100%", width: "100%", borderRadius: "3px", perspective: "800px", overflow: "hidden", p: { userSelect: "none" }, img: { userSelect: "none" }, variants: { isGhost: { false: { opacity: 1 }, true: { transition: "opacity .2s", opacity: 0.3 } }, isFilled: { true: {}, false: {} }, isDarkMode: { true: {}, false: {} } }, compoundVariants: [{ isFilled: true, isDarkMode: true, css: {} }, { isFilled: true, isDarkMode: false, css: {} }] }), lm = s9("img", { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", maxWidth: "100%", minWidth: "100%", pointerEvents: "none", objectFit: "cover", userSelect: "none", borderRadius: 2 });
  function lf({ strokeWidth: e10, size: t10 }) {
    return B.createElement("rect", { className: "tl-binding-indicator", x: e10, y: e10, width: Math.max(0, t10[0] - e10 / 2), height: Math.max(0, t10[1] - e10 / 2), strokeWidth: 32 });
  }
  var lv = B.memo(function({ id: e10, style: t10, size: n10, isSelected: i10, isDarkMode: s10 }) {
    let { stroke: r10, strokeWidth: a10, fill: o10 } = oO(t10, s10), l10 = 1 + 1.618 * a10, d2 = Math.max(0, n10[0] - l10 / 2), c2 = Math.max(0, n10[1] - l10 / 2), h2 = [[[l10 / 2, l10 / 2], [d2, l10 / 2], d2 - l10 / 2], [[d2, l10 / 2], [d2, c2], c2 - l10 / 2], [[d2, c2], [l10 / 2, c2], d2 - l10 / 2], [[l10 / 2, c2], [l10 / 2, l10 / 2], c2 - l10 / 2]].map(([n11, i11, s11], r11) => {
      let { strokeDasharray: o11, strokeDashoffset: l11 } = te.getPerfectDashProps(s11, 1.618 * a10, t10.dash);
      return B.createElement("line", { key: e10 + "_" + r11, x1: n11[0], y1: n11[1], x2: i11[0], y2: i11[1], strokeDasharray: o11, strokeDashoffset: l11 });
    });
    return B.createElement(B.Fragment, null, B.createElement("rect", { className: i10 || t10.isFilled ? "tl-fill-hitarea" : "tl-stroke-hitarea", x: l10 / 2, y: l10 / 2, width: d2, height: c2, strokeWidth: 16 }), t10.isFilled && B.createElement("rect", { x: l10 / 2, y: l10 / 2, width: d2, height: c2, fill: o10, pointerEvents: "none" }), B.createElement("g", { pointerEvents: "none", stroke: r10, strokeWidth: l10, strokeLinecap: "round" }, h2));
  });
  function lb(e10, t10, n10) {
    let i10, s10, r10, a10, o10, l10, d2, c2, h2, u2, p2, g2, m2, f2, v2, b2, { points: y2 } = (i10 = oO(t10), s10 = te.rng(e10), r10 = i10.strokeWidth, a10 = Math.max(0, n10[0]), o10 = Math.max(0, n10[1]), l10 = Array.from([, , , ,]).map(() => [s10() * r10 * 0.75, s10() * r10 * 0.75]), d2 = rt.add([r10 / 2, r10 / 2], l10[0]), c2 = rt.add([a10 - r10 / 2, r10 / 2], l10[1]), h2 = rt.add([a10 - r10 / 2, o10 - r10 / 2], l10[2]), u2 = rt.add([r10 / 2, o10 - r10 / 2], l10[3]), p2 = Math.round(Math.abs(2 * s10() * 4)), g2 = Math.min(a10 / 4, 2 * r10), m2 = Math.min(o10 / 4, 2 * r10), f2 = Math.max(8, Math.floor(a10 / 16)), v2 = Math.max(8, Math.floor(o10 / 16)), { points: [...(b2 = te.rotateArray([rt.pointsBetween(rt.add(d2, [g2, 0]), rt.sub(c2, [g2, 0]), f2), rt.pointsBetween(rt.add(c2, [0, m2]), rt.sub(h2, [0, m2]), v2), rt.pointsBetween(rt.sub(h2, [g2, 0]), rt.add(u2, [g2, 0]), f2), rt.pointsBetween(rt.sub(u2, [0, m2]), rt.add(d2, [0, m2]), v2)], p2)).flat(), ...b2[0]].slice(5, Math.floor(-((p2 % 2 == 0 ? f2 : v2) / 2)) + 3) }), { strokeWidth: S2 } = oO(t10);
    return { points: y2, options: { size: S2, thinning: 0.65, streamline: 0.3, smoothing: 1, simulatePressure: false, last: true } };
  }
  function ly(e10, t10, n10) {
    let { points: i10, options: s10 } = lb(e10, t10, n10);
    return te.getSvgPathFromStrokePoints(rj(i10, s10));
  }
  var lS, lI, lw = B.memo(function({ id: e10, style: t10, size: n10, isSelected: i10, isDarkMode: s10 }) {
    let { isFilled: r10 } = t10, { stroke: a10, strokeWidth: o10, fill: l10 } = oO(t10, s10), d2 = (function(e11, t11, n11) {
      let { points: i11, options: s11 } = lb(e11, t11, n11), r11 = rL(i11, s11);
      return te.getSvgPathFromStroke(r11);
    })(e10, t10, n10), c2 = ly(e10, t10, n10);
    return B.createElement(B.Fragment, null, B.createElement("path", { className: t10.isFilled || i10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", d: c2 }), r10 && B.createElement("path", { d: c2, fill: l10, pointerEvents: "none" }), B.createElement("path", { d: d2, fill: a10, stroke: a10, strokeWidth: o10, pointerEvents: "none" }));
  }), lk = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "rectangle"), av(this, "canBind", true), av(this, "canClone", true), av(this, "canEdit", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "rectangle", name: "Rectangle", parentId: "page", childIndex: 1, point: [0, 0], size: [1, 1], rotation: 0, style: oD, label: "", labelPoint: [0.5, 0.5] }, e10)), av(this, "Component", oZ.Component(({ shape: e10, isEditing: t10, isBinding: n10, isSelected: i10, isGhost: s10, meta: r10, bounds: a10, events: o10, onShapeBlur: l10, onShapeChange: d2 }, c2) => {
        let { id: h2, size: u2, style: p2, label: g2 = "", labelPoint: m2 = a1 } = e10, f2 = oT(p2), v2 = oO(p2, r10.isDarkMode), b2 = "draw" === p2.dash ? lw : lv, y2 = B.useCallback((e11) => null == d2 ? void 0 : d2({ id: h2, label: e11 }), [d2]);
        return B.createElement(lE, ag({ ref: c2 }, o10), B.createElement(oK, { isEditing: t10, onChange: y2, onBlur: l10, font: f2, text: g2, color: v2.stroke, offsetX: (m2[0] - 0.5) * a10.width, offsetY: (m2[1] - 0.5) * a10.height, shape: e10 }), B.createElement(tg, { id: e10.id + "_svg", opacity: s10 ? 0.3 : 1, shapeStyle: p2 }, n10 && B.createElement(lf, { strokeWidth: v2.strokeWidth, size: u2 }), B.createElement(b2, { id: h2, style: p2, size: u2, isSelected: i10, isDarkMode: r10.isDarkMode })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { id: t10, style: n10, size: i10 } = e10, s10 = oO(n10, false).strokeWidth;
        return "draw" === n10.dash ? B.createElement("path", { d: ly(t10, n10, i10) }) : B.createElement("rect", { x: s10, y: s10, rx: 1, ry: 1, width: Math.max(1, i10[0] - 2 * s10), height: Math.max(1, i10[1] - 2 * s10) });
      })), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style || t10.label !== e10.label), av(this, "transform", oW), av(this, "transformSingle", oV);
    }
  }, lE = aW("div", { width: "100%", height: "100%" }), lx = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "sticky"), av(this, "canBind", true), av(this, "canEdit", true), av(this, "canClone", true), av(this, "hideResizeHandles", true), av(this, "showCloneHandles", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "sticky", name: "Sticky", parentId: "page", childIndex: 1, point: [0, 0], size: [200, 200], text: "", rotation: 0, style: oR }, e10)), av(this, "Component", oZ.Component(({ shape: e10, meta: t10, events: n10, isGhost: i10, isBinding: s10, isEditing: r10, onShapeBlur: a10, onShapeChange: o10 }, l10) => {
        let d2 = o_(e10.style), { color: c2, fill: h2 } = oA(e10.style, t10.isDarkMode), u2 = B.useRef(null), p2 = B.useRef(null), g2 = B.useRef(null), m2 = B.useRef(false), f2 = B.useCallback((e11) => {
          e11.stopPropagation();
        }, []), v2 = B.useCallback((t11) => {
          null == o10 || o10({ id: e10.id, type: e10.type, text: oU.normalizeText(t11) });
        }, [e10.id]), b2 = B.useCallback((e11) => {
          v2(e11.currentTarget.value);
        }, [o10, v2]), y2 = B.useCallback((t11) => {
          if ("Escape" === t11.key) {
            t11.preventDefault(), t11.stopPropagation(), null == a10 || a10();
            return;
          }
          if ("Tab" === t11.key && 0 === e10.text.length) return void t11.preventDefault();
          if ("Meta" === t11.key || t11.metaKey) {
            if ("z" === t11.key && t11.metaKey) {
              t11.shiftKey ? document.execCommand("redo", false) : document.execCommand("undo", false), t11.stopPropagation(), t11.preventDefault();
              return;
            }
          } else t11.stopPropagation();
          (t11.metaKey || t11.ctrlKey) && "=" === t11.key && t11.preventDefault(), "Tab" === t11.key && (t11.preventDefault(), t11.shiftKey ? oj.unindent(t11.currentTarget) : oj.indent(t11.currentTarget), null == o10 || o10(am(ag({}, e10), { text: oU.normalizeText(t11.currentTarget.value) })));
        }, [e10, o10]), S2 = B.useCallback((e11) => {
          e11.currentTarget.setSelectionRange(0, 0), null == a10 || a10();
        }, []), I2 = B.useCallback((e11) => {
          r10 && m2.current && e11.currentTarget.select();
        }, [r10]);
        B.useEffect(() => {
          if (r10) {
            m2.current = true;
            let e11 = p2.current;
            e11.focus(), e11.select();
          }
        }, [r10]), B.useEffect(() => {
          let t11 = g2.current, { size: n11 } = e10, { offsetHeight: i11 } = t11, s11 = lC - 2 * lP;
          if (i11 === n11[1] - 2 * lP) return;
          if (i11 > s11) {
            null == o10 || o10({ id: e10.id, size: [n11[0], i11 + 2 * lP] });
            return;
          }
          if (i11 < s11 && n11[1] > lC) {
            null == o10 || o10({ id: e10.id, size: [n11[0], lC] });
            return;
          }
          let r11 = p2.current;
          null == r11 || r11.focus();
        }, [e10.text, e10.size[1], e10.style]);
        let w2 = { font: d2, color: c2, textShadow: t10.isDarkMode ? "0.5px 0.5px 2px rgba(255, 255, 255,.25)" : "0.5px 0.5px 2px rgba(255, 255, 255,.5)" };
        return B.createElement(tK, ag({ ref: l10 }, n10), B.createElement(lB, { ref: u2, isDarkMode: t10.isDarkMode, isGhost: i10, style: ag({ backgroundColor: h2 }, w2) }, s10 && B.createElement("div", { className: "tl-binding-indicator", style: { position: "absolute", top: -this.bindingDistance, left: -this.bindingDistance, width: `calc(100% + ${2 * this.bindingDistance}px)`, height: `calc(100% + ${2 * this.bindingDistance}px)`, backgroundColor: "var(--tl-selectFill)" } }), B.createElement(lT, { ref: g2, isEditing: r10, alignment: e10.style.textAlign }, e10.text, "\u200B"), r10 && B.createElement(l_, { ref: p2, onPointerDown: f2, value: e10.text, onChange: b2, onKeyDown: y2, onFocus: I2, onBlur: S2, tabIndex: -1, autoComplete: "false", autoCapitalize: "false", autoCorrect: "false", autoSave: "false", autoFocus: true, spellCheck: true, alignment: e10.style.textAlign, onContextMenu: oL, onCopy: oL, onPaste: oL, onCut: oL })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { size: [t10, n10] } = e10;
        return B.createElement("rect", { x: 0, y: 0, rx: 3, ry: 3, width: Math.max(1, t10), height: Math.max(1, n10) });
      })), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style || t10.text !== e10.text), av(this, "transform", (e10, t10, { scaleX: n10, scaleY: i10, transformOrigin: s10 }) => ({ point: rt.toFixed([t10.minX + (t10.width - e10.size[0]) * (n10 < 0 ? 1 - s10[0] : s10[0]), t10.minY + (t10.height - e10.size[1]) * (i10 < 0 ? 1 - s10[1] : s10[1])]) })), av(this, "transformSingle", (e10) => e10), av(this, "getSvgElement", (e10, t10) => {
        var n10, i10;
        let s10 = this.getBounds(e10), r10 = oA(e10.style, t10), a10 = ox[e10.style.size] * (null != (n10 = e10.style.scale) ? n10 : 1), o10 = oB(e10.style.font).slice(1, -1), l10 = null != (i10 = e10.style.textAlign) ? i10 : "start", d2 = od(e10.text, a10, o10, l10, s10.width - 2 * lP, true);
        d2.setAttribute("fill", r10.color), d2.setAttribute("transform", `translate(${lP}, ${lP})`);
        let c2 = document.createElementNS("http://www.w3.org/2000/svg", "g"), h2 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        return h2.setAttribute("width", s10.width + ""), h2.setAttribute("height", s10.height + ""), h2.setAttribute("fill", r10.fill), h2.setAttribute("rx", "3"), h2.setAttribute("ry", "3"), c2.appendChild(h2), c2.appendChild(d2), c2;
      });
    }
  }, lP = 16, lC = 200, lB = aW("div", { pointerEvents: "all", position: "relative", backgroundColor: "rgba(255, 220, 100)", fontFamily: "sans-serif", height: "100%", width: "100%", padding: "16px", borderRadius: "3px", perspective: "800px", variants: { isGhost: { false: { opacity: 1 }, true: { transition: "opacity .2s", opacity: 0.3 } }, isDarkMode: { true: { boxShadow: "2px 3px 12px -2px rgba(0,0,0,.3), 1px 1px 4px rgba(0,0,0,.3), 1px 1px 2px rgba(0,0,0,.3)" }, false: { boxShadow: "2px 3px 12px -2px rgba(0,0,0,.2), 1px 1px 4px rgba(0,0,0,.16),  1px 1px 2px rgba(0,0,0,.16)" } } } }), lM = { whiteSpace: "pre-wrap", overflowWrap: "break-word", letterSpacing: a0 }, lT = aW("div", ag({ position: "absolute", top: lP, left: lP, width: `calc(100% - ${2 * lP}px)`, height: "fit-content", font: "inherit", pointerEvents: "none", userSelect: "none", variants: { isEditing: { true: { opacity: 1 }, false: { opacity: 1 } }, alignment: { start: { textAlign: "left" }, middle: { textAlign: "center" }, end: { textAlign: "right" }, justify: { textAlign: "justify" } } } }, lM)), l_ = aW("textarea", am(ag({ width: "100%", height: "100%", border: "none", overflow: "hidden", background: "none", outline: "none", textAlign: "left", font: "inherit", padding: 0, color: "transparent", verticalAlign: "top", resize: "none", caretColor: "black" }, lM), { variants: { alignment: { start: { textAlign: "left" }, middle: { textAlign: "center" }, end: { textAlign: "right" }, justify: { textAlign: "justify" } } }, "&:focus": { outline: "none", border: "none" } })), lA = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "text"), av(this, "isAspectRatioLocked", true), av(this, "canEdit", true), av(this, "canBind", true), av(this, "canClone", true), av(this, "bindingDistance", 8), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "text", name: "Text", parentId: "page", childIndex: 1, point: [0, 0], rotation: 0, text: " ", style: oR }, e10)), av(this, "texts", /* @__PURE__ */ new Map()), av(this, "Component", oZ.Component(({ shape: e10, isBinding: t10, isGhost: n10, isEditing: i10, onShapeBlur: s10, onShapeChange: r10, meta: a10, events: o10 }, l10) => {
        let { text: d2, style: c2 } = e10, h2 = oO(c2, a10.isDarkMode), u2 = oT(e10.style), p2 = B.useRef(null), g2 = B.useRef(false), m2 = B.useRef(d2);
        B.useLayoutEffect(() => {
          if (d2 !== m2.current) {
            let t11 = [0, 0];
            this.texts.set(e10.id, d2);
            let n11 = this.getBounds(e10), i11 = this.getBounds(e10);
            switch (e10.style.textAlign) {
              case "start":
                break;
              case "middle":
                t11 = rt.div([i11.width - n11.width, 0], 2);
                break;
              case "end":
                t11 = [i11.width - n11.width, 0];
            }
            m2.current = d2, null == r10 || r10(am(ag({}, e10), { id: e10.id, point: rt.sub(e10.point, t11), text: d2 }));
          }
        }, [d2]);
        let f2 = B.useCallback((t11) => {
          let n11 = [0, 0], i11 = oU.normalizeText(t11.currentTarget.value), s11 = this.getBounds(e10);
          this.texts.set(e10.id, i11);
          let a11 = this.getBounds(am(ag({}, e10), { text: i11 }));
          switch (e10.style.textAlign) {
            case "start":
              break;
            case "middle":
              n11 = rt.div([a11.width - s11.width, 0], 2);
              break;
            case "end":
              n11 = [a11.width - s11.width, 0];
          }
          m2.current = i11, null == r10 || r10(am(ag({}, e10), { id: e10.id, point: rt.sub(e10.point, n11), text: i11 }));
        }, [e10.id, e10.point]), v2 = B.useCallback((t11) => {
          if ("Escape" === t11.key) {
            t11.preventDefault(), t11.stopPropagation(), null == s10 || s10();
            return;
          }
          if ("Tab" === t11.key && 0 === e10.text.length) return void t11.preventDefault();
          if ("Enter" === t11.key && (t11.metaKey || t11.ctrlKey)) {
            t11.preventDefault(), t11.stopPropagation(), p2.current.blur();
            return;
          }
          if ("Meta" === t11.key || t11.metaKey) {
            if ("z" === t11.key && t11.metaKey) {
              t11.shiftKey ? document.execCommand("redo", false) : document.execCommand("undo", false), t11.stopPropagation(), t11.preventDefault();
              return;
            }
          } else t11.stopPropagation();
          (t11.metaKey || t11.ctrlKey) && "=" === t11.key && t11.preventDefault(), "Tab" === t11.key && (t11.preventDefault(), t11.shiftKey ? oj.unindent(t11.currentTarget) : oj.indent(t11.currentTarget), null == r10 || r10(am(ag({}, e10), { text: oU.normalizeText(t11.currentTarget.value) })));
        }, [e10, r10]), b2 = B.useCallback((e11) => {
          e11.currentTarget.setSelectionRange(0, 0), null == s10 || s10();
        }, []), y2 = B.useCallback((e11) => {
          i10 && g2.current && document.activeElement === e11.currentTarget && e11.currentTarget.select();
        }, [i10]), S2 = B.useCallback((e11) => {
          i10 && e11.stopPropagation();
        }, [i10]);
        return B.useEffect(() => {
          i10 ? (this.texts.set(e10.id, d2), requestAnimationFrame(() => {
            g2.current = true;
            let e11 = p2.current;
            e11 && (e11.focus(), e11.select());
          })) : null == s10 || s10();
        }, [i10]), B.createElement(tK, ag({ ref: l10 }, o10), B.createElement(lO, { isGhost: n10, isEditing: i10, onPointerDown: S2 }, B.createElement(lR, { style: { font: u2, color: h2.stroke, textAlign: on(c2.textAlign) }, "data-color": e10.style.color }, t10 && B.createElement("div", { className: "tl-binding-indicator", style: { position: "absolute", top: -this.bindingDistance, left: -this.bindingDistance, width: `calc(100% + ${2 * this.bindingDistance}px)`, height: `calc(100% + ${2 * this.bindingDistance}px)`, backgroundColor: "var(--tl-selectFill)" } }), i10 ? B.createElement(lj, { ref: p2, style: { font: u2, color: h2.stroke }, name: "text", tabIndex: -1, autoComplete: "false", autoCapitalize: "false", autoCorrect: "false", autoSave: "false", autoFocus: true, placeholder: "", spellCheck: "true", wrap: "off", dir: "auto", datatype: "wysiwyg", defaultValue: d2, color: h2.stroke, onFocus: y2, onChange: f2, onKeyDown: v2, onBlur: b2, onPointerDown: S2, onContextMenu: oL, onCopy: oL, onPaste: oL, onCut: oL }) : d2, "\u200B")));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { width: t10, height: n10 } = this.getBounds(e10);
        return B.createElement("rect", { x: 0, y: 0, width: t10, height: n10 });
      })), av(this, "getBounds", (e10) => {
        let t10 = te.getFromCache(this.boundsCache, e10, () => {
          var t11;
          if (!lI) return { minX: 0, minY: 0, maxX: 10, maxY: 10, width: 10, height: 10 };
          lI.parentNode || document.body.appendChild(lI), lI.style.font = oT(e10.style), lI.textContent = null != (t11 = this.texts.get(e10.id)) ? t11 : e10.text;
          let n10 = lI.offsetWidth || 1, i10 = lI.offsetHeight || 1;
          return { minX: 0, maxX: n10, minY: 0, maxY: i10, width: n10, height: i10 };
        });
        return te.translateBounds(t10, e10.point);
      }), av(this, "shouldRender", (e10, t10) => t10.text !== e10.text || t10.style.scale !== e10.style.scale || t10.style !== e10.style), av(this, "transform", (e10, t10, { initialShape: n10, scaleX: i10, scaleY: s10 }) => {
        let { rotation: r10 = 0, style: { scale: a10 = 1 } } = n10, o10 = a10 * Math.abs(Math.min(i10, s10));
        return { point: [t10.minX, t10.minY], rotation: i10 < 0 && s10 >= 0 || s10 < 0 && i10 >= 0 ? -(r10 || 0) : r10, style: am(ag({}, n10.style), { scale: o10 }) };
      }), av(this, "transformSingle", (e10, t10, { initialShape: n10, scaleX: i10, scaleY: s10 }) => {
        let { style: { scale: r10 = 1 } } = n10;
        return { point: rt.toFixed([t10.minX, t10.minY]), style: am(ag({}, n10.style), { scale: r10 * Math.max(Math.abs(s10), Math.abs(i10)) }) };
      }), av(this, "onDoubleClickBoundsHandle", (e10) => {
        let t10 = this.getCenter(e10), n10 = this.getCenter(am(ag({}, e10), { style: am(ag({}, e10.style), { scale: 1 }) }));
        return { style: am(ag({}, e10.style), { scale: 1 }), point: rt.toFixed(rt.add(e10.point, rt.sub(t10, n10))) };
      }), av(this, "getSvgElement", (e10, t10) => {
        var n10, i10;
        let s10 = this.getBounds(e10), r10 = oO(e10.style, t10), a10 = oC(e10.style.size, e10.style.font) * (null != (n10 = e10.style.scale) ? n10 : 1), o10 = oB(e10.style.font).slice(1, -1), l10 = null != (i10 = e10.style.textAlign) ? i10 : "start", d2 = od(e10.text, a10, o10, l10, s10.width, false);
        return d2.setAttribute("fill", r10.stroke), d2.setAttribute("data-color", e10.style.color), d2;
      });
    }
  };
  null == (C = document.getElementById("__textMeasure")) || C.remove(), (P = document.createElement("pre")).id = "__textMeasure", Object.assign(P.style, { whiteSpace: "pre", width: "auto", border: "1px solid transparent", padding: "4px", margin: "0px", letterSpacing: a0, opacity: "0", position: "absolute", top: "-500px", left: "0px", zIndex: "9999", pointerEvents: "none", userSelect: "none", alignmentBaseline: "mathematical", dominantBaseline: "mathematical" }), P.tabIndex = -1, document.body.appendChild(P), lI = P;
  var lO = aW("div", { width: "100%", height: "100%", variants: { isGhost: { false: { opacity: 1 }, true: { transition: "opacity .2s", opacity: 0.3 } }, isEditing: { false: { pointerEvents: "all", userSelect: "all" }, true: { pointerEvents: "none", userSelect: "none" } } } }), lD = { whiteSpace: "pre-wrap", overflowWrap: "break-word" }, lR = aW("div", ag({ position: "absolute", width: "100%", height: "100%", padding: "4px", zIndex: 1, minHeight: 1, minWidth: 1, lineHeight: 1, letterSpacing: a0, outline: 0, fontWeight: "500", backfaceVisibility: "hidden", userSelect: "none", pointerEvents: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", isEditing: { false: {}, true: { pointerEvents: "all", background: "$boundsBg", userSelect: "text", WebkitUserSelect: "text" } } }, lD)), lj = aW("textarea", am(ag({ position: "absolute", top: 0, left: 0, zIndex: 1, width: "100%", height: "100%", border: "none", padding: "4px", resize: "none", textAlign: "inherit", minHeight: "inherit", minWidth: "inherit", lineHeight: "inherit", letterSpacing: "inherit", outline: 0, fontWeight: "inherit", overflow: "hidden", backfaceVisibility: "hidden", display: "inline-block", pointerEvents: "all", background: "$boundsBg", userSelect: "text", WebkitUserSelect: "text" }, lD), { "&:focus": { outline: "none", border: "none" } })), lL = B.memo(function({ id: e10, size: t10, style: n10, isSelected: i10, isDarkMode: s10 }) {
    let { stroke: r10, strokeWidth: a10, fill: o10 } = oO(n10, s10), l10 = 1 + 1.618 * a10, d2 = oH(t10), c2 = te.pointsToLineSegments(d2, true).map(([t11, i11], s11) => {
      let { strokeDasharray: o11, strokeDashoffset: d3 } = te.getPerfectDashProps(rt.dist(t11, i11), 1.618 * a10, n10.dash);
      return B.createElement("line", { key: e10 + "_" + s11, x1: t11[0], y1: t11[1], x2: i11[0], y2: i11[1], stroke: r10, strokeWidth: l10, strokeLinecap: "round", strokeDasharray: o11, strokeDashoffset: d3 });
    }), h2 = d2.join();
    return B.createElement(B.Fragment, null, B.createElement("polygon", { className: n10.isFilled || i10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", points: h2 }), n10.isFilled && B.createElement("polygon", { fill: o10, points: h2, pointerEvents: "none" }), B.createElement("g", { pointerEvents: "stroke" }, c2));
  }), lz = B.memo(function({ id: e10, size: t10, style: n10, isSelected: i10, isDarkMode: s10 }) {
    let { stroke: r10, strokeWidth: a10, fill: o10 } = oO(n10, s10), l10 = (function(e11, t11, n11) {
      let { points: i11, options: s11 } = oN(e11, t11, n11), r11 = rL(i11, s11);
      return te.getSvgPathFromStroke(r11);
    })(e10, t10, n10), d2 = (function(e11, t11, n11) {
      let { points: i11, options: s11 } = oN(e11, t11, n11);
      return te.getSvgPathFromStrokePoints(rj(i11, s11));
    })(e10, t10, n10);
    return B.createElement(B.Fragment, null, B.createElement("path", { className: n10.isFilled || i10 ? "tl-fill-hitarea" : "tl-stroke-hitarea", d: d2 }), n10.isFilled && B.createElement("path", { d: d2, fill: o10, pointerEvents: "none" }), B.createElement("path", { d: l10, fill: r10, stroke: r10, strokeWidth: a10, pointerEvents: "none" }));
  });
  function lH({ size: e10 }) {
    let t10 = oH(e10).join();
    return B.createElement("polygon", { className: "tl-binding-indicator", points: t10, strokeWidth: 32 });
  }
  var lF = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "triangle"), av(this, "canBind", true), av(this, "canClone", true), av(this, "canEdit", true), av(this, "getShape", (e10) => te.deepMerge({ id: "id", type: "triangle", name: "Triangle", parentId: "page", childIndex: 1, point: [0, 0], size: [1, 1], rotation: 0, style: oD, label: "", labelPoint: [0.5, 0.5] }, e10)), av(this, "Component", oZ.Component(({ shape: e10, bounds: t10, isBinding: n10, isEditing: i10, isSelected: s10, isGhost: r10, meta: a10, events: o10, onShapeChange: l10, onShapeBlur: d2 }, c2) => {
        let { id: h2, label: u2 = "", size: p2, style: g2, labelPoint: m2 = a1 } = e10, f2 = oT(g2), v2 = oO(g2, a10.isDarkMode), b2 = "draw" === g2.dash ? lz : lL, y2 = B.useCallback((e11) => null == l10 ? void 0 : l10({ id: h2, label: e11 }), [l10]), S2 = B.useMemo(() => this.getLabelOffsetY(e10), [p2]);
        return B.createElement(lN, ag({ ref: c2 }, o10), B.createElement(oK, { font: f2, text: u2, color: v2.stroke, offsetX: (m2[0] - 0.5) * t10.width, offsetY: S2 + (m2[1] - 0.5) * t10.height, isEditing: i10, onChange: y2, onBlur: d2, shape: e10 }), B.createElement(tg, { id: e10.id + "_svg", opacity: r10 ? 0.3 : 1, shapeStyle: g2 }, n10 && B.createElement(lH, { size: p2 }), B.createElement(b2, { id: h2, style: g2, size: p2, isSelected: s10, isDarkMode: a10.isDarkMode })));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { size: t10 } = e10;
        return B.createElement("polygon", { points: oH(t10).join() });
      })), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style || t10.label !== e10.label), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "getExpandedBounds", (e10) => te.getBoundsFromPoints(oH(e10.size, this.bindingDistance).map((t10) => rt.add(t10, e10.point)))), av(this, "hitTestLineSegment", (e10, t10, n10) => rb(t10, n10, this.getPoints(e10)).didIntersect), av(this, "hitTestBounds", (e10, t10) => te.boundsContained(this.getBounds(e10), t10) || (function(e11, t11) {
        var n10, i10;
        return n10 = [t11.minX, t11.minY], i10 = [t11.width, t11.height], rh(n10, i10).reduce((t12, [n11, [i11, s10]]) => {
          let r10 = (function(e12, t13, n12) {
            let i12 = [];
            for (let s11 = 1; s11 < n12.length + 1; s11++) {
              let r11 = rm(e12, t13, n12[s11 - 1], n12[s11 % n12.length]);
              i12.push(...r11.points);
            }
            return 0 === i12.length ? rc("no intersection") : rc("intersection", ...n12);
          })(i11, s10, e11);
          return r10.didIntersect && t12.push(rc(n11, ...r10.points)), t12;
        }, []).filter((e12) => e12.didIntersect);
      })(this.getPoints(e10), t10).length > 0), av(this, "getBindingPoint", (e10, t10, n10, i10, s10, r10) => {
        let a10 = this.getExpandedBounds(e10);
        if (!te.pointInBounds(n10, a10)) return;
        let o10 = oH(e10.size).map((t11) => rt.add(t11, e10.point)), l10 = oH(e10.size, this.bindingDistance).map((t11) => rt.add(t11, e10.point)), d2 = te.pointsToLineSegments(o10, true).map(([e11, t11]) => rt.distanceToLineSegment(e11, t11, n10)).sort((e11, t11) => e11 - t11)[0];
        if (!(te.pointInPolygon(n10, l10) || d2 < this.bindingDistance)) return;
        let c2 = te.pointsToLineSegments(l10.concat([l10[0]])).map((e11) => ru(i10, s10, e11[0], e11[1])).filter((e11) => e11.didIntersect).flatMap((e11) => e11.points);
        if (!c2.length) return;
        let h2 = rt.add(oF(e10.size), e10.point), u2 = c2.sort((e11, t11) => rt.dist(t11, i10) - rt.dist(e11, i10))[0], p2 = rt.med(n10, u2), g2, m2;
        r10 ? (g2 = 8 > rt.dist(n10, h2) ? h2 : n10, m2 = 0) : (g2 = 8 > rt.distanceToLineSegment(n10, p2, h2) ? h2 : p2, m2 = te.pointInPolygon(n10, o10) ? this.bindingDistance : Math.max(this.bindingDistance, d2));
        let f2 = rt.divV(rt.sub(g2, [a10.minX, a10.minY]), [a10.width, a10.height]);
        return { point: rt.clampV(f2, 0, 1), distance: m2 };
      }), av(this, "transform", oW), av(this, "transformSingle", oV), av(this, "getSvgElement", (e10) => {
        var t10, n10;
        let i10 = null == (t10 = document.getElementById(e10.id + "_svg")) ? void 0 : t10.cloneNode(true);
        if (i10) {
          if ("label" in e10 && void 0 !== e10.label) {
            let t11 = document.createElementNS("http://www.w3.org/2000/svg", "g"), s10 = this.getBounds(e10), r10 = oT(e10.style), a10 = void 0 !== e10.style.scale ? e10.style.scale : 1, o10 = oC(e10.style.size, e10.style.font) * (null != (n10 = e10.style.scale) ? n10 : 1), l10 = oB(e10.style.font).slice(1, -1), d2 = oo(e10.label, r10), c2 = od(e10.label, o10, l10, "middle", d2[0], false);
            return c2.setAttribute("fill", oO(e10.style).stroke), c2.setAttribute("transform-origin", "top left"), c2.setAttribute("transform", `translate(${(s10.width - d2[0] * a10) / 2}, ${(s10.height - d2[1] * a10) / 2 + this.getLabelOffsetY(e10)})`), t11.appendChild(i10), t11.appendChild(c2), t11;
          }
          return i10;
        }
      }), av(this, "getLabelOffsetY", (e10) => {
        let t10 = rt.div(e10.size, 2);
        return (oF(e10.size)[1] - t10[1]) * 0.72;
      });
    }
    getPoints(e10) {
      let { rotation: t10 = 0, point: [n10, i10], size: [s10, r10] } = e10;
      return [[n10 + s10 / 2, i10], [n10, i10 + r10], [n10 + s10, i10 + r10]].map((n11) => rt.rotWith(n11, this.getCenter(e10), t10));
    }
  }, lN = aW("div", { width: "100%", height: "100%" }), lU = class extends oZ {
    constructor() {
      super(...arguments), av(this, "type", "video"), av(this, "canBind", true), av(this, "canEdit", true), av(this, "canClone", true), av(this, "isAspectRatioLocked", true), av(this, "showCloneHandles", false), av(this, "isStateful", true), av(this, "getShape", (e10) => te.deepMerge({ id: "video", type: "video", name: "Video", parentId: "page", childIndex: 1, point: [0, 0], size: [1, 1], rotation: 0, style: oD, assetId: "assetId", isPlaying: true, currentTime: 0 }, e10)), av(this, "Component", oZ.Component(({ shape: e10, asset: t10 = { src: "" }, isBinding: n10, isEditing: i10, isGhost: s10, meta: r10, events: a10, onShapeChange: o10 }, l10) => {
        let d2 = B.useRef(null), c2 = B.useRef(null), { currentTime: h2 = 0, size: u2, isPlaying: p2, style: g2 } = e10;
        B.useLayoutEffect(() => {
          let e11 = c2.current;
          if (!e11) return;
          let [t11, n11] = u2;
          e11.style.width = `${t11}px`, e11.style.height = `${n11}px`;
        }, [u2]), B.useLayoutEffect(() => {
          let e11 = d2.current;
          e11 && (p2 ? e11.play() : e11.pause());
        }, [p2]), B.useLayoutEffect(() => {
          let e11 = d2.current;
          e11 && h2 !== e11.currentTime && (e11.currentTime = h2);
        }, [h2]);
        let m2 = B.useCallback(() => {
          null == o10 || o10({ id: e10.id, isPlaying: true });
        }, []), f2 = B.useCallback(() => {
          null == o10 || o10({ id: e10.id, isPlaying: false });
        }, []), v2 = B.useCallback(() => {
          let t11 = d2.current;
          t11 && i10 && null != o10 && o10({ id: e10.id, currentTime: t11.currentTime });
        }, [i10]);
        return B.createElement(tK, ag({ ref: l10 }, a10), n10 && B.createElement("div", { className: "tl-binding-indicator", style: { position: "absolute", top: -this.bindingDistance, left: -this.bindingDistance, width: `calc(100% + ${2 * this.bindingDistance}px)`, height: `calc(100% + ${2 * this.bindingDistance}px)`, backgroundColor: "var(--tl-selectFill)" } }), B.createElement(lK, { ref: c2, isDarkMode: r10.isDarkMode, isGhost: s10, isFilled: g2.isFilled }, B.createElement(lX, { ref: d2, id: e10.id + "_video", muted: true, loop: true, playsInline: true, disableRemotePlayback: true, disablePictureInPicture: true, controls: i10, autoPlay: p2, onPlay: m2, onPause: f2, onTimeUpdate: v2 }, B.createElement("source", { src: t10.src }))));
      })), av(this, "Indicator", oZ.Indicator(({ shape: e10 }) => {
        let { size: [t10, n10] } = e10;
        return B.createElement("rect", { x: 0, y: 0, rx: 2, ry: 2, width: Math.max(1, t10), height: Math.max(1, n10) });
      })), av(this, "getBounds", (e10) => oe(e10, this.boundsCache)), av(this, "shouldRender", (e10, t10) => t10.size !== e10.size || t10.style !== e10.style || t10.isPlaying !== e10.isPlaying), av(this, "getSvgElement", (e10) => {
        let t10 = this.getBounds(e10), n10 = document.createElementNS("http://www.w3.org/2000/svg", "image");
        return n10.setAttribute("width", `${t10.width}`), n10.setAttribute("height", `${t10.height}`), n10.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"), n10;
      }), av(this, "transform", oW), av(this, "transformSingle", oV);
    }
  }, lK = s9("div", { pointerEvents: "all", position: "relative", fontFamily: "sans-serif", fontSize: "2em", height: "100%", width: "100%", borderRadius: "3px", perspective: "800px", overflow: "hidden", p: { userSelect: "none" }, img: { userSelect: "none" }, variants: { isGhost: { false: { opacity: 1 }, true: { transition: "opacity .2s", opacity: 0.3 } }, isFilled: { true: {}, false: {} }, isDarkMode: { true: {}, false: {} } }, compoundVariants: [{ isFilled: true, isDarkMode: true, css: { boxShadow: "2px 3px 12px -2px rgba(0,0,0,.3), 1px 1px 4px rgba(0,0,0,.3), 1px 1px 2px rgba(0,0,0,.3)" } }, { isFilled: true, isDarkMode: false, css: { boxShadow: "2px 3px 12px -2px rgba(0,0,0,.2), 1px 1px 4px rgba(0,0,0,.16),  1px 1px 2px rgba(0,0,0,.16)" } }] }), lX = s9("video", { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", maxWidth: "100%", minWidth: "100%", pointerEvents: "none", objectFit: "cover", userSelect: "none", borderRadius: 2 }), l$ = new lk(), lG = new lF(), lY = new ld(), lW = new ls(), lV = new o9(), lZ = new lA(), lq = new lh(), lJ = new lx(), lQ = { rectangle: l$, triangle: lG, ellipse: lY, draw: lW, arrow: lV, text: lZ, group: lq, sticky: lJ, image: new lp(), video: new lU() }, l0 = (e10) => "string" == typeof e10 ? lQ[e10] : lQ[e10.type], l1 = "tldraw_clipboard", l2 = class {
    constructor(e10, t10, n10, i10) {
      let s10;
      av(this, "_idbId"), av(this, "initialState"), av(this, "store"), av(this, "pointer", -1), av(this, "_state"), av(this, "_status", "loading"), av(this, "stack", []), av(this, "_snapshot"), av(this, "useStore"), av(this, "ready"), av(this, "isPaused", false), av(this, "persist", (e11, t11) => {
        if ("ready" === this._status && (this.onPersist && this.onPersist(this._state, e11, t11), this._idbId)) return rN(this._idbId, this._state).catch((e12) => console.error(e12));
      }), av(this, "applyPatch", (e11, t11) => {
        let n11 = this._state, i11 = te.deepMerge(this._state, e11), s11 = this.cleanup(i11, n11, e11, t11);
        return this.onStateWillChange && this.onStateWillChange(s11, t11), this._state = s11, this.store.setState(this._state, true), this.onStateDidChange && this.onStateDidChange(this._state, t11), this;
      }), av(this, "migrate", (e11) => e11), av(this, "cleanup", (e11, t11, n11, i11) => e11), av(this, "onStateWillChange"), av(this, "onStateDidChange"), av(this, "patchState", (e11, t11) => (this.applyPatch(e11, t11), this.onPatch && this.onPatch(this._state, e11, t11), this)), av(this, "replaceState", (e11, t11) => {
        let n11 = this.cleanup(e11, this._state, e11, t11);
        return this.onStateWillChange && this.onStateWillChange(n11, "replace"), this._state = n11, this.store.setState(this._state, true), this.onStateDidChange && this.onStateDidChange(this._state, "replace"), this;
      }), av(this, "setState", (e11, t11 = e11.id) => (this.pointer < this.stack.length - 1 && (this.stack = this.stack.slice(0, this.pointer + 1)), this.stack.push(am(ag({}, e11), { id: t11 })), this.pointer = this.stack.length - 1, this.applyPatch(e11.after, t11), this.onCommand && this.onCommand(this._state, e11, t11), this.persist(e11.after, t11), this)), av(this, "onReady"), av(this, "onPatch"), av(this, "onCommand"), av(this, "onPersist"), av(this, "onReplace"), av(this, "onReset"), av(this, "onResetHistory"), av(this, "onUndo"), av(this, "onRedo"), av(this, "reset", () => (this.onStateWillChange && this.onStateWillChange(this.initialState, "reset"), this._state = this.initialState, this.store.setState(this._state, true), this.resetHistory(), this.persist({}, "reset"), this.onStateDidChange && this.onStateDidChange(this._state, "reset"), this.onReset && this.onReset(this._state), this)), av(this, "replaceHistory", (e11, t11 = e11.length - 1) => (this.stack = e11, this.pointer = t11, this.onReplace && this.onReplace(this._state), this)), av(this, "resetHistory", () => (this.stack = [], this.pointer = -1, this.onResetHistory && this.onResetHistory(this._state), this)), av(this, "undo", () => {
        if (!this.isPaused) {
          if (!this.canUndo) return this;
          let e11 = this.stack[this.pointer];
          this.pointer--, this.applyPatch(e11.before, "undo"), this.persist(e11.before, "undo");
        }
        return this.onUndo && this.onUndo(this._state), this;
      }), av(this, "redo", () => {
        if (!this.isPaused) {
          if (!this.canRedo) return this;
          this.pointer++;
          let e11 = this.stack[this.pointer];
          this.applyPatch(e11.after, "redo"), this.persist(e11.after, "undo");
        }
        return this.onRedo && this.onRedo(this._state), this;
      }), av(this, "setSnapshot", () => (this._snapshot = ag({}, this._state), this)), av(this, "forceUpdate", () => {
        this.store.setState(this._state, true);
      }), this._idbId = t10, this._state = oz(e10), this._snapshot = oz(e10), this.initialState = oz(e10), this.store = rK(() => this._state), this.useStore = (s10 = this.store) ? r$(s10) : r$, this.ready = new Promise((s11) => {
        let r10 = "none";
        this._idbId ? (r10 = "restored", rF(this._idbId).then((a10) => ab(this, null, function* () {
          if (a10) {
            let s12 = a10;
            if (n10) {
              let o11 = yield rF(t10 + "_version");
              o11 && o11 < n10 && (s12 = i10 ? i10(a10, e10, o11) : e10, r10 = "migrated");
            }
            yield rN(t10 + "_version", n10 || -1);
            let o10 = this._state.appState.isEmptyCanvas;
            s12 = this.migrate(s12), this._state = oz(s12), this._snapshot = oz(s12), this._state.appState.isEmptyCanvas = o10, this.store.setState(this._state, true);
          } else yield rN(t10 + "_version", n10 || -1);
          this._status = "ready", s11(r10);
        })).catch((e11) => console.error(e11))) : (this._status = "ready", s11(r10));
      }).then((e11) => (this.onReady && this.onReady(e11), e11));
    }
    pause() {
      this.isPaused = true;
    }
    resume() {
      this.isPaused = false;
    }
    get canUndo() {
      return this.pointer > -1;
    }
    get canRedo() {
      return this.pointer < this.stack.length - 1;
    }
    get state() {
      return this._state;
    }
    get status() {
      return this._status;
    }
    get snapshot() {
      return this._snapshot;
    }
  };
  function l5(e10, t10, n10 = []) {
    let { currentPageId: i10 } = e10, s10 = {}, r10 = {};
    t10.forEach((e11) => {
      s10[e11.id] = void 0, r10[e11.id] = e11;
    });
    let a10 = {}, o10 = {};
    return n10.forEach((e11) => {
      a10[e11.id] = void 0, o10[e11.id] = e11;
    }), { id: "create", before: { document: { pages: { [i10]: { shapes: s10, bindings: a10 } }, pageStates: { [i10]: { selectedIds: [...e10.selectedIds] } } } }, after: { document: { pages: { [i10]: { shapes: r10, bindings: o10 } }, pageStates: { [i10]: { selectedIds: t10.map((e11) => e11.id) } } } } };
  }
  function l3(e10, t10, n10 = e10.currentPageId) {
    var i10;
    let s10, r10, a10, o10, l10, d2, c2, { pageState: h2, selectedIds: u2, document: { assets: p2 } } = e10, { before: g2, after: m2, assetsToRemove: f2 } = (i10 = e10.state, s10 = { shapes: {}, bindings: {} }, r10 = { shapes: {}, bindings: {} }, a10 = [], o10 = /* @__PURE__ */ new Set(), l10 = /* @__PURE__ */ new Set(), t10.filter((e11) => !oU.getShape(i10, e11, n10).isLocked).forEach((e11) => {
      o10.add(e11);
      let t11 = oU.getShape(i10, e11, n10);
      s10.shapes[e11] = t11, r10.shapes[e11] = void 0, void 0 !== t11.children && t11.children.forEach((e12) => {
        o10.add(e12);
        let t12 = oU.getShape(i10, e12, n10);
        s10.shapes[e12] = t12, r10.shapes[e12] = void 0;
      }), t11.parentId !== n10 && a10.push(oU.getShape(i10, t11.parentId, n10)), t11.assetId && l10.add(t11.assetId);
    }), a10.forEach((e11) => {
      var a11;
      t10.includes(e11.id) || (o10.add(e11.id), s10.shapes[e11.id] = { children: e11.children }, r10.shapes[e11.id] = { children: e11.children.filter((e12) => !t10.includes(e12)) }, (null == (a11 = r10.shapes[e11.id]) ? void 0 : a11.children.length) === 0 && (r10.shapes[e11.id] = void 0, s10.shapes[e11.id] = oU.getShape(i10, e11.id, n10)));
    }), Object.values((d2 = oU.getPage(i10, n10)).bindings).filter((e11) => o10.has(e11.fromId) || o10.has(e11.toId)).forEach((e11) => {
      for (let t11 of [e11.toId, e11.fromId]) if (void 0 === r10.shapes[t11]) {
        s10.bindings[e11.id] = e11, r10.bindings[e11.id] = void 0;
        let n11 = d2.shapes[t11];
        n11 && n11.handles && Object.values(n11.handles).filter((t12) => t12.bindingId === e11.id).forEach((n12) => {
          var i11, a11, l11, d3, c3, h3;
          s10.shapes[t11] = am(ag({}, s10.shapes[t11]), { handles: am(ag({}, null == (i11 = s10.shapes[t11]) ? void 0 : i11.handles), { [n12.id]: am(ag({}, null == (l11 = null == (a11 = s10.shapes[t11]) ? void 0 : a11.handles) ? void 0 : l11[n12.id]), { bindingId: e11.id }) }) }), o10.has(t11) || (r10.shapes[t11] = am(ag({}, r10.shapes[t11]), { handles: am(ag({}, null == (d3 = r10.shapes[t11]) ? void 0 : d3.handles), { [n12.id]: am(ag({}, null == (h3 = null == (c3 = r10.shapes[t11]) ? void 0 : c3.handles) ? void 0 : h3[n12.id]), { bindingId: void 0 }) }) }));
        });
      }
    }), Object.values(i10.document.pages).flatMap((e11) => Object.values(e11.shapes)).forEach((e11) => {
      "assetId" in e11 && e11.assetId && !o10.has(e11.id) && l10.delete(e11.assetId);
    }), { before: s10, after: r10, assetsToRemove: Array.from(l10) }), v2 = (c2 = ag({}, p2), f2.forEach((e11) => c2[e11] = void 0), c2);
    return { id: "delete", before: { document: { assets: p2, pages: { [n10]: g2 }, pageStates: { [n10]: { selectedIds: [...e10.selectedIds] } } } }, after: { document: { assets: v2, pages: { [n10]: m2 }, pageStates: { [n10]: { selectedIds: u2.filter((e11) => !t10.includes(e11)), hoveredId: h2.hoveredId && t10.includes(h2.hoveredId) ? void 0 : h2.hoveredId } } } } };
  }
  function l8(e10, t10, n10) {
    let { selectedIds: i10, currentPageId: s10, page: { shapes: r10 } } = e10, a10 = t10.map((e11) => oU.getBounds(r10[e11])), o10 = 1 === t10.length && "group" === r10[t10[0]].type, l10 = te.getCommonBounds(a10), { before: d2, after: c2 } = oU.mutateShapes(e10.state, t10, (e11) => {
      let t11 = oU.getBounds(e11), i11 = e11.parentId !== s10;
      switch (n10) {
        case "horizontal": {
          if (i11 && !o10) {
            let n12 = oU.getBounds(r10[e11.parentId]), i12 = te.getRelativeTransformedBoundingBox(l10, l10, n12, true, false).minX - n12.minX;
            return oU.getShapeUtil(e11).transform(e11, am(ag({}, t11), { minX: t11.minX + i12, maxX: t11.maxX + i12 }), { type: e6.TopLeft, scaleX: 1, scaleY: 1, initialShape: e11, transformOrigin: [0.5, 0.5] });
          }
          let n11 = te.getRelativeTransformedBoundingBox(l10, l10, t11, true, false);
          return oU.getShapeUtil(e11).transform(e11, n11, { type: e6.TopLeft, scaleX: -1, scaleY: 1, initialShape: e11, transformOrigin: [0.5, 0.5] });
        }
        case "vertical": {
          if (i11 && !o10) {
            let n12 = oU.getBounds(r10[e11.parentId]), i12 = te.getRelativeTransformedBoundingBox(l10, l10, n12, false, true).minY - n12.minY;
            return oU.getShapeUtil(e11).transform(e11, am(ag({}, t11), { minY: t11.minY + i12, maxY: t11.maxY + i12 }), { type: e6.TopLeft, scaleX: 1, scaleY: 1, initialShape: e11, transformOrigin: [0.5, 0.5] });
          }
          let n11 = te.getRelativeTransformedBoundingBox(l10, l10, t11, false, true);
          return oU.getShapeUtil(e11).transform(e11, n11, { type: e6.TopLeft, scaleX: 1, scaleY: -1, initialShape: e11, transformOrigin: [0.5, 0.5] });
        }
      }
    }, s10, true);
    return { id: "flip", before: { document: { pages: { [s10]: { shapes: d2 } }, pageStates: { [s10]: { selectedIds: i10 } } } }, after: { document: { pages: { [s10]: { shapes: c2 } }, pageStates: { [s10]: { selectedIds: t10 } } } } };
  }
  function l6(e10, t10, n10) {
    let { currentPageId: i10, page: s10 } = e10, r10 = new Set(t10.map((t11) => e10.getShape(t11).parentId)), a10 = { before: {}, after: {} }, o10, l10, d2;
    return Array.from(r10.values()).forEach((r11) => {
      let c2 = [];
      if (r11 === s10.id) c2 = Object.values(s10.shapes).sort((e11, t11) => e11.childIndex - t11.childIndex);
      else {
        let t11 = e10.getShape(r11);
        if (!t11.children) throw Error("No children in parent!");
        c2 = t11.children.map((t12) => e10.getShape(t12)).sort((e11, t12) => e11.childIndex - t12.childIndex);
      }
      let h2 = c2.map((e11) => e11.id), u2 = t10.filter((e11) => h2.includes(e11)).map((e11) => h2.indexOf(e11)).sort((e11, t11) => e11 - t11);
      if (u2.length !== h2.length) switch (n10) {
        case "toBack":
          for (let e11 = 0; e11 < h2.length; e11++) if (!u2.includes(e11)) {
            o10 = e11;
            break;
          }
          d2 = (l10 = c2[o10].childIndex) / (u2.length + 1), a10 = oU.mutateShapes(e10.state, u2.map((e11) => c2[e11].id).reverse(), (e11, t11) => ({ childIndex: l10 - (t11 + 1) * d2 }), i10);
          break;
        case "toFront":
          for (let e11 = h2.length - 1; e11 >= 0; e11--) if (!u2.includes(e11)) {
            o10 = e11;
            break;
          }
          l10 = c2[o10].childIndex, d2 = 1, a10 = oU.mutateShapes(e10.state, u2.map((e11) => c2[e11].id), (e11, t11) => ({ childIndex: l10 + (t11 + 1) }), i10);
          break;
        case "backward": {
          let t11 = {};
          for (let e11 = h2.length - 1; e11 >= 0; e11--) if (u2.includes(e11)) {
            for (let n11 = e11; n11 >= 0; n11--) if (!u2.includes(n11)) {
              let i11 = c2[n11].childIndex, s11, r12;
              0 === n11 ? (s11 = i11 / 2, r12 = i11 / 2 / (e11 - n11 + 1)) : (r12 = (i11 - (s11 = c2[n11 - 1].childIndex)) / (e11 - n11 + 1), s11 += r12);
              for (let i12 = 0; i12 < e11 - n11; i12++) t11[c2[n11 + i12 + 1].id] = s11 + r12 * i12;
              break;
            }
          }
          Object.values(t11).length > 0 && (a10 = oU.mutateShapes(e10.state, u2.map((e11) => c2[e11].id), (e11) => ({ childIndex: t11[e11.id] }), i10));
          break;
        }
        case "forward": {
          let t11 = {};
          for (let e11 = 0; e11 < h2.length; e11++) if (u2.includes(e11)) {
            for (let n11 = e11; n11 < h2.length; n11++) if (!u2.includes(n11)) {
              l10 = c2[n11].childIndex;
              let i11 = n11 === h2.length - 1 ? 1 : (c2[n11 + 1].childIndex - l10) / (n11 - e11 + 1);
              for (let s11 = 0; s11 < n11 - e11; s11++) t11[c2[e11 + s11].id] = l10 + i11 * (s11 + 1);
              break;
            }
          }
          Object.values(t11).length > 0 && (a10 = oU.mutateShapes(e10.state, u2.map((e11) => c2[e11].id), (e11) => ({ childIndex: t11[e11.id] }), i10));
        }
      }
    }), { id: "move", before: { document: { pages: { [i10]: { shapes: a10.before } }, pageStates: { [i10]: { selectedIds: t10 } } } }, after: { document: { pages: { [i10]: { shapes: a10.after } }, pageStates: { [i10]: { selectedIds: t10 } } } } };
  }
  function l4(e10, t10, n10) {
    let { currentPageId: i10 } = e10, { before: s10, after: r10 } = oU.mutateShapes(e10.state, t10, (t11) => {
      var n11, i11;
      return null == (i11 = (n11 = e10.getShapeUtil(t11)).onDoubleClickBoundsHandle) ? void 0 : i11.call(n11, t11);
    }, n10);
    return { id: "reset_bounds", before: { document: { pages: { [i10]: { shapes: s10 } }, pageStates: { [i10]: { selectedIds: t10 } } } }, after: { document: { pages: { [i10]: { shapes: r10 } }, pageStates: { [i10]: { selectedIds: t10 } } } } };
  }
  var l9 = 2 * Math.PI;
  function l7(e10, t10, n10) {
    let { currentPageId: i10 } = e10, s10 = t10.map((t11) => e10.getShape(t11)).filter((e11) => "isLocked" === n10 || !e11.isLocked), r10 = s10.every((e11) => e11[n10]), a10 = {}, o10 = {};
    return s10.forEach((e11) => {
      a10[e11.id] = { [n10]: e11[n10] }, o10[e11.id] = { [n10]: !r10 };
    }), { id: "toggle", before: { document: { pages: { [i10]: { shapes: a10 } }, pageStates: { [i10]: { selectedIds: t10 } } } }, after: { document: { pages: { [i10]: { shapes: o10 } }, pageStates: { [i10]: { selectedIds: t10 } } } } };
  }
  function de(e10, t10, n10) {
    let i10 = t10.map((e11) => e11.id), s10 = oU.mutateShapes(e10.state, i10.filter((t11) => !e10.getShape(t11, n10).isLocked), (e11, n11) => t10[n11], n10);
    return { id: "update", before: { document: { pages: { [n10]: { shapes: s10.before } } } }, after: { document: { pages: { [n10]: { shapes: s10.after } } } } };
  }
  var dt = {};
  function dn(e10, t10) {
    let { document: n10, settings: i10 } = e10, { version: s10 = 0 } = n10;
    "assets" in n10 || (n10.assets = {});
    let r10 = /* @__PURE__ */ new Set();
    return Object.values(n10.pages).forEach((e11) => Object.values(e11.shapes).forEach((t11) => {
      let { parentId: n11, children: i11, assetId: s11 } = t11;
      s11 && r10.add(s11), n11 === e11.id || e11.shapes[n11] || (console.warn("Encountered a shape with a missing parent!"), t11.parentId = e11.id), "group" === t11.type && i11 && i11.forEach((n12) => {
        e11.shapes[n12] || (console.warn("Encountered a parent with a missing child!", t11.id, n12), null == i11 || i11.splice(i11.indexOf(n12), 1));
      });
    })), Object.keys(n10.assets).forEach((e11) => {
      r10.has(e11) || delete n10.assets[e11];
    }), s10 === t10 || (s10 < 14 && Object.values(n10.pages).forEach((e11) => {
      Object.values(e11.shapes).filter((e12) => "text" === e12.type).forEach((e12) => "script" === e12.style.font);
    }), s10 <= 13 && Object.values(n10.pages).forEach((e11) => {
      Object.values(e11.bindings).forEach((e12) => {
        Object.assign(e12, e12.meta);
      }), Object.values(e11.shapes).forEach((e12) => {
        Object.entries(e12.style).forEach(([t11, n11]) => {
          "string" == typeof n11 && (e12.style[t11] = n11.toLowerCase());
        }), "arrow" === e12.type && e12.decorations && Object.entries(e12.decorations).forEach(([t11, n11]) => {
          "Arrow" === n11 && (e12.decorations = am(ag({}, e12.decorations), { [t11]: "arrow" }));
        });
      });
    }), s10 <= 13.1 && (n10.name = "New Document"), s10 < 15 && (n10.assets = {}), Object.values(n10.pages).forEach((e11) => {
      Object.values(e11.shapes).forEach((e12) => {
        s10 < 15.2 && ("image" === e12.type || "video" === e12.type) && (e12.style.isFilled = true), s10 < 15.3 && ("rectangle" === e12.type || "triangle" === e12.type || "ellipse" === e12.type || "arrow" === e12.type) && (e12.label = e12.text || "", e12.labelPoint = [0.5, 0.5]);
      });
    }), s10 < 15.4 && (i10.dockPosition = "bottom"), s10 < 15.5 && (i10.exportBackground = "transparent"), Object.values(n10.pageStates).forEach((e11) => {
      e11.selectedIds = e11.selectedIds.filter((t11) => void 0 !== n10.pages[e11.id].shapes[t11]), e11.bindingId = void 0, e11.editingId = void 0, e11.hoveredId = void 0, e11.pointedId = void 0;
    }), n10.version = t10), e10;
  }
  af(dt, { fileToBase64: () => dc, fileToText: () => dh, getImageSizeFromSrc: () => du, getVideoSizeFromSrc: () => dp, loadFileHandle: () => ds, migrate: () => dn, openAssetsFromFileSystem: () => dd, openFromFileSystem: () => dl, saveFileHandle: () => dr, saveToFileSystem: () => da });
  var di = { mode: "readwrite" };
  function ds() {
    return ab(this, null, function* () {
      if (!("u" < typeof Window) && "_location" in Window) return (yield rF(`Tldraw_file_handle_${window.location.origin}`)) || null;
    });
  }
  function dr(e10) {
    return ab(this, null, function* () {
      return rN(`Tldraw_file_handle_${window.location.origin}`, e10);
    });
  }
  function da(e10, t10, n10) {
    return ab(this, null, function* () {
      let i10 = { name: e10.name || "New Document", fileHandle: null != t10 ? t10 : null, document: e10, assets: {} }, s10 = new Blob([JSON.stringify(i10, null, 2)], { type: "application/vnd.Tldraw+json" });
      if (t10 && !(yield ab(void 0, null, function* () {
        return (yield t10.queryPermission(di)) === "granted" || (yield t10.requestPermission(di)) === "granted";
      }))) return null;
      let r10 = !rG && (null == n10 ? void 0 : n10.length) ? n10 : `${i10.name}`, a10 = yield rJ(s10, { fileName: `${r10}${a2}`, description: "Tldraw File", extensions: [`${a2}`] }, t10);
      return yield dr(a10), a10;
    });
  }
  function dl() {
    return ab(this, null, function* () {
      var e10;
      let t10 = yield rW({ description: "Tldraw File", extensions: [`${a2}`], multiple: false });
      if (!t10) return null;
      let n10 = JSON.parse(yield new Promise((e11) => {
        let n11 = new FileReader();
        n11.onloadend = () => {
          n11.readyState === FileReader.DONE && e11(n11.result);
        }, n11.readAsText(t10, "utf8");
      })), i10 = null != (e10 = t10.handle) ? e10 : null;
      return yield dr(i10), { fileHandle: i10, document: n10.document };
    });
  }
  function dd() {
    return ab(this, null, function* () {
      return rW({ description: "Image or Video", extensions: [...a4, ...a9], multiple: true });
    });
  }
  function dc(e10) {
    return new Promise((t10, n10) => {
      if (e10) {
        let i10 = new FileReader();
        i10.readAsDataURL(e10), i10.onload = () => t10(i10.result), i10.onerror = (e11) => n10(e11), i10.onabort = (e11) => n10(e11);
      }
    });
  }
  function dh(e10) {
    return new Promise((t10, n10) => {
      if (e10) {
        let i10 = new FileReader();
        i10.readAsText(e10), i10.onload = () => t10(i10.result), i10.onerror = (e11) => n10(e11), i10.onabort = (e11) => n10(e11);
      }
    });
  }
  function du(e10) {
    return new Promise((t10, n10) => {
      let i10 = new Image();
      i10.onload = () => t10([i10.width, i10.height]), i10.onerror = () => n10(Error("Could not get image size")), i10.src = e10;
    });
  }
  function dp(e10) {
    return new Promise((t10, n10) => {
      let i10 = document.createElement("video");
      i10.onloadedmetadata = () => t10([i10.videoWidth, i10.videoHeight]), i10.onerror = () => n10(Error("Could not get video size")), i10.src = e10;
    });
  }
  ((e10, t10, n10) => {
    if (t10 && "object" == typeof t10 || "function" == typeof t10) for (let i10 of ad(t10)) ah.call(e10, i10) || "default" === i10 || ar(e10, i10, { get: () => t10[i10], enumerable: !(n10 = ao(t10, i10)) || n10.enumerable });
  })(dt, as);
  var dg = class {
    constructor(e10) {
      this.app = e10;
    }
  }, dm = { arrow: class extends dg {
    constructor(e10, t10, n10, i10 = false) {
      var s10, r10, a10;
      super(e10), av(this, "type", "arrow"), av(this, "performanceMode"), av(this, "status", "translatingHandle"), av(this, "newStartBindingId", te.uniqueId()), av(this, "draggedBindingId", te.uniqueId()), av(this, "didBind", false), av(this, "initialShape"), av(this, "handleId"), av(this, "bindableShapeIds"), av(this, "initialBinding"), av(this, "startBindingShapeId"), av(this, "isCreate"), av(this, "start", () => {
      }), av(this, "update", () => {
        var e11, t11, n11;
        let { initialShape: i11 } = this, { currentPoint: s11, shiftKey: r11, altKey: a11, metaKey: o11, currentGrid: l11, settings: { showGrid: d3 } } = this.app, c3 = this.app.getShape(i11.id);
        if (c3.isLocked) return;
        let { handles: h2 } = i11, u2 = this.handleId;
        if (!h2[u2].canBind) return;
        let p2 = rt.sub(s11, rt.add(h2[u2].point, i11.point));
        if (r11) {
          let e12 = a11 ? rt.med(h2.start.point, h2.end.point) : h2["start" === u2 ? "end" : "start"].point, t12 = h2[u2].point, n12 = rt.add(t12, p2), i12 = rt.angle(e12, n12), s12 = rt.rotWith(n12, e12, te.snapAngleToSegments(i12, 24) - i12);
          p2 = rt.add(p2, rt.sub(s12, n12));
        }
        let g2 = rt.add(h2[u2].point, p2), m2 = { [u2]: am(ag({}, h2[u2]), { point: d3 ? rt.snap(g2, l11) : rt.toFixed(g2), bindingId: void 0 }) }, f2 = lQ.arrow, v2 = null == (e11 = f2.onHandleChange) ? void 0 : e11.call(f2, i11, m2);
        if (!v2) return;
        let b2 = { shape: te.deepMerge(c3, v2), bindings: {} }, y2, S2 = b2.shape.handles[this.handleId], I2 = b2.shape.handles["start" === this.handleId ? "end" : "start"];
        if (this.startBindingShapeId) {
          let e12, t12 = this.app.page.shapes[this.startBindingShapeId], n12 = oU.getShapeUtil(t12), r12 = n12.getCenter(t12), a12 = b2.shape.handles.start, l12 = b2.shape.handles.end, d4 = rt.add(a12.point, b2.shape.point);
          rt.isEqual(d4, r12) && d4[1]++;
          let h3 = n12.hitTestPoint(t12, s11), u3 = rt.uni(rt.sub(d4, r12)), p3 = void 0 !== this.app.getBinding(this.newStartBindingId);
          o11 || n12.hitTestPoint(t12, rt.add(b2.shape.point, l12.point)) || (e12 = this.findBindingPoint(c3, t12, "start", this.newStartBindingId, r12, r12, u3, h3)), e12 && !p3 ? (this.didBind = true, b2.bindings[this.newStartBindingId] = e12, b2.shape = te.deepMerge(b2.shape, { handles: { start: { bindingId: e12.id } } })) : !e12 && p3 && (this.didBind = false, b2.bindings[this.newStartBindingId] = void 0, b2.shape = te.deepMerge(i11, { handles: { start: { bindingId: void 0 } } }));
        }
        if (!o11) {
          let e12 = rt.add(I2.point, b2.shape.point), t12 = rt.add(S2.point, b2.shape.point), n12 = rt.uni(rt.sub(t12, e12)), i12 = rt.add(b2.shape.point, b2.shape.handles.start.point), s12 = rt.add(b2.shape.point, b2.shape.handles.end.point);
          for (let r12 of this.bindableShapeIds.map((e13) => this.app.page.shapes[e13]).sort((e13, t13) => t13.childIndex - e13.childIndex).filter((e13) => {
            if (e13.isLocked) return false;
            let t13 = oU.getShapeUtil(e13);
            return ![i12, s12].every((n13) => t13.hitTestPoint(e13, n13));
          })) if (y2 = this.findBindingPoint(c3, r12, this.handleId, this.draggedBindingId, t12, e12, n12, a11)) break;
        }
        if (y2) this.didBind = true, b2.bindings[this.draggedBindingId] = y2, b2.shape = te.deepMerge(b2.shape, { handles: { [this.handleId]: { bindingId: this.draggedBindingId } } });
        else {
          this.didBind = this.didBind || false;
          let e12 = c3.handles[this.handleId].bindingId;
          void 0 !== e12 && (b2.bindings[e12] = void 0, b2.shape = te.deepMerge(b2.shape, { handles: { [this.handleId]: { bindingId: void 0 } } }));
        }
        let w2 = null == (n11 = (t11 = oU.getShapeUtil(b2.shape)).onHandleChange) ? void 0 : n11.call(t11, b2.shape, b2.shape.handles);
        return { document: { pages: { [this.app.currentPageId]: { shapes: { [c3.id]: ag(ag({}, b2.shape), null != w2 ? w2 : {}) }, bindings: b2.bindings } }, pageStates: { [this.app.currentPageId]: { bindingId: b2.shape.handles[u2].bindingId } } } };
      }), av(this, "cancel", () => {
        let { initialShape: e11, initialBinding: t11, newStartBindingId: n11, draggedBindingId: i11 } = this, s11 = oU.onSessionComplete(this.app.page.shapes[e11.id]), r11 = this.isCreate || 4 > rt.dist(s11.handles.start.point, s11.handles.end.point), a11 = {};
        return a11[i11] = void 0, t11 && (a11[t11.id] = r11 ? void 0 : t11), n11 && (a11[n11] = void 0), { document: { pages: { [this.app.currentPageId]: { shapes: { [e11.id]: r11 ? void 0 : e11 }, bindings: a11 } }, pageStates: { [this.app.currentPageId]: { selectedIds: r11 ? [] : [e11.id], bindingId: void 0, hoveredId: void 0, editingId: void 0 } } } };
      }), av(this, "complete", () => {
        let { initialShape: e11, initialBinding: t11, newStartBindingId: n11, startBindingShapeId: i11, handleId: s11 } = this, r11 = oU.onSessionComplete(this.app.page.shapes[e11.id]), a11 = r11.handles[s11].bindingId, o11 = rt.dist(r11.handles.start.point, r11.handles.end.point);
        if (!(a11 || t11) && o11 < 4) return this.cancel();
        let l11 = {}, d3 = {};
        return t11 && (l11[t11.id] = this.isCreate ? void 0 : t11, d3[t11.id] = void 0), a11 && (l11[a11] = void 0, d3[a11] = this.app.page.bindings[a11]), i11 && (l11[n11] = void 0, d3[n11] = this.app.page.bindings[n11]), { id: "arrow", before: { document: { pages: { [this.app.currentPageId]: { shapes: { [e11.id]: this.isCreate ? void 0 : e11 }, bindings: l11 } }, pageStates: { [this.app.currentPageId]: { selectedIds: this.isCreate ? [] : [e11.id], bindingId: void 0, hoveredId: void 0, editingId: void 0 } } } }, after: { document: { pages: { [this.app.currentPageId]: { shapes: { [e11.id]: r11 }, bindings: d3 } }, pageStates: { [this.app.currentPageId]: { selectedIds: [e11.id], bindingId: void 0, hoveredId: void 0, editingId: void 0 } } } } };
      }), av(this, "findBindingPoint", (e11, t11, n11, i11, s11, r11, a11, o11) => {
        let l11 = oU.getShapeUtil(t11.type).getBindingPoint(t11, e11, s11, r11, a11, o11);
        if (l11) return { id: i11, type: "arrow", fromId: e11.id, toId: t11.id, handleId: n11, point: rt.toFixed(l11.point), distance: l11.distance };
      }), this.isCreate = i10;
      let { currentPageId: o10 } = e10.state.appState, l10 = e10.state.document.pages[o10];
      this.handleId = n10, this.initialShape = oz(l10.shapes[t10]), this.bindableShapeIds = oU.getBindableShapeIds(e10.state).filter((e11) => e11 !== this.initialShape.id && e11 !== this.initialShape.parentId);
      let d2 = null == (s10 = this.initialShape.handles["start" === n10 ? "end" : "start"]) ? void 0 : s10.bindingId;
      if (d2) {
        let e11 = null == (r10 = l10.bindings[d2]) ? void 0 : r10.toId;
        e11 && (this.bindableShapeIds = this.bindableShapeIds.filter((t11) => t11 !== e11));
      }
      let { originPoint: c2 } = this.app;
      if (this.isCreate) this.startBindingShapeId = null == (a10 = this.bindableShapeIds.map((e11) => l10.shapes[e11]).filter((e11) => !e11.isLocked && te.pointInBounds(c2, oU.getShapeUtil(e11).getBounds(e11))).sort((e11, t11) => t11.childIndex - e11.childIndex)[0]) ? void 0 : a10.id, this.startBindingShapeId && this.bindableShapeIds.splice(this.bindableShapeIds.indexOf(this.startBindingShapeId), 1);
      else {
        let e11 = this.initialShape.handles[this.handleId].bindingId;
        e11 ? this.initialBinding = l10.bindings[e11] : this.initialShape.handles[this.handleId].bindingId = void 0;
      }
    }
  }, brush: class extends dg {
    constructor(e10) {
      super(e10), av(this, "type", "brush"), av(this, "performanceMode"), av(this, "status", "brushing"), av(this, "initialSelectedIds"), av(this, "shapesToTest"), av(this, "start", () => {
      }), av(this, "update", () => {
        let { initialSelectedIds: e11, shapesToTest: t11, app: { metaKey: n10, settings: i10, originPoint: s10, currentPoint: r10 } } = this, a10 = te.getBoundsFromPoints([s10, r10]), o10 = i10.isCadSelectMode ? !n10 && s10[0] < r10[0] : n10, l10 = /* @__PURE__ */ new Set(), d2 = new Set(e11);
        t11.forEach(({ id: e12, selectId: t12 }) => {
          let n11 = this.app.getShape(e12);
          if (!l10.has(t12)) {
            let e13 = this.app.getShapeUtil(n11);
            (o10 ? te.boundsContain(a10, e13.getBounds(n11)) : e13.hitTestBounds(n11, a10)) ? (l10.add(t12), d2.has(t12) || d2.add(t12)) : d2.has(t12) && d2.delete(t12);
          }
        });
        let c2 = this.app.selectedIds, h2 = d2.size !== c2.length || c2.some((e12) => !d2.has(e12)), u2 = h2 ? Array.from(d2.values()) : c2;
        return h2 ? { appState: { selectByContain: o10 }, document: { pageStates: { [this.app.currentPageId]: { brush: a10, selectedIds: u2 } } } } : { appState: { selectByContain: o10 }, document: { pageStates: { [this.app.currentPageId]: { brush: a10 } } } };
      }), av(this, "cancel", () => ({ appState: { selectByContain: false }, document: { pageStates: { [this.app.currentPageId]: { brush: null, selectedIds: Array.from(this.initialSelectedIds.values()) } } } })), av(this, "complete", () => ({ appState: { selectByContain: false }, document: { pageStates: { [this.app.currentPageId]: { brush: null, selectedIds: [...this.app.selectedIds] } } } }));
      let { currentPageId: t10 } = e10;
      this.initialSelectedIds = new Set(this.app.selectedIds), this.shapesToTest = this.app.shapes.filter((e11) => !(e11.isLocked || e11.isHidden || e11.parentId !== t10 || this.initialSelectedIds.has(e11.id) || this.initialSelectedIds.has(e11.parentId))).map((e11) => ({ id: e11.id, bounds: this.app.getShapeUtil(e11).getBounds(e11), selectId: e11.id })), this.update();
    }
  }, draw: class extends dg {
    constructor(e10, t10) {
      var n10;
      super(e10), av(this, "type", "draw"), av(this, "performanceMode"), av(this, "status", "creating"), av(this, "topLeft"), av(this, "points"), av(this, "initialShape"), av(this, "lastAdjustedPoint"), av(this, "shiftedPoints", []), av(this, "shapeId"), av(this, "isLocked"), av(this, "isExtending"), av(this, "lockedDirection"), av(this, "start", () => {
        var e11;
        let t11 = this.app.originPoint, n11 = [0, 0, null != (e11 = t11[2]) ? e11 : 0.5];
        this.points.push(n11);
        let i11 = [Math.min(this.topLeft[0], t11[0]), Math.min(this.topLeft[1], t11[1])], s11 = rt.sub(i11, t11);
        return this.topLeft = i11, this.shiftedPoints = this.points.map((e12) => rt.toFixed(rt.sub(e12, s11)).concat(e12[2])), { document: { pages: { [this.app.currentPageId]: { shapes: { [this.shapeId]: { point: this.topLeft, points: this.shiftedPoints } } } }, pageStates: { [this.app.currentPageId]: { selectedIds: [this.shapeId] } } } };
      }), av(this, "update", () => {
        let { shapeId: e11 } = this, { currentPoint: t11, originPoint: n11, shiftKey: i11, zoom: s11 } = this.app;
        if (!this.lockedDirection && this.points.length > 1) {
          let e12 = rt.sub(t11, n11);
          rt.len(e12) > 3 / s11 && (this.lockedDirection = Math.abs(e12[0]) > Math.abs(e12[1]) ? "horizontal" : "vertical");
        }
        if (i11) {
          if (!this.isLocked && this.points.length > 2) {
            if (!this.lockedDirection) {
              let e13 = rt.sub(t11, n11);
              rt.len(e13) > 3 / s11 && (this.lockedDirection = Math.abs(e13[0]) > Math.abs(e13[1]) ? "horizontal" : "vertical");
            }
            this.isLocked = true;
            let e12 = [...this.lastAdjustedPoint];
            "vertical" === this.lockedDirection ? e12[0] = 0 : e12[1] = 0, this.points.push(e12.concat(t11[2]));
          }
        } else this.isLocked && (this.isLocked = false);
        this.isLocked && ("vertical" === this.lockedDirection ? t11[0] = n11[0] : t11[1] = n11[1]);
        let r11 = this.addPoint(t11);
        if (r11) return { document: { pages: { [this.app.currentPageId]: { shapes: { [e11]: r11 } } }, pageStates: { [this.app.currentPageId]: { selectedIds: [e11] } } } };
      }), av(this, "cancel", () => {
        let { shapeId: e11 } = this, t11 = this.app.currentPageId;
        return { document: { pages: { [t11]: { shapes: { [e11]: this.isExtending ? this.initialShape : void 0 } } }, pageStates: { [t11]: { selectedIds: [] } } } };
      }), av(this, "complete", () => {
        let { shapeId: e11 } = this, t11 = this.app.currentPageId, n11 = this.app.getShape(e11);
        return { id: "create_draw", before: { document: { pages: { [t11]: { shapes: { [e11]: this.isExtending ? this.initialShape : void 0 } } }, pageStates: { [t11]: { selectedIds: [] } } } }, after: { document: { pages: { [t11]: { shapes: { [e11]: am(ag({}, n11), { point: rt.toFixed(n11.point), points: n11.points.map((e12) => rt.toFixed(e12)), isComplete: true }) } } }, pageStates: { [this.app.currentPageId]: { selectedIds: [] } } } } };
      }), av(this, "addPoint", (e11) => {
        let { originPoint: t11 } = this.app, n11 = rt.toFixed(rt.sub(e11, t11)).concat(e11[2]);
        if (rt.isEqual(this.lastAdjustedPoint, n11)) return;
        this.points.push(n11), this.lastAdjustedPoint = n11;
        let i11 = [...this.topLeft], s11 = [Math.min(this.topLeft[0], e11[0]), Math.min(this.topLeft[1], e11[1])], r11 = rt.sub(s11, t11), a11;
        return i11[0] !== s11[0] || i11[1] !== s11[1] ? (this.topLeft = s11, a11 = this.points.map((e12) => rt.toFixed(rt.sub(e12, r11)).concat(e12[2]))) : a11 = [...this.shiftedPoints, rt.sub(n11, r11).concat(n11[2])], this.shiftedPoints = a11, { point: this.topLeft, points: a11 };
      });
      let { originPoint: i10 } = this.app;
      this.shapeId = t10, this.initialShape = this.app.getShape(t10), this.topLeft = [...this.initialShape.point];
      let s10 = [0, 0, null != (n10 = i10[2]) ? n10 : 0.5], r10 = rt.sub(i10, this.topLeft), a10 = this.initialShape.points.map((e11) => rt.sub(e11, r10).concat(e11[2]));
      this.isExtending = a10.length > 0;
      let o10 = [];
      if (this.isExtending) {
        let e11 = a10[a10.length - 1];
        if (e11) {
          o10.push(e11, e11);
          let t11 = Math.floor(rt.dist(e11, s10) / 16);
          if (t11 > 1) for (let n11 = 0; n11 < t11; n11++) {
            let i11 = n11 / (t11 - 1);
            o10.push(rt.lrp(e11, s10, i11).concat(e11[2]));
          }
          else o10.push(s10, s10);
        }
      } else o10.push(s10);
      this.points = [...a10, ...o10], this.shiftedPoints = this.points.map((e11) => rt.add(e11, r10).concat(e11[2])), this.lastAdjustedPoint = this.points[this.points.length - 1];
    }
  }, erase: class extends dg {
    constructor(e10) {
      super(e10), av(this, "type", "draw"), av(this, "performanceMode"), av(this, "status", "creating"), av(this, "isLocked"), av(this, "lockedDirection"), av(this, "erasedShapes", /* @__PURE__ */ new Set()), av(this, "erasedBindings", /* @__PURE__ */ new Set()), av(this, "initialSelectedShapes"), av(this, "erasableShapes"), av(this, "prevPoint"), av(this, "prevEraseShapesSize", 0), av(this, "interval"), av(this, "timestamp1", 0), av(this, "timestamp2", 0), av(this, "prevErasePoint", []), av(this, "loop", () => {
        let e11 = Date.now(), t10 = e11 - this.timestamp1, n10 = e11 - this.timestamp2, { eraseLine: i10 } = this.app.appState, s10 = [...i10], r10 = false;
        t10 > 16 && this.prevErasePoint !== this.prevPoint && (r10 = true, s10 = [...i10, this.prevPoint], this.prevErasePoint = this.prevPoint), n10 > 32 && s10.length > 1 && (r10 = true, s10.splice(0, Math.ceil(0.1 * s10.length)), this.timestamp2 = e11), r10 && this.app.patchState({ appState: { eraseLine: s10 } }, "eraseline"), this.interval = requestAnimationFrame(this.loop);
      }), av(this, "start", () => {
      }), av(this, "update", () => {
        let { page: e11, shiftKey: t10, originPoint: n10, currentPoint: i10, zoom: s10 } = this.app;
        if (t10) {
          let e12 = rt.sub(i10, n10);
          if (!this.isLocked && rt.len(e12) > 3 / s10) {
            if (!this.lockedDirection) {
              let e13 = rt.sub(i10, n10);
              this.lockedDirection = Math.abs(e13[0]) > Math.abs(e13[1]) ? "horizontal" : "vertical";
            }
            this.isLocked = true;
          }
        } else this.isLocked && (this.isLocked = false);
        this.isLocked && ("vertical" === this.lockedDirection ? i10[0] = n10[0] : i10[1] = n10[1]);
        let r10 = rt.toFixed(rt.add(n10, rt.sub(i10, n10))), a10 = /* @__PURE__ */ new Set([]);
        this.erasableShapes.forEach((e12) => {
          if (!this.erasedShapes.has(e12) && this.app.getShapeUtil(e12).hitTestLineSegment(e12, this.prevPoint, r10) && (this.erasedShapes.add(e12), a10.add(e12.id), void 0 !== e12.children)) for (let t11 of e12.children) this.erasedShapes.add(this.app.getShape(t11)), a10.add(t11);
        }), Object.values(e11.bindings).forEach((e12) => {
          for (let t11 of [e12.toId, e12.fromId]) a10.has(t11) && this.erasedBindings.add(e12);
        }), this.erasedShapes.forEach((e12) => {
          this.app.getShape(e12.id) || (this.erasedShapes.delete(e12), this.erasableShapes.delete(e12), a10.delete(e12.id));
        });
        let o10 = Array.from(this.erasedShapes.values());
        if (this.prevPoint = r10, o10.length !== this.prevEraseShapesSize) return this.prevEraseShapesSize = o10.length, { document: { pages: { [e11.id]: { shapes: Object.fromEntries(o10.map((e12) => [e12.id, { isGhost: true }])) } } } };
      }), av(this, "cancel", () => {
        let { page: e11 } = this.app;
        cancelAnimationFrame(this.interval), this.erasedShapes.forEach((e12) => {
          this.app.getShape(e12.id) || (this.erasedShapes.delete(e12), this.erasableShapes.delete(e12));
        });
        let t10 = Array.from(this.erasedShapes.values());
        return { document: { pages: { [e11.id]: { shapes: Object.fromEntries(t10.map((e12) => [e12.id, { isGhost: false }])) } }, pageStates: { [e11.id]: { selectedIds: this.initialSelectedShapes.map((e12) => e12.id) } } }, appState: { eraseLine: [] } };
      }), av(this, "complete", () => {
        let { page: e11 } = this.app;
        cancelAnimationFrame(this.interval), this.erasedShapes.forEach((e12) => {
          this.app.getShape(e12.id) || (this.erasedShapes.delete(e12), this.erasableShapes.delete(e12));
        }), this.erasedBindings.forEach((e12) => {
          this.app.getBinding(e12.id) || this.erasedBindings.delete(e12);
        });
        let t10 = Array.from(this.erasedShapes.values()), n10 = Array.from(this.erasedBindings.values()), i10 = t10.map((e12) => e12.id), s10 = n10.map((e12) => e12.id), r10 = { shapes: Object.fromEntries(t10.map((e12) => [e12.id, e12])), bindings: Object.fromEntries(n10.map((e12) => [e12.id, e12])) }, a10 = { shapes: Object.fromEntries(t10.map((e12) => [e12.id, void 0])), bindings: Object.fromEntries(n10.map((e12) => [e12.id, void 0])) };
        return this.app.shapes.forEach((e12) => {
          e12.handles && !a10.shapes[e12.id] && Object.values(e12.handles).forEach((t11) => {
            var n11, o10;
            t11.bindingId && s10.includes(t11.bindingId) && (r10.shapes[e12.id] = am(ag({}, r10.shapes[e12.id]), { handles: am(ag({}, null == (n11 = r10.shapes[e12.id]) ? void 0 : n11.handles), { [t11.id]: t11 }) }), i10.includes(e12.id) || (a10.shapes[e12.id] = am(ag({}, a10.shapes[e12.id]), { handles: am(ag({}, null == (o10 = a10.shapes[e12.id]) ? void 0 : o10.handles), { [t11.id]: am(ag({}, t11), { bindingId: void 0 }) }) })));
          });
        }), { id: "erase", before: { document: { pages: { [e11.id]: r10 }, pageStates: { [e11.id]: { selectedIds: this.initialSelectedShapes.filter((e12) => !!this.app.getShape(e12.id)).map((e12) => e12.id) } } }, appState: { eraseLine: [] } }, after: { document: { pages: { [e11.id]: a10 }, pageStates: { [e11.id]: { selectedIds: this.initialSelectedShapes.filter((e12) => !!this.app.getShape(e12.id)).filter((e12) => !i10.includes(e12.id)).map((e12) => e12.id) } } }, appState: { eraseLine: [] } } };
      }), this.prevPoint = [...e10.originPoint], this.initialSelectedShapes = this.app.selectedIds.map((e11) => this.app.getShape(e11)), this.erasableShapes = new Set(this.app.shapes.filter((e11) => !e11.isLocked)), this.interval = this.loop();
    }
  }, handle: class extends dg {
    constructor(e10, t10, n10, i10 = "move_handle") {
      super(e10), av(this, "type", "handle"), av(this, "performanceMode"), av(this, "status", "translatingHandle"), av(this, "commandId"), av(this, "topLeft"), av(this, "shiftKey", false), av(this, "initialShape"), av(this, "handleId"), av(this, "start", () => {
      }), av(this, "update", () => {
        var e11, t11;
        let { initialShape: n11, app: { currentPageId: i11, currentPoint: s11 } } = this, r10 = this.app.getShape(n11.id);
        if (r10.isLocked) return;
        let a10 = r10.handles, o10 = this.handleId, l10 = rt.sub(s11, a10[o10].point), d2 = { [o10]: am(ag({}, a10[o10]), { point: rt.sub(rt.add(a10[o10].point, l10), r10.point) }) }, c2 = null == (t11 = (e11 = oU.getShapeUtil(r10)).onHandleChange) ? void 0 : t11.call(e11, r10, d2);
        if (c2) return { document: { pages: { [i11]: { shapes: { [r10.id]: c2 } } } } };
      }), av(this, "cancel", () => {
        let { initialShape: e11, app: { currentPageId: t11 } } = this;
        return { document: { pages: { [t11]: { shapes: { [e11.id]: e11 } } } } };
      }), av(this, "complete", () => {
        let { initialShape: e11, app: { currentPageId: t11 } } = this;
        return { id: this.commandId, before: { document: { pages: { [t11]: { shapes: { [e11.id]: e11 } } } } }, after: { document: { pages: { [t11]: { shapes: { [e11.id]: oU.onSessionComplete(this.app.getShape(this.initialShape.id)) } } } } } };
      });
      let { originPoint: s10 } = e10;
      this.topLeft = [...s10], this.handleId = n10, this.initialShape = this.app.getShape(t10), this.commandId = i10;
    }
  }, rotate: class extends dg {
    constructor(e10) {
      super(e10), av(this, "type", "rotate"), av(this, "status", "transforming"), av(this, "performanceMode"), av(this, "delta", [0, 0]), av(this, "commonBoundsCenter"), av(this, "initialAngle"), av(this, "initialShapes"), av(this, "changes", {}), av(this, "start", () => {
      }), av(this, "update", () => {
        let { commonBoundsCenter: e11, initialShapes: t11, app: { currentPageId: n11, currentPoint: i11, shiftKey: s11 } } = this, r10 = {}, a10 = rt.angle(e11, i11) - this.initialAngle;
        return s11 && (a10 = te.snapAngleToSegments(a10, 24)), t11.forEach(({ center: t12, shape: n12 }) => {
          let { rotation: i12 = 0 } = n12, o10 = 0;
          s11 && (o10 = te.snapAngleToSegments(i12, 24) - i12);
          let l10 = oU.getRotatedShapeMutation(n12, t12, e11, s11 ? a10 + o10 : a10);
          l10 && (r10[n12.id] = l10);
        }), this.changes = r10, { document: { pages: { [n11]: { shapes: r10 } } } };
      }), av(this, "cancel", () => {
        let { initialShapes: e11, app: { currentPageId: t11 } } = this, n11 = {};
        return e11.forEach(({ shape: e12 }) => n11[e12.id] = e12), { document: { pages: { [t11]: { shapes: n11 } } } };
      }), av(this, "complete", () => {
        let { initialShapes: e11, app: { currentPageId: t11 } } = this, n11 = {}, i11 = this.changes;
        return e11.forEach(({ shape: { id: e12, point: t12, rotation: i12, handles: s11 } }) => {
          n11[e12] = { point: t12, rotation: i12, handles: s11 };
        }), { id: "rotate", before: { document: { pages: { [t11]: { shapes: n11 } } } }, after: { document: { pages: { [t11]: { shapes: i11 } } } } };
      });
      let { app: { currentPageId: t10, pageState: n10, originPoint: i10 } } = this, s10 = oU.getSelectedBranchSnapshot(e10.state, t10).filter((e11) => !e11.isLocked);
      if (0 === s10.length) throw Error("No selected shapes!");
      if (e10.rotationInfo.selectedIds === n10.selectedIds) {
        if (void 0 === e10.rotationInfo.center) throw Error("We should have a center for rotation!");
        this.commonBoundsCenter = e10.rotationInfo.center;
      } else this.commonBoundsCenter = te.getBoundsCenter(te.getCommonBounds(s10.map(oU.getBounds))), e10.rotationInfo.selectedIds = n10.selectedIds, e10.rotationInfo.center = this.commonBoundsCenter;
      this.initialShapes = s10.filter((e11) => void 0 === e11.children).map((e11) => ({ shape: e11, center: this.app.getShapeUtil(e11).getCenter(e11) })), this.initialAngle = rt.angle(this.commonBoundsCenter, i10);
    }
  }, transform: class extends dg {
    constructor(e10, t10 = e6.BottomRight, n10 = false) {
      super(e10), this.transformType = t10, this.isCreate = n10, av(this, "type", "transform"), av(this, "performanceMode"), av(this, "status", "transforming"), av(this, "scaleX", 1), av(this, "scaleY", 1), av(this, "initialShapes"), av(this, "initialShapeIds"), av(this, "initialSelectedIds"), av(this, "shapeBounds"), av(this, "hasUnlockedShapes"), av(this, "isAllAspectRatioLocked"), av(this, "initialCommonBounds"), av(this, "snapInfo", { state: "empty" }), av(this, "prevPoint", [0, 0]), av(this, "speed", 1), av(this, "start", () => {
        this.snapInfo = { state: "ready", bounds: this.app.shapes.filter((e11) => !this.initialShapeIds.includes(e11.id)).map((e11) => te.getBoundsWithCenter(oU.getRotatedBounds(e11))) };
      }), av(this, "update", () => {
        let { transformType: e11, shapeBounds: t11, initialCommonBounds: n11, isAllAspectRatioLocked: i11, app: { currentPageId: s11, pageState: { camera: r11 }, viewport: a10, currentPoint: o10, previousPoint: l10, originPoint: d2, shiftKey: c2, altKey: h2, metaKey: u2, currentGrid: p2, settings: { isSnapping: g2, showGrid: m2 } } } = this, f2 = {}, v2 = h2 ? rt.mul(rt.sub(o10, d2), 2) : rt.sub(o10, d2), b2 = te.getTransformedBoundingBox(n11, e11, v2, 0, c2 || i11);
        h2 && (b2 = ag(ag({}, b2), te.centerBounds(b2, te.getBoundsCenter(n11)))), m2 && (b2 = ag(ag({}, b2), te.snapBoundsToGrid(b2, p2)));
        let y2 = rt.dist(o10, l10) - this.speed;
        this.speed = this.speed + y2 * (y2 > 1 ? 0.5 : 0.15);
        let S2 = [];
        if ((g2 && !u2 || !g2 && u2) && this.speed * r11.zoom < 10 && "ready" === this.snapInfo.state) {
          let t12 = te.getSnapPoints(te.getBoundsWithCenter(b2), this.snapInfo.bounds.filter((e12) => te.boundsContain(a10, e12) || te.boundsCollide(a10, e12)), 5 / r11.zoom);
          t12 && (S2 = t12.snapLines, b2 = te.getTransformedBoundingBox(n11, e11, rt.sub(v2, t12.offset), 0, c2 || i11));
        }
        return this.scaleX = b2.scaleX, this.scaleY = b2.scaleY, t11.forEach(({ initialShape: e12, initialShapeBounds: t12, transformOrigin: i12 }) => {
          let s12 = te.getRelativeTransformedBoundingBox(b2, n11, t12, this.scaleX < 0, this.scaleY < 0);
          m2 && (s12 = te.snapBoundsToGrid(s12, p2));
          let r12 = oU.transform(this.app.getShape(e12.id), s12, { type: this.transformType, initialShape: e12, scaleX: this.scaleX, scaleY: this.scaleY, transformOrigin: i12 });
          f2[e12.id] = r12;
        }), { appState: { snapLines: S2 }, document: { pages: { [s11]: { shapes: f2 } } } };
      }), av(this, "cancel", () => {
        let { shapeBounds: e11, app: { currentPageId: t11 } } = this, n11 = {};
        return this.isCreate ? e11.forEach((e12) => n11[e12.initialShape.id] = void 0) : e11.forEach((e12) => n11[e12.initialShape.id] = e12.initialShape), { appState: { snapLines: [] }, document: { pages: { [t11]: { shapes: n11 } }, pageStates: { [t11]: { selectedIds: this.isCreate ? [] : e11.map((e12) => e12.initialShape.id) } } } };
      }), av(this, "complete", () => {
        let { isCreate: e11, shapeBounds: t11, hasUnlockedShapes: n11, app: { currentPageId: i11 } } = this;
        if (!n11) return;
        if (this.isCreate && 2 > rt.dist(this.app.originPoint, this.app.currentPoint)) return this.cancel();
        let s11 = {}, r11 = {}, a10, o10;
        return e11 ? (a10 = [], o10 = [], t11.forEach(({ initialShape: e12 }) => {
          s11[e12.id] = void 0, r11[e12.id] = this.app.getShape(e12.id);
        })) : (a10 = this.initialSelectedIds, o10 = this.initialSelectedIds, t11.forEach(({ initialShape: e12 }) => {
          s11[e12.id] = e12, r11[e12.id] = this.app.getShape(e12.id);
        })), { id: "transform", before: { appState: { snapLines: [] }, document: { pages: { [i11]: { shapes: s11 } }, pageStates: { [i11]: { selectedIds: a10, hoveredId: void 0, editingId: void 0 } } } }, after: { appState: { snapLines: [] }, document: { pages: { [i11]: { shapes: r11 } }, pageStates: { [i11]: { selectedIds: o10, hoveredId: void 0, editingId: void 0 } } } } };
      }), this.initialSelectedIds = [...this.app.selectedIds], this.app.rotationInfo.selectedIds = [...this.initialSelectedIds], this.initialShapes = oU.getSelectedBranchSnapshot(this.app.state, this.app.currentPageId).filter((e11) => !e11.isLocked), this.initialShapeIds = this.initialShapes.map((e11) => e11.id), this.hasUnlockedShapes = this.initialShapes.length > 0, this.isAllAspectRatioLocked = this.initialShapes.every((e11) => e11.isAspectRatioLocked || oU.getShapeUtil(e11).isAspectRatioLocked);
      let i10 = Object.fromEntries(this.initialShapes.map((e11) => [e11.id, oU.getBounds(e11)])), s10 = Object.values(i10);
      this.initialCommonBounds = te.getCommonBounds(s10);
      let r10 = te.getBoundsFromPoints(s10.map(te.getBoundsCenter));
      this.shapeBounds = this.initialShapes.map((e11) => {
        let t11 = i10[e11.id], n11 = te.getBoundsCenter(t11);
        return { initialShape: e11, initialShapeBounds: t11, transformOrigin: [(n11[0] - r10.minX) / r10.width, (n11[1] - r10.minY) / r10.height] };
      });
    }
  }, transformSingle: class extends dg {
    constructor(e10, t10, n10, i10 = false) {
      super(e10), av(this, "type", "transformSingle"), av(this, "status", "transforming"), av(this, "performanceMode"), av(this, "transformType"), av(this, "scaleX", 1), av(this, "scaleY", 1), av(this, "isCreate"), av(this, "initialShape"), av(this, "initialShapeBounds"), av(this, "initialCommonBounds"), av(this, "snapInfo", { state: "empty" }), av(this, "prevPoint", [0, 0]), av(this, "speed", 1), av(this, "start", () => {
        this.snapInfo = { state: "ready", bounds: this.app.shapes.filter((e11) => e11.id !== this.initialShape.id).map((e11) => te.getBoundsWithCenter(oU.getRotatedBounds(e11))) };
      }), av(this, "update", () => {
        let { transformType: e11, initialShape: t11, initialShapeBounds: n11, app: { settings: { isSnapping: i11, showGrid: s11 }, currentPageId: r10, pageState: { camera: a10 }, viewport: o10, currentPoint: l10, previousPoint: d2, originPoint: c2, currentGrid: h2, shiftKey: u2, altKey: p2, metaKey: g2 } } = this;
        if (t11.isLocked) return;
        let m2 = {}, f2 = p2 ? rt.mul(rt.sub(l10, c2), 2) : rt.sub(l10, c2), v2 = this.app.getShape(t11.id), b2 = oU.getShapeUtil(v2), y2 = te.getTransformedBoundingBox(n11, e11, f2, v2.rotation, u2 || v2.isAspectRatioLocked || b2.isAspectRatioLocked);
        p2 && (y2 = ag(ag({}, y2), te.centerBounds(y2, te.getBoundsCenter(n11)))), s11 && (y2 = ag(ag({}, y2), te.snapBoundsToGrid(y2, h2)));
        let S2 = rt.dist(l10, d2) - this.speed;
        this.speed = this.speed + S2 * (S2 > 1 ? 0.5 : 0.15);
        let I2 = [];
        if ((i11 && !g2 || !i11 && g2) && !t11.rotation && this.speed * a10.zoom < 10 && "ready" === this.snapInfo.state) {
          let t12 = te.getSnapPoints(te.getBoundsWithCenter(y2), this.snapInfo.bounds.filter((e12) => te.boundsContain(o10, e12) || te.boundsCollide(o10, e12)), 5 / a10.zoom);
          t12 && (I2 = t12.snapLines, y2 = te.getTransformedBoundingBox(n11, e11, rt.sub(f2, t12.offset), v2.rotation, u2 || v2.isAspectRatioLocked || b2.isAspectRatioLocked));
        }
        let w2 = oU.getShapeUtil(v2).transformSingle(v2, y2, { initialShape: t11, type: this.transformType, scaleX: y2.scaleX, scaleY: y2.scaleY, transformOrigin: [0.5, 0.5] });
        return w2 && (m2[v2.id] = w2), s11 && w2 && w2.point && (w2.point = rt.snap(w2.point, h2)), { appState: { snapLines: I2 }, document: { pages: { [r10]: { shapes: m2 } } } };
      }), av(this, "cancel", () => {
        let { initialShape: e11, app: { currentPageId: t11 } } = this, n11 = {};
        return this.isCreate ? n11[e11.id] = void 0 : n11[e11.id] = e11, { appState: { snapLines: [] }, document: { pages: { [t11]: { shapes: n11 } }, pageStates: { [t11]: { selectedIds: this.isCreate ? [] : [e11.id] } } } };
      }), av(this, "complete", () => {
        let { initialShape: e11, app: { currentPageId: t11 } } = this;
        if (e11.isLocked) return;
        if (this.isCreate && 2 > rt.dist(this.app.originPoint, this.app.currentPoint)) return this.cancel();
        let n11 = {}, i11 = {};
        return n11[e11.id] = this.isCreate ? void 0 : e11, i11[e11.id] = oU.onSessionComplete(this.app.getShape(e11.id)), { id: "transform_single", before: { appState: { snapLines: [] }, document: { pages: { [t11]: { shapes: n11 } }, pageStates: { [t11]: { selectedIds: this.isCreate ? [] : [e11.id], editingId: void 0, hoveredId: void 0 } } } }, after: { appState: { snapLines: [] }, document: { pages: { [t11]: { shapes: i11 } }, pageStates: { [t11]: { selectedIds: [e11.id], editingId: void 0, hoveredId: void 0 } } } } };
      }), this.isCreate = i10, this.transformType = n10;
      let s10 = this.app.getShape(t10);
      this.initialShape = s10, this.initialShapeBounds = oU.getBounds(s10), this.initialCommonBounds = oU.getRotatedBounds(s10), this.app.rotationInfo.selectedIds = [s10.id];
    }
  }, translate: class extends dg {
    constructor(e10, t10 = false, n10 = false) {
      super(e10), av(this, "performanceMode"), av(this, "type", "translate"), av(this, "status", "translating"), av(this, "delta", [0, 0]), av(this, "prev", [0, 0]), av(this, "prevPoint", [0, 0]), av(this, "speed", 1), av(this, "cloneInfo", { state: "empty" }), av(this, "snapInfo", { state: "empty" }), av(this, "snapLines", []), av(this, "isCloning", false), av(this, "isCreate"), av(this, "link"), av(this, "initialIds"), av(this, "hasUnlockedShapes"), av(this, "initialSelectedIds"), av(this, "initialCommonBounds"), av(this, "initialShapes"), av(this, "initialParentChildren"), av(this, "bindingsToDelete"), av(this, "start", () => {
        let { bindingsToDelete: e11, initialIds: t11, app: { currentPageId: n11, page: i11 } } = this, s11 = [], r11 = [];
        if (Object.values(i11.shapes).forEach((e12) => {
          let n12 = te.getBoundsWithCenter(oU.getRotatedBounds(e12));
          s11.push(n12), t11.has(e12.id) || r11.push(n12);
        }), this.snapInfo = { state: "ready", bounds: s11, others: r11 }, 0 === e11.length) return;
        let a11 = {};
        return e11.forEach((e12) => a11[e12.id] = void 0), { document: { pages: { [n11]: { bindings: a11 } } } };
      }), av(this, "update", () => {
        let { initialParentChildren: e11, initialShapes: t11, initialCommonBounds: n11, bindingsToDelete: i11, app: { pageState: { camera: s11 }, settings: { isSnapping: r11, showGrid: a11 }, currentPageId: o11, viewport: l10, selectedIds: d2, currentPoint: c2, previousPoint: h2, originPoint: u2, altKey: p2, shiftKey: g2, metaKey: m2, currentGrid: f2 } } = this, v2 = {}, b2 = {}, y2 = {}, S2 = rt.sub(c2, u2), I2 = false;
        this.isCreate || (p2 && !this.isCloning ? (this.isCloning = true, I2 = true) : !p2 && this.isCloning && (this.isCloning = false, I2 = true)), g2 && (Math.abs(S2[0]) < Math.abs(S2[1]) ? S2[0] = 0 : S2[1] = 0);
        let w2 = rt.dist(c2, h2) - this.speed;
        if (this.speed = this.speed + w2 * (w2 > 1 ? 0.5 : 0.15), this.snapLines = [], (r11 && !m2 || !r11 && m2) && this.speed * s11.zoom < 10 && "ready" === this.snapInfo.state) {
          let e12 = te.getSnapPoints(te.getBoundsWithCenter(a11 ? te.snapBoundsToGrid(te.translateBounds(n11, S2), f2) : te.translateBounds(n11, S2)), (this.isCloning ? this.snapInfo.bounds : this.snapInfo.others).filter((e13) => te.boundsContain(l10, e13) || te.boundsCollide(l10, e13)), 5 / s11.zoom);
          e12 && (this.snapLines = e12.snapLines, S2 = rt.sub(S2, e12.offset));
        }
        if (this.prev = S2, this.isCloning) if (I2) {
          if ("empty" === this.cloneInfo.state && this.createCloneInfo(), "empty" === this.cloneInfo.state) throw Error;
          let { clones: n12, clonedBindings: s12 } = this.cloneInfo;
          for (let r12 of (this.isCloning = true, i11.forEach((e12) => v2[e12.id] = e12), t11.forEach((e12) => b2[e12.id] = { point: e12.point }), n12.forEach((t12) => {
            var n13;
            if (b2[t12.id] = ag({}, t12), t12.parentId !== o11 && !d2.includes(t12.parentId)) {
              let i12 = (null == (n13 = b2[t12.parentId]) ? void 0 : n13.children) || e11[t12.parentId];
              i12.includes(t12.id) || (b2[t12.parentId] = am(ag({}, b2[t12.parentId]), { children: [...i12, t12.id] }));
            }
          }), s12)) v2[r12.id] = r12;
          y2.selectedIds = n12.map((e12) => e12.id), n12.forEach((e12) => {
            b2[e12.id] = am(ag({}, e12), { point: a11 ? rt.snap(rt.toFixed(rt.add(e12.point, S2)), f2) : rt.toFixed(rt.add(e12.point, S2)) });
          });
        } else {
          if ("empty" === this.cloneInfo.state) throw Error;
          let { clones: e12 } = this.cloneInfo;
          e12.forEach((e13) => {
            b2[e13.id] = { point: a11 ? rt.snap(rt.toFixed(rt.add(e13.point, S2)), f2) : rt.toFixed(rt.add(e13.point, S2)) };
          });
        }
        else if (I2) {
          if ("empty" === this.cloneInfo.state) throw Error;
          let { clones: n12, clonedBindings: s12 } = this.cloneInfo;
          for (let r12 of (this.isCloning = false, i11.forEach((e12) => v2[e12.id] = void 0), n12.forEach((t12) => {
            t12.parentId !== o11 && (b2[t12.parentId] = am(ag({}, b2[t12.parentId]), { children: e11[t12.parentId] }));
          }), n12.forEach((e12) => b2[e12.id] = void 0), t11.forEach((e12) => {
            b2[e12.id] = { point: a11 ? rt.snap(rt.toFixed(rt.add(e12.point, S2)), f2) : rt.toFixed(rt.add(e12.point, S2)) };
          }), s12)) v2[r12.id] = void 0;
          y2.selectedIds = t11.map((e12) => e12.id);
        } else t11.forEach((e12) => {
          b2[e12.id] = { point: a11 ? rt.snap(rt.toFixed(rt.add(e12.point, S2)), f2) : rt.toFixed(rt.add(e12.point, S2)) };
        });
        return { appState: { snapLines: this.snapLines }, document: { pages: { [o11]: { shapes: b2, bindings: v2 } }, pageStates: { [o11]: y2 } } };
      }), av(this, "cancel", () => {
        let { initialShapes: e11, initialSelectedIds: t11, bindingsToDelete: n11, app: { currentPageId: i11 } } = this, s11 = {}, r11 = {}, a11 = { editingId: void 0, hoveredId: void 0 };
        if (n11.forEach((e12) => s11[e12.id] = e12), this.isCreate ? (e11.forEach(({ id: e12 }) => r11[e12] = void 0), a11.selectedIds = []) : (e11.forEach(({ id: e12, point: t12 }) => r11[e12] = am(ag({}, r11[e12]), { point: t12 })), a11.selectedIds = t11), "ready" === this.cloneInfo.state) {
          let { clones: e12, clonedBindings: t12 } = this.cloneInfo;
          e12.forEach((e13) => r11[e13.id] = void 0), t12.forEach((e13) => s11[e13.id] = void 0);
        }
        return { appState: { snapLines: [] }, document: { pages: { [i11]: { shapes: r11, bindings: s11 } }, pageStates: { [i11]: a11 } } };
      }), av(this, "complete", () => {
        let { initialShapes: e11, initialParentChildren: t11, bindingsToDelete: n11, app: { currentPageId: i11 } } = this, s11 = {}, r11 = {}, a11 = {}, o11 = {};
        if (this.isCloning) {
          if ("empty" === this.cloneInfo.state && this.createCloneInfo(), "ready" !== this.cloneInfo.state) throw Error;
          let { clones: e12, clonedBindings: n12 } = this.cloneInfo;
          e12.forEach((e13) => {
            r11[e13.id] = void 0, o11[e13.id] = this.app.getShape(e13.id), e13.parentId !== i11 && (r11[e13.parentId] = am(ag({}, r11[e13.parentId]), { children: t11[e13.parentId] }), o11[e13.parentId] = am(ag({}, o11[e13.parentId]), { children: this.app.getShape(e13.parentId).children }));
          }), n12.forEach((e13) => {
            s11[e13.id] = void 0, a11[e13.id] = this.app.getBinding(e13.id);
          });
        } else e11.forEach((e12) => {
          r11[e12.id] = this.isCreate ? void 0 : am(ag({}, r11[e12.id]), { point: e12.point }), o11[e12.id] = ag(ag({}, o11[e12.id]), this.isCreate ? this.app.getShape(e12.id) : { point: this.app.getShape(e12.id).point });
        });
        return n11.forEach((e12) => {
          for (let t12 of (s11[e12.id] = e12, [e12.toId, e12.fromId])) {
            let n12 = this.app.getShape(t12);
            n12.handles && Object.values(n12.handles).filter((t13) => t13.bindingId === e12.id).forEach((n13) => {
              r11[t12] = am(ag({}, r11[t12]), { handles: {} }), o11[t12] = am(ag({}, o11[t12]), { handles: {} }), r11[t12].handles[n13.id] = { bindingId: e12.id }, o11[t12].handles[n13.id] = { bindingId: void 0 };
            });
          }
        }), { id: "translate", before: { appState: { snapLines: [] }, document: { pages: { [i11]: { shapes: r11, bindings: s11 } }, pageStates: { [i11]: { selectedIds: this.isCreate ? [] : [...this.initialSelectedIds] } } } }, after: { appState: { snapLines: [] }, document: { pages: { [i11]: { shapes: o11, bindings: a11 } }, pageStates: { [i11]: { selectedIds: [...this.app.selectedIds] } } } } };
      }), av(this, "createCloneInfo", () => {
        let { initialShapes: e11, initialParentChildren: t11, app: { selectedIds: n11, currentPageId: i11, page: s11 } } = this, r11 = {}, a11 = {}, o11 = [], l10 = [];
        e11.forEach((e12) => {
          let n12 = te.uniqueId();
          t11[n12] = t11[e12.id], r11[e12.id] = n12;
          let s12 = am(ag({}, te.deepClone(e12)), { id: n12, parentId: e12.parentId, childIndex: oU.getChildIndexAbove(this.app.state, e12.id, i11) });
          if ("video" === s12.type) {
            let t12 = document.getElementById(e12.id + "_video");
            t12 && (s12.currentTime = (t12.currentTime + 16) % t12.duration);
          }
          l10.push(s12);
        }), l10.forEach((e12) => {
          void 0 !== e12.children && (e12.children = e12.children.map((e13) => r11[e13]));
        }), l10.forEach((e12) => {
          n11.includes(e12.parentId) && (e12.parentId = r11[e12.parentId]);
        });
        let d2 = new Set(Object.keys(r11));
        Object.values(s11.bindings).filter((e12) => d2.has(e12.fromId) || d2.has(e12.toId)).forEach((e12) => {
          if (d2.has(e12.fromId) && d2.has(e12.toId)) {
            let t12 = te.uniqueId(), n12 = am(ag({}, te.deepClone(e12)), { id: t12, fromId: r11[e12.fromId] || e12.fromId, toId: r11[e12.toId] || e12.toId });
            a11[e12.id] = t12, o11.push(n12);
          }
        }), l10.forEach((e12) => {
          if (e12.handles && e12.handles) for (let t12 in e12.handles) {
            let n12 = e12.handles[t12];
            n12.bindingId = n12.bindingId ? a11[n12.bindingId] : void 0;
          }
        }), l10.forEach((e12) => {
          if (s11.shapes[e12.id]) throw Error("uh oh, we didn't clone correctly");
        }), this.cloneInfo = { state: "ready", clones: l10, cloneMap: r11, clonedBindings: o11 };
      }), this.isCreate = t10, this.link = n10;
      let { currentPageId: i10, selectedIds: s10, page: r10 } = this.app;
      this.initialSelectedIds = [...s10];
      let a10 = (n10 ? oU.getLinkedShapeIds(this.app.state, i10, n10, false) : s10).map((e11) => this.app.getShape(e11)).filter((e11) => !e11.isLocked), o10 = new Set(a10.map((e11) => e11.id));
      this.hasUnlockedShapes = a10.length > 0, this.initialShapes = Array.from(new Set(a10.filter((e11) => !o10.has(e11.parentId)).flatMap((e11) => e11.children ? [e11, ...e11.children.map((e12) => this.app.getShape(e12))] : [e11])).values()), this.initialIds = new Set(this.initialShapes.map((e11) => e11.id)), this.bindingsToDelete = [], Object.values(r10.bindings).filter((e11) => this.initialIds.has(e11.fromId) || this.initialIds.has(e11.toId)).forEach((e11) => {
        this.initialIds.has(e11.fromId) && (this.initialIds.has(e11.toId) || this.bindingsToDelete.push(e11));
      }), this.initialParentChildren = {}, this.initialShapes.map((e11) => e11.parentId).filter((e11) => e11 !== r10.id).forEach((e11) => {
        this.initialParentChildren[e11] = this.app.getShape(e11).children;
      }), this.initialCommonBounds = te.getCommonBounds(this.initialShapes.map(oU.getRotatedBounds)), this.app.rotationInfo.selectedIds = [...this.app.selectedIds];
    }
  }, grid: class extends dg {
    constructor(e10, t10) {
      var n10;
      super(e10), av(this, "type", "grid"), av(this, "performanceMode"), av(this, "status", "translating"), av(this, "shape"), av(this, "bounds"), av(this, "initialSelectedIds"), av(this, "initialSiblings"), av(this, "grid", {}), av(this, "columns", 1), av(this, "rows", 1), av(this, "isCopying", false), av(this, "start", () => {
      }), av(this, "update", () => {
        let { currentPageId: e11, altKey: t11, shiftKey: n11, currentPoint: i10 } = this.app, s10 = {}, r10 = te.getBoundsCenter(this.bounds), a10 = rt.sub(i10, r10);
        n11 && (Math.abs(a10[0]) < Math.abs(a10[1]) ? a10[0] = 0 : a10[1] = 0);
        let o10 = this.bounds.width + 32, l10 = this.bounds.height + 32, d2 = Math.ceil(a10[0] / o10), c2 = Math.ceil(a10[1] / l10), h2 = Math.min(d2, 0), u2 = Math.min(c2, 0), p2 = Math.max(d2, 1), g2 = Math.max(c2, 1), m2 = /* @__PURE__ */ new Set();
        t11 !== this.isCopying && (Object.values(this.grid).filter((e12) => e12 !== this.shape.id).forEach((e12) => s10[e12] = void 0), this.grid = { "0_0": this.shape.id }, this.isCopying = t11);
        for (let e12 = h2; e12 < p2; e12++) for (let n12 = u2; n12 < g2; n12++) {
          let i11 = `${e12}_${n12}`;
          if (m2.add(i11), this.grid[i11] || 0 === e12 && 0 === n12) continue;
          let r11 = this.getClone(rt.add(this.shape.point, [e12 * o10, n12 * l10]), t11);
          s10[r11.id] = r11, this.grid[i11] = r11.id;
        }
        if (Object.entries(this.grid).forEach(([e12, t12]) => {
          m2.has(e12) || (s10[t12] = void 0, delete this.grid[e12]);
        }), 0 !== Object.values(s10).length) return this.initialSiblings && (s10[this.shape.parentId] = { children: [...this.initialSiblings, ...Object.values(this.grid)] }), { document: { pages: { [e11]: { shapes: s10 } }, pageStates: { [e11]: {} } } };
      }), av(this, "cancel", () => {
        let { currentPageId: e11 } = this.app, t11 = {};
        return Object.values(this.grid).forEach((e12) => {
          t11[e12] = void 0;
        }), t11[this.shape.id] = am(ag({}, t11[this.shape.id]), { point: this.shape.point }), this.initialSiblings && (t11[this.shape.parentId] = { children: [...this.initialSiblings, this.shape.id] }), { document: { pages: { [e11]: { shapes: t11 } }, pageStates: { [e11]: { selectedIds: [this.shape.id] } } } };
      }), av(this, "complete", () => {
        let { currentPageId: e11 } = this.app, t11 = {}, n11 = {}, i10 = [];
        if (Object.values(this.grid).forEach((e12) => {
          t11[e12] = void 0, n11[e12] = this.app.getShape(e12), i10.push(e12);
        }), t11[this.shape.id] = this.shape, this.initialSiblings && (t11[this.shape.parentId] = { children: [...this.initialSiblings, this.shape.id] }, n11[this.shape.parentId] = { children: [...this.initialSiblings, ...Object.values(this.grid)] }), 1 !== i10.length) return { id: "grid", before: { document: { pages: { [e11]: { shapes: t11 } }, pageStates: { [e11]: { selectedIds: [], hoveredId: void 0 } } } }, after: { document: { pages: { [e11]: { shapes: n11 } }, pageStates: { [e11]: { selectedIds: i10, hoveredId: void 0 } } } } };
      }), av(this, "getClone", (e11, t11) => {
        let n11 = am(ag({}, this.shape), { id: te.uniqueId(), point: e11 });
        return t11 || "sticky" === n11.type && (n11.text = ""), n11;
      }), this.shape = this.app.getShape(t10), this.grid["0_0"] = this.shape.id, this.bounds = this.app.getShapeBounds(t10), this.initialSelectedIds = [...this.app.selectedIds], this.shape.parentId !== this.app.currentPageId && (this.initialSiblings = null == (n10 = this.app.getShape(this.shape.parentId).children) ? void 0 : n10.filter((e11) => e11 !== this.shape.id));
    }
  }, edit: class extends dg {
    constructor(e10, t10, n10) {
      super(e10), av(this, "type", "edit"), av(this, "performanceMode"), av(this, "initialShape"), av(this, "initialSelectedIds"), av(this, "currentPageId"), av(this, "isCreating"), av(this, "start", () => {
      }), av(this, "update", () => {
      }), av(this, "cancel", () => ({ document: { pages: { [this.currentPageId]: { shapes: { [this.initialShape.id]: this.isCreating ? void 0 : this.initialShape } } }, pageStates: { [this.currentPageId]: { selectedIds: this.isCreating ? [] : this.initialSelectedIds, editingId: void 0 } } } })), av(this, "complete", () => {
        let e11 = this.app.getShape(this.initialShape.id);
        return { id: "edit", before: { document: { pages: { [this.currentPageId]: { shapes: { [this.initialShape.id]: this.isCreating ? void 0 : this.initialShape } } }, pageStates: { [this.currentPageId]: { selectedIds: this.isCreating ? [] : this.initialSelectedIds, editingId: void 0 } } } }, after: { document: { pages: { [this.currentPageId]: { shapes: { [this.initialShape.id]: e11 } } }, pageStates: { [this.currentPageId]: { selectedIds: [e11.id], editingId: void 0 } } } } };
      }), this.initialShape = e10.getShape(t10, e10.currentPageId), this.currentPageId = e10.currentPageId, this.isCreating = n10, this.initialSelectedIds = [...e10.selectedIds];
    }
  } }, df = class extends ay {
    constructor(e10) {
      super(), this.app = e10, av(this, "type", "select"), av(this, "previous"), av(this, "status", "idle"), av(this, "setStatus", (e11) => {
        this.status = e11, this.app.setStatus(this.status);
      }), av(this, "onEnter", () => {
        this.setStatus("idle");
      }), av(this, "onExit", () => {
        this.setStatus("idle");
      }), av(this, "onCancel", () => {
        "idle" === this.status ? this.app.selectTool("select") : this.setStatus("idle"), this.app.cancelSession();
      }), av(this, "getNextChildIndex", () => {
        let { shapes: e11, appState: { currentPageId: t10 } } = this.app;
        return 0 === e11.length ? 1 : e11.filter((e12) => e12.parentId === t10).sort((e12, t11) => t11.childIndex - e12.childIndex)[0].childIndex + 1;
      }), av(this, "onPinchStart", () => {
        this.app.cancelSession(), this.setStatus("pinching");
      }), av(this, "onPinchEnd", () => {
        te.isMobileSafari() && this.app.undoSelect(), this.setStatus("idle");
      }), av(this, "onPinch", (e11, t10) => {
        var n10;
        "pinching" === this.status && (isNaN(e11.delta[0]) || isNaN(e11.delta[1]) || (this.app.pinchZoom(e11.point, e11.delta, e11.delta[2]), null == (n10 = this.onPointerMove) || n10.call(this, e11, t10)));
      }), av(this, "onKeyDown", (e11) => {
        "Escape" === e11 ? this.onCancel() : ("Meta" === e11 || "Control" === e11 || "Alt" === e11) && this.app.updateSession();
      }), av(this, "onKeyUp", (e11) => {
        if ("Meta" === e11 || "Control" === e11 || "Alt" === e11) return void this.app.updateSession();
      }), av(this, "onPointerMove", () => {
        "creating" === this.status && this.app.updateSession();
      }), av(this, "onPointerUp", () => {
        if ("creating" === this.status) {
          this.app.completeSession();
          let { isToolLocked: e11 } = this.app.appState;
          e11 || this.app.selectTool("select");
        }
        this.setStatus("idle");
      });
    }
  }, dv = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "arrow"), av(this, "onPointerDown", () => {
        if ("idle" !== this.status) return;
        let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId(), o10 = lV.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, style: ag({}, s10) });
        this.app.patchCreate([o10]), this.app.startSession("arrow", o10.id, "end", true), this.setStatus("creating");
      });
    }
  }, db = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "draw"), av(this, "lastShapeId"), av(this, "onEnter", () => {
        this.lastShapeId = void 0;
      }), av(this, "onCancel", () => {
        "idle" === this.status ? this.app.selectTool("select") : this.setStatus("idle"), this.app.cancelSession();
      }), av(this, "onPointerDown", (e10) => {
        if ("idle" !== this.status || this.app.readOnly) return;
        let { currentPoint: t10, appState: { currentPageId: n10, currentStyle: i10 } } = this.app, s10 = this.lastShapeId && this.app.getShape(this.lastShapeId);
        if (e10.shiftKey && s10) this.app.startSession("draw", s10.id), this.setStatus("extending");
        else {
          let e11 = this.getNextChildIndex(), s11 = te.uniqueId(), r10 = lW.create({ id: s11, parentId: n10, childIndex: e11, point: t10, style: ag({}, i10) });
          this.lastShapeId = s11, this.app.patchCreate([r10]), this.app.startSession("draw", s11), this.setStatus("creating");
        }
      }), av(this, "onPointerMove", () => {
        if (!this.app.readOnly) switch (this.status) {
          case "extending":
          case "creating":
            this.app.updateSession();
        }
      }), av(this, "onPointerUp", () => {
        this.app.completeSession(), this.setStatus("idle");
      });
    }
  }, dy = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "ellipse"), av(this, "onPointerDown", () => {
        if (this.app.readOnly || "idle" !== this.status) return;
        let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId(), o10 = lY.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, style: ag({}, s10) });
        this.app.patchCreate([o10]), this.app.startSession("transformSingle", o10.id, e6.BottomRight, true), this.setStatus("creating");
      });
    }
  }, dS = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "erase"), av(this, "status", "idle"), av(this, "onPointerDown", () => {
        this.app.readOnly || "idle" === this.status && this.setStatus("pointing");
      }), av(this, "onPointerMove", (e10) => {
        if (!this.app.readOnly) switch (this.status) {
          case "pointing":
            rt.dist(e10.origin, e10.point) > 3 && (this.app.startSession("erase"), this.app.updateSession(), this.setStatus("erasing"));
            break;
          case "erasing":
            this.app.updateSession();
        }
      }), av(this, "onPointerUp", () => {
        if (!this.app.readOnly) {
          switch (this.status) {
            case "pointing": {
              let e10 = this.app.shapes.filter((e11) => !e11.isLocked).filter((e11) => this.app.getShapeUtil(e11).hitTestPoint(e11, this.app.currentPoint)).flatMap((e11) => e11.children ? [e11.id, ...e11.children] : e11.id);
              this.app.delete(e10);
              break;
            }
            case "erasing":
              this.app.completeSession();
          }
          this.setStatus("idle");
        }
      }), av(this, "onCancel", () => {
        "idle" === this.status ? this.previous ? this.app.selectTool(this.previous) : this.app.selectTool("select") : this.setStatus("idle"), this.app.cancelSession();
      });
    }
  }, dI = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "line"), av(this, "onPointerDown", () => {
        if (this.app.readOnly || "idle" !== this.status) return;
        let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId(), o10 = lV.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, decorations: { start: void 0, end: void 0 }, style: ag({}, s10) });
        this.app.patchCreate([o10]), this.app.startSession("arrow", o10.id, "end", true), this.setStatus("creating");
      });
    }
  }, dw = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "rectangle"), av(this, "onPointerDown", () => {
        if (this.app.readOnly || "idle" !== this.status) return;
        let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId(), o10 = l$.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, style: ag({}, s10) });
        this.app.patchCreate([o10]), this.app.startSession("transformSingle", o10.id, e6.BottomRight, true), this.setStatus("creating");
      });
    }
  }, dk = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "select"), av(this, "pointedId"), av(this, "selectedGroupId"), av(this, "pointedHandleId"), av(this, "pointedBoundsHandle"), av(this, "pointedLinkHandleId"), av(this, "onEnter", () => {
        this.setStatus("idle");
      }), av(this, "onExit", () => {
        this.setStatus("idle");
      }), av(this, "clonePaint", (e10) => {
        if (0 === this.app.selectedIds.length) return;
        let t10 = this.app.selectedIds.map((e11) => this.app.getShape(e11)), n10 = te.expandBounds(te.getCommonBounds(t10.map(oU.getBounds)), 16), i10 = te.getBoundsCenter(n10), s10 = [n10.width, n10.height], r10 = [i10[0] + s10[0] * Math.floor((e10[0] + s10[0] / 2 - i10[0]) / s10[0]), i10[1] + s10[1] * Math.floor((e10[1] + s10[1] / 2 - i10[1]) / s10[1])], a10 = te.centerBounds(n10, r10);
        this.app.shapes.some((e11) => oU.getShapeUtil(e11).hitTestBounds(e11, a10)) || this.app.duplicate(this.app.selectedIds, r10);
      }), av(this, "getShapeClone", (e10, t10) => {
        let n10 = this.app.getShape(e10), i10 = oU.getShapeUtil(n10);
        if (i10.canClone) {
          let e11 = i10.getBounds(n10), s10 = i10.getCenter(n10), r10 = { top: [e11.minX, e11.minY - (e11.height + 32)], right: [e11.maxX + 32, e11.minY], bottom: [e11.minX, e11.maxY + 32], left: [e11.minX - (e11.width + 32), e11.minY], topLeft: [e11.minX - (e11.width + 32), e11.minY - (e11.height + 32)], topRight: [e11.maxX + 32, e11.minY - (e11.height + 32)], bottomLeft: [e11.minX - (e11.width + 32), e11.maxY + 32], bottomRight: [e11.maxX + 32, e11.maxY + 32] }[t10];
          if (0 !== n10.rotation) {
            let t11 = rt.add(r10, [e11.width / 2, e11.height / 2]), i11 = rt.rotWith(t11, s10, n10.rotation || 0);
            r10 = rt.sub(i11, [e11.width / 2, e11.height / 2]);
          }
          let a10 = te.uniqueId(), o10 = am(ag({}, n10), { id: a10, point: r10 });
          return "sticky" === o10.type && (o10.text = ""), o10;
        }
      }), av(this, "onCancel", () => {
        this.app.session ? this.app.cancelSession() : this.selectNone(), this.setStatus("idle");
      }), av(this, "onKeyDown", (e10, t10, n10) => {
        switch (e10) {
          case "Escape":
            this.onCancel();
            break;
          case "Tab":
            if (this.app.readOnly) return;
            if (!this.app.pageState.editingId && "idle" === this.status && 1 === this.app.selectedIds.length) {
              let [e11] = this.app.selectedIds, t11 = this.getShapeClone(e11, "right");
              t11 && (this.app.createShapes(t11), this.setStatus("idle"), "sticky" === t11.type && (this.app.select(t11.id), this.app.setEditingId(t11.id)));
            }
            break;
          case "Meta":
          case "Control":
          case "Alt":
            this.app.updateSession();
            break;
          case "Enter": {
            if (this.app.readOnly) return;
            let { pageState: e11 } = this.app;
            1 !== e11.selectedIds.length || e11.editingId || (this.app.setEditingId(e11.selectedIds[0]), n10.preventDefault());
          }
        }
      }), av(this, "onKeyUp", (e10, t10) => {
        "clonePainting" !== this.status || t10.altKey && t10.shiftKey ? ("Meta" === e10 || "Control" === e10 || "Alt" === e10) && this.app.updateSession() : this.setStatus("idle");
      }), av(this, "onPointerMove", () => {
        let { originPoint: e10, currentPoint: t10 } = this.app;
        if (this.app.readOnly && this.app.isPointing) return void (this.app.session ? this.app.updateSession() : rt.dist(e10, t10) > 3 && (this.app.startSession("brush"), this.setStatus("brushing")));
        switch (this.status) {
          case "pointingBoundsHandle":
            if (!this.pointedBoundsHandle) throw Error("No pointed bounds handle");
            if (rt.dist(e10, t10) > 3) {
              if ("rotate" === this.pointedBoundsHandle) this.setStatus("rotating"), this.app.startSession("rotate");
              else if ("center" === this.pointedBoundsHandle || "left" === this.pointedBoundsHandle || "right" === this.pointedBoundsHandle) this.setStatus("translating"), this.app.startSession("translate", false, this.pointedBoundsHandle);
              else {
                this.setStatus("transforming");
                let e11 = this.app.selectedIds.flatMap((e12) => oU.getDocumentBranch(this.app.state, e12, this.app.currentPageId));
                1 === e11.length ? this.app.startSession("transformSingle", e11[0], this.pointedBoundsHandle) : this.app.startSession("transform", this.pointedBoundsHandle);
              }
              this.app.updateSession();
            }
            break;
          case "pointingCanvas":
            rt.dist(e10, t10) > 3 && (this.app.startSession("brush"), this.setStatus("brushing"));
            break;
          case "pointingClone":
            rt.dist(e10, t10) > 3 && (this.setStatus("translatingClone"), this.app.startSession("translate"), this.app.updateSession());
            break;
          case "pointingBounds":
            rt.dist(e10, t10) > 3 && (this.setStatus("translating"), this.app.startSession("translate"), this.app.updateSession());
            break;
          case "pointingHandle":
            if (!this.pointedHandleId) throw Error("No pointed handle");
            if (rt.dist(e10, t10) > 3) {
              this.setStatus("translatingHandle");
              let e11 = this.app.getShape(this.app.selectedIds[0]);
              e11 && ("bend" === this.pointedHandleId ? this.app.startSession("handle", e11.id, this.pointedHandleId) : this.app.startSession("arrow", e11.id, this.pointedHandleId, false), this.app.updateSession());
            }
            break;
          case "clonePainting":
            this.clonePaint(t10);
            break;
          default:
            this.app.session && this.app.updateSession();
        }
      }), av(this, "onPointerDown", (e10, t10) => {
        if ("canvas" === e10.target && "idle" === this.status) {
          let { currentPoint: n10 } = this.app;
          if (!e10.spaceKey || 1 !== t10.buttons) {
            if ("idle" === this.status && e10.altKey && e10.shiftKey) {
              this.setStatus("clonePainting"), this.clonePaint(n10);
              return;
            }
            if (!e10.shiftKey) {
              if (this.app.onShapeBlur(), e10.altKey && this.app.selectedIds.length > 0) return void this.app.duplicate(this.app.selectedIds, n10);
              this.selectNone();
            }
            this.setStatus("pointingCanvas");
          }
        }
      }), av(this, "onPointerUp", (e10) => {
        var t10;
        if ("translatingClone" === this.status || "pointingClone" === this.status) {
          this.pointedId && (this.app.completeSession(), this.app.setEditingId(this.pointedId)), this.setStatus("idle"), this.pointedId = void 0;
          return;
        }
        if ("pointingBounds" === this.status) {
          if ("bounds" === e10.target) this.selectNone();
          else if (this.app.isSelected(e10.target)) e10.shiftKey ? this.pointedId !== e10.target && this.deselect(e10.target) : this.pointedId !== e10.target && this.app.selectedIds.length > 1 && this.select(e10.target);
          else if (this.pointedId === e10.target) {
            if (this.app.getShape(e10.target).isLocked) return;
            e10.shiftKey ? this.pushSelect(e10.target) : this.select(e10.target);
          }
        }
        this.setStatus("idle"), this.pointedBoundsHandle = void 0, this.pointedHandleId = void 0, this.pointedId = void 0, (null == (t10 = this.app.session) ? void 0 : t10.type) !== "edit" && this.app.completeSession();
      }), av(this, "onDoubleClickCanvas", () => {
        this.app.readOnly;
      }), av(this, "onPointShape", (e10, t10) => {
        if (e10.spaceKey && 1 === t10.buttons || this.app.getShape(e10.target).isLocked) return;
        let { editingId: n10, hoveredId: i10 } = this.app.pageState;
        if (n10 && e10.target !== n10 && this.app.onShapeBlur(), ("idle" === this.status || "pointingBounds" === this.status) && e10.metaKey && e10.shiftKey && i10) {
          this.pointedId = i10, this.app.isSelected(i10) ? this.deselect(i10) : (this.pushSelect(i10), this.setStatus("pointingBounds"));
          return;
        }
        if ("pointingBounds" === this.status) {
          let { parentId: t11 } = this.app.getShape(e10.target);
          this.pointedId = t11 === this.app.currentPageId ? e10.target : t11;
          return;
        }
        if ("idle" === this.status) {
          if (this.setStatus("pointingBounds"), e10.metaKey) {
            e10.shiftKey || this.selectNone(), this.app.startSession("brush"), this.setStatus("brushing");
            return;
          }
          let t11, { parentId: n11 } = this.app.getShape(e10.target);
          n11 === this.app.currentPageId ? (t11 = e10.target, this.selectedGroupId = void 0) : n11 === this.selectedGroupId ? t11 = e10.target : (t11 = n11, this.selectedGroupId = void 0), this.app.isSelected(t11) || (this.pointedId = t11, e10.shiftKey ? this.pushSelect(t11) : this.select(t11));
        }
      }), av(this, "onDoubleClickShape", (e10) => {
        if (this.app.readOnly) return;
        let t10 = this.app.getShape(e10.target);
        t10.isLocked || (oU.getShapeUtil(t10.type).canEdit && (t10.parentId === this.app.currentPageId || t10.parentId === this.selectedGroupId) && this.app.setEditingId(e10.target), t10.parentId !== this.app.currentPageId && (this.selectedGroupId = t10.parentId)), this.app.select(e10.target);
      }), av(this, "onRightPointShape", (e10) => {
        this.app.isSelected(e10.target) || this.app.select(e10.target);
      }), av(this, "onHoverShape", (e10) => {
        this.app.setHoveredId(e10.target);
      }), av(this, "onUnhoverShape", (e10) => {
        let { currentPageId: t10 } = this.app;
        requestAnimationFrame(() => {
          t10 === this.app.currentPageId && this.app.pageState.hoveredId === e10.target && this.app.setHoveredId(void 0);
        });
      }), av(this, "onPointBounds", (e10) => {
        if (e10.metaKey) {
          e10.shiftKey || this.selectNone(), this.app.startSession("brush"), this.setStatus("brushing");
          return;
        }
        this.setStatus("pointingBounds");
      }), av(this, "onRightPointBounds", (e10, t10) => {
        t10.stopPropagation();
      }), av(this, "onReleaseBounds", () => {
        ("translating" === this.status || "brushing" === this.status) && this.app.completeSession(), this.setStatus("idle");
      }), av(this, "onPointBoundsHandle", (e10) => {
        this.pointedBoundsHandle = e10.target, this.setStatus("pointingBoundsHandle");
      }), av(this, "onDoubleClickBoundsHandle", (e10) => {
        switch (e10.target) {
          case "center":
          case "left":
          case "right":
            this.app.select(...oU.getLinkedShapeIds(this.app.state, this.app.currentPageId, e10.target, e10.shiftKey));
            break;
          default:
            if (1 === this.app.selectedIds.length) {
              this.app.resetBounds(this.app.selectedIds);
              let e11 = this.app.getShape(this.app.selectedIds[0]);
              "label" in e11 && this.app.setEditingId(e11.id);
            }
        }
      }), av(this, "onReleaseBoundsHandle", () => {
        this.setStatus("idle");
      }), av(this, "onPointHandle", (e10) => {
        this.pointedHandleId = e10.target, this.setStatus("pointingHandle");
      }), av(this, "onDoubleClickHandle", (e10) => {
        if ("bend" === e10.target) {
          let { selectedIds: e11 } = this.app;
          if (1 !== e11.length) return;
          let t10 = this.app.getShape(e11[0]);
          oU.getShapeUtil(t10.type).canEdit && (t10.parentId === this.app.currentPageId || t10.parentId === this.selectedGroupId) && this.app.setEditingId(t10.id);
          return;
        }
        this.app.toggleDecoration(e10.target);
      }), av(this, "onReleaseHandle", () => {
        this.setStatus("idle");
      }), av(this, "onShapeClone", (e10) => {
        let t10 = this.app.selectedIds[0], n10 = this.getShapeClone(t10, e10.target);
        "left" === e10.target || "right" === e10.target || "top" === e10.target || "bottom" === e10.target ? n10 && (this.app.createShapes(n10), this.pointedId = n10.id, this.setStatus("pointingClone")) : (this.setStatus("gridCloning"), this.app.startSession("grid", t10));
      });
    }
    deselect(e10) {
      this.app.select(...this.app.selectedIds.filter((t10) => t10 !== e10));
    }
    select(e10) {
      this.app.select(e10);
    }
    pushSelect(e10) {
      let t10 = this.app.getShape(e10);
      this.app.select(...this.app.selectedIds.filter((e11) => e11 !== t10.parentId), e10);
    }
    selectNone() {
      this.app.selectNone();
    }
  }, dE = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "sticky"), av(this, "shapeId"), av(this, "onPointerDown", () => {
        if (!this.app.readOnly) {
          if ("creating" === this.status) {
            this.setStatus("idle"), this.app.appState.isToolLocked || this.app.selectTool("select");
            return;
          }
          if ("idle" === this.status) {
            let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId();
            this.shapeId = a10;
            let o10 = lJ.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, style: ag({}, s10) }), l10 = lJ.getBounds(o10);
            o10.point = rt.sub(o10.point, [l10.width / 2, l10.height / 2]), this.app.patchCreate([o10]), this.app.startSession("translate"), this.setStatus("creating");
          }
        }
      }), av(this, "onPointerUp", () => {
        this.app.readOnly || "creating" === this.status && (this.setStatus("idle"), this.app.completeSession(), this.app.selectTool("select"), this.app.setEditingId(this.shapeId));
      });
    }
  }, dx = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "text"), av(this, "stopEditingShape", () => {
        this.setStatus("idle"), this.app.appState.isToolLocked || this.app.selectTool("select");
      }), av(this, "onKeyUp", () => {
      }), av(this, "onKeyDown", () => {
      }), av(this, "onPointerDown", () => {
        if ("creating" === this.status) return void this.stopEditingShape();
        if ("idle" === this.status) {
          let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 } } = this.app;
          this.app.createTextShapeAtPoint(n10 ? rt.snap(e10, t10) : e10, void 0, true), this.setStatus("creating");
          return;
        }
      }), av(this, "onPointerUp", () => {
      }), av(this, "onPointShape", (e10) => {
        if (this.app.readOnly) return;
        let t10 = this.app.getShape(e10.target);
        "text" === t10.type && (this.setStatus("idle"), this.app.setEditingId(t10.id));
      }), av(this, "onShapeBlur", () => {
        this.app.readOnly || this.stopEditingShape();
      });
    }
  }, dP = class extends df {
    constructor() {
      super(...arguments), av(this, "type", "triangle"), av(this, "onPointerDown", () => {
        if (this.app.readOnly || "idle" !== this.status) return;
        let { currentPoint: e10, currentGrid: t10, settings: { showGrid: n10 }, appState: { currentPageId: i10, currentStyle: s10 } } = this.app, r10 = this.getNextChildIndex(), a10 = te.uniqueId(), o10 = lG.create({ id: a10, parentId: i10, childIndex: r10, point: n10 ? rt.snap(e10, t10) : e10, style: ag({}, s10) });
        this.app.patchCreate([o10]), this.app.startSession("transformSingle", o10.id, e6.BottomRight, true), this.setStatus("creating");
      });
    }
  }, dC = te.uniqueId(), dB = class extends l2 {
    constructor(e10, t10 = {}) {
      super(dB.defaultState, e10, dB.version, (e11, t11, n10) => dn(am(ag({}, t11), { document: am(ag(ag({}, t11.document), e11.document), { version: n10 }) }), dB.version)), av(this, "callbacks", {}), av(this, "tools", { select: new dk(this), erase: new dS(this), text: new dx(this), draw: new db(this), ellipse: new dy(this), rectangle: new dw(this), triangle: new dP(this), line: new dI(this), arrow: new dv(this), sticky: new dE(this) }), av(this, "currentTool", this.tools.select), av(this, "session"), av(this, "readOnly", false), av(this, "isDirty", false), av(this, "isCreating", false), av(this, "originPoint", [0, 0]), av(this, "currentPoint", [0, 0]), av(this, "previousPoint", [0, 0]), av(this, "shiftKey", false), av(this, "altKey", false), av(this, "metaKey", false), av(this, "ctrlKey", false), av(this, "spaceKey", false), av(this, "isPointing", false), av(this, "isForcePanning", false), av(this, "isPastePrevented", false), av(this, "editingStartTime", -1), av(this, "fileSystemHandle", null), av(this, "viewport", te.getBoundsFromPoints([[0, 0], [100, 100]])), av(this, "rendererBounds", te.getBoundsFromPoints([[0, 0], [100, 100]])), av(this, "selectHistory", { stack: [[]], pointer: 0 }), av(this, "clipboard"), av(this, "rotationInfo", { selectedIds: [], center: [0, 0] }), av(this, "migrate", (e11) => dn(e11, dB.version)), av(this, "onReady", () => {
        var e11, t11;
        this.loadDocument(this.document), ds().then((e12) => {
          this.fileSystemHandle = e12;
        });
        try {
          this.patchState(am(ag({}, dn(this.state, dB.version)), { appState: { status: "idle" } }));
        } catch (e12) {
          console.error("The data appears to be corrupted. Resetting!", e12), localStorage.setItem(this.document.id + "_corrupted", JSON.stringify(this.document)), this.patchState(am(ag({}, dB.defaultState), { appState: am(ag({}, dB.defaultState.appState), { status: "idle" }) }));
        }
        null == (t11 = (e11 = this.callbacks).onMount) || t11.call(e11, this);
      }), av(this, "cleanup", (e11, t11) => {
        var n10;
        let i10 = ag({}, e11);
        i10.document !== t11.document && Object.entries(i10.document.pages).forEach(([e12, n11]) => {
          if (void 0 === n11) {
            delete i10.document.pages[e12], delete i10.document.pageStates[e12];
            return;
          }
          let s11 = t11.document.pages[e12], r11 = {};
          if (!s11 || n11.shapes !== s11.shapes || n11.bindings !== s11.bindings) {
            n11.shapes = ag({}, n11.shapes), n11.bindings = ag({}, n11.bindings);
            let t12 = /* @__PURE__ */ new Set();
            Object.entries(n11.shapes).forEach(([a12, o11]) => {
              var l10;
              let d2;
              o11 ? d2 = o11.parentId : (d2 = null == (l10 = null == s11 ? void 0 : s11.shapes[a12]) ? void 0 : l10.parentId, delete n11.shapes[a12]), n11.id === i10.appState.currentPageId && (null == s11 ? void 0 : s11.shapes[a12]) !== o11 && (r11[a12] = o11), d2 && d2 !== e12 && void 0 !== n11.shapes[d2] && t12.add(n11.shapes[d2]);
            }), Object.keys(n11.bindings).forEach((e13) => {
              n11.bindings[e13] || delete n11.bindings[e13];
            }), i10.document.pages[e12] = n11;
            let a11 = oU.getRelatedBindings(i10, Object.keys(r11), e12), o10 = /* @__PURE__ */ new Set();
            a11.forEach((t13) => {
              if (!n11.bindings[t13.id]) return;
              let s12 = n11.shapes[t13.toId], r12 = n11.shapes[t13.fromId];
              if (!(s12 && r12)) return void delete i10.document.pages[e12].bindings[t13.id];
              if (o10.has(r12)) return;
              let a12 = oU.updateArrowBindings(n11, r12);
              if (o10.add(r12), a12) {
                let e13 = ag(ag({}, r12), a12);
                n11.shapes[r12.id] = e13;
              }
            }), t12.forEach((e13) => {
              if (!e13) throw Error("no group!");
              let t13 = e13.children.filter((e14) => void 0 !== n11.shapes[e14]), i11 = te.getCommonBounds(t13.map((e14) => n11.shapes[e14]).filter(Boolean).map((e14) => oU.getRotatedBounds(e14)));
              n11.shapes[e13.id] = am(ag({}, e13), { point: [i11.minX, i11.minY], size: [i11.width, i11.height], children: t13 });
            });
          }
          let a10 = ag({}, i10.document.pageStates[e12]);
          a10.brush || delete a10.brush, a10.hoveredId && !n11.shapes[a10.hoveredId] && delete a10.hoveredId, a10.bindingId && !n11.bindings[a10.bindingId] && (oU.warn(`Could not find the binding of ${e12}`), delete a10.bindingId), a10.editingId && !n11.shapes[a10.editingId] && (oU.warn("Could not find the editing shape!"), delete a10.editingId), i10.document.pageStates[e12] = a10;
        }), Object.keys(null != (n10 = i10.document.assets) ? n10 : {}).forEach((e12) => {
          var t12, n11;
          (null == (t12 = i10.document.assets) ? void 0 : t12[e12]) || null == (n11 = i10.document.assets) || delete n11[e12];
        });
        let s10 = i10.appState.currentPageId, r10 = i10.document.pageStates[s10];
        if (i10.room && i10.room !== t11.room) {
          let e12 = am(ag({}, i10.room), { users: ag({}, i10.room.users) });
          t11.room && Object.values(t11.room.users).filter(Boolean).forEach((t12) => {
            void 0 === e12.users[t12.id] && delete e12.users[t12.id];
          }), i10.room = e12;
        }
        return i10.room && (i10.room.users[i10.room.userId] = am(ag({}, i10.room.users[i10.room.userId]), { point: this.currentPoint, selectedIds: r10.selectedIds })), this.readOnly && (i10.document.pages = t11.document.pages), i10;
      }), av(this, "broadcastPatch", (e11, t11) => {
        var n10, i10, s10, r10, a10, o10, l10, d2, c2;
        let h2 = {}, u2 = {}, p2 = {}, g2 = null == (s10 = null == (i10 = null == (n10 = null == e11 ? void 0 : e11.document) ? void 0 : n10.pages) ? void 0 : i10[this.currentPageId]) ? void 0 : s10.shapes, m2 = null == (o10 = null == (a10 = null == (r10 = null == e11 ? void 0 : e11.document) ? void 0 : r10.pages) ? void 0 : a10[this.currentPageId]) ? void 0 : o10.bindings, f2 = null == (l10 = null == e11 ? void 0 : e11.document) ? void 0 : l10.assets;
        g2 && Object.keys(g2).forEach((e12) => {
          h2[e12] = this.getShape(e12, this.currentPageId);
        }), m2 && Object.keys(m2).forEach((e12) => {
          u2[e12] = this.getBinding(e12, this.currentPageId);
        }), f2 && Object.keys(f2).forEach((e12) => {
          p2[e12] = this.document.assets[e12];
        }), null == (c2 = (d2 = this.callbacks).onChangePage) || c2.call(d2, this, h2, u2, p2, t11);
      }), av(this, "onPatch", (e11, t11, n10) => {
        var i10, s10, r10, a10, o10, l10;
        (this.callbacks.onChangePage && (null == (s10 = null == (i10 = null == t11 ? void 0 : t11.document) ? void 0 : i10.pages) ? void 0 : s10[this.currentPageId]) || (null == (r10 = null == t11 ? void 0 : t11.document) ? void 0 : r10.assets)) && ((null == (a10 = null == t11 ? void 0 : t11.document) ? void 0 : a10.assets) || this.session && "brush" !== this.session.type && "erase" !== this.session.type && "draw" !== this.session.type) && this.broadcastPatch(t11, false), null == (l10 = (o10 = this.callbacks).onPatch) || l10.call(o10, this, t11, n10);
      }), av(this, "onCommand", (e11, t11, n10) => {
        var i10, s10;
        this.clearSelectHistory(), this.isDirty = true, null == (s10 = (i10 = this.callbacks).onCommand) || s10.call(i10, this, t11, n10);
      }), av(this, "onReplace", () => {
        this.clearSelectHistory(), this.isDirty = false;
      }), av(this, "onUndo", () => {
        var e11, t11;
        this.rotationInfo.selectedIds = [...this.selectedIds], null == (t11 = (e11 = this.callbacks).onUndo) || t11.call(e11, this);
      }), av(this, "onRedo", () => {
        var e11, t11;
        this.rotationInfo.selectedIds = [...this.selectedIds], null == (t11 = (e11 = this.callbacks).onRedo) || t11.call(e11, this);
      }), av(this, "onPersist", (e11, t11) => {
        var n10, i10;
        null == (i10 = (n10 = this.callbacks).onPersist) || i10.call(n10, this), this.broadcastPatch(t11, true);
      }), av(this, "prevSelectedIds", this.selectedIds), av(this, "onStateDidChange", (e11, t11) => {
        var n10, i10, s10, r10;
        null == (i10 = (n10 = this.callbacks).onChange) || i10.call(n10, this, t11), this.room && this.selectedIds !== this.prevSelectedIds && (null == (r10 = (s10 = this.callbacks).onChangePresence) || r10.call(s10, this, am(ag({}, this.room.users[this.room.userId]), { selectedIds: this.selectedIds, session: !!this.session })), this.prevSelectedIds = this.selectedIds);
      }), av(this, "preventPaste", () => {
        if (this.isPastePrevented) return;
        let e11 = (e12) => e12.stopImmediatePropagation(), t11 = () => {
          setTimeout(() => {
            document.removeEventListener("paste", e11, { capture: true }), this.isPastePrevented = false;
          }, 50);
        };
        document.addEventListener("paste", e11, { capture: true }), window.addEventListener("pointerup", t11, { once: true }), this.isPastePrevented = true;
      }), av(this, "justSent", false), av(this, "getReservedContent", (e11, t11 = this.currentPageId) => {
        let { bindings: n10 } = this.document.pages[t11], i10 = {}, s10 = {}, r10 = Object.values(n10), a10 = [new Map(r10.map((e12) => [e12.toId, e12])), new Map(r10.map((e12) => [e12.fromId, e12]))], o10 = [];
        this.session && e11.forEach((e12) => o10.push(e12)), this.pageState.editingId && o10.push(this.pageState.editingId);
        let l10 = new Set(o10), d2 = /* @__PURE__ */ new Set();
        for (; o10.length > 0; ) {
          let e12 = o10.pop();
          if (!e12) break;
          if (d2.has(e12)) continue;
          d2.add(e12);
          let n11 = this.getShape(e12);
          i10[e12] = n11, n11.parentId !== t11 && o10.push(n11.parentId), n11.children && o10.push(...n11.children), a10.map((e13) => e13.get(n11.id)).filter(Boolean).forEach((e13) => {
            s10[e13.id] = e13, o10.push(e13.toId, e13.fromId);
          });
        }
        return { reservedShapes: i10, reservedBindings: s10, strongReservedShapeIds: l10 };
      }), av(this, "replacePageContent", (e11, t11, n10, i10 = this.currentPageId) => {
        if (this.justSent) return this.justSent = false, this;
        let s10 = this.document.pages[this.currentPageId];
        return Object.values(e11).forEach((t12) => {
          t12.parentId === i10 || s10.shapes[t12.parentId] || e11[t12.parentId] || (console.warn("Added a shape without a parent on the page"), t12.parentId = i10);
        }), this.useStore.setState((s11) => {
          let { hoveredId: r10, editingId: a10, bindingId: o10, selectedIds: l10 } = s11.document.pageStates[i10], d2 = [...l10], c2 = a10 && s11.document.pages[this.currentPageId].shapes[a10];
          c2 && d2.push(c2.id);
          let { reservedShapes: h2, reservedBindings: u2, strongReservedShapeIds: p2 } = this.getReservedContent(d2, this.currentPageId);
          Object.values(h2).filter((e12) => !("text" in e12)).forEach((t12) => {
            let n11 = e11[t12.id];
            if (n11) {
              if (!("arrow" === t12.type || p2.has(t12.id))) {
                e11[t12.id] = n11;
                return;
              }
              "decorations" in n11 && "decorations" in t12 && (e11[t12.id] = am(ag({}, t12), { decorations: n11.decorations })), t12.style = n11.style;
            }
          });
          let g2 = ag(ag({}, e11), h2);
          c2 && (g2[c2.id] = c2);
          let m2 = ag(ag({}, t11), u2), f2 = ag({}, n10), v2 = am(ag({}, s11), { document: am(ag({}, s11.document), { pages: { [i10]: am(ag({}, s11.document.pages[i10]), { shapes: g2, bindings: m2 }) }, assets: f2, pageStates: am(ag({}, s11.document.pageStates), { [i10]: am(ag({}, s11.document.pageStates[i10]), { selectedIds: l10.filter((e12) => void 0 !== g2[e12]), hoveredId: r10 ? void 0 === g2[r10] ? void 0 : r10 : void 0, editingId: a10, bindingId: o10 ? void 0 === m2[o10] ? void 0 : o10 : void 0 }) }) }) }), b2 = v2.document.pages[i10], y2 = oU.getRelatedBindings(v2, Object.keys(g2), i10), S2 = /* @__PURE__ */ new Set();
          return y2.forEach((e12) => {
            if (!b2.bindings[e12.id]) return;
            let t12 = b2.shapes[e12.fromId];
            if (S2.has(t12)) return;
            let n11 = oU.updateArrowBindings(b2, t12);
            if (S2.add(t12), n11) {
              let e13 = ag(ag({}, t12), n11);
              b2.shapes[t12.id] = e13;
            }
          }), Object.values(g2).forEach((e12) => {
            if ("group" !== e12.type) return;
            let t12 = e12.children.filter((e13) => void 0 !== b2.shapes[e13]), n11 = te.getCommonBounds(t12.map((e13) => b2.shapes[e13]).filter(Boolean).map((e13) => oU.getRotatedBounds(e13)));
            b2.shapes[e12.id] = am(ag({}, e12), { point: [n11.minX, n11.minY], size: [n11.width, n11.height], children: t12 });
          }), this.state.document = v2.document, v2;
        }, true), this;
      }), av(this, "updateBounds", (e11) => {
        this.rendererBounds = e11;
        let { point: t11, zoom: n10 } = this.camera;
        this.updateViewport(t11, n10), !this.readOnly && this.session && this.session.update();
      }), av(this, "updateViewport", (e11, t11) => {
        let { width: n10, height: i10 } = this.rendererBounds, [s10, r10] = rt.sub(rt.div([0, 0], t11), e11), [a10, o10] = rt.sub(rt.div([n10, i10], t11), e11);
        this.viewport = { minX: s10, minY: r10, maxX: a10, maxY: o10, height: a10 - s10, width: o10 - r10 };
      }), av(this, "setEditingId", (e11, t11 = false) => {
        if (!this.readOnly) {
          if (e11) this.startSession("edit", e11, t11);
          else {
            if (!this.pageState.editingId) return;
            this.completeSession();
          }
          this.editingStartTime = performance.now(), this.patchState({ document: { pageStates: { [this.currentPageId]: { editingId: e11 } } } }, "set_editing_id");
        }
      }), av(this, "setHoveredId", (e11) => {
        this.patchState({ document: { pageStates: { [this.currentPageId]: { hoveredId: e11 } } } }, "set_hovered_id");
      }), av(this, "setSetting", (e11, t11) => {
        if (this.session) return this;
        let n10 = { settings: { [e11]: "function" == typeof t11 ? t11(this.settings[e11]) : t11 } };
        return this.patchState(n10, `settings:${e11}`), this.persist(n10), this;
      }), av(this, "toggleFocusMode", () => {
        if (this.session) return this;
        let e11 = { settings: { isFocusMode: !this.settings.isFocusMode } };
        return this.patchState(e11, "settings:toggled_focus_mode"), this.persist(e11), this;
      }), av(this, "togglePenMode", () => {
        if (this.session) return this;
        let e11 = { settings: { isPenMode: !this.settings.isPenMode } };
        return this.patchState(e11, "settings:toggled_pen_mode"), this.persist(e11), this;
      }), av(this, "toggleDarkMode", () => {
        if (this.session) return this;
        let e11 = { settings: { isDarkMode: !this.settings.isDarkMode } };
        return this.patchState(e11, "settings:toggled_dark_mode"), this.persist(e11), this;
      }), av(this, "toggleZoomSnap", () => {
        if (this.session) return this;
        let e11 = { settings: { isZoomSnap: !this.settings.isZoomSnap } };
        return this.patchState(e11, "settings:toggled_zoom_snap"), this.persist(e11), this;
      }), av(this, "toggleDebugMode", () => {
        if (this.session) return this;
        let e11 = { settings: { isDebugMode: !this.settings.isDebugMode } };
        return this.patchState(e11, "settings:toggled_debug"), this.persist(e11), this;
      }), av(this, "setMenuOpen", (e11) => {
        let t11 = { appState: { isMenuOpen: e11 } };
        return this.patchState(t11, "ui:toggled_menu_opened"), this.persist(t11), this;
      }), av(this, "setIsLoading", (e11) => {
        let t11 = { appState: { isLoading: e11 } };
        return this.patchState(t11, "ui:toggled_is_loading"), this.persist(t11), this;
      }), av(this, "setDisableAssets", (e11) => (this.patchState({ appState: { disableAssets: e11 } }, "ui:toggled_disable_images"), this)), av(this, "toggleGrid", () => {
        if (this.session) return this;
        let e11 = { settings: { showGrid: !this.settings.showGrid } };
        return this.patchState(e11, "settings:toggled_grid"), this.persist(e11), this;
      }), av(this, "selectTool", (e11) => {
        if (this.readOnly || this.session) return this;
        this.isPointing = false;
        let t11 = this.tools[e11];
        return t11 === this.currentTool ? (this.patchState({ appState: { isToolLocked: false } }), this) : (this.currentTool.onExit(), t11.previous = this.currentTool.type, this.currentTool = t11, this.currentTool.onEnter(), this.patchState({ appState: { activeTool: e11, isToolLocked: false } }, `selected_tool:${e11}`));
      }), av(this, "toggleToolLock", () => this.session ? this : this.patchState({ appState: { isToolLocked: !this.appState.isToolLocked } }, "toggled_tool_lock")), av(this, "resetDocument", () => (this.session || (this.session = void 0, this.currentTool = this.tools.select, dB.defaultDocument.pages.page.name = "Page 1", this.resetHistory().clearSelectHistory().loadDocument(dB.defaultDocument).persist({})), this)), av(this, "updateUsers", (e11, t11 = false) => {
        this.patchState({ room: { users: Object.fromEntries(e11.map((e12) => [e12.id, e12])) } }, t11 ? "room:self:update" : "room:user:update");
      }), av(this, "removeUser", (e11) => {
        this.patchState({ room: { users: { [e11]: void 0 } } });
      }), av(this, "mergeDocument", (e11) => {
        if (this.document.id !== e11.id) return this.replaceState(am(ag({}, dn(am(ag({}, this.state), { document: e11 }), dB.version)), { appState: am(ag({}, this.appState), { currentPageId: Object.keys(e11.pages)[0] }) })), this;
        let t11 = ag({}, this.document.pageStates), n10 = am(ag({}, this.appState), { currentPageId: e11.pages[this.currentPageId] ? this.currentPageId : Object.keys(e11.pages)[0], pages: Object.values(e11.pages).map((e12, t12) => ({ id: e12.id, name: e12.name, childIndex: e12.childIndex || t12 })) });
        this.resetHistory(), Object.keys(this.document.pages).forEach((n11) => {
          e11.pages[n11] || (n11 === this.appState.currentPageId && (this.cancelSession(), this.selectNone()), t11[n11] = void 0);
        }), this.session && this.selectedIds.filter((t12) => !e11.pages[this.currentPageId].shapes[t12]).forEach((t12) => e11.pages[this.currentPageId].shapes[t12] = this.page.shapes[t12]), Object.entries(t11).forEach(([t12, n11]) => {
          n11.selectedIds = n11.selectedIds.filter((n12) => !!e11.pages[t12].shapes[n12]);
        });
        let { editingId: i10 } = this.pageState;
        return i10 && (e11.pages[this.currentPageId].shapes[i10] = this.page.shapes[i10], t11[this.currentPageId].selectedIds = [i10]), this.replaceState(am(ag({}, dn(am(ag({}, this.state), { document: am(ag({}, e11), { pageStates: t11 }) }), dB.version)), { appState: n10 }), "merge");
      }), av(this, "updateDocument", (e11, t11 = "updated_document") => {
        let n10 = this.state, i10 = am(ag({}, n10), { document: am(ag({}, n10.document), { assets: e11.assets }) });
        e11.pages[this.currentPageId] || (i10.appState = am(ag({}, n10.appState), { currentPageId: Object.keys(e11.pages)[0] }));
        let s10 = 1;
        for (let t12 of Object.values(e11.pages)) t12 !== n10.document.pages[t12.id] && (i10.document.pages[t12.id] = t12, t12.name || (i10.document.pages[t12.id].name = `Page ${s10 + 1}`, s10++));
        for (let t12 of Object.values(e11.pageStates)) if (t12 !== n10.document.pageStates[t12.id]) {
          i10.document.pageStates[t12.id] = t12;
          let n11 = e11.pages[t12.id];
          for (let e12 of ["bindingId", "editingId", "hoveredId", "pointedId"]) n11.shapes[e12] || (t12[e12] = void 0);
          t12.selectedIds = t12.selectedIds.filter((t13) => !!e11.pages[n11.id].shapes[t13]);
        }
        return this.replaceState(dn(i10, i10.document.version || 0), `${t11}:${e11.id}`);
      }), av(this, "loadRoom", (e11) => (this.patchState({ room: { id: e11, userId: dC, users: { [dC]: { id: dC, color: a3[Math.floor(Math.random() * a3.length)], point: [100, 100], selectedIds: [], activeShapes: [] } } } }), this)), av(this, "loadDocument", (e11) => {
        this.setIsLoading(true), this.selectNone(), this.resetHistory(), this.clearSelectHistory(), this.session = void 0;
        let t11 = am(ag({}, dB.defaultState), { settings: ag({}, this.state.settings), document: e11, appState: am(ag(ag({}, dB.defaultState.appState), this.state.appState), { currentPageId: Object.keys(e11.pages)[0], disableAssets: this.disableAssets }) });
        this.replaceState(dn(t11, dB.version), "loaded_document");
        let { point: n10, zoom: i10 } = this.camera;
        return this.updateViewport(n10, i10), this.setIsLoading(false), this;
      }), av(this, "loadPageFromURL", (e11, t11) => {
        let n10 = e11.id, i10 = am(ag({}, this.state.document), { pageStates: am(ag({}, this.state.document.pageStates), { [n10]: t11 }), pages: am(ag({}, this.document.pages), { [n10]: e11 }) });
        this.loadDocument(i10), this.persist({});
      }), av(this, "newProject", () => {
        this.isLocal && (this.fileSystemHandle = null, this.resetDocument());
      }), av(this, "saveProject", () => ab(this, null, function* () {
        if (this.readOnly) return;
        let e11 = yield da(dn(this.state, dB.version).document, this.fileSystemHandle);
        return this.fileSystemHandle = e11, this.persist({}), this.isDirty = false, this;
      })), av(this, "saveProjectAs", (e11) => ab(this, null, function* () {
        try {
          let t11 = yield da(this.document, null, e11);
          this.fileSystemHandle = t11, this.persist({}), this.isDirty = false;
        } catch (e12) {
          console.error(e12.message);
        }
        return this;
      })), av(this, "openProject", () => ab(this, null, function* () {
        if (this.isLocal) try {
          let e11 = yield dl();
          if (!e11) throw Error();
          let { fileHandle: t11, document: n10 } = e11;
          this.loadDocument(n10), this.fileSystemHandle = t11, this.zoomToFit(), this.persist({});
        } catch (e11) {
          console.error(e11);
        } finally {
          this.persist({});
        }
      })), av(this, "openAsset", () => ab(this, null, function* () {
        if (!this.disableAssets) try {
          let e11 = yield dd();
          if (Array.isArray(e11)) this.addMediaFromFiles(e11, this.centerPoint);
          else {
            if (!e11) return;
            this.addMediaFromFiles([e11]);
          }
        } catch (e11) {
          console.error(e11);
        } finally {
          this.persist({});
        }
      })), av(this, "signOut", () => {
      }), av(this, "getAppState", () => this.appState), av(this, "getPage", (e11 = this.currentPageId) => oU.getPage(this.state, e11 || this.currentPageId)), av(this, "getShapes", (e11 = this.currentPageId) => oU.getShapes(this.state, e11 || this.currentPageId)), av(this, "getBindings", (e11 = this.currentPageId) => oU.getBindings(this.state, e11 || this.currentPageId)), av(this, "getShape", (e11, t11 = this.currentPageId) => oU.getShape(this.state, e11, t11)), av(this, "getShapeBounds", (e11, t11 = this.currentPageId) => oU.getBounds(this.getShape(e11, t11))), av(this, "getBinding", (e11, t11 = this.currentPageId) => oU.getBinding(this.state, e11, t11)), av(this, "getPageState", (e11 = this.currentPageId) => oU.getPageState(this.state, e11 || this.currentPageId)), av(this, "getPagePoint", (e11, t11 = this.currentPageId) => {
        let { camera: n10 } = this.getPageState(t11);
        return rt.sub(rt.div(e11, n10.zoom), n10.point);
      }), av(this, "createPage", (e11, t11) => {
        if (this.readOnly) return this;
        let { width: n10, height: i10 } = this.rendererBounds;
        return this.setState((function(e12, t12, n11 = te.uniqueId(), i11 = "Page") {
          let { currentPageId: s10 } = e12, r10 = Object.values(e12.state.document.pages).sort((e13, t13) => {
            var n12, i12;
            return (null != (n12 = e13.childIndex) ? n12 : 0) - (null != (i12 = t13.childIndex) ? i12 : 0);
          }), a10 = r10[r10.length - 1], o10 = (null == a10 ? void 0 : a10.childIndex) ? (null == a10 ? void 0 : a10.childIndex) + 1 : 1, l10 = { id: n11, name: (function(e13, t13) {
            var n12;
            let i12 = e13, s11 = new Set(t13);
            for (; s11.has(i12); ) i12 = (null == (n12 = /^.*(\d+)$/.exec(i12)) ? void 0 : n12[1]) ? i12.replace(/(\d+)(?=\D?)$/, (e14) => (+e14 + 1).toString()) : `${i12} 1`;
            return i12;
          })(i11, r10.map((e13) => {
            var t13;
            return null != (t13 = e13.name) ? t13 : "";
          })), childIndex: o10, shapes: {}, bindings: {} };
          return { id: "create_page", before: { appState: { currentPageId: s10 }, document: { pages: { [n11]: void 0 }, pageStates: { [n11]: void 0 } } }, after: { appState: { currentPageId: l10.id }, document: { pages: { [n11]: l10 }, pageStates: { [n11]: { id: n11, selectedIds: [], camera: { point: t12, zoom: 1 }, editingId: void 0, bindingId: void 0, hoveredId: void 0, pointedId: void 0 } } } } };
        })(this, [-n10 / 2, -i10 / 2], e11, t11));
      }), av(this, "changePage", (e11) => this.setState({ id: "change_page", before: { appState: { currentPageId: this.currentPageId } }, after: { appState: { currentPageId: e11 } } })), av(this, "movePage", (e11, t11) => this.readOnly ? this : this.setState((function(e12, t12, n10) {
        let { pages: i10 } = e12.document, s10 = i10[t12], r10 = Object.values(i10).sort((e13, t13) => {
          var n11, i11;
          return (null != (n11 = e13.childIndex) ? n11 : 0) - (null != (i11 = t13.childIndex) ? i11 : 0);
        }), a10 = r10.indexOf(s10), o10 = [...r10];
        return o10.splice(a10, 1), o10.splice(n10 > a10 ? n10 - 1 : n10, 0, s10), { id: "move_page", before: { document: { pages: Object.fromEntries(r10.map((e13) => [e13.id, { childIndex: e13.childIndex }])) } }, after: { document: { pages: Object.fromEntries(o10.map((e13, t13) => [e13.id, { childIndex: t13 }])) } } };
      })(this, e11, t11))), av(this, "renamePage", (e11, t11) => this.readOnly ? this : this.setState((function(e12, t12, n10) {
        let { page: i10 } = e12;
        return { id: "rename_page", before: { document: { pages: { [t12]: { name: i10.name } } } }, after: { document: { pages: { [t12]: { name: n10 } } } } };
      })(this, e11, t11))), av(this, "duplicatePage", (e11) => this.readOnly ? this : this.setState((function(e12, t11) {
        let { currentPageId: n10, pageState: { camera: i10 } } = e12, s10 = e12.document.pages[t11], r10 = te.uniqueId(), a10 = am(ag({}, s10), { id: r10, name: s10.name + " Copy", shapes: Object.fromEntries(Object.entries(s10.shapes).map(([e13, t12]) => [e13, am(ag({}, t12), { parentId: t12.parentId === s10.id ? r10 : t12.parentId })])) });
        return { id: "duplicate_page", before: { appState: { currentPageId: n10 }, document: { pages: { [r10]: void 0 }, pageStates: { [r10]: void 0 } } }, after: { appState: { currentPageId: r10 }, document: { pages: { [r10]: a10 }, pageStates: { [r10]: am(ag({}, s10), { id: r10, selectedIds: [], camera: ag({}, i10), editingId: void 0, bindingId: void 0, hoveredId: void 0, pointedId: void 0 }) } } } };
      })(this, e11))), av(this, "deletePage", (e11) => this.readOnly || Object.values(this.document.pages).length <= 1 ? this : this.setState((function(e12, t11) {
        let { currentPageId: n10, document: { pages: i10, pageStates: s10 } } = e12, r10 = Object.values(i10).sort((e13, t12) => (e13.childIndex || 0) - (t12.childIndex || 0)), a10 = r10.findIndex((e13) => e13.id === t11), o10;
        return o10 = t11 === n10 ? a10 === r10.length - 1 ? r10[r10.length - 2].id : r10[a10 + 1].id : n10, { id: "delete_page", before: { appState: { currentPageId: t11 }, document: { pages: { [t11]: ag({}, i10[t11]) }, pageStates: { [t11]: ag({}, s10[t11]) } } }, after: { appState: { currentPageId: o10 }, document: { pages: { [t11]: void 0 }, pageStates: { [t11]: void 0 } } } };
      })(this, e11 || this.currentPageId))), av(this, "cut", (e11 = this.selectedIds, t11) => (null == t11 || t11.preventDefault(), this.copy(e11, t11), this.readOnly || this.delete(e11), this)), av(this, "copy", (e11 = this.selectedIds, t11) => {
        var n10;
        null == t11 || t11.preventDefault(), this.clipboard = this.getContent(e11);
        let i10 = `<tldraw>${JSON.stringify(ag({ type: "tldr/clipboard" }, this.clipboard))}</tldraw>`;
        return (function(e12) {
          ab(this, null, function* () {
            return rN(l1, e12);
          });
        })(i10), t11 && (null == (n10 = t11.clipboardData) || n10.setData("text/html", i10)), navigator.clipboard && window.ClipboardItem && navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([i10], { type: "text/html" }) })]), this;
      }), av(this, "paste", (e11, t11) => ab(this, null, function* () {
        var n10, i10;
        if (this.readOnly) return;
        let s10 = [], r10 = [], a10, o10 = (e12) => ab(this, null, function* () {
          let t12 = document.createElement("div");
          t12.innerHTML = e12;
          let n11 = t12.firstChild;
          n11.style.setProperty("background-color", "transparent");
          let i11 = yield oU.getImageForSvg(n11, "svg", { scale: 1, quality: 1 });
          if (i11) {
            let e13 = new File([i11], "image.svg");
            s10.push(e13);
          } else l10(e12);
        }), l10 = (t12) => {
          let n11 = this.getPagePoint(null != e11 ? e11 : this.centerPoint, this.currentPageId), i11 = t12.includes(`
`);
          r10.push(oU.getShapeUtil("text").getShape({ id: te.uniqueId(), type: "text", parentId: this.appState.currentPageId, text: oU.normalizeText(t12.trim()), point: n11, style: am(ag({}, this.appState.currentStyle), { textAlign: i11 ? "start" : this.appState.currentStyle.textAlign }) }));
        }, d2 = (e12) => {
          var t12;
          try {
            let n11 = null == (t12 = e12.match(/<tldraw>(.*)<\/tldraw>/)) ? void 0 : t12[1];
            if (!n11) return;
            let i11 = JSON.parse(n11);
            if ("tldr/clipboard" === i11.type) {
              a10 = i11;
              return;
            }
            throw Error("Not tldraw data!");
          } catch (t13) {
            l10(e12);
          }
        };
        if (void 0 !== t11) {
          let e12 = Array.from(null != (i10 = null == (n10 = t11.clipboardData) ? void 0 : n10.items) ? i10 : []);
          yield Promise.all(e12.map((e13) => ab(this, null, function* () {
            var t12;
            let { type: n11, kind: i11 } = e13;
            switch (i11) {
              case "string": {
                let i12 = yield new Promise((t13) => e13.getAsString(t13));
                switch (n11) {
                  case "text/html":
                    if (null == (t12 = i12.match(/<tldraw>(.*)<\/tldraw>/)) ? void 0 : t12[1]) return void d2(i12);
                    break;
                  case "text/plain":
                    i12.startsWith("<svg") ? yield o10(i12) : l10(i12);
                }
                break;
              }
              case "file": {
                let t13 = e13.getAsFile();
                t13 && s10.push(t13);
              }
            }
          })));
        }
        if (a10) return this.insertContent(a10, { point: e11, select: true }), this;
        if (s10.length) return this.addMediaFromFiles(s10, e11), this;
        if (r10.length) {
          let t12 = this.getPagePoint(null != e11 ? e11 : this.centerPoint, this.currentPageId), n11 = rt.add(t12, [0, 0]);
          return r10.forEach((e12, t13) => {
            let i11 = oU.getBounds(e12);
            0 === t13 && (n11[0] -= i11.width / 2, n11[1] -= i11.height / 2), e12.point = [...n11], n11[0] += i11.width;
          }), this.createShapes(...r10), this;
        }
        return this.clipboard ? this.insertContent(this.clipboard) : (function() {
          return ab(this, null, function* () {
            return rF(l1);
          });
        })().then((e12) => {
          e12 && d2(e12);
        }), this;
      })), av(this, "getSvg", (...e11) => ab(this, [...e11], function* (e12 = this.selectedIds.length ? this.selectedIds : Object.keys(this.page.shapes), t11 = {}) {
        if (0 === e12.length) return;
        let n10 = document.createElementNS("http://www.w3.org/2000/svg", "svg"), i10 = document.createElementNS("http://www.w3.org/2000/svg", "defs"), s10 = document.createElementNS("http://www.w3.org/2000/svg", "style");
        if (window.focus(), t11.includeFonts) try {
          let { fonts: e13 } = yield fetch(dB.assetSrc, { mode: "no-cors" }).then((e14) => e14.json());
          s10.textContent = `
          @font-face {
            font-family: 'Caveat Brush';
            src: url(data:application/x-font-woff;charset=utf-8;base64,${e13.caveat}) format('woff');
            font-weight: 500;
            font-style: normal;
          }
          @font-face {
            font-family: 'Source Code Pro';
            src: url(data:application/x-font-woff;charset=utf-8;base64,${e13.source_code_pro}) format('woff');
            font-weight: 500;
            font-style: normal;
          }
          @font-face {
            font-family: 'Source Sans Pro';
            src: url(data:application/x-font-woff;charset=utf-8;base64,${e13.source_sans_pro}) format('woff');
            font-weight: 500;
            font-style: normal;
          }
          @font-face {
            font-family: 'Crimson Pro';
            src: url(data:application/x-font-woff;charset=utf-8;base64,${e13.crimson_pro}) format('woff');
            font-weight: 500;
            font-style: normal;
          }
          `;
        } catch (e13) {
          oU.warn("Could not find tldraw-assets.json file.");
        }
        else s10.textContent = "@import url('https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Source+Code+Pro&family=Source+Sans+Pro&family=Crimson+Pro&display=block');";
        i10.append(s10), n10.append(i10);
        let r10 = e12.map((e13) => this.getShape(e13, this.currentPageId)).sort((e13, t12) => e13.childIndex - t12.childIndex), a10 = te.getCommonBounds(r10.map(oU.getRotatedBounds)), o10 = t11.padding || 16, l10 = (e13) => {
          let t12 = oU.getShapeUtil(e13), n11 = t12.getBounds(e13), i11 = t12.getSvgElement(e13, this.settings.isDarkMode);
          if (i11) return "image" === e13.type ? i11.setAttribute("xlink:href", this.document.assets[e13.assetId].src) : "video" === e13.type && i11.setAttribute("xlink:href", this.serializeVideo(e13.id)), i11.setAttribute("transform", `translate(${(o10 + e13.point[0] - a10.minX).toFixed(2)}, ${(o10 + e13.point[1] - a10.minY).toFixed(2)}) rotate(${(180 * (e13.rotation || 0) / Math.PI).toFixed(2)}, ${(n11.width / 2).toFixed(2)}, ${(n11.height / 2).toFixed(2)})`), i11;
        };
        r10.forEach((e13) => {
          var t12;
          if (null == (t12 = e13.children) ? void 0 : t12.length) {
            let t13 = document.createElementNS("http://www.w3.org/2000/svg", "g");
            e13.children.forEach((e14) => {
              let n11 = l10(this.getShape(e14, this.currentPageId));
              n11 && t13.append(n11);
            }), n10.append(t13);
            return;
          }
          let i11 = l10(e13);
          i11 && n10.append(i11);
        }), n10.setAttribute("viewBox", ["0 0", a10.width + 2 * o10, a10.height + 2 * o10].join(" ")), n10.setAttribute("width", (a10.width + 2 * o10).toString()), n10.setAttribute("height", (a10.height + 2 * o10).toString());
        let d2 = this.settings.exportBackground, c2 = "#212529", h2 = "rgb(248, 249, 250)";
        switch (d2) {
          case "auto":
            n10.style.setProperty("background-color", this.settings.isDarkMode ? c2 : h2);
            break;
          case "dark":
            n10.style.setProperty("background-color", c2);
            break;
          case "light":
            n10.style.setProperty("background-color", h2);
            break;
          default:
            n10.style.setProperty("background-color", "transparent");
        }
        return n10.querySelectorAll(".tl-fill-hitarea, .tl-stroke-hitarea, .tl-binding-indicator").forEach((e13) => e13.remove()), n10;
      })), av(this, "copySvg", (...e11) => ab(this, [...e11], function* (e12 = this.selectedIds.length ? this.selectedIds : Object.keys(this.page.shapes)) {
        if (0 === e12.length) return;
        let t11 = yield this.getSvg(e12);
        if (!t11) return;
        let n10 = oU.getSvgString(t11, 1);
        this.clipboard = this.getContent(e12);
        let i10 = JSON.stringify(ag({ type: "tldr/clipboard" }, this.clipboard));
        return navigator.clipboard && window.ClipboardItem && navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([i10], { type: "text/html" }), "text/plain": new Blob([n10], { type: "text/plain" }) })]), n10;
      })), av(this, "getContent", (e11) => {
        let t11 = this.getPage(this.currentPageId);
        if (e11 && 0 === e11.length || (e11 || (e11 = this.selectedIds), 0 === e11.length && (e11 = Object.keys(t11.shapes)), 0 === e11.length)) return;
        let n10 = e11.map((e12) => t11.shapes[e12]).flatMap((e12) => {
          var n11;
          return [e12, ...(null != (n11 = e12.children) ? n11 : []).map((e13) => t11.shapes[e13])];
        }).map(oz), i10 = new Set(n10.map((e12) => e12.id));
        n10.forEach((e12) => {
          e12.parentId === this.currentPageId && (e12.parentId = "currentPageId");
        });
        let s10 = Object.values(t11.bindings).filter((e12) => {
          if (i10.has(e12.fromId) || i10.has(e12.toId)) return true;
          if (i10.has(e12.fromId)) {
            let t12 = n10.find((t13) => t13.id === e12.fromId).handles;
            t12 && Object.values(t12).forEach((t13) => {
              t13.bindingId === e12.id && (t13.bindingId = void 0);
            });
          }
          if (i10.has(e12.toId)) {
            let t12 = n10.find((t13) => t13.id === e12.toId).handles;
            t12 && Object.values(t12).forEach((t13) => {
              t13.bindingId === e12.id && (t13.bindingId = void 0);
            });
          }
          return false;
        }).map(oz), r10 = [...new Set(n10.map((e12) => {
          if (e12.assetId) return this.document.assets[e12.assetId];
        }).filter(Boolean).map(oz))];
        return { shapes: n10, bindings: s10, assets: r10 };
      }), av(this, "copyJson", (e11 = this.selectedIds) => {
        let t11 = this.getContent(e11);
        return t11 && oU.copyStringToClipboard(JSON.stringify(t11)), this;
      }), av(this, "exportJson", (e11 = this.selectedIds) => {
        let t11 = this.getContent(e11);
        if (t11) {
          let e12 = new Blob([JSON.stringify(t11)], { type: "application/json" }), n10 = URL.createObjectURL(e12), i10 = document.createElement("a");
          i10.href = n10, i10.download = "export.json", i10.click();
        }
        return this;
      }), av(this, "insertContent", (e11, t11 = {}) => this.setState((function(e12, t12, n10 = {}) {
        let { currentPageId: i10 } = e12, { point: s10, select: r10, overwrite: a10 } = n10, o10 = e12.document.pages[i10], l10 = { shapes: {}, bindings: {} }, d2 = {}, c2 = { shapes: {}, bindings: {} };
        if (a10) {
          for (let e13 of t12.shapes) l10.shapes[e13.id] = o10.shapes[e13.id], c2.shapes[e13.id] = e13;
          if (t12.bindings) for (let e13 of t12.bindings) l10.bindings[e13.id] = o10.bindings[e13.id], c2.bindings[e13.id] = e13;
          if (t12.assets) for (let e13 of t12.assets) d2[e13.id] = e13;
        } else {
          let n11 = {}, r11 = oU.getTopChildIndex(e12.state, i10), a11 = t12.shapes.sort((e13, t13) => e13.childIndex - t13.childIndex).map((e13) => {
            let t13 = te.uniqueId();
            return n11[e13.id] = t13, am(ag({}, te.deepClone(e13)), { id: t13 });
          }), o11 = /* @__PURE__ */ new Set();
          for (; a11.length > 0; ) {
            let e13 = a11.shift();
            if (!e13) break;
            if (o11.add(e13.id), "currentPageId" === e13.parentId) e13.parentId = i10, e13.childIndex = r11++;
            else {
              e13.parentId = n11[e13.parentId];
              let t13 = c2.shapes[e13.parentId];
              if (!t13) {
                o11.has(e13.id) && (e13.parentId = "currentPageId"), a11.push(e13);
                continue;
              }
              t13.children.push(e13.id);
            }
            e13.children && (e13.children = []), l10.shapes[e13.id] = void 0, c2.shapes[e13.id] = e13;
          }
          Object.values(c2.shapes).forEach((e13) => {
            e13.children && 0 === e13.children.length && (delete l10.shapes[e13.id], delete c2.shapes[e13.id]);
          }), t12.bindings && t12.bindings.forEach((e13) => {
            let t13 = te.uniqueId();
            n11[e13.id] = t13;
            let i11 = n11[e13.toId], s11 = n11[e13.fromId];
            if (!i11 || !s11) {
              if (s11) {
                let t14 = c2.shapes[s11].handles;
                t14 && Object.values(t14).forEach((t15) => {
                  t15.bindingId === e13.id && (t15.bindingId = void 0);
                });
              }
              if (i11) {
                let t14 = c2.shapes[i11].handles;
                t14 && Object.values(t14).forEach((t15) => {
                  t15.bindingId === e13.id && (t15.bindingId = void 0);
                });
              }
              return;
            }
            let r12 = c2.shapes[s11].handles;
            r12 && Object.values(r12).forEach((n12) => {
              n12.bindingId === e13.id && (n12.bindingId = t13);
            }), c2.shapes[i11].handles && Object.values(c2.shapes[i11].handles).forEach((n12) => {
              n12.bindingId === e13.id && (n12.bindingId = t13);
            });
            let a12 = am(ag({}, te.deepClone(e13)), { id: t13, toId: i11, fromId: s11 });
            l10.bindings[a12.id] = void 0, c2.bindings[a12.id] = a12;
          });
          let h3 = Object.values(c2.shapes);
          if (h3.length > 0) if (s10) {
            let e13 = te.getCommonBounds(h3.map((e14) => oU.getBounds(e14))), t13 = te.getBoundsCenter(e13);
            h3.forEach((e14) => {
              e14.point && (e14.point = rt.sub(s10, rt.sub(t13, e14.point)));
            });
          } else {
            let t13 = te.getCommonBounds(h3.map(oU.getBounds));
            if (!(te.boundsContain(e12.viewport, t13) || te.boundsCollide(e12.viewport, t13))) {
              let n12 = rt.toFixed(e12.getPagePoint(e12.centerPoint)), i11 = te.centerBounds(t13, n12), s11 = rt.sub(te.getBoundsCenter(i11), te.getBoundsCenter(t13));
              h3.forEach((e13) => {
                e13.point = rt.toFixed(rt.add(e13.point, s11));
              });
            }
          }
          if (t12.assets) for (let e13 of t12.assets) d2[e13.id] = e13;
        }
        let h2 = document.createElement("textarea");
        return Object.values(c2.shapes).forEach((e13) => {
          "text" in e13 && (h2.innerHTML = e13.text, e13.text = h2.value), "label" in e13 && (h2.innerHTML = e13.label, e13.label = h2.value);
        }), h2.remove(), { id: "insert", before: { document: { pages: { [i10]: l10 }, pageStates: { [i10]: { selectedIds: [...e12.selectedIds] } } } }, after: { document: { pages: { [i10]: c2 }, assets: d2, pageStates: { [i10]: { selectedIds: r10 ? Object.keys(c2.shapes) : [...e12.selectedIds] } } } } };
      })(this, e11, t11), "insert_content")), av(this, "getImage", (...e11) => ab(this, [...e11], function* (e12 = "png", t11 = {}) {
        let { ids: n10 = this.selectedIds.length ? this.selectedIds : Object.keys(this.page.shapes) } = t11, i10 = yield this.getSvg(n10, { includeFonts: "svg" !== e12 });
        if (!i10) return;
        if ("svg" === e12) return new Blob([oU.getSvgString(i10, 1)], { type: "image/svg+xml" });
        let s10 = yield oU.getImageForSvg(i10, e12, t11);
        if (s10) return s10;
      })), av(this, "copyImage", (...e11) => ab(this, [...e11], function* (e12 = "png", t11 = {}) {
        if ("svg" === e12) return void this.copySvg(t11.ids);
        if (!(navigator.clipboard && window.ClipboardItem)) return void console.warn("Sorry, your browser does not support copying images.");
        let n10 = yield this.getImage(e12, t11);
        n10 && navigator.clipboard.write([new ClipboardItem({ [n10.type]: n10 })]);
      })), av(this, "exportImage", (...e11) => ab(this, [...e11], function* (e12 = "png", t11 = {}) {
        var n10;
        let { pageId: i10 = this.currentPageId } = t11, s10 = yield this.getImage(e12, t11);
        if (!s10) return;
        let r10 = null != (n10 = this.document.pages[i10].name) ? n10 : "export";
        if (this.callbacks.onExport) this.callbacks.onExport(this, { name: r10, type: e12, blob: s10 });
        else {
          let t12 = URL.createObjectURL(s10), n11 = document.createElement("a");
          n11.href = t12, n11.download = `${r10}.${e12}`, n11.click();
        }
      })), av(this, "setCamera", (e11, t11, n10) => (this.updateViewport(e11, t11), this.patchState({ document: { pageStates: { [this.currentPageId]: { camera: { point: e11, zoom: t11 } } } } }, n10), this)), av(this, "resetCamera", () => this.setCamera(this.centerPoint, 1, "reset_camera")), av(this, "pan", (e11) => {
        let { camera: t11 } = this.pageState;
        return this.setCamera(rt.toFixed(rt.sub(t11.point, e11)), t11.zoom, "panned");
      }), av(this, "pinchZoom", (e11, t11, n10) => {
        let { camera: i10 } = this.pageState, s10 = rt.sub(i10.point, rt.div(t11, i10.zoom)), r10 = rt.sub(rt.div(e11, i10.zoom), s10), a10 = rt.sub(rt.div(e11, n10), s10);
        return this.setCamera(rt.toFixed(rt.add(s10, rt.sub(a10, r10))), n10, "pinch_zoomed");
      }), av(this, "zoomTo", (e11, t11 = this.centerPoint) => {
        let { zoom: n10, point: i10 } = this.camera, s10 = rt.sub(rt.div(t11, n10), i10), r10 = rt.sub(rt.div(t11, e11), i10);
        return this.setCamera(rt.toFixed(rt.add(i10, rt.sub(r10, s10))), e11, "zoomed_camera");
      }), av(this, "zoomIn", () => {
        let e11 = Math.round(100 * this.camera.zoom / 25), t11 = oU.getCameraZoom((e11 + 1) * 0.25);
        return this.zoomTo(t11);
      }), av(this, "zoomOut", () => {
        let e11 = Math.round(100 * this.camera.zoom / 25), t11 = oU.getCameraZoom((e11 - 1) * 0.25);
        return this.zoomTo(t11);
      }), av(this, "zoomToFit", () => {
        let { shapes: e11, pageState: { camera: t11 } } = this;
        if (0 === e11.length) return this;
        let { rendererBounds: n10 } = this, i10 = te.getCommonBounds(e11.map(oU.getBounds)), s10 = oU.getCameraZoom(Math.min((n10.width - 128) / i10.width, (n10.height - 128) / i10.height));
        s10 = t11.zoom === s10 || t11.zoom < 1 ? Math.min(1, s10) : s10;
        let r10 = (n10.width - i10.width * s10) / 2 / s10, a10 = (n10.height - i10.height * s10) / 2 / s10;
        return this.setCamera(rt.toFixed(rt.sub([r10, a10], [i10.minX, i10.minY])), s10, "zoomed_to_fit");
      }), av(this, "zoomToSelection", () => {
        if (0 === this.selectedIds.length) return this;
        let { rendererBounds: e11 } = this, t11 = oU.getSelectedBounds(this.state), n10 = oU.getCameraZoom(Math.min((e11.width - 128) / t11.width, (e11.height - 128) / t11.height));
        n10 = this.camera.zoom === n10 || this.camera.zoom < 1 ? Math.min(1, n10) : n10;
        let i10 = (e11.width - t11.width * n10) / 2 / n10, s10 = (e11.height - t11.height * n10) / 2 / n10;
        return this.setCamera(rt.toFixed(rt.sub([i10, s10], [t11.minX, t11.minY])), n10, "zoomed_to_selection");
      }), av(this, "zoomToContent", () => {
        let e11 = this.shapes, t11 = this.pageState;
        if (0 === e11.length) return this;
        let { rendererBounds: n10 } = this, { zoom: i10 } = t11.camera, s10 = te.getCommonBounds(e11.map(oU.getBounds)), r10 = (n10.width - s10.width * i10) / 2 / i10, a10 = (n10.height - s10.height * i10) / 2 / i10;
        return this.setCamera(rt.toFixed(rt.sub([r10, a10], [s10.minX, s10.minY])), this.camera.zoom, "zoomed_to_content");
      }), av(this, "resetZoom", () => this.zoomTo(1)), av(this, "zoomBy", te.throttle((e11, t11) => {
        let { zoom: n10 } = this.camera, i10 = oU.getCameraZoom(n10 - e11 * n10);
        return this.zoomTo(i10, t11);
      }, 16)), av(this, "clearSelectHistory", () => (this.selectHistory.pointer = 0, this.selectHistory.stack = [this.selectedIds], this)), av(this, "addToSelectHistory", (e11) => (this.selectHistory.pointer < this.selectHistory.stack.length && (this.selectHistory.stack = this.selectHistory.stack.slice(0, this.selectHistory.pointer + 1)), this.selectHistory.pointer++, this.selectHistory.stack.push(e11), this)), av(this, "setSelectedIds", (e11, t11 = false) => {
        let n10 = t11 ? [...this.pageState.selectedIds, ...e11] : [...e11];
        return this.patchState({ appState: { activeTool: "select" }, document: { pageStates: { [this.currentPageId]: { selectedIds: n10 } } } }, "selected");
      }), av(this, "undoSelect", () => (this.selectHistory.pointer > 0 && (this.selectHistory.pointer--, this.setSelectedIds(this.selectHistory.stack[this.selectHistory.pointer])), this)), av(this, "redoSelect", () => (this.selectHistory.pointer < this.selectHistory.stack.length - 1 && (this.selectHistory.pointer++, this.setSelectedIds(this.selectHistory.stack[this.selectHistory.pointer])), this)), av(this, "select", (...e11) => (e11.forEach((e12) => {
        if (!this.page.shapes[e12]) throw Error(`That shape does not exist on page ${this.currentPageId}`);
      }), this.setSelectedIds(e11), this.addToSelectHistory(e11), this)), av(this, "selectAll", (e11 = this.currentPageId) => (this.session || (this.setSelectedIds(Object.values(this.document.pages[e11].shapes).filter((t11) => t11.parentId === e11).map((e12) => e12.id)), this.addToSelectHistory(this.selectedIds), this.selectTool("select")), this)), av(this, "selectNone", () => (this.setSelectedIds([]), this.addToSelectHistory(this.selectedIds), this)), av(this, "startSession", (e11, ...t11) => {
        var n10, i10;
        if (this.readOnly && "brush" !== e11) return this;
        this.session && (oU.warn(`Already in a session! (${this.session.constructor.name})`), this.cancelSession());
        let s10 = dm[e11];
        this.session = new s10(this, ...t11);
        let r10 = this.session.start();
        return r10 && this.patchState(r10, `session:start_${this.session.constructor.name}`), null == (i10 = (n10 = this.callbacks).onSessionStart) || i10.call(n10, this, this.session.constructor.name), this;
      }), av(this, "updateSession", () => {
        let { session: e11 } = this;
        if (!e11) return this;
        let t11 = e11.update();
        return t11 ? this.patchState(t11, `session:${null == e11 ? void 0 : e11.constructor.name}`) : this;
      }), av(this, "cancelSession", () => {
        var e11, t11;
        let { session: n10 } = this;
        if (!n10) return this;
        this.session = void 0;
        let i10 = n10.cancel();
        return i10 && this.patchState(i10, `session:cancel:${n10.constructor.name}`), this.setEditingId(), null == (t11 = (e11 = this.callbacks).onSessionEnd) || t11.call(e11, this, n10.constructor.name), this;
      }), av(this, "completeSession", () => {
        var e11, t11, n10, i10, s10, r10, a10, o10, l10;
        let { session: d2 } = this;
        if (!d2) return this;
        this.session = void 0;
        let c2 = d2.complete();
        return void 0 === c2 ? (this.isCreating = false, this.patchState({ appState: { status: "idle" }, document: { pageStates: { [this.currentPageId]: { editingId: void 0, bindingId: void 0, hoveredId: void 0 } } } }, `session:complete:${d2.constructor.name}`)) : "after" in c2 ? (this.isCreating && (c2.before = { appState: am(ag({}, c2.before.appState), { status: "idle" }), document: { pages: { [this.currentPageId]: { shapes: Object.fromEntries(this.selectedIds.map((e12) => [e12, void 0])) } }, pageStates: { [this.currentPageId]: { selectedIds: [], editingId: null, bindingId: null, hoveredId: null } } } }, this.appState.isToolLocked && (((null == (n10 = null == (t11 = null == (e11 = c2.after) ? void 0 : e11.document) ? void 0 : t11.pageStates) ? void 0 : n10[this.currentPageId]) || {}).selectedIds = []), this.isCreating = false), c2.after.appState = am(ag({}, c2.after.appState), { status: "idle" }), c2.after.document = am(ag({}, c2.after.document), { pageStates: am(ag({}, null == (i10 = c2.after.document) ? void 0 : i10.pageStates), { [this.currentPageId]: am(ag({}, ((null == (s10 = c2.after.document) ? void 0 : s10.pageStates) || {})[this.currentPageId]), { editingId: null }) }) }), this.setState(c2, `session:complete:${d2.constructor.name}`)) : this.patchState(am(ag({}, c2), { appState: am(ag({}, c2.appState), { status: "idle" }), document: am(ag({}, c2.document), { pageStates: { [this.currentPageId]: am(ag({}, null == (a10 = null == (r10 = c2.document) ? void 0 : r10.pageStates) ? void 0 : a10[this.currentPageId]), { editingId: null }) } }) }), `session:complete:${d2.constructor.name}`), null == (l10 = (o10 = this.callbacks).onSessionEnd) || l10.call(o10, this, d2.constructor.name), this;
      }), av(this, "createShapes", (...e11) => 0 === e11.length ? this : this.create(e11.map((e12) => oU.getShapeUtil(e12.type).create(ag({ parentId: this.currentPageId }, e12))))), av(this, "updateShapes", (...e11) => {
        let t11 = this.document.pages[this.currentPageId].shapes, n10 = e11.filter((e12) => t11[e12.id]);
        return 0 === n10.length ? this : this.setState(de(this, n10, this.currentPageId), "updated_shapes");
      }), av(this, "create", (e11 = [], t11 = []) => 0 === e11.length ? this : this.setState(l5(this, e11, t11))), av(this, "patchCreate", (e11 = [], t11 = []) => 0 === e11.length ? this : this.patchState(l5(this, e11, t11).after)), av(this, "delete", (e11 = this.selectedIds) => {
        var t11, n10;
        if (0 === e11.length || this.session) return this;
        let i10 = l3(this, e11);
        if (this.callbacks.onAssetDelete && (null == (t11 = i10.before.document) ? void 0 : t11.assets) && (null == (n10 = i10.after.document) ? void 0 : n10.assets)) {
          let e12 = Object.keys(i10.before.document.assets).filter((e13) => !!i10.before.document.assets[e13]), t12 = Object.keys(i10.after.document.assets).filter((e13) => !!i10.after.document.assets[e13]);
          e12.filter((e13) => !t12.includes(e13)).forEach((e13) => this.callbacks.onAssetDelete(this, e13));
        }
        return this.setState(i10);
      }), av(this, "deleteAll", () => (this.selectAll(), this.delete(), this)), av(this, "style", (e11, t11 = this.selectedIds) => this.setState((function(e12, t12, n10) {
        let { currentPageId: i10, selectedIds: s10 } = e12, r10 = t12.flatMap((t13) => oU.getDocumentBranch(e12.state, t13, i10)).filter((t13) => !e12.getShape(t13).isLocked), a10 = {}, o10 = {};
        return r10.map((t13) => e12.getShape(t13)).filter((e13) => !e13.isLocked).forEach((t13) => {
          a10[t13.id] = { style: ag({}, Object.fromEntries(Object.keys(n10).map((e13) => [e13, t13.style[e13]]))) }, o10[t13.id] = { style: n10 }, "text" === t13.type && (a10[t13.id].point = t13.point, o10[t13.id].point = rt.toFixed(rt.add(t13.point, rt.sub(e12.getShapeUtil(t13).getCenter(t13), e12.getShapeUtil(t13).getCenter(am(ag({}, t13), { style: ag(ag({}, t13.style), n10) }))))));
        }), { id: "style", before: { document: { pages: { [i10]: { shapes: a10 } }, pageStates: { [i10]: { selectedIds: s10 } } }, appState: { currentStyle: ag({}, e12.appState.currentStyle) } }, after: { document: { pages: { [i10]: { shapes: o10 } }, pageStates: { [i10]: { selectedIds: t12 } } }, appState: { currentStyle: n10 } } };
      })(this, t11, e11))), av(this, "align", (e11, t11 = this.selectedIds) => t11.length < 2 ? this : this.setState((function(e12, t12, n10) {
        let { currentPageId: i10 } = e12, s10 = t12.map((t13) => e12.getShape(t13)), r10 = s10.map((e13) => ({ id: e13.id, point: [...e13.point], bounds: oU.getBounds(e13) })), a10 = te.getCommonBounds(r10.map(({ bounds: e13 }) => e13)), o10 = a10.minX + a10.width / 2, l10 = a10.minY + a10.height / 2, d2 = Object.fromEntries(r10.map(({ id: e13, point: t13, bounds: i11 }) => [e13, { prev: t13, next: { top: [t13[0], a10.minY], centerVertical: [t13[0], l10 - i11.height / 2], bottom: [t13[0], a10.maxY - i11.height], left: [a10.minX, t13[1]], centerHorizontal: [o10 - i11.width / 2, t13[1]], right: [a10.maxX - i11.width, t13[1]] }[n10] }])), { before: c2, after: h2 } = oU.mutateShapes(e12.state, t12, (e13) => d2[e13.id] ? { point: d2[e13.id].next } : e13, i10, false);
        return s10.forEach((t13) => {
          if ("group" === t13.type) {
            let n11 = rt.sub(h2[t13.id].point, c2[t13.id].point);
            t13.children.forEach((t14) => {
              let i11 = e12.getShape(t14);
              c2[i11.id] = { point: i11.point }, h2[i11.id] = { point: rt.add(i11.point, n11) };
            }), delete c2[t13.id], delete h2[t13.id];
          }
        }), { id: "align", before: { document: { pages: { [i10]: { shapes: c2 } }, pageStates: { [i10]: { selectedIds: t12 } } } }, after: { document: { pages: { [i10]: { shapes: h2 } }, pageStates: { [i10]: { selectedIds: t12 } } } } };
      })(this, t11, e11))), av(this, "distribute", (e11, t11 = this.selectedIds) => t11.length < 3 ? this : this.setState((function(e12, t12, n10) {
        let { currentPageId: i10 } = e12, s10 = t12.map((t13) => e12.getShape(t13)), r10 = Object.fromEntries((function(e13, t13) {
          let n11 = e13.map((e14) => {
            let t14 = oU.getShapeUtil(e14);
            return { id: e14.id, point: [...e14.point], bounds: t14.getBounds(e14), center: t14.getCenter(e14) };
          }), i11 = n11.length, s11 = te.getCommonBounds(n11.map(({ bounds: e14 }) => e14)), r11 = [];
          switch (t13) {
            case "horizontal": {
              let e14 = n11.reduce((e15, t14) => e15 + t14.bounds.width, 0);
              if (e14 > s11.width) {
                let e15 = n11.sort((e16, t15) => e16.bounds.minX - t15.bounds.minX)[0], t14 = n11.sort((e16, t15) => t15.bounds.maxX - e16.bounds.maxX)[0], s12 = n11.filter((n12) => n12 !== e15 && n12 !== t14).sort((e16, t15) => e16.center[0] - t15.center[0]), a11 = (t14.center[0] - e15.center[0]) / (i11 - 1), o11 = e15.center[0] + a11;
                s12.forEach(({ id: e16, point: t15, bounds: n12 }, i12) => {
                  r11.push({ id: e16, prev: t15, next: [o11 + a11 * i12 - n12.width / 2, n12.minY] });
                });
              } else {
                let t14 = n11.sort((e15, t15) => e15.center[0] - t15.center[0]), a11 = s11.minX, o11 = (s11.width - e14) / (i11 - 1);
                t14.forEach(({ id: e15, point: t15, bounds: n12 }) => {
                  r11.push({ id: e15, prev: t15, next: [a11, n12.minY] }), a11 += n12.width + o11;
                });
              }
              break;
            }
            case "vertical": {
              let e14 = n11.reduce((e15, t14) => e15 + t14.bounds.height, 0);
              if (e14 > s11.height) {
                let e15 = n11.sort((e16, t15) => e16.bounds.minY - t15.bounds.minY)[0], t14 = n11.sort((e16, t15) => t15.bounds.maxY - e16.bounds.maxY)[0], s12 = n11.filter((n12) => n12 !== e15 && n12 !== t14).sort((e16, t15) => e16.center[1] - t15.center[1]), a11 = (t14.center[1] - e15.center[1]) / (i11 - 1), o11 = e15.center[1] + a11;
                s12.forEach(({ id: e16, point: t15, bounds: n12 }, i12) => {
                  r11.push({ id: e16, prev: t15, next: [n12.minX, o11 + a11 * i12 - n12.height / 2] });
                });
              } else {
                let t14 = n11.sort((e15, t15) => e15.center[1] - t15.center[1]), a11 = s11.minY, o11 = (s11.height - e14) / (i11 - 1);
                t14.forEach(({ id: e15, point: t15, bounds: n12 }) => {
                  r11.push({ id: e15, prev: t15, next: [n12.minX, a11] }), a11 += n12.height + o11;
                });
              }
            }
          }
          return r11;
        })(s10, n10).map((e13) => [e13.id, e13])), { before: a10, after: o10 } = oU.mutateShapes(e12.state, t12.filter((e13) => void 0 !== r10[e13]), (e13) => {
          var t13;
          return { point: null == (t13 = r10[e13.id]) ? void 0 : t13.next };
        }, i10);
        return s10.forEach((t13) => {
          if ("group" === t13.type) {
            let n11 = rt.sub(o10[t13.id].point, a10[t13.id].point);
            t13.children.forEach((t14) => {
              let i11 = e12.getShape(t14);
              a10[i11.id] = { point: i11.point }, o10[i11.id] = { point: rt.add(i11.point, n11) };
            }), delete a10[t13.id], delete o10[t13.id];
          }
        }), { id: "distribute", before: { document: { pages: { [i10]: { shapes: a10 } }, pageStates: { [i10]: { selectedIds: t12 } } } }, after: { document: { pages: { [i10]: { shapes: o10 } }, pageStates: { [i10]: { selectedIds: t12 } } } } };
      })(this, t11, e11))), av(this, "stretch", (e11, t11 = this.selectedIds) => t11.length < 2 ? this : this.setState((function(e12, t12, n10) {
        let { currentPageId: i10, selectedIds: s10 } = e12, r10 = t12.map((t13) => e12.getShape(t13)), a10 = r10.map((e13) => oU.getBounds(e13)), o10 = te.getCommonBounds(a10), l10 = t12.flatMap((t13) => {
          let n11 = e12.getShape(t13);
          return n11.children ? n11.children : n11.id;
        }).filter((t13) => !e12.getShape(t13).isLocked), { before: d2, after: c2 } = oU.mutateShapes(e12.state, l10, (e13) => {
          let t13 = oU.getBounds(e13);
          switch (n10) {
            case "horizontal": {
              let n11 = am(ag({}, t13), { minX: o10.minX, maxX: o10.maxX, width: o10.width });
              return oU.getShapeUtil(e13).transformSingle(e13, n11, { type: e6.TopLeft, scaleX: n11.width / t13.width, scaleY: 1, initialShape: e13, transformOrigin: [0.5, 0.5] });
            }
            case "vertical": {
              let n11 = am(ag({}, t13), { minY: o10.minY, maxY: o10.maxY, height: o10.height });
              return oU.getShapeUtil(e13).transformSingle(e13, n11, { type: e6.TopLeft, scaleX: 1, scaleY: n11.height / t13.height, initialShape: e13, transformOrigin: [0.5, 0.5] });
            }
          }
        }, i10);
        return r10.forEach((e13) => {
          "group" === e13.type && (delete d2[e13.id], delete c2[e13.id]);
        }), { id: "stretch", before: { document: { pages: { [i10]: { shapes: d2 } }, pageStates: { [i10]: { selectedIds: s10 } } } }, after: { document: { pages: { [i10]: { shapes: c2 } }, pageStates: { [i10]: { selectedIds: t12 } } } } };
      })(this, t11, e11))), av(this, "flipHorizontal", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l8(this, e11, "horizontal"))), av(this, "flipVertical", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l8(this, e11, "vertical"))), av(this, "moveToPage", (e11, t11 = this.currentPageId, n10 = this.selectedIds) => {
        if (0 === n10.length) return this;
        let { rendererBounds: i10 } = this;
        return this.setState((function(e12, t12, n11, i11, s10) {
          let { page: r10 } = e12, a10 = { shapes: {}, bindings: {} }, o10 = { shapes: {}, bindings: {} }, l10 = { shapes: {}, bindings: {} }, d2 = { shapes: {}, bindings: {} }, c2 = /* @__PURE__ */ new Set(), h2 = /* @__PURE__ */ new Set();
          t12.map((t13) => e12.getShape(t13, i11)).filter((e13) => !e13.isLocked).forEach((t13) => {
            c2.add(t13.id), h2.add(t13), void 0 !== t13.children && t13.children.forEach((t14) => {
              c2.add(t14), h2.add(e12.getShape(t14, i11));
            });
          });
          let u2 = oU.getTopChildIndex(e12.state, s10), p2 = Array.from(h2.values());
          p2.forEach((t13, n12) => {
            if (a10.shapes[t13.id] = t13, o10.shapes[t13.id] = void 0, l10.shapes[t13.id] = void 0, d2.shapes[t13.id] = t13, !c2.has(t13.parentId) && (d2.shapes[t13.id] = am(ag({}, t13), { parentId: s10, childIndex: u2 + n12 }), t13.parentId !== i11)) {
              let n13 = e12.getShape(t13.parentId, i11);
              a10.shapes[n13.id] = { children: n13.children }, o10.shapes[n13.id] = { children: n13.children.filter((e13) => e13 !== t13.id) };
            }
          }), Object.values(r10.bindings).filter((e13) => c2.has(e13.fromId) || c2.has(e13.toId)).forEach((t13) => {
            a10.bindings[t13.id] = t13, o10.bindings[t13.id] = void 0;
            let n12 = e12.getShape(t13.fromId, i11);
            if (c2.has(t13.fromId) && c2.has(t13.toId)) l10.bindings[t13.id] = void 0, d2.bindings[t13.id] = t13;
            else if (c2.has(t13.fromId)) {
              let s11 = e12.getShape(t13.fromId, i11), r11 = Object.values(n12.handles).find((e13) => e13.bindingId === t13.id).id, a11 = d2.shapes[s11.id];
              a11.handles = am(ag({}, a11.handles), { [r11]: am(ag({}, a11.handles[r11]), { bindingId: void 0 }) });
            } else {
              let s11 = e12.getShape(t13.fromId, i11), r11 = Object.values(n12.handles).find((e13) => e13.bindingId === t13.id);
              a10.shapes[s11.id] = { handles: { [r11.id]: { bindingId: t13.id } } }, o10.shapes[s11.id] = { handles: { [r11.id]: { bindingId: void 0 } } };
            }
          });
          let g2 = e12.state.document.pageStates[s10], m2 = te.getCommonBounds(p2.map((e13) => oU.getBounds(e13))), f2 = oU.getCameraZoom(n11.width < n11.height ? (n11.width - 128) / m2.width : (n11.height - 128) / m2.height), v2 = (n11.width - m2.width * f2) / 2 / f2, b2 = (n11.height - m2.height * f2) / 2 / f2, y2 = rt.toFixed(rt.add([-m2.minX, -m2.minY], [v2, b2]));
          return { id: "move_to_page", before: { appState: { currentPageId: i11 }, document: { pages: { [i11]: a10, [s10]: l10 }, pageStates: { [i11]: { selectedIds: t12 }, [s10]: { selectedIds: g2.selectedIds, camera: g2.camera } } } }, after: { appState: { currentPageId: s10 }, document: { pages: { [i11]: o10, [s10]: d2 }, pageStates: { [i11]: { selectedIds: [] }, [s10]: { selectedIds: t12, camera: { zoom: f2, point: y2 } } } } } };
        })(this, n10, i10, t11, e11)), this;
      }), av(this, "moveToBack", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l6(this, e11, "toBack"))), av(this, "moveBackward", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l6(this, e11, "backward"))), av(this, "moveForward", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l6(this, e11, "forward"))), av(this, "moveToFront", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l6(this, e11, "toFront"))), av(this, "nudge", (e11, t11 = false, n10 = this.selectedIds) => {
        if (0 === n10.length) return this;
        let i10 = t11 ? this.settings.showGrid ? 4 * this.currentGrid : 10 : this.settings.showGrid ? this.currentGrid : 1;
        return this.setState((function(e12, t12, n11) {
          let { currentPageId: i11, selectedIds: s10 } = e12;
          e12.rotationInfo.selectedIds = [...s10];
          let r10 = { shapes: {}, bindings: {} }, a10 = { shapes: {}, bindings: {} }, o10 = t12.flatMap((t13) => {
            let n12 = e12.getShape(t13);
            return n12.children ? n12.children : n12.id;
          }).filter((t13) => !e12.getShape(t13).isLocked), l10 = oU.mutateShapes(e12.state, o10, (e13) => ({ point: rt.toFixed(rt.add(e13.point, n11)) }), i11);
          return r10.shapes = l10.before, a10.shapes = l10.after, oU.getBindings(e12.state, i11).filter((e13) => t12.includes(e13.fromId) && !t12.includes(e13.toId)).forEach((t13) => {
            for (let n12 of (r10.bindings[t13.id] = t13, a10.bindings[t13.id] = void 0, [t13.toId, t13.fromId])) {
              let i12 = e12.getShape(n12);
              i12.handles && Object.values(i12.handles).filter((e13) => e13.bindingId === t13.id).forEach((e13) => {
                var i13, s11;
                r10.shapes[n12] = am(ag({}, r10.shapes[n12]), { handles: am(ag({}, null == (i13 = r10.shapes[n12]) ? void 0 : i13.handles), { [e13.id]: { bindingId: t13.id } }) }), a10.shapes[n12] = am(ag({}, a10.shapes[n12]), { handles: am(ag({}, null == (s11 = a10.shapes[n12]) ? void 0 : s11.handles), { [e13.id]: { bindingId: void 0 } }) });
              });
            }
          }), { id: "translate", before: { document: { pages: { [i11]: r10 }, pageStates: { [i11]: { selectedIds: t12 } } } }, after: { document: { pages: { [i11]: a10 }, pageStates: { [i11]: { selectedIds: t12 } } } } };
        })(this, n10, rt.mul(e11, i10)));
      }), av(this, "duplicate", (e11 = this.selectedIds, t11) => this.readOnly || 0 === e11.length ? this : this.setState((function(e12, t12, n10) {
        let { selectedIds: i10, currentPageId: s10, page: r10, shapes: a10 } = e12, o10 = { shapes: {}, bindings: {} }, l10 = { shapes: {}, bindings: {} }, d2 = {}, c2 = t12.map((t13) => e12.getShape(t13)).filter((e13) => !t12.includes(e13.parentId));
        c2.forEach((t13) => {
          let n11 = te.uniqueId();
          if (o10.shapes[n11] = void 0, l10.shapes[n11] = am(ag({}, te.deepClone(t13)), { id: n11, childIndex: oU.getChildIndexAbove(e12.state, t13.id, s10) }), t13.children && (l10.shapes[n11].children = []), t13.parentId !== s10) {
            let i11 = e12.getShape(t13.parentId);
            o10.shapes[i11.id] = am(ag({}, o10.shapes[i11.id]), { children: i11.children }), l10.shapes[i11.id] = am(ag({}, l10.shapes[i11.id]), { children: [...(l10.shapes[i11.id] || i11).children, n11] });
          }
          d2[t13.id] = n11;
        }), c2.forEach((t13) => {
          t13.children && t13.children.forEach((n11) => {
            var i11, r11;
            let a11 = e12.getShape(n11), c3 = te.uniqueId(), h3 = d2[t13.id];
            o10.shapes[c3] = void 0, l10.shapes[c3] = am(ag({}, te.deepClone(a11)), { id: c3, parentId: h3, childIndex: oU.getChildIndexAbove(e12.state, a11.id, s10) }), d2[n11] = c3, null == (r11 = null == (i11 = l10.shapes[d2[t13.id]]) ? void 0 : i11.children) || r11.push(c3);
          });
        });
        let h2 = new Set(Object.keys(d2));
        Object.values(r10.bindings).filter((e13) => h2.has(e13.fromId) || h2.has(e13.toId)).forEach((e13) => {
          if (h2.has(e13.fromId)) if (h2.has(e13.toId)) {
            let t13 = te.uniqueId(), n11 = am(ag({}, te.deepClone(e13)), { id: t13, fromId: d2[e13.fromId], toId: d2[e13.toId] });
            o10.bindings[t13] = void 0, l10.bindings[t13] = n11, Object.values(l10.shapes[n11.fromId].handles).forEach((n12) => {
              n12.bindingId === e13.id && (n12.bindingId = t13);
            });
          } else Object.values(l10.shapes[d2[e13.fromId]].handles).forEach((t13) => {
            t13.bindingId === e13.id && (t13.bindingId = void 0);
          });
        });
        let u2 = Object.values(l10.shapes);
        if (n10) {
          let e13 = te.getCommonBounds(u2.map((e14) => oU.getBounds(e14))), t13 = te.getBoundsCenter(e13);
          u2.forEach((e14) => {
            e14.point && (e14.point = rt.sub(n10, rt.sub(t13, e14.point)));
          });
        } else {
          let e13 = [16, 16];
          u2.forEach((t13) => {
            t13.point && (t13.point = rt.add(t13.point, e13));
          });
        }
        return u2.forEach((e13) => {
          e13.isLocked && (e13.isLocked = false);
        }), { id: "duplicate", before: { document: { pages: { [s10]: o10 }, pageStates: { [s10]: { selectedIds: i10 } } } }, after: { document: { pages: { [s10]: l10 }, pageStates: { [s10]: { selectedIds: Array.from(h2.values()).map((e13) => d2[e13]) } } } } };
      })(this, e11, t11))), av(this, "resetBounds", (e11 = this.selectedIds) => {
        let t11 = l4(this, e11, this.currentPageId);
        return this.setState(l4(this, e11, this.currentPageId), t11.id);
      }), av(this, "toggleHidden", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l7(this, e11, "isHidden"))), av(this, "toggleLocked", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l7(this, e11, "isLocked"))), av(this, "toggleAspectRatioLocked", (e11 = this.selectedIds) => 0 === e11.length ? this : this.setState(l7(this, e11, "isAspectRatioLocked"))), av(this, "toggleDecoration", (e11, t11 = this.selectedIds) => 0 === t11.length || "start" !== e11 && "end" !== e11 ? this : this.setState((function(e12, t12, n10) {
        let { currentPageId: i10, selectedIds: s10 } = e12;
        return { id: "toggle_decorations", before: { document: { pages: { [i10]: { shapes: Object.fromEntries(t12.map((t13) => {
          var i11;
          return [t13, { decorations: { [n10]: null == (i11 = e12.getShape(t13).decorations) ? void 0 : i11[n10] } }];
        })) } }, pageStates: { [i10]: { selectedIds: s10 } } } }, after: { document: { pages: { [i10]: { shapes: Object.fromEntries(t12.filter((t13) => !e12.getShape(t13).isLocked).map((t13) => {
          var i11;
          return [t13, { decorations: { [n10]: (null == (i11 = e12.getShape(t13).decorations) ? void 0 : i11[n10]) ? void 0 : "arrow" } }];
        })) } }, pageStates: { [i10]: { selectedIds: t12 } } } } };
      })(this, t11, e11))), av(this, "setShapeProps", (e11, t11 = this.selectedIds) => this.setState((function(e12, t12, n10) {
        let { currentPageId: i10, selectedIds: s10 } = e12, r10 = t12.map((t13) => e12.getShape(t13)).filter((e13) => !!n10.isLocked || !e13.isLocked), a10 = {}, o10 = {}, l10 = Object.keys(n10);
        return r10.forEach((e13) => {
          a10[e13.id] = Object.fromEntries(l10.map((t13) => [t13, e13[t13]])), o10[e13.id] = n10;
        }), { id: "set_props", before: { document: { pages: { [i10]: { shapes: a10 } }, pageStates: { [i10]: { selectedIds: s10 } } } }, after: { document: { pages: { [i10]: { shapes: o10 } }, pageStates: { [i10]: { selectedIds: s10 } } } } };
      })(this, t11, e11))), av(this, "rotate", (e11 = -0.5 * Math.PI, t11 = this.selectedIds) => {
        if (0 === t11.length) return this;
        let n10 = (function(e12, t12, n11 = -l9 / 4) {
          let { currentPageId: i10 } = e12, s10 = {}, r10 = {}, a10 = t12.flatMap((t13) => {
            let n12 = e12.getShape(t13);
            return n12.children ? n12.children.map((t14) => e12.getShape(t14)) : n12;
          }).filter((e13) => !e13.isLocked), o10 = te.getBoundsCenter(te.getCommonBounds(a10.map((e13) => oU.getBounds(e13))));
          return a10.forEach((e13) => {
            let t13 = oU.getRotatedShapeMutation(e13, oU.getCenter(e13), o10, n11);
            t13 && (s10[e13.id] = oU.getBeforeShape(e13, t13), r10[e13.id] = t13);
          }), { id: "rotate", before: { document: { pages: { [i10]: { shapes: s10 } }, pageStates: { [i10]: { selectedIds: t12 } } } }, after: { document: { pages: { [i10]: { shapes: r10 } }, pageStates: { [i10]: { selectedIds: t12 } } } } };
        })(this, t11, e11);
        return n10 ? this.setState(n10) : this;
      }), av(this, "group", (e11 = this.selectedIds, t11 = te.uniqueId(), n10 = this.currentPageId) => {
        if (this.readOnly) return this;
        if (1 === e11.length && "group" === this.getShape(e11[0], n10).type) return this.ungroup(e11, n10);
        if (e11.length < 2) return this;
        let i10 = (function(e12, t12, n11, i11) {
          var s10, r10;
          if (t12.length < 2) return;
          let a10 = {}, o10 = {}, l10 = {}, d2 = {}, c2 = [...t12], h2 = [], u2 = [], p2 = [];
          for (let n12 of t12) {
            let t13 = e12.getShape(n12);
            if (!t13.isLocked) if (void 0 === t13.children) h2.push(t13);
            else {
              let n13 = t13.children.filter((t14) => !e12.getShape(t14).isLocked);
              p2.push(t13), c2.push(...n13), h2.push(...n13.map((t14) => e12.getShape(t14)).filter(Boolean));
            }
          }
          if (h2.every((e13) => e13.parentId === h2[0].parentId) && h2[0].parentId !== i11 && (null == (s10 = e12.getShape(h2[0].parentId).children) ? void 0 : s10.length) === c2.length) return;
          let g2 = oU.flattenPage(e12.state, i11), m2 = Object.fromEntries(h2.map((e13) => [e13.id, g2.indexOf(e13)])), f2 = h2.sort((e13, t13) => m2[e13.id] - m2[t13.id]), v2 = (f2.filter((e13) => e13.parentId === i11)[0] || f2[0]).childIndex, b2 = te.getCommonBounds(h2.map((e13) => oU.getBounds(e13)));
          for (a10[n11] = void 0, o10[n11] = oU.getShapeUtil("group").create({ id: n11, childIndex: v2, parentId: i11, point: [b2.minX, b2.minY], size: [b2.width, b2.height], children: f2.map((e13) => e13.id) }), f2.forEach((t13, s11) => {
            if (t13.parentId !== i11) {
              let n12 = e12.getShape(t13.parentId);
              p2.push(n12);
            }
            a10[t13.id] = am(ag({}, a10[t13.id]), { parentId: t13.parentId, childIndex: t13.childIndex }), o10[t13.id] = am(ag({}, o10[t13.id]), { parentId: n11, childIndex: s11 + 1 });
          }); p2.length > 0; ) {
            let t13 = p2.pop();
            if (!t13) break;
            let n12 = ((null == (r10 = a10[t13.id]) ? void 0 : r10.children) || t13.children).filter((e13) => e13 && !(c2.includes(e13) || u2.includes(e13)));
            0 === n12.length ? (a10[t13.id] = t13, o10[t13.id] = void 0, t13.parentId !== i11 && (u2.push(t13.id), p2.push(e12.getShape(t13.parentId)))) : (a10[t13.id] = am(ag({}, a10[t13.id]), { children: t13.children }), o10[t13.id] = am(ag({}, o10[t13.id]), { children: n12 }));
          }
          let { bindings: y2 } = e12, S2 = new Set(u2);
          return y2.forEach((t13) => {
            for (let n12 of [t13.toId, t13.fromId]) if (S2.has(n12)) {
              l10[t13.id] = t13, d2[t13.id] = void 0;
              let i12 = e12.getShape(n12);
              i12.handles && Object.values(i12.handles).filter((e13) => e13.bindingId === t13.id).forEach((e13) => {
                var i13, s11;
                a10[n12] = am(ag({}, a10[n12]), { handles: am(ag({}, null == (i13 = a10[n12]) ? void 0 : i13.handles), { [e13.id]: { bindingId: t13.id } }) }), u2.includes(n12) || (o10[n12] = am(ag({}, o10[n12]), { handles: am(ag({}, null == (s11 = o10[n12]) ? void 0 : s11.handles), { [e13.id]: { bindingId: void 0 } }) }));
              });
            }
          }), { id: "group", before: { document: { pages: { [i11]: { shapes: a10, bindings: l10 } }, pageStates: { [i11]: { selectedIds: t12 } } } }, after: { document: { pages: { [i11]: { shapes: o10, bindings: l10 } }, pageStates: { [i11]: { selectedIds: [n11] } } } } };
        })(this, e11, t11, n10);
        return i10 ? this.setState(i10) : this;
      }), av(this, "ungroup", (e11 = this.selectedIds, t11 = this.currentPageId) => {
        if (this.readOnly) return this;
        let n10 = e11.map((e12) => this.getShape(e12, t11)).filter((e12) => "group" === e12.type);
        if (0 === n10.length) return this;
        let i10 = (function(e12, t12, n11, i11) {
          let { bindings: s10 } = e12, r10 = {}, a10 = {}, o10 = {}, l10 = {}, d2 = t12.filter((e13) => !n11.find((t13) => t13.id === e13));
          return n11.filter((e13) => !e13.isLocked).forEach((t13) => {
            let n12 = [], c2 = [];
            r10[t13.id] = t13, a10[t13.id] = void 0, t13.children.forEach((t14) => {
              d2.push(t14);
              let s11 = e12.getShape(t14, i11);
              n12.push(s11);
            });
            let h2 = t13.childIndex, u2 = (oU.getChildIndexAbove(e12.state, t13.id, i11) - h2) / n12.length;
            n12.sort((e13, t14) => e13.childIndex - t14.childIndex).forEach((e13, t14) => {
              r10[e13.id] = { parentId: e13.parentId, childIndex: e13.childIndex }, a10[e13.id] = { parentId: i11, childIndex: h2 + u2 * t14 };
            }), s10.filter((e13) => e13.toId === t13.id || e13.fromId === t13.id).forEach((t14) => {
              for (let n13 of [t14.toId, t14.fromId]) if (void 0 === a10[n13]) {
                o10[t14.id] = t14, l10[t14.id] = void 0;
                let s11 = e12.getShape(n13, i11);
                s11.handles && Object.values(s11.handles).filter((e13) => e13.bindingId === t14.id).forEach((e13) => {
                  var i12, s12;
                  r10[n13] = am(ag({}, r10[n13]), { handles: am(ag({}, null == (i12 = r10[n13]) ? void 0 : i12.handles), { [e13.id]: { bindingId: t14.id } }) }), c2.includes(n13) || (a10[n13] = am(ag({}, a10[n13]), { handles: am(ag({}, null == (s12 = a10[n13]) ? void 0 : s12.handles), { [e13.id]: { bindingId: void 0 } }) }));
                });
              }
            });
          }), { id: "ungroup", before: { document: { pages: { [i11]: { shapes: r10, bindings: o10 } }, pageStates: { [i11]: { selectedIds: t12 } } } }, after: { document: { pages: { [i11]: { shapes: a10, bindings: o10 } }, pageStates: { [i11]: { selectedIds: d2 } } } } };
        })(this, e11, n10, t11);
        return i10 ? this.setState(i10) : this;
      }), av(this, "cancel", () => {
        var e11, t11;
        return null == (t11 = (e11 = this.currentTool).onCancel) || t11.call(e11), this;
      }), av(this, "addMediaFromFiles", (e11, ...t11) => ab(this, [e11, ...t11], function* (e12, t12 = this.centerPoint) {
        this.setIsLoading(true);
        let n10 = [], i10 = this.getPagePoint(t12);
        for (let i11 of e12) {
          let e13 = te.uniqueId(), s10 = i11.name.match(/\.[0-9a-z]+$/i);
          if (!s10) throw Error("No extension");
          let r10 = a4.includes(s10[0].toLowerCase()), a10 = a9.includes(s10[0].toLowerCase());
          if (!(r10 || a10)) throw Error("Wrong extension");
          let o10 = r10 ? "image" : "video", l10 = r10 ? "image" : "video", d2;
          try {
            if (this.callbacks.onAssetCreate) {
              let t13 = yield this.callbacks.onAssetCreate(this, i11, e13);
              if (!t13) throw Error("Asset creation callback returned false");
              d2 = t13;
            } else d2 = yield dc(i11);
            if ("string" == typeof d2) {
              let a11 = [0, 0];
              if (r10) {
                if (".svg" == s10[0]) {
                  let e14, t13 = yield dh(i11), n11 = this.getViewboxFromSVG(t13);
                  n11 && (e14 = n11.split(" "), a11[0] = parseFloat(e14[2]), a11[1] = parseFloat(e14[3]));
                }
                rt.isEqual(a11, [0, 0]) && (a11 = yield du(d2));
              } else a11 = yield dp(d2);
              let c2 = Object.values(this.document.assets).find((e14) => e14.type === l10 && e14.src === d2), h2;
              if (c2) h2 = c2.id;
              else {
                let t13 = { id: h2 = e13, type: l10, name: i11.name, src: d2, size: a11 };
                this.patchState({ document: { assets: { [h2]: t13 } } });
              }
              n10.push(this.getImageOrVideoShapeAtPoint(e13, o10, t12, a11, h2));
            }
          } catch (e14) {
            console.warn(e14);
          }
        }
        if (n10.length) {
          let e13 = rt.add(i10, [0, 0]);
          n10.forEach((t14, n11) => {
            let i11 = oU.getBounds(t14);
            0 === n11 && (e13[0] -= i11.width / 2, e13[1] -= i11.height / 2), t14.point = [...e13], e13[0] += i11.width;
          });
          let t13 = te.getCommonBounds(n10.map(oU.getBounds));
          this.createShapes(...n10), te.boundsContain(this.viewport, t13) || (this.zoomToSelection(), this.zoom > 1 && this.resetZoom());
        }
        return this.setIsLoading(false), this;
      })), av(this, "getViewboxFromSVG", (e11) => {
        if ("string" == typeof e11) {
          let t11 = e11.match(/.*?viewBox=["'](-?[\d.]+[, ]+-?[\d.]+[, ][\d.]+[, ][\d.]+)["']/);
          return t11 && t11.length >= 2 ? t11[1] : null;
        }
        return this.setIsLoading(false), null;
      }), av(this, "onKeyDown", (e11, t11, n10) => {
        var i10, s10;
        switch (n10.key) {
          case "/":
            if ("idle" === this.status && !this.pageState.editingId) {
              let { shiftKey: e12, metaKey: n11, altKey: i11, ctrlKey: s11, spaceKey: r10 } = this;
              this.onPointerDown({ target: "canvas", pointerId: 0, origin: t11.point, point: t11.point, delta: [0, 0], pressure: 0.5, shiftKey: e12, ctrlKey: s11, metaKey: n11, altKey: i11, spaceKey: r10 }, { shiftKey: e12, altKey: i11, ctrlKey: s11, pointerId: 0, clientX: t11.point[0], clientY: t11.point[1] });
            }
            break;
          case "Escape":
            this.cancel();
            break;
          case "Meta":
            this.metaKey = true;
            break;
          case "Alt":
            this.altKey = true;
            break;
          case "Control":
            this.ctrlKey = true;
            break;
          case " ":
            this.isForcePanning = true, this.spaceKey = true;
        }
        return null == (s10 = (i10 = this.currentTool).onKeyDown) || s10.call(i10, e11, t11, n10), this;
      }), av(this, "onKeyUp", (e11, t11, n10) => {
        var i10, s10;
        if (t11) {
          switch (n10.key) {
            case "/": {
              let { currentPoint: e12, shiftKey: t12, metaKey: n11, altKey: i11, ctrlKey: s11, spaceKey: r10 } = this;
              this.onPointerUp({ target: "canvas", pointerId: 0, origin: e12, point: e12, delta: [0, 0], pressure: 0.5, shiftKey: t12, ctrlKey: s11, metaKey: n11, altKey: i11, spaceKey: r10 }, { shiftKey: t12, altKey: i11, ctrlKey: s11, pointerId: 0, clientX: e12[0], clientY: e12[1] });
              break;
            }
            case "Meta":
              this.metaKey = false;
              break;
            case "Alt":
              this.altKey = false;
              break;
            case "Control":
              this.ctrlKey = false;
              break;
            case " ":
              this.isForcePanning = false, this.spaceKey = false;
          }
          null == (s10 = (i10 = this.currentTool).onKeyUp) || s10.call(i10, e11, t11, n10);
        }
      }), av(this, "refreshBoundingBoxes", () => {
        let e11 = this.shapes.map((e12) => [e12.id, ag({ point: [...e12.point] }, "label" in e12 && { label: "" })]), t11 = this.shapes.map((e12) => [e12.id, ag({ point: [...e12.point] }, "label" in e12 && { label: e12.label })]);
        oa(), this.patchState({ document: { pages: { [this.currentPageId]: { shapes: Object.fromEntries(e11) } } } }), this.patchState({ document: { pages: { [this.currentPageId]: { shapes: Object.fromEntries(t11) } } } });
      }), av(this, "onDragOver", (e11) => {
        e11.preventDefault();
      }), av(this, "onDrop", (e11) => ab(this, null, function* () {
        var t11;
        return e11.preventDefault(), this.disableAssets || (null == (t11 = e11.dataTransfer.files) ? void 0 : t11.length) && this.addMediaFromFiles(Object.values(e11.dataTransfer.files), [e11.clientX, e11.clientY]), this;
      })), av(this, "onPinchStart", (e11, t11) => {
        var n10, i10;
        null == (i10 = (n10 = this.currentTool).onPinchStart) || i10.call(n10, e11, t11);
      }), av(this, "onPinchEnd", (e11, t11) => {
        var n10, i10;
        return null == (i10 = (n10 = this.currentTool).onPinchEnd) ? void 0 : i10.call(n10, e11, t11);
      }), av(this, "onPinch", (e11, t11) => {
        var n10, i10;
        return null == (i10 = (n10 = this.currentTool).onPinch) ? void 0 : i10.call(n10, e11, t11);
      }), av(this, "onPan", (e11, t11) => {
        if ("pinching" === this.appState.status) return;
        let n10 = rt.div(e11.delta, this.camera.zoom), i10 = this.camera.point, s10 = rt.sub(i10, n10);
        rt.isEqual(s10, i10) || (this.pan(n10), this.isForcePanning || this.onPointerMove(e11, t11), a6 && this.isForcePanning && this.preventPaste());
      }), av(this, "onZoom", (e11, t11) => {
        if ("idle" !== this.state.appState.status) return;
        let n10 = e11.delta[2] / 50;
        this.zoomBy(n10, e11.point), this.onPointerMove(e11, t11);
      }), av(this, "updateInputs", (e11) => {
        this.currentPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.shiftKey = e11.shiftKey, this.altKey = e11.altKey, this.ctrlKey = e11.ctrlKey, this.metaKey = e11.metaKey;
      }), av(this, "onPointerMove", (e11, t11) => {
        var n10, i10, s10, r10, a10;
        if (this.previousPoint = this.currentPoint, this.updateInputs(e11, t11), this.isForcePanning && this.isPointing) {
          null == (n10 = this.onPan) || n10.call(this, am(ag({}, e11), { delta: rt.neg(e11.delta) }), t11);
          return;
        }
        if (null == (s10 = (i10 = this.currentTool).onPointerMove) || s10.call(i10, e11, t11), this.state.room) {
          let { users: t12, userId: n11 } = this.state.room;
          null == (a10 = (r10 = this.callbacks).onChangePresence) || a10.call(r10, this, am(ag({}, t12[n11]), { point: this.getPagePoint(e11.point), session: !!this.session }));
        }
      }), av(this, "onPointerDown", (e11, t11) => {
        var n10, i10;
        if (4 === t11.buttons) this.isForcePanning = true;
        else if (this.isPointing) return;
        this.isPointing = true, this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), this.isForcePanning || null == (i10 = (n10 = this.currentTool).onPointerDown) || i10.call(n10, e11, t11);
      }), av(this, "onPointerUp", (e11, t11) => {
        var n10, i10;
        this.isPointing = false, this.shiftKey || (this.isForcePanning = false), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointerUp) || i10.call(n10, e11, t11);
      }), av(this, "onPointCanvas", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointCanvas) || i10.call(n10, e11, t11);
      }), av(this, "onDoubleClickCanvas", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDoubleClickCanvas) || i10.call(n10, e11, t11);
      }), av(this, "onRightPointCanvas", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onRightPointCanvas) || i10.call(n10, e11, t11);
      }), av(this, "onDragCanvas", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDragCanvas) || i10.call(n10, e11, t11);
      }), av(this, "onReleaseCanvas", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onReleaseCanvas) || i10.call(n10, e11, t11);
      }), av(this, "onPointShape", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointShape) || i10.call(n10, e11, t11);
      }), av(this, "onReleaseShape", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onReleaseShape) || i10.call(n10, e11, t11);
      }), av(this, "onDoubleClickShape", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDoubleClickShape) || i10.call(n10, e11, t11);
      }), av(this, "onRightPointShape", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onRightPointShape) || i10.call(n10, e11, t11);
      }), av(this, "onDragShape", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDragShape) || i10.call(n10, e11, t11);
      }), av(this, "onHoverShape", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onHoverShape) || i10.call(n10, e11, t11);
      }), av(this, "onUnhoverShape", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onUnhoverShape) || i10.call(n10, e11, t11);
      }), av(this, "onPointBounds", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointBounds) || i10.call(n10, e11, t11);
      }), av(this, "onDoubleClickBounds", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDoubleClickBounds) || i10.call(n10, e11, t11);
      }), av(this, "onRightPointBounds", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onRightPointBounds) || i10.call(n10, e11, t11);
      }), av(this, "onDragBounds", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDragBounds) || i10.call(n10, e11, t11);
      }), av(this, "onHoverBounds", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onHoverBounds) || i10.call(n10, e11, t11);
      }), av(this, "onUnhoverBounds", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onUnhoverBounds) || i10.call(n10, e11, t11);
      }), av(this, "onReleaseBounds", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onReleaseBounds) || i10.call(n10, e11, t11);
      }), av(this, "onPointBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onDoubleClickBoundsHandle", (e11, t11) => {
        var n10, i10;
        if (this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDoubleClickBoundsHandle) || i10.call(n10, e11, t11), 1 !== this.selectedIds.length) return;
        let s10 = this.getShape(this.selectedIds[0]);
        if ("image" === s10.type || "video" === s10.type) {
          let e12 = this.document.assets[s10.assetId], t12 = oU.getShapeUtil(s10), n11 = t12.getCenter(s10), i11 = t12.getCenter(am(ag({}, s10), { size: e12.size })), r10 = rt.sub(i11, n11);
          this.updateShapes({ id: s10.id, point: rt.sub(s10.point, r10), size: e12.size });
        }
      }), av(this, "onRightPointBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onRightPointBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onDragBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDragBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onHoverBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onHoverBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onUnhoverBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onUnhoverBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onReleaseBoundsHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onReleaseBoundsHandle) || i10.call(n10, e11, t11);
      }), av(this, "onPointHandle", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onPointHandle) || i10.call(n10, e11, t11);
      }), av(this, "onDoubleClickHandle", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDoubleClickHandle) || i10.call(n10, e11, t11);
      }), av(this, "onRightPointHandle", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onRightPointHandle) || i10.call(n10, e11, t11);
      }), av(this, "onDragHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onDragHandle) || i10.call(n10, e11, t11);
      }), av(this, "onHoverHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onHoverHandle) || i10.call(n10, e11, t11);
      }), av(this, "onUnhoverHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onUnhoverHandle) || i10.call(n10, e11, t11);
      }), av(this, "onReleaseHandle", (e11, t11) => {
        var n10, i10;
        this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onReleaseHandle) || i10.call(n10, e11, t11);
      }), av(this, "onShapeChange", (e11) => {
        let t11 = de(this, [ag(ag({}, this.document.pages[this.currentPageId].shapes[e11.id]), e11)], this.currentPageId).after;
        return this.patchState(t11, "patched_shapes");
      }), av(this, "onShapeBlur", () => {
        var e11, t11;
        if (performance.now() - this.editingStartTime < 50) return;
        let { editingId: n10 } = this.pageState, { isToolLocked: i10 } = this.getAppState();
        if (n10) {
          let e12 = this.getShape(n10);
          this.setEditingId(), "text" === e12.type && (e12.text.trim().length <= 0 ? this.patchState(l3(this, [n10]).after, "delete_empty_text") : i10 || this.select(n10));
        }
        null == (t11 = (e11 = this.currentTool).onShapeBlur) || t11.call(e11);
      }), av(this, "onShapeClone", (e11, t11) => {
        var n10, i10;
        this.originPoint = this.getPagePoint(e11.point).concat(e11.pressure), this.updateInputs(e11, t11), null == (i10 = (n10 = this.currentTool).onShapeClone) || i10.call(n10, e11, t11);
      }), av(this, "onRenderCountChange", (e11) => {
        let t11 = this.getAppState();
        t11.isEmptyCanvas && e11.length > 0 ? this.patchState({ appState: { isEmptyCanvas: false } }, "empty_canvas:false") : !t11.isEmptyCanvas && e11.length <= 0 && this.patchState({ appState: { isEmptyCanvas: true } }, "empty_canvas:true");
      }), av(this, "onError", () => {
      }), av(this, "getShapeUtil", oU.getShapeUtil), this.callbacks = t10;
    }
    setStatus(e10) {
      return this.patchState({ appState: { status: e10 } }, `set_status:${e10}`);
    }
    get isMenuOpen() {
      return this.appState.isMenuOpen;
    }
    get isLoading() {
      return this.appState.isLoading;
    }
    get disableAssets() {
      return this.appState.disableAssets;
    }
    get history() {
      return this.stack.slice(0, this.pointer + 1);
    }
    set history(e10) {
      this.replaceHistory(e10);
    }
    get document() {
      return this.state.document;
    }
    get settings() {
      return this.state.settings;
    }
    get appState() {
      return this.state.appState;
    }
    get currentPageId() {
      return this.state.appState.currentPageId;
    }
    get page() {
      return this.state.document.pages[this.currentPageId];
    }
    get shapes() {
      return Object.values(this.page.shapes);
    }
    get bindings() {
      return Object.values(this.page.bindings);
    }
    get assets() {
      return Object.values(this.document.assets);
    }
    get pageState() {
      return this.state.document.pageStates[this.currentPageId];
    }
    get camera() {
      return this.pageState.camera;
    }
    get zoom() {
      return this.pageState.camera.zoom;
    }
    get selectedIds() {
      return this.pageState.selectedIds;
    }
    createTextShapeAtPoint(e10, t10, n10) {
      let { shapes: i10, appState: { currentPageId: s10, currentStyle: r10 } } = this, a10 = 0 === i10.length ? 1 : i10.filter((e11) => e11.parentId === s10).sort((e11, t11) => t11.childIndex - e11.childIndex)[0].childIndex + 1, o10 = lQ.text, l10 = o10.create({ id: t10 || te.uniqueId(), parentId: s10, childIndex: a10, point: e10, style: ag({}, r10) }), d2 = o10.getBounds(l10);
      return l10.point = rt.sub(l10.point, [d2.width / 2, d2.height / 2]), n10 ? this.patchCreate([oU.getShapeUtil(l10.type).create(l10)]) : this.createShapes(l10), this.setEditingId(l10.id, true), this;
    }
    getImageOrVideoShapeAtPoint(e10, t10, n10, i10, s10) {
      let { shapes: r10, appState: { currentPageId: a10, currentStyle: o10 } } = this, l10 = 0 === r10.length ? 1 : r10.filter((e11) => e11.parentId === a10).sort((e11, t11) => t11.childIndex - e11.childIndex)[0].childIndex + 1, d2 = lQ[t10];
      if (i10[0] > this.viewport.width) {
        let e11 = i10[1] / i10[0];
        i10[0] = this.viewport.width - 128 / this.camera.zoom * 2, i10[1] = i10[0] * e11, (i10[1] < 32 || i10[1] < 32) && (i10[1] = 32, i10[0] = i10[1] / e11);
      } else if (i10[1] > this.viewport.height) {
        let e11 = i10[0] / i10[1];
        i10[1] = this.viewport.height - 128 / this.camera.zoom * 2, i10[0] = i10[1] * e11, (i10[1] < 32 || i10[1] < 32) && (i10[0] = 32, i10[1] = i10[0] / e11);
      }
      return d2.create({ id: e10, parentId: a10, childIndex: l10, point: n10, size: i10, style: ag({}, o10), assetId: s10 });
    }
    isSelected(e10) {
      return this.selectedIds.includes(e10);
    }
    serializeVideo(e10) {
      let t10 = document.getElementById(e10 + "_video");
      if (t10) {
        let e11 = document.createElement("canvas");
        return e11.width = t10.videoWidth, e11.height = t10.videoHeight, e11.getContext("2d").drawImage(t10, 0, 0), e11.toDataURL("image/png");
      }
      throw Error("Video with id " + e10 + " not found");
    }
    serializeImage(e10) {
      let t10 = document.getElementById(e10 + "_image");
      if (t10) {
        let e11 = document.createElement("canvas");
        return e11.width = t10.width, e11.height = t10.height, e11.getContext("2d").drawImage(t10, 0, 0), e11.toDataURL("image/png");
      }
      throw Error("Image with id " + e10 + " not found");
    }
    patchAssets(e10) {
      this.document.assets = ag(ag({}, this.document.assets), e10);
    }
    get room() {
      return this.state.room;
    }
    get isLocal() {
      return void 0 === this.state.room || "local" === this.state.room.id;
    }
    get status() {
      return this.appState.status;
    }
    get currentUser() {
      if (this.state.room) return this.state.room.users[this.state.room.userId];
    }
    get centerPoint() {
      let { width: e10, height: t10 } = this.rendererBounds;
      return rt.toFixed([e10 / 2, t10 / 2]);
    }
    get currentGrid() {
      let { zoom: e10 } = this.camera;
      return e10 < 0.15 ? 128 : e10 < 1 ? 32 : 8;
    }
  };
  av(dB, "version", 15.5), av(dB, "defaultDocument", { id: "doc", name: "New Document", version: dB.version, pages: { page: { id: "page", name: "Page 1", childIndex: 1, shapes: {}, bindings: {} } }, pageStates: { page: { id: "page", selectedIds: [], camera: { point: [0, 0], zoom: 1 } } }, assets: {} }), av(dB, "defaultState", { settings: { isCadSelectMode: false, isPenMode: false, isDarkMode: false, isZoomSnap: false, isFocusMode: false, isSnapping: false, isDebugMode: false, isReadonlyMode: false, keepStyleMenuOpen: false, nudgeDistanceLarge: 16, nudgeDistanceSmall: 1, showRotateHandles: true, showBindingHandles: true, showCloneHandles: false, showGrid: false, language: "en", dockPosition: "bottom", exportBackground: "transparent" }, appState: { status: "idle", activeTool: "select", hoveredId: void 0, currentPageId: "page", currentStyle: oD, isToolLocked: false, isMenuOpen: false, isEmptyCanvas: false, eraseLine: [], snapLines: [], isLoading: false, disableAssets: false }, document: dB.defaultDocument }), av(dB, "assetSrc", "tldraw-assets.json");
  var dM = t$.ErrorBoundary, dT = !!window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches, d_ = B.memo(function({ id: e10, autofocus: t10, showPages: n10, showMenu: i10, showMultiplayerMenu: s10, showZoom: r10, showStyles: a10, showTools: o10, readOnly: l10, showUI: d2 }) {
    var c2, h2, u2;
    let p2 = aK(), [g2, m2] = B.useState(null), f2 = B.useRef(null), v2 = p2.useStore(), { document: b2, settings: y2, appState: S2, room: I2 } = v2, w2 = "select" === v2.appState.activeTool, k2 = b2.pages[S2.currentPageId], E2 = b2.pageStates[k2.id], x2 = b2.assets, { selectedIds: P2 } = E2, C2 = 1 === P2.length && k2.shapes[P2[0]] && oU.getShapeUtil(k2.shapes[P2[0]].type).hideBounds, M2 = 1 === P2.length && k2.shapes[P2[0]] && oU.getShapeUtil(k2.shapes[P2[0]].type).hideResizeHandles, T2 = B.useMemo(() => ({ isDarkMode: y2.isDarkMode }), [y2.isDarkMode]), _2 = y2.isCadSelectMode ? !S2.selectByContain : S2.selectByContain, A2 = B.useMemo(() => {
      let { selectByContain: e11 } = S2, { isDarkMode: t11, isCadSelectMode: n11 } = y2;
      if (t11) {
        let t12 = n11 ? e11 ? "69, 155, 255" : "105, 209, 73" : "180, 180, 180";
        return { brushFill: `rgba(${t12}, ${n11 ? 0.08 : 0.05})`, brushStroke: `rgba(${t12}, ${n11 ? 0.5 : 0.25})`, brushDashStroke: `rgba(${t12}, .6)`, selected: "rgba(38, 150, 255, 1.000)", selectFill: "rgba(38, 150, 255, 0.05)", background: "#212529", foreground: "#49555f" };
      }
      let i11 = n11 ? e11 ? "0, 89, 242" : "51, 163, 23" : "0,0,0";
      return { brushFill: `rgba(${i11}, ${n11 ? 0.08 : 0.05})`, brushStroke: `rgba(${i11}, ${n11 ? 0.4 : 0.25})`, brushDashStroke: `rgba(${i11}, .6)` };
    }, [y2.isDarkMode, y2.isCadSelectMode, S2.selectByContain]), O2 = void 0 !== p2.session, D2 = O2 && (null == (c2 = p2.session) ? void 0 : c2.constructor.name) !== "BrushSession" || !w2 || C2 || !!E2.editingId, R2 = O2 || !w2, j2 = O2 && "brushing" !== v2.appState.status || !w2, L2 = O2 || !w2 || E2.camera.zoom < 0.2, z2 = (u2 = y2.language, B.useMemo(() => {
      var e11, t11;
      let n11;
      return e11 = null != u2 ? u2 : navigator.language.split(/[-_]/)[0], n11 = aG.find((t12) => t12.locale === e11), { locale: e11, label: null != (t11 = null == n11 ? void 0 : n11.label) ? t11 : e11, messages: ag(ag({}, a$), null == n11 ? void 0 : n11.messages) };
    }, [u2]));
    return B.useLayoutEffect(() => {
      let e11 = f2.current;
      e11 && (y2.isDarkMode ? e11.classList.add(aZ) : e11.classList.remove(aZ));
    }, [y2.isDarkMode]), B.default.useEffect(() => {
      let e11 = false, t11 = false, n11 = f2.current;
      if (!n11) return;
      let i11 = (i12) => {
        " " !== i12.key || t11 || (t11 = true, e11 ? n11.setAttribute("style", "cursor: grabbing !important") : n11.setAttribute("style", "cursor: grab !important"));
      }, s11 = (e12) => {
        " " === e12.key && (t11 = false, n11.setAttribute("style", "cursor: initial"));
      }, r11 = (i12) => {
        e11 = true, 1 === i12.button && n11.setAttribute("style", "cursor: grabbing !important"), 0 === i12.button && t11 && n11.setAttribute("style", "cursor: grabbing !important");
      }, a11 = () => {
        e11 = false, t11 ? n11.setAttribute("style", "cursor: grab !important") : n11.setAttribute("style", "cursor: initial");
      };
      return n11.addEventListener("keydown", i11), n11.addEventListener("keyup", s11), n11.addEventListener("pointerdown", r11), n11.addEventListener("pointerup", a11), () => {
        n11.removeEventListener("keydown", i11), n11.removeEventListener("keyup", s11), n11.removeEventListener("pointerdown", r11), n11.removeEventListener("pointerup", a11);
      };
    }, [f2.current]), B.createElement(aX.Provider, { value: f2 }, B.createElement(iL, { locale: z2.locale, messages: z2.messages }, B.createElement(dO, { ref: f2, tabIndex: -0 }, B.createElement(aJ, null), B.createElement(dA, { focusableRef: f2, autofocus: t10 }), B.createElement(dM, { FallbackComponent: B.createElement("span", null) }, B.createElement(tU, { id: e10, containerRef: f2, shapeUtils: lQ, page: k2, pageState: E2, assets: x2, snapLines: S2.snapLines, eraseLine: S2.eraseLine, grid: 8, users: null == I2 ? void 0 : I2.users, userId: null == I2 ? void 0 : I2.userId, theme: A2, meta: T2, hideBounds: D2, hideHandles: R2, hideResizeHandles: M2, hideIndicators: j2, hideBindingHandles: !y2.showBindingHandles, hideCloneHandles: L2, hideRotateHandles: !y2.showRotateHandles, hideGrid: !y2.showGrid, showDashedBrush: _2, performanceMode: null == (h2 = p2.session) ? void 0 : h2.performanceMode, onPinchStart: p2.onPinchStart, onPinchEnd: p2.onPinchEnd, onPinch: p2.onPinch, onPan: p2.onPan, onZoom: p2.onZoom, onPointerDown: p2.onPointerDown, onPointerMove: p2.onPointerMove, onPointerUp: p2.onPointerUp, onPointCanvas: p2.onPointCanvas, onDoubleClickCanvas: p2.onDoubleClickCanvas, onRightPointCanvas: p2.onRightPointCanvas, onDragCanvas: p2.onDragCanvas, onReleaseCanvas: p2.onReleaseCanvas, onPointShape: p2.onPointShape, onDoubleClickShape: p2.onDoubleClickShape, onRightPointShape: p2.onRightPointShape, onDragShape: p2.onDragShape, onHoverShape: p2.onHoverShape, onUnhoverShape: p2.onUnhoverShape, onReleaseShape: p2.onReleaseShape, onPointBounds: p2.onPointBounds, onDoubleClickBounds: p2.onDoubleClickBounds, onRightPointBounds: p2.onRightPointBounds, onDragBounds: p2.onDragBounds, onHoverBounds: p2.onHoverBounds, onUnhoverBounds: p2.onUnhoverBounds, onReleaseBounds: p2.onReleaseBounds, onPointBoundsHandle: p2.onPointBoundsHandle, onDoubleClickBoundsHandle: p2.onDoubleClickBoundsHandle, onRightPointBoundsHandle: p2.onRightPointBoundsHandle, onDragBoundsHandle: p2.onDragBoundsHandle, onHoverBoundsHandle: p2.onHoverBoundsHandle, onUnhoverBoundsHandle: p2.onUnhoverBoundsHandle, onReleaseBoundsHandle: p2.onReleaseBoundsHandle, onPointHandle: p2.onPointHandle, onDoubleClickHandle: p2.onDoubleClickHandle, onRightPointHandle: p2.onRightPointHandle, onDragHandle: p2.onDragHandle, onHoverHandle: p2.onHoverHandle, onUnhoverHandle: p2.onUnhoverHandle, onReleaseHandle: p2.onReleaseHandle, onError: p2.onError, onRenderCountChange: p2.onRenderCountChange, onShapeChange: p2.onShapeChange, onShapeBlur: p2.onShapeBlur, onShapeClone: p2.onShapeClone, onBoundsChange: p2.updateBounds, onKeyDown: p2.onKeyDown, onKeyUp: p2.onKeyUp, onDragOver: p2.onDragOver, onDrop: p2.onDrop })))));
  }), dA = B.memo(function({ focusableRef: e10, autofocus: t10 }) {
    return (function(e11) {
      let t11 = aK(), n10 = B.useCallback((n11 = false) => {
        let i11 = e11.current;
        return !!n11 && (!!t11.isMenuOpen || !!t11.settings.keepStyleMenuOpen) || (null == i11 || i11.focus(), i11 && (document.activeElement === i11 || i11.contains(document.activeElement)));
      }, [e11]);
      B.useEffect(() => {
        if (!t11) return;
        let e12 = (e13) => {
          if (n10(true)) {
            if (t11.readOnly) return void t11.copy(void 0, e13);
            t11.cut(void 0, e13);
          }
        }, i11 = (e13) => {
          n10(true) && t11.copy(void 0, e13);
        }, s11 = (e13) => {
          !n10(true) || t11.readOnly || t11.paste(void 0, e13);
        };
        return document.addEventListener("cut", e12), document.addEventListener("copy", i11), document.addEventListener("paste", s11), () => {
          document.removeEventListener("cut", e12), document.removeEventListener("copy", i11), document.removeEventListener("paste", s11);
        };
      }, [t11]), st("v,1", () => {
        n10(true) && t11.selectTool("select");
      }, [t11, e11.current]), st("d,p,2", () => {
        n10(true) && t11.selectTool("draw");
      }, void 0, [t11]), st("e,3", () => {
        n10(true) && t11.selectTool("erase");
      }, void 0, [t11]), st("r,4", () => {
        n10(true) && t11.selectTool("rectangle");
      }, void 0, [t11]), st("o,5", () => {
        n10(true) && t11.selectTool("ellipse");
      }, void 0, [t11]), st("g,6", () => {
        n10() && t11.selectTool("triangle");
      }, void 0, [t11]), st("l,7", () => {
        n10(true) && t11.selectTool("line");
      }, void 0, [t11]), st("a,8", () => {
        n10(true) && t11.selectTool("arrow");
      }, void 0, [t11]), st("t,9", () => {
        n10(true) && t11.selectTool("text");
      }, void 0, [t11]), st("s,0", () => {
        n10(true) && t11.selectTool("sticky");
      }, void 0, [t11]), st("ctrl+shift+d,\u2318+shift+d", (e12) => {
        n10(true) && (t11.toggleDarkMode(), e12.preventDefault());
      }, void 0, [t11]), st("ctrl+.,\u2318+.", () => {
        n10(true) && t11.toggleFocusMode();
      }, void 0, [t11]), st("ctrl+shift+g,\u2318+shift+g", () => {
        n10(true) && t11.toggleGrid();
      }, void 0, [t11]);
      let { onNewProject: i10, onOpenProject: s10, onSaveProject: r10, onSaveProjectAs: a10, onOpenMedia: o10 } = (function() {
        let e12 = aK(), { openDialog: t12 } = (() => {
          let e13 = B.useContext(aY);
          if (!e13) throw Error("useCtx must be inside a Provider with a value");
          return e13;
        })();
        return { onNewProject: B.useCallback((n11) => ab(this, null, function* () {
          var i11, s11;
          n11 && e12.callbacks.onOpenProject && n11.preventDefault(), null == (s11 = (i11 = e12.callbacks).onNewProject) || s11.call(i11, e12, t12);
        }), [e12, t12]), onSaveProject: B.useCallback((t13) => {
          var n11, i11;
          t13 && e12.callbacks.onOpenProject && t13.preventDefault(), null == (i11 = (n11 = e12.callbacks).onSaveProject) || i11.call(n11, e12);
        }, [e12]), onSaveProjectAs: B.useCallback((t13) => {
          var n11, i11;
          t13 && e12.callbacks.onOpenProject && t13.preventDefault(), null == (i11 = (n11 = e12.callbacks).onSaveProjectAs) || i11.call(n11, e12);
        }, [e12]), onOpenProject: B.useCallback((n11) => ab(this, null, function* () {
          var i11, s11;
          n11 && e12.callbacks.onOpenProject && n11.preventDefault(), null == (s11 = (i11 = e12.callbacks).onOpenProject) || s11.call(i11, e12, t12);
        }), [e12, t12]), onOpenMedia: B.useCallback((t13) => ab(this, null, function* () {
          var n11, i11;
          t13 && e12.callbacks.onOpenMedia && t13.preventDefault(), null == (i11 = (n11 = e12.callbacks).onOpenMedia) || i11.call(n11, e12);
        }), [e12]) };
      })();
      st("ctrl+n,\u2318+n", (e12) => {
        e12.preventDefault(), n10() && i10(e12);
      }, void 0, [t11]), st("ctrl+s,\u2318+s", (e12) => {
        n10() && r10(e12);
      }, void 0, [t11]), st("ctrl+shift+s,\u2318+shift+s", (e12) => {
        n10() && a10(e12);
      }, void 0, [t11]), st("ctrl+o,\u2318+o", (e12) => {
        n10() && s10(e12);
      }, void 0, [t11]), st("ctrl+u,\u2318+u", (e12) => {
        n10() && o10(e12);
      }, void 0, [t11]), st("\u2318+z,ctrl+z", (e12) => {
        e12.preventDefault(), n10(true) && (t11.session ? t11.cancelSession() : t11.undo());
      }, void 0, [t11]), st("ctrl+shift+z,\u2318+shift+z", () => {
        n10(true) && (t11.session ? t11.cancelSession() : t11.redo());
      }, void 0, [t11]), st("\u2318+u,ctrl+u", () => {
        n10() && t11.undoSelect();
      }, void 0, [t11]), st("ctrl+shift-u,\u2318+shift+u", () => {
        n10() && t11.redoSelect();
      }, void 0, [t11]), st("ctrl+=,\u2318+=,ctrl+num_add,\u2318+num_add", (e12) => {
        n10(true) && (t11.zoomIn(), e12.preventDefault());
      }, void 0, [t11]), st("ctrl+-,\u2318+-,ctrl+num_subtract,\u2318+num_subtract", (e12) => {
        n10(true) && (t11.zoomOut(), e12.preventDefault());
      }, void 0, [t11]), st("shift+0,ctrl+numpad_0,\u2318+numpad_0", () => {
        n10(true) && t11.resetZoom();
      }, void 0, [t11]), st("shift+1", () => {
        n10(true) && t11.zoomToFit();
      }, void 0, [t11]), st("shift+2", () => {
        n10(true) && t11.zoomToSelection();
      }, void 0, [t11]), st("ctrl+d,\u2318+d", (e12) => {
        n10() && (t11.duplicate(), e12.preventDefault());
      }, void 0, [t11]), st("shift+h", () => {
        n10(true) && t11.flipHorizontal();
      }, void 0, [t11]), st("shift+v", () => {
        n10(true) && t11.flipVertical();
      }, void 0, [t11]), st("escape", () => {
        n10(true) && t11.cancel();
      }, void 0, [t11]), st("backspace,del", () => {
        n10() && t11.delete();
      }, void 0, [t11]), st("\u2318+a,ctrl+a", () => {
        n10(true) && t11.selectAll();
      }, void 0, [t11]), st("up", () => {
        n10() && t11.nudge([0, -1], false);
      }, void 0, [t11]), st("right", () => {
        n10() && t11.nudge([1, 0], false);
      }, void 0, [t11]), st("down", () => {
        n10() && t11.nudge([0, 1], false);
      }, void 0, [t11]), st("left", () => {
        n10() && t11.nudge([-1, 0], false);
      }, void 0, [t11]), st("shift+up", () => {
        n10() && t11.nudge([0, -1], true);
      }, void 0, [t11]), st("shift+right", () => {
        n10() && t11.nudge([1, 0], true);
      }, void 0, [t11]), st("shift+down", () => {
        n10() && t11.nudge([0, 1], true);
      }, void 0, [t11]), st("shift+left", () => {
        n10() && t11.nudge([-1, 0], true);
      }, void 0, [t11]), st("\u2318+shift+l,ctrl+shift+l", () => {
        n10() && t11.toggleLocked();
      }, void 0, [t11]), st("\u2318+shift+c,ctrl+shift+c", (e12) => {
        n10() && (t11.copySvg(), e12.preventDefault());
      }, void 0, [t11]), st("\u2318+g,ctrl+g", (e12) => {
        n10() && (t11.group(), e12.preventDefault());
      }, void 0, [t11]), st("\u2318+shift+g,ctrl+shift+g", (e12) => {
        n10() && (t11.ungroup(), e12.preventDefault());
      }, void 0, [t11]), st("[", () => {
        n10(true) && t11.moveBackward();
      }, void 0, [t11]), st("]", () => {
        n10(true) && t11.moveForward();
      }, void 0, [t11]), st("shift+[", () => {
        n10(true) && t11.moveToBack();
      }, void 0, [t11]), st("shift+]", () => {
        n10(true) && t11.moveToFront();
      }, void 0, [t11]), st("ctrl+shift+backspace,\u2318+shift+backspace", (e12) => {
        n10() && (t11.settings.isDebugMode && t11.resetDocument(), e12.preventDefault());
      }, void 0, [t11]), st("alt+command+l,alt+ctrl+l", (e12) => {
        n10(true) && (t11.style({ textAlign: "start" }), e12.preventDefault());
      }, void 0, [t11]), st("alt+command+t,alt+ctrl+t", (e12) => {
        n10(true) && (t11.style({ textAlign: "middle" }), e12.preventDefault());
      }, void 0, [t11]), st("alt+command+r,alt+ctrl+r", (e12) => {
        n10(true) && (t11.style({ textAlign: "end" }), e12.preventDefault());
      }, void 0, [t11]);
    })(e10), B.useLayoutEffect(() => {
      if (aH.get(aF)) return;
      let e11 = document.createElement("style");
      return e11.innerHTML = aN, e11.setAttribute("id", aF), document.head.appendChild(e11), aH.set(aF, e11), () => {
        e11 && document.head.contains(e11) && (document.head.removeChild(e11), aH.delete(aF));
      };
    }, []), B.useEffect(() => {
      var n10;
      t10 && (null == (n10 = e10.current) || n10.focus());
    }, [t10]), null;
  }), dO = aW("div", { position: "absolute", height: "100%", width: "100%", minHeight: 0, minWidth: 0, maxHeight: "100%", maxWidth: "100%", overflow: "hidden", boxSizing: "border-box", outline: "none", "& .tl-container": { position: "absolute", top: 0, left: 0, height: "100%", width: "100%", zIndex: 1 }, "& input, textarea, button, select, label, button": { webkitTouchCallout: "none", webkitUserSelect: "none", "-webkit-tap-highlight-color": "transparent", "tap-highlight-color": "transparent" } });
  aW("div", { position: "absolute", top: 0, left: 0, height: "100%", width: "100%", padding: "8px 8px 0 8px", display: "flex", alignItems: "flex-start", justifyContent: "flex-start", pointerEvents: "none", zIndex: 2, "& > *": { pointerEvents: "all" } }), aW("div", { flexGrow: 2 }), e.s(["r", 0, aD, "p", 0, aE, "O", 0, aT, "b", 0, aA, "u", 0, aP, "c", 0, aj, "k", 0, aL, "H", 0, aB, "s", 0, oU, "W", 0, function({ id: e10, document: t10, currentPageId: n10, autofocus: i10 = true, showMenu: s10 = true, showMultiplayerMenu: r10 = true, showPages: a10 = true, showTools: o10 = true, showZoom: l10 = true, showStyles: d2 = true, showUI: c2 = true, readOnly: h2 = false, disableAssets: u2 = false, darkMode: p2 = dT, onMount: g2, onChange: m2, onChangePresence: f2, onNewProject: v2, onSaveProject: b2, onSaveProjectAs: y2, onOpenProject: S2, onOpenMedia: I2, onUndo: w2, onRedo: k2, onPersist: E2, onPatch: x2, onCommand: P2, onChangePage: C2, onAssetCreate: M2, onAssetDelete: T2, onAssetUpload: _2, onSessionStart: A2, onSessionEnd: O2, onExport: D2 }) {
    let [R2, j2] = B.useState(e10), [L2, z2] = B.useState(() => new dB(e10, { onMount: g2, onChange: m2, onChangePresence: f2, onNewProject: v2, onSaveProject: b2, onSaveProjectAs: y2, onOpenProject: S2, onOpenMedia: I2, onUndo: w2, onRedo: k2, onPersist: E2, onPatch: x2, onCommand: P2, onChangePage: C2, onAssetDelete: T2, onAssetCreate: M2, onAssetUpload: _2, onSessionStart: A2, onSessionEnd: O2 })), [H2, F2] = B.useState(null), [N2, U2] = B.useState(null), [K2, X2] = B.useState(null), [$2, G2] = B.useState(null), Y2 = B.useCallback((e11, t11, n11, i11) => {
      G2(() => e11), F2(() => i11), U2(() => t11), X2(() => n11);
    }, []);
    return B.useLayoutEffect(() => {
      if (e10 === R2) return;
      let t11 = new dB(e10, { onMount: g2, onChange: m2, onChangePresence: f2, onNewProject: v2, onSaveProject: b2, onSaveProjectAs: y2, onOpenProject: S2, onOpenMedia: I2, onUndo: w2, onRedo: k2, onPersist: E2, onPatch: x2, onCommand: P2, onChangePage: C2, onAssetDelete: T2, onAssetCreate: M2, onAssetUpload: _2, onExport: D2, onSessionStart: A2, onSessionEnd: O2 });
      j2(e10), z2(t11);
    }, [R2, e10]), B.useEffect(() => {
      t10 && (t10.id === L2.document.id ? L2.updateDocument(t10) : L2.loadDocument(t10));
    }, [t10, L2]), B.useEffect(() => {
      L2.setDisableAssets(u2);
    }, [L2, u2]), B.useEffect(() => {
      n10 && L2.changePage(n10);
    }, [n10, L2]), B.useEffect(() => {
      L2.readOnly = h2, h2 || (L2.selectNone(), L2.cancelSession(), L2.setEditingId());
    }, [L2, h2]), B.useEffect(() => {
      p2 !== L2.settings.isDarkMode && L2.toggleDarkMode();
    }, [L2, p2]), B.useEffect(() => {
      L2.callbacks = { onMount: g2, onChange: m2, onChangePresence: f2, onNewProject: v2, onSaveProject: b2, onSaveProjectAs: y2, onOpenProject: S2, onOpenMedia: I2, onUndo: w2, onRedo: k2, onPersist: E2, onPatch: x2, onCommand: P2, onChangePage: C2, onAssetDelete: T2, onAssetCreate: M2, onAssetUpload: _2, onExport: D2, onSessionStart: A2, onSessionEnd: O2 };
    }, [g2, m2, f2, v2, b2, y2, S2, I2, w2, k2, E2, x2, P2, C2, T2, M2, _2, D2, A2, O2]), B.useLayoutEffect(() => {
      var e11;
      if (null == (e11 = window.document) ? void 0 : e11.fonts) return window.document.fonts.addEventListener("loadingdone", t11), () => {
        window.document.fonts.removeEventListener("loadingdone", t11);
      };
      function t11() {
        L2.refreshBoundingBoxes();
      }
    }, [L2]), B.createElement(aU.Provider, { value: L2 }, B.createElement(aY.Provider, { value: { onYes: N2, onCancel: H2, onNo: K2, dialogState: $2, setDialogState: G2, openDialog: Y2 } }, B.createElement(d_, { key: R2 || "Tldraw", id: R2, autofocus: i10, showPages: a10, showMenu: s10, showMultiplayerMenu: r10, showStyles: d2, showZoom: l10, showTools: o10, showUI: c2, readOnly: h2 })));
  }, "G", 0, dB, "U", 0, lQ, "z", 0, a7], 82487);
}, 706036, (e, t, n) => {
  "use strict";
  var i = e.r(625065), s = { childContextTypes: true, contextType: true, contextTypes: true, defaultProps: true, displayName: true, getDefaultProps: true, getDerivedStateFromError: true, getDerivedStateFromProps: true, mixins: true, propTypes: true, type: true }, r = { name: true, length: true, prototype: true, caller: true, callee: true, arguments: true, arity: true }, a = { $$typeof: true, compare: true, defaultProps: true, displayName: true, propTypes: true, type: true }, o = {};
  function l(e2) {
    return i.isMemo(e2) ? a : o[e2.$$typeof] || s;
  }
  o[i.ForwardRef] = { $$typeof: true, render: true, defaultProps: true, displayName: true, propTypes: true }, o[i.Memo] = a;
  var d = Object.defineProperty, c = Object.getOwnPropertyNames, h = Object.getOwnPropertySymbols, u = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, g = Object.prototype;
  t.exports = function e2(t2, n2, i2) {
    if ("string" != typeof n2) {
      if (g) {
        var s2 = p(n2);
        s2 && s2 !== g && e2(t2, s2, i2);
      }
      var a2 = c(n2);
      h && (a2 = a2.concat(h(n2)));
      for (var o2 = l(t2), m = l(n2), f = 0; f < a2.length; ++f) {
        var v = a2[f];
        if (!r[v] && !(i2 && i2[v]) && !(m && m[v]) && !(o2 && o2[v])) {
          var b = u(n2, v);
          try {
            d(t2, v, b);
          } catch (e3) {
          }
        }
      }
    }
    return t2;
  };
}, 246596, (e, t, n) => {
  e.e, (function(e2, t2) {
    "use strict";
    var n2 = (function(e3) {
      if (e3 && e3.__esModule) return e3;
      var t3 = /* @__PURE__ */ Object.create(null);
      return e3 && Object.keys(e3).forEach(function(n3) {
        if ("default" !== n3) {
          var i2 = Object.getOwnPropertyDescriptor(e3, n3);
          Object.defineProperty(t3, n3, i2.get ? i2 : { enumerable: true, get: function() {
            return e3[n3];
          } });
        }
      }), t3.default = e3, Object.freeze(t3);
    })(t2);
    function i(e3, t3) {
      return (i = Object.setPrototypeOf || function(e4, t4) {
        return e4.__proto__ = t4, e4;
      })(e3, t3);
    }
    var s = { error: null }, r = (function(e3) {
      function t3() {
        for (var t4, n3 = arguments.length, i2 = Array(n3), r3 = 0; r3 < n3; r3++) i2[r3] = arguments[r3];
        return (t4 = e3.call.apply(e3, [this].concat(i2)) || this).state = s, t4.resetErrorBoundary = function() {
          for (var e4, n4 = arguments.length, i3 = Array(n4), s2 = 0; s2 < n4; s2++) i3[s2] = arguments[s2];
          null == t4.props.onReset || (e4 = t4.props).onReset.apply(e4, i3), t4.reset();
        }, t4;
      }
      t3.prototype = Object.create(e3.prototype), t3.prototype.constructor = t3, i(t3, e3), t3.getDerivedStateFromError = function(e4) {
        return { error: e4 };
      };
      var r2 = t3.prototype;
      return r2.reset = function() {
        this.setState(s);
      }, r2.componentDidCatch = function(e4, t4) {
        var n3, i2;
        null == (n3 = (i2 = this.props).onError) || n3.call(i2, e4, t4);
      }, r2.componentDidUpdate = function(e4, t4) {
        var n3, i2, s2, r3, a = this.state.error, o = this.props.resetKeys;
        null !== a && null !== t4.error && (void 0 === (n3 = e4.resetKeys) && (n3 = []), void 0 === (i2 = o) && (i2 = []), n3.length !== i2.length || n3.some(function(e5, t5) {
          return !Object.is(e5, i2[t5]);
        })) && (null == (s2 = (r3 = this.props).onResetKeysChange) || s2.call(r3, e4.resetKeys, o), this.reset());
      }, r2.render = function() {
        var e4 = this.state.error, t4 = this.props, i2 = t4.fallbackRender, s2 = t4.FallbackComponent, r3 = t4.fallback;
        if (null !== e4) {
          var a = { error: e4, resetErrorBoundary: this.resetErrorBoundary };
          if (n2.isValidElement(r3)) return r3;
          if ("function" == typeof i2) return i2(a);
          if (s2) return n2.createElement(s2, a);
          else throw Error("react-error-boundary requires either a fallback, fallbackRender, or FallbackComponent prop");
        }
        return this.props.children;
      }, t3;
    })(n2.Component);
    e2.ErrorBoundary = r, e2.useErrorHandler = function(e3) {
      var t3 = n2.useState(null), i2 = t3[0], s2 = t3[1];
      if (null != e3) throw e3;
      if (null != i2) throw i2;
      return s2;
    }, e2.withErrorBoundary = function(e3, t3) {
      var i2 = function(i3) {
        return n2.createElement(r, t3, n2.createElement(e3, i3));
      };
      return i2.displayName = "withErrorBoundary(" + (e3.displayName || e3.name || "Unknown") + ")", i2;
    }, Object.defineProperty(e2, "__esModule", { value: true });
  })(n, e.r(191788));
}, 597314, (e, t, n) => {
  "use strict";
  var i = "function" == typeof Symbol && Symbol.for, s = i ? /* @__PURE__ */ Symbol.for("react.element") : 60103, r = i ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, a = i ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = i ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, l = i ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, d = i ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, c = i ? /* @__PURE__ */ Symbol.for("react.context") : 60110, h = i ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, u = i ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, p = i ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, g = i ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, m = i ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, f = i ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, v = i ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, b = i ? /* @__PURE__ */ Symbol.for("react.block") : 60121, y = i ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, S = i ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, I = i ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function w(e2) {
    if ("object" == typeof e2 && null !== e2) {
      var t2 = e2.$$typeof;
      switch (t2) {
        case s:
          switch (e2 = e2.type) {
            case h:
            case u:
            case a:
            case l:
            case o:
            case g:
              return e2;
            default:
              switch (e2 = e2 && e2.$$typeof) {
                case c:
                case p:
                case v:
                case f:
                case d:
                  return e2;
                default:
                  return t2;
              }
          }
        case r:
          return t2;
      }
    }
  }
  function k(e2) {
    return w(e2) === u;
  }
  n.AsyncMode = h, n.ConcurrentMode = u, n.ContextConsumer = c, n.ContextProvider = d, n.Element = s, n.ForwardRef = p, n.Fragment = a, n.Lazy = v, n.Memo = f, n.Portal = r, n.Profiler = l, n.StrictMode = o, n.Suspense = g, n.isAsyncMode = function(e2) {
    return k(e2) || w(e2) === h;
  }, n.isConcurrentMode = k, n.isContextConsumer = function(e2) {
    return w(e2) === c;
  }, n.isContextProvider = function(e2) {
    return w(e2) === d;
  }, n.isElement = function(e2) {
    return "object" == typeof e2 && null !== e2 && e2.$$typeof === s;
  }, n.isForwardRef = function(e2) {
    return w(e2) === p;
  }, n.isFragment = function(e2) {
    return w(e2) === a;
  }, n.isLazy = function(e2) {
    return w(e2) === v;
  }, n.isMemo = function(e2) {
    return w(e2) === f;
  }, n.isPortal = function(e2) {
    return w(e2) === r;
  }, n.isProfiler = function(e2) {
    return w(e2) === l;
  }, n.isStrictMode = function(e2) {
    return w(e2) === o;
  }, n.isSuspense = function(e2) {
    return w(e2) === g;
  }, n.isValidElementType = function(e2) {
    return "string" == typeof e2 || "function" == typeof e2 || e2 === a || e2 === u || e2 === l || e2 === o || e2 === g || e2 === m || "object" == typeof e2 && null !== e2 && (e2.$$typeof === v || e2.$$typeof === f || e2.$$typeof === d || e2.$$typeof === c || e2.$$typeof === p || e2.$$typeof === y || e2.$$typeof === S || e2.$$typeof === I || e2.$$typeof === b);
  }, n.typeOf = w;
}, 625065, (e, t, n) => {
  "use strict";
  t.exports = e.r(597314);
}, 706581, (e, t, n) => {
  "use strict";
  var i = e.r(191788), s = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, r = i.useState, a = i.useEffect, o = i.useLayoutEffect, l = i.useDebugValue;
  function d(e2) {
    var t2 = e2.getSnapshot;
    e2 = e2.value;
    try {
      var n2 = t2();
      return !s(e2, n2);
    } catch (e3) {
      return true;
    }
  }
  var c = "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e2, t2) {
    return t2();
  } : function(e2, t2) {
    var n2 = t2(), i2 = r({ inst: { value: n2, getSnapshot: t2 } }), s2 = i2[0].inst, c2 = i2[1];
    return o(function() {
      s2.value = n2, s2.getSnapshot = t2, d(s2) && c2({ inst: s2 });
    }, [e2, n2, t2]), a(function() {
      return d(s2) && c2({ inst: s2 }), e2(function() {
        d(s2) && c2({ inst: s2 });
      });
    }, [e2]), l(n2), n2;
  };
  n.useSyncExternalStore = void 0 !== i.useSyncExternalStore ? i.useSyncExternalStore : c;
}, 179949, (e, t, n) => {
  "use strict";
  var i = e.r(191788), s = e.r(989089), r = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, a = s.useSyncExternalStore, o = i.useRef, l = i.useEffect, d = i.useMemo, c = i.useDebugValue;
  n.useSyncExternalStoreWithSelector = function(e2, t2, n2, i2, s2) {
    var h = o(null);
    if (null === h.current) {
      var u = { hasValue: false, value: null };
      h.current = u;
    } else u = h.current;
    var p = a(e2, (h = d(function() {
      function e3(e4) {
        if (!l2) {
          if (l2 = true, a2 = e4, e4 = i2(e4), void 0 !== s2 && u.hasValue) {
            var t3 = u.value;
            if (s2(t3, e4)) return o2 = t3;
          }
          return o2 = e4;
        }
        if (t3 = o2, r(a2, e4)) return t3;
        var n3 = i2(e4);
        return void 0 !== s2 && s2(t3, n3) ? t3 : (a2 = e4, o2 = n3);
      }
      var a2, o2, l2 = false, d2 = void 0 === n2 ? null : n2;
      return [function() {
        return e3(t2());
      }, null === d2 ? void 0 : function() {
        return e3(d2());
      }];
    }, [t2, n2, i2, s2]))[0], h[1]);
    return l(function() {
      u.hasValue = true, u.value = p;
    }, [p]), c(p), p;
  };
}, 989089, (e, t, n) => {
  "use strict";
  t.exports = e.r(706581);
}, 978334, (e, t, n) => {
  "use strict";
  t.exports = e.r(179949);
}]);
