"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[44496], { 44496: (e, t, l) => {
  l.d(t, { Y: () => B });
  var s = l(80263), n = l(8403), i = l(29867), a = l(78759), r = l(13037), o = l(66381), c = l(53239), d = l(23013), h = l(16669), x = l(77651), p = l(98280), u = l(42984), m = l(55129), g = l(96393), f = l(62600), y = l(6960), j = l(94892), v = l(84118), b = l(60170), w = l(62537);
  let C = (e2) => e2.isStatsError || e2.isItemsError && 0 === e2.visibleCount ? "error" : e2.isPending ? "loading" : 0 !== e2.visibleCount || e2.isFetchingNextPage ? "list" : e2.hasSkippedPages ? "error" : "empty", S = (e2) => e2.isStatsError ? "stats" : e2.hasLoadedFirstPage ? e2.hasNextPage ? "nextPage" : e2.startPage > 0 ? "restart" : "refetch" : "firstPage", I = (e2, t2) => t2 > 0 || e2.some((t3, l2) => l2 > 0 && t3 - 1 !== e2[l2 - 1]), k = (e2) => e2.hasNextPage && e2.hasLoadedFirstPage && !e2.isFetching && !e2.isItemsError, E = (e2) => {
    let t2 = /* @__PURE__ */ new Set();
    return e2.filter((e3) => !t2.has(e3.id) && !!t2.add(e3.id));
  };
  var N = l(76870);
  let M = (e2) => {
    let { isSearchOrFilterActive: t2, content: l2 } = e2;
    return (0, s.jsxs)(N.fI, { isEmpty: true, children: [t2 ? (0, s.jsx)("div", { className: "bg-gray-3 rounded-full aspect-square w-12 h-12 shrink-0 flex items-center justify-center mb-2 sm:mb-4", children: (0, s.jsx)(x.I, { name: "search", variant: "regular", color: "".concat(h.w4.colors.gray11) }) }) : (0, s.jsx)("img", { src: v.Cj, alt: "Empty state", className: "w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 object-contain mb-4 sm:mb-6", style: { mixBlendMode: "darken" } }), (0, s.jsx)(N.hE, { css: { color: h.w4.colors.gray9 }, children: l2.heading }), t2 && (0, s.jsx)("p", { className: "text-base text-gray-10 mb-6 sm:mb-8 text-sm", dangerouslySetInnerHTML: { __html: l2.subtext } })] });
  }, T = (e2) => {
    let { selectedCount: t2, maxFiles: l2, supportedTypes: n2, attachDisabled: i2, onCancel: a2, onAttach: r2, attachIcon: o2, upgradeCta: c2 } = e2, d2 = [...new Set(n2.map((e3) => {
      var t3;
      return null != (t3 = b.UB[e3]) ? t3 : e3;
    }))].join(", ");
    return (0, s.jsxs)(N.Es, { children: [(0, s.jsxs)(N.H8, { children: [" ", "Supported file types: ", d2] }), (0, s.jsxs)(N.$b, { children: [(0, s.jsx)("span", { style: t2 > l2 ? { color: "".concat(h.w4.colors.red9) } : void 0, children: t2 > l2 ? "".concat(t2, " selected \u2014 only ").concat(l2, " allowed.") : t2 > 0 ? "".concat(t2, " / ").concat(l2, " file(s) selected.") : "Select up to ".concat(l2, " files.") }), c2 && (0, s.jsxs)("span", { children: [c2.message, " ", c2.tooltip ? (0, s.jsx)(y.m, { position: "top", delay: 200, content: c2.tooltip, contentClassName: "bg-blue-12 text-white text-[13px] shadow-sm max-w-[280px] !whitespace-normal text-center", children: (0, s.jsx)(N.tj, { onClick: c2.onClick, children: c2.ctaLabel }) }) : (0, s.jsx)(N.tj, { onClick: c2.onClick, children: c2.ctaLabel })] }), (0, s.jsx)(N.VK, { children: (0, s.jsx)(y.m, { position: "top", delay: 200, content: (0, s.jsxs)("div", { className: "flex flex-col gap-1 text-[14px]", children: [(0, s.jsx)("span", { className: "font-semibold mb-3", children: "Supported file types" }), (0, s.jsx)("span", { className: "line-height-2.5", children: d2 })] }), contentClassName: "bg-blue-12 text-white text-[13px] shadow-sm max-w-[280px] !whitespace-normal text-center", children: (0, s.jsx)(N.GQ, { type: "button", "aria-label": "Supported file types", children: (0, s.jsx)(x.I, { name: "circleInfo", variant: "regular", width: 16, height: 16 }) }) }) })] }), (0, s.jsxs)(N.$z, { children: [(0, s.jsx)(N.Zb, { onClick: a2, children: "Cancel" }), (0, s.jsx)(N.jn, { disabled: i2, onClick: r2, leftIcon: o2, children: "Attach File(s)" })] })] });
  };
  var A = l(75707);
  (0, h.I4)("div", { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 1 }), (0, h.I4)("div", { background: h.w4.colors.blue2, border: "1px solid ".concat(h.w4.colors.gray6), borderRadius: "10px", boxShadow: "0 10px 25px rgba(0,0,0,0.12)", padding: "16px", width: "100%", maxWidth: "360px", fontFamily: "IBM Plex Sans, sans-serif" }), (0, h.I4)("div", { display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }), (0, h.I4)("div", { position: "relative", width: "40px", height: "40px", borderRadius: "8px", background: h.w4.colors.blue5, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }), (0, h.I4)("p", { fontSize: "14px", fontWeight: 600, color: h.w4.colors.gray12, margin: 0 }), (0, h.I4)("p", { fontSize: "13px", color: h.w4.colors.gray11, marginBottom: "10px" }), (0, h.I4)("p", { fontSize: "12px", fontWeight: 600, color: h.w4.colors.gray12, marginBottom: "6px" }), (0, h.I4)("ul", { listStyle: "none", padding: 0, margin: 0, marginBottom: "14px", display: "flex", flexDirection: "column", gap: "4px" }), (0, h.I4)("li", { fontSize: "12px", color: h.w4.colors.gray11, display: "flex", alignItems: "center", gap: "6px" });
  var P = l(22605);
  let F = /* @__PURE__ */ new Set(), R = (e2) => (0, s.jsxs)(N.fI, { children: [(0, s.jsx)(N.wI, { cell: "checkbox", children: (0, s.jsx)(p.j, { height: "16px", width: "100%" }) }), (0, s.jsx)(N.wI, { cell: "title", children: (0, s.jsx)(p.j, { height: "14px", width: "100%" }) }), (0, s.jsx)(N.Im, { children: (0, s.jsx)(N.wI, { cell: "tag", children: (0, s.jsx)(p.j, { height: "18px", width: "100%" }) }) })] }, e2), B = (e2) => {
    var t2, l2, p2, B2, _, H;
    let { isActive: W = true, searchQuery: U = "", excludeFilterTypes: D, onAttach: O, onCancel: G, isMobileWeb: Q, featureName: Y, fileConfiguration: K = { maxFiles: 5, supportedTypes: r.kT.split(",") }, attachmentItemTypes: q, isExtension: $ = false, portalContainer: J, onUploadLimitExceededChange: V, onLimitReached: Z, selectionCap: X, onSelectionChange: ee, attachIcon: et, upgradeCta: el, hideHeaderText: es = false, showInternalSearch: en = false, onCollectionSelected: ei, showRelevantFilesHint: ea = true } = e2, { maxFiles: er, supportedTypes: eo } = K, ec = Y === o.A9.Enum.WRITE || (0, o.AB)(Y), ed = null != X ? X : er, [eh, ex] = (0, c.useState)([]), [ep, eu] = (0, c.useState)([]), [em, eg] = (0, c.useState)([]), [ef, ey] = (0, c.useState)(void 0), [ej, ev] = (0, c.useState)("updatedAt"), [eb, ew] = (0, c.useState)("desc"), [eC, eS] = (0, j.Q)(), [eI, ek] = (0, c.useState)(""), [eE, eN] = (0, c.useState)(""), { data: eM, isError: eT, isFetching: eA, refetch: eP } = (0, n.o)(), eF = null == eM || null == (t2 = eM.data) ? void 0 : t2.libraryId, eR = (function(e10) {
      return !(null == e10 ? void 0 : e10.isPrimeUser) && (null == e10 ? void 0 : e10.monthlyFileUploadBalance) === 0;
    })(null == eM || null == (l2 = eM.data) ? void 0 : l2.chatConfig);
    (0, c.useEffect)(() => {
      null == V || V(eR);
    }, [eR, V]);
    let { data: eB, isLoading: eL, refetch: ez } = (0, i.L)(eF), e_ = (0, c.useMemo)(() => {
      var e10;
      return null != (e10 = null == eB ? void 0 : eB.data) ? e10 : [];
    }, [null == eB ? void 0 : eB.data]), eH = "https://edit.paperpal.com", eW = eH ? "".concat(eH, "/library") : "/library", eU = eh.length > 0 || ep.length > 0 || em.length > 0, eD = !!U || eU, eO = (0, c.useMemo)(() => eF ? { id: v.vQ, name: v.hm, libraryId: eF, itemCount: 0, children: [] } : void 0, [eF]);
    (0, c.useEffect)(() => {
      void 0 === ef && eO && ey(eO);
    }, [eO, ef]);
    let eG = null == ef ? void 0 : ef.id, eQ = eG === v.vQ, { selectedIds: eY, selectedIdsSet: eK, selectedAttachmentIds: eq, toggleItem: e$, toggleAllAttachmentsForItem: eJ, toggleAttachment: eV, getSelectedItems: eZ } = (0, P.v)(eG);
    (0, c.useEffect)(() => {
      null == ei || ei(eG);
    }, [eG, ei]);
    let eX = (0, c.useMemo)(() => ({ itemTypes: eh.length > 0 ? eh : void 0, labelIds: em.length > 0 ? em : void 0, dateFilter: ep[0] && "CUSTOM_DATE_RANGE" !== ep[0] ? ep[0] : void 0, fromYear: "CUSTOM_DATE_RANGE" === ep[0] ? ep[1] : void 0, toYear: "CUSTOM_DATE_RANGE" === ep[0] ? ep[2] : void 0 }), [eh, em, ep]), e0 = (0, c.useMemo)(() => ({ sortBy: ej, sortDir: eb }), [ej, eb]), e1 = en ? eE || void 0 : U || void 0, e4 = JSON.stringify([eG, eX, e0, e1]), [e22, e6] = (0, c.useState)({ key: "", page: 0 }), e3 = e22.key === e4 ? e22.page : 0, { data: e8, isLoading: e7, isError: e9, isFetching: e5, isFetchingNextPage: te, hasNextPage: tt, fetchNextPage: tl, refetch: ts } = (0, a.u)({ libraryId: eF, collectionId: eQ ? void 0 : eG, allCollections: eQ, size: 10, startPage: e3, filters: eX, sort: e0, searchQuery: e1, includeExtractedText: Y === o.A9.Enum.WRITE || (0, o.AB)(Y), attachmentItemTypes: q }), tn = (0, c.useRef)({ libraryId: eF, hasCollection: !!eG, isFetching: e5 });
    tn.current = { libraryId: eF, hasCollection: !!eG, isFetching: e5 };
    let ti = (0, c.useCallback)(() => {
      let { libraryId: e10, hasCollection: t3, isFetching: l3 } = tn.current;
      e10 && (ez(), t3 && !l3 && ts());
    }, [ts, ez]), ta = (0, c.useRef)(W);
    (0, c.useEffect)(() => {
      let e10 = W && !ta.current;
      ta.current = W, e10 && ti();
    }, [W, ti]);
    let tr = (0, c.useRef)(W);
    tr.current = W, (0, c.useEffect)(() => {
      let e10 = () => {
        "visible" === document.visibilityState && tr.current && ti();
      };
      return document.addEventListener("visibilitychange", e10), () => document.removeEventListener("visibilitychange", e10);
    }, [ti]);
    let to = eD ? v.KB.filtered : v.KB.empty, tc = (0, c.useMemo)(() => {
      var e10;
      return E(null != (e10 = null == e8 ? void 0 : e8.pages.flatMap((e11) => e11.data.content)) ? e10 : []);
    }, [e8]), td = (0, c.useMemo)(() => new Map(tc.map((e10) => [e10.id, e10])), [tc]), th = (0, c.useMemo)(() => new Map(tc.map((e10) => [e10.id, (0, b.HH)(e10, eo)])), [tc, eo]), tx = (0, c.useMemo)(() => tc.filter((e10) => {
      var t3;
      return (null != (t3 = th.get(e10.id)) ? t3 : 0) > 0 || eK.has(e10.id);
    }), [tc, th, eK]), tp = !!eG, tu = (null != (_ = null == e8 ? void 0 : e8.pages.length) ? _ : 0) > 0, tm = (0, c.useMemo)(() => {
      var e10;
      return null != (e10 = null == e8 ? void 0 : e8.pages.map((e11) => e11.data.page)) ? e10 : [];
    }, [e8]), tg = I(tm, e3), tf = C({ hasSkippedPages: tg, isStatsError: eT, isItemsError: e9, isPending: !eF || eL || !tp || e7 && !te, isFetchingNextPage: te, visibleCount: tx.length }), ty = "loading" === tf, tj = "empty" === tf, tv = "error" === tf, tb = e5 || eA, tw = (0, c.useMemo)(() => {
      let e10 = /* @__PURE__ */ new Map();
      return tc.forEach((t3) => {
        var l3;
        return null == (l3 = t3.labels) ? void 0 : l3.forEach((t4) => {
          t4.color && !e10.has(t4.id) && e10.set(t4.id, t4);
        });
      }), Array.from(e10.values());
    }, [tc]), tC = (0, c.useMemo)(() => eY.reduce((e10, t3) => {
      var l3;
      let s2 = eq[t3];
      return s2 && s2.size > 0 ? e10 + s2.size : e10 + (null != (l3 = th.get(t3)) ? l3 : 0);
    }, 0), [eY, eq, th]);
    (0, c.useEffect)(() => {
      null == ee || ee(eZ(td));
    }, [ee, eZ, td]);
    let tS = (0, c.useCallback)((e10) => {
      var t3, l3, s2;
      let n2 = null != (l3 = th.get(e10.id)) ? l3 : 0, i2 = ed - (tC - (e10.attachments.length > 0 ? null != (s2 = null == (t3 = eq[e10.id]) ? void 0 : t3.size) ? s2 : 0 : eK.has(e10.id) ? n2 : 0));
      return { validCount: n2, wouldExceedLimit: n2 > i2, isAtCapacity: i2 <= 0, isAtCapacityForChild: tC >= ed };
    }, [th, eq, eK, tC, ed]), tI = k({ hasNextPage: !!tt, hasLoadedFirstPage: tu, isFetching: e5, isItemsError: e9 }), tk = (0, c.useCallback)(() => {
      tI && tl();
    }, [tI, tl]), tE = (0, c.useCallback)(async () => {
      if (tb) return;
      let e10 = S({ isStatsError: eT, hasLoadedFirstPage: tu, hasNextPage: !!tt, startPage: e3 });
      if ("stats" === e10) eP();
      else if ("nextPage" === e10) {
        var t3;
        let e11 = (null != (t3 = tm[tm.length - 1]) ? t3 : e3) + 1;
        (await tl()).isError && tl({ pageParam: e11 + 1 });
      } else "firstPage" === e10 ? (await ts()).isError && e6({ key: e4, page: e3 + 1 }) : "restart" === e10 ? e6({ key: e4, page: 0 }) : ts();
    }, [tb, eT, tu, tt, e3, tm, e4, eP, tl, ts]);
    (0, c.useEffect)(() => {
      tI && 0 === tx.length && tl();
    }, [tI, tx.length, tl]);
    let tN = (0, c.useCallback)((e10, t3, l3) => {
      ex(e10), eu(t3), eg(l3);
    }, []), tM = (0, c.useCallback)(() => {
      ex([]), eu([]), eg([]);
    }, []), tT = (0, c.useCallback)((e10, t3) => {
      ev(e10), ew(t3);
    }, []);
    return (0, s.jsxs)(N.mO, { children: [en && (0, s.jsx)(L, { children: (0, s.jsx)(g.r, { value: eI, onChange: ek, onCommit: () => eN(eI.trim()), onClear: () => {
      ek(""), eN("");
    }, placeholder: "Search in ".concat(null != (H = null == e8 || null == (B2 = e8.pages[0]) || null == (p2 = B2.data) ? void 0 : p2.totalElements) ? H : 0, " Files..."), isLoading: e7 }) }), (0, s.jsx)(N.nB, { children: (0, s.jsxs)(N.qH, { children: [(0, s.jsxs)(N.Y9, { children: [(0, s.jsx)(N.eG, { children: (0, s.jsx)(N.fq, { children: (0, s.jsx)(u.w, { collections: e_, isCollectionsLoading: eL, selectedCollection: ef, onSelect: ey, isInline: true, libraryRoot: eO }) }) }), !ec && (0, s.jsxs)("div", { className: "hidden md:flex flex-shrink-0 items-center gap-1.5", children: [(0, s.jsx)(y.m, { position: "bottom", delay: 200, interactive: true, content: (0, s.jsx)("span", { className: "text-[14px]", children: (0, s.jsx)(A.H, { libraryUrl: eW }) }), contentClassName: "bg-blue-12 text-white shadow-sm max-w-[240px] !whitespace-normal text-center", children: (0, s.jsx)("span", { className: "inline-flex items-center cursor-pointer", children: (0, s.jsx)(x.I, { name: "circleInfo", variant: "regular", color: "".concat(h.w4.colors.gray11) }) }) }), ea && (0, s.jsx)("span", { className: "hidden lg:inline text-gray-11 text-right whitespace-nowrap", style: { fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 500, fontSize: "14px", lineHeight: "24px", letterSpacing: "0px" }, children: "Showing relevant files." })] }), (0, s.jsxs)(N.En, { children: [(0, s.jsx)(f.N, { sortField: ej, sortDirection: eb, onSortChange: tT, disabled: ty, isMobileWeb: Q, portalContainer: J }), (0, s.jsx)(m.I, { activeTypes: eh, activeDates: ep, activeLabels: em, coloredLabels: tw, onApply: tN, onReset: tM, disabled: ty, excludeTypes: D, isMobileWeb: Q, hideHeaderText: ec || es, portalContainer: J, triggerHeight: 32 })] }), (0, s.jsxs)("div", { className: "flex md:hidden items-center flex-1 min-w-0", children: [(0, s.jsx)("span", { className: "w-8 flex-shrink-0 flex items-center justify-center h-4", children: (0, s.jsx)(x.I, { name: "circleInfo", variant: "regular", width: 14, height: 14, color: "".concat(h.w4.colors.gray11) }) }), (0, s.jsx)("span", { className: "flex-1 text-gray-11 text-left", style: { fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 400, fontSize: "12px", lineHeight: "16px", letterSpacing: "0px" }, children: (0, s.jsx)(A.H, { libraryUrl: eW }) })] })] }), ty || tj || tv ? (0, s.jsx)(N._y, { clipped: ty, ...$ && { onWheel: (e10) => e10.stopPropagation() }, children: (0, s.jsx)(N.B8, { empty: tj || tv, children: ty ? Array.from({ length: 10 }).map((e10, t3) => R(t3)) : tv ? (0, s.jsxs)(N.fI, { isEmpty: true, children: [(0, s.jsx)(N.hE, { css: { color: h.w4.colors.gray9 }, children: "Couldn't load your files" }), (0, s.jsx)(z, { onClick: tE, disabled: tb, children: tb ? "Retrying\u2026" : "Retry" })] }) : (0, s.jsx)(M, { isSearchOrFilterActive: eD, content: to }) }) }) : (0, s.jsx)(d.aY, { className: (0, N.ph)(), style: { flex: 1, minHeight: 0 }, overscan: 200, data: tx, computeItemKey: (e10, t3) => t3.id, endReached: tk, ...$ && { onWheel: (e10) => e10.stopPropagation() }, components: { Footer: () => te ? (0, s.jsx)(N.B8, { children: Array.from({ length: 3 }).map((e10, t3) => R("skeleton-next-".concat(t3))) }) : e9 ? (0, s.jsxs)("div", { className: "flex items-center justify-center gap-2 py-3", children: [(0, s.jsx)("span", { className: "text-gray-11 text-sm", children: "Couldn't load more files." }), (0, s.jsx)(z, { onClick: tE, disabled: tb, children: "Retry" })] }) : tg && !tt ? (0, s.jsx)("div", { className: "py-3 text-center text-gray-11 text-sm", children: "Some files couldn't be loaded. Reopen to try again." }) : null }, itemContent: (e10, t3) => {
      var l3;
      let { validCount: n2, wouldExceedLimit: i2, isAtCapacityForChild: a2 } = tS(t3);
      return (0, s.jsx)(w.v, { item: t3, supportedTypes: eo, validCount: n2, isItemSelected: eK.has(t3.id), selectedAttachmentSet: null != (l3 = eq[t3.id]) ? l3 : F, isExpanded: t3.attachments.length > 0 && eC.has(t3.id), wouldExceedLimit: i2, isAtCapacityForChild: a2, onToggleExpand: eS, onToggleItem: e$, onToggleAllAttachments: eJ, onToggleAttachment: eV, onLimitReached: Z ? () => Z(Math.max(0, ed - tC)) : void 0 });
    } })] }) }), (0, s.jsx)(T, { attachDisabled: 0 === tC, selectedCount: tC, maxFiles: er, supportedTypes: eo, onCancel: G, onAttach: () => null == O ? void 0 : O(eZ(td)), attachIcon: et, upgradeCta: el })] });
  }, L = (0, h.I4)("div", { padding: "10px 16px", borderBottom: "1px solid ".concat(h.w4.colors.gray4), flexShrink: 0 }), z = (0, h.I4)("button", { padding: "4px 12px", border: "1px solid ".concat(h.w4.colors.blue11), borderRadius: "6px", backgroundColor: "transparent", color: h.w4.colors.blue11, fontSize: "14px", cursor: "pointer", "&:disabled": { opacity: 0.6, cursor: "default" } });
}, 62537: (e, t, l) => {
  l.d(t, { v: () => h });
  var s = l(80263), n = l(53239), i = l(77651), a = l(79717), r = l(10960), o = l(60170), c = l(76870);
  let d = { display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, h = (0, n.memo)(function(e2) {
    var t2;
    let { item: l2, supportedTypes: h2, validCount: x, isItemSelected: p, selectedAttachmentSet: u, isExpanded: m, wouldExceedLimit: g, isAtCapacityForChild: f, onToggleExpand: y, onToggleItem: j, onToggleAllAttachments: v, onToggleAttachment: b, onLimitReached: w } = e2, C = x > 0, S = l2.attachments.length > 0, I = !S && (0, o.Jp)(l2.itemType) ? l2.fileType : void 0, k = (0, n.useMemo)(() => S ? (0, o.Rh)(l2, h2) : [], [S, l2, h2]), E = k.length > 1, N = k.filter((e3) => u.has(e3.id)).length, M = S ? k.length > 0 && N === k.length : p, T = S && !M && N > 0, A = !M && g, P = !M && (!C || A && !w);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(c.fI, { disabled: !C, children: [(0, s.jsx)(c.Sc, { type: "checkbox", "aria-label": "Select ".concat(l2.title || "Untitled"), checked: M, disabled: P || !C, ref: (e3) => {
      e3 && (e3.indeterminate = T);
    }, css: P || !C || A ? { opacity: 0.4, cursor: "not-allowed" } : {}, onChange: () => {
      if (C) {
        if (A && w) return void w();
        if (S) return void v(l2.id, k.map((e3) => e3.id));
        j(l2.id);
      }
    } }), (0, s.jsx)(c.o$, { children: (0, s.jsxs)(c.Ax, { children: [E && (0, s.jsx)(c.L3, { type: "button", "aria-label": m ? "Collapse attachments" : "Expand attachments", onClick: () => y(l2.id), children: (0, s.jsx)(i.I, { name: m ? "chevronDown" : "ChevronRight", size: "sm", variant: "regular" }) }), !S && I && (0, s.jsx)("span", { style: { width: 22, flexShrink: 0 } }), (0, s.jsx)("span", { style: d, children: l2.title || "Untitled" })] }) }), (0, s.jsxs)(c.dk, { children: [(0, s.jsx)(c.Im, { children: null == (t2 = l2.labels) ? void 0 : t2.map((e3) => (0, s.jsx)(c.vw, { css: { background: "".concat(e3.color, "22"), color: e3.color }, children: e3.name }, e3.id)) }), (0, s.jsx)(a.W, { attachments: k })] }), E && m && (0, s.jsx)(c.zd, {})] }), E && m && k.map((e3, t3) => {
      var n2, i2, a2, o2, h3, x2;
      let p2 = u.has(e3.id), m2 = !p2 && f, g2 = m2 && !w, y2 = null != (n2 = e3.fileType) ? n2 : e3.contentType, j2 = t3 === k.length - 1;
      return (0, s.jsxs)(c.pV, { children: [(0, s.jsx)(c.Sc, { type: "checkbox", "aria-label": "Select ".concat(null != (a2 = null != (i2 = e3.filename) ? i2 : e3.title) ? a2 : "attachment"), checked: p2, disabled: g2, css: g2 || m2 ? { opacity: 0.4, cursor: "not-allowed" } : {}, onChange: () => {
        if (m2 && w) return void w();
        b(l2.id, e3.id);
      } }), (0, s.jsxs)(c.mW, { children: [(0, s.jsx)(r.k, { contentType: y2, width: 22, height: 22 }), (0, s.jsx)("span", { style: d, children: null != (h3 = null != (o2 = e3.filename) ? o2 : e3.title) ? h3 : "Untitled" })] }), (0, s.jsx)(c.R9, { isLast: j2 }), (0, s.jsx)(c.vB, {})] }, null != (x2 = e3.id) ? x2 : t3);
    })] });
  });
}, 75707: (e, t, l) => {
  l.d(t, { H: () => i });
  var s = l(80263);
  let n = { color: "inherit", textDecoration: "underline", cursor: "pointer" }, i = (e2) => {
    let { libraryUrl: t2 } = e2;
    return (0, s.jsxs)(s.Fragment, { children: ["Only supported file types appear. Open", " ", (0, s.jsx)("a", { href: t2, target: "_blank", rel: "noopener noreferrer", style: n, children: "Library" }), " ", "for all access"] });
  };
} }]);
