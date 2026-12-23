"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[30657], { 6960: (e, t, r) => {
  r.d(t, { m: () => s });
  var l = r(80263), o = r(11230), n = r.n(o), a = r(53239), i = r(37034);
  function s(e2) {
    let { content: t2, children: r2, position: o2 = "top", delay: s2 = 400, className: u, contentClassName: d, arrowClassName: c, interactive: p = false } = e2, [b, m] = (0, a.useState)(null), f = (0, a.useRef)(null), z = (0, a.useRef)(null), E = (0, a.useRef)(null), g = (0, a.useRef)(null), [h, y] = (0, a.useState)(0), A = (0, a.useCallback)(() => {
      g.current && (clearTimeout(g.current), g.current = null);
    }, []), R = (0, a.useCallback)(() => {
      if (!f.current) return null;
      let e3 = f.current.getBoundingClientRect();
      return "bottom" === o2 ? { top: e3.bottom + 6, left: e3.left + e3.width / 2 } : "top" === o2 ? { top: e3.top - 6, left: e3.left + e3.width / 2 } : "right" === o2 ? { top: e3.top + e3.height / 2, left: e3.right + 6 } : { top: e3.top + e3.height / 2, left: e3.left - 6 };
    }, [o2]), I = (0, a.useCallback)(() => {
      A(), b || (E.current = setTimeout(() => {
        m(R());
      }, s2));
    }, [A, R, b, s2]), T = (0, a.useCallback)(() => {
      E.current && (clearTimeout(E.current), E.current = null), A(), m(null), y(0);
    }, [A]), v = (0, a.useCallback)(() => {
      if (!p) return void T();
      E.current && (clearTimeout(E.current), E.current = null), A(), g.current = setTimeout(T, 120);
    }, [A, T, p]);
    (0, a.useEffect)(() => () => T(), [T]);
    let L = null !== b;
    (0, a.useEffect)(() => {
      if (!L) return;
      let e3 = () => m(R());
      return window.addEventListener("scroll", e3, true), window.addEventListener("resize", e3), () => {
        window.removeEventListener("scroll", e3, true), window.removeEventListener("resize", e3);
      };
    }, [L, R]), (0, a.useLayoutEffect)(() => {
      if (!b || !z.current || "left" === o2 || "right" === o2) return;
      let e3 = z.current.getBoundingClientRect(), t3 = 0;
      e3.left < 8 ? t3 = 8 - e3.left : e3.right > window.innerWidth - 8 && (t3 = window.innerWidth - 8 - e3.right), y(t3);
    }, [b, o2]);
    let x = { top: "-translate-x-1/2 -translate-y-full", bottom: "-translate-x-1/2", left: "-translate-x-full -translate-y-1/2", right: "-translate-y-1/2" }[o2], S = { top: "left-1/2 -translate-x-1/2 top-full border-x-transparent border-b-transparent border-x-4 border-t-4 border-b-0", bottom: "left-1/2 -translate-x-1/2 bottom-full border-x-transparent border-t-transparent border-x-4 border-b-4 border-t-0", right: "top-1/2 -translate-y-1/2 right-full border-y-transparent border-l-transparent border-y-4 border-r-4 border-l-0", left: "top-1/2 -translate-y-1/2 left-full border-y-transparent border-r-transparent border-y-4 border-l-4 border-r-0" }[o2], C = null != c ? c : { top: "border-t-blue-12", bottom: "border-b-blue-12", right: "border-r-blue-12", left: "border-l-blue-12" }[o2];
    return (0, l.jsxs)("span", { ref: f, className: n()("relative inline-flex", u), onMouseEnter: I, onMouseLeave: v, children: [r2, b && t2 && (0, i.createPortal)((0, l.jsxs)("span", { ref: z, role: "tooltip", className: n()("fixed z-[9999]", p ? "pointer-events-auto" : "pointer-events-none", "px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap", d || "bg-blue-12 text-white shadow-sm", x), style: { top: b.top, left: b.left + h }, ...p && { onMouseEnter: A, onMouseLeave: T }, children: [t2, (0, l.jsx)("span", { className: n()("absolute w-0 h-0 border-solid", S, C), style: h && ("top" === o2 || "bottom" === o2) ? { left: "calc(50% - ".concat(h, "px)") } : void 0 })] }), document.body)] });
  }
}, 22543: (e, t, r) => {
  r.d(t, { A: () => o, _: () => n });
  var l = r(84908), o = (function(e2) {
    return e2.REFERENCES = "references", e2.PAPERPAL_DOCS = "paperpalDocs", e2.UPLOADS = "uploads", e2.FOLDER = "folder", e2;
  })({});
  let n = (e2, t2) => {
    var r2, o2, n2;
    if (!(null != (n2 = null != (o2 = null == t2 ? void 0 : t2.locked) ? o2 : e2.locked) && n2)) return "folder";
    switch (null == (r2 = e2.name) ? void 0 : r2.trim().toLowerCase()) {
      case l.Oh.REFERENCES:
        return "references";
      case l.Oh.PAPERPAL_DOCUMENTS:
        return "paperpalDocs";
      case l.Oh.UPLOADS:
        return "uploads";
      default:
        return "folder";
    }
  };
}, 78759: (e, t, r) => {
  r.d(t, { l: () => a, u: () => i });
  var l = r(78773), o = r(84908), n = r(78370);
  let a = "library-collection-items";
  function i(e2) {
    var t2, r2, i2;
    let { libraryId: s, collectionId: u, size: d = 25, filters: c, sort: p, searchQuery: b, includeExtractedText: m = false, includePaper: f = false, attachmentItemTypes: z, allCollections: E = false, startPage: g = 0 } = e2, { webApiClient: h } = (0, n.p)(), y = !!(null == b ? void 0 : b.trim()), A = y ? "items/search" : "items";
    return (0, l.useInfiniteQuery)({ queryKey: [a, s, u, d, c, null == c || null == (t2 = c.collectionIds) ? void 0 : t2.length, null == c || null == (r2 = c.itemTypes) ? void 0 : r2.length, null == p ? void 0 : p.sortBy, null == p ? void 0 : p.sortDir, b, y, A, m, f, z, E, g], queryFn: async (e3) => {
      var t3, r3, l2;
      let { pageParam: n2 = g } = e3, a2 = new URLSearchParams({ page: String(n2), size: String(d) });
      E || ((null == c || null == (t3 = c.collectionIds) ? void 0 : t3.length) ? c.collectionIds.forEach((e4) => a2.append("collectionId", String(e4))) : void 0 !== u && a2.set("collectionId", String(u))), y && a2.set("q", b.trim()), c && (null == (r3 = c.itemTypes) || r3.forEach((e4) => a2.append("itemTypes", e4)), null == (l2 = c.labelIds) || l2.forEach((e4) => a2.append("labelIds", String(e4))), c.dateFilter && "CUSTOM_DATE_RANGE" !== c.dateFilter ? a2.set("dateFilter", c.dateFilter) : "CUSTOM_DATE_RANGE" === c.dateFilter && (c.fromYear && a2.set("fromYear", c.fromYear), c.toYear && a2.set("toYear", c.toYear))), z && (null == z || z.forEach((e4) => a2.append("itemTypes", e4))), (null == p ? void 0 : p.sortBy) && a2.set("sortBy", p.sortBy), (null == p ? void 0 : p.sortDir) && a2.set("sortDir", p.sortDir), m && a2.set("includeExtractedText", "true"), f && a2.set("includePaper", "true");
      let i3 = await h.get("/api/v1/libraries/".concat(s, "/").concat(A, "?").concat(a2.toString()));
      return o.dc.parse(i3);
    }, getNextPageParam: (e3) => e3.data.last ? void 0 : e3.data.page + 1, enabled: !!s && (E || !!u || !!(null == c || null == (i2 = c.collectionIds) ? void 0 : i2.length)), retry: false, refetchOnWindowFocus: false, staleTime: 0 });
  }
}, 84118: (e, t, r) => {
  r.d(t, { Cj: () => u, KB: () => c, hm: () => a, kj: () => s, mK: () => d, py: () => i, vQ: () => n });
  var l = r(66381), o = r(13037);
  let n = -1, a = "Library";
  function i(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return e2 !== l.A9.Enum.WRITE || t2 ? t2 || (0, l.AB)(e2) ? { maxFiles: o.hT.maxFiles, supportedTypes: o.$s.split(","), maxFileSize: o.hT.maxFileSize } : { maxFiles: 5, supportedTypes: [], maxFileSize: 26214400 } : { maxFiles: o.Qf.maxFiles, supportedTypes: o.kT.split(","), maxFileSize: o.Qf.maxFileSize };
  }
  let s = ["CITATION_WITH_ATTACHMENT", "PDF", "WORD", "EXCEL", "POWERPOINT", "IMAGE"], u = "https://cdn.paperpal.com/assets/images/library/library-illustration-rc.webp", d = "Supported formats: BibTeX (.bib), RIS (.ris), and CSL-JSON (csl.json).", c = { filtered: { heading: "No results found.", subtext: "No items match your current search or filter.<br />Try adjusting your search terms or clearing filters." }, empty: { heading: "Looks empty in here!", subtext: "Start with importing files to this collection!" } };
}, 84908: (e, t, r) => {
  r.d(t, { E: () => f, ES: () => o, E_: () => i, Oh: () => a, Ox: () => h, Rc: () => s, SV: () => d, Wp: () => u, Y2: () => z, dc: () => m, ek: () => g, fv: () => R, kZ: () => E, m2: () => b, m4: () => n, og: () => p, rK: () => c });
  var l = r(11445);
  let o = l.z.lazy(() => l.z.object({ id: l.z.number(), name: l.z.string(), libraryId: l.z.number(), parentId: l.z.number().nullable().optional(), itemCount: l.z.number(), locked: l.z.boolean().optional(), externalId: l.z.string().nullable().optional(), failedImportCount: l.z.number().optional(), children: l.z.array(o).optional().default([]) })), n = "/api/v1/libraries/";
  var a = (function(e2) {
    return e2.REFERENCES = "references", e2.PAPERPAL_DOCUMENTS = "paperpal documents", e2.UPLOADS = "uploads", e2;
  })({});
  let i = l.z.object({ success: l.z.boolean(), data: l.z.array(o).default([]) }), s = l.z.object({ success: l.z.boolean(), data: o }), u = l.z.object({ name: l.z.string(), color: l.z.string(), id: l.z.number() }), d = l.z.object({ success: l.z.boolean(), data: l.z.array(u).default([]) }), c = l.z.object({ id: l.z.number(), parentItemId: l.z.number().nullable(), title: l.z.string(), contentType: l.z.string().optional(), filename: l.z.string().optional(), url: l.z.string().optional(), size: l.z.number().optional(), uploadId: l.z.string().optional(), userCitationId: l.z.number().optional(), dateAdded: l.z.string(), dateModified: l.z.string() }), p = (e2) => l.z.object({ content: l.z.array(e2), page: l.z.number(), size: l.z.number(), totalElements: l.z.number(), totalPages: l.z.number(), last: l.z.boolean() }), b = l.z.custom(), m = l.z.object({ success: l.z.boolean(), data: p(l.z.custom()) }), f = l.z.object({ isPrimeUser: l.z.boolean(), fileUploadCap: l.z.number(), dailyFileUploadCap: l.z.number(), monthlyFileUploadCap: l.z.number(), monthlyFileUploadBalance: l.z.number(), pageLimitPerFile: l.z.number(), fileSizeLimit: l.z.number(), aiWordsLimit: l.z.number(), aiWordsUsed: l.z.number(), aiWordsCap: l.z.string(), aiWordsProcessed: l.z.string(), isFirstTimeChatPdfUser: l.z.boolean() }), z = l.z.object({ maxItems: l.z.number().optional(), maxCollections: l.z.number().optional(), maxStorageMb: l.z.number().optional(), allowedItemTypes: l.z.array(l.z.string()).optional(), featureFlags: l.z.record(l.z.boolean()).optional() }), E = l.z.object({ libraryId: l.z.number(), libraryName: l.z.string().optional(), chatConfig: f }), g = l.z.object({ success: l.z.boolean(), data: E });
  var h = (function(e2) {
    return e2.LIBRARY_SEARCH = "LIBRARY_SEARCH", e2.LIBRARY_MANUAL_ADDED = "LIBRARY_MANUAL_ADDED", e2.LIBRARY_MANUAL_EDITED = "LIBRARY_MANUAL_EDITED", e2.LIBRARY_IMPORT = "LIBRARY_IMPORT", e2;
  })({});
  let y = { label: "Imported", tooltip: "Added from search", color: "blue" }, A = { label: "User Added", tooltip: "Added by you", color: "green" }, R = { SEARCH: y, LIBRARY_SEARCH: y, LIBRARY_MANUAL_ADDED: A, LIBRARY_MANUAL_EDITED: A, LIBRARY_IMPORT: { label: "Document Import", tooltip: "Imported from a file", color: "yellow" } };
} }]);
