"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[88639], { 8403: (e, t, n) => {
  n.d(t, { o: () => a });
  var r = n(78773), i = n(84908), l = n(78370);
  function a() {
    let e2 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0], { webApiClient: t2 } = (0, l.p)();
    return (0, r.useQuery)({ queryKey: ["library-stats"], queryFn: async () => {
      let e3 = await t2.get("/api/v1/libraries/stats");
      return i.ek.parse(e3);
    }, enabled: e2, retry: 1, retryDelay: 2e3, refetchOnWindowFocus: false });
  }
}, 22605: (e, t, n) => {
  n.d(t, { v: () => i });
  var r = n(53239);
  let i = (e2) => {
    let [t2, n2] = (0, r.useState)([]), [i2, l] = (0, r.useState)({}), a = (0, r.useMemo)(() => new Set(t2), [t2]);
    (0, r.useEffect)(() => {
      n2([]), l({});
    }, [e2]);
    let o = (0, r.useCallback)((e3, t3) => {
      n2((n3) => {
        let r2 = n3.includes(e3);
        return t3 && !r2 ? [...n3, e3] : !t3 && r2 ? n3.filter((t4) => t4 !== e3) : n3;
      });
    }, []), s = (0, r.useCallback)((e3) => {
      n2((t3) => t3.includes(e3) ? t3.filter((t4) => t4 !== e3) : [...t3, e3]);
    }, []), d = (0, r.useCallback)((e3) => {
      let t3 = [], r2 = {};
      for (let { itemId: n3, attachmentIds: i3 } of e3) t3.push(n3), i3.length > 0 && (r2[n3] = new Set(i3));
      n2(t3), l(r2);
    }, []), c = (0, r.useCallback)(() => {
      n2([]), l({});
    }, []), p = (0, r.useCallback)((e3, t3) => {
      l((n3) => {
        var r2;
        let i3 = null != (r2 = n3[e3]) ? r2 : /* @__PURE__ */ new Set(), l2 = t3.length > 0 && t3.every((e4) => i3.has(e4)) ? /* @__PURE__ */ new Set() : new Set(t3);
        if (o(e3, l2.size > 0), 0 === l2.size) {
          let t4 = { ...n3 };
          return delete t4[e3], t4;
        }
        return { ...n3, [e3]: l2 };
      });
    }, [o]), x = (0, r.useCallback)((e3, t3) => {
      l((n3) => {
        var r2;
        let i3 = new Set(null != (r2 = n3[e3]) ? r2 : []);
        if (i3.has(t3) ? i3.delete(t3) : i3.add(t3), o(e3, i3.size > 0), 0 === i3.size) {
          let t4 = { ...n3 };
          return delete t4[e3], t4;
        }
        return { ...n3, [e3]: i3 };
      });
    }, [o]), g = (0, r.useCallback)((e3) => t2.reduce((t3, n3) => {
      let r2 = e3.get(n3);
      if (!r2) return t3;
      let l2 = i2[n3];
      return l2 && l2.size > 0 ? t3.push({ ...r2, attachments: r2.attachments.filter((e4) => l2.has(e4.id)) }) : t3.push(r2), t3;
    }, []), [t2, i2]);
    return { selectedIds: t2, selectedIdsSet: a, selectedAttachmentIds: i2, setSelectedIds: n2, toggleItem: s, toggleAllAttachmentsForItem: p, toggleAttachment: x, selectAll: d, clearSelection: c, getSelectedItems: g };
  };
}, 55129: (e, t, n) => {
  n.d(t, { I: () => C });
  var r = n(80263), i = n(58136), l = n(53239), a = n(37034);
  let o = [{ value: "PAPERPAL_DOCUMENT", label: "Paperpal Document" }, { label: "References", tooltip: "Items with bibliographic details. These can be cited and may include an attachment.", children: [{ value: "CITATION", label: "Metadata only" }, { value: "CITATION_WITH_ATTACHMENT", label: "With attachment" }] }], s = (/* @__PURE__ */ new Date()).getFullYear(), d = [{ value: "TODAY", label: "Today" }, { value: "LAST_7_DAYS", label: "Last 7 Days" }, { value: "LAST_30_DAYS", label: "Last 30 Days" }, { value: "THIS_YEAR", label: "This Year (".concat(s, ")") }, { value: "CUSTOM_DATE_RANGE", label: "Custom Year Range" }];
  function c(e2, t2) {
    return e2.includes(t2) ? e2.filter((e3) => e3 !== t2) : [...e2, t2];
  }
  let p = (/* @__PURE__ */ new Date()).getFullYear(), x = "CUSTOM_DATE_RANGE";
  function g(e2) {
    if (!/^\d{4}$/.test(e2)) return false;
    let t2 = Number(e2);
    return t2 >= 1900 && t2 <= p;
  }
  function u(e2) {
    return e2.replace(/\D/g, "").slice(0, 4);
  }
  function f(e2) {
    var t2, n2, i2;
    let { localDates: a2, setLocalDates: o2, onDateInvalidChange: s2 } = e2, c2 = null != (t2 = a2[0]) ? t2 : "", f2 = c2 === x, m2 = null != (n2 = a2[1]) ? n2 : "", h2 = null != (i2 = a2[2]) ? i2 : "", b2 = f2 && ("" === m2 || "" !== m2 && !g(m2)), y2 = f2 && ("" === h2 || "" !== h2 && !g(h2)), v2 = f2 && 4 === m2.length && 4 === h2.length && g(m2) && g(h2) && Number(m2) > Number(h2), w2 = b2 || y2 || v2;
    return (0, l.useEffect)(() => {
      null == s2 || s2(w2);
    }, [w2, s2]), (0, r.jsxs)("div", { className: "mb-5", children: [(0, r.jsx)("h3", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3", children: "Date" }), (0, r.jsx)("div", { className: "flex flex-wrap gap-x-6 gap-y-3", children: d.map((e3) => (0, r.jsxs)("label", { className: "flex items-center gap-2 pr-2 cursor-pointer group", children: [(0, r.jsx)("input", { type: "radio", name: "filter-date", value: e3.value, checked: c2 === e3.value, onChange: () => {
      var t3;
      (t3 = e3.value) === x ? o2([x, "", ""]) : o2([t3]);
    }, className: "w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" }), (0, r.jsx)("span", { className: "text-sm text-gray-700 group-hover:text-gray-900 whitespace-nowrap", children: e3.label })] }, e3.value)) }), f2 && (0, r.jsxs)("div", { className: "flex items-center gap-2 mt-3", onPointerDown: (e3) => e3.stopPropagation(), children: [(0, r.jsx)("input", { type: "text", inputMode: "numeric", pattern: "[0-9]*", maxLength: 4, placeholder: "1900", value: m2, onChange: (e3) => {
      o2([x, u(e3.target.value), h2]);
    }, className: "w-24 rounded-md border px-2 py-1 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 ".concat(b2 && "" !== m2 ? "border-red-500 focus:ring-red-500" : "border-grey-11 focus:ring-blue-500") }), (0, r.jsx)("span", { className: "text-sm text-gray-500", children: "to" }), (0, r.jsx)("input", { type: "text", inputMode: "numeric", pattern: "[0-9]*", maxLength: 4, placeholder: String(p), value: h2, onChange: (e3) => {
      o2([x, m2, u(e3.target.value)]);
    }, className: "w-24 rounded-md border px-2 py-1 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 ".concat(y2 && "" !== h2 ? "border-red-500 focus:ring-red-500" : "border-grey-8 focus:ring-blue-500") })] }), w2 && (0, r.jsx)("p", { className: "text-xs text-red-600 mt-1", children: "" === m2 || "" === h2 ? "Please enter both years for custom date range" : v2 ? "From year must be less than or equal to To year" : "Please enter valid years between ".concat(1900, " and ").concat(p) })] });
  }
  var m = n(77651);
  function h(e2) {
    let { coloredLabels: t2, localLabels: n2, setLocalLabels: i2 } = e2;
    if (0 === t2.length) return null;
    let l2 = [...t2].sort((e3, t3) => !n2.includes(e3.id) - !n2.includes(t3.id));
    return (0, r.jsxs)("div", { className: "mb-5", children: [(0, r.jsx)("h3", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3", children: "Labels" }), (0, r.jsx)("div", { className: "flex flex-wrap gap-2", children: l2.map((e3) => {
      let t3 = n2.includes(e3.id);
      return (0, r.jsxs)("button", { type: "button", onClick: () => i2(c(n2, e3.id)), className: "flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium text-white border-0 cursor-pointer ".concat(t3 ? "ring-2 ring-offset-1" : ""), style: { backgroundColor: e3.color }, children: [e3.name, t3 && (0, r.jsx)(m.I, { name: "check", size: "xs", variant: "regular" })] }, e3.id);
    }) })] });
  }
  var b = n(6960);
  function y(e2) {
    let { label: t2, checked: n2, indeterminate: i2, onChange: a2 } = e2, o2 = (0, l.useRef)(null);
    return (0, l.useEffect)(() => {
      o2.current && (o2.current.indeterminate = !!i2);
    }, [i2]), (0, r.jsxs)("label", { className: "flex items-center gap-2 pr-2 cursor-pointer group", children: [(0, r.jsx)("input", { ref: o2, type: "checkbox", checked: n2, onChange: a2, className: "w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" }), (0, r.jsx)("span", { className: "text-sm text-gray-700 group-hover:text-gray-900 whitespace-nowrap", children: t2 })] });
  }
  function v(e2) {
    let { localTypes: t2, setLocalTypes: n2, excludeTypes: i2 = [], typeOptions: l2 = o } = e2, a2 = l2.map((e3) => "children" in e3 && e3.children ? { ...e3, children: e3.children.filter((e4) => !i2.includes(e4.value)) } : e3).filter((e3) => "children" in e3 && e3.children ? e3.children.length > 0 : !i2.includes(e3.value));
    return 0 === a2.length ? null : (0, r.jsxs)("div", { className: "mb-5", children: [(0, r.jsx)("h3", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3", children: "Type" }), (0, r.jsx)("div", { className: "flex flex-col gap-y-3", children: a2.map((e3) => {
      if ("children" in e3 && e3.children) {
        let i3 = e3.children, l3 = i3.map((e4) => e4.value), a3 = l3.filter((e4) => t2.includes(e4)).length;
        return (0, r.jsxs)("div", { children: [(0, r.jsxs)("div", { className: "flex items-center gap-1", children: [(0, r.jsx)(y, { label: e3.label, checked: a3 === l3.length, indeterminate: a3 > 0 && a3 < l3.length, onChange: () => n2(a3 > 0 ? t2.filter((e4) => !l3.includes(e4)) : [...t2, ...l3]) }), e3.tooltip && (0, r.jsx)(b.m, { content: e3.tooltip, position: "top", children: (0, r.jsx)("span", { className: "text-gray-400 text-xs", children: "\u24D8" }) })] }), (0, r.jsx)("div", { className: "flex flex-col gap-y-2 pl-6 mt-2", children: i3.map((e4) => (0, r.jsx)(y, { label: e4.label, checked: t2.includes(e4.value), onChange: () => n2(c(t2, e4.value)) }, e4.value)) })] }, e3.label);
      }
      return (0, r.jsx)(y, { label: e3.label, checked: t2.includes(e3.value), onChange: () => n2(c(t2, e3.value)) }, e3.value);
    }) })] });
  }
  function w(e2) {
    let { coloredLabels: t2, localTypes: n2, localDates: i2, localLabels: l2, setLocalTypes: a2, setLocalDates: o2, setLocalLabels: s2, excludeTypes: d2, typeOptions: c2, onDateInvalidChange: p2 } = e2;
    return (0, r.jsxs)("div", { className: "overflow-y-auto flex-1 px-3 sm:px-6 pb-4 min-h-0", children: [(0, r.jsx)(v, { localTypes: n2, setLocalTypes: a2, excludeTypes: d2, typeOptions: c2 }), (0, r.jsx)(h, { coloredLabels: t2, localLabels: l2, setLocalLabels: s2 }), (0, r.jsx)(f, { localDates: i2, setLocalDates: o2, onDateInvalidChange: p2 })] });
  }
  var j = n(97151);
  function I(e2) {
    let { localTotalSelected: t2, onReset: n2, onApply: i2, disabled: l2 = false } = e2;
    return (0, r.jsxs)("div", { className: "flex items-center justify-end gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200 flex-shrink-0", children: [(0, r.jsx)(j.$, { id: "filter-reset-button", variant: "secondary", size: "sm", onClick: n2, className: "px-2 py-1 text-xs sm:px-4 sm:py-2 sm:text-sm border-none", children: "Reset All" }), (0, r.jsxs)(j.$, { id: "filter-apply-button", variant: "primary", size: "sm", onClick: i2, disabled: l2, className: "px-2 py-1 text-xs sm:px-4 sm:py-2 sm:text-sm border-none", children: ["Apply Filters", t2 > 0 ? " (".concat(t2, ")") : ""] })] });
  }
  function S(e2) {
    let { localTotalSelected: t2, onClose: n2, hideText: i2 = false } = e2;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { className: "flex items-center justify-between px-6 pt-3 pb-1", children: [(0, r.jsxs)("div", { className: "flex items-center gap-2", children: [(0, r.jsx)("h2", { className: "text-lg font-semibold text-gray-900", children: "Filters" }), t2 > 0 && (0, r.jsx)("span", { className: "inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white rounded-full", style: { backgroundColor: "var(--colors-red9, #e5484d)" }, children: t2 })] }), (0, r.jsx)(j.$, { type: "button", onClick: n2, className: "p-1 rounded hover:bg-gray-100 text-gray-500 border-0 bg-transparent cursor-pointer", "aria-label": "Close filters", id: "close-filter", children: (0, r.jsx)(m.I, { name: "x", size: "sm", variant: "regular" }) })] }), !i2 && (0, r.jsx)("p", { className: "px-6 pb-4 text-sm text-gray-500", children: "You can filter your Library by Type, Date, or Labels" })] });
  }
  let k = l.forwardRef((e2, t2) => {
    let { activeCount: n2, iconOnly: i2, triggerWidth: l2, triggerHeight: a2, triggerFontSize: o2, ...s2 } = e2;
    return (0, r.jsxs)(j.$, { ref: t2, variant: "filterTrigger", className: "relative flex items-center gap-1 font-medium rounded-[6px] cursor-pointer shadow-none transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ".concat(i2 ? "justify-center px-1.5" : "justify-center p-2.5"), size: i2 ? "icon" : "md", style: { width: l2, height: a2, fontSize: o2 }, id: "filter-button", ...s2, children: [!i2 && (0, r.jsx)("span", { className: "hidden sm:inline text-gray-11", style: { fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 500, fontSize: "14px", lineHeight: "100%", letterSpacing: "0px" }, children: "Filters" }), n2 > 0 && (0, r.jsx)("span", { className: "absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[16px] h-4 px-1 text-[10px] leading-none font-semibold text-white bg-red-9 rounded-full ring-2 ring-white z-10 pointer-events-none", children: n2 }), (0, r.jsx)("span", { className: "flex h-4 w-4 flex-shrink-0 items-center justify-center text-gray-12", children: (0, r.jsx)(m.I, { name: "barsFilter", variant: "regular", width: 16, height: 16 }) })] });
  });
  function C(e2) {
    let { activeTypes: t2, activeDates: n2, activeLabels: o2, coloredLabels: s2, onApply: d2, onReset: c2, disabled: p2, excludeTypes: x2, typeOptions: g2, isMobileWeb: u2, iconOnly: f2, triggerWidth: m2, triggerHeight: h2, triggerFontSize: b2, hideHeaderText: y2, portalContainer: v2 } = e2, [j2, C2] = (0, l.useState)(false), [N, T] = (0, l.useState)([]), [D, L] = (0, l.useState)([]), [P, W] = (0, l.useState)([]), [z, F] = (0, l.useState)(false);
    (0, l.useEffect)(() => {
      j2 && (T([...t2]), L([...n2]), W([...o2]));
    }, [j2]);
    let A = +(n2.length > 0), R = t2.length + A + o2.length, E = +(D.length > 0), H = N.length + E + P.length, B = (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(S, { localTotalSelected: H, onClose: () => C2(false), hideText: y2 }), (0, r.jsx)(w, { coloredLabels: s2, localTypes: N, localDates: D, localLabels: P, setLocalTypes: T, setLocalDates: L, setLocalLabels: W, excludeTypes: x2, typeOptions: g2, onDateInvalidChange: F }), (0, r.jsx)(I, { localTotalSelected: H, onReset: function() {
      T([]), L([]), W([]), c2(), C2(false);
    }, onApply: function() {
      d2(N, D, P), C2(false);
    }, disabled: z })] });
    return u2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(k, { activeCount: R, disabled: p2, onClick: () => !p2 && C2(true), iconOnly: f2, triggerWidth: m2, triggerHeight: h2, triggerFontSize: b2 }), j2 && (0, a.createPortal)((0, r.jsx)("div", { className: "fixed inset-0 z-50 bg-black/40 pointer-events-auto", onClick: () => C2(false), children: (0, r.jsx)("div", { className: "absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl flex flex-col max-h-[80vh]", onClick: (e3) => e3.stopPropagation(), children: B }) }), document.body)] }) : (0, r.jsxs)(i.bL, { open: j2, onOpenChange: p2 ? void 0 : C2, children: [(0, r.jsx)(i.l9, { asChild: true, children: (0, r.jsx)(k, { activeCount: R, disabled: p2, iconOnly: f2, triggerWidth: m2, triggerHeight: h2, triggerFontSize: b2 }) }), (0, r.jsx)(i.ZL, { container: null != v2 ? v2 : void 0, children: (0, r.jsx)(i.UC, { align: "end", sideOffset: 4, collisionPadding: 12, className: "z-50 w-[420px] max-w-[calc(100vw-24px)] bg-white rounded-lg border border-gray-200 shadow-lg flex flex-col", children: B }) })] });
  }
  k.displayName = "FilterTrigger";
}, 60170: (e, t, n) => {
  n.d(t, { HH: () => s, Jp: () => a, Rh: () => d, UB: () => r, cC: () => o });
  let r = { "image/*": "Images (PNG, JPG, GIF, etc.)", "application/pdf": "PDF", "text/markdown": "MD", "application/msword": "DOC", "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX", "application/vnd.ms-excel": "XLS", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX", "text/csv": "CSV", "application/vnd.ms-powerpoint": "PPT", "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX", "image/png": "PNG", "image/jpeg": "JPG/JPEG", "image/webp": "WEBP", "image/gif": "GIF" }, i = { pdf: "application/pdf", md: "text/markdown", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", csv: "text/csv", ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", svg: "image/svg+xml", tif: "image/tiff", tiff: "image/tiff", heic: "image/heic", heif: "image/heif" }, l = /* @__PURE__ */ new Set(["PAPERPAL_DOCUMENT", "CITATION", "CITATION_WITH_ATTACHMENT"]);
  function a(e2) {
    return !!e2 && !l.has(e2.toUpperCase());
  }
  function o(e2, t2) {
    if (!e2) return false;
    let n2 = (function(e3) {
      var t3;
      let n3 = e3.trim().toLowerCase().replace(/^\./, "");
      return null != (t3 = i[n3]) ? t3 : n3;
    })(e2);
    return t2.some((e3) => e3.endsWith("/*") ? n2.startsWith(e3.slice(0, -1)) : e3 === n2);
  }
  function s(e2, t2) {
    return e2.fileType && o(e2.fileType, t2) ? 1 : e2.attachments.filter((e3) => o(e3.contentType, t2)).length;
  }
  function d(e2, t2) {
    return e2.attachments.filter((e3) => o(e3.contentType, t2));
  }
}, 76870: (e, t, n) => {
  n.d(t, { $b: () => D, $z: () => _, Ax: () => j, B8: () => h, En: () => u, Es: () => T, GQ: () => O, H8: () => P, Im: () => S, L3: () => W, R9: () => E, Sc: () => C, Th: () => B, VK: () => L, Y9: () => g, Zb: () => $, _y: () => m, dk: () => I, eG: () => f, fI: () => y, fq: () => v, hE: () => N, jn: () => G, mO: () => d, mW: () => F, nB: () => c, o$: () => w, pV: () => z, ph: () => s, qH: () => p, tj: () => Y, vB: () => H, vw: () => k, wI: () => b, zR: () => M, zd: () => R });
  var r = n(16669), i = n(50692), l = n(85753);
  let a = { scrollbarColor: "".concat(r.w4.colors.gray9, " transparent"), scrollbarGutter: "stable", "&::-webkit-scrollbar": { width: (0, i.D)(6) }, "&::-webkit-scrollbar-thumb": { background: r.w4.colors.gray7, borderRadius: (0, i.D)(4) } }, o = (0, r.AH)(a), s = () => o().toString(), d = (0, r.I4)("div", { width: "100%", margin: "0 auto", background: r.w4.colors.white, fontFamily: "Inter, sans-serif", display: "flex", flexDirection: "column", flex: 1, minHeight: 0, overflow: "hidden" }), c = (0, r.I4)("div", { display: "flex", flexDirection: "row", flex: 1, minHeight: 0, overflow: "hidden" }), p = (0, r.I4)("div", { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, minHeight: 0, overflow: "hidden" }), x = (0, i.D)(52), g = (0, r.I4)("div", { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", flexShrink: 0, gap: "8px", padding: "10px 16px", background: r.w4.colors.gray2, borderTop: "1px solid ".concat(r.w4.colors.gray5), borderBottom: "1px solid ".concat(r.w4.colors.gray5), fontSize: "14px", fontFamily: "IBM Plex Sans, sans-serif", boxSizing: "border-box", "@sm": { padding: "8px 10px" }, "@media (min-width: 768px)": { height: x } }), u = (0, r.I4)("div", { display: "flex", gap: "8px", flexShrink: 0, "@sm": { order: 1, marginLeft: "auto" } }), f = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: "8px", flex: "1 1 auto", minWidth: 0, "@sm": { flexBasis: "100%" } });
  (0, r.I4)("div", { display: "flex", alignItems: "center", justifyContent: "center", width: "32px", flexShrink: 0 });
  let m = (0, r.I4)("div", { display: "flex", flexDirection: "column", flex: 1, minHeight: 0, height: "100%", overflowY: "auto", ...a, variants: { clipped: { true: { overflow: "hidden" } } } }), h = (0, r.I4)("div", { display: "flex", flexDirection: "column", padding: "0 0px", minHeight: 0, variants: { empty: { true: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", margin: "auto" }, false: { flexDirection: "column" } } }, defaultVariants: { empty: false } }), b = (0, r.I4)("div", { overflow: "hidden", flexShrink: 0, variants: { cell: { checkbox: { width: "16px", height: "16px" }, title: { width: "55%", height: "14px" }, tag: { width: "56px", height: "18px" } } } }), y = (0, r.I4)("div", { position: "relative", display: "grid", gridTemplateColumns: "32px 1fr auto", gap: "8px", height: (0, i.D)(40), alignItems: "center", padding: "10px 16px", borderBottom: "1px solid ".concat(r.w4.colors.gray5), "& > :first-child": { justifySelf: "center" }, "&:hover": { background: r.w4.colors.gray2 }, "@sm": { gridTemplateColumns: "32px 1fr auto", padding: "8px 10px" }, variants: { disabled: { true: { opacity: 0.45 } }, isEmpty: { true: { display: "flex", flexDirection: "column", border: "none", justifyContent: "center", alignItems: "center", "&:hover": { background: "transparent" } } } } }), v = (0, r.I4)("div", { width: "100%", maxWidth: (0, i.D)(416), flex: "1 1 0", minWidth: 0, overflow: "visible", "& > div": { paddingInline: 0, marginTop: 0 }, "& > div > button": { border: "1px solid ".concat(r.w4.colors.gray7), background: r.w4.colors.white, boxShadow: "none" }, variants: { mobileOnly: { true: { "@media (min-width: 768px)": { display: "none" } } } } }), w = (0, r.I4)("div", { fontSize: "14px", fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 600, lineHeight: "24px", letterSpacing: "0px", color: r.w4.colors.gray12, overflow: "hidden", display: "flex", flexDirection: "column", gap: "2px" }), j = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: "6px", minWidth: 0, overflow: "hidden", flexShrink: 0, "& > svg": { flexShrink: 0 } }), I = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: "6px", justifyContent: "flex-end" }), S = (0, r.I4)("div", { display: "flex", gap: "4px", flexWrap: "wrap", "@sm": { display: "none" } }), k = (0, r.I4)("span", { fontSize: "11px", padding: "3px 8px", borderRadius: "6px", fontWeight: 500, fontFamily: "IBM Plex Sans, sans-serif" }), C = (0, r.I4)("input", { cursor: "pointer", color: r.w4.colors.blue2, width: "16px", height: "16px", opacity: 1, borderRadius: "3px", border: "1px solid ".concat(r.w4.colors.gray7), backgroundColor: r.w4.colors.blue2, flexShrink: 0 }), N = (0, r.I4)("span", { fontSize: "14px", fontWeight: 600, fontFamily: "IBM Plex Sans, sans-serif", color: r.w4.colors.gray12 }), T = (0, r.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", flexShrink: 0, gap: "8px", padding: "12px 0", backgroundColor: r.w4.colors.gray2, borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px" });
  (0, r.I4)("div", { display: "none", width: "30%", minWidth: (0, i.D)(224), maxWidth: (0, i.D)(336), flexShrink: 0, "@media (min-width: 768px)": { display: "block", marginRight: "-8px" } });
  let D = (0, r.I4)("span", { paddingLeft: "16px", fontSize: "14px", color: r.w4.colors.gray11, fontWeight: 500, fontFamily: "IBM Plex Sans, sans-serif", lineHeight: "24px", letterSpacing: "0px", flexShrink: 0, display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap", "@sm": { paddingLeft: "10px" } }), L = (0, r.I4)("span", { display: "inline-flex", "@media (hover: none)": { display: "none" } }), P = (0, r.I4)("span", { display: "none", fontSize: "12px", fontWeight: 400, color: r.w4.colors.gray11, fontFamily: "IBM Plex Sans, sans-serif", lineHeight: "16px", "@media (hover: none)": { display: "block", flexBasis: "100%", padding: "0 10px" } }), W = (0, r.I4)("button", { display: "inline-flex", alignItems: "center", justifyContent: "center", border: "none", background: "transparent", padding: 0, cursor: "pointer", color: r.w4.colors.gray9, lineHeight: 0, flexShrink: 0, width: "14px", height: "14px", "&:hover": { color: r.w4.colors.gray11 } }), z = (0, r.I4)("div", { position: "relative", display: "grid", gridTemplateColumns: "72px 1fr", gap: "8px", height: (0, i.D)(40), padding: "10px 16px", borderBottom: "1px solid ".concat(r.w4.colors.gray5), fontSize: "13px", fontFamily: "IBM Plex Sans, sans-serif", color: r.w4.colors.gray12, "& > :first-child": { justifySelf: "end", alignSelf: "center" }, "@sm": { padding: "8px 10px" }, "&:hover": { background: r.w4.colors.gray2 } }), F = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: "8px", minWidth: 0, overflow: "hidden", "& > img": { flexShrink: 0 } }), A = { position: "absolute", left: "63px", pointerEvents: "none", "@sm": { left: "57px" } }, R = (0, r.I4)("span", { ...A, top: "27px", bottom: 0, borderLeft: "1px dotted ".concat(r.w4.colors.gray7) }), E = (0, r.I4)("span", { ...A, top: 0, borderLeft: "1px dotted ".concat(r.w4.colors.gray7), variants: { isLast: { true: { height: "50%" }, false: { bottom: 0 } } } }), H = (0, r.I4)("span", { ...A, top: "50%", width: "9px", borderTop: "1px dotted ".concat(r.w4.colors.gray7) }), B = (0, r.I4)("span", { position: "absolute", left: "6px", top: 0, pointerEvents: "none", borderLeft: "1px dotted ".concat(r.w4.colors.gray7), variants: { isLast: { true: { height: (0, i.D)(20) }, false: { bottom: 0 } } } }), M = (0, r.I4)("span", { position: "absolute", left: "6px", top: (0, i.D)(20), width: "14px", pointerEvents: "none", borderTop: "1px dotted ".concat(r.w4.colors.gray7), "@sm": { width: "8px" } }), O = (0, r.I4)(l.$, { display: "inline-flex", alignItems: "center", justifyContent: "center", border: "none", background: "transparent", padding: "2px", cursor: "pointer", color: r.w4.colors.gray9, lineHeight: 0, "&:hover": { color: r.w4.colors.gray11 } }), _ = (0, r.I4)("div", { display: "flex", alignItems: "center", gap: "8px", flex: 1, justifyContent: "flex-end", paddingRight: "16px", "@sm": { paddingRight: "10px" } }), $ = (0, r.I4)(l.$, { padding: "8px 16px", fontSize: "14px", flex: "1 1 auto", maxWidth: "170px", borderRadius: "8px", border: "1px solid ".concat(r.w4.colors.gray7), backgroundColor: r.w4.colors.white, color: r.w4.colors.gray11, fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 500, cursor: "pointer", "&:hover": { backgroundColor: r.w4.colors.gray4 } }), G = (0, r.I4)(l.$, { padding: "8px 16px", fontSize: "14px", flex: "1 1 auto", maxWidth: "170px", borderRadius: "8px", border: "none", fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 500, backgroundColor: r.w4.colors.blue9, color: r.w4.colors.white, cursor: "pointer", "&:hover": { backgroundColor: r.w4.colors.blue10 }, "&:disabled": { opacity: 0.5, cursor: "not-allowed" } }), Y = (0, r.I4)(l.$, { border: "none", boxShadow: "none", background: "transparent", padding: 0, cursor: "pointer", color: r.w4.colors.blue9, fontSize: "inherit", fontWeight: "inherit", fontFamily: "inherit", lineHeight: "inherit", textDecoration: "underline", "&:hover": { color: r.w4.colors.blue10, boxShadow: "none" }, "&:focus": { boxShadow: "none" } });
  (0, r.I4)(l.$, { display: "inline-flex", alignItems: "center", justifyContent: "center", border: "none", background: "transparent", padding: "2px", cursor: "pointer", color: r.w4.colors.gray7, lineHeight: 0, flexShrink: 0, "&:hover": { color: r.w4.colors.blue7 } });
}, 97151: (e, t, n) => {
  n.d(t, { $: () => g });
  var r = n(80263), i = n(74356), l = n(11230), a = n.n(l), o = n(53239), s = n(6960);
  let d = { primary: "bg-blue-700 text-white hover:bg-blue-800", secondary: "border border-gray-11 text-gray-11 hover:!bg-gray-5", ghost: "text-gray-12 hover:bg-gray-3", ghostNoHover: "text-gray-12", danger: "text-red-600 hover:bg-red-50", filterTrigger: "appearance-none border border-solid border-gray-7 bg-white text-gray-11 shadow-none outline-none ring-0 hover:bg-gray-3 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0" }, c = { sm: "px-2.5 py-1.5 text-xs font-medium rounded-md", md: "px-4 py-2 text-sm font-medium rounded-lg", lg: "px-4 py-3 text-sm font-medium rounded-lg", icon: "w-7 h-7 flex items-center justify-center rounded-md" }, p = (0, o.forwardRef)((e2, t2) => {
    let { id: n2, variant: i2 = "primary", size: l2 = "md", className: o2, children: p2, tooltip: x2, tooltipPosition: g2 = "top", ...u } = e2, f = (0, r.jsx)("button", { ref: t2, id: n2, "data-test-id": n2, className: a()("cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed", d[i2], c[l2], o2), ...u, children: p2 });
    return x2 ? (0, r.jsx)(s.m, { content: x2, position: g2, children: f }) : f;
  });
  p.displayName = "BaseButton";
  let x = (0, i.j)(p), g = (0, o.memo)((0, o.forwardRef)((e2, t2) => {
    let { children: n2, ...i2 } = e2;
    return (0, r.jsx)(x, { ref: t2, as: "button", ...i2, children: n2 });
  }));
} }]);
